import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Variable? 📦',
    text: 'A variable is a named binding between a label and a value stored in memory. Think of computer RAM as a vast grid of numbered mailboxes - each holds a value. A variable gives that mailbox a human-readable name so you can access it without knowing its physical address.\n\nHow assignment works in Python:\n  age = 25\n\nUnder the hood:\n1. Python allocates memory to hold the integer object 25\n2. The name "age" is bound to that memory location in a lookup table\n3. Every time you write age in code, Python finds the object it points to\n\nVariables are not boxes that contain values - they are labels that point to objects. This distinction matters:\n  a = [1, 2, 3]\n  b = a           # b and a point to the SAME list object\n  b.append(4)     # modifies the shared object\n  print(a)        # [1, 2, 3, 4] - a changed too!\n\nReassignment replaces the label\'s target, not the object:\n  x = 10\n  x = 20   # x now points to a NEW object (20); the 10 object is unchanged\n  x = x + 5  # creates a new object (25); x now points to it',
    bullets: [
      '🏷️  Variables are name → object bindings, not containers that hold values',
      '🔢 Multiple variable names can point to the same object in memory',
      '♻️  Reassignment rebinds the name to a new object - old object may be garbage collected',
      '🧠 Python\'s id() function returns the memory address of any object: id(x)',
    ],
    tip: 'Python caches small integers (-5 to 256) - they are always the same object. So a = 5; b = 5; a is b → True (same object). But a = 1000; b = 1000; a is b → False (different objects). This is why you should NEVER use "is" to compare values - use "==" instead. "is" checks identity (same object), not equality (same value).',
  },
  {
    type: 'theory',
    title: 'Variable Naming - Rules and Conventions 🏷️',
    text: 'Variable names (identifiers) must follow strict language rules and soft community conventions. Violating rules causes errors; violating conventions causes confusion.\n\nPython RULES (enforced by the interpreter):\n• Must start with a letter (a–z, A–Z) or underscore _\n• Can contain letters, digits (0–9), and underscores\n• Cannot contain spaces, hyphens, or special characters\n• Case-sensitive: score ≠ Score ≠ SCORE (three different variables)\n• Cannot be a reserved keyword\n\nPython RESERVED KEYWORDS (cannot be used as names):\n  False    None     True     and      as       assert\n  async    await    break    class    continue def\n  del      elif     else     except   finally  for\n  from     global   if       import   in       is\n  lambda   nonlocal not      or       pass     raise\n  return   try      while    with     yield\n\nConventions (PEP 8 - Python style guide):\n  snake_case        → variables and functions:  user_age, total_price\n  PascalCase        → classes:                  BankAccount, UserProfile\n  SCREAMING_SNAKE   → constants:                MAX_RETRIES, PI\n  _single_leading   → "private" convention:     _internal_value\n  __double_leading  → name mangling in classes:  __private_attr\n  single_trailing_  → avoid conflict with keyword: class_ = "Math"',
    bullets: [
      '⚠️  2cool = 0 → SyntaxError. 99problems = 1 → SyntaxError. Must start with letter/_',
      '🔒 Reserved words are off-limits: if = 5 → SyntaxError (if is a keyword)',
      '📖 Readable names matter more than brevity: is_authenticated not ia',
      '🌍 Identifiers can use Unicode letters: café = 3.5 is valid Python 3',
    ],
    tip: 'The single most impactful habit you can build as a programmer is choosing descriptive names. elapsed_seconds = 86400 tells the reader everything. s = 86400 tells them nothing. Code is written once and read hundreds of times - name for the reader, not for yourself in the moment.',
  },
  {
    type: 'theory',
    title: 'Assignment, Reassignment & Multiple Assignment ↔️',
    text: 'The assignment operator = binds a name to an object. It reads right-to-left: evaluate the right side first, then bind the result to the name on the left.\n\nSimple assignment:\n  x = 10            # bind name x to integer object 10\n  name = "Alice"    # bind name to string object\n  active = True     # bind name to boolean object\n\nReassignment (rebind to a new object):\n  x = 10\n  x = x + 5        # right side evaluates first: 10+5=15; x now points to 15\n  x += 5           # compound assignment - shorthand for x = x + 5\n\nAugmented assignment operators:\n  x += 3   →  x = x + 3\n  x -= 3   →  x = x - 3\n  x *= 3   →  x = x * 3\n  x /= 3   →  x = x / 3\n  x //= 3  →  x = x // 3\n  x **= 3  →  x = x ** 3\n  x %= 3   →  x = x % 3\n\nMultiple assignment (tuple unpacking):\n  a, b = 10, 20         # a=10, b=20\n  x, y, z = 1, 2, 3    # three at once\n  first, *rest = [1,2,3,4,5]  # first=1, rest=[2,3,4,5]\n\nSwap without a temp variable:\n  a, b = b, a           # Python evaluates right side first as tuple\n\nChained assignment:\n  x = y = z = 0         # all three names point to the same 0 object',
    bullets: [
      '⬅️  Assignment evaluates RIGHT side first, then binds the LEFT name',
      '🔄 a, b = b, a swaps two variables with no temp - Python\'s elegant tuple swap',
      '🔗 x = y = 0: both names point to the SAME object - fine for immutables',
      '⚠️  x = y = [] then x.append(1) mutates the shared list - y is also changed!',
    ],
    tip: 'Augmented assignment (+=, -=, etc.) is not always equivalent to x = x + something for mutable objects. For lists: a += [1] modifies the list in-place (uses __iadd__), but a = a + [1] creates a new list. The difference matters when multiple variables point to the same list.',
  },
  {
    type: 'theory',
    title: 'Static vs Dynamic Typing - How Languages Handle Types 🔒',
    text: 'Every value in every programming language has a type. Languages differ dramatically in WHEN and HOW types are checked.\n\nDynamic Typing (Python, JavaScript, Ruby, PHP):\nTypes are associated with VALUES, not variable names. Variables can hold any type and can be rebound to different types at runtime.\n  x = 42        # x holds an int\n  x = "hello"   # now x holds a string - perfectly legal\n  x = [1,2,3]   # now a list - still fine\nType errors are only caught when the problematic line actually executes.\n\nStatic Typing (Java, C, C++, Rust, Go):\nTypes are associated with VARIABLE NAMES and declared at compile time. The compiler enforces that you never put a string where an int is expected.\n  int x = 42;         // x can ONLY hold integers\n  x = "hello";        // COMPILE ERROR - caught before running!\nCatches type bugs before the program ever runs.\n\nType Inference (Rust, Swift, Kotlin, TypeScript, modern C++):\nStatically typed but the compiler deduces the type from context - you don\'t always have to write it.\n  let x = 42;         // Rust infers x: i32\n  let y = 3.14;       // Rust infers y: f64\n\nOptional Static Typing / Type Hints (Python 3.5+):\n  def greet(name: str) -> str:  # hints, not enforced at runtime\n      return f"Hello, {name}"\nTools like mypy and PyRight check these statically - best of both worlds.',
    bullets: [
      '🐍 Python is dynamically AND strongly typed: types are strict but checked at runtime',
      '🔒 Rust\'s type system is so powerful it prevents entire classes of memory bugs',
      '📘 TypeScript adds static typing to JavaScript - used in 78% of large JS projects',
      '🔍 mypy: run static type checking on Python code without changing the runtime',
    ],
    tip: 'Dynamic typing does NOT mean no types - it means types are on values, not names. Python is strongly dynamically typed: "5" + 5 raises TypeError (won\'t silently coerce). JavaScript is weakly dynamically typed: "5" + 5 = "55" (silently coerces to string). Strong typing catches bugs; weak typing creates surprising behavior.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In Python, types are checked at __________ - only when the code actually runs - rather than at compile time like Java or Rust.',
    codeParts: ['# Python\'s type system\nx = 42\nx = "now a string"  # legal in Python - types checked at\n\ncheck_time = "', '"\nprint("Python checks types at:", check_time)'],
    answer: 'runtime',
    tiles: ['runtime', 'compile time', 'import time', 'parse time'],
  },
  {
    type: 'theory',
    title: 'The Integer Type - Whole Numbers in Depth 🔢',
    text: 'Integers represent whole numbers without a decimal point. They are one of the most fundamental types in every programming language.\n\nPython integers:\n• Arbitrary precision - can hold numbers of any size (limited only by RAM)\n• factorial(1000) = a 2,568-digit number - Python handles it natively\n• Type: <class \'int\'>, checked with type(x) or isinstance(x, int)\n\nFixed-width integers in other languages:\n  int8:   8-bit  → -128 to 127\n  int16:  16-bit → -32,768 to 32,767\n  int32:  32-bit → -2,147,483,648 to 2,147,483,647\n  int64:  64-bit → -9,223,372,036,854,775,808 to 9,223,372,036,854,775,807\n  uint8:  unsigned 8-bit → 0 to 255 (no negatives)\n  uint64: unsigned 64-bit → 0 to 18,446,744,073,709,551,615\n\nInteger overflow (not Python, but critical everywhere else):\nWhen a fixed-width integer exceeds its max value, it wraps around:\n  int8: 127 + 1 = -128 ← wraps to the most negative value\nReal disasters caused by integer overflow:\n  • Ariane 5 rocket explosion (1996) - 64-bit float → 16-bit int overflow\n  • Year 2038 problem - Unix timestamp (32-bit int) overflows on Jan 19, 2038\n\nInteger literals in different bases:\n  decimal:     255\n  binary:      0b11111111\n  octal:       0o377\n  hexadecimal: 0xFF',
    bullets: [
      '🐍 Python integers never overflow - they grow as large as needed automatically',
      '💣 C int overflow is undefined behavior - can crash, corrupt data, or be exploited',
      '📅 Y2038: Unix time is stored as int32; overflows to negative on Jan 19, 2038 at 03:14:08',
      '🔢 bin(255) = "0b11111111", hex(255) = "0xff", oct(255) = "0o377"',
    ],
    tip: 'Python\'s arbitrary-precision integers use the GMP (GNU Multiple Precision) library under the hood. They are stored as arrays of digits in a large base. Operations on big integers are slower than on machine-word integers - Python automatically uses fast machine integers for small values and switches to big-int arithmetic only when needed.',
  },
  {
    type: 'theory',
    title: 'The Float Type - Decimal Numbers and Their Traps ⚠️',
    text: 'Floating-point numbers represent real numbers with a decimal point. Python\'s float is a 64-bit IEEE 754 double-precision number.\n\nCreating floats:\n  pi = 3.14159\n  tiny = 1.5e-10     # scientific notation: 1.5 × 10⁻¹⁰\n  huge = 6.022e23    # Avogadro\'s number\n  neg  = -273.15\n\nThe fundamental float limitation:\nMost decimal fractions cannot be represented exactly in binary.\n  0.1 → 0.1000000000000000055511151231257827021181583404541015625\n  The CPU stores the closest representable value - not exactly 0.1\n\nFamous float trap:\n  0.1 + 0.2 == 0.3   → False\n  0.1 + 0.2          → 0.30000000000000004\n\nSafe comparison - never use == for floats:\n  import math\n  math.isclose(0.1 + 0.2, 0.3)  → True  # allows tiny tolerance\n  abs(a - b) < 1e-9              → True  # manual epsilon comparison\n\nSpecial float values:\n  float("inf")    → Infinity (e.g., 1.0 / 0.0 in some languages)\n  float("-inf")   → Negative infinity\n  float("nan")    → NaN (Not a Number - e.g., 0.0 / 0.0)\n  math.isnan(x)   → check for NaN (NaN != NaN is True!)\n\nFloat precision facts:\n  64-bit double: ~15–17 significant decimal digits\n  32-bit float:  ~6–9 significant decimal digits (used in GPU/AI for speed)',
    bullets: [
      '⚠️  Never use == to compare floats - use math.isclose() or abs(a-b) < epsilon',
      '💰 Never use float for money - store cents as int, or use decimal.Decimal',
      '🔬 NaN is the only value where x != x is True - use math.isnan() to detect it',
      '🤖 AI training uses 16-bit (half-precision) floats for speed - less precise but 4× faster',
    ],
    tip: 'Python\'s decimal.Decimal module provides exact decimal arithmetic. Decimal("0.1") + Decimal("0.2") == Decimal("0.3") is True. It is slower than float but essential for financial calculations. The fractions.Fraction type provides exact rational arithmetic: Fraction(1,3) + Fraction(1,6) = Fraction(1,2) exactly.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Because 0.1 cannot be represented exactly in binary, you should never use == to compare floats. Instead use math.__________(a, b) which allows a tiny tolerance.',
    codeParts: ['import math\n\na = 0.1 + 0.2\nb = 0.3\n\n# WRONG: a == b  →  False (float precision error)\n# RIGHT:\nprint(math.', '(a, b))   # True - safe float comparison'],
    answer: 'isclose',
    tiles: ['isclose', 'isequal', 'compare', 'approx'],
  },
  {
    type: 'theory',
    title: 'The Boolean Type - Logic and Truth Values ✅',
    text: 'A boolean is the simplest possible type - it holds exactly one of two values: True or False. Booleans are the language of conditions, decisions, and logic.\n\nBoolean values:\n  is_active    = True\n  has_error    = False\n  is_valid     = 5 > 3    # True - comparison expressions return bool\n  is_adult     = age >= 18\n\nBoolean operators:\n  not True          → False       # logical NOT\n  True and False    → False       # logical AND - both must be True\n  True or False     → True        # logical OR - at least one must be True\n\nTruth table for AND:\n  T and T = T | T and F = F | F and T = F | F and F = F\n\nTruth table for OR:\n  T or T = T | T or F = T | F or T = T | F or F = F\n\nTruthy and Falsy - every value has a boolean interpretation:\n  Falsy values (evaluate as False in boolean context):\n    False, None, 0, 0.0, 0j, "", [], (), {}, set()\n  Truthy values: everything else\n\n  if user_list:           # True if list is not empty\n  if not error_message:   # True if string is empty\n  if count:               # True if count != 0\n\nType facts:\n  isinstance(True, int)   → True  # bool is a subclass of int in Python\n  True + True             → 2     # True == 1, False == 0 numerically\n  True * 5                → 5',
    bullets: [
      '🔢 In Python, bool is a subclass of int: True == 1 and False == 0',
      '📋 sum([True, True, False, True]) → 3 - count truths in a list',
      '⚡ Short-circuit: False and f() → f() is never called (already False)',
      '⚡ Short-circuit: True or f()  → f() is never called (already True)',
    ],
    tip: 'Short-circuit evaluation is intentionally used for guard expressions. The pattern "if x is not None and x.value > 0" works because if x is None, the second condition is never evaluated - avoiding an AttributeError. Similarly, "value = default or calculate()" returns default if it\'s truthy, or calls calculate() otherwise.',
  },
  {
    type: 'theory',
    title: 'The String Type - Text in Depth 🔤',
    text: 'Strings are immutable sequences of Unicode code points. Every character - including emoji, Chinese characters, and mathematical symbols - is represented internally as a Unicode number.\n\nCreating strings:\n  s1 = "double quotes"\n  s2 = \'single quotes\'          # equivalent to double\n  s3 = """triple-quoted\n  spans multiple lines"""        # includes newlines literally\n  raw = r"C:\\Users\\Alice\\file"  # raw: backslashes are NOT escape sequences\n  b   = b"bytes object"         # bytes literal - not a string, but bytes\n\nEscape sequences:\n  \\n   newline          \\t   tab\n  \\\\   literal backslash  \\\'   literal single quote\n  \\\"   literal double quote  \\0   null byte\n  \\uXXXX  Unicode char by hex code point: \\u03A9 → Ω\n  \\UXXXXXXXX  Unicode char 8-hex-digit code point: \\U0001F600 → 😀\n\nString immutability - strings cannot be modified:\n  s = "hello"\n  s[0] = "H"         # TypeError: strings do not support item assignment\n  s = "H" + s[1:]    # create a NEW string "Hello" - s now points to it\n\nString interning:\nPython caches short strings with identifier-like content:\n  a = "hello"; b = "hello"; a is b  → True (interned - same object)\n  a = "hello world"; b = "hello world"; a is b  → False (not interned)\n  Use == for equality, never is.',
    bullets: [
      '🌍 Python 3 strings are Unicode by default - every character is a code point',
      '🔒 Immutability makes strings hashable - usable as dict keys and set members',
      '📝 f-strings evaluate at runtime: f"{2 + 2}" → "4"; f"{name!r}" → repr of name',
      '🔍 str.encode("utf-8") converts string to bytes; bytes.decode("utf-8") reverses it',
    ],
    tip: 'String methods return NEW strings - they never modify the original. "hello".upper() returns "HELLO" but "hello" is unchanged. This is why you must write s = s.upper() to update a variable. Beginners often forget to capture the return value: s.upper() alone does nothing useful.',
  },
  {
    type: 'theory',
    title: 'None - The Intentional Absence of Value 🚫',
    text: 'None is Python\'s null value - a singleton object representing the intentional absence of a value. It is its own type (NoneType) with exactly one instance.\n\nCommon uses of None:\n  result = None          # will be filled in later\n  def find_user(id):     # returns None if not found\n      ...\n  optional_config = None # parameter not provided\n\nNone as function return:\nEvery Python function that lacks a return statement (or has bare return) returns None:\n  def greet(name):\n      print(f"Hello, {name}")  # no return statement\n  value = greet("Alice")        # prints, but value is None\n  print(value)                  # None - common beginner trap!\n\nChecking for None:\n  if result is None:     # CORRECT - use "is" for None\n      handle_missing()\n  if result == None:     # WORKS but not idiomatic\n  if not result:         # DANGEROUS - also catches 0, "", [], False!\n\nNone vs empty vs zero:\n  None     → no value assigned at all\n  ""       → empty string (value exists, but is empty text)\n  0        → zero (value exists, but is numerically zero)\n  []       → empty list (collection exists, but has no elements)\n  False    → boolean false\n  These are NOT the same - use explicit None check when you mean "not provided".\n\nComparable concepts in other languages:\n  Java/C#: null     JavaScript: null and undefined\n  C/C++:   NULL     Rust: Option<T> (None variant)  SQL: NULL',
    bullets: [
      '🔍 type(None) → <class \'NoneType\'>. None is None → True (only one None exists)',
      '⚠️  Common bug: forgetting that print() returns None, not the printed value',
      '✅ Always use "is None" or "is not None" - never == None in Python',
      '🦀 Rust has no null - uses Option<T> instead; eliminates null pointer exceptions',
    ],
    tip: 'Tony Hoare, who invented null in 1965 (for ALGOL W), later called it "my billion-dollar mistake." Null pointer exceptions are one of the most common runtime crashes in Java, C, and C++ software. Languages like Rust, Swift, and Kotlin eliminate null by design, forcing explicit handling of the "absent value" case.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'To check if a variable holds None, you should use the identity operator __________ rather than the equality operator ==.',
    codeParts: ['def find_user(user_id):\n    # Returns user dict or None if not found\n    ...\n\nresult = find_user(42)\n\nif result ', ' None:       # correct way to check for None\n    print("User not found")\nelse:\n    print("Found:", result["name"])'],
    answer: 'is',
    tiles: ['is', '==', '!=', 'equals'],
  },
  {
    type: 'theory',
    title: 'Type Conversion - Casting Between Types 🔄',
    text: 'Type conversion changes a value from one type to another. There are two kinds:\n\nImplicit Conversion (Coercion) - language does it automatically:\n  int + float → float (Python widens to prevent precision loss)\n  5 + 2.0 → 7.0      # int 5 promoted to float 5.0 before addition\n  True + 1 → 2        # bool promoted to int\n\nPython is strongly typed - it does NOT silently coerce incompatible types:\n  "5" + 3  → TypeError: can only concatenate str to str\n  (JavaScript: "5" + 3 → "53" - silently coerces)\n\nExplicit Conversion (Casting) - you do it yourself:\n  int("42")         → 42      # string to int\n  int("42.7")       → ValueError! (use float first)\n  int(3.99)         → 3       # float to int - truncates, does NOT round\n  float("3.14")     → 3.14   # string to float\n  float(5)          → 5.0    # int to float\n  str(42)           → "42"   # int to string\n  str(3.14)         → "3.14" # float to string\n  bool(0)           → False  # any type to bool (follows truthy/falsy rules)\n  bool("hello")     → True\n  bool([])          → False\n  list("hello")     → [\'h\',\'e\',\'l\',\'l\',\'o\']\n  list((1,2,3))     → [1,2,3]\n  tuple([1,2,3])    → (1,2,3)\n  set([1,2,2,3])    → {1,2,3} - removes duplicates',
    bullets: [
      '🔢 int() truncates floats: int(9.99) → 9, int(-9.99) → -9 (toward zero)',
      '⚠️  int("3.14") raises ValueError - must go via float: int(float("3.14")) → 3',
      '🔄 round(3.7) → 4 (rounds to nearest); int(3.7) → 3 (truncates)',
      '📊 round() uses banker\'s rounding: round(2.5) → 2, round(3.5) → 4 (round to even)',
    ],
    tip: '"int" truncates toward zero - it does not round. int(2.9) = 2 and int(-2.9) = -2. If you want to round, use round(). If you want to floor (always toward negative infinity), use math.floor(). If you want to ceil (always toward positive infinity), use math.ceil(). These four behaviors differ for negative numbers.',
  },
  {
    type: 'theory',
    title: 'Arithmetic Expressions - Computing with Numbers ➕',
    text: 'An expression is any combination of values, variables, and operators that evaluates to a single value. Arithmetic expressions produce numeric results.\n\nAll arithmetic operators:\n  +   addition:         10 + 3  = 13\n  -   subtraction:      10 - 3  = 7\n  *   multiplication:   10 * 3  = 30\n  /   true division:    10 / 3  = 3.333...  (always returns float)\n  //  floor division:   10 // 3 = 3         (rounds down - toward -∞)\n  %   modulo:           10 % 3  = 1         (remainder after floor division)\n  **  exponentiation:   10 ** 3 = 1000\n  -x  unary negation:   -(5)    = -5\n\nFloor division vs truncation (matters for negatives):\n  -7 // 2  = -4   (floor: rounds toward -∞)\n  int(-7/2)= -3   (truncation: rounds toward 0)\n\nModulo relationship:\n  a = (a // b) * b + (a % b)   ← always true\n  10 = (10 // 3) * 3 + 1  =  9 + 1  ✓\n\nUseful modulo patterns:\n  n % 2 == 0          → is n even?\n  n % 10              → last digit of n\n  index % len(list)   → wrap around (circular buffer)\n  minutes % 60        → remainder minutes after converting to hours\n\nArithmetic with mixed types:\n  5 + 2.0   → 7.0    (int + float → float)\n  True + 4  → 5      (bool + int → int)\n  5 ** 0    → 1      (anything to the 0 is 1)\n  0 ** 0    → 1      (Python convention)',
    bullets: [
      '⚠️  Python 3: 5/2 = 2.5 (true division). Python 2: 5/2 = 2 (integer division - changed!)',
      '🔄 -7 % 3 = 2 in Python (always non-negative when divisor is positive)',
      '⚡ 2 ** 32 is computed in O(log 32) = 5 multiplications via fast exponentiation',
      '🔢 Divmod: divmod(17, 5) → (3, 2) - returns (quotient, remainder) together',
    ],
    tip: 'The modulo operator is more powerful than it looks. It is the foundation of: circular arrays (ring buffers), hash table indexing, checksum validation, Caesar cipher encryption, checking divisibility, converting seconds to hours/minutes/seconds, and generating cyclic patterns in animations.',
  },
  {
    type: 'theory',
    title: 'Comparison Expressions - Evaluating Relationships ⚖️',
    text: 'Comparison expressions compare two values and always evaluate to a boolean (True or False). They are the foundation of all decision-making in programs.\n\nComparison operators:\n  ==   equal to:           5 == 5    → True\n  !=   not equal to:       5 != 3    → True\n  <    less than:          3 < 5     → True\n  >    greater than:       7 > 2     → True\n  <=   less than or equal: 5 <= 5    → True\n  >=   greater or equal:  10 >= 7    → True\n\nChained comparisons (Pythonic, very readable):\n  0 <= age < 18        # True if age is between 0 and 17\n  1 < x < 10           # True if x is between 1 and 9 exclusive\n  a == b == c          # True if all three are equal\n  a <= b <= c          # True if a ≤ b ≤ c\n  These are equivalent to: (0 <= age) and (age < 18)\n\n== vs is - equality vs identity:\n  == checks value equality:   [1,2] == [1,2]  → True\n  is checks object identity:  [1,2] is [1,2]  → False (different objects)\n  None is None                → True (only one None exists)\n  a = b = [1,2]; a is b       → True (same object)\n\nComparing different types:\n  "5" == 5   → False  (string is never equal to int in Python)\n  "abc" < "abd"  → True (lexicographic/alphabetical order)\n  [1,2] < [1,3]  → True (compared element by element)',
    bullets: [
      '⚠️  = is assignment; == is comparison. Confusing them is the #1 beginner mistake.',
      '🔗 Python allows chained comparisons: 0 < x < 10 (not valid in most other languages)',
      '🔍 Use == for value comparison; reserve "is" for None, True, False only',
      '📝 NaN comparison: float("nan") == float("nan") → False. Use math.isnan() instead.',
    ],
    tip: 'String comparison in Python uses lexicographic (dictionary) order based on Unicode code points. "apple" < "banana" is True. "Z" < "a" is True because uppercase letters (65–90) come before lowercase (97–122) in Unicode. This matters when sorting: "banana" sorts before "apple" if you compare case-insensitively versus "Apple" sorting before "banana" case-sensitively.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'To check if two variables point to the exact same object in memory - rather than just having equal values - use the __________ operator.',
    codeParts: ['a = [1, 2, 3]\nb = [1, 2, 3]\nc = a\n\nprint(a == b)      # True  - same VALUE\nprint(a ', ' b)      # False - different OBJECTS\nprint(a ', ' c)      # True  - c points to the same object as a'],
    answer: 'is',
    tiles: ['is', '==', '===', 'eq'],
  },
  {
    type: 'theory',
    title: 'Logical Expressions - Combining Conditions 🔗',
    text: 'Logical expressions combine boolean values using and, or, and not. They are the building blocks of complex conditions.\n\nLogical operators:\n  and  - True if BOTH operands are True\n  or   - True if AT LEAST ONE operand is True\n  not  - flips True to False, False to True\n\nShort-circuit evaluation:\nPython stops evaluating as soon as the result is certain:\n  False and expensive_check()  → False (expensive_check never runs)\n  True  or  expensive_check()  → True  (expensive_check never runs)\n\nThis is not just an optimization - it is deliberately used:\n  if user is not None and user.is_admin:\n      # safe: user.is_admin only evaluated if user is not None\n\nNon-boolean operands - or and and return one of their operands, not True/False:\n  "Alice" or "default"  → "Alice"  (first truthy value)\n  None   or "default"   → "default" (first truthy value)\n  0      or 42          → 42        (0 is falsy, returns 42)\n  5      and 10         → 10        (both truthy, returns last)\n  None   and 10         → None      (first falsy, returns it)\n\nDe Morgan\'s Laws (essential for simplifying conditions):\n  not (A and B)  ≡  (not A) or  (not B)\n  not (A or B)   ≡  (not A) and (not B)\n\nExample:\n  not (x > 0 and y > 0)  ≡  x <= 0 or y <= 0',
    bullets: [
      '⚡ Short-circuit: right side of and/or is only evaluated when necessary',
      '🔄 "x = a or b" is idiomatic Python for "use a if truthy, else use b"',
      '📐 De Morgan\'s: not(A and B) = (not A) or (not B) - used to simplify complex conditions',
      '🔗 Operator precedence: not > and > or. Use parentheses to make intent explicit.',
    ],
    tip: 'The "or default" pattern is a common Python idiom: name = input_name or "Anonymous". If input_name is an empty string (falsy), the result is "Anonymous". This is concise but can hide bugs - if input_name=0 or input_name=False are valid values, this pattern incorrectly replaces them with the default. In those cases, use explicit None checks instead.',
  },
  {
    type: 'theory',
    title: 'Bitwise Expressions - Operating on Individual Bits ⚙️',
    text: 'Bitwise operators work directly on the binary representations of integers, one bit at a time. They are essential for systems programming, networking, cryptography, and performance-critical code.\n\nBitwise operators:\n  &   AND:  1 if both bits are 1\n  |   OR:   1 if either bit is 1\n  ^   XOR:  1 if bits DIFFER\n  ~   NOT:  flip all bits (one\'s complement)\n  <<  left shift:  shift bits left (multiply by 2 per shift)\n  >>  right shift: shift bits right (integer divide by 2 per shift)\n\nExamples (using 8-bit representation):\n  0b1010 & 0b1100 = 0b1000 = 8   (AND)\n  0b1010 | 0b1100 = 0b1110 = 14  (OR)\n  0b1010 ^ 0b1100 = 0b0110 = 6   (XOR)\n  ~0b00001010     = 0b11110101 = -11 (NOT flips all bits)\n  0b0001 << 3     = 0b1000 = 8   (left shift 3 = ×2³)\n  0b1000 >> 2     = 0b0010 = 2   (right shift 2 = ÷2²)\n\nPractical uses:\n  n & 1           → 1 if n is odd, 0 if even (faster than n % 2)\n  n & (n-1) == 0  → True if n is a power of 2\n  n | (1 << k)    → set bit k of n\n  n & ~(1 << k)   → clear bit k of n\n  n ^ (1 << k)    → toggle bit k of n\n  RGB color packing: color = (r << 16) | (g << 8) | b\n  Permission flags: READ=1, WRITE=2, EXEC=4; perms = READ | EXEC = 5',
    bullets: [
      '🔐 XOR encryption: message ^ key = cipher; cipher ^ key = message (self-inverse)',
      '⚡ x << 1 is faster than x * 2 on hardware - shift instructions are one CPU cycle',
      '🔵 IP address /24 subnet mask: 0xFFFFFF00 - AND with IP to get network address',
      '🎨 Web color #1d4ed8: R = 0x1d = 29, G = 0x4e = 78, B = 0xd8 = 216',
    ],
    tip: 'Bit manipulation is the foundation of many "magic" one-liners. bin(n).count("1") counts set bits. n & -n isolates the lowest set bit. These tricks appear in competitive programming, cryptographic libraries, game engines, and every network protocol implementation. Understanding them separates system programmers from application programmers.',
  },
  {
    type: 'theory',
    title: 'Operator Precedence - The Order of Evaluation 📐',
    text: 'When an expression contains multiple operators, precedence rules determine which operations happen first. Python follows mathematical convention (PEMDAS) and extends it to all operators.\n\nPrecedence table (highest to lowest):\n  ()                    Parentheses (override everything)\n  **                    Exponentiation (right-to-left: 2**3**2 = 2**9 = 512)\n  +x, -x, ~x           Unary positive, negative, bitwise NOT\n  *, /, //, %           Multiplication, division, floor div, modulo\n  +, -                  Addition, subtraction\n  <<, >>                Bitwise shifts\n  &                     Bitwise AND\n  ^                     Bitwise XOR\n  |                     Bitwise OR\n  ==, !=, <, >, <=, >=, is, is not, in, not in  Comparisons\n  not                   Logical NOT\n  and                   Logical AND\n  or                    Logical OR\n  := (walrus)           Assignment expression\n\nExamples that surprise beginners:\n  2 + 3 * 4     = 14    (not 20 - * before +)\n  -2 ** 2       = -4    (not 4 - ** before unary -; reads as -(2**2))\n  True + 2 * 3  = 7     (not 9 - * before +, then bool+int)\n  2 ** 3 ** 2   = 512   (not 64 - ** is right-associative: 2**(3**2))\n\nWhen in doubt, use parentheses:\n  (2 + 3) * 4   = 20    (unambiguous)\n  -(2 ** 2)     = -4    (explicit)\n  (2 ** 3) ** 2 = 64    (force left-to-right)',
    bullets: [
      '🔢 ** is right-associative: 2**3**2 = 2**(3**2) = 512, not (2**3)**2 = 64',
      '⚠️  -2**2 = -4 in Python: unary minus has LOWER precedence than **',
      '🔗 Chained comparisons are evaluated left to right: 1 < x < 10 means (1<x) and (x<10)',
      '📐 Parentheses have the highest precedence - always valid and make intent clear',
    ],
    tip: 'Professional programmers add parentheses even when they\'re not strictly required, to communicate intent. x = (a + b) * c is clearer than x = a + b * c even though both might give the same result if b=0. Readability is more valuable than terseness. The reader should not have to mentally recall precedence rules.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In Python, the expression -2 ** 2 evaluates to -4 because exponentiation (**) has __________ precedence than unary negation.',
    codeParts: ['# Precedence trap with exponentiation\nresult1 = -2 ** 2      # reads as -(2**2) = -4\nresult2 = (-2) ** 2    # explicit grouping = 4\n\n# ** has __________ precedence than unary minus\nprint(result1)  # -4\nprint(result2)  # 4\n\n# Rule: ** has "', '" precedence than unary -'],
    answer: 'higher',
    tiles: ['higher', 'lower', 'equal', 'the same'],
  },
  {
    type: 'theory',
    title: 'String Expressions - Text Operations as Expressions 🔤',
    text: 'Strings support their own set of operators that produce new string or boolean values.\n\nConcatenation (+):\n  "Hello" + ", " + "World"  → "Hello, World!"\n  full_name = first + " " + last\n  ⚠️  "5" + 3 → TypeError (no implicit coercion in Python)\n\nRepetition (*):\n  "-" * 40       → "----------------------------------------"\n  "ha" * 3       → "hahaha"\n  [0] * 5        → [0, 0, 0, 0, 0]  (works for lists too)\n\nMembership (in / not in):\n  "ell" in "hello"        → True\n  "xyz" not in "hello"    → True\n  "py" in "python"        → True  (case-sensitive)\n  3 in [1, 2, 3, 4]       → True  (works for any sequence)\n\nIndexing and Slicing (expressions, not statements):\n  s = "Python"\n  s[0]       → "P"       (first char)\n  s[-1]      → "n"       (last char)\n  s[2:5]     → "tho"     (chars at index 2, 3, 4)\n  s[:3]      → "Pyt"     (from start to index 3 exclusive)\n  s[3:]      → "hon"     (from index 3 to end)\n  s[::-1]    → "nohtyP"  (reversed - step of -1)\n  s[::2]     → "Pto"     (every 2nd character)\n\nLength (len() function - not an operator but a pure expression):\n  len("hello")    → 5\n  len([1,2,3])    → 3\n  len({})         → 0',
    bullets: [
      '🔄 s[::-1] reverses any sequence (string, list, tuple) in one line',
      '🔍 "word" in "password" - O(n) substring search using Boyer-Moore under the hood',
      '⚡ Avoid string += in loops - use list.append then "".join() for O(n) total',
      '📐 Slice step: s[start:stop:step] - negative step goes right to left',
    ],
    tip: 'The slice notation s[start:stop:step] is one of Python\'s most powerful features. s[::2] takes every other character. s[::-1] reverses. s[1::2] takes odd-indexed chars. Understanding the three-parameter slice unlocks elegant solutions to many interview problems like "reverse a string" or "check if a string is a palindrome" (s == s[::-1]).',
  },
  {
    type: 'theory',
    title: 'Constants and the SCREAMING_SNAKE Convention 🏛️',
    text: 'Constants are values intended to remain fixed throughout program execution. Python has no built-in enforcement of constants - it is entirely by convention. The convention is powerful: SCREAMING_SNAKE_CASE signals "do not reassign this."\n\nDefining constants:\n  MAX_CONNECTIONS  = 100\n  PI               = 3.14159265358979\n  GRAVITY          = 9.81      # m/s²\n  DATABASE_URL     = "postgresql://localhost:5432/mydb"\n  SUPPORTED_LANGS  = ("en", "es", "fr", "de", "zh")\n\nWhy constants matter:\n  Bad:   if retries > 3:\n  Good:  if retries > MAX_RETRIES:   # named constant explains the magic number\n\nMagic numbers - the anti-pattern:\n  area = 3.14159 * r ** 2    # what is 3.14159? unclear to a reader\n  area = PI * r ** 2         # instantly clear\n  if status == 404:          # what does 404 mean?\n  if status == NOT_FOUND:    # crystal clear\n\nPython\'s actual constants:\n  True, False, None - truly immutable (you cannot reassign them)\n  math.pi = 3.141592653589793\n  math.e  = 2.718281828459045\n  math.inf, math.nan\n  sys.maxsize = max integer that fits in a C long (platform-dependent)\n\nLanguages with enforced constants:\n  JavaScript: const PI = 3.14;  (cannot reassign, TypeError if attempted)\n  Rust:       const PI: f64 = 3.14159;  (compile-time constant)\n  Java:       static final double PI = 3.14159;',
    bullets: [
      '📋 PEP 8: constants should be UPPER_CASE_WITH_UNDERSCORES at module level',
      '🔢 Magic numbers make code unmaintainable - always name numeric literals',
      '⚡ const in JavaScript prevents reassignment but NOT mutation of objects',
      '🦀 Rust const vs let: const is a compile-time value; let is a runtime binding',
    ],
    tip: '"There are only two hard things in Computer Science: cache invalidation and naming things." - Phil Karlton. Naming constants well is a superpower. TIMEOUT_SECONDS = 30 is better than TIMEOUT = 30 because it includes the unit. SCREEN_WIDTH_PX = 1920 is better than WIDTH = 1920. Include units in names when they are not obvious.',
  },
  {
    type: 'theory',
    title: 'Type Introspection - Examining Types at Runtime 🔬',
    text: 'Python provides powerful built-in tools to examine the type and structure of any value at runtime. This is called introspection.\n\ntype() - returns the type object:\n  type(42)          → <class \'int\'>\n  type("hello")     → <class \'str\'>\n  type([1,2,3])     → <class \'list\'>\n  type(None)        → <class \'NoneType\'>\n  type(True)        → <class \'bool\'>\n  type(3.14)        → <class \'float\'>\n\nisinstance() - checks if value is instance of a type (preferred):\n  isinstance(42, int)          → True\n  isinstance(True, int)        → True  (bool is subclass of int)\n  isinstance(42, (int, float)) → True  (check multiple types at once)\n  isinstance("hi", str)        → True\n\ntype() vs isinstance():\n  type(True) == int  → False  (True is bool, not int - strict check)\n  isinstance(True, int) → True  (True IS-A int - respects inheritance)\n  Use isinstance() in most cases - it handles class hierarchies correctly\n\nOther introspection tools:\n  id(x)        → memory address of the object\n  dir(x)       → list all attributes and methods of the object\n  hasattr(x, "method")  → True if x has a .method attribute\n  vars(x)      → __dict__ of object x (instance variables)\n  help(x)      → print documentation for x',
    bullets: [
      '🔍 isinstance(x, (int, float)) - check against a tuple of types at once',
      '📋 dir([]) lists all list methods: append, extend, insert, pop, sort...',
      '🔢 id() is guaranteed unique while the object is alive - may be reused after GC',
      '🧩 type() strict: type(True) is bool, not int. isinstance(True, int) is True.',
    ],
    tip: 'In Python, duck typing is often preferred over explicit type checking. Instead of if isinstance(x, list): check x.append, consider "just calling the method and catching AttributeError if it fails." This is the Pythonic "ask forgiveness not permission" (EAFP) style. Explicit type checking is appropriate at API boundaries - where external input enters your system.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'To check if a value is an instance of a type while respecting class hierarchies - for example, confirming True is also an int - use __________ instead of type().',
    codeParts: ['# isinstance respects inheritance hierarchies\nprint(type(True) == int)          # False - strict check\nprint(', '(True, int))       # True  - True IS-A int (bool subclass)\n\n# Also check multiple types at once:\nprint(', '(3.14, (int, float)))  # True'],
    answer: 'isinstance',
    tiles: ['isinstance', 'type', 'checktype', 'istype'],
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Exceptional work - you\'ve mastered Variables, Data Types, and Expressions in full depth!\n\n✅ Variables - name-to-object bindings; labels pointing to memory, not containers\n✅ Naming rules - snake_case, PascalCase, SCREAMING_SNAKE; 35 reserved keywords\n✅ Assignment - right-side-first evaluation; augmented operators; tuple swap; chaining\n✅ Static vs dynamic typing - compile-time vs runtime checks; type inference; type hints\n✅ Integer type - arbitrary precision in Python; int8/16/32/64; overflow; binary/hex literals\n✅ Float type - IEEE 754 double precision; 0.1+0.2≠0.3; NaN; Infinity; math.isclose()\n✅ Boolean type - True/False; truthy/falsy values; short-circuit evaluation; bool subclass of int\n✅ String type - Unicode sequences; immutability; escape sequences; raw strings; interning\n✅ None - intentional absence; NoneType singleton; "is None" vs "== None"; null-safety\n✅ Type conversion - implicit widening; explicit casting; int() truncates, not rounds\n✅ Arithmetic expressions - all 7 operators; floor division vs truncation; modulo patterns\n✅ Comparison expressions - 6 operators; chained comparisons; == vs is; lexicographic order\n✅ Logical expressions - and/or/not; short-circuit; non-bool operands; De Morgan\'s laws\n✅ Bitwise expressions - &, |, ^, ~, <<, >>; permission flags; XOR encryption\n✅ Operator precedence - full table; ** right-associative; -2**2 = -4 trap; parentheses\n✅ String expressions - +, *, in, slicing, s[::-1] reverse; len()\n✅ Constants - SCREAMING_SNAKE convention; magic numbers; math.pi, math.e\n✅ Type introspection - type(), isinstance(), id(), dir(); duck typing vs explicit checks',
  },
];

function CodeDisplay({ slide, selected, feedback }) {
  if (slide.type !== 'fillblank') return null;
  const parts = slide.codeParts;
  const blankColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : selected ? '#c4b5fd' : '#94a3b8';
  const borderColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : '#7c3aed';

  return (
    <div style={{
      background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem',
      marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace",
      fontSize: '0.88rem', lineHeight: 1.8,
      boxShadow: '0 4px 20px rgba(0,0,0,0.15)', whiteSpace: 'pre-wrap',
    }}>
      {parts.map((part, i) => {
        if (i === parts.length - 1) {
          return <span key={i} style={{ color: '#e2e8f0' }}>{part}</span>;
        }
        return (
          <span key={i}>
            <span style={{ color: '#e2e8f0' }}>{part}</span>
            <span style={{
              display: 'inline-block', minWidth: 96, padding: '1px 10px',
              borderBottom: `2.5px solid ${borderColor}`,
              color: blankColor, fontWeight: 700, textAlign: 'center',
              transition: 'color 0.2s, border-color 0.2s', verticalAlign: 'middle',
            }}>
              {selected || '       '}
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function CSVariablesDataTypesLessonPage() {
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

      <header style={{
        background: '#fff', borderBottom: '1px solid #e5e7eb',
        padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem',
        position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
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
