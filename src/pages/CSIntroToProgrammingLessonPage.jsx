import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is Programming? 👨‍💻',
    text: 'Programming is the process of writing precise instructions that tell a computer exactly what to do. A computer is extraordinarily fast and obedient - but also completely literal. It will do exactly what you tell it, nothing more, nothing less. If your instructions are wrong, the computer will execute them wrong, faithfully.\n\nA program is a sequence of instructions, called source code, written in a programming language. When run, the computer follows those instructions step by step to accomplish a task.\n\nWhy learn to program?\n• Automation - replace repetitive work with code that runs in milliseconds\n• Creation - build apps, games, websites, AI systems, and tools from nothing\n• Problem-solving - decompose complex real-world problems into solvable logic\n• Leverage - one programmer can build software used by a billion people\n\nProgramming is not about memorizing syntax. It is about learning to think algorithmically - to break problems into precise, ordered steps that a machine can execute. The syntax (exact spelling of commands) is secondary; the logic is primary.',
    bullets: [
      '🤖 A computer does exactly what you say - not what you mean. Precision matters.',
      '⚡ A program that runs in 0.001 seconds can do what a human takes hours to do',
      '🌍 ~27 million software developers worldwide write code that runs on 15 billion devices',
      '🔢 Programming is applied logic - math, reasoning, and creativity combined',
    ],
    tip: 'The first programmer in history is widely considered to be Ada Lovelace, who in 1843 wrote an algorithm for Charles Babbage\'s theoretical Analytical Engine - a mechanical computer that was never actually built. She recognized that the machine could be programmed for any calculation, not just arithmetic.',
  },
  {
    type: 'theory',
    title: 'Programming Languages - From Machine Code to Python 🗣️',
    text: 'A programming language is a formal set of rules (syntax) and meanings (semantics) for writing instructions that a computer can execute.\n\nThe spectrum from low to high level:\n\n⚙️  Machine Code (lowest level):\nRaw binary - the only language a CPU truly understands.\n1011 0000 0110 0001 = "move the value 97 into register AL"\nCompletely hardware-specific. Unreadable by humans.\n\n📋 Assembly Language:\nHuman-readable names for machine instructions.\nMOV AL, 61h = same as above. One assembly instruction = one machine instruction.\nStill hardware-specific. Used in device drivers, bootloaders, embedded systems.\n\n🔧 Low-Level Languages (C, C++, Rust):\nClose to hardware but readable. Manual memory management. Extremely fast.\nPower operating systems, game engines, databases, browsers.\n\n🐍 High-Level Languages (Python, JavaScript, Java, Swift, Go):\nAbstracted from hardware. Automatic memory management. Readable and expressive.\nOne line of Python may represent hundreds of machine instructions.\n\n🌐 Domain-Specific Languages (SQL, HTML, CSS, MATLAB, R):\nDesigned for one specific domain. SQL queries databases; HTML structures web pages; R analyzes statistics.',
    bullets: [
      '📊 TIOBE Index (2025): Python #1, C #2, C++ #3, Java #4, JavaScript #5',
      '🔢 Python: 1 line = ~100 machine instructions. Assembly: 1 line = 1 instruction.',
      '🔧 Linux kernel (written in C): 27M lines controlling all hardware on your computer',
      '🌐 JavaScript runs in every web browser - the only language natively supported on the web',
    ],
    tip: 'There is no universally "best" language - each has its domain. Python dominates AI/data science. JavaScript owns the web frontend. C/C++ power systems and games. SQL queries every database. Swift builds iOS apps. Go runs cloud infrastructure. Learning any language teaches you to program; switching languages takes days, not months.',
  },
  {
    type: 'theory',
    title: 'How Source Code Becomes a Running Program 🔄',
    text: 'You write code in a text file. But a CPU only executes binary machine code. Something must bridge that gap.\n\nCompiled Languages (C, C++, Rust, Go):\nA compiler translates your entire source code into machine code before you run it.\n1. Lexer → tokenizes source into words/symbols\n2. Parser → builds an Abstract Syntax Tree (AST) from tokens\n3. Semantic Analysis → checks types, scopes, and logic\n4. Optimization → rewrites code to be faster\n5. Code Generation → outputs binary machine code (.exe, .out)\nResult: an executable that runs directly on the CPU. Fast, but compile step takes time.\n\nInterpreted Languages (Python, Ruby, PHP):\nAn interpreter reads and executes source code line by line at runtime.\nNo separate compile step - run directly. Slower execution, faster development.\nPython actually compiles to .pyc bytecode first, then interprets that.\n\nJIT-Compiled Languages (JavaScript V8, Java JVM, C# .NET):\nJust-In-Time compilation: starts interpreting, then compiles hot code paths to native machine code at runtime. Best of both worlds - fast startup + fast execution.',
    bullets: [
      '⚡ Compiled C runs ~10–100× faster than interpreted Python for CPU-intensive tasks',
      '🐍 Python: source.py → bytecode .pyc → CPython interpreter executes bytecode',
      '☕ Java: source.java → bytecode .class → JVM (JIT compiles hot paths to native code)',
      '🌐 V8 (Chrome\'s JavaScript engine): interprets first, JIT-compiles hot functions instantly',
    ],
    tip: 'The difference between "fast" and "slow" languages matters less than you think for most applications. A web request takes 50ms on the network - whether your Python server processes it in 1ms or 0.01ms is irrelevant. Speed matters for: game engines, video encoding, AI training, operating systems, and high-frequency trading.',
  },
  {
    type: 'theory',
    title: 'Your First Program - Hello, World! 🌍',
    text: '"Hello, World!" is the universal first program in every language - a tradition started by Brian Kernighan in the 1978 C programming book. It prints a simple message to the screen, verifying that your environment is set up correctly.\n\nHello, World! across languages:\n\nPython:\n  print("Hello, World!")\n\nJavaScript:\n  console.log("Hello, World!");\n\nJava:\n  public class Main {\n    public static void main(String[] args) {\n      System.out.println("Hello, World!");\n    }\n  }\n\nC:\n  #include <stdio.h>\n  int main() {\n    printf("Hello, World!\\n");\n    return 0;\n  }\n\nRust:\n  fn main() {\n    println!("Hello, World!");\n  }\n\nNotice that Python needs just 1 line while Java needs 5. This reflects language philosophy: Python prioritizes simplicity; Java prioritizes explicitness and structure.\n\nEvery concept in the Java version has a reason: public (access), class (Java requires classes), static (no object needed), void (returns nothing), main (entry point), String[] args (command-line arguments).',
    bullets: [
      '📖 The "Hello, World!" tradition started in Brian Kernighan\'s 1978 book "The C Programming Language"',
      '🐍 Python is the most beginner-friendly: one line accomplishes what Java needs five for',
      '🔤 print() and console.log() are functions - reusable instructions built into the language',
      '⚙️  The Java version reveals its object-oriented design: everything lives inside a class',
    ],
    tip: 'When learning a new language, always start with Hello World. It confirms: your editor is installed, the language runtime is installed, you can create and run a file, and the basic output mechanism works. If Hello World fails, something fundamental is broken - fix it before writing real programs.',
  },
  {
    type: 'theory',
    title: 'Variables - Naming and Storing Data 📦',
    text: 'A variable is a named storage location in memory that holds a value. Think of it as a labeled box: you give it a name, put a value in, and retrieve or change that value later.\n\nDeclaring variables:\n  Python:      age = 25\n  JavaScript:  let age = 25;\n  Java:        int age = 25;\n  Rust:        let age: i32 = 25;\n\nThree parts of a variable:\n1. NAME (identifier) - what you call it: age, userName, totalPrice\n2. TYPE - what kind of data it holds (number, text, boolean...)\n3. VALUE - the actual data stored: 25, "Alice", true\n\nNaming rules and conventions:\n• Must start with a letter or underscore (not a number)\n• Cannot use reserved keywords: if, for, while, class, return...\n• Case-sensitive: age ≠ Age ≠ AGE (three different variables)\n• Conventions: camelCase (JavaScript), snake_case (Python), PascalCase (class names)\n\nGood naming matters enormously:\n  Bad:  x = 86400\n  Good: seconds_per_day = 86400\nCode is read far more often than it is written. Name variables for the reader.',
    bullets: [
      '📋 Python: dynamically typed - no need to declare type; type is inferred from value',
      '🔒 Java/C/Rust: statically typed - must declare type; checked at compile time',
      '⚠️  Reserved words cannot be variable names: if, else, while, for, class, return, true...',
      '📖 self-documenting names: total_price not tp; user_age not ua; is_valid not flag',
    ],
    tip: 'Static typing (Java, C, Rust) catches type errors at compile time: if you try to add a number to a text string, compilation fails. Dynamic typing (Python, JavaScript) only catches these at runtime - when the code actually runs. Static typing prevents whole classes of bugs; dynamic typing is faster to write and prototype.',
  },
  {
    type: 'theory',
    title: 'Data Types - The Kinds of Values 🔢',
    text: 'Every value in a program has a data type - a classification that tells the computer what kind of data it is and how to store and manipulate it.\n\nPrimitive (basic) types:\n\nInteger (int) - whole numbers, no decimal point\n  age = 25         # Python: arbitrary precision\n  int x = -100;   # Java: 32-bit, range -2B to +2B\n\nFloating-point (float/double) - numbers with decimals\n  price = 9.99    # Python float (64-bit double)\n  temperature = -3.14\n  ⚠️  0.1 + 0.2 = 0.30000000000000004 (IEEE 754 rounding)\n\nString (str) - text; sequence of characters\n  name = "Alice"\n  message = \'Hello, World!\'\n  greeting = f"Hi, {name}!"    # f-string: embed variables in text\n\nBoolean (bool) - true or false only\n  is_logged_in = True\n  has_permission = False\n  Booleans control all decision-making in programs\n\nNone / Null / nil - intentional absence of a value\n  result = None   # Python: no value assigned yet\n\nComposite types (built from primitives):\n  List/Array: [1, 2, 3, 4, 5] - ordered collection\n  Dictionary/Map: {"name": "Alice", "age": 25} - key-value pairs\n  Tuple: (10, 20) - immutable ordered pair',
    bullets: [
      '🔢 int 32-bit: -2,147,483,648 to +2,147,483,647. Python ints: unlimited size',
      '⚠️  Never use float for money - use integer cents or Python\'s decimal.Decimal',
      '🔤 Strings are immutable in Python/Java - operations create new strings, not modify',
      '✅ bool is just 1 bit of information: True (1) or False (0)',
    ],
    tip: 'Type coercion (automatic type conversion) causes famous bugs. In JavaScript, "5" + 3 = "53" (string concatenation) but "5" - 3 = 2 (numeric subtraction). Python raises a TypeError instead. Always be explicit about types when mixing them - implicit coercion hides bugs that only appear at runtime with unexpected input.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A variable that holds only True or False is called a __________ type - it controls all decision-making and branching in programs.',
    codeParts: ['# The type that controls all decisions\nis_student = True\nhas_id = False\n\n# The type is:\nvar_type = "', '"\nprint(f"is_student is a {var_type}:", is_student)'],
    answer: 'boolean',
    tiles: ['boolean', 'integer', 'string', 'float'],
  },
  {
    type: 'theory',
    title: 'Operators - Computing with Values ➕',
    text: 'Operators are symbols that perform operations on values (called operands). They are the verbs of a programming language.\n\nArithmetic Operators:\n  +   addition:        5 + 3  → 8\n  -   subtraction:     10 - 4 → 6\n  *   multiplication:  6 * 7  → 42\n  /   division:        15 / 4 → 3.75  (float result)\n  //  floor division:  15 // 4 → 3    (integer result, rounds down)\n  %   modulo:          15 % 4 → 3    (remainder after division)\n  **  exponentiation:  2 ** 8 → 256\n\nComparison Operators (always return boolean):\n  ==  equal:           5 == 5   → True\n  !=  not equal:       5 != 3   → True\n  <   less than:       3 < 5    → True\n  >   greater than:    7 > 2    → True\n  <=  less or equal:   5 <= 5   → True\n  >=  greater or equal:10 >= 7  → True\n\nLogical Operators (combine booleans):\n  and   both true:     True and False → False\n  or    either true:   True or False  → True\n  not   flip:          not True       → False\n\nAssignment Operators:\n  =    assign:         x = 5\n  +=   add and assign: x += 3  → x = x + 3\n  -=, *=, /=, **=, //=, %= all work the same way',
    bullets: [
      '⚠️  == is comparison (is it equal?); = is assignment (set it equal). Common beginner error.',
      '♻️  % (modulo): even/odd check: n % 2 == 0 means n is even',
      '🔢 Integer division: 7 // 2 = 3 (not 3.5) - floors toward negative infinity',
      '🔗 Short-circuit evaluation: False and anything → stops at False, skips right side',
    ],
    tip: 'Operator precedence (order of operations) follows PEMDAS/BODMAS - same as math. 2 + 3 * 4 = 14, not 20. Parentheses override precedence: (2 + 3) * 4 = 20. When in doubt, add parentheses - they make intent clear and never hurt readability.',
  },
  {
    type: 'theory',
    title: 'Control Flow - Making Decisions with if/else 🔀',
    text: 'Programs are not just straight sequences of instructions. They branch - taking different paths based on conditions. This is called control flow.\n\nif / elif / else:\nExecutes a block of code only if a condition is True.\n\n  age = 20\n  if age >= 18:\n      print("You can vote")          # runs if age >= 18\n  elif age >= 13:\n      print("You\'re a teenager")     # runs if 13 <= age < 18\n  else:\n      print("You\'re a child")        # runs if age < 13\n\nKey rules in Python:\n• The condition must evaluate to a boolean (True/False)\n• Indentation defines the block - 4 spaces is the standard\n• elif = else if - check additional conditions\n• else is a catch-all - runs when nothing above matched\n\nTruthy and Falsy values:\nIn Python, non-boolean values are implicitly treated as True or False:\n  Falsy: 0, 0.0, "", [], {}, None, False\n  Truthy: anything else\n  if username:  ← True if username is not empty string\n\nNested conditions:\n  if score >= 90:\n    if attendance >= 0.80:\n      grade = "A"\n    else:\n      grade = "B"  # high score but poor attendance',
    bullets: [
      '📐 Python uses indentation (whitespace) to define blocks - no curly braces {}',
      '🔗 Chained comparisons: if 0 < x < 100 - Pythonic and reads naturally',
      '❓ Ternary expression: result = "pass" if score >= 50 else "fail"',
      '⚠️  Forgetting the colon after if/elif/else is the #1 Python syntax error',
    ],
    tip: 'The most common if/else mistake is using = (assignment) instead of == (comparison) inside a condition. In Python, if x = 5 is a SyntaxError (Python forbids this). In C/Java, if (x = 5) compiles and runs - but assigns 5 to x and always evaluates as true. This bug has caused real security vulnerabilities.',
  },
  {
    type: 'theory',
    title: 'Loops - Repeating Actions Without Rewriting Code 🔄',
    text: 'Loops let you execute a block of code repeatedly, either a fixed number of times or until a condition changes.\n\nfor loop - iterate over a sequence:\n  for i in range(5):\n      print(i)              # prints 0, 1, 2, 3, 4\n\n  for item in ["apple", "banana", "cherry"]:\n      print(item)           # prints each fruit\n\n  for i in range(1, 11):   # range(start, stop, step)\n      print(i * i)          # prints squares 1 through 100\n\nwhile loop - repeat until condition is False:\n  count = 0\n  while count < 5:\n      print(count)          # prints 0, 1, 2, 3, 4\n      count += 1            # MUST update - or infinite loop!\n\nLoop control:\n  break    - exit the loop immediately\n  continue - skip to the next iteration\n  else     - runs after loop finishes (Python only)\n\n  for n in range(10):\n      if n == 5:\n          break             # stops at 5\n      if n % 2 == 0:\n          continue          # skips even numbers\n      print(n)              # prints 1, 3\n\nNested loops:\n  for row in range(3):\n      for col in range(3):\n          print(row, col)   # prints all 9 (row,col) pairs',
    bullets: [
      '♾️  Infinite loop: while True: runs forever - use break or Ctrl+C to stop',
      '🔢 range(n): generates 0, 1, 2, ..., n-1 (stops BEFORE n)',
      '📋 Enumerate: for i, val in enumerate(list) gives index AND value together',
      '⚡ List comprehension: squares = [x**2 for x in range(10)] - Pythonic one-liner',
    ],
    tip: 'The most dangerous bug in loops is an off-by-one error. range(10) gives 0–9, not 1–10. A loop that should run n times but runs n+1 or n-1 times is an off-by-one error - responsible for buffer overflows (serious security vulnerabilities) and countless subtle bugs throughout computing history.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The loop control statement that immediately exits a loop - stopping all remaining iterations - is called __________.',
    codeParts: ['# Searching a list - stop as soon as found\ndef find_first(items, target):\n    for i, item in enumerate(items):\n        if item == target:\n            print(f"Found at index {i}")\n            ', '          # exit immediately - no need to keep searching\n    print("Search complete")'],
    answer: 'break',
    tiles: ['break', 'return', 'continue', 'stop'],
  },
  {
    type: 'theory',
    title: 'Functions - Reusable Blocks of Logic 🔧',
    text: 'A function is a named, reusable block of code that performs a specific task. Functions are the single most important organizational tool in programming.\n\nWhy functions?\n• DRY - Don\'t Repeat Yourself. Write once, use many times.\n• Abstraction - callers use a function without knowing its implementation\n• Testability - test one function in isolation\n• Readability - give a name to a block of logic\n• Modularity - build complex programs from simple pieces\n\nDefining and calling a function:\n  def greet(name):               # def keyword, name is a parameter\n      message = f"Hello, {name}!"\n      return message              # return sends a value back to caller\n\n  result = greet("Alice")        # call the function, pass "Alice" as argument\n  print(result)                  # prints: Hello, Alice!\n\nFunction anatomy:\n• def - keyword that starts function definition\n• greet - the function name (follows same naming rules as variables)\n• (name) - parameters: placeholders for inputs\n• body - the indented block of code that runs when called\n• return - sends a value back; if omitted, returns None\n\nArguments vs Parameters:\n  Parameter: the variable name in the function definition → name\n  Argument:  the actual value passed when calling      → "Alice"',
    bullets: [
      '📐 Rule of thumb: if you write the same code twice, make it a function',
      '🔄 A function can call other functions - building complex behavior from simple parts',
      '📦 Python built-ins are functions: print(), len(), range(), type(), input()',
      '♻️  Functions can call themselves - that\'s recursion (covered in Algorithms lesson)',
    ],
    tip: 'The Single Responsibility Principle: a function should do one thing and do it well. A function called process_user_data() that validates input, saves to a database, and sends an email is three functions poorly combined. Split it. Small, focused functions are easier to test, debug, reuse, and understand.',
  },
  {
    type: 'theory',
    title: 'Parameters, Return Values & Default Arguments 🎛️',
    text: 'Functions become powerful through their inputs (parameters) and outputs (return values).\n\nMultiple parameters:\n  def add(a, b):\n      return a + b\n  print(add(3, 7))     # 10\n  print(add(100, 200)) # 300 - reused with different values\n\nDefault parameter values:\n  def greet(name, greeting="Hello"):\n      return f"{greeting}, {name}!"\n  greet("Alice")              # "Hello, Alice!" (default used)\n  greet("Bob", "Good morning") # "Good morning, Bob!" (overridden)\n\nKeyword arguments:\n  def order(item, quantity=1, size="medium"):\n      return f"{quantity} {size} {item}"\n  order("coffee", size="large", quantity=2)  # named args, any order\n\nReturn multiple values:\n  def min_max(numbers):\n      return min(numbers), max(numbers)  # returns a tuple\n  lo, hi = min_max([3, 1, 9, 4, 7])     # tuple unpacking\n  print(lo, hi)  # 1 9\n\nVoid functions (no return value):\n  def print_separator():\n      print("=" * 40)   # performs action, returns None implicitly\n\nFunctions as values (first-class functions):\n  double = lambda x: x * 2   # anonymous function\n  nums = [1, 2, 3, 4, 5]\n  doubled = list(map(double, nums))  # [2, 4, 6, 8, 10]',
    bullets: [
      '🔢 Python allows up to 255 function arguments (practical limit: keep it under 5)',
      '⭐ Default arguments must come AFTER non-default arguments in the definition',
      '📦 *args and **kwargs: accept any number of positional or keyword arguments',
      '🧪 Pure functions: same input always gives same output, no side effects - easiest to test',
    ],
    tip: 'Functions with no return value (void functions) still return something in Python - they return the special value None. If you accidentally write result = print("hello"), result will be None, not "hello". print() is a void function - it outputs to the screen as a side effect but returns nothing.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The keyword used to send a value back from a function to its caller is __________.',
    codeParts: ['def calculate_area(width, height):\n    area = width * height\n    ', ' area          # sends the result back to the caller\n\nroom_area = calculate_area(5, 4)\nprint(room_area)  # 20'],
    answer: 'return',
    tiles: ['return', 'yield', 'output', 'send'],
  },
  {
    type: 'theory',
    title: 'Scope - Where Variables Live 🔭',
    text: 'Scope defines where in a program a variable is visible and accessible. Understanding scope prevents some of the most confusing bugs in programming.\n\nLocal Scope:\nVariables defined inside a function exist only within that function.\n  def calculate():\n      result = 42      # local variable - exists only inside calculate()\n      return result\n  print(result)        # NameError: result is not defined outside!\n\nGlobal Scope:\nVariables defined at the top level of a file are accessible everywhere.\n  total = 0            # global variable\n  def add_to_total(n):\n      global total     # must declare global to modify it\n      total += n\n\nEnclosing Scope (closures):\nA function defined inside another function can access the outer function\'s variables.\n  def outer():\n      message = "hello"\n      def inner():\n          print(message)   # can read outer\'s variable - closure\n      inner()\n\nThe LEGB Rule (Python\'s scope lookup order):\nL - Local: inside the current function\nE - Enclosing: in any enclosing function scopes\nG - Global: top-level of the current module/file\nB - Built-in: Python\'s built-in names (print, len, range...)\n\nBest practice: avoid global variables. Pass values through parameters and return values instead. Global state makes code hard to test and debug.',
    bullets: [
      '🚧 Local variables are created when a function is called and destroyed when it returns',
      '⚠️  Modifying a global variable inside a function requires the global keyword in Python',
      '🔒 Each function call gets its own separate scope - recursion works because of this',
      '🧪 Code with no global state is "pure" - easiest to test and reason about',
    ],
    tip: 'Variable shadowing: if you name a local variable the same as a global, the local one "shadows" the global inside that function. This is a common source of bugs - you think you\'re modifying the global but you\'re actually creating a new local. Most linters warn about shadowing for this reason.',
  },
  {
    type: 'theory',
    title: 'Strings - Working with Text 🔤',
    text: 'Strings are sequences of characters and one of the most-used data types in programming. Almost every real program handles text.\n\nCreating strings:\n  single = \'Hello\'\n  double = "World"\n  multi  = """This spans\n  multiple lines."""\n  raw    = r"C:\\Users\\Alice"  # raw string: backslashes are literal\n\nString operations:\n  len("Hello")          → 5          # length\n  "Hello" + " World"   → "Hello World"  # concatenation\n  "Ha" * 3              → "HaHaHa"   # repetition\n  "Hello"[0]            → "H"        # indexing (0-based)\n  "Hello"[-1]           → "o"        # negative index (from end)\n  "Hello"[1:4]          → "ell"      # slicing [start:stop]\n\nEssential string methods:\n  "hello".upper()        → "HELLO"\n  "HELLO".lower()        → "hello"\n  "  hello  ".strip()    → "hello"   # removes whitespace\n  "a,b,c".split(",")     → ["a","b","c"]\n  ",".join(["a","b","c"])→ "a,b,c"\n  "Hello World".replace("World","Python") → "Hello Python"\n  "hello".startswith("he")  → True\n  "hello".find("ll")     → 2         # index of first match\n\nF-strings (formatted string literals):\n  name = "Alice"\n  age  = 25\n  print(f"My name is {name} and I am {age} years old.")',
    bullets: [
      '🔒 Strings are immutable - you cannot change a character in-place; you create a new string',
      '📐 Slicing: s[1:4] gives characters at index 1, 2, 3 (stop index is exclusive)',
      '🔢 Negative indexing: s[-1] is the last character, s[-2] is second-to-last',
      '✨ f-strings are the modern standard - faster and more readable than .format() or %',
    ],
    tip: 'String immutability means concatenating strings in a loop is inefficient: s = s + x creates a new string every iteration - O(n²) total work. The correct approach is to collect pieces in a list and join at the end: "".join(parts) - O(n). This matters when building large strings from thousands of pieces.',
  },
  {
    type: 'theory',
    title: 'Lists and Dictionaries - Core Data Structures 📋',
    text: 'Lists and dictionaries are the two most important built-in data structures in Python.\n\nLists - ordered, mutable sequences:\n  fruits = ["apple", "banana", "cherry"]\n  fruits[0]          → "apple"       # access by index\n  fruits[-1]         → "cherry"      # last element\n  fruits.append("date")              # add to end\n  fruits.insert(1, "blueberry")      # insert at index\n  fruits.remove("banana")            # remove by value\n  fruits.pop()       → "date"        # remove and return last\n  len(fruits)        → 4             # length\n  sorted(fruits)     → alphabetical copy\n  3 in fruits        → False         # membership test\n\nList comprehensions - concise list creation:\n  squares = [x**2 for x in range(10)]  # [0,1,4,9,16,25,36,49,64,81]\n  evens   = [x for x in range(20) if x % 2 == 0]\n\nDictionaries - key-value mappings (hash maps):\n  person = {"name": "Alice", "age": 25, "city": "NYC"}\n  person["name"]     → "Alice"       # access by key - O(1)\n  person["email"]    → KeyError      # key doesn\'t exist\n  person.get("email", "N/A") → "N/A" # safe access with default\n  person["age"] = 26                 # update value\n  person["job"] = "Engineer"         # add new key\n  "name" in person   → True          # key membership test\n  person.keys()      → dict_keys(["name","age","city","job"])\n  person.items()     → key-value pairs for iteration',
    bullets: [
      '⚡ Dictionary lookup is O(1) - a hash table under the hood',
      '🔢 Lists are O(1) for index access, O(n) for search, O(1) amortized for append',
      '🔄 List.sort() modifies in-place; sorted(list) returns a new sorted copy',
      '🌍 JSON (the format that powers web APIs) maps directly to Python dicts and lists',
    ],
    tip: 'Python\'s dict preserves insertion order since Python 3.7 (guaranteed in 3.8+). This is useful for ordered menus, configuration files, and anywhere you need key-value storage with predictable iteration order. Before 3.7, dicts were unordered - a historical source of subtle bugs.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A Python __________ stores key-value pairs and provides O(1) average-case lookup - it is the go-to structure for mapping one value to another.',
    codeParts: ['# Key-value mapping - O(1) lookup\nstudent_grades = ', '({\n    "Alice": 95,\n    "Bob": 87,\n    "Carol": 92\n})\nprint(student_grades["Alice"])  # 95 - instant lookup'],
    answer: 'dict',
    tiles: ['dict', 'list', 'set', 'tuple'],
  },
  {
    type: 'theory',
    title: 'Comments and Code Readability 📖',
    text: 'Code is read far more often than it is written - by teammates, by future-you six months from now, and by anyone who maintains your software. Readable code is professional code.\n\nComments in Python:\n  # Single-line comment - explains the why, not the what\n  x = x + 1  # compensate for off-by-one in API response\n\n  """\n  Docstring: describes a function, class, or module.\n  Shown by help() and IDE tooltip.\n  """\n\nWhat to comment:\n  ✅ WHY - non-obvious reasoning, constraints, workarounds\n  ✅ WHAT edge cases or bugs this code handles\n  ❌ WHAT the code obviously does - the code shows that\n\nBad comment:  count += 1  # increment count by 1\nGood comment: count += 1  # +1 because range() excludes the end\n\nReadability guidelines (PEP 8 - Python style guide):\n  • 4 spaces indentation (not tabs)\n  • Lines ≤ 79 characters\n  • Two blank lines between top-level functions\n  • One blank line between methods in a class\n  • snake_case for variables and functions; PascalCase for classes\n  • Spaces around operators: x = 1 + 2 not x=1+2\n\nNaming is the most powerful documentation:\n  Bad:  def f(x, y): return x * y / 2\n  Good: def triangle_area(base, height): return base * height / 2',
    bullets: [
      '📏 PEP 8 is the official Python style guide - all major projects follow it',
      '🤖 Black and autopep8 are tools that auto-format Python code to PEP 8',
      '🔍 Pylint and flake8 check code style and flag potential bugs automatically',
      '📖 "Programs must be written for people to read, and only incidentally for machines to execute" - SICP',
    ],
    tip: 'The best code reads like well-written prose. When you need a comment to explain what a block of code does, that\'s a signal to extract it into a function with a descriptive name instead. Functions named well are self-documenting: calculate_compound_interest() tells you everything.',
  },
  {
    type: 'theory',
    title: 'Errors and Debugging - When Things Go Wrong 🐛',
    text: 'Every programmer, regardless of experience, writes buggy code. Debugging is not a sign of failure - it is a core skill.\n\nThree types of errors:\n\n1. SYNTAX ERRORS - code violates language grammar rules. Caught before running.\n  if x > 5    ← SyntaxError: expected \':\'\n  prnt("hi")  ← NameError: name \'prnt\' is not defined\n\n2. RUNTIME ERRORS (Exceptions) - valid syntax, but something goes wrong during execution.\n  10 / 0                    → ZeroDivisionError\n  int("hello")              → ValueError\n  my_list[100]              → IndexError\n  my_dict["missing_key"]    → KeyError\n  None.upper()              → AttributeError\n\n3. LOGIC ERRORS - code runs without crashing but produces wrong results. Hardest to find.\n  def avg(a, b): return a + b / 2  # bug: should be (a+b)/2\n  avg(4, 6) → 7.0 instead of 5.0\n\nDebugging strategy:\n  1. Read the error message - it tells you the type, line, and often reason\n  2. Print debugging: add print() statements to inspect values\n  3. Use a debugger: set breakpoints, step through code line by line\n  4. Binary search the bug: comment out half the code, narrow it down\n  5. Rubber duck debugging: explain your code aloud to a rubber duck (or anyone)\n\nHandling exceptions with try/except:\n  try:\n      result = int(input("Enter a number: "))\n  except ValueError:\n      print("That\'s not a valid number!")',
    bullets: [
      '🔴 Syntax errors are caught immediately - your IDE underlines them before you run',
      '🟡 Runtime errors give a traceback - read bottom-up: last line is the actual error',
      '🟢 Logic errors require tests - write test cases that verify expected behavior',
      '🦆 Rubber duck debugging: explaining code aloud forces you to re-examine assumptions',
    ],
    tip: 'Reading stack traces (tracebacks) is a critical skill. Python prints them bottom-up: the last line shows the actual error type and message; the lines above show the chain of function calls that led there. The error is almost always on the last line - start reading there, not at the top.',
  },
  {
    type: 'theory',
    title: 'The Development Workflow - Write, Test, Debug, Refactor 🔁',
    text: 'Professional programming is an iterative cycle, not a one-shot write-and-ship process.\n\nThe core workflow:\n\n1. UNDERSTAND - read the requirements, ask clarifying questions, draw examples\n2. DESIGN - plan with pseudocode or flowcharts before typing code\n3. WRITE - implement in small increments (one function at a time)\n4. TEST - run the code against expected inputs AND edge cases\n5. DEBUG - when tests fail, diagnose and fix the root cause\n6. REFACTOR - once working, improve clarity and efficiency without changing behavior\n7. REPEAT - software is never "done"; requirements evolve\n\nTesting approaches:\n  Manual testing: run the program and check output by eye\n  Unit tests: automated tests that verify individual functions\n    def test_add():\n        assert add(2, 3) == 5\n        assert add(-1, 1) == 0\n        assert add(0, 0) == 0\n\nRefactoring - improving code structure without changing behavior:\n  Before: if x > 0 and x < 100 and y > 0 and y < 100:\n  After:  def in_bounds(x, y): return 0 < x < 100 and 0 < y < 100\n\nVersion control (Git):\nEvery professional programmer uses Git to track changes, collaborate with others, and revert to previous working versions when bugs are introduced.',
    bullets: [
      '🧪 Test-Driven Development (TDD): write tests FIRST, then write code to pass them',
      '♻️  Refactoring: change structure, not behavior - run tests after each change',
      '📝 Git commit messages should explain WHY you changed something, not WHAT',
      '🔄 Agile development: build in short 2-week "sprints," test, get feedback, repeat',
    ],
    tip: 'The best time to refactor is immediately after you get tests passing - the code is fresh in your mind. The longer you wait, the harder it becomes. Code that "works" but is hard to understand will cost the team 10× more time in future maintenance than it saved by being written quickly.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The process of improving code structure and readability without changing its external behavior is called __________.',
    codeParts: ['# Improving code without breaking it\n# Before refactoring:\ndef calc(x,y,z): return x*y - z*z + x\n\n# After ', ':\ndef compute_result(width, height, offset):\n    area = width * height\n    adjustment = offset ** 2\n    return area - adjustment + width'],
    answer: 'refactoring',
    tiles: ['refactoring', 'debugging', 'testing', 'compiling'],
  },
  {
    type: 'theory',
    title: 'Programming Paradigms - Different Ways to Think 🧠',
    text: 'A programming paradigm is a style or philosophy of programming. Different paradigms approach problem-solving in fundamentally different ways. Most modern languages support multiple paradigms.\n\nImperative / Procedural (C, Pascal, early Python):\nDescribe HOW to do something - step-by-step instructions that modify state.\n  total = 0\n  for n in [1,2,3,4,5]:\n      total += n    # explicit loop, mutate state\n\nObject-Oriented (OOP) (Java, C++, Python, Ruby):\nOrganize code around objects - data bundled with the functions that operate on it.\n  class BankAccount:\n      def __init__(self, balance): self.balance = balance\n      def deposit(self, amount):   self.balance += amount\n\nFunctional (Haskell, Erlang, Clojure, Python partial):\nDescribe WHAT to compute - avoid changing state; use pure functions and data transformation.\n  total = sum([1,2,3,4,5])             # no loop, no mutation\n  doubled = list(map(lambda x: x*2, numbers))\n\nDeclarative (SQL, HTML, CSS, Prolog):\nDescribe the desired RESULT, not the steps to achieve it.\n  SELECT name FROM users WHERE age > 18 ORDER BY name\n  (You say what you want; the database figures out how)\n\nEvent-Driven (JavaScript, GUI frameworks):\nProgram responds to events (user clicks, network responses, timers).\n  button.addEventListener("click", handleClick)',
    bullets: [
      '🐍 Python supports all paradigms: procedural, OOP, functional, and event-driven',
      '☕ Java was designed as "everything is an object" - pure OOP',
      '🔄 Functional programming avoids bugs from mutable state - easier to parallelize',
      '🌐 React (JavaScript UI library) blends functional and event-driven paradigms',
    ],
    tip: 'Most real-world programs blend paradigms. A Python web server might use OOP to model users and orders, functional-style list comprehensions for data transformation, and SQL (declarative) to query the database. Knowing multiple paradigms makes you a much more effective programmer because you can pick the right tool for each sub-problem.',
  },
  {
    type: 'theory',
    title: 'The Programmer\'s Toolkit - Tools of the Trade 🛠️',
    text: 'Modern programmers use a set of standard tools that multiply their effectiveness.\n\nText Editor / IDE (Integrated Development Environment):\n  VS Code - most popular editor (2024); free, extensible, works for every language\n  PyCharm - Python-specific IDE with deep analysis tools\n  IntelliJ IDEA - Java/Kotlin IDE\n  Xcode - required for iOS/macOS development\n  An IDE provides: syntax highlighting, autocomplete, inline errors, debugger, terminal\n\nVersion Control (Git):\n  Git tracks every change to every file over time.\n  Key commands: git init, git add, git commit, git push, git pull, git branch\n  GitHub / GitLab / Bitbucket host repositories and enable collaboration\n  Without Git: "final_v2_FINAL_actually_final.py" is how amateurs work\n\nPackage Manager:\n  pip (Python): pip install requests - install third-party libraries\n  npm (JavaScript): npm install react\n  cargo (Rust): cargo add serde\n  Gives access to millions of open-source packages - don\'t reinvent the wheel\n\nREPL (Read-Eval-Print Loop):\n  Interactive environment to test code immediately: python3, node, irb\n  Type an expression, press Enter, see the result instantly\n\nTerminal / Command Line:\n  Essential for running scripts, using Git, installing packages, and deploying code\n  cd, ls, mkdir, rm, cat, grep, curl - the basic toolkit',
    bullets: [
      '🔵 VS Code is used by 73% of developers (Stack Overflow 2024 survey)',
      '🌳 Git is used by 93% of professional developers - learning it is non-negotiable',
      '📦 PyPI (Python Package Index) has 500,000+ packages - almost any problem is solved',
      '💻 All professional development happens in the terminal - learn basic commands early',
    ],
    tip: 'Master your tools before trying to master the language. Learn 10 keyboard shortcuts in your editor; learn Git before you have a catastrophic data loss; learn to read documentation. The best programmers are the ones who know their tools so well that the tools disappear - they just think and code.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding! You\'ve built a complete foundation in Introduction to Programming!\n\n✅ What is programming - precise instructions for computers; automation and creation\n✅ Programming languages - machine code → assembly → C → Python; TIOBE rankings\n✅ How code runs - compilers, interpreters, JIT; Python\'s .pyc bytecode pipeline\n✅ Hello, World! - the universal first program; Python vs Java verbosity comparison\n✅ Variables - named memory boxes; naming rules, conventions, static vs dynamic typing\n✅ Data types - int, float, string, bool, None, list, dict; type coercion pitfalls\n✅ Operators - arithmetic, comparison, logical, assignment; PEMDAS precedence\n✅ Control flow - if/elif/else; truthy/falsy values; ternary expressions\n✅ Loops - for (range, enumerate), while; break, continue; off-by-one errors\n✅ Functions - def, parameters, return; DRY principle; void functions return None\n✅ Parameters & return values - defaults, keyword args, multiple returns, lambdas\n✅ Scope - local, global, enclosing; LEGB rule; avoid global state\n✅ Strings - indexing, slicing, methods, f-strings; immutability\n✅ Lists & dicts - core data structures; O(1) dict lookup; list comprehensions\n✅ Comments & readability - PEP 8; name for the reader; self-documenting code\n✅ Errors & debugging - syntax, runtime, logic errors; try/except; rubber duck\n✅ Dev workflow - write, test, debug, refactor cycle; unit tests; Git version control\n✅ Programming paradigms - imperative, OOP, functional, declarative, event-driven\n✅ The toolkit - VS Code, Git, pip, REPL, terminal',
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
      fontSize: '0.9rem', lineHeight: 1.8,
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
              display: 'inline-block', minWidth: 100, padding: '1px 10px',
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

export default function CSIntroToProgrammingLessonPage() {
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
