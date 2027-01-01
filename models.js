// Model-level evidence. Only named, documented pairings are included in the agent filter.
const computerModels = (() => {
  const hf='https://huggingface.co/',gh='https://github.com/';
  const os=gh+'saadkamal/opensky/blob/main/docs/local.md';
  const ld=gh+'EschatiaLabs/localdive/blob/main/docs/models.md';
  const df=hf+'docling-project/DeskForge-Gemma4-E4B';
  const data=[];
  function add(id,name,role,mode,size,memory,runtimes,agents,description,score,steps,links){
    data.push({id,name,role,mode,size,memory,runtimes,agents,description,score,steps,links});
  }
  add('sleight-2b','Sleight-2B','Desktop actions','Local','2B','Atlas requires macOS 15 or later on Apple silicon. Allow about 4 GB of disk space for the speech and action models, plus space for the build.',
    ['MLX','Transformers'],['Atlas'],
    'Atlas runs Sleight-2B on the Mac with MLX. It chooses the next action from a list of controls and can defer to a larger planner. The standalone model also supports Transformers.',
    'Atlas completed 3 of 3 SkyBench drafts in a median of 37.06 seconds, including the spoken prompt. The author reports that Claude Opus 5.6 chose every step. This run does not measure Sleight-2B alone.',
    ['Follow the Atlas build guide on an Apple silicon Mac. Review the microphone, Accessibility and Screen Recording permissions during setup.',
     'Download the speech model and Sleight-2B in Atlas. For local use, choose a vision model served on the same Mac or select no planner for simple commands.',
     'Keep confirmations on. Hold Control + Option + Space, say “Open Notes” and release the keys. Check that the intended app opens.'],
    {'Model card':hf+'xyrod6/Sleight-2B','MLX weights':hf+'xyrod6/Sleight-2B-MLX','Atlas setup':gh+'xyrod6/atlas#get-started','SkyBench run':'https://0xtigerclaw.github.io/skybench/pr-15-atlas-1.html'});
  add('skycua-27b','SkyCUA-27B','Desktop actions','Local','27B','The vLLM setup requires Linux x86-64 and a CUDA build toolchain. Accio does not specify a minimum GPU memory size in the quick start.',
    ['vLLM','Transformers'],['SkyCUA'],
    'SkyCUA uses one model for quick actions and longer planning. It reads a screenshot and returns a proposed action. Your app executes the action and sends back the next screenshot.',
    'Accio reports 65.62% on OSWorld-50 with SkyCUA-27B, compared with 57.62% for the base Qwen3.8-27B model.',
    ['Clone the SkyCUA repository. From its root, create a Python 3.12 environment and install the vLLM dependencies.\n`uv venv --python 3.12`\n`source .venv/bin/activate`\n`uv pip install -r requirements-vllm.txt`',
     'Download the complete SkyCUA-27B checkpoint from Hugging Face. Point the server at the downloaded directory.\n`skycua-serve --model /path/to/SkyCUA-27B --backend vllm`',
     'When `http://127.0.0.1:8000/readyz` reports ready, activate the same environment in a second terminal. Test with a sample screenshot and inspect the proposed action before connecting an executor.\n`python examples/predict.py screen.png "Open the formatting menu"`'],
    {'Model weights':hf+'Accio-Lab/SkyCUA-27B','Setup and evaluations':gh+'Accio-org/SkyCUA'});
  add('deskforge','DeskForge-Gemma4-E4B','Grounding','Local','E4B','No published RAM minimum. Size the accelerator for the full checkpoint, image tokens and context.',
    ['vLLM','Transformers'],[],
    'Turns a screenshot and one instruction into a proposed PyAutoGUI action. The paper pairs it with a Qwen3.6-27B planner. Other agents need an adapter for its action format.',
    '85.12% mean on held-out DeskForge conditions. ScreenSpot-Pro 21.95% and ScreenSpot-v2 79.56%. These measure target selection, not task completion.',
    ['Use a compatible GPU environment. The authors tested vLLM 0.28 or Transformers 5.16 with Accelerate. The published checkpoint already includes the fine-tune.',
     'For vLLM, serve on the loopback interface.\n`vllm serve docling-project/DeskForge-Gemma4-E4B --host 127.0.0.1 --max-model-len 8192 --mm-processor-kwargs \'{"max_soft_tokens":1120}\'`',
     'Send the model card’s system prompt, one test screenshot and the task to `http://127.0.0.1:8000/v1`. Convert fractional x and y into screenshot pixels and draw the proposed point. Validate an allowlist of actions before handing any to an executor. Never execute generated code directly.'],
    {'Model and setup':df,'DeskForge paper':'https://arxiv.org/abs/2610.02320','Dataset':hf+'datasets/docling-project/DeskForge-1M'});
  add('deskforge-gguf','DeskForge-Gemma4-E4B GGUF','Grounding','Conditional','E4B · Q4_K_M','5.30 GB weights plus a 560 MB Q8 projector on disk. Allow extra memory for inference.',
    ['llama.cpp'],[],
    'Community quantization of DeskForge. Screenshot support depends on a compatible multimodal build and the matching vision projector. No verified agent or Ollama pairing.',
    'The original model’s scores do not establish accuracy for this quantization.',
    ['Download both files from the same conversion. Use a recent llama.cpp build supporting Gemma 4 vision. Check image support before connecting any agent.',
     'In the download directory, try the local multimodal server.\n`llama-server -m DeskForge-Gemma4-E4B.Q4_K_M.gguf --mmproj DeskForge-Gemma4-E4B.mmproj-Q8_0.gguf --host 127.0.0.1 --port 8080`',
     'Send a test screenshot with the original prompt. Check the image was processed and the predicted point is correct. If the projector cannot load, use the original checkpoint.'],
    {'Files and sizes':hf+'mradermacher/DeskForge-Gemma4-E4B-GGUF/tree/main','Original prompt':df,'Vision runtime':gh+'ggml-org/llama.cpp/blob/master/docs/multimodal.md'});
  add('qwen3-vl-2b','Qwen3-VL 2B Instruct','Vision planner','Local','2B','About 1.9 GB to download. The running model and speech engine need additional memory.',
    ['Built-in','Ollama'],['Opensky'],
    'A simple starting point for Windows and macOS. Opensky bundles local speech with the vision model. Linux users can connect through Ollama.',
    'Opensky reports 7 of 7 targets in its small pointing test with Ollama. This is a project check, not a full desktop benchmark.',
    ['In Opensky setup select “Keep it on this PC” or “Keep it on this Mac” and finish the download. Skip the next step if using the built-in option.',
     'For Ollama, start the service and run `ollama pull qwen3-vl:2b-instruct`. In Opensky choose Settings → Your AI → Switch → Connect your own server.',
     'Connect to `http://localhost:11434/v1`, select the model and continue. Ask it to point at a button in a blank editor, then repeat offline.'],
    {'Opensky local setup':os,'Ollama model':'https://ollama.com/library/qwen3-vl:2b-instruct'});
  add('qwen3-vl-4b','Qwen3-VL 4B','Vision planner','Local','4B','Ollama’s 4B download is about 3.3 GB. Context and image processing use extra RAM.',
    ['Ollama'],['OpenDive (sourabhsinha396)','Opensky'],
    'A local vision option for the Rust OpenDive client. Opensky also documents the 4B Instruct variant.',
    'Opensky reports 7 of 7 pointing targets with 4B Instruct. Results apply to that test and variant.',
    ['Start Ollama and fetch the model with `ollama pull qwen3-vl:4b`. Check the installed tag with `ollama list`.',
     'In OpenDive by sourabhsinha396 select Add a model → Ollama and choose qwen3-vl:4b. Test a pointing request before giving control.',
     'For Opensky use `ollama pull qwen3-vl:4b-instruct` and connect the model through `http://localhost:11434/v1`.'],
    {'OpenDive setup':gh+'sourabhsinha396/opendive#models','Opensky test':os,'Ollama model':'https://ollama.com/library/qwen3-vl:4b'});
  add('dexter','Dexter-1 0.8B','Pointer control','Local','0.8B','Apple Silicon with MLX or NVIDIA CUDA. The maintainers flag latency on MLX. No fixed minimum published here.',
    ['MLX','PyTorch'],['Freefall','OpenSkydive (Steelman)','OpenPeeP'],
    'Executes pointer movements under a planner. Each agent must talk to the Dexter WebSocket server. This model does not accept chat requests.',
    'The model emits four successive mouse states per prediction. This describes its output, not a task accuracy score.',
    ['Clone Steelman-Labs/dexter and enter `src/server`. Install uv and run `uv sync`.',
     'For Apple Silicon use `uv run dexter-server serve --host 127.0.0.1 --port 8765 --device mlx`. For the NVIDIA path use `--device cuda:0` with the documented CUDA environment.',
     'In Freefall set FREEFALL_POINTER to dexter and FREEFALL_DEXTER_URL to `ws://127.0.0.1:8765/ws`. Steelman’s OpenSkydive uses DEXTER_SERVER_URL. OpenPeeP has a Hands setting. Check pointing first. The planner can still be remote.'],
    {'Model':hf+'SteelmanLabs/Dexter-1-0.8B','Server':gh+'Steelman-Labs/dexter','Freefall':gh+'walidboulanouar/freefall','Steelman':gh+'Steelman-Labs/open-skydive','OpenPeeP':gh+'the-ternellius/OpenPeeP/blob/main/docs/SETUP.md'});
  for(const [profile,vision,brain,ram,download,score] of [
    ['tiny','0.8','2',8,'0.7 GB + 2.7 GB','66/69'],
    ['balanced','4','4',16,'3.4 GB + 3.3 GB','63/69']
  ]){
    for(const eyes of [true,false]){
      const tag=eyes?'mertkayacs/deixis-'+vision+'b:q4_k_m':'qwen3.5:'+brain+'b';
      add(eyes?'deixis-'+profile:'qwen35-'+profile,eyes?'Deixis '+vision+'B':'Qwen3.5 '+brain+'B',eyes?'Grounding':'Vision planner','Local',(eyes?vision:brain)+'B',
        ram+' GB system RAM suggested for the '+profile+' profile. Model downloads total approximately '+download+' (eyes + planner).',
        ['Ollama'],['localdive'],
        eyes?'Finds targets that the accessibility tree cannot supply. The '+profile+' profile pairs it with Qwen3.5 '+brain+'B for planning and decisions.':
        'Plans steps and makes short decisions in localdive’s '+profile+' profile. Deixis '+vision+'B handles pointing.',
        'The full '+profile+' profile scored '+score+' in localdive’s published checks. This is a paired system result, not an individual model score.',
        ['Install localdive and start Ollama 0.12.11 or newer. Inspect the profiles with `localdive models list`.',
         'Install and select the paired profile with `localdive models pull '+profile+'`. In Model settings confirm the '+(eyes?'eyes use the deixis adapter with ':'brain and decision model use ')+ '`'+tag+'`.',
         'Run `localdive doctor --models-only`. After the checks pass, start localdive and try a show-only request in a test window.'],
        {'Profiles and tests':ld,'Agent setup':gh+'EschatiaLabs/localdive','Ollama model':'https://ollama.com/'+(eyes?'':'library/')+tag});
    }
  }
  add('lfm3','LFM3-VL 2B','Vision planner','Local','2B','About 1.5 GB download. localdive suggests sharing one loaded model between roles on 8 GB systems.',
    ['Ollama','LM Studio'],['localdive'],
    'A compact single-model route for both screen understanding and planning. The separate decision role still needs a compatible backend.',
    'localdive reports a planning pass and 5 of 5 points on its L4 GPU smoke test.',
    ['Install localdive and Ollama. Run `ollama pull lfm3-vl:2b`.',
     'Run `localdive config edit`. In both brain and eyes, use runtime ollama, model lfm3-vl:2b and vision enabled. In eyes, choose the generic-json adapter.',
     'Keep the decision model configured. Run `localdive doctor --models-only` before enabling input control.'],
    {'localdive configuration':ld,'Ollama model':'https://ollama.com/library/lfm3-vl:2b'});
  add('ui-tars','UI-TARS 1.5 7B','Desktop actions','Local','7B','Roughly 14 GB for 7B BF16 weights alone. Plan for additional GPU memory for images, cache and serving.',
    ['vLLM','Transformers'],['UI-TARS Desktop'],
    'Produces desktop actions from a task and screenshot. UI-TARS Desktop documents this model. A self-hosted deployment must match its endpoint and prompt format.',
    'Released 7B checkpoint · 49.6% ScreenSpot-Pro and 27.5% OSWorld. The larger UI-TARS 1.5 results are separate.',
    ['Use a compatible GPU and an environment with vLLM. Start a local endpoint with `vllm serve ByteDance-Seed/UI-TARS-1.5-7B --host 127.0.0.1 --port 8000`.',
     'Use the official desktop prompt and verify one screenshot request against the local endpoint. Check the returned model ID at `http://127.0.0.1:8000/v1/models`.',
     'Choose the UI-TARS 1.5 provider in UI-TARS Desktop. Enter the local base URL ending in /v1 and the served model ID. Test coordinate alignment before allowing actions.'],
    {'Model and results':hf+'ByteDance-Seed/UI-TARS-1.5-7B','Desktop settings':gh+'bytedance/UI-TARS-desktop/blob/main/docs/quick-start.md','Prompt':gh+'bytedance/UI-TARS'});
  add('opencua','OpenCUA 7B','Desktop actions','Local','7B','Single GPU in the reference setup. Approximately 14 GB for BF16 weights alone, plus working memory.',
    ['vLLM','Transformers'],['OpenCUA reference agent'],
    'A research agent for planning and acting across desktop applications. Use the project’s tokenizer, prompt template and action parser.',
    'OSWorld-Verified success for the 7B model · 24.3% at 15 steps and 27.9% at 50 steps.',
    ['Follow the OpenCUA repository’s inference environment instructions. Use the 7B checkpoint and a supported vLLM version. Review model code before enabling any custom code it requires.',
     'Use the single-GPU launch example with model `xlangai/OpenCUA-7B`, served name opencua-7b, host 127.0.0.1 and port 8000.',
     'From model/inference run `python vllm_inference.py`. Inspect example outputs before trying the project’s OSWorld agent in an isolated desktop.'],
    {'Model':hf+'xlangai/OpenCUA-7B','Inference':gh+'xlang-ai/OpenCUA','Results':gh+'xlang-ai/OpenCUA/blob/main/model/README.md'});
  add('gui-actor','GUI-Actor 2B','Grounding','Local','2B','Reference code uses CUDA and BF16. About 4 GB for 2B BF16 weights alone, with extra space required for image features.',
    ['PyTorch','Transformers'],[],
    'Scores candidate screen locations using a dedicated pointer head. Use the Microsoft reference inference code and pass its point to a separate planner or executor.',
    'Microsoft reports 36.7% on ScreenSpot-Pro for GUI-Actor 2B and 41.8% with a separate verifier.',
    ['Clone microsoft/GUI-Actor. In a clean Python environment follow its CUDA requirements and run `pip install -e .` from the repository.',
     'In the inference example use `microsoft/GUI-Actor-2B-Qwen2-VL` with the project’s pointer-enabled model class.',
     'Run on a saved screenshot. Map the returned candidate locations onto the original image and inspect the strongest point before integration.'],
    {'Model':hf+'microsoft/GUI-Actor-2B-Qwen2-VL','Pointer example':gh+'microsoft/GUI-Actor'});
  add('showui','ShowUI 2B','Grounding','Local','2B','About 4 GB for 2B BF16 weights alone. Image resolution and visual tokens affect actual GPU usage.',
    ['Transformers','PyTorch'],[],
    'Locate an interface element or propose a navigation step. A custom client has to translate the result into the agent’s coordinate and action format.',
    'Use the project’s grounding example to check point placement separately from navigation.',
    ['Install the compatible PyTorch environment, Transformers, Accelerate and qwen-vl-utils specified in the ShowUI quick start.',
     'Load `showlab/ShowUI-2B` with the Qwen2-VL conditional generation class and its matching processor.',
     'Use the GUI grounding example on a test image. Overlay the predicted point before passing it to a runner.'],
    {'Model':hf+'showlab/ShowUI-2B','Quick start':gh+'showlab/ShowUI/blob/main/QUICK_START.md'});
  add('run14','Gemma 4 12B Browser Agent Run 14','Browser actions','Conditional','12B + LoRA','The unquantized base alone is roughly 24 GB at BF16. Allow extra room for the adapter, vision and context. Training hardware is not an inference minimum.',
    ['Transformers','PEFT'],[],
    'Experimental adapter for web navigation. Requires the exact base model and a browser runner that can parse its action vocabulary.',
    'The author reports 209/314 action matches, but only 113/314 valid coordinates on the held-out steps. This is not a completed-task rate.',
    ['Obtain access to `google/gemma-4-12B-it-qat-q4_0-unquantized`. Install compatible PyTorch, Transformers, PEFT, Accelerate and Pillow.',
     'Follow the model card to load the base processor and weights, then attach `medelharchaoui/gemma4-12b-browser-agent-run14` with PeftModel.from_pretrained.',
     'Feed a saved browser screenshot, task and prior actions. Check coordinates and the action schema before using a browser adapter.'],
    {'Adapter and example':hf+'medelharchaoui/gemma4-12b-browser-agent-run14','Required base':hf+'google/gemma-4-12B-it-qat-q4_0-unquantized'});
  add('functiongemma','FunctionGemma 270M','Tool routing','Local','270M','The Ollama Q8 model is about 301 MB on disk. Memory use also depends on the prompt and tool definitions.',
    ['Ollama','Transformers'],[],
    'Converts text to a structured function call. It cannot see a screenshot. Supply a separate vision model and define the tools your client allows.',
    'Screen grounding benchmarks do not apply. Evaluate correct function selection and argument validity for your tools.',
    ['Install Ollama and fetch the model with `ollama pull functiongemma:270m`.',
     'Send a text prompt and a small tool schema to the local chat API. Begin with a harmless function that only returns a preview.',
     'Validate the selected function and its arguments. The host application must provide the tools and any approval step.'],
    {'Model':hf+'google/functiongemma-270m-it','Ollama':'https://ollama.com/library/functiongemma:270m','Google guide':'https://ai.google.dev/gemma/docs/functiongemma'});
  add('echo-vision-1','Echo Vision 1','Grounding','Local','GGUF · Q8_0 to IQ4_XS',
    'Echo recommends 12 GB or more of VRAM for Q8_0, or 8–11 GB for its lighter IQ4_XS option.',
    ['llama.cpp'],['Echo'],
    'Locates controls on Windows screenshots. Echo can send text and screenshots to a separate cloud planner even when this step runs locally.',
    'On 72 Windows 11 targets, the authors report 56 hits in one pass and 60 with zoom for Q8_0. This measures click placement only.',
    ['Choose Q8_0 with the F16 vision projector or IQ4_XS with the Q8_0 projector. Download both files in your chosen pair from the model card.',
     'Load the weights and matching projector in a multimodal llama.cpp build. Use the click prompt from the model card on a sample screenshot.',
     'Check the predicted point against the target before connecting the model to any mouse controls.'],
    {'Model card':hf+'deegoo/echo-vision-1','Echo':gh+'deegolol/echo'});
  add('gemini-live','Gemini Live','Realtime voice','Hosted','API','No downloadable local weights. Requires network access and a provider account.',
    ['Google API'],['iCode Dive','Opensky','Oxidive','Fast urPal'],
    'A hosted option for realtime voice and screen sessions. The selected client sends audio and may send window frames to the service.',
    'Realtime latency and voice interaction differ from static screenshot grounding.',
    ['Use the project’s supported Gemini Live model in a Google AI Studio project. Check availability and account limits.',
     'Select Gemini Live in iCode Dive onboarding or Opensky connection settings. Configure credentials in the app, never in a shared URL.',
     'Choose an empty test window and verify the microphone and screen scope before starting a session.'],
    {'iCode Dive':gh+'icodehq/icode-dive','Opensky':gh+'saadkamal/opensky','Oxidive':gh+'nhtera/oxidive','Fast urPal':gh+'Sh1fuIs/urPal','Service':'https://ai.google.dev/gemini-api/docs/live'});
  return data;
})();
if(typeof module!=='undefined')module.exports=computerModels;
