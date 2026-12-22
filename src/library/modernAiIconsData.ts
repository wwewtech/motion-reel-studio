// Verified 2026 official SVGs (with multi-variant light/dark/wordmark/macOS files)
// Sources: github.com/MiniMax-AI/minimax-code, github.com/deepseek-ai/deepseek-harness, onorca.dev,
// official product domains (augmentcode.com, factory.ai, jules.google, coderabbit.ai, modal.com, stagehand.dev, etc.),
// and pheralb/svgl (api.svgl.app).
// Static SVG files live in /public/assets/modern-ai/

export interface IconVariantFile {
  key: string;
  label: string;
  file: string;
  isMono: boolean;
  isWordmark?: boolean;
}

export interface ModernAiAssetRecord {
  slug: string;
  title: string;
  file: string;
  lightFile?: string;
  isMono: boolean;
  category: "agents" | "ai" | "desktop" | "dev";
  sourceLabel: string;
  tags: string;
  variants: IconVariantFile[];
}

export const MODERN_AI_ASSETS: ModernAiAssetRecord[] = [
  {
    "slug": "minimax-code",
    "title": "MiniMax Code",
    "file": "minimax-code--wordmark-dark.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "github.com/MiniMax-AI/minimax-code",
    "tags": "minimax code mcode cli agent harness china ai coding",
    "variants": [
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "minimax-code--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "minimax-code--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ],
    "lightFile": "minimax-code--wordmark-light.svg"
  },
  {
    "slug": "deepseek-harness",
    "title": "DeepSeek Harness (dsh)",
    "file": "deepseek-harness--dark.svg",
    "isMono": true,
    "category": "agents",
    "sourceLabel": "github.com/deepseek-ai/deepseek-harness",
    "tags": "deepseek harness dsh cli agent cordis plugin coding",
    "variants": [
      {
        "key": "dark",
        "label": "Глиф (прозрачный)",
        "file": "deepseek-harness--dark.svg",
        "isMono": true
      },
      {
        "key": "light",
        "label": "Глиф (Light)",
        "file": "deepseek-harness--light.svg",
        "isMono": true
      },
      {
        "key": "icon",
        "label": "App Tile",
        "file": "deepseek-harness--icon.svg",
        "isMono": false
      },
      {
        "key": "macos",
        "label": "macOS App",
        "file": "deepseek-harness--macos.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "deepseek-harness--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ],
    "lightFile": "deepseek-harness--light.svg"
  },
  {
    "slug": "orca-dev",
    "title": "Orca Dev",
    "file": "orca-dev--default.svg",
    "isMono": true,
    "category": "agents",
    "sourceLabel": "onorca.dev (Official SVG)",
    "tags": "orca dev onorca multi-agent orchestrator worktree cli desktop coding",
    "variants": [
      {
        "key": "default",
        "label": "Логотип",
        "file": "orca-dev--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "augment-code",
    "title": "Augment Code",
    "file": "augment-code--icon.svg",
    "isMono": true,
    "category": "agents",
    "sourceLabel": "augmentcode.com (Official SVG)",
    "tags": "augment code agent ide coding assistant",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "augment-code--icon.svg",
        "isMono": true
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "augment-code--wordmark.svg",
        "isMono": true,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "factory-droid",
    "title": "Factory (Droid)",
    "file": "factory-droid--icon.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "factory.ai (Official SVG)",
    "tags": "factory droid autonomous coding agent cli",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "factory-droid--icon.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "google-jules",
    "title": "Google Jules",
    "file": "google-jules--icon.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "jules.google (Official SVG)",
    "tags": "google jules async coding agent github cli",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "google-jules--icon.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "coderabbit",
    "title": "CodeRabbit",
    "file": "coderabbit--icon.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "coderabbit.ai (Press Kit SVG)",
    "tags": "coderabbit code review pr ai agent github",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "coderabbit--icon.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "coderabbit--wordmark.svg",
        "isMono": true,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "modal-compute",
    "title": "Modal",
    "file": "modal-compute--icon.svg",
    "isMono": false,
    "category": "dev",
    "sourceLabel": "modal.com (Brand SVG)",
    "tags": "modal serverless gpu sandbox cloud ai python",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "modal-compute--icon.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "modal-compute--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "composio",
    "title": "Composio",
    "file": "composio--icon.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "composio.dev (Official SVG)",
    "tags": "composio mcp tools agent integrations sdk",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "composio--icon.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "qodo",
    "title": "Qodo (ex-CodiumAI)",
    "file": "qodo--wordmark.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "qodo.ai (Official SVG)",
    "tags": "qodo codiumai code review test agent pr",
    "variants": [
      {
        "key": "wordmark",
        "label": "Логотип",
        "file": "qodo--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "greptile",
    "title": "Greptile",
    "file": "greptile--icon.svg",
    "isMono": true,
    "category": "agents",
    "sourceLabel": "greptile.com (Official SVG)",
    "tags": "greptile ai code review codebase graph agent",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "greptile--icon.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "graphite-dev",
    "title": "Graphite (Diamond AI)",
    "file": "graphite-dev--icon.svg",
    "isMono": true,
    "category": "agents",
    "sourceLabel": "graphite.dev (Official SVG)",
    "tags": "graphite diamond stacked pr code review git",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "graphite-dev--icon.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "browserbase",
    "title": "Browserbase",
    "file": "browserbase--color.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "stagehand.dev / browserbase.com (Brand SVG)",
    "tags": "browserbase headless browser agent sandbox",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "browserbase--color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "browserbase--mono.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "stagehand",
    "title": "Stagehand",
    "file": "stagehand--icon.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "stagehand.dev (Brand SVG)",
    "tags": "stagehand browser automation ai agent playwright",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "stagehand--icon.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "stagehand--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "continue-dev",
    "title": "Continue",
    "file": "continue-dev--wordmark.svg",
    "isMono": true,
    "category": "agents",
    "sourceLabel": "continue.dev (Official SVG)",
    "tags": "continue dev open source ai coding assistant vscode jetbrains",
    "variants": [
      {
        "key": "wordmark",
        "label": "Логотип",
        "file": "continue-dev--wordmark.svg",
        "isMono": true,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "langfuse",
    "title": "Langfuse",
    "file": "langfuse--icon.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "langfuse.com (Official SVG)",
    "tags": "langfuse llm observability tracing evals prompt",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "langfuse--icon.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "elevenlabs-official",
    "title": "ElevenLabs (2026)",
    "file": "elevenlabs-official--icon.svg",
    "isMono": true,
    "category": "ai",
    "sourceLabel": "elevenlabs.io (Official SVG)",
    "tags": "elevenlabs voice tts audio speech ai",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "elevenlabs-official--icon.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "vapi-ai",
    "title": "Vapi",
    "file": "vapi-ai--icon.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "vapi.ai (Official SVG)",
    "tags": "vapi voice ai agent realtime telephony",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "vapi-ai--icon.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "exa-ai",
    "title": "Exa AI",
    "file": "exa-ai--icon.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "exa.ai (Official SVG)",
    "tags": "exa neural search api rag web agent",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "exa-ai--icon.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "tavily-ai",
    "title": "Tavily",
    "file": "tavily-ai--color.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "tavily.com (Official SVG)",
    "tags": "tavily search api rag mcp agent",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "tavily-ai--color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "tavily-ai--mono.svg",
        "isMono": true
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "tavily-ai--wordmark.svg",
        "isMono": true,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "vibe-kanban",
    "title": "Vibe Kanban",
    "file": "vibe-kanban--icon.svg",
    "isMono": true,
    "category": "agents",
    "sourceLabel": "vibekanban.com (Official SVG)",
    "tags": "vibe kanban multi-agent orchestrator claude code codex tasks",
    "variants": [
      {
        "key": "icon",
        "label": "Логотип",
        "file": "vibe-kanban--icon.svg",
        "isMono": true,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "dia-browser",
    "title": "Dia Browser",
    "file": "dia-browser--icon.svg",
    "isMono": true,
    "category": "desktop",
    "sourceLabel": "diabrowser.com (Official SVG)",
    "tags": "dia browser arc browser company ai desktop",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "dia-browser--icon.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "wispr-flow",
    "title": "Wispr Flow",
    "file": "wispr-flow--icon.svg",
    "isMono": true,
    "category": "desktop",
    "sourceLabel": "wisprflow.ai (Official SVG)",
    "tags": "wispr flow voice dictation ai desktop macos",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "wispr-flow--icon.svg",
        "isMono": true,
        "isWordmark": true
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "wispr-flow--wordmark.svg",
        "isMono": true,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "amp-sourcegraph",
    "title": "Amp (Sourcegraph)",
    "file": "amp-sourcegraph--icon.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "ampcode.com (Official SVG)",
    "tags": "amp sourcegraph coding agent cli ide",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "amp-sourcegraph--icon.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "z-ai-glm",
    "title": "Z.ai (GLM)",
    "file": "z-ai-glm--icon.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "z.ai (Official SVG)",
    "tags": "z.ai zai glm zhipu china llm coding model",
    "variants": [
      {
        "key": "icon",
        "label": "Логотип",
        "file": "z-ai-glm--icon.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "paperclip-ai",
    "title": "Paperclip",
    "file": "paperclip-ai--icon.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "paperclip.ing (Official SVG)",
    "tags": "paperclip ai agent orchestration harness opencode",
    "variants": [
      {
        "key": "icon",
        "label": "Иконка",
        "file": "paperclip-ai--icon.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-zed",
    "title": "Zed",
    "file": "svgl-zed--dark.svg",
    "lightFile": "svgl-zed--light.svg",
    "isMono": false,
    "category": "desktop",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "zed editor ide rust ai coding",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-zed--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-zed--light.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-ghostty",
    "title": "Ghostty",
    "file": "svgl-ghostty--default.svg",
    "isMono": false,
    "category": "desktop",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "ghostty terminal cli mitchell hashimoto",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-ghostty--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-ghostty--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-ghostty--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-bolt",
    "title": "Bolt.new",
    "file": "svgl-bolt--dark.svg",
    "lightFile": "svgl-bolt--light.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "bolt new stackblitz ai app builder coding",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-bolt--dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-bolt--light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-conductor",
    "title": "Conductor",
    "file": "svgl-conductor--dark.svg",
    "lightFile": "svgl-conductor--light.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "conductor multi-agent orchestrator claude code macos",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-conductor--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-conductor--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-conductor--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-conductor--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-opencode",
    "title": "OpenCode",
    "file": "svgl-opencode--dark.svg",
    "lightFile": "svgl-opencode--light.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "opencode cli terminal coding agent byok",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-opencode--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-opencode--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-opencode--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-opencode--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-openclaw",
    "title": "OpenClaw",
    "file": "svgl-openclaw--default.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "openclaw ai agent harness automation",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-openclaw--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-kilo-code",
    "title": "Kilo Code",
    "file": "svgl-kilo-code--dark.svg",
    "lightFile": "svgl-kilo-code--light.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "kilo code vscode coding agent",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-kilo-code--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-kilo-code--light.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-kiro",
    "title": "Kiro",
    "file": "svgl-kiro--default.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "kiro aws spec coding agent ide",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-kiro--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-kiro--wordmark-dark.svg",
        "isMono": true,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-kiro--wordmark-light.svg",
        "isMono": true,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-granola",
    "title": "Granola",
    "file": "svgl-granola--dark.svg",
    "lightFile": "svgl-granola--light.svg",
    "isMono": false,
    "category": "desktop",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "granola ai meeting notes macos",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-granola--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-granola--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-granola--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-granola--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-firecrawl",
    "title": "Firecrawl",
    "file": "svgl-firecrawl--dark.svg",
    "lightFile": "svgl-firecrawl--light.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "firecrawl web scraping markdown rag mcp",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-firecrawl--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-firecrawl--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-firecrawl--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-firecrawl--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-manus",
    "title": "Manus",
    "file": "svgl-manus--dark.svg",
    "lightFile": "svgl-manus--light.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "manus autonomous general ai agent",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-manus--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-manus--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-manus--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-manus--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-mastra",
    "title": "Mastra",
    "file": "svgl-mastra--dark.svg",
    "lightFile": "svgl-mastra--light.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "mastra typescript ai agent framework",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-mastra--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-mastra--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-mastra--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-mastra--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-firebase-studio",
    "title": "Firebase Studio",
    "file": "svgl-firebase-studio--default.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "firebase studio google idx ai ide",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-firebase-studio--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-claude-code",
    "title": "Claude Code (svgl)",
    "file": "svgl-claude-code--default.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "claude code anthropic cli agent 2026",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-claude-code--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-codex",
    "title": "Codex (svgl)",
    "file": "svgl-codex--dark.svg",
    "lightFile": "svgl-codex--light.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "codex openai coding agent 2026",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-codex--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-codex--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-codex--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-codex--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-cursor",
    "title": "Cursor (svgl)",
    "file": "svgl-cursor--dark.svg",
    "lightFile": "svgl-cursor--light.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "cursor ide editor ai 2026",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-cursor--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-cursor--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-cursor--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-cursor--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-windsurf",
    "title": "Windsurf (svgl)",
    "file": "svgl-windsurf--dark.svg",
    "lightFile": "svgl-windsurf--light.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "windsurf codeium ide agent 2026",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-windsurf--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-windsurf--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-windsurf--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-windsurf--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-devin",
    "title": "Devin (svgl)",
    "file": "svgl-devin--default.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "devin cognition ai software engineer 2026",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-devin--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-lovable",
    "title": "Lovable (svgl)",
    "file": "svgl-lovable--default.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "lovable gpt engineer app builder 2026",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-lovable--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-v0",
    "title": "v0 (Vercel)",
    "file": "svgl-v0--dark.svg",
    "lightFile": "svgl-v0--light.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "v0 vercel ui generator 2026",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-v0--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-v0--light.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-replit",
    "title": "Replit (svgl)",
    "file": "svgl-replit--default.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "replit agent cloud ide 2026",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-replit--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-replit--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-replit--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-warp",
    "title": "Warp (svgl)",
    "file": "svgl-warp--default.svg",
    "isMono": false,
    "category": "desktop",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "warp ai terminal cli 2026",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-warp--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-linear",
    "title": "Linear",
    "file": "svgl-linear--default.svg",
    "isMono": false,
    "category": "desktop",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "linear issues project tracker",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-linear--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-raycast",
    "title": "Raycast",
    "file": "svgl-raycast--default.svg",
    "isMono": false,
    "category": "desktop",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "raycast macos launcher ai commands",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-raycast--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-raycast--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-raycast--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-arc",
    "title": "Arc",
    "file": "svgl-arc--dark.svg",
    "lightFile": "svgl-arc--light.svg",
    "isMono": false,
    "category": "desktop",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "arc browser desktop",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-arc--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-arc--light.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-zen-browser",
    "title": "Zen Browser",
    "file": "svgl-zen-browser--dark.svg",
    "lightFile": "svgl-zen-browser--light.svg",
    "isMono": false,
    "category": "desktop",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "zen browser firefox desktop",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-zen-browser--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-zen-browser--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-zen-browser--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-zen-browser--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-obsidian",
    "title": "Obsidian",
    "file": "svgl-obsidian--default.svg",
    "isMono": false,
    "category": "desktop",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "obsidian notes markdown knowledge base",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-obsidian--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-posthog",
    "title": "PostHog",
    "file": "svgl-posthog--default.svg",
    "isMono": false,
    "category": "dev",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "posthog product analytics feature flags",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-posthog--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-posthog--wordmark-dark.svg",
        "isMono": true,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-posthog--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-supabase",
    "title": "Supabase",
    "file": "svgl-supabase--default.svg",
    "isMono": false,
    "category": "dev",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "supabase postgres auth realtime database",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-supabase--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-supabase--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-supabase--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-convex",
    "title": "Convex",
    "file": "svgl-convex--default.svg",
    "isMono": false,
    "category": "dev",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "convex realtime backend database typescript",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-convex--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-convex--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-convex--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-turso",
    "title": "Turso",
    "file": "svgl-turso--dark.svg",
    "lightFile": "svgl-turso--light.svg",
    "isMono": false,
    "category": "dev",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "turso libsql sqlite edge database",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-turso--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-turso--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-turso--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-turso--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-neon",
    "title": "Neon",
    "file": "svgl-neon--default.svg",
    "isMono": false,
    "category": "dev",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "neon serverless postgres database",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-neon--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-neon--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-neon--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-upstash",
    "title": "Upstash",
    "file": "svgl-upstash--default.svg",
    "isMono": false,
    "category": "dev",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "upstash serverless redis kafka",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-upstash--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-inngest",
    "title": "Inngest",
    "file": "svgl-inngest--dark.svg",
    "lightFile": "svgl-inngest--light.svg",
    "isMono": false,
    "category": "dev",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "inngest durable workflows queue agent",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-inngest--dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-inngest--light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-openrouter",
    "title": "OpenRouter (svgl)",
    "file": "svgl-openrouter--dark.svg",
    "lightFile": "svgl-openrouter--light.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "openrouter unified llm api gateway 2026",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-openrouter--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-openrouter--light.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-qdrant",
    "title": "Qdrant",
    "file": "svgl-qdrant--dark.svg",
    "lightFile": "svgl-qdrant--light.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "qdrant vector database rag embeddings",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-qdrant--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-qdrant--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-qdrant--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-qdrant--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-model-context-protocol",
    "title": "MCP (svgl)",
    "file": "svgl-model-context-protocol--dark.svg",
    "lightFile": "svgl-model-context-protocol--light.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "mcp model context protocol anthropic tools",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-model-context-protocol--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-model-context-protocol--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-model-context-protocol--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-model-context-protocol--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-grok",
    "title": "Grok (svgl)",
    "file": "svgl-grok--dark.svg",
    "lightFile": "svgl-grok--light.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "grok xai model 2026",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-grok--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-grok--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-grok--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-grok--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-xai",
    "title": "xAI (svgl)",
    "file": "svgl-xai--dark.svg",
    "lightFile": "svgl-xai--light.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "xai grok elon musk 2026",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-xai--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-xai--light.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-deepseek",
    "title": "DeepSeek (svgl)",
    "file": "svgl-deepseek--default.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "deepseek china llm r1 v3 2026",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-deepseek--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "svgl-deepseek--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-openai",
    "title": "OpenAI (svgl)",
    "file": "svgl-openai--dark.svg",
    "lightFile": "svgl-openai--light.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "openai chatgpt gpt codex 2026",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-openai--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-openai--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-openai--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-openai--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-anthropic",
    "title": "Anthropic (svgl)",
    "file": "svgl-anthropic--dark.svg",
    "lightFile": "svgl-anthropic--light.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "anthropic claude 2026",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-anthropic--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-anthropic--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-anthropic--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-anthropic--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-claude-ai",
    "title": "Claude AI (svgl)",
    "file": "svgl-claude-ai--default.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "claude ai anthropic wordmark 2026",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-claude-ai--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-claude-ai--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-claude-ai--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-gemini",
    "title": "Gemini (svgl)",
    "file": "svgl-gemini--default.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "gemini google ai 2026",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-gemini--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "svgl-gemini--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-mistral-ai",
    "title": "Mistral AI (svgl)",
    "file": "svgl-mistral-ai--default.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "mistral ai europe france codestral 2026",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-mistral-ai--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "svgl-mistral-ai--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-perplexity-ai",
    "title": "Perplexity AI (svgl)",
    "file": "svgl-perplexity-ai--default.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "perplexity ai search comet 2026",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-perplexity-ai--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-perplexity-ai--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-perplexity-ai--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-kimi",
    "title": "Kimi (svgl)",
    "file": "svgl-kimi--default.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "kimi moonshot china ai 2026",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-kimi--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-kimi--wordmark-dark.svg",
        "isMono": true,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-kimi--wordmark-light.svg",
        "isMono": true,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-qwen",
    "title": "Qwen (svgl)",
    "file": "svgl-qwen--dark.svg",
    "lightFile": "svgl-qwen--light.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "qwen alibaba china coding model 2026",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-qwen--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-qwen--light.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-nvidia",
    "title": "NVIDIA (svgl)",
    "file": "svgl-nvidia--dark.svg",
    "lightFile": "svgl-nvidia--light.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "nvidia gpu cuda blackwell 2026",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-nvidia--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-nvidia--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-nvidia--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-nvidia--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-sourcegraph",
    "title": "Sourcegraph",
    "file": "svgl-sourcegraph--default.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "sourcegraph cody amp code search",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-sourcegraph--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-cody",
    "title": "Cody",
    "file": "svgl-cody--default.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "cody sourcegraph coding assistant",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-cody--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-amazon-q",
    "title": "Amazon Q",
    "file": "svgl-amazon-q--default.svg",
    "isMono": false,
    "category": "agents",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "amazon q aws developer cli agent",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-amazon-q--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-open-webui",
    "title": "Open WebUI",
    "file": "svgl-open-webui--default.svg",
    "isMono": true,
    "category": "desktop",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "open webui local llm chat ollama",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-open-webui--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "svgl-ollama",
    "title": "Ollama",
    "file": "svgl-ollama--dark.svg",
    "lightFile": "svgl-ollama--light.svg",
    "isMono": false,
    "category": "desktop",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "ollama local llm cli runner",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-ollama--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-ollama--light.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "svgl-cerebras",
    "title": "Cerebras",
    "file": "svgl-cerebras--dark.svg",
    "lightFile": "svgl-cerebras--light.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "cerebras fast inference wafer chip",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "svgl-cerebras--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "svgl-cerebras--light.svg",
        "isMono": false
      },
      {
        "key": "wordmark-dark",
        "label": "Wordmark (Dark)",
        "file": "svgl-cerebras--wordmark-dark.svg",
        "isMono": false,
        "isWordmark": true
      },
      {
        "key": "wordmark-light",
        "label": "Wordmark (Light)",
        "file": "svgl-cerebras--wordmark-light.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "svgl-pi",
    "title": "Pi",
    "file": "svgl-pi--default.svg",
    "isMono": false,
    "category": "ai",
    "sourceLabel": "svgl.app (pheralb/svgl 2026)",
    "tags": "pi inflection ai coding",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "svgl-pi--default.svg",
        "isMono": false
      }
    ]
  }
];
