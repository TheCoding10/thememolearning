import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Why Computers Use Binary 🔢',
    text: 'Everything a computer stores, processes, and transmits is ultimately represented as binary - sequences of 0s and 1s. But why?\n\nComputers are built from billions of transistors - tiny electronic switches that are either ON or OFF. There is no "kind of on." This physical two-state reality maps perfectly onto a two-symbol number system:\n\n• Transistor OFF → 0 (no voltage)\n• Transistor ON  → 1 (voltage present)\n\nThis is binary - Base 2 - where the only valid digits are 0 and 1.\n\nWhy not base 10 like humans use? Because designing electronics that reliably distinguish ten voltage levels (0V, 0.5V, 1V ... 4.5V) is incredibly difficult and error-prone. Two levels (off/on) is robust, noise-resistant, and fast.\n\nEvery number, letter, image, video, and program on every device in the world is encoded as patterns of these two states.',
    bullets: [
      '⚡ Transistor = electronic switch with exactly two states: ON (1) or OFF (0)',
      '🔒 Binary is noise-resistant - "almost on" is still read as 0 or 1',
      '🧮 Base 2 means only two digits exist: 0 and 1 (vs base 10\'s 0–9)',
      '🌍 All digital information - text, images, video, code - is stored in binary',
    ],
    tip: 'The reliability of binary is why CDs and DVDs store data as microscopic pits (0) and lands (1) on a reflective surface. A laser reads these two states at millions per second. Ten states would require near-perfect precision; two states are forgiving.',
  },
  {
    type: 'theory',
    title: 'Bits and Bytes - Units of Digital Information 📦',
    text: 'A bit (binary digit) is the smallest unit of information in computing - a single 0 or 1. One bit can represent exactly two states: on/off, true/false, yes/no.\n\nBut one bit alone can\'t store much. So bits are grouped:\n\n📦 1 Bit = one 0 or 1\n📦 4 Bits = 1 Nibble = 16 possible values\n📦 8 Bits = 1 Byte = 256 possible values (0–255)\n\nThe byte is the fundamental unit of computer storage. Almost all modern data is measured in bytes:\n\n• 1 Kilobyte (KB) = 1,024 bytes ≈ a short text file\n• 1 Megabyte (MB) = 1,024 KB ≈ a high-quality photo\n• 1 Gigabyte (GB) = 1,024 MB ≈ a full HD movie\n• 1 Terabyte (TB) = 1,024 GB ≈ a large hard drive\n• 1 Petabyte (PB) = 1,024 TB ≈ Facebook stores ~100 PB of photos\n• 1 Exabyte (EB) = 1,024 PB ≈ the entire internet generates ~2.5 EB daily',
    bullets: [
      '🔢 1 byte = 8 bits = 256 unique patterns (2⁸ = 256)',
      '📷 A 12-megapixel camera produces ~36 MB of raw data per photo',
      '🎵 A 3-minute MP3 song is roughly 3–5 MB; uncompressed WAV is ~30 MB',
      '🌐 The global internet transmits ~400 exabytes of data per day (2024)',
    ],
    tip: 'Why 1 KB = 1,024 bytes (not 1,000)? Because 1,024 = 2¹⁰ - a "round number" in binary. Hard drive manufacturers use 1 KB = 1,000 bytes (decimal) to make drives appear larger. Your OS uses 1,024, so a "500 GB" drive appears as ~465 GB in Windows or macOS. This is intentional marketing.',
  },
  {
    type: 'theory',
    title: 'Binary Place Values - Reading & Writing Binary 📐',
    text: 'Just as decimal (base 10) uses place values of 1, 10, 100, 1000... binary (base 2) uses place values that are powers of 2:\n\n128 | 64 | 32 | 16 | 8 | 4 | 2 | 1\n (2⁷)(2⁶)(2⁵)(2⁴)(2³)(2²)(2¹)(2⁰)\n\nTo read a binary number, multiply each digit by its place value and sum:\n\nExample: 1 0 1 1 0 1 0 1\n= 128 + 0 + 32 + 16 + 0 + 4 + 0 + 1\n= 181 in decimal\n\nAnother example: 0 1 0 0 1 1 0 1\n= 0 + 64 + 0 + 0 + 8 + 4 + 0 + 1\n= 77 in decimal\n\nAn 8-bit number (1 byte) can represent values from 00000000 (0) to 11111111 (255).\nA 16-bit number: 0 to 65,535\nA 32-bit number: 0 to 4,294,967,295 (~4.3 billion)\nA 64-bit number: 0 to 18,446,744,073,709,551,615 (~18.4 quintillion)',
    bullets: [
      '📊 Each position doubles: rightmost = 1, next = 2, then 4, 8, 16, 32, 64, 128',
      '🔢 8-bit max: 11111111 = 255 (all eight 1s = 128+64+32+16+8+4+2+1)',
      '💡 32-bit integers explain why old systems had a "2 GB file size limit"',
      '📅 The Y2K38 bug: Unix timestamps are 32-bit, so they overflow in January 2038',
    ],
    tip: 'A quick trick: if the rightmost bit is 1, the number is odd. If it\'s 0, the number is even. This is because only the 2⁰ = 1 place contributes an odd value. All other place values (2, 4, 8, 16...) are even.',
  },
  {
    type: 'theory',
    title: 'Converting Between Decimal and Binary ↔️',
    text: 'Decimal → Binary (division method):\nRepeatedly divide by 2 and record the remainders. Read remainders bottom-to-top.\n\nExample: Convert 45 to binary\n45 ÷ 2 = 22 remainder 1 ← least significant bit\n22 ÷ 2 = 11 remainder 0\n11 ÷ 2 = 5  remainder 1\n 5 ÷ 2 = 2  remainder 1\n 2 ÷ 2 = 1  remainder 0\n 1 ÷ 2 = 0  remainder 1 ← most significant bit\nRead bottom-to-top: 101101 = 45 ✓\n\nBinary → Decimal (place value method):\n1 0 1 1 0 1 = 32 + 0 + 8 + 4 + 0 + 1 = 45 ✓\n\nShortcut - Subtraction method:\nStart with the largest power of 2 ≤ your number:\n45: largest = 32 (2⁵) → 1, remainder 13\n13: largest = 8 (2³)  → 1, remainder 5\n 5: largest = 4 (2²)  → 1, remainder 1\n 1: largest = 1 (2⁰)  → 1, remainder 0\nResult: 101101',
    bullets: [
      '➗ Division method: divide by 2 repeatedly, collect remainders in reverse',
      '➕ Place value method: sum the powers of 2 where bits are 1',
      '🔢 Binary 1111 = 8+4+2+1 = 15 (always one less than the next power of 2)',
      '✅ Verify: binary 101101 → 32+8+4+1 = 45 ✓',
    ],
    tip: 'A useful pattern: any binary number of all 1s equals 2ⁿ − 1. So 1111 (four 1s) = 2⁴ − 1 = 15. And 11111111 (eight 1s) = 2⁸ − 1 = 255. This is why 8-bit color has 256 values (0–255) and 16-bit audio has 65,536 levels (0–65535).',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'An 8-bit binary number can represent 256 unique values because 2 raised to the power of ________ equals 256.',
    codeParts: ['# Binary capacity formula\nbits = ', '\nmax_values = 2 ** bits\nprint(f"8-bit can store {max_values} unique patterns")  # 256'],
    answer: '8',
    tiles: ['8', '4', '16', '10'],
  },
  {
    type: 'theory',
    title: 'Hexadecimal - Binary\'s Human-Readable Shorthand 🔵',
    text: 'Binary is precise but verbose. The number 255 in binary is 11111111 - hard to read, easy to mistype. Hexadecimal (base 16) solves this by grouping every 4 bits into a single digit.\n\nBase 16 uses 16 symbols: 0–9 and A–F:\n0=0, 1=1, 2=2, ..., 9=9, A=10, B=11, C=12, D=13, E=14, F=15\n\nConverting binary → hex: group bits by 4 from the right:\n1111 0011 = F3 in hex\n1010 1100 = AC in hex\n1101 1110 1010 1101 = DEAD (a famous memory address)\n\nConverting hex → binary: expand each hex digit to 4 bits:\nFF = 1111 1111 = 255\n1A = 0001 1010 = 26\n\nHex is used everywhere:\n• Web colors: #FF5733 = R:255, G:87, B:51\n• Memory addresses: 0x7FFE5B3A0040\n• SHA-256 hash: a56b3... (64 hex digits = 256 bits)\n• MAC addresses: 00:1A:2B:3C:4D:5E',
    bullets: [
      '🎨 CSS color #1d4ed8 = R:29, G:78, B:216 - each pair is one hex byte',
      '📍 "0x" prefix marks hexadecimal: 0xFF = 255, 0x10 = 16',
      '🔢 One hex digit = exactly 4 bits = one nibble - perfectly compact',
      '🔐 Cryptographic hashes are printed in hex: 64 hex chars = 256-bit hash',
    ],
    tip: 'RGB color values in design tools are always hexadecimal bytes. #FFFFFF is white (R=255, G=255, B=255). #000000 is black. #FF0000 is pure red. Each pair of hex digits (00–FF) controls one color channel from 0 to 255.',
  },
  {
    type: 'theory',
    title: 'How Text Is Stored - ASCII and Unicode 🔤',
    text: 'Computers only store numbers, so text characters must be mapped to numbers. This mapping is called a character encoding.\n\nASCII (American Standard Code for Information Interchange, 1963):\nAssigns 7-bit codes (0–127) to 128 characters:\n• \'A\' = 65, \'B\' = 66, ..., \'Z\' = 90\n• \'a\' = 97, \'b\' = 98, ..., \'z\' = 122\n• \'0\' = 48, \'1\' = 49, ..., \'9\' = 57\n• Space = 32, newline = 10, tab = 9\n\nASCII only covers English. The internet is global, so Unicode was created.\n\nUnicode (1991–present):\nA universal standard that assigns a unique code point to every character in every human language - over 149,000 characters.\n• \'A\' = U+0041, \'Ω\' = U+03A9, \'中\' = U+4E2D, \'😊\' = U+1F60A\n\nUTF-8 (the most common encoding):\nVariable-length encoding that uses 1–4 bytes per character:\n• ASCII characters → 1 byte (backward compatible)\n• Most Latin/European chars → 2 bytes\n• CJK (Chinese/Japanese/Korean) → 3 bytes\n• Emoji and rare chars → 4 bytes',
    bullets: [
      '📝 "Hello" stored as bytes: 72 101 108 108 111 (ASCII codes)',
      '🌍 UTF-8 is used by 98% of websites - the universal web encoding',
      '😊 Emoji are Unicode: 😊 = U+1F60A = 4 bytes in UTF-8: F0 9F 98 8A',
      '⚠️  Mojibake: garbled text (Ã©) from decoding UTF-8 bytes as Latin-1',
    ],
    tip: 'The letter \'A\' (ASCII 65) and the digit \'1\' (ASCII 49) are different things to a computer. When you type "123" in a text field, it\'s stored as bytes 49, 50, 51 - NOT the number 123. Converting "123" to the integer 123 requires parsing.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The character encoding standard used by 98% of websites that can represent every character in every human language is called ________.',
    codeParts: ['# Universal character encoding\nencoding = "', '"\nprint("This file is saved in:", encoding)\n# Supports English, Chinese, Arabic, emoji...'],
    answer: 'UTF-8',
    tiles: ['UTF-8', 'ASCII', 'Base64', 'UTF-16'],
  },
  {
    type: 'theory',
    title: 'How Images Are Stored - Pixels, Color & Resolution 🖼️',
    text: 'A digital image is a 2D grid of pixels (picture elements). Each pixel stores a color value.\n\nRGB Color Model:\nEvery color is represented as three numbers: Red, Green, Blue - each 0–255 (8 bits = 1 byte):\n• Pure red: R=255, G=0, B=0\n• Yellow: R=255, G=255, B=0\n• White: R=255, G=255, B=255\n• Black: R=0, G=0, B=0\n\nOne pixel = 3 bytes (24 bits). This is called 24-bit "true color."\n\nImage Size Calculation:\nA 1920×1080 image has 1,920 × 1,080 = 2,073,600 pixels\n× 3 bytes each = 6,220,800 bytes ≈ 5.9 MB (uncompressed)\n\nFormats:\n• BMP/RAW - uncompressed, huge files, lossless\n• PNG - lossless compression (reduces size, no quality loss)\n• JPEG - lossy compression (discards subtle detail, much smaller)\n• WebP - modern format, better compression than JPEG/PNG\n• SVG - vector graphics (math formulas, not pixels - infinite resolution)\n\nTransparency: RGBA adds a 4th channel, Alpha (opacity 0–255), making each pixel 4 bytes.',
    bullets: [
      '📷 12-megapixel camera: 12M pixels × 3 bytes = ~34 MB uncompressed per photo',
      '🎨 16.7 million possible colors from 256³ = 16,777,216 RGB combinations',
      '📉 JPEG at quality 80 compresses a 6 MB image to ~300 KB (20× smaller)',
      '🔍 Zoom into a JPEG: you\'ll see "artifacts" - the price of lossy compression',
    ],
    tip: 'JPEG uses the Discrete Cosine Transform (DCT) - it converts 8×8 pixel blocks into frequency components, then discards high-frequency detail (fine texture) that human eyes barely notice. This is why JPEG looks fine at a glance but degrades around sharp edges and text.',
  },
  {
    type: 'theory',
    title: 'How Audio Is Stored - Sampling & Digital Sound 🎵',
    text: 'Sound is a continuous wave - air pressure varying over time. Computers can only store discrete numbers, so audio must be sampled.\n\nSampling:\nRecord the amplitude (loudness) of the sound wave at regular intervals:\n• Sample Rate - how many samples per second (Hz)\n  - CD quality: 44,100 Hz (44.1 kHz) - 44,100 measurements per second\n  - DVD/Studio: 48,000 Hz or 96,000 Hz\n  - Phone calls: 8,000 Hz (explains why calls sound "thin")\n• Bit Depth - how precisely each sample is measured\n  - 16-bit: 65,536 possible amplitude levels (CD standard)\n  - 24-bit: 16,777,216 levels (studio recording)\n  - 8-bit: 256 levels (sounds "lo-fi," like old video game music)\n\nFile Size Calculation:\nCD quality mono audio: 44,100 samples/sec × 2 bytes (16-bit) = 88,200 bytes/sec\nStereo (2 channels): × 2 = 176,400 bytes/sec ≈ 10 MB/minute\n\nFormats:\n• WAV / AIFF - uncompressed, lossless, large\n• FLAC - lossless compression (~50% smaller, no quality loss)\n• MP3 / AAC / OGG - lossy compression (removes inaudible frequencies), 10× smaller',
    bullets: [
      '🎵 CD: 44,100 samples/sec × 16 bits × 2 channels = 1,411,200 bits/sec (1.4 Mbps)',
      '📉 MP3 at 128 kbps is ~11× smaller than CD - by discarding "inaudible" data',
      '👂 MP3 uses psychoacoustic models - it removes sounds masked by louder sounds',
      '🎙️  8,000 Hz sampling means max reproducible frequency = 4,000 Hz (Nyquist theorem)',
    ],
    tip: 'The Nyquist-Shannon theorem proves that you must sample at least twice the highest frequency you want to capture. Human hearing tops out at ~20,000 Hz, so 44,100 Hz sampling (slightly above 2×20,000) captures the full range of human hearing - this is why 44.1 kHz became the CD standard.',
  },
  {
    type: 'theory',
    title: 'Data Compression - Making Data Smaller 📦',
    text: 'Compression reduces file size by encoding data more efficiently. There are two fundamentally different approaches:\n\nLossless Compression:\nThe original data is perfectly reconstructed from the compressed version. Nothing is discarded.\n• How it works: find and eliminate redundancy\n  - Run-length encoding: "AAAAAABBB" → "6A3B"\n  - Huffman coding: frequent characters get shorter binary codes\n  - LZ77/DEFLATE: find repeated sequences and reference earlier occurrences\n• Used in: ZIP, PNG, FLAC, GIF, text/code compression\n• Typical ratio: 2:1 to 10:1 for text; less for already-compressed data\n\nLossy Compression:\nPermanently discards data - reconstruction is an approximation, not the original.\n• How it works: exploit limits of human perception\n  - JPEG: discard high-frequency visual detail the eye barely notices\n  - MP3/AAC: discard sounds masked by louder simultaneous sounds (psychoacoustics)\n  - Video codecs: only store what changes between frames\n• Used in: JPEG, MP3, AAC, HEVC, H.264 video\n• Typical ratio: 10:1 to 100:1 - at the cost of quality\n\nVideo compression is the most extreme: H.264 compresses 1080p video by storing only keyframes and the differences between subsequent frames (delta encoding).',
    bullets: [
      '📁 ZIP uses lossless DEFLATE: can perfectly restore every byte',
      '🎬 Netflix H.265 streams 4K video at ~15 Mbps vs uncompressed ~12 Gbps (800× smaller)',
      '🔄 Repeated lossy compression degrades quality each time (generational loss)',
      '📊 Huffman coding: \'e\' (most common English letter) gets code "101"; \'z\' gets "11011100"',
    ],
    tip: 'ZIP a JPEG file and it barely shrinks - because JPEG is already lossy-compressed. The remaining data looks like random noise to lossless algorithms. This is why re-compressing compressed data doesn\'t work: the redundancy has already been squeezed out.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'ZIP, PNG, and FLAC use __________ compression - the original file is perfectly restored from the compressed version.',
    codeParts: ['# Two types of compression\nzip_type = "', '"\njpeg_type = "lossy"\nprint("ZIP uses:", zip_type, "- perfect restoration possible")'],
    answer: 'lossless',
    tiles: ['lossless', 'lossy', 'delta', 'Huffman'],
  },
  {
    type: 'theory',
    title: 'Two\'s Complement - Storing Negative Numbers 🔄',
    text: 'We\'ve seen unsigned binary (0 to 255 for 8 bits). But computers must also store negative numbers. The standard method is two\'s complement.\n\nThe trick: reserve the most significant bit (MSB) as the sign bit:\n• 0xxxxxxx = positive (0 to 127 for 8-bit)\n• 1xxxxxxx = negative (-128 to -1 for 8-bit)\n\nTo negate a number in two\'s complement:\n1. Write the positive binary version\n2. Flip all bits (0→1, 1→0) - this is one\'s complement\n3. Add 1\n\nExample: represent -5 in 8-bit two\'s complement:\n+5 = 00000101\nFlip: 11111010\nAdd 1: 11111011 ← this IS -5\n\nVerify: 11111011 + 00000101 = 100000000 (9 bits, carry discarded) = 00000000 = 0 ✓\n\n8-bit signed range: -128 to +127\n16-bit signed: -32,768 to +32,767\n32-bit signed: -2,147,483,648 to +2,147,483,647\n64-bit signed: -9,223,372,036,854,775,808 to +9,223,372,036,854,775,807',
    bullets: [
      '🔄 Two\'s complement is universal: all modern CPUs use it for signed integers',
      '➕ Addition works identically for positive and negative in two\'s complement',
      '⚠️  Integer overflow: 127 + 1 in signed 8-bit = -128 (wraps around!)',
      '🐛 Famous overflow bug: Ariane 5 rocket explosion (1996) - 64-bit float → 16-bit int overflow',
    ],
    tip: 'The beauty of two\'s complement is that the same binary addition circuit works for both signed and unsigned numbers - the CPU doesn\'t need separate hardware for negative arithmetic. This is why two\'s complement won over other schemes like sign-magnitude.',
  },
  {
    type: 'theory',
    title: 'Floating-Point Numbers - Decimals in Binary 🔬',
    text: 'Integers work for whole numbers, but what about 3.14 or 0.001 or 6.022×10²³?\n\nComputers use the IEEE 754 floating-point standard - a binary version of scientific notation:\n\nA 32-bit float has three parts:\n• Sign bit (1 bit): 0 = positive, 1 = negative\n• Exponent (8 bits): the power of 2 (biased by 127)\n• Mantissa/Significand (23 bits): the significant digits\n\nValue = (-1)^sign × 1.mantissa × 2^(exponent−127)\n\nExample: the float 0.5\n= 1.0 × 2^(-1)\nSign=0, Exponent=126 (127−1), Mantissa=0\n= 0 01111110 00000000000000000000000\n\nFloating-point quirks:\n• 0.1 + 0.2 ≠ 0.3 in most languages (0.30000000000000004)\n  Because 0.1 cannot be represented exactly in binary (like 1/3 in decimal)\n• Special values: Infinity, -Infinity, NaN (Not a Number, e.g. 0/0)\n• 64-bit double: ~15-17 significant decimal digits of precision',
    bullets: [
      '💡 0.1 in binary = 0.0001100110011... (repeating forever, like 1/3 in decimal)',
      '💰 Never use floats for money - 0.1 + 0.2 errors compound; use integers or Decimal',
      '🔬 64-bit double: range from ±5×10⁻³²⁴ to ±1.8×10³⁰⁸',
      '⚡ GPU AI training often uses 16-bit "half precision" floats for speed',
    ],
    tip: 'The float precision issue is why JavaScript shows 0.1 + 0.2 = 0.30000000000000004. For financial calculations, use integer cents (store $3.99 as 399 cents) or Python\'s decimal.Decimal module. Banking systems that used floats for money calculations have caused real financial errors.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In two\'s complement, to negate a binary number you flip all bits and then add ________.',
    codeParts: ['# Two\'s complement negation\ndef negate(bits):\n    flipped = flip_all_bits(bits)\n    result = flipped + ', '  # final step\n    return result\n# e.g. negate(00000101) → 11111011 = -5'],
    answer: '1',
    tiles: ['1', '0', '2', '128'],
  },
  {
    type: 'theory',
    title: 'Boolean Logic - Binary in Decision Making ✅',
    text: 'Boolean logic (named after mathematician George Boole, 1854) operates on values that are either TRUE (1) or FALSE (0). It is the mathematical foundation of all computer decision-making.\n\nThe three fundamental operations:\n\nAND: output is 1 only if BOTH inputs are 1\n  0 AND 0 = 0 | 0 AND 1 = 0 | 1 AND 0 = 0 | 1 AND 1 = 1\n\nOR: output is 1 if EITHER input is 1\n  0 OR 0 = 0 | 0 OR 1 = 1 | 1 OR 0 = 1 | 1 OR 1 = 1\n\nNOT: flips the input\n  NOT 0 = 1 | NOT 1 = 0\n\nAdditional gates built from these:\nXOR (exclusive or): 1 if inputs DIFFER (used in addition circuits and encryption)\nNAND: NOT AND - universal gate (any logic can be built from NAND alone)\n\nBitwise operations on numbers use boolean logic bit-by-bit:\n  5 AND 3 = 101 AND 011 = 001 = 1\n  5 OR  3 = 101 OR  011 = 111 = 7\n  5 XOR 3 = 101 XOR 011 = 110 = 6\n  NOT 5 (8-bit) = 11111010 = 250 (unsigned) or -6 (signed)',
    bullets: [
      '🔧 NAND is universal: you can build any logic gate from NAND gates alone',
      '💡 if (age >= 18 AND hasID) - evaluates to boolean true/false using AND logic',
      '🔐 XOR encryption: message XOR key = ciphertext; ciphertext XOR key = message',
      '🧮 Bitwise AND with a mask extracts specific bits: 0b10110101 & 0b00001111 = 0b00000101',
    ],
    tip: 'Bitwise operations are used everywhere in systems programming. The Linux file permission system stores read/write/execute as bits: rwxrwxrwx = 111111111 = 777 in octal. chmod 755 = 111 101 101 = owner:rwx, group:r-x, others:r-x. Each permission check is an AND operation.',
  },
  {
    type: 'theory',
    title: 'How Video Is Stored - Frames, Codecs & Compression 🎬',
    text: 'Video is a sequence of images (frames) played in rapid succession, with synchronized audio. Without compression, video is enormous:\n\nUncompressed 1080p video:\n1920 × 1080 pixels × 3 bytes/pixel × 30 frames/second\n= 186,624,000 bytes/second ≈ 186 MB/s ≈ 11 GB/minute\n\nThis is why video codecs (encode/decode algorithms) are essential.\n\nKey compression techniques:\n• Intra-frame (spatial): compress each frame like a JPEG (keyframes)\n• Inter-frame (temporal): only store what CHANGES between frames (delta frames)\n  - If a talking head is on a static background, only the mouth movement is stored\n  - This is why "fast action scenes" need more bandwidth than static shots\n• Chroma subsampling: human eyes are less sensitive to color detail than brightness detail, so color resolution is halved (4:2:0 format)\n\nPopular codecs:\n• H.264 (AVC) - the most widely used codec (YouTube, Blu-ray)\n• H.265 (HEVC) - 40% better compression than H.264 (4K streaming)\n• AV1 - open, royalty-free; used by YouTube, Netflix for 4K\n• VP9 - Google\'s codec for YouTube\n\nContainers (hold video + audio + subtitles): .mp4, .mkv, .mov, .webm',
    bullets: [
      '🎬 H.264 compresses 186 MB/s down to ~5 MB/s for 1080p (37× compression)',
      '📡 A 4K HDR Netflix stream uses 15–25 Mbps vs uncompressed ~12 Gbps (500× smaller)',
      '⚡ "Fast scenes" use more data - action movies encode larger than slow dramas',
      '👁️  Chroma subsampling (4:2:0) reduces color data by 50% - eyes barely notice',
    ],
    tip: 'When streaming services detect a slow connection, they switch to a lower-quality version (called adaptive bitrate streaming). The video player constantly measures your bandwidth and selects the highest quality it can deliver without buffering - this is why video quality changes mid-stream.',
  },
  {
    type: 'theory',
    title: 'Data vs Information - The Meaning Layer 🧠',
    text: 'Data and information are related but distinct concepts:\n\nDATA: raw, unprocessed facts and symbols with no inherent meaning in isolation.\n• 37, 98.6, 10010101, "red", 2026-06-11\n• Data is the bytes stored in a computer - it has no meaning on its own\n\nINFORMATION: data that has been processed, organized, and given context to produce meaning.\n• "The patient\'s temperature is 37°C (98.6°F), which is normal"\n• "The server CPU is 98.6% utilized - performance is degrading"\n\nThe DIKW Pyramid:\nData → Information → Knowledge → Wisdom\n• Data: temperature readings every hour\n• Information: "it\'s warmer in the afternoon than morning"\n• Knowledge: "this location has a hot afternoon climate"\n• Wisdom: "plant shade trees on the west side of the building"\n\nClaude Shannon\'s Information Theory (1948):\nMathematically defined information as the reduction of uncertainty.\nFormula: I(x) = log₂(1/P(x)) bits\n• A coin flip: 1 bit of information (50% chance)\n• A 256-sided die: log₂(256) = 8 bits of information\n• A predictable event: 0 bits (no uncertainty reduced)',
    bullets: [
      '📊 Data: "47891" - Information: "your order #47891 shipped yesterday"',
      '🧮 Shannon entropy: a completely random byte contains 8 bits of information',
      '📈 A database stores data; business intelligence software creates information',
      '🗜️  High-entropy data (random) is incompressible - all bits carry information',
    ],
    tip: 'Shannon\'s insight explains why truly random data (like an encrypted file) cannot be compressed - it has maximum entropy. Every bit carries information. Compressible files have patterns and redundancy - low entropy. Encryption intentionally maximizes entropy to prevent analysis.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Raw facts and symbols with no inherent meaning are called __________. When processed and given context, they become information.',
    codeParts: ['# The foundation of computing\nraw = "', '"\nprocessed = "information"\nprint(raw, "→ context → ", processed)'],
    answer: 'data',
    tiles: ['data', 'bits', 'bytes', 'signals'],
  },
  {
    type: 'theory',
    title: 'Error Detection - Keeping Data Accurate 🛡️',
    text: 'When data is transmitted or stored, bits can be flipped by electrical noise, cosmic rays, or hardware faults. Error detection and correction are critical to data reliability.\n\nParity Bit (simplest):\nAdd an extra bit to make the total number of 1s even (even parity) or odd (odd parity).\n• 1010001 has three 1s → add parity bit 1 → 10100011 (four 1s, even)\n• If any single bit flips, the parity check fails → error detected\n• Limitation: can\'t detect 2-bit errors; can\'t correct errors\n\nChecksum:\nSum all bytes, store the sum. On receipt, recompute and compare.\nUsed in: TCP/IP network packets, file downloads, disk sectors\n\nCRC (Cyclic Redundancy Check):\nMore powerful polynomial checksum. Used in Ethernet, ZIP files, SSDs.\n\nECC (Error-Correcting Code):\nUsed in RAM sticks (ECC RAM): can detect AND correct single-bit errors, detect two-bit errors.\n• Used in servers, data centers, space probes\n• A cosmic ray bit-flip in ECC RAM is corrected silently - in normal RAM it causes a crash or silent corruption\n\nHamming Code (1950): the first error-correcting code - Richard Hamming invented it after being frustrated by weekend batch jobs failing due to bit errors.',
    bullets: [
      '☄️  Cosmic rays flip bits in DRAM ~1 time per GB per month at altitude',
      '🌐 TCP checksums verify every packet - corrupted packets are re-requested',
      '💾 SSDs use BCH or LDPC error correction - flash memory degrades over writes',
      '🚀 Deep space probes use Reed-Solomon codes - same algorithm on CDs and DVDs',
    ],
    tip: 'When you download a file and verify its SHA-256 hash, you\'re using cryptographic error detection. If even one bit was corrupted during transmission, the hash changes completely (avalanche effect). This is why Linux ISO images always publish their SHA-256 checksums.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Incredible work - you\'ve mastered the full depth of Binary, Data, and Information!\n\n✅ Why computers use binary - transistors with only two states (ON/OFF)\n✅ Bits and bytes - the units of digital information (KB/MB/GB/TB/PB)\n✅ Binary place values - powers of 2: 128, 64, 32, 16, 8, 4, 2, 1\n✅ Converting decimal ↔ binary - division method and place-value method\n✅ Hexadecimal - 4 bits per hex digit; #FF5733 web colors and 0x memory addresses\n✅ Text encoding - ASCII (128 chars) and Unicode/UTF-8 (149,000+ chars, emoji)\n✅ Image storage - pixels, RGB (3 bytes each), PNG vs JPEG (lossless vs lossy)\n✅ Audio storage - sampling rate (44.1 kHz), bit depth (16-bit), WAV vs MP3\n✅ Data compression - lossless (ZIP/PNG/FLAC) vs lossy (JPEG/MP3/H.264)\n✅ Two\'s complement - how negative numbers are stored; flip bits + add 1\n✅ Floating-point - IEEE 754; why 0.1 + 0.2 ≠ 0.3; never use floats for money\n✅ Boolean logic - AND, OR, NOT, XOR; bitwise operations on binary numbers\n✅ Video storage - keyframes, delta frames, H.264/H.265/AV1 codecs\n✅ Data vs information - raw symbols vs meaningful context; Shannon entropy\n✅ Error detection - parity bits, checksums, CRC, ECC RAM for data reliability',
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
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.97rem', lineHeight: 1.8, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', whiteSpace: 'pre-wrap' }}>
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

export default function CSBinaryDataInfoLessonPage() {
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
