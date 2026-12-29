export const HOMUN_METHOD_STEPS = [
  { number: "01", title: "The job", heading: "You ask, or it wakes up", text: "A message in the chat, a routine at a set time, a new email, a file or a price that changed.", tags: "Chat · routines · triggers" },
  { number: "02", title: "The model", heading: "Thinks with the model you chose", text: "A different model per bot. In the cloud with your key, or on this computer.", tags: "Anthropic · OpenAI · Mistral · Ollama" },
  { number: "03", title: "The tools", heading: "Works with your apps and the bots’ computer", text: "The apps you connected, the skills it learned, a browser and files in a box apart from yours.", tags: "Composio · MCP · skills" },
  { number: "04", title: "Your OK", heading: "Asks before it goes too far", text: "Sending, writing to a service, paying or deleting shows an approval card first.", tags: "Allow · Deny · for this turn" },
  { number: "05", title: "The memory", heading: "Remembers, and says where from", text: "What it learned becomes a note with its source and the date it was true.", tags: "By Engramma · shared" },
] as const;

export const HOMUN_MODEL_ASSIGNMENTS = [
  { bot: "Quick questions", engine: "Built-in (Qwen3.5 4B · on your Mac)", locality: "local" },
  { bot: "Account manager", engine: "Ollama · on this Mac", locality: "local" },
  { bot: "Scout", engine: "Anthropic · your key", locality: "cloud" },
] as const;

export const HOMUN_PROVIDERS = [
  "Anthropic",
  "OpenAI",
  "Mistral",
  "OpenRouter",
  "DeepSeek",
  "Groq",
  "xAI",
  "Z.ai",
  "Ollama",
  "LM Studio",
  "Any OpenAI-compatible",
] as const;

export const HOMUN_LOCAL_DATA = [
  { title: "Homun", detail: "The app and its bots live on your computer, with no Homun servers of its own." },
  { title: "The bots’ computer", detail: "One contained box with a browser, files and a terminal, apart from your system." },
  { title: "Library and memory", detail: "Documents with their versions, and notes with their source. Memory runs locally on Engramma." },
  { title: "Local models", detail: "Built-in Qwen3.5 4B, Ollama, or LM Studio keep conversations on your machine." },
] as const;

export const HOMUN_OUTBOUND_DATA = [
  { title: "The apps you connected", detail: "Gmail, Slack and others via Composio’s servers, or direct MCP straight to the service." },
  { title: "A cloud model", detail: "Only if you choose one: your own API key, straight to the provider you pick." },
  { title: "Web search and web pages", detail: "On by default without a key (You.com, Exa or Tavily get the query; sites see the bot’s visit)." },
  { title: "Skills, plugins and MCP servers", detail: "When you add one: GitHub for skills/plugins; remote MCP servers receive what a call carries." },
  { title: "Models to download", detail: "Once, when you ask: the built-in model (2.7 GB) from Hugging Face, and the memory model." },
  { title: "Updates and setup", detail: "GitHub at start and every six hours for updates; Apple container or Docker when preparing the box." },
] as const;

export const HOMUN_USE_CASES = [
  { label: "Founders", text: "Every morning, get my inbox to zero and leave me only what needs me.", meta: "Gmail · drafts held for you · 7:00 routine", template: "Needs · Gmail" },
  { label: "Busy weeks", text: "Before every call, tell me who I’m meeting and what we promised them.", meta: "Calendar · Gmail · memory of past calls", template: "Needs · Calendar and Gmail" },
  { label: "Sales", text: "Research these 40 accounts and draft a first email for each. Don’t send.", meta: "Web search · the bots’ browser · HubSpot", template: "Needs · HubSpot" },
  { label: "Freelancers", text: "Match my receipts to card payments and tell me what’s missing for my accountant.", meta: "Gmail · files in the Library · Friday routine", template: "Needs · Gmail" },
  { label: "Teams of bots", text: "Plan the offsite: venue, invites and a budget. Bring me one summary.", meta: "A coordinator with two bots · a mission with a plan you confirm", template: "Needs · A team" },
  { label: "Developers", text: "Watch new GitHub issues, reproduce the bugs in the bots' computer and write down the steps.", meta: "GitHub · terminal in the bots’ computer", template: "Needs · GitHub" },
] as const;

export interface HomunRoadmapGroup {
  stage: "Shipped" | "Now" | "Next" | "Later";
  items: Array<{
    tag: string;
    title: string;
    description: string;
    href?: string;
  }>;
}

