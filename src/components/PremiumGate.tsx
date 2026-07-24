import { ReactNode, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Crown, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSubscription } from "@/hooks/useSubscription";
import { supabase } from "@/integrations/supabase/client";

interface PremiumGateProps {
  children: ReactNode;
  feature: string;
}

export const PremiumGate = ({ children, feature }: PremiumGateProps) => {
  const { subscribed, loading, createCheckout } = useSubscription();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAuthenticated(!!session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (isAuthenticated === null || loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (subscribed) {
    return <>{children}</>;
  }

  return (
    <div className="container max-w-2xl py-24">
      <Card className="p-8 text-center bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <Crown className="w-10 h-10 text-primary mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">{feature} is a Premium feature</h2>
        <p className="text-muted-foreground mb-6">
          Upgrade to Premium ($49/month) to unlock {feature.toLowerCase()} and the rest of the advanced toolset.
        </p>
        {isAuthenticated ? (
          <Button onClick={createCheckout} size="lg" className="bg-primary hover:bg-primary/90">
            Subscribe Now
          </Button>
        ) : (
          <Button onClick={() => navigate("/auth")} size="lg" className="bg-primary hover:bg-primary/90">
            Sign In to Subscribe
          </Button>
        )}
      </Card>
    </div>
  );
};
