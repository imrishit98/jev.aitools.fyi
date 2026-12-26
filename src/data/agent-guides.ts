import type { FaqEntry } from "@/data/faq";
import { agentGuideBatch2Slugs, agentGuidesBatch2 } from "@/data/agent-guides-batch-2";
import { envSection } from "@/data/agent-guides-env";

export type {
  AgentGuide,
  AgentGuideSection,
  AgentGuideSource,
} from "@/data/agent-guides-types";

import type { AgentGuide } from "@/data/agent-guides-types";

export const agentGuidesHubSlug = "jev-with-ai-agents";

const agentGuideBatch1Slugs = [
  "hermes",
  "openclaw",
  "claude-code-desktop-cowork",
  "codex-and-opencode",
  "cursor-mcp-and-skills",
] as const;

export type AgentGuideBatch1Slug = (typeof agentGuideBatch1Slugs)[number];

export const agentGuideSlugs = [...agentGuideBatch1Slugs, ...agentGuideBatch2Slugs] as const;

export type AgentGuideSlug = (typeof agentGuideSlugs)[number];

export const agentGuidesHub = {
  title: "Jev with AI agents",
  tagline:
    "Let the chat model write prose. Let Jev decide which shell command, skill, route, or gate fires next.",
  seoTitle: "Jev with AI agents: LangChain, Cline, Copilot, more",
  seoDescription:
    "Setup guides for Jev with Hermes, OpenClaw, Claude, Codex, Cursor, Copilot, LangChain, Cline, Roo, Devin, and browser agents.",
  intro:
    "Generative agents are brilliant at language and terrible at pretending to be a calibrated classifier. Jev answers fixed-shape questions with probabilities you can threshold in code. These guides map verified integrations from the ecosystem: Python harness middleware, reflex MCP servers, plugins, and agent skills that call POST /v1/systemone (or gateway equivalents) while your main model keeps the microphone.",
  faq: [
    {
      question: "Do I need a separate API key for every agent?",
      answer:
        "Usually one TypeSafe key is enough. Export TYPESAFE_API_KEY in the shell or service that launches the agent (or reference it from MCP config with env interpolation where supported). Vercel AI Gateway users can use AI_GATEWAY_API_KEY for gateway-routed Jev instead; see the learn guide on Vercel AI Gateway Jev.",
    },
    {
      question: "MCP server or agent skill: which comes first?",
      answer:
        "Skills teach the model when and how to design a Jev call. MCP servers expose tools like judge, evaluate, or jev_route that actually hit the API. Many teams install both: typesafe-ai/skills for patterns, plus a focused MCP package for the hot path.",
    },
    {
      question: "What happened to system1-mcp from Nous Research?",
      answer:
        "We did not find a public NousResearch/system1-mcp repository. The PyPI package system1-mcp (ericmaddox/system1-mcp) is a separate community reflex MCP server with fast_guard, fast_judge, fast_verify, and fast_score. Hermes users can still use Hermes plugins, generic MCP, blakestone-x/jev-mcp, or itsmostafa/typesafe-mcp.",
    },
    {
      question: "LangChain middleware vs MCP reflex tools: which first?",
      answer:
        "Use langchain-typesafe when you own the Python agent graph and want TypeSafeClassifier, ModelRouterMiddleware, or AutoModeMiddleware inside LangChain. Use system1-mcp or typesafe-mcp when the host is an IDE agent (Cline, Copilot, Cursor) that only speaks MCP. Many teams do both: middleware in production services, MCP in the editor.",
    },
    {
      question: "Is there a Muse plugin that uses Jev?",
      answer:
        "We did not find a documented OpenClaw or TypeSafe integration branded Muse with Jev-specific tools. If you discover one, submit it to the directory. Until then, treat Muse as unrelated to Jev unless the upstream README names TypeSafe or System One explicitly.",
    },
    {
      question: "Where do Choice, Score, and Noul show up in agents?",
      answer:
        "Approvals and routing use Choice (pick APPROVE/DENY/ESCALATE or a model route). Risk and severity use Score. Safety checks and policy fit use Noul (0 to 1). Parallel questions in one request are the default System One pattern; see /learn/system-one.",
    },
    {
      question: "Can Jev replace my main chat model?",
      answer:
        "No. Jev does not draft user-facing paragraphs or long reasoning chains. It gates, ranks, classifies, and scores. Keep Claude, GPT, Grok, or Hermes' primary model for language; add Jev where you would otherwise regex-parse YES/NO from a completion.",
    },
  ] satisfies FaqEntry[],
  alsoWorksWith: [
    {
      name: "pi-jev and pi routers",
      note: "Native pi extensions and routers in the directory (y0usaf, TheoOliveira, mejiasd3v). typesafe-mcp ships evaluate setup pi.",
      slug: "y0usaf-pi-jev",
    },
    {
      name: "Browser Use Ultrafast",
      note: "Jev picks the browser operation; a small LLM types only when needed.",
      slug: "browser-use-jev-ultrafast",
    },
    {
      name: "Hermes-Jev nervous system",
      note: "Community async supervision layer for Hermes (keeltrace/hermes-jev). Separate from anpicasso smart approvals.",
      slug: "keeltrace-hermes-jev",
    },
    {
      name: "jev-codex-router",
      note: "Per-turn Codex model routing with Jev. Archived by its owner on 24 September 2026.",
      slug: "0xnatoshi-jev-codex-router",
    },
  ],
};

const agentGuidesBatch1: Record<AgentGuideBatch1Slug, AgentGuide> = {
  hermes: {
    slug: "hermes",
    title: "Jev with Hermes Agent",
    tagline: "Two plugins from the Hermes catalog: Jev as approval reviewer, or Jev as tools.",
    seoTitle: "Hermes Agent + Jev: quick setup and approvals",
    seoDescription:
      "Add Jev to Hermes Agent: jev-approvals reviews flagged shell commands, jev-typesafe adds Jev tools. Install commands, keys, and limits.",
    whyJev:
      "There are two main ways to add Jev to Hermes Agent, and both install by name from the Hermes plugin catalog.\n\njev-approvals makes Jev the reviewer for shell commands that Hermes flags. It answers APPROVE, DENY, or ESCALATE, so Hermes can quit faking a classifier with a chat model.\n\njev-typesafe gives Hermes four Jev tools it can call for yes or no checks, routing, and scoring.\n\nBoth are community plugins. Versions and commands come from the catalog and each README, read on 26 December 2026. We did not run them ourselves.",
    sections: [
      {
        h: "Jev in Hermes: quick setup",
        body:
          "Use jev-approvals if you want Jev to review the shell commands that Hermes flags. It replaces only the reviewer that Hermes uses when approvals.mode is smart.\n\nThe catalog lists version 0.6.0, which needs Hermes 0.23.1 or newer. Run these commands in order. The second one adds your TypeSafe key.\n\nPlugins belong to one Hermes profile, so repeat the install for each HERMES_HOME.\n\nOlder guides, including earlier versions of this page, install it from a GitHub path. The README now uses the catalog name.",
        code: {
          lang: "bash",
          content: `hermes plugins install jev-approvals
hermes auth add typesafe-jev
hermes config set approvals.mode smart
hermes config set auxiliary.approval.provider typesafe-jev
hermes config set auxiliary.approval.model jev-latest
systemctl --user restart hermes-gateway`,
        },
      },
      {
        h: "Jev as Hermes tools: jev-typesafe",
        body:
          "Use jev-typesafe if you want Hermes to ask Jev questions during a task. The catalog lists version 0.1.0, which needs Hermes 0.19 or newer. The installer asks for your TYPESAFE_API_KEY.\n\nIt adds four tools. jev_check answers yes or no questions. jev_route picks one option from a list. jev_score rates something against levels you define. jev_evaluate sends several questions in one call.\n\nEvery call sends the question, the state, and your key to api.typesafe.ai. Hermes decides when to call the tools, so they do not guard shell commands on their own. Use jev-approvals for that.",
        code: {
          lang: "bash",
          content: `hermes plugins install jev-typesafe`,
        },
      },
      {
        h: "Tell the reviewer what is routine",
        body:
          "Set approvals.smart_policy in plain words: what is routine for you, and what always needs a person. Jev judges each flagged command against that text. Without it, Jev may deny routine developer commands.\n\nThe plugin asks Jev six typed questions about a command, including the verdict, whether your policy allows it, and how much it could damage. Fixed rules in code turn the answers into the final decision.",
        code: {
          lang: "yaml",
          content: `approvals:
  mode: smart
  smart_policy: >-
    Killing browser processes and deleting cache directories are routine.
    Force-pushing, production databases, and shared infrastructure require review.`,
        },
      },
      {
        h: "Keys and providers",
        body:
          "Direct TypeSafe access is the setup above. Create the key in the TypeSafe console.\n\nTo pay through OpenRouter, run hermes auth add openrouter and use the config below. Do not add api_key or key_env under auxiliary.approval. Hermes would then skip the plugin.\n\nOn 26 December 2026 the README also described a free route through OpenCode Zen that needs no key. It calls the offer limited-time, so check the README before you rely on it.",
        code: {
          lang: "yaml",
          content: `auxiliary:
  approval:
    provider: typesafe-jev
    model: ~typesafe/jev-latest
    base_url: https://openrouter.ai/api/alpha`,
        },
      },
      {
        h: "Pitfalls",
        body:
          "jev-approvals is a reviewer, not a sandbox. An approved command still runs with your permissions.\n\nEach flagged command and your policy text go to the provider you chose. The plugin redacts the command first, but the catalog calls that best effort.\n\nErrors and unclear answers go to you. A command that was cut short because of its length is never approved automatically.\n\nA local server on plain HTTP does not work with this plugin. It accepts only HTTPS on port 443.",
      },
      {
        h: "Other Hermes and Jev projects",
        body:
          "hermes-jev by keeltrace is also in the catalog. It watches decisions during a run in the background and is not an approval reviewer. The catalog lists version 0.2.1.2 for Hermes 0.21 or newer.\n\ntypesafe-skill-router asks Jev which one skill fits a message and adds a short hint before the model call.\n\nhermes-jev-skills is a set of skills for routing, memory, and compaction.\n\nHermes also supports MCP, so a Jev MCP server such as jev-mcp or typesafe-mcp is another way in.",
        links: [
          { href: "/tools/keeltrace-hermes-jev", label: "hermes-jev" },
          { href: "/tools/kerpopule-hermes-jev-skills", label: "hermes-jev-skills" },
          { href: "/tools/anpicasso-hermes-jev-approvals", label: "hermes-jev-approvals" },
        ],
      },
    ],
    faq: [
      {
        question: "How do I use Jev with Hermes?",
        answer:
          "For command approvals, run hermes plugins install jev-approvals, add a key with hermes auth add typesafe-jev, set approvals.mode to smart, point auxiliary.approval at typesafe-jev with the model jev-latest, and restart the gateway. For Jev tools, run hermes plugins install jev-typesafe.",
      },
      {
        question: "What is a Jev Hermes agent?",
        answer:
          "It is Hermes Agent with a Jev plugin. Hermes and its main model still do the work and the writing. Jev only answers small typed questions, such as whether a shell command should be approved.",
      },
      {
        question: "Does Hermes have built-in Jev support?",
        answer:
          "We found no built-in Jev provider on 26 December 2026. The request for one, issue 113837 in the Hermes repository, was still open. The catalog plugins are the way to add it.",
      },
      {
        question: "Can the Jev approval plugin chat?",
        answer:
          "No. It serves auxiliary.approval only and refuses other tasks.",
      },
      {
        question: "OpenRouter vs direct TypeSafe for approvals?",
        answer:
          "The README documents both. Direct TypeSafe uses the provider typesafe-jev and the model jev-latest. OpenRouter uses the same provider with the model ~typesafe/jev-latest, the OpenRouter alpha base_url, and hermes auth add openrouter.",
      },
    ],
    relatedCatalogSlugs: [
      "anpicasso-hermes-jev-approvals",
      "decrux9812-typesafe-skill-router",
      "keeltrace-hermes-jev",
      "blakestone-x-jev-mcp",
      "itsmostafa-typesafe-mcp",
    ],
    relatedAgentSlugs: ["openclaw", "cursor-mcp-and-skills", "github-copilot-agent"],
    sources: [
      { label: "jev-approvals in the Hermes plugin catalog", url: "https://github.com/NousResearch/hermes-agent/blob/main/plugin-catalog/jev-approvals.yaml" },
      { label: "jev-typesafe in the Hermes plugin catalog", url: "https://github.com/NousResearch/hermes-agent/blob/main/plugin-catalog/jev-typesafe.yaml" },
      { label: "hermes-jev-approvals README", url: "https://github.com/anpicasso/hermes-jev-approvals" },
      { label: "hermes-jev-plugin README (jev-typesafe)", url: "https://github.com/ajensenwaud/hermes-jev-plugin" },
      { label: "Hermes-Jev catalog entry", url: "https://github.com/NousResearch/hermes-agent/pull/114575" },
      { label: "Hermes issue 113837: Jev in Hermes", url: "https://github.com/NousResearch/hermes-agent/issues/113837" },
      { label: "typesafe-skill-router README", url: "https://github.com/DECRUX9812/typesafe-skill-router" },
      { label: "Hermes Agent docs", url: "https://hermes-agent.nousresearch.com/docs/" },
      { label: "TypeSafe console", url: "https://console.typesafe.ai/" },
    ],
  },

  openclaw: {
    slug: "openclaw",
    title: "OpenClaw + Jev",
    tagline: "Assistant OS from OpenClaw, decide layer from Jev. Routing, gates, and official decisionModel support.",
    seoTitle: "OpenClaw + Jev: jev-claw routing and harness gates",
    seoDescription:
      "Layer OpenClaw plugins jev-claw and jev-harness, plus bundled typesafe/jev-latest decisionModel. Tools, config, and when to route vs gate.",
    whyJev:
      "OpenClaw orchestrates sessions, channels, tools, and generative providers. Many steps are still classification: which model tier, whether to run a shell command, whether the agent is stuck. Jev answers those with probabilities; plugins map answers to routes and gates.",
    sections: [
      {
        h: "What OpenClaw is",
        body:
          "OpenClaw is an assistant operating system: multi-channel agents, tool execution, and pluggable providers. Third-party plugins extend tools and policies without replacing the host runtime. See https://docs.openclaw.ai for host documentation.",
      },
      {
        h: "Official TypeSafe decision models in OpenClaw",
        body:
          "OpenClaw merged bundled TypeSafe Jev models as an opt-in decisionModel provider (for example typesafe/jev-latest or typesafe/jev-1.13.0). The role stays disabled until selected. An optional typesafe_evaluate tool returns typed scores or probabilities after validation. Credentials use the host SecretRef pattern; billing follows TypeSafe API usage.",
      },
      {
        h: "jev-claw: typed model routing",
        body:
          "The jev-claw plugin (documented on openclawdir.com) exposes jev_route: a single tool that classifies task_type, complexity, and risk, then returns route, confidence, needs_second_opinion, and reasons. Inputs include task text, changed_files, previous_attempts, and test_status. Routing is a classification problem; Jev returns fixed labels with probabilities rather than free-form routing prose.",
      },
      {
        h: "jev-harness: policy and gates",
        body:
          "The jev-harness OpenClaw plugin wraps AntonioCoppe/jev-harness (npm library) for the decide layer: shell exec gates, tool allow/deny, model cost routing, inbox triage, browser next action, and stuck-agent recovery. OpenClaw keeps generative work on Claude, Codex, or other providers; this plugin applies Choice/Score/Noul plus confidence thresholds and shadow mode.",
        code: {
          lang: "json5",
          content: `{
  plugins: {
    entries: {
      "jev-harness": {
        enabled: true,
        config: {
          mode: "live",
          gateExec: true,
          gateTools: false,
          toolAllowlist: ["web_search", "read"],
          knownSafeCommands: ["ls", "pwd", "git status", "git diff"],
        },
      },
    },
  },
}`,
        },
      },
      {
        h: "Choose jev-claw vs jev-harness vs decisionModel",
        body:
          "Use jev-claw when you need multi-model routing labels (cheap vs frontier, second opinion). Use jev-harness when you need pre-tool or pre-shell gates with recipes and shadow evals. Use the bundled decisionModel provider when you want host-native typed evaluation via typesafe_evaluate without a separate plugin tool surface.",
      },
      envSection("OpenClaw plugin processes"),
      {
        h: "Pitfalls",
        body:
          "jev-claw documents OpenClaw >= 2026.9.0 and Node 24+. Prefer TYPESAFE_API_KEY in the environment or ~/.config/typesafe/api_key where the plugin supports it. jev-harness is not affiliated with TypeSafe or OpenClaw Foundation; read license and maintenance on GitHub. Start in shadow mode when tuning policies so Jev logs actions without changing live behavior.",
      },
    ],
    faq: [
      {
        question: "Does Jev replace OpenClaw's chat model?",
        answer:
          "No. Plugins and decisionModel roles handle structured decisions. Generative coding and conversation stay on your selected OpenClaw providers.",
      },
      {
        question: "Where is jev-harness source?",
        answer:
          "The npm package and GitHub repo are github.com/AntonioCoppe/jev-harness. The OpenClaw plugin page describes how it maps recipes to plugin tools.",
      },
      {
        question: "What routes does jev_route return?",
        answer:
          "openclawdir documents route labels such as cheap, main, architect, debugger, reviewer, claude-builder, claude-critic, and frontier, plus task_type and risk enums. Verify the current table in the plugin listing before hard-coding policies.",
      },
      {
        question: "Can I run both jev-claw and jev-harness?",
        answer:
          "Yes, with clear ownership: routing vs gating. Avoid duplicate gates on the same action without coordinating policy order in OpenClaw config.",
      },
    ],
    relatedCatalogSlugs: ["antoniocoppe-jev-harness"],
    relatedAgentSlugs: ["hermes", "claude-code-desktop-cowork"],
    sources: [
      { label: "OpenClaw docs", url: "https://docs.openclaw.ai" },
      { label: "jev-claw plugin listing", url: "https://openclawdir.com/plugins/jev-claw-zp0spu" },
      { label: "jev-harness plugin listing", url: "https://openclawdir.com/plugins/jev-harness-7xg6sd" },
      { label: "jev-harness library README", url: "https://github.com/AntonioCoppe/jev-harness" },
      { label: "OpenClaw Chronicles: TypeSafe decision models", url: "https://openclawchronicles.com/posts/openclaw-2026-9-19-typesafe-decision-models/" },
    ],
  },

  "claude-code-desktop-cowork": {
    slug: "claude-code-desktop-cowork",
    title: "Claude Code, Desktop, and Cowork + Jev",
    tagline: "Plugins, MCP connectors, and TypeSafe skills on Anthropic's agent stack.",
    seoTitle: "Claude Code and Cowork + Jev: MCP and skills",
    seoDescription:
      "Wire Jev into Claude Code and Cowork with typesafe-ai/skills, jev-judge-mcp, typesafe-mcp, and jevwire. Keys, install commands, and Cowork notes.",
    whyJev:
      "Claude products already support MCP connectors and skills. Jev fits where Claude would otherwise guess a label in prose: moderation, routing, verification, and pre-tool gates. TypeSafe publishes an official agent skill; community MCP servers expose evaluate or judge tools.",
    sections: [
      {
        h: "What this stack is",
        body:
          "Claude Code is Anthropic's terminal agent for software work. Claude Desktop includes Cowork, an agentic workspace that shares Claude Code's architecture for multi-step knowledge work on local files. Cowork loads connectors (MCP), skills, and plugins from Customize on claude.ai, synced at session start. It does not read Claude Code's ~/.claude directory unless you add the same capability in Customize.",
      },
      {
        h: "Official TypeSafe agent skill",
        body:
          "typesafe-ai/skills is the maintained skill for designing System One workflows. Claude Code can install it as a marketplace plugin; other agents use npx skills add.",
        code: {
          lang: "bash",
          content: `claude plugin marketplace add typesafe-ai/skills
claude plugin install typesafe@typesafe-ai

# Other agents:
npx skills add typesafe-ai/skills --skill typesafe-ai`,
        },
      },
      {
        h: "jev-judge-mcp (single judge tool)",
        body:
          "gecm0/jev-judge-mcp registers one MCP tool, judge, for narrow typed questions over evidence you supply. Claude Code can install marketplace + plugin typesafe@jev in one step (server and skill bundled). Also supports generic stdio MCP config for Desktop.",
        code: {
          lang: "bash",
          content: `claude plugin marketplace add gecm0/jev-judge-mcp
claude plugin install typesafe@jev

npx skills add gecm0/jev-judge-mcp --skill jev
npx skills add typesafe-ai/skills --skill typesafe-ai`,
        },
      },
      {
        h: "typesafe-mcp evaluate (Go MCP server)",
        body:
          "itsmostafa/typesafe-mcp exposes an evaluate tool and can register with Claude Code, Claude Desktop, and Codex via evaluate setup mcp. It targets POST /v1/systemone (or OpenRouter decisions when configured).",
        code: {
          lang: "bash",
          content: `curl -fsSL https://raw.githubusercontent.com/itsmostafa/typesafe-mcp/main/install.sh | sh
TYPESAFE_API_KEY=your-key evaluate setup mcp`,
        },
      },
      {
        h: "jevwire hooks (Brainwires)",
        body:
          "Brainwires/jevwire ships MCP tools (jev_evaluate, jev_rank, jev_verify, jev_gate_action, and others) plus a Claude Code plugin whose hooks run at harness boundaries. Install via /plugin marketplace add Brainwires/jevwire and set TYPESAFE_API_KEY in plugin settings.",
      },
      {
        h: "Cowork-specific notes",
        body:
          "Cowork supports the same connectors and skills model as other Claude products: add MCP servers in Customize, enable skills, or install role plugins from Anthropic's knowledge-work-plugins repo. Pair a Jev MCP connector with typesafe-ai/skills the same way Canva or Notion ship connector plus skill playbooks. Cowork changelog documents on-demand MCP tool loading (toolSearchEnabled) to reduce context from large tool schemas.",
      },
      envSection("Claude Code, Desktop, and Cowork sessions"),
      {
        h: "Pitfalls",
        body:
          "Do not install jev-judge-mcp twice (plugin plus manual claude mcp add) or you will duplicate servers. Codex config may embed literal keys in TOML; prefer exporting TYPESAFE_API_KEY in the launching shell when possible. jev-judge-mcp does not load .env files. For Cowork, skills that exist only under ~/.claude must be added in Customize to appear in Cowork sessions.",
      },
    ],
    faq: [
      {
        question: "Does Cowork use Claude Code MCP config on disk?",
        answer:
          "Cowork syncs enabled connectors and skills from Customize on your claude.ai account at session start, not from ~/.claude automatically.",
      },
      {
        question: "Which MCP should I pick?",
        answer:
          "jev-judge-mcp if you want one opinionated judge tool and skill. typesafe-mcp if you want a single evaluate tool with multi-client setup script. jevwire if you want hook-based gates plus multiple tools.",
      },
      {
        question: "Can Desktop use the same plugin marketplace entries as Code?",
        answer:
          "MCP connectors are supported across Claude products; exact UI paths differ. Follow each README for Claude Code vs Desktop registration.",
      },
      {
        question: "Where is Claude MCP documentation?",
        answer:
          "See code.claude.com/docs for MCP quickstart and connector patterns.",
      },
      {
        question: "Does the TypeSafe skill call the API by itself?",
        answer:
          "The skill teaches workflow design and points to docs. You still need an SDK, gateway, or MCP tool for live inference.",
      },
    ],
    relatedCatalogSlugs: [
      "typesafe-ai-skills",
      "itsmostafa-typesafe-mcp",
      "brainwires-jevwire",
      "rashedint32-jev-mcp",
      "belazy167-typesafe-mod",
      "shivampansuriya-jev-skill-gate",
    ],
    relatedAgentSlugs: ["codex-and-opencode", "cursor-mcp-and-skills"],
    sources: [
      { label: "typesafe-ai/skills README", url: "https://github.com/typesafe-ai/skills" },
      { label: "TypeSafe agent skill docs", url: "https://docs.typesafe.ai/agent-skill" },
      { label: "jev-judge-mcp README", url: "https://github.com/gecm0/jev-judge-mcp" },
      { label: "typesafe-mcp README", url: "https://github.com/itsmostafa/typesafe-mcp" },
      { label: "Cowork overview", url: "https://claude.com/docs/cowork/overview" },
      { label: "Claude MCP quickstart", url: "https://code.claude.com/docs/en/mcp-quickstart" },
    ],
  },

  "codex-and-opencode": {
    slug: "codex-and-opencode",
    title: "Codex and OpenCode + Jev",
    tagline: "A judge tool, a local gateway, and OpenCode plugins. Pick by client and version.",
    seoTitle: "Jev with Codex and OpenCode: plugins, MCP, routers",
    seoDescription:
      "Jev for Codex and OpenCode: the jev-judge-mcp server, the jev-gateway proxy, and OpenCode plugins by version. jev-codex-router is archived.",
    whyJev:
      "Codex and OpenCode spend a large model on small decisions. Jev can take some of them: which tool comes next, whether evidence supports a claim, or which model a prompt needs.\n\nThe tools below are community projects. The right one depends on your client and, for OpenCode, on whether you run version 1 or 2.\n\nVersions and commands come from each README and npm, read on 26 December 2026. We did not run them ourselves.",
    sections: [
      {
        h: "Which one to install",
        body:
          "Codex or OpenCode, and you want a tool the agent can ask: jev-judge-mcp.\n\nCodex or OpenCode 1, and you want Jev to pick the next tool on every turn: jev-gateway.\n\nOpenCode 2, and you want Jev in permission checks: opencode-openjev.\n\nOpenCode 2, and you want a cheaper model for easy prompts: opencode-jev-router-plugin.\n\nCodex, and you were looking for jev-codex-router: it is archived. See below.",
      },
      {
        h: "jev-codex-router (archived)",
        body:
          "0xNatoshi/jev-codex-router picked a Codex model and reasoning effort for each turn with Jev. Its owner archived the repository on 24 September 2026, so it is read-only and gets no fixes.\n\nIt was built for the Codex desktop app on macOS.\n\njev-gateway is the closest project we list for Codex, but it is not a replacement. It picks the next tool, not the model or the effort.",
        links: [
          { href: "/tools/0xnatoshi-jev-codex-router", label: "jev-codex-router" },
          { href: "/tools/vinilana-jev-gateway", label: "jev-gateway" },
        ],
      },
      {
        h: "jev-judge-mcp install",
        body:
          "jev-judge-mcp is an MCP server with one tool, judge. You give it evidence and typed questions, and Jev returns probabilities. It does not write code or text.\n\nExport TYPESAFE_API_KEY in the shell that starts Codex or OpenCode, run the line for your client, then restart it. The jev skill teaches the agent when to call judge. The typesafe-ai skill is TypeSafe's own.\n\nThe server does not load .env files. In OpenCode config you can reference the key as {env:TYPESAFE_API_KEY}. Codex takes literal text in its env table, so keep the key in the shell instead.\n\nThe version on npm was 0.5.2, from 20 September 2026.",
        code: {
          lang: "bash",
          content: `export TYPESAFE_API_KEY="tsk_..."

codex mcp add jev -- npx -y jev-judge-mcp
opencode mcp add jev -- npx -y jev-judge-mcp

npx skills add gecm0/jev-judge-mcp --skill jev
npx skills add typesafe-ai/skills --skill typesafe-ai`,
        },
      },
      {
        h: "jev-gateway for Codex and OpenCode 1",
        body:
          "jev-gateway runs a proxy on your own machine. On each turn that has tools, it asks Jev which one fits, then passes the request to your usual model.\n\nStart it with jev-codex in place of codex, or jev-opencode in place of opencode. It leaves your Codex and OpenCode config folders alone, so the plain commands work as before.\n\nIt needs Node.js 22.15 or newer and a Jev key from TypeSafe, OpenRouter, Vercel AI Gateway, or OpenCode Zen. If Jev is down or slow, the request goes to your model without it.\n\nThe README says OpenCode 2 is out of scope. The version on npm was 0.6.0, from 23 November 2026.",
        code: {
          lang: "bash",
          content: `npm install -g jev-gateway
jev-codex      # in place of codex
jev-opencode   # in place of opencode`,
        },
      },
      {
        h: "Jev plugins for OpenCode 2",
        body:
          "opencode-openjev uses Jev for permission checks and, if you turn it on, for model routing. By default it runs through your connected OpenCode account and needs no TypeSafe key. If a check fails, your normal permission setting applies. Add it to opencode.json as below. On OpenCode 1, pin opencode-openjev@0.1.2.\n\nopencode-jev-router-plugin sends each prompt to Jev through OpenRouter and switches the session to a cheap or a strong model. You choose both models in its options. To install it, add opencode-jev-router-plugin@0.1.0 to the same plugins list.\n\nnitoba/opencode-jev-router shortens the list of tools the model sees. Its README calls it alpha. Install it with opencode plugin add github:nitoba/opencode-jev-router. The npm package called opencode-jev-router is a different project.",
        code: {
          lang: "json",
          content: `{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["opencode-openjev"]
}`,
        },
      },
      {
        h: "Pitfalls",
        body:
          "Check your OpenCode version first. The router plugins above need version 2, and jev-gateway supports only version 1.\n\nRestart the client after you add an MCP server, or judge will not appear in the tool list.\n\nThese tools send parts of your prompts, tool lists, or evidence to whichever provider serves Jev. Read the README before you use one on private code.\n\njev-latest moves to new versions over time. Set TYPESAFE_MODEL for jev-judge-mcp if you need the same version every time.",
      },
    ],
    faq: [
      {
        question: "Is jev-codex-router still maintained?",
        answer:
          "No. The repository was archived on 24 September 2026 and is read-only. The code is still public, but it gets no fixes.",
      },
      {
        question: "How do I use Jev with OpenCode?",
        answer:
          "For a judge tool, run opencode mcp add jev -- npx -y jev-judge-mcp. For Jev inside OpenCode's own decisions, use opencode-openjev on version 2. On version 1 you can start OpenCode through jev-gateway with jev-opencode.",
      },
      {
        question: "Is there a Jev plugin for Codex?",
        answer:
          "TypeSafe publishes an official skill, typesafe-ai/skills, which teaches an agent about Jev. To call Jev from Codex, add the jev-judge-mcp server with codex mcp add, or start Codex through jev-gateway with jev-codex.",
      },
      {
        question: "Can Jev write code for me in Codex?",
        answer:
          "No. Jev answers typed questions. The main model in Codex still writes the code.",
      },
    ],
    relatedCatalogSlugs: [
      "vinilana-jev-gateway",
      "0xnatoshi-jev-codex-router",
      "itsmostafa-typesafe-mcp",
      "brainwires-jevwire",
    ],
    relatedAgentSlugs: ["claude-code-desktop-cowork", "cursor-mcp-and-skills"],
    sources: [
      { label: "jev-judge-mcp README", url: "https://github.com/gecm0/jev-judge-mcp" },
      { label: "typesafe-ai/skills", url: "https://github.com/typesafe-ai/skills" },
      { label: "jev-gateway README", url: "https://github.com/vinilana/jev-gateway" },
      { label: "jev-codex-router (archived)", url: "https://github.com/0xNatoshi/jev-codex-router" },
      { label: "opencode-openjev README", url: "https://github.com/darwintechlab/openjev" },
      { label: "opencode-jev-router-plugin README", url: "https://github.com/emmdim/opencode-jev-router-plugin" },
      { label: "nitoba/opencode-jev-router README", url: "https://github.com/nitoba/opencode-jev-router" },
    ],
  },

  "cursor-mcp-and-skills": {
    slug: "cursor-mcp-and-skills",
    title: "Cursor, Grok, and agent skills + Jev",
    tagline: "MCP in Cursor settings, TypeSafe skills in the agent, no imaginary Grok-only APIs.",
    seoTitle: "Cursor agents + Jev: MCP servers and skills",
    seoDescription:
      "Add jev-mcp to Cursor MCP config, install typesafe-ai/skills for Cloud Agents, and use Jev beside Grok or other models without custom Grok Bot APIs.",
    whyJev:
      "Cursor agents and Grok-powered bots still need gates: which skill to load, whether a command is safe, whether to escalate. Jev does that with probabilities; the editor's model does the talking.",
    sections: [
      {
        h: "What Cursor provides",
        body:
          "Cursor is an AI-native editor with chat, Cloud Agents, MCP server configuration, and agent skills (SKILL.md) loaded for compatible agent modes. There is no separate documented Grok Bot API for Jev: when you use Grok as a model inside Cursor or related X integrations, wire Jev the same way you would for any other model (MCP tools and skills).",
      },
      {
        h: "Register Jev MCP in Cursor",
        body:
          "Community MCP servers document a Cursor mcpServers block. blakestone-x/jev-mcp is a common starting point (classify, score, check via uvx). Set TYPESAFE_API_KEY in the env block or your shell.",
        code: {
          lang: "json",
          content: `{
  "mcpServers": {
    "jev": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/blakestone-x/jev-mcp@v0.2.1", "jev-mcp"],
      "env": { "TYPESAFE_API_KEY": "..." }
    }
  }
}`,
        },
      },
      {
        h: "Agent skills in Cursor",
        body:
          "Install TypeSafe's official skill so the agent learns System One patterns before calling tools:",
        code: {
          lang: "bash",
          content: `npx skills add typesafe-ai/skills --skill typesafe-ai
# Optional judge playbook:
npx skills add gecm0/jev-judge-mcp --skill jev`,
        },
      },
      {
        h: "jevwire and other MCP toolkits",
        body:
          "Brainwires/jevwire documents multiple tools (jev_evaluate, jev_rank, jev_verify, jev_gate_action) and npm package jevwire for Streamable MCP. rashedInt32/jev-mcp and burnigtm/jev-mcp are alternate servers listed in the directory; compare tool surfaces before picking one.",
      },
      {
        h: "Grok in the loop",
        body:
          "Demos such as pixelml-av-grok-jev show Grok generating answers while Jev filters evidence and checks support. That pattern is application-level (RAG plus refiner), not a Cursor-built Grok feature. In Cursor, you might use Grok as the chat model while Jev MCP tools handle decide steps; keep responsibilities split.",
      },
      {
        h: "Cloud Agents and keys",
        body:
          "Cloud Agents need secrets in the environment the remote worker uses, not only your laptop shell. Follow Cursor documentation for MCP and env injection on cloud runs. Rotate keys if they ever appear in committed mcp.json.",
      },
      envSection("Cursor MCP and agent processes"),
      {
        h: "Pitfalls",
        body:
          "Pin MCP package versions (git tags or npm versions) so builds do not drift. MCP tools are not automatic: the model must call them unless you use a separate hook-based plugin on Claude Code. Avoid stuffing every Jev MCP schema into context when you only need judge; pick one server. Read each server's license and data handling before sending production content.",
      },
    ],
    faq: [
      {
        question: "Is there a Grok Bot-only Jev SDK?",
        answer:
          "We did not find one. Use standard TypeSafe credentials and documented MCP or HTTP APIs regardless of which chat model Cursor selects.",
      },
      {
        question: "Cursor vs Claude Code for jev-judge?",
        answer:
          "jev-judge-mcp targets Claude Code, Codex, and OpenCode explicitly. Cursor users typically register the same stdio server manually in MCP settings.",
      },
      {
        question: "Which jev-mcp fork?",
        answer:
          "blakestone-x/jev-mcp documents Cursor config. arunav25 and rashedInt32 forks add benchmarking or extra tools; read README diffs on the catalog detail pages.",
      },
      {
        question: "Skills vs MCP in Cursor?",
        answer:
          "Skills steer prompting and workflow design. MCP executes typed calls. Use both when the agent needs to know when to judge and a tool to do it.",
      },
      {
        question: "Gateway instead of direct TypeSafe?",
        answer:
          "See /learn/vercel-ai-gateway for AI_GATEWAY_API_KEY and model ids when your stack already routes through Vercel.",
      },
    ],
    relatedCatalogSlugs: [
      "blakestone-x-jev-mcp",
      "brainwires-jevwire",
      "rashedint32-jev-mcp",
      "typesafe-ai-skills",
      "browser-use-jev-ultrafast",
    ],
    relatedAgentSlugs: ["claude-code-desktop-cowork", "hermes", "cline-and-roo", "github-copilot-agent"],
    sources: [
      { label: "blakestone-x/jev-mcp README", url: "https://github.com/blakestone-x/jev-mcp" },
      { label: "typesafe-ai/skills", url: "https://github.com/typesafe-ai/skills" },
      { label: "jev-judge-mcp README", url: "https://github.com/gecm0/jev-judge-mcp" },
      { label: "Cursor MCP docs", url: "https://docs.cursor.com/context/mcp" },
      { label: "TypeSafe System One docs", url: "https://docs.typesafe.ai/concepts/system-one" },
    ],
  },
};

export const agentGuides: Record<AgentGuideSlug, AgentGuide> = {
  ...agentGuidesBatch1,
  ...agentGuidesBatch2,
};

export function getAgentGuide(slug: string): AgentGuide | undefined {
  if (!(agentGuideSlugs as readonly string[]).includes(slug)) return undefined;
  return agentGuides[slug as AgentGuideSlug];
}

export function agentGuidePath(slug?: string): string {
  if (!slug || slug === agentGuidesHubSlug) return `/guides/${agentGuidesHubSlug}`;
  return `/guides/${agentGuidesHubSlug}/${slug}`;
}
