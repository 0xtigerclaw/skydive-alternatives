# SkyIndex 🪂

Compare **279 Skydive alternatives and related projects** by platform, model choice and local inference.

[**Browse the directory**](https://0xtigerclaw.github.io/skydive-alternatives/) · [Bring your own model](https://0xtigerclaw.github.io/skydive-alternatives/?support=Yes) · [Local inference](https://0xtigerclaw.github.io/skydive-alternatives/?local=Yes) · [Full GitHub table](#full-index)

Search by repository, owner or model. Expand a row on the site for compatibility notes. Export the filtered results as CSV or share the filtered URL.

[**SkyBench results**](https://0xtigerclaw.github.io/skybench/) compare ten agent and model combinations on the same five fictional job applications. See accuracy, time and cost per correct form, or [run the benchmark yourself](https://github.com/0xtigerclaw/skybench#test-your-own-agent).

## December 23 review

These 12 projects were checked against their documentation. The local inference filter includes tools that run only part of a workflow locally.

| Project | Local inference | What to know |
| --- | --- | --- |
| [SkyBridge](https://github.com/OpenGCUA/SkyBridge#readme) | Yes | The macOS menu bar app connects the official Skydive client to a custom agent server. The included demo server supports local endpoints. Its offline simulation uses fixed responses. |
| [Fast urPal](https://github.com/Sh1fuIs/urPal#readme) | No | Two Gemini Live sessions can compare websites side by side on Windows. Each session uses the Google API quota for your key. |
| [Linger-Skydive](https://github.com/simplexai-labs/linger-skydive#readme) | Yes | The standalone macOS plugin can use a local vision server. The project still describes one-click integration with Linger Desktop as planned. |
| [Jonathan](https://github.com/SiddharthDevmurari/Jonathan#readme) | Yes | Windows voice control in English, Hindi and Hinglish. Only planning can run through Ollama, after a qualification test. Jonathan falls back to Gemini if the local planner fails. |
| [Echo](https://github.com/deegolol/echo#readme) | Yes | On Windows 11, Echo Vision 1 locates controls locally. With a hosted planner, screenshots and text go to the provider. The experimental Qwen4 option handles both planning and clicks locally. |
| [FlashCUA](https://github.com/Pranjal2041/FlashCUA#readme) | Unknown | Research clients for macOS and Linux. The local demo uses scripted replies. The live guide uses paid Modal GPUs and saves screenshots and prompts by default. Check licensing before reuse. |
| [Kalino](https://github.com/anycua/kalino#readme) | Yes | Version 0.2.0 covers Apple silicon, Linux X11 and Windows x64. Speech recognition runs locally. Hosted models receive screenshots and transcribed commands. |
| [Ironpet](https://github.com/irtazahashmi/ironpet#readme) | Unknown | Coding agent companion for monitoring sessions and reviewing approvals. The iPhone and Apple Watch apps pair with a Mac. Local voice and memory do not establish local planning. |
| [Superdive](https://github.com/Siim/superdive#readme) | Yes | For Apple silicon on macOS 26 or later. MLX or Ollama can make local screen decisions. Longer tasks use a separate planning agent. Supports English and Estonian. |
| [RoomKit OSKV](https://github.com/roomkit-live/roomkit-oskv#readme) | Yes | The source build accepts a loopback server with vision, streaming and tool support. Speech recognition runs locally. Hosted providers receive screen images and context. Windows support is in preview. |
| [Oxidive](https://github.com/nhtera/oxidive#readme) | Yes | Uses macOS Accessibility to find controls. Gemini Live is the default planner. Choose a local endpoint for planning and check the separate voice and MCP settings. |
| [Updraft](https://github.com/supunsandeepa97/updraft#readme) | No | Windows 10 and 11 tray app with Dry-run, Guide and Drive modes. The project describes its executable as unsigned. Screen images, audio and text go to Google’s Gemini API. |

## Computer-Use Models

[Explore 20 model entries](https://0xtigerclaw.github.io/skydive-alternatives/?list=models) · [Local models](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&mode=Local) · [All local-capable projects](https://0xtigerclaw.github.io/skydive-alternatives/?local=Yes)

Each model links to setup instructions and primary sources. Local refers to the listed role. Conditional entries require an extra checkpoint or a compatible runtime. A custom integration requires your own adapter. A model that points at a button still needs a separate agent to manage the task.

| Model | Role | Runs locally | Runtime | Documented agent |
| --- | --- | --- | --- | --- |
| [Sleight-2B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=sleight-2b) | Desktop actions | Yes | MLX, Transformers | Atlas |
| [SkyCUA-27B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=skycua-27b) | Desktop actions | Yes | vLLM, Transformers | SkyCUA |
| [DeskForge-Gemma4-E4B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=deskforge) | Grounding | Yes | vLLM, Transformers | Custom integration |
| [DeskForge-Gemma4-E4B GGUF](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=deskforge-gguf) | Grounding | Conditional | llama.cpp | Custom integration |
| [Qwen3-VL 2B Instruct](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=qwen3-vl-2b) | Vision planner | Yes | Built-in, Ollama | Opensky |
| [Qwen3-VL 4B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=qwen3-vl-4b) | Vision planner | Yes | Ollama | OpenDive (sourabhsinha396), Opensky |
| [Dexter-1 0.8B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=dexter) | Pointer control | Yes | MLX, PyTorch | Freefall, OpenSkydive (Steelman), OpenPeeP |
| [Deixis 0.8B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=deixis-tiny) | Grounding | Yes | Ollama | localdive |
| [Qwen3.5 2B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=qwen35-tiny) | Vision planner | Yes | Ollama | localdive |
| [Deixis 4B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=deixis-balanced) | Grounding | Yes | Ollama | localdive |
| [Qwen3.5 4B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=qwen35-balanced) | Vision planner | Yes | Ollama | localdive |
| [LFM3-VL 2B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=lfm3) | Vision planner | Yes | Ollama, LM Studio | localdive |
| [UI-TARS 1.5 7B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=ui-tars) | Desktop actions | Yes | vLLM, Transformers | UI-TARS Desktop |
| [OpenCUA 7B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=opencua) | Desktop actions | Yes | vLLM, Transformers | OpenCUA reference agent |
| [GUI-Actor 2B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=gui-actor) | Grounding | Yes | PyTorch, Transformers | Custom integration |
| [ShowUI 2B](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=showui) | Grounding | Yes | Transformers, PyTorch | Custom integration |
| [Gemma 4 12B Browser Agent Run 14](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=run14) | Browser actions | Conditional | Transformers, PEFT | Custom integration |
| [FunctionGemma 270M](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=functiongemma) | Tool routing | Yes | Ollama, Transformers | Custom integration |
| [Echo Vision 1](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=echo-vision-1) | Grounding | Yes | llama.cpp | Echo |
| [Gemini Live](https://0xtigerclaw.github.io/skydive-alternatives/?list=models&model=gemini-live) | Realtime voice | No | Google API | iCode Dive, Opensky, Oxidive, Fast urPal |

## Windows local setup

[Compare the 8 Windows guides with local models](https://0xtigerclaw.github.io/skydive-alternatives/?list=setup&platform=Windows&local=Yes) · [All setup guides](https://0xtigerclaw.github.io/skydive-alternatives/?list=setup) · [iPhone options](#iphone-options)

For the simplest install, use **Opensky** and choose **Keep it on this PC**. If you already have Ollama, **OpenDive by sourabhsinha396** lets you select a local vision model. A local planner can still use remote speech or verification. Check every active provider before sharing a screen.

| Project | Local planner | Model or service | Setup | Release checked |
| --- | --- | --- | --- | --- |
| [Freefall](https://github.com/walidboulanouar/freefall/blob/67d375713405aab12cea4bc5eadab121d822af71/README.md) · walidboulanouar | **Yes** | Ollama planner | Windows x64 MSI · unsigned preview | [v0.3.0](https://github.com/walidboulanouar/freefall/releases/tag/v0.3.0) |
| [Opensky](https://github.com/saadkamal/opensky/blob/5c2ade734129fccf3c625f95fe31f2262b5455cc/docs/local.md) · saadkamal | **Yes** | Built-in Qwen3-VL 2B | Signed x64 EXE or portable ZIP | [v0.9.9](https://github.com/saadkamal/opensky/releases/tag/v0.9.9) |
| [DeskDive](https://github.com/lymvista/DeskDive/blob/50f0b03a6792bba593bbe6c72013dd4a2f12b6db/docs/configuration.md) · lymvista | **Yes** | Ollama + optional Whisper | Windows x64 ZIP · Rust CLI | [v0.4.2](https://github.com/lymvista/DeskDive/releases/tag/v0.4.2) |
| [iCode Dive](https://github.com/icodehq/icode-dive/blob/863e63f98e53462cb5e126db66bda1ebf959693a/README.md) · icodehq | **No** | Hosted realtime voice | Windows x64 EXE · unsigned builds | [v0.5.7](https://github.com/icodehq/icode-dive/releases/tag/v0.5.7) |
| [localdive](https://github.com/EschatiaLabs/localdive/blob/cc99a8bb12fb1592421b7d0d9be670f18c0f488a/README.md) · EschatiaLabs | **Yes** | Ollama + local speech | Windows · Scoop, npm or pipx | [v0.2.5](https://github.com/EschatiaLabs/localdive/releases/tag/v0.2.5) |
| [Dive Makeup](https://github.com/web-casa/divemakeup/blob/56f29b57d9ab7266b5fa34ed3cce9af9509fbb7d/README.md) · web-casa | **Yes** | Local Engine | Windows 10/11 · x64 or ARM64 ZIP | [v0.7.12](https://github.com/web-casa/divemakeup/releases/tag/v0.7.12) |
| [OpenDive](https://github.com/sourabhsinha396/opendive/blob/b4bbcde1ea471039c50b90dae9d7d5d7d543be62/README.md) · sourabhsinha396 | **Yes** | Ollama + local voice | Windows x64 MSI | [v0.1.7](https://github.com/sourabhsinha396/opendive/releases/tag/v0.1.7) |
| [Agent S](https://github.com/simular-ai/Agent-S/pull/268) · simular-ai | **Yes** | Ollama in Windows preview | Windows 10/11 x64 · EXE or portable ZIP | [v0.3.21](https://github.com/simular-ai/Agent-S/releases/tag/v0.3.21) |
| [UFO](https://github.com/microsoft/UFO/blob/eae3c0a8d168c47cb10df0652e293e092eda1078/documents/docs/configuration/models/ollama.md) · microsoft | **Yes** | Ollama for both agents | Windows · Python source install | [v3.0.10](https://github.com/microsoft/UFO/releases/tag/v3.0.10) |

Expand a project for setup steps. Try the first request in a blank document and keep the stop control accessible.

<details>
<summary>Freefall · Desktop agent · Ollama planner</summary>

The Windows client is in preview. A local planner can still use a hosted voice or decision service. The CLI dry run below uses typed input and a local decider.

1. Check the MSI against the release checksums. For the CLI path, follow the repository’s Python installation guide and confirm `freefall doctor` works.
2. Start Ollama and download the local vision model with `ollama pull qwen3-vl:4b`. The planner uses the provider prefix ollama: followed by the model ID.
3. Open an empty editor and try `freefall run --dry-run --provider ollama:qwen3-vl:4b --decider local --text "Find the File menu"`. Check the listed services before sharing a screen. Dry run prevents real actions, not capture.

[Instructions](https://github.com/walidboulanouar/freefall/blob/67d375713405aab12cea4bc5eadab121d822af71/README.md) · [Commit checked 2026-12-18](https://github.com/walidboulanouar/freefall/commit/67d375713405aab12cea4bc5eadab121d822af71) · MIT

</details>

<details>
<summary>Opensky · Desktop agent · Built-in Qwen3-VL 2B</summary>

Start here for Windows. The built-in option runs vision and speech on your PC after one download. Live cloud connections send data to their providers.

1. Install the signed Windows x64 build. In setup choose “Keep it on this PC” and finish the 1.9 GB download.
2. Try pointing at a button in an empty editor while disconnected. No Ollama installation or API key is required for this mode.
3. For a different model, start Ollama on the same PC and run `ollama pull qwen3-vl:2b-instruct`. In Settings → Your AI → Switch, choose “Connect your own server”. Enter `http://localhost:11434/v1`, connect, select the model and press Continue.

[Instructions](https://github.com/saadkamal/opensky/blob/5c2ade734129fccf3c625f95fe31f2262b5455cc/docs/local.md) · [Commit checked 2026-12-22](https://github.com/saadkamal/opensky/commit/5c2ade734129fccf3c625f95fe31f2262b5455cc) · MIT

</details>

<details>
<summary>DeskDive · Desktop agent · Ollama + optional Whisper</summary>

The brain reads the screenshot. Speech, decision checks, pointer positioning and verification can all use separate backends.

1. Start Ollama with an installed vision model. Extract the Windows ZIP and open PowerShell in the directory containing deskdive.exe.
2. Run `.\deskdive.exe ui`. Under Models, set the brain provider to Ollama and supply the exact model ID shown by `ollama list`. Use the local server on this PC.
3. Start with speech disabled, decide set to local, motor to direct and verify to os. Use step_confirm for individual approvals. Run `.\deskdive.exe doctor --json` and try `.\deskdive.exe run --text-only` before configuring local Whisper.

[Instructions](https://github.com/lymvista/DeskDive/blob/50f0b03a6792bba593bbe6c72013dd4a2f12b6db/docs/configuration.md) · [Commit checked 2026-12-22](https://github.com/lymvista/DeskDive/commit/50f0b03a6792bba593bbe6c72013dd4a2f12b6db) · MIT OR Apache-2.0

</details>

<details>
<summary>iCode Dive · Coding assistant · Hosted realtime voice</summary>

The live session needs a hosted realtime model. A local coding agent or the offline mock does not replace this connection.

1. Check the Windows build and follow the project’s installation instructions. Pick Qwen Omni Realtime or Gemini Live in onboarding.
2. Configure the selected service and review microphone and active-window sharing before connecting a coding agent. Use mock mode only for development checks.

[Instructions](https://github.com/icodehq/icode-dive/blob/863e63f98e53462cb5e126db66bda1ebf959693a/README.md) · [Commit checked 2026-12-22](https://github.com/icodehq/icode-dive/commit/863e63f98e53462cb5e126db66bda1ebf959693a) · Apache-2.0

</details>

<details>
<summary>localdive · Desktop agent · Ollama + local speech</summary>

The default profiles use local models for planning, decisions, pointing and speech. A custom decision endpoint must return first-token log probabilities.

1. Install and start Ollama 0.12.11 or newer. With npm installed, run `npm install -g localdive` in PowerShell. The project also lists Scoop and pipx installation paths.
2. Run `localdive setup`, select a profile for your hardware and let the models download. Check the installation with `localdive doctor`.
3. Start `localdive up`. It listens in the background. In a second terminal try `localdive do "Show me the File menu" --show` with an empty editor visible. Mute or quit from the tray when done.

[Instructions](https://github.com/EschatiaLabs/localdive/blob/cc99a8bb12fb1592421b7d0d9be670f18c0f488a/README.md) · [Commit checked 2026-12-22](https://github.com/EschatiaLabs/localdive/commit/cc99a8bb12fb1592421b7d0d9be670f18c0f488a) · Apache-2.0

</details>

<details>
<summary>Dive Makeup · Desktop tutor · Local Engine</summary>

Local Engine can serve multiple roles. Realtime voice and external model slots can still use hosted services.

1. Use the matching portable Windows archive. Open Control Center → Local Engine and choose the built-in server or connect Ollama or LM Studio running on your PC.
2. Load a vision-capable model. Check the Primary, Decision, Grounding and Planner selections in Model Studio. Set each active role to a local backend.
3. Start with text and read-only guidance on a test window. A working offline sandbox alone does not verify that a live model is local.

[Instructions](https://github.com/web-casa/divemakeup/blob/56f29b57d9ab7266b5fa34ed3cce9af9509fbb7d/README.md) · [Commit checked 2026-12-22](https://github.com/web-casa/divemakeup/commit/56f29b57d9ab7266b5fa34ed3cce9af9509fbb7d) · Apache-2.0

</details>

<details>
<summary>OpenDive · Desktop agent · Ollama + local voice</summary>

This is the Rust app by sourabhsinha396. Its Ollama option supports local model and voice processing.

1. Start Ollama, then download a vision model with `ollama pull qwen3-vl:4b`. Check its name with `ollama list`.
2. Install the Windows MSI. Choose Add a model → Ollama and select qwen3-vl:4b.
3. Try a harmless pointing request on a test window. Press Escape to interrupt. Other model choices may use a cloud service.

[Instructions](https://github.com/sourabhsinha396/opendive/blob/b4bbcde1ea471039c50b90dae9d7d5d7d543be62/README.md) · [Commit checked 2026-12-18](https://github.com/sourabhsinha396/opendive/commit/b4bbcde1ea471039c50b90dae9d7d5d7d543be62) · MIT

</details>

<details>
<summary>Agent S · Desktop agent · Ollama in Windows preview</summary>

The Windows development notes describe local inference and a private desktop. A private workspace can also use a cloud model. Available options depend on the build.

1. Install the Windows x64 desktop release. Check Settings for Ollama support. If the option is missing, consult the Windows preview notes before proceeding.
2. Use Private for a separate desktop. Follow the WSL 2 setup checklist and choose Ollama as the provider in New agent. Select a vision model that fits available memory.
3. Confirm the provider and computer before trying a task in the isolated workspace. Avoid selecting OpenRouter for a local run.

[Instructions](https://github.com/simular-ai/Agent-S/pull/268) · [Commit checked 2026-12-21](https://github.com/simular-ai/Agent-S/commit/ca469cb70a134e8777482e812e199f1d0bea4acc) · Apache-2.0

</details>

<details>
<summary>UFO · Research framework · Ollama for both agents</summary>

Microsoft’s UFO² uses a host agent and an app agent. Configure both locally. The project calls for a context window of at least 20,000 tokens.

1. Follow the UFO² Windows quick start to install the Python dependencies. Start Ollama and pull a vision-capable model. Use the model guide to configure a 32,768-token context with a Modelfile.
2. Create `config/ufo/agents.yaml` from the template if needed. In both HOST_AGENT and APP_AGENT set API_TYPE to ollama and API_BASE to `http://localhost:11434`.
3. Set API_MODEL to the exact extended-context model ID and API_KEY to the placeholder ollama. Enable VISUAL_MODE only for vision models. Start a supervised test with `python -m ufo --task local_test`.

[Instructions](https://github.com/microsoft/UFO/blob/eae3c0a8d168c47cb10df0652e293e092eda1078/documents/docs/configuration/models/ollama.md) · [Commit checked 2026-10-14](https://github.com/microsoft/UFO/commit/eae3c0a8d168c47cb10df0652e293e092eda1078) · MIT

</details>

## iPhone options

[See iPhone guides](https://0xtigerclaw.github.io/skydive-alternatives/?list=setup&platform=iOS). Five projects control the phone. Pocketdive and Scubadive connect to a Mac. None of these seven documents a fully on-device iPhone planner. Check which service receives screen and voice data before pairing.

| Project | Local planner | Model or service | Setup | Release checked |
| --- | --- | --- | --- | --- |
| [Pocketdive](https://github.com/Samraaj/Pocketdive/blob/8ed41e569441a751750bcad7a55aaf4cd1b4b985/README.md) · Samraaj | **No** | Remote Mac session | iPhone browser + Mac app | [No GitHub release](https://github.com/Samraaj/Pocketdive/releases) |
| [skydive-ios](https://github.com/JuanQuenga/skydive-ios/blob/10456012c84261a648005dc594c07bde4c5a5370/README.md) · JuanQuenga | **No** | ChatGPT account | iOS 27 · physical iPhone, Xcode 27 | [No GitHub release](https://github.com/JuanQuenga/skydive-ios/releases) |
| [Mobile Dive](https://github.com/PallavAg/mobile-dive/blob/cff8df9c08cb0ce01e50ca4de4275b73286fecd8/README.md) · PallavAg | **No** | ChatGPT account | iOS 27+ · TestFlight or source | [No GitHub release](https://github.com/PallavAg/mobile-dive/releases) |
| [Stardive](https://github.com/DanielOu1208/stardive/blob/9b6167355567ea8e61b223c3ab4e98c788dea256/README.md) · DanielOu1208 | **No** | OpenRouter vision model | iOS 27 · two signed IPAs or Xcode | [v0.1.0-beta.2](https://github.com/DanielOu1208/stardive/releases/tag/v0.1.0-beta.2) |
| [MuseDive](https://github.com/notef-neighbor/musedive-iphone/blob/9f3711b1d737d3bac5d25921c0e21f6240822515/README.md) · notef-neighbor | **No** | Muse + Bluetooth hardware | iOS 27+ · App Store or signed IPA | [ios-v0.1.3-build12](https://github.com/notef-neighbor/musedive-iphone/releases/tag/ios-v0.1.3-build12) |
| [Scubadive](https://github.com/HamedMP/scubadive/blob/c97c3f88681d38292e8c57642a9a15999491c70d/README.md) · HamedMP | **No** | Mac drawing and voice | iOS 17+ · Xcode + Mac app | [v0.1.0-alpha.6](https://github.com/HamedMP/scubadive/releases/tag/v0.1.0-alpha.6) |
| [SkyPhone](https://github.com/anandx/skydive-ios/blob/6470130451b2d5246e930a66ccf7bd1a53e8a254/README.md) · anandx | **No** | ChatGPT account | iOS 27 · experimental fork | [No GitHub release](https://github.com/anandx/skydive-ios/releases) |

<details>
<summary>Pocketdive · Mac companion · Remote Mac session</summary>

Your phone shows Mac displays and can send voice or camera input. Touch gestures stay on the phone. The agent works on the Mac.

1. Run the Mac app with screen recording access. For voice commands, open Skydive on a supported ChatGPT account.
2. Scan the Mac menu QR code using your phone. Confirm the digits shown on your own phone at the Mac before sharing any display.

[Instructions](https://github.com/Samraaj/Pocketdive/blob/8ed41e569441a751750bcad7a55aaf4cd1b4b985/README.md) · [Commit checked 2026-12-16](https://github.com/Samraaj/Pocketdive/commit/8ed41e569441a751750bcad7a55aaf4cd1b4b985) · GPL-3.0-only

</details>

<details>
<summary>skydive-ios · Controls iPhone · ChatGPT account</summary>

The iPhone handles taps and typing. The screen and microphone stream to OpenAI. This client needs Skydive access.

1. Review the Xcode signing and networking requirements. Build for a physical iPhone with Developer Mode enabled.
2. Connect ChatGPT. In Phone control, follow the local network, VPN and pairing prompts. Verify the screen and touch checks before sharing a test screen.

[Instructions](https://github.com/JuanQuenga/skydive-ios/blob/10456012c84261a648005dc594c07bde4c5a5370/README.md) · [Commit checked 2026-12-19](https://github.com/JuanQuenga/skydive-ios/commit/10456012c84261a648005dc594c07bde4c5a5370) · Apache-2.0

</details>

<details>
<summary>Mobile Dive · Controls iPhone · ChatGPT account</summary>

Standalone control begins with build 14. Earlier builds may be Mac companions. The phone executes actions while OpenAI receives the display and voice.

1. Check the TestFlight build or use the source guide. Start on trusted Wi-Fi, choose Pair this iPhone and follow the Developer Mode prompts.
2. Review the temporary VPN request under Check controls. Try Test one tap, then connect a ChatGPT account with Skydive access. End the session with Stop Skydive.

[Instructions](https://github.com/PallavAg/mobile-dive/blob/cff8df9c08cb0ce01e50ca4de4275b73286fecd8/README.md) · [Commit checked 2026-12-22](https://github.com/PallavAg/mobile-dive/commit/cff8df9c08cb0ce01e50ca4de4275b73286fecd8) · MIT

</details>

<details>
<summary>Stardive · Controls iPhone · OpenRouter vision model</summary>

No Mac is needed during use. The action model receives screenshots, on-screen text and transcripts. Local dictation only affects speech.

1. Enable Developer Mode. Check both release hashes and sign the app and the iCTRL runner, or follow the Xcode build instructions.
2. Start the runner and pair the app using the project guide. In Settings → API Keys, add and test an OpenRouter key.
3. Choose a model that accepts screenshots and returns text. Check your speech provider separately before starting Talk.

[Instructions](https://github.com/DanielOu1208/stardive/blob/9b6167355567ea8e61b223c3ab4e98c788dea256/README.md) · [Commit checked 2026-12-18](https://github.com/DanielOu1208/stardive/commit/9b6167355567ea8e61b223c3ab4e98c788dea256) · Apache-2.0

</details>

<details>
<summary>MuseDive · Controls iPhone · Muse + Bluetooth hardware</summary>

A nearby ESP32 acts as the mouse and keyboard. The agent requires a Muse account. Windows pairing is marked unverified on hardware.

1. Install MuseDive and prepare a supported Bluetooth LE board using the project guide. Pair the board with your iPhone.
2. Use Muse Pair on a computer to link your Muse account. Keep the QR code private. Use Stop in MuseDive to end control, even after a call ends.

[Instructions](https://github.com/notef-neighbor/musedive-iphone/blob/9f3711b1d737d3bac5d25921c0e21f6240822515/README.md) · [Commit checked 2026-12-21](https://github.com/notef-neighbor/musedive-iphone/commit/9f3711b1d737d3bac5d25921c0e21f6240822515) · Apache-2.0

</details>

<details>
<summary>Scubadive · Mac companion · Mac drawing and voice</summary>

The companion can work as a microphone or drawing surface without a key. Live automation uses a paid OpenAI API project.

1. Build the Mac and iPhone apps from compatible releases. Follow the audio driver instructions for Mac pairing.
2. Choose WebRTC under Phone on the Mac. Select Pair Mac on your iPhone, scan the QR code and confirm. Configure Live separately for AI calls.

[Instructions](https://github.com/HamedMP/scubadive/blob/c97c3f88681d38292e8c57642a9a15999491c70d/README.md) · [Commit checked 2026-12-21](https://github.com/HamedMP/scubadive/commit/c97c3f88681d38292e8c57642a9a15999491c70d) · Apache-2.0

</details>

<details>
<summary>SkyPhone · Controls iPhone · ChatGPT account</summary>

This fork of skydive-ios shares screen and audio with OpenAI. Public TestFlight availability is unconfirmed.

1. Check the fork’s build and signing instructions for a physical phone with Developer Mode. Review its ChatGPT access requirements.
2. Complete Phone control setup and the pairing checks before trying a test screen. A local VPN handles device access only.

[Instructions](https://github.com/anandx/skydive-ios/blob/6470130451b2d5246e930a66ccf7bd1a53e8a254/README.md) · [Commit checked 2026-12-21](https://github.com/anandx/skydive-ios/commit/6470130451b2d5246e930a66ccf7bd1a53e8a254) · Apache-2.0

</details>

## What does “Any model?” mean?

| Label | What the project documents |
| --- | --- |
| **Yes** | Broad model choice through a configurable backend, custom agent server or compatible API. Models still have to meet that interface’s requirements. |
| **Limited** | A specific selection of providers, models or agent integrations. |
| **No** | The workflow depends on one service. |
| **Unknown** | Insufficient evidence to classify. |
| **N/A** | A helper, reference or other project without a selectable planner. |

**Local inference** indicates that at least one planning or decision model can run locally. Speech recognition alone does not qualify. Other steps may use a remote service. Check each project's data handling and permissions before granting access to your desktop.

## Shortlist

These 30 projects have individual setup notes on the [interactive shortlist](https://0xtigerclaw.github.io/skydive-alternatives/?list=short). Check the owner when two projects share a name.

| GitHub project | Stars | Platforms | Any model? | Models and providers | Local inference |
| --- | ---: | --- | --- | --- | --- |
| [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall#readme) | 39,216 | macOS, Windows, Linux | **Yes** | Ollama, LM Studio, vLLM, OpenAI, Claude, Gemini, OpenRouter | Yes |
| [saadkamal/opensky](https://github.com/saadkamal/opensky#readme) | 7,215 | macOS, Windows, Linux | **Yes** | Qwen3-VL, Ollama, LM Studio, ChatGPT, Gemini Live, OpenAI Realtime, OpenRouter, vLLM | Yes |
| [Anil-matcha/open-skydive](https://github.com/Anil-matcha/open-skydive#readme) | 3,980 | macOS | **Yes** | Claude, Gemini, OpenAI, DeepSeek, OpenRouter, Ollama, LM Studio, vLLM | Yes |
| [lymvista/DeskDive](https://github.com/lymvista/DeskDive#readme) | 5,083 | macOS, Windows, Linux | **Yes** | Ollama, Whisper, DeepSeek, Gemini Live, Claude, OpenAI-compatible API | Yes |
| [milind-soni/tiptour-macos](https://github.com/milind-soni/tiptour-macos#readme) | 776 | macOS | **Limited** | OpenAI Realtime, Gemini Live | Unknown |
| [icodehq/icode-dive](https://github.com/icodehq/icode-dive#readme) | 600 | macOS, Windows, Linux | **Limited** | Qwen Omni Realtime, Gemini Live | No |
| [EschatiaLabs/localdive](https://github.com/EschatiaLabs/localdive#readme) | 570 | macOS, Windows, Linux | **Yes** | Ollama, Qwen, Hermes, Deixis, OpenAI-compatible API | Yes |
| [Valen-Team/open-skydive](https://github.com/Valen-Team/open-skydive#readme) | 325 | macOS, Windows, Linux | **Yes** | Custom endpoint, Ollama, LM Studio | Yes |
| [castor639/airglide](https://github.com/castor639/airglide#readme) | 208 | macOS | **Yes** | OpenAI-compatible API, local vision models | Yes |
| [colonelpanic8/freefall](https://github.com/colonelpanic8/freefall#readme) | 194 | Windows, Linux, Android | **No** | OpenAI Skydive | No |
| [web-casa/divemakeup](https://github.com/web-casa/divemakeup#readme) | 1,322 | macOS, Windows, Linux | **Yes** | Ollama, LM Studio, llama-server, AMD Lemonade, Qwen Omni, Gemini Live, OpenAI | Yes |
| [Steelman-Labs/open-skydive](https://github.com/Steelman-Labs/open-skydive#readme) | 173 | macOS | **Yes** | OpenAI Responses API, Dexter-1 | Unknown |
| [zicojiao/opendive](https://github.com/zicojiao/opendive#readme) | 167 | macOS | **No** | Gemini Live | No |
| [MiG-NJU/MiniSkydive](https://github.com/MiG-NJU/MiniSkydive#readme) | 158 | macOS | **Yes** | OpenAI-compatible vision API, OpenAI Realtime, Gemini Live | Unknown |
| [nafisfaysal/OpenSkydive](https://github.com/nafisfaysal/OpenSkydive#readme) | 151 | macOS | **Limited** | Apple Intelligence, Qwen, Ollama, OpenAI, Claude, Gemini | Yes |
| [TianyuCodings/NanoSkydive](https://github.com/TianyuCodings/NanoSkydive#readme) | 145 | macOS, Linux | **Yes** | OpenRouter, OpenAI-compatible vision API | Unknown |
| [bigai-nlco/Doppio](https://github.com/bigai-nlco/Doppio#readme) | 114 | macOS | **Limited** | OpenRouter, OpenAI, local decision server | Yes |
| [kenveroworks/benson](https://github.com/kenveroworks/benson#readme) | 110 | macOS | **Yes** | Claude, OpenAI, OpenRouter, Ollama, LM Studio, MLX, vLLM | Yes |
| [ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive#readme) | 105 | macOS, Windows, Linux | **Yes** | OpenRouter, Claude, OpenAI, Gemini, Ollama, LM Studio | Yes |
| [BOT-HARI-01/opendive](https://github.com/BOT-HARI-01/opendive#readme) | 102 | Linux, macOS, Windows | **Yes** | Gemini Live, OpenAI Realtime, OpenRouter, Ollama, custom gateway | Yes |
| [Abhishek764/opensky](https://github.com/Abhishek764/opensky#readme) | 74 | Windows, macOS, Linux | **Yes** | OpenAI-compatible vision API | Unknown |
| [carbongotfound/altitude](https://github.com/carbongotfound/altitude#readme) | 68 | macOS | **Yes** | Claude Code, Codex, Gemini, OpenRouter, Ollama, LM Studio, MLX | Yes |
| [zqkra/cloudglide](https://github.com/zqkra/cloudglide#readme) | 53 | macOS | **Limited** | Claude Code, Codex, OpenRouter, Claude, Gemini, ACP | Unknown |
| [UllrAI/OpenSkydive](https://github.com/UllrAI/OpenSkydive#readme) | 47 | macOS | **Limited** | OpenRouter | Unknown |
| [Rikinshah787/open-skydive](https://github.com/Rikinshah787/open-skydive#readme) | 34 | macOS | **Yes** | Ollama, Claude, Gemini Live, OpenAI Realtime, OpenRouter | Yes |
| [Nexting-ai/open-skydive](https://github.com/Nexting-ai/open-skydive#readme) | 23 | macOS | **Limited** | Codex, Claude Code, MCP, ACP | Yes |
| [starixs/SeedDive](https://github.com/starixs/SeedDive#readme) | 22 | macOS, Windows, Linux | **No** | Starixs service | No |
| [OpenGCUA/SkyBridge](https://github.com/OpenGCUA/SkyBridge#readme) | 20 | macOS | **Yes** | Custom server, Ollama, LM Studio, vLLM, OpenAI, Claude, Gemini, DeepSeek, OpenRouter, DashScope | Yes |
| [the-ternellius/OpenPeeP](https://github.com/the-ternellius/OpenPeeP#readme) | 11 | macOS | **Limited** | Claude, OpenAI, Cerebras, DeepSeek, Ollama | Yes |
| [promptadvisers/hover](https://github.com/promptadvisers/hover#readme) | 180 | macOS, Windows, Linux | **Yes** | Ollama, LM Studio, Gemini, OpenAI, Anthropic, OpenAI-compatible API, Codex, Claude Code | Yes |

## Full index

Includes experiments, clients, research and companion utilities. Inclusion does not imply endorsement, a particular license or a maintained release.

| GitHub project | Stars | Platforms | Any model? | Models and providers | Local inference |
| --- | ---: | --- | --- | --- | --- |
| [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall#readme) | 39,216 | macOS, Windows, Linux | **Yes** | Ollama, LM Studio, vLLM, OpenAI, Claude, Gemini, OpenRouter | Yes |
| [saadkamal/opensky](https://github.com/saadkamal/opensky#readme) | 7,215 | macOS, Windows, Linux | **Yes** | Qwen3-VL, Ollama, LM Studio, ChatGPT, Gemini Live, OpenAI Realtime, OpenRouter, vLLM | Yes |
| [Anil-matcha/open-skydive](https://github.com/Anil-matcha/open-skydive#readme) | 3,980 | macOS | **Yes** | Claude, Gemini, OpenAI, DeepSeek, OpenRouter, Ollama, LM Studio, vLLM | Yes |
| [lymvista/DeskDive](https://github.com/lymvista/DeskDive#readme) | 5,083 | macOS, Windows, Linux | **Yes** | Ollama, Whisper, DeepSeek, Gemini Live, Claude, OpenAI-compatible API | Yes |
| [milind-soni/tiptour-macos](https://github.com/milind-soni/tiptour-macos#readme) | 776 | macOS | **Limited** | OpenAI Realtime, Gemini Live | Unknown |
| [molly554/whiteboard-ai-tutor](https://github.com/molly554/whiteboard-ai-tutor#readme) | 630 | Unknown | **Yes** | Configurable tutor model | Unknown |
| [icodehq/icode-dive](https://github.com/icodehq/icode-dive#readme) | 600 | macOS, Windows, Linux | **Limited** | Qwen Omni Realtime, Gemini Live | No |
| [EschatiaLabs/localdive](https://github.com/EschatiaLabs/localdive#readme) | 570 | macOS, Windows, Linux | **Yes** | Ollama, Qwen, Hermes, Deixis, OpenAI-compatible API | Yes |
| [lynote-ai/ai-study-agent](https://github.com/lynote-ai/ai-study-agent#readme) | 378 | Unknown | **Yes** | OpenAI-compatible API | Unknown |
| [Valen-Team/open-skydive](https://github.com/Valen-Team/open-skydive#readme) | 325 | macOS, Windows, Linux | **Yes** | Custom endpoint, Ollama, LM Studio | Yes |
| [castor639/airglide](https://github.com/castor639/airglide#readme) | 208 | macOS | **Yes** | OpenAI-compatible API, local vision models | Yes |
| [colonelpanic8/freefall](https://github.com/colonelpanic8/freefall#readme) | 194 | Windows, Linux, Android | **No** | OpenAI Skydive | No |
| [web-casa/divemakeup](https://github.com/web-casa/divemakeup#readme) | 1,322 | macOS, Windows, Linux | **Yes** | Ollama, LM Studio, llama-server, AMD Lemonade, Qwen Omni, Gemini Live, OpenAI | Yes |
| [LambdaHumanoid/Awesome-skydive-robotics](https://github.com/LambdaHumanoid/Awesome-skydive-robotics#readme) | 178 | Unknown | **N/A** | Research or reference | N/A |
| [Steelman-Labs/open-skydive](https://github.com/Steelman-Labs/open-skydive#readme) | 173 | macOS | **Yes** | OpenAI Responses API, Dexter-1 | Unknown |
| [Samraaj/Pocketdive](https://github.com/Samraaj/Pocketdive#readme) | 226 | iOS, macOS | **No** | OpenAI Skydive | No |
| [zicojiao/opendive](https://github.com/zicojiao/opendive#readme) | 167 | macOS | **No** | Gemini Live | No |
| [howtomakeaname/dsh-cua-turbo](https://github.com/howtomakeaname/dsh-cua-turbo#readme) | 161 | macOS | **Limited** | DeepSeek Harness | Unknown |
| [TKasperczyk/jarvis-arc](https://github.com/TKasperczyk/jarvis-arc#readme) | 161 | Windows | **N/A** | Firmware and research | N/A |
| [MiG-NJU/MiniSkydive](https://github.com/MiG-NJU/MiniSkydive#readme) | 158 | macOS | **Yes** | OpenAI-compatible vision API, OpenAI Realtime, Gemini Live | Unknown |
| [nafisfaysal/OpenSkydive](https://github.com/nafisfaysal/OpenSkydive#readme) | 151 | macOS | **Limited** | Apple Intelligence, Qwen, Ollama, OpenAI, Claude, Gemini | Yes |
| [TianyuCodings/NanoSkydive](https://github.com/TianyuCodings/NanoSkydive#readme) | 145 | macOS, Linux | **Yes** | OpenRouter, OpenAI-compatible vision API | Unknown |
| [bigai-nlco/Doppio](https://github.com/bigai-nlco/Doppio#readme) | 114 | macOS | **Limited** | OpenRouter, OpenAI, local decision server | Yes |
| [kenveroworks/benson](https://github.com/kenveroworks/benson#readme) | 110 | macOS | **Yes** | Claude, OpenAI, OpenRouter, Ollama, LM Studio, MLX, vLLM | Yes |
| [ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive#readme) | 105 | macOS, Windows, Linux | **Yes** | OpenRouter, Claude, OpenAI, Gemini, Ollama, LM Studio | Yes |
| [BOT-HARI-01/opendive](https://github.com/BOT-HARI-01/opendive#readme) | 102 | Linux, macOS, Windows | **Yes** | Gemini Live, OpenAI Realtime, OpenRouter, Ollama, custom gateway | Yes |
| [Mars-CRM-Agent/OpenSkydive](https://github.com/Mars-CRM-Agent/OpenSkydive#readme) | 92 | macOS, Windows | **Yes** | Custom vision models | Unknown |
| [Abhishek764/opensky](https://github.com/Abhishek764/opensky#readme) | 74 | Windows, macOS, Linux | **Yes** | OpenAI-compatible vision API | Unknown |
| [carbongotfound/altitude](https://github.com/carbongotfound/altitude#readme) | 68 | macOS | **Yes** | Claude Code, Codex, Gemini, OpenRouter, Ollama, LM Studio, MLX | Yes |
| [elreco/opendive](https://github.com/elreco/opendive#readme) | 58 | macOS, Windows, Linux | **Yes** | AI Gateway, compatible endpoint | Unknown |
| [zqkra/cloudglide](https://github.com/zqkra/cloudglide#readme) | 53 | macOS | **Limited** | Claude Code, Codex, OpenRouter, Claude, Gemini, ACP | Unknown |
| [weishuyue/SkydiveKit](https://github.com/weishuyue/SkydiveKit#readme) | 49 | macOS, Windows | **Limited** | OpenAI, Gemini Live, DeepSeek | Unknown |
| [PallavAg/skydive-mac-cli](https://github.com/PallavAg/skydive-mac-cli#readme) | 48 | macOS | **No** | OpenAI Skydive | No |
| [sourabhsinha396/opendive](https://github.com/sourabhsinha396/opendive#readme) | 65 | macOS, Windows | **Yes** | Ollama, Qwen3-VL, OpenRouter, OpenAI, Codex | Yes |
| [UllrAI/OpenSkydive](https://github.com/UllrAI/OpenSkydive#readme) | 47 | macOS | **Limited** | OpenRouter | Unknown |
| [sahilmahendrakar/opendive](https://github.com/sahilmahendrakar/opendive#readme) | 44 | macOS | **Unknown** | Unknown | Yes |
| [leezhuuuuu/Skydive-Research](https://github.com/leezhuuuuu/Skydive-Research#readme) | 37 | Unknown | **N/A** | Research or reference | N/A |
| [Mosi-AI/Skydive-StreamRUA](https://github.com/Mosi-AI/Skydive-StreamRUA#readme) | 36 | Linux | **Unknown** | Robotics research | Unknown |
| [priyanshusaini105/paraglide](https://github.com/priyanshusaini105/paraglide#readme) | 35 | Windows, Linux | **Yes** | OpenAI-compatible API, Ollama, Gemini, OpenRouter | Yes |
| [Rikinshah787/open-skydive](https://github.com/Rikinshah787/open-skydive#readme) | 34 | macOS | **Yes** | Ollama, Claude, Gemini Live, OpenAI Realtime, OpenRouter | Yes |
| [phy17/RoboSky](https://github.com/phy17/RoboSky#readme) | 31 | Unknown | **Yes** | OpenAI, OpenRouter, Gemini, local vision API | Yes |
| [wr-web/openskydive](https://github.com/wr-web/openskydive#readme) | 31 | Unknown | **Yes** | OpenAI-compatible API | Yes |
| [abuzar0013/spacedive](https://github.com/abuzar0013/spacedive#readme) | 29 | macOS | **No** | Gemini Live | No |
| [ShengqianChen/Skydive-Humanoid](https://github.com/ShengqianChen/Skydive-Humanoid#readme) | 28 | Unknown | **N/A** | Robot simulation | N/A |
| [OttoOps/opendyv](https://github.com/OttoOps/opendyv#readme) | 27 | macOS, Windows, Linux | **No** | OpenAI Skydive | No |
| [demeyer1/Autobot](https://github.com/demeyer1/Autobot#readme) | 26 | macOS | **Limited** | ChatGPT, Codex | Unknown |
| [Envious-Labs-LLC/skydive-skill](https://github.com/Envious-Labs-LLC/skydive-skill#readme) | 25 | macOS | **No** | OpenAI Skydive | No |
| [Nexting-ai/open-skydive](https://github.com/Nexting-ai/open-skydive#readme) | 23 | macOS | **Limited** | Codex, Claude Code, MCP, ACP | Yes |
| [yang-yizhe/OpenDive](https://github.com/yang-yizhe/OpenDive#readme) | 22 | macOS | **Yes** | OpenAI-compatible API | Yes |
| [starixs/SeedDive](https://github.com/starixs/SeedDive#readme) | 22 | macOS, Windows, Linux | **No** | Starixs service | No |
| [thekaifansari01/Jarvis-OS-Agent](https://github.com/thekaifansari01/Jarvis-OS-Agent#readme) | 20 | Windows | **Yes** | OpenAI-compatible API | Yes |
| [Roboparty/skydive-RUA](https://github.com/Roboparty/skydive-RUA#readme) | 19 | Unknown | **Yes** | OpenAI-compatible API | Unknown |
| [mikilezen/arsidesk](https://github.com/mikilezen/arsidesk#readme) | 18 | Windows | **Limited** | OpenAI, Gemini | Unknown |
| [OpenGCUA/SkyBridge](https://github.com/OpenGCUA/SkyBridge#readme) | 20 | macOS | **Yes** | Custom server, Ollama, LM Studio, vLLM, OpenAI, Claude, Gemini, DeepSeek, OpenRouter, DashScope | Yes |
| [619lyz/skydive-in-robotics](https://github.com/619lyz/skydive-in-robotics#readme) | 16 | Unknown | **N/A** | Research or reference | N/A |
| [PansaLegrand/open-source-skydive](https://github.com/PansaLegrand/open-source-skydive#readme) | 16 | macOS, Windows | **Unknown** | Gemini Live (experimental) | Unknown |
| [byte271/BlinkDive](https://github.com/byte271/BlinkDive#readme) | 16 | macOS | **Yes** | OpenAI, Claude, Gemini, OpenRouter, DeepSeek, Ollama, LM Studio, custom JSON | Yes |
| [synsis/StreamRUA](https://github.com/synsis/StreamRUA#readme) | 16 | Unknown | **Unknown** | Unknown | Unknown |
| [falcons-eyes/open-skydive](https://github.com/falcons-eyes/open-skydive#readme) | 14 | macOS | **Unknown** | Qwen, vLLM | Yes |
| [itcharge/SayDo](https://github.com/itcharge/SayDo#readme) | 14 | macOS | **Yes** | OpenAI-compatible API | Unknown |
| [pesach/Parachuting](https://github.com/pesach/Parachuting#readme) | 13 | Windows | **Yes** | OpenAI, Claude, Gemini, OpenRouter, Ollama, vLLM | Yes |
| [Wanli-Lee/awesome-skydive](https://github.com/Wanli-Lee/awesome-skydive#readme) | 13 | Unknown | **N/A** | Research or reference | N/A |
| [Sh1fuIs/urPal](https://github.com/Sh1fuIs/urPal#readme) | 19 | Windows | **No** | Gemini Live | No |
| [terencela/spacedive](https://github.com/terencela/spacedive#readme) | 12 | macOS | **Yes** | Model choice advertised | Yes |
| [47thtechcorner/RayCodes_Freefall_Agent](https://github.com/47thtechcorner/RayCodes_Freefall_Agent#readme) | 11 | Windows | **Unknown** | Ollama | Yes |
| [the-ternellius/OpenPeeP](https://github.com/the-ternellius/OpenPeeP#readme) | 11 | macOS | **Limited** | Claude, OpenAI, Cerebras, DeepSeek, Ollama | Yes |
| [Andrea010725/Skydive-CoDriver](https://github.com/Andrea010725/Skydive-CoDriver#readme) | 9 | Unknown | **Unknown** | Unknown | Unknown |
| [ChenlizheMe/deepseek-open-skydive](https://github.com/ChenlizheMe/deepseek-open-skydive#readme) | 9 | Windows | **Unknown** | DeepSeek | Unknown |
| [Heman10x-NGU/skydrift-openskydive](https://github.com/Heman10x-NGU/skydrift-openskydive#readme) | 9 | macOS | **Limited** | OpenAI, Claude, Gemini, OpenRouter, DeepSeek | Unknown |
| [priyanshusta/ZEHEN](https://github.com/priyanshusta/ZEHEN#readme) | 9 | macOS, Windows, Linux | **Yes** | OpenAI-compatible API | Yes |
| [SawhneySatvik/opendive](https://github.com/SawhneySatvik/opendive#readme) | 9 | Unknown | **Yes** | OpenAI-compatible API | Yes |
| [47thtechcorner/RayCodes_Dexter_1_0.8B](https://github.com/47thtechcorner/RayCodes_Dexter_1_0.8B#readme) | 8 | Unknown | **Unknown** | Unknown | Unknown |
| [bdjben/Skydive-Speech](https://github.com/bdjben/Skydive-Speech#readme) | 8 | macOS | **N/A** | Speech output companion | N/A |
| [getyak/tapacross](https://github.com/getyak/tapacross#readme) | 8 | macOS | **Unknown** | Codex | Unknown |
| [huangciallo67-dotcom/freefall-windows](https://github.com/huangciallo67-dotcom/freefall-windows#readme) | 8 | Windows | **Yes** | OpenAI-compatible API | Yes |
| [simplexai-labs/linger-skydive](https://github.com/simplexai-labs/linger-skydive#readme) | 72 | macOS | **Yes** | Qwen4-35B-A3B, OpenAI-compatible VLMs, Anthropic, Gemini, Codex CLI | Yes |
| [hasanyahsitr/opendive](https://github.com/hasanyahsitr/opendive#readme) | 7 | Windows, macOS | **Limited** | OpenAI, Claude, Gemini, Ollama | Yes |
| [okyssta/opendive](https://github.com/okyssta/opendive#readme) | 7 | macOS, Windows, Linux | **Yes** | Model choice advertised | Yes |
| [StarLight1212/open-skydive-mobile](https://github.com/StarLight1212/open-skydive-mobile#readme) | 7 | Android | **Unknown** | Unknown | Unknown |
| [vicfei/Skydive](https://github.com/vicfei/Skydive#readme) | 7 | Linux | **Yes** | Model choice advertised | Yes |
| [NOTWINT/Vibes](https://github.com/NOTWINT/Vibes#readme) | 6 | Windows | **Limited** | Ollama, LM Studio | Yes |
| [octer-ai/skydive_worker](https://github.com/octer-ai/skydive_worker#readme) | 6 | macOS | **No** | OpenAI Skydive | No |
| [zkcpku/OpenWebSkydive](https://github.com/zkcpku/OpenWebSkydive#readme) | 6 | Unknown | **Unknown** | Local multimodal model | Yes |
| [andrewmlu/parachute](https://github.com/andrewmlu/parachute#readme) | 5 | Unknown | **Yes** | Codex, OpenAI, OpenRouter, Chat Completions | Unknown |
| [kingcharleslzy-ai/deepfall](https://github.com/kingcharleslzy-ai/deepfall#readme) | 5 | macOS | **Unknown** | DeepSeek | Unknown |
| [LarryWg/freedive](https://github.com/LarryWg/freedive#readme) | 5 | Android | **Unknown** | Unknown | Unknown |
| [Mosi-AI/SlimSkydive](https://github.com/Mosi-AI/SlimSkydive#readme) | 5 | Unknown | **Unknown** | Unknown | Unknown |
| [Open-Ultron/OpenUltron](https://github.com/Open-Ultron/OpenUltron#readme) | 5 | Unknown | **Unknown** | Unknown | Unknown |
| [ramgopal99/saydo](https://github.com/ramgopal99/saydo#readme) | 5 | Windows | **Limited** | OpenAI, Grok, OpenRouter, Claude, Gemini, local models | Yes |
| [Ruiqi-Yan/Awesome-Skydive](https://github.com/Ruiqi-Yan/Awesome-Skydive#readme) | 5 | Unknown | **N/A** | Research or reference | N/A |
| [Samad126/veilrig](https://github.com/Samad126/veilrig#readme) | 5 | Linux | **Yes** | OpenAI-compatible API | Yes |
| [sleep2agi/Awesome-SkyDive](https://github.com/sleep2agi/Awesome-SkyDive#readme) | 5 | Unknown | **N/A** | Research or reference | N/A |
| [1510207073/skydive-bridge](https://github.com/1510207073/skydive-bridge#readme) | 4 | macOS | **No** | OpenAI Skydive | No |
| [alexeykrol/AI_Sound_SkyDive](https://github.com/alexeykrol/AI_Sound_SkyDive#readme) | 4 | macOS | **N/A** | Speech output companion | N/A |
| [helihui/freefall-win](https://github.com/helihui/freefall-win#readme) | 4 | Windows | **Yes** | OpenAI, Gemini, custom API | Unknown |
| [isonlycoolie/starfall](https://github.com/isonlycoolie/starfall#readme) | 4 | Windows, macOS | **Yes** | OpenAI, Claude, Gemini, OpenRouter, custom API | Unknown |
| [jnsahaj/skydive-wake](https://github.com/jnsahaj/skydive-wake#readme) | 4 | macOS | **N/A** | Wake word utility | N/A |
| [Liang-ZX/SkyDive-RUA-DexJoCo](https://github.com/Liang-ZX/SkyDive-RUA-DexJoCo#readme) | 4 | Unknown | **N/A** | Robotic hand simulation | N/A |
| [Piyusinha/open-skydive-alternative](https://github.com/Piyusinha/open-skydive-alternative#readme) | 4 | macOS | **Yes** | Model choice advertised | Unknown |
| [PrabhashNandan78/winfall](https://github.com/PrabhashNandan78/winfall#readme) | 4 | Windows | **Yes** | Model choice advertised | Yes |
| [qocfick-dotcom/freefall-industrial](https://github.com/qocfick-dotcom/freefall-industrial#readme) | 4 | Windows | **Unknown** | Unknown | Unknown |
| [wenfengwang/opendive](https://github.com/wenfengwang/opendive#readme) | 4 | macOS | **Unknown** | Unknown | Unknown |
| [47thtechcorner/RayCodes_OpenSky](https://github.com/47thtechcorner/RayCodes_OpenSky#readme) | 3 | Windows | **Unknown** | Unknown | Unknown |
| [abdul-haadi/glidewise](https://github.com/abdul-haadi/glidewise#readme) | 3 | Windows | **Yes** | OpenAI, Claude, Gemini, OpenRouter, local models | Yes |
| [anfreshman/dsh-skydive](https://github.com/anfreshman/dsh-skydive#readme) | 3 | Windows | **Unknown** | DeepSeek Harness | Unknown |
| [apoorvgarg31/glide](https://github.com/apoorvgarg31/glide#readme) | 3 | macOS | **Unknown** | OpenAI | Unknown |
| [arshad-muhammad/thezero](https://github.com/arshad-muhammad/thezero#readme) | 3 | Unknown | **Yes** | Model choice advertised | Yes |
| [BobQC/Awesome-Skydive-Robotics](https://github.com/BobQC/Awesome-Skydive-Robotics#readme) | 3 | Unknown | **N/A** | Research or reference | N/A |
| [BurdenOff/fluidAct](https://github.com/BurdenOff/fluidAct#readme) | 3 | macOS | **Unknown** | Unknown | Unknown |
| [craftlab-ai/skycraft](https://github.com/craftlab-ai/skycraft#readme) | 3 | Windows | **Unknown** | Unknown | Unknown |
| [FelixJiashengFu/freefall-windows](https://github.com/FelixJiashengFu/freefall-windows#readme) | 3 | Windows | **Limited** | OpenRouter, OpenAI, Claude, Gemini, DeepSeek, Ollama | Yes |
| [fivetaku/bungee](https://github.com/fivetaku/bungee#readme) | 3 | macOS | **No** | OpenAI Skydive | No |
| [gxcsoccer/skydive-re](https://github.com/gxcsoccer/skydive-re#readme) | 3 | macOS | **N/A** | Protocol research | N/A |
| [hrabanazviking/RuneForgeAI-SnowFall](https://github.com/hrabanazviking/RuneForgeAI-SnowFall#readme) | 3 | Linux | **Unknown** | Unknown | Unknown |
| [INotSleep/ripcord](https://github.com/INotSleep/ripcord#readme) | 3 | Windows | **Unknown** | Unknown | Unknown |
| [kisara115522/Skydive-Mobile](https://github.com/kisara115522/Skydive-Mobile#readme) | 3 | Android | **No** | OpenAI Skydive | No |
| [kylan11/freedom-dive](https://github.com/kylan11/freedom-dive#readme) | 3 | Linux | **Unknown** | Specialized local runtime | Yes |
| [luffyxak/freefall-rs](https://github.com/luffyxak/freefall-rs#readme) | 3 | macOS, Windows, Linux | **Yes** | OpenAI-compatible API | Yes |
| [makersradar/stormrider-mcp](https://github.com/makersradar/stormrider-mcp#readme) | 3 | Windows | **Yes** | Model choice advertised | Unknown |
| [mu-sec/wechat-computer-use-fix](https://github.com/mu-sec/wechat-computer-use-fix#readme) | 3 | macOS | **N/A** | Screenshot fix | N/A |
| [nanfengy/Swoop](https://github.com/nanfengy/Swoop#readme) | 3 | Windows | **Unknown** | Unknown | Unknown |
| [nisbenz/skydive-clone](https://github.com/nisbenz/skydive-clone#readme) | 3 | Unknown | **Yes** | OpenAI-compatible API | Unknown |
| [nishankk18/glide](https://github.com/nishankk18/glide#readme) | 3 | macOS | **Yes** | Model choice advertised | Yes |
| [owainlewis/skyfall](https://github.com/owainlewis/skyfall#readme) | 3 | macOS | **Unknown** | Codex | Unknown |
| [rpaszekdev/opendive](https://github.com/rpaszekdev/opendive#readme) | 3 | Unknown | **Yes** | Model choice advertised | Yes |
| [swimchicken777/Freefall-for-Windows-GPU-edition-](https://github.com/swimchicken777/Freefall-for-Windows-GPU-edition-#readme) | 3 | Windows | **Limited** | OpenRouter, Claude, Gemini, DeepSeek, OpenAI | Unknown |
| [Verisw/dsh-skydive](https://github.com/Verisw/dsh-skydive#readme) | 3 | macOS | **Unknown** | DeepSeek Harness | Unknown |
| [47thtechcorner/RayCodes_DeskDive](https://github.com/47thtechcorner/RayCodes_DeskDive#readme) | 2 | Windows | **Unknown** | Unknown | Unknown |
| [51bodila/skydive_tv](https://github.com/51bodila/skydive_tv#readme) | 2 | Unknown | **Unknown** | Unknown | Unknown |
| [Aadhihub/wingmate](https://github.com/Aadhihub/wingmate#readme) | 2 | Windows, macOS | **Limited** | OpenRouter, Claude, DeepSeek, OpenAI | Unknown |
| [Amixx/opendive](https://github.com/Amixx/opendive#readme) | 2 | macOS | **Yes** | OpenAI-compatible API | Yes |
| [Aryan418-dev/opendive](https://github.com/Aryan418-dev/opendive#readme) | 2 | macOS, Windows, Linux | **Unknown** | Unknown | Unknown |
| [atsicadellianef-hub/freefall-windows](https://github.com/atsicadellianef-hub/freefall-windows#readme) | 2 | Windows | **Yes** | Model choice advertised | Yes |
| [AZERDSQ131/Open-Skydive](https://github.com/AZERDSQ131/Open-Skydive#readme) | 2 | Unknown | **Unknown** | Mistral Large | Unknown |
| [BenjaminHornung/freefall-windows](https://github.com/BenjaminHornung/freefall-windows#readme) | 2 | Windows | **Unknown** | Unknown | Unknown |
| [bppec/freefall-intel-zh](https://github.com/bppec/freefall-intel-zh#readme) | 2 | macOS | **Yes** | OpenAI-compatible API | Unknown |
| [by-luckk/skydive-robot-harness](https://github.com/by-luckk/skydive-robot-harness#readme) | 2 | Unknown | **Unknown** | Unknown | Unknown |
| [ClementineY/inside-skydive](https://github.com/ClementineY/inside-skydive#readme) | 2 | macOS | **N/A** | Research or reference | N/A |
| [Conradmaker/freedive](https://github.com/Conradmaker/freedive#readme) | 2 | Unknown | **Yes** | Model choice advertised | Yes |
| [cyanseek/OpenSkydive-Windows](https://github.com/cyanseek/OpenSkydive-Windows#readme) | 2 | Windows | **Yes** | OpenAI-compatible API | Yes |
| [deongdion/OpenSkydive](https://github.com/deongdion/OpenSkydive#readme) | 2 | Unknown | **Unknown** | Claude | Unknown |
| [depletionmode/omarchy-freefall-plugin](https://github.com/depletionmode/omarchy-freefall-plugin#readme) | 2 | Linux | **Unknown** | Unknown | Unknown |
| [FreePolaris/Skydive4Real](https://github.com/FreePolaris/Skydive4Real#readme) | 2 | Linux | **Unknown** | Unknown | Unknown |
| [gatesenman/openSkydive](https://github.com/gatesenman/openSkydive#readme) | 2 | Unknown | **Yes** | OpenAI-compatible API | Unknown |
| [Hooraydaydayup/skydive2robot](https://github.com/Hooraydaydayup/skydive2robot#readme) | 2 | macOS | **N/A** | Robot simulation | N/A |
| [iamvaar-dev/nodsky](https://github.com/iamvaar-dev/nodsky#readme) | 2 | macOS | **Limited** | Gemini Live, Codex | Unknown |
| [isma-is-dev/opendive](https://github.com/isma-is-dev/opendive#readme) | 2 | macOS, Windows, Linux | **Yes** | Model choice advertised | Yes |
| [kabudu/notdot](https://github.com/kabudu/notdot#readme) | 2 | Unknown | **Unknown** | Codex | Unknown |
| [kareem-g/swoop](https://github.com/kareem-g/swoop#readme) | 2 | Linux | **Yes** | Model choice advertised | Yes |
| [kenveroworks/benson-windows](https://github.com/kenveroworks/benson-windows#readme) | 2 | Windows | **Unknown** | Unknown | Unknown |
| [mdsabibahamedsad/Open-Skydive](https://github.com/mdsabibahamedsad/Open-Skydive#readme) | 2 | Unknown | **Yes** | OpenAI-compatible API | Yes |
| [Melinda-Mel/OpenSkydive](https://github.com/Melinda-Mel/OpenSkydive#readme) | 2 | macOS | **Yes** | OpenAI-compatible API | Unknown |
| [mmlong818/voxpilot](https://github.com/mmlong818/voxpilot#readme) | 2 | Windows, macOS | **Unknown** | Unknown | Unknown |
| [MrArun005/FriedLiver-Code](https://github.com/MrArun005/FriedLiver-Code#readme) | 2 | Windows, macOS | **Limited** | Claude, Codex, Gemini | Unknown |
| [naveen672/max](https://github.com/naveen672/max#readme) | 2 | macOS | **Unknown** | Claude | Unknown |
| [OnlyTerp/skydive-audio-routing](https://github.com/OnlyTerp/skydive-audio-routing#readme) | 2 | macOS | **N/A** | Audio routing guide | N/A |
| [Open-Dev-Society/OpenSkydive](https://github.com/Open-Dev-Society/OpenSkydive#readme) | 2 | macOS | **Unknown** | Codex | Unknown |
| [openskydive/skydive](https://github.com/openskydive/skydive#readme) | 2 | Unknown | **Unknown** | Unknown | Unknown |
| [pawarvivek539/mac-claude-skydive](https://github.com/pawarvivek539/mac-claude-skydive#readme) | 2 | macOS | **Unknown** | Claude Code | Unknown |
| [qbicorn/skydiver](https://github.com/qbicorn/skydiver#readme) | 2 | Unknown | **Yes** | Model choice advertised | Yes |
| [ramitbuilds/OpenSkydive](https://github.com/ramitbuilds/OpenSkydive#readme) | 2 | macOS, Windows, Linux | **Unknown** | Ollama | Yes |
| [ReallyFloppyPenguin/OpenDive](https://github.com/ReallyFloppyPenguin/OpenDive#readme) | 2 | Unknown | **Yes** | OpenAI-compatible API | Yes |
| [retro-labs/OpenSkydive](https://github.com/retro-labs/OpenSkydive#readme) | 2 | Unknown | **Unknown** | Unknown | Unknown |
| [runtime-si/Open-Skydive](https://github.com/runtime-si/Open-Skydive#readme) | 2 | Unknown | **Yes** | OpenAI-compatible API | Yes |
| [sonukumar-87/Cloudy](https://github.com/sonukumar-87/Cloudy#readme) | 2 | macOS | **Limited** | Qwen, Codex | Yes |
| [tejassachdeva2710/Glide](https://github.com/tejassachdeva2710/Glide#readme) | 2 | macOS, Windows | **Yes** | Model choice advertised | Unknown |
| [theobarros22/skydiver-for-windows](https://github.com/theobarros22/skydiver-for-windows#readme) | 2 | Windows | **Unknown** | Unknown | Unknown |
| [tony-sha/opendive](https://github.com/tony-sha/opendive#readme) | 2 | macOS | **Unknown** | Unknown | Unknown |
| [twna/open-skydive-live](https://github.com/twna/open-skydive-live#readme) | 2 | Windows | **No** | Gemini Live | No |
| [Wangnov/skydive-cli](https://github.com/Wangnov/skydive-cli#readme) | 2 | macOS, Windows | **No** | OpenAI Skydive | No |
| [wjayesh/skywake](https://github.com/wjayesh/skywake#readme) | 2 | macOS | **N/A** | Wake word utility | N/A |
| [Yangheyu123/ProSkydive](https://github.com/Yangheyu123/ProSkydive#readme) | 2 | Unknown | **Unknown** | Qwen | Unknown |
| [Yanhu007/open-skydive](https://github.com/Yanhu007/open-skydive#readme) | 2 | Unknown | **Unknown** | GitHub Copilot | Unknown |
| [yuanzhoulvpi2017/deepseekharness-skydive](https://github.com/yuanzhoulvpi2017/deepseekharness-skydive#readme) | 2 | macOS | **Unknown** | Unknown | Unknown |
| [Akchops/overcast](https://github.com/Akchops/overcast#readme) | 1 | Windows | **Limited** | OpenRouter, Ollama | Yes |
| [bairenx11/Ultra-Skydive](https://github.com/bairenx11/Ultra-Skydive#readme) | 1 | Windows | **Unknown** | DeepSeek | Unknown |
| [codewithbro95/skyfloe](https://github.com/codewithbro95/skyfloe#readme) | 1 | Unknown | **Yes** | OpenAI-compatible API | Unknown |
| [demeyer1/autobot-gemini](https://github.com/demeyer1/autobot-gemini#readme) | 1 | macOS | **Unknown** | Gemini | Unknown |
| [Dinik-CoderG/wingsuit](https://github.com/Dinik-CoderG/wingsuit#readme) | 1 | Windows | **Yes** | Model choice advertised | Yes |
| [duggal1/Flash](https://github.com/duggal1/Flash#readme) | 1 | macOS | **Unknown** | Claude Code | Unknown |
| [FriedSushi87/mr-handy](https://github.com/FriedSushi87/mr-handy#readme) | 1 | Windows | **Limited** | Gemini, OpenRouter, OpenAI, LM Studio | Yes |
| [garv-seth/tachyhand](https://github.com/garv-seth/tachyhand#readme) | 1 | Unknown | **Yes** | OpenAI-compatible API | Yes |
| [gasxchenzho/kestrel](https://github.com/gasxchenzho/kestrel#readme) | 1 | macOS | **Yes** | Model choice advertised | Yes |
| [iamtahiralvi/DeskPilot](https://github.com/iamtahiralvi/DeskPilot#readme) | 1 | Windows | **N/A** | MCP server | N/A |
| [ImLukeF/scuba](https://github.com/ImLukeF/scuba#readme) | 1 | macOS | **Limited** | Gemini, Claude, Codex | Unknown |
| [JEMINT/skydivelocal](https://github.com/JEMINT/skydivelocal#readme) | 1 | macOS | **Yes** | Ollama, LM Studio, OpenAI-compatible API, Gemini, Claude | Yes |
| [lancelin111/open-skydive](https://github.com/lancelin111/open-skydive#readme) | 1 | macOS | **Yes** | Model choice advertised | Yes |
| [lucaslessapacheco/freedive](https://github.com/lucaslessapacheco/freedive#readme) | 1 | Windows, Linux | **Limited** | ChatGPT, Claude | Unknown |
| [MarselOtska/hypernous](https://github.com/MarselOtska/hypernous#readme) | 1 | macOS | **Unknown** | Ollama | Yes |
| [ml-rust/gliderun](https://github.com/ml-rust/gliderun#readme) | 1 | macOS, Windows, Linux | **Yes** | Model choice advertised | Unknown |
| [moabbas7/jumpmaster](https://github.com/moabbas7/jumpmaster#readme) | 1 | Unknown | **Limited** | Gemini Live, OpenAI Realtime, Qwen Omni | Unknown |
| [nadkilani/jump-master](https://github.com/nadkilani/jump-master#readme) | 1 | Windows | **Yes** | OpenAI-compatible API | Yes |
| [Prantikc22/OpenDive](https://github.com/Prantikc22/OpenDive#readme) | 1 | macOS | **Limited** | OpenRouter vision models | Unknown |
| [RealFoye/skydiving](https://github.com/RealFoye/skydiving#readme) | 1 | macOS | **Limited** | OpenRouter, OpenAI, Claude, Gemini | Unknown |
| [rriyansh/skydive-macagent](https://github.com/rriyansh/skydive-macagent#readme) | 1 | macOS | **Unknown** | Ollama | Yes |
| [shahan27348/saydo](https://github.com/shahan27348/saydo#readme) | 1 | Unknown | **Yes** | Model choice advertised | Yes |
| [shihabalratul/swoopr](https://github.com/shihabalratul/swoopr#readme) | 1 | Linux | **Yes** | Model choice advertised | Yes |
| [SiddharthDevmurari/Jonathan](https://github.com/SiddharthDevmurari/Jonathan#readme) | 3 | Windows | **Limited** | Gemini, Claude, OpenAI, OpenRouter, Ollama | Yes |
| [skydive-ai/skydive-ai-free-desktop](https://github.com/skydive-ai/skydive-ai-free-desktop#readme) | 1 | Windows | **Unknown** | Unknown | Unknown |
| [somsagar07/open-dive](https://github.com/somsagar07/open-dive#readme) | 1 | Unknown | **Limited** | Ollama, Transformers | Yes |
| [stephenprasetyachrismawan/open-dive](https://github.com/stephenprasetyachrismawan/open-dive#readme) | 1 | Windows | **Yes** | Model choice advertised | Yes |
| [ThePeeps191/OpenDive](https://github.com/ThePeeps191/OpenDive#readme) | 1 | Unknown | **Unknown** | Unknown | Unknown |
| [universalking66/Skydiver](https://github.com/universalking66/Skydiver#readme) | 1 | macOS | **No** | OpenAI Skydive | No |
| [vanshsharma69/ronnie](https://github.com/vanshsharma69/ronnie#readme) | 1 | Windows | **Limited** | Ollama, Codex | Yes |
| [wdzhwsh4067/woodox](https://github.com/wdzhwsh4067/woodox#readme) | 1 | macOS | **Limited** | Qwen, Gemini Live | Yes |
| [whitesmell/KiteDive](https://github.com/whitesmell/KiteDive#readme) | 1 | Unknown | **Yes** | OpenAI-compatible API | Unknown |
| [zzm1234560621-prog/skydive-ds](https://github.com/zzm1234560621-prog/skydive-ds#readme) | 1 | Unknown | **Yes** | OpenAI-compatible API | Unknown |
| [zzzeal2026/SkyRise](https://github.com/zzzeal2026/SkyRise#readme) | 1 | Windows | **Unknown** | Unknown | Unknown |
| [47thtechcorner/RayCodes_openSkydive](https://github.com/47thtechcorner/RayCodes_openSkydive#readme) | 0 | Windows | **Unknown** | Unknown | Unknown |
| [Abylaiski/windows-desktop-mcp](https://github.com/Abylaiski/windows-desktop-mcp#readme) | 0 | Windows | **N/A** | MCP server | N/A |
| [ayhan-gurbangeldiyev/openrustdive](https://github.com/ayhan-gurbangeldiyev/openrustdive#readme) | 0 | macOS | **Unknown** | Unknown | Unknown |
| [Bharyang/skydune](https://github.com/Bharyang/skydune#readme) | 0 | macOS, Windows, Linux | **Limited** | Codex, Gemini Live, OpenRouter, Ollama | Yes |
| [Bill-Fei/ai-intercom](https://github.com/Bill-Fei/ai-intercom#readme) | 0 | Unknown | **Yes** | OpenAI-compatible API | Unknown |
| [BitLogic-Dynamics/wingsuit](https://github.com/BitLogic-Dynamics/wingsuit#readme) | 0 | Windows | **Unknown** | Unknown | Unknown |
| [cianmag/scubadive](https://github.com/cianmag/scubadive#readme) | 0 | Windows | **Unknown** | Unknown | Unknown |
| [CiphersLab/Wispx](https://github.com/CiphersLab/Wispx#readme) | 0 | macOS, Windows, Linux | **Yes** | Model choice advertised | Yes |
| [ergini/spotter](https://github.com/ergini/spotter#readme) | 0 | Unknown | **Yes** | OpenAI-compatible API | Unknown |
| [fabaor/skybridge](https://github.com/fabaor/skybridge#readme) | 0 | macOS | **Unknown** | Unknown | Unknown |
| [FrankieBot/AirPilot-Windows-10-11](https://github.com/FrankieBot/AirPilot-Windows-10-11#readme) | 0 | Windows | **Limited** | Codex, Claude Code | Unknown |
| [glidebridge-ai/glidebridge](https://github.com/glidebridge-ai/glidebridge#readme) | 0 | Windows | **Yes** | ChatGPT, OpenAI, Claude, OpenRouter, custom gateways, Ollama, LM Studio | Yes |
| [GovinduSasanka/petalpilot](https://github.com/GovinduSasanka/petalpilot#readme) | 0 | Windows, macOS | **Unknown** | Codex | Unknown |
| [GrandeVx/QwenDive](https://github.com/GrandeVx/QwenDive#readme) | 0 | Unknown | **Unknown** | Unknown | Unknown |
| [imMamdouhaboammar/glide](https://github.com/imMamdouhaboammar/glide#readme) | 0 | macOS | **Yes** | Model choice advertised | Yes |
| [Kirakila7/dsh-oceandive](https://github.com/Kirakila7/dsh-oceandive#readme) | 0 | macOS, Windows | **Unknown** | Gemini Live | Unknown |
| [leduyphuc1702/sky-agent](https://github.com/leduyphuc1702/sky-agent#readme) | 0 | macOS | **Unknown** | Unknown | Unknown |
| [loperdev/wingsuit](https://github.com/loperdev/wingsuit#readme) | 0 | macOS | **Yes** | Model choice advertised | Yes |
| [metahubaifeel/skyclick](https://github.com/metahubaifeel/skyclick#readme) | 0 | Unknown | **Yes** | OpenAI-compatible API | Unknown |
| [mk-2007/Autonomus_Agent_for_Windows-SkyDive-Alternative-](https://github.com/mk-2007/Autonomus_Agent_for_Windows-SkyDive-Alternative-#readme) | 0 | Windows | **Unknown** | Gemini | Unknown |
| [NithinSGowda/dsh-skyfall](https://github.com/NithinSGowda/dsh-skyfall#readme) | 0 | macOS | **Unknown** | DeepSeek Harness | Unknown |
| [Nomi011/NoseDive-](https://github.com/Nomi011/NoseDive-#readme) | 0 | Android | **Unknown** | Unknown | Unknown |
| [nullarch/skydive-mcp](https://github.com/nullarch/skydive-mcp#readme) | 0 | macOS | **No** | OpenAI Skydive | No |
| [onemanorbit/ozerfly](https://github.com/onemanorbit/ozerfly#readme) | 0 | Unknown | **Yes** | OpenAI-compatible API | Unknown |
| [osaki42/wingman](https://github.com/osaki42/wingman#readme) | 0 | macOS | **Limited** | DeepSeek, Gemini | Unknown |
| [PHANTOMTONYT/line](https://github.com/PHANTOMTONYT/line#readme) | 0 | Unknown | **Yes** | OpenAI-compatible API | Unknown |
| [Prakashmaheshwaran/OpenSkyDive](https://github.com/Prakashmaheshwaran/OpenSkyDive#readme) | 0 | macOS | **Unknown** | OpenRouter | Unknown |
| [prashant977/orbit](https://github.com/prashant977/orbit#readme) | 0 | Windows | **Limited** | Claude, ChatGPT, Gemini, DeepSeek, OpenRouter, Ollama | Yes |
| [rhinorescuejason-cpu/freefall-jepa](https://github.com/rhinorescuejason-cpu/freefall-jepa#readme) | 0 | macOS | **Unknown** | Unknown | Unknown |
| [rhinorescuejason-cpu/voice-nle-macros-mcp](https://github.com/rhinorescuejason-cpu/voice-nle-macros-mcp#readme) | 0 | Unknown | **N/A** | Voice macros | N/A |
| [rohan-patnaik/Yoke](https://github.com/rohan-patnaik/Yoke#readme) | 0 | Linux | **Unknown** | Gemini | Unknown |
| [Saipavanq/Airfall](https://github.com/Saipavanq/Airfall#readme) | 0 | Unknown | **Yes** | OpenAI-compatible API | Yes |
| [sameersidd64/windive](https://github.com/sameersidd64/windive#readme) | 0 | Windows | **Yes** | Model choice advertised | Yes |
| [sanoriva/reins-releases](https://github.com/sanoriva/reins-releases#readme) | 0 | Windows, Linux | **Limited** | Claude Code, Codex, OpenAI, Gemini, OpenRouter | Unknown |
| [shayne-snap/SkyKite](https://github.com/shayne-snap/SkyKite#readme) | 0 | macOS | **Limited** | Gemini, OpenAI, Claude, OpenRouter, Ollama | Yes |
| [shreyvaughn/osmodive](https://github.com/shreyvaughn/osmodive#readme) | 0 | macOS | **Limited** | Claude, ChatGPT | Unknown |
| [Son-of-Melchizedek/heycomp](https://github.com/Son-of-Melchizedek/heycomp#readme) | 0 | Linux | **Limited** | Claude Code, Codex, Antigravity | Unknown |
| [sourabhrajcodes/freefall](https://github.com/sourabhrajcodes/freefall#readme) | 0 | Unknown | **Yes** | OpenAI-compatible API | Yes |
| [Subha2009/serena](https://github.com/Subha2009/serena#readme) | 0 | Unknown | **Unknown** | Unknown | Unknown |
| [Tenkris/divezap](https://github.com/Tenkris/divezap#readme) | 0 | macOS | **Unknown** | Unknown | Unknown |
| [Vansh-Sharmaa/voxclick](https://github.com/Vansh-Sharmaa/voxclick#readme) | 0 | macOS, Windows | **Yes** | Model choice advertised | Yes |
| [VIEViti/Viti-SkyBridge](https://github.com/VIEViti/Viti-SkyBridge#readme) | 0 | Windows | **Unknown** | Codex | Unknown |
| [virajverse/freefall](https://github.com/virajverse/freefall#readme) | 0 | macOS, Windows | **Yes** | Model choice advertised | Yes |
| [vynoriq/showme](https://github.com/vynoriq/showme#readme) | 0 | Unknown | **Yes** | OpenAI-compatible API | Yes |
| [Wajahat698/waji](https://github.com/Wajahat698/waji#readme) | 0 | Unknown | **Yes** | Model choice advertised | Yes |
| [WilShi/canopy](https://github.com/WilShi/canopy#readme) | 0 | macOS | **Yes** | OpenAI-compatible vision API | Yes |
| [wunianze666-netizen/curtain](https://github.com/wunianze666-netizen/curtain#readme) | 0 | macOS | **N/A** | Privacy utility | N/A |
| [XM-71-HOPE/openskydive](https://github.com/XM-71-HOPE/openskydive#readme) | 0 | macOS, Windows, Linux | **Yes** | OpenAI-compatible API | Yes |
| [zouravv/open-skydive](https://github.com/zouravv/open-skydive#readme) | 0 | Unknown | **Yes** | OpenAI-compatible API | Unknown |
| [simular-ai/Agent-S](https://github.com/simular-ai/Agent-S#readme) | 13,278 | Windows, macOS | **Limited** | Ollama, OpenRouter, Claude Code, Codex | Yes |
| [microsoft/UFO](https://github.com/microsoft/UFO#readme) | 10,242 | Windows | **Limited** | Ollama, OpenAI, Claude, Gemini, Qwen | Yes |
| [JuanQuenga/skydive-ios](https://github.com/JuanQuenga/skydive-ios#readme) | 177 | iOS | **No** | OpenAI Skydive | No |
| [PallavAg/mobile-dive](https://github.com/PallavAg/mobile-dive#readme) | 56 | iOS | **No** | OpenAI Skydive | No |
| [DanielOu1208/stardive](https://github.com/DanielOu1208/stardive#readme) | 631 | iOS | **Limited** | OpenRouter, Soniox, Apple speech | No |
| [notef-neighbor/musedive-iphone](https://github.com/notef-neighbor/musedive-iphone#readme) | 164 | iOS | **No** | Muse agent | No |
| [HamedMP/scubadive](https://github.com/HamedMP/scubadive#readme) | 5 | iOS, macOS | **No** | OpenAI API | No |
| [deegolol/echo](https://github.com/deegolol/echo#readme) | 155 | Windows | **Limited** | Echo Vision 1, Qwen4-35B-A3B, Claude, OpenAI, DeepSeek | Yes |
| [Pranjal2041/FlashCUA](https://github.com/Pranjal2041/FlashCUA#readme) | 210 | macOS, Linux | **Limited** | Qwen4-35B-A3B, Inkling 2 Small, DeepSeek-V4.1-Flash, Muse Glimmer 1.5 30B, vLLM | Unknown |
| [anycua/kalino](https://github.com/anycua/kalino#readme) | 2 | macOS, Linux, Windows | **Yes** | Qwen4-35B-A3B, ChatGPT, Claude, DeepSeek, Gemini, Self-hosted server | Yes |
| [irtazahashmi/ironpet](https://github.com/irtazahashmi/ironpet#readme) | 16 | macOS, Windows, Linux, iOS | **Limited** | Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot, Pi | Unknown |
| [Siim/superdive](https://github.com/Siim/superdive#readme) | 1 | macOS | **Limited** | Claude Code, Codex, Antigravity, Jev, Groq, MLX, Ollama | Yes |
| [roomkit-live/roomkit-oskv](https://github.com/roomkit-live/roomkit-oskv#readme) | 1 | macOS, Linux, Windows | **Yes** | OpenAI, Claude, Gemini, OpenRouter, OpenAI-compatible servers | Yes |
| [nhtera/oxidive](https://github.com/nhtera/oxidive#readme) | 1 | macOS | **Yes** | Gemini Live, Ollama, LM Studio, OpenAI-compatible API, Claude Code, Codex | Yes |
| [supunsandeepa97/updraft](https://github.com/supunsandeepa97/updraft#readme) | 0 | Windows | **No** | Gemini | No |
| [anandx/skydive-ios](https://github.com/anandx/skydive-ios#readme) | 83 | iOS | **No** | OpenAI Skydive | No |
| [raystepai/raystep-driver](https://github.com/raystepai/raystep-driver#readme) | 1 | macOS | **N/A** | MCP server | N/A |
| [promptadvisers/hover](https://github.com/promptadvisers/hover#readme) | 180 | macOS, Windows, Linux | **Yes** | Ollama, LM Studio, Gemini, OpenAI, Anthropic, OpenAI-compatible API, Codex, Claude Code | Yes |
| [SiluPanda/deskmage](https://github.com/SiluPanda/deskmage#readme) | 0 | macOS, Windows, Linux | **Yes** | Gemma 4 E2B with its own adapter, Ollama, OpenAI-compatible API, Claude, OpenAI, Gemini | Yes |
| [Accio-org/SkyCUA](https://github.com/Accio-org/SkyCUA#readme) | 442 | Linux | **Limited** | SkyCUA-27B (Qwen3.8-27B), vLLM, Transformers | Yes |
| [xyrod6/atlas](https://github.com/xyrod6/atlas#readme) | 0 | macOS | **Yes** | Sleight-2B, Claude Code, Codex, OpenAI, Anthropic, OpenRouter, OpenAI-compatible API, LM Studio, Ollama, llama.cpp | Yes |
| [SSS-Sunshine/QwenDive](https://github.com/SSS-Sunshine/QwenDive#readme) | 471 | Windows, Linux, macOS, Android | **Yes** | Qwen4-35B-A3B-FP8, vLLM, OpenAI-compatible vision APIs, DashScope, MLX, LM Studio | Yes |

## Sources and limitations

The original 257 entries and initial comparisons come from [Manuel Paulo’s Awesome Skydive Alternatives](https://github.com/manuelpaulo/awesome-skydive-alternatives) under the [MIT license](CATALOG-LICENSE.txt). This snapshot includes 22 additional repositories. For the 16 guides, GitHub star counts, most recent default branch commits and public release records were checked on December 22, 2026. Some projects distribute builds outside GitHub. Check current availability before installing. Project links point to their documentation. Star counts are historical. Model labels summarize documentation and project claims, without runtime testing. Provider examples are illustrative. Each project has its own license.

SkyIndex is independent of OpenAI. The pixel icons are decorative, not official project logos. Instrument Sans uses the [SIL Open Font License](fonts/OFL.txt).

## Contribute

For corrections, [open an issue](https://github.com/0xtigerclaw/skydive-alternatives/issues/new) with the repository and a link to the relevant documentation. To update the directory, edit `projects.js`, run `node build-readme.mjs` and include the regenerated README and index.html in the same pull request. Run this command after editing scripts or styles too. It updates the URLs for changed files. Run `node check-filters.mjs` to check filtering and sorting. Open `index.html` directly to preview the static site.
