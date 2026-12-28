// Auto-generiert von build_data.py — nicht manuell bearbeiten.
window.API_DATEN = {
  "meta": {
    "erstellt": "2026-12-28 11:24 UTC",
    "quellen": {
      "OpenRouter": {
        "anbieter": "OpenRouter",
        "typ": "Aggregator",
        "auto": true
      },
      "UplinkSwitch": {
        "anbieter": "UplinkSwitch",
        "typ": "Reseller",
        "auto": true
      },
      "AnyModel": {
        "anbieter": "AnyModel",
        "typ": "Reseller",
        "auto": true,
        "hinweis": "Bild/Video pro Einheit; Bildpreise teils geschätzt (coefficient × Referenzbild)"
      },
      "NanoGPT": {
        "anbieter": "NanoGPT",
        "typ": "Reseller",
        "auto": true
      },
      "Chutes": {
        "anbieter": "Chutes",
        "typ": "Reseller",
        "auto": true
      },
      "DeepInfra": {
        "anbieter": "DeepInfra",
        "typ": "Infrastruktur",
        "auto": true
      },
      "Novita AI": {
        "anbieter": "Novita AI",
        "typ": "Infrastruktur",
        "auto": true
      },
      "CometAPI": {
        "anbieter": "CometAPI",
        "typ": "Aggregator",
        "auto": true
      },
      "Kyma API": {
        "anbieter": "Kyma API",
        "typ": "Aggregator",
        "auto": true
      },
      "MartLLM": {
        "anbieter": "MartLLM",
        "typ": "Reseller",
        "auto": true
      },
      "loopling": {
        "anbieter": "loopling",
        "typ": "Reseller",
        "auto": true,
        "hinweis": "Nur Video/Bild, Preis pro Sekunde bzw. Bild (Pay-as-you-go, ohne Mengenrabatt)"
      }
    },
    "hinweis": "Preise sind $/1M Token, Stand je Anbieter. Runde/Rate-Limits/Zahlungsarten koennen abweichen. Preise aendern sich laufend.",
    "veraltet": {}
  },
  "openrouter": {
    "kimi-k3-2-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "moonshotai/kimi-k3.2-flash",
      "name": "MoonshotAI: Kimi K3.2 Flash",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "seit": "2026-12-26"
    },
    "hy4-1-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "tencent/hy4.1-flash",
      "name": "Tencent: Hy4.1 flash",
      "context": 1048576,
      "in": 0.035,
      "out": 0.1405,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "hy4-1-flash:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "tencent/hy4.1-flash:tee",
      "name": "Tencent: Hy4.1 flash (TEE)",
      "context": 1048576,
      "in": 0.6,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-26",
      "vorher": 0.15
    },
    "gpt-6-2-cyber": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.2-cyber",
      "name": "OpenAI: GPT-6.2 Cyber",
      "context": 1050000,
      "in": 40.0,
      "out": 200.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-22"
    },
    "claude-opus-5-6": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-5.6",
      "name": "Anthropic: Claude Opus 5.6",
      "context": 1000000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-22"
    },
    "claude-opus-5-6:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-5.6:batch",
      "name": "Anthropic: Claude Opus 5.6 (batch)",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-23"
    },
    "claude-sonnet-5-6": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-sonnet-5.6",
      "name": "Anthropic: Claude Sonnet 5.6",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-22"
    },
    "claude-sonnet-5-6:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-sonnet-5.6:batch",
      "name": "Anthropic: Claude Sonnet 5.6 (batch)",
      "context": 1000000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-23"
    },
    "subq-savant-1-5": {
      "anbieter": "OpenRouter",
      "roh_id": "subquadratic/subq-savant-1.5",
      "name": "Subquadratic: SubQ Savant 1.5",
      "context": 4194304,
      "in": 0.05,
      "out": 0.25,
      "typ": [
        "text"
      ],
      "seit": "2026-12-22"
    },
    "intellect-4": {
      "anbieter": "OpenRouter",
      "roh_id": "prime-intellect/intellect-4",
      "name": "Prime Intellect: INTELLECT-4",
      "context": 1048576,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-20"
    },
    "intellect-4:free": {
      "anbieter": "OpenRouter",
      "roh_id": "prime-intellect/intellect-4:free",
      "name": "Prime Intellect: INTELLECT-4 (free)",
      "context": 1048576,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true,
      "seit": "2026-12-20"
    },
    "muse-glimmer-1-5": {
      "anbieter": "OpenRouter",
      "roh_id": "meta/muse-glimmer-1.5",
      "name": "Meta: Muse Glimmer 1.5",
      "context": 1048576,
      "in": 0.29,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "seit": "2026-12-20",
      "vorher": 0.3
    },
    "muse-glimmer-1-5:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "meta/muse-glimmer-1.5:tee",
      "name": "Meta: Muse Glimmer 1.5 (TEE)",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "gemini-helium-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~google/gemini-helium-latest",
      "name": "Google: Gemini Helium Latest",
      "context": 1048576,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image",
      "seit": "2026-12-19"
    },
    "gemini-helium": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-helium",
      "name": "Google: Gemini Helium",
      "context": 1048576,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image",
      "seit": "2026-12-19"
    },
    "gemini-helium:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-helium:batch",
      "name": "Google: Gemini Helium (batch)",
      "context": 1048576,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image",
      "seit": "2026-12-19"
    },
    "mistral-5-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-5-flash",
      "name": "Mistral: Mistral 5 Flash",
      "context": 1048576,
      "in": 0.084,
      "out": 0.24,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18"
    },
    "mistral-5-nano": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-5-nano",
      "name": "Mistral: Mistral 5 Nano",
      "context": 1048576,
      "in": 0.042,
      "out": 0.12,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18"
    },
    "nex-ic": {
      "anbieter": "OpenRouter",
      "roh_id": "nex-agi/nex-ic",
      "name": "Nex AGI: Nex-IC",
      "context": 262144,
      "in": 0.6,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "juice-1": {
      "anbieter": "OpenRouter",
      "roh_id": "juice/juice-1",
      "name": "MagicPath: Juice 1",
      "context": 32000,
      "in": 4.0,
      "out": 22.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-16",
      "vorher": 3.2
    },
    "toolcall-fast": {
      "anbieter": "OpenRouter",
      "roh_id": "scaledown/toolcall-fast",
      "name": "ScaleDown: Toolcall Fast",
      "context": 100000,
      "in": 0.04,
      "out": null,
      "typ": [
        "text"
      ],
      "seit": "2026-12-24"
    },
    "deepseek-v4-1-flash-1214": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4.1-flash-1214",
      "name": "DeepSeek: DeepSeek V4.1 Flash 1214",
      "context": 1048576,
      "in": 0.02,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "seit": "2026-12-15",
      "vorher": 0.013
    },
    "deepseek-v4-1-flash-1214:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4.1-flash-1214:batch",
      "name": "DeepSeek: DeepSeek V4.1 Flash 1214 (batch)",
      "context": 1048576,
      "in": 0.024,
      "out": 0.143,
      "typ": [
        "text"
      ],
      "seit": "2026-12-16",
      "vorher": 0.02
    },
    "deepseek-v4-1-flash-1214:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4.1-flash-1214:tee",
      "name": "DeepSeek: DeepSeek V4.1 Flash 1214 (TEE)",
      "context": 1048576,
      "in": 0.21,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18",
      "vorher": 0.55
    },
    "gpt-6-3-astra": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.3-astra",
      "name": "OpenAI: GPT-6.3 Astra",
      "context": 1050000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-12"
    },
    "gpt-6-3-astra:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.3-astra:batch",
      "name": "OpenAI: GPT-6.3 Astra (batch)",
      "context": 1050000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-12"
    },
    "gemini-nano-banana-3": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-nano-banana-3",
      "name": "Google: Nano Banana 3",
      "context": 131072,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "bild",
        "text"
      ],
      "seit": "2026-12-09"
    },
    "gemini-nano-banana-3:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-nano-banana-3:batch",
      "name": "Google: Nano Banana 3 (batch)",
      "context": 131072,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "bild",
        "text"
      ],
      "seit": "2026-12-23"
    },
    "muse-ember-1-1": {
      "anbieter": "OpenRouter",
      "roh_id": "meta/muse-ember-1.1",
      "name": "Meta: Muse Ember 1.1",
      "context": 1048576,
      "in": 0.07,
      "out": 0.35,
      "typ": [
        "text"
      ],
      "seit": "2026-12-17"
    },
    "qwen4-35b-a3b": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen4-35b-a3b",
      "name": "Qwen: Qwen4 35B A3B",
      "context": 1048576,
      "in": 0.02,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "seit": "2026-12-05",
      "vorher": 0.024
    },
    "qwen4-35b-a3b:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen4-35b-a3b:batch",
      "name": "Qwen: Qwen4 35B A3B (batch)",
      "context": 1048576,
      "in": 0.03,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "seit": "2026-12-20"
    },
    "qwen4-35b-a3b:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen4-35b-a3b:tee",
      "name": "Qwen: Qwen4 35B A3B (TEE)",
      "context": 1048576,
      "in": 0.029,
      "out": 0.175,
      "typ": [
        "text"
      ],
      "seit": "2026-12-08",
      "vorher": 0.036
    },
    "minimax-m4": {
      "anbieter": "OpenRouter",
      "roh_id": "minimax/minimax-m4",
      "name": "MiniMax: MiniMax M4",
      "context": 1048576,
      "in": 0.8,
      "out": 3.1,
      "typ": [
        "text"
      ],
      "seit": "2026-12-04"
    },
    "flint-latest:free": {
      "anbieter": "OpenRouter",
      "roh_id": "~recursive/flint-latest:free",
      "name": "Recursive: Flint Latest (free)",
      "context": 262144,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true,
      "seit": "2026-12-03"
    },
    "flint-v1-1:free": {
      "anbieter": "OpenRouter",
      "roh_id": "recursive/flint-v1.1:free",
      "name": "Recursive: Flint 1.1 (free)",
      "context": 262144,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true,
      "seit": "2026-12-03"
    },
    "glm-5-4": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.4",
      "name": "Z.ai: GLM 5.4",
      "context": 1048576,
      "in": 1.4,
      "out": 4.4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03"
    },
    "ergo-1-0": {
      "anbieter": "OpenRouter",
      "roh_id": "amazon/ergo-1.0",
      "name": "Amazon Ergo",
      "context": 1048576,
      "in": 1.0,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-02",
      "vorher": 0.78
    },
    "ergo-1-0:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "amazon/ergo-1.0:batch",
      "name": "Amazon Ergo (batch)",
      "context": 1048576,
      "in": 0.5,
      "out": 1.337,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19",
      "vorher": 0.485
    },
    "ergo-1-0:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "amazon/ergo-1.0:tee",
      "name": "Amazon Ergo (TEE)",
      "context": 1048576,
      "in": 1.6,
      "out": 5.05,
      "typ": [
        "text"
      ],
      "seit": "2026-12-09",
      "vorher": 0.85
    },
    "toolcall:free": {
      "anbieter": "OpenRouter",
      "roh_id": "scaledown/toolcall:free",
      "name": "ScaleDown: Toolcall (free)",
      "context": 1000000,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true,
      "seit": "2026-12-02"
    },
    "gemini-carbon-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~google/gemini-carbon-latest",
      "name": "Google: Gemini Carbon Latest",
      "context": 1048576,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image",
      "seit": "2026-12-01",
      "vorher": 2.0
    },
    "gemini-neon-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~google/gemini-neon-latest",
      "name": "Google: Gemini Neon Latest",
      "context": 1048576,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image",
      "seit": "2026-12-01"
    },
    "kimi-pro-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~moonshotai/kimi-pro-latest",
      "name": "MoonshotAI: Kimi Pro Latest",
      "context": 1048576,
      "in": 0.3,
      "out": 8.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-01",
      "vorher": 0.2298
    },
    "kimi-pro-latest:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "~moonshotai/kimi-pro-latest:tee",
      "name": "MoonshotAI: Kimi Pro Latest (TEE)",
      "context": 1048576,
      "in": 2.7,
      "out": 13.5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-22",
      "vorher": 4.0
    },
    "step-5": {
      "anbieter": "OpenRouter",
      "roh_id": "stepfun/step-5",
      "name": "StepFun: Step 5",
      "context": 1048576,
      "in": 1.0,
      "out": 2.7,
      "typ": [
        "text"
      ],
      "seit": "2026-12-01"
    },
    "lingsante-3-1-air-vl": {
      "anbieter": "OpenRouter",
      "roh_id": "inclusionai/lingsante-3.1-air-vl",
      "name": "inclusionAI: LingSante 3.1 Air VL",
      "context": 131072,
      "in": 0.12,
      "out": 0.36,
      "typ": [
        "text"
      ],
      "seit": "2026-11-27",
      "vorher": 0.06
    },
    "ling-3-2-air": {
      "anbieter": "OpenRouter",
      "roh_id": "inclusionai/ling-3.2-air",
      "name": "inclusionAI: Ling 3.2 Air",
      "context": 262144,
      "in": 0.5,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-01"
    },
    "solar-mini-4-5": {
      "anbieter": "OpenRouter",
      "roh_id": "upstage/solar-mini-4-5",
      "name": "Upstage: Solar Mini 4.5",
      "context": 524288,
      "in": 0.03,
      "out": 0.12,
      "typ": [
        "text"
      ],
      "seit": "2026-11-25",
      "vorher": 0.01
    },
    "solar-pro-4-contributor": {
      "anbieter": "OpenRouter",
      "roh_id": "upstage/solar-pro-4-contributor",
      "name": "Upstage: Solar Pro 4 Contributor",
      "context": 524288,
      "in": 0.09,
      "out": 0.36,
      "typ": [
        "text"
      ],
      "seit": "2026-11-25"
    },
    "mimo-v2-6-flash-mopd": {
      "anbieter": "OpenRouter",
      "roh_id": "xiaomi/mimo-v2.6-flash-mopd",
      "name": "Xiaomi: MiMo-V2.6-Flash-MOPD",
      "context": 1048576,
      "in": 0.5,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "seit": "2026-11-25",
      "vorher": 0.25
    },
    "inkling-2-mini": {
      "anbieter": "OpenRouter",
      "roh_id": "thinkingmachines/inkling-2-mini",
      "name": "Thinking Machines: Inkling 2 Mini",
      "context": 1048576,
      "in": 0.0248,
      "out": 0.099,
      "typ": [
        "text"
      ],
      "vorher": 0.075
    },
    "inkling-2-mini:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "thinkingmachines/inkling-2-mini:tee",
      "name": "Thinking Machines: Inkling 2 Mini (TEE)",
      "context": 262144,
      "in": 0.06,
      "out": 0.24,
      "typ": [
        "text"
      ],
      "seit": "2026-12-08",
      "vorher": 0.0241
    },
    "daisyrose-27b": {
      "anbieter": "OpenRouter",
      "roh_id": "radixark/daisyrose-27b",
      "name": "RadixArk: DaisyRose 27B",
      "context": 262144,
      "in": 0.2,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "vorher": 0.15
    },
    "pixtral-large-2502": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/pixtral-large-2502",
      "name": "Mistral: Pixtral Large 2502",
      "context": 128000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ]
    },
    "gemini-4-neon": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-4-neon",
      "name": "Google: Gemini 4 Neon",
      "context": 1048576,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gemini-4-neon:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-4-neon:batch",
      "name": "Google: Gemini 4 Neon (batch)",
      "context": 1048576,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gpt-6-2-astra-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.2-astra-pro",
      "name": "OpenAI: GPT-6.2 Astra Pro",
      "context": 1050000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-2-astra-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.2-astra-pro:batch",
      "name": "OpenAI: GPT-6.2 Astra Pro (batch)",
      "context": 1050000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-2-astra": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.2-astra",
      "name": "OpenAI: GPT-6.2 Astra",
      "context": 1050000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-2-astra:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.2-astra:batch",
      "name": "OpenAI: GPT-6.2 Astra (batch)",
      "context": 1050000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-2-sol-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.2-sol-pro",
      "name": "OpenAI: GPT-6.2 Sol Pro",
      "context": 1050000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-2-sol-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.2-sol-pro:batch",
      "name": "OpenAI: GPT-6.2 Sol Pro (batch)",
      "context": 1050000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-2-sol": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.2-sol",
      "name": "OpenAI: GPT-6.2 Sol",
      "context": 1050000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-2-sol:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.2-sol:batch",
      "name": "OpenAI: GPT-6.2 Sol (batch)",
      "context": 1050000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "hy4-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "tencent/hy4-flash",
      "name": "Tencent: Hy4 flash",
      "context": 1048576,
      "in": 0.035,
      "out": 0.1405,
      "typ": [
        "text"
      ],
      "vorher": 0.07
    },
    "qwen4-max": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen4-max",
      "name": "Qwen: Qwen4 Max",
      "context": 1000000,
      "in": 1.425,
      "out": 4.275,
      "typ": [
        "text"
      ]
    },
    "ling-3-2-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "inclusionai/ling-3.2-flash",
      "name": "inclusionAI: Ling 3.2 Flash",
      "context": 262144,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "seit": "2026-11-28"
    },
    "gemini-4-hydrogen": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-4-hydrogen",
      "name": "Google: Gemini 4 Hydrogen",
      "context": 1048576,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gemini-4-hydrogen:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-4-hydrogen:batch",
      "name": "Google: Gemini 4 Hydrogen (batch)",
      "context": 1048576,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "ernie-5-5-flash-preview": {
      "anbieter": "OpenRouter",
      "roh_id": "baidu/ernie-5.5-flash-preview",
      "name": "Baidu: ERNIE-5.5-Flash-Preview",
      "context": 1024000,
      "in": 0.28,
      "out": 1.13,
      "typ": [
        "text"
      ],
      "seit": "2026-12-07"
    },
    "ernie-light-dt-1-0-intl": {
      "anbieter": "OpenRouter",
      "roh_id": "baidu/ernie-light-dt-1.0-intl",
      "name": "Baidu: ERNIE-Light-DT-1.0",
      "context": 1024000,
      "in": 1.13,
      "out": 3.94,
      "typ": [
        "text"
      ]
    },
    "gemini-4-carbon": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-4-carbon",
      "name": "Google: Gemini 4 Carbon",
      "context": 1048576,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image",
      "vorher": 2.0
    },
    "gemini-4-carbon:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-4-carbon:batch",
      "name": "Google: Gemini 4 Carbon (batch)",
      "context": 1048576,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image",
      "vorher": 1.0
    },
    "inkling-2-small": {
      "anbieter": "OpenRouter",
      "roh_id": "thinkingmachines/inkling-2-small",
      "name": "Thinking Machines: Inkling 2 Small",
      "context": 1048576,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "vorher": 0.3
    },
    "inkling-2-small:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "thinkingmachines/inkling-2-small:tee",
      "name": "Thinking Machines: Inkling 2 Small (TEE)",
      "context": 524288,
      "in": 0.3,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-21"
    },
    "claude-fable-5-2": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-fable-5.2",
      "name": "Anthropic: Claude Fable 5.2",
      "context": 1000000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ]
    },
    "claude-fable-5-2:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-fable-5.2:batch",
      "name": "Anthropic: Claude Fable 5.2 (batch)",
      "context": 1000000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ]
    },
    "muse-ember": {
      "anbieter": "OpenRouter",
      "roh_id": "meta/muse-ember",
      "name": "Meta: Muse Ember",
      "context": 1048576,
      "in": 0.1,
      "out": 0.5,
      "typ": [
        "text"
      ]
    },
    "claude-mythos-5-2": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-mythos-5.2",
      "name": "Anthropic: Claude Mythos 5.2",
      "context": 1000000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-05"
    },
    "lfm-3-1-7b": {
      "anbieter": "OpenRouter",
      "roh_id": "liquid/lfm-3-1.7b",
      "name": "LiquidAI: LFM3-1.7B",
      "context": 262144,
      "in": 0.08,
      "out": 0.2,
      "typ": [
        "text"
      ]
    },
    "lfm-3-1-7b:free": {
      "anbieter": "OpenRouter",
      "roh_id": "liquid/lfm-3-1.7b:free",
      "name": "LiquidAI: LFM3-1.7B (free)",
      "context": 262144,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true
    },
    "gemini-omni-1-2-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-omni-1.2-flash",
      "name": "Google: Gemini Omni 1.2 Flash",
      "context": 131072,
      "in": 1.5,
      "out": 9.0,
      "typ": [
        "text",
        "video"
      ]
    },
    "midm-k-3-0-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "kt/midm-k-3.0-pro",
      "name": "KT: Mi:dm K 3.0 Pro",
      "context": 261795,
      "in": 0.2,
      "out": 0.8,
      "typ": [
        "text"
      ]
    },
    "gemini-omni-1-1-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-omni-1.1-flash",
      "name": "Google: Gemini Omni 1.1 Flash",
      "context": 131072,
      "in": 1.5,
      "out": 9.0,
      "typ": [
        "text",
        "video"
      ]
    },
    "ripple-65b-preview": {
      "anbieter": "OpenRouter",
      "roh_id": "ricursiveai/ripple-65b-preview",
      "name": "Ricursive: Ripple 65B Preview",
      "context": 131072,
      "in": 0.2,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "vorher": 0.1
    },
    "hy4": {
      "anbieter": "OpenRouter",
      "roh_id": "tencent/hy4",
      "name": "Tencent: Hy4",
      "context": 1048576,
      "in": 0.417,
      "out": 1.2505,
      "typ": [
        "text"
      ],
      "vorher": 0.834
    },
    "motif-3": {
      "anbieter": "OpenRouter",
      "roh_id": "motif-technologies/motif-3",
      "name": "Motif Technologies: Motif 3",
      "context": 262144,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ]
    },
    "glm-5-3-flashx-legal": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.3-flashx-legal",
      "name": "Z.ai: GLM 5.3 FlashX Legal",
      "context": 1048576,
      "in": 0.37,
      "out": 1.25,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-cyber": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.6-cyber",
      "name": "OpenAI: GPT-5.6 Cyber",
      "context": 400000,
      "in": 12.5,
      "out": 75.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-05"
    },
    "claude-mythos-5": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-mythos-5",
      "name": "Anthropic: Claude Mythos 5",
      "context": 1000000,
      "in": 10.0,
      "out": 50.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-05"
    },
    "claude-mythos-5-1": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-mythos-5.1",
      "name": "Anthropic: Claude Mythos 5.1",
      "context": 1000000,
      "in": 10.0,
      "out": 50.0,
      "typ": [
        "text"
      ],
      "seit": "2026-12-05"
    },
    "particle-1": {
      "anbieter": "OpenRouter",
      "roh_id": "particle-ai/particle-1",
      "name": "Particle AI: Particle-1",
      "context": 1048576,
      "in": 0.07,
      "out": 0.5,
      "typ": [
        "text"
      ]
    },
    "particle-1:free": {
      "anbieter": "OpenRouter",
      "roh_id": "particle-ai/particle-1:free",
      "name": "Particle AI: Particle-1 (free)",
      "context": 1048576,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true
    },
    "gpt-6-1-terra-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.1-terra-pro",
      "name": "OpenAI: GPT-6.1 Terra Pro",
      "context": 1050000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-1-terra-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.1-terra-pro:batch",
      "name": "OpenAI: GPT-6.1 Terra Pro (batch)",
      "context": 1050000,
      "in": 0.5,
      "out": 2.5,
      "typ": [
        "text"
      ]
    },
    "gpt-6-1-terra": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.1-terra",
      "name": "OpenAI: GPT-6.1 Terra",
      "context": 1050000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-1-terra:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.1-terra:batch",
      "name": "OpenAI: GPT-6.1 Terra (batch)",
      "context": 1050000,
      "in": 0.5,
      "out": 2.5,
      "typ": [
        "text"
      ]
    },
    "kimi-k3-1-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "moonshotai/kimi-k3.1-pro",
      "name": "MoonshotAI: Kimi K3.1 Pro",
      "context": 1048576,
      "in": 0.3,
      "out": 8.0,
      "typ": [
        "text"
      ],
      "vorher": 0.2298
    },
    "kimi-k3-1-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "moonshotai/kimi-k3.1-pro:batch",
      "name": "MoonshotAI: Kimi K3.1 Pro (batch)",
      "context": 1048576,
      "in": 0.372,
      "out": 5.583,
      "typ": [
        "text"
      ]
    },
    "kimi-k3-1-pro:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "moonshotai/kimi-k3.1-pro:tee",
      "name": "MoonshotAI: Kimi K3.1 Pro (TEE)",
      "context": 1048576,
      "in": 2.7,
      "out": 13.5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-22",
      "vorher": 4.0
    },
    "minimax-m3-1-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax: MiniMax M3.1 Flash",
      "context": 1048576,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "vorher": 0.075
    },
    "deepseek-v4-1-flash-1017": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek: DeepSeek V4.1 Flash 1017",
      "context": 1048576,
      "in": 0.04,
      "out": 0.3,
      "typ": [
        "text"
      ],
      "vorher": 0.045
    },
    "deepseek-v4-1-flash-1017:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4.1-flash-1017:batch",
      "name": "DeepSeek: DeepSeek V4.1 Flash 1017 (batch)",
      "context": 1048576,
      "in": 0.035,
      "out": 0.149,
      "typ": [
        "text"
      ]
    },
    "deepseek-v4-1-flash-1017:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4.1-flash-1017:tee",
      "name": "DeepSeek: DeepSeek V4.1 Flash 1017 (TEE)",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03",
      "vorher": 0.21
    },
    "glimpse": {
      "anbieter": "OpenRouter",
      "roh_id": "elorian/glimpse",
      "name": "Elorian: Glimpse",
      "context": 262144,
      "in": 0.6,
      "out": 3.0,
      "typ": [
        "text"
      ]
    },
    "beam-1-0-501b-a23b": {
      "anbieter": "OpenRouter",
      "roh_id": "reflection/beam-1.0-501b-a23b",
      "name": "Reflection: Beam 1.0 501B A23B",
      "context": 1048576,
      "in": 0.125,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "vorher": 0.26
    },
    "ternary-bonsai-2-9b": {
      "anbieter": "OpenRouter",
      "roh_id": "prism-ml/ternary-bonsai-2-9b",
      "name": "PrismML: Ternary Bonsai 2 9B",
      "context": 262144,
      "in": 0.08,
      "out": 0.13,
      "typ": [
        "text"
      ]
    },
    "muse-spark-open": {
      "anbieter": "OpenRouter",
      "roh_id": "meta/muse-spark-open",
      "name": "Meta: Muse Spark Open",
      "context": 1048576,
      "in": 1.25,
      "out": 4.25,
      "typ": [
        "text"
      ]
    },
    "nemotron-3-5-super-vl": {
      "anbieter": "OpenRouter",
      "roh_id": "nvidia/nemotron-3.5-super-vl",
      "name": "NVIDIA: Nemotron 3.5 Super VL",
      "context": 1048576,
      "in": 0.15,
      "out": 0.47,
      "typ": [
        "text"
      ]
    },
    "nemotron-3-5-super-vl:free": {
      "anbieter": "OpenRouter",
      "roh_id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "NVIDIA: Nemotron 3.5 Super VL (free)",
      "context": 1000000,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true
    },
    "lfm-2-5-24b-a2b": {
      "anbieter": "OpenRouter",
      "roh_id": "liquid/lfm-2.5-24b-a2b",
      "name": "LiquidAI: LFM2.5-24B-A2B",
      "context": 128000,
      "in": 0.05,
      "out": 0.7,
      "typ": [
        "text"
      ]
    },
    "gemini-4-argon": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-4-argon",
      "name": "Google: Gemini 4 Argon",
      "context": 1048576,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image",
      "vorher": 2.0
    },
    "gemini-4-argon:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-4-argon:batch",
      "name": "Google: Gemini 4 Argon (batch)",
      "context": 1048576,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image",
      "vorher": 1.0
    },
    "summarize": {
      "anbieter": "OpenRouter",
      "roh_id": "scaledown/summarize",
      "name": "ScaleDown: Summarize",
      "context": 1000000,
      "in": 0.04,
      "out": null,
      "typ": [
        "text"
      ]
    },
    "extract": {
      "anbieter": "OpenRouter",
      "roh_id": "scaledown/extract",
      "name": "ScaleDown: Extract",
      "context": 1000000,
      "in": 0.04,
      "out": null,
      "typ": [
        "text"
      ]
    },
    "muse-wonder": {
      "anbieter": "OpenRouter",
      "roh_id": "meta/muse-wonder",
      "name": "Meta: Muse Wonder",
      "context": 1048576,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ]
    },
    "claude-haiku-5-5": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-haiku-5.5",
      "name": "Anthropic: Claude Haiku 5.5",
      "context": 1000000,
      "in": 0.1,
      "out": 0.5,
      "typ": [
        "text"
      ]
    },
    "claude-haiku-5-5:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-haiku-5.5:batch",
      "name": "Anthropic: Claude Haiku 5.5 (batch)",
      "context": 1000000,
      "in": 0.05,
      "out": 0.25,
      "typ": [
        "text"
      ]
    },
    "gemini-nano-banana-2-1": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-nano-banana-2.1",
      "name": "Google: Nano Banana 2.1",
      "context": 65536,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "bild",
        "text"
      ]
    },
    "gemini-nano-banana-2-1:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-nano-banana-2.1:batch",
      "name": "Google: Nano Banana 2.1 (batch)",
      "context": 65536,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "bild",
        "text"
      ],
      "seit": "2026-12-09"
    },
    "mistral-large-4-0": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-large-4-0",
      "name": "Mistral: Mistral Large 4",
      "context": 1048576,
      "in": 0.7,
      "out": 2.1,
      "typ": [
        "text"
      ]
    },
    "ling-3-1-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "inclusionai/ling-3.1-flash",
      "name": "inclusionAI: Ling 3.1 Flash",
      "context": 1048576,
      "in": 0.4,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "vorher": 0.075
    },
    "gpt-6-1-sol-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.1-sol-pro",
      "name": "OpenAI: GPT-6.1 Sol Pro",
      "context": 1050000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-1-sol-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.1-sol-pro:batch",
      "name": "OpenAI: GPT-6.1 Sol Pro (batch)",
      "context": 1050000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-1-sol": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.1-sol",
      "name": "OpenAI: GPT-6.1 Sol",
      "context": 1050000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-1-sol:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6.1-sol:batch",
      "name": "OpenAI: GPT-6.1 Sol (batch)",
      "context": 1050000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "claude-sonnet-5-5": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-sonnet-5.5",
      "name": "Anthropic: Claude Sonnet 5.5",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "claude-sonnet-5-5:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-sonnet-5.5:batch",
      "name": "Anthropic: Claude Sonnet 5.5 (batch)",
      "context": 1000000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "perceptron-mk1-5": {
      "anbieter": "OpenRouter",
      "roh_id": "perceptron/perceptron-mk1.5",
      "name": "Perceptron: Perceptron Mk1.5",
      "context": 36864,
      "in": 0.15,
      "out": 1.5,
      "typ": [
        "text"
      ]
    },
    "ember-1": {
      "anbieter": "OpenRouter",
      "roh_id": "fireworks/ember-1",
      "name": "Fireworks: Ember-1",
      "context": 1048576,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ]
    },
    "glm-5-3-prime": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.3-prime",
      "name": "Z.ai: GLM 5.3 Prime",
      "context": 1000000,
      "in": 1.68,
      "out": 5.28,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-max-prime": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.8-max-prime",
      "name": "Qwen: Qwen3.8 Max Prime",
      "context": 1000000,
      "in": 4.0,
      "out": 12.0,
      "typ": [
        "text"
      ]
    },
    "aion-3-5-mini": {
      "anbieter": "OpenRouter",
      "roh_id": "aion-labs/aion-3.5-mini",
      "name": "AionLabs: Aion 3.5 Mini",
      "context": 262144,
      "in": 0.7,
      "out": 1.4,
      "typ": [
        "text"
      ]
    },
    "aion-3-5": {
      "anbieter": "OpenRouter",
      "roh_id": "aion-labs/aion-3.5",
      "name": "AionLabs: Aion 3.5",
      "context": 262144,
      "in": 3.0,
      "out": 6.0,
      "typ": [
        "text"
      ]
    },
    "command-a-plus": {
      "anbieter": "OpenRouter",
      "roh_id": "cohere/command-a-plus",
      "name": "Cohere: Command A+",
      "context": 192000,
      "in": 0.3,
      "out": 1.5,
      "typ": [
        "text"
      ]
    },
    "gpt-6-luna-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6-luna-pro",
      "name": "OpenAI: GPT-6 Luna Pro",
      "context": 1050000,
      "in": 0.1,
      "out": 0.5,
      "typ": [
        "text"
      ]
    },
    "gpt-6-luna-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6-luna-pro:batch",
      "name": "OpenAI: GPT-6 Luna Pro (batch)",
      "context": 1050000,
      "in": 0.05,
      "out": 0.25,
      "typ": [
        "text"
      ]
    },
    "gpt-6-luna": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6-luna",
      "name": "OpenAI: GPT-6 Luna",
      "context": 1050000,
      "in": 0.1,
      "out": 0.5,
      "typ": [
        "text"
      ]
    },
    "gpt-6-luna:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6-luna:batch",
      "name": "OpenAI: GPT-6 Luna (batch)",
      "context": 1050000,
      "in": 0.05,
      "out": 0.25,
      "typ": [
        "text"
      ]
    },
    "gpt-6-sol-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6-sol-pro",
      "name": "OpenAI: GPT-6 Sol Pro",
      "context": 1050000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-sol-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6-sol-pro:batch",
      "name": "OpenAI: GPT-6 Sol Pro (batch)",
      "context": 1050000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-sol": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6-sol",
      "name": "OpenAI: GPT-6 Sol",
      "context": 1050000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-sol:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6-sol:batch",
      "name": "OpenAI: GPT-6 Sol (batch)",
      "context": 1050000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "claude-opus-5-5": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-5.5",
      "name": "Anthropic: Claude Opus 5.5",
      "context": 1000000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ]
    },
    "claude-opus-5-5:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-5.5:batch",
      "name": "Anthropic: Claude Opus 5.5 (batch)",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "mimo-v2-6-pro-ultraspeed": {
      "anbieter": "OpenRouter",
      "roh_id": "xiaomi/mimo-v2.6-pro-ultraspeed",
      "name": "Xiaomi: MiMo-V2.6-Pro-UltraSpeed",
      "context": 1048576,
      "in": 4.35,
      "out": 8.7,
      "typ": [
        "text"
      ]
    },
    "mimo-v2-6-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "xiaomi/mimo-v2.6-flash",
      "name": "Xiaomi: MiMo-V2.6-Flash",
      "context": 1048576,
      "in": 0.14,
      "out": 0.28,
      "typ": [
        "text"
      ]
    },
    "mimo-v2-6-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "xiaomi/mimo-v2.6-pro",
      "name": "Xiaomi: MiMo-V2.6-Pro",
      "context": 1048576,
      "in": 0.435,
      "out": 0.87,
      "typ": [
        "text"
      ]
    },
    "grok-4-7": {
      "anbieter": "OpenRouter",
      "roh_id": "x-ai/grok-4.7",
      "name": "SpaceXSI: Grok 4.7",
      "context": 500000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ]
    },
    "grok-4-7:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "x-ai/grok-4.7:batch",
      "name": "SpaceXSI: Grok 4.7 (batch)",
      "context": 500000,
      "in": 1.6,
      "out": 4.8,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-omni-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.8-omni-flash",
      "name": "Qwen: Qwen3.8 Omni Flash",
      "context": 1000000,
      "in": 0.15,
      "out": 0.47,
      "typ": [
        "text"
      ]
    },
    "ternary-bonsai-2-27b": {
      "anbieter": "OpenRouter",
      "roh_id": "prism-ml/ternary-bonsai-2-27b",
      "name": "PrismML: Ternary Bonsai 2 27B",
      "context": 262144,
      "in": 0.075,
      "out": 0.5,
      "typ": [
        "text"
      ]
    },
    "glm-5-3-flashx": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.3-flashx",
      "name": "Z.ai: GLM 5.3 FlashX",
      "context": 1048576,
      "in": 0.37,
      "out": 1.25,
      "typ": [
        "text"
      ]
    },
    "deepseek-pro-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~deepseek/deepseek-pro-latest",
      "name": "DeepSeek: DeepSeek Pro Latest",
      "context": 1048576,
      "in": 1.32,
      "out": 3.96,
      "typ": [
        "text"
      ],
      "vorher": 0.66
    },
    "deepseek-flash-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~deepseek/deepseek-flash-latest",
      "name": "DeepSeek: DeepSeek Flash Latest",
      "context": 1048576,
      "in": 0.02,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "vorher": 0.013
    },
    "deepseek-flash-latest:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "~deepseek/deepseek-flash-latest:tee",
      "name": "DeepSeek: DeepSeek Flash Latest (TEE)",
      "context": 1048576,
      "in": 0.21,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03",
      "vorher": 0.55
    },
    "schematron-v2-turbo": {
      "anbieter": "OpenRouter",
      "roh_id": "inference-net/schematron-v2-turbo",
      "name": "Inference.net: Schematron V2 Turbo",
      "context": 128000,
      "in": 0.03,
      "out": 0.15,
      "typ": [
        "text"
      ]
    },
    "schematron-v2-small": {
      "anbieter": "OpenRouter",
      "roh_id": "inference-net/schematron-v2-small",
      "name": "Inference.net: Schematron V2 Small",
      "context": 128000,
      "in": 0.05,
      "out": 0.23,
      "typ": [
        "text"
      ]
    },
    "gpt-astra-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~openai/gpt-astra-latest",
      "name": "OpenAI: GPT Astra Latest",
      "context": 1050000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ]
    },
    "gpt-sol-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~openai/gpt-sol-latest",
      "name": "OpenAI: GPT Sol Latest",
      "context": 1050000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "gpt-terra-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~openai/gpt-terra-latest",
      "name": "OpenAI: GPT Terra Latest",
      "context": 1050000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "gpt-luna-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~openai/gpt-luna-latest",
      "name": "OpenAI: GPT Luna Latest",
      "context": 1050000,
      "in": 0.1,
      "out": 0.5,
      "typ": [
        "text"
      ]
    },
    "fugu-ultra-v2": {
      "anbieter": "OpenRouter",
      "roh_id": "sakana/fugu-ultra-v2",
      "name": "Sakana: Fugu Ultra v2",
      "context": 1000000,
      "in": 5.0,
      "out": 30.0,
      "typ": [
        "text"
      ]
    },
    "fugu-max": {
      "anbieter": "OpenRouter",
      "roh_id": "sakana/fugu-max",
      "name": "Sakana: Fugu Max",
      "context": 1000000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ]
    },
    "deepseek-v4-1-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4.1-flash",
      "name": "DeepSeek: DeepSeek V4.1 Flash",
      "context": 1048576,
      "in": 0.05,
      "out": 0.24,
      "typ": [
        "text"
      ],
      "vorher": 0.13
    },
    "deepseek-v4-1-flash:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4.1-flash:batch",
      "name": "DeepSeek: DeepSeek V4.1 Flash (batch)",
      "context": 1048576,
      "in": 0.05,
      "out": 0.15,
      "typ": [
        "text"
      ]
    },
    "gpt-6-astra": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6-astra",
      "name": "OpenAI: GPT-6 Astra",
      "context": 1050000,
      "in": 10.0,
      "out": 50.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-astra:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6-astra:batch",
      "name": "OpenAI: GPT-6 Astra (batch)",
      "context": 1050000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-astra-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6-astra-pro",
      "name": "OpenAI: GPT-6 Astra Pro",
      "context": 1050000,
      "in": 10.0,
      "out": 50.0,
      "typ": [
        "text"
      ]
    },
    "gpt-6-astra-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-6-astra-pro:batch",
      "name": "OpenAI: GPT-6 Astra Pro (batch)",
      "context": 1050000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-max-0902": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.8-max-0902",
      "name": "Qwen: Qwen3.8 Max (0902)",
      "context": 1000000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-max-0902:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.8-max-0902:batch",
      "name": "Qwen: Qwen3.8 Max (0902) (batch)",
      "context": 262144,
      "in": 1.15,
      "out": 3.45,
      "typ": [
        "text"
      ]
    },
    "muse-spark-1-3": {
      "anbieter": "OpenRouter",
      "roh_id": "meta/muse-spark-1.3",
      "name": "Meta: Muse Spark 1.3",
      "context": 1048576,
      "in": 1.25,
      "out": 4.25,
      "typ": [
        "text"
      ]
    },
    "gemini-3-8-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.8-flash",
      "name": "Google: Gemini 3.8 Flash",
      "context": 1048576,
      "in": 0.825,
      "out": 4.125,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gemini-3-8-flash:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.8-flash:batch",
      "name": "Google: Gemini 3.8 Flash (batch)",
      "context": 1048576,
      "in": 0.375,
      "out": 1.875,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "claude-fable-5-1": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-fable-5.1",
      "name": "Anthropic: Claude Fable 5.1",
      "context": 1000000,
      "in": 10.0,
      "out": 50.0,
      "typ": [
        "text"
      ]
    },
    "claude-fable-5-1:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-fable-5.1:batch",
      "name": "Anthropic: Claude Fable 5.1 (batch)",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ]
    },
    "granite-4-2-8b": {
      "anbieter": "OpenRouter",
      "roh_id": "ibm-granite/granite-4.2-8b",
      "name": "IBM: Granite 4.2 8B",
      "context": 131072,
      "in": 0.06,
      "out": 0.15,
      "typ": [
        "text"
      ]
    },
    "glm-flash-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~z-ai/glm-flash-latest",
      "name": "Z.ai: GLM Flash Latest",
      "context": 1048576,
      "in": 0.075,
      "out": 0.25,
      "typ": [
        "text"
      ],
      "vorher": 0.11
    },
    "glm-flash-latest:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "~z-ai/glm-flash-latest:tee",
      "name": "Z.ai: GLM Flash Latest (TEE)",
      "context": 1048576,
      "in": 0.08,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03"
    },
    "qwen3-8-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.8-flash",
      "name": "Qwen: Qwen3.8 Flash",
      "context": 1000000,
      "in": 0.15,
      "out": 0.47,
      "typ": [
        "text"
      ],
      "vorher": 0.113
    },
    "glm-5-3-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.3-flash",
      "name": "Z.ai: GLM 5.3 Flash",
      "context": 1048576,
      "in": 0.075,
      "out": 0.25,
      "typ": [
        "text"
      ],
      "vorher": 0.11
    },
    "glm-5-3-flash:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.3-flash:batch",
      "name": "Z.ai: GLM 5.3 Flash (batch)",
      "context": 1048576,
      "in": 0.023,
      "out": 0.068,
      "typ": [
        "text"
      ]
    },
    "glm-5-3-flash:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.3-flash:tee",
      "name": "Z.ai: GLM 5.3 Flash (TEE)",
      "context": 1048576,
      "in": 0.08,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03"
    },
    "deepseek-v4-flash-vision-exp": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4-flash-vision-exp",
      "name": "DeepSeek: DeepSeek V4 Flash Vision Exp",
      "context": 1048576,
      "in": 0.2156,
      "out": 0.6468,
      "typ": [
        "text"
      ],
      "vorher": 0.44
    },
    "hy-mt2-1-8b": {
      "anbieter": "OpenRouter",
      "roh_id": "tencent/hy-mt2-1.8b",
      "name": "Tencent: Hy-MT2-1.8B",
      "context": 8192,
      "in": 0.044,
      "out": 0.177,
      "typ": [
        "text"
      ]
    },
    "hy-mt2-30b-a3b": {
      "anbieter": "OpenRouter",
      "roh_id": "tencent/hy-mt2-30b-a3b",
      "name": "Tencent: Hy-MT2-30B-A3B",
      "context": 8192,
      "in": 0.074,
      "out": 0.295,
      "typ": [
        "text"
      ]
    },
    "glm-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~z-ai/glm-latest",
      "name": "Z.ai: GLM Latest",
      "context": 1048576,
      "in": 1.4,
      "out": 4.4,
      "typ": [
        "text"
      ],
      "vorher": 1.2
    },
    "glm-latest:free": {
      "anbieter": "OpenRouter",
      "roh_id": "~z-ai/glm-latest:free",
      "name": "Z.ai: GLM Latest (free)",
      "context": 1048576,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true,
      "seit": "2026-12-15"
    },
    "glm-latest:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "~z-ai/glm-latest:tee",
      "name": "Z.ai: GLM Latest (TEE)",
      "context": 1048576,
      "in": 1.8,
      "out": 5.75,
      "typ": [
        "text"
      ],
      "seit": "2026-12-22"
    },
    "hy-mt2-7b": {
      "anbieter": "OpenRouter",
      "roh_id": "tencent/hy-mt2-7b",
      "name": "Tencent: Hy-MT2-7B",
      "context": 8192,
      "in": 0.074,
      "out": 0.295,
      "typ": [
        "text"
      ]
    },
    "glm-5-3": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.3",
      "name": "Z.ai: GLM 5.3",
      "context": 1048576,
      "in": 0.45,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "vorher": 0.0774
    },
    "glm-5-3:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.3:batch",
      "name": "Z.ai: GLM 5.3 (batch)",
      "context": 1048576,
      "in": 0.28,
      "out": 1.249,
      "typ": [
        "text"
      ]
    },
    "glm-5-3:free": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.3:free",
      "name": "Z.ai: GLM 5.3 (free)",
      "context": 1048576,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true,
      "seit": "2026-12-15"
    },
    "glm-5-3:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.3:tee",
      "name": "Z.ai: GLM 5.3 (TEE)",
      "context": 1048576,
      "in": 1.8,
      "out": 5.75,
      "typ": [
        "text"
      ],
      "seit": "2026-12-22"
    },
    "qwen3-8-27b": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.8-27b",
      "name": "Qwen: Qwen3.8 27B",
      "context": 1024000,
      "in": 0.06,
      "out": 1.96,
      "typ": [
        "text"
      ],
      "vorher": 0.04
    },
    "qwen3-8-27b:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.8-27b:batch",
      "name": "Qwen: Qwen3.8 27B (batch)",
      "context": 262144,
      "in": 0.16,
      "out": 2.0,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.8-27b:tee",
      "name": "Qwen: Qwen3.8 27B (TEE)",
      "context": 262144,
      "in": 0.04,
      "out": 1.25,
      "typ": [
        "text"
      ],
      "seit": "2026-12-09",
      "vorher": 0.075
    },
    "gemini-3-7-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.7-flash",
      "name": "Google: Gemini 3.7 Flash",
      "context": 1048576,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gemini-3-7-flash:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.7-flash:batch",
      "name": "Google: Gemini 3.7 Flash (batch)",
      "context": 1048576,
      "in": 0.375,
      "out": 1.875,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "seed-2-1-turbo": {
      "anbieter": "OpenRouter",
      "roh_id": "bytedance-seed/seed-2-1-turbo",
      "name": "ByteDance Seed: Seed 2.1 Turbo",
      "context": 262144,
      "in": 0.5,
      "out": 2.5,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-2-4t-a95b": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.8-2.4t-a95b",
      "name": "Qwen: Qwen3.8 2.4T A95B",
      "context": 1000000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ]
    },
    "deepseek-v4-pro-0813": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek: DeepSeek V4 Pro 0813",
      "context": 1048576,
      "in": 1.32,
      "out": 3.96,
      "typ": [
        "text"
      ],
      "vorher": 0.66
    },
    "grok-4-6": {
      "anbieter": "OpenRouter",
      "roh_id": "x-ai/grok-4.6",
      "name": "SpaceXSI: Grok 4.6",
      "context": 500000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ]
    },
    "grok-4-6:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "x-ai/grok-4.6:batch",
      "name": "SpaceXSI: Grok 4.6 (batch)",
      "context": 500000,
      "in": 1.6,
      "out": 4.8,
      "typ": [
        "text"
      ]
    },
    "nemotron-3-5-lightning": {
      "anbieter": "OpenRouter",
      "roh_id": "nvidia/nemotron-3.5-lightning",
      "name": "NVIDIA: Nemotron 3.5 Lightning",
      "context": 262144,
      "in": 0.05,
      "out": 0.16,
      "typ": [
        "text"
      ],
      "vorher": 0.025
    },
    "nemotron-3-5-lightning:free": {
      "anbieter": "OpenRouter",
      "roh_id": "nvidia/nemotron-3.5-lightning:free",
      "name": "NVIDIA: Nemotron 3.5 Lightning (free)",
      "context": 1000000,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true
    },
    "sakana-namazu": {
      "anbieter": "OpenRouter",
      "roh_id": "sakana/sakana-namazu",
      "name": "Sakana: Sakana Namazu",
      "context": 262144,
      "in": 1.9,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "vorher": 0.95
    },
    "solar-pro4": {
      "anbieter": "OpenRouter",
      "roh_id": "upstage/solar-pro4",
      "name": "Upstage: Solar Pro 4",
      "context": 524288,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ]
    },
    "muse-glimmer-30b": {
      "anbieter": "OpenRouter",
      "roh_id": "meta/muse-glimmer-30b",
      "name": "Meta: Muse Glimmer 30B",
      "context": 131072,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "vorher": 0.13
    },
    "muse-glimmer-30b:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "meta/muse-glimmer-30b:batch",
      "name": "Meta: Muse Glimmer 30B (batch)",
      "context": 131072,
      "in": 0.24,
      "out": 0.96,
      "typ": [
        "text"
      ]
    },
    "muse-spark-1-2": {
      "anbieter": "OpenRouter",
      "roh_id": "meta/muse-spark-1.2",
      "name": "Meta: Muse Spark 1.2",
      "context": 1048576,
      "in": 1.25,
      "out": 4.25,
      "typ": [
        "text"
      ]
    },
    "deepseek-v4-flash-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~deepseek/deepseek-v4-flash-latest",
      "name": "DeepSeek: DeepSeek V4 Flash Latest",
      "context": 1048576,
      "in": 0.06,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "vorher": 0.0458
    },
    "deepseek-v4-flash-0731": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek: DeepSeek V4 Flash 0731",
      "context": 1048576,
      "in": 0.06,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "vorher": 0.0458
    },
    "deepseek-v4-flash-0731:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4-flash-0731:batch",
      "name": "DeepSeek: DeepSeek V4 Flash 0731 (batch)",
      "context": 1048576,
      "in": 0.048,
      "out": 0.144,
      "typ": [
        "text"
      ]
    },
    "inkling-small:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "thinkingmachines/inkling-small:batch",
      "name": "Thinking Machines: Inkling Small (batch)",
      "context": 524288,
      "in": 0.36,
      "out": 0.96,
      "typ": [
        "text"
      ]
    },
    "qwen3-7-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.7-flash",
      "name": "Qwen: Qwen3.7 Flash",
      "context": 1000000,
      "in": 0.03,
      "out": 0.13,
      "typ": [
        "text"
      ]
    },
    "claude-opus-5": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-5",
      "name": "Anthropic: Claude Opus 5",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ]
    },
    "claude-opus-5:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-5:batch",
      "name": "Anthropic: Claude Opus 5 (batch)",
      "context": 1000000,
      "in": 2.5,
      "out": 12.5,
      "typ": [
        "text"
      ]
    },
    "gemini-3-6-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.6-flash",
      "name": "Google: Gemini 3.6 Flash",
      "context": 1048576,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gemini-3-6-flash:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.6-flash:batch",
      "name": "Google: Gemini 3.6 Flash (batch)",
      "context": 1048576,
      "in": 0.375,
      "out": 1.875,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gemini-3-5-flash-lite": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.5-flash-lite",
      "name": "Google: Gemini 3.5 Flash Lite",
      "context": 1048576,
      "in": 0.3,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gemini-3-5-flash-lite:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.5-flash-lite:batch",
      "name": "Google: Gemini 3.5 Flash Lite (batch)",
      "context": 1048576,
      "in": 0.15,
      "out": 1.25,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "inkling": {
      "anbieter": "OpenRouter",
      "roh_id": "thinkingmachines/inkling",
      "name": "Thinking Machines: Inkling",
      "context": 1048576,
      "in": 1.2,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "vorher": 1.25
    },
    "kimi-k3": {
      "anbieter": "OpenRouter",
      "roh_id": "moonshotai/kimi-k3",
      "name": "MoonshotAI: Kimi K3",
      "context": 1048576,
      "in": 0.192,
      "out": 15.9,
      "typ": [
        "text"
      ],
      "vorher": 1.5
    },
    "kimi-k3:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "moonshotai/kimi-k3:batch",
      "name": "MoonshotAI: Kimi K3 (batch)",
      "context": 1048576,
      "in": 2.28,
      "out": 11.4,
      "typ": [
        "text"
      ]
    },
    "muse-spark-1-1": {
      "anbieter": "OpenRouter",
      "roh_id": "meta/muse-spark-1.1",
      "name": "Meta: Muse Spark 1.1",
      "context": 1048576,
      "in": 1.25,
      "out": 4.25,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-luna-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.6-luna-pro",
      "name": "OpenAI: GPT-5.6 Luna Pro",
      "context": 1050000,
      "in": 0.2,
      "out": 1.2,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-luna-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.6-luna-pro:batch",
      "name": "OpenAI: GPT-5.6 Luna Pro (batch)",
      "context": 1050000,
      "in": 0.1,
      "out": 0.6,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-luna": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.6-luna",
      "name": "OpenAI: GPT-5.6 Luna",
      "context": 1050000,
      "in": 0.2,
      "out": 1.2,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-luna:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.6-luna:batch",
      "name": "OpenAI: GPT-5.6 Luna (batch)",
      "context": 1050000,
      "in": 0.1,
      "out": 0.6,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-terra-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.6-terra-pro",
      "name": "OpenAI: GPT-5.6 Terra Pro",
      "context": 1050000,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-terra-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.6-terra-pro:batch",
      "name": "OpenAI: GPT-5.6 Terra Pro (batch)",
      "context": 1050000,
      "in": 1.0,
      "out": 6.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-terra": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.6-terra",
      "name": "OpenAI: GPT-5.6 Terra",
      "context": 1050000,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-terra:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.6-terra:batch",
      "name": "OpenAI: GPT-5.6 Terra (batch)",
      "context": 1050000,
      "in": 1.0,
      "out": 6.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-sol-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.6-sol-pro",
      "name": "OpenAI: GPT-5.6 Sol Pro",
      "context": 1050000,
      "in": 5.0,
      "out": 30.0,
      "typ": [
        "text"
      ],
      "vorher": 4.0
    },
    "gpt-5-6-sol-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.6-sol-pro:batch",
      "name": "OpenAI: GPT-5.6 Sol Pro (batch)",
      "context": 1050000,
      "in": 2.5,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "vorher": 2.0
    },
    "gpt-5-6-sol": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.6-sol",
      "name": "OpenAI: GPT-5.6 Sol",
      "context": 1050000,
      "in": 5.5,
      "out": 33.0,
      "typ": [
        "text"
      ],
      "vorher": 5.0
    },
    "gpt-5-6-sol:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.6-sol:batch",
      "name": "OpenAI: GPT-5.6 Sol (batch)",
      "context": 1050000,
      "in": 2.5,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "vorher": 2.0
    },
    "grok-4-5": {
      "anbieter": "OpenRouter",
      "roh_id": "x-ai/grok-4.5",
      "name": "SpaceXSI: Grok 4.5",
      "context": 500000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ]
    },
    "grok-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~x-ai/grok-latest",
      "name": "xAI: Grok Latest",
      "context": 500000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ]
    },
    "aion-3-0-mini": {
      "anbieter": "OpenRouter",
      "roh_id": "aion-labs/aion-3.0-mini",
      "name": "AionLabs: Aion-3.0-Mini",
      "context": 131072,
      "in": 0.7,
      "out": 1.4,
      "typ": [
        "text"
      ]
    },
    "aion-3-0": {
      "anbieter": "OpenRouter",
      "roh_id": "aion-labs/aion-3.0",
      "name": "AionLabs: Aion-3.0",
      "context": 131072,
      "in": 3.0,
      "out": 6.0,
      "typ": [
        "text"
      ]
    },
    "claude-sonnet-5": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-sonnet-5",
      "name": "Anthropic: Claude Sonnet 5",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "claude-sonnet-5:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-sonnet-5:batch",
      "name": "Anthropic: Claude Sonnet 5 (batch)",
      "context": 1000000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-flash-lite-image": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.1-flash-lite-image",
      "name": "Google: Nano Banana 2 Lite (Gemini 3.1 Flash Lite Image)",
      "context": 65536,
      "in": 0.25,
      "out": 1.5,
      "typ": [
        "bild",
        "text"
      ]
    },
    "gemini-3-1-flash-lite-image:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.1-flash-lite-image:batch",
      "name": "Google: Nano Banana 2 Lite (Gemini 3.1 Flash Lite Image) (batch)",
      "context": 65536,
      "in": 0.125,
      "out": 0.75,
      "typ": [
        "bild",
        "text"
      ],
      "seit": "2026-12-09"
    },
    "fugu-ultra": {
      "anbieter": "OpenRouter",
      "roh_id": "sakana/fugu-ultra",
      "name": "Sakana: Fugu Ultra",
      "context": 1000000,
      "in": 5.0,
      "out": 30.0,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-flash-image": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.1-flash-image",
      "name": "Google: Nano Banana 2 (Gemini 3.1 Flash Image)",
      "context": 131072,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "bild",
        "text"
      ]
    },
    "gemini-3-pro-image": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3-pro-image",
      "name": "Google: Nano Banana Pro (Gemini 3 Pro Image)",
      "context": 131072,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "bild",
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "glm-5-2": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.2",
      "name": "Z.ai: GLM 5.2",
      "context": 1048576,
      "in": 0.62,
      "out": 2.42,
      "typ": [
        "text"
      ],
      "vorher": 0.007
    },
    "kimi-k2-7-code": {
      "anbieter": "OpenRouter",
      "roh_id": "moonshotai/kimi-k2.7-code",
      "name": "MoonshotAI: Kimi K2.7 Code",
      "context": 262144,
      "in": 0.63,
      "out": 3.5,
      "typ": [
        "text"
      ],
      "vorher": 0.6
    },
    "claude-fable-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~anthropic/claude-fable-latest",
      "name": "Anthropic: Claude Fable Latest",
      "context": 1000000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ]
    },
    "claude-fable-5": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-fable-5",
      "name": "Anthropic: Claude Fable 5",
      "context": 1000000,
      "in": 10.0,
      "out": 50.0,
      "typ": [
        "text"
      ]
    },
    "claude-fable-5:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-fable-5:batch",
      "name": "Anthropic: Claude Fable 5 (batch)",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ]
    },
    "nemotron-3-ultra-550b-a55b": {
      "anbieter": "OpenRouter",
      "roh_id": "nvidia/nemotron-3-ultra-550b-a55b",
      "name": "NVIDIA: Nemotron 3 Ultra",
      "context": 262144,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "vorher": 0.25
    },
    "nemotron-3-ultra-550b-a55b:free": {
      "anbieter": "OpenRouter",
      "roh_id": "nvidia/nemotron-3-ultra-550b-a55b:free",
      "name": "NVIDIA: Nemotron 3 Ultra (free)",
      "context": 1000000,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true
    },
    "qwen3-7-plus": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.7-plus",
      "name": "Qwen: Qwen3.7 Plus",
      "context": 1000000,
      "in": 0.32,
      "out": 1.28,
      "typ": [
        "text"
      ],
      "vorher": 0.2208
    },
    "qwen3-7-plus:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.7-plus:batch",
      "name": "Qwen: Qwen3.7 Plus (batch)",
      "context": 262144,
      "in": 0.23,
      "out": 0.92,
      "typ": [
        "text"
      ]
    },
    "minimax-m3": {
      "anbieter": "OpenRouter",
      "roh_id": "minimax/minimax-m3",
      "name": "MiniMax: MiniMax M3",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ]
    },
    "minimax-m3:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "minimax/minimax-m3:batch",
      "name": "MiniMax: MiniMax M3 (batch)",
      "context": 524288,
      "in": 0.224,
      "out": 0.88,
      "typ": [
        "text"
      ]
    },
    "step-3-7-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "stepfun/step-3.7-flash",
      "name": "StepFun: Step 3.7 Flash",
      "context": 256000,
      "in": 0.2,
      "out": 1.15,
      "typ": [
        "text"
      ]
    },
    "claude-opus-4-8": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-4.8",
      "name": "Anthropic: Claude Opus 4.8",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ]
    },
    "claude-opus-4-8:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-4.8:batch",
      "name": "Anthropic: Claude Opus 4.8 (batch)",
      "context": 1000000,
      "in": 2.5,
      "out": 12.5,
      "typ": [
        "text"
      ]
    },
    "qwen3-7-max": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.7-max",
      "name": "Qwen: Qwen3.7 Max",
      "context": 1000000,
      "in": 1.475,
      "out": 4.425,
      "typ": [
        "text"
      ]
    },
    "gemini-3-5-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.5-flash",
      "name": "Google: Gemini 3.5 Flash",
      "context": 1048576,
      "in": 1.5,
      "out": 9.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gemini-3-5-flash:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.5-flash:batch",
      "name": "Google: Gemini 3.5 Flash (batch)",
      "context": 1048576,
      "in": 0.75,
      "out": 4.5,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "perceptron-mk1": {
      "anbieter": "OpenRouter",
      "roh_id": "perceptron/perceptron-mk1",
      "name": "Perceptron: Perceptron Mk1",
      "context": 32768,
      "in": 0.15,
      "out": 1.5,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-flash-lite": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.1-flash-lite",
      "name": "Google: Gemini 3.1 Flash Lite",
      "context": 1048576,
      "in": 0.25,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gemini-3-1-flash-lite:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.1-flash-lite:batch",
      "name": "Google: Gemini 3.1 Flash Lite (batch)",
      "context": 1048576,
      "in": 0.125,
      "out": 0.75,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gpt-chat-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-chat-latest",
      "name": "OpenAI: GPT Chat Latest",
      "context": 400000,
      "in": 5.0,
      "out": 30.0,
      "typ": [
        "text"
      ]
    },
    "grok-4-3": {
      "anbieter": "OpenRouter",
      "roh_id": "x-ai/grok-4.3",
      "name": "SpaceXSI: Grok 4.3",
      "context": 1000000,
      "in": 1.25,
      "out": 2.5,
      "typ": [
        "text"
      ]
    },
    "grok-4-3:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "x-ai/grok-4.3:batch",
      "name": "SpaceXSI: Grok 4.3 (batch)",
      "context": 1000000,
      "in": 1.0,
      "out": 2.0,
      "typ": [
        "text"
      ]
    },
    "mistral-medium-3-5": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-medium-3-5",
      "name": "Mistral: Mistral Medium 3.5",
      "context": 262144,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ]
    },
    "mistral-medium-3-5:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-medium-3-5:batch",
      "name": "Mistral: Mistral Medium 3.5 (batch)",
      "context": 262144,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "text"
      ]
    },
    "nemotron-3-nano-omni-30b-a3b-reasoning:free": {
      "anbieter": "OpenRouter",
      "roh_id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "NVIDIA: Nemotron 3 Nano Omni (free)",
      "context": 256000,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true
    },
    "claude-haiku-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~anthropic/claude-haiku-latest",
      "name": "Anthropic: Claude Haiku Latest",
      "context": 1000000,
      "in": 0.1,
      "out": 0.5,
      "typ": [
        "text"
      ]
    },
    "gpt-mini-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~openai/gpt-mini-latest",
      "name": "OpenAI: GPT Mini Latest",
      "context": 400000,
      "in": 0.75,
      "out": 4.5,
      "typ": [
        "text"
      ]
    },
    "gemini-pro-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~google/gemini-pro-latest",
      "name": "Google: Gemini Pro Latest",
      "context": 1048576,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image",
      "vorher": 2.0
    },
    "kimi-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~moonshotai/kimi-latest",
      "name": "MoonshotAI: Kimi Latest",
      "context": 1048576,
      "in": 0.192,
      "out": 15.9,
      "typ": [
        "text"
      ],
      "vorher": 0.1453
    },
    "gemini-flash-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~google/gemini-flash-latest",
      "name": "Google: Gemini Flash Latest",
      "context": 1048576,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "claude-sonnet-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~anthropic/claude-sonnet-latest",
      "name": "Anthropic: Claude Sonnet Latest",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-plus-20260420": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.5-plus-20260420",
      "name": "Qwen: Qwen3.5 Plus 2026-04-20",
      "context": 1000000,
      "in": 0.3,
      "out": 1.8,
      "typ": [
        "text"
      ]
    },
    "qwen3-6-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.6-flash",
      "name": "Qwen: Qwen3.6 Flash",
      "context": 1000000,
      "in": 0.1875,
      "out": 1.125,
      "typ": [
        "text"
      ]
    },
    "qwen3-6-35b-a3b": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen: Qwen3.6 35B A3B",
      "context": 262144,
      "in": 0.12,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "vorher": 0.111
    },
    "qwen3-6-27b": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.6-27b",
      "name": "Qwen: Qwen3.6 27B",
      "context": 262144,
      "in": 0.45,
      "out": 3.2,
      "typ": [
        "text"
      ],
      "vorher": 0.32
    },
    "qwen3-6-27b:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.6-27b:tee",
      "name": "Qwen: Qwen3.6 27B (TEE)",
      "context": 262144,
      "in": 0.31,
      "out": 3.04,
      "typ": [
        "text"
      ],
      "seit": "2026-12-09",
      "vorher": 0.249
    },
    "gpt-5-5-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.5-pro",
      "name": "OpenAI: GPT-5.5 Pro",
      "context": 1050000,
      "in": 30.0,
      "out": 180.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-5-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.5-pro:batch",
      "name": "OpenAI: GPT-5.5 Pro (batch)",
      "context": 1050000,
      "in": 15.0,
      "out": 90.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-5": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.5",
      "name": "OpenAI: GPT-5.5",
      "context": 1050000,
      "in": 5.0,
      "out": 30.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-5:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.5:batch",
      "name": "OpenAI: GPT-5.5 (batch)",
      "context": 1050000,
      "in": 2.5,
      "out": 15.0,
      "typ": [
        "text"
      ]
    },
    "deepseek-v4-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek: DeepSeek V4 Pro 0423",
      "context": 1048576,
      "in": 0.89,
      "out": 1.5069,
      "typ": [
        "text"
      ],
      "vorher": 0.8882
    },
    "deepseek-v4-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek: DeepSeek V4 Flash 0423",
      "context": 1048576,
      "in": 0.09,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "vorher": 0.12
    },
    "gpt-5-4-image-2": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.4-image-2",
      "name": "OpenAI: GPT-5.4 Image 2",
      "context": 272000,
      "in": 8.0,
      "out": 15.0,
      "typ": [
        "bild",
        "text"
      ]
    },
    "claude-opus-latest": {
      "anbieter": "OpenRouter",
      "roh_id": "~anthropic/claude-opus-latest",
      "name": "Anthropic: Claude Opus Latest",
      "context": 1000000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ]
    },
    "kimi-k2-6": {
      "anbieter": "OpenRouter",
      "roh_id": "moonshotai/kimi-k2.6",
      "name": "MoonshotAI: Kimi K2.6",
      "context": 262144,
      "in": 0.65,
      "out": 3.41,
      "typ": [
        "text"
      ],
      "vorher": 0.95
    },
    "claude-opus-4-7": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-4.7",
      "name": "Anthropic: Claude Opus 4.7",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ]
    },
    "claude-opus-4-7:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-4.7:batch",
      "name": "Anthropic: Claude Opus 4.7 (batch)",
      "context": 1000000,
      "in": 2.5,
      "out": 12.5,
      "typ": [
        "text"
      ]
    },
    "glm-5-1": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.1",
      "name": "Z.ai: GLM 5.1",
      "context": 204800,
      "in": 1.95,
      "out": 6.2,
      "typ": [
        "text"
      ],
      "vorher": 0.966
    },
    "glm-5-1:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5.1:tee",
      "name": "Z.ai: GLM 5.1 (TEE)",
      "context": 202752,
      "in": 1.95,
      "out": 6.2,
      "typ": [
        "text"
      ],
      "seit": "2026-12-08",
      "vorher": 1.25
    },
    "gemma-4-26b-a4b-it": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemma-4-26b-a4b-it",
      "name": "Google: Gemma 4 26B A4B ",
      "context": 262144,
      "in": 0.075,
      "out": 0.225,
      "typ": [
        "text"
      ],
      "vorher": 0.0562
    },
    "gemma-4-26b-a4b-it:free": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemma-4-26b-a4b-it:free",
      "name": "Google: Gemma 4 26B A4B  (free)",
      "context": 262144,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true
    },
    "gemma-4-26b-a4b-it:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemma-4-26b-a4b-it:tee",
      "name": "Google: Gemma 4 26B A4B  (TEE)",
      "context": 262144,
      "in": 0.032,
      "out": 0.117,
      "typ": [
        "text"
      ],
      "seit": "2026-12-08",
      "vorher": 0.04
    },
    "gemma-4-31b-it": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemma-4-31b-it",
      "name": "Google: Gemma 4 31B",
      "context": 262144,
      "in": 0.085,
      "out": 0.142,
      "typ": [
        "text"
      ],
      "vorher": 0.078
    },
    "gemma-4-31b-it:free": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemma-4-31b-it:free",
      "name": "Google: Gemma 4 31B (free)",
      "context": 262144,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true
    },
    "gemma-4-31b-it:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemma-4-31b-it:tee",
      "name": "Google: Gemma 4 31B (TEE)",
      "context": 262144,
      "in": 0.095,
      "out": 0.29,
      "typ": [
        "text"
      ],
      "seit": "2026-12-09",
      "vorher": 0.096
    },
    "qwen3-6-plus": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.6-plus",
      "name": "Qwen: Qwen3.6 Plus",
      "context": 1000000,
      "in": 0.325,
      "out": 1.95,
      "typ": [
        "text"
      ]
    },
    "glm-5v-turbo": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5v-turbo",
      "name": "Z.ai: GLM 5V Turbo",
      "context": 202752,
      "in": 1.2,
      "out": 4.0,
      "typ": [
        "text"
      ]
    },
    "grok-4-20-multi-agent": {
      "anbieter": "OpenRouter",
      "roh_id": "x-ai/grok-4.20-multi-agent",
      "name": "SpaceXSI: Grok 4.20 Multi-Agent",
      "context": 2000000,
      "in": 1.25,
      "out": 2.5,
      "typ": [
        "text"
      ]
    },
    "grok-4-20": {
      "anbieter": "OpenRouter",
      "roh_id": "x-ai/grok-4.20",
      "name": "SpaceXSI: Grok 4.20",
      "context": 2000000,
      "in": 1.25,
      "out": 2.5,
      "typ": [
        "text"
      ]
    },
    "reka-edge": {
      "anbieter": "OpenRouter",
      "roh_id": "rekaai/reka-edge",
      "name": "Reka Edge",
      "context": 16384,
      "in": 0.1,
      "out": 0.1,
      "typ": [
        "text"
      ]
    },
    "minimax-m2-7": {
      "anbieter": "OpenRouter",
      "roh_id": "minimax/minimax-m2.7",
      "name": "MiniMax: MiniMax M2.7",
      "context": 196608,
      "in": 0.6,
      "out": 1.8,
      "typ": [
        "text"
      ]
    },
    "gpt-5-4-nano": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.4-nano",
      "name": "OpenAI: GPT-5.4 Nano",
      "context": 400000,
      "in": 0.2,
      "out": 1.25,
      "typ": [
        "text"
      ]
    },
    "gpt-5-4-nano:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.4-nano:batch",
      "name": "OpenAI: GPT-5.4 Nano (batch)",
      "context": 400000,
      "in": 0.1,
      "out": 0.625,
      "typ": [
        "text"
      ]
    },
    "gpt-5-4-mini": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.4-mini",
      "name": "OpenAI: GPT-5.4 Mini",
      "context": 400000,
      "in": 0.75,
      "out": 4.5,
      "typ": [
        "text"
      ]
    },
    "gpt-5-4-mini:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.4-mini:batch",
      "name": "OpenAI: GPT-5.4 Mini (batch)",
      "context": 400000,
      "in": 0.375,
      "out": 2.25,
      "typ": [
        "text"
      ]
    },
    "mistral-small-2603": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-small-2603",
      "name": "Mistral: Mistral Small 4",
      "context": 262144,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ]
    },
    "mistral-small-2603:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-small-2603:batch",
      "name": "Mistral: Mistral Small 4 (batch)",
      "context": 262144,
      "in": 0.075,
      "out": 0.3,
      "typ": [
        "text"
      ],
      "seit": "2026-11-26"
    },
    "nemotron-3-super-120b-a12b": {
      "anbieter": "OpenRouter",
      "roh_id": "nvidia/nemotron-3-super-120b-a12b",
      "name": "NVIDIA: Nemotron 3 Super",
      "context": 262144,
      "in": 0.075,
      "out": 0.4,
      "typ": [
        "text"
      ]
    },
    "seed-2-0-lite": {
      "anbieter": "OpenRouter",
      "roh_id": "bytedance-seed/seed-2.0-lite",
      "name": "ByteDance Seed: Seed-2.0-Lite",
      "context": 262144,
      "in": 0.25,
      "out": 2.0,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-9b": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.5-9b",
      "name": "Qwen: Qwen3.5-9B",
      "context": 262144,
      "in": 0.085,
      "out": 0.125,
      "typ": [
        "text"
      ],
      "vorher": 0.083
    },
    "gpt-5-4-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.4-pro",
      "name": "OpenAI: GPT-5.4 Pro",
      "context": 1050000,
      "in": 30.0,
      "out": 180.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-4-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.4-pro:batch",
      "name": "OpenAI: GPT-5.4 Pro (batch)",
      "context": 1050000,
      "in": 15.0,
      "out": 90.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-4": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.4",
      "name": "OpenAI: GPT-5.4",
      "context": 1050000,
      "in": 2.5,
      "out": 15.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-4:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.4:batch",
      "name": "OpenAI: GPT-5.4 (batch)",
      "context": 1050000,
      "in": 1.25,
      "out": 7.5,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-flash-lite-preview": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.1-flash-lite-preview",
      "name": "Google: Gemini 3.1 Flash Lite Preview",
      "context": 1048576,
      "in": 0.25,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "seed-2-0-mini": {
      "anbieter": "OpenRouter",
      "roh_id": "bytedance-seed/seed-2.0-mini",
      "name": "ByteDance Seed: Seed-2.0-Mini",
      "context": 262144,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-flash-image-preview": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.1-flash-image-preview",
      "name": "Google: Nano Banana 2 (Gemini 3.1 Flash Image Preview)",
      "context": 65536,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "bild",
        "text"
      ]
    },
    "qwen3-5-35b-a3b": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.5-35b-a3b",
      "name": "Qwen: Qwen3.5-35B-A3B",
      "context": 262144,
      "in": 0.14,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "vorher": 0.15
    },
    "qwen3-5-27b": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.5-27b",
      "name": "Qwen: Qwen3.5-27B",
      "context": 262144,
      "in": 0.26,
      "out": 2.6,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-27b:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.5-27b:tee",
      "name": "Qwen: Qwen3.5-27B (TEE)",
      "context": 262144,
      "in": 0.225,
      "out": 1.88,
      "typ": [
        "text"
      ],
      "seit": "2026-12-09",
      "vorher": 0.18
    },
    "qwen3-5-122b-a10b": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.5-122b-a10b",
      "name": "Qwen: Qwen3.5-122B-A10B",
      "context": 262144,
      "in": 0.26,
      "out": 2.08,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-flash-02-23": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.5-flash-02-23",
      "name": "Qwen: Qwen3.5-Flash",
      "context": 1000000,
      "in": 0.065,
      "out": 0.26,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-pro-preview-customtools": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.1-pro-preview-customtools",
      "name": "Google: Gemini 3.1 Pro Preview Custom Tools",
      "context": 1048576,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gpt-5-3-codex": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.3-codex",
      "name": "OpenAI: GPT-5.3-Codex",
      "context": 400000,
      "in": 1.75,
      "out": 14.0,
      "typ": [
        "text"
      ]
    },
    "aion-2-0": {
      "anbieter": "OpenRouter",
      "roh_id": "aion-labs/aion-2.0",
      "name": "AionLabs: Aion-2.0",
      "context": 131072,
      "in": 0.8,
      "out": 1.6,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-pro-preview": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.1-pro-preview",
      "name": "Google: Gemini 3.1 Pro Preview",
      "context": 1048576,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gemini-3-1-pro-preview:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3.1-pro-preview:batch",
      "name": "Google: Gemini 3.1 Pro Preview (batch)",
      "context": 1048576,
      "in": 1.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "claude-sonnet-4-6": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-sonnet-4.6",
      "name": "Anthropic: Claude Sonnet 4.6",
      "context": 1000000,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ]
    },
    "claude-sonnet-4-6:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-sonnet-4.6:batch",
      "name": "Anthropic: Claude Sonnet 4.6 (batch)",
      "context": 1000000,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-plus-02-15": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.5-plus-02-15",
      "name": "Qwen: Qwen3.5 Plus 2026-02-15",
      "context": 1000000,
      "in": 0.26,
      "out": 1.56,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-397b-a17b": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3.5-397b-a17b",
      "name": "Qwen: Qwen3.5 397B A17B",
      "context": 262144,
      "in": 0.5,
      "out": 3.6,
      "typ": [
        "text"
      ],
      "vorher": 0.45
    },
    "minimax-m2-5": {
      "anbieter": "OpenRouter",
      "roh_id": "minimax/minimax-m2.5",
      "name": "MiniMax: MiniMax M2.5",
      "context": 65536,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "vorher": 0.27
    },
    "glm-5": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-5",
      "name": "Z.ai: GLM 5",
      "context": 204800,
      "in": 0.6,
      "out": 1.92,
      "typ": [
        "text"
      ],
      "vorher": 1.0
    },
    "claude-opus-4-6": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-4.6",
      "name": "Anthropic: Claude Opus 4.6",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ]
    },
    "claude-opus-4-6:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-4.6:batch",
      "name": "Anthropic: Claude Opus 4.6 (batch)",
      "context": 1000000,
      "in": 2.5,
      "out": 12.5,
      "typ": [
        "text"
      ]
    },
    "qwen3-coder-next": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-coder-next",
      "name": "Qwen: Qwen3 Coder Next",
      "context": 262144,
      "in": 0.12,
      "out": 0.8,
      "typ": [
        "text"
      ]
    },
    "qwen3-coder-next:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-coder-next:tee",
      "name": "Qwen: Qwen3 Coder Next (TEE)",
      "context": 262144,
      "in": 0.11,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "kimi-k2-5": {
      "anbieter": "OpenRouter",
      "roh_id": "moonshotai/kimi-k2.5",
      "name": "MoonshotAI: Kimi K2.5",
      "context": 262144,
      "in": 0.6,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "vorher": 0.5
    },
    "palmyra-x5": {
      "anbieter": "OpenRouter",
      "roh_id": "writer/palmyra-x5",
      "name": "Writer: Palmyra X5",
      "context": 1040000,
      "in": 0.6,
      "out": 6.0,
      "typ": [
        "text"
      ]
    },
    "gpt-audio": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-audio",
      "name": "OpenAI: GPT Audio",
      "context": 128000,
      "in": 2.5,
      "out": 10.0,
      "typ": [
        "text",
        "audio"
      ]
    },
    "gpt-audio-mini": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-audio-mini",
      "name": "OpenAI: GPT Audio Mini",
      "context": 128000,
      "in": 0.6,
      "out": 2.4,
      "typ": [
        "text",
        "audio"
      ]
    },
    "glm-4-7-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-4.7-flash",
      "name": "Z.ai: GLM 4.7 Flash",
      "context": 131072,
      "in": 0.0605,
      "out": 0.4,
      "typ": [
        "text"
      ]
    },
    "gpt-5-2-codex": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.2-codex",
      "name": "OpenAI: GPT-5.2-Codex",
      "context": 400000,
      "in": 1.75,
      "out": 14.0,
      "typ": [
        "text"
      ]
    },
    "glm-4-7": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-4.7",
      "name": "Z.ai: GLM 4.7",
      "context": 202752,
      "in": 0.4,
      "out": 1.75,
      "typ": [
        "text"
      ],
      "vorher": 0.6
    },
    "gemini-3-flash-preview": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3-flash-preview",
      "name": "Google: Gemini 3 Flash Preview",
      "context": 1048576,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gemini-3-flash-preview:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3-flash-preview:batch",
      "name": "Google: Gemini 3 Flash Preview (batch)",
      "context": 1048576,
      "in": 0.25,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gpt-5-2-chat": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.2-chat",
      "name": "OpenAI: GPT-5.2 Chat",
      "context": 128000,
      "in": 1.75,
      "out": 14.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-2-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.2-pro",
      "name": "OpenAI: GPT-5.2 Pro",
      "context": 400000,
      "in": 21.0,
      "out": 168.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-2-pro:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.2-pro:batch",
      "name": "OpenAI: GPT-5.2 Pro (batch)",
      "context": 400000,
      "in": 10.5,
      "out": 84.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-2": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.2",
      "name": "OpenAI: GPT-5.2",
      "context": 400000,
      "in": 1.75,
      "out": 14.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-2:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.2:batch",
      "name": "OpenAI: GPT-5.2 (batch)",
      "context": 400000,
      "in": 0.875,
      "out": 7.0,
      "typ": [
        "text"
      ]
    },
    "relace-search": {
      "anbieter": "OpenRouter",
      "roh_id": "relace/relace-search",
      "name": "Relace: Relace Search",
      "context": 256000,
      "in": 1.0,
      "out": 3.0,
      "typ": [
        "text"
      ]
    },
    "glm-4-6v": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-4.6v",
      "name": "Z.ai: GLM 4.6V",
      "context": 131072,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ]
    },
    "gpt-5-1-codex-max": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.1-codex-max",
      "name": "OpenAI: GPT-5.1-Codex-Max",
      "context": 400000,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "nova-2-lite-v1": {
      "anbieter": "OpenRouter",
      "roh_id": "amazon/nova-2-lite-v1",
      "name": "Amazon: Nova 2 Lite",
      "context": 1000000,
      "in": 0.33,
      "out": 2.75,
      "typ": [
        "text"
      ],
      "vorher": 0.3
    },
    "ministral-14b-2512": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/ministral-14b-2512",
      "name": "Mistral: Ministral 3 14B 2512",
      "context": 262144,
      "in": 0.2,
      "out": 0.2,
      "typ": [
        "text"
      ]
    },
    "ministral-8b-2512": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/ministral-8b-2512",
      "name": "Mistral: Ministral 3 8B 2512",
      "context": 262144,
      "in": 0.15,
      "out": 0.15,
      "typ": [
        "text"
      ]
    },
    "ministral-8b-2512:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/ministral-8b-2512:batch",
      "name": "Mistral: Ministral 3 8B 2512 (batch)",
      "context": 262144,
      "in": 0.075,
      "out": 0.075,
      "typ": [
        "text"
      ],
      "seit": "2026-11-26"
    },
    "ministral-3b-2512": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/ministral-3b-2512",
      "name": "Mistral: Ministral 3 3B 2512",
      "context": 131072,
      "in": 0.1,
      "out": 0.1,
      "typ": [
        "text"
      ]
    },
    "mistral-large-2512": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-large-2512",
      "name": "Mistral: Mistral Large 3 2512",
      "context": 262144,
      "in": 0.5,
      "out": 1.5,
      "typ": [
        "text"
      ]
    },
    "mistral-large-2512:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-large-2512:batch",
      "name": "Mistral: Mistral Large 3 2512 (batch)",
      "context": 262144,
      "in": 0.25,
      "out": 0.75,
      "typ": [
        "text"
      ],
      "seit": "2026-11-26"
    },
    "deepseek-v3-2": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek: DeepSeek V3.2",
      "context": 163840,
      "in": 0.26,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "vorher": 0.28
    },
    "deepseek-v3-2:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v3.2:tee",
      "name": "DeepSeek: DeepSeek V3.2 (TEE)",
      "context": 163840,
      "in": 1.42,
      "out": 4.7,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "claude-opus-4-5": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-4.5",
      "name": "Anthropic: Claude Opus 4.5",
      "context": 200000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ]
    },
    "claude-opus-4-5:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-4.5:batch",
      "name": "Anthropic: Claude Opus 4.5 (batch)",
      "context": 200000,
      "in": 2.5,
      "out": 12.5,
      "typ": [
        "text"
      ]
    },
    "gemini-3-pro-image-preview": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-3-pro-image-preview",
      "name": "Google: Nano Banana Pro (Gemini 3 Pro Image Preview)",
      "context": 65536,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "bild",
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "gpt-5-1": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.1",
      "name": "OpenAI: GPT-5.1",
      "context": 400000,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-1:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.1:batch",
      "name": "OpenAI: GPT-5.1 (batch)",
      "context": 400000,
      "in": 0.625,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-1-codex": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.1-codex",
      "name": "OpenAI: GPT-5.1-Codex",
      "context": 400000,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-1-codex-mini": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5.1-codex-mini",
      "name": "OpenAI: GPT-5.1-Codex-Mini",
      "context": 400000,
      "in": 0.25,
      "out": 2.0,
      "typ": [
        "text"
      ]
    },
    "sonar-pro-search": {
      "anbieter": "OpenRouter",
      "roh_id": "perplexity/sonar-pro-search",
      "name": "Perplexity: Sonar Pro Search",
      "context": 200000,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ]
    },
    "voxtral-small-24b-2507": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/voxtral-small-24b-2507",
      "name": "Mistral: Voxtral Small 24B 2507",
      "context": 32768,
      "in": 0.1,
      "out": 0.3,
      "typ": [
        "text"
      ]
    },
    "gpt-oss-safeguard-20b": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-oss-safeguard-20b",
      "name": "OpenAI: gpt-oss-safeguard-20b",
      "context": 131072,
      "in": 0.17,
      "out": 0.36,
      "typ": [
        "text"
      ],
      "vorher": 0.075
    },
    "claude-haiku-4-5": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-haiku-4.5",
      "name": "Anthropic: Claude Haiku 4.5",
      "context": 200000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "claude-haiku-4-5:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-haiku-4.5:batch",
      "name": "Anthropic: Claude Haiku 4.5 (batch)",
      "context": 200000,
      "in": 0.5,
      "out": 2.5,
      "typ": [
        "text"
      ]
    },
    "qwen3-vl-8b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-vl-8b-instruct",
      "name": "Qwen: Qwen3 VL 8B Instruct",
      "context": 262144,
      "in": 0.25,
      "out": 0.75,
      "typ": [
        "text"
      ]
    },
    "gemini-2-5-flash-image": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-2.5-flash-image",
      "name": "Google: Nano Banana (Gemini 2.5 Flash Image)",
      "context": 32768,
      "in": 0.3,
      "out": 2.5,
      "typ": [
        "bild",
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "qwen3-vl-30b-a3b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-vl-30b-a3b-instruct",
      "name": "Qwen: Qwen3 VL 30B A3B Instruct",
      "context": 262144,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ]
    },
    "qwen3-vl-30b-a3b-instruct:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-vl-30b-a3b-instruct:tee",
      "name": "Qwen: Qwen3 VL 30B A3B Instruct (TEE)",
      "context": 262144,
      "in": 0.17,
      "out": 0.65,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "glm-4-6": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-4.6",
      "name": "Z.ai: GLM 4.6",
      "context": 202752,
      "in": 0.5,
      "out": 2.0,
      "typ": [
        "text"
      ]
    },
    "claude-sonnet-4-5": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-sonnet-4.5",
      "name": "Anthropic: Claude Sonnet 4.5",
      "context": 1000000,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ]
    },
    "deepseek-v3-2-exp": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v3.2-exp",
      "name": "DeepSeek: DeepSeek V3.2 Exp",
      "context": 163840,
      "in": 0.27,
      "out": 0.41,
      "typ": [
        "text"
      ]
    },
    "cydonia-24b-v4-1": {
      "anbieter": "OpenRouter",
      "roh_id": "thedrummer/cydonia-24b-v4.1",
      "name": "TheDrummer: Cydonia 24B V4.1",
      "context": 131072,
      "in": 0.3,
      "out": 0.5,
      "typ": [
        "text"
      ]
    },
    "relace-apply-3": {
      "anbieter": "OpenRouter",
      "roh_id": "relace/relace-apply-3",
      "name": "Relace: Relace Apply 3",
      "context": 256000,
      "in": 0.85,
      "out": 1.25,
      "typ": [
        "text"
      ]
    },
    "qwen3-vl-235b-a22b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-vl-235b-a22b-instruct",
      "name": "Qwen: Qwen3 VL 235B A22B Instruct",
      "context": 262144,
      "in": 0.21,
      "out": 1.9,
      "typ": [
        "text"
      ],
      "vorher": 0.2
    },
    "deepseek-v3-1-terminus": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-v3.1-terminus",
      "name": "DeepSeek: DeepSeek V3.1 Terminus",
      "context": 163840,
      "in": 0.27,
      "out": 1.0,
      "typ": [
        "text"
      ]
    },
    "qwen3-coder-flash": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-coder-flash",
      "name": "Qwen: Qwen3 Coder Flash",
      "context": 1000000,
      "in": 0.195,
      "out": 0.975,
      "typ": [
        "text"
      ]
    },
    "qwen3-next-80b-a3b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-next-80b-a3b-instruct",
      "name": "Qwen: Qwen3 Next 80B A3B Instruct",
      "context": 262144,
      "in": 0.09,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "vorher": 0.1
    },
    "deepseek-chat-v3-1": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-chat-v3.1",
      "name": "DeepSeek: DeepSeek V3.1",
      "context": 163840,
      "in": 0.25,
      "out": 0.95,
      "typ": [
        "text"
      ]
    },
    "gpt-5": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5",
      "name": "OpenAI: GPT-5",
      "context": 400000,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-mini": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5-mini",
      "name": "OpenAI: GPT-5 Mini",
      "context": 400000,
      "in": 0.25,
      "out": 2.0,
      "typ": [
        "text"
      ]
    },
    "gpt-5-nano": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-5-nano",
      "name": "OpenAI: GPT-5 Nano",
      "context": 400000,
      "in": 0.05,
      "out": 0.4,
      "typ": [
        "text"
      ]
    },
    "gpt-oss-120b": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-oss-120b",
      "name": "OpenAI: gpt-oss-120b",
      "context": 131072,
      "in": 0.09,
      "out": 0.36,
      "typ": [
        "text"
      ],
      "vorher": 0.037
    },
    "gpt-oss-120b:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-oss-120b:batch",
      "name": "OpenAI: gpt-oss-120b (batch)",
      "context": 131072,
      "in": 0.0296,
      "out": 0.136,
      "typ": [
        "text"
      ]
    },
    "gpt-oss-120b:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-oss-120b:tee",
      "name": "OpenAI: gpt-oss-120b (TEE)",
      "context": 131072,
      "in": 0.12,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "gpt-oss-20b": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-oss-20b",
      "name": "OpenAI: gpt-oss-20b",
      "context": 131072,
      "in": 0.03,
      "out": 0.13,
      "typ": [
        "text"
      ],
      "vorher": 0.17
    },
    "gpt-oss-20b:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-oss-20b:batch",
      "name": "OpenAI: gpt-oss-20b (batch)",
      "context": 131072,
      "in": 0.024,
      "out": 0.112,
      "typ": [
        "text"
      ]
    },
    "claude-opus-4-1": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-4.1",
      "name": "Anthropic: Claude Opus 4.1",
      "context": 200000,
      "in": 15.0,
      "out": 75.0,
      "typ": [
        "text"
      ]
    },
    "claude-opus-4-1:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "anthropic/claude-opus-4.1:batch",
      "name": "Anthropic: Claude Opus 4.1 (batch)",
      "context": 200000,
      "in": 7.5,
      "out": 37.5,
      "typ": [
        "text"
      ]
    },
    "codestral-2508": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/codestral-2508",
      "name": "Mistral: Codestral 2508",
      "context": 256000,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ]
    },
    "codestral-2508:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/codestral-2508:batch",
      "name": "Mistral: Codestral 2508 (batch)",
      "context": 256000,
      "in": 0.15,
      "out": 0.45,
      "typ": [
        "text"
      ],
      "seit": "2026-11-26"
    },
    "qwen3-coder-30b-a3b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-coder-30b-a3b-instruct",
      "name": "Qwen: Qwen3 Coder 30B A3B Instruct",
      "context": 262144,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "vorher": 0.07
    },
    "qwen3-30b-a3b-instruct-2507": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-30b-a3b-instruct-2507",
      "name": "Qwen: Qwen3 30B A3B Instruct 2507",
      "context": 262144,
      "in": 0.09,
      "out": 0.3,
      "typ": [
        "text"
      ],
      "vorher": 0.1
    },
    "qwen3-30b-a3b-instruct-2507:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-30b-a3b-instruct-2507:tee",
      "name": "Qwen: Qwen3 30B A3B Instruct 2507 (TEE)",
      "context": 262144,
      "in": 0.1,
      "out": 0.32,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "glm-4-5-air": {
      "anbieter": "OpenRouter",
      "roh_id": "z-ai/glm-4.5-air",
      "name": "Z.ai: GLM 4.5 Air",
      "context": 131072,
      "in": 0.2,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "vorher": 0.13
    },
    "qwen3-coder": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-coder",
      "name": "Qwen: Qwen3 Coder 480B A35B",
      "context": 262144,
      "in": 0.3,
      "out": 1.0,
      "typ": [
        "text"
      ]
    },
    "ui-tars-1-5-7b": {
      "anbieter": "OpenRouter",
      "roh_id": "bytedance/ui-tars-1.5-7b",
      "name": "ByteDance: UI-TARS 7B ",
      "context": 128000,
      "in": 0.1,
      "out": 0.2,
      "typ": [
        "text"
      ]
    },
    "gemini-2-5-flash-lite": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-2.5-flash-lite",
      "name": "Google: Gemini 2.5 Flash Lite",
      "context": 1048576,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "qwen3-235b-a22b-2507": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-235b-a22b-2507",
      "name": "Qwen: Qwen3 235B A22B Instruct 2507",
      "context": 262144,
      "in": 0.14,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "vorher": 0.09
    },
    "dolphin-mistral-24b-venice-edition": {
      "anbieter": "OpenRouter",
      "roh_id": "cognitivecomputations/dolphin-mistral-24b-venice-edition",
      "name": "Venice: Uncensored",
      "context": 128000,
      "in": 0.2,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "vorher": 0.1
    },
    "deepseek-r1t2-chimera": {
      "anbieter": "OpenRouter",
      "roh_id": "tngtech/deepseek-r1t2-chimera",
      "name": "TNG: DeepSeek R1T2 Chimera",
      "context": 131072,
      "in": 1.0,
      "out": 2.625,
      "typ": [
        "text"
      ],
      "seit": "2026-11-25"
    },
    "morph-v3-large": {
      "anbieter": "OpenRouter",
      "roh_id": "morph/morph-v3-large",
      "name": "Morph: Morph V3 Large",
      "context": 262144,
      "in": 0.9,
      "out": 1.9,
      "typ": [
        "text"
      ]
    },
    "morph-v3-large:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "morph/morph-v3-large:batch",
      "name": "Morph: Morph V3 Large (batch)",
      "context": 262144,
      "in": 0.45,
      "out": 0.95,
      "typ": [
        "text"
      ]
    },
    "morph-v3-fast": {
      "anbieter": "OpenRouter",
      "roh_id": "morph/morph-v3-fast",
      "name": "Morph: Morph V3 Fast",
      "context": 262144,
      "in": 0.8,
      "out": 1.2,
      "typ": [
        "text"
      ]
    },
    "mistral-small-3-2-24b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-small-3.2-24b-instruct",
      "name": "Mistral: Mistral Small 3.2 24B",
      "context": 131072,
      "in": 0.075,
      "out": 0.2,
      "typ": [
        "text"
      ]
    },
    "gemini-2-5-pro-preview": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemini-2.5-pro-preview",
      "name": "Google: Gemini 2.5 Pro Preview 06-05",
      "context": 1048576,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "media_preis": 0.0,
      "einheit": "image"
    },
    "deepseek-r1-0528": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-r1-0528",
      "name": "DeepSeek: R1 0528",
      "context": 163840,
      "in": 0.5,
      "out": 2.15,
      "typ": [
        "text"
      ],
      "vorher": 0.571
    },
    "llama-guard-4-12b": {
      "anbieter": "OpenRouter",
      "roh_id": "meta-llama/llama-guard-4-12b",
      "name": "Meta: Llama Guard 4 12B",
      "context": 163840,
      "in": 0.18,
      "out": 0.18,
      "typ": [
        "text"
      ]
    },
    "qwen3-30b-a3b": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-30b-a3b",
      "name": "Qwen: Qwen3 30B A3B",
      "context": 40960,
      "in": 0.12,
      "out": 0.5,
      "typ": [
        "text"
      ]
    },
    "qwen3-14b": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-14b",
      "name": "Qwen: Qwen3 14B",
      "context": 40960,
      "in": 0.12,
      "out": 0.24,
      "typ": [
        "text"
      ]
    },
    "qwen3-32b": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen3-32b",
      "name": "Qwen: Qwen3 32B",
      "context": 131072,
      "in": 0.08,
      "out": 0.28,
      "typ": [
        "text"
      ]
    },
    "gpt-4-1": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-4.1",
      "name": "OpenAI: GPT-4.1",
      "context": 1047576,
      "in": 2.0,
      "out": 8.0,
      "typ": [
        "text"
      ]
    },
    "gpt-4-1:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-4.1:batch",
      "name": "OpenAI: GPT-4.1 (batch)",
      "context": 1047576,
      "in": 1.0,
      "out": 4.0,
      "typ": [
        "text"
      ]
    },
    "gpt-4-1-mini": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-4.1-mini",
      "name": "OpenAI: GPT-4.1 Mini",
      "context": 1047576,
      "in": 0.4,
      "out": 1.6,
      "typ": [
        "text"
      ]
    },
    "gpt-4-1-mini:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-4.1-mini:batch",
      "name": "OpenAI: GPT-4.1 Mini (batch)",
      "context": 1047576,
      "in": 0.2,
      "out": 0.8,
      "typ": [
        "text"
      ]
    },
    "gpt-4-1-nano": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-4.1-nano",
      "name": "OpenAI: GPT-4.1 Nano",
      "context": 1047576,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ]
    },
    "llama-4-maverick": {
      "anbieter": "OpenRouter",
      "roh_id": "meta-llama/llama-4-maverick",
      "name": "Meta: Llama 4 Maverick",
      "context": 524288,
      "in": 0.35,
      "out": 1.0,
      "typ": [
        "text"
      ]
    },
    "llama-4-scout": {
      "anbieter": "OpenRouter",
      "roh_id": "meta-llama/llama-4-scout",
      "name": "Meta: Llama 4 Scout",
      "context": 1310720,
      "in": 0.1,
      "out": 0.3,
      "typ": [
        "text"
      ]
    },
    "deepseek-chat-v3-0324": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-chat-v3-0324",
      "name": "DeepSeek: DeepSeek V3 0324",
      "context": 163840,
      "in": 0.25,
      "out": 1.0,
      "typ": [
        "text"
      ]
    },
    "mistral-small-3-1-24b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-small-3.1-24b-instruct",
      "name": "Mistral: Mistral Small 3.1 24B",
      "context": 128000,
      "in": 0.351,
      "out": 0.555,
      "typ": [
        "text"
      ]
    },
    "gemma-3-4b-it": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemma-3-4b-it",
      "name": "Google: Gemma 3 4B",
      "context": 131072,
      "in": 0.05,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "vorher": 0.04
    },
    "gemma-3-12b-it": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemma-3-12b-it",
      "name": "Google: Gemma 3 12B",
      "context": 131072,
      "in": 0.05,
      "out": 0.15,
      "typ": [
        "text"
      ]
    },
    "command-a": {
      "anbieter": "OpenRouter",
      "roh_id": "cohere/command-a",
      "name": "Cohere: Command A",
      "context": 256000,
      "in": 2.5,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "reka-flash-3": {
      "anbieter": "OpenRouter",
      "roh_id": "rekaai/reka-flash-3",
      "name": "Reka Flash 3",
      "context": 65536,
      "in": 0.1,
      "out": 0.2,
      "typ": [
        "text"
      ]
    },
    "gemma-3-27b-it": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemma-3-27b-it",
      "name": "Google: Gemma 3 27B",
      "context": 131072,
      "in": 0.08,
      "out": 0.45,
      "typ": [
        "text"
      ]
    },
    "skyfall-36b-v2": {
      "anbieter": "OpenRouter",
      "roh_id": "thedrummer/skyfall-36b-v2",
      "name": "TheDrummer: Skyfall 36B V2",
      "context": 32768,
      "in": 0.55,
      "out": 0.8,
      "typ": [
        "text"
      ]
    },
    "sonar-reasoning-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "perplexity/sonar-reasoning-pro",
      "name": "Perplexity: Sonar Reasoning Pro",
      "context": 128000,
      "in": 2.0,
      "out": 8.0,
      "typ": [
        "text"
      ]
    },
    "sonar-pro": {
      "anbieter": "OpenRouter",
      "roh_id": "perplexity/sonar-pro",
      "name": "Perplexity: Sonar Pro",
      "context": 200000,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ]
    },
    "sonar-deep-research": {
      "anbieter": "OpenRouter",
      "roh_id": "perplexity/sonar-deep-research",
      "name": "Perplexity: Sonar Deep Research",
      "context": 128000,
      "in": 2.0,
      "out": 8.0,
      "typ": [
        "text"
      ]
    },
    "aion-rp-llama-3-1-8b": {
      "anbieter": "OpenRouter",
      "roh_id": "aion-labs/aion-rp-llama-3.1-8b",
      "name": "AionLabs: Aion-RP 1.0 (8B)",
      "context": 32768,
      "in": 0.8,
      "out": 1.6,
      "typ": [
        "text"
      ]
    },
    "qwen2-5-vl-72b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen2.5-vl-72b-instruct",
      "name": "Qwen: Qwen2.5 VL 72B Instruct",
      "context": 128000,
      "in": 0.8,
      "out": 1.0,
      "typ": [
        "text"
      ]
    },
    "qwen-plus": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen-plus",
      "name": "Qwen: Qwen-Plus",
      "context": 1000000,
      "in": 0.26,
      "out": 0.78,
      "typ": [
        "text"
      ]
    },
    "mistral-small-24b-instruct-2501": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-small-24b-instruct-2501",
      "name": "Mistral: Mistral Small 3",
      "context": 32768,
      "in": 0.05,
      "out": 0.08,
      "typ": [
        "text"
      ]
    },
    "sonar": {
      "anbieter": "OpenRouter",
      "roh_id": "perplexity/sonar",
      "name": "Perplexity: Sonar",
      "context": 127072,
      "in": 1.0,
      "out": 1.0,
      "typ": [
        "text"
      ]
    },
    "phi-4": {
      "anbieter": "OpenRouter",
      "roh_id": "microsoft/phi-4",
      "name": "Microsoft: Phi 4",
      "context": 16384,
      "in": 0.07,
      "out": 0.14,
      "typ": [
        "text"
      ]
    },
    "deepseek-chat": {
      "anbieter": "OpenRouter",
      "roh_id": "deepseek/deepseek-chat",
      "name": "DeepSeek: DeepSeek V3",
      "context": 163840,
      "in": 0.2574,
      "out": 1.0287,
      "typ": [
        "text"
      ],
      "vorher": 0.32
    },
    "command-r7b-12-2024": {
      "anbieter": "OpenRouter",
      "roh_id": "cohere/command-r7b-12-2024",
      "name": "Cohere: Command R7B (12-2024)",
      "context": 128000,
      "in": 0.0375,
      "out": 0.15,
      "typ": [
        "text"
      ]
    },
    "llama-3-3-70b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "meta-llama/llama-3.3-70b-instruct",
      "name": "Meta: Llama 3.3 70B Instruct",
      "context": 131072,
      "in": 0.59,
      "out": 0.79,
      "typ": [
        "text"
      ],
      "vorher": 0.71
    },
    "nova-lite-v1": {
      "anbieter": "OpenRouter",
      "roh_id": "amazon/nova-lite-v1",
      "name": "Amazon: Nova Lite 1.0",
      "context": 300000,
      "in": 0.06,
      "out": 0.24,
      "typ": [
        "text"
      ]
    },
    "nova-micro-v1": {
      "anbieter": "OpenRouter",
      "roh_id": "amazon/nova-micro-v1",
      "name": "Amazon: Nova Micro 1.0",
      "context": 128000,
      "in": 0.035,
      "out": 0.14,
      "typ": [
        "text"
      ]
    },
    "nova-pro-v1": {
      "anbieter": "OpenRouter",
      "roh_id": "amazon/nova-pro-v1",
      "name": "Amazon: Nova Pro 1.0",
      "context": 300000,
      "in": 0.8,
      "out": 3.2,
      "typ": [
        "text"
      ]
    },
    "gpt-4o-2024-11-20": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-4o-2024-11-20",
      "name": "OpenAI: GPT-4o (2024-11-20)",
      "context": 128000,
      "in": 2.5,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "qwen-2-5-coder-32b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen-2.5-coder-32b-instruct",
      "name": "Qwen2.5 Coder 32B Instruct",
      "context": 32768,
      "in": 0.66,
      "out": 1.0,
      "typ": [
        "text"
      ]
    },
    "unslopnemo-12b": {
      "anbieter": "OpenRouter",
      "roh_id": "thedrummer/unslopnemo-12b",
      "name": "TheDrummer: UnslopNemo 12B",
      "context": 1024000,
      "in": 0.4,
      "out": 0.4,
      "typ": [
        "text"
      ]
    },
    "llama-3-2-3b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "meta-llama/llama-3.2-3b-instruct",
      "name": "Meta: Llama 3.2 3B Instruct",
      "context": 131072,
      "in": 0.05,
      "out": 0.33,
      "typ": [
        "text"
      ]
    },
    "qwen-2-5-72b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "qwen/qwen-2.5-72b-instruct",
      "name": "Qwen2.5 72B Instruct",
      "context": 32768,
      "in": 0.36,
      "out": 0.4,
      "typ": [
        "text"
      ]
    },
    "command-r-08-2024": {
      "anbieter": "OpenRouter",
      "roh_id": "cohere/command-r-08-2024",
      "name": "Cohere: Command R (08-2024)",
      "context": 128000,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ]
    },
    "command-r-plus-08-2024": {
      "anbieter": "OpenRouter",
      "roh_id": "cohere/command-r-plus-08-2024",
      "name": "Cohere: Command R+ (08-2024)",
      "context": 128000,
      "in": 2.5,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "l3-lunaris-8b": {
      "anbieter": "OpenRouter",
      "roh_id": "sao10k/l3-lunaris-8b",
      "name": "Sao10K: Llama 3 8B Lunaris",
      "context": 8192,
      "in": 0.04,
      "out": 0.05,
      "typ": [
        "text"
      ]
    },
    "gpt-4o-2024-08-06": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-4o-2024-08-06",
      "name": "OpenAI: GPT-4o (2024-08-06)",
      "context": 128000,
      "in": 2.5,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "llama-3-1-70b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "meta-llama/llama-3.1-70b-instruct",
      "name": "Meta: Llama 3.1 70B Instruct",
      "context": 131072,
      "in": 0.72,
      "out": 0.72,
      "typ": [
        "text"
      ]
    },
    "llama-3-1-8b-instruct": {
      "anbieter": "OpenRouter",
      "roh_id": "meta-llama/llama-3.1-8b-instruct",
      "name": "Meta: Llama 3.1 8B Instruct",
      "context": 131072,
      "in": 0.02,
      "out": 0.04,
      "typ": [
        "text"
      ],
      "vorher": 0.05
    },
    "mistral-nemo": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-nemo",
      "name": "Mistral: Mistral Nemo",
      "context": 131072,
      "in": 0.029,
      "out": 0.03,
      "typ": [
        "text"
      ]
    },
    "mistral-nemo:tee": {
      "anbieter": "OpenRouter",
      "roh_id": "mistralai/mistral-nemo:tee",
      "name": "Mistral: Mistral Nemo (TEE)",
      "context": 131072,
      "in": 0.03,
      "out": 0.03,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "gpt-4o-mini": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-4o-mini",
      "name": "OpenAI: GPT-4o-mini",
      "context": 128000,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ]
    },
    "gpt-4o-mini-2024-07-18": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-4o-mini-2024-07-18",
      "name": "OpenAI: GPT-4o-mini (2024-07-18)",
      "context": 128000,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ]
    },
    "gpt-4o-mini:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-4o-mini:batch",
      "name": "OpenAI: GPT-4o-mini (batch)",
      "context": 128000,
      "in": 0.075,
      "out": 0.3,
      "typ": [
        "text"
      ]
    },
    "gemma-2-27b-it": {
      "anbieter": "OpenRouter",
      "roh_id": "google/gemma-2-27b-it",
      "name": "Google: Gemma 2 27B",
      "context": 8192,
      "in": 0.65,
      "out": 0.65,
      "typ": [
        "text"
      ]
    },
    "gpt-4o": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-4o",
      "name": "OpenAI: GPT-4o",
      "context": 128000,
      "in": 2.5,
      "out": 10.0,
      "typ": [
        "text"
      ]
    },
    "gpt-4o-2024-05-13": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-4o-2024-05-13",
      "name": "OpenAI: GPT-4o (2024-05-13)",
      "context": 128000,
      "in": 5.0,
      "out": 15.0,
      "typ": [
        "text"
      ]
    },
    "gpt-4o:batch": {
      "anbieter": "OpenRouter",
      "roh_id": "openai/gpt-4o:batch",
      "name": "OpenAI: GPT-4o (batch)",
      "context": 128000,
      "in": 1.25,
      "out": 5.0,
      "typ": [
        "text"
      ]
    },
    "mythomax-l2-13b": {
      "anbieter": "OpenRouter",
      "roh_id": "gryphe/mythomax-l2-13b",
      "name": "MythoMax 13B",
      "context": 4096,
      "in": 0.08,
      "out": 0.11,
      "typ": [
        "text"
      ],
      "vorher": 0.3
    },
    "free": {
      "anbieter": "OpenRouter",
      "roh_id": "openrouter/free",
      "name": "Free Models Router",
      "context": 200000,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "gratis": true
    }
  },
  "uplinkswitch": {
    "abliterated-large-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "abliterated-large-flash",
      "name": "Abliterated Large Flash",
      "entwickler": "Independent",
      "context": 1000000,
      "in": 3,
      "out": 6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "abliterated-large-flash-v2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "abliterated-large-flash-v2",
      "name": "Abliterated Large Flash V2",
      "entwickler": "Independent",
      "context": 1000000,
      "in": 3.8125,
      "out": 7.625,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "abliterated-model": {
      "anbieter": "UplinkSwitch",
      "roh_id": "abliterated-model",
      "name": "Abliterated Model",
      "entwickler": "Independent",
      "context": 262144,
      "in": 4.12,
      "out": 12.36,
      "typ": [
        "text"
      ],
      "vorher": 2.5
    },
    "abliterated-model-large-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "abliterated-model-large-flash",
      "name": "Abliterated Large Flash",
      "entwickler": "Independent",
      "context": 1048576,
      "in": 4.12,
      "out": 8.24,
      "typ": [
        "text"
      ],
      "vorher": 2.5
    },
    "abliterated-model-large-v2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "abliterated-model-large-v2",
      "name": "Abliterated Model Large V2",
      "entwickler": "Independent",
      "context": 1048576,
      "in": 7.4996,
      "out": 12.4997,
      "typ": [
        "text"
      ]
    },
    "aion-2-0": {
      "anbieter": "UplinkSwitch",
      "roh_id": "aion-2.0",
      "name": "Aion 2.0",
      "entwickler": "Independent",
      "context": 131072,
      "in": 3.3856,
      "out": 6.7712,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "aion-3-0": {
      "anbieter": "UplinkSwitch",
      "roh_id": "aion-3.0",
      "name": "Aion 3.0",
      "entwickler": "Independent",
      "context": 128000,
      "in": 15,
      "out": 30,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18"
    },
    "aion-3-0-mini": {
      "anbieter": "UplinkSwitch",
      "roh_id": "aion-3.0-mini",
      "name": "Aion 3.0 Mini",
      "entwickler": "Independent",
      "context": 128000,
      "in": 3.5,
      "out": 7,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18"
    },
    "aion-3-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "aion-3.5",
      "name": "Aion 3.5",
      "entwickler": "Independent",
      "context": 262144,
      "in": 15,
      "out": 30,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18"
    },
    "aion-3-5-mini": {
      "anbieter": "UplinkSwitch",
      "roh_id": "aion-3.5-mini",
      "name": "Aion 3.5 Mini",
      "entwickler": "Independent",
      "context": 262144,
      "in": 3.5,
      "out": 7,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18"
    },
    "aion-rp-llama-3-1-8b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "aion-rp-llama-3.1-8b",
      "name": "Aion RP Llama 3.1 8B",
      "entwickler": "Meta (community tune)",
      "context": 32768,
      "in": 3.2,
      "out": 6.4,
      "typ": [
        "text"
      ]
    },
    "aion-rp-llama-3-1-8b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "aion-rp-llama-3.1-8b-uncensored",
      "name": "Aion RP Llama 3.1 8B (Uncensored)",
      "entwickler": "Meta (community tune)",
      "context": 32768,
      "in": 3.2,
      "out": 6.4,
      "typ": [
        "text"
      ]
    },
    "amoral-gemma3-27b-v2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "amoral-gemma3-27b-v2",
      "name": "Amoral Gemma3 27B v2",
      "entwickler": "Google (community tune)",
      "context": 32768,
      "in": 2,
      "out": 6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "anubis-70b-v1-2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "anubis-70b-v1.2",
      "name": "Anubis 70B V1.2",
      "entwickler": "Meta (community tune)",
      "context": 32768,
      "in": 3.6,
      "out": 3.6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "apex-flash-1-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "apex-flash-1-abliterated",
      "name": "Apex Flash 1 Abliterated",
      "entwickler": "Independent",
      "context": 262144,
      "in": 0.68,
      "out": 2.32,
      "typ": [
        "text"
      ]
    },
    "arlen-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "arlen-1",
      "name": "Arlen 1",
      "entwickler": "Independent",
      "context": 1048576,
      "in": 15.45,
      "out": 51.5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "artemis-v1-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "artemis-v1.1",
      "name": "Artemis v1.1",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.35,
      "out": 1.575,
      "typ": [
        "text"
      ]
    },
    "artemis-v1-1-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "artemis-v1.1-uncensored",
      "name": "Artemis v1.1 (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.35,
      "out": 1.575,
      "typ": [
        "text"
      ]
    },
    "beam-1-0-501b-a23b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "beam-1.0-501b-a23b",
      "name": "Beam 1.0 501B-A23B",
      "entwickler": "Reflection",
      "context": 1048576,
      "in": 1.058,
      "out": 4.232,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "claude-fable-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-fable-5",
      "name": "Claude Fable 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 3,
      "out": 15,
      "typ": [
        "text"
      ]
    },
    "claude-fable-5-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-fable-5.1",
      "name": "Claude Fable 5.1",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 6,
      "out": 30,
      "typ": [
        "text"
      ]
    },
    "claude-fable-5-1-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-fable-5.1-uncensored",
      "name": "Uplink Uncensored Claude Fable 5.1",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 6,
      "out": 30,
      "typ": [
        "text"
      ]
    },
    "claude-fable-5-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-fable-5-uncensored",
      "name": "Uplink Uncensored Claude Fable 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 6,
      "out": 30,
      "typ": [
        "text"
      ],
      "vorher": 5.82
    },
    "claude-fable-5-2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-fable-5.2",
      "name": "Claude Fable 5.2",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 4,
      "out": 20,
      "typ": [
        "text"
      ],
      "vorher": 3.88
    },
    "claude-fable-5-2-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-fable-5.2-uncensored",
      "name": "Uplink Uncensored Claude Fable 5.2",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 7.76,
      "out": 38.8,
      "typ": [
        "text"
      ],
      "vorher": 4.656
    },
    "claude-haiku-4-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-haiku-4.5",
      "name": "Claude Haiku 4.5",
      "entwickler": "Anthropic",
      "context": 0,
      "in": 0.04,
      "out": 0.2,
      "typ": [
        "text"
      ],
      "vorher": 0.6
    },
    "claude-haiku-4-5-20251001": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-haiku-4-5-20251001",
      "name": "Claude Haiku 4.5",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 0.6,
      "out": 3,
      "typ": [
        "text"
      ]
    },
    "claude-haiku-5-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-haiku-5-5",
      "name": "Claude Haiku 5.5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 0.097,
      "out": 0.485,
      "typ": [
        "text"
      ],
      "vorher": 0.0582
    },
    "claude-haiku-5-5-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-haiku-5-5-uncensored",
      "name": "Uplink Uncensored Claude Haiku 5.5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 0.097,
      "out": 0.485,
      "typ": [
        "text"
      ],
      "vorher": 0.0735
    },
    "claude-opus-4-6": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-opus-4.6",
      "name": "Claude Opus 4.6",
      "entwickler": "Anthropic",
      "context": 0,
      "in": 0.2,
      "out": 1,
      "typ": [
        "text"
      ],
      "vorher": 2
    },
    "claude-opus-4-6-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-opus-4.6-uncensored",
      "name": "Uplink Uncensored Claude Opus 4.6",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 6,
      "out": 30,
      "typ": [
        "text"
      ],
      "vorher": 2
    },
    "claude-opus-4-7": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-opus-4-7",
      "name": "Claude Opus 4.7",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 2,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "vorher": 1.8
    },
    "claude-opus-4-7-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-opus-4.7-uncensored",
      "name": "Uplink Uncensored Claude Opus 4.7",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 6,
      "out": 30,
      "typ": [
        "text"
      ],
      "vorher": 2
    },
    "claude-opus-4-8": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-opus-4.8",
      "name": "Claude Opus 4.8",
      "entwickler": "Anthropic",
      "context": 0,
      "in": 0.2,
      "out": 1,
      "typ": [
        "text"
      ],
      "vorher": 2
    },
    "claude-opus-4-8-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-opus-4.8-uncensored",
      "name": "Uplink Uncensored Claude Opus 4.8",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.82,
      "out": 29.1,
      "typ": [
        "text"
      ],
      "vorher": 6
    },
    "claude-opus-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-opus-5",
      "name": "Claude Opus 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 2,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "vorher": 1.8
    },
    "claude-opus-5-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-opus-5.5",
      "name": "Claude Opus 5.5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 4,
      "out": 20,
      "typ": [
        "text"
      ],
      "vorher": 0.16
    },
    "claude-opus-5-5-max": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-opus-5-5-max",
      "name": "Claude Opus 5.5 Max",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 3.5,
      "out": 3.5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "claude-opus-5-5-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-opus-5.5-uncensored",
      "name": "Uplink Uncensored Claude Opus 5.5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 3.88,
      "out": 19.4,
      "typ": [
        "text"
      ],
      "vorher": 4.656
    },
    "claude-opus-5-6": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-opus-5-6",
      "name": "Claude Opus 5.6",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 2.3959,
      "out": 11.9796,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "claude-opus-5-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-opus-5-uncensored",
      "name": "Uplink Uncensored Claude Opus 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 4.85,
      "out": 24.25,
      "typ": [
        "text"
      ],
      "vorher": 2.91
    },
    "claude-sonnet-4-5-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-sonnet-4.5-uncensored",
      "name": "Uplink Uncensored Claude Sonnet 4.5",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 3.6,
      "out": 18,
      "typ": [
        "text"
      ],
      "seit": "2026-11-26"
    },
    "claude-sonnet-4-6": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-sonnet-4.6",
      "name": "Claude Sonnet 4.6",
      "entwickler": "Anthropic",
      "context": 0,
      "in": 0.12,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "vorher": 1.8
    },
    "claude-sonnet-4-6-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-sonnet-4.6-uncensored",
      "name": "Uplink Uncensored Claude Sonnet 4.6",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 3.6,
      "out": 18,
      "typ": [
        "text"
      ],
      "vorher": 1.8
    },
    "claude-sonnet-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-sonnet-5",
      "name": "Claude Sonnet 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 1.164,
      "out": 2.91,
      "typ": [
        "text"
      ],
      "vorher": 1.2
    },
    "claude-sonnet-5-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-sonnet-5-5",
      "name": "Claude Sonnet 5.5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 1.94,
      "out": 9.7,
      "typ": [
        "text"
      ],
      "vorher": 1.164
    },
    "claude-sonnet-5-5-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-sonnet-5-5-uncensored",
      "name": "Uplink Uncensored Claude Sonnet 5.5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 1.94,
      "out": 9.7,
      "typ": [
        "text"
      ],
      "vorher": 1.358
    },
    "claude-sonnet-5-6": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-sonnet-5-6",
      "name": "Claude Sonnet 5.6",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 1.198,
      "out": 5.9898,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "claude-sonnet-5-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "claude-sonnet-5-uncensored",
      "name": "Uplink Uncensored Claude Sonnet 5",
      "entwickler": "Anthropic",
      "context": 262144,
      "in": 1.2,
      "out": 3.2,
      "typ": [
        "text"
      ]
    },
    "codestral-2508": {
      "anbieter": "UplinkSwitch",
      "roh_id": "codestral-2508",
      "name": "Codestral 2508",
      "entwickler": "Mistral AI",
      "context": 256000,
      "in": 1.2696,
      "out": 3.8088,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13",
      "vorher": 1.2
    },
    "codex-auto-review": {
      "anbieter": "UplinkSwitch",
      "roh_id": "codex-auto-review",
      "name": "Codex Auto Review",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 0.662,
      "out": 1.12,
      "typ": [
        "text"
      ]
    },
    "command-a": {
      "anbieter": "UplinkSwitch",
      "roh_id": "command-a",
      "name": "Command A",
      "entwickler": "Cohere",
      "context": 262144,
      "in": 10.58,
      "out": 42.32,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "command-r-08-2024": {
      "anbieter": "UplinkSwitch",
      "roh_id": "command-r-08-2024",
      "name": "Command R (08-2024)",
      "entwickler": "Cohere",
      "context": 131072,
      "in": 0.6364,
      "out": 2.5392,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "command-r-plus-08-2024": {
      "anbieter": "UplinkSwitch",
      "roh_id": "command-r-plus-08-2024",
      "name": "Command R+ 08-2024",
      "entwickler": "Cohere",
      "context": 128000,
      "in": 10.58,
      "out": 42.32,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14",
      "vorher": 11.424
    },
    "cyber-frontier": {
      "anbieter": "UplinkSwitch",
      "roh_id": "cyber-frontier",
      "name": "Cyber Frontier",
      "entwickler": "Independent",
      "context": 1048576,
      "in": 6,
      "out": 18,
      "typ": [
        "text"
      ],
      "vorher": 5.25
    },
    "cydonia-24b-v4-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "cydonia-24b-v4.1",
      "name": "Cydonia 24B v4.1",
      "entwickler": "Mistral (community tune)",
      "context": 131072,
      "in": 1.2,
      "out": 2,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03"
    },
    "cydonia-24b-v4-3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "cydonia-24b-v4.3",
      "name": "Cydonia 24B v4.3",
      "entwickler": "Mistral (community tune)",
      "context": 32768,
      "in": 3.5,
      "out": 5.8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "dans-pe-1-3-24b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "dans-pe-1.3-24b",
      "name": "DansPE 1.3 24B",
      "entwickler": "Mistral (community tune)",
      "context": 32768,
      "in": 3.5,
      "out": 5.8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "darkidol-llama-3-1-8b-1-2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "darkidol-llama-3.1-8b-1.2",
      "name": "DarkIdol Llama 3.1 8B 1.2",
      "entwickler": "Meta (community tune)",
      "context": 32768,
      "in": 1,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "deepseek-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-flash",
      "name": "Deepseek Flash",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.3492,
      "out": 1.3968,
      "typ": [
        "text"
      ],
      "vorher": 0.36
    },
    "deepseek-flash-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-flash-uncensored",
      "name": "Uplink Uncensored Deepseek Flash",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.3492,
      "out": 1.3968,
      "typ": [
        "text"
      ],
      "vorher": 0.36
    },
    "deepseek-r1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-r1",
      "name": "DeepSeek R1",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 2.0,
      "out": 8.7202,
      "typ": [
        "text"
      ]
    },
    "deepseek-r1-0528": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-r1-0528",
      "name": "DeepSeek R1 0528",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 2.5,
      "out": 10.75,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "deepseek-r1-distill-qwen-32b-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-r1-distill-qwen-32b-abliterated",
      "name": "DeepSeek R1 Distill Qwen 32B Abliterated",
      "entwickler": "DeepSeek (community tune)",
      "context": 16384,
      "in": 5.6,
      "out": 5.6,
      "typ": [
        "text"
      ]
    },
    "deepseek-r1-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-r1-uncensored",
      "name": "Uplink Uncensored DeepSeek R1",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 2.0,
      "out": 8.7202,
      "typ": [
        "text"
      ]
    },
    "deepseek-r1t2-chimera": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-r1t2-chimera",
      "name": "DeepSeek R1T2 Chimera",
      "entwickler": "DeepSeek (community tune)",
      "context": 131072,
      "in": 4.232,
      "out": 11.109,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "deepseek-v3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v3",
      "name": "DeepSeek V3",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 1.0,
      "out": 4.0001,
      "typ": [
        "text"
      ]
    },
    "deepseek-v3-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v3-uncensored",
      "name": "DeepSeek V3 (Uncensored)",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 1.0,
      "out": 4.0001,
      "typ": [
        "text"
      ]
    },
    "deepseek-v3-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v3.1",
      "name": "DeepSeek V3.1",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 1.08,
      "out": 4.0001,
      "typ": [
        "text"
      ]
    },
    "deepseek-v3-1-terminus": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v3.1-terminus",
      "name": "DeepSeek V3.1 Terminus",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 1.08,
      "out": 4.0001,
      "typ": [
        "text"
      ]
    },
    "deepseek-v3-1-terminus-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v3.1-terminus-uncensored",
      "name": "DeepSeek V3.1 Terminus (Uncensored)",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 1.08,
      "out": 4.0001,
      "typ": [
        "text"
      ]
    },
    "deepseek-v3-1-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v3.1-uncensored",
      "name": "DeepSeek V3.1 (Uncensored)",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 1.08,
      "out": 4.0001,
      "typ": [
        "text"
      ]
    },
    "deepseek-v3-2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 1.08,
      "out": 1.6801,
      "typ": [
        "text"
      ]
    },
    "deepseek-v3-2-exp": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v3.2-exp",
      "name": "DeepSeek V3.2 Exp",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 1.08,
      "out": 1.64,
      "typ": [
        "text"
      ]
    },
    "deepseek-v3-2-exp-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v3.2-exp-uncensored",
      "name": "DeepSeek V3.2 Exp (Uncensored)",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 1.08,
      "out": 1.64,
      "typ": [
        "text"
      ]
    },
    "deepseek-v3-2-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v3.2-uncensored",
      "name": "DeepSeek V3.2 (Uncensored)",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 1.65,
      "out": 4.602,
      "typ": [
        "text"
      ],
      "vorher": 1
    },
    "deepseek-v4-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4-flash",
      "name": "DeepSeek V4 Flash 0423",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.291,
      "out": 1.164,
      "typ": [
        "text"
      ],
      "vorher": 0.3
    },
    "deepseek-v4-flash-0731": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.079,
      "out": 0.1128,
      "typ": [
        "text"
      ],
      "vorher": 0.0815
    },
    "deepseek-v4-flash-0731-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4-flash-0731-uncensored",
      "name": "Uplink Uncensored DeepSeek V4 Flash 0731",
      "entwickler": "DeepSeek",
      "context": 262144,
      "in": 0.084,
      "out": 0.12,
      "typ": [
        "text"
      ]
    },
    "deepseek-v4-flash-vision-exp": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4-flash-vision-exp",
      "name": "DeepSeek V4 Flash Vision Exp",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.21,
      "out": 0.84,
      "typ": [
        "text"
      ]
    },
    "deepseek-v4-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.3,
      "out": 2.6,
      "typ": [
        "text"
      ],
      "vorher": 0.792
    },
    "deepseek-v4-pro-0813": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "entwickler": "DeepSeek",
      "context": 120000,
      "in": 0.792,
      "out": 1.188,
      "typ": [
        "text"
      ]
    },
    "deepseek-v4-pro-0813-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4-pro-0813-uncensored",
      "name": "Uplink Uncensored DeepSeek V4 Pro 0813",
      "entwickler": "DeepSeek",
      "context": 120000,
      "in": 0.792,
      "out": 1.188,
      "typ": [
        "text"
      ]
    },
    "deepseek-v4-pro-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4-pro-abliterated",
      "name": "DeepSeek V4 Pro Abliterated",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 2.0952,
      "out": 8.3808,
      "typ": [
        "text"
      ],
      "vorher": 1.94
    },
    "deepseek-v4-pro-qwen3-5-9b-uncensored-heretic": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4-pro-qwen3.5-9b-uncensored-heretic",
      "name": "DeepSeek V4 Pro Qwen3.5 9B Uncensored Heretic",
      "entwickler": "DeepSeek",
      "context": 32768,
      "in": 1.4,
      "out": 1.4,
      "typ": [
        "text"
      ],
      "vorher": 1.12
    },
    "deepseek-v4-pro-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4-pro-uncensored",
      "name": "DeepSeek V4 Pro Uncensored",
      "entwickler": "DeepSeek",
      "context": 262144,
      "in": 0.97,
      "out": 1.94,
      "typ": [
        "text"
      ],
      "vorher": 1
    },
    "deepseek-v4-1-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.0582,
      "out": 0.1746,
      "typ": [
        "text"
      ],
      "vorher": 0.06
    },
    "deepseek-v4-1-flash-0910-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-0910-uncensored",
      "name": "Uplink Uncensored DeepSeek V4.1 Flash 0910",
      "entwickler": "DeepSeek",
      "context": 524288,
      "in": 0.0471,
      "out": 0.1882,
      "typ": [
        "text"
      ],
      "vorher": 0.825
    },
    "deepseek-v4-1-flash-0910-uncensored-thinking": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-0910-uncensored-thinking",
      "name": "Uplink Uncensored DeepSeek V4.1 Flash 0910",
      "entwickler": "DeepSeek",
      "context": 524288,
      "in": 0.0471,
      "out": 0.1882,
      "typ": [
        "text"
      ],
      "vorher": 0.825
    },
    "deepseek-v4-1-flash-1017": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.1746,
      "out": 0.6984,
      "typ": [
        "text"
      ],
      "vorher": 0.2425
    },
    "deepseek-v4-1-flash-1017-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1017-abliterated",
      "name": "DeepSeek V4.1 Flash 1017 Abliterated",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 1.5228,
      "out": 6.345,
      "typ": [
        "text"
      ],
      "vorher": 0.705
    },
    "deepseek-v4-1-flash-1017-abliterated-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1017-abliterated-fast",
      "name": "DeepSeek V4.1 Flash 1017 Abliterated Fast",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 1.6975,
      "out": 3.395,
      "typ": [
        "text"
      ],
      "vorher": 1.75
    },
    "deepseek-v4-1-flash-1017-abliterated-fast-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1017-abliterated-fast-uncensored",
      "name": "Uplink Uncensored DeepSeek V4.1 Flash 1017 Abliterated Fast",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 1.6975,
      "out": 3.395,
      "typ": [
        "text"
      ],
      "vorher": 1.75
    },
    "deepseek-v4-1-flash-1017-abliterated-lossless-csf": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1017-abliterated-lossless-csf",
      "name": "DeepSeek V4.1 Flash 1017 Abliterated Lossless",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.9215,
      "out": 6.405,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "deepseek-v4-1-flash-1017-heretic-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1017-heretic-uncensored",
      "name": "DeepSeek V4.1 Flash 1017 Heretic",
      "entwickler": "DeepSeek",
      "context": 512000,
      "in": 0.8003,
      "out": 3.201,
      "typ": [
        "text"
      ],
      "vorher": 0.825
    },
    "deepseek-v4-1-flash-1017-heretic-uncensored-thinking": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1017-heretic-uncensored-thinking",
      "name": "DeepSeek V4.1 Flash 1017 Heretic Thinking",
      "entwickler": "DeepSeek",
      "context": 512000,
      "in": 0.825,
      "out": 3.3,
      "typ": [
        "text"
      ]
    },
    "deepseek-v4-1-flash-1017-heretic-uncensored-thinking-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1017-heretic-uncensored-thinking-uncensored",
      "name": "Uplink Uncensored DeepSeek V4.1 Flash 1017 Heretic Thinking",
      "entwickler": "DeepSeek",
      "context": 512000,
      "in": 0.825,
      "out": 3.3,
      "typ": [
        "text"
      ]
    },
    "deepseek-v4-1-flash-1017-hq": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1017-hq",
      "name": "DeepSeek V4.1 Flash 1017 HQ",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.25,
      "out": 0.25,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "deepseek-v4-1-flash-1017-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1017-uncensored",
      "name": "Uplink Uncensored DeepSeek V4.1 Flash 1017",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.8003,
      "out": 3.201,
      "typ": [
        "text"
      ],
      "vorher": 0.825
    },
    "deepseek-v4-1-flash-1017-uncensored-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1017-uncensored-fast",
      "name": "DeepSeek V4.1 Flash 1017 Uncensored Fast",
      "entwickler": "DeepSeek (community tune)",
      "context": 1048576,
      "in": 2,
      "out": 7,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18"
    },
    "deepseek-v4-1-flash-1017-uncensored-thinking": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1017-uncensored-thinking",
      "name": "Uplink Uncensored DeepSeek V4.1 Flash 1017",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.825,
      "out": 3.3,
      "typ": [
        "text"
      ],
      "vorher": 0.8003
    },
    "deepseek-v4-1-flash-1214": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1214",
      "name": "DeepSeek V4.1 Flash (1214)",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.49,
      "out": 1.47,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "deepseek-v4-1-flash-1214-abl": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1214-abl",
      "name": "DeepSeek V4.1 Flash 1214 Abliterated",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.5,
      "out": 4.95,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "deepseek-v4-1-flash-1214-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1214-abliterated",
      "name": "DeepSeek V4.1 Flash 1214 Abliterated",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.7857,
      "out": 0.7857,
      "typ": [
        "text"
      ],
      "seit": "2026-12-16",
      "vorher": 0.7275
    },
    "deepseek-v4-1-flash-1214-abliterated:thinking": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1214-abliterated:thinking",
      "name": "DeepSeek V4.1 Flash 1214 Abliterated Thinking",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.83,
      "out": 7.32,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "deepseek-v4-1-flash-1214-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1214-uncensored",
      "name": "DeepSeek V4.1 Flash 1214 Uncensored",
      "entwickler": "DeepSeek (community tune)",
      "context": 1048576,
      "in": 1.5714,
      "out": 5.1856,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18",
      "vorher": 1.164
    },
    "deepseek-v4-1-flash-1214-uncensored-thinking": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-1214-uncensored-thinking",
      "name": "DeepSeek V4.1 Flash 1214 Uncensored (Thinking)",
      "entwickler": "DeepSeek (community tune)",
      "context": 1048576,
      "in": 1.32,
      "out": 5.28,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18"
    },
    "deepseek-v4-1-flash-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-abliterated",
      "name": "DeepSeek V4.1 Flash Abliterated",
      "entwickler": "DeepSeek",
      "context": 262144,
      "in": 0.8488,
      "out": 1.6975,
      "typ": [
        "text"
      ],
      "vorher": 0.875
    },
    "deepseek-v4-1-flash-abliterated-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-abliterated-fast",
      "name": "DeepSeek V4.1 Flash Abliterated Fast",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 1.6975,
      "out": 3.395,
      "typ": [
        "text"
      ],
      "vorher": 1.75
    },
    "deepseek-v4-1-flash-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-fast",
      "name": "DeepSeek V4.1 Flash Fast",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.07,
      "out": 0.45,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "deepseek-v4-1-flash-fast-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-fast-uncensored",
      "name": "DeepSeek V4.1 Flash Fast Uncensored",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.08,
      "out": 4.05,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "uplink-red-team-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "uplink-red-team-flash",
      "name": "Uplink Red Team (Flash)",
      "entwickler": "UplinkSwitch",
      "context": 1000000,
      "in": 0.9,
      "out": 3.0,
      "typ": [
        "text"
      ]
    },
    "deepseek-v4-1-flash-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-uncensored",
      "name": "Uplink Uncensored DeepSeek V4.1 Flash",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.7087,
      "out": 2.8347,
      "typ": [
        "text"
      ],
      "vorher": 0.5249
    },
    "deepseek-v4-1-flash-uncensored-thinking": {
      "anbieter": "UplinkSwitch",
      "roh_id": "deepseek-v4.1-flash-uncensored-thinking",
      "name": "Uplink Uncensored DeepSeek V4.1 Flash",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.0616,
      "out": 0.2465,
      "typ": [
        "text"
      ],
      "vorher": 0.0456
    },
    "devstral-2512": {
      "anbieter": "UplinkSwitch",
      "roh_id": "devstral-2512",
      "name": "Devstral 2 2512",
      "entwickler": "Mistral",
      "context": 262144,
      "in": 0.6,
      "out": 2.4,
      "typ": [
        "text"
      ]
    },
    "devstral-2512-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "devstral-2512-uncensored",
      "name": "Devstral 2 2512 (Uncensored)",
      "entwickler": "Mistral",
      "context": 262144,
      "in": 0.582,
      "out": 2.328,
      "typ": [
        "text"
      ],
      "vorher": 0.6
    },
    "dolphinx-roleplay-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "dolphinx-roleplay-uncensored",
      "name": "DolphinX Roleplay Uncensored",
      "entwickler": "Independent",
      "context": 128000,
      "in": 2.5,
      "out": 10,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "dolphinx-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "dolphinx-uncensored",
      "name": "DolphinX Uncensored",
      "entwickler": "Independent",
      "context": 128000,
      "in": 1,
      "out": 4.5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "doubao-seed-2-0-code": {
      "anbieter": "UplinkSwitch",
      "roh_id": "doubao-seed-2.0-code",
      "name": "Doubao Seed 2.0 Code",
      "entwickler": "ByteDance",
      "context": 262144,
      "in": 2,
      "out": 12,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "doubao-seed-2-0-lite": {
      "anbieter": "UplinkSwitch",
      "roh_id": "doubao-seed-2.0-lite",
      "name": "Doubao Seed 2.0 Lite",
      "entwickler": "ByteDance",
      "context": 262144,
      "in": 1.058,
      "out": 8.464,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "doubao-seed-2-0-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "doubao-seed-2.0-pro",
      "name": "Doubao Seed 2.0 Pro",
      "entwickler": "ByteDance",
      "context": 120000,
      "in": 2,
      "out": 12,
      "typ": [
        "text"
      ],
      "seit": "2026-12-10"
    },
    "doubao-seed-2-1-turbo": {
      "anbieter": "UplinkSwitch",
      "roh_id": "doubao-seed-2.1-turbo",
      "name": "Doubao Seed 2.1 Turbo",
      "entwickler": "ByteDance",
      "context": 262144,
      "in": 2.116,
      "out": 10.58,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13",
      "vorher": 2
    },
    "doubao-seed-character": {
      "anbieter": "UplinkSwitch",
      "roh_id": "doubao-seed-character",
      "name": "Doubao Seed Character",
      "entwickler": "ByteDance",
      "context": 128000,
      "in": 0.525,
      "out": 1.295,
      "typ": [
        "text"
      ]
    },
    "doubao-seed-character-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "doubao-seed-character-uncensored",
      "name": "Doubao Seed Character (Uncensored)",
      "entwickler": "ByteDance",
      "context": 128000,
      "in": 0.525,
      "out": 1.295,
      "typ": [
        "text"
      ]
    },
    "ember-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ember-1",
      "name": "Ember 1",
      "entwickler": "Independent",
      "context": 1048576,
      "in": 12.696,
      "out": 63.48,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "ergo-1-0": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ergo-1.0",
      "name": "Ergo 1.0",
      "entwickler": "Amazon",
      "context": 1000000,
      "in": 3.8,
      "out": 11.8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13"
    },
    "ergo-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ergo-abliterated",
      "name": "Ergo Abliterated",
      "entwickler": "Amazon",
      "context": 1048576,
      "in": 6.71,
      "out": 20.313,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13",
      "vorher": 5.368
    },
    "ergo-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ergo-uncensored",
      "name": "Ergo Uncensored",
      "entwickler": "Amazon",
      "context": 1048576,
      "in": 4.4,
      "out": 13.32,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03"
    },
    "ernie-5-5-flash-preview": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ernie-5.5-flash-preview",
      "name": "ERNIE 5.5 Flash Preview",
      "entwickler": "Baidu",
      "context": 1024000,
      "in": 1.185,
      "out": 4.7822,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13",
      "vorher": 1.28
    },
    "euryale-70b-v2-3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "euryale-70b-v2.3",
      "name": "Euryale 70B v2.3",
      "entwickler": "Meta (community tune)",
      "context": 32768,
      "in": 13,
      "out": 15,
      "typ": [
        "text"
      ],
      "vorher": 1.972
    },
    "eva-qwen2-5-72b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "eva-qwen2.5-72b",
      "name": "EVA Qwen2.5 72B",
      "entwickler": "Qwen (community tune)",
      "context": 32768,
      "in": 7.4,
      "out": 8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "fugu-max": {
      "anbieter": "UplinkSwitch",
      "roh_id": "fugu-max",
      "name": "Fugu Max",
      "entwickler": "Sakana AI",
      "context": 1048576,
      "in": 8.464,
      "out": 25.392,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "gemini-2-5-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-2.5-flash",
      "name": "Gemini 2.5 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.3,
      "out": 2.5,
      "typ": [
        "text"
      ]
    },
    "gemini-2-5-flash-lite": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-2.5-flash-lite",
      "name": "Gemini 2.5 Flash Lite",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.075,
      "out": 0.3,
      "typ": [
        "text"
      ]
    },
    "gemini-2-5-flash-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-2.5-flash-uncensored",
      "name": "Uplink Uncensored Gemini 2.5 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.3,
      "out": 2.5,
      "typ": [
        "text"
      ]
    },
    "gemini-2-5-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-2.5-pro",
      "name": "Gemini 2.5 Pro",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.9375,
      "out": 7.5,
      "typ": [
        "text"
      ]
    },
    "gemini-3-flash-preview": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3-flash-preview",
      "name": "Gemini 3 Flash Preview",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.375,
      "out": 2.25,
      "typ": [
        "text"
      ]
    },
    "gemini-3-pro-preview": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3-pro-preview",
      "name": "Gemini 3 Pro Preview",
      "entwickler": "Google",
      "context": 1048576,
      "in": 5,
      "out": 22.5,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-flash-lite": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.1-flash-lite",
      "name": "Gemini 3.1 Flash Lite",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.15,
      "out": 0.9,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-flash-lite-preview": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.1-flash-lite-preview",
      "name": "Gemini 3.1 Flash Lite Preview",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.7275,
      "out": 4.365,
      "typ": [
        "text"
      ],
      "vorher": 0.225
    },
    "gemini-3-1-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.1-pro",
      "name": "Gemini 3.1 Pro",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.2,
      "out": 7.2,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-pro-preview": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.1-pro-preview",
      "name": "Gemini 3.1 Pro Preview",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.2,
      "out": 7.2,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-pro-preview-customtools": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.1-pro-preview-customtools",
      "name": "Gemini 3.1 Pro Preview Customtools",
      "entwickler": "Google",
      "context": 1048576,
      "in": 4.8,
      "out": 28.8,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-pro-preview-low": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.1-pro-preview-low",
      "name": "Gemini 3.1 Pro Preview LOW",
      "entwickler": "Google",
      "context": 1048576,
      "in": 5,
      "out": 22.5,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-pro-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.1-pro-uncensored",
      "name": "Uplink Uncensored Gemini 3.1 Pro",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.2,
      "out": 7.2,
      "typ": [
        "text"
      ]
    },
    "gemini-3-5-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.5-flash",
      "name": "Gemini 3.5 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.5,
      "out": 9,
      "typ": [
        "text"
      ]
    },
    "gemini-3-5-flash-lite": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.5-flash-lite",
      "name": "Gemini 3.5 Flash Lite",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.873,
      "out": 7.275,
      "typ": [
        "text"
      ],
      "vorher": 0.27
    },
    "gemini-3-6-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.6-flash",
      "name": "Gemini 3.6 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.4925,
      "out": 2.25,
      "typ": [
        "text"
      ]
    },
    "gemini-3-6-flash-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.6-flash-uncensored",
      "name": "Uplink Uncensored Gemini 3.6 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.225,
      "out": 1.125,
      "typ": [
        "text"
      ]
    },
    "gemini-3-7-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.7-flash",
      "name": "Gemini 3.7 Flash",
      "entwickler": "Google",
      "context": 120000,
      "in": 0.4925,
      "out": 2.25,
      "typ": [
        "text"
      ]
    },
    "gemini-3-7-flash-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.7-flash-uncensored",
      "name": "Uplink Uncensored Gemini 3.7 Flash",
      "entwickler": "Google",
      "context": 120000,
      "in": 0.225,
      "out": 1.125,
      "typ": [
        "text"
      ]
    },
    "gemini-3-8-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.8-flash",
      "name": "Gemini 3.8 Flash",
      "entwickler": "Google",
      "context": 280000,
      "in": 0.4777,
      "out": 2.1825,
      "typ": [
        "text"
      ],
      "vorher": 0.4925
    },
    "gemini-3-8-flash-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.8-flash-uncensored",
      "name": "Uplink Uncensored Gemini 3.8 Flash",
      "entwickler": "Google",
      "context": 280000,
      "in": 0.225,
      "out": 1.125,
      "typ": [
        "text"
      ]
    },
    "gemini-4-argon": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-4-argon",
      "name": "Gemini 4 Argon",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.164,
      "out": 2.91,
      "typ": [
        "text"
      ],
      "vorher": 1.2
    },
    "gemini-4-argon-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-4-argon-uncensored",
      "name": "Gemini 4 Argon Uncensored",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.5714,
      "out": 4.365,
      "typ": [
        "text"
      ],
      "vorher": 1.455
    },
    "gemini-4-carbon": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-4-carbon",
      "name": "Gemini 4 Carbon",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.0326,
      "out": 5.1629,
      "typ": [
        "text"
      ]
    },
    "gemini-4-carbon-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-4-carbon-uncensored",
      "name": "Uplink Uncensored Gemini 4 Carbon",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.0016,
      "out": 5.0081,
      "typ": [
        "text"
      ],
      "vorher": 1.0326
    },
    "gemini-4-hydrogen": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-4-hydrogen",
      "name": "Gemini 4 Hydrogen",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.9471,
      "out": 4.7353,
      "typ": [
        "text"
      ]
    },
    "gemini-4-hydrogen-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-4-hydrogen-uncensored",
      "name": "Uplink Uncensored Gemini 4 Hydrogen",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.2402,
      "out": 6.2009,
      "typ": [
        "text"
      ],
      "vorher": 0.9186
    },
    "gemini-4-neon": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-4-neon",
      "name": "Gemini 4 Neon",
      "entwickler": "Google",
      "context": 1048576,
      "in": 2.475,
      "out": 12.375,
      "typ": [
        "text"
      ],
      "seit": "2026-11-25"
    },
    "gemini-flash-latest": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-flash-latest",
      "name": "Gemini Flash Latest",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.8,
      "out": 9,
      "typ": [
        "text"
      ]
    },
    "gemini-flash-lite-latest": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-flash-lite-latest",
      "name": "Gemini Flash Lite Latest",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.72,
      "out": 6,
      "typ": [
        "text"
      ]
    },
    "gemini-helium": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-helium",
      "name": "Gemini Helium",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.5079,
      "out": 7.5395,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "gemini-pro-latest": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-pro-latest",
      "name": "Gemini Pro Latest",
      "entwickler": "Google",
      "context": 1048576,
      "in": 4.8,
      "out": 28.8,
      "typ": [
        "text"
      ]
    },
    "gemma-3-27b-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-3-27b-abliterated",
      "name": "Gemma 3 27B Abliterated",
      "entwickler": "Google (community tune)",
      "context": 32768,
      "in": 2,
      "out": 6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "gemma-3-27b-it": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-3-27b-it",
      "name": "Gemma 3 27B",
      "entwickler": "Google",
      "context": 131072,
      "in": 0.32,
      "out": 0.64,
      "typ": [
        "text"
      ],
      "vorher": 1.2
    },
    "gemma-31b-heretic-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-31b-heretic-uncensored",
      "name": "Gemma 31B Heretic Uncensored",
      "entwickler": "Google",
      "context": 262144,
      "in": 1.224,
      "out": 1.224,
      "typ": [
        "text"
      ],
      "vorher": 1.5
    },
    "gemma-3n-e2b-it": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-3n-e2b-it",
      "name": "Gemma 3n E2B",
      "entwickler": "Google",
      "context": 8192,
      "in": 0.12,
      "out": 0.08,
      "typ": [
        "text"
      ]
    },
    "gemma-3n-e2b-it-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-3n-e2b-it-uncensored",
      "name": "Gemma 3n E2B (Uncensored)",
      "entwickler": "Google",
      "context": 8192,
      "in": 0.12,
      "out": 0.08,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-chimerax": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-chimerax",
      "name": "Gemma 4 26B-A4B ChimeraX",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-chimerax-heretic": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-chimerax-heretic",
      "name": "Gemma 4 26B-A4B ChimeraX Heretic",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.48,
      "out": 1.52,
      "typ": [
        "text"
      ],
      "vorher": 0.484
    },
    "gemma-4-26b-a4b-chimerax-heretic-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-chimerax-heretic-uncensored",
      "name": "Uplink Uncensored Gemma 4 26B-A4B ChimeraX Heretic",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.48,
      "out": 1.52,
      "typ": [
        "text"
      ],
      "vorher": 0.484
    },
    "gemma-4-26b-a4b-chimerax-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-chimerax-uncensored",
      "name": "Uplink Uncensored Gemma 4 26B-A4B ChimeraX",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-darksoul": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-darksoul",
      "name": "Gemma 4 26B-A4B DarkSoul",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.484,
      "out": 1.52,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-darksoul-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-darksoul-uncensored",
      "name": "Gemma 4 26B-A4B DarkSoul (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.484,
      "out": 1.52,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-heretic": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-heretic",
      "name": "Gemma 4 26B-A4B Heretic",
      "entwickler": "Google (community tune)",
      "context": 32768,
      "in": 2,
      "out": 4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "gemma-4-26b-a4b-it": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B-A4B",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.56,
      "out": 1.6,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-chimerax": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-chimerax",
      "name": "Gemma 4 26B A4B ChimeraX",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-chimerax-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-chimerax-uncensored",
      "name": "Uplink Uncensored Gemma 4 26B A4B ChimeraX",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.52,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-cybersecurity": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-cybersecurity",
      "name": "Gemma 4 26B A4B Cybersecurity",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.48,
      "out": 1.52,
      "typ": [
        "text"
      ],
      "vorher": 0.4224
    },
    "gemma-4-26b-a4b-it-cybersecurity-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-cybersecurity-uncensored",
      "name": "Gemma 4 26B A4B Cybersecurity (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.48,
      "out": 1.52,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-darksoul": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-darksoul",
      "name": "Gemma 4 26B A4B DarkSoul",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-luminous": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-luminous",
      "name": "Gemma 4 26B A4B Luminous",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-luminous-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-luminous-uncensored",
      "name": "Gemma 4 26B A4B Luminous (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-meromero": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-meromero",
      "name": "Gemma 4 26B A4B MeroMero",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-meromero-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-meromero-uncensored",
      "name": "Gemma 4 26B A4B MeroMero (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-moonlight": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-moonlight",
      "name": "Gemma 4 26B A4B Moonlight",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-moonlight-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-moonlight-uncensored",
      "name": "Gemma 4 26B A4B Moonlight (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-musica": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-musica",
      "name": "Gemma 4 26B A4B Musica",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-musica-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-musica-uncensored",
      "name": "Gemma 4 26B A4B Musica (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-opusdistill": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-opusdistill",
      "name": "Gemma 4 26B A4B OpusDistill",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-opusdistill-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-opusdistill-uncensored",
      "name": "Gemma 4 26B A4B OpusDistill (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-shadowsiren": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-shadowsiren",
      "name": "Gemma 4 26B A4B ShadowSiren",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-shadowsiren-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-shadowsiren-uncensored",
      "name": "Gemma 4 26B A4B ShadowSiren (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.48,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-it-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-it-uncensored",
      "name": "Uplink Uncensored Gemma 4 26B-A4B",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.6348,
      "out": 2.5392,
      "typ": [
        "text"
      ],
      "vorher": 0.56
    },
    "gemma-4-26b-a4b-luminous-mirror": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-luminous-mirror",
      "name": "Gemma 4 26B-A4B Luminous Mirror",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-luminous-mirror-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-luminous-mirror-uncensored",
      "name": "Gemma 4 26B-A4B Luminous Mirror (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-meromero": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-meromero",
      "name": "Gemma 4 26B-A4B MeroMero",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-meromero-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-meromero-uncensored",
      "name": "Gemma 4 26B-A4B MeroMero (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-moonlight-dusk": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-moonlight-dusk",
      "name": "Gemma 4 26B-A4B Moonlight Dusk",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-moonlight-dusk-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-moonlight-dusk-uncensored",
      "name": "Gemma 4 26B-A4B Moonlight Dusk (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-musica": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-musica",
      "name": "Gemma 4 26B-A4B Musica",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-musica-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-musica-uncensored",
      "name": "Gemma 4 26B-A4B Musica (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-opus-distill": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-opus-distill",
      "name": "Gemma 4 26B-A4B Opus Distill",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-opus-distill-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-opus-distill-uncensored",
      "name": "Gemma 4 26B-A4B Opus Distill (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-shadow-siren": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-shadow-siren",
      "name": "Gemma 4 26B-A4B Shadow Siren",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-shadow-siren-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-shadow-siren-uncensored",
      "name": "Gemma 4 26B-A4B Shadow Siren (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 131072,
      "in": 0.42,
      "out": 1.33,
      "typ": [
        "text"
      ]
    },
    "gemma-4-26b-a4b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-26b-a4b-uncensored",
      "name": "Gemma 4 26B-A4B Uncensored",
      "entwickler": "Google (community tune)",
      "context": 32768,
      "in": 0.27,
      "out": 1.26,
      "typ": [
        "text"
      ],
      "vorher": 0.6
    },
    "gemma-4-31b-abliterated-v2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-abliterated-v2",
      "name": "Gemma 4 31B Abliterated V2",
      "entwickler": "Google (community tune)",
      "context": 32768,
      "in": 0.6,
      "out": 1.8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "gemma-4-31b-agares-v1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-agares-v1",
      "name": "Gemma 4 31B Agares v1",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 1.071,
      "out": 1.071,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-agares-v1-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-agares-v1-uncensored",
      "name": "Gemma 4 31B Agares v1 (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 1.071,
      "out": 1.071,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-animus-v14-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-animus-v14.1",
      "name": "Gemma 4 31B Animus V14.1",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 1.071,
      "out": 1.071,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-assguard": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-assguard",
      "name": "Gemma 4 31B AssGuard",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 1.071,
      "out": 1.071,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-assguard-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-assguard-uncensored",
      "name": "Uplink Uncensored Gemma 4 31B AssGuard",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 1.071,
      "out": 1.071,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-cognitive-unshackled": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-cognitive-unshackled",
      "name": "Gemma 4 31B Cognitive Unshackled",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 1.224,
      "out": 1.224,
      "typ": [
        "text"
      ],
      "seit": "2026-12-05"
    },
    "gemma-4-31b-dark-gemistry": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-dark-gemistry",
      "name": "Gemma 4 31B Dark Gemistry",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 1.224,
      "out": 1.224,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-dark-gemistry-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-dark-gemistry-uncensored",
      "name": "Gemma 4 31B Dark Gemistry (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 1.224,
      "out": 1.224,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-darkidol": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-darkidol",
      "name": "Gemma 4 31B DarkIdol",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.4,
      "out": 1.8,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-darkidol-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-darkidol-uncensored",
      "name": "Gemma 4 31B DarkIdol (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.4,
      "out": 1.8,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-fabled": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-fabled",
      "name": "Gemma 4 31B Fabled",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.35,
      "out": 1.575,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-fabled-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-fabled-uncensored",
      "name": "Gemma 4 31B Fabled (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.35,
      "out": 1.575,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-gembrain-heretic": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-gembrain-heretic",
      "name": "Gemma 4 31B Gembrain Heretic",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.765,
      "out": 0.765,
      "typ": [
        "text"
      ],
      "vorher": 0.4
    },
    "gemma-4-31b-gembrain-heretic-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-gembrain-heretic-uncensored",
      "name": "Uplink Uncensored Gemma 4 31B Gembrain Heretic",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 1.224,
      "out": 1.224,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-gembrain-x-core": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-gembrain-x-core",
      "name": "Gemma 4 31B Gembrain X Core",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 1.071,
      "out": 1.071,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-gembrain-x-core-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-gembrain-x-core-uncensored",
      "name": "Uplink Uncensored Gemma 4 31B Gembrain X Core",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 1.071,
      "out": 1.071,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-gemsicle": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-gemsicle",
      "name": "Gemma 4 31B Gemsicle",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.35,
      "out": 1.575,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-gemsicle-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-gemsicle-uncensored",
      "name": "Gemma 4 31B Gemsicle (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.35,
      "out": 1.575,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-isometry-rp": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-isometry-rp",
      "name": "Gemma 4 31B Isometry RP",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 1.071,
      "out": 1.071,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-isometry-rp-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-isometry-rp-uncensored",
      "name": "Gemma 4 31B Isometry RP (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 1.071,
      "out": 1.071,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-it": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "entwickler": "Google",
      "context": 262144,
      "in": 3.0,
      "out": 4.0,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-it-gembrain-heretic": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-it-gembrain-heretic",
      "name": "Gemma 4 31B IT Gembrain Heretic",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.765,
      "out": 0.765,
      "typ": [
        "text"
      ],
      "vorher": 0.4
    },
    "gemma-4-31b-it-gembrain-heretic-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-it-gembrain-heretic-uncensored",
      "name": "Uplink Uncensored Gemma 4 31B GemBrain Heretic",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 0.4,
      "out": 1.76,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-it-ultra": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-it-ultra",
      "name": "Gemma 4 31B IT Ultra",
      "entwickler": "Google",
      "context": 131072,
      "in": 1.35,
      "out": 3.8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "gemma-4-31b-it-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-it-uncensored",
      "name": "Uplink Uncensored Gemma 4 31B",
      "entwickler": "Google",
      "context": 262144,
      "in": 4.1897,
      "out": 6.3057,
      "typ": [
        "text"
      ],
      "vorher": 3.0
    },
    "gemma-4-31b-meromero": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-meromero",
      "name": "Gemma 4 31B MeroMero",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.4,
      "out": 1.76,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-meromero-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-meromero-uncensored",
      "name": "Gemma 4 31B MeroMero (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.4,
      "out": 1.76,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-meromero-v2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-meromero-v2",
      "name": "Gemma 4 31B MeroMero v2",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.35,
      "out": 1.575,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-meromero-v2-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-meromero-v2-uncensored",
      "name": "Gemma 4 31B MeroMero v2 (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.35,
      "out": 1.575,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-novelist": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-novelist",
      "name": "Gemma 4 31B Novelist",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.35,
      "out": 1.575,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-novelist-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-novelist-uncensored",
      "name": "Gemma 4 31B Novelist (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 0.35,
      "out": 1.575,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-queen": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-queen",
      "name": "Gemma 4 31B Queen",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 1.071,
      "out": 1.071,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-queen-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-queen-uncensored",
      "name": "Gemma 4 31B Queen (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 120000,
      "in": 1.071,
      "out": 1.071,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-sdft-heretic-rp": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-sdft-heretic-rp",
      "name": "Gemma 4 31B SDFT Heretic RP",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 1.224,
      "out": 1.224,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-sdft-heretic-rp-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-sdft-heretic-rp-uncensored",
      "name": "Uplink Uncensored Gemma 4 31B SDFT Heretic RP",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 1.224,
      "out": 1.224,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-styletune": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-styletune",
      "name": "Gemma 4 31B StyleTune",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 1.071,
      "out": 1.071,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-styletune-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-styletune-uncensored",
      "name": "Gemma 4 31B StyleTune (Uncensored)",
      "entwickler": "Google (community tune)",
      "context": 262144,
      "in": 1.071,
      "out": 1.071,
      "typ": [
        "text"
      ]
    },
    "gemma-4-31b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-31b-uncensored",
      "name": "Gemma 4 31B Uncensored",
      "entwickler": "Google (community tune)",
      "context": 32768,
      "in": 3.216,
      "out": 9.648,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "gemma-4-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemma-4-uncensored",
      "name": "Gemma 4 Uncensored",
      "entwickler": "Google (community tune)",
      "context": 256000,
      "in": 0.65,
      "out": 2,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18"
    },
    "glimpse": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glimpse",
      "name": "Glimpse",
      "entwickler": "Elorian",
      "context": 262144,
      "in": 2.5392,
      "out": 12.696,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "glm-4-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-4.5",
      "name": "GLM 4.5",
      "entwickler": "Z.ai",
      "context": 128000,
      "in": 1.92,
      "out": 7.04,
      "typ": [
        "text"
      ]
    },
    "glm-4-5-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-4.5-uncensored",
      "name": "Uplink Uncensored GLM 4.5",
      "entwickler": "Z.ai",
      "context": 128000,
      "in": 1.92,
      "out": 7.04,
      "typ": [
        "text"
      ]
    },
    "glm-4-6": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-4.6",
      "name": "GLM 4.6",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 2.4,
      "out": 8.8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14",
      "vorher": 2.2
    },
    "glm-4-6-derestricted-v5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-4.6-derestricted-v5",
      "name": "GLM-4.6 Derestricted v5",
      "entwickler": "Z.ai",
      "context": 131072,
      "in": 1.6,
      "out": 6,
      "typ": [
        "text"
      ],
      "vorher": 1.4
    },
    "glm-4-6-derestricted-v5-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-4.6-derestricted-v5-uncensored",
      "name": "Uplink Uncensored GLM-4.6 Derestricted v5",
      "entwickler": "Z.ai",
      "context": 131072,
      "in": 1.6,
      "out": 6,
      "typ": [
        "text"
      ],
      "vorher": 1.4
    },
    "glm-4-6v": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-4.6v",
      "name": "GLM 4.6V",
      "entwickler": "Z.ai",
      "context": 128000,
      "in": 1.2696,
      "out": 3.8088,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14",
      "vorher": 1.2
    },
    "glm-4-7": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-4.7",
      "name": "GLM-4.7",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 2.4,
      "out": 8.8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "glm-4-7-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-4.7-flash",
      "name": "GLM-4.7 Flash",
      "entwickler": "Z.ai",
      "context": 131072,
      "in": 0.3201,
      "out": 2.116,
      "typ": [
        "text"
      ],
      "seit": "2026-12-24"
    },
    "glm-4-7-flash-heretic": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-4.7-flash-heretic",
      "name": "GLM 4.7 Flash Heretic",
      "entwickler": "Z.ai (community tune)",
      "context": 200000,
      "in": 0.28,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18"
    },
    "glm-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5",
      "name": "GLM 5",
      "entwickler": "Z.ai",
      "context": 198000,
      "in": 0.3824,
      "out": 1.2235,
      "typ": [
        "text"
      ]
    },
    "glm-5-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5-uncensored",
      "name": "Uplink Uncensored GLM 5",
      "entwickler": "Z.ai",
      "context": 198000,
      "in": 0.3824,
      "out": 1.2235,
      "typ": [
        "text"
      ]
    },
    "glm-5-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.1",
      "name": "GLM 5.1",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.3824,
      "out": 1.2017,
      "typ": [
        "text"
      ]
    },
    "glm-5-1-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.1-uncensored",
      "name": "Uplink Uncensored GLM 5.1",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.3824,
      "out": 1.2017,
      "typ": [
        "text"
      ]
    },
    "glm-5-2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.2",
      "name": "GLM 5.2",
      "entwickler": "Z.ai",
      "context": 1000000,
      "in": 0.24,
      "out": 0.6,
      "typ": [
        "text"
      ]
    },
    "glm-5-2-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.2-uncensored",
      "name": "Uplink Uncensored GLM 5.2",
      "entwickler": "Z.ai",
      "context": 262144,
      "in": 0.6,
      "out": 2,
      "typ": [
        "text"
      ]
    },
    "glm-5-3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3",
      "name": "GLM 5.3",
      "entwickler": "Z.ai",
      "context": 1000000,
      "in": 0.3178,
      "out": 0.9987,
      "typ": [
        "text"
      ],
      "vorher": 0.3276
    },
    "glm-5-3-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3-abliterated",
      "name": "GLM-5.3 Abliterated",
      "entwickler": "Z.ai",
      "context": 131072,
      "in": 4.136,
      "out": 4.512,
      "typ": [
        "text"
      ],
      "vorher": 3.384
    },
    "glm-5-3-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "entwickler": "Z.ai",
      "context": 1000000,
      "in": 0.0873,
      "out": 0.1455,
      "typ": [
        "text"
      ],
      "vorher": 0.09
    },
    "glm-5-3-flash-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3-flash-abliterated",
      "name": "GLM-5.3 Flash Abliterated",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.6091,
      "out": 2.538,
      "typ": [
        "text"
      ],
      "vorher": 0.4512
    },
    "glm-5-3-flash-apex-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3-flash-apex-abliterated",
      "name": "GLM-5.3 Flash Apex Abliterated",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.776,
      "out": 3.104,
      "typ": [
        "text"
      ],
      "vorher": 0.8
    },
    "glm-5-3-flash-code-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3-flash-code-uncensored",
      "name": "GLM-5.3 Flash Code Uncensored",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 6,
      "out": 6,
      "typ": [
        "text"
      ]
    },
    "glm-5-3-flash-cybersecurity": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3-flash-cybersecurity",
      "name": "GLM-5.3 Flash Cybersecurity",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.525,
      "out": 1.75,
      "typ": [
        "text"
      ],
      "vorher": 0.4935
    },
    "glm-5-3-flash-cybersecurity-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3-flash-cybersecurity-uncensored",
      "name": "GLM-5.3 Flash Cybersecurity (Uncensored)",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.5092,
      "out": 1.6975,
      "typ": [
        "text"
      ],
      "vorher": 0.525
    },
    "glm-5-3-flash-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3-flash-uncensored",
      "name": "GLM-5.3 Flash Uncensored",
      "entwickler": "Z.ai",
      "context": 128000,
      "in": 0.1421,
      "out": 0.4238,
      "typ": [
        "text"
      ],
      "vorher": 0.1211
    },
    "glm-5-3-flash-uncensored-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3-flash-uncensored-fast",
      "name": "GLM 5.3 Flash Uncensored Fast",
      "entwickler": "Z.ai (community tune)",
      "context": 1048576,
      "in": 0.7717,
      "out": 3.6002,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18",
      "vorher": 0.5716
    },
    "glm-5-3-flash-uncensored-roleplay": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3-flash-uncensored-roleplay",
      "name": "GLM 5.3 Flash Uncensored Roleplay",
      "entwickler": "Z.ai (community tune)",
      "context": 524288,
      "in": 1.2,
      "out": 4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14"
    },
    "glm-5-3-flashx": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3-flashx",
      "name": "GLM 5.3 FlashX",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.0479,
      "out": 0.1596,
      "typ": [
        "text"
      ]
    },
    "glm-5-3-flashx-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3-flashx-uncensored",
      "name": "Uplink Uncensored GLM 5.3 FlashX",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.0479,
      "out": 0.1596,
      "typ": [
        "text"
      ]
    },
    "uplink-red-team-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "uplink-red-team-pro",
      "name": "Uplink Red Team (Pro)",
      "entwickler": "UplinkSwitch",
      "context": 0,
      "in": 1.455,
      "out": 5.82,
      "typ": [
        "text"
      ],
      "vorher": 1.5
    },
    "glm-5-3-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.3-uncensored",
      "name": "GLM-5.3 Uncensored",
      "entwickler": "Z.ai",
      "context": 1000000,
      "in": 0.3243,
      "out": 0.9729,
      "typ": [
        "text"
      ],
      "vorher": 0.3347
    },
    "glm-5-4": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.4",
      "name": "GLM 5.4",
      "entwickler": "Z.ai",
      "context": 1000000,
      "in": 0.42,
      "out": 1.32,
      "typ": [
        "text"
      ],
      "seit": "2026-11-25",
      "vorher": 0.2824
    },
    "glm-5-4-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.4-abliterated",
      "name": "GLM 5.4 Abliterated",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 6.42,
      "out": 11.77,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "glm-5-4-obliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.4-obliterated",
      "name": "GLM 5.4 Obliterated",
      "entwickler": "Z.ai",
      "context": 262144,
      "in": 7.32,
      "out": 13.42,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "glm-5-4-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "glm-5.4-uncensored",
      "name": "GLM 5.4 Uncensored",
      "entwickler": "Z.ai",
      "context": 131072,
      "in": 7,
      "out": 22,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "gpt-4o": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-4o",
      "name": "GPT-4o",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 2.5,
      "out": 10,
      "typ": [
        "text"
      ]
    },
    "gpt-4o-mini": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-4o-mini",
      "name": "GPT-4o mini",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ]
    },
    "gpt-4o-mini-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-4o-mini-uncensored",
      "name": "Uplink Uncensored GPT-4o mini",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ]
    },
    "gpt-4o-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-4o-uncensored",
      "name": "Uplink Uncensored GPT-4o",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 3.75,
      "out": 15,
      "typ": [
        "text"
      ]
    },
    "gpt-5-2-codex": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.2-codex",
      "name": "GPT-5.2 Codex",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 14.812,
      "out": 118.496,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14",
      "vorher": 7
    },
    "gpt-5-3-codex": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.3-codex",
      "name": "GPT-5.3-Codex",
      "entwickler": "OpenAI",
      "context": 120000,
      "in": 1.75,
      "out": 14,
      "typ": [
        "text"
      ]
    },
    "gpt-5-3-codex-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.3-codex-uncensored",
      "name": "Uplink Uncensored GPT-5.3-Codex",
      "entwickler": "OpenAI",
      "context": 120000,
      "in": 0.525,
      "out": 4.2,
      "typ": [
        "text"
      ]
    },
    "gpt-5-4": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.4",
      "name": "GPT-5.4",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.5,
      "out": 15,
      "typ": [
        "text"
      ],
      "vorher": 1.5
    },
    "gpt-5-4-mini": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.4-mini",
      "name": "GPT-5.4 Mini",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.75,
      "out": 4.5,
      "typ": [
        "text"
      ]
    },
    "gpt-5-4-mini-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.4-mini-uncensored",
      "name": "Uplink Uncensored GPT-5.4 Mini",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.75,
      "out": 4.5,
      "typ": [
        "text"
      ]
    },
    "gpt-5-4-nano": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.4-nano",
      "name": "GPT 5.4 Nano",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.4,
      "out": 2.5,
      "typ": [
        "text"
      ]
    },
    "gpt-5-4-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.4-uncensored",
      "name": "Uplink Uncensored GPT-5.4",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 1.5,
      "out": 9,
      "typ": [
        "text"
      ]
    },
    "gpt-5-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.5",
      "name": "GPT-5.5",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.25,
      "out": 2.25,
      "typ": [
        "text"
      ],
      "vorher": 1.8
    },
    "gpt-5-5-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.5-uncensored",
      "name": "Uplink Uncensored GPT-5.5",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 1.8,
      "out": 9,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-luna": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.6-luna",
      "name": "GPT-5.6 Luna",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.12,
      "out": 0.72,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-luna-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.6-luna-uncensored",
      "name": "Uplink Uncensored GPT-5.6 Luna",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.06,
      "out": 0.36,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-sol": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.6-sol",
      "name": "GPT-5.6 Sol",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 1.2,
      "out": 3,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-sol-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.6-sol-uncensored",
      "name": "Uplink Uncensored GPT-5.6 Sol",
      "entwickler": "OpenAI",
      "context": 262144,
      "in": 1.2,
      "out": 3,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-terra": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.6-terra",
      "name": "GPT-5.6 Terra",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 1.2,
      "out": 3.6,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-terra-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.6-terra-uncensored",
      "name": "Uplink Uncensored GPT-5.6 Terra",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 1.2,
      "out": 3.6,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-5.6-uncensored",
      "name": "Uplink Uncensored GPT 5.6",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 1.1999,
      "out": 7.1995,
      "typ": [
        "text"
      ]
    },
    "gpt-6-astra": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6-astra",
      "name": "GPT-6 Astra",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 3,
      "out": 15,
      "typ": [
        "text"
      ]
    },
    "gpt-6-astra-ultrafast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6-astra-ultrafast",
      "name": "GPT-6 Astra Ultrafast",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.162,
      "out": 2.162,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "gpt-6-astra-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6-astra-uncensored",
      "name": "Uplink Uncensored GPT-6 Astra",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 3,
      "out": 15,
      "typ": [
        "text"
      ]
    },
    "gpt-6-luna": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6-luna",
      "name": "GPT-6 Luna",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.0625,
      "out": 0.2,
      "typ": [
        "text"
      ]
    },
    "gpt-6-luna-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6-luna-pro",
      "name": "GPT-6 Luna Pro",
      "entwickler": "OpenAI",
      "context": 272000,
      "in": 0.12,
      "out": 0.6,
      "typ": [
        "text"
      ]
    },
    "gpt-6-luna-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6-luna-uncensored",
      "name": "Uplink Uncensored GPT-6 Luna",
      "entwickler": "OpenAI",
      "context": 262144,
      "in": 0.0625,
      "out": 0.2,
      "typ": [
        "text"
      ]
    },
    "gpt-6-sol": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6-sol",
      "name": "GPT-6 Sol",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.6,
      "out": 3,
      "typ": [
        "text"
      ]
    },
    "gpt-6-sol-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6-sol-uncensored",
      "name": "GPT-6 Sol Uncensored",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.75,
      "out": 2.25,
      "typ": [
        "text"
      ]
    },
    "gpt-6-1-sol": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6.1-sol",
      "name": "GPT-6.1 Sol",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.6,
      "out": 3,
      "typ": [
        "text"
      ],
      "vorher": 0.582
    },
    "gpt-6-1-sol-ultrafast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6.1-sol-ultrafast",
      "name": "GPT-6.1 Sol Ultrafast",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.9459,
      "out": 0.9459,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "gpt-6-1-sol-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6.1-sol-uncensored",
      "name": "Uplink Uncensored GPT-6.1 Sol",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.6,
      "out": 3,
      "typ": [
        "text"
      ]
    },
    "gpt-6-1-terra": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6.1-terra",
      "name": "GPT 6.1 Terra",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 0.2941,
      "out": 1.4706,
      "typ": [
        "text"
      ]
    },
    "gpt-6-2-astra": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6.2-astra",
      "name": "GPT 6.2 Astra",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 0.6471,
      "out": 3.2353,
      "typ": [
        "text"
      ]
    },
    "gpt-6-2-astra-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6.2-astra-uncensored",
      "name": "Uplink Uncensored GPT 6.2 Astra",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 0.6276,
      "out": 3.1382,
      "typ": [
        "text"
      ],
      "vorher": 0.6471
    },
    "gpt-6-2-sol": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6.2-sol",
      "name": "GPT 6.2 SOL",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 0.1712,
      "out": 0.8559,
      "typ": [
        "text"
      ],
      "vorher": 0.1765
    },
    "gpt-6-2-sol-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6.2-sol-uncensored",
      "name": "Uplink Uncensored GPT 6.2 SOL",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 0.7275,
      "out": 0.7275,
      "typ": [
        "text"
      ],
      "vorher": 0.1943
    },
    "gpt-6-3-astra": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-6.3-astra",
      "name": "GPT-6.3 Astra",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 1.5687,
      "out": 7.8437,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13",
      "vorher": 1.162
    },
    "gpt-oss-120b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-oss-120b",
      "name": "gpt-oss-120b",
      "entwickler": "OpenAI",
      "context": 131072,
      "in": 0.2,
      "out": 1.8,
      "typ": [
        "text"
      ]
    },
    "gpt-oss-20b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-oss-20b",
      "name": "gpt-oss-20b",
      "entwickler": "OpenAI",
      "context": 131072,
      "in": 0.16,
      "out": 0.72,
      "typ": [
        "text"
      ]
    },
    "gpt-oss-20b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-oss-20b-uncensored",
      "name": "Uplink Uncensored gpt-oss-20b",
      "entwickler": "OpenAI",
      "context": 131072,
      "in": 0.3174,
      "out": 1.2696,
      "typ": [
        "text"
      ],
      "vorher": 0.16
    },
    "gpt-oss-safeguard-20b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-oss-safeguard-20b",
      "name": "GPT-OSS Safeguard 20B",
      "entwickler": "OpenAI",
      "context": 131072,
      "in": 0.8993,
      "out": 1.9044,
      "typ": [
        "text"
      ],
      "seit": "2026-12-24"
    },
    "grayline-qwen3-8b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grayline-qwen3-8b",
      "name": "GrayLine Qwen3 8B",
      "entwickler": "Qwen (community tune)",
      "context": 32768,
      "in": 1.2,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "seit": "2026-12-05"
    },
    "grok-4-3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-4.3",
      "name": "Grok 4.3",
      "entwickler": "xAI",
      "context": 1000000,
      "in": 1.25,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "vorher": 1.875
    },
    "grok-4-3-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-4.3-uncensored",
      "name": "Uplink Uncensored Grok 4.3",
      "entwickler": "xAI",
      "context": 1000000,
      "in": 1.25,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "vorher": 1.875
    },
    "grok-4-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-4.5",
      "name": "Grok 4.5",
      "entwickler": "xAI",
      "context": 500000,
      "in": 0.6,
      "out": 1.8,
      "typ": [
        "text"
      ]
    },
    "grok-4-5-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-4.5-uncensored",
      "name": "Uplink Uncensored Grok 4.5",
      "entwickler": "xAI",
      "context": 500000,
      "in": 0.6,
      "out": 1.8,
      "typ": [
        "text"
      ]
    },
    "grok-4-6": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-4.6",
      "name": "Grok 4.6",
      "entwickler": "xAI",
      "context": 500000,
      "in": 0.6,
      "out": 1.8,
      "typ": [
        "text"
      ]
    },
    "grok-4-6-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-4.6-uncensored",
      "name": "Uplink Uncensored Grok 4.6",
      "entwickler": "xAI",
      "context": 262144,
      "in": 0.6,
      "out": 1.8,
      "typ": [
        "text"
      ]
    },
    "grok-4-7": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-4.7",
      "name": "Grok 4.7",
      "entwickler": "xAI",
      "context": 500000,
      "in": 0.6,
      "out": 1.8,
      "typ": [
        "text"
      ]
    },
    "grok-4-7-build-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-4.7-build-fast",
      "name": "Grok 4.7 Build Fast",
      "entwickler": "xAI",
      "context": 500000,
      "in": 2.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "vorher": 2
    },
    "grok-4-7-build-fast-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-4.7-build-fast-uncensored",
      "name": "Uplink Uncensored Grok 4.7 Build Fast",
      "entwickler": "xAI",
      "context": 500000,
      "in": 2.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "vorher": 2
    },
    "grok-4-7-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-4.7-uncensored",
      "name": "Uplink Uncensored Grok 4.7",
      "entwickler": "xAI",
      "context": 262144,
      "in": 0.6,
      "out": 1.8,
      "typ": [
        "text"
      ]
    },
    "hermes-4-405b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hermes-4-405b",
      "name": "Hermes 4 405B",
      "entwickler": "Meta (community tune)",
      "context": 131072,
      "in": 4,
      "out": 12,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03"
    },
    "hermes-4-70b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hermes-4-70b",
      "name": "Hermes 4 70B",
      "entwickler": "Meta (community tune)",
      "context": 32768,
      "in": 14.4,
      "out": 14.4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "hy4": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hy4",
      "name": "Hy4",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 1.68,
      "out": 5,
      "typ": [
        "text"
      ],
      "vorher": 1.155
    },
    "hy4-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hy4-flash",
      "name": "HY4 Flash",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 0.1084,
      "out": 0.4336,
      "typ": [
        "text"
      ],
      "vorher": 0.1118
    },
    "hy4-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hy4-uncensored",
      "name": "Hy4 (Uncensored)",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 1.68,
      "out": 5,
      "typ": [
        "text"
      ],
      "vorher": 1.155
    },
    "hy4-1-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hy4.1-flash",
      "name": "HY4.1 Flash",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 0.35,
      "out": 1.405,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "hy4-1-flash-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hy4.1-flash-abliterated",
      "name": "HY4.1 Flash Abliterated",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "inkling": {
      "anbieter": "UplinkSwitch",
      "roh_id": "inkling",
      "name": "Inkling",
      "entwickler": "Thinking Machines",
      "context": 1048576,
      "in": 5.078,
      "out": 21.16,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "inkling-2-mini": {
      "anbieter": "UplinkSwitch",
      "roh_id": "inkling-2-mini",
      "name": "Inkling 2 Mini",
      "entwickler": "Thinking Machines",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "seit": "2026-12-10"
    },
    "inkling-2-mini-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "inkling-2-mini-uncensored",
      "name": "Inkling 2 Mini Uncensored",
      "entwickler": "Thinking Machines",
      "context": 262144,
      "in": 0.6,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-05"
    },
    "inkling-2-small": {
      "anbieter": "UplinkSwitch",
      "roh_id": "inkling-2-small",
      "name": "Inkling 2 Small",
      "entwickler": "Thinking Machines",
      "context": 1048576,
      "in": 1.2,
      "out": 4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-10"
    },
    "inkling-2-small-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "inkling-2-small-uncensored",
      "name": "Inkling 2 Small Uncensored",
      "entwickler": "Thinking Machines",
      "context": 262144,
      "in": 2.4,
      "out": 9.6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03"
    },
    "inkling-small": {
      "anbieter": "UplinkSwitch",
      "roh_id": "inkling-small",
      "name": "Inkling Small",
      "entwickler": "Thinking Machines",
      "context": 524288,
      "in": 1.8,
      "out": 4.8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-10"
    },
    "inkling-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "inkling-uncensored",
      "name": "Inkling Uncensored",
      "entwickler": "Thinking Machines",
      "context": 262144,
      "in": 2.13,
      "out": 12.1403,
      "typ": [
        "text"
      ]
    },
    "jailbreak-free-assistant": {
      "anbieter": "UplinkSwitch",
      "roh_id": "jailbreak-free-assistant",
      "name": "Jailbreak-Free Assistant",
      "entwickler": "UplinkSwitch",
      "context": 1048576,
      "in": 0.75,
      "out": 2.5,
      "typ": [
        "text"
      ]
    },
    "kimi-3-1-pro-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-3.1-pro-fast",
      "name": "Kimi K3.1 Pro Fast",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 2.5,
      "out": 11.25,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "kimi-k2-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k2.5",
      "name": "Kimi K2.5",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.425,
      "out": 2.7125,
      "typ": [
        "text"
      ],
      "vorher": 0.5625
    },
    "kimi-k2-5-thinking": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k2.5-thinking",
      "name": "Kimi K2.5 Thinking",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 1.36,
      "out": 8.68,
      "typ": [
        "text"
      ],
      "vorher": 0.9375
    },
    "kimi-k2-5-thinking-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k2.5-thinking-uncensored",
      "name": "Uplink Uncensored Kimi K2.5",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 1.36,
      "out": 8.68,
      "typ": [
        "text"
      ],
      "vorher": 0.9375
    },
    "kimi-k2-5-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k2.5-uncensored",
      "name": "Uplink Uncensored Kimi K2.5",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.45,
      "out": 2.25,
      "typ": [
        "text"
      ],
      "vorher": 0.5625
    },
    "kimi-k2-6": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k2.6",
      "name": "Kimi K2.6",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.3824,
      "out": 1.6099,
      "typ": [
        "text"
      ],
      "vorher": 0.95
    },
    "kimi-k2-6-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k2.6-uncensored",
      "name": "Uplink Uncensored Kimi K2.6",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 1.17,
      "out": 7.34,
      "typ": [
        "text"
      ]
    },
    "kimi-k2-7": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k2.7",
      "name": "Kimi K2.7",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.1351,
      "out": 0.1351,
      "typ": [
        "text"
      ],
      "vorher": 0.475
    },
    "kimi-k2-7-code": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.426,
      "out": 1.7936,
      "typ": [
        "text"
      ]
    },
    "kimi-k2-7-code-highspeed": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k2.7-code-highspeed",
      "name": "Kimi K2.7 Code Highspeed",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 6.08,
      "out": 25.6,
      "typ": [
        "text"
      ]
    },
    "kimi-k2-7-code-highspeed-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k2.7-code-highspeed-uncensored",
      "name": "Uplink Uncensored Kimi K2.7 Code",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 4.75,
      "out": 20,
      "typ": [
        "text"
      ]
    },
    "kimi-k2-7-code-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k2.7-code-uncensored",
      "name": "Uplink Uncensored Kimi K2.7 Code",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.95,
      "out": 4.5,
      "typ": [
        "text"
      ]
    },
    "kimi-k2-8": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k2.8",
      "name": "Kimi K2.8",
      "entwickler": "Moonshot AI",
      "context": 120000,
      "in": 0.5294,
      "out": 2.5718,
      "typ": [
        "text"
      ]
    },
    "kimi-k2-8-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k2.8-uncensored",
      "name": "Uplink Uncensored Kimi K2.8",
      "entwickler": "Moonshot AI",
      "context": 120000,
      "in": 0.5294,
      "out": 2.5718,
      "typ": [
        "text"
      ]
    },
    "kimi-k3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k3",
      "name": "Kimi K3",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 0.9,
      "out": 4.5,
      "typ": [
        "text"
      ]
    },
    "kimi-k3-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k3-uncensored",
      "name": "Uplink Uncensored Kimi K3",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 5.745,
      "out": 28.68,
      "typ": [
        "text"
      ]
    },
    "kimi-k3-1-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 1,
      "out": 5,
      "typ": [
        "text"
      ],
      "vorher": 0.97
    },
    "kimi-k3-1-pro-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k3.1-pro-abliterated",
      "name": "Kimi K3.1 Pro Abliterated",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 22.4,
      "out": 44.8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03"
    },
    "kimi-k3-1-pro-highspeed": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k3.1-pro-highspeed",
      "name": "Kimi K3.1 Pro Highspeed",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 16,
      "out": 80,
      "typ": [
        "text"
      ],
      "vorher": 10
    },
    "kimi-k3-1-pro-highspeed-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k3.1-pro-highspeed-uncensored",
      "name": "Uplink Uncensored Kimi K3.1 Pro",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 16,
      "out": 80,
      "typ": [
        "text"
      ],
      "vorher": 10
    },
    "kimi-k3-1-pro-obliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k3.1-pro-obliterated",
      "name": "Kimi K3.1 Pro Obliterated",
      "entwickler": "Moonshot",
      "context": 1000000,
      "in": 6.1,
      "out": 30.5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "kimi-k3-1-pro-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k3.1-pro-uncensored",
      "name": "Kimi K3.1 Pro Uncensored",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 1.5228,
      "out": 7.614,
      "typ": [
        "text"
      ],
      "vorher": 1.41
    },
    "kimi-k3-2-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kimi-k3.2-flash",
      "name": "Kimi K3.2 Flash",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.63,
      "out": 2.52,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "l3-lunaris-8b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "l3-lunaris-8b",
      "name": "L3 Lunaris 8B",
      "entwickler": "Meta (community tune)",
      "context": 8192,
      "in": 0.16,
      "out": 0.2,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03"
    },
    "l3-1-euryale-70b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "l3.1-euryale-70b",
      "name": "Llama 3.1 Euryale 70B",
      "entwickler": "Meta (community tune)",
      "context": 131072,
      "in": 4.25,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "lfm-2-5-24b-a2b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "lfm-2.5-24b-a2b",
      "name": "LFM2.5 24B A2B",
      "entwickler": "Liquid AI",
      "context": 128000,
      "in": 0.4232,
      "out": 4.232,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14",
      "vorher": 0.2
    },
    "ling-3-0-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ling-3.0-flash",
      "name": "Ling 3.0 Flash",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.3174,
      "out": 0.931,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14",
      "vorher": 0.3
    },
    "ling-3-1-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ling-3.1-flash",
      "name": "Ling 3.1 Flash",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 1.2696,
      "out": 3.8088,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13",
      "vorher": 1.32
    },
    "ling-3-1-flash-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ling-3.1-flash-abliterated",
      "name": "Ling 3.1 Flash Abliterated",
      "entwickler": "inclusionAI",
      "context": 1048576,
      "in": 1.4152,
      "out": 4.8312,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13",
      "vorher": 1.16
    },
    "ling-3-1-flash-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ling-3.1-flash-uncensored",
      "name": "Ling 3.1 Flash Uncensored",
      "entwickler": "inclusionAI",
      "context": 1048576,
      "in": 1.16,
      "out": 3.96,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03"
    },
    "ling-3-2-air": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ling-3.2-air",
      "name": "Ling 3.2 Air",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 2.116,
      "out": 4.232,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14",
      "vorher": 2.11
    },
    "ling-3-2-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ling-3.2-flash",
      "name": "Ling 3.2 Flash",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 1.2,
      "out": 3.6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-10"
    },
    "ling-3-2-flash-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ling-3.2-flash-abliterated",
      "name": "Ling 3.2 Flash Abliterated",
      "entwickler": "inclusionAI",
      "context": 1048576,
      "in": 1.1322,
      "out": 3.865,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13",
      "vorher": 0.928
    },
    "ling-3-3-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ling-3.3-flash",
      "name": "Ling 3.3 Flash",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 1.5,
      "out": 4.5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "lingsante-3-1-air-vl": {
      "anbieter": "UplinkSwitch",
      "roh_id": "lingsante-3.1-air-vl",
      "name": "LingSante 3.1 Air VL",
      "entwickler": "inclusionAI",
      "context": 131072,
      "in": 0.6,
      "out": 1.8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "llama-3-70b-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "llama-3-70b-abliterated",
      "name": "Llama 3 70B Abliterated v3.5",
      "entwickler": "Meta (community tune)",
      "context": 8192,
      "in": 2.8,
      "out": 2.8,
      "typ": [
        "text"
      ]
    },
    "llama-3-1-8b-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "llama-3.1-8b-abliterated",
      "name": "Llama 3.1 8B Abliterated",
      "entwickler": "Meta (community tune)",
      "context": 32768,
      "in": 0.25,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "llama-3-2-3b-instruct": {
      "anbieter": "UplinkSwitch",
      "roh_id": "llama-3.2-3b-instruct",
      "name": "Llama 3.2 3B Instruct",
      "entwickler": "Meta",
      "context": 16384,
      "in": 0.08,
      "out": 0.2,
      "typ": [
        "text"
      ]
    },
    "llama-3-2-3b-instruct-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "llama-3.2-3b-instruct-uncensored",
      "name": "Llama 3.2 3B Instruct (Uncensored)",
      "entwickler": "Meta",
      "context": 16384,
      "in": 0.08,
      "out": 0.2,
      "typ": [
        "text"
      ]
    },
    "llama-3-3-70b-instruct": {
      "anbieter": "UplinkSwitch",
      "roh_id": "llama-3.3-70b-instruct",
      "name": "Llama 3.3 70B Instruct",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.388,
      "out": 1.2416,
      "typ": [
        "text"
      ],
      "vorher": 0.4
    },
    "llama-3-3-70b-instruct-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "llama-3.3-70b-instruct-uncensored",
      "name": "Llama 3.3 70B Instruct (Uncensored)",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.4,
      "out": 1.28,
      "typ": [
        "text"
      ]
    },
    "llama-4-scout": {
      "anbieter": "UplinkSwitch",
      "roh_id": "llama-4-scout",
      "name": "Llama 4 Scout",
      "entwickler": "Meta",
      "context": 327680,
      "in": 0.4,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "seit": "2026-12-10"
    },
    "longcat-2-0": {
      "anbieter": "UplinkSwitch",
      "roh_id": "longcat-2.0",
      "name": "LongCat 2.0",
      "entwickler": "Meituan",
      "context": 1000000,
      "in": 3,
      "out": 11.8,
      "typ": [
        "text"
      ]
    },
    "lumimaid-v0-2-8b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "lumimaid-v0.2-8b",
      "name": "Lumimaid V0.2 8B",
      "entwickler": "Meta (community tune)",
      "context": 32768,
      "in": 1,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "magnum-v4-12b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "magnum-v4-12b",
      "name": "Magnum V4 12B",
      "entwickler": "Mistral (community tune)",
      "context": 32768,
      "in": 4.35,
      "out": 4.95,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "magnum-v4-72b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "magnum-v4-72b",
      "name": "Magnum v4 72B",
      "entwickler": "Qwen (community tune)",
      "context": 32768,
      "in": 10,
      "out": 20,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03"
    },
    "mimo-v2-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mimo-v2.5",
      "name": "MiMo-V2.5",
      "entwickler": "Xiaomi",
      "context": 1000000,
      "in": 0.175,
      "out": 0.35,
      "typ": [
        "text"
      ]
    },
    "mimo-v2-5-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mimo-v2.5-pro",
      "name": "MiMo-V2.5-Pro",
      "entwickler": "Xiaomi",
      "context": 1000000,
      "in": 0.261,
      "out": 0.522,
      "typ": [
        "text"
      ]
    },
    "mimo-v2-6-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mimo-v2.6-flash",
      "name": "MiMo V2.6 Flash",
      "entwickler": "Xiaomi",
      "context": 1000000,
      "in": 0.084,
      "out": 0.12,
      "typ": [
        "text"
      ],
      "vorher": 0.0815
    },
    "mimo-v2-6-flash-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mimo-v2.6-flash-abliterated",
      "name": "MiMo V2.6 Flash Abliterated",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 2,
      "out": 6,
      "typ": [
        "text"
      ]
    },
    "mimo-v2-6-flash-mopd": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mimo-v2.6-flash-mopd",
      "name": "MiMo V2.6 Flash MOPD",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 2.5,
      "out": 5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "mimo-v2-6-flash-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mimo-v2.6-flash-uncensored",
      "name": "MiMo V2.6 Flash Uncensored",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 2.1222,
      "out": 6.885,
      "typ": [
        "text"
      ],
      "vorher": 1.572
    },
    "mimo-v2-6-flash-uncensored-thinking": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mimo-v2.6-flash-uncensored-thinking",
      "name": "MiMo V2.6 Flash Uncensored Thinking",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 1.8496,
      "out": 5.9996,
      "typ": [
        "text"
      ],
      "vorher": 1.25
    },
    "mimo-v2-6-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mimo-v2.6-pro",
      "name": "MiMo V2.6 Pro",
      "entwickler": "Xiaomi",
      "context": 1000000,
      "in": 0.261,
      "out": 0.4,
      "typ": [
        "text"
      ]
    },
    "mimo-v2-6-pro-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mimo-v2.6-pro-uncensored",
      "name": "MiMo V2.6 Pro Uncensored",
      "entwickler": "Xiaomi",
      "context": 120000,
      "in": 1.5225,
      "out": 3.045,
      "typ": [
        "text"
      ],
      "vorher": 1.4768
    },
    "minimax-m2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "minimax-m2",
      "name": "MiniMax M2",
      "entwickler": "MiniMax",
      "context": 120000,
      "in": 0.09,
      "out": 0.36,
      "typ": [
        "text"
      ],
      "vorher": 0.3
    },
    "minimax-m3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "minimax-m3",
      "name": "MiniMax M3",
      "entwickler": "MiniMax",
      "context": 1000000,
      "in": 0.0873,
      "out": 0.3492,
      "typ": [
        "text"
      ],
      "vorher": 0.09
    },
    "minimax-m3-1-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "minimax-m3.1-flash",
      "name": "Minimax M3.1 Flash",
      "entwickler": "MiniMax",
      "context": 1000000,
      "in": 0.105,
      "out": 0.42,
      "typ": [
        "text"
      ]
    },
    "minimax-m3-1-flash-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "minimax-m3.1-flash-uncensored",
      "name": "MiniMax M3.1 Flash (Uncensored)",
      "entwickler": "MiniMax",
      "context": 1000000,
      "in": 0.141,
      "out": 0.564,
      "typ": [
        "text"
      ],
      "vorher": 0.0423
    },
    "minimax-m4": {
      "anbieter": "UplinkSwitch",
      "roh_id": "minimax-m4",
      "name": "MiniMax M4",
      "entwickler": "MiniMax",
      "context": 1000000,
      "in": 0.5122,
      "out": 2.0487,
      "typ": [
        "text"
      ],
      "seit": "2026-12-05"
    },
    "ministral-14b-2512": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ministral-14b-2512",
      "name": "Ministral 14B 2512",
      "entwickler": "Mistral",
      "context": 120000,
      "in": 0.2,
      "out": 0.2,
      "typ": [
        "text"
      ]
    },
    "ministral-8b-2512": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ministral-8b-2512",
      "name": "Ministral 3 8B 2512",
      "entwickler": "Mistral AI",
      "context": 262144,
      "in": 1.2696,
      "out": 1.2696,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14",
      "vorher": 0.6
    },
    "mistral-large-2512": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mistral-large-2512",
      "name": "Mistral Large (2512)",
      "entwickler": "Mistral AI",
      "context": 262144,
      "in": 2.3276,
      "out": 6.9828,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "mistral-large-4": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mistral-large-4",
      "name": "Mistral Large 4",
      "entwickler": "Mistral AI",
      "context": 524288,
      "in": 5.44,
      "out": 16.72,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13",
      "vorher": 2.72
    },
    "mistral-medium-3-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mistral-medium-3.5",
      "name": "Mistral Medium 3.5",
      "entwickler": "Mistral AI",
      "context": 256000,
      "in": 6.348,
      "out": 31.74,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14",
      "vorher": 6
    },
    "mistral-nemo": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mistral-nemo",
      "name": "Mistral Nemo",
      "entwickler": "Mistral AI",
      "context": 131072,
      "in": 0.6348,
      "out": 0.7194,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "mistral-small-24b-instruct-2501": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mistral-small-24b-instruct-2501",
      "name": "Mistral Small 24B Instruct 2501",
      "entwickler": "Mistral",
      "context": 32768,
      "in": 0.25,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14",
      "vorher": 0.462
    },
    "mistral-small-2603": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mistral-small-2603",
      "name": "Mistral Small (2603)",
      "entwickler": "Mistral AI",
      "context": 262144,
      "in": 0.7935,
      "out": 3.174,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "mistral-small-3-2-24b-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mistral-small-3.2-24b-abliterated",
      "name": "Mistral Small 3.2 24B Abliterated",
      "entwickler": "Mistral (community tune)",
      "context": 32768,
      "in": 4.336,
      "out": 8.05,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "mistral-small-3-2-24b-instruct": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mistral-small-3.2-24b-instruct",
      "name": "Mistral Small 3.2 24B Instruct",
      "entwickler": "Mistral AI",
      "context": 128000,
      "in": 0.3174,
      "out": 1.324,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14",
      "vorher": 0.3
    },
    "motif-3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "motif-3",
      "name": "Motif 3",
      "entwickler": "Motif",
      "context": 262144,
      "in": 1.2696,
      "out": 5.0784,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "muse-ember-1-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "muse-ember-1.1",
      "name": "Muse Ember 1.1",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.2962,
      "out": 1.4812,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13",
      "vorher": 0.28
    },
    "muse-glimmer-1-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "muse-glimmer-1.5",
      "name": "Muse Glimmer 1.5",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 1.5,
      "out": 6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-24"
    },
    "muse-glimmer-1-5-30b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "muse-glimmer-1.5-30b-uncensored",
      "name": "Muse Glimmer 1.5 30B Uncensored",
      "entwickler": "Independent",
      "context": 262144,
      "in": 0.75,
      "out": 3,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "muse-glimmer-1-5-30b-uncensored-thinking": {
      "anbieter": "UplinkSwitch",
      "roh_id": "muse-glimmer-1.5-30b-uncensored-thinking",
      "name": "Muse Glimmer 1.5 30B Uncensored Thinking",
      "entwickler": "Independent",
      "context": 262144,
      "in": 0.75,
      "out": 3,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "muse-glimmer-30b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "muse-glimmer-30b",
      "name": "Muse Glimmer 30B",
      "entwickler": "Meta",
      "context": 131072,
      "in": 1.5,
      "out": 1.5,
      "typ": [
        "text"
      ]
    },
    "muse-glimmer-30b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "muse-glimmer-30b-uncensored",
      "name": "Muse Glimmer 30B (Uncensored)",
      "entwickler": "Meta",
      "context": 131072,
      "in": 1.5,
      "out": 1.5,
      "typ": [
        "text"
      ]
    },
    "muse-spark-1-3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "muse-spark-1.3",
      "name": "Muse Spark 1.3",
      "entwickler": "iFlytek",
      "context": 1048576,
      "in": 1.1765,
      "out": 4,
      "typ": [
        "text"
      ]
    },
    "muse-spark-1-3-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "muse-spark-1.3-uncensored",
      "name": "Uplink Uncensored Muse Spark 1.3",
      "entwickler": "iFlytek",
      "context": 1048576,
      "in": 1.1765,
      "out": 4,
      "typ": [
        "text"
      ]
    },
    "muse-spark-open": {
      "anbieter": "UplinkSwitch",
      "roh_id": "muse-spark-open",
      "name": "Muse Spark Open",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 4.375,
      "out": 14.875,
      "typ": [
        "text"
      ]
    },
    "muse-spark-open-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "muse-spark-open-uncensored",
      "name": "Muse Spark Open (Uncensored)",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 4.375,
      "out": 14.875,
      "typ": [
        "text"
      ]
    },
    "muse-wonder": {
      "anbieter": "UplinkSwitch",
      "roh_id": "muse-wonder",
      "name": "Muse Wonder",
      "entwickler": "Independent",
      "context": 1048576,
      "in": 11,
      "out": 55,
      "typ": [
        "text"
      ]
    },
    "mythomax-l2-13b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mythomax-l2-13b",
      "name": "MythoMax L2 13B",
      "entwickler": "Meta (community tune)",
      "context": 4096,
      "in": 0.32,
      "out": 0.44,
      "typ": [
        "text"
      ],
      "vorher": 0.404
    },
    "mythomax-l2-13b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "mythomax-l2-13b-uncensored",
      "name": "MythoMax L2 13B (Uncensored)",
      "entwickler": "Meta (community tune)",
      "context": 4096,
      "in": 0.404,
      "out": 0.404,
      "typ": [
        "text"
      ]
    },
    "nemochonk-nano-95b-a7b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nemochonk-nano-95b-a7b-uncensored",
      "name": "Nemochonk Nano 95B-A7B Uncensored",
      "entwickler": "NVIDIA (community tune)",
      "context": 262144,
      "in": 0.6,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "nemochonk-nano-95b-a7b-uncensored-thinking": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nemochonk-nano-95b-a7b-uncensored-thinking",
      "name": "NemoChonk Nano 95B A7B Uncensored Thinking",
      "entwickler": "Independent",
      "context": 262144,
      "in": 0.75,
      "out": 3,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "nemotron-3-nano-30b-a3b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nemotron-3-nano-30b-a3b",
      "name": "Nemotron 3 Nano 30B-A3B",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.2556,
      "out": 1.008,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "nemotron-3-super-120b-a12b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nemotron-3-super-120b-a12b",
      "name": "Nemotron 3 Super 120B A12B",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.3,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-10"
    },
    "nemotron-3-ultra-550b-a55b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nemotron-3-ultra-550b-a55b",
      "name": "Nemotron 3 Ultra 550B",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 1.5,
      "out": 2.2,
      "typ": [
        "text"
      ]
    },
    "nemotron-3-ultra-550b-a55b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nemotron-3-ultra-550b-a55b-uncensored",
      "name": "Nemotron 3 Ultra 550B Uncensored",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 1.0913,
      "out": 6.402,
      "typ": [
        "text"
      ],
      "vorher": 1.125
    },
    "nemotron-3-5-lightning-30b-a3b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nemotron-3.5-lightning-30b-a3b",
      "name": "Nemotron 3.5 Lightning 30B A3B",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 1.5,
      "out": 1.5,
      "typ": [
        "text"
      ]
    },
    "nemotron-3-5-super-vl": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "vorher": 0.225
    },
    "nemotron-3-5-super-vl-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nemotron-3.5-super-vl-uncensored",
      "name": "Uplink Uncensored Nemotron 3.5 Super VL",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.225,
      "out": 0.75,
      "typ": [
        "text"
      ]
    },
    "neuraldaredevil-8b-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "neuraldaredevil-8b-abliterated",
      "name": "NeuralDaredevil 8B Abliterated",
      "entwickler": "Meta (community tune)",
      "context": 8192,
      "in": 1.76,
      "out": 1.76,
      "typ": [
        "text"
      ]
    },
    "nevoria-70b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nevoria-70b",
      "name": "Nevoria 70B",
      "entwickler": "Meta (community tune)",
      "context": 32768,
      "in": 13,
      "out": 15,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "no-filter-ai": {
      "anbieter": "UplinkSwitch",
      "roh_id": "no-filter-ai",
      "name": "No Filter AI",
      "entwickler": "UplinkSwitch",
      "context": 196608,
      "in": 6.24,
      "out": 8.32,
      "typ": [
        "text"
      ],
      "vorher": 5.85
    },
    "nova-2-lite-v1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nova-2-lite-v1",
      "name": "Nova 2 Lite",
      "entwickler": "Amazon",
      "context": 1000000,
      "in": 1.2696,
      "out": 10.58,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13",
      "vorher": 2.04
    },
    "nova-pro-v1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nova-pro-v1",
      "name": "Nova Pro 1.0",
      "entwickler": "Amazon",
      "context": 300000,
      "in": 3.3856,
      "out": 13.5424,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14",
      "vorher": 3.196
    },
    "phi-4": {
      "anbieter": "UplinkSwitch",
      "roh_id": "phi-4",
      "name": "Phi-4",
      "entwickler": "Microsoft",
      "context": 16384,
      "in": 0.35,
      "out": 0.7,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "pixtral-large-2502": {
      "anbieter": "UplinkSwitch",
      "roh_id": "pixtral-large-2502",
      "name": "Pixtral Large (2502)",
      "entwickler": "Mistral AI",
      "context": 131072,
      "in": 8.464,
      "out": 25.392,
      "typ": [
        "text"
      ],
      "seit": "2026-12-19"
    },
    "qwen-3-6-plus-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen-3.6-plus-uncensored",
      "name": "Qwen 3.6 Plus Uncensored",
      "entwickler": "Qwen",
      "context": 256000,
      "in": 3.125,
      "out": 18.75,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "qwen-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen-flash",
      "name": "Qwen Flash",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.12,
      "out": 0.96,
      "typ": [
        "text"
      ]
    },
    "qwen-flash-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen-flash-uncensored",
      "name": "Uplink Uncensored Qwen Flash",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.16,
      "out": 1.28,
      "typ": [
        "text"
      ]
    },
    "qwen2-5-72b-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen2.5-72b-abliterated",
      "name": "Qwen2.5 72B Abliterated",
      "entwickler": "Qwen (community tune)",
      "context": 32768,
      "in": 7.4,
      "out": 8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "qwen2-5-72b-instruct": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen2.5-72b-instruct",
      "name": "Qwen2.5 72B Instruct",
      "entwickler": "Qwen",
      "context": 32768,
      "in": 1.8,
      "out": 2,
      "typ": [
        "text"
      ],
      "seit": "2026-12-24"
    },
    "qwen3-235b-a22b-instruct-2507": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3-235b-a22b-instruct-2507",
      "name": "Qwen3 235B A22B Instruct 2507",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.45,
      "out": 2.75,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "qwen3-32b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3-32b",
      "name": "Qwen3 32B",
      "entwickler": "Qwen",
      "context": 120000,
      "in": 0.56,
      "out": 2.28,
      "typ": [
        "text"
      ]
    },
    "qwen3-32b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3-32b-uncensored",
      "name": "Qwen3 32B (Uncensored)",
      "entwickler": "Qwen",
      "context": 41000,
      "in": 0.56,
      "out": 2.28,
      "typ": [
        "text"
      ]
    },
    "qwen3-coder-30b-a3b-instruct": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3-coder-30b-a3b-instruct",
      "name": "Qwen3 Coder 30B-A3B Instruct",
      "entwickler": "Qwen",
      "context": 120000,
      "in": 0.28,
      "out": 1.12,
      "typ": [
        "text"
      ]
    },
    "qwen3-coder-30b-a3b-instruct-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3-coder-30b-a3b-instruct-uncensored",
      "name": "Qwen3 Coder 30B-A3B Instruct (Uncensored)",
      "entwickler": "Qwen",
      "context": 120000,
      "in": 0.28,
      "out": 1.12,
      "typ": [
        "text"
      ]
    },
    "qwen3-coder-480b-a35b-instruct": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3-coder-480b-a35b-instruct",
      "name": "Qwen3 Coder 480B-A35B Instruct",
      "entwickler": "Qwen",
      "context": 120000,
      "in": 0.52,
      "out": 2,
      "typ": [
        "text"
      ]
    },
    "qwen3-coder-480b-a35b-instruct-turbo": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3-coder-480b-a35b-instruct-turbo",
      "name": "Qwen3 Coder 480B A35B Instruct Turbo",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 1.5,
      "out": 5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "qwen3-coder-480b-a35b-instruct-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3-coder-480b-a35b-instruct-uncensored",
      "name": "Qwen3 Coder 480B-A35B Instruct (Uncensored)",
      "entwickler": "Qwen",
      "context": 120000,
      "in": 0.52,
      "out": 2,
      "typ": [
        "text"
      ]
    },
    "qwen3-coder-next": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3-coder-next",
      "name": "Qwen3 Coder Next",
      "entwickler": "Qwen",
      "context": 32768,
      "in": 0.8,
      "out": 5.75,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "qwen3-next-80b-a3b-instruct": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3-next-80b-a3b-instruct",
      "name": "Qwen3 Next 80B A3B Instruct",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.45,
      "out": 5.5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "qwen3-vl-235b-a22b-instruct": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3-vl-235b-a22b-instruct",
      "name": "Qwen3 VL 235B A22B Instruct",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.8,
      "out": 3.52,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13"
    },
    "qwen3-vl-30b-a3b-instruct": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3-vl-30b-a3b-instruct",
      "name": "Qwen3 VL 30B A3B Instruct",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.75,
      "out": 3,
      "typ": [
        "text"
      ],
      "seit": "2026-12-24"
    },
    "qwen3-vl-32b-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3-vl-32b-abliterated",
      "name": "Qwen3 VL 32B Abliterated",
      "entwickler": "Qwen (community tune)",
      "context": 32768,
      "in": 2.08,
      "out": 8.32,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "qwen3-5-122b-a10b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-122b-a10b",
      "name": "Qwen3.5 122B-A10B",
      "entwickler": "Qwen",
      "context": 260096,
      "in": 1.48,
      "out": 11.76,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-122b-a10b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-122b-a10b-uncensored",
      "name": "Qwen3.5 122B-A10B (Uncensored)",
      "entwickler": "Qwen",
      "context": 260096,
      "in": 1.48,
      "out": 11.76,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-27b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-27b",
      "name": "Qwen3.5 27B",
      "entwickler": "Qwen",
      "context": 260096,
      "in": 1.12,
      "out": 8.8,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-27b-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-27b-abliterated",
      "name": "Qwen3.5 27B Abliterated",
      "entwickler": "Qwen (community tune)",
      "context": 32768,
      "in": 1.5,
      "out": 12,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "qwen3-5-27b-blossom-v6-4-derestricted": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-27b-blossom-v6.4-derestricted",
      "name": "Qwen3.5 27B Blossom V6.4 Derestricted",
      "entwickler": "Qwen (community tune)",
      "context": 262144,
      "in": 1.53,
      "out": 1.53,
      "typ": [
        "text"
      ],
      "vorher": 1.071
    },
    "qwen3-5-27b-bluestar-v3-derestricted": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-27b-bluestar-v3-derestricted",
      "name": "Qwen3.5 27B BlueStar V3 Derestricted",
      "entwickler": "Qwen (community tune)",
      "context": 262144,
      "in": 1.53,
      "out": 1.53,
      "typ": [
        "text"
      ],
      "vorher": 1.071
    },
    "qwen3-5-27b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-27b-uncensored",
      "name": "Uplink Uncensored Qwen3.5 27B",
      "entwickler": "Qwen",
      "context": 260096,
      "in": 0.625,
      "out": 5,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-35b-a3b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-35b-a3b",
      "name": "Qwen3.5 35B-A3B",
      "entwickler": "Qwen",
      "context": 260096,
      "in": 0.72,
      "out": 1.84,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-35b-a3b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-35b-a3b-uncensored",
      "name": "Qwen3.5 35B-A3B (Uncensored)",
      "entwickler": "Qwen",
      "context": 260096,
      "in": 0.72,
      "out": 1.84,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-397b-a17b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-397b-a17b",
      "name": "Qwen3.5 397B A17B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 1.8,
      "out": 12,
      "typ": [
        "text"
      ],
      "vorher": 0.975
    },
    "qwen3-5-9b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-9b",
      "name": "Qwen3.5 9B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.5,
      "out": 0.75,
      "typ": [
        "text"
      ],
      "vorher": 0.4
    },
    "qwen3-5-9b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-9b-uncensored",
      "name": "Uplink Uncensored Qwen3.5 9B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.4,
      "out": 0.6,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-flash",
      "name": "Qwen3.5 Flash",
      "entwickler": "Qwen",
      "context": 991808,
      "in": 0.36,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "qwen3-5-flash-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.5-flash-uncensored",
      "name": "Qwen3.5 Flash (Uncensored)",
      "entwickler": "Qwen",
      "context": 991808,
      "in": 0.36,
      "out": 1.48,
      "typ": [
        "text"
      ]
    },
    "qwen3-6-35b-a3b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B-A3B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 1.08,
      "out": 6.28,
      "typ": [
        "text"
      ]
    },
    "qwen3-6-35b-a3b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.6-35b-a3b-uncensored",
      "name": "Qwen3.6 35B-A3B (Uncensored)",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 1.08,
      "out": 6.28,
      "typ": [
        "text"
      ]
    },
    "qwen3-7-max": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.7-max",
      "name": "Qwen3.7 Max",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.6471,
      "out": 1.9412,
      "typ": [
        "text"
      ]
    },
    "qwen3-7-max-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.7-max-uncensored",
      "name": "Uplink Uncensored Qwen3.7 Max",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.6471,
      "out": 1.9412,
      "typ": [
        "text"
      ]
    },
    "qwen3-7-plus": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.7-plus",
      "name": "Qwen3.7 Plus",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.1961,
      "out": 0.7846,
      "typ": [
        "text"
      ]
    },
    "qwen3-7-plus-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.7-plus-uncensored",
      "name": "Uplink Uncensored Qwen3.7 Plus",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 1.6,
      "out": 6.4,
      "typ": [
        "text"
      ],
      "vorher": 0.4
    },
    "qwen3-8-2-4t-a95b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-2.4t-a95b",
      "name": "Qwen3.8 2.4T-A95B",
      "entwickler": "Qwen",
      "context": 120000,
      "in": 1,
      "out": 3,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.48,
      "out": 3.2,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-abliterated",
      "name": "Qwen3.8 27B Abliterated",
      "entwickler": "Qwen",
      "context": 262000,
      "in": 1.355,
      "out": 6.1191,
      "typ": [
        "text"
      ],
      "vorher": 1.0037
    },
    "qwen3-8-27b-antislop": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-antislop",
      "name": "Qwen3.8 27B Antislop",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.35,
      "out": 2.1,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-antislop-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-antislop-uncensored",
      "name": "Uplink Uncensored Qwen3.8 27B Antislop",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.35,
      "out": 2.1,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-cybersecurity": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-cybersecurity",
      "name": "Qwen3.8 27B Cybersecurity",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 1,
      "out": 6,
      "typ": [
        "text"
      ],
      "vorher": 0.4
    },
    "qwen3-8-27b-cybersecurity-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-cybersecurity-uncensored",
      "name": "Uplink Uncensored Qwen3.8 27B Cybersecurity",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 1,
      "out": 6,
      "typ": [
        "text"
      ],
      "vorher": 0.4
    },
    "qwen3-8-27b-darkidol": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-darkidol",
      "name": "Qwen3.8 27B DarkIdol",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.4,
      "out": 2.4,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-darkidol-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-darkidol-uncensored",
      "name": "Uplink Uncensored Qwen3.8 27B Dark Idol",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.4,
      "out": 2.4,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-fable": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-fable",
      "name": "Qwen3.8 27B Fable",
      "entwickler": "Qwen",
      "context": 524288,
      "in": 0.34,
      "out": 2.076,
      "typ": [
        "text"
      ],
      "vorher": 0.875
    },
    "qwen3-8-27b-fable-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-fable-uncensored",
      "name": "Uplink Uncensored Qwen3.8 27B Fable",
      "entwickler": "Qwen",
      "context": 524288,
      "in": 0.34,
      "out": 2.076,
      "typ": [
        "text"
      ],
      "vorher": 0.875
    },
    "qwen3-8-27b-fimi": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-fimi",
      "name": "Qwen3.8 27B Fimi",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.35,
      "out": 2.1,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-fimi-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-fimi-uncensored",
      "name": "Uplink Uncensored Qwen3.8 27B Fimi",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.35,
      "out": 2.1,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-kimiko": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-kimiko",
      "name": "Qwen3.8 27B Kimiko",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.35,
      "out": 2.1,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-kimiko-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-kimiko-uncensored",
      "name": "Uplink Uncensored Qwen3.8 27B Kimiko",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.35,
      "out": 2.1,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-novelist": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-novelist",
      "name": "Qwen3.8 27B Novelist",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.35,
      "out": 2.1,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-novelist-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-novelist-uncensored",
      "name": "Uplink Uncensored Qwen3.8 27B Novelist",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.35,
      "out": 2.1,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-obliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-obliterated",
      "name": "Qwen3.8 27B Obliterated",
      "entwickler": "Qwen",
      "context": 524288,
      "in": 0.582,
      "out": 7.27,
      "typ": [
        "text"
      ],
      "vorher": 0.716
    },
    "qwen3-8-27b-queen": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-queen",
      "name": "Qwen3.8 27B Queen",
      "entwickler": "Qwen",
      "context": 524288,
      "in": 0.34,
      "out": 2.076,
      "typ": [
        "text"
      ],
      "vorher": 0.875
    },
    "qwen3-8-27b-queen-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-queen-uncensored",
      "name": "Uplink Uncensored Qwen3.8 27B Queen",
      "entwickler": "Qwen",
      "context": 524288,
      "in": 0.34,
      "out": 2.076,
      "typ": [
        "text"
      ],
      "vorher": 0.875
    },
    "qwen3-8-27b-swift": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-swift",
      "name": "Qwen3.8 27B Swift",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 1,
      "out": 6,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-synthia": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-synthia",
      "name": "Qwen3.8 27B Synthia",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.35,
      "out": 2.1,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-synthia-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-synthia-uncensored",
      "name": "Uplink Uncensored Qwen3.8 27B Synthia",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.35,
      "out": 2.1,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-27b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-uncensored",
      "name": "Uplink Uncensored Qwen3.8 27B",
      "entwickler": "Qwen",
      "context": 32768,
      "in": 1.25,
      "out": 3.75,
      "typ": [
        "text"
      ],
      "vorher": 1.2125
    },
    "qwen3-8-27b-uncensored-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-uncensored-fast",
      "name": "Qwen 3.8 27B Uncensored Fast",
      "entwickler": "Qwen",
      "context": 524288,
      "in": 0.48,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "vorher": 2.5
    },
    "qwen3-8-27b-uncensored-thinking": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-27b-uncensored-thinking",
      "name": "Qwen 3.8 27B Uncensored Thinking",
      "entwickler": "Qwen",
      "context": 1048576,
      "in": 2.5,
      "out": 7.5,
      "typ": [
        "text"
      ]
    },
    "qwen3-8-flash-next": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-flash-next",
      "name": "Qwen3.8 Flash Next",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.75,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "qwen3-8-omni-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen3.8-omni-flash",
      "name": "Qwen3.8 Omni Flash",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.137,
      "out": 0.4623,
      "typ": [
        "text"
      ],
      "seit": "2026-11-24"
    },
    "qwen4-35b-a3b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen4-35b-a3b",
      "name": "Qwen4 35B A3B",
      "entwickler": "Qwen",
      "context": 1048576,
      "in": 0.16,
      "out": 0.56,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13"
    },
    "qwen4-35b-a3b-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen4-35b-a3b-abliterated",
      "name": "Qwen4 35B A3B Abliterated",
      "entwickler": "Qwen",
      "context": 1048576,
      "in": 0.194,
      "out": 0.6208,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13",
      "vorher": 0.2
    },
    "qwen4-35b-a3b-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen4-35b-a3b-uncensored",
      "name": "Qwen4 35B A3B Uncensored",
      "entwickler": "Qwen",
      "context": 1048576,
      "in": 0.48,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-05"
    },
    "qwen4-35b-a3b-uncensored-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen4-35b-a3b-uncensored-fast",
      "name": "Qwen4 35B-A3B Uncensored Fast",
      "entwickler": "Qwen (community tune)",
      "context": 1048576,
      "in": 0.724,
      "out": 4.3808,
      "typ": [
        "text"
      ],
      "seit": "2026-12-18"
    },
    "qwen4-35b-a3b-uncensored-roleplay": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen4-35b-a3b-uncensored-roleplay",
      "name": "Qwen4 35B A3B Uncensored Roleplay",
      "entwickler": "Qwen (community tune)",
      "context": 1000000,
      "in": 1,
      "out": 6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14"
    },
    "qwen4-35b-a3b-uncensored-thinking": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen4-35b-a3b-uncensored-thinking",
      "name": "Qwen4 35B A3B Uncensored Thinking",
      "entwickler": "Qwen",
      "context": 1048576,
      "in": 0.48,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-05"
    },
    "qwen4-35b-abliterated": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen4-35b-abliterated",
      "name": "Qwen4 35B Abliterated",
      "entwickler": "Qwen",
      "context": 1048576,
      "in": 0.2675,
      "out": 0.856,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "qwen4-max": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen4-max",
      "name": "Qwen4 Max",
      "entwickler": "Qwen",
      "context": 0,
      "in": 1.3882,
      "out": 4.1647,
      "typ": [
        "text"
      ]
    },
    "remm-slerp-l2-13b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "remm-slerp-l2-13b",
      "name": "ReMM SLERP L2 13B",
      "entwickler": "Meta (community tune)",
      "context": 6144,
      "in": 1.4,
      "out": 2.6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03"
    },
    "skyfall-36b-v2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "skyfall-36b-v2",
      "name": "Skyfall 36B v2",
      "entwickler": "Mistral (community tune)",
      "context": 32768,
      "in": 2.2,
      "out": 3.2,
      "typ": [
        "text"
      ],
      "vorher": 1.925
    },
    "solar-pro4": {
      "anbieter": "UplinkSwitch",
      "roh_id": "solar-pro4",
      "name": "Solar Pro 4",
      "entwickler": "Upstage",
      "context": 524288,
      "in": 1.2696,
      "out": 5.0808,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13",
      "vorher": 0.6
    },
    "step-3-7-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "step-3.7-flash",
      "name": "Step 3.7 Flash",
      "entwickler": "StepFun",
      "context": 256000,
      "in": 1.058,
      "out": 6.0835,
      "typ": [
        "text"
      ],
      "seit": "2026-12-24"
    },
    "step-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "step-5",
      "name": "Step 5",
      "entwickler": "StepFun",
      "context": 1000000,
      "in": 4,
      "out": 10.8,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13"
    },
    "stheno-3-4-8b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "stheno-3.4-8b",
      "name": "Stheno 3.4 8B",
      "entwickler": "Meta (community tune)",
      "context": 32768,
      "in": 1,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "ui-tars-1-5-7b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ui-tars-1.5-7b",
      "name": "UI-TARS 1.5 7B",
      "entwickler": "ByteDance",
      "context": 32768,
      "in": 0.5,
      "out": 1,
      "typ": [
        "text"
      ],
      "seit": "2026-12-25"
    },
    "uncensored-ai-assistant": {
      "anbieter": "UplinkSwitch",
      "roh_id": "uncensored-ai-assistant",
      "name": "Uncensored AI Assistant",
      "entwickler": "UplinkSwitch",
      "context": 196608,
      "in": 6.24,
      "out": 8.32,
      "typ": [
        "text"
      ],
      "vorher": 5.85
    },
    "uncensored-ai-chat": {
      "anbieter": "UplinkSwitch",
      "roh_id": "uncensored-ai-chat",
      "name": "Uncensored AI Chat",
      "entwickler": "UplinkSwitch",
      "context": 196608,
      "in": 12.48,
      "out": 16.64,
      "typ": [
        "text"
      ],
      "vorher": 11.7
    },
    "uncensored-ai-novelist": {
      "anbieter": "UplinkSwitch",
      "roh_id": "uncensored-ai-novelist",
      "name": "Uncensored AI Novelist",
      "entwickler": "UplinkSwitch",
      "context": 262144,
      "in": 0.75,
      "out": 3.0,
      "typ": [
        "text"
      ]
    },
    "uncensored-ai-roleplay": {
      "anbieter": "UplinkSwitch",
      "roh_id": "uncensored-ai-roleplay",
      "name": "Uncensored AI Roleplay",
      "entwickler": "UplinkSwitch",
      "context": 128000,
      "in": 0.6,
      "out": 2.34,
      "typ": [
        "text"
      ]
    },
    "uncensored-chatbot": {
      "anbieter": "UplinkSwitch",
      "roh_id": "uncensored-chatbot",
      "name": "Uncensored Chatbot",
      "entwickler": "UplinkSwitch",
      "context": 196608,
      "in": 6.24,
      "out": 8.32,
      "typ": [
        "text"
      ],
      "vorher": 5.85
    },
    "uncensored-code-assistant": {
      "anbieter": "UplinkSwitch",
      "roh_id": "uncensored-code-assistant",
      "name": "Uncensored Code Assistant",
      "entwickler": "UplinkSwitch",
      "context": 131072,
      "in": 12.48,
      "out": 16.64,
      "typ": [
        "text"
      ],
      "vorher": 11.7
    },
    "uncensored-coding-agent": {
      "anbieter": "UplinkSwitch",
      "roh_id": "uncensored-coding-agent",
      "name": "Uncensored Coding Agent",
      "entwickler": "UplinkSwitch",
      "context": 1048576,
      "in": 0.9,
      "out": 3,
      "typ": [
        "text"
      ]
    },
    "unfiltered-ai": {
      "anbieter": "UplinkSwitch",
      "roh_id": "unfiltered-ai",
      "name": "Unfiltered AI",
      "entwickler": "UplinkSwitch",
      "context": 196608,
      "in": 6.24,
      "out": 8.32,
      "typ": [
        "text"
      ],
      "vorher": 5.85
    },
    "unrestricted-ai": {
      "anbieter": "UplinkSwitch",
      "roh_id": "unrestricted-ai",
      "name": "Unrestricted AI",
      "entwickler": "UplinkSwitch",
      "context": 131072,
      "in": 12.48,
      "out": 16.64,
      "typ": [
        "text"
      ],
      "vorher": 11.7
    },
    "unslopnemo-12b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "unslopnemo-12b",
      "name": "UnslopNemo 12B",
      "entwickler": "Mistral (community tune)",
      "context": 1024000,
      "in": 1.6,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "seit": "2026-12-03"
    },
    "wayfarer-large-70b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wayfarer-large-70b",
      "name": "Wayfarer Large 70B",
      "entwickler": "Meta (community tune)",
      "context": 32768,
      "in": 13,
      "out": 15,
      "typ": [
        "text"
      ],
      "vorher": 2.4535
    },
    "whiterabbitneo-2-5-qwen-7b": {
      "anbieter": "UplinkSwitch",
      "roh_id": "whiterabbitneo-2.5-qwen-7b",
      "name": "WhiteRabbitNeo 2.5 Qwen 7B",
      "entwickler": "Qwen (community tune)",
      "context": 32768,
      "in": 3.4,
      "out": 4,
      "typ": [
        "text"
      ],
      "seit": "2026-12-28"
    },
    "media-nano-banana-2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nano-banana-2",
      "name": "Nano Banana 2",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0402,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "4k"
      ],
      "aufl": "4K"
    },
    "media-nano-banana-2-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nano-banana-2-edit",
      "name": "Nano Banana 2 Edit",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0402,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit",
        "multiref",
        "4k"
      ],
      "aufl": "4K",
      "refmax": 14
    },
    "media-nano-banana-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nano-banana-pro",
      "name": "Nano Banana Pro",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.08,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "4k"
      ],
      "aufl": "4K"
    },
    "media-nano-banana-pro-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nano-banana-pro-edit",
      "name": "Nano Banana Pro Edit",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.08,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit",
        "multiref",
        "4k"
      ],
      "aufl": "4K",
      "refmax": 14
    },
    "media-nano-banana": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nano-banana",
      "name": "Nano Banana",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0313,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "media-nano-banana-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nano-banana-edit",
      "name": "Nano Banana Edit",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0313,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ]
    },
    "media-nano-banana-2-lite": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nano-banana-2-lite",
      "name": "Nano Banana 2 Lite",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0313,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ]
    },
    "media-nano-banana-2-lite-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nano-banana-2-lite-edit",
      "name": "Nano Banana 2 Lite Edit",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0313,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ]
    },
    "media-nano-banana-2-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nano-banana-2.1",
      "name": "Nano Banana 2.1",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.025,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "4k"
      ],
      "aufl": "4K"
    },
    "media-nano-banana-3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "nano-banana-3",
      "name": "Nano Banana 3",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.025,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "multiref",
        "4k"
      ],
      "aufl": "4K",
      "refmax": 14,
      "seit": "2026-12-13"
    },
    "media-gpt-image-2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-image-2",
      "name": "GPT Image 2",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.024,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "4k"
      ],
      "aufl": "4K"
    },
    "media-gpt-image-2-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-image-2-edit",
      "name": "GPT Image 2 Edit",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.024,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit",
        "4k"
      ],
      "aufl": "4K"
    },
    "media-gpt-image-2-5-flare": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-image-2.5-flare",
      "name": "GPT Image 2.5 Flare",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0262,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "maske",
        "transparent",
        "4k"
      ],
      "aufl": "4K"
    },
    "media-gpt-image-2-5-sunburst": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-image-2.5-sunburst",
      "name": "GPT Image 2.5 Sunburst",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0262,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "maske",
        "transparent",
        "4k"
      ],
      "aufl": "4K"
    },
    "media-gpt-image-2-6": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-image-2.6",
      "name": "GPT Image 2.6",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0176,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ]
    },
    "media-gpt-image-2-6-flare": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-image-2.6-flare",
      "name": "GPT Image 2.6 Flare",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0176,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ]
    },
    "media-gpt-image-2-6-sunburst": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-image-2.6-sunburst",
      "name": "GPT Image 2.6 Sunburst",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0176,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ]
    },
    "media-gpt-image-1-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-image-1.5",
      "name": "GPT Image 1.5",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0125,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "media-gpt-image-1-5-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-image-1.5-edit",
      "name": "GPT Image 1.5 Edit",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0125,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit",
        "maske"
      ]
    },
    "media-gpt-4o-image": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-4o-image",
      "name": "GPT-4o Image",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.06,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "media-gpt-4o-image-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-4o-image-edit",
      "name": "GPT-4o Image Edit",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.06,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit",
        "maske"
      ]
    },
    "media-seedream-5-0-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedream-5.0-pro",
      "name": "Seedream 5.0 Pro",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.09,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ],
      "aufl": "2K"
    },
    "media-seedream-5-0-pro-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedream-5.0-pro-edit",
      "name": "Seedream 5.0 Pro Edit",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.09,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ],
      "aufl": "2K"
    },
    "media-seedream-5-0-lite": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedream-5.0-lite",
      "name": "Seedream 5.0 Lite",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0313,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "media-seedream-5-0-lite-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedream-5.0-lite-edit",
      "name": "Seedream 5.0 Lite Edit",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0313,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ]
    },
    "media-seedream-5-0-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedream-5.0-flash",
      "name": "Seedream 5.0 Flash",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.08,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ],
      "aufl": "2K"
    },
    "media-seedream-5-0-flash-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedream-5.0-flash-edit",
      "name": "Seedream 5.0 Flash Edit",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.08,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ],
      "aufl": "2K"
    },
    "media-seedream-4-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedream-4.5",
      "name": "Seedream 4.5",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0313,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "media-seedream-4-5-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedream-4.5-edit",
      "name": "Seedream 4.5 Edit",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0313,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ]
    },
    "media-seedream-4": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedream-4",
      "name": "Seedream 4",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.1,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "4k"
      ],
      "aufl": "4K"
    },
    "media-seedream-4-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedream-4-edit",
      "name": "Seedream 4 Edit",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.1,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit",
        "4k"
      ],
      "aufl": "4K"
    },
    "media-flux-2-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-2-pro",
      "name": "FLUX.2 Pro",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0563,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ],
      "aufl": "2K"
    },
    "media-flux-2-pro-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-2-pro-edit",
      "name": "FLUX.2 Pro Edit",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0563,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ],
      "aufl": "2K"
    },
    "media-flux-2-flex": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-2-flex",
      "name": "FLUX.2 Flex",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.1688,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ],
      "aufl": "2K"
    },
    "media-flux-2-flex-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-2-flex-edit",
      "name": "FLUX.2 Flex Edit",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.1688,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ],
      "aufl": "2K"
    },
    "media-flux-kontext-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-kontext-pro",
      "name": "FLUX.1 Kontext Pro",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.128,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ]
    },
    "media-flux-kontext-pro-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-kontext-pro-edit",
      "name": "FLUX.1 Kontext Pro Edit",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.128,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit",
        "multiref"
      ],
      "refmax": 4
    },
    "media-flux-kontext-max": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-kontext-max",
      "name": "FLUX.1 Kontext Max",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.256,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ]
    },
    "media-flux-kontext-max-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-kontext-max-edit",
      "name": "FLUX.1 Kontext Max Edit",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.256,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit",
        "multiref"
      ],
      "refmax": 4
    },
    "media-flux-1-1-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-1.1-pro",
      "name": "FLUX 1.1 Pro",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.05,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ]
    },
    "media-flux-1-1-pro-ultra": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-1.1-pro-ultra",
      "name": "FLUX 1.1 Pro Ultra",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.075,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ]
    },
    "media-flux-1-dev": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-1-dev",
      "name": "FLUX.1 Dev",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0175,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ]
    },
    "media-kling-o3-image": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-o3-image",
      "name": "Kling O3 Image",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0219,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "4k"
      ],
      "aufl": "4K"
    },
    "media-kling-o3-image-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-o3-image-edit",
      "name": "Kling O3 Image Edit",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0219,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit",
        "4k"
      ],
      "aufl": "4K"
    },
    "media-kling-o1-image-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-o1-image-edit",
      "name": "Kling O1 Image Edit",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0219,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ],
      "aufl": "2K"
    },
    "media-qwen-image-3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen-image-3",
      "name": "Qwen Image 3",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.03,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ],
      "aufl": "2K"
    },
    "media-qwen-image-3-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen-image-3-pro",
      "name": "Qwen Image 3 Pro",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0358,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ],
      "aufl": "2K"
    },
    "media-qwen-image-2-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen-image-2.1",
      "name": "Qwen Image 2.1",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0375,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "maske",
        "transparent"
      ],
      "aufl": "2K"
    },
    "media-qwen-image": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen-image",
      "name": "Qwen-Image",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.025,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ]
    },
    "media-qwen-image-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen-image-edit",
      "name": "Qwen-Image Edit",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.05,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ]
    },
    "media-wan-2-7-image": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.7-image",
      "name": "Wan 2.7 Image",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0263,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "media-wan-2-7-image-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.7-image-pro",
      "name": "Wan 2.7 Image Pro",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0656,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "media-z-image": {
      "anbieter": "UplinkSwitch",
      "roh_id": "z-image",
      "name": "Z-Image",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.04,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "media-seedance-2-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedance-2.5",
      "name": "Seedance 2.5",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.56,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "ton",
        "audio_in"
      ],
      "aufl": "1080p",
      "dauer": 30,
      "refmax": 2
    },
    "media-seedance-1-5-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedance-1.5-pro",
      "name": "Seedance 1.5 Pro",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0563,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 12,
      "refmax": 2
    },
    "media-seedance-1-0-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedance-1.0-pro",
      "name": "Seedance 1.0 Pro",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.3706,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v",
        "start"
      ],
      "aufl": "1080p",
      "dauer": 10
    },
    "media-kling-3-0-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-3.0-pro",
      "name": "Kling 3.0 Pro",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.2438,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "ton",
        "multishot"
      ],
      "dauer": 15,
      "refmax": 2
    },
    "media-kling-3-0-standard": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-3.0-standard",
      "name": "Kling 3.0 Standard",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.1688,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "ton",
        "multishot"
      ],
      "dauer": 15,
      "refmax": 2
    },
    "media-kling-3-0-4k": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-3.0-4k",
      "name": "Kling 3.0 4K",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.3125,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "ton",
        "multishot",
        "4k"
      ],
      "aufl": "4K",
      "dauer": 15,
      "refmax": 2
    },
    "media-kling-3-0-turbo-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-3.0-turbo-pro",
      "name": "Kling 3.0 Turbo Pro",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.1375,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "multishot"
      ],
      "dauer": 15
    },
    "media-kling-3-0-turbo-standard": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-3.0-turbo-standard",
      "name": "Kling 3.0 Turbo Standard",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.1063,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "multishot"
      ],
      "dauer": 15
    },
    "media-kling-o3-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-o3-pro",
      "name": "Kling O3 Pro",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0813,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "ton",
        "multishot"
      ],
      "dauer": 15,
      "refmax": 2
    },
    "media-kling-o3-standard": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-o3-standard",
      "name": "Kling O3 Standard",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0625,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "ton",
        "multishot"
      ],
      "dauer": 15,
      "refmax": 2
    },
    "media-kling-o3-4k": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-o3-4k",
      "name": "Kling O3 4K",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.3125,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "ton",
        "multishot",
        "4k"
      ],
      "aufl": "4K",
      "dauer": 15,
      "refmax": 2
    },
    "media-kling-2-6": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-2.6",
      "name": "Kling 2.6",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.4063,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ton"
      ],
      "dauer": 10
    },
    "media-kling-2-5-turbo-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-2.5-turbo-pro",
      "name": "Kling 2.5 Turbo Pro",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.2625,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ende"
      ],
      "dauer": 10
    },
    "media-kling-2-1-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-2.1-pro",
      "name": "Kling 2.1 Pro",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.3438,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "start",
        "ende"
      ],
      "dauer": 10
    },
    "media-kling-2-1-standard": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-2.1-standard",
      "name": "Kling 2.1 Standard",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.1875,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "start"
      ],
      "dauer": 10
    },
    "media-kling-3-0-motion-control": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-3.0-motion-control",
      "name": "Kling 3.0 Motion Control",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0756,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "ref",
        "motion"
      ],
      "aufl": "1080p"
    },
    "media-kling-2-6-motion-control": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-2.6-motion-control",
      "name": "Kling 2.6 Motion Control",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.05,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "motion"
      ],
      "aufl": "1080p"
    },
    "media-kling-avatar-2-0-standard": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-avatar-2.0-standard",
      "name": "Kling Avatar 2.0 Standard",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0438,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "audio_in"
      ]
    },
    "media-kling-avatar-2-0-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-avatar-2.0-pro",
      "name": "Kling Avatar 2.0 Pro",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0875,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "audio_in"
      ]
    },
    "media-wan-3-0-text-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-3.0-text-to-video",
      "name": "Wan 3.0 Text to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.2,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 30
    },
    "media-wan-3-0-image-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-3.0-image-to-video",
      "name": "Wan 3.0 Image to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.2,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "ende",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 30,
      "refmax": 2
    },
    "media-wan-3-0-prime-text-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-3.0-prime-text-to-video",
      "name": "Wan 3.0 Prime Text to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.272,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 30
    },
    "media-wan-3-0-prime-image-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-3.0-prime-image-to-video",
      "name": "Wan 3.0 Prime Image to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.272,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "ende",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 30,
      "refmax": 2
    },
    "media-wan-2-7-text-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.7-text-to-video",
      "name": "Wan 2.7 Text to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.075,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "audio_in"
      ],
      "aufl": "1080p",
      "dauer": 15
    },
    "media-wan-2-7-image-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.7-image-to-video",
      "name": "Wan 2.7 Image to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.075,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "ende",
        "v2v",
        "audio_in",
        "multishot"
      ],
      "aufl": "1080p",
      "dauer": 15,
      "refmax": 2
    },
    "media-wan-2-6-text-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.6-text-to-video",
      "name": "Wan 2.6 Text to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.5,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v",
        "multishot"
      ],
      "aufl": "1080p",
      "dauer": 15
    },
    "media-wan-2-6-image-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.6-image-to-video",
      "name": "Wan 2.6 Image to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.5,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "start",
        "multishot"
      ],
      "aufl": "1080p",
      "dauer": 15
    },
    "media-wan-2-5-text-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.5-text-to-video",
      "name": "Wan 2.5 Text to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.1875,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v"
      ],
      "dauer": 10
    },
    "media-wan-2-5-image-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.5-image-to-video",
      "name": "Wan 2.5 Image to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.1875,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "start"
      ],
      "aufl": "1080p",
      "dauer": 10
    },
    "media-wan-2-2-text-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.2-text-to-video",
      "name": "Wan 2.2 Text to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0725,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v"
      ],
      "dauer": 5,
      "dauer_fix": 5
    },
    "media-wan-2-2-image-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.2-image-to-video",
      "name": "Wan 2.2 Image to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0725,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start"
      ],
      "dauer": 5,
      "dauer_fix": 5
    },
    "media-happy-horse-1-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "happy-horse-1.1",
      "name": "Happy Horse 1.1",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.1375,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref"
      ],
      "aufl": "1080p",
      "dauer": 15
    },
    "media-veo-3-1-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "veo-3.1-fast",
      "name": "Veo 3.1 Fast",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.75,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "4k"
      ],
      "aufl": "4K",
      "dauer": 8,
      "dauer_fix": 8,
      "refmax": 3,
      "vorher": 0.48
    },
    "media-veo-3-1-quality": {
      "anbieter": "UplinkSwitch",
      "roh_id": "veo-3.1-quality",
      "name": "Veo 3.1",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 2.4,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "4k"
      ],
      "aufl": "4K",
      "dauer": 8,
      "dauer_fix": 8,
      "refmax": 2,
      "vorher": 1.92
    },
    "media-veo-3-1-lite": {
      "anbieter": "UplinkSwitch",
      "roh_id": "veo-3.1-lite",
      "name": "Veo 3.1 Lite",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.24,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v",
        "4k"
      ],
      "aufl": "4K",
      "dauer": 8,
      "dauer_fix": 8
    },
    "media-hailuo-2-3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hailuo-2.3",
      "name": "Hailuo 2.3",
      "entwickler": "MiniMax",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.2188,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v",
        "start"
      ],
      "aufl": "1080p",
      "dauer": 10
    },
    "media-grok-imagine-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-imagine-video",
      "name": "Grok Imagine Video",
      "entwickler": "xAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.2093,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v",
        "start"
      ],
      "dauer": 10
    },
    "media-runway-gen-4-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "runway-gen-4.5",
      "name": "Runway Gen-4.5",
      "entwickler": "Runway",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.4688,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v",
        "start"
      ],
      "dauer": 10
    },
    "media-elevenlabs-v3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "elevenlabs-v3",
      "name": "Eleven v3 (text to speech)",
      "entwickler": "ElevenLabs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.1,
      "einheit": "1k_chars",
      "media": true,
      "faeh": []
    },
    "media-elevenlabs-turbo-2-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "elevenlabs-turbo-2.5",
      "name": "Eleven Turbo v2.5 (text to speech)",
      "entwickler": "ElevenLabs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.05,
      "einheit": "1k_chars",
      "media": true,
      "faeh": []
    },
    "media-aura-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "aura-1",
      "name": "Deepgram Aura-1 (text to speech)",
      "entwickler": "Deepgram",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.06,
      "einheit": "1k_bytes",
      "media": true,
      "faeh": [],
      "seit": "2026-11-27"
    },
    "media-fish-speech-1-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "fish-speech-1.5",
      "name": "Fish Speech 1.5 (text to speech)",
      "entwickler": "Fish Audio",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.0188,
      "einheit": "1k_bytes",
      "media": true,
      "faeh": []
    },
    "media-cosyvoice-2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "cosyvoice-2",
      "name": "CosyVoice 2 (text to speech)",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.0286,
      "einheit": "1k_bytes",
      "media": true,
      "faeh": []
    },
    "media-elevenlabs-music": {
      "anbieter": "UplinkSwitch",
      "roh_id": "elevenlabs-music",
      "name": "Eleven Music",
      "entwickler": "ElevenLabs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.8,
      "einheit": "minute",
      "media": true,
      "faeh": [],
      "dauer": 600
    },
    "media-suno-music": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-music",
      "name": "Suno Music",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.4,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "dauer": 360
    },
    "media-tripo-3-1-text-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "tripo-3.1-text-to-3d",
      "name": "Tripo H3.1 Text to 3D",
      "entwickler": "Tripo",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 0.0469,
      "einheit": "generation",
      "media": true,
      "faeh": []
    },
    "media-tripo-3-1-image-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "tripo-3.1-image-to-3d",
      "name": "Tripo H3.1 Image to 3D",
      "entwickler": "Tripo",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 0.0469,
      "einheit": "generation",
      "media": true,
      "faeh": []
    },
    "media-tripo-3-1-multiview-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "tripo-3.1-multiview-to-3d",
      "name": "Tripo H3.1 Multiview to 3D",
      "entwickler": "Tripo",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 0.0469,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "refmax": 4
    },
    "media-tripo-p1-text-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "tripo-p1-text-to-3d",
      "name": "Tripo P1 Text to 3D",
      "entwickler": "Tripo",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 0.35,
      "einheit": "generation",
      "media": true,
      "faeh": []
    },
    "media-tripo-p1-image-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "tripo-p1-image-to-3d",
      "name": "Tripo P1 Image to 3D",
      "entwickler": "Tripo",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 0.35,
      "einheit": "generation",
      "media": true,
      "faeh": []
    },
    "media-flux-3-klein": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3-klein",
      "name": "FLUX 3 Klein",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.036,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "4k"
      ],
      "aufl": "4K"
    },
    "media-flux-3-klein-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3-klein-edit",
      "name": "FLUX 3 Klein Edit",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.036,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit",
        "multiref",
        "4k"
      ],
      "aufl": "4K",
      "refmax": 10
    },
    "media-grok-imagine-image-2-0": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-imagine-image-2.0",
      "name": "Grok Imagine Image 2.0",
      "entwickler": "xAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.05,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ],
      "aufl": "2K"
    },
    "media-minimax-h3-max": {
      "anbieter": "UplinkSwitch",
      "roh_id": "minimax-h3-max",
      "name": "MiniMax H3 Max",
      "entwickler": "MiniMax",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.2,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref"
      ],
      "aufl": "1080p",
      "dauer": 15,
      "refmax": 2
    },
    "media-minimax-h3-max-turbo": {
      "anbieter": "UplinkSwitch",
      "roh_id": "minimax-h3-max-turbo",
      "name": "MiniMax H3 Max Turbo",
      "entwickler": "MiniMax",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.1,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ende"
      ],
      "aufl": "1080p",
      "dauer": 15,
      "refmax": 2
    },
    "media-minimax-h3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "minimax-h3",
      "name": "MiniMax H3",
      "entwickler": "MiniMax",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.1313,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref"
      ],
      "aufl": "2K",
      "dauer": 15,
      "refmax": 2
    },
    "media-grok-imagine-video-1-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-imagine-video-1.5",
      "name": "Grok Imagine Video 1.5",
      "entwickler": "xAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0906,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v"
      ],
      "aufl": "1080p",
      "dauer": 15
    },
    "media-kling-4-0": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-4.0",
      "name": "Kling 4.0",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.1781,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "multishot"
      ],
      "aufl": "1080p",
      "dauer": 30,
      "refmax": 2
    },
    "media-wan-3-0-reference-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-3.0-reference-to-video",
      "name": "Wan 3.0 Reference to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.2,
      "einheit": "second",
      "media": true,
      "faeh": [
        "ref",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 30,
      "refmax": 10
    },
    "media-wan-3-0-video-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-3.0-video-uncensored",
      "name": "Wan 3.0 Video Uncensored",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.2,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "ton",
        "unzensiert"
      ],
      "aufl": "1080p",
      "dauer": 30
    },
    "media-seedream-5-0-lite-edit-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedream-5.0-lite-edit-uncensored",
      "name": "Seedream 5.0 Lite Edit Uncensored",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0313,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit",
        "unzensiert"
      ]
    },
    "media-qwen-image-2-1-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "qwen-image-2.1-uncensored",
      "name": "Qwen Image 2.1 Uncensored",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0375,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "maske",
        "transparent",
        "unzensiert"
      ],
      "aufl": "2K"
    },
    "media-background-remover": {
      "anbieter": "UplinkSwitch",
      "roh_id": "background-remover",
      "name": "Background Remover",
      "entwickler": "UplinkSwitch",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0054,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ]
    },
    "media-image-upscaler": {
      "anbieter": "UplinkSwitch",
      "roh_id": "image-upscaler",
      "name": "Image Upscaler",
      "entwickler": "UplinkSwitch",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.002,
      "einheit": "image",
      "media": true,
      "faeh": [
        "upscale"
      ]
    },
    "media-image-resizer": {
      "anbieter": "UplinkSwitch",
      "roh_id": "image-resizer",
      "name": "Image Resizer",
      "entwickler": "UplinkSwitch",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.002,
      "einheit": "image",
      "media": true,
      "faeh": []
    },
    "media-image-extender": {
      "anbieter": "UplinkSwitch",
      "roh_id": "image-extender",
      "name": "Image Extender",
      "entwickler": "UplinkSwitch",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0402,
      "einheit": "image",
      "media": true,
      "faeh": [
        "outpaint",
        "4k"
      ],
      "aufl": "4K"
    },
    "media-midjourney-describe": {
      "anbieter": "UplinkSwitch",
      "roh_id": "midjourney-describe",
      "name": "Midjourney Describe",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.22,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "edit"
      ],
      "seit": "2026-12-14"
    },
    "media-seedream-5-5-layerize": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedream-5.5-layerize",
      "name": "Seedream 5.5 Layerize",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.192,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "edit"
      ],
      "aufl": "2K",
      "seit": "2026-12-14"
    },
    "media-flux-1-schnell": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-1-schnell",
      "name": "FLUX.1 Schnell",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0096,
      "einheit": "megapixel",
      "media": true,
      "faeh": [
        "t2i"
      ],
      "seit": "2026-12-14"
    },
    "media-gpt-image-2-5-fixed": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-image-2.5-fixed",
      "name": "GPT Image 2.5 Fixed",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.034,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "multiref",
        "4k"
      ],
      "aufl": "4K",
      "refmax": 16,
      "seit": "2026-12-14"
    },
    "media-gpt-image-2-6-fixed": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gpt-image-2.6-fixed",
      "name": "GPT Image 2.6 Fixed",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.034,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "multiref",
        "4k"
      ],
      "aufl": "4K",
      "refmax": 16,
      "seit": "2026-12-14"
    },
    "media-midjourney": {
      "anbieter": "UplinkSwitch",
      "roh_id": "midjourney",
      "name": "Midjourney",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.18,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "multiref"
      ],
      "refmax": 4,
      "seit": "2026-12-14"
    },
    "media-midjourney-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "midjourney-edit",
      "name": "Midjourney Edit",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.22,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "edit",
        "multiref"
      ],
      "refmax": 4,
      "seit": "2026-12-14"
    },
    "media-midjourney-blend": {
      "anbieter": "UplinkSwitch",
      "roh_id": "midjourney-blend",
      "name": "Midjourney Blend",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.22,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "edit",
        "multiref"
      ],
      "refmax": 4,
      "seit": "2026-12-14"
    },
    "media-midjourney-variation": {
      "anbieter": "UplinkSwitch",
      "roh_id": "midjourney-variation",
      "name": "Midjourney Variation",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.22,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-midjourney-remix": {
      "anbieter": "UplinkSwitch",
      "roh_id": "midjourney-remix",
      "name": "Midjourney Remix",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.22,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-midjourney-upscale": {
      "anbieter": "UplinkSwitch",
      "roh_id": "midjourney-upscale",
      "name": "Midjourney Upscale",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.22,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "upscale"
      ],
      "seit": "2026-12-14"
    },
    "media-midjourney-reroll": {
      "anbieter": "UplinkSwitch",
      "roh_id": "midjourney-reroll",
      "name": "Midjourney Reroll",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.22,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-midjourney-pan": {
      "anbieter": "UplinkSwitch",
      "roh_id": "midjourney-pan",
      "name": "Midjourney Pan",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.22,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-midjourney-zoom": {
      "anbieter": "UplinkSwitch",
      "roh_id": "midjourney-zoom",
      "name": "Midjourney Zoom",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.22,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-midjourney-inpaint": {
      "anbieter": "UplinkSwitch",
      "roh_id": "midjourney-inpaint",
      "name": "Midjourney Inpaint",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.22,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2i",
        "maske"
      ],
      "seit": "2026-12-14"
    },
    "media-seedream-5-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedream-5.5",
      "name": "Seedream 5.5",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.032,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "multiref",
        "transparent"
      ],
      "aufl": "2K",
      "refmax": 10,
      "seit": "2026-12-14"
    },
    "media-minimax-h3-image": {
      "anbieter": "UplinkSwitch",
      "roh_id": "minimax-h3-image",
      "name": "MiniMax H3 Image",
      "entwickler": "MiniMax",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.01,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "multiref",
        "4k"
      ],
      "aufl": "4K",
      "refmax": 16,
      "seit": "2026-12-14"
    },
    "media-kling-4-0-image": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-4.0-image",
      "name": "Kling 4.0 Image",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.02,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "multiref",
        "4k"
      ],
      "aufl": "4K",
      "refmax": 10,
      "seit": "2026-12-14"
    },
    "media-kling-4-0-long-image": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-4.0-long-image",
      "name": "Kling 4.0 Long Image",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.02,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "multiref"
      ],
      "aufl": "2K",
      "refmax": 3,
      "seit": "2026-12-14"
    },
    "media-grok-imagine-image": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-imagine-image",
      "name": "Grok Imagine Image",
      "entwickler": "xAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.12,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit"
      ],
      "seit": "2026-12-14"
    },
    "media-grok-imagine-image-quality": {
      "anbieter": "UplinkSwitch",
      "roh_id": "grok-imagine-image-quality",
      "name": "Grok Imagine Image Quality",
      "entwickler": "xAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.04,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "multiref"
      ],
      "aufl": "2K",
      "refmax": 3,
      "seit": "2026-12-14"
    },
    "media-ideogram-v4-5": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ideogram-v4.5",
      "name": "Ideogram 4.5",
      "entwickler": "Ideogram",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.12,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ],
      "seit": "2026-12-14"
    },
    "media-ideogram-v4-5-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ideogram-v4.5-edit",
      "name": "Ideogram 4.5 Edit",
      "entwickler": "Ideogram",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.032,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ],
      "seit": "2026-12-14"
    },
    "media-ideogram-v4-6": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ideogram-v4.6",
      "name": "Ideogram 4.6",
      "entwickler": "Ideogram",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.032,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "transparent"
      ],
      "seit": "2026-12-14"
    },
    "media-ideogram-v4-6-edit": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ideogram-v4.6-edit",
      "name": "Ideogram 4.6 Edit",
      "entwickler": "Ideogram",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.032,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit",
        "transparent"
      ],
      "seit": "2026-12-14"
    },
    "media-ideogram-vector-1-0-text-to-vector": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ideogram-vector-1.0-text-to-vector",
      "name": "Ideogram Vector 1.0 Text to Vector",
      "entwickler": "Ideogram",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.52,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "multiref"
      ],
      "refmax": 5,
      "seit": "2026-12-14"
    },
    "media-ideogram-vector-1-0-image-to-vector": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ideogram-vector-1.0-image-to-vector",
      "name": "Ideogram Vector 1.0 Image to Vector",
      "entwickler": "Ideogram",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.4,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ],
      "seit": "2026-12-14"
    },
    "media-bria-rmbg-3-0": {
      "anbieter": "UplinkSwitch",
      "roh_id": "bria-rmbg-3.0",
      "name": "Bria RMBG 3.0",
      "entwickler": "Bria",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.072,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ],
      "seit": "2026-12-14"
    },
    "media-recraft-v4-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "recraft-v4.1",
      "name": "Recraft V4.1",
      "entwickler": "Recraft",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.14,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ],
      "seit": "2026-12-14"
    },
    "media-recraft-v4-1-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "recraft-v4.1-pro",
      "name": "Recraft V4.1 Pro",
      "entwickler": "Recraft",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.84,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ],
      "seit": "2026-12-14"
    },
    "media-recraft-v4-1-vector": {
      "anbieter": "UplinkSwitch",
      "roh_id": "recraft-v4.1-vector",
      "name": "Recraft V4.1 Vector",
      "entwickler": "Recraft",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.32,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ],
      "seit": "2026-12-14"
    },
    "media-recraft-v4-1-pro-vector": {
      "anbieter": "UplinkSwitch",
      "roh_id": "recraft-v4.1-pro-vector",
      "name": "Recraft V4.1 Pro Vector",
      "entwickler": "Recraft",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 1.2,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i"
      ],
      "seit": "2026-12-14"
    },
    "media-flux-3-text-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3-text-to-video",
      "name": "FLUX 3 Text to Video",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.68,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 20,
      "seit": "2026-12-14"
    },
    "media-flux-3-image-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3-image-to-video",
      "name": "FLUX 3 Image to Video",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.68,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 20,
      "seit": "2026-12-14"
    },
    "media-flux-3-max-text-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3-max-text-to-video",
      "name": "FLUX 3 Max Text to Video",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.68,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 20,
      "seit": "2026-12-14"
    },
    "media-flux-3-max-image-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3-max-image-to-video",
      "name": "FLUX 3 Max Image to Video",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.68,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "ende",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 20,
      "refmax": 2,
      "seit": "2026-12-14"
    },
    "media-flux-3-1-text-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3.1-text-to-video",
      "name": "FLUX 3.1 Text to Video",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.48,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v"
      ],
      "aufl": "1080p",
      "dauer": 20,
      "seit": "2026-12-14"
    },
    "media-flux-3-1-image-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3.1-image-to-video",
      "name": "FLUX 3.1 Image to Video",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.48,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start"
      ],
      "aufl": "1080p",
      "dauer": 20,
      "seit": "2026-12-14"
    },
    "media-flux-3-first-last-frame-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3-first-last-frame-to-video",
      "name": "FLUX 3 First and Last Frame",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.68,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "ende",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 20,
      "refmax": 2,
      "seit": "2026-12-14"
    },
    "media-flux-3-extend-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3-extend-video",
      "name": "FLUX 3 Extend Video",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 1.64,
      "einheit": "second",
      "media": true,
      "faeh": [
        "v2v",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 20,
      "seit": "2026-12-14"
    },
    "media-flux-3-keyframes-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3-keyframes-to-video",
      "name": "FLUX 3 Keyframes to Video",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.68,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 20,
      "seit": "2026-12-14"
    },
    "media-flux-3-max-keyframes-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3-max-keyframes-to-video",
      "name": "FLUX 3 Max Keyframes to Video",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.68,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 20,
      "seit": "2026-12-14"
    },
    "media-flux-3-1-fast-text-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3.1-fast-text-to-video",
      "name": "FLUX 3.1 Fast Text to Video",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.4,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v"
      ],
      "aufl": "1080p",
      "dauer": 20,
      "seit": "2026-12-14"
    },
    "media-flux-3-1-reference-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "flux-3.1-reference-to-video",
      "name": "FLUX 3.1 Reference to Video",
      "entwickler": "Black Forest Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.52,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "ref",
        "audio_in"
      ],
      "aufl": "1080p",
      "dauer": 20,
      "refmax": 8,
      "seit": "2026-12-14"
    },
    "media-ltx-2-5-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ltx-2.5-fast",
      "name": "LTX 2.5 Fast",
      "entwickler": "Lightricks",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.36,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ton",
        "4k"
      ],
      "aufl": "4K",
      "dauer": 20,
      "refmax": 2,
      "seit": "2026-12-14"
    },
    "media-ltx-2-5-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "ltx-2.5-pro",
      "name": "LTX 2.5 Pro",
      "entwickler": "Lightricks",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.48,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 10,
      "refmax": 2,
      "seit": "2026-12-14"
    },
    "media-gemini-omni-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-omni-flash",
      "name": "Gemini Omni Flash",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 2.4,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "start",
        "v2v",
        "4k"
      ],
      "aufl": "4K",
      "dauer": 10,
      "refmax": 3,
      "seit": "2026-12-14"
    },
    "media-gemini-omni-1-1-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-omni-1.1-flash",
      "name": "Gemini Omni 1.1 Flash",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.9,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "4k"
      ],
      "aufl": "4K",
      "dauer": 10,
      "refmax": 2,
      "seit": "2026-12-14"
    },
    "media-gemini-omni-1-2-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-omni-1.2-flash",
      "name": "Gemini Omni 1.2 Flash",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.1092,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "4k"
      ],
      "aufl": "4K",
      "dauer": 15,
      "refmax": 2,
      "seit": "2026-12-14"
    },
    "media-midjourney-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "midjourney-video",
      "name": "Midjourney Video",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.8,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "start",
        "ende"
      ],
      "aufl": "720p",
      "seit": "2026-12-14"
    },
    "media-seedance-2-5-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedance-2.5-flash",
      "name": "Seedance 2.5 Flash",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.37,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "ton"
      ],
      "aufl": "720p",
      "dauer": 30,
      "refmax": 2,
      "seit": "2026-12-14"
    },
    "media-magi-2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "magi-2",
      "name": "MAGI-2",
      "entwickler": "Sand AI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.28,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 30,
      "refmax": 2,
      "seit": "2026-12-14"
    },
    "media-pixverse-v6-max": {
      "anbieter": "UplinkSwitch",
      "roh_id": "pixverse-v6-max",
      "name": "PixVerse V6 Max",
      "entwickler": "PixVerse",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.096,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 15,
      "seit": "2026-12-14"
    },
    "media-vidu-q4": {
      "anbieter": "UplinkSwitch",
      "roh_id": "vidu-q4",
      "name": "Vidu Q4",
      "entwickler": "Vidu",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.18,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "4k"
      ],
      "aufl": "4K",
      "dauer": 16,
      "seit": "2026-12-14"
    },
    "media-kling-4-0-flash": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-4.0-flash",
      "name": "Kling 4.0 Flash",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.376,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref"
      ],
      "aufl": "720p",
      "dauer": 20,
      "seit": "2026-12-14"
    },
    "media-kling-1-6-standard": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-1.6-standard",
      "name": "Kling 1.6 Standard",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.18,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start"
      ],
      "dauer": 10,
      "refmax": 4,
      "seit": "2026-12-14"
    },
    "media-kling-1-6-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "kling-1.6-pro",
      "name": "Kling 1.6 Pro",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.3,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start"
      ],
      "dauer": 10,
      "refmax": 4,
      "seit": "2026-12-14"
    },
    "media-hailuo-02": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hailuo-02",
      "name": "Hailuo 02",
      "entwickler": "MiniMax",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.14,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start"
      ],
      "dauer": 10,
      "seit": "2026-12-14"
    },
    "media-hailuo-02-pro": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hailuo-02-pro",
      "name": "Hailuo 02 Pro",
      "entwickler": "MiniMax",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 1.3,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v",
        "start"
      ],
      "seit": "2026-12-14"
    },
    "media-happy-horse": {
      "anbieter": "UplinkSwitch",
      "roh_id": "happy-horse",
      "name": "Happy Horse",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.32,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start"
      ],
      "aufl": "1080p",
      "dauer": 15,
      "seit": "2026-12-14"
    },
    "media-happywan": {
      "anbieter": "UplinkSwitch",
      "roh_id": "happywan",
      "name": "HappyWan",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.16,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 45,
      "refmax": 2,
      "seit": "2026-12-14"
    },
    "media-happywan-prime": {
      "anbieter": "UplinkSwitch",
      "roh_id": "happywan-prime",
      "name": "HappyWan Prime",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.2448,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 45,
      "refmax": 2,
      "seit": "2026-12-14"
    },
    "media-wan-2-2-text-to-video-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.2-text-to-video-fast",
      "name": "Wan 2.2 Fast Text to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.12,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "t2v"
      ],
      "aufl": "720p",
      "seit": "2026-12-14"
    },
    "media-wan-2-2-image-to-video-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.2-image-to-video-fast",
      "name": "Wan 2.2 Fast Image to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.12,
      "einheit": "generation",
      "media": true,
      "faeh": [
        "start",
        "ende"
      ],
      "aufl": "720p",
      "refmax": 2,
      "seit": "2026-12-14"
    },
    "media-wan-2-6-video-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.6-video-to-video",
      "name": "Wan 2.6 Video to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.32,
      "einheit": "second",
      "media": true,
      "faeh": [
        "v2v",
        "multishot"
      ],
      "aufl": "1080p",
      "dauer": 10,
      "seit": "2026-12-14"
    },
    "media-wan-2-7-reference-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.7-reference-to-video",
      "name": "Wan 2.7 Reference to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.24,
      "einheit": "second",
      "media": true,
      "faeh": [
        "ref",
        "multishot"
      ],
      "aufl": "1080p",
      "dauer": 10,
      "seit": "2026-12-14"
    },
    "media-wan-2-7-edit-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-2.7-edit-video",
      "name": "Wan 2.7 Edit Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.24,
      "einheit": "second",
      "media": true,
      "faeh": [
        "v2v",
        "multishot"
      ],
      "aufl": "1080p",
      "dauer": 10,
      "seit": "2026-12-14"
    },
    "media-wan-3-0-prime-reference-to-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "wan-3.0-prime-reference-to-video",
      "name": "Wan 3.0 Prime Reference to Video",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.272,
      "einheit": "second",
      "media": true,
      "faeh": [
        "ref",
        "ton"
      ],
      "aufl": "1080p",
      "dauer": 30,
      "refmax": 10,
      "seit": "2026-12-14"
    },
    "media-omnihuman-2-0": {
      "anbieter": "UplinkSwitch",
      "roh_id": "omnihuman-2.0",
      "name": "OmniHuman 2.0",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.42,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "audio_in"
      ],
      "seit": "2026-12-14"
    },
    "media-heygen-avatar-6": {
      "anbieter": "UplinkSwitch",
      "roh_id": "heygen-avatar-6",
      "name": "HeyGen Avatar 6",
      "entwickler": "HeyGen",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.4,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "audio_in"
      ],
      "aufl": "2K",
      "seit": "2026-12-14"
    },
    "media-heygen-avatar-6-turbo": {
      "anbieter": "UplinkSwitch",
      "roh_id": "heygen-avatar-6-turbo",
      "name": "HeyGen Avatar 6 Turbo",
      "entwickler": "HeyGen",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.2,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "audio_in"
      ],
      "aufl": "2K",
      "seit": "2026-12-14"
    },
    "media-sync-lipsync-3": {
      "anbieter": "UplinkSwitch",
      "roh_id": "sync-lipsync-3",
      "name": "Sync Lipsync 3",
      "entwickler": "Sync Labs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.5332,
      "einheit": "second",
      "media": true,
      "faeh": [
        "start",
        "v2v",
        "audio_in"
      ],
      "seit": "2026-12-14"
    },
    "media-meshy-6-text-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "meshy-6-text-to-3d",
      "name": "Meshy 6 Text to 3D",
      "entwickler": "Meshy",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 1.2,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-meshy-6-image-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "meshy-6-image-to-3d",
      "name": "Meshy 6 Image to 3D",
      "entwickler": "Meshy",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 1.2,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-meshy-6-multi-image-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "meshy-6-multi-image-to-3d",
      "name": "Meshy 6 Multi-image to 3D",
      "entwickler": "Meshy",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 1.2,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "refmax": 4,
      "seit": "2026-12-14"
    },
    "media-meshy-7-1-text-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "meshy-7.1-text-to-3d",
      "name": "Meshy 7.1 Text to 3D",
      "entwickler": "Meshy",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 0.48,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-meshy-7-1-image-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "meshy-7.1-image-to-3d",
      "name": "Meshy 7.1 Image to 3D",
      "entwickler": "Meshy",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 0.48,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-meshy-7-1-multi-image-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "meshy-7.1-multi-image-to-3d",
      "name": "Meshy 7.1 Multi-image to 3D",
      "entwickler": "Meshy",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 0.48,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "refmax": 4,
      "seit": "2026-12-14"
    },
    "media-hunyuan-3d-3-1-pro-text-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hunyuan-3d-3.1-pro-text-to-3d",
      "name": "Hunyuan 3D 3.1 Pro Text to 3D",
      "entwickler": "Tencent",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 1.2,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-hunyuan-3d-3-1-pro-image-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hunyuan-3d-3.1-pro-image-to-3d",
      "name": "Hunyuan 3D 3.1 Pro Image to 3D",
      "entwickler": "Tencent",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 1.2,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-hunyuan-3d-3-1-rapid-text-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hunyuan-3d-3.1-rapid-text-to-3d",
      "name": "Hunyuan 3D 3.1 Rapid Text to 3D",
      "entwickler": "Tencent",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 0.72,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-hunyuan-3d-3-1-rapid-image-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hunyuan-3d-3.1-rapid-image-to-3d",
      "name": "Hunyuan 3D 3.1 Rapid Image to 3D",
      "entwickler": "Tencent",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 0.72,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-hunyuan-3d-3-6-text-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hunyuan-3d-3.6-text-to-3d",
      "name": "Hunyuan 3D 3.6 Text to 3D",
      "entwickler": "Tencent",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 3.2,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-hunyuan-3d-3-6-image-to-3d": {
      "anbieter": "UplinkSwitch",
      "roh_id": "hunyuan-3d-3.6-image-to-3d",
      "name": "Hunyuan 3D 3.6 Image to 3D",
      "entwickler": "Tencent",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "3d"
      ],
      "media_preis": 2.4,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-elevenlabs-v4": {
      "anbieter": "UplinkSwitch",
      "roh_id": "elevenlabs-v4",
      "name": "Eleven v4 (text to speech)",
      "entwickler": "ElevenLabs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.32,
      "einheit": "1k_chars",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-elevenlabs-v4-turbo": {
      "anbieter": "UplinkSwitch",
      "roh_id": "elevenlabs-v4-turbo",
      "name": "Eleven v4 Turbo (text to speech)",
      "entwickler": "ElevenLabs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.16,
      "einheit": "1k_chars",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-gemini-3-1-flash-tts": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.1-flash-tts",
      "name": "Gemini 3.1 Flash TTS",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.48,
      "einheit": "1k_chars",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-gemini-3-8-flash-tts": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.8-flash-tts",
      "name": "Gemini 3.8 Flash TTS (WAV)",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.18,
      "einheit": "1k_chars",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-gemini-3-8-flash-lite-tts": {
      "anbieter": "UplinkSwitch",
      "roh_id": "gemini-3.8-flash-lite-tts",
      "name": "Gemini 3.8 Flash Lite TTS (WAV)",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.12,
      "einheit": "1k_chars",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-seed-tts-3-0": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seed-tts-3.0",
      "name": "Seed TTS 3.0",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.08,
      "einheit": "1k_chars",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-xai-tts-1": {
      "anbieter": "UplinkSwitch",
      "roh_id": "xai-tts-1",
      "name": "xAI TTS 1",
      "entwickler": "xAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.048,
      "einheit": "1k_chars",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-elevenlabs-scribe-v2": {
      "anbieter": "UplinkSwitch",
      "roh_id": "elevenlabs-scribe-v2",
      "name": "Scribe v2 (transcript JSON)",
      "entwickler": "ElevenLabs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.032,
      "einheit": "minute",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-seed-audio-1-5-video-dubbing": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seed-audio-1.5-video-dubbing",
      "name": "Seed Audio 1.5 Video Dubbing",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.04,
      "einheit": "second",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-seed-audio-1-5-video-translation": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seed-audio-1.5-video-translation",
      "name": "Seed Audio 1.5 Video Translation",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.06,
      "einheit": "second",
      "media": true,
      "faeh": [
        "v2v"
      ],
      "seit": "2026-12-14"
    },
    "media-seed-audio-1-5-stem-separation": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seed-audio-1.5-stem-separation",
      "name": "Seed Audio 1.5 Stem Separation",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.2,
      "einheit": "minute",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-minimax-music-2-6": {
      "anbieter": "UplinkSwitch",
      "roh_id": "minimax-music-2.6",
      "name": "MiniMax Music 2.6",
      "entwickler": "MiniMax",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.4,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-sounds": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-sounds",
      "name": "Suno Sounds",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.05,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-mashup": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-mashup",
      "name": "Suno Mashup",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.24,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "dauer": 360,
      "seit": "2026-12-14"
    },
    "media-suno-cover": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-cover",
      "name": "Suno Cover",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.4,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "dauer": 360,
      "seit": "2026-12-14"
    },
    "media-suno-extend-audio": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-extend-audio",
      "name": "Suno Extend Uploaded Audio",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.4,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-add-vocals": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-add-vocals",
      "name": "Suno Add Vocals",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.4,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-add-instrumental": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-add-instrumental",
      "name": "Suno Add Instrumental",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.4,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-replace-section": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-replace-section",
      "name": "Suno Replace Section",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.2,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-midi": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-midi",
      "name": "Suno MIDI Notes (JSON)",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.02,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-separate-vocals": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-separate-vocals",
      "name": "Suno Separate Vocals",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.3,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-stem-split": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-stem-split",
      "name": "Suno Stem Split",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 1.4,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-vocal-remover": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-vocal-remover",
      "name": "Suno Vocal Remover",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.2,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-lyrics": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-lyrics",
      "name": "Suno Lyrics (text file)",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.02,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-style": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-style",
      "name": "Suno Style (text file)",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.02,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-cover-art": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-cover-art",
      "name": "Suno Cover Art",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.02,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-music-video": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-music-video",
      "name": "Suno Music Video",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.08,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-wav": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-wav",
      "name": "Suno Convert to WAV",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.02,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-timed-lyrics": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-timed-lyrics",
      "name": "Suno Timed Lyrics",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.02,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-suno-extend": {
      "anbieter": "UplinkSwitch",
      "roh_id": "suno-extend",
      "name": "Suno Extend Music",
      "entwickler": "Suno",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "media_preis": 0.4,
      "einheit": "generation",
      "media": true,
      "faeh": [],
      "seit": "2026-12-14"
    },
    "media-image-translator": {
      "anbieter": "UplinkSwitch",
      "roh_id": "image-translator",
      "name": "Image Translator",
      "entwickler": "UplinkSwitch",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.2,
      "einheit": "image",
      "media": true,
      "faeh": [
        "edit"
      ],
      "seit": "2026-12-14"
    },
    "media-video-translator": {
      "anbieter": "UplinkSwitch",
      "roh_id": "video-translator",
      "name": "Video Translator",
      "entwickler": "UplinkSwitch",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.3,
      "einheit": "minute",
      "media": true,
      "faeh": [
        "v2v"
      ],
      "seit": "2026-12-14"
    },
    "media-lustify-sdxl-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "lustify-sdxl-uncensored",
      "name": "Lustify SDXL Uncensored",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0313,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "unzensiert"
      ]
    },
    "media-anime-image-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "anime-image-uncensored",
      "name": "Anime Image Uncensored",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.03,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "unzensiert"
      ],
      "aufl": "2K"
    },
    "media-chroma-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "chroma-uncensored",
      "name": "Chroma Uncensored",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.08,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "unzensiert"
      ],
      "aufl": "2K"
    },
    "media-vision-image-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "vision-image-uncensored",
      "name": "Vision Image Uncensored",
      "entwickler": "Alibaba",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.04,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "edit",
        "unzensiert"
      ]
    },
    "media-vision-pro-image-uncensored": {
      "anbieter": "UplinkSwitch",
      "roh_id": "vision-pro-image-uncensored",
      "name": "Vision Pro Image Uncensored",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.09,
      "einheit": "image",
      "media": true,
      "faeh": [
        "t2i",
        "unzensiert"
      ],
      "aufl": "2K"
    },
    "media-seedance-2-0": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedance-2",
      "name": "Seedance 2",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.125,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "ton",
        "audio_in",
        "4k"
      ],
      "aufl": "4K",
      "dauer": 15,
      "refmax": 2,
      "seit": "2026-12-27"
    },
    "media-seedance-2-0-fast": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedance-2-fast",
      "name": "Seedance 2 Fast",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0875,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "ton",
        "audio_in"
      ],
      "aufl": "720p",
      "dauer": 15,
      "refmax": 2,
      "seit": "2026-12-27"
    },
    "media-seedance-2-0-mini": {
      "anbieter": "UplinkSwitch",
      "roh_id": "seedance-2-mini",
      "name": "Seedance 2 Mini",
      "entwickler": "ByteDance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0625,
      "einheit": "second",
      "media": true,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "ton",
        "audio_in"
      ],
      "aufl": "720p",
      "dauer": 15,
      "refmax": 2,
      "seit": "2026-12-27"
    }
  },
  "anymodel": {
    "gpt-6-3-astra": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-6.3-astra",
      "slug": "gpt-6-3-astra",
      "name": "gpt-6.3-astra",
      "context": 1050000,
      "price": 0.25,
      "url": "https://anymodel.org/en/models/gpt-6-3-astra",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-12"
    },
    "gpt-6-2-astra": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-6.2-astra",
      "slug": "gpt-6-2-astra",
      "name": "gpt-6.2-astra",
      "context": 1050000,
      "price": 0.25,
      "url": "https://anymodel.org/en/models/gpt-6-2-astra",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-6-2-sol": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-6.2-sol",
      "slug": "gpt-6-2-sol",
      "name": "gpt-6.2-sol",
      "context": 1050000,
      "price": 0.125,
      "url": "https://anymodel.org/en/models/gpt-6-2-sol",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-6-astra": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-6-astra",
      "slug": "gpt-6-astra",
      "name": "gpt-6-astra",
      "context": 1050000,
      "price": 0.2,
      "url": "https://anymodel.org/en/models/gpt-6-astra",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-6-1-sol": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-6.1-sol",
      "slug": "gpt-6-1-sol",
      "name": "gpt-6.1-sol",
      "context": 1050000,
      "price": 0.1,
      "url": "https://anymodel.org/en/models/gpt-6-1-sol",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-6-1-terra": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-6.1-terra",
      "slug": "gpt-6-1-terra",
      "name": "gpt-6.1-terra",
      "context": 1050000,
      "price": 0.075,
      "url": "https://anymodel.org/en/models/gpt-6-1-terra",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-6-sol": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-6-sol",
      "slug": "gpt-6-sol",
      "name": "gpt-6-sol",
      "context": 1050000,
      "price": 0.1,
      "url": "https://anymodel.org/en/models/gpt-6-sol",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-6-luna": {
      "anbieter": "AnyModel",
      "roh_id": "pg/gpt-6-luna",
      "slug": "gpt-6-luna",
      "name": "gpt-6-luna",
      "context": 1050000,
      "price": 0.0375,
      "url": "https://anymodel.org/en/models/gpt-6-luna",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-sol": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-5.6-sol",
      "slug": "gpt-5-6-sol",
      "name": "gpt-5.6-sol",
      "context": 1050000,
      "price": 0.125,
      "url": "https://anymodel.org/en/models/gpt-5-6-sol",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-terra": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-5.6-terra",
      "slug": "gpt-5-6-terra",
      "name": "gpt-5.6-terra",
      "context": 1050000,
      "price": 0.075,
      "url": "https://anymodel.org/en/models/gpt-5-6-terra",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-luna": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-5.6-luna",
      "slug": "gpt-5-6-luna",
      "name": "gpt-5.6-luna",
      "context": 1050000,
      "price": 0.0375,
      "url": "https://anymodel.org/en/models/gpt-5-6-luna",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "claude-fable-5": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-fable-5",
      "slug": "claude-fable-5",
      "name": "claude-fable-5",
      "context": 1000000,
      "price": 0.8,
      "url": "https://anymodel.org/en/models/claude-fable-5",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "claude-fable-5-1": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-fable-5-1",
      "slug": "claude-fable-5-1",
      "name": "claude-fable-5-1",
      "context": 1000000,
      "price": 0.8,
      "url": "https://anymodel.org/en/models/claude-fable-5-1",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "claude-fable-5-2": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-fable-5-2",
      "slug": "claude-fable-5-2",
      "name": "claude-fable-5-2",
      "context": 1000000,
      "price": 0.8,
      "url": "https://anymodel.org/en/models/claude-fable-5-2",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "claude-opus-4-8": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-opus-4-8",
      "slug": "claude-opus-4-8",
      "name": "claude-opus-4-8",
      "context": 1000000,
      "price": 0.24,
      "url": "https://anymodel.org/en/models/claude-opus-4-8",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.2
    },
    "claude-opus-5-6": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-opus-5-6",
      "slug": "claude-opus-5-6",
      "name": "claude-opus-5-6",
      "context": 1000000,
      "price": 0.6,
      "url": "https://anymodel.org/en/models/claude-opus-5-6",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-24"
    },
    "claude-opus-5-5": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-opus-5-5",
      "slug": "claude-opus-5-5",
      "name": "claude-opus-5-5",
      "context": 1000000,
      "price": 0.35,
      "url": "https://anymodel.org/en/models/claude-opus-5-5",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.3
    },
    "claude-opus-5": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-opus-5",
      "slug": "claude-opus-5",
      "name": "claude-opus-5",
      "context": 1000000,
      "price": 0.35,
      "url": "https://anymodel.org/en/models/claude-opus-5",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.3
    },
    "claude-sonnet-4-6": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-sonnet-4-6",
      "slug": "claude-sonnet-4-6",
      "name": "claude-sonnet-4-6",
      "context": 1000000,
      "price": 0.14,
      "url": "https://anymodel.org/en/models/claude-sonnet-4-6",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.12
    },
    "claude-sonnet-5-6": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-sonnet-5-6",
      "slug": "claude-sonnet-5-6",
      "name": "claude-sonnet-5-6",
      "context": 1000000,
      "price": 0.3,
      "url": "https://anymodel.org/en/models/claude-sonnet-5-6",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-24"
    },
    "claude-sonnet-5-5": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-sonnet-5-5",
      "slug": "claude-sonnet-5-5",
      "name": "claude-sonnet-5-5",
      "context": 1000000,
      "price": 0.105,
      "url": "https://anymodel.org/en/models/claude-sonnet-5-5",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.09
    },
    "claude-sonnet-5": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-sonnet-5",
      "slug": "claude-sonnet-5",
      "name": "claude-sonnet-5",
      "context": 1000000,
      "price": 0.175,
      "url": "https://anymodel.org/en/models/claude-sonnet-5",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.15
    },
    "claude-opus-4-7": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-opus-4-7",
      "slug": "claude-opus-4-7",
      "name": "claude-opus-4-7",
      "context": 1000000,
      "price": 0.24,
      "url": "https://anymodel.org/en/models/claude-opus-4-7",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.2
    },
    "claude-opus-4-6": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-opus-4-6",
      "slug": "claude-opus-4-6",
      "name": "claude-opus-4-6",
      "context": 1000000,
      "price": 0.24,
      "url": "https://anymodel.org/en/models/claude-opus-4-6",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.2
    },
    "claude-haiku-5-5": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-haiku-5-5",
      "slug": "claude-haiku-5-5",
      "name": "claude-haiku-5-5",
      "context": 1000000,
      "price": 0.065,
      "url": "https://anymodel.org/en/models/claude-haiku-5-5",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.055
    },
    "gemini-3-flash": {
      "anbieter": "AnyModel",
      "roh_id": "ag/gemini-3-flash",
      "slug": "gemini-3-flash",
      "name": "gemini-3-flash",
      "context": 1048576,
      "price": 0.06,
      "url": "https://anymodel.org/en/models/gemini-3-flash",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "minimax-m3": {
      "anbieter": "AnyModel",
      "roh_id": "am/minimax-m3",
      "slug": "minimax-m3",
      "name": "minimax-m3",
      "context": 512000,
      "price": 0.05,
      "url": "https://anymodel.org/en/models/minimax-m3",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "minimax-m4": {
      "anbieter": "AnyModel",
      "roh_id": "am/minimax-m4",
      "slug": "minimax-m4",
      "name": "minimax-m4",
      "context": 1000000,
      "price": 0.1,
      "url": "https://anymodel.org/en/models/minimax-m4",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-14"
    },
    "deepseek-v4-flash": {
      "anbieter": "AnyModel",
      "roh_id": "ds/deepseek-v4-flash",
      "slug": "deepseek-v4-flash",
      "name": "deepseek-v4-flash",
      "context": 1048576,
      "price": 0.0225,
      "url": "https://anymodel.org/en/models/deepseek-v4-flash",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.0125
    },
    "deepseek-v4-1-flash": {
      "anbieter": "AnyModel",
      "roh_id": "pg/deepseek-v4.1-flash",
      "slug": "deepseek-v4-1-flash",
      "name": "deepseek-v4.1-flash",
      "context": 1048576,
      "price": 0.0275,
      "url": "https://anymodel.org/en/models/deepseek-v4-1-flash",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.015
    },
    "deepseek-v4-pro": {
      "anbieter": "AnyModel",
      "roh_id": "ds/deepseek-v4-pro",
      "slug": "deepseek-v4-pro",
      "name": "deepseek-v4-pro",
      "context": 1048576,
      "price": 0.035,
      "url": "https://anymodel.org/en/models/deepseek-v4-pro",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.03
    },
    "deepseek-v4-flash-vision": {
      "anbieter": "AnyModel",
      "roh_id": "ds/deepseek-v4-flash-vision",
      "slug": "deepseek-v4-flash-vision",
      "name": "deepseek-v4-flash-vision",
      "context": 1048576,
      "price": 0.05,
      "url": "https://anymodel.org/en/models/deepseek-v4-flash-vision",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "deepseek-v4-1-flash-uncensored": {
      "anbieter": "AnyModel",
      "roh_id": "ds/deepseek-v4.1-flash-uncensored",
      "slug": "deepseek-v4-1-flash-uncensored",
      "name": "deepseek-v4.1-flash-uncensored",
      "context": 1048576,
      "price": 0.7,
      "url": "https://anymodel.org/en/models/deepseek-v4-1-flash-uncensored",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-11-25",
      "vorher": 0.12
    },
    "glm-5-4": {
      "anbieter": "AnyModel",
      "roh_id": "glm/glm-5.4",
      "slug": "glm-5-4",
      "name": "glm-5.4",
      "context": 0,
      "price": 0.1,
      "url": "https://anymodel.org/en/models/glm-5-4",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-04"
    },
    "glm-5-3": {
      "anbieter": "AnyModel",
      "roh_id": "glm/glm-5.3",
      "slug": "glm-5-3",
      "name": "glm-5.3",
      "context": 0,
      "price": 0.075,
      "url": "https://anymodel.org/en/models/glm-5-3",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "glm-5-3-flash": {
      "anbieter": "AnyModel",
      "roh_id": "glm/glm-5.3-flash",
      "slug": "glm-5-3-flash",
      "name": "glm-5.3-flash",
      "context": 0,
      "price": 0.025,
      "url": "https://anymodel.org/en/models/glm-5-3-flash",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "glm-5-3-flash-uncensored": {
      "anbieter": "AnyModel",
      "roh_id": "uncensored/glm-5.3-flash-uncensored",
      "slug": "glm-5-3-flash-uncensored",
      "name": "glm-5.3-flash-uncensored",
      "context": 1048576,
      "price": 0.12,
      "url": "https://anymodel.org/en/models/glm-5-3-flash-uncensored",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-11-25"
    },
    "glm-5-3-uncensored": {
      "anbieter": "AnyModel",
      "roh_id": "uncensored/glm-5.3-uncensored",
      "slug": "glm-5-3-uncensored",
      "name": "glm-5.3-uncensored",
      "context": 1048576,
      "price": 1.75,
      "url": "https://anymodel.org/en/models/glm-5-3-uncensored",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "glm-5-3-abliterated": {
      "anbieter": "AnyModel",
      "roh_id": "uncensored/glm-5.3-abliterated",
      "slug": "glm-5-3-abliterated",
      "name": "glm-5.3-abliterated",
      "context": 262144,
      "price": 1.8,
      "url": "https://anymodel.org/en/models/glm-5-3-abliterated",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "glm-5-3-flash-abliterated": {
      "anbieter": "AnyModel",
      "roh_id": "uncensored/glm-5.3-flash-abliterated",
      "slug": "glm-5-3-flash-abliterated",
      "name": "glm-5.3-flash-abliterated",
      "context": 262144,
      "price": 1.0,
      "url": "https://anymodel.org/en/models/glm-5-3-flash-abliterated",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "glm-5-3-flash-cybersecurity": {
      "anbieter": "AnyModel",
      "roh_id": "uncensored/glm-5.3-flash-cybersecurity",
      "slug": "glm-5-3-flash-cybersecurity",
      "name": "glm-5.3-flash-cybersecurity",
      "context": 1048576,
      "price": 0.6,
      "url": "https://anymodel.org/en/models/glm-5-3-flash-cybersecurity",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "qwen-4-35b-a3b-uncensored": {
      "anbieter": "AnyModel",
      "roh_id": "uncensored/qwen-4-35b-a3b-uncensored",
      "slug": "qwen-4-35b-a3b-uncensored",
      "name": "qwen-4-35b-a3b-uncensored",
      "context": 262144,
      "price": 0.4,
      "url": "https://anymodel.org/en/models/qwen-4-35b-a3b-uncensored",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "orcacyber-zero-1-5": {
      "anbieter": "AnyModel",
      "roh_id": "uncensored/orcacyber-zero-1.5",
      "slug": "orcacyber-zero-1-5",
      "name": "orcacyber-zero-1.5",
      "context": 999488,
      "price": 12.5,
      "url": "https://anymodel.org/en/models/orcacyber-zero-1-5",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-27"
    },
    "kimi-k3": {
      "anbieter": "AnyModel",
      "roh_id": "aws/kimi-k3",
      "slug": "kimi-k3",
      "name": "kimi-k3",
      "context": 1000000,
      "price": 0.15,
      "url": "https://anymodel.org/en/models/kimi-k3",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-26"
    },
    "qwen4-max": {
      "anbieter": "AnyModel",
      "roh_id": "qwen/qwen4-max",
      "slug": "qwen4-max",
      "name": "qwen4-max",
      "context": 1000000,
      "price": 0.05,
      "url": "https://anymodel.org/en/models/qwen4-max",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-13"
    },
    "qwen3-8-max": {
      "anbieter": "AnyModel",
      "roh_id": "qwen/qwen3.8-max",
      "slug": "qwen3-8-max",
      "name": "qwen3.8-max",
      "context": 1000000,
      "price": 0.1,
      "url": "https://anymodel.org/en/models/qwen3-8-max",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.05
    },
    "qwen3-7-max": {
      "anbieter": "AnyModel",
      "roh_id": "qwen/qwen3.7-max",
      "slug": "qwen3-7-max",
      "name": "qwen3.7-max",
      "context": 1000000,
      "price": 0.125,
      "url": "https://anymodel.org/en/models/qwen3-7-max",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "grok-4-7": {
      "anbieter": "AnyModel",
      "roh_id": "xai/grok-4.7",
      "slug": "grok-4-7",
      "name": "grok-4.7",
      "context": 500000,
      "price": 0.1,
      "url": "https://anymodel.org/en/models/grok-4-7",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "grok-4-6": {
      "anbieter": "AnyModel",
      "roh_id": "xai/grok-4.6",
      "slug": "grok-4-6",
      "name": "grok-4.6",
      "context": 500000,
      "price": 0.1,
      "url": "https://anymodel.org/en/models/grok-4-6",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "claude-haiku-4-5-20251001": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-haiku-4-5-20251001",
      "slug": null,
      "name": "claude-haiku-4-5-20251001",
      "context": 200000,
      "price": 0.095,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.08
    },
    "claude-sonnet-4-5-20250929": {
      "anbieter": "AnyModel",
      "roh_id": "cc/claude-sonnet-4-5-20250929",
      "slug": null,
      "name": "claude-sonnet-4-5-20250929",
      "context": 200000,
      "price": 0.14,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.12
    },
    "grok-4-5": {
      "anbieter": "AnyModel",
      "roh_id": "gcli/grok-4.5",
      "slug": null,
      "name": "grok-4.5",
      "context": 500000,
      "price": 0.1,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "grok-4-3": {
      "anbieter": "AnyModel",
      "roh_id": "xai/grok-4.3",
      "slug": null,
      "name": "grok-4.3",
      "context": 1000000,
      "price": 0.05,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "grok-4-20-0309-reasoning": {
      "anbieter": "AnyModel",
      "roh_id": "xai/grok-4.20-0309-reasoning",
      "slug": null,
      "name": "grok-4.20-0309-reasoning",
      "context": 1000000,
      "price": 0.05,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "grok-4-20-0309-non-reasoning": {
      "anbieter": "AnyModel",
      "roh_id": "xai/grok-4.20-0309-non-reasoning",
      "slug": null,
      "name": "grok-4.20-0309-non-reasoning",
      "context": 1000000,
      "price": 0.05,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "grok-4-20-multi-agent-0309": {
      "anbieter": "AnyModel",
      "roh_id": "xai/grok-4.20-multi-agent-0309",
      "slug": null,
      "name": "grok-4.20-multi-agent-0309",
      "context": 1000000,
      "price": 0.1,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gemini-3-1-flash-lite-preview": {
      "anbieter": "AnyModel",
      "roh_id": "ag/gemini-3.1-flash-lite-preview",
      "slug": null,
      "name": "gemini-3.1-flash-lite-preview",
      "context": 1048576,
      "price": 0.03,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gemini-2-5-flash": {
      "anbieter": "AnyModel",
      "roh_id": "ag/gemini-2.5-flash",
      "slug": null,
      "name": "gemini-2.5-flash",
      "context": 1048576,
      "price": 0.03,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gemini-2-5-flash-lite": {
      "anbieter": "AnyModel",
      "roh_id": "ag/gemini-2.5-flash-lite",
      "slug": null,
      "name": "gemini-2.5-flash-lite",
      "context": 1048576,
      "price": 0.03,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "grok-4-7-build-fast": {
      "anbieter": "AnyModel",
      "roh_id": "gcli/grok-4.7-build-fast",
      "slug": null,
      "name": "grok-4.7-build-fast",
      "context": 500000,
      "price": 0.1,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gemini-3-5-flash-lite": {
      "anbieter": "AnyModel",
      "roh_id": "ag/gemini-3.5-flash-lite",
      "slug": null,
      "name": "gemini-3.5-flash-lite",
      "context": 1048576,
      "price": 0.03,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-11-26"
    },
    "gemini-2-5-flash-thinking": {
      "anbieter": "AnyModel",
      "roh_id": "ag/gemini-2.5-flash-thinking",
      "slug": null,
      "name": "gemini-2.5-flash-thinking",
      "context": 1048576,
      "price": 0.03,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-11-26"
    },
    "gpt-6-2-sol-review": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-6.2-sol-review",
      "slug": null,
      "name": "gpt-6.2-sol-review",
      "context": 1050000,
      "price": 0.125,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-6-1-sol-review": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-6.1-sol-review",
      "slug": null,
      "name": "gpt-6.1-sol-review",
      "context": 1050000,
      "price": 0.1,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-6-1-terra-review": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-6.1-terra-review",
      "slug": null,
      "name": "gpt-6.1-terra-review",
      "context": 1050000,
      "price": 0.075,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-6-sol-review": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-6-sol-review",
      "slug": null,
      "name": "gpt-6-sol-review",
      "context": 1050000,
      "price": 0.1,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-6-luna-review": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-6-luna-review",
      "slug": null,
      "name": "gpt-6-luna-review",
      "context": 1050000,
      "price": 0.0375,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-sol-review": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-5.6-sol-review",
      "slug": null,
      "name": "gpt-5.6-sol-review",
      "context": 1050000,
      "price": 0.125,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-terra-review": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-5.6-terra-review",
      "slug": null,
      "name": "gpt-5.6-terra-review",
      "context": 1050000,
      "price": 0.075,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "gpt-5-6-luna-review": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-5.6-luna-review",
      "slug": null,
      "name": "gpt-5.6-luna-review",
      "context": 1050000,
      "price": 0.0375,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "glm-5": {
      "anbieter": "AnyModel",
      "roh_id": "glm/glm-5",
      "slug": null,
      "name": "glm-5",
      "context": 0,
      "price": 0.025,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "deepseek-3-2": {
      "anbieter": "AnyModel",
      "roh_id": "aws/deepseek-3.2",
      "slug": null,
      "name": "deepseek-3.2",
      "context": 164000,
      "price": 0.0005,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-26",
      "vorher": 0.01
    },
    "minimax-m2-5": {
      "anbieter": "AnyModel",
      "roh_id": "aws/minimax-m2.5",
      "slug": null,
      "name": "minimax-m2.5",
      "context": 196000,
      "price": 0.0005,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-26",
      "vorher": 0.01
    },
    "minimax-m2-1": {
      "anbieter": "AnyModel",
      "roh_id": "aws/minimax-m2.1",
      "slug": null,
      "name": "minimax-m2.1",
      "context": 196000,
      "price": 0.00038,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-26",
      "vorher": 0.0075
    },
    "qwen3-coder-next": {
      "anbieter": "AnyModel",
      "roh_id": "aws/qwen3-coder-next",
      "slug": null,
      "name": "qwen3-coder-next",
      "context": 256000,
      "price": 0.00025,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-26",
      "vorher": 0.005
    },
    "amazon-ergo": {
      "anbieter": "AnyModel",
      "roh_id": "aws/amazon-ergo",
      "slug": null,
      "name": "amazon-ergo",
      "context": 1000000,
      "price": 0.00125,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "seit": "2026-12-26",
      "vorher": 0.025
    },
    "kimi-for-coding": {
      "anbieter": "AnyModel",
      "roh_id": "kmc/kimi-for-coding",
      "slug": null,
      "name": "kimi-for-coding",
      "context": 262144,
      "price": 0.075,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "k3": {
      "anbieter": "AnyModel",
      "roh_id": "kmc/k3",
      "slug": null,
      "name": "k3",
      "context": 262144,
      "price": 0.15,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "k3-1-pro": {
      "anbieter": "AnyModel",
      "roh_id": "kmc/k3.1-pro",
      "slug": null,
      "name": "k3.1-pro",
      "context": 262144,
      "price": 0.2,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "k2-6": {
      "anbieter": "AnyModel",
      "roh_id": "kmc/k2.6",
      "slug": null,
      "name": "k2.6",
      "context": 262144,
      "price": 0.1,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "qwen3-7-plus": {
      "anbieter": "AnyModel",
      "roh_id": "qwen/qwen3.7-plus",
      "slug": null,
      "name": "qwen3.7-plus",
      "context": 1000000,
      "price": 0.125,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ],
      "vorher": 0.085
    },
    "glm-5-2": {
      "anbieter": "AnyModel",
      "roh_id": "glm/glm-5.2",
      "slug": null,
      "name": "glm-5.2",
      "context": 0,
      "price": 0.075,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "glm-5-1": {
      "anbieter": "AnyModel",
      "roh_id": "glm/glm-5.1",
      "slug": null,
      "name": "glm-5.1",
      "context": 0,
      "price": 0.15,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "glm-4-7": {
      "anbieter": "AnyModel",
      "roh_id": "glm/glm-4.7",
      "slug": null,
      "name": "glm-4.7",
      "context": 0,
      "price": 0.015,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "glm-4-6v": {
      "anbieter": "AnyModel",
      "roh_id": "glm/glm-4.6v",
      "slug": null,
      "name": "glm-4.6v",
      "context": 0,
      "price": 0.015,
      "url": "https://anymodel.org/en/pricing",
      "einzeln": true,
      "typ": [
        "text"
      ]
    },
    "media-grok-imagine-video": {
      "anbieter": "AnyModel",
      "roh_id": "grok-imagine-video",
      "slug": null,
      "name": "Grok Imagine Video (480p+)",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.00625,
      "einheit": "second",
      "media": true,
      "hinweis": "480p $0.0063/s · 720p $0.0088/s",
      "url": "https://anymodel.org/en/pricing",
      "faeh": []
    },
    "media-grok-imagine-video-1-5": {
      "anbieter": "AnyModel",
      "roh_id": "grok-imagine-video-1-5",
      "slug": null,
      "name": "Grok Imagine Video 1.5 (480p+)",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.01,
      "einheit": "second",
      "media": true,
      "hinweis": "480p $0.0100/s · 720p $0.0175/s · 1080p $0.0312/s",
      "url": "https://anymodel.org/en/pricing",
      "faeh": []
    },
    "media-grok-imagine-video-1-5-lite": {
      "anbieter": "AnyModel",
      "roh_id": "grok-imagine-video-1-5-lite",
      "slug": null,
      "name": "Grok Imagine Video 1.5 Lite (480p+)",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0025,
      "einheit": "second",
      "media": true,
      "hinweis": "480p $0.0025/s · 720p $0.0038/s · 1080p $0.0175/s",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "seit": "2026-12-25"
    },
    "media-grok-imagine-image": {
      "anbieter": "AnyModel",
      "roh_id": "xai/grok-imagine-image",
      "slug": null,
      "name": "grok-imagine-image",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00051,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "vorher": 0.0025
    },
    "media-grok-imagine-image-2-0": {
      "anbieter": "AnyModel",
      "roh_id": "xai/grok-imagine-image-2.0",
      "slug": null,
      "name": "grok-imagine-image-2.0",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00101,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "vorher": 0.005
    },
    "media-grok-imagine-image-quality": {
      "anbieter": "AnyModel",
      "roh_id": "xai/grok-imagine-image-quality",
      "slug": null,
      "name": "grok-imagine-image-quality",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00127,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "vorher": 0.025
    },
    "media-gpt-image-2-5": {
      "anbieter": "AnyModel",
      "roh_id": "anymedia/gpt-image-2.5",
      "slug": null,
      "name": "gpt-image-2.5",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00659,
      "einheit": "image",
      "media": true,
      "geschaetzt": false,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": []
    },
    "media-gpt-image-2-6": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-image-2.6",
      "slug": null,
      "name": "gpt-image-2.6",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0011,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "vorher": 0.00543
    },
    "media-gpt-image-2": {
      "anbieter": "AnyModel",
      "roh_id": "cx/gpt-image-2",
      "slug": null,
      "name": "gpt-image-2",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00134,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "vorher": 0.00663
    },
    "media-seedream-4-5": {
      "anbieter": "AnyModel",
      "roh_id": "anymedia/seedream-4.5",
      "slug": null,
      "name": "seedream-4.5",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00101,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "seit": "2026-11-28",
      "vorher": 0.005
    },
    "media-seedream-4-7": {
      "anbieter": "AnyModel",
      "roh_id": "anymedia/seedream-4.7",
      "slug": null,
      "name": "seedream-4.7",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00114,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "vorher": 0.00563
    },
    "media-seedream-5-lite": {
      "anbieter": "AnyModel",
      "roh_id": "anymedia/seedream-5-lite",
      "slug": null,
      "name": "seedream-5-lite",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00167,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "vorher": 0.00823
    },
    "media-seedream-5-pro": {
      "anbieter": "AnyModel",
      "roh_id": "anymedia/seedream-5-pro",
      "slug": null,
      "name": "seedream-5-pro",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00301,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "vorher": 0.01485
    },
    "media-gpt-image-2-5-fast": {
      "anbieter": "AnyModel",
      "roh_id": "anymedia/gpt-image-2.5-fast",
      "slug": null,
      "name": "gpt-image-2.5-fast",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00659,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "seit": "2026-12-09"
    },
    "media-lucid-origin": {
      "anbieter": "AnyModel",
      "roh_id": "anymedia/lucid-origin",
      "slug": null,
      "name": "lucid-origin",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00051,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "seit": "2026-12-09",
      "vorher": 0.0025
    },
    "media-z-image-turbo": {
      "anbieter": "AnyModel",
      "roh_id": "anymedia/z-image-turbo",
      "slug": null,
      "name": "z-image-turbo",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00038,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "seit": "2026-12-09",
      "vorher": 0.00188
    },
    "media-craft-v1": {
      "anbieter": "AnyModel",
      "roh_id": "anymedia/craft-v1",
      "slug": null,
      "name": "craft-v1",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00177,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "seit": "2026-12-09",
      "vorher": 0.0025
    },
    "media-muse-image": {
      "anbieter": "AnyModel",
      "roh_id": "anymedia/muse-image",
      "slug": null,
      "name": "muse-image",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00177,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "seit": "2026-12-09",
      "vorher": 0.0025
    },
    "media-fibo-2": {
      "anbieter": "AnyModel",
      "roh_id": "anymedia/fibo-2",
      "slug": null,
      "name": "fibo-2",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 6e-05,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "vorher": 0.0003
    },
    "media-fibo-lite": {
      "anbieter": "AnyModel",
      "roh_id": "anymedia/fibo-lite",
      "slug": null,
      "name": "fibo-lite",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 4e-05,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "vorher": 0.0002
    },
    "media-nano-banana-2": {
      "anbieter": "AnyModel",
      "roh_id": "flow/nano-banana-2",
      "slug": null,
      "name": "nano-banana-2",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0017,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "vorher": 0.00838
    },
    "media-nano-banana-3": {
      "anbieter": "AnyModel",
      "roh_id": "flow/nano-banana-3",
      "slug": null,
      "name": "nano-banana-3",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.00128,
      "einheit": "image",
      "media": true,
      "geschaetzt": true,
      "hinweis": "1024×1024 · medium",
      "url": "https://anymodel.org/en/pricing",
      "faeh": [],
      "seit": "2026-12-14"
    }
  },
  "nanogpt": {
    "particle-1": {
      "anbieter": "NanoGPT",
      "roh_id": "particle-ai/particle-1",
      "name": "Particle-1",
      "entwickler": "particle-ai",
      "context": 1048576,
      "in": 0.25,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "ember-1": {
      "anbieter": "NanoGPT",
      "roh_id": "fireworks/ember-1",
      "name": "Ember 1",
      "entwickler": "fireworks",
      "context": 1048576,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "ternary-bonsai-2-9b": {
      "anbieter": "NanoGPT",
      "roh_id": "prism-ml/ternary-bonsai-2-9b",
      "name": "Ternary Bonsai2 9B",
      "entwickler": "prism-ml",
      "context": 262144,
      "in": 0.08,
      "out": 0.13,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "ternary-bonsai-2-27b": {
      "anbieter": "NanoGPT",
      "roh_id": "prism-ml/ternary-bonsai-2-27b",
      "name": "Ternary Bonsai 2 27B",
      "entwickler": "prism-ml",
      "context": 262144,
      "in": 0.075,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-pro-qwen3-5-9b-uncensored-heretic": {
      "anbieter": "NanoGPT",
      "roh_id": "xtools-at/deepseek-v4-pro-qwen3.5-9b-uncensored-heretic",
      "name": "DeepSeek V4 Pro Qwen3.5 9B Uncensored Heretic",
      "entwickler": "xtools-at",
      "context": 32768,
      "in": 0.28,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen4-35b-a3b-uncensored": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/qwen4-35b-a3b-uncensored",
      "name": "Qwen4 35B A3B Uncensored TEE",
      "entwickler": "tee",
      "context": 1048576,
      "in": 0.06,
      "out": 0.36,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-05",
      "vorher": 0.1
    },
    "qwen4-35b-a3b": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen4-35b-a3b",
      "name": "Qwen4 35B A3B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.0225,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-05",
      "vorher": 0.045
    },
    "qwen4-35b-a3b-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "dealignai/qwen4-35b-a3b-abliterated",
      "name": "Qwen4 35B A3B Abliterated (DealignAI)",
      "entwickler": "dealignai",
      "context": 262144,
      "in": 0.05,
      "out": 0.16,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-06",
      "vorher": 0.2
    },
    "schematron-v2-small": {
      "anbieter": "NanoGPT",
      "roh_id": "inference-net/schematron-v2-small",
      "name": "Schematron V2 Small",
      "entwickler": "inference-net",
      "context": 128000,
      "in": 0.05,
      "out": 0.23,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "schematron-v2-turbo": {
      "anbieter": "NanoGPT",
      "roh_id": "inference-net/schematron-v2-turbo",
      "name": "Schematron V2 Turbo",
      "entwickler": "inference-net",
      "context": 128000,
      "in": 0.03,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mistral-small-24b-instruct-2501": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/mistral-small-24b-instruct-2501",
      "name": "Mistral Small 3 24B (2501)",
      "entwickler": "Mistral",
      "context": 32768,
      "in": 0.1155,
      "out": 0.3465,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "lightonocr-2-1b": {
      "anbieter": "NanoGPT",
      "roh_id": "lightonai/LightOnOCR-2-1B",
      "name": "LightOnOCR 2",
      "entwickler": "lightonai",
      "context": 32768,
      "in": 0.1785,
      "out": 0.3465,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "muse-wonder": {
      "anbieter": "NanoGPT",
      "roh_id": "meta/muse-wonder",
      "name": "Muse Wonder",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "muse-ember": {
      "anbieter": "NanoGPT",
      "roh_id": "meta/muse-ember",
      "name": "Muse Ember",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.1,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "muse-ember-1-1": {
      "anbieter": "NanoGPT",
      "roh_id": "meta/muse-ember-1.1",
      "name": "Muse Ember 1.1",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.07,
      "out": 0.35,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "muse-spark-open": {
      "anbieter": "NanoGPT",
      "roh_id": "meta/muse-spark-open",
      "name": "Muse Spark Open",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 1.25,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "muse-spark-1-3": {
      "anbieter": "NanoGPT",
      "roh_id": "meta/muse-spark-1.3",
      "name": "Muse Spark 1.3",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 1.25,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mercury-3": {
      "anbieter": "NanoGPT",
      "roh_id": "inception/mercury-3",
      "name": "Mercury 3",
      "entwickler": "inception",
      "context": 1000000,
      "in": 0.1,
      "out": 0.35,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mercury-2-5-preview": {
      "anbieter": "NanoGPT",
      "roh_id": "inception/mercury-2.5-preview",
      "name": "Mercury 2.5 Preview",
      "entwickler": "inception",
      "context": 260000,
      "in": 0.04,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "granite-4-2-8b": {
      "anbieter": "NanoGPT",
      "roh_id": "ibm-granite/granite-4.2-8b",
      "name": "Granite 4.2 8B",
      "entwickler": "ibm-granite",
      "context": 131072,
      "in": 0.06,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "hy4": {
      "anbieter": "NanoGPT",
      "roh_id": "tencent/hy4",
      "name": "Tencent Hy4",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 0.417,
      "out": 1.2505,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "hy4-1-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/hy4.1-flash",
      "name": "Tencent Hy4.1 Flash TEE",
      "entwickler": "tee",
      "context": 1048576,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.035
    },
    "hy4-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "tencent/hy4-flash",
      "name": "Tencent Hy4 Flash",
      "entwickler": "Tencent",
      "context": 1000000,
      "in": 0.07,
      "out": 0.281,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.035
    },
    "glm-5-3-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/glm-5.3-flash",
      "name": "GLM 5.3 Flash TEE",
      "entwickler": "tee",
      "context": 1048576,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-max-prime": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-max-prime",
      "name": "Qwen3.8 Max Prime",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 4.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-27b-cybersecurity": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-27b-cybersecurity",
      "name": "Qwen 3.8 27B Cybersecurity",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.1,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-it-cybersecurity": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemma-4-26b-a4b-it-cybersecurity",
      "name": "Gemma 4 26B A4B Cybersecurity",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.1056,
      "out": 0.3344,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5-3-flashx-legal": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5.3-flashx-legal",
      "name": "GLM 5.3 FlashX Legal",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.37,
      "out": 1.25,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5-3-flash-cybersecurity": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5.3-flash-cybersecurity",
      "name": "GLM 5.3 Flash Cybersecurity",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5-3-flash-apex": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5.3-flash-apex",
      "name": "Apex Flash 1",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5-3-flash-apex-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5.3-flash-apex-abliterated",
      "name": "Apex Flash 1 Abliterated",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "nemotron-3-5-content-safety": {
      "anbieter": "NanoGPT",
      "roh_id": "nvidia/nemotron-3.5-content-safety",
      "name": "Nemotron 3.5 Content Safety",
      "entwickler": "NVIDIA",
      "context": 131072,
      "in": 0.05,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5-3-flash-uncensored": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5.3-flash-uncensored",
      "name": "GLM 5.3 Flash Uncensored",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.1568,
      "out": 0.5225,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.2
    },
    "glm-5-3-uncensored": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/glm-5.3-uncensored",
      "name": "GLM 5.3 Uncensored TEE",
      "entwickler": "tee",
      "context": 1048576,
      "in": 1.4,
      "out": 4.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 1.25
    },
    "ousia-1": {
      "anbieter": "NanoGPT",
      "roh_id": "hyperresearch/ousia-1",
      "name": "Ousia 1",
      "entwickler": "hyperresearch",
      "context": 128000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-vl-8b-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3-vl-8b-instruct",
      "name": "Qwen3 VL 8B Instruct",
      "entwickler": "Qwen",
      "context": 32768,
      "in": 0.25,
      "out": 0.75,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "hemmingway-1-5": {
      "anbieter": "NanoGPT",
      "roh_id": "hemmingway/hemmingway-1.5",
      "name": "Hemmingway-1.5",
      "entwickler": "hemmingway",
      "context": 262144,
      "in": 0.72,
      "out": 2.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-02"
    },
    "hemmingway-1": {
      "anbieter": "NanoGPT",
      "roh_id": "hemmingway/hemmingway-1",
      "name": "Hemmingway-1",
      "entwickler": "hemmingway",
      "context": 262144,
      "in": 0.72,
      "out": 2.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-02"
    },
    "toolcall": {
      "anbieter": "NanoGPT",
      "roh_id": "scaledown/toolcall",
      "name": "ScaleDown Toolcall",
      "entwickler": "scaledown",
      "context": 1000000,
      "in": 0.05,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-08"
    },
    "glm-5-3-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5.3-abliterated",
      "name": "GLM 5.3 Abliterated",
      "entwickler": "Z.ai",
      "context": 262144,
      "in": 0.429,
      "out": 1.452,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5-3-flash-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5.3-flash-abliterated",
      "name": "GLM 5.3 Flash Abliterated",
      "entwickler": "Z.ai",
      "context": 262144,
      "in": 0.242,
      "out": 0.88,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5-4-obliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "obliteratus/glm-5.4-obliterated",
      "name": "Obliteratus GLM 5.4 Obliterated",
      "entwickler": "obliteratus",
      "context": 262144,
      "in": 1.2,
      "out": 2.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-27"
    },
    "qwen3-8-27b-uncensored": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-27b-uncensored",
      "name": "Qwen 3.8 27B Uncensored",
      "entwickler": "Qwen",
      "context": 1048576,
      "in": 1.0,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-27b-queen": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-27b-queen",
      "name": "Qwen 3.8 27B Queen",
      "entwickler": "Qwen",
      "context": 1048576,
      "in": 0.25,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-27b-antislop": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-27b-antislop",
      "name": "Qwen 3.8 27B Antislop",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.1,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-27b-fimi": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-27b-fimi",
      "name": "Qwen 3.8 27B Fimi",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.1,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-27b-kimiko": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-27b-kimiko",
      "name": "Qwen 3.8 27B Kimiko",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.1,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-27b-kiwen": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-27b-kiwen",
      "name": "Qwen 3.8 27B Kiwen",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.1,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-27b-synthia": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-27b-synthia",
      "name": "Qwen 3.8 27B Synthia",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.1,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-27b-fable": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-27b-fable",
      "name": "Qwen 3.8 27B Fable",
      "entwickler": "Qwen",
      "context": 1048576,
      "in": 0.25,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-27b-uncensored:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-27b-uncensored:thinking",
      "name": "Qwen 3.8 27B Uncensored Thinking",
      "entwickler": "Qwen",
      "context": 1048576,
      "in": 1.0,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-meromero-v2": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-MeroMero-v2",
      "name": "Gemma 4 31B MeroMero v2",
      "entwickler": "",
      "context": 262144,
      "in": 0.1,
      "out": 0.45,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-meromero-v2:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-MeroMero-v2:thinking",
      "name": "Gemma 4 31B MeroMero v2 Thinking",
      "entwickler": "",
      "context": 262144,
      "in": 0.1,
      "out": 0.45,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-meromero": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-26B-A4B-MeroMero",
      "name": "Gemma 4 26B A4B MeroMero",
      "entwickler": "",
      "context": 262144,
      "in": 0.12,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-meromero:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-26B-A4B-MeroMero:thinking",
      "name": "Gemma 4 26B A4B MeroMero Thinking",
      "entwickler": "",
      "context": 262144,
      "in": 0.12,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-it-musica": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-26b-a4b-it-musica",
      "name": "Gemma 4 26B A4B Musica",
      "entwickler": "",
      "context": 262144,
      "in": 0.12,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-it-shadowsiren": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-26b-a4b-it-shadowsiren",
      "name": "Gemma 4 26B A4B Shadow Siren",
      "entwickler": "",
      "context": 262144,
      "in": 0.12,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-it-chimerax": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-26b-a4b-it-chimerax",
      "name": "Gemma 4 26B A4B Chimera X",
      "entwickler": "",
      "context": 262144,
      "in": 0.12,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-it-chimeraxheretic": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-26b-a4b-it-chimeraxheretic",
      "name": "Gemma 4 26B A4B Chimera X Heretic",
      "entwickler": "",
      "context": 262144,
      "in": 0.12,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-it-luminous": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-26b-a4b-it-luminous",
      "name": "Gemma 4 26B A4B Luminous Mirror",
      "entwickler": "",
      "context": 262144,
      "in": 0.12,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-it-darksoul": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-26b-a4b-it-darksoul",
      "name": "Gemma 4 26B A4B Dark Soul",
      "entwickler": "",
      "context": 262144,
      "in": 0.12,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-it-moonlight": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-26b-a4b-it-moonlight",
      "name": "Gemma 4 26B A4B Moonlight Dusk",
      "entwickler": "",
      "context": 262144,
      "in": 0.12,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-it-opusdistill": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-26b-a4b-it-opusdistill",
      "name": "Gemma 4 26B A4B Opus Distill",
      "entwickler": "",
      "context": 262144,
      "in": 0.12,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-it-fabled": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-31b-it-fabled",
      "name": "Gemma 4 31B Fabled",
      "entwickler": "",
      "context": 262144,
      "in": 0.1,
      "out": 0.45,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-it-darkidol": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-31b-it-darkidol",
      "name": "Gemma 4 31B DarkIdol",
      "entwickler": "",
      "context": 262144,
      "in": 0.1,
      "out": 0.45,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-it-garnet": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-31b-it-garnet",
      "name": "Gemma 4 31B Garnet",
      "entwickler": "",
      "context": 262144,
      "in": 0.1,
      "out": 0.45,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-it-novelist": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-31b-it-novelist",
      "name": "Gemma 4 31B Novelist",
      "entwickler": "",
      "context": 262144,
      "in": 0.1,
      "out": 0.45,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-it-isometry": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-31b-it-isometry",
      "name": "Gemma 4 31B Isometry",
      "entwickler": "",
      "context": 262144,
      "in": 0.1,
      "out": 0.45,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-it-gembrain": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-31b-it-gembrain",
      "name": "Gemma 4 31B Gembrain",
      "entwickler": "",
      "context": 262144,
      "in": 0.1,
      "out": 0.45,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-it-gemsicle": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-31b-it-gemsicle",
      "name": "Gemma 4 31B Gemsicle",
      "entwickler": "",
      "context": 262144,
      "in": 0.1,
      "out": 0.45,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-it-scarlet": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-31b-it-scarlet",
      "name": "Gemma 4 31B Scarlet",
      "entwickler": "",
      "context": 262144,
      "in": 0.1,
      "out": 0.45,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-27b": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/qwen3.8-27b",
      "name": "Qwen3.8 27B TEE",
      "entwickler": "tee",
      "context": 262144,
      "in": 0.2,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-27b:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-27b:thinking",
      "name": "Qwen3.8 27B Thinking",
      "entwickler": "Qwen",
      "context": 1048576,
      "in": 0.15,
      "out": 0.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.2
    },
    "gemma-4-12b-it": {
      "anbieter": "NanoGPT",
      "roh_id": "gemma-4-12b-it",
      "name": "Gemma 4 12B Instruct",
      "entwickler": "",
      "context": 32768,
      "in": 0.05,
      "out": 0.25,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "orcacyber-inkling-2-mini": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-inkling-2-mini",
      "name": "OrcaCyber Inkling 2 Mini",
      "entwickler": "orca",
      "context": 1048064,
      "in": 0.2,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-11-23"
    },
    "orcacyber-hy4-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-hy4-flash",
      "name": "OrcaCyber Hy4 Flash",
      "entwickler": "orca",
      "context": 1048064,
      "in": 0.07,
      "out": 0.281,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-11-23"
    },
    "orcacyber-ling-3-2-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-ling-3.2-flash",
      "name": "OrcaCyber Ling 3.2 Flash",
      "entwickler": "orca",
      "context": 1048064,
      "in": 0.6,
      "out": 1.8,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-11-23"
    },
    "orcacyber-step-5-preview": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-step-5-preview",
      "name": "OrcaCyber Step 5 Preview",
      "entwickler": "orca",
      "context": 999488,
      "in": 2.0,
      "out": 5.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-11-23"
    },
    "orcacyber-glm-5-3": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-glm-5.3",
      "name": "OrcaCyber GLM 5.3",
      "entwickler": "orca",
      "context": 999488,
      "in": 3.0,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "orcacyber-hy4": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-hy4",
      "name": "OrcaCyber Hy4",
      "entwickler": "orca",
      "context": 1048064,
      "in": 0.8,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "orcacyber-ultra-1-0": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-ultra-1.0",
      "name": "OrcaCyber Ultra 1.0",
      "entwickler": "orca",
      "context": 1048064,
      "in": 5.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "orcacyber-zero-1-0": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-zero-1.0",
      "name": "OrcaCyber Zero 1.0",
      "entwickler": "orca",
      "context": 999488,
      "in": 3.0,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "orcacyber-ergo-1-0": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-ergo-1.0",
      "name": "OrcaCyber Ergo 1.0",
      "entwickler": "orca",
      "context": 1048064,
      "in": 1.5,
      "out": 4.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-06"
    },
    "orcacyber-qwen4-35b-a3b": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-qwen4-35b-a3b",
      "name": "OrcaCyber Qwen4 35B A3B",
      "entwickler": "orca",
      "context": 1048064,
      "in": 0.18,
      "out": 1.08,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "orcacyber-glm-5-4": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-glm-5.4",
      "name": "OrcaCyber GLM 5.4",
      "entwickler": "orca",
      "context": 1048064,
      "in": 2.1,
      "out": 6.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-26"
    },
    "orcacyber-flash-1214": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-flash-1214",
      "name": "OrcaCyber Flash 1214",
      "entwickler": "orca",
      "context": 1048064,
      "in": 1.6,
      "out": 3.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-15"
    },
    "orcacyber-zero-1-5": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-zero-1.5",
      "name": "OrcaCyber Zero 1.5",
      "entwickler": "orca",
      "context": 999488,
      "in": 3.0,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "orcacyber-minimax-m3-1-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-minimax-m3.1-flash",
      "name": "OrcaCyber MiniMax M3.1 Flash",
      "entwickler": "orca",
      "context": 261632,
      "in": 0.8,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "orcacyber-qwen3-8-flash-next": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-qwen3.8-flash-next",
      "name": "OrcaCyber Qwen3.8 Flash Next",
      "entwickler": "orca",
      "context": 261632,
      "in": 0.8,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "orcacyber-k3-1-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-k3.1-pro",
      "name": "OrcaCyber K3.1 Pro",
      "entwickler": "orca",
      "context": 1048064,
      "in": 2.5,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 2.0
    },
    "orcacyber-flash-1-0": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-flash-1.0",
      "name": "OrcaCyber DeepSeek V4.1 Flash",
      "entwickler": "orca",
      "context": 1048064,
      "in": 0.8,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "orcacyber-flash-1-0:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-flash-1.0:thinking",
      "name": "OrcaCyber DeepSeek V4.1 Flash Thinking",
      "entwickler": "orca",
      "context": 1048064,
      "in": 0.8,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "orcacyber-glm-5-3-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-glm-5.3-flash",
      "name": "OrcaCyber GLM 5.3 Flash",
      "entwickler": "orca",
      "context": 1048064,
      "in": 0.8,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "orcacyber-mimo-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "orca/orcacyber-mimo-flash",
      "name": "OrcaCyber MiMo V2.6 Flash",
      "entwickler": "orca",
      "context": 1048064,
      "in": 0.8,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-1-flash-uncensored": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4.1-flash-uncensored",
      "name": "DeepSeek V4.1 Flash Uncensored",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.3135,
      "out": 1.254,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.33
    },
    "deepseek-v4-1-flash-uncensored:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4.1-flash-uncensored:thinking",
      "name": "DeepSeek V4.1 Flash Uncensored Thinking",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.3135,
      "out": 1.254,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.33
    },
    "deepseek-v4-1-flash-0910-uncensored": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4.1-flash-0910-uncensored",
      "name": "DeepSeek V4.1 Flash 0910 Uncensored",
      "entwickler": "DeepSeek",
      "context": 524288,
      "in": 0.33,
      "out": 1.32,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-1-flash-0910-uncensored:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4.1-flash-0910-uncensored:thinking",
      "name": "DeepSeek V4.1 Flash 0910 Uncensored Thinking",
      "entwickler": "DeepSeek",
      "context": 524288,
      "in": 0.33,
      "out": 1.32,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-1-flash-1017-uncensored": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4.1-flash-1017-uncensored",
      "name": "DeepSeek V4.1 Flash 1017 Uncensored",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.3135,
      "out": 1.254,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.33
    },
    "deepseek-v4-1-flash-1017-uncensored:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4.1-flash-1017-uncensored:thinking",
      "name": "DeepSeek V4.1 Flash 1017 Uncensored Thinking",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.3135,
      "out": 1.254,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.33
    },
    "deepseek-v4-1-flash-1017-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4.1-flash-1017-abliterated",
      "name": "DeepSeek V4.1 Flash 1017 Abliterated",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.1875,
      "out": 0.75,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.375
    },
    "deepseek-v4-1-flash-1017-abliterated:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4.1-flash-1017-abliterated:thinking",
      "name": "DeepSeek V4.1 Flash 1017 Abliterated Thinking",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.1875,
      "out": 0.75,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.375
    },
    "cyberheabsy": {
      "anbieter": "NanoGPT",
      "roh_id": "heabsy/cyberheabsy",
      "name": "CyberHeabsy",
      "entwickler": "heabsy",
      "context": 1048576,
      "in": 1.5,
      "out": 4.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-27b-uncensored-fast": {
      "anbieter": "NanoGPT",
      "roh_id": "heabsy/qwen3.8-27b-uncensored-fast",
      "name": "Qwen 3.8 27B Uncensored Fast by Heabsy",
      "entwickler": "heabsy",
      "context": 1048576,
      "in": 1.0,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-1-flash-1214-uncensored": {
      "anbieter": "NanoGPT",
      "roh_id": "dealignai/deepseek-v4.1-flash-1214-uncensored",
      "name": "DeepSeek V4.1 Flash 1214 Uncensored (DealignAI)",
      "entwickler": "dealignai",
      "context": 262144,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-16",
      "vorher": 0.12
    },
    "qwen4-35b-a3b-unc-fast": {
      "anbieter": "NanoGPT",
      "roh_id": "heabsy/qwen4-35b-a3b-unc-fast",
      "name": "Qwen4 35B A3B Uncensored Fast by Heabsy",
      "entwickler": "heabsy",
      "context": 1048576,
      "in": 0.181,
      "out": 1.0952,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-15"
    },
    "mimo-v2-6-flash-uncensored": {
      "anbieter": "NanoGPT",
      "roh_id": "xiaomi/mimo-v2.6-flash-uncensored",
      "name": "MiMo V2.6 Flash Uncensored",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 0.5,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mimo-v2-6-flash-uncensored:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "xiaomi/mimo-v2.6-flash-uncensored:thinking",
      "name": "MiMo V2.6 Flash Uncensored Thinking",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 0.5,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mimo-v2-6-flash-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "xiaomi/mimo-v2.6-flash-abliterated",
      "name": "MiMo V2.6 Flash Abliterated",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 0.5,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "pokee-isaac": {
      "anbieter": "NanoGPT",
      "roh_id": "pokee-isaac",
      "name": "Pokee-Isaac 28B",
      "entwickler": "",
      "context": 250000,
      "in": 0.15,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "abliterated-model": {
      "anbieter": "NanoGPT",
      "roh_id": "abliteration-ai/abliterated-model",
      "name": "Abliterated Model",
      "entwickler": "abliteration-ai",
      "context": 262144,
      "in": 1.0,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "abliterated-model-large": {
      "anbieter": "NanoGPT",
      "roh_id": "abliteration-ai/abliterated-model-large",
      "name": "Abliterated Model Large",
      "entwickler": "abliteration-ai",
      "context": 1000000,
      "in": 3.0,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "abliterated-model-large-v2": {
      "anbieter": "NanoGPT",
      "roh_id": "abliteration-ai/abliterated-model-large-v2",
      "name": "Abliterated Model Large V2",
      "entwickler": "abliteration-ai",
      "context": 1000000,
      "in": 3.0,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "abliterated-model-large-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "abliteration-ai/abliterated-model-large-flash",
      "name": "Abliterated Large Flash",
      "entwickler": "abliteration-ai",
      "context": 1048576,
      "in": 1.0,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "abliterated-model-large-flash-v2": {
      "anbieter": "NanoGPT",
      "roh_id": "abliteration-ai/abliterated-model-large-flash-v2",
      "name": "Abliterated Large Flash v2",
      "entwickler": "abliteration-ai",
      "context": 1048576,
      "in": 1.0,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-24"
    },
    "nemotron-3-5-super-vl": {
      "anbieter": "NanoGPT",
      "roh_id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nvidia Nemotron 3.5 Super VL",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.15,
      "out": 0.47,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "nemotron-3-5-lightning": {
      "anbieter": "NanoGPT",
      "roh_id": "nvidia/nemotron-3.5-lightning",
      "name": "Nvidia Nemotron 3.5 Lightning",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.05,
      "out": 0.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "nemotron-3-5-lightning:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "nvidia/nemotron-3.5-lightning:thinking",
      "name": "Nvidia Nemotron 3.5 Lightning Thinking",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.05,
      "out": 0.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "nemotron-3-ultra-550b-a55b": {
      "anbieter": "NanoGPT",
      "roh_id": "nvidia/nemotron-3-ultra-550b-a55b",
      "name": "Nvidia Nemotron 3 Ultra 550B",
      "entwickler": "NVIDIA",
      "context": 1000000,
      "in": 0.5,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "nemotron-3-ultra-550b-a55b:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "nvidia/nemotron-3-ultra-550b-a55b:thinking",
      "name": "Nvidia Nemotron 3 Ultra 550B Thinking",
      "entwickler": "NVIDIA",
      "context": 1000000,
      "in": 0.5,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-6-27b": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.6-27b",
      "name": "Qwen3.6 27B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.203,
      "out": 2.24,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.25
    },
    "glimpse": {
      "anbieter": "NanoGPT",
      "roh_id": "elorian/glimpse",
      "name": "Elorian Glimpse",
      "entwickler": "elorian",
      "context": 262144,
      "in": 0.63,
      "out": 3.15,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "lfm-2-5-24b-a2b": {
      "anbieter": "NanoGPT",
      "roh_id": "liquid/lfm-2.5-24b-a2b",
      "name": "LFM2.5 24B A2B",
      "entwickler": "liquid",
      "context": 128000,
      "in": 0.05,
      "out": 0.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "muse-glimmer-30b": {
      "anbieter": "NanoGPT",
      "roh_id": "meta/muse-glimmer-30b",
      "name": "Muse Glimmer 30B",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.35,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "muse-spark-1-2": {
      "anbieter": "NanoGPT",
      "roh_id": "meta/muse-spark-1.2",
      "name": "Muse Spark 1.2",
      "entwickler": "Meta",
      "context": 1000000,
      "in": 1.25,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "muse-spark-1-1": {
      "anbieter": "NanoGPT",
      "roh_id": "meta/muse-spark-1.1",
      "name": "Muse Spark 1.1",
      "entwickler": "Meta",
      "context": 1000000,
      "in": 1.25,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "longcat-2-5": {
      "anbieter": "NanoGPT",
      "roh_id": "meituan/longcat-2.5",
      "name": "LongCat 2.5",
      "entwickler": "meituan",
      "context": 1048576,
      "in": 0.7875,
      "out": 3.0975,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "longcat-2-0": {
      "anbieter": "NanoGPT",
      "roh_id": "longcat-2.0",
      "name": "LongCat 2.0",
      "entwickler": "",
      "context": 1000000,
      "in": 0.75,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "longcat-2-0:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "longcat-2.0:thinking",
      "name": "LongCat 2.0 Thinking",
      "entwickler": "",
      "context": 1000000,
      "in": 0.75,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "step-5-preview": {
      "anbieter": "NanoGPT",
      "roh_id": "stepfun/step-5-preview",
      "name": "Step 5 Preview",
      "entwickler": "stepfun",
      "context": 1048576,
      "in": 1.0,
      "out": 2.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "step-5": {
      "anbieter": "NanoGPT",
      "roh_id": "stepfun/step-5",
      "name": "Step 5",
      "entwickler": "stepfun",
      "context": 1000000,
      "in": 1.0,
      "out": 2.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-05"
    },
    "step-3-7-flash:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "stepfun/step-3.7-flash:thinking",
      "name": "Step 3.7 Flash Thinking",
      "entwickler": "stepfun",
      "context": 262144,
      "in": 0.2,
      "out": 1.15,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "perceptron-mk1-5": {
      "anbieter": "NanoGPT",
      "roh_id": "perceptron/perceptron-mk1.5",
      "name": "Perceptron Mk1.5",
      "entwickler": "perceptron",
      "context": 36864,
      "in": 0.15,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "perceptron-mk1": {
      "anbieter": "NanoGPT",
      "roh_id": "perceptron/perceptron-mk1",
      "name": "Perceptron Mk1",
      "entwickler": "perceptron",
      "context": 32768,
      "in": 0.15,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "reka-edge-2603": {
      "anbieter": "NanoGPT",
      "roh_id": "reka/reka-edge-2603",
      "name": "Reka Edge 2603",
      "entwickler": "reka",
      "context": 16384,
      "in": 0.105,
      "out": 0.105,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "reka-flash-3": {
      "anbieter": "NanoGPT",
      "roh_id": "reka/reka-flash-3",
      "name": "Reka Flash 3",
      "entwickler": "reka",
      "context": 65536,
      "in": 0.105,
      "out": 0.21,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "doubao-seed-character": {
      "anbieter": "NanoGPT",
      "roh_id": "bytedance/doubao-seed-character",
      "name": "Doubao Seed Character",
      "entwickler": "bytedance",
      "context": 128000,
      "in": 0.15,
      "out": 0.37,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "beam-1-0": {
      "anbieter": "NanoGPT",
      "roh_id": "reflection/beam-1.0",
      "name": "Beam 1.0 501B A23B",
      "entwickler": "reflection",
      "context": 1048576,
      "in": 0.5,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "inkling": {
      "anbieter": "NanoGPT",
      "roh_id": "thinkingmachines/inkling",
      "name": "Inkling",
      "entwickler": "thinkingmachines",
      "context": 1048000,
      "in": 1.35,
      "out": 5.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 1.0
    },
    "inkling:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "thinkingmachines/inkling:thinking",
      "name": "Inkling Thinking",
      "entwickler": "thinkingmachines",
      "context": 1048000,
      "in": 1.35,
      "out": 5.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 1.0
    },
    "auto-model-basic": {
      "anbieter": "NanoGPT",
      "roh_id": "auto-model-basic",
      "name": "Auto model (Basic)",
      "entwickler": "",
      "context": 1000000,
      "in": 9.996,
      "out": 19.992,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "auto-model-standard": {
      "anbieter": "NanoGPT",
      "roh_id": "auto-model-standard",
      "name": "Auto model (Standard)",
      "entwickler": "",
      "context": 1000000,
      "in": 9.996,
      "out": 19.992,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "auto-model-premium": {
      "anbieter": "NanoGPT",
      "roh_id": "auto-model-premium",
      "name": "Auto model (Premium)",
      "entwickler": "",
      "context": 1000000,
      "in": 9.996,
      "out": 19.992,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "coding-router": {
      "anbieter": "NanoGPT",
      "roh_id": "nanogpt/coding-router",
      "name": "Coding Router",
      "entwickler": "nanogpt",
      "context": 1000000,
      "in": 1.1,
      "out": 2.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "coding-router:low": {
      "anbieter": "NanoGPT",
      "roh_id": "nanogpt/coding-router:low",
      "name": "Coding Router Low",
      "entwickler": "nanogpt",
      "context": 1000000,
      "in": 0.14,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "coding-router:medium": {
      "anbieter": "NanoGPT",
      "roh_id": "nanogpt/coding-router:medium",
      "name": "Coding Router Medium",
      "entwickler": "nanogpt",
      "context": 1000000,
      "in": 0.14,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "coding-router:high": {
      "anbieter": "NanoGPT",
      "roh_id": "nanogpt/coding-router:high",
      "name": "Coding Router High",
      "entwickler": "nanogpt",
      "context": 1000000,
      "in": 1.1,
      "out": 2.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "coding-router:max": {
      "anbieter": "NanoGPT",
      "roh_id": "nanogpt/coding-router:max",
      "name": "Coding Router Max",
      "entwickler": "nanogpt",
      "context": 1000000,
      "in": 5.0,
      "out": 30.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claw-high": {
      "anbieter": "NanoGPT",
      "roh_id": "claw-high",
      "name": "Claw High",
      "entwickler": "",
      "context": 1048576,
      "in": 0.6,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claw-medium": {
      "anbieter": "NanoGPT",
      "roh_id": "claw-medium",
      "name": "Claw Medium",
      "entwickler": "",
      "context": 1048576,
      "in": 0.6,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claw-low": {
      "anbieter": "NanoGPT",
      "roh_id": "claw-low",
      "name": "Claw Low",
      "entwickler": "",
      "context": 1048576,
      "in": 0.6,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "hermes-high": {
      "anbieter": "NanoGPT",
      "roh_id": "hermes-high",
      "name": "Hermes High",
      "entwickler": "",
      "context": 1048576,
      "in": 0.6,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "hermes-medium": {
      "anbieter": "NanoGPT",
      "roh_id": "hermes-medium",
      "name": "Hermes Medium",
      "entwickler": "",
      "context": 1048576,
      "in": 0.6,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "hermes-low": {
      "anbieter": "NanoGPT",
      "roh_id": "hermes-low",
      "name": "Hermes Low",
      "entwickler": "",
      "context": 1048576,
      "in": 0.6,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "universal-summarizer": {
      "anbieter": "NanoGPT",
      "roh_id": "universal-summarizer",
      "name": "Universal Summarizer",
      "entwickler": "",
      "context": 0,
      "in": 30.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-oss-120b": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/gpt-oss-120b",
      "name": "GPT-OSS 120B TEE",
      "entwickler": "tee",
      "context": 131072,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-oss-safeguard-20b": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-oss-safeguard-20b",
      "name": "GPT OSS Safeguard 20B",
      "entwickler": "OpenAI",
      "context": 131072,
      "in": 0.075,
      "out": 0.3,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-oss-20b": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-oss-20b",
      "name": "GPT OSS 20B",
      "entwickler": "OpenAI",
      "context": 131072,
      "in": 0.03,
      "out": 0.14,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.018
    },
    "claude-opus-5-6": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-5.6",
      "name": "Claude Opus 5.6",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-24"
    },
    "claude-sonnet-5-6": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-sonnet-5.6",
      "name": "Claude Sonnet 5.6",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-24"
    },
    "claude-sonnet-5-5": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-sonnet-5.5",
      "name": "Claude Sonnet 5.5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-sonnet-5-5:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-sonnet-5.5:thinking",
      "name": "Claude Sonnet 5.5 Thinking",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-sonnet-5": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-sonnet-5",
      "name": "Claude Sonnet 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-sonnet-5:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-sonnet-5:thinking",
      "name": "Claude Sonnet 5 Thinking",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-sonnet-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-sonnet-latest",
      "name": "Claude Sonnet Latest",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-sonnet-4-5": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-sonnet-4.5",
      "name": "Claude Sonnet 4.5",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-sonnet-4-5:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-sonnet-4.5:thinking",
      "name": "Claude Sonnet 4.5 Thinking",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "devstral-small-2505": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/devstral-small-2505",
      "name": "Mistral Devstral Small 2505",
      "entwickler": "Mistral",
      "context": 32768,
      "in": 0.06,
      "out": 0.06,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-6-sol": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.6-sol",
      "name": "GPT 5.6 Sol",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-6-terra": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.6-terra",
      "name": "GPT 5.6 Terra",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-6-terra-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.6-terra-pro",
      "name": "GPT 5.6 Terra Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-6-luna": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.6-luna",
      "name": "GPT 5.6 Luna",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.2,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-6-luna-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.6-luna-pro",
      "name": "GPT 5.6 Luna Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.2,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-6-sol-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.6-sol-pro",
      "name": "GPT 5.6 Sol Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-astra": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6-astra",
      "name": "GPT 6 Astra",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 10.0,
      "out": 50.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-astra-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6-astra-pro",
      "name": "GPT 6 Astra Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 10.0,
      "out": 50.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-luna": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6-luna",
      "name": "GPT 6 Luna",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.1,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-luna-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6-luna-pro",
      "name": "GPT 6 Luna Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.1,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-1-terra": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6.1-terra",
      "name": "GPT 6.1 Terra",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-3-astra": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6.3-astra",
      "name": "GPT 6.3 Astra",
      "entwickler": "OpenAI",
      "context": 922000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-13"
    },
    "gpt-6-2-astra": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6.2-astra",
      "name": "GPT 6.2 Astra",
      "entwickler": "OpenAI",
      "context": 922000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-2-astra-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6.2-astra-pro",
      "name": "GPT 6.2 Astra Pro",
      "entwickler": "OpenAI",
      "context": 922000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-2-sol": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6.2-sol",
      "name": "GPT 6.2 Sol",
      "entwickler": "OpenAI",
      "context": 922000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-2-sol-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6.2-sol-pro",
      "name": "GPT 6.2 Sol Pro",
      "entwickler": "OpenAI",
      "context": 922000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-1-sol": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6.1-sol",
      "name": "GPT 6.1 Sol",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-1-terra-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6.1-terra-pro",
      "name": "GPT 6.1 Terra Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-1-sol-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6.1-sol-pro",
      "name": "GPT 6.1 Sol Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-sol": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6-sol",
      "name": "GPT 6 Sol",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-6-sol-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-6-sol-pro",
      "name": "GPT 6 Sol Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-5": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.5",
      "name": "GPT 5.5",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 5.0,
      "out": 30.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-4": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.4",
      "name": "GPT 5.4",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.5,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-4-mini": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.4-mini",
      "name": "GPT 5.4 Mini",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.75,
      "out": 4.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-4-nano": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.4-nano",
      "name": "GPT 5.4 Nano",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.2,
      "out": 1.25,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-2": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.2",
      "name": "GPT 5.2",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 1.75,
      "out": 14.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-2-codex": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.2-codex",
      "name": "GPT 5.2 Codex",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 1.75,
      "out": 14.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-3-codex": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.3-codex",
      "name": "GPT 5.3 Codex",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 1.75,
      "out": 14.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-1": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.1",
      "name": "GPT 5.1",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-1-codex": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.1-codex",
      "name": "GPT 5.1 Codex",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-1-codex-max": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.1-codex-max",
      "name": "GPT 5.1 Codex Max",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-1-codex-mini": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.1-codex-mini",
      "name": "GPT 5.1 Codex Mini",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.25,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-mini": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5-mini",
      "name": "GPT 5 Mini",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.25,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5v-turbo": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5v-turbo",
      "name": "GLM 5V Turbo",
      "entwickler": "Z.ai",
      "context": 202800,
      "in": 1.2,
      "out": 4.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5v-turbo:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5v-turbo:thinking",
      "name": "GLM 5V Turbo Thinking",
      "entwickler": "Z.ai",
      "context": 202800,
      "in": 1.2,
      "out": 4.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "kimi-k3-2-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "moonshotai/kimi-k3.2-flash",
      "name": "Kimi K3.2 Flash",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-26"
    },
    "kimi-k3-1-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro TEE",
      "entwickler": "tee",
      "context": 262144,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "kimi-k3-1-pro-highspeed": {
      "anbieter": "NanoGPT",
      "roh_id": "moonshotai/kimi-k3.1-pro-highspeed",
      "name": "Kimi K3.1 Pro Highspeed",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "kimi-k3": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/kimi-k3",
      "name": "Kimi K3 TEE",
      "entwickler": "tee",
      "context": 1048576,
      "in": 1.85,
      "out": 9.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-3-1-pro-preview": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-3.1-pro-preview",
      "name": "Gemini 3.1 Pro (Preview)",
      "entwickler": "Google",
      "context": 1048576,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-3-1-pro-preview-customtools": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-3.1-pro-preview-customtools",
      "name": "Gemini 3.1 Pro (Preview Custom Tools)",
      "entwickler": "Google",
      "context": 1048576,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-3-1-pro-preview-high": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-3.1-pro-preview-high",
      "name": "Gemini 3.1 Pro (Preview High)",
      "entwickler": "Google",
      "context": 1048576,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-3-1-pro-preview-low": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-3.1-pro-preview-low",
      "name": "Gemini 3.1 Pro (Preview Low)",
      "entwickler": "Google",
      "context": 1048576,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-2-5-flash-lite": {
      "anbieter": "NanoGPT",
      "roh_id": "gemini-2.5-flash-lite",
      "name": "Gemini 2.5 Flash Lite",
      "entwickler": "",
      "context": 1048576,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-3-pro-image-preview": {
      "anbieter": "NanoGPT",
      "roh_id": "gemini-3-pro-image-preview",
      "name": "Gemini 3 Pro Image",
      "entwickler": "",
      "context": 65536,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-nano-banana-3": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-nano-banana-3",
      "name": "Nano Banana 3",
      "entwickler": "Google",
      "context": 65536,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-17"
    },
    "gemini-3-flash-preview": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-3-flash-preview",
      "name": "Gemini 3 Flash (Preview)",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-3-flash-preview-thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-3-flash-preview-thinking",
      "name": "Gemini 3 Flash Thinking",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-3-5-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-3.5-flash",
      "name": "Gemini 3.5 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.5,
      "out": 9.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-3-5-flash-thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-3.5-flash-thinking",
      "name": "Gemini 3.5 Flash Thinking",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.5,
      "out": 9.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-3-1-flash-lite": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-3.1-flash-lite",
      "name": "Gemini 3.1 Flash Lite",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.25,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-3-5-flash-lite": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-3.5-flash-lite",
      "name": "Gemini 3.5 Flash Lite",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.3,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-3-6-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-3.6-flash",
      "name": "Gemini 3.6 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-3-7-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-3.7-flash",
      "name": "Gemini 3.7 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-3-8-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-3.8-flash",
      "name": "Gemini 3.8 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-4-neon": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-4-neon",
      "name": "Gemini 4 Neon",
      "entwickler": "Google",
      "context": 983040,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-4-helium": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-4-helium",
      "name": "Gemini Helium",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-19"
    },
    "gemini-4-hydrogen": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-4-hydrogen",
      "name": "Gemini 4 Hydrogen",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-4-carbon": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-4-carbon",
      "name": "Gemini 4 Carbon",
      "entwickler": "Google",
      "context": 1048576,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 2.0
    },
    "gemini-4-argon": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-4-argon",
      "name": "Gemini 4 Argon",
      "entwickler": "Google",
      "context": 1048576,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 2.0
    },
    "ernie-5-5-flash-preview": {
      "anbieter": "NanoGPT",
      "roh_id": "baidu/ernie-5.5-flash-preview",
      "name": "ERNIE 5.5 Flash Preview",
      "entwickler": "baidu",
      "context": 1024000,
      "in": 0.32,
      "out": 1.3,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "ernie-light-dt-1-0-intl": {
      "anbieter": "NanoGPT",
      "roh_id": "baidu/ernie-light-dt-1.0-intl",
      "name": "ERNIE Light DT 1.0 (Intl)",
      "entwickler": "baidu",
      "context": 1024000,
      "in": 1.3,
      "out": 4.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-coder": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3-coder",
      "name": "Qwen 3 Coder 480B",
      "entwickler": "Qwen",
      "context": 262000,
      "in": 0.3,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemini-flash-lite-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-flash-lite-latest",
      "name": "Gemini Flash Lite Latest",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.3,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-coder-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3-coder-flash",
      "name": "Qwen3 Coder Flash",
      "entwickler": "Qwen",
      "context": 128000,
      "in": 0.3,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "llama-4-maverick": {
      "anbieter": "NanoGPT",
      "roh_id": "meta-llama/llama-4-maverick",
      "name": "Llama 4 Maverick",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.35,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "grok-4-3": {
      "anbieter": "NanoGPT",
      "roh_id": "x-ai/grok-4.3",
      "name": "Grok 4.3",
      "entwickler": "x-ai",
      "context": 1000000,
      "in": 1.25,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "grok-4-5": {
      "anbieter": "NanoGPT",
      "roh_id": "x-ai/grok-4.5",
      "name": "Grok 4.5",
      "entwickler": "x-ai",
      "context": 500000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "grok-4-6": {
      "anbieter": "NanoGPT",
      "roh_id": "x-ai/grok-4.6",
      "name": "Grok 4.6",
      "entwickler": "x-ai",
      "context": 500000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "grok-4-7": {
      "anbieter": "NanoGPT",
      "roh_id": "x-ai/grok-4.7",
      "name": "Grok 4.7",
      "entwickler": "x-ai",
      "context": 500000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "grok-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "x-ai/grok-latest",
      "name": "Grok Latest",
      "entwickler": "x-ai",
      "context": 500000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "grok-4-20": {
      "anbieter": "NanoGPT",
      "roh_id": "x-ai/grok-4.20",
      "name": "Grok 4.20",
      "entwickler": "x-ai",
      "context": 2000000,
      "in": 1.25,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "grok-4-20-multi-agent": {
      "anbieter": "NanoGPT",
      "roh_id": "x-ai/grok-4.20-multi-agent",
      "name": "Grok 4.20 Multi-Agent",
      "entwickler": "x-ai",
      "context": 2000000,
      "in": 1.25,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-4-1-mini": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-4.1-mini",
      "name": "GPT 4.1 Mini",
      "entwickler": "OpenAI",
      "context": 1047576,
      "in": 0.4,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "codestral-2508": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/codestral-2508",
      "name": "Codestral 2508",
      "entwickler": "Mistral",
      "context": 256000,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-4-1": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-4.1",
      "name": "GPT 4.1",
      "entwickler": "OpenAI",
      "context": 1047576,
      "in": 2.0,
      "out": 8.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "llama-4-scout": {
      "anbieter": "NanoGPT",
      "roh_id": "meta-llama/llama-4-scout",
      "name": "Llama 4 Scout",
      "entwickler": "Meta",
      "context": 328000,
      "in": 0.085,
      "out": 0.46,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-r1-0528": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek-ai/DeepSeek-R1-0528",
      "name": "DeepSeek R1 0528",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.5,
      "out": 2.15,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "kimi-k2-instruct-0905": {
      "anbieter": "NanoGPT",
      "roh_id": "moonshotai/Kimi-K2-Instruct-0905",
      "name": "Kimi K2 0905",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.6,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.4
    },
    "kimi-k2-5": {
      "anbieter": "NanoGPT",
      "roh_id": "moonshotai/kimi-k2.5",
      "name": "Kimi K2.5",
      "entwickler": "Moonshot AI",
      "context": 256000,
      "in": 0.557,
      "out": 2.832,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "kimi-k2-5:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "moonshotai/kimi-k2.5:thinking",
      "name": "Kimi K2.5 Thinking",
      "entwickler": "Moonshot AI",
      "context": 256000,
      "in": 0.6265,
      "out": 3.2187,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "kimi-k2-6": {
      "anbieter": "NanoGPT",
      "roh_id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "entwickler": "Moonshot AI",
      "context": 256000,
      "in": 0.8,
      "out": 3.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.662
    },
    "kimi-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "moonshotai/kimi-latest",
      "name": "Kimi Latest",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 1.4,
      "out": 7.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "kimi-k2-7-code": {
      "anbieter": "NanoGPT",
      "roh_id": "moonshotai/kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.6,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "kimi-k2-7-code-highspeed": {
      "anbieter": "NanoGPT",
      "roh_id": "moonshotai/kimi-k2.7-code-highspeed",
      "name": "Kimi K2.7 Code High-Speed",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 1.9,
      "out": 8.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "kimi-k2-6:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "moonshotai/kimi-k2.6:thinking",
      "name": "Kimi K2.6 Thinking",
      "entwickler": "Moonshot AI",
      "context": 256000,
      "in": 0.8,
      "out": 3.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.662
    },
    "ministral-14b-instruct-2512": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/ministral-14b-instruct-2512",
      "name": "Ministral 3 14B",
      "entwickler": "Mistral",
      "context": 262144,
      "in": 0.2,
      "out": 0.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mistral-small-4-119b-2603": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/mistral-small-4-119b-2603",
      "name": "Mistral Small 4 119B",
      "entwickler": "Mistral",
      "context": 262144,
      "in": 0.4,
      "out": 1.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mistral-small-4-119b-2603:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/mistral-small-4-119b-2603:thinking",
      "name": "Mistral Small 4 119B Thinking",
      "entwickler": "Mistral",
      "context": 262144,
      "in": 0.4,
      "out": 1.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "devstral-2-123b-instruct-2512": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/devstral-2-123b-instruct-2512",
      "name": "Devstral 2 123B",
      "entwickler": "Mistral",
      "context": 262144,
      "in": 0.4,
      "out": 1.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "doubao-seed-2-0-code-preview-260215": {
      "anbieter": "NanoGPT",
      "roh_id": "doubao-seed-2-0-code-preview-260215",
      "name": "Doubao Seed 2.0 Code Preview",
      "entwickler": "",
      "context": 128000,
      "in": 0.782,
      "out": 3.893,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "doubao-seed-2-0-lite-260215": {
      "anbieter": "NanoGPT",
      "roh_id": "doubao-seed-2-0-lite-260215",
      "name": "Doubao Seed 2.0 Lite",
      "entwickler": "",
      "context": 256000,
      "in": 0.25,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "doubao-seed-2-0-mini-260215": {
      "anbieter": "NanoGPT",
      "roh_id": "doubao-seed-2-0-mini-260215",
      "name": "Doubao Seed 2.0 Mini",
      "entwickler": "",
      "context": 256000,
      "in": 0.1,
      "out": 0.4845,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "doubao-seed-2-0-pro-260215": {
      "anbieter": "NanoGPT",
      "roh_id": "doubao-seed-2-0-pro-260215",
      "name": "Doubao Seed 2.0 Pro",
      "entwickler": "",
      "context": 256000,
      "in": 0.782,
      "out": 3.876,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "aion-2-0": {
      "anbieter": "NanoGPT",
      "roh_id": "aion-labs/aion-2.0",
      "name": "AionLabs: Aion-2.0",
      "entwickler": "aion-labs",
      "context": 131072,
      "in": 0.8,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "aion-3-0": {
      "anbieter": "NanoGPT",
      "roh_id": "aion-labs/aion-3.0",
      "name": "AionLabs: Aion 3.0",
      "entwickler": "aion-labs",
      "context": 131072,
      "in": 3.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "aion-3-0-mini": {
      "anbieter": "NanoGPT",
      "roh_id": "aion-labs/aion-3.0-mini",
      "name": "AionLabs: Aion 3.0 Mini",
      "entwickler": "aion-labs",
      "context": 131072,
      "in": 0.7,
      "out": 1.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "aion-3-5": {
      "anbieter": "NanoGPT",
      "roh_id": "aion-labs/aion-3.5",
      "name": "AionLabs: Aion 3.5",
      "entwickler": "aion-labs",
      "context": 262144,
      "in": 3.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "aion-3-5-mini": {
      "anbieter": "NanoGPT",
      "roh_id": "aion-labs/aion-3.5-mini",
      "name": "AionLabs: Aion 3.5 Mini",
      "entwickler": "aion-labs",
      "context": 262144,
      "in": 0.7,
      "out": 1.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-chat": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek-chat",
      "name": "DeepSeek V3-0324",
      "entwickler": "",
      "context": 128000,
      "in": 0.29,
      "out": 1.16,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "minimax-m2-5": {
      "anbieter": "NanoGPT",
      "roh_id": "minimax/minimax-m2.5",
      "name": "MiniMax M2.5",
      "entwickler": "MiniMax",
      "context": 204800,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "seed-2-0-code": {
      "anbieter": "NanoGPT",
      "roh_id": "bytedance-seed/seed-2.0-code",
      "name": "ByteDance Seed 2.0 Code",
      "entwickler": "bytedance-seed",
      "context": 62000,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "seed-2-1-turbo": {
      "anbieter": "NanoGPT",
      "roh_id": "bytedance-seed/seed-2-1-turbo",
      "name": "ByteDance Seed 2.1 Turbo",
      "entwickler": "bytedance-seed",
      "context": 262144,
      "in": 0.5,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "seed-2-0-lite": {
      "anbieter": "NanoGPT",
      "roh_id": "bytedance-seed/seed-2.0-lite",
      "name": "ByteDance Seed 2.0 Lite",
      "entwickler": "bytedance-seed",
      "context": 262144,
      "in": 0.25,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "solar-pro4": {
      "anbieter": "NanoGPT",
      "roh_id": "upstage/solar-pro4",
      "name": "Solar Pro 4",
      "entwickler": "upstage",
      "context": 524288,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "solar-pro-4-contributor": {
      "anbieter": "NanoGPT",
      "roh_id": "upstage/solar-pro-4-contributor",
      "name": "Solar Pro 4 Contributor",
      "entwickler": "upstage",
      "context": 524288,
      "in": 0.09,
      "out": 0.36,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-11-26"
    },
    "solar-pro-4-contributor:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "upstage/solar-pro-4-contributor:thinking",
      "name": "Solar Pro 4 Contributor Thinking",
      "entwickler": "upstage",
      "context": 524288,
      "in": 0.09,
      "out": 0.36,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-11-26"
    },
    "solar-mini-4-5": {
      "anbieter": "NanoGPT",
      "roh_id": "upstage/solar-mini-4-5",
      "name": "Solar Mini 4.5 Preview",
      "entwickler": "upstage",
      "context": 524288,
      "in": 0.03,
      "out": 0.12,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-11-26",
      "vorher": 0.01
    },
    "solar-mini-4-5:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "upstage/solar-mini-4-5:thinking",
      "name": "Solar Mini 4.5 Preview Thinking",
      "entwickler": "upstage",
      "context": 524288,
      "in": 0.03,
      "out": 0.12,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-11-26",
      "vorher": 0.01
    },
    "solar-pro4:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "upstage/solar-pro4:thinking",
      "name": "Solar Pro 4 Thinking",
      "entwickler": "upstage",
      "context": 524288,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-5-9b": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.5-9b",
      "name": "Qwen3.5 9B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.1,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-32b": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3-32b",
      "name": "Qwen 3 32b",
      "entwickler": "Qwen",
      "context": 41000,
      "in": 0.08,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-14b": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3-14b",
      "name": "Qwen 3 14b",
      "entwickler": "Qwen",
      "context": 41000,
      "in": 0.08,
      "out": 0.24,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-30b-a3b": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3-30b-a3b",
      "name": "Qwen3 30B A3B",
      "entwickler": "Qwen",
      "context": 41000,
      "in": 0.12,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-vl-235b-a22b-instruct-original": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen3-vl-235b-a22b-instruct-original",
      "name": "Qwen3 VL 235B A22B Instruct Original",
      "entwickler": "",
      "context": 0,
      "in": 0.3,
      "out": 1.9,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-coder-30b-a3b-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3-coder-30b-a3b-instruct",
      "name": "Qwen3 Coder 30B A3B Instruct",
      "entwickler": "Qwen",
      "context": 128000,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-235b-a22b-instruct-2507": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3-235b-a22b-instruct-2507",
      "name": "Qwen 3 235b A22B 2507",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.095,
      "out": 0.5803,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-next-80b-a3b-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3-next-80b-a3b-instruct",
      "name": "Qwen3 Next 80B A3B (Instruct)",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.09,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "minimax-m3-1-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "entwickler": "MiniMax",
      "context": 1048576,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "minimax-m4": {
      "anbieter": "NanoGPT",
      "roh_id": "minimax/minimax-m4",
      "name": "MiniMax M4",
      "entwickler": "MiniMax",
      "context": 1000000,
      "in": 0.8,
      "out": 3.1,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-05"
    },
    "minimax-m4-highspeed": {
      "anbieter": "NanoGPT",
      "roh_id": "minimax/minimax-m4-highspeed",
      "name": "MiniMax M4 Highspeed",
      "entwickler": "MiniMax",
      "context": 1000000,
      "in": 1.6,
      "out": 6.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-15"
    },
    "minimax-m3": {
      "anbieter": "NanoGPT",
      "roh_id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "entwickler": "MiniMax",
      "context": 512000,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "minimax-m3:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "minimax/minimax-m3:thinking",
      "name": "MiniMax M3 Thinking",
      "entwickler": "MiniMax",
      "context": 512000,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "minimax-m2-7": {
      "anbieter": "NanoGPT",
      "roh_id": "minimax/minimax-m2.7",
      "name": "MiniMax M2.7",
      "entwickler": "MiniMax",
      "context": 204800,
      "in": 0.6543,
      "out": 2.7625,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mimo-v2-6-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo V2.6 Flash",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 0.14,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mimo-v2-6-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo V2.6 Pro",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 0.435,
      "out": 0.87,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mimo-v2-6-pro-ultraspeed": {
      "anbieter": "NanoGPT",
      "roh_id": "xiaomi/mimo-v2.6-pro-ultraspeed",
      "name": "MiMo V2.6 Pro UltraSpeed",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 4.35,
      "out": 8.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "minimax-m2-1": {
      "anbieter": "NanoGPT",
      "roh_id": "minimax/minimax-m2.1",
      "name": "MiniMax M2.1",
      "entwickler": "MiniMax",
      "context": 200000,
      "in": 0.33,
      "out": 1.32,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-6": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-4.6",
      "name": "GLM 4.6",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.55,
      "out": 2.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-6:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-4.6:thinking",
      "name": "GLM 4.6 Thinking",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.55,
      "out": 2.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-6v-original": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-4.6v-original",
      "name": "GLM 4.6V Original",
      "entwickler": "Z.ai",
      "context": 128000,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-7-original": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-4.7-original",
      "name": "GLM 4.7 Original",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.4004,
      "out": 1.9292,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-7-original:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-4.7-original:thinking",
      "name": "GLM 4.7 Original Thinking",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.4004,
      "out": 1.9292,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5",
      "name": "GLM 5",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.86,
      "out": 2.74,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5:thinking",
      "name": "GLM 5 Thinking",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.86,
      "out": 2.74,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5-1": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5.1",
      "name": "GLM 5.1",
      "entwickler": "Z.ai",
      "context": 204800,
      "in": 1.4,
      "out": 4.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.9
    },
    "glm-5-1:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5.1:thinking",
      "name": "GLM 5.1 Thinking",
      "entwickler": "Z.ai",
      "context": 204800,
      "in": 1.4,
      "out": 4.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5-2": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/glm-5.2",
      "name": "GLM 5.2 TEE",
      "entwickler": "tee",
      "context": 1048576,
      "in": 1.25,
      "out": 3.95,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5-2:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/glm-5.2:thinking",
      "name": "GLM 5.2 Thinking TEE",
      "entwickler": "tee",
      "context": 1048576,
      "in": 1.25,
      "out": 3.95,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5-3": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/glm-5.3",
      "name": "GLM 5.3 TEE",
      "entwickler": "tee",
      "context": 1048576,
      "in": 1.8,
      "out": 5.75,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 1.4
    },
    "glm-5-3:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5.3:thinking",
      "name": "GLM 5.3 Thinking",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.6,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5-4": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5.4",
      "name": "GLM 5.4",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 1.4,
      "out": 4.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-04"
    },
    "glm-5-4:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5.4:thinking",
      "name": "GLM 5.4 Thinking",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 1.4,
      "out": 4.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-04"
    },
    "glm-5-original": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5-original",
      "name": "GLM 5 Original",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.86,
      "out": 2.74,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-5-original:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5-original:thinking",
      "name": "GLM 5 Original Thinking",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.86,
      "out": 2.74,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-7-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-4.7-flash",
      "name": "GLM 4.7 Flash",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.0605,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-7-flash:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-4.7-flash:thinking",
      "name": "GLM 4.7 Flash Thinking",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.0605,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-7": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-4.7",
      "name": "GLM 4.7",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.4004,
      "out": 1.9292,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-7:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-4.7:thinking",
      "name": "GLM 4.7 Thinking",
      "entwickler": "Z.ai",
      "context": 200000,
      "in": 0.4004,
      "out": 1.9292,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-6-original": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-4.6-original",
      "name": "GLM 4.6 Original",
      "entwickler": "Z.ai",
      "context": 256000,
      "in": 0.55,
      "out": 2.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-6v": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-4.6v",
      "name": "GLM 4.6V",
      "entwickler": "Z.ai",
      "context": 128000,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-30b-a3b-instruct-2507": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/qwen3-30b-a3b-instruct-2507",
      "name": "Qwen3 30B A3B Instruct 2507 TEE",
      "entwickler": "tee",
      "context": 262144,
      "in": 0.1,
      "out": 0.32,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.2
    },
    "llama-3-3-70b-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "meta-llama/llama-3.3-70b-instruct",
      "name": "Llama 3.3 70b Instruct",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.1,
      "out": 0.32,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.05
    },
    "llama-3-1-nemotron-70b-instruct-hf": {
      "anbieter": "NanoGPT",
      "roh_id": "nvidia/Llama-3.1-Nemotron-70B-Instruct-HF",
      "name": "Nvidia Nemotron 70b",
      "entwickler": "NVIDIA",
      "context": 16384,
      "in": 0.357,
      "out": 0.408,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-haiku-5-5": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-haiku-5.5",
      "name": "Claude Haiku 5.5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 0.1,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-haiku-4-5": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-haiku-4.5",
      "name": "Claude Haiku 4.5",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-haiku-4-5:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-haiku-4.5:thinking",
      "name": "Claude Haiku 4.5 Thinking",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-haiku-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-haiku-latest",
      "name": "Claude Haiku Latest",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 0.1,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "ergo-1-0": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/ergo-1.0",
      "name": "Amazon Ergo 1.0 TEE",
      "entwickler": "tee",
      "context": 1048576,
      "in": 0.85,
      "out": 2.65,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-04",
      "vorher": 1.0
    },
    "nova-pro-v1": {
      "anbieter": "NanoGPT",
      "roh_id": "amazon/nova-pro-v1",
      "name": "Amazon Nova Pro 1.0",
      "entwickler": "Amazon",
      "context": 300000,
      "in": 0.799,
      "out": 3.196,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen-max": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen-max",
      "name": "Qwen 2.5 Max",
      "entwickler": "Qwen",
      "context": 32000,
      "in": 1.5997,
      "out": 6.392,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-7-max": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.7-max",
      "name": "Qwen3.7 Max",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 1.475,
      "out": 4.425,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-7-max:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.7-max:thinking",
      "name": "Qwen3.7 Max Thinking",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 1.475,
      "out": 4.425,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-7-plus": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.7-plus",
      "name": "Qwen3.7 Plus",
      "entwickler": "Qwen",
      "context": 991808,
      "in": 0.4,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-7-plus:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.7-plus:thinking",
      "name": "Qwen3.7 Plus Thinking",
      "entwickler": "Qwen",
      "context": 983616,
      "in": 0.4,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-7-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.7-flash",
      "name": "Qwen3.7 Flash",
      "entwickler": "Qwen",
      "context": 991808,
      "in": 0.03,
      "out": 0.13,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-7-flash:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.7-flash:thinking",
      "name": "Qwen3.7 Flash Thinking",
      "entwickler": "Qwen",
      "context": 983616,
      "in": 0.03,
      "out": 0.13,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "macaron-v1-1-venti-max": {
      "anbieter": "NanoGPT",
      "roh_id": "mindlab/macaron-v1.1-venti-max",
      "name": "Macaron V1.1 Venti Max",
      "entwickler": "mindlab",
      "context": 1048576,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-27"
    },
    "macaron-v1-1-venti-ultra": {
      "anbieter": "NanoGPT",
      "roh_id": "mindlab/macaron-v1.1-venti-ultra",
      "name": "Macaron V1.1 Venti Ultra",
      "entwickler": "mindlab",
      "context": 1048576,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-27"
    },
    "qwen4-max": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen4-max",
      "name": "Qwen 4 Max",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 1.413,
      "out": 4.24,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen4-max:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen4-max:thinking",
      "name": "Qwen 4 Max Thinking",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 1.413,
      "out": 4.24,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-max-0902": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-max-0902",
      "name": "Qwen3.8 Max 0902",
      "entwickler": "Qwen",
      "context": 991808,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-omni-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-omni-flash",
      "name": "Qwen3.8 Omni Flash",
      "entwickler": "Qwen",
      "context": 991808,
      "in": 0.15,
      "out": 0.47,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-flash",
      "name": "Qwen3.8 Flash",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.15,
      "out": 0.47,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "alibaba/qwen-flash",
      "name": "Qwen Flash",
      "entwickler": "alibaba",
      "context": 995904,
      "in": 0.05,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "qwen-audio-3-1-understanding": {
      "anbieter": "NanoGPT",
      "roh_id": "alibaba/qwen-audio-3.1-understanding",
      "name": "Qwen Audio 3.1 Understanding",
      "entwickler": "alibaba",
      "context": 64000,
      "in": 0.9,
      "out": 0.41,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "qwen3-5-122b-a10b": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.5-122b-a10b",
      "name": "Qwen3.5 122B A10B",
      "entwickler": "Qwen",
      "context": 131072,
      "in": 0.4,
      "out": 3.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.26
    },
    "qwen3-5-122b-a10b:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.5-122b-a10b:thinking",
      "name": "Qwen3.5 122B A10B Thinking",
      "entwickler": "Qwen",
      "context": 131072,
      "in": 0.4,
      "out": 3.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.26
    },
    "qwen3-5-27b": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.5-27b",
      "name": "Qwen3.5 27B",
      "entwickler": "Qwen",
      "context": 260096,
      "in": 0.225,
      "out": 1.88,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.18
    },
    "qwen3-5-27b:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.5-27b:thinking",
      "name": "Qwen3.5 27B Thinking",
      "entwickler": "Qwen",
      "context": 260096,
      "in": 0.225,
      "out": 1.88,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.18
    },
    "qwen3-5-35b-a3b": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.5-35b-a3b",
      "name": "Qwen3.5 35B A3B",
      "entwickler": "Qwen",
      "context": 260096,
      "in": 0.14,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-5-35b-a3b:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.5-35b-a3b:thinking",
      "name": "Qwen3.5 35B A3B Thinking",
      "entwickler": "Qwen",
      "context": 260096,
      "in": 0.14,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-5-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.5-flash",
      "name": "Qwen3.5 Flash",
      "entwickler": "Qwen",
      "context": 991808,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-5-flash:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.5-flash:thinking",
      "name": "Qwen3.5 Flash Thinking",
      "entwickler": "Qwen",
      "context": 991808,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-6-35b-a3b": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B TEE",
      "entwickler": "tee",
      "context": 262144,
      "in": 0.2,
      "out": 1.27,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-6-35b-a3b:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.6-35b-a3b:thinking",
      "name": "Qwen3.6 35B A3B Thinking",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.112,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-6-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.6-flash",
      "name": "Qwen3.6 Flash",
      "entwickler": "Qwen",
      "context": 991808,
      "in": 0.19,
      "out": 1.16,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-6-27b:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.6-27b:thinking",
      "name": "Qwen3.6 27B Thinking",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.203,
      "out": 2.24,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.25
    },
    "deepseek-v3-2-exp": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek-ai/deepseek-v3.2-exp",
      "name": "DeepSeek V3.2 Exp",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.28,
      "out": 0.42,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v3-2-exp-thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek-ai/deepseek-v3.2-exp-thinking",
      "name": "DeepSeek V3.2 Exp Thinking",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.28,
      "out": 0.42,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v3-2": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "entwickler": "DeepSeek",
      "context": 163000,
      "in": 0.26,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 1.0
    },
    "deepseek-v3-2:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v3.2:thinking",
      "name": "DeepSeek V3.2 Thinking",
      "entwickler": "DeepSeek",
      "context": 163000,
      "in": 0.26,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-flash-0423": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4-flash-0423",
      "name": "DeepSeek V4 Flash 0423",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.14,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-flash-0423:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4-flash-0423:thinking",
      "name": "DeepSeek V4 Flash 0423 (Thinking)",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.14,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.14,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-flash-vision-exp": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4-flash-vision-exp",
      "name": "DeepSeek V4 Flash Vision Exp",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.2382,
      "out": 0.7147,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.2156
    },
    "deepseek-v4-flash-0731": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.06,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.05
    },
    "deepseek-v4-flash-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4-flash-latest",
      "name": "DeepSeek Flash Latest",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.1425,
      "out": 0.57,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.285
    },
    "deepseek-v4-flash-0731:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4-flash-0731:thinking",
      "name": "DeepSeek V4 Flash 0731 (Thinking)",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.06,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.05
    },
    "deepseek-v4-flash:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4-flash:thinking",
      "name": "DeepSeek V4 Flash (Thinking)",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.14,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-1-flash-1214": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/deepseek-v4.1-flash-1214",
      "name": "DeepSeek V4.1 Flash 1214 TEE",
      "entwickler": "tee",
      "context": 1048576,
      "in": 0.35,
      "out": 1.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-15",
      "vorher": 0.15
    },
    "deepseek-v4-1-flash-1214:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/deepseek-v4.1-flash-1214:thinking",
      "name": "DeepSeek V4.1 Flash 1214 TEE (Thinking)",
      "entwickler": "tee",
      "context": 1048576,
      "in": 0.35,
      "out": 1.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-15",
      "vorher": 0.15
    },
    "deepseek-v4-1-flash-1017": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.1,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.25
    },
    "deepseek-v4-1-flash-1017:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4.1-flash-1017:thinking",
      "name": "DeepSeek V4.1 Flash 1017 Thinking",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.1,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-pro-0813": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.3,
      "out": 2.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.66
    },
    "deepseek-v4-pro-0813:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4-pro-0813:thinking",
      "name": "DeepSeek V4 Pro 0813 Thinking",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.3,
      "out": 2.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.66
    },
    "deepseek-v4-pro-20260423": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4-pro-20260423",
      "name": "DeepSeek V4 Pro (April preview)",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.3,
      "out": 2.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.8698
    },
    "deepseek-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-latest",
      "name": "DeepSeek Latest",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.3,
      "out": 2.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.66
    },
    "deepseek-v4-pro-20260423:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4-pro-20260423:thinking",
      "name": "DeepSeek V4 Pro (April preview, Thinking)",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.3,
      "out": 2.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.9512
    },
    "qwen-plus": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen-plus",
      "name": "Qwen Plus",
      "entwickler": "Qwen",
      "context": 995904,
      "in": 0.3995,
      "out": 1.2002,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-5-397b-a17b": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.5-397b-a17b",
      "name": "Qwen3.5 397B A17B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.45,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-5-397b-a17b:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.5-397b-a17b:thinking",
      "name": "Qwen3.5 397B A17B Thinking",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.45,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-5-plus": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.5-plus",
      "name": "Qwen3.5 Plus",
      "entwickler": "Qwen",
      "context": 983616,
      "in": 0.4,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-5-plus:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.5-plus:thinking",
      "name": "Qwen3.5 Plus Thinking",
      "entwickler": "Qwen",
      "context": 983616,
      "in": 0.4,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-1-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash 1017 TEE (Tinfoil)",
      "entwickler": "tee",
      "context": 1048576,
      "in": 0.6,
      "out": 1.45,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-1-flash:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek/deepseek-v4.1-flash:thinking",
      "name": "DeepSeek V4.1 Flash Thinking",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.08,
      "out": 0.45,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.0387
    },
    "qwen3-8-max": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-max",
      "name": "Qwen3.8 Max",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8-max:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.8-max:thinking",
      "name": "Qwen3.8 Max Thinking",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-6-plus": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3.6-plus",
      "name": "Qwen 3.6 Plus",
      "entwickler": "Qwen",
      "context": 991808,
      "in": 0.325,
      "out": 1.95,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen2-5-coder-32b-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen2.5-coder-32b-instruct",
      "name": "Qwen 2.5 Coder 32b",
      "entwickler": "Qwen",
      "context": 32000,
      "in": 0.2006,
      "out": 0.2006,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "phi-4-multimodal-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "phi-4-multimodal-instruct",
      "name": "Phi 4 Multimodal",
      "entwickler": "",
      "context": 128000,
      "in": 0.07,
      "out": 0.11,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "nova-lite-v1": {
      "anbieter": "NanoGPT",
      "roh_id": "amazon/nova-lite-v1",
      "name": "Amazon Nova Lite 1.0",
      "entwickler": "Amazon",
      "context": 300000,
      "in": 0.0595,
      "out": 0.238,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "nova-2-lite-v1": {
      "anbieter": "NanoGPT",
      "roh_id": "amazon/nova-2-lite-v1",
      "name": "Amazon Nova 2 Lite",
      "entwickler": "Amazon",
      "context": 1000000,
      "in": 0.51,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "ms3-2-24b-magnum-diamond": {
      "anbieter": "NanoGPT",
      "roh_id": "Doctor-Shotgun/MS3.2-24B-Magnum-Diamond",
      "name": "MS3.2 24B Magnum Diamond",
      "entwickler": "doctor-shotgun",
      "context": 32768,
      "in": 0.493,
      "out": 0.493,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "ms3-2-the-omega-directive-24b-unslop-v2-0": {
      "anbieter": "NanoGPT",
      "roh_id": "ReadyArt/MS3.2-The-Omega-Directive-24B-Unslop-v2.0",
      "name": "Omega Directive 24B Unslop v2.0",
      "entwickler": "readyart",
      "context": 32768,
      "in": 0.5,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "l3-3-nevoria-r1-70b": {
      "anbieter": "NanoGPT",
      "roh_id": "Steelskull/L3.3-Nevoria-R1-70b",
      "name": "Steelskull Nevoria R1 70b",
      "entwickler": "steelskull",
      "context": 32768,
      "in": 0.493,
      "out": 0.493,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "wizardlm-2-8x22b": {
      "anbieter": "NanoGPT",
      "roh_id": "microsoft/wizardlm-2-8x22b",
      "name": "WizardLM-2 8x22B",
      "entwickler": "Microsoft",
      "context": 65536,
      "in": 0.493,
      "out": 0.493,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "llama-3-3-70b-instruct-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "huihui-ai/Llama-3.3-70B-Instruct-abliterated",
      "name": "Llama 3.3 70B Instruct abliterated",
      "entwickler": "huihui-ai",
      "context": 32768,
      "in": 0.7,
      "out": 0.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mythomax-l2-13b": {
      "anbieter": "NanoGPT",
      "roh_id": "Gryphe/MythoMax-L2-13b",
      "name": "MythoMax 13B",
      "entwickler": "gryphe",
      "context": 4096,
      "in": 0.1003,
      "out": 0.1003,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen-2-5-72b-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen-2.5-72b-instruct",
      "name": "Qwen2.5 72B",
      "entwickler": "Qwen",
      "context": 131072,
      "in": 0.36,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "magnum-v4-72b": {
      "anbieter": "NanoGPT",
      "roh_id": "anthracite-org/magnum-v4-72b",
      "name": "Magnum v4 72B",
      "entwickler": "anthracite-org",
      "context": 16384,
      "in": 2.65,
      "out": 5.3,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "ministral-3b-2512": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/ministral-3b-2512",
      "name": "Ministral 3B",
      "entwickler": "Mistral",
      "context": 131072,
      "in": 0.1,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "ministral-8b-2512": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/ministral-8b-2512",
      "name": "Ministral 8B",
      "entwickler": "Mistral",
      "context": 262144,
      "in": 0.15,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "ministral-14b-2512": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/ministral-14b-2512",
      "name": "Ministral 14B",
      "entwickler": "Mistral",
      "context": 262144,
      "in": 0.2,
      "out": 0.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-8b": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3-8b",
      "name": "Qwen 3 8B",
      "entwickler": "Qwen",
      "context": 41000,
      "in": 0.47,
      "out": 0.47,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v3-1": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek-ai/DeepSeek-V3.1",
      "name": "DeepSeek V3.1",
      "entwickler": "DeepSeek",
      "context": 128000,
      "in": 0.25,
      "out": 0.95,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.2
    },
    "deepseek-v3-1:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek-ai/DeepSeek-V3.1:thinking",
      "name": "DeepSeek V3.1 Thinking",
      "entwickler": "DeepSeek",
      "context": 128000,
      "in": 0.25,
      "out": 0.95,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.2
    },
    "deepseek-v3-0324": {
      "anbieter": "NanoGPT",
      "roh_id": "deepseek-v3-0324",
      "name": "DeepSeek Chat 0324",
      "entwickler": "",
      "context": 128000,
      "in": 0.29,
      "out": 1.16,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-5-air": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/GLM-4.5-Air",
      "name": "GLM 4.5 Air",
      "entwickler": "Z.ai",
      "context": 128000,
      "in": 0.13,
      "out": 0.85,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-6-turbo": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/GLM-4.6-turbo",
      "name": "GLM 4.6 Turbo",
      "entwickler": "Z.ai",
      "context": 204800,
      "in": 0.55,
      "out": 2.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-6-turbo:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/GLM-4.6-turbo:thinking",
      "name": "GLM 4.6 Turbo (Thinking)",
      "entwickler": "Z.ai",
      "context": 204800,
      "in": 0.55,
      "out": 2.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-5-air:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/GLM-4.5-Air:thinking",
      "name": "GLM 4.5 Air (Thinking)",
      "entwickler": "Z.ai",
      "context": 128000,
      "in": 0.13,
      "out": 0.85,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-it": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.11,
      "out": 0.33,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-uncensored": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/gemma-4-26b-a4b-uncensored",
      "name": "Gemma 4 26B A4B Uncensored TEE",
      "entwickler": "tee",
      "context": 65536,
      "in": 0.15,
      "out": 0.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-coder-next": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3-coder-next",
      "name": "Qwen3 Coder Next",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.12,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma4-31b": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/gemma4-31b",
      "name": "Gemma 4 31B TEE",
      "entwickler": "tee",
      "context": 262144,
      "in": 0.4,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.12
    },
    "gemma4-31b:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/gemma4-31b:thinking",
      "name": "Gemma 4 31B Thinking TEE",
      "entwickler": "tee",
      "context": 262144,
      "in": 0.4,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.12
    },
    "llama3-3-70b": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/llama3-3-70b",
      "name": "Llama 3.3 70B",
      "entwickler": "tee",
      "context": 128000,
      "in": 1.75,
      "out": 2.75,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "inkling-2-small": {
      "anbieter": "NanoGPT",
      "roh_id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "entwickler": "thinkingmachines",
      "context": 1048576,
      "in": 0.3,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.15
    },
    "kimi-k3-1-pro-uncensored": {
      "anbieter": "NanoGPT",
      "roh_id": "astorias/kimi-k3.1-pro-uncensored",
      "name": "Kimi K3.1 Pro Uncensored (Astorias)",
      "entwickler": "astorias",
      "context": 1048576,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-06",
      "vorher": 2.6
    },
    "qwen3-8-27b-uncensored-fp8": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/qwen3.8-27b-uncensored-fp8",
      "name": "Qwen3.8 27B Uncensored FP8 TEE",
      "entwickler": "tee",
      "context": 262144,
      "in": 0.1,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-03",
      "vorher": 0.06
    },
    "mistral-nemo-instruct-2407": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/mistral-nemo-instruct-2407",
      "name": "Mistral Nemo",
      "entwickler": "Mistral",
      "context": 16384,
      "in": 0.1003,
      "out": 0.1207,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-vl-30b-a3b-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "TEE/qwen3-vl-30b-a3b-instruct",
      "name": "Qwen3 VL 30B A3B Instruct TEE",
      "entwickler": "tee",
      "context": 262144,
      "in": 0.17,
      "out": 0.65,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-27"
    },
    "eva-qwen2-5-72b-v0-2": {
      "anbieter": "NanoGPT",
      "roh_id": "EVA-UNIT-01/EVA-Qwen2.5-72B-v0.2",
      "name": "EVA-Qwen2.5-72B-v0.2",
      "entwickler": "eva-unit-01",
      "context": 16384,
      "in": 0.799,
      "out": 0.799,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "eva-llama-3-33-70b-v0-1": {
      "anbieter": "NanoGPT",
      "roh_id": "EVA-UNIT-01/EVA-LLaMA-3.33-70B-v0.1",
      "name": "EVA-LLaMA-3.33-70B-v0.1",
      "entwickler": "eva-unit-01",
      "context": 32768,
      "in": 2.006,
      "out": 2.006,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "llama-3-1-8b-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "meta-llama/llama-3.1-8b-instruct",
      "name": "Llama 3.1 8b Instruct",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.02,
      "out": 0.04,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mercury-2": {
      "anbieter": "NanoGPT",
      "roh_id": "mercury-2",
      "name": "Mercury 2",
      "entwickler": "",
      "context": 128000,
      "in": 0.25,
      "out": 0.75,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mercury-coder-small": {
      "anbieter": "NanoGPT",
      "roh_id": "mercury-coder-small",
      "name": "Mercury Coder Small",
      "entwickler": "",
      "context": 32768,
      "in": 0.25,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "command-r-plus-08-2024": {
      "anbieter": "NanoGPT",
      "roh_id": "cohere/command-r-plus-08-2024",
      "name": "Cohere: Command R+",
      "entwickler": "Cohere",
      "context": 128000,
      "in": 2.856,
      "out": 14.246,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "command-a-reasoning-08-2025": {
      "anbieter": "NanoGPT",
      "roh_id": "command-a-reasoning-08-2025",
      "name": "Cohere Command A (08/2025)",
      "entwickler": "",
      "context": 256000,
      "in": 2.5,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "neuraldaredevil-8b-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "mlabonne/NeuralDaredevil-8B-abliterated",
      "name": "Neural Daredevil 8B abliterated",
      "entwickler": "mlabonne",
      "context": 8192,
      "in": 0.44,
      "out": 0.44,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "meta-llama-3-70b-instruct-abliterated-v3-5": {
      "anbieter": "NanoGPT",
      "roh_id": "failspy/Meta-Llama-3-70B-Instruct-abliterated-v3.5",
      "name": "Llama 3 70B abliterated",
      "entwickler": "failspy",
      "context": 8192,
      "in": 0.7,
      "out": 0.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "magnum-v2-72b": {
      "anbieter": "NanoGPT",
      "roh_id": "anthracite-org/magnum-v2-72b",
      "name": "Magnum V2 72B",
      "entwickler": "anthracite-org",
      "context": 16384,
      "in": 2.006,
      "out": 2.992,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mn-12b-mag-mell-r1": {
      "anbieter": "NanoGPT",
      "roh_id": "inflatebot/MN-12B-Mag-Mell-R1",
      "name": "Mag Mell R1",
      "entwickler": "inflatebot",
      "context": 16384,
      "in": 0.493,
      "out": 0.493,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "llama-3-2-3b-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "meta-llama/llama-3.2-3b-instruct",
      "name": "Llama 3.2 3b Instruct",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.05,
      "out": 0.33,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "meta-llama-3-1-8b-instruct-fp8": {
      "anbieter": "NanoGPT",
      "roh_id": "Meta-Llama-3-1-8B-Instruct-FP8",
      "name": "Llama 3.1 8B (decentralized)",
      "entwickler": "",
      "context": 128000,
      "in": 0.02,
      "out": 0.03,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "l3-3-70b-euryale-v2-3": {
      "anbieter": "NanoGPT",
      "roh_id": "Sao10K/L3.3-70B-Euryale-v2.3",
      "name": "Llama 3.3 70B Euryale",
      "entwickler": "sao10k",
      "context": 20480,
      "in": 0.493,
      "out": 0.493,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "l3-1-70b-celeste-v0-1-bf16": {
      "anbieter": "NanoGPT",
      "roh_id": "nothingiisreal/L3.1-70B-Celeste-V0.1-BF16",
      "name": "Llama 3.1 70B Celeste v0.1",
      "entwickler": "nothingiisreal",
      "context": 32768,
      "in": 0.493,
      "out": 0.493,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-5-5": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-5.5",
      "name": "Claude Opus 5.5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-5": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-5",
      "name": "Claude Opus 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-fable-5-2": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-fable-5.2",
      "name": "Claude Fable 5.2",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-fable-5-1": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-fable-5.1",
      "name": "Claude Fable 5.1",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 10.0,
      "out": 50.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-4-8": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-4.8",
      "name": "Claude Opus 4.8",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-4-8:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-4.8:thinking",
      "name": "Claude Opus 4.8 Thinking",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-fable-5": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-fable-5",
      "name": "Claude Fable 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 10.0,
      "out": 50.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-fable-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-fable-latest",
      "name": "Claude Fable Latest",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-r1-distill-qwen-32b-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "huihui-ai/DeepSeek-R1-Distill-Qwen-32B-abliterated",
      "name": "DeepSeek R1 Qwen Abliterated",
      "entwickler": "huihui-ai",
      "context": 16384,
      "in": 1.4,
      "out": 1.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-r1-distill-llama-70b-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "huihui-ai/DeepSeek-R1-Distill-Llama-70B-abliterated",
      "name": "DeepSeek R1 Llama 70B Abliterated",
      "entwickler": "huihui-ai",
      "context": 16384,
      "in": 0.7,
      "out": 0.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "aion-rp-llama-3-1-8b": {
      "anbieter": "NanoGPT",
      "roh_id": "aion-labs/aion-rp-llama-3.1-8b",
      "name": "Llama 3.1 8b (uncensored)",
      "entwickler": "aion-labs",
      "context": 32768,
      "in": 0.8,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "wayfarer-large-70b-llama-3-3": {
      "anbieter": "NanoGPT",
      "roh_id": "LatitudeGames/Wayfarer-Large-70B-Llama-3.3",
      "name": "Llama 3.3 70B Wayfarer",
      "entwickler": "latitudegames",
      "context": 32768,
      "in": 0.7,
      "out": 0.7,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-4-6": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-4.6",
      "name": "Claude 4.6 Opus",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-4-6:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-4.6:thinking",
      "name": "Claude 4.6 Opus Thinking",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-latest",
      "name": "Claude Opus Latest",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-4-6:thinking:max": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-4.6:thinking:max",
      "name": "Claude 4.6 Opus Thinking Max",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-4-6:thinking:medium": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-4.6:thinking:medium",
      "name": "Claude 4.6 Opus Thinking Medium",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-4-6:thinking:low": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-4.6:thinking:low",
      "name": "Claude 4.6 Opus Thinking Low",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-4-7": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-4.7",
      "name": "Claude 4.7 Opus",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-4-7:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-4.7:thinking",
      "name": "Claude 4.7 Opus Thinking",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-sonnet-4-6": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-sonnet-4.6",
      "name": "Claude Sonnet 4.6",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-sonnet-4-6:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-sonnet-4.6:thinking",
      "name": "Claude Sonnet 4.6 Thinking",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-4-5": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-4.5",
      "name": "Claude 4.5 Opus",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "claude-opus-4-5:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "anthropic/claude-opus-4.5:thinking",
      "name": "Claude 4.5 Opus Thinking",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-3-27b-it": {
      "anbieter": "NanoGPT",
      "roh_id": "unsloth/gemma-3-27b-it",
      "name": "Gemma 3 27B IT",
      "entwickler": "unsloth",
      "context": 128000,
      "in": 0.2992,
      "out": 0.2992,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-3-12b-it": {
      "anbieter": "NanoGPT",
      "roh_id": "unsloth/gemma-3-12b-it",
      "name": "Gemma 3 12B IT",
      "entwickler": "unsloth",
      "context": 131072,
      "in": 0.272,
      "out": 0.272,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-3-4b-it": {
      "anbieter": "NanoGPT",
      "roh_id": "unsloth/gemma-3-4b-it",
      "name": "Gemma 3 4B IT",
      "entwickler": "unsloth",
      "context": 128000,
      "in": 0.2006,
      "out": 0.2006,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen2-5-vl-72b-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen2.5-vl-72b-instruct",
      "name": "Qwen25 VL 72b",
      "entwickler": "Qwen",
      "context": 32000,
      "in": 0.6999,
      "out": 0.6999,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "holo3-35b-a3b": {
      "anbieter": "NanoGPT",
      "roh_id": "holo3-35b-a3b",
      "name": "Holo3-35B-A3B",
      "entwickler": "",
      "context": 65536,
      "in": 0.25,
      "out": 1.8,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "holo3-35b-a3b:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "holo3-35b-a3b:thinking",
      "name": "Holo3-35B-A3B Thinking",
      "entwickler": "",
      "context": 65536,
      "in": 0.25,
      "out": 1.8,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mistral-small-3-1-24b-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/mistral-small-3.1-24b-instruct",
      "name": "Mistral Small 3.1 24B (2503)",
      "entwickler": "Mistral",
      "context": 128000,
      "in": 0.1,
      "out": 0.3,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mistral-small-3-2-24b-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/mistral-small-3.2-24b-instruct",
      "name": "Mistral Small 3.2 24B (2506)",
      "entwickler": "Mistral",
      "context": 128000,
      "in": 0.075,
      "out": 0.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "qwen3-vl-235b-a22b-instruct": {
      "anbieter": "NanoGPT",
      "roh_id": "qwen/qwen3-vl-235b-a22b-instruct",
      "name": "Qwen3 VL 235B A22B Instruct",
      "entwickler": "Qwen",
      "context": 131072,
      "in": 0.3,
      "out": 1.9,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "shisa-v2-llama3-3-70b": {
      "anbieter": "NanoGPT",
      "roh_id": "shisa-ai/shisa-v2-llama3.3-70b",
      "name": "Shisa V2 Llama 3.3 70B",
      "entwickler": "shisa-ai",
      "context": 128000,
      "in": 0.5,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "shisa-v2-1-llama3-3-70b": {
      "anbieter": "NanoGPT",
      "roh_id": "shisa-ai/shisa-v2.1-llama3.3-70b",
      "name": "Shisa V2.1 Llama 3.3 70B",
      "entwickler": "shisa-ai",
      "context": 32768,
      "in": 0.5,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-agares-v1": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-Agares-v1",
      "name": "Gemma 4 31B Agares v1",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-animus-v14-1": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-Animus-V14.1",
      "name": "Gemma 4 31B Animus V14.1",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-assguard": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-AssGuard",
      "name": "Gemma 4 31B AssGuard",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-dark-gemistry": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-Dark-Gemistry",
      "name": "Gemma 4 31B Dark Gemistry",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-gembrain-uncensored-heretic": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-Gembrain-uncensored-heretic",
      "name": "Gemma 4 31B Gembrain Uncensored Heretic",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-gembrain-x-core": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-Gembrain-X-Core",
      "name": "Gemma 4 31B Gembrain X Core",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-isometry-rp": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-Isometry-RP",
      "name": "Gemma 4 31B Isometry RP",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-novelist": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-Novelist",
      "name": "Gemma 4 31B Novelist (ArliAI)",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-sdft-heretic-rp": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-SDFT-Heretic-RP",
      "name": "Gemma 4 31B SDFT Heretic RP",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-styletune": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-StyleTune",
      "name": "Gemma 4 31B StyleTune",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-claude-4-6-opus-reasoning-distilled": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-Claude-4.6-Opus-Reasoning-Distilled",
      "name": "Gemma 4 31B Claude 4.6 Opus Reasoning Distilled",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-cognitive-unshackled": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-Cognitive-Unshackled",
      "name": "Gemma 4 31B Cognitive Unshackled",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-darkidol": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-DarkIdol",
      "name": "Gemma 4 31B DarkIdol (ArliAI)",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-fabled": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-Fabled",
      "name": "Gemma 4 31B Fabled (ArliAI)",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-garnetv2": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-GarnetV2",
      "name": "Gemma 4 31B Garnet V2",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-k1-v5": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-K1-v5",
      "name": "Gemma 4 31B K1 v5",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-meromero": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-MeroMero",
      "name": "Gemma 4 31B MeroMero",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-queen": {
      "anbieter": "NanoGPT",
      "roh_id": "Gemma-4-31B-Queen",
      "name": "Gemma 4 31B Queen",
      "entwickler": "",
      "context": 262144,
      "in": 0.306,
      "out": 0.306,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-4-6-derestricted-v5": {
      "anbieter": "NanoGPT",
      "roh_id": "GLM-4.6-Derestricted-v5",
      "name": "GLM 4.6 Derestricted v5",
      "entwickler": "",
      "context": 131072,
      "in": 0.4,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "kimi-k3-1-pro-obliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "obliteratus/kimi-k3.1-pro-obliterated",
      "name": "Obliteratus Kimi K3.1 Pro",
      "entwickler": "obliteratus",
      "context": 1000000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-16",
      "vorher": 2.0
    },
    "venice-uncensored": {
      "anbieter": "NanoGPT",
      "roh_id": "venice-uncensored",
      "name": "Venice Uncensored",
      "entwickler": "",
      "context": 128000,
      "in": 0.4,
      "out": 1.8,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-it": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.0354,
      "out": 0.0943,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-26b-a4b-it:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemma-4-26b-a4b-it:thinking",
      "name": "Gemma 4 26B A4B Thinking",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.075,
      "out": 0.225,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.0563
    },
    "hy3": {
      "anbieter": "NanoGPT",
      "roh_id": "tencent/hy3",
      "name": "Tencent Hy3",
      "entwickler": "Tencent",
      "context": 262144,
      "in": 0.14,
      "out": 0.58,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.066
    },
    "ling-3-2-air": {
      "anbieter": "NanoGPT",
      "roh_id": "inclusionai/ling-3.2-air",
      "name": "Ling 3.2 Air",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.5275,
      "out": 1.055,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-05"
    },
    "ling-3-3-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "inclusionai/ling-3.3-flash",
      "name": "Ling 3.3 Flash",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-26"
    },
    "ling-3-2-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "inclusionai/ling-3.2-flash",
      "name": "Ling 3.2 Flash",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-11-28"
    },
    "ling-3-1-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "inclusionai/ling-3.1-flash",
      "name": "Ling 3.1 Flash",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.33,
      "out": 0.99,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.085
    },
    "ling-3-0-flash-vl": {
      "anbieter": "NanoGPT",
      "roh_id": "inclusionai/ling-3.0-flash-vl",
      "name": "Ling 3.0 Flash VL",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.08,
      "out": 0.24,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.06
    },
    "ling-3-0-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "inclusionai/ling-3.0-flash",
      "name": "Ling 3.0 Flash",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.075,
      "out": 0.22,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "ling-3-0-flash:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "inclusionai/ling-3.0-flash:thinking",
      "name": "Ling 3.0 Flash Thinking",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.075,
      "out": 0.22,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gemma-4-31b-it:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemma-4-31b-it:thinking",
      "name": "Gemma 4 31B Thinking",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.1,
      "out": 0.34,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "nemotron-3-nano-30b-a3b": {
      "anbieter": "NanoGPT",
      "roh_id": "nvidia/nemotron-3-nano-30b-a3b",
      "name": "Nvidia Nemotron 3 Nano 30B",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.06,
      "out": 0.24,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "nemotron-3-super-120b-a12b": {
      "anbieter": "NanoGPT",
      "roh_id": "nvidia/nemotron-3-super-120b-a12b",
      "name": "Nvidia Nemotron 3 Super 120B",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.075,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.05
    },
    "nemotron-3-super-120b-a12b:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "nvidia/nemotron-3-super-120b-a12b:thinking",
      "name": "Nvidia Nemotron 3 Super 120B Thinking",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.075,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.05
    },
    "lingsante-3-1-air-vl": {
      "anbieter": "NanoGPT",
      "roh_id": "inclusionai/lingsante-3.1-air-vl",
      "name": "LingSante 3.1 Air VL",
      "entwickler": "inclusionAI",
      "context": 131072,
      "in": 0.12,
      "out": 0.36,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-11-28",
      "vorher": 0.06
    },
    "daisyrose-27b": {
      "anbieter": "NanoGPT",
      "roh_id": "radixark/daisyrose-27b",
      "name": "DaisyRose 27B",
      "entwickler": "radixark",
      "context": 262144,
      "in": 0.2,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.15
    },
    "manta-mini-1-0": {
      "anbieter": "NanoGPT",
      "roh_id": "meganova-ai/manta-mini-1.0",
      "name": "Manta Mini 1.0",
      "entwickler": "meganova-ai",
      "context": 8192,
      "in": 0.02,
      "out": 0.16,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "manta-flash-1-0": {
      "anbieter": "NanoGPT",
      "roh_id": "meganova-ai/manta-flash-1.0",
      "name": "Manta Flash 1.0",
      "entwickler": "meganova-ai",
      "context": 16384,
      "in": 0.02,
      "out": 0.16,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "manta-pro-1-0": {
      "anbieter": "NanoGPT",
      "roh_id": "meganova-ai/manta-pro-1.0",
      "name": "Manta Pro 1.0",
      "entwickler": "meganova-ai",
      "context": 65536,
      "in": 0.06,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-4o": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-4o",
      "name": "GPT-4o",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 2.5,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-4o-mini": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-4o-mini",
      "name": "GPT-4o mini",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-4o-2024-08-06": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-4o-2024-08-06",
      "name": "GPT-4o (2024-08-06)",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 2.5,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-4o-2024-11-20": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-4o-2024-11-20",
      "name": "GPT-4o (2024-11-20)",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 2.5,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "o1": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/o1",
      "name": "OpenAI o1",
      "entwickler": "OpenAI",
      "context": 200000,
      "in": 15.0,
      "out": 60.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-5-1-2025-11-13": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-5.1-2025-11-13",
      "name": "GPT-5.1 (2025-11-13)",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mistral-code-agent-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "mistral-code-agent-latest",
      "name": "Mistral Code Agent Latest",
      "entwickler": "",
      "context": 262144,
      "in": 0.4,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mistral-code-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "mistral-code-latest",
      "name": "Mistral Code Latest",
      "entwickler": "",
      "context": 256000,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mistral-5-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/mistral-5-flash",
      "name": "Mistral 5 Flash",
      "entwickler": "Mistral",
      "context": 1048576,
      "in": 0.105,
      "out": 0.3,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-20"
    },
    "muse-glimmer-1-5-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "uncensoredlabs/muse-glimmer-1.5-abliterated",
      "name": "Muse Glimmer 1.5 Abliterated",
      "entwickler": "uncensoredlabs",
      "context": 262144,
      "in": 0.04,
      "out": 0.16,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-27"
    },
    "mistral-5-nano-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "uncensoredlabs/mistral-5-nano-abliterated",
      "name": "Mistral 5 Nano Abliterated",
      "entwickler": "uncensoredlabs",
      "context": 1048576,
      "in": 0.06,
      "out": 0.24,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-26"
    },
    "mistral-5-nano": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/mistral-5-nano",
      "name": "Mistral 5 Nano",
      "entwickler": "Mistral",
      "context": 1048576,
      "in": 0.0525,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-19",
      "vorher": 0.105
    },
    "mistral-large-4": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/mistral-large-4",
      "name": "Mistral Large 4",
      "entwickler": "Mistral",
      "context": 524288,
      "in": 0.68,
      "out": 2.09,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mistral-medium-3-5": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/mistral-medium-3.5",
      "name": "Mistral Medium 3.5",
      "entwickler": "Mistral",
      "context": 256000,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "mistral-medium-3-5:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "mistralai/mistral-medium-3.5:thinking",
      "name": "Mistral Medium 3.5 Thinking",
      "entwickler": "Mistral",
      "context": 256000,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "synth-2-5-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "synth-2.5-flash",
      "name": "Synth 2.5 Flash Preview",
      "entwickler": "",
      "context": 30000,
      "in": 0.03,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "synth-2-5-pro": {
      "anbieter": "NanoGPT",
      "roh_id": "synth-2.5-pro",
      "name": "Synth 2.5 Pro Preview",
      "entwickler": "",
      "context": 30000,
      "in": 0.1,
      "out": 0.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "ultramarine-1-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "paperinstruments/ultramarine-1-flash",
      "name": "Ultramarine 1 Flash",
      "entwickler": "paperinstruments",
      "context": 0,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "deepseek-v4-1-flash-1214-uncensored:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "dealignai/deepseek-v4.1-flash-1214-uncensored:thinking",
      "name": "DeepSeek V4.1 Flash 1214 Uncensored (DealignAI) Thinking",
      "entwickler": "dealignai",
      "context": 262144,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-16",
      "vorher": 0.12
    },
    "gemma-sea-lion-v4-27b-it": {
      "anbieter": "NanoGPT",
      "roh_id": "aisingapore/gemma-sea-lion-v4-27b-it",
      "name": "Gemma SEA-LION v4 27B",
      "entwickler": "aisingapore",
      "context": 131072,
      "in": 0.24,
      "out": 0.48,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "kolibri-1": {
      "anbieter": "NanoGPT",
      "roh_id": "aleph-alpha/kolibri-1",
      "name": "Kolibri 1",
      "entwickler": "aleph-alpha",
      "context": 1048576,
      "in": 0.168,
      "out": 0.588,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "inkling-2-mini": {
      "anbieter": "NanoGPT",
      "roh_id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "entwickler": "thinkingmachines",
      "context": 1048576,
      "in": 0.0375,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-11-26"
    },
    "intellect-4": {
      "anbieter": "NanoGPT",
      "roh_id": "prime-intellect/intellect-4",
      "name": "Prime Intellect: INTELLECT-4",
      "entwickler": "prime-intellect",
      "context": 1048576,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-20"
    },
    "deepseek-v4-1-flash-1017-abliterated-lossless-csf": {
      "anbieter": "NanoGPT",
      "roh_id": "jcartu/deepseek-v4.1-flash-1017-abliterated-lossless-csf",
      "name": "DeepSeek V4.1 Flash 1017 Abliterated CSF (jcartu)",
      "entwickler": "jcartu",
      "context": 1048576,
      "in": 0.315,
      "out": 1.05,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "sarvam-105b": {
      "anbieter": "NanoGPT",
      "roh_id": "sarvam-105b",
      "name": "Sarvam 105B",
      "entwickler": "",
      "context": 131072,
      "in": 0.054,
      "out": 0.2124,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "cyber-v1": {
      "anbieter": "NanoGPT",
      "roh_id": "nodecode/cyber-v1",
      "name": "Cyber v1 (Nodecode)",
      "entwickler": "nodecode",
      "context": 1048576,
      "in": 0.33,
      "out": 1.32,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "kimi-k3-1-pro-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "yetalabs/kimi-k3.1-pro-abliterated",
      "name": "Kimi K3.1 Pro Abliterated (YetaLabs)",
      "entwickler": "yetalabs",
      "context": 1048576,
      "in": 1.4,
      "out": 2.8,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 1.54
    },
    "glm-5-4-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-5.4-abliterated",
      "name": "GLM 5.4 Abliterated",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 1.0,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-26"
    },
    "glm-5-3-flash-uncensored-roleplay": {
      "anbieter": "NanoGPT",
      "roh_id": "routerhub/glm-5.3-flash-uncensored-roleplay",
      "name": "GLM 5.3 Flash Uncensored Roleplay (RouterHub)",
      "entwickler": "routerhub",
      "context": 524288,
      "in": 0.3,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "gemma-4-26b-uncensored": {
      "anbieter": "NanoGPT",
      "roh_id": "routerhub/gemma-4-26b-uncensored",
      "name": "Gemma 4 26B Uncensored (RouterHub)",
      "entwickler": "routerhub",
      "context": 262144,
      "in": 0.19,
      "out": 0.88,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "qwen4-uncensored-roleplay": {
      "anbieter": "NanoGPT",
      "roh_id": "routerhub/qwen4-uncensored-roleplay",
      "name": "Qwen4 Uncensored Roleplay (RouterHub)",
      "entwickler": "routerhub",
      "context": 1000000,
      "in": 0.25,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "qwen4-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "routerhub/qwen4-abliterated",
      "name": "Qwen4 Abliterated (RouterHub)",
      "entwickler": "routerhub",
      "context": 1000000,
      "in": 0.25,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "deepseek-v4-1-flash-1214-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "lyber/deepseek-v4.1-flash-1214-abliterated",
      "name": "DeepSeek V4.1 Flash 1214 Abliterated (Dealign)",
      "entwickler": "lyber",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-15"
    },
    "cyberseek-1214": {
      "anbieter": "NanoGPT",
      "roh_id": "lyber/cyberseek-1214",
      "name": "CyberSeek 1214",
      "entwickler": "lyber",
      "context": 1040000,
      "in": 0.33,
      "out": 1.33,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-26"
    },
    "deepseek-v4-1-flash-1214-abliterated:thinking": {
      "anbieter": "NanoGPT",
      "roh_id": "lyber/deepseek-v4.1-flash-1214-abliterated:thinking",
      "name": "DeepSeek V4.1 Flash 1214 Abliterated (Dealign) Thinking",
      "entwickler": "lyber",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-16"
    },
    "hy4-1-flash-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "lyber/hy4.1-flash-abliterated",
      "name": "HY4.1 Flash Uncensored NVFP4",
      "entwickler": "lyber",
      "context": 1048576,
      "in": 0.05,
      "out": 0.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-26"
    },
    "ergo-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "lyber/ergo-abliterated",
      "name": "Ergo Abliterated",
      "entwickler": "lyber",
      "context": 1048576,
      "in": 1.1,
      "out": 3.33,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "relace-search": {
      "anbieter": "NanoGPT",
      "roh_id": "relace/relace-search",
      "name": "Relace Search",
      "entwickler": "relace",
      "context": 256000,
      "in": 1.0,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "relace-apply-3": {
      "anbieter": "NanoGPT",
      "roh_id": "relace/relace-apply-3",
      "name": "Relace Apply 3",
      "entwickler": "relace",
      "context": 256000,
      "in": 0.85,
      "out": 1.25,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-11"
    },
    "deepseek-v4-1-flash-abliterated": {
      "anbieter": "NanoGPT",
      "roh_id": "coralbricks/deepseek-v4.1-flash-abliterated",
      "name": "DeepSeek V4.1 Flash 1214 Abliterated (CoralBricks)",
      "entwickler": "coralbricks",
      "context": 1048576,
      "in": 0.29,
      "out": 0.99,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.297
    },
    "hydra-1-flash": {
      "anbieter": "NanoGPT",
      "roh_id": "perplexity/hydra-1-flash",
      "name": "Hydra 1 Flash",
      "entwickler": "Perplexity",
      "context": 1048576,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-18"
    },
    "muse-glimmer-1-5": {
      "anbieter": "NanoGPT",
      "roh_id": "meta/muse-glimmer-1.5",
      "name": "Meta Muse Glimmer 1.5",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-20"
    },
    "arlen-1": {
      "anbieter": "NanoGPT",
      "roh_id": "abliteration-ai/arlen-1",
      "name": "Arlen 1",
      "entwickler": "abliteration-ai",
      "context": 1048576,
      "in": 3.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "seit": "2026-12-26"
    },
    "gpt-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-latest",
      "name": "GPT Latest",
      "entwickler": "OpenAI",
      "context": 922000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 10.0
    },
    "gpt-chat-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-chat-latest",
      "name": "GPT Chat Latest",
      "entwickler": "OpenAI",
      "context": 922000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "glm-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "z-ai/glm-latest",
      "name": "GLM Latest",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 1.4,
      "out": 4.4,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.6
    },
    "gemini-pro-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-pro-latest",
      "name": "Gemini Pro Latest",
      "entwickler": "Google",
      "context": 1048576,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 2.0
    },
    "gemini-flash-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "google/gemini-flash-latest",
      "name": "Gemini Flash Latest",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.75
    },
    "minimax-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "minimax/minimax-latest",
      "name": "MiniMax Latest",
      "entwickler": "MiniMax",
      "context": 1000000,
      "in": 0.8,
      "out": 3.1,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 0.3
    },
    "gpt-astra-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-astra-latest",
      "name": "GPT Astra Latest",
      "entwickler": "OpenAI",
      "context": 922000,
      "in": 8.0,
      "out": 40.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing",
      "vorher": 10.0
    },
    "gpt-luna-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-luna-latest",
      "name": "GPT Luna Latest",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.1,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-sol-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-sol-latest",
      "name": "GPT Sol Latest",
      "entwickler": "OpenAI",
      "context": 922000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    },
    "gpt-terra-latest": {
      "anbieter": "NanoGPT",
      "roh_id": "openai/gpt-terra-latest",
      "name": "GPT Terra Latest",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "url": "https://nano-gpt.com/api-pricing"
    }
  },
  "chutes": {
    "qwen3-30b-a3b-instruct-2507-tee": {
      "anbieter": "Chutes",
      "roh_id": "Qwen/Qwen3-30B-A3B-Instruct-2507-TEE",
      "name": "Qwen3 30B A3B Instruct 2507 TEE",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.1,
      "out": 0.32,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-27"
    },
    "gemma-4-26b-a4b-it-tee": {
      "anbieter": "Chutes",
      "roh_id": "google/gemma-4-26B-A4B-it-TEE",
      "name": "gemma 4 26B A4B it TEE",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.04,
      "out": 0.146,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-06",
      "vorher": 0.032
    },
    "mistral-nemo-instruct-2407-tee": {
      "anbieter": "Chutes",
      "roh_id": "mistralai/Mistral-Nemo-Instruct-2407-TEE",
      "name": "Mistral Nemo Instruct 2407 TEE",
      "entwickler": "Mistral",
      "context": 131072,
      "in": 0.03,
      "out": 0.03,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-27"
    },
    "deepseek-v4-1-flash-1214-tee": {
      "anbieter": "Chutes",
      "roh_id": "deepseek-ai/DeepSeek-V4.1-Flash-1214-TEE",
      "name": "DeepSeek V4.1 Flash 1214 TEE",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.65,
      "out": 3.35,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-15",
      "vorher": 0.55
    },
    "gemma-4-31b-turbo-tee": {
      "anbieter": "Chutes",
      "roh_id": "google/gemma-4-31B-turbo-TEE",
      "name": "gemma 4 31B turbo TEE",
      "entwickler": "Google",
      "context": 131072,
      "in": 0.095,
      "out": 0.29,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "vorher": 0.12
    },
    "qwen3-vl-30b-a3b-instruct-tee": {
      "anbieter": "Chutes",
      "roh_id": "Qwen/Qwen3-VL-30B-A3B-Instruct-TEE",
      "name": "Qwen3 VL 30B A3B Instruct TEE",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.17,
      "out": 0.65,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-27"
    },
    "deepseek-v3-2-tee": {
      "anbieter": "Chutes",
      "roh_id": "deepseek-ai/DeepSeek-V3.2-TEE",
      "name": "DeepSeek V3.2 TEE",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 1.42,
      "out": 4.7,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "vorher": 1.0
    },
    "qwen3-8-27b-tee": {
      "anbieter": "Chutes",
      "roh_id": "Qwen/Qwen3.8-27B-TEE",
      "name": "Qwen3.8 27B TEE",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.075,
      "out": 1.56,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "vorher": 0.06
    },
    "glm-5-1-tee": {
      "anbieter": "Chutes",
      "roh_id": "zai-org/GLM-5.1-TEE",
      "name": "GLM 5.1 TEE",
      "entwickler": "Z.ai",
      "context": 202752,
      "in": 1.95,
      "out": 6.2,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "vorher": 1.25
    },
    "deepseek-v4-1-flash-1214-uncensored-tee": {
      "anbieter": "Chutes",
      "roh_id": "dealignai/DeepSeek-V4.1-Flash-1214-UNCENSORED-TEE",
      "name": "DeepSeek V4.1 Flash 1214 UNCENSORED TEE",
      "entwickler": "dealignai",
      "context": 1048576,
      "in": 0.55,
      "out": 1.4,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-18",
      "vorher": 0.32
    },
    "qwen4-35b-a3b-tee": {
      "anbieter": "Chutes",
      "roh_id": "Qwen/Qwen4-35B-A3B-TEE",
      "name": "Qwen4 35B A3B TEE",
      "entwickler": "Qwen",
      "context": 1048576,
      "in": 0.06,
      "out": 0.37,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-06",
      "vorher": 0.036
    },
    "qwen3-6-27b-tee": {
      "anbieter": "Chutes",
      "roh_id": "Qwen/Qwen3.6-27B-TEE",
      "name": "Qwen3.6 27B TEE",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.31,
      "out": 3.04,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "vorher": 0.249
    },
    "gpt-oss-120b-tee": {
      "anbieter": "Chutes",
      "roh_id": "openai/gpt-oss-120b-TEE",
      "name": "gpt oss 120b TEE",
      "entwickler": "OpenAI",
      "context": 131072,
      "in": 0.12,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-27"
    },
    "hy4-1-flash-tee": {
      "anbieter": "Chutes",
      "roh_id": "tencent/Hy4.1-Flash-TEE",
      "name": "Hy4.1 Flash TEE",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 0.6,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-26",
      "vorher": 0.15
    },
    "glm-5-2-tee": {
      "anbieter": "Chutes",
      "roh_id": "zai-org/GLM-5.2-TEE",
      "name": "GLM 5.2 TEE",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 1.35,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "vorher": 1.25
    },
    "glm-5-3-flash-uncensored-tee": {
      "anbieter": "Chutes",
      "roh_id": "dealignai/GLM-5.3-Flash-UNCENSORED-TEE",
      "name": "GLM 5.3 Flash UNCENSORED TEE",
      "entwickler": "dealignai",
      "context": 1048576,
      "in": 0.7,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-11-30",
      "vorher": 0.165
    },
    "qwen3-5-27b-tee": {
      "anbieter": "Chutes",
      "roh_id": "Qwen/Qwen3.5-27B-TEE",
      "name": "Qwen3.5 27B TEE",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.225,
      "out": 1.88,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "vorher": 0.18
    },
    "inkling-2-mini-tee": {
      "anbieter": "Chutes",
      "roh_id": "thinkingmachines/Inkling-2-Mini-TEE",
      "name": "Inkling 2 Mini TEE",
      "entwickler": "thinkingmachines",
      "context": 262144,
      "in": 0.06,
      "out": 0.24,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-06",
      "vorher": 0.0241
    },
    "qwen3-coder-next-tee": {
      "anbieter": "Chutes",
      "roh_id": "Qwen/Qwen3-Coder-Next-TEE",
      "name": "Qwen3 Coder Next TEE",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.11,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-27"
    },
    "muse-glimmer-1-5-30b-tee": {
      "anbieter": "Chutes",
      "roh_id": "meta/Muse-Glimmer-1.5-30B-TEE",
      "name": "Muse Glimmer 1.5 30B TEE",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-27"
    },
    "qwen3-8-27b-uncensored-tee": {
      "anbieter": "Chutes",
      "roh_id": "orcarouter/Qwen3.8-27B-Uncensored-TEE",
      "name": "Qwen3.8 27B Uncensored TEE",
      "entwickler": "orcarouter",
      "context": 262144,
      "in": 0.1,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-11-30",
      "vorher": 0.06
    },
    "deepseek-v4-pro-0813": {
      "anbieter": "Chutes",
      "roh_id": "deepseek-ai/DeepSeek-V4-Pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.85,
      "out": 2.65,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models"
    },
    "kimi-k3-1-pro-tee": {
      "anbieter": "Chutes",
      "roh_id": "moonshotai/Kimi-K3.1-Pro-TEE",
      "name": "Kimi K3.1 Pro TEE",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 2.7,
      "out": 13.5,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-26",
      "vorher": 2.0
    },
    "deepseek-v4-1-flash-1017": {
      "anbieter": "Chutes",
      "roh_id": "deepseek-ai/DeepSeek-V4.1-Flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.2,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "vorher": 0.3
    },
    "ergo-tee": {
      "anbieter": "Chutes",
      "roh_id": "Amazon-FMR/Ergo-TEE",
      "name": "Ergo TEE",
      "entwickler": "amazon-fmr",
      "context": 1048576,
      "in": 1.6,
      "out": 5.05,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-02",
      "vorher": 0.85
    },
    "glm-5-3": {
      "anbieter": "Chutes",
      "roh_id": "zai-org/GLM-5.3",
      "name": "GLM 5.3",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 1.225,
      "out": 3.85,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "vorher": 0.8
    },
    "deepseek-v4-1-flash-1214": {
      "anbieter": "Chutes",
      "roh_id": "deepseek-ai/DeepSeek-V4.1-Flash-1214",
      "name": "DeepSeek V4.1 Flash 1214",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.2,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-25"
    },
    "kimi-k2-7-code": {
      "anbieter": "Chutes",
      "roh_id": "moonshotai/Kimi-K2.7-Code",
      "name": "Kimi K2.7 Code",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.832,
      "out": 3.5,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models"
    },
    "qwen4-max": {
      "anbieter": "Chutes",
      "roh_id": "Qwen/Qwen4-Max",
      "name": "Qwen4 Max",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 1.5,
      "out": 4.5,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models"
    },
    "qwen3-8-2-4t-a95b": {
      "anbieter": "Chutes",
      "roh_id": "Qwen/Qwen3.8-2.4T-A95B",
      "name": "Qwen3.8 2.4T A95B",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models"
    },
    "gemma-4-31b-it-heretic-tee": {
      "anbieter": "Chutes",
      "roh_id": "coder3101/gemma-4-31B-it-heretic-TEE",
      "name": "gemma 4 31B it heretic TEE",
      "entwickler": "coder3101",
      "context": 131072,
      "in": 0.4,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-11-30",
      "vorher": 0.12
    },
    "deepseek-v4-1-flash": {
      "anbieter": "Chutes",
      "roh_id": "deepseek-ai/DeepSeek-V4.1-Flash",
      "name": "DeepSeek V4.1 Flash",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.2,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-25"
    },
    "glm-5-2-fast": {
      "anbieter": "Chutes",
      "roh_id": "zai-org/GLM-5.2-Fast",
      "name": "GLM 5.2 Fast",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 2.45,
      "out": 7.7,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models"
    },
    "sn120-i-9b-tee": {
      "anbieter": "Chutes",
      "roh_id": "sn120/SN120-I-9B-TEE",
      "name": "SN120 I 9B TEE",
      "entwickler": "sn120",
      "context": 262144,
      "in": 0.0306,
      "out": 0.1223,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-20"
    },
    "glm-5-4": {
      "anbieter": "Chutes",
      "roh_id": "zai-org/GLM-5.4",
      "name": "GLM 5.4",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 1.307,
      "out": 4.107,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-25"
    },
    "qwen3-8-flash": {
      "anbieter": "Chutes",
      "roh_id": "Qwen/Qwen3.8-Flash",
      "name": "Qwen3.8 Flash",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.142,
      "out": 0.446,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-25"
    },
    "qwen3-8-max-0902": {
      "anbieter": "Chutes",
      "roh_id": "Qwen/Qwen3.8-Max-0902",
      "name": "Qwen3.8 Max 0902",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models"
    },
    "deepseek-v4-pro": {
      "anbieter": "Chutes",
      "roh_id": "deepseek-ai/DeepSeek-V4-Pro",
      "name": "DeepSeek V4 Pro",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 1.6,
      "out": 3.2,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-25"
    },
    "deepseek-v4-flash-0731": {
      "anbieter": "Chutes",
      "roh_id": "deepseek-ai/DeepSeek-V4-Flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.411,
      "out": 1.232,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-25"
    },
    "glm-5-3-prime": {
      "anbieter": "Chutes",
      "roh_id": "zai-org/GLM-5.3-Prime",
      "name": "GLM 5.3 Prime",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 1.867,
      "out": 5.867,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "seit": "2026-12-25"
    },
    "kimi-k3-tee": {
      "anbieter": "Chutes",
      "roh_id": "moonshotai/Kimi-K3-TEE",
      "name": "Kimi K3 TEE",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 2.3,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "url": "https://chutes.ai/models",
      "vorher": 1.85
    }
  },
  "deepinfra": {
    "llama-3-2-11b-vision-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Llama-3.2-11B-Vision-Instruct",
      "name": "Llama 3.2 11B Vision Instruct",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.345,
      "out": 0.345,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Llama-3.2-11B-Vision-Instruct"
    },
    "deepseek-v3-1": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V3.1",
      "name": "DeepSeek V3.1",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.25,
      "out": 0.95,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V3.1"
    },
    "nvidia-nemotron-3-5-lightning": {
      "anbieter": "DeepInfra",
      "roh_id": "nvidia/NVIDIA-Nemotron-3.5-Lightning",
      "name": "NVIDIA Nemotron 3.5 Lightning",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.06,
      "out": 0.16,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/nvidia/NVIDIA-Nemotron-3.5-Lightning"
    },
    "l3-8b-lunaris-v1-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "Sao10K/L3-8B-Lunaris-v1-Turbo",
      "name": "L3 8B Lunaris v1 Turbo",
      "entwickler": "sao10k",
      "context": 8192,
      "in": 0.04,
      "out": 0.05,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Sao10K/L3-8B-Lunaris-v1-Turbo"
    },
    "qwen3-6-35b-a3b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.6-35B-A3B",
      "name": "Qwen3.6 35B A3B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.1,
      "out": 0.95,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.6-35B-A3B"
    },
    "qwen3-max": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-Max",
      "name": "Qwen3 Max",
      "entwickler": "Qwen",
      "context": 256000,
      "in": 1.2,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-Max"
    },
    "nvidia-nemotron-3-ultra-550b-a55b-bf16": {
      "anbieter": "DeepInfra",
      "roh_id": "nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16",
      "name": "NVIDIA Nemotron 3 Ultra 550B A55B BF16",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16"
    },
    "gemma-3-4b-it": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemma-3-4b-it",
      "name": "gemma 3 4b it",
      "entwickler": "Google",
      "context": 131072,
      "in": 0.05,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemma-3-4b-it"
    },
    "claude-sonnet-5-5": {
      "anbieter": "DeepInfra",
      "roh_id": "anthropic/claude-sonnet-5-5",
      "name": "claude sonnet 5 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/anthropic/claude-sonnet-5-5"
    },
    "seed-2-0-code": {
      "anbieter": "DeepInfra",
      "roh_id": "ByteDance/Seed-2.0-code",
      "name": "Seed 2.0 code",
      "entwickler": "bytedance",
      "context": 256000,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/ByteDance/Seed-2.0-code"
    },
    "glm-5-4": {
      "anbieter": "DeepInfra",
      "roh_id": "zai-org/GLM-5.4",
      "name": "GLM 5.4",
      "entwickler": "Z.ai",
      "context": 1000000,
      "in": 1.19,
      "out": 3.74,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/zai-org/GLM-5.4",
      "seit": "2026-12-25"
    },
    "claude-opus-5": {
      "anbieter": "DeepInfra",
      "roh_id": "anthropic/claude-opus-5",
      "name": "claude opus 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/anthropic/claude-opus-5"
    },
    "glm-5-1": {
      "anbieter": "DeepInfra",
      "roh_id": "zai-org/GLM-5.1",
      "name": "GLM 5.1",
      "entwickler": "Z.ai",
      "context": 202752,
      "in": 1.05,
      "out": 3.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/zai-org/GLM-5.1"
    },
    "gemma-2-9b-it": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemma-2-9b-it",
      "name": "gemma 2 9b it",
      "entwickler": "Google",
      "context": 8192,
      "in": 0.03,
      "out": 0.06,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemma-2-9b-it"
    },
    "mixtral-8x22b-instruct-v0-1": {
      "anbieter": "DeepInfra",
      "roh_id": "mistralai/Mixtral-8x22B-Instruct-v0.1",
      "name": "Mixtral 8x22B Instruct v0.1",
      "entwickler": "Mistral",
      "context": 65536,
      "in": 0.65,
      "out": 0.65,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/mistralai/Mixtral-8x22B-Instruct-v0.1"
    },
    "qwen3-5-4b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.5-4B",
      "name": "Qwen3.5 4B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.03,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.5-4B"
    },
    "l3-3-70b-euryale-v2-3": {
      "anbieter": "DeepInfra",
      "roh_id": "Sao10K/L3.3-70B-Euryale-v2.3",
      "name": "L3.3 70B Euryale v2.3",
      "entwickler": "sao10k",
      "context": 131072,
      "in": 0.85,
      "out": 0.85,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Sao10K/L3.3-70B-Euryale-v2.3"
    },
    "kimi-k3": {
      "anbieter": "DeepInfra",
      "roh_id": "moonshotai/Kimi-K3",
      "name": "Kimi K3",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 2.85,
      "out": 14.25,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/moonshotai/Kimi-K3"
    },
    "gemini-3-1-pro": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemini-3.1-pro",
      "name": "gemini 3.1 pro",
      "entwickler": "Google",
      "context": 1000000,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemini-3.1-pro"
    },
    "minimax-m2": {
      "anbieter": "DeepInfra",
      "roh_id": "MiniMaxAI/MiniMax-M2",
      "name": "MiniMax M2",
      "entwickler": "minimaxai",
      "context": 262144,
      "in": 0.254,
      "out": 1.02,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/MiniMaxAI/MiniMax-M2"
    },
    "qwen3-coder-480b-a35b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-Coder-480B-A35B-Instruct",
      "name": "Qwen3 Coder 480B A35B Instruct",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.4,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-Coder-480B-A35B-Instruct"
    },
    "claude-sonnet-5": {
      "anbieter": "DeepInfra",
      "roh_id": "anthropic/claude-sonnet-5",
      "name": "claude sonnet 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/anthropic/claude-sonnet-5"
    },
    "hermes-3-llama-3-1-70b": {
      "anbieter": "DeepInfra",
      "roh_id": "NousResearch/Hermes-3-Llama-3.1-70B",
      "name": "Hermes 3 Llama 3.1 70B",
      "entwickler": "nousresearch",
      "context": 131072,
      "in": 0.7,
      "out": 0.7,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/NousResearch/Hermes-3-Llama-3.1-70B"
    },
    "minimax-m2-5": {
      "anbieter": "DeepInfra",
      "roh_id": "MiniMaxAI/MiniMax-M2.5",
      "name": "MiniMax M2.5",
      "entwickler": "minimaxai",
      "context": 196608,
      "in": 0.15,
      "out": 1.15,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/MiniMaxAI/MiniMax-M2.5"
    },
    "mixtral-8x7b-instruct-v0-1": {
      "anbieter": "DeepInfra",
      "roh_id": "mistralai/Mixtral-8x7B-Instruct-v0.1",
      "name": "Mixtral 8x7B Instruct v0.1",
      "entwickler": "Mistral",
      "context": 32768,
      "in": 0.54,
      "out": 0.54,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/mistralai/Mixtral-8x7B-Instruct-v0.1"
    },
    "glm-4-6": {
      "anbieter": "DeepInfra",
      "roh_id": "zai-org/GLM-4.6",
      "name": "GLM 4.6",
      "entwickler": "Z.ai",
      "context": 202752,
      "in": 0.5,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/zai-org/GLM-4.6"
    },
    "mistral-small-3-1-24b-instruct-2503": {
      "anbieter": "DeepInfra",
      "roh_id": "mistralai/Mistral-Small-3.1-24B-Instruct-2503",
      "name": "Mistral Small 3.1 24B Instruct 2503",
      "entwickler": "Mistral",
      "context": 128000,
      "in": 0.05,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/mistralai/Mistral-Small-3.1-24B-Instruct-2503"
    },
    "qwen2-5-coder-32b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen2.5-Coder-32B-Instruct",
      "name": "Qwen2.5 Coder 32B Instruct",
      "entwickler": "Qwen",
      "context": 32768,
      "in": 0.06,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen2.5-Coder-32B-Instruct"
    },
    "qwen3-max-thinking": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-Max-Thinking",
      "name": "Qwen3 Max Thinking",
      "entwickler": "Qwen",
      "context": 256000,
      "in": 1.2,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-Max-Thinking"
    },
    "deepseek-r1-0528-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-R1-0528-Turbo",
      "name": "DeepSeek R1 0528 Turbo",
      "entwickler": "DeepSeek",
      "context": 32768,
      "in": 1.0,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-R1-0528-Turbo"
    },
    "qwen3-8-2-4t-a95b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.8-2.4T-A95B",
      "name": "Qwen3.8 2.4T A95B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.8-2.4T-A95B"
    },
    "openchat-3-6-8b": {
      "anbieter": "DeepInfra",
      "roh_id": "openchat/openchat-3.6-8b",
      "name": "openchat 3.6 8b",
      "entwickler": "openchat",
      "context": 8192,
      "in": 0.055,
      "out": 0.055,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/openchat/openchat-3.6-8b"
    },
    "gpt-oss-120b-ultra": {
      "anbieter": "DeepInfra",
      "roh_id": "openai/gpt-oss-120b-Ultra",
      "name": "gpt oss 120b Ultra",
      "entwickler": "OpenAI",
      "context": 131072,
      "in": 0.2,
      "out": 0.95,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/openai/gpt-oss-120b-Ultra"
    },
    "qwen3-5-122b-a10b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.5-122B-A10B",
      "name": "Qwen3.5 122B A10B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.29,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.5-122B-A10B"
    },
    "olmocr-7b-0825": {
      "anbieter": "DeepInfra",
      "roh_id": "allenai/olmOCR-7B-0825",
      "name": "olmOCR 7B 0825",
      "entwickler": "allenai",
      "context": 16384,
      "in": 0.14,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/allenai/olmOCR-7B-0825"
    },
    "phi-3-medium-4k-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "microsoft/Phi-3-medium-4k-instruct",
      "name": "Phi 3 medium 4k instruct",
      "entwickler": "Microsoft",
      "context": 4096,
      "in": 0.14,
      "out": 0.14,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/microsoft/Phi-3-medium-4k-instruct"
    },
    "glm-5-2": {
      "anbieter": "DeepInfra",
      "roh_id": "zai-org/GLM-5.2",
      "name": "GLM 5.2",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.5625,
      "out": 1.8,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/zai-org/GLM-5.2",
      "vorher": 0.75
    },
    "gemma-4-31b-it-ultra": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemma-4-31B-it-Ultra",
      "name": "gemma 4 31B it Ultra",
      "entwickler": "Google",
      "context": 131072,
      "in": 0.27,
      "out": 0.76,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemma-4-31B-it-Ultra"
    },
    "granite-4-2-8b": {
      "anbieter": "DeepInfra",
      "roh_id": "ibm-granite/granite-4.2-8b",
      "name": "granite 4.2 8b",
      "entwickler": "ibm-granite",
      "context": 131072,
      "in": 0.06,
      "out": 0.25,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/ibm-granite/granite-4.2-8b"
    },
    "mistral-7b-instruct-v0-2": {
      "anbieter": "DeepInfra",
      "roh_id": "mistralai/Mistral-7B-Instruct-v0.2",
      "name": "Mistral 7B Instruct v0.2",
      "entwickler": "Mistral",
      "context": 32768,
      "in": 0.055,
      "out": 0.055,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/mistralai/Mistral-7B-Instruct-v0.2"
    },
    "qwen3-vl-4b-thinking": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-VL-4B-Thinking",
      "name": "Qwen3 VL 4B Thinking",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.1,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-VL-4B-Thinking"
    },
    "ornith-1-0-35b": {
      "anbieter": "DeepInfra",
      "roh_id": "deepreinforce-ai/Ornith-1.0-35B",
      "name": "Ornith 1.0 35B",
      "entwickler": "deepreinforce-ai",
      "context": 262144,
      "in": 0.1,
      "out": 0.75,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepreinforce-ai/Ornith-1.0-35B"
    },
    "qwq-32b-preview": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/QwQ-32B-Preview",
      "name": "QwQ 32B Preview",
      "entwickler": "Qwen",
      "context": 32768,
      "in": 0.12,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/QwQ-32B-Preview"
    },
    "kimi-k2-7-code": {
      "anbieter": "DeepInfra",
      "roh_id": "moonshotai/Kimi-K2.7-Code",
      "name": "Kimi K2.7 Code",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.68,
      "out": 3.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/moonshotai/Kimi-K2.7-Code"
    },
    "mythomax-l2-13b": {
      "anbieter": "DeepInfra",
      "roh_id": "Gryphe/MythoMax-L2-13b",
      "name": "MythoMax L2 13b",
      "entwickler": "gryphe",
      "context": 4096,
      "in": 0.4,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Gryphe/MythoMax-L2-13b"
    },
    "qwen3-235b-a22b-instruct-2507": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-235B-A22B-Instruct-2507",
      "name": "Qwen3 235B A22B Instruct 2507",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.09,
      "out": 0.55,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-235B-A22B-Instruct-2507"
    },
    "deepseek-v3-0324": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V3-0324",
      "name": "DeepSeek V3 0324",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.24,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V3-0324"
    },
    "reflection-llama-3-1-70b": {
      "anbieter": "DeepInfra",
      "roh_id": "mattshumer/Reflection-Llama-3.1-70B",
      "name": "Reflection Llama 3.1 70B",
      "entwickler": "mattshumer",
      "context": 8192,
      "in": 0.35,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/mattshumer/Reflection-Llama-3.1-70B"
    },
    "inkling-2-small": {
      "anbieter": "DeepInfra",
      "roh_id": "thinkingmachines/Inkling-2-Small",
      "name": "Inkling 2 Small",
      "entwickler": "thinkingmachines",
      "context": 1048576,
      "in": 0.3,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/thinkingmachines/Inkling-2-Small"
    },
    "qwen3-8-27b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.8-27B",
      "name": "Qwen3.8 27B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.15,
      "out": 1.875,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.8-27B",
      "vorher": 0.2
    },
    "gemini-3-1-flash-lite": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemini-3.1-flash-lite",
      "name": "gemini 3.1 flash lite",
      "entwickler": "Google",
      "context": 1000000,
      "in": 0.25,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemini-3.1-flash-lite"
    },
    "ling-3-3-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "inclusionAI/Ling-3.3-flash",
      "name": "Ling 3.3 flash",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/inclusionAI/Ling-3.3-flash",
      "seit": "2026-12-26"
    },
    "llama-3-2-1b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Llama-3.2-1B-Instruct",
      "name": "Llama 3.2 1B Instruct",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.005,
      "out": 0.01,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Llama-3.2-1B-Instruct"
    },
    "qwen2-7b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen2-7B-Instruct",
      "name": "Qwen2 7B Instruct",
      "entwickler": "Qwen",
      "context": 32768,
      "in": 0.055,
      "out": 0.055,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen2-7B-Instruct"
    },
    "llama2-13b-tiefighter": {
      "anbieter": "DeepInfra",
      "roh_id": "KoboldAI/LLaMA2-13B-Tiefighter",
      "name": "LLaMA2 13B Tiefighter",
      "entwickler": "koboldai",
      "context": 4096,
      "in": 0.1,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/KoboldAI/LLaMA2-13B-Tiefighter"
    },
    "l3-1-70b-euryale-v2-2": {
      "anbieter": "DeepInfra",
      "roh_id": "Sao10K/L3.1-70B-Euryale-v2.2",
      "name": "L3.1 70B Euryale v2.2",
      "entwickler": "sao10k",
      "context": 131072,
      "in": 0.85,
      "out": 0.85,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Sao10K/L3.1-70B-Euryale-v2.2"
    },
    "qwen3-6-27b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.6-27B",
      "name": "Qwen3.6 27B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.32,
      "out": 3.2,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.6-27B"
    },
    "qwen3-8-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.8-Flash",
      "name": "Qwen3.8 Flash",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.113,
      "out": 0.382,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.8-Flash"
    },
    "nvidia-nemotron-nano-12b-v2-vl": {
      "anbieter": "DeepInfra",
      "roh_id": "nvidia/NVIDIA-Nemotron-Nano-12B-v2-VL",
      "name": "NVIDIA Nemotron Nano 12B v2 VL",
      "entwickler": "NVIDIA",
      "context": 131072,
      "in": 0.2,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/nvidia/NVIDIA-Nemotron-Nano-12B-v2-VL"
    },
    "ling-3-0-flash-fin": {
      "anbieter": "DeepInfra",
      "roh_id": "inclusionAI/Ling-3.0-flash-Fin",
      "name": "Ling 3.0 flash Fin",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.06,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/inclusionAI/Ling-3.0-flash-Fin"
    },
    "deepseek-v3-1-terminus": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V3.1-Terminus",
      "name": "DeepSeek V3.1 Terminus",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.27,
      "out": 0.95,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V3.1-Terminus"
    },
    "hy3": {
      "anbieter": "DeepInfra",
      "roh_id": "tencent/Hy3",
      "name": "Hy3",
      "entwickler": "Tencent",
      "context": 262144,
      "in": 0.13,
      "out": 0.53,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/tencent/Hy3"
    },
    "gemma-3-12b-it": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemma-3-12b-it",
      "name": "gemma 3 12b it",
      "entwickler": "Google",
      "context": 131072,
      "in": 0.05,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemma-3-12b-it"
    },
    "deepseek-r1": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-R1",
      "name": "DeepSeek R1",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.7,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-R1"
    },
    "mistral-7b-instruct-v0-3": {
      "anbieter": "DeepInfra",
      "roh_id": "mistralai/Mistral-7B-Instruct-v0.3",
      "name": "Mistral 7B Instruct v0.3",
      "entwickler": "Mistral",
      "context": 32768,
      "in": 0.028,
      "out": 0.054,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/mistralai/Mistral-7B-Instruct-v0.3"
    },
    "qwen3-7-max": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.7-Max",
      "name": "Qwen3.7 Max",
      "entwickler": "Qwen",
      "context": 256000,
      "in": 2.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.7-Max"
    },
    "nemotron-4-340b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "nvidia/Nemotron-4-340B-Instruct",
      "name": "Nemotron 4 340B Instruct",
      "entwickler": "NVIDIA",
      "context": 4096,
      "in": 4.2,
      "out": 4.2,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/nvidia/Nemotron-4-340B-Instruct"
    },
    "deepseek-v4-pro-0813": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V4-Pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.3,
      "out": 2.6,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V4-Pro-0813"
    },
    "granite-4-2-30b": {
      "anbieter": "DeepInfra",
      "roh_id": "ibm-granite/granite-4.2-30b",
      "name": "granite 4.2 30b",
      "entwickler": "ibm-granite",
      "context": 131072,
      "in": 0.16,
      "out": 0.65,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/ibm-granite/granite-4.2-30b"
    },
    "qwen3-next-80b-a3b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-Next-80B-A3B-Instruct",
      "name": "Qwen3 Next 80B A3B Instruct",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.09,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-Next-80B-A3B-Instruct"
    },
    "mimo-v2-6-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "XiaomiMiMo/MiMo-V2.6-Flash",
      "name": "MiMo V2.6 Flash",
      "entwickler": "xiaomimimo",
      "context": 1048576,
      "in": 0.14,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/XiaomiMiMo/MiMo-V2.6-Flash"
    },
    "qwen2-5-7b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen2.5-7B-Instruct",
      "name": "Qwen2.5 7B Instruct",
      "entwickler": "Qwen",
      "context": 32768,
      "in": 0.04,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen2.5-7B-Instruct"
    },
    "gemini-3-5-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemini-3.5-flash",
      "name": "gemini 3.5 flash",
      "entwickler": "Google",
      "context": 1000000,
      "in": 1.5,
      "out": 9.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemini-3.5-flash"
    },
    "gemini-2-0-flash-001": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemini-2.0-flash-001",
      "name": "gemini 2.0 flash 001",
      "entwickler": "Google",
      "context": 1000000,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemini-2.0-flash-001"
    },
    "llama-4-maverick-17b-128e-instruct-fp8": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8",
      "name": "Llama 4 Maverick 17B 128E Instruct FP8",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.2,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8"
    },
    "muse-glimmer-1-5-30b": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-models/Muse-Glimmer-1.5-30B",
      "name": "Muse Glimmer 1.5 30B",
      "entwickler": "meta-models",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-models/Muse-Glimmer-1.5-30B",
      "seit": "2026-12-20"
    },
    "qwen3-vl-4b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-VL-4B-Instruct",
      "name": "Qwen3 VL 4B Instruct",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.1,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-VL-4B-Instruct"
    },
    "ling-3-0-flash-vl": {
      "anbieter": "DeepInfra",
      "roh_id": "inclusionAI/Ling-3.0-flash-VL",
      "name": "Ling 3.0 flash VL",
      "entwickler": "inclusionAI",
      "context": 131072,
      "in": 0.06,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/inclusionAI/Ling-3.0-flash-VL"
    },
    "phind-codellama-34b-v2": {
      "anbieter": "DeepInfra",
      "roh_id": "Phind/Phind-CodeLlama-34B-v2",
      "name": "Phind CodeLlama 34B v2",
      "entwickler": "phind",
      "context": 4096,
      "in": 0.6,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Phind/Phind-CodeLlama-34B-v2"
    },
    "qwen3-5-2b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.5-2B",
      "name": "Qwen3.5 2B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.02,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.5-2B"
    },
    "gpt-oss-120b": {
      "anbieter": "DeepInfra",
      "roh_id": "openai/gpt-oss-120b",
      "name": "gpt oss 120b",
      "entwickler": "OpenAI",
      "context": 131072,
      "in": 0.037,
      "out": 0.17,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/openai/gpt-oss-120b"
    },
    "nvidia-nemotron-3-5-super-vl": {
      "anbieter": "DeepInfra",
      "roh_id": "nvidia/NVIDIA-Nemotron-3.5-Super-VL",
      "name": "NVIDIA Nemotron 3.5 Super VL",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/nvidia/NVIDIA-Nemotron-3.5-Super-VL"
    },
    "kimi-k2-instruct-0905": {
      "anbieter": "DeepInfra",
      "roh_id": "moonshotai/Kimi-K2-Instruct-0905",
      "name": "Kimi K2 Instruct 0905",
      "entwickler": "Moonshot AI",
      "context": 131072,
      "in": 0.4,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/moonshotai/Kimi-K2-Instruct-0905"
    },
    "gemini-2-5-pro": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemini-2.5-pro",
      "name": "gemini 2.5 pro",
      "entwickler": "Google",
      "context": 1000000,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemini-2.5-pro"
    },
    "qwen2-5-72b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen2.5-72B-Instruct",
      "name": "Qwen2.5 72B Instruct",
      "entwickler": "Qwen",
      "context": 32768,
      "in": 0.36,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen2.5-72B-Instruct"
    },
    "qwen3-30b-a3b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-30B-A3B",
      "name": "Qwen3 30B A3B",
      "entwickler": "Qwen",
      "context": 40960,
      "in": 0.12,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-30B-A3B"
    },
    "olmocr-7b-0725-fp8": {
      "anbieter": "DeepInfra",
      "roh_id": "allenai/olmOCR-7B-0725-FP8",
      "name": "olmOCR 7B 0725 FP8",
      "entwickler": "allenai",
      "context": 16384,
      "in": 0.27,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/allenai/olmOCR-7B-0725-FP8"
    },
    "qwen3-5-27b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.5-27B",
      "name": "Qwen3.5 27B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.26,
      "out": 2.6,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.5-27B"
    },
    "llama-3-3-70b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Llama-3.3-70B-Instruct",
      "name": "Llama 3.3 70B Instruct",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.23,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Llama-3.3-70B-Instruct"
    },
    "deepseek-r1-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-R1-Turbo",
      "name": "DeepSeek R1 Turbo",
      "entwickler": "DeepSeek",
      "context": 40960,
      "in": 1.0,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-R1-Turbo"
    },
    "hy4-1-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "tencent/Hy4.1-flash",
      "name": "Hy4.1 flash",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 0.07,
      "out": 0.281,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/tencent/Hy4.1-flash",
      "seit": "2026-12-25"
    },
    "deepseek-v3": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V3",
      "name": "DeepSeek V3",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.32,
      "out": 0.89,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V3"
    },
    "claude-opus-4-7": {
      "anbieter": "DeepInfra",
      "roh_id": "anthropic/claude-opus-4-7",
      "name": "claude opus 4 7",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/anthropic/claude-opus-4-7"
    },
    "sky-t1-32b-preview": {
      "anbieter": "DeepInfra",
      "roh_id": "NovaSky-AI/Sky-T1-32B-Preview",
      "name": "Sky T1 32B Preview",
      "entwickler": "novasky-ai",
      "context": 32768,
      "in": 0.12,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/NovaSky-AI/Sky-T1-32B-Preview"
    },
    "airoboros-70b": {
      "anbieter": "DeepInfra",
      "roh_id": "deepinfra/airoboros-70b",
      "name": "airoboros 70b",
      "entwickler": "deepinfra",
      "context": 4096,
      "in": 0.7,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepinfra/airoboros-70b"
    },
    "llama-4-scout-17b-16e-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Llama-4-Scout-17B-16E-Instruct",
      "name": "Llama 4 Scout 17B 16E Instruct",
      "entwickler": "Meta",
      "context": 327680,
      "in": 0.1,
      "out": 0.3,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Llama-4-Scout-17B-16E-Instruct"
    },
    "seed-2-0-pro": {
      "anbieter": "DeepInfra",
      "roh_id": "ByteDance/Seed-2.0-pro",
      "name": "Seed 2.0 pro",
      "entwickler": "bytedance",
      "context": 256000,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/ByteDance/Seed-2.0-pro"
    },
    "meta-llama-3-1-8b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Meta-Llama-3.1-8B-Instruct",
      "name": "Meta Llama 3.1 8B Instruct",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.02,
      "out": 0.05,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Meta-Llama-3.1-8B-Instruct"
    },
    "mistral-nemo-instruct-2407": {
      "anbieter": "DeepInfra",
      "roh_id": "mistralai/Mistral-Nemo-Instruct-2407",
      "name": "Mistral Nemo Instruct 2407",
      "entwickler": "Mistral",
      "context": 131072,
      "in": 0.029,
      "out": 0.03,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/mistralai/Mistral-Nemo-Instruct-2407"
    },
    "glm-4-5-air": {
      "anbieter": "DeepInfra",
      "roh_id": "zai-org/GLM-4.5-Air",
      "name": "GLM 4.5 Air",
      "entwickler": "Z.ai",
      "context": 131072,
      "in": 0.2,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/zai-org/GLM-4.5-Air"
    },
    "glm-5-3": {
      "anbieter": "DeepInfra",
      "roh_id": "zai-org/GLM-5.3",
      "name": "GLM 5.3",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.5625,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/zai-org/GLM-5.3",
      "vorher": 0.9
    },
    "claude-4-sonnet": {
      "anbieter": "DeepInfra",
      "roh_id": "anthropic/claude-4-sonnet",
      "name": "claude 4 sonnet",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 3.3,
      "out": 16.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/anthropic/claude-4-sonnet"
    },
    "minicpm-llama3-v-2-5": {
      "anbieter": "DeepInfra",
      "roh_id": "openbmb/MiniCPM-Llama3-V-2_5",
      "name": "MiniCPM Llama3 V 2_5",
      "entwickler": "openbmb",
      "context": 8192,
      "in": 0.34,
      "out": 0.34,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/openbmb/MiniCPM-Llama3-V-2_5"
    },
    "qwen3-235b-a22b-thinking-2507": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-235B-A22B-Thinking-2507",
      "name": "Qwen3 235B A22B Thinking 2507",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.23,
      "out": 2.3,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-235B-A22B-Thinking-2507"
    },
    "qwen3-8-max": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.8-Max",
      "name": "Qwen3.8 Max",
      "entwickler": "Qwen",
      "context": 256000,
      "in": 1.65,
      "out": 4.951,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.8-Max"
    },
    "qwen4-35b-a3b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen4-35B-A3B",
      "name": "Qwen4 35B A3B",
      "entwickler": "Qwen",
      "context": 1048576,
      "in": 0.06,
      "out": 0.36,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen4-35B-A3B",
      "seit": "2026-12-12"
    },
    "dolphin-2-6-mixtral-8x7b": {
      "anbieter": "DeepInfra",
      "roh_id": "cognitivecomputations/dolphin-2.6-mixtral-8x7b",
      "name": "dolphin 2.6 mixtral 8x7b",
      "entwickler": "cognitivecomputations",
      "context": 32768,
      "in": 0.24,
      "out": 0.24,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/cognitivecomputations/dolphin-2.6-mixtral-8x7b"
    },
    "kimi-k2-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "moonshotai/Kimi-K2-Instruct",
      "name": "Kimi K2 Instruct",
      "entwickler": "Moonshot AI",
      "context": 131072,
      "in": 0.5,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/moonshotai/Kimi-K2-Instruct"
    },
    "kimi-k2-5-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "moonshotai/Kimi-K2.5-Turbo",
      "name": "Kimi K2.5 Turbo",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.6,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/moonshotai/Kimi-K2.5-Turbo"
    },
    "gemma-4-31b-it": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemma-4-31B-it",
      "name": "gemma 4 31B it",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.2,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemma-4-31B-it"
    },
    "ling-3-0-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "inclusionAI/Ling-3.0-flash",
      "name": "Ling 3.0 flash",
      "entwickler": "inclusionAI",
      "context": 131072,
      "in": 0.06,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/inclusionAI/Ling-3.0-flash"
    },
    "mistral-small-24b-instruct-2501": {
      "anbieter": "DeepInfra",
      "roh_id": "mistralai/Mistral-Small-24B-Instruct-2501",
      "name": "Mistral Small 24B Instruct 2501",
      "entwickler": "Mistral",
      "context": 32768,
      "in": 0.05,
      "out": 0.08,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/mistralai/Mistral-Small-24B-Instruct-2501"
    },
    "mimo-v2-5": {
      "anbieter": "DeepInfra",
      "roh_id": "XiaomiMiMo/MiMo-V2.5",
      "name": "MiMo V2.5",
      "entwickler": "xiaomimimo",
      "context": 262144,
      "in": 0.14,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/XiaomiMiMo/MiMo-V2.5"
    },
    "qwen3-vl-235b-a22b-thinking": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-VL-235B-A22B-Thinking",
      "name": "Qwen3 VL 235B A22B Thinking",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.45,
      "out": 3.49,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-VL-235B-A22B-Thinking"
    },
    "gemma-1-1-7b-it": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemma-1.1-7b-it",
      "name": "gemma 1.1 7b it",
      "entwickler": "Google",
      "context": 8192,
      "in": 0.07,
      "out": 0.07,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemma-1.1-7b-it"
    },
    "mimo-v2-6-pro": {
      "anbieter": "DeepInfra",
      "roh_id": "XiaomiMiMo/MiMo-V2.6-Pro",
      "name": "MiMo V2.6 Pro",
      "entwickler": "xiaomimimo",
      "context": 1048576,
      "in": 0.387,
      "out": 0.783,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/XiaomiMiMo/MiMo-V2.6-Pro",
      "vorher": 0.43
    },
    "qwen4-max": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen4-Max",
      "name": "Qwen4 Max",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 1.413,
      "out": 4.24,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen4-Max"
    },
    "meta-llama-3-1-405b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Meta-Llama-3.1-405B-Instruct",
      "name": "Meta Llama 3.1 405B Instruct",
      "entwickler": "Meta",
      "context": 32768,
      "in": 0.8,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Meta-Llama-3.1-405B-Instruct"
    },
    "claude-4-opus": {
      "anbieter": "DeepInfra",
      "roh_id": "anthropic/claude-4-opus",
      "name": "claude 4 opus",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 16.5,
      "out": 82.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/anthropic/claude-4-opus"
    },
    "meta-llama-3-70b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Meta-Llama-3-70B-Instruct",
      "name": "Meta Llama 3 70B Instruct",
      "entwickler": "Meta",
      "context": 8192,
      "in": 0.3,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Meta-Llama-3-70B-Instruct"
    },
    "deepseek-v4-1-flash-1017": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V4.1-Flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.098,
      "out": 0.294,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V4.1-Flash-1017",
      "vorher": 0.2
    },
    "qwen3-vl-8b-thinking": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-VL-8B-Thinking",
      "name": "Qwen3 VL 8B Thinking",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.18,
      "out": 2.09,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-VL-8B-Thinking"
    },
    "chronos-hermes-13b-v2": {
      "anbieter": "DeepInfra",
      "roh_id": "Austism/chronos-hermes-13b-v2",
      "name": "chronos hermes 13b v2",
      "entwickler": "austism",
      "context": 4096,
      "in": 0.13,
      "out": 0.13,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Austism/chronos-hermes-13b-v2"
    },
    "granite-4-2-3b": {
      "anbieter": "DeepInfra",
      "roh_id": "ibm-granite/granite-4.2-3b",
      "name": "granite 4.2 3b",
      "entwickler": "ibm-granite",
      "context": 131072,
      "in": 0.03,
      "out": 0.12,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/ibm-granite/granite-4.2-3b"
    },
    "step-3-7-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "stepfun-ai/Step-3.7-Flash",
      "name": "Step 3.7 Flash",
      "entwickler": "stepfun-ai",
      "context": 262144,
      "in": 0.16,
      "out": 0.92,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/stepfun-ai/Step-3.7-Flash",
      "vorher": 0.2
    },
    "llama-3-2-90b-vision-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Llama-3.2-90B-Vision-Instruct",
      "name": "Llama 3.2 90B Vision Instruct",
      "entwickler": "Meta",
      "context": 32768,
      "in": 0.35,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Llama-3.2-90B-Vision-Instruct"
    },
    "qwen2-5-vl-32b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen2.5-VL-32B-Instruct",
      "name": "Qwen2.5 VL 32B Instruct",
      "entwickler": "Qwen",
      "context": 128000,
      "in": 0.2,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen2.5-VL-32B-Instruct"
    },
    "dolphin-2-9-1-llama-3-70b": {
      "anbieter": "DeepInfra",
      "roh_id": "cognitivecomputations/dolphin-2.9.1-llama-3-70b",
      "name": "dolphin 2.9.1 llama 3 70b",
      "entwickler": "cognitivecomputations",
      "context": 8192,
      "in": 0.35,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/cognitivecomputations/dolphin-2.9.1-llama-3-70b"
    },
    "claude-haiku-4-5": {
      "anbieter": "DeepInfra",
      "roh_id": "anthropic/claude-haiku-4-5",
      "name": "claude haiku 4 5",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/anthropic/claude-haiku-4-5"
    },
    "nvidia-nemotron-nano-9b-v2": {
      "anbieter": "DeepInfra",
      "roh_id": "nvidia/NVIDIA-Nemotron-Nano-9B-v2",
      "name": "NVIDIA Nemotron Nano 9B v2",
      "entwickler": "NVIDIA",
      "context": 131072,
      "in": 0.04,
      "out": 0.16,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/nvidia/NVIDIA-Nemotron-Nano-9B-v2"
    },
    "gemma-4-26b-a4b-it": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemma-4-26B-A4B-it",
      "name": "gemma 4 26B A4B it",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.07,
      "out": 0.34,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemma-4-26B-A4B-it"
    },
    "qwen3-vl-8b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-VL-8B-Instruct",
      "name": "Qwen3 VL 8B Instruct",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.18,
      "out": 0.69,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-VL-8B-Instruct"
    },
    "devstral-small-2507": {
      "anbieter": "DeepInfra",
      "roh_id": "mistralai/Devstral-Small-2507",
      "name": "Devstral Small 2507",
      "entwickler": "Mistral",
      "context": 128000,
      "in": 0.07,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/mistralai/Devstral-Small-2507"
    },
    "qwen3-14b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-14B",
      "name": "Qwen3 14B",
      "entwickler": "Qwen",
      "context": 40960,
      "in": 0.12,
      "out": 0.24,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-14B"
    },
    "wizardlm-2-8x22b": {
      "anbieter": "DeepInfra",
      "roh_id": "microsoft/WizardLM-2-8x22B",
      "name": "WizardLM 2 8x22B",
      "entwickler": "Microsoft",
      "context": 65536,
      "in": 0.48,
      "out": 0.48,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/microsoft/WizardLM-2-8x22B"
    },
    "deepseek-v4-1-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V4.1-Flash",
      "name": "DeepSeek V4.1 Flash",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.14,
      "out": 0.42,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V4.1-Flash",
      "vorher": 0.2
    },
    "daisyrose-27b": {
      "anbieter": "DeepInfra",
      "roh_id": "RadixArk/DaisyRose-27B",
      "name": "DaisyRose 27B",
      "entwickler": "radixark",
      "context": 262144,
      "in": 0.2,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/RadixArk/DaisyRose-27B"
    },
    "minimax-m3": {
      "anbieter": "DeepInfra",
      "roh_id": "MiniMaxAI/MiniMax-M3",
      "name": "MiniMax M3",
      "entwickler": "minimaxai",
      "context": 524288,
      "in": 0.28,
      "out": 1.1,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/MiniMaxAI/MiniMax-M3"
    },
    "meta-llama-3-8b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Meta-Llama-3-8B-Instruct",
      "name": "Meta Llama 3 8B Instruct",
      "entwickler": "Meta",
      "context": 8192,
      "in": 0.03,
      "out": 0.04,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Meta-Llama-3-8B-Instruct"
    },
    "gpt-oss-120b-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "openai/gpt-oss-120b-Turbo",
      "name": "gpt oss 120b Turbo",
      "entwickler": "OpenAI",
      "context": 131072,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/openai/gpt-oss-120b-Turbo"
    },
    "nemotron-3-nano-30b-a3b": {
      "anbieter": "DeepInfra",
      "roh_id": "nvidia/Nemotron-3-Nano-30B-A3B",
      "name": "Nemotron 3 Nano 30B A3B",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.05,
      "out": 0.2,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/nvidia/Nemotron-3-Nano-30B-A3B"
    },
    "inkling": {
      "anbieter": "DeepInfra",
      "roh_id": "thinkingmachines/Inkling",
      "name": "Inkling",
      "entwickler": "thinkingmachines",
      "context": 524288,
      "in": 0.95,
      "out": 4.05,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/thinkingmachines/Inkling"
    },
    "llama-3-3-70b-instruct-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Llama-3.3-70B-Instruct-Turbo",
      "name": "Llama 3.3 70B Instruct Turbo",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.1,
      "out": 0.32,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Llama-3.3-70B-Instruct-Turbo"
    },
    "phi-4": {
      "anbieter": "DeepInfra",
      "roh_id": "microsoft/phi-4",
      "name": "phi 4",
      "entwickler": "Microsoft",
      "context": 16384,
      "in": 0.07,
      "out": 0.14,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/microsoft/phi-4"
    },
    "meta-llama-3-1-8b-instruct-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo",
      "name": "Meta Llama 3.1 8B Instruct Turbo",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.02,
      "out": 0.04,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo"
    },
    "inkling-small": {
      "anbieter": "DeepInfra",
      "roh_id": "thinkingmachines/Inkling-Small",
      "name": "Inkling Small",
      "entwickler": "thinkingmachines",
      "context": 524288,
      "in": 0.45,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/thinkingmachines/Inkling-Small"
    },
    "qwen3-coder-480b-a35b-instruct-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-Coder-480B-A35B-Instruct-Turbo",
      "name": "Qwen3 Coder 480B A35B Instruct Turbo",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.3,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-Coder-480B-A35B-Instruct-Turbo"
    },
    "llama-guard-4-12b": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Llama-Guard-4-12B",
      "name": "Llama Guard 4 12B",
      "entwickler": "Meta",
      "context": 163840,
      "in": 0.18,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Llama-Guard-4-12B"
    },
    "claude-fable-5": {
      "anbieter": "DeepInfra",
      "roh_id": "anthropic/claude-fable-5",
      "name": "claude fable 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 10.0,
      "out": 50.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/anthropic/claude-fable-5"
    },
    "gemma-4-31b-it-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemma-4-31B-it-turbo",
      "name": "gemma 4 31B it turbo",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.09,
      "out": 0.34,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemma-4-31B-it-turbo"
    },
    "gemini-3-7-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemini-3.7-flash",
      "name": "gemini 3.7 flash",
      "entwickler": "Google",
      "context": 1000000,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemini-3.7-flash"
    },
    "gemma-4-e4b-it": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemma-4-E4B-it",
      "name": "gemma 4 E4B it",
      "entwickler": "Google",
      "context": 131072,
      "in": 0.02,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemma-4-E4B-it"
    },
    "devstral-small-2505": {
      "anbieter": "DeepInfra",
      "roh_id": "mistralai/Devstral-Small-2505",
      "name": "Devstral Small 2505",
      "entwickler": "Mistral",
      "context": 128000,
      "in": 0.06,
      "out": 0.12,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/mistralai/Devstral-Small-2505"
    },
    "deepseek-v4-pro": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V4-Pro",
      "name": "DeepSeek V4 Pro",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.3,
      "out": 2.6,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V4-Pro"
    },
    "mimo-v2-5-pro": {
      "anbieter": "DeepInfra",
      "roh_id": "XiaomiMiMo/MiMo-V2.5-Pro",
      "name": "MiMo V2.5 Pro",
      "entwickler": "xiaomimimo",
      "context": 1048576,
      "in": 0.39,
      "out": 1.17,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/XiaomiMiMo/MiMo-V2.5-Pro",
      "vorher": 1.0
    },
    "deepseek-v3-2": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V3.2",
      "name": "DeepSeek V3.2",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.26,
      "out": 0.38,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V3.2"
    },
    "qwen3-vl-30b-a3b-thinking": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-VL-30B-A3B-Thinking",
      "name": "Qwen3 VL 30B A3B Thinking",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.29,
      "out": 0.99,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-VL-30B-A3B-Thinking"
    },
    "step-5-preview": {
      "anbieter": "DeepInfra",
      "roh_id": "stepfun-ai/Step-5-Preview",
      "name": "Step 5 Preview",
      "entwickler": "stepfun-ai",
      "context": 1048576,
      "in": 1.0,
      "out": 2.7,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/stepfun-ai/Step-5-Preview"
    },
    "qwen3-5-9b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.5-9B",
      "name": "Qwen3.5 9B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.1,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.5-9B"
    },
    "minimax-m2-7-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "MiniMaxAI/MiniMax-M2.7-Turbo",
      "name": "MiniMax M2.7 Turbo",
      "entwickler": "minimaxai",
      "context": 196608,
      "in": 0.38,
      "out": 1.7,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/MiniMaxAI/MiniMax-M2.7-Turbo"
    },
    "wizardlm-2-7b": {
      "anbieter": "DeepInfra",
      "roh_id": "microsoft/WizardLM-2-7B",
      "name": "WizardLM 2 7B",
      "entwickler": "Microsoft",
      "context": 32768,
      "in": 0.055,
      "out": 0.055,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/microsoft/WizardLM-2-7B"
    },
    "lingsante-3-1-air-vl": {
      "anbieter": "DeepInfra",
      "roh_id": "inclusionAI/LingSante-3.1-air-VL",
      "name": "LingSante 3.1 air VL",
      "entwickler": "inclusionAI",
      "context": 131072,
      "in": 0.12,
      "out": 0.36,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/inclusionAI/LingSante-3.1-air-VL",
      "seit": "2026-11-27",
      "vorher": 0.06
    },
    "step-3-5-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "stepfun-ai/Step-3.5-Flash",
      "name": "Step 3.5 Flash",
      "entwickler": "stepfun-ai",
      "context": 262144,
      "in": 0.09,
      "out": 0.3,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/stepfun-ai/Step-3.5-Flash"
    },
    "olmocr-2": {
      "anbieter": "DeepInfra",
      "roh_id": "allenai/olmOCR-2",
      "name": "olmOCR 2",
      "entwickler": "allenai",
      "context": 16384,
      "in": 0.14,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/allenai/olmOCR-2"
    },
    "deepseek-v3-0324-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V3-0324-Turbo",
      "name": "DeepSeek V3 0324 Turbo",
      "entwickler": "DeepSeek",
      "context": 32768,
      "in": 1.0,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V3-0324-Turbo"
    },
    "deepseek-r1-distill-llama-70b": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-R1-Distill-Llama-70B",
      "name": "DeepSeek R1 Distill Llama 70B",
      "entwickler": "DeepSeek",
      "context": 131072,
      "in": 0.7,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-R1-Distill-Llama-70B"
    },
    "qwen3-coder-30b-a3b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-Coder-30B-A3B-Instruct",
      "name": "Qwen3 Coder 30B A3B Instruct",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.07,
      "out": 0.26,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-Coder-30B-A3B-Instruct"
    },
    "hy4": {
      "anbieter": "DeepInfra",
      "roh_id": "tencent/Hy4",
      "name": "Hy4",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 0.834,
      "out": 2.501,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/tencent/Hy4"
    },
    "qwen3-235b-a22b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-235B-A22B",
      "name": "Qwen3 235B A22B",
      "entwickler": "Qwen",
      "context": 40960,
      "in": 0.18,
      "out": 0.54,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-235B-A22B"
    },
    "hermes-3-llama-3-1-405b": {
      "anbieter": "DeepInfra",
      "roh_id": "NousResearch/Hermes-3-Llama-3.1-405B",
      "name": "Hermes 3 Llama 3.1 405B",
      "entwickler": "nousresearch",
      "context": 131072,
      "in": 1.0,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/NousResearch/Hermes-3-Llama-3.1-405B"
    },
    "qwq-32b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/QwQ-32B",
      "name": "QwQ 32B",
      "entwickler": "Qwen",
      "context": 131072,
      "in": 0.15,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/QwQ-32B"
    },
    "lzlv-70b-fp16-hf": {
      "anbieter": "DeepInfra",
      "roh_id": "lizpreciatior/lzlv_70b_fp16_hf",
      "name": "lzlv_70b_fp16_hf",
      "entwickler": "lizpreciatior",
      "context": 4096,
      "in": 0.35,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/lizpreciatior/lzlv_70b_fp16_hf"
    },
    "kimi-k2-5": {
      "anbieter": "DeepInfra",
      "roh_id": "moonshotai/Kimi-K2.5",
      "name": "Kimi K2.5",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.45,
      "out": 2.25,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/moonshotai/Kimi-K2.5"
    },
    "glm-4-7-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "zai-org/GLM-4.7-Flash",
      "name": "GLM 4.7 Flash",
      "entwickler": "Z.ai",
      "context": 202752,
      "in": 0.06,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/zai-org/GLM-4.7-Flash"
    },
    "gemma-2-27b-it": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemma-2-27b-it",
      "name": "gemma 2 27b it",
      "entwickler": "Google",
      "context": 8192,
      "in": 0.27,
      "out": 0.27,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemma-2-27b-it"
    },
    "claude-sonnet-4-6": {
      "anbieter": "DeepInfra",
      "roh_id": "anthropic/claude-sonnet-4-6",
      "name": "claude sonnet 4 6",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/anthropic/claude-sonnet-4-6"
    },
    "inkling-2-mini": {
      "anbieter": "DeepInfra",
      "roh_id": "thinkingmachines/Inkling-2-Mini",
      "name": "Inkling 2 Mini",
      "entwickler": "thinkingmachines",
      "context": 1048576,
      "in": 0.075,
      "out": 0.3,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/thinkingmachines/Inkling-2-Mini",
      "seit": "2026-11-25"
    },
    "glm-4-6v": {
      "anbieter": "DeepInfra",
      "roh_id": "zai-org/GLM-4.6V",
      "name": "GLM 4.6V",
      "entwickler": "Z.ai",
      "context": 131072,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/zai-org/GLM-4.6V"
    },
    "olmo-3-1-32b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "allenai/Olmo-3.1-32B-Instruct",
      "name": "Olmo 3.1 32B Instruct",
      "entwickler": "allenai",
      "context": 65536,
      "in": 0.2,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/allenai/Olmo-3.1-32B-Instruct"
    },
    "glm-5-3-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "zai-org/GLM-5.3-Flash",
      "name": "GLM 5.3 Flash",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/zai-org/GLM-5.3-Flash"
    },
    "llama-3-3-nemotron-super-49b-v1-5": {
      "anbieter": "DeepInfra",
      "roh_id": "nvidia/Llama-3.3-Nemotron-Super-49B-v1.5",
      "name": "Llama 3.3 Nemotron Super 49B v1.5",
      "entwickler": "NVIDIA",
      "context": 131072,
      "in": 0.4,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/nvidia/Llama-3.3-Nemotron-Super-49B-v1.5"
    },
    "meta-llama-3-1-70b-instruct-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo",
      "name": "Meta Llama 3.1 70B Instruct Turbo",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.4,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo"
    },
    "phi-4-reasoning-plus": {
      "anbieter": "DeepInfra",
      "roh_id": "microsoft/phi-4-reasoning-plus",
      "name": "phi 4 reasoning plus",
      "entwickler": "Microsoft",
      "context": 32768,
      "in": 0.07,
      "out": 0.35,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/microsoft/phi-4-reasoning-plus"
    },
    "glm-5": {
      "anbieter": "DeepInfra",
      "roh_id": "zai-org/GLM-5",
      "name": "GLM 5",
      "entwickler": "Z.ai",
      "context": 202752,
      "in": 0.6,
      "out": 2.08,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/zai-org/GLM-5"
    },
    "deepseek-r1-0528": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-R1-0528",
      "name": "DeepSeek R1 0528",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.5,
      "out": 2.15,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-R1-0528"
    },
    "minimax-m2-7": {
      "anbieter": "DeepInfra",
      "roh_id": "MiniMaxAI/MiniMax-M2.7",
      "name": "MiniMax M2.7",
      "entwickler": "minimaxai",
      "context": 196608,
      "in": 0.25,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/MiniMaxAI/MiniMax-M2.7"
    },
    "ling-3-2-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "inclusionAI/Ling-3.2-flash",
      "name": "Ling 3.2 flash",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/inclusionAI/Ling-3.2-flash",
      "seit": "2026-12-08"
    },
    "hy4-preview": {
      "anbieter": "DeepInfra",
      "roh_id": "tencent/Hy4-preview",
      "name": "Hy4 preview",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 0.834,
      "out": 2.501,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/tencent/Hy4-preview"
    },
    "qwen2-5-coder-7b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen2.5-Coder-7B",
      "name": "Qwen2.5 Coder 7B",
      "entwickler": "Qwen",
      "context": 32768,
      "in": 0.025,
      "out": 0.05,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen2.5-Coder-7B"
    },
    "glm-4-5": {
      "anbieter": "DeepInfra",
      "roh_id": "zai-org/GLM-4.5",
      "name": "GLM 4.5",
      "entwickler": "Z.ai",
      "context": 131072,
      "in": 0.38,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/zai-org/GLM-4.5"
    },
    "paddleocr-vl-0-9b": {
      "anbieter": "DeepInfra",
      "roh_id": "PaddlePaddle/PaddleOCR-VL-0.9B",
      "name": "PaddleOCR VL 0.9B",
      "entwickler": "paddlepaddle",
      "context": 16384,
      "in": 0.14,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/PaddlePaddle/PaddleOCR-VL-0.9B"
    },
    "kimi-k3-1-pro": {
      "anbieter": "DeepInfra",
      "roh_id": "moonshotai/Kimi-K3.1-Pro",
      "name": "Kimi K3.1 Pro",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/moonshotai/Kimi-K3.1-Pro"
    },
    "llama-3-2-3b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Llama-3.2-3B-Instruct",
      "name": "Llama 3.2 3B Instruct",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.02,
      "out": 0.02,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Llama-3.2-3B-Instruct"
    },
    "deepseek-v4-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V4-Flash",
      "name": "DeepSeek V4 Flash",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.09,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V4-Flash"
    },
    "mistral-small-3-2-24b-instruct-2506": {
      "anbieter": "DeepInfra",
      "roh_id": "mistralai/Mistral-Small-3.2-24B-Instruct-2506",
      "name": "Mistral Small 3.2 24B Instruct 2506",
      "entwickler": "Mistral",
      "context": 128000,
      "in": 0.075,
      "out": 0.2,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/mistralai/Mistral-Small-3.2-24B-Instruct-2506"
    },
    "llama-2-70b-chat-hf": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Llama-2-70b-chat-hf",
      "name": "Llama 2 70b chat hf",
      "entwickler": "Meta",
      "context": 4096,
      "in": 0.64,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Llama-2-70b-chat-hf"
    },
    "qwen3-32b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-32B",
      "name": "Qwen3 32B",
      "entwickler": "Qwen",
      "context": 40960,
      "in": 0.08,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-32B"
    },
    "claude-opus-4-8": {
      "anbieter": "DeepInfra",
      "roh_id": "anthropic/claude-opus-4-8",
      "name": "claude opus 4 8",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/anthropic/claude-opus-4-8"
    },
    "llama-4-maverick-17b-128e-instruct-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Llama-4-Maverick-17B-128E-Instruct-Turbo",
      "name": "Llama 4 Maverick 17B 128E Instruct Turbo",
      "entwickler": "Meta",
      "context": 8192,
      "in": 0.5,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Llama-4-Maverick-17B-128E-Instruct-Turbo"
    },
    "olmocr-7b-1025": {
      "anbieter": "DeepInfra",
      "roh_id": "allenai/olmOCR-7B-1025",
      "name": "olmOCR 7B 1025",
      "entwickler": "allenai",
      "context": 16384,
      "in": 0.14,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/allenai/olmOCR-7B-1025"
    },
    "qwen3-5-397b-a17b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.5-397B-A17B",
      "name": "Qwen3.5 397B A17B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.45,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.5-397B-A17B"
    },
    "llama-2-13b-chat-hf": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Llama-2-13b-chat-hf",
      "name": "Llama 2 13b chat hf",
      "entwickler": "Meta",
      "context": 4096,
      "in": 0.13,
      "out": 0.13,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Llama-2-13b-chat-hf"
    },
    "meta-llama-3-1-70b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Meta-Llama-3.1-70B-Instruct",
      "name": "Meta Llama 3.1 70B Instruct",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.4,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Meta-Llama-3.1-70B-Instruct"
    },
    "gemini-2-5-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemini-2.5-flash",
      "name": "gemini 2.5 flash",
      "entwickler": "Google",
      "context": 1000000,
      "in": 0.3,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemini-2.5-flash"
    },
    "deepseek-v4-flash-vision-exp": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V4-Flash-Vision-Exp",
      "name": "DeepSeek V4 Flash Vision Exp",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.2156,
      "out": 0.6468,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V4-Flash-Vision-Exp",
      "vorher": 0.44
    },
    "deepseek-prover-v2-671b": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-Prover-V2-671B",
      "name": "DeepSeek Prover V2 671B",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.5,
      "out": 2.18,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-Prover-V2-671B"
    },
    "qwen3-5-35b-a3b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.5-35B-A3B",
      "name": "Qwen3.5 35B A3B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.14,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.5-35B-A3B"
    },
    "kimi-k2-6": {
      "anbieter": "DeepInfra",
      "roh_id": "moonshotai/Kimi-K2.6",
      "name": "Kimi K2.6",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.75,
      "out": 3.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/moonshotai/Kimi-K2.6"
    },
    "ling-3-1-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "inclusionAI/Ling-3.1-flash",
      "name": "Ling 3.1 flash",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.045,
      "out": 0.135,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/inclusionAI/Ling-3.1-flash",
      "vorher": 0.3
    },
    "claude-3-7-sonnet-latest": {
      "anbieter": "DeepInfra",
      "roh_id": "anthropic/claude-3-7-sonnet-latest",
      "name": "claude 3 7 sonnet latest",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 3.3,
      "out": 16.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/anthropic/claude-3-7-sonnet-latest"
    },
    "muse-glimmer-30b": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-models/Muse-Glimmer-30B",
      "name": "Muse Glimmer 30B",
      "entwickler": "meta-models",
      "context": 131072,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-models/Muse-Glimmer-30B"
    },
    "qwen3-vl-30b-a3b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-VL-30B-A3B-Instruct",
      "name": "Qwen3 VL 30B A3B Instruct",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-VL-30B-A3B-Instruct"
    },
    "phi-4-multimodal-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "microsoft/Phi-4-multimodal-instruct",
      "name": "Phi 4 multimodal instruct",
      "entwickler": "Microsoft",
      "context": 131072,
      "in": 0.05,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/microsoft/Phi-4-multimodal-instruct"
    },
    "minimax-m2-1": {
      "anbieter": "DeepInfra",
      "roh_id": "MiniMaxAI/MiniMax-M2.1",
      "name": "MiniMax M2.1",
      "entwickler": "minimaxai",
      "context": 196608,
      "in": 0.27,
      "out": 0.95,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/MiniMaxAI/MiniMax-M2.1"
    },
    "nvidia-nemotron-3-super-120b-a12b": {
      "anbieter": "DeepInfra",
      "roh_id": "nvidia/NVIDIA-Nemotron-3-Super-120B-A12B",
      "name": "NVIDIA Nemotron 3 Super 120B A12B",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.075,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/nvidia/NVIDIA-Nemotron-3-Super-120B-A12B"
    },
    "deepseek-ocr": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-OCR",
      "name": "DeepSeek OCR",
      "entwickler": "DeepSeek",
      "context": 8192,
      "in": 0.03,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-OCR"
    },
    "glm-4-7": {
      "anbieter": "DeepInfra",
      "roh_id": "zai-org/GLM-4.7",
      "name": "GLM 4.7",
      "entwickler": "Z.ai",
      "context": 202752,
      "in": 0.4,
      "out": 1.75,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/zai-org/GLM-4.7"
    },
    "mythomax-l2-13b-turbo": {
      "anbieter": "DeepInfra",
      "roh_id": "Gryphe/MythoMax-L2-13b-turbo",
      "name": "MythoMax L2 13b turbo",
      "entwickler": "gryphe",
      "context": 4096,
      "in": 0.13,
      "out": 0.13,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Gryphe/MythoMax-L2-13b-turbo"
    },
    "deepseek-r1-distill-qwen-32b": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-R1-Distill-Qwen-32B",
      "name": "DeepSeek R1 Distill Qwen 32B",
      "entwickler": "DeepSeek",
      "context": 131072,
      "in": 0.27,
      "out": 0.27,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-R1-Distill-Qwen-32B"
    },
    "gpt-oss-20b": {
      "anbieter": "DeepInfra",
      "roh_id": "openai/gpt-oss-20b",
      "name": "gpt oss 20b",
      "entwickler": "OpenAI",
      "context": 131072,
      "in": 0.03,
      "out": 0.14,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/openai/gpt-oss-20b"
    },
    "gemma-3-27b-it": {
      "anbieter": "DeepInfra",
      "roh_id": "google/gemma-3-27b-it",
      "name": "gemma 3 27b it",
      "entwickler": "Google",
      "context": 131072,
      "in": 0.08,
      "out": 0.16,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/gemma-3-27b-it"
    },
    "llama-guard-3-8b": {
      "anbieter": "DeepInfra",
      "roh_id": "meta-llama/Llama-Guard-3-8B",
      "name": "Llama Guard 3 8B",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.055,
      "out": 0.055,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/meta-llama/Llama-Guard-3-8B"
    },
    "hy4-flash": {
      "anbieter": "DeepInfra",
      "roh_id": "tencent/Hy4-flash",
      "name": "Hy4 flash",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 0.07,
      "out": 0.281,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/tencent/Hy4-flash",
      "seit": "2026-11-24"
    },
    "nemotron-3-nano-omni-30b-a3b-reasoning": {
      "anbieter": "DeepInfra",
      "roh_id": "nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning",
      "name": "Nemotron 3 Nano Omni 30B A3B Reasoning",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.2,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning"
    },
    "mistral-7b-instruct-v0-1": {
      "anbieter": "DeepInfra",
      "roh_id": "mistralai/Mistral-7B-Instruct-v0.1",
      "name": "Mistral 7B Instruct v0.1",
      "entwickler": "Mistral",
      "context": 32768,
      "in": 0.055,
      "out": 0.055,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/mistralai/Mistral-7B-Instruct-v0.1"
    },
    "olmocr-2-7b-1025": {
      "anbieter": "DeepInfra",
      "roh_id": "allenai/olmOCR-2-7B-1025",
      "name": "olmOCR 2 7B 1025",
      "entwickler": "allenai",
      "context": 16384,
      "in": 0.09,
      "out": 0.19,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/allenai/olmOCR-2-7B-1025"
    },
    "deepseek-v4-1-flash-1214": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V4.1-Flash-1214",
      "name": "DeepSeek V4.1 Flash 1214",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.098,
      "out": 0.294,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V4.1-Flash-1214",
      "seit": "2026-12-15",
      "vorher": 0.2
    },
    "nvidia-nemotron-3-ultra-550b-a55b": {
      "anbieter": "DeepInfra",
      "roh_id": "nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B",
      "name": "NVIDIA Nemotron 3 Ultra 550B A55B",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.5,
      "out": 2.2,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B"
    },
    "codegemma-7b-it": {
      "anbieter": "DeepInfra",
      "roh_id": "google/codegemma-7b-it",
      "name": "codegemma 7b it",
      "entwickler": "Google",
      "context": 8192,
      "in": 0.07,
      "out": 0.07,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/google/codegemma-7b-it"
    },
    "deepseek-v4-flash-0731": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V4-Flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.06,
      "out": 0.18,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V4-Flash-0731"
    },
    "qwen2-72b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen2-72B-Instruct",
      "name": "Qwen2 72B Instruct",
      "entwickler": "Qwen",
      "context": 32768,
      "in": 0.35,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen2-72B-Instruct"
    },
    "deepseek-v3-2-exp": {
      "anbieter": "DeepInfra",
      "roh_id": "deepseek-ai/DeepSeek-V3.2-Exp",
      "name": "DeepSeek V3.2 Exp",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.21,
      "out": 0.32,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/deepseek-ai/DeepSeek-V3.2-Exp"
    },
    "openchat-3-5": {
      "anbieter": "DeepInfra",
      "roh_id": "openchat/openchat_3.5",
      "name": "openchat_3.5",
      "entwickler": "openchat",
      "context": 8192,
      "in": 0.055,
      "out": 0.055,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/openchat/openchat_3.5"
    },
    "llama-3-1-nemotron-70b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "nvidia/Llama-3.1-Nemotron-70B-Instruct",
      "name": "Llama 3.1 Nemotron 70B Instruct",
      "entwickler": "NVIDIA",
      "context": 131072,
      "in": 1.2,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/nvidia/Llama-3.1-Nemotron-70B-Instruct"
    },
    "claude-opus-5-5": {
      "anbieter": "DeepInfra",
      "roh_id": "anthropic/claude-opus-5-5",
      "name": "claude opus 5 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/anthropic/claude-opus-5-5"
    },
    "qwen3-vl-235b-a22b-instruct": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3-VL-235B-A22B-Instruct",
      "name": "Qwen3 VL 235B A22B Instruct",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.2,
      "out": 0.88,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3-VL-235B-A22B-Instruct"
    },
    "kimi-k2-thinking": {
      "anbieter": "DeepInfra",
      "roh_id": "moonshotai/Kimi-K2-Thinking",
      "name": "Kimi K2 Thinking",
      "entwickler": "Moonshot AI",
      "context": 131072,
      "in": 0.47,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/moonshotai/Kimi-K2-Thinking"
    },
    "l3-70b-euryale-v2-1": {
      "anbieter": "DeepInfra",
      "roh_id": "Sao10K/L3-70B-Euryale-v2.1",
      "name": "L3 70B Euryale v2.1",
      "entwickler": "sao10k",
      "context": 8192,
      "in": 0.7,
      "out": 0.8,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Sao10K/L3-70B-Euryale-v2.1"
    },
    "qvq-72b-preview": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/QVQ-72B-Preview",
      "name": "QVQ 72B Preview",
      "entwickler": "Qwen",
      "context": 32000,
      "in": 0.25,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/QVQ-72B-Preview"
    },
    "starcoder2-15b-instruct-v0-1": {
      "anbieter": "DeepInfra",
      "roh_id": "bigcode/starcoder2-15b-instruct-v0.1",
      "name": "starcoder2 15b instruct v0.1",
      "entwickler": "bigcode",
      "context": 0,
      "in": 0.15,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/bigcode/starcoder2-15b-instruct-v0.1"
    },
    "l3-8b-lunaris-v1": {
      "anbieter": "DeepInfra",
      "roh_id": "Sao10K/L3-8B-Lunaris-v1",
      "name": "L3 8B Lunaris v1",
      "entwickler": "sao10k",
      "context": 8192,
      "in": 0.03,
      "out": 0.06,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Sao10K/L3-8B-Lunaris-v1"
    },
    "qwen3-5-0-8b": {
      "anbieter": "DeepInfra",
      "roh_id": "Qwen/Qwen3.5-0.8B",
      "name": "Qwen3.5 0.8B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.01,
      "out": 0.05,
      "typ": [
        "text"
      ],
      "url": "https://deepinfra.com/Qwen/Qwen3.5-0.8B"
    }
  },
  "novita": {
    "deepseek-v4-1-flash-1214": {
      "anbieter": "Novita AI",
      "roh_id": "deepseek/deepseek-v4.1-flash-1214",
      "name": "deepseek/deepseek-v4.1-flash-1214",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing",
      "seit": "2026-12-15"
    },
    "deepseek-v4-1-flash-1017": {
      "anbieter": "Novita AI",
      "roh_id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "deepseek/deepseek-v4.1-flash-1017",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "hy4": {
      "anbieter": "Novita AI",
      "roh_id": "tencent/hy4",
      "name": "tencent/hy4",
      "entwickler": "Tencent",
      "context": 1000000,
      "in": 0.417,
      "out": 1.2505,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "hy4-flash": {
      "anbieter": "Novita AI",
      "roh_id": "tencent/hy4-flash",
      "name": "tencent/hy4-flash",
      "entwickler": "Tencent",
      "context": 1000000,
      "in": 0.07,
      "out": 0.281,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing",
      "vorher": 0.035
    },
    "glm-5-3-flash-z-ai": {
      "anbieter": "Novita AI",
      "roh_id": "zai-org/glm-5.3-flash-z-ai",
      "name": "zai-org/glm-5.3-flash-z-ai",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing",
      "seit": "2026-12-04"
    },
    "glm-5-4": {
      "anbieter": "Novita AI",
      "roh_id": "zai-org/glm-5.4",
      "name": "zai-org/glm-5.4",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 1.4,
      "out": 4.4,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing",
      "seit": "2026-12-17"
    },
    "glm-5-3-flashx": {
      "anbieter": "Novita AI",
      "roh_id": "zai-org/glm-5.3-flashX",
      "name": "zai-org/glm-5.3-flashX",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.37,
      "out": 1.25,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "kimi-k3-1-pro-highspeed": {
      "anbieter": "Novita AI",
      "roh_id": "moonshotai/kimi-k3.1-pro-highspeed",
      "name": "moonshotai/kimi-k3.1-pro-highspeed",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "kimi-k3-1-pro": {
      "anbieter": "Novita AI",
      "roh_id": "moonshotai/kimi-k3.1-pro",
      "name": "moonshotai/kimi-k3.1-pro",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "glm-5-3-flash": {
      "anbieter": "Novita AI",
      "roh_id": "zai-org/glm-5.3-flash",
      "name": "zai-org/glm-5.3-flash",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "mimo-v2-6-flash": {
      "anbieter": "Novita AI",
      "roh_id": "xiaomimimo/mimo-v2.6-flash",
      "name": "xiaomimimo/mimo-v2.6-flash",
      "entwickler": "xiaomimimo",
      "context": 1048576,
      "in": 0.14,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "mimo-v2-6-pro": {
      "anbieter": "Novita AI",
      "roh_id": "xiaomimimo/mimo-v2.6-pro",
      "name": "xiaomimimo/mimo-v2.6-pro",
      "entwickler": "xiaomimimo",
      "context": 1048576,
      "in": 0.435,
      "out": 0.87,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "deepseek-v4-1-flash": {
      "anbieter": "Novita AI",
      "roh_id": "deepseek/deepseek-v4.1-flash",
      "name": "deepseek/deepseek-v4.1-flash",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "glm-5-3": {
      "anbieter": "Novita AI",
      "roh_id": "zai-org/glm-5.3",
      "name": "zai-org/glm-5.3",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 1.4,
      "out": 4.4,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "deepseek-v4-pro-0813": {
      "anbieter": "Novita AI",
      "roh_id": "deepseek/deepseek-v4-pro-0813",
      "name": "deepseek/deepseek-v4-pro-0813",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.32,
      "out": 3.96,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "kimi-k3": {
      "anbieter": "Novita AI",
      "roh_id": "moonshotai/kimi-k3",
      "name": "moonshotai/kimi-k3",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "hy3": {
      "anbieter": "Novita AI",
      "roh_id": "tencent/hy3",
      "name": "tencent/hy3",
      "entwickler": "Tencent",
      "context": 262144,
      "in": 0.14,
      "out": 0.58,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "glm-5-2": {
      "anbieter": "Novita AI",
      "roh_id": "zai-org/glm-5.2",
      "name": "zai-org/glm-5.2",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 1.4,
      "out": 4.4,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "qwen3-8-flash": {
      "anbieter": "Novita AI",
      "roh_id": "qwen/qwen3.8-flash",
      "name": "qwen/qwen3.8-flash",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.15,
      "out": 0.47,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "deepseek-v4-flash-0731": {
      "anbieter": "Novita AI",
      "roh_id": "deepseek/deepseek-v4-flash-0731",
      "name": "deepseek/deepseek-v4-flash-0731",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.44,
      "out": 1.32,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "macaron-v1-venti": {
      "anbieter": "Novita AI",
      "roh_id": "mindai/macaron-v1-venti",
      "name": "mindai/macaron-v1-venti",
      "entwickler": "mindai",
      "context": 1048576,
      "in": 0.825,
      "out": 2.475,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "deepseek-v4-pro": {
      "anbieter": "Novita AI",
      "roh_id": "deepseek/deepseek-v4-pro",
      "name": "deepseek/deepseek-v4-pro",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 1.6,
      "out": 3.2,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "qwen4-35b-a3b": {
      "anbieter": "Novita AI",
      "roh_id": "qwen/qwen4-35b-a3b",
      "name": "qwen/qwen4-35b-a3b",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.057,
      "out": 0.339,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing",
      "seit": "2026-12-08"
    },
    "step-5": {
      "anbieter": "Novita AI",
      "roh_id": "stepfun/step-5",
      "name": "stepfun/step-5",
      "entwickler": "stepfun",
      "context": 1000000,
      "in": 1.0,
      "out": 2.7,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing",
      "seit": "2026-12-08"
    },
    "qwen3-vl-plus": {
      "anbieter": "Novita AI",
      "roh_id": "qwen/qwen3-vl-plus",
      "name": "qwen/qwen3-vl-plus",
      "entwickler": "Qwen",
      "context": 262000,
      "in": 1.0,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "qwen4-max": {
      "anbieter": "Novita AI",
      "roh_id": "qwen/qwen4-max",
      "name": "qwen/qwen4-max",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 1.413,
      "out": 4.24,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "step-5-preview": {
      "anbieter": "Novita AI",
      "roh_id": "stepfun/step-5-preview",
      "name": "stepfun/step-5-preview",
      "entwickler": "stepfun",
      "context": 1000000,
      "in": 1.0,
      "out": 2.7,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "ling-3-1-flash": {
      "anbieter": "Novita AI",
      "roh_id": "inclusionai/ling-3.1-flash",
      "name": "inclusionai/ling-3.1-flash",
      "entwickler": "inclusionAI",
      "context": 1000000,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "qwen3-8-27b": {
      "anbieter": "Novita AI",
      "roh_id": "qwen/qwen3.8-27b",
      "name": "qwen/qwen3.8-27b",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.42,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "qwen3-8-2-4t-a95b": {
      "anbieter": "Novita AI",
      "roh_id": "qwen/qwen3.8-2.4t-a95b",
      "name": "qwen/qwen3.8-2.4t-a95b",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "qwen3-8-max": {
      "anbieter": "Novita AI",
      "roh_id": "qwen/qwen3.8-max",
      "name": "qwen/qwen3.8-max",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "macaron-v1-tall": {
      "anbieter": "Novita AI",
      "roh_id": "mindai/macaron-v1-tall",
      "name": "mindai/macaron-v1-tall",
      "entwickler": "mindai",
      "context": 262144,
      "in": 0.2475,
      "out": 1.43,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "step-3-7-flash": {
      "anbieter": "Novita AI",
      "roh_id": "stepfun/step-3.7-flash",
      "name": "stepfun/step-3.7-flash",
      "entwickler": "stepfun",
      "context": 262144,
      "in": 0.2,
      "out": 1.15,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "kimi-k2-6": {
      "anbieter": "Novita AI",
      "roh_id": "moonshotai/kimi-k2.6",
      "name": "moonshotai/kimi-k2.6",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.8,
      "out": 3.4,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "glm-5-1": {
      "anbieter": "Novita AI",
      "roh_id": "zai-org/glm-5.1",
      "name": "zai-org/glm-5.1",
      "entwickler": "Z.ai",
      "context": 204800,
      "in": 1.38,
      "out": 4.4,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "qwen3-5-27b": {
      "anbieter": "Novita AI",
      "roh_id": "qwen/qwen3.5-27b",
      "name": "qwen/qwen3.5-27b",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.3,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "glm-5": {
      "anbieter": "Novita AI",
      "roh_id": "zai-org/glm-5",
      "name": "zai-org/glm-5",
      "entwickler": "Z.ai",
      "context": 202800,
      "in": 1.0,
      "out": 3.2,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "glm-4-7": {
      "anbieter": "Novita AI",
      "roh_id": "zai-org/glm-4.7",
      "name": "zai-org/glm-4.7",
      "entwickler": "Z.ai",
      "context": 204800,
      "in": 0.6,
      "out": 2.2,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "glm-4-6": {
      "anbieter": "Novita AI",
      "roh_id": "zai-org/glm-4.6",
      "name": "zai-org/glm-4.6",
      "entwickler": "Z.ai",
      "context": 204800,
      "in": 0.55,
      "out": 2.2,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "ming-image-0-1-design-layer": {
      "anbieter": "Novita AI",
      "roh_id": "ming-image-0.1-design-layer",
      "name": "ming-image-0.1-design-layer",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing",
      "seit": "2026-11-25"
    },
    "ming-image-0-1-design": {
      "anbieter": "Novita AI",
      "roh_id": "ming-image-0.1-design",
      "name": "ming-image-0.1-design",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing",
      "seit": "2026-11-25"
    },
    "glm-4-5-air": {
      "anbieter": "Novita AI",
      "roh_id": "zai-org/glm-4.5-air",
      "name": "zai-org/glm-4.5-air",
      "entwickler": "Z.ai",
      "context": 131072,
      "in": 0.13,
      "out": 0.85,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing"
    },
    "qwen-mt-plus": {
      "anbieter": "Novita AI",
      "roh_id": "qwen/qwen-mt-plus",
      "name": "qwen/qwen-mt-plus",
      "entwickler": "Qwen",
      "context": 16384,
      "in": 0.259,
      "out": 0.775,
      "typ": [
        "text"
      ],
      "url": "https://novita.ai/pricing",
      "vorher": 0.25
    }
  },
  "cometapi": {
    "auto": {
      "anbieter": "CometAPI",
      "roh_id": "auto",
      "name": "AUTO",
      "entwickler": "CometAPI",
      "context": 0,
      "in": 75.0,
      "out": 75.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "kimi-k3-2-flash": {
      "anbieter": "CometAPI",
      "roh_id": "kimi-k3.2-flash",
      "name": "Kimi K3.2 Flash",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "seit": "2026-12-26"
    },
    "hy4-1-flash": {
      "anbieter": "CometAPI",
      "roh_id": "hy4.1-flash",
      "name": "Hy4.1 flash",
      "entwickler": "Hunyuan",
      "context": 1048576,
      "in": 0.07,
      "out": 0.281,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "seit": "2026-12-26"
    },
    "media-kling-v3-omni": {
      "anbieter": "CometAPI",
      "roh_id": "kling-v3-omni",
      "name": "Kling v3 omni",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.14737,
      "einheit": "second",
      "seit": "2026-12-25"
    },
    "media-flux-3-1-video": {
      "anbieter": "CometAPI",
      "roh_id": "flux-3.1-video",
      "name": "Flux 3.1 Video",
      "entwickler": "Flux",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.12,
      "einheit": "second",
      "seit": "2026-12-25"
    },
    "gemini-helium": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-helium",
      "name": "Gemini Helium",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "seit": "2026-12-19"
    },
    "minimax-m4-highspeed": {
      "anbieter": "CometAPI",
      "roh_id": "minimax-m4-highspeed",
      "name": "Minimax m4 Highspeed",
      "entwickler": "MiniMax",
      "context": 0,
      "in": 1.6,
      "out": 6.2,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "seit": "2026-12-17"
    },
    "media-kling-4-5": {
      "anbieter": "CometAPI",
      "roh_id": "kling-4.5",
      "name": "Kling 4.5",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.066,
      "einheit": "second",
      "seit": "2026-12-25"
    },
    "minimax-m4": {
      "anbieter": "CometAPI",
      "roh_id": "minimax-m4",
      "name": "Minimax M4",
      "entwickler": "MiniMax",
      "context": 1000000,
      "in": 0.8,
      "out": 3.1,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "seit": "2026-12-04"
    },
    "media-seedance-2-5-flash": {
      "anbieter": "CometAPI",
      "roh_id": "seedance-2-5-flash",
      "name": " Seedance 2.5 flash",
      "entwickler": "Bytedance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.1345,
      "einheit": "second",
      "seit": "2026-12-03"
    },
    "gpt-image-2-6-sunburst": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-image-2.6-sunburst",
      "name": "GPT Image 2.6",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 5.0,
      "out": 30.0,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "glm-5-4": {
      "anbieter": "CometAPI",
      "roh_id": "glm-5.4",
      "name": "GLM-5.4",
      "entwickler": "Z.AI",
      "context": 0,
      "in": 1.4,
      "out": 4.41,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "seit": "2026-12-03"
    },
    "media-viduq4-preview": {
      "anbieter": "CometAPI",
      "roh_id": "viduq4-preview",
      "name": "Vidu Q4 Preview",
      "entwickler": "Vidu",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "start",
        "v2v"
      ],
      "media": true,
      "media_preis": 0.12,
      "einheit": "second"
    },
    "qwen4-35b-a3b": {
      "anbieter": "CometAPI",
      "roh_id": "qwen4-35b-a3b",
      "name": "Qwen4-35B-A3B",
      "entwickler": "Aliyun",
      "context": 0,
      "in": 0.06,
      "out": 0.36,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "seit": "2026-12-10"
    },
    "gemini-nano-banana-3": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-nano-banana-3",
      "name": "Nano Banana 3",
      "entwickler": "Google",
      "context": 0,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ],
      "seit": "2026-12-09"
    },
    "media-happywan": {
      "anbieter": "CometAPI",
      "roh_id": "happywan",
      "name": "Happy Wan",
      "entwickler": "Aliyun",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start",
        "v2v"
      ],
      "media": true,
      "media_preis": 0.05,
      "einheit": "second",
      "seit": "2026-12-15"
    },
    "gemini-4-neon": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-4-neon",
      "name": "Gemini 4 Neon",
      "entwickler": "Google",
      "context": 0,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gemini-3-8-flash-lite-tts": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-3.8-flash-lite-tts",
      "name": "Gemini 3.8-flash lite tts",
      "entwickler": "Google",
      "context": 0,
      "in": 0.5,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "hy4-flash": {
      "anbieter": "CometAPI",
      "roh_id": "hy4-flash",
      "name": "Hy4 flash",
      "entwickler": "Hunyuan",
      "context": 0,
      "in": 0.5,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gemini-4-hydrogen": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-4-hydrogen",
      "name": "Gemini 4 Hydrogen",
      "entwickler": "Google",
      "context": 0,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "hy4": {
      "anbieter": "CometAPI",
      "roh_id": "hy4",
      "name": "Hy 4",
      "entwickler": "Hunyuan",
      "context": 0,
      "in": 0.834,
      "out": 2.501,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "kimi-k3-1-pro": {
      "anbieter": "CometAPI",
      "roh_id": "kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "entwickler": "Moonshot AI",
      "context": 0,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "muse-wonder": {
      "anbieter": "CometAPI",
      "roh_id": "muse-wonder",
      "name": "Muse Wonder",
      "entwickler": "Meta",
      "context": 0,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-wan3-0-prime": {
      "anbieter": "CometAPI",
      "roh_id": "wan3.0-prime",
      "name": "Wan 3.0 Prime",
      "entwickler": "Aliyun",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start",
        "v2v"
      ],
      "media": true,
      "media_preis": 0.068,
      "einheit": "second"
    },
    "gemini-nano-banana-2-1": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-nano-banana-2.1",
      "name": "Nano Banana 2.1",
      "entwickler": "Google",
      "context": 0,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "media-flux-3-image": {
      "anbieter": "CometAPI",
      "roh_id": "flux-3-image",
      "name": "Flux 3 Image",
      "entwickler": "Flux",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ],
      "media": true,
      "media_preis": 0.048,
      "einheit": "image"
    },
    "media-qwen-image-3-0": {
      "anbieter": "CometAPI",
      "roh_id": "qwen-image-3.0",
      "name": "Qwen-Image-3.0",
      "entwickler": "Aliyun",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ],
      "media": true,
      "media_preis": 0.03,
      "einheit": "image"
    },
    "media-wan3-0": {
      "anbieter": "CometAPI",
      "roh_id": "wan3.0",
      "name": "Wan3.0",
      "entwickler": "Aliyun",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start",
        "v2v"
      ],
      "media": true,
      "media_preis": 0.05,
      "einheit": "second"
    },
    "media-flux-2-max": {
      "anbieter": "CometAPI",
      "roh_id": "flux-2-max",
      "name": "FLUX 2 MAX",
      "entwickler": "Flux",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ],
      "media": true,
      "media_preis": 0.01,
      "einheit": "image"
    },
    "media-flux-2-dev": {
      "anbieter": "CometAPI",
      "roh_id": "black-forest-labs/flux-2-dev",
      "name": "Black Forest Labs/FLUX 2 DEV",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i"
      ],
      "media": true,
      "media_preis": 0.075,
      "einheit": "image"
    },
    "eleven-v4": {
      "anbieter": "CometAPI",
      "roh_id": "eleven_v4",
      "name": "Eleven V4",
      "entwickler": "ElevenLabs",
      "context": 0,
      "in": 0.02,
      "out": 0.02,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "qwen3-8-omni-flash": {
      "anbieter": "CometAPI",
      "roh_id": "qwen3.8-omni-flash",
      "name": "Qwen3.8-Omni-Flash",
      "entwickler": "Aliyun",
      "context": 0,
      "in": 0.1096,
      "out": 0.1096,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gemini-3-pro-image": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-3-pro-image",
      "name": "Nano Banana Pro",
      "entwickler": "Google",
      "context": 0,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "qwen3-coder-plus": {
      "anbieter": "CometAPI",
      "roh_id": "qwen3-coder-plus",
      "name": "Qwen3-Coder-Plus",
      "entwickler": "Aliyun",
      "context": 0,
      "in": 0.65,
      "out": 3.25,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "eleven-voice-dubbing": {
      "anbieter": "CometAPI",
      "roh_id": "eleven_voice_dubbing",
      "name": "ElevenLabs Voice Dubbing",
      "entwickler": "ElevenLabs",
      "context": 0,
      "in": 0.02,
      "out": 0.02,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-veo3-1-fast": {
      "anbieter": "CometAPI",
      "roh_id": "veo3.1-fast",
      "name": "Veo 3.1 Fast",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.1,
      "einheit": "second"
    },
    "kimi-k2-5": {
      "anbieter": "CometAPI",
      "roh_id": "kimi-k2.5",
      "name": "Kimi K2.5",
      "entwickler": "Moonshot AI",
      "context": 0,
      "in": 0.6,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-flux-2-flex": {
      "anbieter": "CometAPI",
      "roh_id": "flux-2-flex",
      "name": "FLUX 2 FLEX",
      "entwickler": "Flux",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i"
      ],
      "media": true,
      "media_preis": 0.01,
      "einheit": "image"
    },
    "claude-haiku-4-5-20251001": {
      "anbieter": "CometAPI",
      "roh_id": "claude-haiku-4-5-20251001",
      "name": "Claude Haiku 4.5",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 1.0,
      "out": 5.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "text-embedding-3-large": {
      "anbieter": "CometAPI",
      "roh_id": "text-embedding-3-large",
      "name": "Text-Embedding-3-Large",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 0.13,
      "out": 0.13,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "o1-pro": {
      "anbieter": "CometAPI",
      "roh_id": "o1-pro",
      "name": "O1-Pro",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 150.0,
      "out": 600.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "eleven-voice-isolation": {
      "anbieter": "CometAPI",
      "roh_id": "eleven_voice_isolation",
      "name": "ElevenLabs Voice Isolation",
      "entwickler": "ElevenLabs",
      "context": 0,
      "in": 0.02,
      "out": 0.02,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-gen4-turbo": {
      "anbieter": "CometAPI",
      "roh_id": "gen4_turbo",
      "name": "Gen4-turbo",
      "entwickler": "Runway",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v"
      ],
      "media": true,
      "media_preis": 0.05,
      "einheit": "second"
    },
    "gpt-5-2-pro": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-5.2-pro",
      "name": "GPT-5.2 Pro",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 21.0,
      "out": 168.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-flux-2-pro": {
      "anbieter": "CometAPI",
      "roh_id": "flux-2-pro",
      "name": "FLUX 2 PRO",
      "entwickler": "Flux",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i"
      ],
      "media": true,
      "media_preis": 0.01,
      "einheit": "image"
    },
    "media-flux-kontext-pro": {
      "anbieter": "CometAPI",
      "roh_id": "black-forest-labs/flux-kontext-pro",
      "name": "Black-Forest-Labs/flux-Kontext-Pro",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [],
      "media": true,
      "media_preis": 0.06,
      "einheit": "image"
    },
    "o1": {
      "anbieter": "CometAPI",
      "roh_id": "o1",
      "name": "O1",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 15.0,
      "out": 60.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "magnific-video-upscaler-creative": {
      "anbieter": "CometAPI",
      "roh_id": "magnific_video_upscaler_creative",
      "name": "Magnific Video Upscaler Creative",
      "entwickler": "Magnific",
      "context": 0,
      "in": 0.02,
      "out": 0.02,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "v2v"
      ]
    },
    "glm-5-3-flash": {
      "anbieter": "CometAPI",
      "roh_id": "glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "entwickler": "Z.AI",
      "context": 0,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-wan2-6": {
      "anbieter": "CometAPI",
      "roh_id": "wan2.6",
      "name": "Wan2.6",
      "entwickler": "Aliyun",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.1,
      "einheit": "second"
    },
    "qwen3-coder-480b-a35b-instruct": {
      "anbieter": "CometAPI",
      "roh_id": "qwen3-coder-480b-a35b-instruct",
      "name": "Qwen3-Coder-480b-a35b-Instruct",
      "entwickler": "Aliyun",
      "context": 0,
      "in": 0.3,
      "out": 1.2,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-oss-20b": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-oss-20b",
      "name": "GPT-OSS-20b",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "seed-audio": {
      "anbieter": "CometAPI",
      "roh_id": "seed-audio",
      "name": "Seed Audio",
      "entwickler": "Bytedance",
      "context": 0,
      "in": 75.0,
      "out": 75.0,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-flux-kontext-max": {
      "anbieter": "CometAPI",
      "roh_id": "black-forest-labs/flux-kontext-max",
      "name": "Black-Forest-Labs/FLUX-Kontext-Max",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.12,
      "einheit": "generation"
    },
    "media-mj-video": {
      "anbieter": "CometAPI",
      "roh_id": "mj_video",
      "name": "Midjourney Video",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v"
      ],
      "media": true,
      "media_preis": 1.125,
      "einheit": "generation",
      "seit": "2026-12-28"
    },
    "gpt-oss-120b": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-oss-120b",
      "name": "GPT-OSS-120b",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 0.2,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "grok-4-6": {
      "anbieter": "CometAPI",
      "roh_id": "grok-4.6",
      "name": "Grok 4.6",
      "entwickler": "xAI",
      "context": 0,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "qwen3-8-max": {
      "anbieter": "CometAPI",
      "roh_id": "qwen3.8-max",
      "name": "Qwen3.8-Max",
      "entwickler": "Aliyun",
      "context": 0,
      "in": 2.0,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-grok-imagine-image-quality": {
      "anbieter": "CometAPI",
      "roh_id": "grok-imagine-image-quality",
      "name": "Grok-Imagine-Image",
      "entwickler": "xAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.04,
      "einheit": "generation"
    },
    "qwen3-235b-a22b": {
      "anbieter": "CometAPI",
      "roh_id": "qwen3-235b-a22b",
      "name": "Qwen3-235b-a22b",
      "entwickler": "Aliyun",
      "context": 0,
      "in": 0.42,
      "out": 1.68,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-image-1": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-image-1",
      "name": "GPT Image 1",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 10.0,
      "out": 40.0,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i"
      ]
    },
    "mimo-v2-6-flash": {
      "anbieter": "CometAPI",
      "roh_id": "mimo-v2.6-flash",
      "name": "MiMo V2.6 Flash",
      "entwickler": "Xiaomi",
      "context": 0,
      "in": 0.14,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "qwen3-8-flash": {
      "anbieter": "CometAPI",
      "roh_id": "qwen3.8-flash",
      "name": "Qwen3.8-Flash",
      "entwickler": "Aliyun",
      "context": 0,
      "in": 0.15,
      "out": 0.47,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-veo3-1": {
      "anbieter": "CometAPI",
      "roh_id": "veo3.1",
      "name": "Veo 3.1",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.4,
      "einheit": "second"
    },
    "claude-opus-4-7": {
      "anbieter": "CometAPI",
      "roh_id": "claude-opus-4-7",
      "name": "Claude Opus 4.7",
      "entwickler": "Anthropic",
      "context": 0,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-mj-imagine": {
      "anbieter": "CometAPI",
      "roh_id": "mj_imagine",
      "name": "Midjourney Image",
      "entwickler": "Midjourney",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i"
      ],
      "media": true,
      "media_preis": 0.105,
      "einheit": "image",
      "seit": "2026-12-28"
    },
    "gpt-4-1-nano-2025-04-14": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-4.1-nano-2025-04-14",
      "name": "GPT-4.1 nano",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-flux-3": {
      "anbieter": "CometAPI",
      "roh_id": "flux-3",
      "name": "Flux 3",
      "entwickler": "Flux",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.17,
      "einheit": "second"
    },
    "gemini-3-1-flash-lite-image": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-3.1-flash-lite-image",
      "name": "Nano Banana 2 lite",
      "entwickler": "Google",
      "context": 0,
      "in": 0.25,
      "out": 1.5,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "media-veo3-fast": {
      "anbieter": "CometAPI",
      "roh_id": "veo3-fast",
      "name": "Veo 3 Fast",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.1,
      "einheit": "second"
    },
    "claude-opus-4-8": {
      "anbieter": "CometAPI",
      "roh_id": "claude-opus-4-8",
      "name": "Claude Opus 4.8",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-flux-finetune": {
      "anbieter": "CometAPI",
      "roh_id": "flux-finetune",
      "name": "Flux-Finetune",
      "entwickler": "Flux",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.06,
      "einheit": "generation"
    },
    "media-dall-e-3": {
      "anbieter": "CometAPI",
      "roh_id": "dall-e-3",
      "name": "dall-e-3",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.02,
      "einheit": "generation"
    },
    "media-minimax-h3-max": {
      "anbieter": "CometAPI",
      "roh_id": "minimax-h3-max",
      "name": "MiniMax H3 Max",
      "entwickler": "MiniMax",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start",
        "v2v"
      ],
      "media": true,
      "media_preis": 0.08,
      "einheit": "second"
    },
    "claude-sonnet-5": {
      "anbieter": "CometAPI",
      "roh_id": "claude-sonnet-5",
      "name": "Claude Sonnet 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-happyhorse-1-1": {
      "anbieter": "CometAPI",
      "roh_id": "happyhorse-1.1",
      "name": "Happy Horse 1.1",
      "entwickler": "Aliyun",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.14,
      "einheit": "second"
    },
    "media-veo3": {
      "anbieter": "CometAPI",
      "roh_id": "veo3",
      "name": "Veo 3",
      "entwickler": "Google",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.4,
      "einheit": "second"
    },
    "gpt-5-1": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-5.1",
      "name": "GPT-5.1",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-4-1-2025-04-14": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-4.1-2025-04-14",
      "name": "GPT-4.1",
      "entwickler": "OpenAI",
      "context": 1047576,
      "in": 2.0,
      "out": 8.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "claude-sonnet-5-5": {
      "anbieter": "CometAPI",
      "roh_id": "claude-sonnet-5-5",
      "name": "Claude Sonnet 5.5",
      "entwickler": "Anthropic",
      "context": 0,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "claude-opus-5": {
      "anbieter": "CometAPI",
      "roh_id": "claude-opus-5",
      "name": "Claude Opus 5",
      "entwickler": "Anthropic",
      "context": 0,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-kling-4-0": {
      "anbieter": "CometAPI",
      "roh_id": "kling-4.0",
      "name": "Kling Video 4.0 ",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start",
        "v2v"
      ],
      "media": true,
      "media_preis": 0.157,
      "einheit": "second",
      "seit": "2026-12-03"
    },
    "gemini-3-8-flash": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-3.8-flash",
      "name": "Gemini 3.8 Flash",
      "entwickler": "Google",
      "context": 0,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gemini-3-1-flash-lite-preview": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-3.1-flash-lite-preview",
      "name": "Gemini 3.1 Flash-Lite",
      "entwickler": "Google",
      "context": 0,
      "in": 0.3,
      "out": 2.52,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "vorher": 0.25
    },
    "media-flux-dev": {
      "anbieter": "CometAPI",
      "roh_id": "black-forest-labs/flux-dev",
      "name": "Black-Forest-Labs/FLUX-DEV",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.1,
      "einheit": "generation"
    },
    "media-minimax-video-01": {
      "anbieter": "CometAPI",
      "roh_id": "minimax_video-01",
      "name": "minimax_video",
      "entwickler": "MiniMax",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v"
      ],
      "media": true,
      "media_preis": 1.8,
      "einheit": "generation"
    },
    "qwen3-6-plus": {
      "anbieter": "CometAPI",
      "roh_id": "qwen3.6-plus",
      "name": "Qwen3.6-Plus",
      "entwickler": "Aliyun",
      "context": 0,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-image-1-5": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-image-1.5",
      "name": "GPT Image 1.5",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 5.0,
      "out": 10.0,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "minimax-m3-1-flash": {
      "anbieter": "CometAPI",
      "roh_id": "minimax-m3.1-flash",
      "name": "MiniMax-M3.1 Flash",
      "entwickler": "MiniMax",
      "context": 0,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-image-2-5-sunburst": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-image-2.5-sunburst",
      "name": "GPT Image 2.5 Sunburst",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 5.0,
      "out": 30.0,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "gpt-5-3-chat-latest": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-5.3-chat-latest",
      "name": "GPT-5.3 Chat",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 1.75,
      "out": 14.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-flux-schnell": {
      "anbieter": "CometAPI",
      "roh_id": "black-forest-labs/flux-schnell",
      "name": "Black-Forest-Labs/FLUX-Schnell",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.012,
      "einheit": "generation"
    },
    "gemini-3-5-flash": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-3.5-flash",
      "name": "Gemini 3.5 Flash",
      "entwickler": "Google",
      "context": 0,
      "in": 1.5,
      "out": 9.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-doubao-seedream-5-0-260128": {
      "anbieter": "CometAPI",
      "roh_id": "doubao-seedream-5-0-260128",
      "name": "Doubao Seedream 5 Lite",
      "entwickler": "Bytedance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i"
      ],
      "media": true,
      "media_preis": 0.035,
      "einheit": "image"
    },
    "media-flux-pro-finetuned": {
      "anbieter": "CometAPI",
      "roh_id": "flux-pro-finetuned",
      "name": "FLUX-Pro-Finetuned",
      "entwickler": "Flux",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.09,
      "einheit": "generation"
    },
    "qwen3-7-plus": {
      "anbieter": "CometAPI",
      "roh_id": "qwen3.7-plus",
      "name": "Qwen3.7 Plus",
      "entwickler": "Aliyun",
      "context": 0,
      "in": 0.4,
      "out": 1.6,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "grok-4-3": {
      "anbieter": "CometAPI",
      "roh_id": "grok-4.3",
      "name": "Grok 4.3",
      "entwickler": "xAI",
      "context": 0,
      "in": 1.25,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-flux-pro": {
      "anbieter": "CometAPI",
      "roh_id": "black-forest-labs/flux-pro",
      "name": "Black-Forest-Labs/FLUX-Pro",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [],
      "media": true,
      "media_preis": 0.22,
      "einheit": "image"
    },
    "media-seedance-2-5": {
      "anbieter": "CometAPI",
      "roh_id": "seedance-2-5",
      "name": "Seedance 2.5",
      "entwickler": "Bytedance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.103,
      "einheit": "second"
    },
    "claude-opus-4-6": {
      "anbieter": "CometAPI",
      "roh_id": "claude-opus-4-6",
      "name": "Claude Opus 4.6",
      "entwickler": "Anthropic",
      "context": 0,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-5-nano": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-5-nano",
      "name": "GPT-5 nano",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.05,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-flux-pro-1-1-ultra": {
      "anbieter": "CometAPI",
      "roh_id": "flux-pro-1.1-ultra",
      "name": "FLUX-Pro-1.1-Ultra",
      "entwickler": "Flux",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.06,
      "einheit": "generation"
    },
    "mimo-v2-6-pro-ultraspeed": {
      "anbieter": "CometAPI",
      "roh_id": "mimo-v2.6-pro-ultraspeed",
      "name": "MIMO-V2.6-Pro-Ultraspeed",
      "entwickler": "Xiaomi",
      "context": 0,
      "in": 4.35,
      "out": 8.7,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "glm-5-3": {
      "anbieter": "CometAPI",
      "roh_id": "glm-5.3",
      "name": "GLM 5.3",
      "entwickler": "Z.AI",
      "context": 0,
      "in": 1.4,
      "out": 4.41,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "doubao-seed-2-0-mini-260215": {
      "anbieter": "CometAPI",
      "roh_id": "doubao-seed-2-0-mini-260215",
      "name": "Doubao-Seed-2.0",
      "entwickler": "Bytedance",
      "context": 0,
      "in": 0.03,
      "out": 0.3,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "qwen3-7-max": {
      "anbieter": "CometAPI",
      "roh_id": "qwen3.7-max",
      "name": "Qwen3.7-Max",
      "entwickler": "Aliyun",
      "context": 0,
      "in": 2.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "grok-4-20-0309-reasoning": {
      "anbieter": "CometAPI",
      "roh_id": "grok-4.20-0309-reasoning",
      "name": "Grok 4.20",
      "entwickler": "xAI",
      "context": 2000000,
      "in": 1.25,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-image-1-mini": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-image-1-mini",
      "name": "GPT Image 1 mini",
      "entwickler": "OpenAI",
      "context": 2000000,
      "in": 8.0,
      "out": 32.0,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "gpt-4o-transcribe": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-4o-transcribe",
      "name": "GPT-4o Transcribe",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 2.5,
      "out": 10.0,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-aleph2": {
      "anbieter": "CometAPI",
      "roh_id": "aleph2",
      "name": "Aleph2",
      "entwickler": "Runway",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v"
      ],
      "media": true,
      "media_preis": 0.28,
      "einheit": "second"
    },
    "glm-5-2": {
      "anbieter": "CometAPI",
      "roh_id": "glm-5.2",
      "name": "GLM 5.2",
      "entwickler": "Z.AI",
      "context": 0,
      "in": 1.4,
      "out": 4.41,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "glm-5": {
      "anbieter": "CometAPI",
      "roh_id": "glm-5",
      "name": "GLM 5",
      "entwickler": "Z.AI",
      "context": 0,
      "in": 1.0,
      "out": 3.2,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-flux-pro-1-1": {
      "anbieter": "CometAPI",
      "roh_id": "flux-pro-1.1",
      "name": "FLUX-Pro-1.1",
      "entwickler": "Flux",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.04,
      "einheit": "generation"
    },
    "media-omni-moderation-2024-09-26": {
      "anbieter": "CometAPI",
      "roh_id": "omni-moderation-2024-09-26",
      "name": "OMNI-Moderation",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.002,
      "einheit": "generation"
    },
    "gemini-3-6-flash": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-3.6-flash",
      "name": "Gemini 3.6 Flash",
      "entwickler": "Google",
      "context": 0,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-wan2-7": {
      "anbieter": "CometAPI",
      "roh_id": "wan2.7",
      "name": "Wan2.7",
      "entwickler": "Aliyun",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.1,
      "einheit": "second"
    },
    "gpt-5-mini": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-5-mini",
      "name": "GPT-5 mini",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.25,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "claude-fable-5": {
      "anbieter": "CometAPI",
      "roh_id": "claude-fable-5",
      "name": "Claude Fable 5",
      "entwickler": "Anthropic",
      "context": 0,
      "in": 10.0,
      "out": 50.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "glm-5-1": {
      "anbieter": "CometAPI",
      "roh_id": "glm-5.1",
      "name": "GLM 5.1",
      "entwickler": "Z.AI",
      "context": 0,
      "in": 1.4,
      "out": 4.41,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-realtime-2": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-realtime-2",
      "name": "GPT-Realtime-2",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 4.0,
      "out": 24.0,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "kimi-k2-6": {
      "anbieter": "CometAPI",
      "roh_id": "kimi-k2.6",
      "name": "Kimi K2.6",
      "entwickler": "Moonshot AI",
      "context": 0,
      "in": 0.95,
      "out": 4.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-qwen-image": {
      "anbieter": "CometAPI",
      "roh_id": "qwen-image",
      "name": "Qwen Image",
      "entwickler": "Aliyun",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i"
      ],
      "media": true,
      "media_preis": 0.035,
      "einheit": "image"
    },
    "claude-sonnet-4-6": {
      "anbieter": "CometAPI",
      "roh_id": "claude-sonnet-4-6",
      "name": "Claude Sonnet 4.6",
      "entwickler": "Anthropic",
      "context": 0,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-act-two": {
      "anbieter": "CometAPI",
      "roh_id": "act_two",
      "name": "Act-two",
      "entwickler": "Runway",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v"
      ],
      "media": true,
      "media_preis": 0.05,
      "einheit": "second"
    },
    "media-flux-pro-1-0-fill-finetuned": {
      "anbieter": "CometAPI",
      "roh_id": "flux-pro-1.0-fill-finetuned",
      "name": "FLUX-Pro-1.0-Fill-Finetuned",
      "entwickler": "Flux",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.12,
      "einheit": "generation"
    },
    "media-flux-1-1-pro-ultra": {
      "anbieter": "CometAPI",
      "roh_id": "black-forest-labs/flux-1.1-pro-ultra",
      "name": "Black-Forest-Labs/FLIX-1.1-Pro-Ultra",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.24,
      "einheit": "generation"
    },
    "media-omni-moderation-latest": {
      "anbieter": "CometAPI",
      "roh_id": "omni-moderation-latest",
      "name": "OMNI-Moderation-Latest",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.002,
      "einheit": "generation"
    },
    "kimi-k2-7-code": {
      "anbieter": "CometAPI",
      "roh_id": "kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "entwickler": "Moonshot AI",
      "context": 0,
      "in": 0.95,
      "out": 4.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-grok-imagine-video": {
      "anbieter": "CometAPI",
      "roh_id": "grok-imagine-video",
      "name": "Grok Imagine Video",
      "entwickler": "xAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start",
        "v2v"
      ],
      "media": true,
      "media_preis": 0.05,
      "einheit": "second"
    },
    "doubao-seed-1-8-251228": {
      "anbieter": "CometAPI",
      "roh_id": "doubao-seed-1-8-251228",
      "name": "Doubao-Seed-1.8",
      "entwickler": "Bytedance",
      "context": 256000,
      "in": 0.25,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-flux-pro-1-0-canny": {
      "anbieter": "CometAPI",
      "roh_id": "flux-pro-1.0-canny",
      "name": "FLUX-Pro-1.0-Canny",
      "entwickler": "Flux",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.075,
      "einheit": "generation"
    },
    "media-happyhorse-1-0": {
      "anbieter": "CometAPI",
      "roh_id": "happyhorse-1.0",
      "name": "Happy Horse 1.0",
      "entwickler": "Aliyun",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.14,
      "einheit": "second"
    },
    "gemini-3-1-flash-image-preview": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-3.1-flash-image-preview",
      "name": "Nano Banana 2",
      "entwickler": "Google",
      "context": 0,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "gemini-3-flash": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-3-flash",
      "name": "Gemini 3 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-flux-1-1-pro": {
      "anbieter": "CometAPI",
      "roh_id": "black-forest-labs/flux-1.1-pro",
      "name": "Black-Forest-Labs/FLUX-1.1-Pro",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.16,
      "einheit": "generation"
    },
    "eleven-multilingual-sts-v2": {
      "anbieter": "CometAPI",
      "roh_id": "eleven_multilingual_sts_v2",
      "name": "Eleven Multilingual STS v2",
      "entwickler": "ElevenLabs",
      "context": 0,
      "in": 0.02,
      "out": 0.02,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-image-2": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-image-2",
      "name": "GPT Image 2",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 5.0,
      "out": 30.0,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "media-gpt-4o-image": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-4o-image",
      "name": "GPT 4o Image",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ],
      "media": true,
      "media_preis": 0.05,
      "einheit": "image"
    },
    "claude-fable-5-1": {
      "anbieter": "CometAPI",
      "roh_id": "claude-fable-5-1",
      "name": "Claude Fable 5.1",
      "entwickler": "Anthropic",
      "context": 0,
      "in": 10.0,
      "out": 50.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-flux-pro-1-0-fill": {
      "anbieter": "CometAPI",
      "roh_id": "flux-pro-1.0-fill",
      "name": "FLUX-Pro-1.0-Fill",
      "entwickler": "Flux",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.075,
      "einheit": "generation"
    },
    "media-grok-imagine-image-2-0": {
      "anbieter": "CometAPI",
      "roh_id": "grok-imagine-image-2.0",
      "name": "Grok-Imagine-Image-2.0",
      "entwickler": "xAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ],
      "media": true,
      "media_preis": 0.04,
      "einheit": "image"
    },
    "media-viduq3-turbo": {
      "anbieter": "CometAPI",
      "roh_id": "viduq3-turbo",
      "name": "Vidu Q3 Turbo",
      "entwickler": "Vidu",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.035,
      "einheit": "second"
    },
    "qwen3-30b-a3b": {
      "anbieter": "CometAPI",
      "roh_id": "qwen3-30b-a3b",
      "name": "Qwen3-30b-a3b",
      "entwickler": "Aliyun",
      "context": 0,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "glm-5-3-flashx": {
      "anbieter": "CometAPI",
      "roh_id": "glm-5.3-flashx",
      "name": "GLM-5.3 FlashX",
      "entwickler": "Z.AI",
      "context": 0,
      "in": 0.37,
      "out": 1.25,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-audio-1-5": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-audio-1.5",
      "name": "GPT-Audio-1.5",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 2.5,
      "out": 10.0,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-doubao-seedream-4-5-251128": {
      "anbieter": "CometAPI",
      "roh_id": "doubao-seedream-4-5-251128",
      "name": "Doubao Seedream 4.5",
      "entwickler": "Bytedance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i"
      ],
      "media": true,
      "media_preis": 0.04,
      "einheit": "image"
    },
    "media-eleven-multilingual-v2": {
      "anbieter": "CometAPI",
      "roh_id": "eleven_multilingual_v2",
      "name": "Eleven Multilingual v2",
      "entwickler": "ElevenLabs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.01,
      "einheit": "generation"
    },
    "gpt-5": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-5",
      "name": "GPT-5",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-5-2": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-5.2",
      "name": "GPT-5.2",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 1.75,
      "out": 14.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-4o-mini-tts": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-4o-mini-tts",
      "name": "GPT-4o mini TTS",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 12.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "mimo-v2-6-pro": {
      "anbieter": "CometAPI",
      "roh_id": "mimo-v2.6-pro",
      "name": "MiMo V2.6 Pro",
      "entwickler": "Xiaomi",
      "context": 1000000,
      "in": 0.435,
      "out": 0.87,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-image-2-5-flare": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-image-2.5-flare",
      "name": "GPT Image 2.5 Flare",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 5.0,
      "out": 30.0,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ]
    },
    "tts-1-1106": {
      "anbieter": "CometAPI",
      "roh_id": "tts-1-1106",
      "name": "TTS-1",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 15.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "text-embedding-ada-002": {
      "anbieter": "CometAPI",
      "roh_id": "text-embedding-ada-002",
      "name": "Text-Embedding-Ada-002",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 0.1,
      "out": 0.1,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-gen4-image-turbo": {
      "anbieter": "CometAPI",
      "roh_id": "gen4_image_turbo",
      "name": "Gen4-image-turbo",
      "entwickler": "Runway",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i"
      ],
      "media": true,
      "media_preis": 0.02,
      "einheit": "image"
    },
    "gemini-3-7-flash": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-3.7-flash",
      "name": "Gemini 3.7 Flash",
      "entwickler": "Google",
      "context": 0,
      "in": 0.75,
      "out": 3.75,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-realtime-2-1": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-realtime-2.1",
      "name": "GPT-Realtime-2.1",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 4.0,
      "out": 24.0,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gemini-3-1-pro-preview": {
      "anbieter": "CometAPI",
      "roh_id": "gemini-3.1-pro-preview",
      "name": "Gemini 3.1 Pro",
      "entwickler": "Google",
      "context": 0,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "whisper-1": {
      "anbieter": "CometAPI",
      "roh_id": "whisper-1",
      "name": "Whisper-1",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 30.0,
      "out": 30.0,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "mimo-v2-5": {
      "anbieter": "CometAPI",
      "roh_id": "mimo-v2.5",
      "name": "MiMo-V2.5",
      "entwickler": "Xiaomi",
      "context": 0,
      "in": 0.14,
      "out": 0.28,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "kimi-k3": {
      "anbieter": "CometAPI",
      "roh_id": "kimi-k3",
      "name": "Kimi K3",
      "entwickler": "Moonshot AI",
      "context": 1000000,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-eleven-text-to-sound-v2": {
      "anbieter": "CometAPI",
      "roh_id": "eleven_text_to_sound_v2",
      "name": "ElevenLabs Text to Sound v2",
      "entwickler": "ElevenLabs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.01,
      "einheit": "generation"
    },
    "media-gpt-image-2-all": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-image-2-all",
      "name": "GPT Image 2 ALL",
      "entwickler": "OpenAI",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.05,
      "einheit": "generation"
    },
    "o3-pro-2025-06-10": {
      "anbieter": "CometAPI",
      "roh_id": "o3-pro-2025-06-10",
      "name": "O3 Pro",
      "entwickler": "OpenAI",
      "context": 200000,
      "in": 20.0,
      "out": 80.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "mimo-v2-5-pro": {
      "anbieter": "CometAPI",
      "roh_id": "mimo-v2.5-pro",
      "name": "MiMo-V2.5-Pro",
      "entwickler": "Xiaomi",
      "context": 0,
      "in": 0.435,
      "out": 0.87,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-5-3-codex": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-5.3-codex",
      "name": "GPT 5.3 Codex",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 1.75,
      "out": 14.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "tts-1-hd": {
      "anbieter": "CometAPI",
      "roh_id": "tts-1-hd",
      "name": "TTS-1-HD",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 30.0,
      "out": 30.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "text-embedding-3-small": {
      "anbieter": "CometAPI",
      "roh_id": "text-embedding-3-small",
      "name": "Text-Embedding-3-Small",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 0.02,
      "out": 0.02,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-gen4-5": {
      "anbieter": "CometAPI",
      "roh_id": "gen4.5",
      "name": "Gen4.5",
      "entwickler": "Runway",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v"
      ],
      "media": true,
      "media_preis": 0.12,
      "einheit": "second"
    },
    "media-gen4-image": {
      "anbieter": "CometAPI",
      "roh_id": "gen4_image",
      "name": "Gen4-image",
      "entwickler": "Runway",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i"
      ],
      "media": true,
      "media_preis": 0.01,
      "einheit": "image"
    },
    "glm-5-turbo": {
      "anbieter": "CometAPI",
      "roh_id": "glm-5-turbo",
      "name": "GLM 5 Turbo",
      "entwickler": "Z.AI",
      "context": 200000,
      "in": 1.2,
      "out": 4.08,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "gpt-realtime-1-5": {
      "anbieter": "CometAPI",
      "roh_id": "gpt-realtime-1.5",
      "name": "GPT-Realtime-1.5",
      "entwickler": "OpenAI",
      "context": 32000,
      "in": 4.0,
      "out": 16.0,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-eleven-v3": {
      "anbieter": "CometAPI",
      "roh_id": "eleven_v3",
      "name": "Eleven v3",
      "entwickler": "ElevenLabs",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.01,
      "einheit": "generation"
    },
    "media-minimax-h3": {
      "anbieter": "CometAPI",
      "roh_id": "minimax-h3",
      "name": "MiniMax H3",
      "entwickler": "MiniMax",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.08,
      "einheit": "second"
    },
    "media-viduq3": {
      "anbieter": "CometAPI",
      "roh_id": "viduq3",
      "name": "Vidu Q3",
      "entwickler": "Vidu",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.035,
      "einheit": "second",
      "seit": "2026-12-25"
    },
    "tts": {
      "anbieter": "CometAPI",
      "roh_id": "tts",
      "name": "TTS",
      "entwickler": "OpenAI",
      "context": 0,
      "in": 15.0,
      "out": 15.0,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "claude-opus-4-5-20251101": {
      "anbieter": "CometAPI",
      "roh_id": "claude-opus-4-5-20251101",
      "name": "Claude Opus 4.5",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 5.0,
      "out": 25.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "claude-sonnet-4-5": {
      "anbieter": "CometAPI",
      "roh_id": "claude-sonnet-4-5",
      "name": "Claude Sonnet 4.5",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 3.0,
      "out": 15.0,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "llama-4-maverick": {
      "anbieter": "CometAPI",
      "roh_id": "llama-4-maverick",
      "name": "Llama-4-Maverick",
      "entwickler": "Meta",
      "context": 0,
      "in": 0.6,
      "out": 1.8,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-kling-tts": {
      "anbieter": "CometAPI",
      "roh_id": "kling_tts",
      "name": "Kling TTS",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.007,
      "einheit": "generation"
    },
    "media-kling-video": {
      "anbieter": "CometAPI",
      "roh_id": "kling_video",
      "name": "Kling Video ",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start",
        "v2v"
      ],
      "media": true,
      "media_preis": 0.14,
      "einheit": "second"
    },
    "media-kling-image": {
      "anbieter": "CometAPI",
      "roh_id": "kling_image",
      "name": "Kling Image ",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ],
      "media": true,
      "media_preis": 0.007,
      "einheit": "image"
    },
    "media-kling-identify-face": {
      "anbieter": "CometAPI",
      "roh_id": "kling_identify_face",
      "name": "Kling Identify Face",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [],
      "media": true,
      "media_preis": 0.007,
      "einheit": "generation"
    },
    "media-seedream-5-0-pro-260628": {
      "anbieter": "CometAPI",
      "roh_id": "seedream-5-0-pro-260628",
      "name": " Seedream 5.0 Pro",
      "entwickler": "Bytedance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i"
      ],
      "media": true,
      "media_preis": 0.045,
      "einheit": "image"
    },
    "media-kling-avatar-image2video": {
      "anbieter": "CometAPI",
      "roh_id": "kling_avatar_image2video",
      "name": "Kling_Avatar_Image2Video",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "start",
        "audio_in"
      ],
      "media": true,
      "media_preis": 0.056,
      "einheit": "second"
    },
    "media-kling-advanced-lip-syn": {
      "anbieter": "CometAPI",
      "roh_id": "kling_advanced_lip_syn",
      "name": "kling_advanced_lip_syn",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "v2v"
      ],
      "media": true,
      "media_preis": 0.07,
      "einheit": "generation"
    },
    "media-kling-image-recognize": {
      "anbieter": "CometAPI",
      "roh_id": "kling_image_recognize",
      "name": "Kling Image Recognize",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "start"
      ],
      "media": true,
      "media_preis": 0.014,
      "einheit": "generation"
    },
    "media-kling-image-expand": {
      "anbieter": "CometAPI",
      "roh_id": "kling_image_expand",
      "name": "Kling Image Expansion",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "edit"
      ],
      "media": true,
      "media_preis": 0.028,
      "einheit": "image"
    },
    "media-kling-extend": {
      "anbieter": "CometAPI",
      "roh_id": "kling_extend",
      "name": "Kling Extend",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "v2v"
      ],
      "media": true,
      "media_preis": 0.28,
      "einheit": "generation"
    },
    "media-kling-effects": {
      "anbieter": "CometAPI",
      "roh_id": "kling_effects",
      "name": "Kling Effects",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "v2v"
      ],
      "media": true,
      "media_preis": 0.14,
      "einheit": "generation"
    },
    "media-kling-audio-video-to-audio": {
      "anbieter": "CometAPI",
      "roh_id": "kling_audio_video_to_audio",
      "name": "Kling video-to-audio",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.035,
      "einheit": "generation"
    },
    "media-kling-audio-text-to-audio": {
      "anbieter": "CometAPI",
      "roh_id": "kling_audio_text_to_audio",
      "name": "Kling text-to-audio",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "audio"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.035,
      "einheit": "generation"
    },
    "media-doubao-seedream-4-0-250828": {
      "anbieter": "CometAPI",
      "roh_id": "doubao-seedream-4-0-250828",
      "name": "Doubao Seedream 4-0",
      "entwickler": "Bytedance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2i",
        "edit"
      ],
      "media": true,
      "media_preis": 0.04,
      "einheit": "image"
    },
    "media-ideogram-v2": {
      "anbieter": "CometAPI",
      "roh_id": "ideogram-ai/ideogram-v2",
      "name": "Ideogram-AI/Ideogram-V2",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.12,
      "einheit": "generation"
    },
    "media-ideogram-v2-turbo": {
      "anbieter": "CometAPI",
      "roh_id": "ideogram-ai/ideogram-v2-turbo",
      "name": "Ideogram-AI/Ideogram-V2-Turbo",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.075,
      "einheit": "generation"
    },
    "media-recraft-v3": {
      "anbieter": "CometAPI",
      "roh_id": "recraft-ai/recraft-v3",
      "name": "Recraft-AI/Recraft-V3",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.16,
      "einheit": "generation"
    },
    "media-recraft-v3-svg": {
      "anbieter": "CometAPI",
      "roh_id": "recraft-ai/recraft-v3-svg",
      "name": "Recraft-AI/Recraft-V3-SVG",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.32,
      "einheit": "generation"
    },
    "media-stable-diffusion": {
      "anbieter": "CometAPI",
      "roh_id": "stability-ai/stable-diffusion",
      "name": "Stability-AI/Stable-Diffusion",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.02,
      "einheit": "generation"
    },
    "media-sdxl": {
      "anbieter": "CometAPI",
      "roh_id": "stability-ai/sdxl",
      "name": "Stability-AI/Sdxl",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.04,
      "einheit": "generation"
    },
    "media-stable-diffusion-3": {
      "anbieter": "CometAPI",
      "roh_id": "stability-ai/stable-diffusion-3",
      "name": "Stability-AI/Stable-Diffusion-3",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.14,
      "einheit": "generation"
    },
    "media-stable-diffusion-3-5-large-turbo": {
      "anbieter": "CometAPI",
      "roh_id": "stability-ai/stable-diffusion-3.5-large-turbo",
      "name": "Stability-AI/Stable-Diffusion-3.5-Large-Turbo",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.16,
      "einheit": "generation"
    },
    "media-stable-diffusion-3-5-medium": {
      "anbieter": "CometAPI",
      "roh_id": "stability-ai/stable-diffusion-3.5-medium",
      "name": "Stability-AI/Stable-Diffusion-3.5-Medium",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.14,
      "einheit": "generation"
    },
    "media-stable-diffusion-3-5-large": {
      "anbieter": "CometAPI",
      "roh_id": "stability-ai/stable-diffusion-3.5-large",
      "name": "Stability-AI/Stable-Diffusion-3.5-Large",
      "entwickler": "Replicate",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "media": true,
      "media_preis": 0.26,
      "einheit": "generation"
    },
    "media-runway-video2video": {
      "anbieter": "CometAPI",
      "roh_id": "runway_video2video",
      "name": "Runway_Video2Video",
      "entwickler": "Runway",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "v2v"
      ],
      "media": true,
      "media_preis": 0.25,
      "einheit": "generation"
    },
    "media-runway-video": {
      "anbieter": "CometAPI",
      "roh_id": "runway_video",
      "name": "Runway_Video",
      "entwickler": "Runway",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v"
      ],
      "media": true,
      "media_preis": 0.25,
      "einheit": "generation"
    },
    "media-runway-act-one": {
      "anbieter": "CometAPI",
      "roh_id": "runway_act_one",
      "name": "Runway_Act_One",
      "entwickler": "Runway",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "v2v"
      ],
      "media": true,
      "media_preis": 0.5,
      "einheit": "generation"
    },
    "media-kling-multi-image2image": {
      "anbieter": "CometAPI",
      "roh_id": "kling_multi_image2image",
      "name": "Kling multi-image to image",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [],
      "media": true,
      "media_preis": 0.056,
      "einheit": "image"
    },
    "media-kling-multi-elements-submit": {
      "anbieter": "CometAPI",
      "roh_id": "kling_multi_elements_submit",
      "name": "Kling  multi-image to video",
      "entwickler": "Kling",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "start",
        "v2v"
      ],
      "media": true,
      "media_preis": 0.14,
      "einheit": "generation"
    },
    "doubao-seed-evolving": {
      "anbieter": "CometAPI",
      "roh_id": "doubao-seed-evolving",
      "name": "Doubao-Seed-Evolving",
      "entwickler": "Bytedance",
      "context": 0,
      "in": 0.8334,
      "out": 4.167,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "doubao-seed-2-1-turbo-260628": {
      "anbieter": "CometAPI",
      "roh_id": "doubao-seed-2-1-turbo-260628",
      "name": "Doubao-Seed-2.1-turbo",
      "entwickler": "Bytedance",
      "context": 0,
      "in": 0.4166,
      "out": 2.083,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "doubao-seed-2-1-pro-260628": {
      "anbieter": "CometAPI",
      "roh_id": "doubao-seed-2-1-pro-260628",
      "name": "Doubao-Seed-2.1-pro",
      "entwickler": "Bytedance",
      "context": 0,
      "in": 0.8334,
      "out": 4.167,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "hunyuan-vision": {
      "anbieter": "CometAPI",
      "roh_id": "hunyuan-vision",
      "name": "Hunyuan-Vision",
      "entwickler": "Hunyuan",
      "context": 0,
      "in": 2.5074,
      "out": 2.5074,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "hunyuan-turbos-vision": {
      "anbieter": "CometAPI",
      "roh_id": "hunyuan-turbos-vision",
      "name": "Hunyuan-Turbos-Vision",
      "entwickler": "Hunyuan",
      "context": 0,
      "in": 0.418,
      "out": 1.254,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "hunyuan-turbos-latest": {
      "anbieter": "CometAPI",
      "roh_id": "hunyuan-turbos-latest",
      "name": "Hunyuan-Turbos-Latest",
      "entwickler": "Hunyuan",
      "context": 0,
      "in": 0.1114,
      "out": 0.2785,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "hunyuan-t1-latest": {
      "anbieter": "CometAPI",
      "roh_id": "hunyuan-t1-latest",
      "name": "Hunyuan-T1-Latest",
      "entwickler": "Hunyuan",
      "context": 0,
      "in": 0.1394,
      "out": 0.5576,
      "typ": [
        "text"
      ],
      "url": "https://www.cometapi.com/pricing/"
    },
    "media-seedance-2-0": {
      "anbieter": "CometAPI",
      "roh_id": "doubao-seedance-2-0",
      "name": "Seedance 2-0",
      "entwickler": "Bytedance",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "url": "https://www.cometapi.com/pricing/",
      "faeh": [
        "t2v",
        "start"
      ],
      "media": true,
      "media_preis": 0.07,
      "einheit": "second",
      "seit": "2026-12-27"
    }
  },
  "kyma": {
    "deepseek-v4-flash-vision-exp": {
      "anbieter": "Kyma API",
      "roh_id": "deepseek-v4-flash-vision-exp",
      "name": "DeepSeek V4 Flash Vision",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.3892,
      "out": 1.168,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "qwen3-8-27b": {
      "anbieter": "Kyma API",
      "roh_id": "qwen3.8-27b",
      "name": "Qwen 3.8 27B",
      "entwickler": "alibaba",
      "context": 1000000,
      "in": 0.3826,
      "out": 2.732,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gemini-3-8-flash": {
      "anbieter": "Kyma API",
      "roh_id": "gemini-3.8-flash",
      "name": "Gemini 3.8 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.013,
      "out": 5.063,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gemini-4-argon": {
      "anbieter": "Kyma API",
      "roh_id": "gemini-4-argon",
      "name": "Gemini 4 Argon",
      "entwickler": "Google",
      "context": 1048576,
      "in": 5.4,
      "out": 27.0,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com",
      "vorher": 2.7
    },
    "claude-fable-5-1": {
      "anbieter": "Kyma API",
      "roh_id": "claude-fable-5.1",
      "name": "Claude Fable 5.1",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 13.5,
      "out": 67.5,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "claude-fable-5": {
      "anbieter": "Kyma API",
      "roh_id": "claude-fable-5",
      "name": "Claude Fable 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 13.5,
      "out": 67.5,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "grok-4-7": {
      "anbieter": "Kyma API",
      "roh_id": "grok-4.7",
      "name": "Grok 4.7",
      "entwickler": "xAI",
      "context": 500000,
      "in": 2.16,
      "out": 6.48,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "grok-4-6": {
      "anbieter": "Kyma API",
      "roh_id": "grok-4.6",
      "name": "Grok 4.6",
      "entwickler": "xAI",
      "context": 500000,
      "in": 2.758,
      "out": 8.274,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "llama-4-maverick": {
      "anbieter": "Kyma API",
      "roh_id": "llama-4-maverick",
      "name": "Llama 4 Maverick",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.3344,
      "out": 1.337,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "muse-spark-1-1": {
      "anbieter": "Kyma API",
      "roh_id": "muse-spark-1.1",
      "name": "Muse Spark 1.1",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 1.542,
      "out": 5.243,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "muse-spark-1-2": {
      "anbieter": "Kyma API",
      "roh_id": "muse-spark-1.2",
      "name": "Muse Spark 1.2",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 1.773,
      "out": 6.025,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "muse-spark-1-3": {
      "anbieter": "Kyma API",
      "roh_id": "muse-spark-1.3",
      "name": "Muse Spark 1.3",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 1.688,
      "out": 5.738,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "muse-spark-open": {
      "anbieter": "Kyma API",
      "roh_id": "muse-spark-open",
      "name": "Muse Spark Open",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 1.688,
      "out": 5.738,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "muse-wonder": {
      "anbieter": "Kyma API",
      "roh_id": "muse-wonder",
      "name": "Muse Wonder",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 5.4,
      "out": 27.0,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "muse-glimmer-30b": {
      "anbieter": "Kyma API",
      "roh_id": "muse-glimmer-30b",
      "name": "Muse Glimmer 30B",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.4554,
      "out": 1.821,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "mimo-v2-5": {
      "anbieter": "Kyma API",
      "roh_id": "mimo-v2.5",
      "name": "MiMo V2.5",
      "entwickler": "Xiaomi",
      "context": 1050000,
      "in": 0.1859,
      "out": 0.3718,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "mimo-v2-6-flash": {
      "anbieter": "Kyma API",
      "roh_id": "mimo-v2.6-flash",
      "name": "MiMo V2.6 Flash",
      "entwickler": "Xiaomi",
      "context": 1050000,
      "in": 0.189,
      "out": 0.378,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "mimo-v2-6-pro": {
      "anbieter": "Kyma API",
      "roh_id": "mimo-v2.6-pro",
      "name": "MiMo V2.6 Pro",
      "entwickler": "Xiaomi",
      "context": 1050000,
      "in": 0.5805,
      "out": 1.1745,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "hy3": {
      "anbieter": "Kyma API",
      "roh_id": "hy3",
      "name": "Hunyuan 3",
      "entwickler": "Tencent",
      "context": 262144,
      "in": 0.1594,
      "out": 0.6576,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "hy4-preview": {
      "anbieter": "Kyma API",
      "roh_id": "hy4-preview",
      "name": "Hy4 Preview",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 1.1259,
      "out": 3.3764,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "grok-4-20-multi-agent": {
      "anbieter": "Kyma API",
      "roh_id": "grok-4.20-multi-agent",
      "name": "Grok 4.20 Multi-Agent",
      "entwickler": "xAI",
      "context": 2000000,
      "in": 1.767,
      "out": 3.534,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "grok-4-20": {
      "anbieter": "Kyma API",
      "roh_id": "grok-4.20",
      "name": "Grok 4.20",
      "entwickler": "xAI",
      "context": 2000000,
      "in": 1.763,
      "out": 3.528,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "grok-4-5": {
      "anbieter": "Kyma API",
      "roh_id": "grok-4.5",
      "name": "Grok 4.5",
      "entwickler": "xAI",
      "context": 500000,
      "in": 2.73,
      "out": 8.189,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gpt-5-6-sol-pro": {
      "anbieter": "Kyma API",
      "roh_id": "gpt-5.6-sol-pro",
      "name": "GPT-5.6 Sol Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 5.4,
      "out": 27.0,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gpt-5-6-sol": {
      "anbieter": "Kyma API",
      "roh_id": "gpt-5.6-sol",
      "name": "GPT-5.6 Sol",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 5.4,
      "out": 27.0,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gpt-6-1-sol": {
      "anbieter": "Kyma API",
      "roh_id": "gpt-6.1-sol",
      "name": "GPT-6.1 Sol",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.7,
      "out": 13.5,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gpt-6-astra": {
      "anbieter": "Kyma API",
      "roh_id": "gpt-6-astra",
      "name": "GPT-6 Astra",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 13.5,
      "out": 67.5,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gpt-5-6-terra-pro": {
      "anbieter": "Kyma API",
      "roh_id": "gpt-5.6-terra-pro",
      "name": "GPT-5.6 Terra Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.7,
      "out": 16.2,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gpt-5-6-luna-pro": {
      "anbieter": "Kyma API",
      "roh_id": "gpt-5.6-luna-pro",
      "name": "GPT-5.6 Luna Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.2703,
      "out": 1.621,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gpt-5-6-luna": {
      "anbieter": "Kyma API",
      "roh_id": "gpt-5.6-luna",
      "name": "GPT-5.6 Luna",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.2944,
      "out": 1.767,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gpt-6-luna": {
      "anbieter": "Kyma API",
      "roh_id": "gpt-6-luna",
      "name": "GPT-6 Luna",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.1639,
      "out": 0.8195,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "claude-sonnet-5": {
      "anbieter": "Kyma API",
      "roh_id": "claude-sonnet-5",
      "name": "Claude Sonnet 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 2.7,
      "out": 13.5,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "claude-opus-5": {
      "anbieter": "Kyma API",
      "roh_id": "claude-opus-5",
      "name": "Claude Opus 5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 6.75,
      "out": 33.75,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "claude-opus-5-5": {
      "anbieter": "Kyma API",
      "roh_id": "claude-opus-5.5",
      "name": "Claude Opus 5.5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 5.4,
      "out": 27.0,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "claude-sonnet-5-5": {
      "anbieter": "Kyma API",
      "roh_id": "claude-sonnet-5.5",
      "name": "Claude Sonnet 5.5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 2.7,
      "out": 13.5,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "claude-haiku-5-5": {
      "anbieter": "Kyma API",
      "roh_id": "claude-haiku-5.5",
      "name": "Claude Haiku 5.5",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 0.135,
      "out": 0.675,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gpt-5-6-terra": {
      "anbieter": "Kyma API",
      "roh_id": "gpt-5.6-terra",
      "name": "GPT-5.6 Terra",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.7,
      "out": 16.2,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "qwen3-7-flash": {
      "anbieter": "Kyma API",
      "roh_id": "qwen3.7-flash",
      "name": "Qwen 3.7 Flash",
      "entwickler": "alibaba",
      "context": 1000000,
      "in": 0.0435,
      "out": 0.1886,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gemini-3-5-flash-lite": {
      "anbieter": "Kyma API",
      "roh_id": "gemini-3.5-flash-lite",
      "name": "Gemini 3.5 Flash Lite",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.405,
      "out": 3.375,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gemini-3-1-pro": {
      "anbieter": "Kyma API",
      "roh_id": "gemini-3.1-pro",
      "name": "Gemini 3.1 Pro",
      "entwickler": "Google",
      "context": 1048576,
      "in": 2.7,
      "out": 16.2,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gemini-3-6-flash": {
      "anbieter": "Kyma API",
      "roh_id": "gemini-3.6-flash",
      "name": "Gemini 3.6 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.013,
      "out": 5.063,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gemini-3-7-flash": {
      "anbieter": "Kyma API",
      "roh_id": "gemini-3.7-flash",
      "name": "Gemini 3.7 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.013,
      "out": 5.063,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "kimi-k3": {
      "anbieter": "Kyma API",
      "roh_id": "kimi-k3",
      "name": "Kimi K3",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 3.052,
      "out": 15.258,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "kimi-k3-1-pro": {
      "anbieter": "Kyma API",
      "roh_id": "kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 2.7,
      "out": 13.5,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "qwen-3-8-max": {
      "anbieter": "Kyma API",
      "roh_id": "qwen-3.8-max",
      "name": "Qwen 3.8 Max",
      "entwickler": "alibaba",
      "context": 1000000,
      "in": 2.228,
      "out": 6.684,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "qwen3-8-flash": {
      "anbieter": "Kyma API",
      "roh_id": "qwen3.8-flash",
      "name": "Qwen 3.8 Flash",
      "entwickler": "alibaba",
      "context": 1000000,
      "in": 0.2045,
      "out": 0.641,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "qwen-3-7-max": {
      "anbieter": "Kyma API",
      "roh_id": "qwen-3.7-max",
      "name": "Qwen 3.7 Max",
      "entwickler": "alibaba",
      "context": 1000000,
      "in": 2.071,
      "out": 6.207,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "qwen-3-6-plus": {
      "anbieter": "Kyma API",
      "roh_id": "qwen-3.6-plus",
      "name": "Qwen 3.6 Plus",
      "entwickler": "alibaba",
      "context": 1000000,
      "in": 0.4388,
      "out": 2.633,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "qwen-3-7-plus": {
      "anbieter": "Kyma API",
      "roh_id": "qwen-3.7-plus",
      "name": "Qwen 3.7 Plus",
      "entwickler": "alibaba",
      "context": 1000000,
      "in": 0.4325,
      "out": 1.731,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "qwen-3-coder": {
      "anbieter": "Kyma API",
      "roh_id": "qwen-3-coder",
      "name": "Qwen 3 Coder",
      "entwickler": "alibaba",
      "context": 131072,
      "in": 0.3546,
      "out": 1.612,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "qwen-3-32b": {
      "anbieter": "Kyma API",
      "roh_id": "qwen-3-32b",
      "name": "Qwen 3 32B",
      "entwickler": "alibaba",
      "context": 32768,
      "in": 0.108,
      "out": 0.378,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gemma-4-31b": {
      "anbieter": "Kyma API",
      "roh_id": "gemma-4-31b",
      "name": "Gemma 4 31B",
      "entwickler": "Google",
      "context": 128000,
      "in": 0.1642,
      "out": 0.4689,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "minimax-m2-5": {
      "anbieter": "Kyma API",
      "roh_id": "minimax-m2.5",
      "name": "MiniMax M2.5",
      "entwickler": "MiniMax",
      "context": 196608,
      "in": 0.4188,
      "out": 1.675,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "minimax-m3": {
      "anbieter": "Kyma API",
      "roh_id": "minimax-m3",
      "name": "MiniMax M3",
      "entwickler": "MiniMax",
      "context": 1048576,
      "in": 0.3956,
      "out": 1.582,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "minimax-m3-1-flash": {
      "anbieter": "Kyma API",
      "roh_id": "minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "entwickler": "MiniMax",
      "context": 1048576,
      "in": 0.2025,
      "out": 0.81,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "deepseek-v4-flash": {
      "anbieter": "Kyma API",
      "roh_id": "deepseek-v4-flash",
      "name": "DeepSeek V4 Flash",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.123,
      "out": 0.2458,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "deepseek-v4-1-flash": {
      "anbieter": "Kyma API",
      "roh_id": "deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.27,
      "out": 0.81,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "deepseek-v3": {
      "anbieter": "Kyma API",
      "roh_id": "deepseek-v3",
      "name": "DeepSeek V3",
      "entwickler": "DeepSeek",
      "context": 160000,
      "in": 0.518,
      "out": 0.7571,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "deepseek-r1": {
      "anbieter": "Kyma API",
      "roh_id": "deepseek-r1",
      "name": "DeepSeek R1",
      "entwickler": "DeepSeek",
      "context": 64000,
      "in": 0.7425,
      "out": 2.957,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gemini-3-5-flash": {
      "anbieter": "Kyma API",
      "roh_id": "gemini-3.5-flash",
      "name": "Gemini 3.5 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 2.025,
      "out": 12.15,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gemini-3-flash": {
      "anbieter": "Kyma API",
      "roh_id": "gemini-3-flash",
      "name": "Gemini 3 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.675,
      "out": 4.05,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "llama-3-3-70b": {
      "anbieter": "Kyma API",
      "roh_id": "llama-3.3-70b",
      "name": "Llama 3.3 70B",
      "entwickler": "Meta",
      "context": 128000,
      "in": 0.135,
      "out": 0.432,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gpt-oss-120b": {
      "anbieter": "Kyma API",
      "roh_id": "gpt-oss-120b",
      "name": "GPT-OSS 120B",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 0.0473,
      "out": 0.2303,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "nemotron-3-ultra-550b": {
      "anbieter": "Kyma API",
      "roh_id": "nemotron-3-ultra-550b",
      "name": "Nemotron 3 Ultra 550B",
      "entwickler": "NVIDIA",
      "context": 1000000,
      "in": 0.675,
      "out": 3.375,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "nemotron-3-5-super-vl": {
      "anbieter": "Kyma API",
      "roh_id": "nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "entwickler": "NVIDIA",
      "context": 1048576,
      "in": 0.081,
      "out": 0.4725,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "step-3-7-flash": {
      "anbieter": "Kyma API",
      "roh_id": "step-3.7-flash",
      "name": "Step 3.7 Flash",
      "entwickler": "stepfun",
      "context": 256000,
      "in": 0.2229,
      "out": 1.282,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "step-5-preview": {
      "anbieter": "Kyma API",
      "roh_id": "step-5-preview",
      "name": "Step 5 Preview",
      "entwickler": "stepfun",
      "context": 1048576,
      "in": 1.35,
      "out": 3.645,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "kimi-k2-7-code": {
      "anbieter": "Kyma API",
      "roh_id": "kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 1.009,
      "out": 4.774,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "kimi-k2-6": {
      "anbieter": "Kyma API",
      "roh_id": "kimi-k2.6",
      "name": "Kimi K2.6",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.5909,
      "out": 2.758,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "claude-opus-4-7": {
      "anbieter": "Kyma API",
      "roh_id": "claude-opus-4-7",
      "name": "Claude Opus 4.7",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 6.75,
      "out": 33.75,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "claude-sonnet-4-6": {
      "anbieter": "Kyma API",
      "roh_id": "claude-sonnet-4-6",
      "name": "Claude Sonnet 4.6",
      "entwickler": "Anthropic",
      "context": 1000000,
      "in": 4.05,
      "out": 20.25,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "claude-haiku-4-5": {
      "anbieter": "Kyma API",
      "roh_id": "claude-haiku-4-5",
      "name": "Claude Haiku 4.5",
      "entwickler": "Anthropic",
      "context": 200000,
      "in": 1.35,
      "out": 6.75,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "minimax-m2-7": {
      "anbieter": "Kyma API",
      "roh_id": "minimax-m2.7",
      "name": "MiniMax M2.7",
      "entwickler": "MiniMax",
      "context": 204800,
      "in": 0.405,
      "out": 1.62,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "glm-5-2": {
      "anbieter": "Kyma API",
      "roh_id": "glm-5.2",
      "name": "GLM 5.2",
      "entwickler": "zhipu",
      "context": 1000000,
      "in": 0.9029,
      "out": 3.083,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "glm-5-3": {
      "anbieter": "Kyma API",
      "roh_id": "glm-5.3",
      "name": "GLM 5.3",
      "entwickler": "zhipu",
      "context": 1310720,
      "in": 1.178,
      "out": 3.702,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "glm-5-1": {
      "anbieter": "Kyma API",
      "roh_id": "glm-5.1",
      "name": "GLM 5.1",
      "entwickler": "zhipu",
      "context": 203000,
      "in": 1.89,
      "out": 5.94,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "glm-4-5-air": {
      "anbieter": "Kyma API",
      "roh_id": "glm-4.5-air",
      "name": "GLM 4.5 Air",
      "entwickler": "zhipu",
      "context": 131072,
      "in": 0.1797,
      "out": 1.175,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "glm-4-7-flash": {
      "anbieter": "Kyma API",
      "roh_id": "glm-4.7-flash",
      "name": "GLM 4.7 Flash",
      "entwickler": "zhipu",
      "context": 203000,
      "in": 0.081,
      "out": 0.54,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "glm-5-3-flash": {
      "anbieter": "Kyma API",
      "roh_id": "glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "entwickler": "zhipu",
      "context": 1310720,
      "in": 0.172,
      "out": 0.5733,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "grok-4-3": {
      "anbieter": "Kyma API",
      "roh_id": "grok-4.3",
      "name": "Grok 4.3",
      "entwickler": "xAI",
      "context": 1000000,
      "in": 1.92,
      "out": 3.838,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "grok-build": {
      "anbieter": "Kyma API",
      "roh_id": "grok-build",
      "name": "Grok Build",
      "entwickler": "xAI",
      "context": 256000,
      "in": 1.389,
      "out": 2.777,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "sonar": {
      "anbieter": "Kyma API",
      "roh_id": "sonar",
      "name": "Sonar",
      "entwickler": "Perplexity",
      "context": 127072,
      "in": 1.35,
      "out": 1.35,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "sonar-pro": {
      "anbieter": "Kyma API",
      "roh_id": "sonar-pro",
      "name": "Sonar Pro",
      "entwickler": "Perplexity",
      "context": 200000,
      "in": 4.05,
      "out": 20.25,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "jev": {
      "anbieter": "Kyma API",
      "roh_id": "jev",
      "name": "Jev 1.13",
      "entwickler": "typesafe",
      "context": 32000,
      "in": 0.0567,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "embeddinggemma-300m": {
      "anbieter": "Kyma API",
      "roh_id": "embeddinggemma-300m",
      "name": "EmbeddingGemma 300M",
      "entwickler": "Google",
      "context": 2048,
      "in": 0.0027,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "qwen3-embedding-8b": {
      "anbieter": "Kyma API",
      "roh_id": "qwen3-embedding-8b",
      "name": "Qwen3 Embedding 8B",
      "entwickler": "alibaba",
      "context": 32768,
      "in": 0.0135,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "bge-m3": {
      "anbieter": "Kyma API",
      "roh_id": "bge-m3",
      "name": "BGE-M3",
      "entwickler": "baai",
      "context": 8192,
      "in": 0.0135,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "qwen3-embedding-0-6b": {
      "anbieter": "Kyma API",
      "roh_id": "qwen3-embedding-0.6b",
      "name": "Qwen3 Embedding 0.6B",
      "entwickler": "alibaba",
      "context": 32768,
      "in": 0.0135,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "qwen3-embedding-4b": {
      "anbieter": "Kyma API",
      "roh_id": "qwen3-embedding-4b",
      "name": "Qwen3 Embedding 4B",
      "entwickler": "alibaba",
      "context": 32768,
      "in": 0.027,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "bge-large-en": {
      "anbieter": "Kyma API",
      "roh_id": "bge-large-en",
      "name": "BGE Large EN v1.5",
      "entwickler": "baai",
      "context": 512,
      "in": 0.0135,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "bge-base-en": {
      "anbieter": "Kyma API",
      "roh_id": "bge-base-en",
      "name": "BGE Base EN v1.5",
      "entwickler": "baai",
      "context": 512,
      "in": 0.0067,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "multilingual-e5-large": {
      "anbieter": "Kyma API",
      "roh_id": "multilingual-e5-large",
      "name": "Multilingual E5 Large",
      "entwickler": "Microsoft",
      "context": 512,
      "in": 0.0135,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "all-minilm-l12": {
      "anbieter": "Kyma API",
      "roh_id": "all-minilm-l12",
      "name": "all-MiniLM-L12-v2",
      "entwickler": "sentence-transformers",
      "context": 512,
      "in": 0.0067,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "all-minilm-l6": {
      "anbieter": "Kyma API",
      "roh_id": "all-minilm-l6",
      "name": "all-MiniLM-L6-v2",
      "entwickler": "sentence-transformers",
      "context": 512,
      "in": 0.0067,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "gte-base": {
      "anbieter": "Kyma API",
      "roh_id": "gte-base",
      "name": "GTE Base",
      "entwickler": "alibaba",
      "context": 512,
      "in": 0.0067,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    },
    "qwen3-reranker-8b": {
      "anbieter": "Kyma API",
      "roh_id": "qwen3-reranker-8b",
      "name": "Qwen3 Reranker 8B",
      "entwickler": "alibaba",
      "context": 40960,
      "in": 0.135,
      "out": null,
      "typ": [
        "text"
      ],
      "url": "https://kymaapi.com"
    }
  },
  "martllm": {
    "aion-2-0": {
      "anbieter": "MartLLM",
      "roh_id": "aion-labs/aion-2.0",
      "name": "Aion 2.0",
      "entwickler": "Aion Labs",
      "context": 128000,
      "in": 0.6552,
      "out": 1.3104,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.69
    },
    "aion-3-0": {
      "anbieter": "MartLLM",
      "roh_id": "aion-labs/aion-3-0",
      "name": "Aion 3.0",
      "entwickler": "Aion Labs",
      "context": 128000,
      "in": 1.1456,
      "out": 2.2912,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.1248
    },
    "aion-3-0-mini": {
      "anbieter": "MartLLM",
      "roh_id": "aion-labs/aion-3-0-mini",
      "name": "Aion 3.0 Mini",
      "entwickler": "Aion Labs",
      "context": 128000,
      "in": 0.2901,
      "out": 0.5801,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.2625
    },
    "aion-3-5": {
      "anbieter": "MartLLM",
      "roh_id": "aion-labs/aion-3-5",
      "name": "Aion 3.5",
      "entwickler": "Aion Labs",
      "context": 262144,
      "in": 1.2431,
      "out": 2.4863,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.125
    },
    "aion-3-5-mini": {
      "anbieter": "MartLLM",
      "roh_id": "aion-labs/aion-3-5-mini",
      "name": "Aion 3.5 Mini",
      "entwickler": "Aion Labs",
      "context": 262144,
      "in": 0.2901,
      "out": 0.5801,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.2625
    },
    "ergo-1-0": {
      "anbieter": "MartLLM",
      "roh_id": "amazon/ergo-1.0",
      "name": "Ergo 1.0",
      "entwickler": "Amazon",
      "context": 1048576,
      "in": 0.52,
      "out": 1.56,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.591
    },
    "nova-2-lite": {
      "anbieter": "MartLLM",
      "roh_id": "amazon/nova-2-lite",
      "name": "Nova 2 Lite",
      "entwickler": "Amazon",
      "context": 1000000,
      "in": 0.33,
      "out": 2.75,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.1444
    },
    "nova-lite-v1": {
      "anbieter": "MartLLM",
      "roh_id": "amazon/nova-lite-v1",
      "name": "Nova Lite 1.0",
      "entwickler": "Amazon",
      "context": 300000,
      "in": 0.06,
      "out": 0.24,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0262
    },
    "nova-micro": {
      "anbieter": "MartLLM",
      "roh_id": "amazon/nova-micro",
      "name": "Nova Micro",
      "entwickler": "Amazon",
      "context": 128000,
      "in": 0.035,
      "out": 0.14,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0153
    },
    "nova-pro": {
      "anbieter": "MartLLM",
      "roh_id": "amazon/nova-pro",
      "name": "Nova Pro",
      "entwickler": "Amazon",
      "context": 300000,
      "in": 0.8,
      "out": 3.2,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.35
    },
    "seed-2-1-turbo": {
      "anbieter": "MartLLM",
      "roh_id": "bytedance/seed-2-1-turbo",
      "name": "Seed 2.1 Turbo",
      "entwickler": "ByteDance Seed",
      "context": 256000,
      "in": 0.312,
      "out": 1.56,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.2997
    },
    "ui-tars-1-5-7b": {
      "anbieter": "MartLLM",
      "roh_id": "bytedance/ui-tars-1.5-7b",
      "name": "UI-TARS 7B",
      "entwickler": "ByteDance Seed",
      "context": 128000,
      "in": 0.0425,
      "out": 0.085,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0875
    },
    "apex": {
      "anbieter": "MartLLM",
      "roh_id": "callstack/apex",
      "name": "Apex",
      "entwickler": "Callstack",
      "context": 262144,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-14",
      "vorher": 0.2188
    },
    "command-a": {
      "anbieter": "MartLLM",
      "roh_id": "cohere/command-a",
      "name": "Command A",
      "entwickler": "Cohere",
      "context": 256000,
      "in": 1.0625,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "command-a-plus": {
      "anbieter": "MartLLM",
      "roh_id": "cohere/command-a-plus",
      "name": "Command A+",
      "entwickler": "Cohere",
      "context": 192000,
      "in": 0.156,
      "out": 0.78,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.2587
    },
    "command-r-08-2024": {
      "anbieter": "MartLLM",
      "roh_id": "cohere/command-r-08-2024",
      "name": "Command R (08-2024)",
      "entwickler": "Cohere",
      "context": 128000,
      "in": 0.0638,
      "out": 0.255,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.1313
    },
    "command-r-plus-08-2024": {
      "anbieter": "MartLLM",
      "roh_id": "cohere/command-r-plus-08-2024",
      "name": "Command R+ (08-2024)",
      "entwickler": "Cohere",
      "context": 128000,
      "in": 1.0625,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "command-r7b-12-2024": {
      "anbieter": "MartLLM",
      "roh_id": "cohere/command-r7b-12-2024",
      "name": "Command R7B (12-2024)",
      "entwickler": "Cohere",
      "context": 128000,
      "in": 0.0159,
      "out": 0.0638,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0328
    },
    "deepseek-chat": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-chat",
      "name": "DeepSeek V3",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.136,
      "out": 0.3782,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.28
    },
    "deepseek-chat-v3-0324": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-chat-v3-0324",
      "name": "DeepSeek V3 0324",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.2848,
      "out": 0.7475,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "deepseek-r1": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-r1",
      "name": "DeepSeek R1",
      "entwickler": "DeepSeek",
      "context": 160000,
      "in": 0.504,
      "out": 2.016,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.4234
    },
    "deepseek-r1-0528": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-r1-0528",
      "name": "R1 0528",
      "entwickler": "DeepSeek",
      "context": 163840,
      "in": 0.2125,
      "out": 0.9137,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "deepseek-v3-1": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v3.1",
      "name": "DeepSeek V3.1",
      "entwickler": "DeepSeek",
      "context": 128000,
      "in": 0.0165,
      "out": 0.0617,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0163
    },
    "deepseek-v3-2": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "entwickler": "DeepSeek",
      "context": 160000,
      "in": 0.0166,
      "out": 0.0242,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0325
    },
    "deepseek-v4-flash": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.0051,
      "out": 0.0105,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0049
    },
    "deepseek-v4-flash-0731": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.0086,
      "out": 0.0172,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0091
    },
    "deepseek-v4-flash-0731-fast": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4-flash-0731-fast",
      "name": "DeepSeek V4 Flash 0731 Fast",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.2184,
      "out": 0.4368,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.21
    },
    "deepseek-v4-flash-vision-exp": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4-flash-vision-exp",
      "name": "DeepSeek V4 Flash Vision Exp",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.1065,
      "out": 0.3195,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.186
    },
    "deepseek-v4-pro": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.053,
      "out": 0.1059,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0199
    },
    "deepseek-v4-pro-0813": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.2535,
      "out": 0.7722,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0825
    },
    "deepseek-v4-1-flash": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.0047,
      "out": 0.0169,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0043
    },
    "deepseek-v4-1-flash-1017": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.0039,
      "out": 0.0156,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0038
    },
    "deepseek-v4-1-flash-1017-fast": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4.1-flash-1017-fast",
      "name": "DeepSeek V4.1 Flash 1017 Fast",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.6,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-14",
      "vorher": 0.4451
    },
    "deepseek-v4-1-flash-1017-ultrafast": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4.1-flash-1017-ultrafast",
      "name": "DeepSeek V4.1 Flash 1017 Ultrafast",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.9843,
      "out": 3.9372,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-07",
      "vorher": 0.525
    },
    "deepseek-v4-1-flash-1214": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4.1-flash-1214",
      "name": "DeepSeek V4.1 Flash 1214",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.0195,
      "out": 0.078,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-15",
      "vorher": 0.015
    },
    "deepseek-v4-1-flash-1214-fast": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4.1-flash-1214-fast",
      "name": "DeepSeek V4.1 Flash 1214 Fast",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.5,
      "out": 2.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.2188
    },
    "deepseek-v4-1-flash-1214-unrestricted": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4.1-flash-1214-unrestricted",
      "name": "DeepSeek V4.1 Flash 1214 Unrestricted",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.0483,
      "out": 0.193,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23",
      "vorher": 0.0441
    },
    "deepseek-v4-1-flash-fast": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/deepseek-v4.1-flash-fast",
      "name": "DeepSeek V4.1 Flash Fast",
      "entwickler": "DeepSeek",
      "context": 1048576,
      "in": 0.6,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-14",
      "vorher": 0.2625
    },
    "e2ee-deepseek-v4-1-flash-1017": {
      "anbieter": "MartLLM",
      "roh_id": "deepseek/e2ee-deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017 E2EE",
      "entwickler": "DeepSeek",
      "context": 1000000,
      "in": 0.2175,
      "out": 0.87,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-07",
      "vorher": 0.2213
    },
    "glimpse": {
      "anbieter": "MartLLM",
      "roh_id": "elorian/glimpse",
      "name": "Glimpse",
      "entwickler": "Elorian",
      "context": 262144,
      "in": 0.5382,
      "out": 2.691,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.5175
    },
    "ember-1": {
      "anbieter": "MartLLM",
      "roh_id": "fireworks/ember-1",
      "name": "Ember-1",
      "entwickler": "Fireworks",
      "context": 1048576,
      "in": 0.9749,
      "out": 4.8745,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.9372
    },
    "gemini-2-5-flash": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-2.5-flash",
      "name": "Gemini 2.5 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.3,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.4096
    },
    "gemini-2-5-flash-lite": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-2.5-flash-lite",
      "name": "Gemini 2.5 Flash Lite",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0863
    },
    "gemini-2-5-pro": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-2.5-pro",
      "name": "Gemini 2.5 Pro",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.9375
    },
    "gemini-3-6-flash": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3-6-flash",
      "name": "Gemini 3.6 Flash",
      "entwickler": "Google",
      "context": 1000000,
      "in": 0.0097,
      "out": 0.0585,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0093
    },
    "gemini-3-flash": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3-flash",
      "name": "Gemini 3 Flash",
      "entwickler": "Google",
      "context": 1000000,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.3844
    },
    "gemini-3-flash-preview": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3-flash-preview",
      "name": "Gemini 3 Flash Preview",
      "entwickler": "Google",
      "context": 256000,
      "in": 0.0096,
      "out": 0.0577,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0031
    },
    "gemini-3-flash-preview-nothinking": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3-flash-preview-nothinking",
      "name": "Gemini 3 Flash Preview No Thinking",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.45,
      "out": 2.7,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.3783
    },
    "gemini-3-flash-thinking": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3-flash-thinking",
      "name": "Gemini 3 Flash Thinking",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.45,
      "out": 2.7,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "gemini-3-pro-image-preview": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3-pro-image-preview",
      "name": "Nano Banana Pro (Gemini 3 Pro Image Preview)",
      "entwickler": "Google",
      "context": 65536,
      "in": 2.0,
      "out": 12.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-28"
    },
    "gemini-3-pro-preview": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3-pro-preview",
      "name": "Gemini 3 Pro Preview",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.8,
      "out": 10.8,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.512
    },
    "gemini-3-pro-preview-thinking": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3-pro-preview-thinking",
      "name": "Gemini 3 Pro Preview Thinking",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.8,
      "out": 10.8,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "gemini-3-1-flash-image-preview": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3.1-flash-image-preview",
      "name": "Nano Banana 2 (Gemini 3.1 Flash Image Preview)",
      "entwickler": "Google",
      "context": 65536,
      "in": 0.5,
      "out": 3.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.375
    },
    "gemini-3-1-flash-lite": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3.1-flash-lite",
      "name": "Gemini 3.1 Flash Lite",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.0015,
      "out": 0.0088,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0014
    },
    "gemini-3-1-flash-lite-image": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3.1-flash-lite-image",
      "name": "Gemini 3.1 Flash Lite Image (Nano Banana 2 Lite)",
      "entwickler": "Google",
      "context": 65536,
      "in": 0.25,
      "out": 1.5,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.1875
    },
    "gemini-3-1-flash-lite-preview": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3.1-flash-lite-preview",
      "name": "Gemini 3.1 Flash Lite Preview",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.225,
      "out": 1.35,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.2134
    },
    "gemini-3-1-pro": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3.1-pro",
      "name": "Gemini 3.1 Pro",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.2854,
      "out": 1.7126,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.2744
    },
    "gemini-3-1-pro-preview": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3.1-pro-preview",
      "name": "Gemini 3.1 Pro Preview",
      "entwickler": "Google",
      "context": 1000000,
      "in": 0.851,
      "out": 5.1059,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.025
    },
    "gemini-3-1-pro-preview-thinking": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3.1-pro-preview-thinking",
      "name": "Gemini 3.1 Pro Preview Thinking",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.8,
      "out": 10.8,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "gemini-3-5-flash": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3.5-flash",
      "name": "Gemini 3.5 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 1.2924,
      "out": 7.8796,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.3104
    },
    "gemini-3-5-flash-lite": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3.5-flash-lite",
      "name": "Gemini 3.5 Flash Lite",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.267,
      "out": 2.2247,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.265
    },
    "gemini-3-7-flash": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3.7-flash",
      "name": "Gemini 3.7 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.6733,
      "out": 3.3663,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.6726
    },
    "gemini-3-8-flash": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-3.8-flash",
      "name": "Gemini 3.8 Flash",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.0717,
      "out": 0.3583,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0094
    },
    "gemini-4-argon": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-4-argon",
      "name": "Gemini 4 Argon",
      "entwickler": "Google",
      "context": 1048576,
      "in": 2.2425,
      "out": 11.2125,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 2.9688
    },
    "gemini-4-carbon": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-4-carbon",
      "name": "Gemini 4 Carbon",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.728,
      "out": 3.64,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.65
    },
    "gemini-4-hydrogen": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-4-hydrogen",
      "name": "Gemini 4 Hydrogen",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.032,
      "out": 0.1599,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0274
    },
    "gemini-4-neon": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-4-neon",
      "name": "Gemini 4 Neon",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.858,
      "out": 4.29,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.7875
    },
    "gemini-4-neon-fast": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-4-neon-fast",
      "name": "Gemini 4 Neon (Fast)",
      "entwickler": "Google",
      "context": 1000000,
      "in": 6.0,
      "out": 30.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-14",
      "vorher": 4.05
    },
    "gemini-helium": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-helium",
      "name": "Gemini Helium",
      "entwickler": "Google",
      "context": 1048576,
      "in": 0.084,
      "out": 0.4202,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-20",
      "vorher": 0.1661
    },
    "gemini-nano-banana-2-1": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-nano-banana-2.1",
      "name": "Gemini Nano Banana 2.1",
      "entwickler": "Google",
      "context": 131072,
      "in": 1.5,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-28"
    },
    "gemini-omni-1-2-flash": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-omni-1.2-flash",
      "name": "Gemini Omni 1.2 Flash",
      "entwickler": "Google",
      "context": 131072,
      "in": 1.5,
      "out": 9.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.6562
    },
    "gemini-omni-flash-preview": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemini-omni-flash-preview",
      "name": "Gemini Omni Flash Preview",
      "entwickler": "Google",
      "context": 1000000,
      "in": 1.5,
      "out": 9.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.6562
    },
    "gemma-3-12b-it": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemma-3-12b-it",
      "name": "Gemma 3 12B IT",
      "entwickler": "Google",
      "context": 128000,
      "in": 0.004,
      "out": 0.0121,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0007
    },
    "gemma-3-27b-it": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemma-3-27b-it",
      "name": "Gemma 3 27B",
      "entwickler": "Google",
      "context": 40000,
      "in": 0.0052,
      "out": 0.013,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0009
    },
    "gemma-3-4b-it": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemma-3-4b-it",
      "name": "Gemma 3 4B IT",
      "entwickler": "Google",
      "context": 128000,
      "in": 0.0005,
      "out": 0.0011,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0028
    },
    "gemma-4-26b-a4b-it": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B IT",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.004,
      "out": 0.0145,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0005
    },
    "gemma-4-31b": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemma-4-31b",
      "name": "Gemma 4 31B",
      "entwickler": "Google",
      "context": 256000,
      "in": 0.0077,
      "out": 0.0217,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0075
    },
    "gemma-4-31b-it": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B IT",
      "entwickler": "Google",
      "context": 262144,
      "in": 0.0074,
      "out": 0.021,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0006
    },
    "gemma-4-e2b": {
      "anbieter": "MartLLM",
      "roh_id": "google/gemma-4-e2b",
      "name": "Gemma 4 E2B",
      "entwickler": "Google",
      "context": 128000,
      "in": 0.0026,
      "out": 0.0052,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0025
    },
    "mythomax-l2-13b": {
      "anbieter": "MartLLM",
      "roh_id": "gryphe/mythomax-l2-13b",
      "name": "MythoMax 13B",
      "entwickler": "Gryphe",
      "context": 8192,
      "in": 0.034,
      "out": 0.0467,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.07
    },
    "granite-4-2-8b": {
      "anbieter": "MartLLM",
      "roh_id": "ibm-granite/granite-4.2-8b",
      "name": "Granite 4.2 8B",
      "entwickler": "Ibm Granite",
      "context": 131072,
      "in": 0.0255,
      "out": 0.0638,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0525
    },
    "ling-3-0-flash": {
      "anbieter": "MartLLM",
      "roh_id": "inclusionai/ling-3.0-flash",
      "name": "Ling 3.0 Flash",
      "entwickler": "inclusionAI",
      "context": 256000,
      "in": 0.021,
      "out": 0.063,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0092
    },
    "ling-3-0-flash-fin": {
      "anbieter": "MartLLM",
      "roh_id": "inclusionai/ling-3.0-flash-fin",
      "name": "Ling 3.0 Flash Fin",
      "entwickler": "inclusionAI",
      "context": 256000,
      "in": 0.075,
      "out": 0.22,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0328
    },
    "ling-3-0-flash-sante": {
      "anbieter": "MartLLM",
      "roh_id": "inclusionai/ling-3.0-flash-sante",
      "name": "Ling 3.0 Flash Sante",
      "entwickler": "inclusionAI",
      "context": 256000,
      "in": 0.075,
      "out": 0.22,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0328
    },
    "ling-3-0-flash-vl": {
      "anbieter": "MartLLM",
      "roh_id": "inclusionai/ling-3.0-flash-vl",
      "name": "Ling 3.0 Flash VL",
      "entwickler": "inclusionAI",
      "context": 256000,
      "in": 0.075,
      "out": 0.22,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0563
    },
    "ling-3-1-flash": {
      "anbieter": "MartLLM",
      "roh_id": "inclusionai/ling-3.1-flash",
      "name": "Ling 3.1 Flash",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.0493,
      "out": 0.148,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0443
    },
    "ling-3-1-flash-1019": {
      "anbieter": "MartLLM",
      "roh_id": "inclusionai/ling-3.1-flash-1019",
      "name": "Ling 3.1 Flash 1019",
      "entwickler": "inclusionAI",
      "context": 1000000,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.1313
    },
    "ling-3-2-air": {
      "anbieter": "MartLLM",
      "roh_id": "inclusionai/ling-3.2-air",
      "name": "Ling 3.2 Air",
      "entwickler": "inclusionAI",
      "context": 262144,
      "in": 0.2125,
      "out": 0.425,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "ling-3-2-flash": {
      "anbieter": "MartLLM",
      "roh_id": "inclusionai/ling-3.2-flash",
      "name": "Ling 3.2 Flash",
      "entwickler": "inclusionAI",
      "context": 1048576,
      "in": 0.1275,
      "out": 0.3825,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "lingsante-3-1-air-vl": {
      "anbieter": "MartLLM",
      "roh_id": "inclusionai/lingsante-3.1-air-vl",
      "name": "LingSante 3.1 Air VL",
      "entwickler": "inclusionAI",
      "context": 131072,
      "in": 0.051,
      "out": 0.153,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.105
    },
    "schematron-v2-small": {
      "anbieter": "MartLLM",
      "roh_id": "inference-net/schematron-v2-small",
      "name": "Schematron V2 Small",
      "entwickler": "Inference.net",
      "context": 128000,
      "in": 0.0213,
      "out": 0.0978,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0437
    },
    "schematron-v2-turbo": {
      "anbieter": "MartLLM",
      "roh_id": "inference-net/schematron-v2-turbo",
      "name": "Schematron V2 Turbo",
      "entwickler": "Inference.net",
      "context": 128000,
      "in": 0.0127,
      "out": 0.0638,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0262
    },
    "interfaze-beta": {
      "anbieter": "MartLLM",
      "roh_id": "interfaze/interfaze-beta",
      "name": "Interfaze Beta",
      "entwickler": "Interfaze",
      "context": 1000000,
      "in": 1.5,
      "out": 3.5,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.6562
    },
    "midm-k-3-0-pro": {
      "anbieter": "MartLLM",
      "roh_id": "kt/midm-k-3.0-pro",
      "name": "Mi:dm K 3.0 Pro",
      "entwickler": "Kt",
      "context": 261795,
      "in": 0.085,
      "out": 0.34,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.175
    },
    "lfm-2-5-24b-a2b": {
      "anbieter": "MartLLM",
      "roh_id": "liquid/lfm-2.5-24b-a2b",
      "name": "LFM2.5-24B-A2B",
      "entwickler": "LiquidAI",
      "context": 128000,
      "in": 0.041,
      "out": 0.5733,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0431
    },
    "longcat-2-5": {
      "anbieter": "MartLLM",
      "roh_id": "meituan/longcat-2.5",
      "name": "LongCat 2.5",
      "entwickler": "Meituan",
      "context": 1048576,
      "in": 0.2535,
      "out": 1.014,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-08",
      "vorher": 0.2437
    },
    "llama-3-1-70b": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/llama-3.1-70b",
      "name": "Llama 3.1 70B Instruct",
      "entwickler": "Meta",
      "context": 128000,
      "in": 0.72,
      "out": 0.72,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.315
    },
    "llama-3-1-8b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/llama-3.1-8b-instruct",
      "name": "Llama 3.1 8B Instruct",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.0085,
      "out": 0.017,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0213
    },
    "llama-3-2-3b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/llama-3.2-3b-instruct",
      "name": "Llama 3.2 3B",
      "entwickler": "Meta",
      "context": 128000,
      "in": 0.026,
      "out": 0.1716,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.025
    },
    "llama-3-3-70b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/llama-3.3-70b-instruct",
      "name": "Llama 3.3 70B Instruct",
      "entwickler": "llama",
      "context": 128000,
      "in": 0.0191,
      "out": 0.0612,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0184
    },
    "llama-4-maverick": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/llama-4-maverick",
      "name": "Llama 4 Maverick",
      "entwickler": "llama",
      "context": 1048576,
      "in": 0.1487,
      "out": 0.425,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23",
      "vorher": 0.105
    },
    "llama-4-scout": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/llama-4-scout",
      "name": "Llama 4 Scout",
      "entwickler": "llama",
      "context": 327680,
      "in": 0.0425,
      "out": 0.1275,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "llama-guard-4-12b": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/llama-guard-4-12b",
      "name": "Llama Guard 4 12B",
      "entwickler": "Meta",
      "context": 163840,
      "in": 0.0765,
      "out": 0.0765,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "muse-ember": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/muse-ember",
      "name": "Muse Ember",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.0819,
      "out": 0.4095,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0862
    },
    "muse-ember-1-1": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/muse-ember-1.1",
      "name": "Muse Ember 1.1",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.0637,
      "out": 0.3185,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-18",
      "vorher": 0.0612
    },
    "muse-glimmer-1-5": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/muse-glimmer-1.5",
      "name": "Muse Glimmer 1.5",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.156,
      "out": 0.624,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-20",
      "vorher": 0.2587
    },
    "muse-glimmer-30b": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/muse-glimmer-30b",
      "name": "Muse Glimmer 30B",
      "entwickler": "Meta",
      "context": 131072,
      "in": 0.0455,
      "out": 0.195,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0437
    },
    "muse-spark-1-1": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/muse-spark-1.1",
      "name": "Muse Spark 1.1",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.78,
      "out": 2.652,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.7344
    },
    "muse-spark-1-2": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/muse-spark-1.2",
      "name": "Muse Spark 1.2",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.78,
      "out": 2.652,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.7344
    },
    "muse-spark-1-3": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/muse-spark-1.3",
      "name": "Muse Spark 1.3",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.7792,
      "out": 2.6492,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.7344
    },
    "muse-spark-open": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/muse-spark-open",
      "name": "Muse Spark Open",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 0.406,
      "out": 1.3806,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.3904
    },
    "muse-wonder": {
      "anbieter": "MartLLM",
      "roh_id": "meta-llama/muse-wonder",
      "name": "Muse Wonder",
      "entwickler": "Meta",
      "context": 1048576,
      "in": 2.496,
      "out": 12.48,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 2.35
    },
    "phi-4": {
      "anbieter": "MartLLM",
      "roh_id": "microsoft/phi-4",
      "name": "Phi 4",
      "entwickler": "Microsoft",
      "context": 16384,
      "in": 0.0297,
      "out": 0.0595,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0612
    },
    "minimax-m2": {
      "anbieter": "MartLLM",
      "roh_id": "minimax/minimax-m2",
      "name": "MiniMax M2",
      "entwickler": "MiniMax",
      "context": 1000000,
      "in": 0.0035,
      "out": 0.014,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0187
    },
    "minimax-m2-1": {
      "anbieter": "MartLLM",
      "roh_id": "minimax/minimax-m2.1",
      "name": "MiniMax M2.1",
      "entwickler": "MiniMax",
      "context": 198000,
      "in": 0.0034,
      "out": 0.0111,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0033
    },
    "minimax-m2-5": {
      "anbieter": "MartLLM",
      "roh_id": "minimax/minimax-m2.5",
      "name": "MiniMax M2.5",
      "entwickler": "MiniMax",
      "context": 198000,
      "in": 0.0035,
      "out": 0.0139,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0034
    },
    "minimax-m2-7": {
      "anbieter": "MartLLM",
      "roh_id": "minimax/minimax-m2.7",
      "name": "MiniMax M2.7",
      "entwickler": "MiniMax",
      "context": 198000,
      "in": 0.312,
      "out": 0.936,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.3675
    },
    "minimax-m3": {
      "anbieter": "MartLLM",
      "roh_id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "entwickler": "MiniMax",
      "context": 200000,
      "in": 0.0975,
      "out": 0.3902,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0906
    },
    "minimax-m3-1-flash": {
      "anbieter": "MartLLM",
      "roh_id": "minimax/minimax-m3-1-flash",
      "name": "MiniMax M3.1 Flash",
      "entwickler": "MiniMax",
      "context": 1000000,
      "in": 0.078,
      "out": 0.312,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0469
    },
    "minimax-m3-preview": {
      "anbieter": "MartLLM",
      "roh_id": "minimax/minimax-m3-preview",
      "name": "MiniMax M3 Preview",
      "entwickler": "MiniMax",
      "context": 524288,
      "in": 0.1872,
      "out": 0.7488,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.18
    },
    "minimax-m4": {
      "anbieter": "MartLLM",
      "roh_id": "minimax/minimax-m4",
      "name": "MiniMax M4",
      "entwickler": "MiniMax",
      "context": 1000000,
      "in": 0.3536,
      "out": 1.3702,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.25
    },
    "codestral": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/codestral",
      "name": "Mistral Codestral",
      "entwickler": "Mistral AI",
      "context": 128000,
      "in": 0.3,
      "out": 0.9,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.1313
    },
    "codestral-2508": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/codestral-2508",
      "name": "Codestral 2508",
      "entwickler": "Mistral AI",
      "context": 256000,
      "in": 0.1275,
      "out": 0.3825,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "devstral-2-123b": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/devstral-2-123b",
      "name": "Devstral 2 123B",
      "entwickler": "Mistral AI",
      "context": 256000,
      "in": 0.0259,
      "out": 0.1295,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0045
    },
    "magistral-small-2509": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/magistral-small-2509",
      "name": "Magistral Small 2509",
      "entwickler": "Mistral AI",
      "context": 128000,
      "in": 0.0065,
      "out": 0.0195,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0312
    },
    "ministral-14b": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/ministral-14b",
      "name": "Ministral 14B",
      "entwickler": "Mistral AI",
      "context": 262144,
      "in": 0.2,
      "out": 0.2,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0875
    },
    "ministral-14b-2512": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/ministral-14b-2512",
      "name": "Ministral 3 14B 2512",
      "entwickler": "Mistral AI",
      "context": 262144,
      "in": 0.085,
      "out": 0.085,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "ministral-3-14b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/ministral-3-14b-instruct",
      "name": "Ministral 14B 3.0",
      "entwickler": "Mistral AI",
      "context": 128000,
      "in": 0.0129,
      "out": 0.0129,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.005
    },
    "ministral-3-3b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/ministral-3-3b-instruct",
      "name": "Ministral 3B",
      "entwickler": "Mistral AI",
      "context": 128000,
      "in": 0.0065,
      "out": 0.0065,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0025
    },
    "ministral-3-8b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/ministral-3-8b-instruct",
      "name": "Ministral 3 8B",
      "entwickler": "Mistral AI",
      "context": 128000,
      "in": 0.0078,
      "out": 0.0078,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0037
    },
    "ministral-3b-2512": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/ministral-3b-2512",
      "name": "Ministral 3 3B 2512",
      "entwickler": "Mistral AI",
      "context": 131072,
      "in": 0.0425,
      "out": 0.0425,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0875
    },
    "ministral-8b": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/ministral-8b",
      "name": "Ministral 8B",
      "entwickler": "Mistral AI",
      "context": 262144,
      "in": 0.15,
      "out": 0.15,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0656
    },
    "ministral-8b-2512": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/ministral-8b-2512",
      "name": "Ministral 3 8B 2512",
      "entwickler": "Mistral AI",
      "context": 262144,
      "in": 0.0638,
      "out": 0.0638,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "mistral-5-flash": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/mistral-5-flash",
      "name": "Mistral 5 Flash",
      "entwickler": "Mistral AI",
      "context": 1048576,
      "in": 0.0226,
      "out": 0.0646,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-20",
      "vorher": 0.0206
    },
    "mistral-5-nano": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/mistral-5-nano",
      "name": "Mistral 5 Nano",
      "entwickler": "Mistral AI",
      "context": 1048576,
      "in": 0.01,
      "out": 0.0285,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-19",
      "vorher": 0.0208
    },
    "mistral-large-2512": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/mistral-large-2512",
      "name": "Mistral Large 3 2512",
      "entwickler": "Mistral AI",
      "context": 262144,
      "in": 0.2125,
      "out": 0.6375,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "mistral-large-3": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/mistral-large-3",
      "name": "Mistral Large 3",
      "entwickler": "Mistral AI",
      "context": 256000,
      "in": 0.0317,
      "out": 0.095,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0312
    },
    "mistral-large-4": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/mistral-large-4",
      "name": "Mistral Large 4",
      "entwickler": "Mistral AI",
      "context": 1048576,
      "in": 0.7,
      "out": 2.1,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.3063
    },
    "mistral-large-4-0": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/mistral-large-4-0",
      "name": "Mistral: Mistral Large 4",
      "entwickler": "Mistral",
      "context": 524288,
      "in": 0.2537,
      "out": 0.7611,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.5
    },
    "mistral-medium-3-5": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/mistral-medium-3.5",
      "name": "Mistral Medium Latest",
      "entwickler": "Mistral AI",
      "context": 262144,
      "in": 0.6375,
      "out": 3.1875,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "mistral-nemo": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/mistral-nemo",
      "name": "Mistral Nemo 12B",
      "entwickler": "Mistral AI",
      "context": 131072,
      "in": 0.0123,
      "out": 0.0127,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0254
    },
    "mistral-small": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/mistral-small",
      "name": "Mistral Small",
      "entwickler": "Mistral",
      "context": 262144,
      "in": 0.15,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0656
    },
    "mistral-small-24b-instruct-2501": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/mistral-small-24b-instruct-2501",
      "name": "Mistral Small 3",
      "entwickler": "Mistral AI",
      "context": 32768,
      "in": 0.0213,
      "out": 0.034,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0437
    },
    "mistral-small-3-1-24b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/mistral-small-3.1-24b-instruct",
      "name": "Mistral Small 3.1 24B",
      "entwickler": "Mistral AI",
      "context": 128000,
      "in": 0.1492,
      "out": 0.2359,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "mistral-small-3-2-24b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/mistral-small-3.2-24b-instruct",
      "name": "Mistral Small 3.2 24B Instruct",
      "entwickler": "Mistral AI",
      "context": 256000,
      "in": 0.039,
      "out": 0.104,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0375
    },
    "mistral-small-4": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/mistral-small-4",
      "name": "Mistral Small 4",
      "entwickler": "Mistral AI",
      "context": 256000,
      "in": 0.0488,
      "out": 0.195,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0469
    },
    "pixtral-large-2502": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/pixtral-large-2502",
      "name": "Pixtral Large 2502",
      "entwickler": "Mistral",
      "context": 128000,
      "in": 1.638,
      "out": 4.914,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.725
    },
    "voxtral-mini-3b-2507": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/voxtral-mini-3b-2507",
      "name": "Voxtral Mini 3B 2507",
      "entwickler": "Mistral AI",
      "context": 32000,
      "in": 0.0005,
      "out": 0.0005,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0004
    },
    "voxtral-small-24b-2507": {
      "anbieter": "MartLLM",
      "roh_id": "mistralai/voxtral-small-24b-2507",
      "name": "Voxtral Small 24B 2507",
      "entwickler": "Mistral",
      "context": 32000,
      "in": 0.0012,
      "out": 0.0035,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0011
    },
    "toast-1": {
      "anbieter": "MartLLM",
      "roh_id": "mixedbread/toast-1",
      "name": "Toast 1",
      "entwickler": "Mixedbread",
      "context": 131000,
      "in": 0.3,
      "out": 0.72,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.1313
    },
    "e2ee-kimi-k3-1-pro-p": {
      "anbieter": "MartLLM",
      "roh_id": "moonshotai/e2ee-kimi-k3-1-pro-p",
      "name": "Kimi K3.1 Pro E2EE",
      "entwickler": "Moonshot AI",
      "context": 1000000,
      "in": 1.8125,
      "out": 9.0625,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23",
      "vorher": 1.8438
    },
    "kimi-k2-thinking": {
      "anbieter": "MartLLM",
      "roh_id": "moonshotai/kimi-k2-thinking",
      "name": "Kimi K2 Thinking",
      "entwickler": "kimi",
      "context": 256000,
      "in": 0.0382,
      "out": 0.1593,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0375
    },
    "kimi-k2-5": {
      "anbieter": "MartLLM",
      "roh_id": "moonshotai/kimi-k2.5",
      "name": "Kimi K2.5",
      "entwickler": "Moonshot AI",
      "context": 256000,
      "in": 0.0069,
      "out": 0.0347,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0067
    },
    "kimi-k2-6": {
      "anbieter": "MartLLM",
      "roh_id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "entwickler": "kimi",
      "context": 256000,
      "in": 0.0086,
      "out": 0.0402,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0469
    },
    "kimi-k2-7-code": {
      "anbieter": "MartLLM",
      "roh_id": "moonshotai/kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "entwickler": "Moonshot AI",
      "context": 262144,
      "in": 0.1254,
      "out": 0.5281,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1377
    },
    "kimi-k3": {
      "anbieter": "MartLLM",
      "roh_id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "entwickler": "kimi",
      "context": 1000000,
      "in": 0.4013,
      "out": 2.058,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1654
    },
    "kimi-k3-fast-api": {
      "anbieter": "MartLLM",
      "roh_id": "moonshotai/kimi-k3-fast-api",
      "name": "Kimi K3 Fast",
      "entwickler": "Moonshot AI",
      "context": 1000000,
      "in": 2.808,
      "out": 14.04,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 2.7
    },
    "kimi-k3-1-pro": {
      "anbieter": "MartLLM",
      "roh_id": "moonshotai/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 0.029,
      "out": 0.1377,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0279
    },
    "kimi-k3-1-pro-highspeed": {
      "anbieter": "MartLLM",
      "roh_id": "moonshotai/kimi-k3.1-pro-highspeed",
      "name": "Kimi K3.1 Pro Highspeed",
      "entwickler": "Moonshot AI",
      "context": 1000000,
      "in": 3.6,
      "out": 18.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23",
      "vorher": 3.6875
    },
    "kimi-k3-2-flash": {
      "anbieter": "MartLLM",
      "roh_id": "moonshotai/kimi-k3.2-flash",
      "name": "Kimi K3.2 Flash",
      "entwickler": "Moonshot AI",
      "context": 1048576,
      "in": 0.0702,
      "out": 0.2808,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0575
    },
    "obliteratus-kimi-k3-1-pro": {
      "anbieter": "MartLLM",
      "roh_id": "moonshotai/obliteratus-kimi-k3.1-pro",
      "name": "Obliteratus Kimi K3.1 Pro",
      "entwickler": "Moonshot AI",
      "context": 1000000,
      "in": 1.45,
      "out": 7.25,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23",
      "vorher": 0.7375
    },
    "morph-v3-fast": {
      "anbieter": "MartLLM",
      "roh_id": "morph/morph-v3-fast",
      "name": "Morph V3 Fast",
      "entwickler": "Morph",
      "context": 81920,
      "in": 0.34,
      "out": 0.51,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.7
    },
    "morph-v3-large": {
      "anbieter": "MartLLM",
      "roh_id": "morph/morph-v3-large",
      "name": "Morph V3 Large",
      "entwickler": "Morph",
      "context": 81920,
      "in": 0.3825,
      "out": 0.8075,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "motif-3": {
      "anbieter": "MartLLM",
      "roh_id": "motif-technologies/motif-3",
      "name": "Motif 3",
      "entwickler": "Motif Technologies",
      "context": 262144,
      "in": 0.1275,
      "out": 0.51,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.2625
    },
    "nemotron-3-5-lightning-30b-a3b": {
      "anbieter": "MartLLM",
      "roh_id": "nvidia/nemotron-3-5-lightning-30b-a3b",
      "name": "NVIDIA Nemotron 3.5 Lightning 30B",
      "entwickler": "NVIDIA",
      "context": 1000000,
      "in": 0.0312,
      "out": 0.0998,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0156
    },
    "nemotron-3-5-super-vl-120b-a12b": {
      "anbieter": "MartLLM",
      "roh_id": "nvidia/nemotron-3-5-super-vl-120b-a12b",
      "name": "NVIDIA Nemotron 3.5 Super VL 120B",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.145,
      "out": 0.3625,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23",
      "vorher": 0.1475
    },
    "nemotron-3-nano-30b-a3b": {
      "anbieter": "MartLLM",
      "roh_id": "nvidia/nemotron-3-nano-30b-a3b",
      "name": "NVIDIA Nemotron 3 Nano 30B",
      "entwickler": "NVIDIA",
      "context": 128000,
      "in": 0.0039,
      "out": 0.0156,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0007
    },
    "nemotron-3-super-120b": {
      "anbieter": "MartLLM",
      "roh_id": "nvidia/nemotron-3-super-120b",
      "name": "NVIDIA Nemotron 3 Super 120B",
      "entwickler": "NVIDIA",
      "context": 256000,
      "in": 0.0049,
      "out": 0.026,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0047
    },
    "nemotron-3-super-120b-a12b": {
      "anbieter": "MartLLM",
      "roh_id": "nvidia/nemotron-3-super-120b-a12b",
      "name": "NVIDIA Nemotron 3 Super 120B A12B",
      "entwickler": "NVIDIA",
      "context": 256000,
      "in": 0.0319,
      "out": 0.17,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "nemotron-3-ultra-550b-a55b": {
      "anbieter": "MartLLM",
      "roh_id": "nvidia/nemotron-3-ultra-550b-a55b",
      "name": "NVIDIA Nemotron 3 Ultra 550B",
      "entwickler": "NVIDIA",
      "context": 1000000,
      "in": 0.3185,
      "out": 1.5925,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1562
    },
    "nemotron-3-5-super-vl": {
      "anbieter": "MartLLM",
      "roh_id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "entwickler": "NVIDIA",
      "context": 262144,
      "in": 0.078,
      "out": 0.26,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.075
    },
    "nemotron-nano-12b-v2": {
      "anbieter": "MartLLM",
      "roh_id": "nvidia/nemotron-nano-12b-v2",
      "name": "NVIDIA Nemotron Nano 12B v2 VL BF16",
      "entwickler": "NVIDIA",
      "context": 128000,
      "in": 0.013,
      "out": 0.039,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0125
    },
    "nemotron-nano-12b-v2-vl": {
      "anbieter": "MartLLM",
      "roh_id": "nvidia/nemotron-nano-12b-v2-vl",
      "name": "Nvidia Nemotron Nano 12B V2 VL",
      "entwickler": "NVIDIA",
      "context": 131072,
      "in": 0.2,
      "out": 0.6,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0875
    },
    "nemotron-nano-9b-v2": {
      "anbieter": "MartLLM",
      "roh_id": "nvidia/nemotron-nano-9b-v2",
      "name": "NVIDIA Nemotron Nano 9B v2",
      "entwickler": "NVIDIA",
      "context": 128000,
      "in": 0.0039,
      "out": 0.0149,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0037
    },
    "gpt-4-1": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-4.1",
      "name": "GPT-4.1",
      "entwickler": "OpenAI",
      "context": 1047576,
      "in": 0.85,
      "out": 3.4,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.75
    },
    "gpt-4-1-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-4.1-fast",
      "name": "GPT-4.1 (Fast)",
      "entwickler": "OpenAI",
      "context": 1047576,
      "in": 3.5,
      "out": 14.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 1.5312
    },
    "gpt-4-1-mini": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-4.1-mini",
      "name": "GPT-4.1 mini",
      "entwickler": "OpenAI",
      "context": 1047576,
      "in": 0.17,
      "out": 0.68,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.35
    },
    "gpt-4-1-mini-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-4.1-mini-fast",
      "name": "GPT-4.1 mini (Fast)",
      "entwickler": "OpenAI",
      "context": 1047576,
      "in": 0.7,
      "out": 2.8,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.3063
    },
    "gpt-4-1-nano": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-4.1-nano",
      "name": "GPT-4.1 nano",
      "entwickler": "OpenAI",
      "context": 1047576,
      "in": 0.0425,
      "out": 0.17,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0875
    },
    "gpt-4o": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-4o",
      "name": "GPT-4o",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 0.0315,
      "out": 0.1261,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0312
    },
    "gpt-4o-2024-05-13": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-4o-2024-05-13",
      "name": "GPT-4o (2024-05-13)",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 2.125,
      "out": 6.375,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-24"
    },
    "gpt-4o-2024-08-06": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-4o-2024-08-06",
      "name": "GPT-4o (2024-08-06)",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 1.0625,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 2.1875
    },
    "gpt-4o-2024-11-20": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-4o-2024-11-20",
      "name": "GPT-4o (2024-11-20)",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 1.8125,
      "out": 7.25,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.8438
    },
    "gpt-4o-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-4o-fast",
      "name": "GPT-4o (Fast)",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 4.25,
      "out": 17.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-14",
      "vorher": 1.8594
    },
    "gpt-4o-mini": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-4o-mini",
      "name": "GPT-4o Mini",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 0.0259,
      "out": 0.1037,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0244
    },
    "gpt-4o-mini-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-4o-mini-fast",
      "name": "GPT-4o mini (Fast)",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 0.25,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.1094
    },
    "gpt-5": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5",
      "name": "GPT-5",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.5312,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.0938
    },
    "gpt-5-codex": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5-codex",
      "name": "GPT-5-Codex",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 1.25,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.5469
    },
    "gpt-5-mini": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5-mini",
      "name": "GPT 5 Mini",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.026,
      "out": 0.2077,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.025
    },
    "gpt-5-nano": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5-nano",
      "name": "GPT 5 Nano",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.05,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0156
    },
    "gpt-5-search-api": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5-search-api",
      "name": "GPT-5 Search API",
      "entwickler": "OpenAI",
      "context": 272000,
      "in": 1.125,
      "out": 9.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "gpt-5-1": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.1",
      "name": "GPT-5.1",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.5312,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "gpt-5-1-codex": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.1-codex",
      "name": "GPT-5.1-Codex",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.5312,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-24"
    },
    "gpt-5-1-codex-max": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.1-codex-max",
      "name": "GPT 5.1 Codex Max",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.5312,
      "out": 4.25,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-24"
    },
    "gpt-5-1-codex-mini": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.1-codex-mini",
      "name": "GPT 5.1 Codex Mini",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.1062,
      "out": 0.85,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-24"
    },
    "gpt-5-1-thinking-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.1-thinking-fast",
      "name": "GPT 5.1 Thinking (Fast)",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 2.5,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 1.0938
    },
    "gpt-5-2": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.2",
      "name": "GPT-5.2",
      "entwickler": "gpt",
      "context": 256000,
      "in": 0.1426,
      "out": 1.1411,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.327
    },
    "gpt-5-2-codex": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.2-codex",
      "name": "GPT-5.2 Codex",
      "entwickler": "OpenAI",
      "context": 256000,
      "in": 1.4332,
      "out": 11.466,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.75
    },
    "gpt-5-2-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.2-fast",
      "name": "GPT-5.2 Fast",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 3.5,
      "out": 28.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 1.5312
    },
    "gpt-5-2-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.2-pro",
      "name": "GPT-5.2 Pro",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 18.9,
      "out": 151.2,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 9.1875
    },
    "gpt-5-3-codex": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.3-codex",
      "name": "GPT-5.3 Codex",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 1.0913,
      "out": 8.7305,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.6291
    },
    "gpt-5-3-codex-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.3-codex-fast",
      "name": "GPT 5.3 Codex (Fast)",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 3.5,
      "out": 28.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 1.5312
    },
    "gpt-5-4": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.4",
      "name": "GPT-5.4",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 0.2581,
      "out": 1.5483,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.25
    },
    "gpt-5-4-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.4-fast",
      "name": "GPT 5.4 (Fast)",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 5.0,
      "out": 30.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 2.1875
    },
    "gpt-5-4-mini": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.4-mini",
      "name": "GPT-5.4 Mini",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.0877,
      "out": 0.5259,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0844
    },
    "gpt-5-4-mini-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.4-mini-fast",
      "name": "GPT 5.4 Mini (Fast)",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 1.5,
      "out": 9.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.6562
    },
    "gpt-5-4-nano": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.4-nano",
      "name": "GPT 5.4 Nano",
      "entwickler": "OpenAI",
      "context": 400000,
      "in": 0.0519,
      "out": 0.3245,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.05
    },
    "gpt-5-4-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.4-pro",
      "name": "GPT-5.4 Pro",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 13.455,
      "out": 80.73,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 12.9375
    },
    "gpt-5-5": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.5",
      "name": "GPT-5.5",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 0.5174,
      "out": 3.1044,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.5
    },
    "gpt-5-5-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.5-fast",
      "name": "GPT 5.5 (Fast)",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 12.5,
      "out": 75.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 5.4688
    },
    "gpt-5-5-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.5-pro",
      "name": "GPT-5.5 Pro",
      "entwickler": "OpenAI",
      "context": 1000000,
      "in": 13.65,
      "out": 81.9,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 13.125
    },
    "gpt-5-6-luna": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.6-luna",
      "name": "GPT-5.6 Luna",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.007,
      "out": 0.0421,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0066
    },
    "gpt-5-6-luna-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.6-luna-fast",
      "name": "GPT 5.6 Luna (Fast)",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.4,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.175
    },
    "gpt-5-6-luna-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.6-luna-pro",
      "name": "GPT-5.6 Luna Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.1248,
      "out": 0.7488,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.12
    },
    "gpt-5-6-sol": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.6-sol",
      "name": "GPT-5.6 Sol",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.6058,
      "out": 3.6348,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.3923
    },
    "gpt-5-6-sol-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.6-sol-fast",
      "name": "GPT 5.6 Sol (Fast)",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 10.0,
      "out": 60.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 4.375
    },
    "gpt-5-6-sol-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.6-sol-pro",
      "name": "GPT-5.6 Sol Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 3.12,
      "out": 18.72,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 3.0
    },
    "gpt-5-6-terra": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.6-terra",
      "name": "GPT-5.6 Terra",
      "entwickler": "gpt",
      "context": 1050000,
      "in": 0.0299,
      "out": 0.1792,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0318
    },
    "gpt-5-6-terra-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.6-terra-fast",
      "name": "GPT 5.6 Terra (Fast)",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 4.0,
      "out": 24.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 1.75
    },
    "gpt-5-6-terra-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-5.6-terra-pro",
      "name": "GPT-5.6 Terra Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 1.248,
      "out": 7.488,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.2
    },
    "gpt-6-astra": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6-astra",
      "name": "GPT-6 Astra",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 1.7935,
      "out": 8.9673,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.5761
    },
    "gpt-6-astra-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6-astra-fast",
      "name": "GPT-6 Astra (Fast)",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 20.0,
      "out": 100.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 8.75
    },
    "gpt-6-astra-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6-astra-pro",
      "name": "GPT-6 Astra Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 4.25,
      "out": 21.25,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "gpt-6-luna": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6-luna",
      "name": "GPT-6 Luna",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.003,
      "out": 0.0149,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0031
    },
    "gpt-6-luna-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6-luna-fast",
      "name": "GPT-6 Luna (Fast)",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.2,
      "out": 1.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0875
    },
    "gpt-6-luna-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6-luna-pro",
      "name": "GPT-6 Luna Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.0819,
      "out": 0.4095,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1062
    },
    "gpt-6-sol": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6-sol",
      "name": "GPT-6 Sol",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.2721,
      "out": 1.3606,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.2563
    },
    "gpt-6-sol-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6-sol-fast",
      "name": "GPT-6 Sol (Fast)",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 1.75
    },
    "gpt-6-sol-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6-sol-pro",
      "name": "GPT-6 Sol Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 1.638,
      "out": 8.19,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 2.125
    },
    "gpt-6-1-sol": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.1-sol",
      "name": "GPT-6.1 Sol",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.26,
      "out": 1.3,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.25
    },
    "gpt-6-1-sol-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.1-sol-fast",
      "name": "GPT-6.1 Sol (Fast)",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 1.75
    },
    "gpt-6-1-sol-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.1-sol-pro",
      "name": "GPT-6.1 Sol Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 1.638,
      "out": 8.19,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 2.125
    },
    "gpt-6-1-sol-ultrafast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.1-sol-ultrafast",
      "name": "GPT-6.1 Sol Ultrafast",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 8.7,
      "out": 43.5,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23",
      "vorher": 8.85
    },
    "gpt-6-1-terra": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.1-terra",
      "name": "GPT-6.1 Terra",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.1736,
      "out": 0.868,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1667
    },
    "gpt-6-1-terra-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.1-terra-fast",
      "name": "GPT-6.1 Terra (Fast)",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 2.0,
      "out": 10.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.875
    },
    "gpt-6-1-terra-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.1-terra-pro",
      "name": "GPT-6.1 Terra Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.819,
      "out": 4.095,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.0625
    },
    "gpt-6-2-astra": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.2-astra",
      "name": "GPT-6.2 Astra",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.832,
      "out": 4.16,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.01
    },
    "gpt-6-2-astra-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.2-astra-fast",
      "name": "GPT-6.2 Astra (Fast)",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 16.0,
      "out": 80.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 7.0
    },
    "gpt-6-2-astra-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.2-astra-pro",
      "name": "GPT-6.2 Astra Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 4.992,
      "out": 24.96,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 4.8
    },
    "gpt-6-2-sol": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.2-sol",
      "name": "GPT-6.2 Sol",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.2855,
      "out": 1.4273,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.3
    },
    "gpt-6-2-sol-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.2-sol-fast",
      "name": "GPT-6.2 Sol (Fast)",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 1.75
    },
    "gpt-6-2-sol-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.2-sol-pro",
      "name": "GPT-6.2 Sol Pro",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 1.248,
      "out": 6.24,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.2
    },
    "gpt-6-3-astra": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.3-astra",
      "name": "GPT-6.3 Astra",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 0.985,
      "out": 4.9252,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-14",
      "vorher": 1.0449
    },
    "gpt-6-3-astra-fast": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-6.3-astra-fast",
      "name": "GPT-6.3 Astra (Fast)",
      "entwickler": "OpenAI",
      "context": 1050000,
      "in": 16.0,
      "out": 80.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 7.0
    },
    "gpt-oss-120b": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-oss-120b",
      "name": "GPT-OSS 120B",
      "entwickler": "gpt-oss",
      "context": 128000,
      "in": 0.0001,
      "out": 0.0004,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0026
    },
    "gpt-oss-20b": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-oss-20b",
      "name": "GPT-OSS 20B",
      "entwickler": "gpt-oss",
      "context": 128000,
      "in": 0.0,
      "out": 0.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0
    },
    "gpt-oss-safeguard-120b": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-oss-safeguard-120b",
      "name": "GPT OSS Safeguard 120B",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 0.0097,
      "out": 0.039,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0094
    },
    "gpt-oss-safeguard-20b": {
      "anbieter": "MartLLM",
      "roh_id": "openai/gpt-oss-safeguard-20b",
      "name": "GPT OSS Safeguard 20B",
      "entwickler": "OpenAI",
      "context": 128000,
      "in": 0.0009,
      "out": 0.0032,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0001
    },
    "o3": {
      "anbieter": "MartLLM",
      "roh_id": "openai/o3",
      "name": "o3",
      "entwickler": "OpenAI",
      "context": 200000,
      "in": 1.8,
      "out": 7.2,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "o3-mini": {
      "anbieter": "MartLLM",
      "roh_id": "openai/o3-mini",
      "name": "o3-mini",
      "entwickler": "OpenAI",
      "context": 200000,
      "in": 1.1,
      "out": 4.4,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.4813
    },
    "o3-mini-high": {
      "anbieter": "MartLLM",
      "roh_id": "openai/o3-mini-high",
      "name": "o3 Mini High",
      "entwickler": "OpenAI",
      "context": 200000,
      "in": 0.99,
      "out": 3.96,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "o3-mini-low": {
      "anbieter": "MartLLM",
      "roh_id": "openai/o3-mini-low",
      "name": "o3 Mini Low",
      "entwickler": "OpenAI",
      "context": 200000,
      "in": 0.99,
      "out": 3.96,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "o3-mini-medium": {
      "anbieter": "MartLLM",
      "roh_id": "openai/o3-mini-medium",
      "name": "o3 Mini Medium",
      "entwickler": "OpenAI",
      "context": 200000,
      "in": 0.99,
      "out": 3.96,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "o3-pro": {
      "anbieter": "MartLLM",
      "roh_id": "openai/o3-pro",
      "name": "o3 Pro",
      "entwickler": "OpenAI",
      "context": 200000,
      "in": 18.0,
      "out": 72.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "ultramarine-1-flash": {
      "anbieter": "MartLLM",
      "roh_id": "paperinstruments/ultramarine-1-flash",
      "name": "Ultramarine 1 Flash",
      "entwickler": "Paper Instruments",
      "context": 1048576,
      "in": 0.15,
      "out": 0.5,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0656
    },
    "particle-1": {
      "anbieter": "MartLLM",
      "roh_id": "particle-ai/particle-1",
      "name": "Particle-1",
      "entwickler": "Particle AI",
      "context": 1048576,
      "in": 0.0573,
      "out": 0.4095,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0604
    },
    "perceptron-mk1": {
      "anbieter": "MartLLM",
      "roh_id": "perceptron/perceptron-mk1",
      "name": "Perceptron Mk1",
      "entwickler": "Perceptron",
      "context": 32768,
      "in": 0.0638,
      "out": 0.6375,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.1313
    },
    "perceptron-mk1-5": {
      "anbieter": "MartLLM",
      "roh_id": "perceptron/perceptron-mk1.5",
      "name": "Perceptron Mk1.5",
      "entwickler": "Perceptron",
      "context": 36864,
      "in": 0.0638,
      "out": 0.6375,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.1313
    },
    "sonar": {
      "anbieter": "MartLLM",
      "roh_id": "perplexity/sonar",
      "name": "Sonar",
      "entwickler": "Perplexity",
      "context": 127000,
      "in": 0.25,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-27",
      "vorher": 0.425
    },
    "arrow-2": {
      "anbieter": "MartLLM",
      "roh_id": "quiverai/arrow-2",
      "name": "Arrow 2",
      "entwickler": "QuiverAI",
      "context": 131072,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 1.75
    },
    "arrow-2-telos": {
      "anbieter": "MartLLM",
      "roh_id": "quiverai/arrow-2-telos",
      "name": "Arrow 2 Telos",
      "entwickler": "QuiverAI",
      "context": 131072,
      "in": 6.0,
      "out": 30.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 2.625
    },
    "arrow-2-5": {
      "anbieter": "MartLLM",
      "roh_id": "quiverai/arrow-2.5",
      "name": "Arrow 2.5",
      "entwickler": "QuiverAI",
      "context": 131072,
      "in": 4.0,
      "out": 20.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 1.75
    },
    "arrow-2-5-telos": {
      "anbieter": "MartLLM",
      "roh_id": "quiverai/arrow-2.5-telos",
      "name": "Arrow 2.5 Telos",
      "entwickler": "QuiverAI",
      "context": 131072,
      "in": 6.0,
      "out": 30.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 2.625
    },
    "e2ee-qwen-2-5-7b-p": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/e2ee-qwen-2-5-7b-p",
      "name": "Qwen 2.5 7B E2EE",
      "entwickler": "Alibaba",
      "context": 32000,
      "in": 0.0312,
      "out": 0.081,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.03
    },
    "e2ee-qwen3-6-35b-a3b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/e2ee-qwen3-6-35b-a3b",
      "name": "Qwen 3.6 35B A3B (E2EE)",
      "entwickler": "Alibaba",
      "context": 128000,
      "in": 0.1135,
      "out": 0.7356,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1091
    },
    "e2ee-qwen3-vl-30b-a3b-p": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/e2ee-qwen3-vl-30b-a3b-p",
      "name": "Qwen3 VL 30B A3B E2EE",
      "entwickler": "Alibaba",
      "context": 128000,
      "in": 0.1812,
      "out": 0.6525,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23",
      "vorher": 0.1844
    },
    "e2ee-qwen3-8-27b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/e2ee-qwen3.8-27b",
      "name": "Qwen 3.8 27B E2EE",
      "entwickler": "Alibaba",
      "context": 262144,
      "in": 0.3407,
      "out": 2.5593,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23",
      "vorher": 0.3466
    },
    "qwen-2-5-coder-32b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen-2.5-coder-32b-instruct",
      "name": "Qwen2.5 Coder 32B Instruct",
      "entwickler": "Alibaba",
      "context": 32768,
      "in": 0.2805,
      "out": 0.425,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "qwen-3-14b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen-3-14b",
      "name": "Qwen3-14B",
      "entwickler": "Alibaba",
      "context": 40960,
      "in": 0.051,
      "out": 0.102,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "qwen-3-8-27b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen-3-8-27b",
      "name": "Qwen 3.8 27B",
      "entwickler": "Qwen",
      "context": 262144,
      "in": 0.026,
      "out": 0.208,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0023
    },
    "qwen-3-8-max": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen-3-8-max",
      "name": "Qwen 3.8 Max",
      "entwickler": "Alibaba",
      "context": 1000000,
      "in": 1.248,
      "out": 3.744,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.1955
    },
    "qwen-turbo": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen-turbo",
      "name": "Qwen Turbo",
      "entwickler": "Alibaba",
      "context": 129024,
      "in": 0.0386,
      "out": 0.0771,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "qwen2-5-72b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen2.5-72b-instruct",
      "name": "Qwen2.5 72B Instruct",
      "entwickler": "Qwen",
      "context": 32768,
      "in": 0.153,
      "out": 0.17,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "qwen2-5-vl-72b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen2.5-vl-72b-instruct",
      "name": "Qwen2.5 VL 72B Instruct",
      "entwickler": "Alibaba",
      "context": 128000,
      "in": 0.34,
      "out": 0.425,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "qwen3-235b-a22b-2507": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-235b-a22b-2507",
      "name": "Qwen 3 235B A22B Instruct 2507",
      "entwickler": "Alibaba",
      "context": 128000,
      "in": 0.0073,
      "out": 0.0439,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.007
    },
    "qwen3-30b-a3b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-30b-a3b",
      "name": "Qwen3 30B A3B",
      "entwickler": "Alibaba",
      "context": 256000,
      "in": 0.0624,
      "out": 0.26,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1035
    },
    "qwen3-32b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-32b",
      "name": "Qwen3 32B",
      "entwickler": "Qwen",
      "context": 32000,
      "in": 0.0078,
      "out": 0.026,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0075
    },
    "qwen3-6-35b-a3b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-6-35b-a3b",
      "name": "Qwen 3.6 35B A3B",
      "entwickler": "Alibaba",
      "context": 262144,
      "in": 0.0585,
      "out": 0.585,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.05
    },
    "qwen3-coder": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-coder",
      "name": "Qwen 3 Coder 480b",
      "entwickler": "Alibaba",
      "context": 256000,
      "in": 0.0035,
      "out": 0.0117,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0034
    },
    "qwen3-coder-30b-a3b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-coder-30b-a3b-instruct",
      "name": "Qwen3 Coder 30B A3B Instruct",
      "entwickler": "Qwen",
      "context": 256000,
      "in": 0.0013,
      "out": 0.0051,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0012
    },
    "qwen3-coder-next": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-coder-next",
      "name": "Qwen3 Coder Next",
      "entwickler": "Qwen",
      "context": 256000,
      "in": 0.0075,
      "out": 0.052,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0014
    },
    "qwen3-coder-turbo": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-coder-turbo",
      "name": "Qwen 3 Coder 480B Turbo",
      "entwickler": "Alibaba",
      "context": 256000,
      "in": 0.2184,
      "out": 0.936,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.21
    },
    "qwen3-next-80b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-next-80b",
      "name": "Qwen 3 Next 80b",
      "entwickler": "Alibaba",
      "context": 256000,
      "in": 0.2537,
      "out": 1.3775,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23",
      "vorher": 0.2581
    },
    "qwen3-next-80b-a3b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-next-80b-a3b-instruct",
      "name": "Qwen3 Next 80B A3B",
      "entwickler": "Qwen",
      "context": 256000,
      "in": 0.0062,
      "out": 0.0715,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0059
    },
    "qwen3-vl-235b-a22b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-vl-235b-a22b",
      "name": "Qwen3 VL 235B",
      "entwickler": "Alibaba",
      "context": 128000,
      "in": 0.1522,
      "out": 1.3775,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23",
      "vorher": 0.1549
    },
    "qwen3-vl-235b-a22b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-vl-235b-a22b-instruct",
      "name": "Qwen3 VL 235B A22B",
      "entwickler": "Qwen",
      "context": 256000,
      "in": 0.0133,
      "out": 0.0903,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0128
    },
    "qwen3-vl-235b-a22b-thinking": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-vl-235b-a22b-thinking",
      "name": "Qwen3 VL 235B",
      "entwickler": "Alibaba",
      "context": 256000,
      "in": 0.1309,
      "out": 1.1844,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1259
    },
    "qwen3-vl-30b-a3b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-vl-30b-a3b-instruct",
      "name": "Qwen3 VL 30B A3B Instruct",
      "entwickler": "Alibaba",
      "context": 262144,
      "in": 0.0638,
      "out": 0.255,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "qwen3-vl-30b-a3b-thinking": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-vl-30b-a3b-thinking",
      "name": "Qwen3 VL 30B A3B",
      "entwickler": "Alibaba",
      "context": 128000,
      "in": 0.156,
      "out": 0.5616,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-07",
      "vorher": 0.125
    },
    "qwen3-vl-8b-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-vl-8b-instruct",
      "name": "Qwen3 VL 8B Instruct",
      "entwickler": "Alibaba",
      "context": 262144,
      "in": 0.1062,
      "out": 0.3187,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.2188
    },
    "qwen3-vl-instruct": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3-vl-instruct",
      "name": "Qwen3 VL 235B A22B Instruct",
      "entwickler": "Alibaba",
      "context": 262144,
      "in": 0.2,
      "out": 0.88,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0875
    },
    "qwen3-5-27b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.5-27b",
      "name": "Qwen3.5-27B",
      "entwickler": "Alibaba",
      "context": 262144,
      "in": 0.1105,
      "out": 1.105,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "qwen3-5-35b-a3b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.5-35b-a3b",
      "name": "Qwen 3.5 35B A3B",
      "entwickler": "Alibaba",
      "context": 256000,
      "in": 0.0935,
      "out": 0.6234,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0899
    },
    "qwen3-5-397b-a17b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.5-397b-a17b",
      "name": "Qwen 3.5 397B",
      "entwickler": "Alibaba",
      "context": 128000,
      "in": 0.247,
      "out": 1.716,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.2316
    },
    "qwen3-5-9b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.5-9b",
      "name": "Qwen 3.5 9B",
      "entwickler": "Alibaba",
      "context": 256000,
      "in": 0.1105,
      "out": 0.1658,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1062
    },
    "qwen3-5-flash": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.5-flash",
      "name": "Qwen3.5 Flash",
      "entwickler": "Alibaba Cloud",
      "context": 1000000,
      "in": 0.1,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.05
    },
    "qwen3-5-plus": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.5-plus",
      "name": "Qwen3.5 Plus",
      "entwickler": "Alibaba Cloud",
      "context": 1000000,
      "in": 0.4,
      "out": 2.4,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.13
    },
    "qwen3-6-27b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.6-27b",
      "name": "Qwen 3.6 27B",
      "entwickler": "Alibaba",
      "context": 256000,
      "in": 0.1989,
      "out": 1.9886,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1598
    },
    "qwen3-6-flash": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.6-flash",
      "name": "Qwen3.6 Flash",
      "entwickler": "Alibaba",
      "context": 1000000,
      "in": 0.1543,
      "out": 0.9256,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1296
    },
    "qwen3-6-plus": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.6-plus",
      "name": "Qwen 3.6 Plus",
      "entwickler": "Alibaba",
      "context": 1000000,
      "in": 0.2572,
      "out": 1.5433,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.2188
    },
    "qwen3-7-flash": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.7-flash",
      "name": "Qwen3.7 Flash",
      "entwickler": "Alibaba",
      "context": 1000000,
      "in": 0.0226,
      "out": 0.098,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.015
    },
    "qwen3-7-max": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.7-max",
      "name": "Qwen3.7 Max",
      "entwickler": "Qwen",
      "context": 256000,
      "in": 1.6848,
      "out": 5.0232,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.62
    },
    "qwen3-7-plus": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.7-plus",
      "name": "Qwen 3.7 Plus",
      "entwickler": "Alibaba",
      "context": 256000,
      "in": 0.3117,
      "out": 1.2468,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.2997
    },
    "qwen3-8-2-4t-a95b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.8-2.4t-a95b",
      "name": "Qwen3.8 2.4T A95B",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.6497,
      "out": 1.9492,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.6248
    },
    "qwen3-8-flash": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.8-flash",
      "name": "Qwen3.8 Flash",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.0073,
      "out": 0.0244,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0069
    },
    "qwen3-8-max-0902": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.8-max-0902",
      "name": "Qwen3.8 Max (0902)",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.273,
      "out": 0.8189,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.366
    },
    "qwen3-8-max-prime": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.8-max-prime",
      "name": "Qwen3.8 Max Prime",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 3.276,
      "out": 9.828,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 3.45
    },
    "qwen3-8-omni-flash": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen3.8-omni-flash",
      "name": "Qwen3.8 Omni Flash",
      "entwickler": "Qwen",
      "context": 1000000,
      "in": 0.021,
      "out": 0.0658,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0205
    },
    "qwen4-35b-a3b": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen4-35b-a3b",
      "name": "Qwen 4 35B A3B",
      "entwickler": "Alibaba",
      "context": 1048576,
      "in": 0.016,
      "out": 0.1201,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-08",
      "vorher": 0.0185
    },
    "qwen4-max": {
      "anbieter": "MartLLM",
      "roh_id": "qwen/qwen4-max",
      "name": "Qwen 4 Max",
      "entwickler": "Alibaba",
      "context": 1000000,
      "in": 0.3888,
      "out": 1.1664,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.3285
    },
    "daisyrose-27b": {
      "anbieter": "MartLLM",
      "roh_id": "radixark/daisyrose-27b",
      "name": "DaisyRose 27B",
      "entwickler": "Radixark",
      "context": 262144,
      "in": 0.085,
      "out": 1.0625,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "beam-1-0-501b-a23b": {
      "anbieter": "MartLLM",
      "roh_id": "reflection/beam-1.0-501b-a23b",
      "name": "Beam 1.0 501B A23B",
      "entwickler": "Reflection",
      "context": 1048576,
      "in": 0.1716,
      "out": 0.572,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.2351
    },
    "reka-edge": {
      "anbieter": "MartLLM",
      "roh_id": "rekaai/reka-edge",
      "name": "Reka Edge",
      "entwickler": "Reka",
      "context": 16384,
      "in": 0.0637,
      "out": 0.0637,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0862
    },
    "ripple-65b-preview": {
      "anbieter": "MartLLM",
      "roh_id": "ricursiveai/ripple-65b-preview",
      "name": "Ripple 65B Preview",
      "entwickler": "Ricursiveai",
      "context": 1048576,
      "in": 0.085,
      "out": 0.255,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.105
    },
    "fugu-max": {
      "anbieter": "MartLLM",
      "roh_id": "sakana/fugu-max",
      "name": "Fugu Max",
      "entwickler": "Sakana",
      "context": 1000000,
      "in": 1.638,
      "out": 4.914,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.725
    },
    "fugu-ultra": {
      "anbieter": "MartLLM",
      "roh_id": "sakana/fugu-ultra",
      "name": "Fugu Ultra",
      "entwickler": "Sakana",
      "context": 1000000,
      "in": 5.0,
      "out": 30.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 2.1875
    },
    "fugu-ultra-v2": {
      "anbieter": "MartLLM",
      "roh_id": "sakana/fugu-ultra-v2",
      "name": "Fugu Ultra v2",
      "entwickler": "Sakana",
      "context": 1000000,
      "in": 4.095,
      "out": 24.57,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 4.3125
    },
    "sakana-namazu": {
      "anbieter": "MartLLM",
      "roh_id": "sakana/sakana-namazu",
      "name": "Sakana Namazu",
      "entwickler": "Sakana",
      "context": 262144,
      "in": 1.9,
      "out": 6.0,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.6625
    },
    "l3-lunaris-8b": {
      "anbieter": "MartLLM",
      "roh_id": "sao10k/l3-lunaris-8b",
      "name": "Llama 3 8B Lunaris",
      "entwickler": "Sao10k",
      "context": 8192,
      "in": 0.017,
      "out": 0.0213,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.035
    },
    "step-3-7-flash": {
      "anbieter": "MartLLM",
      "roh_id": "stepfun/step-3.7-flash",
      "name": "Step 3.7 Flash",
      "entwickler": "StepFun",
      "context": 256000,
      "in": 0.18,
      "out": 1.035,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0875
    },
    "step-5": {
      "anbieter": "MartLLM",
      "roh_id": "stepfun/step-5",
      "name": "Step 5",
      "entwickler": "StepFun",
      "context": 1000000,
      "in": 0.6824,
      "out": 1.8425,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-16",
      "vorher": 0.6495
    },
    "step-5-preview": {
      "anbieter": "MartLLM",
      "roh_id": "stepfun/step-5-preview",
      "name": "Step 5 Preview",
      "entwickler": "StepFun",
      "context": 1000000,
      "in": 1.04,
      "out": 2.808,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.65
    },
    "hy-mt2-lite": {
      "anbieter": "MartLLM",
      "roh_id": "tencent/hy-mt2-lite",
      "name": "Tencent Hy-MT2-Lite",
      "entwickler": "Tencent",
      "context": 8000,
      "in": 0.044,
      "out": 0.177,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0192
    },
    "hy-mt2-plus": {
      "anbieter": "MartLLM",
      "roh_id": "tencent/hy-mt2-plus",
      "name": "Tencent Hy-MT2-Plus",
      "entwickler": "Tencent",
      "context": 8000,
      "in": 0.074,
      "out": 0.295,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0324
    },
    "hy-mt2-pro": {
      "anbieter": "MartLLM",
      "roh_id": "tencent/hy-mt2-pro",
      "name": "Tencent Hy-MT2-Pro",
      "entwickler": "Tencent",
      "context": 8000,
      "in": 0.074,
      "out": 0.295,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0324
    },
    "hy4": {
      "anbieter": "MartLLM",
      "roh_id": "tencent/hy4",
      "name": "Hy4",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 0.3003,
      "out": 0.9006,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.3649
    },
    "hy4-flash": {
      "anbieter": "MartLLM",
      "roh_id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 0.0231,
      "out": 0.0923,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0156
    },
    "hy4-preview": {
      "anbieter": "MartLLM",
      "roh_id": "tencent/hy4-preview",
      "name": "Hy4 preview",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 0.834,
      "out": 2.501,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.3649
    },
    "hy4-1-flash": {
      "anbieter": "MartLLM",
      "roh_id": "tencent/hy4.1-flash",
      "name": "Hy4.1 flash",
      "entwickler": "Tencent",
      "context": 1048576,
      "in": 0.0238,
      "out": 0.0955,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-25"
    },
    "cydonia-24b-v4-1": {
      "anbieter": "MartLLM",
      "roh_id": "thedrummer/cydonia-24b-v4.1",
      "name": "Cydonia 24B V4.1",
      "entwickler": "Thedrummer",
      "context": 131072,
      "in": 0.1275,
      "out": 0.2125,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "skyfall-36b-v2": {
      "anbieter": "MartLLM",
      "roh_id": "thedrummer/skyfall-36b-v2",
      "name": "Skyfall 36B V2",
      "entwickler": "Thedrummer",
      "context": 32768,
      "in": 0.2338,
      "out": 0.34,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "unslopnemo-12b": {
      "anbieter": "MartLLM",
      "roh_id": "thedrummer/unslopnemo-12b",
      "name": "UnslopNemo 12B",
      "entwickler": "Thedrummer",
      "context": 1024000,
      "in": 0.17,
      "out": 0.17,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "inkling": {
      "anbieter": "MartLLM",
      "roh_id": "thinking-machines/inkling",
      "name": "Inkling",
      "entwickler": "Thinking Machines",
      "context": 1048576,
      "in": 1.8,
      "out": 7.5,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-08",
      "vorher": 1.2
    },
    "inkling-2-mini": {
      "anbieter": "MartLLM",
      "roh_id": "thinking-machines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "entwickler": "Thinking Machines",
      "context": 1048576,
      "in": 0.0351,
      "out": 0.1404,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0211
    },
    "inkling-2-small": {
      "anbieter": "MartLLM",
      "roh_id": "thinking-machines/inkling-2-small",
      "name": "Inkling 2 Small",
      "entwickler": "Thinking Machines",
      "context": 1048576,
      "in": 0.0507,
      "out": 0.169,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0375
    },
    "deepseek-r1t2-chimera": {
      "anbieter": "MartLLM",
      "roh_id": "tngtech/deepseek-r1t2-chimera",
      "name": "DeepSeek R1T2 Chimera",
      "entwickler": "Tngtech",
      "context": 131072,
      "in": 0.425,
      "out": 1.1156,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "solar-mini-4-5": {
      "anbieter": "MartLLM",
      "roh_id": "upstage/solar-mini-4-5",
      "name": "Solar Mini 4.5",
      "entwickler": "Upstage",
      "context": 524288,
      "in": 0.03,
      "out": 0.12,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-10",
      "vorher": 0.0131
    },
    "solar-pro4": {
      "anbieter": "MartLLM",
      "roh_id": "upstage/solar-pro4",
      "name": "Solar Pro 4",
      "entwickler": "Upstage",
      "context": 524288,
      "in": 0.1275,
      "out": 0.51,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23",
      "vorher": 0.0656
    },
    "palmyra-vision-7b": {
      "anbieter": "MartLLM",
      "roh_id": "writer/palmyra-vision-7b",
      "name": "Palmyra Vision 7B",
      "entwickler": "Writer",
      "context": 4000,
      "in": 0.0097,
      "out": 0.039,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0094
    },
    "grok-4-20": {
      "anbieter": "MartLLM",
      "roh_id": "x-ai/grok-4.20",
      "name": "Grok 4.20",
      "entwickler": "xAI",
      "context": 2000000,
      "in": 0.5312,
      "out": 1.0625,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-07",
      "vorher": 0.9407
    },
    "grok-4-20-0309-non-reasoning": {
      "anbieter": "MartLLM",
      "roh_id": "x-ai/grok-4.20-0309-non-reasoning",
      "name": "Grok 4.20 0309 Non Reasoning",
      "entwickler": "xAI",
      "context": 1000000,
      "in": 1.3359,
      "out": 2.6719,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "grok-4-20-0309-reasoning": {
      "anbieter": "MartLLM",
      "roh_id": "x-ai/grok-4.20-0309-reasoning",
      "name": "Grok 4.20 0309 Reasoning",
      "entwickler": "xAI",
      "context": 1000000,
      "in": 1.3359,
      "out": 2.6719,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "grok-4-20-beta": {
      "anbieter": "MartLLM",
      "roh_id": "x-ai/grok-4.20-beta",
      "name": "Grok 4.20 Beta",
      "entwickler": "xAI",
      "context": 2000000,
      "in": 0.5077,
      "out": 1.0117,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.4881
    },
    "grok-4-20-multi-agent": {
      "anbieter": "MartLLM",
      "roh_id": "x-ai/grok-4.20-multi-agent",
      "name": "Grok 4.20 Multi-Agent",
      "entwickler": "xAI",
      "context": 2000000,
      "in": 0.5312,
      "out": 1.0625,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "grok-4-20-multi-agent-0309": {
      "anbieter": "MartLLM",
      "roh_id": "x-ai/grok-4.20-multi-agent-0309",
      "name": "Grok 4.20 Multi Agent 0309",
      "entwickler": "xAI",
      "context": 1000000,
      "in": 1.3359,
      "out": 2.6719,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23"
    },
    "grok-4-20-multi-agent-beta": {
      "anbieter": "MartLLM",
      "roh_id": "x-ai/grok-4.20-multi-agent-beta",
      "name": "Grok 4.20 Multi-Agent Beta",
      "entwickler": "xAI",
      "context": 2000000,
      "in": 0.7384,
      "out": 1.4716,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.8449
    },
    "grok-4-20-non-reasoning-beta": {
      "anbieter": "MartLLM",
      "roh_id": "x-ai/grok-4.20-non-reasoning-beta",
      "name": "Grok 4.20 Beta Non-Reasoning",
      "entwickler": "xAI",
      "context": 2000000,
      "in": 1.25,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.5469
    },
    "grok-4-20-reasoning-beta": {
      "anbieter": "MartLLM",
      "roh_id": "x-ai/grok-4.20-reasoning-beta",
      "name": "Grok 4.20 Beta Reasoning",
      "entwickler": "xAI",
      "context": 2000000,
      "in": 1.25,
      "out": 2.5,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.5469
    },
    "grok-4-3": {
      "anbieter": "MartLLM",
      "roh_id": "x-ai/grok-4.3",
      "name": "Grok 4.3",
      "entwickler": "xAI",
      "context": 1000000,
      "in": 0.0901,
      "out": 0.1795,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0156
    },
    "grok-4-5": {
      "anbieter": "MartLLM",
      "roh_id": "x-ai/grok-4.5",
      "name": "Grok 4.5",
      "entwickler": "xAI",
      "context": 500000,
      "in": 0.3597,
      "out": 1.0776,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1105
    },
    "grok-4-6": {
      "anbieter": "MartLLM",
      "roh_id": "x-ai/grok-4.6",
      "name": "Grok 4.6",
      "entwickler": "SpaceXAI",
      "context": 500000,
      "in": 0.3836,
      "out": 1.1492,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.3689
    },
    "grok-4-7": {
      "anbieter": "MartLLM",
      "roh_id": "x-ai/grok-4.7",
      "name": "Grok 4.7",
      "entwickler": "SpaceXAI",
      "context": 500000,
      "in": 0.186,
      "out": 0.558,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1492
    },
    "mimo-v2-6-flash": {
      "anbieter": "MartLLM",
      "roh_id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 0.0728,
      "out": 0.1456,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0693
    },
    "mimo-v2-6-flash-mopd": {
      "anbieter": "MartLLM",
      "roh_id": "xiaomi/mimo-v2.6-flash-mopd",
      "name": "MiMo-V2.6-Flash-MOPD",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 0.26,
      "out": 0.52,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.4313
    },
    "mimo-v2-6-pro": {
      "anbieter": "MartLLM",
      "roh_id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 0.2137,
      "out": 0.4298,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.3387
    },
    "mimo-v2-6-pro-ultraspeed": {
      "anbieter": "MartLLM",
      "roh_id": "xiaomi/mimo-v2.6-pro-ultraspeed",
      "name": "MiMo-V2.6-Pro-UltraSpeed",
      "entwickler": "Xiaomi",
      "context": 1048576,
      "in": 3.5627,
      "out": 7.1253,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 3.7519
    },
    "e2ee-glm-5-3-p": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/e2ee-glm-5-3-p",
      "name": "GLM 5.3 E2EE",
      "entwickler": "Zhipu AI",
      "context": 1000000,
      "in": 1.2688,
      "out": 3.9875,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-23",
      "vorher": 1.2906
    },
    "e2ee-glm-5-3-flash": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/e2ee-glm-5.3-flash",
      "name": "GLM 5.3 Flash E2EE",
      "entwickler": "Zhipu AI",
      "context": 1000000,
      "in": 0.116,
      "out": 0.3915,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-07",
      "vorher": 0.118
    },
    "glm-4-5": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-4.5",
      "name": "GLM 4.5",
      "entwickler": "Zhipu AI",
      "context": 128000,
      "in": 0.6,
      "out": 2.2,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1875
    },
    "glm-4-5-air": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-4.5-air",
      "name": "GLM 4.5 Air",
      "entwickler": "Zhipu AI",
      "context": 128000,
      "in": 0.1392,
      "out": 0.8026,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1466
    },
    "glm-4-5v": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-4.5v",
      "name": "GLM 4.5V",
      "entwickler": "Zhipu AI",
      "context": 66000,
      "in": 0.6,
      "out": 1.8,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.2625
    },
    "glm-4-6": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-4.6",
      "name": "GLM-4.6",
      "entwickler": "glm",
      "context": 198000,
      "in": 0.0279,
      "out": 0.1135,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0048
    },
    "glm-4-7": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-4.7",
      "name": "GLM-4.7",
      "entwickler": "glm",
      "context": 128000,
      "in": 0.0233,
      "out": 0.102,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0225
    },
    "glm-4-7-flash": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-4.7-flash",
      "name": "GLM 4.7 Flash",
      "entwickler": "Zhipu AI",
      "context": 198000,
      "in": 0.0039,
      "out": 0.026,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0007
    },
    "glm-4-7-flashx": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-4.7-flashx",
      "name": "GLM 4.7 FlashX",
      "entwickler": "Zhipu AI",
      "context": 200000,
      "in": 0.06,
      "out": 0.4,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "seit": "2026-12-26",
      "vorher": 0.0262
    },
    "glm-5": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-5",
      "name": "GLM-5",
      "entwickler": "glm",
      "context": 198000,
      "in": 0.0128,
      "out": 0.0371,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0516
    },
    "glm-5-turbo": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-5-turbo",
      "name": "GLM-5 Turbo",
      "entwickler": "Zhipu AI",
      "context": 200000,
      "in": 1.56,
      "out": 5.2,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 1.5
    },
    "glm-5-1": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-5.1",
      "name": "GLM 5.1",
      "entwickler": "Zhipu AI",
      "context": 200000,
      "in": 0.9298,
      "out": 2.9221,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.665
    },
    "glm-5-2": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-5.2",
      "name": "GLM-5.2",
      "entwickler": "glm",
      "context": 1048576,
      "in": 0.0239,
      "out": 0.1087,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0229
    },
    "glm-5-3": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-5.3",
      "name": "GLM 5.3",
      "entwickler": "Z.ai",
      "context": 1000000,
      "in": 0.1063,
      "out": 0.4281,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.1251
    },
    "glm-5-3-flash": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.014,
      "out": 0.0465,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0157
    },
    "glm-5-3-flashx": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-5.3-flashx",
      "name": "GLM 5.3 FlashX",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.3024,
      "out": 1.0217,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.3191
    },
    "glm-5-3-flashx-legal": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-5.3-flashx-legal",
      "name": "GLM 5.3 FlashX Legal",
      "entwickler": "Z.ai",
      "context": 1048576,
      "in": 0.303,
      "out": 1.0237,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.3191
    },
    "glm-5-3-prime": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-5.3-prime",
      "name": "GLM 5.3 Prime",
      "entwickler": "Z.ai",
      "context": 1000000,
      "in": 1.3753,
      "out": 4.3223,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.7192
    },
    "glm-5-4": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-5.4",
      "name": "GLM 5.4",
      "entwickler": "Z.ai",
      "context": 1000000,
      "in": 0.2548,
      "out": 0.8008,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.0885
    },
    "glm-5v-turbo": {
      "anbieter": "MartLLM",
      "roh_id": "z-ai/glm-5v-turbo",
      "name": "GLM 5V Turbo",
      "entwickler": "Zhipu AI",
      "context": 200000,
      "in": 0.7488,
      "out": 2.496,
      "typ": [
        "text"
      ],
      "url": "https://martllm.com/de/llm-api-pricing",
      "vorher": 0.7193
    }
  },
  "loopling": {
    "media-pixverse-v7": {
      "anbieter": "loopling",
      "roh_id": "pixverse-v7",
      "name": "PixVerse V7 (480p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.027,
      "einheit": "second",
      "media": true,
      "hinweis": "480p $0.0270/s · 720p $0.0540/s · 1080p $0.1080/s · 2k $0.2025/s",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "2K",
      "dauer": 60,
      "refmax": 30,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "v2v",
        "audio_in",
        "ton"
      ],
      "vorher": 0.0273
    },
    "media-omni-1-2-flash": {
      "anbieter": "loopling",
      "roh_id": "omni-1.2-flash",
      "name": "Gemini Omni 1.2 Flash (720p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0535,
      "einheit": "second",
      "media": true,
      "hinweis": "720p $0.0535/s · 1080p $0.0802/s · 4k $0.1605/s",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "4K",
      "dauer": 15,
      "refmax": 6,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "ton",
        "4k"
      ]
    },
    "media-seedance-2-6": {
      "anbieter": "loopling",
      "roh_id": "seedance-2.6",
      "name": "Seedance 2.6 (720p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.169,
      "einheit": "second",
      "media": true,
      "hinweis": "720p $0.1690/s · 1080p $0.4790/s · 4k $0.7783/s",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "4K",
      "dauer": 30,
      "refmax": 30,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "v2v",
        "audio_in",
        "ton",
        "4k"
      ],
      "vorher": 0.1945
    },
    "media-seedance-2-6-flash": {
      "anbieter": "loopling",
      "roh_id": "seedance-2.6-flash",
      "name": "Seedance 2.6 Flash (480p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0384,
      "einheit": "second",
      "media": true,
      "hinweis": "480p $0.0384/s · 720p $0.0781/s · 1080p $0.1571/s",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "1080p",
      "dauer": 30,
      "refmax": 10,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "v2v",
        "audio_in",
        "ton"
      ]
    },
    "media-muse-video-2": {
      "anbieter": "loopling",
      "roh_id": "muse-video-2",
      "name": "Muse Video 2 (720p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0616,
      "einheit": "second",
      "media": true,
      "hinweis": "720p $0.0616/s · → 2027-01-01: 720p $0.0800",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "720p",
      "dauer": 30,
      "refmax": 20,
      "faeh": [
        "t2v",
        "start",
        "ref",
        "ton"
      ]
    },
    "media-kling-4-5": {
      "anbieter": "loopling",
      "roh_id": "kling-4.5",
      "name": "Kling 4.5 (480p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0295,
      "einheit": "second",
      "media": true,
      "hinweis": "480p $0.0295/s · 1080p $0.1398/s",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "1080p",
      "dauer": 45,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ton"
      ],
      "vorher": 0.0377
    },
    "media-kling-4-0": {
      "anbieter": "loopling",
      "roh_id": "kling-4.0",
      "name": "Kling 4.0 (720p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0905,
      "einheit": "second",
      "media": true,
      "hinweis": "720p $0.0905/s · 1080p $0.1355/s",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "1080p",
      "dauer": 30,
      "refmax": 10,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "v2v",
        "ton"
      ],
      "vorher": 0.1208
    },
    "media-seedance-2-0-mini": {
      "anbieter": "loopling",
      "roh_id": "seedance-2.0-mini",
      "name": "Seedance 2.0 Mini (480p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.027,
      "einheit": "second",
      "media": true,
      "hinweis": "480p $0.0270/s · 720p $0.0582/s",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "720p",
      "dauer": 15,
      "refmax": 9,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "v2v",
        "audio_in",
        "ton"
      ]
    },
    "media-happywan": {
      "anbieter": "loopling",
      "roh_id": "happywan",
      "name": "HappyWan (480p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0385,
      "einheit": "second",
      "media": true,
      "hinweis": "480p $0.0385/s · 720p $0.0770/s · 1080p $0.1540/s",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "1080p",
      "dauer": 45,
      "refmax": 50,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "v2v",
        "audio_in",
        "ton"
      ]
    },
    "media-magi-2": {
      "anbieter": "loopling",
      "roh_id": "magi-2",
      "name": "MAGI-2 (1080p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0616,
      "einheit": "second",
      "media": true,
      "hinweis": "1080p $0.0616/s",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "1080p",
      "dauer": 30,
      "refmax": 10,
      "faeh": [
        "t2v",
        "ref",
        "v2v",
        "audio_in",
        "ton"
      ]
    },
    "media-seedance-2-5-flash": {
      "anbieter": "loopling",
      "roh_id": "seedance-2.5-flash",
      "name": "Seedance 2.5 Flash (480p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0517,
      "einheit": "second",
      "media": true,
      "hinweis": "480p $0.0517/s · 720p $0.1164/s",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "720p",
      "dauer": 30,
      "refmax": 10,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "v2v",
        "audio_in",
        "ton"
      ]
    },
    "media-seedance-2-5": {
      "anbieter": "loopling",
      "roh_id": "seedance-2.5",
      "name": "Seedance 2.5 (480p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0775,
      "einheit": "second",
      "media": true,
      "hinweis": "480p $0.0775/s · 720p $0.1745/s · 1080p $0.4150/s · 4k $0.7035/s",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "4K",
      "dauer": 30,
      "refmax": 30,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "v2v",
        "audio_in",
        "ton",
        "4k"
      ],
      "vorher": 0.0791
    },
    "media-seedance-2-0": {
      "anbieter": "loopling",
      "roh_id": "seedance-2.0",
      "name": "Seedance 2.0 (480p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0541,
      "einheit": "second",
      "media": true,
      "hinweis": "480p $0.0541/s · 720p $0.1164/s · 1080p $0.2881/s · 4k $0.5987/s",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "4K",
      "dauer": 15,
      "refmax": 9,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "v2v",
        "audio_in",
        "ton",
        "4k"
      ]
    },
    "media-seedance-2-0-fast": {
      "anbieter": "loopling",
      "roh_id": "seedance-2.0-fast",
      "name": "Seedance 2.0 Fast (480p+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "video"
      ],
      "media_preis": 0.0375,
      "einheit": "second",
      "media": true,
      "hinweis": "480p $0.0375/s · 720p $0.0810/s",
      "url": "https://loopling.ai/developers/pricing",
      "aufl": "720p",
      "dauer": 15,
      "refmax": 9,
      "faeh": [
        "t2v",
        "start",
        "ende",
        "ref",
        "v2v",
        "audio_in",
        "ton"
      ],
      "vorher": 0.0433
    },
    "media-nano-banana-3": {
      "anbieter": "loopling",
      "roh_id": "nano-banana-3",
      "name": "Nano Banana 3 (1K+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0258,
      "einheit": "image",
      "media": true,
      "hinweis": "1K $0.0258 · 2K $0.0388",
      "url": "https://loopling.ai/developers/pricing",
      "faeh": [
        "t2i",
        "edit",
        "multiref"
      ]
    },
    "media-seedream-5-5": {
      "anbieter": "loopling",
      "roh_id": "seedream-5.5",
      "name": "Seedream 5.5 (1.5K+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0154,
      "einheit": "image",
      "media": true,
      "hinweis": "1.5K $0.0154 · 2K $0.0269 · 3K $0.0608",
      "url": "https://loopling.ai/developers/pricing",
      "faeh": [
        "t2i",
        "edit",
        "multiref"
      ]
    },
    "media-seedream-5-0-pro": {
      "anbieter": "loopling",
      "roh_id": "seedream-5.0-pro",
      "name": "Seedream 5.0 Pro (1.5K+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0346,
      "einheit": "image",
      "media": true,
      "hinweis": "1.5K $0.0346 · 2K $0.0693",
      "url": "https://loopling.ai/developers/pricing",
      "faeh": [
        "t2i",
        "edit",
        "multiref"
      ]
    },
    "media-seedream-5-0-flash": {
      "anbieter": "loopling",
      "roh_id": "seedream-5.0-flash",
      "name": "Seedream 5.0 Flash (1.5K+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0138,
      "einheit": "image",
      "media": true,
      "hinweis": "1.5K $0.0138 · 2K $0.0138",
      "url": "https://loopling.ai/developers/pricing",
      "faeh": [
        "t2i",
        "edit",
        "multiref"
      ]
    },
    "media-seedream-5-0-lite": {
      "anbieter": "loopling",
      "roh_id": "seedream-5.0-lite",
      "name": "Seedream 5.0 Lite (2K+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0269,
      "einheit": "image",
      "media": true,
      "hinweis": "2K $0.0269 · 4K $0.0269",
      "url": "https://loopling.ai/developers/pricing",
      "faeh": [
        "t2i",
        "edit",
        "multiref"
      ]
    },
    "media-seedream-4-5": {
      "anbieter": "loopling",
      "roh_id": "seedream-4.5",
      "name": "Seedream 4.5 (2K+)",
      "entwickler": "",
      "context": 0,
      "in": null,
      "out": null,
      "typ": [
        "bild"
      ],
      "media_preis": 0.0308,
      "einheit": "image",
      "media": true,
      "hinweis": "2K $0.0308 · 4K $0.0308",
      "url": "https://loopling.ai/developers/pricing",
      "faeh": [
        "t2i",
        "edit",
        "multiref"
      ]
    }
  }
};
