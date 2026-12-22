// Auto-extracted verbatim from installed @lobehub/icons-static-svg v1.107.0 (github.com/lobehub/lobe-icons)
// All 1001 official SVG variants live in /public/assets/lobe-icons/ (plus /dark/ for color+currentColor SVGs)

export interface LobeVariantFile {
  key: string;
  label: string;
  file: string;
  isMono: boolean;
  hasDarkVariant?: boolean;
}

export interface LobeIconRecord {
  slug: string;
  title: string;
  file: string;
  isMono: boolean;
  hasColor: boolean;
  hasDarkVariant?: boolean;
  category: "agents" | "ai" | "desktop";
  variants: LobeVariantFile[];
}

export const LOBE_ICONS: LobeIconRecord[] = [
  {
    "slug": "claudecode",
    "title": "Claude Code",
    "file": "claudecode-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "claudecode-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "claudecode.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "claudecode-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "claude",
    "title": "Claude",
    "file": "claude-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "claude-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "claude.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "claude-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "anthropic",
    "title": "Anthropic",
    "file": "anthropic.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "anthropic.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "anthropic-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "codex",
    "title": "Codex",
    "file": "codex-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "codex-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "codex.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "codex-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "openai",
    "title": "OpenAI",
    "file": "openai.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "openai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "openai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "geminicli",
    "title": "Gemini CLI",
    "file": "geminicli-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "geminicli-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "geminicli.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "geminicli-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "gemini",
    "title": "Gemini",
    "file": "gemini-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "gemini-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "gemini.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "gemini-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "cursor",
    "title": "Cursor",
    "file": "cursor.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "cursor.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "cursor-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "windsurf",
    "title": "Windsurf",
    "file": "windsurf.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "windsurf.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "windsurf-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "cline",
    "title": "Cline",
    "file": "cline.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "cline.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "cline-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "roocode",
    "title": "RooCode",
    "file": "roocode.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "roocode.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "roocode-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "kilocode",
    "title": "Kilo Code",
    "file": "kilocode.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "kilocode.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "kilocode-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "opencode",
    "title": "opencode",
    "file": "opencode.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "opencode.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "opencode-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "openhands",
    "title": "OpenHands",
    "file": "openhands-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "openhands-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "openhands.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "openhands-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "openclaw",
    "title": "OpenClaw",
    "file": "openclaw-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "openclaw-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "openclaw.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "openclaw-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "goose",
    "title": "Goose",
    "file": "goose.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "goose.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "goose-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "amp",
    "title": "Amp",
    "file": "amp-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "amp-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "amp.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "amp-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "kiro",
    "title": "Kiro",
    "file": "kiro-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "kiro-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "kiro.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "kiro-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "trae",
    "title": "TRAE",
    "file": "trae-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "trae-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "trae.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "trae-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "junie",
    "title": "Junie",
    "file": "junie-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "junie-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "junie.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "junie-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "devin",
    "title": "Devin",
    "file": "devin-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "devin-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "devin.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "devin-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "lovable",
    "title": "Lovable",
    "file": "lovable-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "lovable-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "lovable.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "lovable-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "v0",
    "title": "V0",
    "file": "v0.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "v0.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "replit",
    "title": "Replit",
    "file": "replit-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "replit-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "replit.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "replit-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "githubcopilot",
    "title": "GithubCopilot",
    "file": "githubcopilot.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "githubcopilot.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "githubcopilot-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "mcp",
    "title": "ModelContextProtocol",
    "file": "mcp.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "mcp.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "mcp-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "mcpso",
    "title": "MCP.so",
    "file": "mcpso-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "mcpso-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "mcpso.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "mcpso-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "smithery",
    "title": "Smithery",
    "file": "smithery-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "smithery-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "smithery.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "smithery-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "manus",
    "title": "Manus",
    "file": "manus.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "manus.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "manus-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "antigravity",
    "title": "Antigravity",
    "file": "antigravity-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "antigravity-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "antigravity.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "antigravity-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "deepseek",
    "title": "DeepSeek",
    "file": "deepseek-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "deepseek-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "deepseek.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "deepseek-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "qwen",
    "title": "Qwen",
    "file": "qwen-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "qwen-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "qwen.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "qwen-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "grok",
    "title": "Grok",
    "file": "grok.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "grok.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "grok-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "xai",
    "title": "xAI",
    "file": "xai.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "xai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "xai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "kimi",
    "title": "Kimi",
    "file": "kimi-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "kimi-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "kimi.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "kimi-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "moonshot",
    "title": "MoonshotAI",
    "file": "moonshot.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "moonshot.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "moonshot-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "mistral",
    "title": "Mistral",
    "file": "mistral-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "mistral-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "mistral.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "mistral-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "meta",
    "title": "Meta",
    "file": "meta-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "meta-brand-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "meta-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "meta.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "meta-text.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "meta-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "metaai",
    "title": "MetaAI",
    "file": "metaai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "metaai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "metaai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "metaai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "cohere",
    "title": "Cohere",
    "file": "cohere-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "cohere-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "cohere.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "cohere-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "perplexity",
    "title": "Perplexity",
    "file": "perplexity-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "perplexity-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "perplexity.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "perplexity-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "openrouter",
    "title": "OpenRouter",
    "file": "openrouter-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "openrouter-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "openrouter.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "openrouter-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "ollama",
    "title": "Ollama",
    "file": "ollama.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "ollama.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "ollama-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "lmstudio",
    "title": "LM Studio",
    "file": "lmstudio.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "lmstudio.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "lmstudio-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "openwebui",
    "title": "OpenWebUI",
    "file": "openwebui.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "openwebui.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "openwebui-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "cherrystudio",
    "title": "CherryStudio",
    "file": "cherrystudio-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "cherrystudio-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "cherrystudio.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "cherrystudio-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "langchain",
    "title": "LangChain",
    "file": "langchain-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "langchain-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "langchain.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "langchain-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "langgraph",
    "title": "LangGraph",
    "file": "langgraph-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "langgraph-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "langgraph.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "langgraph-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "langfuse",
    "title": "Langfuse",
    "file": "langfuse-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "langfuse-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "langfuse.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "langfuse-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "langsmith",
    "title": "LangSmith",
    "file": "langsmith-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "langsmith-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "langsmith.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "langsmith-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "crewai",
    "title": "CrewAI",
    "file": "crewai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "crewai-brand-color.svg",
        "isMono": false
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "crewai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "crewai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "crewai-text.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "crewai-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "mastra",
    "title": "Mastra",
    "file": "mastra.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "mastra.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "mastra-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "pydanticai",
    "title": "PydanticAI",
    "file": "pydanticai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "pydanticai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "pydanticai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "pydanticai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "dify",
    "title": "Dify",
    "file": "dify-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "dify-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "dify.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "dify-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "n8n",
    "title": "n8n",
    "file": "n8n-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "n8n-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "n8n.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "n8n-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "coze",
    "title": "Coze",
    "file": "coze.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "coze.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "coze-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "llamaindex",
    "title": "LlamaIndex",
    "file": "llamaindex-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "llamaindex-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "llamaindex.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "llamaindex-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "firecrawl",
    "title": "Firecrawl",
    "file": "firecrawl-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "firecrawl-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "firecrawl.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "firecrawl-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "tavily",
    "title": "Tavily",
    "file": "tavily-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "tavily-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "tavily.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "tavily-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "exa",
    "title": "Exa",
    "file": "exa-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "exa-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "exa.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "exa-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "greptile",
    "title": "Greptile",
    "file": "greptile-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "greptile-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "greptile.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "greptile-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "huggingface",
    "title": "HuggingFace",
    "file": "huggingface-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "huggingface-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "huggingface.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "huggingface-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "nvidia",
    "title": "Nvidia",
    "file": "nvidia-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "nvidia-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "nvidia.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "nvidia-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "groq",
    "title": "Groq",
    "file": "groq.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "groq.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "groq-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "cerebras",
    "title": "Cerebras",
    "file": "cerebras-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "cerebras-brand-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "cerebras-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "cerebras.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "cerebras-text.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "cerebras-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "sambanova",
    "title": "SambaNova",
    "file": "sambanova-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "sambanova-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "sambanova.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "sambanova-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "together",
    "title": "together.ai",
    "file": "together-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "together-brand-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "together-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "together.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "together-text.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "together-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "fireworks",
    "title": "Fireworks",
    "file": "fireworks-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "fireworks-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "fireworks.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "fireworks-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "replicate",
    "title": "Replicate",
    "file": "replicate.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "replicate.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "replicate-text.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "replicate-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "vllm",
    "title": "vLLM",
    "file": "vllm-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "vllm-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "vllm.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "vllm-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "unsloth",
    "title": "Unsloth",
    "file": "unsloth-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "unsloth-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "unsloth.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "unsloth-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "comfyui",
    "title": "ComfyUI",
    "file": "comfyui-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "comfyui-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "comfyui.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "comfyui-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "midjourney",
    "title": "Midjourney",
    "file": "midjourney.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "midjourney.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "midjourney-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "flux",
    "title": "Flux",
    "file": "flux.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "flux.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "flux-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "sora",
    "title": "Sora",
    "file": "sora-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "sora-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "sora.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "sora-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "kling",
    "title": "Kling",
    "file": "kling-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "kling-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "kling.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "kling-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "runway",
    "title": "Runway",
    "file": "runway.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "runway.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "runway-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "pika",
    "title": "Pika",
    "file": "pika.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "pika.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "pika-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "suno",
    "title": "Suno",
    "file": "suno.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "suno.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "suno-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "udio",
    "title": "Udio",
    "file": "udio-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "udio-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "udio.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "udio-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "elevenlabs",
    "title": "ElevenLabs",
    "file": "elevenlabs.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "elevenlabs.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "elevenlabs-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "zhipu",
    "title": "Zhipu",
    "file": "zhipu-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "zhipu-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "zhipu.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "zhipu-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "minimax",
    "title": "Minimax",
    "file": "minimax-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "minimax-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "minimax.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "minimax-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "notebooklm",
    "title": "NotebookLM",
    "file": "notebooklm.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "notebooklm.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "notebooklm-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "aistudio",
    "title": "Google AI Studio",
    "file": "aistudio.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "aistudio.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "aistudio-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "vertexai",
    "title": "VertexAI",
    "file": "vertexai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "vertexai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "vertexai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "vertexai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "bedrock",
    "title": "Bedrock",
    "file": "bedrock-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "bedrock-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "bedrock.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "bedrock-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "azureai",
    "title": "AzureAI",
    "file": "azureai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "azureai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "azureai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "azureai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "cloudflare",
    "title": "Cloudflare",
    "file": "cloudflare-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "cloudflare-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "cloudflare.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "cloudflare-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "vercel",
    "title": "Vercel",
    "file": "vercel.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "vercel.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "vercel-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "github",
    "title": "Github",
    "file": "github.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "github.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "github-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "zeroone",
    "title": "01.AI",
    "file": "zeroone-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "zeroone-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "zeroone.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "zeroone-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "elevenx",
    "title": "11x",
    "file": "elevenx.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "elevenx.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "elevenx-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "ai302",
    "title": "302.AI",
    "file": "ai302-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "ai302-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "ai302.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "ai302-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "ace",
    "title": "ace",
    "file": "ace.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "ace.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "ace-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "adobe",
    "title": "Adobe",
    "file": "adobe-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "adobe-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "adobe.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "adobe-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "adobefirefly",
    "title": "AdobeFirefly",
    "file": "adobefirefly-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "adobefirefly-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "adobefirefly.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "adobefirefly-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "agui",
    "title": "AG-UI",
    "file": "agui.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "agui.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "agui-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "agentvoice",
    "title": "AgentVoice",
    "file": "agentvoice-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "agentvoice-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "agentvoice.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "agentvoice-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "agnesai",
    "title": "Agnes AI",
    "file": "agnesai.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "agnesai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "agnesai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "ai2",
    "title": "Ai2",
    "file": "ai2-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "ai2-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "ai2.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "ai2-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "ai21",
    "title": "AI21",
    "file": "ai21.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "ai21-brand-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "ai21.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "ai21-text.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "ai21-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "ai360",
    "title": "AI360",
    "file": "ai360-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "ai360-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "ai360.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "ai360-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "aihubmix",
    "title": "AiHubMix",
    "file": "aihubmix-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "aihubmix-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "aihubmix.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "aihubmix-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "aimass",
    "title": "AiMass",
    "file": "aimass-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "aimass-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "aimass.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "aimass-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "aimlapi",
    "title": "AIMLAPI",
    "file": "aimlapi.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "aimlapi.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "aimlapi-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "aionlabs",
    "title": "AionLabs",
    "file": "aionlabs-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "aionlabs-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "aionlabs.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "aionlabs-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "airjelly",
    "title": "AirJelly",
    "file": "airjelly-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "airjelly-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "airjelly.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "airjelly-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "akashchat",
    "title": "AkashChat",
    "file": "akashchat-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "akashchat-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "akashchat.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "akashchat-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "alephalpha",
    "title": "AlephAlpha",
    "file": "alephalpha.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "alephalpha.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "alephalpha-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "alibaba",
    "title": "Alibaba",
    "file": "alibaba-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "alibaba-brand-color.svg",
        "isMono": false
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "alibaba-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "alibaba.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "alibaba-text.svg",
        "isMono": true
      },
      {
        "key": "text-cn",
        "label": "Wordmark (CN)",
        "file": "alibaba-text-cn.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "alibaba-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "alibabacloud",
    "title": "AlibabaCloud",
    "file": "alibabacloud-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "alibabacloud-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "alibabacloud.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "alibabacloud-text.svg",
        "isMono": true
      },
      {
        "key": "text-cn",
        "label": "Wordmark (CN)",
        "file": "alibabacloud-text-cn.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "amdradeoncloud",
    "title": "AMD Radeon Cloud",
    "file": "amdradeoncloud-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "amdradeoncloud-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "amdradeoncloud.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "amdradeoncloud-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "anspire",
    "title": "Anspire",
    "file": "anspire-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "anspire-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "anspire.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "anspire-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "antgroup",
    "title": "AntGroup",
    "file": "antgroup-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "antgroup-brand-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "antgroup-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "antgroup.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "antgroup-text.svg",
        "isMono": true
      },
      {
        "key": "text-cn",
        "label": "Wordmark (CN)",
        "file": "antgroup-text-cn.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "antgroup-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "anyscale",
    "title": "Anyscale",
    "file": "anyscale-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "anyscale-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "anyscale.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "anyscale-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "apertis",
    "title": "Apertis",
    "file": "apertis-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "apertis-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "apertis.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "apertis-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "apple",
    "title": "Apple",
    "file": "apple.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "apple.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "apple-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "appwrite",
    "title": "Appwrite",
    "file": "appwrite-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "appwrite-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "appwrite.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "appwrite-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "arcee",
    "title": "Arcee",
    "file": "arcee-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "arcee-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "arcee.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "arcee-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "askverdict",
    "title": "AskVerdict",
    "file": "askverdict-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "askverdict-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "askverdict.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "askverdict-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "assemblyai",
    "title": "AssemblyAI",
    "file": "assemblyai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "assemblyai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "assemblyai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "assemblyai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "atlascloud",
    "title": "Atlas Cloud",
    "file": "atlascloud.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "atlascloud.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "atlascloud-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "automatic",
    "title": "Automatic",
    "file": "automatic-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "automatic-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "automatic.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "automatic-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "aws",
    "title": "AWS",
    "file": "aws-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "aws-brand-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "aws-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "aws.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "aws-text.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "aws-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "aya",
    "title": "Aya",
    "file": "aya-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "aya-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "aya.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "aya-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "azure",
    "title": "Azure",
    "file": "azure-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "azure-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "azure.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "azure-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "microsoft",
    "title": "Azure",
    "file": "microsoft-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "microsoft-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "microsoft.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "microsoft-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "baai",
    "title": "BAAI",
    "file": "baai.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "baai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "baai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "baichuan",
    "title": "Baichuan",
    "file": "baichuan-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "baichuan-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "baichuan.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "baichuan-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "baidu",
    "title": "Baidu",
    "file": "baidu-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "baidu-brand-color.svg",
        "isMono": false
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "baidu-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "baidu.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "baidu-text.svg",
        "isMono": true
      },
      {
        "key": "text-cn",
        "label": "Wordmark (CN)",
        "file": "baidu-text-cn.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "baidu-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "baiducloud",
    "title": "BaiduCloud",
    "file": "baiducloud-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "baiducloud-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "baiducloud.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "baiducloud-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "bailian",
    "title": "BaiLian",
    "file": "bailian-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "bailian-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "bailian.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "bailian-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "baseten",
    "title": "Baseten",
    "file": "baseten.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "baseten.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "baseten-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "bilibili",
    "title": "bilibili",
    "file": "bilibili-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "bilibili-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "bilibili.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "bilibili-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "bilibiliindex",
    "title": "bilibili index",
    "file": "bilibiliindex.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "bilibiliindex.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "bilibiliindex-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "bing",
    "title": "Bing",
    "file": "bing-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "bing-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "bing.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "bing-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "bfl",
    "title": "Black Forest Labs",
    "file": "bfl.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "bfl.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "bfl-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "bocha",
    "title": "Bocha",
    "file": "bocha-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "bocha-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "bocha.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "bocha-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "brave",
    "title": "Brave",
    "file": "brave-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "brave-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "brave.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "brave-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "briaai",
    "title": "BRIA AI",
    "file": "briaai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "briaai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "briaai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "briaai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "browserless",
    "title": "Browserless",
    "file": "browserless.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "browserless.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "browserless-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "burncloud",
    "title": "BurnCloud",
    "file": "burncloud-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "burncloud-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "burncloud.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "burncloud-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "bytedance",
    "title": "ByteDance",
    "file": "bytedance-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "bytedance-brand-color.svg",
        "isMono": false
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "bytedance-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "bytedance.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "bytedance-text.svg",
        "isMono": true
      },
      {
        "key": "text-cn",
        "label": "Wordmark (CN)",
        "file": "bytedance-text-cn.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "bytedance-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "capcut",
    "title": "CapCut",
    "file": "capcut.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "capcut.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "capcut-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "celestoai",
    "title": "CelestoAI",
    "file": "celestoai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "celestoai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "celestoai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "celestoai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "centml",
    "title": "CentML",
    "file": "centml-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "centml-brand-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "centml-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "centml.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "centml-text.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "centml-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "chatglm",
    "title": "ChatGLM",
    "file": "chatglm-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "chatglm-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "chatglm.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "chatglm-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "cheaperinference",
    "title": "Cheaper Inference",
    "file": "cheaperinference.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "cheaperinference.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "cheaperinference-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "chutes",
    "title": "Chutes",
    "file": "chutes.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "chutes.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "chutes-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "civitai",
    "title": "Civitai",
    "file": "civitai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "civitai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "civitai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "civitai-text.svg",
        "isMono": true
      },
      {
        "key": "text-color",
        "label": "Wordmark (Цвет)",
        "file": "civitai-text-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      }
    ]
  },
  {
    "slug": "clipdrop",
    "title": "Clipdrop",
    "file": "clipdrop.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "clipdrop.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "clipdrop-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "codebuddy",
    "title": "CodeBuddy",
    "file": "codebuddy-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "codebuddy-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "codebuddy.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "codebuddy-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "codeflicker",
    "title": "CodeFlicker",
    "file": "codeflicker-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "codeflicker-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "codeflicker.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "codeflicker-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "codegeex",
    "title": "CodeGeeX",
    "file": "codegeex-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "codegeex-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "codegeex.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "codegeex-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "cogvideo",
    "title": "CogVideo",
    "file": "cogvideo-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "cogvideo-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "cogvideo.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "cogvideo-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "cogview",
    "title": "CogView",
    "file": "cogview-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "cogview-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "cogview.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "cogview-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "colab",
    "title": "Colab",
    "file": "colab-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "colab-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "colab.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "colab-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "cometapi",
    "title": "CometAPI",
    "file": "cometapi-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "cometapi-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "cometapi.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "cometapi-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "commandcode",
    "title": "Command Code",
    "file": "commandcode.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "commandcode.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "commandcode-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "commanda",
    "title": "CommandA",
    "file": "commanda-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "commanda-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "commanda.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "commanda-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "copilot",
    "title": "Copilot",
    "file": "copilot-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "copilot-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "copilot.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "copilot-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "copilotkit",
    "title": "CopilotKit",
    "file": "copilotkit-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "copilotkit-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "copilotkit.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "copilotkit-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "coqui",
    "title": "Coqui",
    "file": "coqui-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "coqui-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "coqui.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "coqui-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "crusoe",
    "title": "Crusoe",
    "file": "crusoe-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "crusoe-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "crusoe.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "crusoe-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "cybercut",
    "title": "CyberCut",
    "file": "cybercut.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "cybercut.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "cybercut-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "dalle",
    "title": "DALL-E",
    "file": "dalle-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "dalle-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "dalle.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "dalle-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "dbrx",
    "title": "DBRX",
    "file": "dbrx-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "dbrx-brand-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "dbrx-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "dbrx.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "dbrx-text.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "dbrx-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "decart",
    "title": "Decart",
    "file": "decart-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "decart-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "decart.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "decart-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "deepcogito",
    "title": "Deep Cogito",
    "file": "deepcogito-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "deepcogito-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "deepcogito.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "deepcogito-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "deepai",
    "title": "DeepAI",
    "file": "deepai.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "deepai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "deepai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "deepinfra",
    "title": "DeepInfra",
    "file": "deepinfra-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "deepinfra-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "deepinfra.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "deepinfra-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "deepl",
    "title": "DeepL",
    "file": "deepl-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "deepl-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "deepl.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "deepl-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "deepmind",
    "title": "DeepMind",
    "file": "deepmind-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "deepmind-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "deepmind.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "deepmind-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "digitalocean",
    "title": "DigitalOcean",
    "file": "digitalocean.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "digitalocean.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "digitalocean-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "doc2x",
    "title": "Doc2X",
    "file": "doc2x-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "doc2x-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "doc2x.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "doc2x-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "docsearch",
    "title": "DocSearch",
    "file": "docsearch-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "docsearch-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "docsearch.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "docsearch-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "dolphin",
    "title": "Dolphin",
    "file": "dolphin.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "dolphin.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "dolphin-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "dothoosh",
    "title": "DotHoosh",
    "file": "dothoosh-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "dothoosh-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "dothoosh.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "dothoosh-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "dotsstudio",
    "title": "Dots Studio",
    "file": "dotsstudio.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "dotsstudio.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "dotsstudio-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "doubao",
    "title": "Doubao",
    "file": "doubao-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "doubao-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "doubao.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "doubao-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "dreammachine",
    "title": "DreamMachine",
    "file": "dreammachine.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "dreammachine.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "dreammachine-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "empiriolabs",
    "title": "EmpirioLabs AI",
    "file": "empiriolabs-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "empiriolabs-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "empiriolabs.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "empiriolabs-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "essentialai",
    "title": "Essential AI",
    "file": "essentialai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "essentialai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "essentialai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "essentialai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "fal",
    "title": "Fal",
    "file": "fal-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "fal-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "fal.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "fal-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "fastgpt",
    "title": "FastGPT",
    "file": "fastgpt-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "fastgpt-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "fastgpt.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "fastgpt-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "featherless",
    "title": "featherless.ai",
    "file": "featherless-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "featherless-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "featherless.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "featherless-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "figma",
    "title": "Figma",
    "file": "figma-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "figma-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "figma.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "figma-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "fishaudio",
    "title": "FishAudio",
    "file": "fishaudio.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "fishaudio.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "fishaudio-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "flexai",
    "title": "FlexAI",
    "file": "flexai.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "flexai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "flexai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "flora",
    "title": "Flora",
    "file": "flora.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "flora.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "flora-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "flowith",
    "title": "Flowith",
    "file": "flowith.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "flowith.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "flowith-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "friendli",
    "title": "Friendli",
    "file": "friendli.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "friendli.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "friendli-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "gemma",
    "title": "Gemma",
    "file": "gemma-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "gemma-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "gemma.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "gemma-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "giteeai",
    "title": "GiteeAI",
    "file": "giteeai.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "giteeai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "giteeai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "glama",
    "title": "Glama",
    "file": "glama.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "glama.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "glama-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "glif",
    "title": "Glif",
    "file": "glif.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "glif.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "glif-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "glmv",
    "title": "GLM-V",
    "file": "glmv-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "glmv-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "glmv.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "glmv-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "gmicloud",
    "title": "GmiCloud",
    "file": "gmicloud.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "gmicloud.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "gmicloud-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "google",
    "title": "Google",
    "file": "google-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "google-brand-color.svg",
        "isMono": false
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "google-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "google.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "google-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "googlecloud",
    "title": "GoogleCloud",
    "file": "googlecloud-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "googlecloud-brand-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "googlecloud-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "googlecloud.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "googlecloud-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "gradio",
    "title": "Gradio",
    "file": "gradio-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "gradio-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "gradio.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "gradio-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "greenpt",
    "title": "GreenPT",
    "file": "greenpt-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "greenpt-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "greenpt.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "greenpt-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "grokbot",
    "title": "Grok Bot",
    "file": "grokbot.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "grokbot.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "grokbot-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "hailuo",
    "title": "Hailuo",
    "file": "hailuo-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "hailuo-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "hailuo.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "hailuo-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "haiper",
    "title": "Haiper",
    "file": "haiper.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "haiper.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "haiper-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "happyhorse",
    "title": "HappyHorse",
    "file": "happyhorse.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "happyhorse.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "happyhorse-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "hedra",
    "title": "Hedra",
    "file": "hedra.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "hedra.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "hedra-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "hermesagent",
    "title": "Hermes Agent",
    "file": "hermesagent.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "hermesagent.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "hermesagent-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "higress",
    "title": "Higress",
    "file": "higress-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "higress-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "higress.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "higress-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "huawei",
    "title": "Huawei",
    "file": "huawei-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "huawei-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "huawei.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "huawei-text.svg",
        "isMono": true
      },
      {
        "key": "text-cn",
        "label": "Wordmark (CN)",
        "file": "huawei-text-cn.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "huaweicloud",
    "title": "HuaweiCloud",
    "file": "huaweicloud-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "huaweicloud-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "huaweicloud.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "huaweicloud-text.svg",
        "isMono": true
      },
      {
        "key": "text-cn",
        "label": "Wordmark (CN)",
        "file": "huaweicloud-text-cn.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "hunyuan",
    "title": "Hunyuan",
    "file": "hunyuan-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "hunyuan-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "hunyuan.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "hunyuan-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "hyperbolic",
    "title": "Hyperbolic",
    "file": "hyperbolic-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "hyperbolic-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "hyperbolic.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "hyperbolic-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "ibm",
    "title": "IBM",
    "file": "ibm.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "ibm.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "ibm-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "ideogram",
    "title": "Ideogram",
    "file": "ideogram.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "ideogram.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "ideogram-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "iflytekcloud",
    "title": "iFlyTekCloud",
    "file": "iflytekcloud-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "iflytekcloud-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "iflytekcloud.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "iflytekcloud-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "inception",
    "title": "Inception",
    "file": "inception.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "inception.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "inception-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "inceptron",
    "title": "Inceptron",
    "file": "inceptron-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "inceptron-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "inceptron.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "inceptron-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "inference",
    "title": "Inference",
    "file": "inference.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "inference.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "inference-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "infermatic",
    "title": "Infermatic",
    "file": "infermatic-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "infermatic-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "infermatic.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "infermatic-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "infinigence",
    "title": "Infinigence",
    "file": "infinigence-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "infinigence-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "infinigence.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "infinigence-text.svg",
        "isMono": true
      },
      {
        "key": "text-cn",
        "label": "Wordmark (CN)",
        "file": "infinigence-text-cn.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "inflection",
    "title": "Inflection",
    "file": "inflection.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "inflection.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "inflection-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "internlm",
    "title": "InternLM",
    "file": "internlm-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "internlm-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "internlm.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "internlm-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "ionet",
    "title": "IoNet",
    "file": "ionet.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "ionet.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "ionet-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "jimeng",
    "title": "Jimeng",
    "file": "jimeng-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "jimeng-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "jimeng.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "jimeng-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "jina",
    "title": "Jina",
    "file": "jina.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "jina.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "jina-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "kagi",
    "title": "Kagi",
    "file": "kagi.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "kagi.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "kagi-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "kluster",
    "title": "Kluster",
    "file": "kluster-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "kluster-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "kluster.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "kluster-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "kolors",
    "title": "Kolors",
    "file": "kolors-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "kolors-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "kolors.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "kolors-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "krea",
    "title": "Krea",
    "file": "krea.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "krea.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "krea-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "kwaikat",
    "title": "KwaiKAT",
    "file": "kwaikat.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "kwaikat.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "kwaikat-text.svg",
        "isMono": true
      },
      {
        "key": "text-color",
        "label": "Wordmark (Цвет)",
        "file": "kwaikat-text-color.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "kwaipilot",
    "title": "Kwaipilot",
    "file": "kwaipilot-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "kwaipilot-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "kwaipilot.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "kwaipilot-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "lambda",
    "title": "Lambda",
    "file": "lambda.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "lambda.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "lambda-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "leptonai",
    "title": "LeptonAI",
    "file": "leptonai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "leptonai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "leptonai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "leptonai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "lg",
    "title": "LG AI",
    "file": "lg-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "lg-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "lg.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "lg-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "lightricks",
    "title": "Lightricks",
    "file": "lightricks.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "lightricks.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "lightricks-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "ling",
    "title": "Ling",
    "file": "ling-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "ling-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "ling.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "ling-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "liquid",
    "title": "Liquid",
    "file": "liquid.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "liquid.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "liquid-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "livekit",
    "title": "LiveKit",
    "file": "livekit-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "livekit-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "livekit.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "livekit-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "llava",
    "title": "LLaVA",
    "file": "llava-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "llava-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "llava.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "llava-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "llmapi",
    "title": "LLM API",
    "file": "llmapi-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "llmapi-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "llmapi.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "llmapi-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "llmgateway",
    "title": "LLM Gateway",
    "file": "llmgateway.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "llmgateway.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "llmgateway-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "lobebase",
    "title": "LobeBase",
    "file": "lobebase-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "lobebase-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "lobebase.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "lobebase-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "lobehub",
    "title": "LobeHub",
    "file": "lobehub-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "lobehub-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "lobehub.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "lobehub-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "lobot",
    "title": "Lobot",
    "file": "lobot.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "lobot.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "lobot-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "longcat",
    "title": "LongCat",
    "file": "longcat-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "longcat-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "longcat.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "longcat-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "lovart",
    "title": "Lovart",
    "file": "lovart.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "lovart.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "lovart-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "luma",
    "title": "Luma",
    "file": "luma-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "luma-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "luma.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "luma-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "magic",
    "title": "Magic",
    "file": "magic.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "magic.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "magic-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "magpie",
    "title": "Magpie",
    "file": "magpie.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "magpie.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "magpie-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "make",
    "title": "Make",
    "file": "make-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "make-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "make.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "make-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "menlo",
    "title": "MENLO",
    "file": "menlo-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "menlo-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "menlo.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "menlo-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "meshy",
    "title": "Meshy",
    "file": "meshy-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "meshy-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "meshy.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "meshy-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "metagpt",
    "title": "MetaGPT",
    "file": "metagpt.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "metagpt.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "metagpt-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "modelscope",
    "title": "ModelScope",
    "file": "modelscope-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "modelscope-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "modelscope.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "modelscope-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "monica",
    "title": "Monica",
    "file": "monica-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "monica-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "monica.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "monica-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "morph",
    "title": "Morph",
    "file": "morph-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "morph-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "morph.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "morph-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "moxt",
    "title": "Moxt",
    "file": "moxt-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "moxt-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "moxt.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "moxt-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "muse",
    "title": "Muse",
    "file": "muse-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "muse-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "muse.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "muse-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "myshell",
    "title": "MyShell",
    "file": "myshell-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "myshell-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "myshell.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "myshell-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "nanobanana",
    "title": "NanoBanana",
    "file": "nanobanana-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "nanobanana-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "nanobanana.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "nanobanana-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "nebius",
    "title": "Nebius",
    "file": "nebius.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "nebius.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "nebius-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "newapi",
    "title": "New API",
    "file": "newapi-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "newapi-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "newapi.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "newapi-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "nextbit",
    "title": "Nextbit",
    "file": "nextbit-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "nextbit-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "nextbit.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "nextbit-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "notion",
    "title": "Notion",
    "file": "notion.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "notion.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "notion-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "nousresearch",
    "title": "NousResearch",
    "file": "nousresearch.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "nousresearch.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "nousresearch-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "nova",
    "title": "Nova",
    "file": "nova-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "nova-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "nova.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "nova-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "novelai",
    "title": "NovelAI",
    "file": "novelai.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "novelai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "novelai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "novita",
    "title": "Novita AI",
    "file": "novita-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "novita-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "novita.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "novita-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "nplcloud",
    "title": "NPLCloud",
    "file": "nplcloud-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "nplcloud-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "nplcloud.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "nplcloud-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "obsidian",
    "title": "Obsidian",
    "file": "obsidian-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "obsidian-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "obsidian.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "obsidian-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "omlx",
    "title": "oMLX",
    "file": "omlx.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "omlx.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "omlx-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "openchat",
    "title": "OpenChat",
    "file": "openchat-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "openchat-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "openchat.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "openchat-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "openhuman",
    "title": "OpenHuman",
    "file": "openhuman.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "openhuman.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "openhuman-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "palm",
    "title": "PaLM",
    "file": "palm-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "palm-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "palm.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "palm-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "parasail",
    "title": "Parasail",
    "file": "parasail.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "parasail.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "parasail-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "perceptron",
    "title": "Perceptron",
    "file": "perceptron.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "perceptron.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "perceptron-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "phala",
    "title": "Phala",
    "file": "phala-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "phala-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "phala.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "phala-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "phidata",
    "title": "Phidata",
    "file": "phidata-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "phidata-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "phidata.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "phidata-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "phind",
    "title": "phind",
    "file": "phind.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "phind.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "phind-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "pi",
    "title": "Pi",
    "file": "pi.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "pi.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "pi-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "pixverse",
    "title": "PixVerse",
    "file": "pixverse-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "pixverse-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "pixverse.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "pixverse-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "player2",
    "title": "Player2",
    "file": "player2-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "player2-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "player2.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "player2-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "poe",
    "title": "Poe",
    "file": "poe-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "poe-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "poe.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "poe-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "pollinations",
    "title": "Pollinations",
    "file": "pollinations.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "pollinations.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "pollinations-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "poolside",
    "title": "Poolside",
    "file": "poolside-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "poolside-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "poolside.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "poolside-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "ppio",
    "title": "PPIO",
    "file": "ppio-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "ppio-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "ppio.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "ppio-text.svg",
        "isMono": true
      },
      {
        "key": "text-cn",
        "label": "Wordmark (CN)",
        "file": "ppio-text-cn.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "prunaai",
    "title": "PrunaAI",
    "file": "prunaai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "prunaai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "prunaai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "prunaai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "qingyan",
    "title": "Qingyan",
    "file": "qingyan-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "qingyan-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "qingyan.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "qingyan-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "qiniu",
    "title": "Qiniu",
    "file": "qiniu-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "qiniu-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "qiniu.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "qiniu-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "qoder",
    "title": "Qoder",
    "file": "qoder-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "qoder-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "qoder.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "qoder-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "railway",
    "title": "Railway",
    "file": "railway.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "railway.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "railway-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "recraft",
    "title": "Recraft",
    "file": "recraft.svg",
    "isMono": true,
    "hasColor": false,
    "category": "desktop",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "recraft.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "recraft-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "reflection",
    "title": "Reflection",
    "file": "reflection-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "reflection-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "reflection.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "reflection-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "reka",
    "title": "Reka",
    "file": "reka.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "reka.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "reka-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "relace",
    "title": "Relace",
    "file": "relace.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "relace.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "relace-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "reve",
    "title": "Reve",
    "file": "reve.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "reve.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "reve-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "rsshub",
    "title": "RSSHub",
    "file": "rsshub-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "rsshub-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "rsshub.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "rsshub-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "rwkv",
    "title": "RWKV",
    "file": "rwkv-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "rwkv-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "rwkv.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "rwkv-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "sakana",
    "title": "sakana.ai",
    "file": "sakana-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "sakana-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "sakana.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "sakana-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "search1api",
    "title": "Search1API",
    "file": "search1api-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "search1api-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "search1api.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "search1api-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "searchapi",
    "title": "SearchApi",
    "file": "searchapi.svg",
    "isMono": true,
    "hasColor": false,
    "category": "agents",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "searchapi.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "searchapi-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "searxng",
    "title": "SearXNG",
    "file": "searxng-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "searxng-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "searxng.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "searxng-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "sensenova",
    "title": "SenseNova",
    "file": "sensenova-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "sensenova-brand-color.svg",
        "isMono": false
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "sensenova-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "sensenova.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "sensenova-text.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "sensenova-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "siliconcloud",
    "title": "SiliconCloud",
    "file": "siliconcloud-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "siliconcloud-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "siliconcloud.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "siliconcloud-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "sillytavern",
    "title": "SillyTavern",
    "file": "sillytavern-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "desktop",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "sillytavern-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "sillytavern.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "sillytavern-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "skywork",
    "title": "Skywork",
    "file": "skywork-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "skywork-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "skywork.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "skywork-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "slock",
    "title": "Slock",
    "file": "slock.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "slock.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "slock-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "snowflake",
    "title": "Snowflake",
    "file": "snowflake-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "snowflake-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "snowflake.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "snowflake-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "sophnet",
    "title": "SophNet",
    "file": "sophnet-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "sophnet-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "sophnet.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "sophnet-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "spark",
    "title": "Spark",
    "file": "spark-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "spark-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "spark.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "spark-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "speedai",
    "title": "SpeedAI",
    "file": "speedai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "speedai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "speedai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "speedai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "stability",
    "title": "Stability",
    "file": "stability-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "stability-brand-color.svg",
        "isMono": false
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "stability-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "stability.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "stability-text.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "stability-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "statecloud",
    "title": "StateCloud",
    "file": "statecloud-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "statecloud-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "statecloud.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "statecloud-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "stepfun",
    "title": "Stepfun",
    "file": "stepfun-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "stepfun-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "stepfun.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "stepfun-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "straico",
    "title": "Straico",
    "file": "straico-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "straico-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "straico.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "straico-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "streamlake",
    "title": "StreamLake",
    "file": "streamlake-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "streamlake-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "streamlake.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "streamlake-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "sub2api",
    "title": "Sub2API",
    "file": "sub2api-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "sub2api-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "sub2api.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "sub2api-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "submodel",
    "title": "SubModel",
    "file": "submodel-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "submodel-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "submodel.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "submodel-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "sync",
    "title": "Sync",
    "file": "sync.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "sync.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "sync-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "tabbit",
    "title": "Tabbit",
    "file": "tabbit-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "tabbit-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "tabbit.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "tabbit-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "targon",
    "title": "Targon",
    "file": "targon-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "targon-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "targon.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "targon-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "tii",
    "title": "Technology Innovation Institute",
    "file": "tii-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "tii-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "tii.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "tii-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "tencent",
    "title": "Tencent",
    "file": "tencent-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "brand-color",
        "label": "Brand (Цвет)",
        "file": "tencent-brand-color.svg",
        "isMono": false
      },
      {
        "key": "color",
        "label": "Цветная",
        "file": "tencent-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "tencent.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "tencent-text.svg",
        "isMono": true
      },
      {
        "key": "text-cn",
        "label": "Wordmark (CN)",
        "file": "tencent-text-cn.svg",
        "isMono": true
      },
      {
        "key": "brand",
        "label": "Brand (Моно)",
        "file": "tencent-brand.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "tencentcloud",
    "title": "TencentCloud",
    "file": "tencentcloud-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "tencentcloud-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "tencentcloud.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "tencentcloud-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "tiangong",
    "title": "Tiangong",
    "file": "tiangong-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "tiangong-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "tiangong.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "tiangong-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "topazlabs",
    "title": "TopazLabs",
    "file": "topazlabs.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "topazlabs.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "topazlabs-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "tripo",
    "title": "Tripo",
    "file": "tripo-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "tripo-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "tripo.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "tripo-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "turix",
    "title": "TuriX",
    "file": "turix.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "turix.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "turix-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "typesafeai",
    "title": "TypeSafe AI",
    "file": "typesafeai.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "typesafeai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "typesafeai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "unionalpha",
    "title": "UnionAlpha",
    "file": "unionalpha-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "unionalpha-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "unionalpha.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "unionalpha-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "unstructured",
    "title": "Unstructured",
    "file": "unstructured-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "unstructured-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "unstructured.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "unstructured-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "upstage",
    "title": "Upsate",
    "file": "upstage-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "upstage-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "upstage.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "upstage-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "vectorizerai",
    "title": "Vectorizer.AI",
    "file": "vectorizerai.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "vectorizerai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "vectorizerai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "venice",
    "title": "Venice",
    "file": "venice-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "venice-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "venice.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "venice-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "vidu",
    "title": "Vidu",
    "file": "vidu-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "vidu-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "vidu.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "vidu-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "viggle",
    "title": "Viggle",
    "file": "viggle.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "viggle.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "viggle-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "volcengine",
    "title": "Volcengine",
    "file": "volcengine-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "volcengine-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "volcengine.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "volcengine-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "voyage",
    "title": "Voyage",
    "file": "voyage-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "voyage-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "voyage.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "voyage-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "wafer",
    "title": "Wafer",
    "file": "wafer.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "wafer.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "wafer-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "wavespeed",
    "title": "WaveSpeed",
    "file": "wavespeed.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "wavespeed.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "wavespeed-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "wandb",
    "title": "Weights &amp; Biases",
    "file": "wandb-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "wandb-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "wandb.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "wandb-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "wenxin",
    "title": "Wenxin",
    "file": "wenxin-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "wenxin-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "wenxin.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "wenxin-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "workbuddy",
    "title": "WorkBuddy",
    "file": "workbuddy-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "workbuddy-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "workbuddy.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "workbuddy-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "workersai",
    "title": "WorkersAI",
    "file": "workersai-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "workersai-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "workersai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "workersai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "worldrouter",
    "title": "WorldRouter",
    "file": "worldrouter.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "worldrouter.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "worldrouter-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "xiaomimimo",
    "title": "XiaomiMiMo",
    "file": "xiaomimimo.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "xiaomimimo.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "xiaomimimo-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "xinference",
    "title": "Xinference",
    "file": "xinference-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "xinference-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "xinference.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "xinference-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "xpay",
    "title": "xpay",
    "file": "xpay-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "xpay-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "xpay.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "xpay-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "yandex",
    "title": "Yandex",
    "file": "yandex.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "yandex.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "yandex-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "yi",
    "title": "Yi",
    "file": "yi-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "yi-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "yi.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "yi-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "youmind",
    "title": "YouMind",
    "file": "youmind.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "youmind.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "youmind-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "yuanbao",
    "title": "Yuanbao",
    "file": "yuanbao-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "yuanbao-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "yuanbao.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "yuanbao-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "zai",
    "title": "Z.ai",
    "file": "zai.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "zai.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "zai-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "zapier",
    "title": "Zapier",
    "file": "zapier-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "zapier-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "zapier.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "zapier-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "zeabur",
    "title": "Zeabur",
    "file": "zeabur-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "hasDarkVariant": true,
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "zeabur-color.svg",
        "isMono": false,
        "hasDarkVariant": true
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "zeabur.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "zeabur-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "zencoder",
    "title": "Zencoder",
    "file": "zencoder-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "agents",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "zencoder-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "zencoder.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "zencoder-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "zenmux",
    "title": "ZenMux",
    "file": "zenmux.svg",
    "isMono": true,
    "hasColor": false,
    "category": "ai",
    "variants": [
      {
        "key": "mono",
        "label": "Моно",
        "file": "zenmux.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "zenmux-text.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "xuanyuan",
    "title": "轩辕",
    "file": "xuanyuan-color.svg",
    "isMono": false,
    "hasColor": true,
    "category": "ai",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "xuanyuan-color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "xuanyuan.svg",
        "isMono": true
      },
      {
        "key": "text",
        "label": "Wordmark",
        "file": "xuanyuan-text.svg",
        "isMono": true
      }
    ]
  }
];
