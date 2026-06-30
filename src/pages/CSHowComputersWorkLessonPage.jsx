import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'How Computers Work - The Big Picture 🖥️',
    text: 'A computer is a machine that takes input, processes it according to instructions, and produces output. Every computer - from a smartwatch to a supercomputer - follows this same fundamental model.\n\nAt its core, every computer does four things:\n1. INPUT - accept data from the world (keyboard, mouse, microphone, sensors)\n2. STORAGE - hold data and instructions in memory\n3. PROCESSING - manipulate data using the CPU\n4. OUTPUT - send results back to the world (screen, speakers, files, network)\n\nThis Input → Process → Output (IPO) model has defined computing since the 1940s and still describes every computer program ever written.',
    bullets: [
      '⌨️  Input devices: keyboard, mouse, touchscreen, camera, microphone',
      '🧠 Processing: the CPU executes billions of instructions per second',
      '💾 Storage: RAM holds active data; SSD/HDD holds permanent data',
      '🖥️  Output devices: monitor, speakers, printer, network packets',
    ],
    tip: 'Every app you use follows IPO. A calculator: input = button press, process = arithmetic, output = number on screen. A streaming service: input = your click, process = server lookup + encoding, output = video frames on your display.',
  },
  {
    type: 'theory',
    title: 'The Von Neumann Architecture 🏛️',
    text: 'In 1945, mathematician John von Neumann described the architecture that ALL modern computers are still built on. The key insight was revolutionary:\n\n"Store the program in the same memory as the data."\n\nBefore this, computers were physically rewired to change their program. Von Neumann\'s stored-program model meant you could change what a computer does simply by loading new instructions into memory - the same way you load data.\n\nThe Von Neumann architecture has five components:\n1. Central Processing Unit (CPU) - executes instructions\n2. Memory Unit (RAM) - stores both data AND instructions together\n3. Input Unit - brings data in from the outside world\n4. Output Unit - sends results out to the world\n5. Bus System - the wires that carry data between all components',
    bullets: [
      '💡 The key idea: program = data stored in memory, not physical wiring',
      '🔄 This is why you can run Word, Chrome, and a game on the same machine',
      '📐 Von Neumann\'s 1945 paper described this before electronic computers existed',
      '⚠️  The "Von Neumann bottleneck": CPU and memory share one bus, limiting speed',
    ],
    tip: 'The Von Neumann bottleneck is why modern CPUs have caches - small, ultra-fast memory built directly into the chip. Caches reduce how often the CPU must wait for data to travel across the slower main memory bus.',
  },
  {
    type: 'theory',
    title: 'The CPU - Brain of the Computer 🧠',
    text: 'The Central Processing Unit (CPU) is the component that actually executes instructions. Everything else in a computer exists to support the CPU.\n\nInside a modern CPU:\n\n• Arithmetic Logic Unit (ALU) - performs all math and logical operations (add, subtract, compare, AND, OR, NOT)\n• Control Unit (CU) - fetches instructions from memory, decodes them, and tells the ALU what to do\n• Registers - tiny, ultra-fast storage inside the CPU (faster than any memory). Holds the values the ALU is currently working on\n• Cache Memory - L1, L2, L3 - layers of fast memory built into the chip to reduce wait time\n• Clock - a crystal oscillator that pulses billions of times per second, synchronizing all operations',
    bullets: [
      '⚡ A 3 GHz CPU executes 3 billion clock cycles every second',
      '🔢 Registers hold single values (8, 16, 32, or 64 bits) during computation',
      '📦 L1 Cache: ~32KB, ~1ns access. RAM: ~16GB, ~100ns access - 100× slower',
      '🧮 The ALU can add two 64-bit numbers in a single clock cycle',
    ],
    tip: 'When you hear "3.6 GHz processor" - that\'s 3,600,000,000 clock cycles per second. Each cycle can complete one or more micro-operations. Modern CPUs complete multiple instructions per cycle through pipelining and superscalar execution.',
  },
  {
    type: 'theory',
    title: 'The Fetch-Decode-Execute Cycle ♻️',
    text: 'The CPU operates in an endless loop called the Fetch-Decode-Execute (FDE) cycle. This is the fundamental heartbeat of every program ever run.\n\nStep 1 - FETCH:\nThe Control Unit reads the next instruction from RAM. The address of this instruction is stored in a special register called the Program Counter (PC). After fetching, the PC is incremented to point to the next instruction.\n\nStep 2 - DECODE:\nThe Control Unit translates the raw binary instruction into signals the CPU understands. It figures out: "Is this an add? A comparison? A memory read? A jump?"\n\nStep 3 - EXECUTE:\nThe ALU or other component carries out the instruction. Results are stored back in a register or written to memory.\n\nThen the cycle repeats - billions of times per second.',
    bullets: [
      '📍 Program Counter (PC) tracks which instruction runs next',
      '🔍 Fetch: copy instruction from RAM into the Instruction Register (IR)',
      '🔓 Decode: interpret the binary opcode to determine the operation type',
      '⚙️  Execute: ALU performs the operation; result goes to register or memory',
    ],
    tip: 'Modern CPUs "pipeline" the FDE cycle - while one instruction is executing, the next is being decoded, and the one after that is being fetched. This is like an assembly line: multiple instructions are in-flight simultaneously, dramatically increasing throughput.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The CPU\'s endless loop of reading, interpreting, and running instructions is called the Fetch-Decode-________ Cycle.',
    codeParts: ['# The CPU\'s fundamental heartbeat\ncycle = "Fetch → Decode → ', '"\nprint("CPU repeats:", cycle, "billions of times/sec")'],
    answer: 'Execute',
    tiles: ['Execute', 'Evaluate', 'Encrypt', 'Export'],
  },
  {
    type: 'theory',
    title: 'Memory - The Hierarchy That Makes Speed Possible 📊',
    text: 'Memory in a computer is not a single thing - it is a hierarchy of different storage types, each with a different speed, size, and cost trade-off. The faster the memory, the smaller and more expensive it is.\n\nThe Memory Hierarchy (fastest → slowest):\n\n🏆 Registers - inside the CPU chip itself. Nanoseconds. ~KB in size.\n⚡ L1 Cache - on the CPU die, per-core. ~0.5–1 ns. ~32–64 KB.\n🔥 L2 Cache - on the CPU die. ~2–4 ns. ~256 KB–1 MB.\n💨 L3 Cache - shared across cores. ~10 ns. ~4–64 MB.\n🔵 RAM (Main Memory) - separate chips on motherboard. ~60–100 ns. ~8–64 GB.\n💿 SSD (Solid State Drive) - ~0.1 ms. ~256 GB–4 TB.\n🐌 HDD (Hard Disk Drive) - mechanical spinning disk. ~5–10 ms. ~1–20 TB.\n📼 Tape/Cloud Archive - slowest. Minutes to hours. Petabytes.',
    bullets: [
      '📉 Each level down is 5–100× slower but 100–1000× larger',
      '🧊 RAM is volatile - loses data when power is cut (it\'s temporary)',
      '💾 SSD/HDD is non-volatile - data persists without power (permanent)',
      '🏎️  A cache miss (data not in L1/L2) can stall the CPU for 200+ cycles',
    ],
    tip: 'The CPU is so fast that it can execute an instruction in 0.3 nanoseconds - but waiting for RAM takes 100ns. That\'s like a racing car waiting at a red light for 5 minutes every time it needs fuel. Caches exist to keep that car moving.',
  },
  {
    type: 'theory',
    title: 'RAM vs. Storage - Active vs. Permanent Memory 💾',
    text: 'Students often confuse RAM and storage. They are fundamentally different:\n\nRAM (Random Access Memory):\n• Stores the programs and data currently in use\n• Extremely fast (nanosecond access)\n• Volatile - loses everything when power is cut\n• Relatively small (8–64 GB in most computers)\n• Think of it as your desk - what you\'re actively working on right now\n\nStorage (SSD or HDD):\n• Stores all your files, apps, and the operating system permanently\n• Much slower (microseconds to milliseconds)\n• Non-volatile - survives power loss\n• Large capacity (256 GB to 20 TB)\n• Think of it as your filing cabinet - everything is there, but you have to retrieve it\n\nWhen you open an app, its code is COPIED from storage into RAM so the CPU can execute it at full speed.',
    bullets: [
      '🚀 Opening an app = copying its code from SSD (slow) into RAM (fast)',
      '😱 "Low memory" warning means RAM is full - the OS must swap to storage',
      '💥 "Unsaved changes lost" happens because work was in RAM, not yet saved to storage',
      '⚡ NVMe SSD reads at ~7 GB/s. RAM reads at ~50 GB/s. CPU registers: ~1000+ GB/s',
    ],
    tip: 'When your computer feels slow with many tabs open, it\'s usually out of RAM - the OS is forced to use storage as "virtual RAM" (called paging/swapping), which is 1000× slower. More RAM = more programs active at once without slowdown.',
  },
  {
    type: 'theory',
    title: 'Transistors & Logic Gates - The Foundation ⚡',
    text: 'Everything a computer does - addition, comparison, memory storage, running programs - ultimately reduces to transistors switching on and off.\n\nA transistor is a microscopic semiconductor switch:\n• ON state = electric current flows = represents binary 1\n• OFF state = no current = represents binary 0\n\nA modern CPU contains ~50 billion transistors etched onto a chip the size of a thumbnail. Each transistor is ~5 nanometers wide - about 10 atoms across.\n\nTransistors are grouped into LOGIC GATES - circuits that implement boolean logic:\n• AND gate - output is 1 only if BOTH inputs are 1\n• OR gate - output is 1 if EITHER input is 1\n• NOT gate - output is the opposite of the input (0→1, 1→0)\n• XOR gate - output is 1 if inputs are DIFFERENT\n• NAND/NOR - AND/OR followed by NOT\n\nFrom just these simple gates, every computation is built.',
    bullets: [
      '🔬 A 5nm transistor is 10,000× thinner than a human hair',
      '⚡ Transistors switch ~3 billion times per second (3 GHz)',
      '🔢 AND + OR + NOT gates are sufficient to build any digital circuit',
      '🧮 A full adder (adds two binary numbers) needs just 5 logic gates',
    ],
    tip: 'The reason a 4GHz CPU is faster than a 2GHz CPU isn\'t magic - it\'s transistors switching twice as fast. The reason new chip generations (5nm vs 10nm) are faster and more efficient is that smaller transistors are closer together, reducing the distance electrons travel.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A __________ is a microscopic semiconductor switch that represents a single binary bit - ON (1) or OFF (0).',
    codeParts: ['# The foundation of all digital computing\nsmallest_unit = "', '"\nprint("A CPU has 50 billion", smallest_unit + "s")'],
    answer: 'transistor',
    tiles: ['transistor', 'capacitor', 'resistor', 'diode'],
  },
  {
    type: 'theory',
    title: 'How a Program Actually Runs 🔄',
    text: 'When you double-click a program, a complex chain of events unfolds:\n\n1. LOADING: The OS reads the program\'s executable file from the SSD/HDD into RAM\n2. PROCESS CREATION: The OS creates a "process" - an isolated sandbox with its own memory space, registers, and resources\n3. PC INITIALIZATION: The CPU\'s Program Counter is set to the first instruction\'s address in RAM\n4. FDE LOOP: The CPU begins the Fetch-Decode-Execute cycle on those instructions\n5. SYSTEM CALLS: When the program needs hardware (disk, network, screen), it asks the OS via a system call - the OS mediates all hardware access\n6. MULTITASKING: The OS rapidly switches the CPU between dozens of processes (context switching) - typically 100–1000 times per second - creating the illusion of simultaneous execution\n7. TERMINATION: When the program exits, the OS reclaims its RAM and process resources',
    bullets: [
      '🔐 Each process gets its own isolated memory space - one crash can\'t corrupt another',
      '🔄 Context switching: CPU saves one process\'s state, loads another\'s in ~microseconds',
      '📞 System calls are the ONLY way programs access hardware - the OS is the gatekeeper',
      '🧵 Threads are lightweight sub-processes within one process sharing the same memory',
    ],
    tip: 'Your computer "runs" hundreds of processes at once - but with 8 CPU cores, only 8 can truly execute simultaneously. The OS scheduler decides which 8 run each millisecond, cycling through all active processes so quickly each feels responsive.',
  },
  {
    type: 'theory',
    title: 'The Bus System - How Components Communicate 🚌',
    text: 'All components in a computer communicate by sending signals along shared pathways called buses. A bus is simply a set of parallel wires carrying data, addresses, or control signals.\n\nThe three main buses:\n\n📍 ADDRESS BUS (unidirectional - CPU → memory):\nCarries the memory address the CPU wants to read from or write to.\nWidth determines max addressable memory: a 32-bit address bus → 4 GB max. 64-bit → 16 exabytes.\n\n📦 DATA BUS (bidirectional):\nCarries the actual data being transferred. Width = 64 bits on modern CPUs (transfers 8 bytes at once).\n\n🎛️  CONTROL BUS (bidirectional):\nCarries command signals: read/write, clock pulses, interrupt requests, and reset signals.\n\nModern computers also use specialized high-speed buses:\n• PCIe (PCI Express) - connects GPU, NVMe SSDs, and expansion cards\n• USB - Universal Serial Bus for external peripherals\n• SATA - connects HDDs and older SSDs',
    bullets: [
      '🚌 All three buses travel together as the "system bus" between CPU and RAM',
      '⚡ PCIe 5.0 (×16 slot) transfers data at up to 128 GB/s for the GPU',
      '📏 A 64-bit data bus transfers 8 bytes per clock cycle to/from RAM',
      '🔔 Interrupt signals on the control bus let devices signal the CPU asynchronously',
    ],
    tip: 'The Von Neumann bottleneck is a bus problem: the CPU, data, and instructions all share the same data bus between CPU and RAM. No matter how fast the CPU is, it can only transfer data as fast as the bus allows.',
  },
  {
    type: 'theory',
    title: 'The Operating System - The Master Manager 🎛️',
    text: 'The Operating System (OS) is system software that manages all hardware resources and provides services to application programs. Without an OS, each app would have to directly manage hardware - an impossible task.\n\nThe OS handles six core responsibilities:\n\n1. PROCESS MANAGEMENT - creates, schedules, and terminates processes; manages multitasking\n2. MEMORY MANAGEMENT - allocates RAM to processes; prevents one process from reading another\'s memory\n3. FILE SYSTEM - organizes data on storage as files and folders; handles read/write operations\n4. DEVICE MANAGEMENT - provides drivers that translate OS commands into hardware-specific signals\n5. SECURITY & ACCESS CONTROL - enforces user permissions; isolates processes from each other\n6. USER INTERFACE - shell (command line) or GUI (graphical desktop) for human interaction\n\nPopular operating systems: Windows 11, macOS Ventura, Linux (Ubuntu, Fedora), Android, iOS',
    bullets: [
      '🔒 Memory isolation: process A literally cannot read process B\'s memory by design',
      '📁 The file system abstracts storage into a familiar folder/file hierarchy',
      '🔧 Device drivers: the OS translator between generic calls and specific hardware',
      '⚖️  The scheduler decides which process gets CPU time and for how long',
    ],
    tip: 'The Linux kernel - the core of Linux, Android, and countless servers - is ~27 million lines of code and is the most widely deployed OS on Earth. It runs on 97% of the top 1 million web servers, every Android phone, and most supercomputers.',
  },
  {
    type: 'theory',
    title: 'Multi-Core CPUs & Parallelism 🔀',
    text: 'For decades, CPU speed increased by raising the clock frequency. But around 2004, physical limits (heat, power consumption) made it impossible to keep going faster. The industry\'s solution: put multiple CPU cores on one chip.\n\nA multi-core processor contains 2, 4, 8, 16, or even 96 independent CPU cores on a single die. Each core can fetch, decode, and execute instructions independently - true parallel execution.\n\nAdditional performance techniques:\n• Hyperthreading / SMT - each core handles 2 threads simultaneously by sharing execution units; appears as 2× the cores to the OS\n• Out-of-Order Execution - CPU reorders instructions to keep all execution units busy\n• Branch Prediction - CPU guesses the result of an if-statement and pre-executes the likely path\n• SIMD (Single Instruction, Multiple Data) - one instruction operates on 8 or 16 values at once; crucial for graphics and AI\n• Turbo Boost - temporarily exceed rated clock speed when thermals allow',
    bullets: [
      '🔀 8 cores = 8 programs (or parts of one program) executing simultaneously',
      '🧵 A modern AMD Threadripper has 96 cores - 192 threads with SMT',
      '🎯 Branch prediction accuracy: ~99% - wrong predictions waste ~20 cycles',
      '🤖 SIMD is why CPUs can process AI matrix math at billions of operations/sec',
    ],
    tip: 'Writing software that actually uses multiple cores requires parallel programming - splitting work into concurrent threads. A single-threaded program runs on only one core regardless of how many you have. This is why "8-core" CPUs don\'t make all software 8× faster.',
  },
  {
    type: 'theory',
    title: 'GPUs - When Parallelism Goes Extreme 🎮',
    text: 'A GPU (Graphics Processing Unit) is a processor designed for massively parallel computation. While a CPU has 8–96 powerful cores optimized for sequential, branchy tasks, a GPU has thousands of simpler cores optimized for doing the same operation on thousands of data points at once.\n\nNVIDIA\'s RTX 4090 GPU has 16,384 CUDA cores vs a CPU\'s 8–16 cores.\n\nGPUs were originally designed for rendering 3D graphics - which requires transforming millions of triangles and shading billions of pixels per frame, each with an identical calculation. This is perfectly suited for SIMD parallelism.\n\nToday GPUs power:\n• Deep Learning / AI - matrix multiplication is massively parallel; GPUs run neural nets 100× faster than CPUs\n• Scientific simulation - fluid dynamics, weather modeling, molecular dynamics\n• Cryptocurrency mining - hashing algorithms are parallelizable\n• Video encoding/decoding - processing millions of pixels per frame\n• Ray tracing - physically accurate light simulation for photorealistic graphics',
    bullets: [
      '🎮 A GPU renders 60+ frames/sec, transforming millions of 3D triangles each frame',
      '🤖 Training GPT-4 used thousands of NVIDIA A100 GPUs for months',
      '⚡ RTX 4090: 82.6 TFLOPS (82 trillion float operations per second)',
      '🧬 AlphaFold protein prediction: ~1 week on 128 GPUs vs ~years on CPUs',
    ],
    tip: 'The entire modern AI revolution - ChatGPT, DALL-E, Stable Diffusion, self-driving cars - runs on GPUs. NVIDIA\'s market cap surpassed $3 trillion in 2024 because every AI company needs massive GPU clusters to train and run their models.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A __________ has thousands of simple parallel cores and is used for graphics rendering and AI - unlike a CPU which has fewer, more powerful cores.',
    codeParts: ['# Specialized for parallel computation\nparallel_processor = "', '"\nprint("AI training runs on:", parallel_processor + "s")'],
    answer: 'GPU',
    tiles: ['GPU', 'CPU', 'RAM', 'SSD'],
  },
  {
    type: 'theory',
    title: 'From Source Code to Execution 📝→⚡',
    text: 'How does Python or C++ code you write actually become machine instructions the CPU runs? There are two main translation paths:\n\nPath 1 - COMPILATION (C, C++, Rust, Go):\n1. Preprocessor - handles #include and #define macros\n2. Compiler - translates source code to assembly language\n3. Assembler - translates assembly to binary machine code (.obj files)\n4. Linker - combines .obj files + libraries into a single executable (.exe)\n5. Loader (OS) - loads the executable into RAM and starts execution\n\nPath 2 - INTERPRETATION (Python, JavaScript, Ruby):\nAn interpreter reads source code line by line and executes it immediately, without creating a separate executable. Slower, but faster to develop and test.\n\nHybrid - Java, Python (CPython bytecode), C#:\nSource code → intermediate bytecode → executed by a Virtual Machine (JVM/.NET CLR) or JIT-compiled to native code at runtime.',
    bullets: [
      '⚡ Compiled code is ~10–100× faster than pure interpreted code',
      '🐍 Python compiles to .pyc bytecode first, then interprets that bytecode',
      '☕ Java: compile once to JVM bytecode, run on any OS with a JVM installed',
      '🔥 JIT (Just-In-Time) compilation: Python/Java hot paths get compiled at runtime',
    ],
    tip: 'Assembly language is a human-readable version of machine code. "MOV RAX, 5" means "put the value 5 into register RAX." The assembler converts this to the binary opcode the CPU literally reads from RAM.',
  },
  {
    type: 'theory',
    title: 'Input & Output - How Computers Sense the World 🌐',
    text: 'Computers are only useful because they can interact with the physical world through Input/Output (I/O) devices and the network.\n\nInput Devices (data flows INTO the computer):\n• Keyboard - generates scancodes for each keypress\n• Mouse / Touchpad - sends relative movement and button events\n• Touchscreen - digitizer reports XY coordinates and pressure of touches\n• Camera - image sensor converts photons to pixels (2D array of RGB values)\n• Microphone - converts sound waves to digital audio samples\n• Sensors - temperature, GPS, accelerometer, gyroscope, biometric\n\nOutput Devices (data flows OUT of the computer):\n• Monitor/Display - renders pixels; LCD, OLED, or micro-LED technology\n• Speakers - converts digital audio back to sound waves via DAC + amplifier\n• Printer - laser or inkjet converts digital image to physical marks on paper\n• Network Interface - transmits data as electrical, optical, or radio signals\n\nI/O devices communicate with the CPU through interrupts - hardware signals that say "I have data ready" - rather than making the CPU constantly poll.',
    bullets: [
      '🖱️  A 1000 DPI mouse reports its position 1000 times per inch of movement',
      '🎵 CD-quality audio: 44,100 samples/second, each 16 bits (65,536 amplitude levels)',
      '📡 A 5G modem sends data as radio waves at 60+ GHz frequencies',
      '🔔 Interrupts let the CPU ignore hardware until it signals "I need attention"',
    ],
    tip: 'Every key you press generates a hardware interrupt. The CPU immediately pauses whatever it was doing, jumps to the keyboard interrupt handler, processes the keycode, then returns to exactly where it left off. This happens in microseconds - faster than you can perceive.',
  },
  {
    type: 'theory',
    title: 'Clock Speed, Benchmarks & Real Performance ⏱️',
    text: 'CPU clock speed (GHz) is the most quoted spec, but it\'s only one part of real-world performance.\n\nWhat clock speed actually means:\nA 3.6 GHz processor completes 3,600,000,000 clock cycles per second. Each cycle can perform one or more operations depending on the instruction.\n\nWhy GHz is not the whole story:\n• IPC (Instructions Per Clock) - different CPU architectures execute different numbers of instructions per cycle. Apple M3 vs Intel Core i9 at the same GHz: M3 wins because its IPC is higher\n• Cache size - more cache = fewer slow RAM accesses = faster in practice\n• Memory bandwidth - how fast data flows between RAM and CPU\n• Process node (nm) - smaller transistors = less power = more transistors per mm²\n• Thermal design - sustained performance depends on cooling; throttling hurts real speed\n\nReal benchmarks measure actual tasks: video rendering, compilation time, game fps, database queries.',
    bullets: [
      '📊 Apple M4 at 4.4 GHz outperforms Intel i9 at 5.6 GHz due to superior IPC',
      '🌡️  Thermal throttling: overheating CPUs slow themselves down to prevent damage',
      '💾 Memory bandwidth bottleneck: even the fastest CPU starves if RAM is too slow',
      '⚡ TSMC 3nm chip fits ~292 million transistors per square millimeter',
    ],
    tip: 'The best benchmark is always the specific workload you care about. A CPU that\'s fastest at gaming is different from the one fastest at compiling code, AI inference, or video editing. General "GHz" comparisons are almost meaningless across different architectures.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The speed at which a CPU completes cycles - measured in GHz - is called the __________ speed.',
    codeParts: ['# How fast the CPU ticks\ncpu_spec = "3.6 GHz ', ' speed"\nprint("My CPU runs at 3.6 billion cycles/sec")'],
    answer: 'clock',
    tiles: ['clock', 'bus', 'core', 'cache'],
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding work! You now understand how computers truly work from the ground up.\n\n✅ Input → Process → Output: the universal computing model\n✅ Von Neumann Architecture: stored-program computer with CPU, RAM, I/O, and bus\n✅ The CPU: ALU, Control Unit, registers, clock, and cache layers\n✅ Fetch-Decode-Execute cycle: the CPU\'s endless heartbeat\n✅ Memory hierarchy: registers → L1/L2/L3 cache → RAM → SSD → HDD\n✅ RAM vs Storage: volatile fast desk vs non-volatile filing cabinet\n✅ Transistors & Logic gates: AND/OR/NOT built from 50 billion microscopic switches\n✅ How a program runs: load → process → FDE loop → system calls → multitasking\n✅ The bus system: address bus, data bus, and control bus\n✅ The Operating System: process, memory, file, device, security, and UI management\n✅ Multi-core CPUs: pipelining, hyperthreading, branch prediction, SIMD\n✅ GPUs: thousands of parallel cores powering graphics and AI\n✅ Compilation vs Interpretation: source code → machine code pipeline\n✅ I/O devices and interrupts: how computers sense and respond to the world\n✅ Clock speed, IPC, and what really determines performance',
  },
];

function CodeDisplay({ slide, selected, feedback }) {
  if (slide.type !== 'fillblank') return null;
  const [before, after] = slide.codeParts;
  const blankColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : selected ? '#c4b5fd' : '#94a3b8';
  const borderColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : '#7c3aed';

  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.97rem', lineHeight: 1.8, boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
      <span style={{ color: '#e2e8f0' }}>{before}</span>
      <span style={{
        display: 'inline-block',
        minWidth: 96, padding: '1px 10px',
        borderBottom: `2.5px solid ${borderColor}`,
        color: blankColor,
        fontWeight: 700, textAlign: 'center',
        transition: 'color 0.2s, border-color 0.2s',
        verticalAlign: 'middle',
      }}>
        {selected || '       '}
      </span>
      <span style={{ color: '#e2e8f0', whiteSpace: 'pre-wrap' }}>{after}</span>
    </div>
  );
}

export default function CSHowComputersWorkLessonPage() {
  const navigate = useNavigate();
  const [slideIdx, setSlideIdx] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [sliding, setSliding] = useState(false);
  const [slideOut, setSlideOut] = useState(false);

  const slide = SLIDES[slideIdx];
  const progress = Math.round((slideIdx / (SLIDES.length - 1)) * 100);

  function goNext() {
    setSlideOut(true);
    setSliding(true);
    setTimeout(() => {
      setSlideIdx(i => i + 1);
      setSelected(null);
      setFeedback(null);
      setSlideOut(false);
      window.scrollTo(0, 0);
      setTimeout(() => setSliding(false), 320);
    }, 280);
  }

  function checkAnswer() {
    if (!selected || feedback) return;
    if (selected === slide.answer) {
      setFeedback('correct');
      setTimeout(goNext, 1000);
    } else {
      setFeedback('wrong');
      setHearts(h => Math.max(0, h - 1));
      setTimeout(() => { setFeedback(null); setSelected(null); }, 900);
    }
  }

  const contentStyle = {
    transition: 'opacity 0.28s ease, transform 0.28s ease',
    opacity: sliding ? 0 : 1,
    transform: sliding ? (slideOut ? 'translateX(-32px)' : 'translateX(32px)') : 'translateX(0)',
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans',sans-serif", display: 'flex', flexDirection: 'column' }}>

      <header style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem', position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <Link to="/courses/cs/intro-to-computer-science" style={{ color: '#1d4ed8', fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
        <div style={{ flex: 1, height: 12, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg,#0369a1,#1d4ed8)', borderRadius: 999, transition: 'width 0.45s ease' }} />
        </div>
        <div style={{ display: 'flex', gap: 3, flexShrink: 0 }}>
          {Array.from({ length: MAX_HEARTS }, (_, i) => (
            <span key={i} style={{ fontSize: '1.05rem', opacity: i < hearts ? 1 : 0.18, transition: 'opacity 0.3s' }}>❤️</span>
          ))}
        </div>
      </header>

      <main style={{ flex: 1, maxWidth: 640, margin: '0 auto', width: '100%', padding: '2rem 1.5rem 2.5rem', display: 'flex', flexDirection: 'column', ...contentStyle }}>

        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
          {slide.type === 'complete' ? 'Complete' : `Step ${slideIdx + 1} of ${SLIDES.length}`}
        </div>

        <h2 style={{ fontSize: '1.55rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.75rem', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          {slide.title}
        </h2>

        {slide.instruction && (
          <p style={{ fontSize: '1rem', color: '#475569', margin: '0 0 1.25rem', lineHeight: 1.65 }}>
            {slide.instruction}
          </p>
        )}

        {slide.text && (
          <p style={{ fontSize: '0.94rem', color: '#334155', margin: '0 0 1.2rem', lineHeight: 1.82, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {slide.bullets && (
          <ul style={{ margin: '0 0 1.2rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {slide.bullets.map((b, i) => (
              <li key={i} style={{
                fontSize: '0.89rem', color: '#334155', lineHeight: 1.55,
                background: '#f0f9ff', borderRadius: 10,
                padding: '0.55rem 0.9rem',
                borderLeft: '3px solid #0369a1',
              }}>
                {b}
              </li>
            ))}
          </ul>
        )}

        {slide.tip && (
          <div style={{
            background: '#f0f9ff', border: '1.5px solid #bae6fd',
            borderRadius: 12, padding: '0.75rem 1rem',
            marginBottom: '1.2rem', display: 'flex', gap: '0.6rem', alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: 2 }}>💡</span>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#0c4a6e', lineHeight: 1.65 }}>{slide.tip}</p>
          </div>
        )}

        {slide.codeParts && (
          <CodeDisplay slide={slide} selected={selected} feedback={feedback} />
        )}

        {feedback && (
          <div style={{
            padding: '0.75rem 1rem', borderRadius: 12, marginBottom: '1rem',
            background: feedback === 'correct' ? '#dcfce7' : '#fee2e2',
            color: feedback === 'correct' ? '#166534' : '#991b1b',
            fontWeight: 700, fontSize: '0.92rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            border: `1.5px solid ${feedback === 'correct' ? '#bbf7d0' : '#fecaca'}`,
          }}>
            {feedback === 'correct' ? '✅ Correct! Well done!' : '❌ Not quite - try again!'}
          </div>
        )}

        {slide.type === 'fillblank' && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.75rem' }}>
            {slide.tiles.map(tile => {
              const isSelected = selected === tile;
              return (
                <button
                  key={tile}
                  style={{
                    padding: '0.6rem 1.15rem', borderRadius: 10,
                    border: `2px solid ${isSelected ? '#0369a1' : '#e2e8f0'}`,
                    background: isSelected ? '#e0f2fe' : '#fff',
                    color: isSelected ? '#0369a1' : '#1e293b',
                    fontWeight: 700, fontSize: '0.93rem', cursor: 'pointer',
                    boxShadow: isSelected ? '0 0 0 3px rgba(3,105,161,0.15)' : '0 2px 4px rgba(0,0,0,0.06)',
                    transition: 'all 0.15s ease',
                    transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                  }}
                  onClick={() => !feedback && setSelected(isSelected ? null : tile)}
                >
                  {tile}
                </button>
              );
            })}
          </div>
        )}

        <div style={{ flex: 1 }} />

        {slide.type === 'theory' && (
          <button
            style={{
              width: '100%', padding: '0.95rem',
              background: 'linear-gradient(135deg,#0369a1,#1d4ed8)',
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: '0 4px 0 #075985, 0 6px 20px rgba(3,105,161,0.3)',
              letterSpacing: '0.01em', fontFamily: 'inherit',
              transition: 'transform 0.1s',
            }}
            onClick={goNext}
            onMouseDown={e => e.currentTarget.style.transform = 'translateY(2px)'}
            onMouseUp={e => e.currentTarget.style.transform = ''}
          >
            Continue →
          </button>
        )}

        {slide.type === 'fillblank' && (
          <button
            style={{
              width: '100%', padding: '0.95rem',
              background: selected && !feedback ? 'linear-gradient(135deg,#0369a1,#1d4ed8)' : '#e2e8f0',
              color: selected && !feedback ? '#fff' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback ? '0 4px 0 #075985,0 6px 20px rgba(3,105,161,0.3)' : 'none',
              transition: 'all 0.2s ease', letterSpacing: '0.01em', fontFamily: 'inherit',
            }}
            onClick={checkAnswer}
            disabled={!selected || !!feedback}
          >
            Check Answer
          </button>
        )}

        {slide.type === 'complete' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{
              background: 'linear-gradient(135deg,#e0f2fe,#dbeafe)',
              border: '1.5px solid #bae6fd', borderRadius: 14,
              padding: '1rem 1.2rem', fontSize: '0.87rem', color: '#0c4a6e',
              lineHeight: 1.78, whiteSpace: 'pre-line',
            }}>
              {slide.text}
            </div>
            <button
              style={{
                width: '100%', padding: '0.95rem',
                background: 'linear-gradient(135deg,#059669,#047857)',
                color: '#fff', border: 'none', borderRadius: 14,
                fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
                boxShadow: '0 4px 0 #065f46,0 6px 20px rgba(5,150,105,0.3)',
                letterSpacing: '0.01em', fontFamily: 'inherit',
              }}
              onClick={() => navigate('/courses/cs/intro-to-computer-science')}
            >
              Back to Intro to CS 🎉
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
