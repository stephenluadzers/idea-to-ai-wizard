import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listMasterPromptsTool from "./tools/list-master-prompts";
import listConversationsTool from "./tools/list-conversations";
import listPromptLibraryTool from "./tools/list-prompt-library";
import savePromptTool from "./tools/save-prompt";

const projectRef = import.meta.env.VITE_SUPABASE_PROJECT_ID ?? "project-ref-unset";

export default defineMcp({
  name: "prompt-architect-mcp",
  title: "Prompt Architect",
  version: "0.1.0",
  instructions:
    "Tools for the Prompt Architect app. Use these to read the signed-in user's master prompts, saved Prompt Library entries, and chat conversations, and to save new prompts into their library. Every tool acts as the signed-in user and respects the app's per-user access rules.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [
    listMasterPromptsTool,
    listPromptLibraryTool,
    listConversationsTool,
    savePromptTool,
  ],
});
