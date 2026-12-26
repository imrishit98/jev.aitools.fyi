import type { AgentGuide } from "@/data/agent-guides-types";
import { envSection } from "@/data/agent-guides-env";

export const agentGuideBatch2Slugs = [
  "langchain-langgraph",
  "cline-and-roo",
  "github-copilot-agent",
  "devin-desktop",
  "browser-computer-use",
] as const;

export type AgentGuideBatch2Slug = (typeof agentGuideBatch2Slugs)[number];

export const agentGuidesBatch2: Record<AgentGuideBatch2Slug, AgentGuide> = {
  "langchain-langgraph": {
    slug: "langchain-langgraph",
    title: "LangChain and LangGraph + Jev",
    tagline:
      "TypeSafeClassifier in your graph, experimental middleware for routing and Auto Mode gates, no fake chat classifiers.",
    seoTitle: "LangChain + Jev: typesafe classifier and middleware",
    seoDescription:
      "Install langchain-typesafe and use Choice, Score, and Noul with TypeSafeClassifier, plus router or auto-mode middleware. Patterns, pitfalls, and catalog links.",
    whyJev:
      "LangGraph loops burn a full LLM call every time you need a label, a route, or a pre-tool risk check. Jev returns typed probabilities in one parallel request. The official langchain-typesafe package wraps that as a LangChain Runnable plus optional agent middleware, so your Python harness stays boring and your bills stay smaller.",
    sections: [
      {
        h: "What LangChain and LangGraph give you",
        body:
          "LangChain is the provider-agnostic composition layer for agents: tools, messages, runnables, and tracing. LangGraph adds durable state machines on top when you need checkpoints and branching. Jev does not replace either stack. It sits on the decide edges where you would otherwise prompt a chat model for YES/NO or pick-one answers.",
      },
      {
        h: "Install langchain-typesafe",
        body:
          "The PyPI package langchain-typesafe is maintained by LangChain. Set TYPESAFE_API_KEY before invoking. For experimental middleware (ModelRouterMiddleware, AutoModeMiddleware), install the experimental extra documented on PyPI.",
        code: {
          lang: "bash",
          content: `uv add langchain-typesafe
# Middleware (APIs under langchain_typesafe.experimental may change):
uv add "langchain-typesafe[experimental]"
export TYPESAFE_API_KEY="tsk_..."`,
        },
      },
      {
        h: "TypeSafeClassifier and parallel questions",
        body:
          "TypeSafeClassifier is a LangChain Runnable. Pass a ClassifierRequest with state (text, structured JSON, or LangChain messages) and a questions map built from Choice, Score, and Noul helpers. invoke and ainvoke return separate answer objects per question. System One evaluates questions in parallel, so adding nouls costs little compared to chaining chat calls.",
        code: {
          lang: "python",
          content: `from langchain_typesafe import Choice, Noul, Score, TypeSafeClassifier

classifier = TypeSafeClassifier()

result = classifier.invoke({
    "state": "Deploy failed twice; customers see 500s. Can someone look now?",
    "questions": {
        "department": Choice(
            instructions="Which team should own this?",
            criteria={
                "billing": "Payments or subscriptions",
                "technical": "Product or integration failure",
            },
        ),
        "urgent": Noul(instructions="Does this need attention right now?"),
        "severity": Score(
            instructions="How severe is the outage?",
            criteria=["low", "medium", "high"],
        ),
    },
})`,
        },
      },
      {
        h: "ModelRouterMiddleware (model pick once per run)",
        body:
          "LangChain's Building a Harness with Jev post walks through ModelRouterMiddleware: define ModelChoice entries with model ids and criteria, add instructions for cost-aware routing, and attach the middleware when you create_agent. The router classifies the latest human message once per agent run and stores the full ChoiceAnswer in agent state so probabilities remain visible in traces.",
        code: {
          lang: "python",
          content: `from langchain.agents import create_agent
from langchain_typesafe.experimental.middleware import (
    ModelChoice,
    ModelRouterMiddleware,
)

router = ModelRouterMiddleware(
    choices={
        "fast": ModelChoice(
            model="openai:gpt-5-mini",
            criteria="Simple, well-scoped tasks.",
        ),
        "powerful": ModelChoice(
            model="openai:gpt-5",
            criteria="Architecture and high-stakes debugging.",
        ),
    },
    instructions="Choose the least costly model that can complete the task.",
)

agent = create_agent("openai:gpt-5-mini", middleware=[router])`,
        },
      },
      {
        h: "AutoModeMiddleware (block risky tools)",
        body:
          "AutoModeMiddleware classifies configured tools before execution. Pass tool names or BaseTool instances, tune NoulCriteria for what counts as risky versus read-only, and let Jev return a ToolMessage error when risk crosses the threshold. This mirrors the harness gate pattern described in LangChain's Jev post, but stays in your open Python code instead of a closed IDE plugin.",
        code: {
          lang: "python",
          content: `from langchain_typesafe import NoulCriteria
from langchain_typesafe.experimental.middleware import AutoModeMiddleware

auto_mode = AutoModeMiddleware(
    tools=["bash"],
    criteria=NoulCriteria(
        true="The call writes, deletes, publishes, or changes access.",
        false="The call only reads public or user-provided data.",
    ),
)`,
        },
      },
      {
        h: "LangGraph nodes without middleware",
        body:
          "When you already have a LangGraph node, call TypeSafeClassifier directly inside the node. Keep state serialization explicit: BaseMessage lists are converted to role/content objects automatically, but business fields you add stay yours. Compose final branching in Python using thresholds on nouls and choice probabilities, not by parsing model prose.",
      },
      envSection("LangChain agent processes and notebooks"),
      {
        h: "Pitfalls",
        body:
          "Experimental middleware APIs may change without notice; pin versions in production. TypeSafeClassifier is not a text generator: do not ask it to draft user emails. Catch TypeSafeRateLimitError when you need retry metadata; LangChain model errors still apply for shared handling. Read the LangChain blog post for product claims; this guide sticks to integration shapes from PyPI and public docs.",
      },
    ],
    faq: [
      {
        question: "Does langchain-typesafe require LangGraph?",
        answer:
          "No. TypeSafeClassifier works in any Runnable pipeline. Middleware targets LangChain create_agent flows documented on PyPI.",
      },
      {
        question: "Where is the official LangChain Jev walkthrough?",
        answer:
          "LangChain published Building a Harness with Jev at langchain.com/blog/building-a-harness-with-jev with routing and Auto Mode examples.",
      },
      {
        question: "Can I route models every turn instead of once per run?",
        answer:
          "ModelRouterMiddleware documents once-per-run classification of the latest human message. For per-turn routing in other hosts, see directory routers such as jev-router or OpenClaw jev-claw.",
      },
      {
        question: "LangChain vs MCP for the same gate?",
        answer:
          "Middleware runs inside your Python service. MCP reflex tools (system1-mcp fast_guard, typesafe-mcp evaluate) attach to IDE agents. Pick the surface your operator actually uses.",
      },
      {
        question: "What model id should I pass?",
        answer:
          "TypeSafeClassifier uses TypeSafe defaults unless you override them in client configuration. Pin jev-latest or a versioned id to match your compliance notes.",
      },
    ],
    relatedCatalogSlugs: [
      "vercel-eve",
      "classifier-dev",
      "typesafe-ai-skills",
      "antoniocoppe-jev-harness",
    ],
    relatedAgentSlugs: ["openclaw", "codex-and-opencode", "cursor-mcp-and-skills"],
    sources: [
      { label: "Building a Harness with Jev (LangChain)", url: "https://www.langchain.com/blog/building-a-harness-with-jev" },
      { label: "langchain-typesafe on PyPI", url: "https://pypi.org/project/langchain-typesafe" },
      { label: "LangChain TypeSafe integration docs", url: "https://docs.langchain.com/oss/python/integrations/providers/typesafe" },
      { label: "TypeSafe System One concepts", url: "https://docs.typesafe.ai/concepts/system-one" },
    ],
  },

  "cline-and-roo": {
    slug: "cline-and-roo",
    title: "Cline and Roo Code + Jev",
    tagline: "MCP reflex tools in the VS Code sidebar agent. system1-mcp installer or typed evaluate servers.",
    seoTitle: "Cline and Roo + Jev: MCP reflex and evaluate",
    seoDescription:
      "Wire Jev into Cline and Roo via system1-mcp uvx install, itsmostafa/typesafe-mcp, or jev-mcp. cline_mcp_settings.json, tool surfaces, env keys, and pitfalls.",
    whyJev:
      "Cline and Roo are VS Code agents that happily run terminal commands if you let them. That is exactly when you want a reflex layer: block destructive rm -rf moments, pick among three config files, or verify test output without another 2k-token monologue.",
    sections: [
      {
        h: "What Cline and Roo are",
        body:
          "Cline is an open VS Code extension agent with MCP server management in the Cline panel (stacked servers icon, Configure tab). Roo Code is a popular fork with a similar MCP story and compatible mcpServers JSON. Both speak stdio MCP and can load community servers alongside built-in tools. Cline CLI reads ~/.cline/data/settings/cline_mcp_settings.json (see Cline configuration docs on GitHub).",
      },
      {
        h: "Fastest path: system1-mcp installer",
        body:
          "The system1-mcp PyPI package documents uvx system1-mcp install with autodetection for Cline, Roo Code, Cursor, Claude Desktop, Windsurf, and other hosts. It registers four reflex tools: fast_guard, fast_judge, fast_verify, and fast_score. Keys resolve from TYPESAFE_API_KEY, ~/.system1/config.json, or workspace .env per the README.",
        code: {
          lang: "bash",
          content: `uvx system1-mcp install
# Or non-interactive:
uvx system1-mcp install --api-key tsk_...
uvx system1-mcp doctor`,
        },
      },
      {
        h: "Manual MCP block (Cline / Roo)",
        body:
          "If you prefer hand-edited JSON, open Cline MCP Servers, Configure MCP Servers, and add an mcpServers entry. Roo uses the same top-level mcpServers shape in its MCP settings UI. Prefer env interpolation (${env:TYPESAFE_API_KEY}) where supported instead of pasting secrets into committed files.",
        code: {
          lang: "json",
          content: `{
  "mcpServers": {
    "system1": {
      "command": "uvx",
      "args": ["system1-mcp"],
      "env": {
        "TYPESAFE_API_KEY": "\${env:TYPESAFE_API_KEY}"
      },
      "disabled": false,
      "autoApprove": []
    }
  }
}`,
        },
      },
      {
        h: "typesafe-mcp evaluate (single evaluate tool)",
        body:
          "itsmostafa/typesafe-mcp exposes evaluate for POST /v1/systemone shaped calls. Install via the project install.sh, then evaluate setup mcp when the README documents your client. Tool names differ from system1-mcp: you get a general evaluate surface rather than fast_guard presets.",
        code: {
          lang: "bash",
          content: `curl -fsSL https://raw.githubusercontent.com/itsmostafa/typesafe-mcp/main/install.sh | sh
export TYPESAFE_API_KEY="tsk_..."
evaluate setup mcp`,
        },
      },
      {
        h: "blakestone-x/jev-mcp (classify, score, check)",
        body:
          "blakestone-x/jev-mcp documents Cursor-style uvx git installs and exposes jev-oriented tools (classify, score, check) for agents that want lower-level System One calls. Compare tool schemas before enabling two Jev servers at once, or the model will drown in duplicates.",
      },
      {
        h: "Teach the agent to call reflex tools",
        body:
          "MCP registration alone does not force usage. system1-mcp ships AGENTS.md guidance: call fast_guard before shell commands, fast_judge when choosing among candidates, fast_verify on logs. Paste the snippet into your repo CLAUDE.md, AGENTS.md, or Cline custom instructions so the reflex layer runs on the hot path.",
      },
      envSection("Cline, Roo, and uvx MCP child processes"),
      {
        h: "Pitfalls",
        body:
          "Cline CLI MCP paths differ from the VS Code extension file; verify ~/.cline/data/settings/cline_mcp_settings.json for CLI runs. Restart or reconnect MCP after edits. fast_* tools are advisory: your harness still owns final execution. Do not enable both system1-mcp and a second full Jev MCP server unless you need both tool shapes.",
      },
    ],
    faq: [
      {
        question: "Does Roo use the same MCP file as Cline?",
        answer:
          "Roo documents its own MCP settings path in the Roo UI, but the JSON schema matches Claude-style mcpServers blocks. system1-mcp install targets both when autodetect succeeds.",
      },
      {
        question: "fast_guard vs evaluate?",
        answer:
          "fast_guard is a preset shell safety tool in system1-mcp. evaluate is the generic System One caller in typesafe-mcp. Pick presets for IDE reflexes, evaluate when you design custom question maps in code.",
      },
      {
        question: "Can Cline auto-approve Jev tools?",
        answer:
          "Cline MCP settings support autoApprove lists per server. Only auto-approve read-only tools you trust; keep fast_guard approval on if your policy requires human eyes on blocks.",
      },
      {
        question: "Where are Cline MCP docs?",
        answer:
          "See Cline docs/mcp/mcp-overview.mdx on GitHub for Configure MCP Servers, remote streamableHttp servers, and CLI notes.",
      },
      {
        question: "Roo-only features?",
        answer:
          "Roo adds product-specific modes and prompts, but Jev wiring is the same MCP contract. Re-run system1-mcp doctor after Roo updates if tools disappear.",
      },
    ],
    relatedCatalogSlugs: [
      "itsmostafa-typesafe-mcp",
      "blakestone-x-jev-mcp",
      "rashedint32-jev-mcp",
      "typesafe-ai-skills",
    ],
    relatedAgentSlugs: ["cursor-mcp-and-skills", "github-copilot-agent", "devin-desktop"],
    sources: [
      { label: "system1-mcp on PyPI", url: "https://pypi.org/project/system1-mcp" },
      { label: "system1-mcp README", url: "https://github.com/ericmaddox/system1-mcp" },
      { label: "typesafe-mcp README", url: "https://github.com/itsmostafa/typesafe-mcp" },
      { label: "Cline MCP overview", url: "https://github.com/cline/cline/blob/main/docs/mcp/mcp-overview.mdx" },
      { label: "Cline CLI configuration", url: "https://github.com/cline/cline/blob/main/docs/cline-cli/configuration.mdx" },
    ],
  },

  "github-copilot-agent": {
    slug: "github-copilot-agent",
    title: "GitHub Copilot Agent Mode + Jev",
    tagline: "The current file is .mcp.json with mcpServers. The older .vscode/mcp.json uses servers.",
    seoTitle: "GitHub Copilot Agent + Jev: MCP in VS Code",
    seoDescription:
      "Jev in VS Code runs as an MCP server for GitHub Copilot. Add it to .mcp.json under mcpServers. Older .vscode/mcp.json setups can migrate.",
    whyJev:
      "Jev in VS Code is an MCP server that GitHub Copilot can call. It is not a model you pick in Copilot Chat.\n\nTo use Jev with GitHub Copilot, save a TypeSafe key, add a Jev MCP server to .mcp.json in your project, and ask Copilot to use one of its tools.\n\nTools such as system1-mcp fast_guard return a typed check, so the agent does not invent a yes or no from a paragraph.\n\nThe steps below follow the VS Code docs dated 15 December 2026, which we read on 26 December 2026. We did not run them ourselves.",
    sections: [
      {
        h: "Jev in VS Code",
        body:
          "These steps use system1-mcp, a community MCP server for Jev. It runs through uvx, which comes with uv, and needs Python 3.10 or newer.\n\n1. Save your TypeSafe key once: uvx system1-mcp config set-key. The key stays in your home folder, not in the project.\n\n2. Create .mcp.json in the root folder of your project with the entry below. The top-level key is mcpServers.\n\n3. In Copilot Chat, choose Copilot as the session target. If VS Code asks you to trust the server, review it first, because a local MCP server runs code on your machine.\n\n4. Check that it works. Ask for something small and name the server, for example: use system1 fast_guard to check the command git status. Then expand the tool call. An answer without a tool call does not prove the connection.\n\nTo have Jev in every project, add the server for your user instead. Run Chat: Open Customizations, open MCP Servers, select Add Server, choose Command (stdio), enter uvx system1-mcp and a server ID, then choose Global and Copilot Global.\n\nIf your VS Code has no session target menu, it may be an older version. Update it. If you cannot, put the same command and args under a servers key in .vscode/mcp.json, click Start, and select Agent in Copilot Chat.",
        code: {
          lang: "json",
          content: `{
  "mcpServers": {
    "system1": {
      "type": "stdio",
      "command": "uvx",
      "args": ["system1-mcp"],
      "tools": ["*"]
    }
  }
}`,
        },
      },
      {
        h: "Already using .vscode/mcp.json",
        body:
          "Many older guides, including earlier versions of this page, put Jev in .vscode/mcp.json under a servers key.\n\nThe VS Code docs now call that file, and the mcp.json in your VS Code profile, a deprecated format kept for existing setups. They say not to use it for new Copilot configurations.\n\nOne reason an old Jev setup can stop showing up is the key prompt. Copilot sessions do not read .vscode/mcp.json directly. VS Code can forward some servers from it, but not one that asks for a key with ${input:...}.\n\nTo move it, run Chat: Open Customizations, open MCP Servers, and select Migrate. Workspace servers go to .mcp.json. Profile servers go to your Copilot user file.\n\nPassword prompts do not migrate. With system1-mcp, save the key with config set-key. With other servers, reference an environment variable in braces, as below, and set it on the machine that runs the server.",
        code: {
          lang: "json",
          content: `"env": {
  "TYPESAFE_API_KEY": "\${TYPESAFE_API_KEY}"
}`,
        },
      },
      {
        h: "Check the key and the tools",
        body:
          "Run doctor when the tools are missing or every call fails. It reports the Python version, the key status, and whether the live API answers.\n\nsystem1-mcp looks for the key in the process environment first, then in ~/.system1/config.json, then in a .env file in the workspace.\n\nIt adds four tools. fast_guard checks a command before it runs. fast_judge picks one option from a list. fast_verify checks a claim against evidence. fast_score rates something on a scale.\n\nThe results are advice. Adding the server does not force Copilot to call fast_guard. The README suggests a line in AGENTS.md that tells the agent to call it before shell commands.\n\nThe version on PyPI on 26 December 2026 was 0.2.1, from 4 October 2026.",
        code: {
          lang: "bash",
          content: `uvx system1-mcp config set-key
uvx system1-mcp config show
uvx system1-mcp doctor`,
        },
      },
      {
        h: "Other Jev MCP servers",
        body:
          "Any stdio Jev server can use the same .mcp.json shape. Change the command and args.\n\njev-judge-mcp has one judge tool. Its command is npx and its args are -y and jev-judge-mcp. It needs TYPESAFE_API_KEY in the environment and does not load .env files. Pass the key with the env block shown above.\n\ntypesafe-mcp, now in the system-one-connector repository, has one evaluate tool. Its setup command covers Claude Code, Claude Desktop, Codex, and Hermes, not VS Code. For Copilot, add it by hand with the full path to the evaluate binary and the single argument mcp.",
      },
      {
        h: "Copilot CLI and cloud coding agent",
        body:
          "Copilot CLI has its own command for adding a server, shown below. It saves to ~/.copilot/mcp-config.json, the Copilot user file that the VS Code docs also name.\n\nThe CLI reads .mcp.json and .github/mcp.json in a project too. If one folder has both, .mcp.json wins. Project servers load only after you trust the folder.\n\nThe CLI does not read .vscode/mcp.json.\n\nCopilot cloud agent is set up on GitHub instead. A repository admin pastes an mcpServers block on GitHub under Settings, Copilot, MCP servers. Secrets named there need the COPILOT_MCP_ prefix.",
        code: {
          lang: "bash",
          content: `copilot mcp add system1 -- uvx system1-mcp`,
        },
      },
      {
        h: "Pitfalls",
        body:
          "Do not put a live key in .mcp.json. Teams often commit that file.\n\nThe two formats are not interchangeable. mcpServers belongs in .mcp.json, and servers belongs in .vscode/mcp.json.\n\nWrite ${NAME} with braces. VS Code's MCP client treats a bare $NAME as plain text.\n\nIn a remote or Dev Container session, the server runs on that host. uv, the key, and your Copilot user file have to be there too.\n\nOn Copilot Business or Enterprise, the MCP servers in Copilot policy is off by default. Ask an admin to turn it on if no server loads.",
      },
    ],
    faq: [
      {
        question: "How do I use Jev in VS Code?",
        answer:
          "Save a TypeSafe key with uvx system1-mcp config set-key, add system1-mcp under mcpServers in .mcp.json at the root of your project, choose Copilot as the session target, and ask it to use a system1 tool. Expand the tool call to confirm that Jev answered.",
      },
      {
        question: "What is Jev in VS Code?",
        answer:
          "Jev in VS Code is an MCP server that Copilot can call, usually system1-mcp or the evaluate server. It gives Copilot typed checks. It does not replace the model that writes your code.",
      },
      {
        question: "Is .vscode/mcp.json still supported?",
        answer:
          "It still exists for older setups, but the VS Code docs dated 15 December 2026 call it deprecated and say to use .mcp.json or the Copilot user file for new ones. Servers that ask for a key with an input prompt are not passed on to Copilot sessions.",
      },
      {
        question: "Does Copilot Agent call Jev automatically?",
        answer:
          "Not reliably. Copilot decides when to call a tool, and it may ask you to approve the call. Name the tool in your request, or add a line to AGENTS.md that tells the agent to call fast_guard before shell commands.",
      },
      {
        question: "Can I use jev-judge-mcp?",
        answer:
          "Yes. In .mcp.json, add a server under mcpServers with the command npx and the args -y and jev-judge-mcp. Add the env block shown above, which passes ${TYPESAFE_API_KEY}, and set that variable in the environment that starts VS Code.",
      },
    ],
    relatedCatalogSlugs: [
      "itsmostafa-typesafe-mcp",
      "blakestone-x-jev-mcp",
      "typesafe-ai-skills",
      "brainwires-jevwire",
    ],
    relatedAgentSlugs: ["cline-and-roo", "cursor-mcp-and-skills", "devin-desktop", "codex-and-opencode", "hermes"],
    sources: [
      { label: "VS Code docs: MCP configuration reference", url: "https://github.com/microsoft/vscode-docs/blob/main/docs/agents/reference/mcp-configuration.md" },
      { label: "VS Code docs: add MCP servers", url: "https://github.com/microsoft/vscode-docs/blob/main/docs/agent-customization/mcp-servers.md" },
      { label: "VS Code docs: migrate customizations", url: "https://github.com/microsoft/vscode-docs/blob/main/docs/agent-customization/migrate-customizations.md" },
      { label: "GitHub Docs: Extending Copilot Chat with MCP", url: "https://docs.github.com/en/copilot/customizing-copilot/using-model-context-protocol/extending-copilot-chat-with-mcp" },
      { label: "GitHub Docs: MCP servers for Copilot CLI", url: "https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers" },
      { label: "GitHub Docs: MCP servers for your repository", url: "https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/extend-coding-agent-with-mcp" },
      { label: "system1-mcp README", url: "https://github.com/ericmaddox/system1-mcp" },
      { label: "system1-mcp on PyPI", url: "https://pypi.org/project/system1-mcp" },
      { label: "jev-judge-mcp README", url: "https://github.com/gecm0/jev-judge-mcp" },
      { label: "system-one-connector configuration", url: "https://github.com/itsmostafa/system-one-connector/blob/main/docs/configuration.md" },
      { label: "TypeSafe console", url: "https://console.typesafe.ai/" },
    ],
  },

  "devin-desktop": {
    slug: "devin-desktop",
    title: "Devin Desktop + Jev",
    tagline: "Windsurf became Devin Desktop. MCP reflex beside Devin Local, Claude, and Codex agents.",
    seoTitle: "Devin Desktop + Jev: MCP reflex on the IDE",
    seoDescription:
      "Pair Jev with Devin Desktop (ex-Windsurf) via system1-mcp MCP install, multi-agent ACP surfaces, and catalog MCP listings. No invented native plugins.",
    whyJev:
      "Devin Desktop is a command center for many agents at once. Each agent can still cheerfully run the wrong shell command. A shared MCP reflex layer (fast_guard, evaluate, or classify tools) gives every model the same calibrated gate without waiting for a vendor-specific Jev plugin.",
    sections: [
      {
        h: "Devin Desktop and the Windsurf rename",
        body:
          "Cognition rebranded Windsurf to Devin Desktop: same IDE foundation, new Agent Command Center (Spaces, boards, multi-session management). devin.ai/desktop states existing plans, extensions, and settings migrate over the air. JetBrains Windsurf builds remain available separately per their FAQ.",
      },
      {
        h: "ACP and multiple agents",
        body:
          "Devin Desktop advertises Agent Client Protocol (ACP) support so you can run Devin Local, Claude, Codex, and custom agents in one surface. Jev does not replace those models. It sits in MCP tools they can all call: one reflex install, many agent personalities.",
      },
      {
        h: "Verified path: system1-mcp",
        body:
          "We did not find a first-party Devin-native Jev plugin in public READMEs. The verified integration is MCP: system1-mcp install lists Windsurf in its autodetected IDE set (the pre-rename name Devin Desktop inherited). Use uvx system1-mcp install or manual mcpServers blocks per your host's MCP docs.",
        code: {
          lang: "bash",
          content: `export TYPESAFE_API_KEY="tsk_..."
uvx system1-mcp install
uvx system1-mcp doctor`,
        },
      },
      {
        h: "Manual MCP entry",
        body:
          "Devin Desktop continues Windsurf-style MCP configuration for extensions and MCP servers shown on the marketing site (Slack, Linear, Stripe, and others). Add a local stdio server alongside them:",
        code: {
          lang: "json",
          content: `{
  "mcpServers": {
    "system1": {
      "command": "uvx",
      "args": ["system1-mcp"],
      "env": {
        "TYPESAFE_API_KEY": "\${env:TYPESAFE_API_KEY}"
      }
    }
  }
}`,
        },
      },
      {
        h: "Community MCP listings",
        body:
          "Devin Desktop's ecosystem page highlights third-party MCP servers. itsmostafa/typesafe-mcp and blakestone-x/jev-mcp are directory listings you can register the same way as other MCP integrations. Read each README for tool names (evaluate vs classify vs fast_guard).",
      },
      {
        h: "Spaces and shared context",
        body:
          "Spaces share git worktrees and context across agents. Put AGENTS.md reflex rules in the repo so every agent session in a Space sees the same fast_guard instructions, not just one local chat thread.",
      },
      envSection("Devin Desktop MCP subprocesses"),
      {
        h: "Pitfalls",
        body:
          "Installer strings may still say Windsurf while the product says Devin Desktop; rerun doctor after major upgrades. Do not assume cloud Devin sessions share your laptop MCP config. MCP tools are advisory: Spaces with parallel agents need consistent policy text or one agent may approve what another blocked.",
      },
    ],
    faq: [
      {
        question: "Is there an official Devin Jev extension?",
        answer:
          "We did not find one in public READMEs indexed here. Use MCP servers documented on PyPI or the catalog.",
      },
      {
        question: "Windsurf MCP configs after rename?",
        answer:
          "Devin Desktop FAQ says settings carry over OTA. Validate MCP entries with system1-mcp doctor after updating.",
      },
      {
        question: "Devin Local vs Desktop Jev?",
        answer:
          "Cloud Devin products use different connector models. This guide focuses on Desktop MCP on your machine.",
      },
      {
        question: "Can I use LangChain middleware instead?",
        answer:
          "Only inside Python services you control. Desktop agents need MCP or HTTP tools, not in-process LangChain middleware.",
      },
      {
        question: "Which tool preset should I pick?",
        answer:
          "system1-mcp fast_* tools for IDE reflexes. typesafe-mcp evaluate when you design custom parallel questions.",
      },
    ],
    relatedCatalogSlugs: [
      "itsmostafa-typesafe-mcp",
      "blakestone-x-jev-mcp",
      "brainwires-jevwire",
      "typesafe-ai-skills",
    ],
    relatedAgentSlugs: ["cline-and-roo", "github-copilot-agent", "cursor-mcp-and-skills"],
    sources: [
      { label: "Devin Desktop", url: "https://devin.ai/desktop" },
      { label: "system1-mcp README", url: "https://github.com/ericmaddox/system1-mcp" },
      { label: "system1-mcp on PyPI", url: "https://pypi.org/project/system1-mcp" },
      { label: "typesafe-mcp README", url: "https://github.com/itsmostafa/typesafe-mcp" },
    ],
  },

  "browser-computer-use": {
    slug: "browser-computer-use",
    title: "Browser and computer-use agents + Jev",
    tagline: "Jev picks the next click or risk gate; the small LLM types only when the DOM demands it.",
    seoTitle: "Browser agents + Jev: ultrafast ops and gates",
    seoDescription:
      "Pair Jev with Browser Use and computer-use stacks: next-action Choice, risk nouls, and demos for ultrafast browser use and typesafe-computer-use.",
    whyJev:
      "Browser agents tempt you to let a frontier model read the entire DOM every step. That is slow, expensive, and oddly good at clicking the wrong button with confidence. Jev classifies the next operation, scores risk, and verifies success with parallel nouls while a tiny model handles literal typing.",
    sections: [
      {
        h: "The ultrafast pattern",
        body:
          "Directory demos such as browser-use-jev-ultrafast describe a split brain: Jev chooses the browser operation and target in one System One call; a small LLM only appears when the page needs text entry. LangChain's Jev post highlights similar fractions-of-a-cent browser loops from the community. The pattern is always the same: decide with Jev, generate language only when necessary.",
      },
      {
        h: "Question shapes on the loop",
        body:
          "Typical harnesses ask a Choice for the next action enum (click, scroll, type, wait, done), Score for urgency or layout complexity, and Noul checks for login walls, captchas, or destructive confirmations. Pack them into one System One request so step latency stays flat as you add gates.",
        code: {
          lang: "json",
          content: `{
  "state": {
    "url": "https://example.com/checkout",
    "visible_text": "Confirm purchase $499",
    "last_action": "click_pay"
  },
  "questions": {
    "next_op": {
      "type": "choice",
      "instructions": "Pick the safest next browser operation",
      "criteria": {
        "confirm": "Proceed only if policy allows",
        "back": "Return to cart review",
        "halt": "Stop and ask the human"
      }
    },
    "high_risk": {
      "type": "noul",
      "instructions": "Would this step spend money or delete data?"
    }
  }
}`,
        },
      },
      {
        h: "Catalog projects to study",
        body:
          "browser-use-jev-ultrafast is the flagship Browser Use plus Jev demo in this directory. awlevin-typesafe-computer-use and computer-use-built-on-jev show computer-use variants. opencode-browser-use-powered-by-jev wires similar ideas into OpenCode. Read each repo README for install and model requirements before production use.",
      },
      {
        h: "MCP reflex for operator agents",
        body:
          "When the browser driver runs inside an IDE agent (Cursor, Cline, Copilot), attach system1-mcp or typesafe-mcp so the operator can fast_guard risky shell commands around the automation script, fast_verify log lines, or evaluate custom nouls on scraped text before clicking.",
      },
      {
        h: "Risk gates humans still want",
        body:
          "Even perfect classifiers should not auto-submit wire transfers. Keep hard blocks in code for domains you never automate, and use Jev probabilities as soft gates (thresholds, second opinion routes) documented in /learn/system-one.",
      },
      envSection("browser automation runners and MCP sidecars"),
      {
        h: "Pitfalls",
        body:
          "DOM snapshots leak PII into TypeSafe state; redact before sending. Computer-use stacks change quickly; pin browser-use and driver versions when you fork a demo. Do not treat demo throughput claims as your SLA. Verify captcha and 2FA handling in your own environment.",
      },
    ],
    faq: [
      {
        question: "Does Jev drive the browser directly?",
        answer:
          "No. Your harness calls Jev for decisions, then invokes Playwright, Browser Use, or OS automation APIs based on the typed answer.",
      },
      {
        question: "Where is browser-use-jev-ultrafast?",
        answer:
          "Listed in this directory under browser-computer-use category with a live demo link when the maintainer provides one.",
      },
      {
        question: "Computer use vs browser only?",
        answer:
          "Computer-use agents add OS-level actions. The same Choice, Score, and Noul pattern applies; state payloads just include screenshots or accessibility trees.",
      },
      {
        question: "Can I combine with LangChain middleware?",
        answer:
          "Yes in Python services. AutoModeMiddleware can block risky tool calls in the agent graph while Jev also picks browser ops in a custom node.",
      },
      {
        question: "OpenClaw jev-harness browser recipes?",
        answer:
          "jev-harness documents browser next-action recipes for OpenClaw. See the OpenClaw guide for plugin config; this guide focuses on Browser Use style repos in the catalog.",
      },
    ],
    relatedCatalogSlugs: [
      "browser-use-jev-ultrafast",
      "awlevin-typesafe-computer-use",
      "jkudish-jev-browser",
    ],
    relatedAgentSlugs: ["openclaw", "langchain-langgraph", "cursor-mcp-and-skills"],
    sources: [
      { label: "Building a Harness with Jev (browser mention)", url: "https://www.langchain.com/blog/building-a-harness-with-jev" },
      { label: "TypeSafe System One docs", url: "https://docs.typesafe.ai/concepts/system-one" },
      { label: "Browser Use project", url: "https://github.com/browser-use/browser-use" },
    ],
  },
};
