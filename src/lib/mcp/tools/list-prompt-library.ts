import { createClient } from "@supabase/supabase-js";
import { defineTool, type ToolContext } from "@lovable.dev/mcp-js";
import { z } from "zod";

function supabaseForUser(ctx: ToolContext) {
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_PUBLISHABLE_KEY ?? process.env.SUPABASE_ANON_KEY!,
    {
      global: { headers: { Authorization: `Bearer ${ctx.getToken()}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    },
  );
}

export default defineTool({
  name: "list_prompt_library",
  title: "List saved prompts",
  description:
    "List the signed-in user's saved prompts from the Prompt Library, optionally filtered by category or search term.",
  inputSchema: {
    category: z.string().optional(),
    search: z.string().optional().describe("Case-insensitive substring match on title/description."),
    favorites_only: z.boolean().optional(),
    limit: z.number().int().min(1).max(200).optional(),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ category, search, favorites_only, limit }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    let query = supabaseForUser(ctx)
      .from("prompt_library")
      .select(
        "id, title, description, content, category, tags, is_favorite, model_recommendation, usage_count, updated_at",
      )
      .order("updated_at", { ascending: false })
      .limit(limit ?? 50);
    if (category) query = query.eq("category", category);
    if (favorites_only) query = query.eq("is_favorite", true);
    if (search) query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`);
    const { data, error } = await query;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data ?? []) }],
      structuredContent: { prompts: data ?? [] },
    };
  },
});
