import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Are Functions? The Foundation of Modular Code 🔧',
    text: 'A function is a named, reusable block of code that performs a specific task. It is the single most important abstraction mechanism in programming - and understanding functions deeply is what separates beginner programmers from proficient ones.\n\nWhy functions exist - the core problems they solve:\n1. Repetition - without functions, you copy-paste the same code everywhere, then have to fix bugs in 20 places\n2. Complexity - a 1,000-line function is impossible to understand; 10 functions of 100 lines each are manageable\n3. Testing - you can test a function in isolation, confirming it works before integrating\n4. Naming - a function name documents WHAT the code does ("calculate_discount" is clearer than 5 arithmetic lines)\n5. Collaboration - teams divide work into functions; each person owns their piece\n\nThe DRY principle - Don\'t Repeat Yourself:\n"Every piece of knowledge must have a single, unambiguous, authoritative representation within a system." - Andy Hunt & Dave Thomas, The Pragmatic Programmer\n\nWhen you copy-paste code, you create WET code (Write Everything Twice). Every change requires finding and updating every copy. Bugs propagate everywhere. Functions enforce DRY by making code exist in exactly one place.\n\nFunction anatomy (Python):\n  def function_name(parameter1, parameter2):\n      """Docstring: what this function does.\"\"\"\n      # function body\n      return result',
    bullets: [
      '🔧 Functions are named blocks of code - define once, call many times',
      '🧩 DRY principle: every piece of logic lives in exactly one place',
      '🔬 Functions enable unit testing - test each piece in isolation',
      '📖 A good function name is self-documenting - explains intent without comments',
    ],
    tip: 'The best functions do ONE thing and do it well. This is the "Single Responsibility Principle" - each function should have exactly one reason to change. If you find yourself writing "and" in a function\'s description ("validates input AND saves to database"), it probably should be two functions. Small, focused functions are easier to test, debug, reuse, and understand.',
  },
  {
    type: 'theory',
    title: 'Defining and Calling Functions - The Complete Syntax 📝',
    text: 'Python\'s function syntax is clean but has more features than most beginners realize.\n\nBasic definition and call:\n  def greet(name):           # def keyword, function name, parameters in ()\n      return f"Hello, {name}!"  # return sends a value back to the caller\n\n  message = greet("Alice")   # call: function name + arguments in ()\n  print(message)             # Hello, Alice!\n\n  greet("Bob")               # return value discarded - valid but wasteful\n  result = greet("Carol")    # result holds the return value\n\nFunctions without return (return None implicitly):\n  def print_header(title):\n      print("=" * 40)\n      print(title.center(40))\n      print("=" * 40)\n      # No return → implicitly returns None\n\n  val = print_header("Report")   # val is None\n\nMultiple return values (actually returns a tuple):\n  def min_max(numbers):\n      return min(numbers), max(numbers)   # returns tuple (min, max)\n\n  lo, hi = min_max([3, 1, 7, 2, 9])      # tuple unpacking\n  print(lo, hi)    # 1  9\n\nEarly return:\n  def find_first(items, target):\n      for i, item in enumerate(items):\n          if item == target:\n              return i     # exits immediately when found\n      return -1            # only reached if target not found',
    bullets: [
      '📐 def keyword + name + (params): + indented body - Python\'s function structure',
      '↩️  return sends a value back; a function without return implicitly returns None',
      '🎯 Early return: exit as soon as the answer is known - don\'t run unnecessary code',
      '📦 "return a, b" returns a tuple - unpack with "lo, hi = func()"',
    ],
    tip: 'Python functions are first-class objects - they can be stored in variables, passed as arguments, and returned from other functions, just like integers or strings. This is the foundation of higher-order functions and functional programming. "def greet(name): ..." creates a function object and binds it to the name "greet" - exactly like "x = 5" binds the integer 5 to "x".',
  },
  {
    type: 'theory',
    title: 'Parameters vs Arguments - Every Detail 🎯',
    text: 'Parameters are the variable names in the function definition. Arguments are the actual values passed in the function call. Python has a rich system for passing arguments.\n\n1. POSITIONAL arguments - matched by position:\n  def power(base, exponent):\n      return base ** exponent\n  power(2, 10)    # base=2, exponent=10 → 1024\n  power(10, 2)    # base=10, exponent=2 → 100  (order matters!)\n\n2. KEYWORD arguments - matched by name:\n  power(exponent=10, base=2)   # same as power(2,10) - order doesn\'t matter\n  power(2, exponent=10)        # mix: first positional, then keyword\n\n3. DEFAULT parameter values:\n  def greet(name, greeting="Hello"):\n      return f"{greeting}, {name}!"\n  greet("Alice")             # "Hello, Alice!" - uses default\n  greet("Bob", "Hi")         # "Hi, Bob!" - overrides default\n  greet("Carol", greeting="Hey")  # "Hey, Carol!"\n\n  # MUTABLE default argument - the classic Python gotcha!\n  def add_item(item, lst=[]):   # BAD - list is shared across all calls!\n      lst.append(item)\n      return lst\n  add_item(1)   # [1]\n  add_item(2)   # [1, 2]  ← NOT [2]! Same list object reused!\n\n  # CORRECT pattern:\n  def add_item(item, lst=None):  # None is immutable - safe default\n      if lst is None: lst = []   # create fresh list each call\n      lst.append(item)\n      return lst',
    bullets: [
      '🔢 Positional args: order is everything - power(2,10) ≠ power(10,2)',
      '🏷️  Keyword args: order doesn\'t matter - power(exponent=10, base=2) is explicit',
      '⚠️  Mutable default arguments (def f(x, lst=[])) are evaluated ONCE at definition time',
      '✅ Safe default for mutable: use None as default, create fresh object inside',
    ],
    tip: 'The mutable default argument bug is one of the most notorious Python gotchas. Default values are evaluated ONCE when the function is defined - not each time it is called. So def f(lst=[]) creates one list object that is shared across every call that uses the default. The idiomatic fix is always def f(lst=None): if lst is None: lst = []. This creates a fresh list on every call.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The safe pattern for a mutable default argument is to use __________ as the default value, then create the actual mutable object inside the function body.',
    codeParts: ['# WRONG - one list shared across all calls:\ndef append_to(item, lst=[]):\n    lst.append(item)\n    return lst\n\n# CORRECT - fresh list on every call:\ndef append_to(item, lst=', '):\n    if lst is None:\n        lst = []\n    lst.append(item)\n    return lst'],
    answer: 'None',
    tiles: ['None', '[]', '{}', '0'],
  },
  {
    type: 'theory',
    title: '*args and **kwargs - Variadic Functions 🌊',
    text: 'Sometimes you don\'t know in advance how many arguments a function will receive. *args and **kwargs handle this.\n\n*args - collect extra positional arguments into a tuple:\n  def add_all(*numbers):     # *numbers collects all positional args\n      return sum(numbers)    # numbers is a tuple\n\n  add_all(1, 2, 3)           # → 6\n  add_all(1, 2, 3, 4, 5)    # → 15\n  add_all()                  # → 0\n\n  def log(level, *messages): # required arg first, then variadic\n      for msg in messages:\n          print(f"[{level}] {msg}")\n  log("ERROR", "File not found", "Check path")  # level="ERROR", messages=("File not found","Check path")\n\n**kwargs - collect extra keyword arguments into a dict:\n  def create_user(**info):   # **info collects all keyword args\n      return info            # info is a dict\n\n  create_user(name="Alice", age=30, role="admin")\n  # Returns: {"name": "Alice", "age": 30, "role": "admin"}\n\nCombined - full parameter order:\n  def full(pos1, pos2, *args, kw_only, **kwargs):\n      pass\n  # Order must be: positional → *args → keyword-only → **kwargs\n\nUnpacking with * and ** in calls:\n  nums = [1, 2, 3]\n  add_all(*nums)             # same as add_all(1, 2, 3) - unpacks list\n  d = {"name": "Alice", "age": 30}\n  create_user(**d)           # same as create_user(name="Alice", age=30)',
    bullets: [
      '📦 *args: collects extra positional args as a TUPLE (immutable, ordered)',
      '📖 **kwargs: collects extra keyword args as a DICT (name→value pairs)',
      '🔢 Parameter order: positional → *args → keyword-only → **kwargs',
      '🔄 *list unpacks a list into positional args; **dict unpacks into keyword args',
    ],
    tip: 'The * and ** operators serve double duty: in function definitions they COLLECT arguments (*args gathers into tuple, **kwargs gathers into dict). In function calls they UNPACK: *my_list spreads a list as positional args, **my_dict spreads a dict as keyword args. This unpacking is extremely powerful - func(*a, *b) concatenates two lists as arguments without creating a new list.',
  },
  {
    type: 'theory',
    title: 'Scope - LEGB Rule and Variable Lifetime 🔭',
    text: 'Scope determines where a variable is visible and accessible. Python uses the LEGB rule to resolve names.\n\nLEGB - the lookup order:\n  L - Local: variables defined inside the current function\n  E - Enclosing: variables in enclosing (outer) functions (for closures)\n  G - Global: variables at the module (top) level\n  B - Built-in: Python\'s built-in names (print, len, range, etc.)\n\nPython searches L → E → G → B and uses the first match it finds.\n\nLocal scope:\n  x = 10          # global x\n  def f():\n      x = 99      # local x - a DIFFERENT variable, shadows global x\n      print(x)    # 99\n  f()\n  print(x)        # 10 - global x unchanged\n\nglobal keyword - explicitly access the global:\n  count = 0\n  def increment():\n      global count    # without this: UnboundLocalError!\n      count += 1\n  increment()\n  print(count)    # 1\n\nnonlocal keyword - access enclosing scope (closures):\n  def make_counter():\n      count = 0\n      def counter():\n          nonlocal count  # refers to make_counter\'s count\n          count += 1\n          return count\n      return counter\n\n  c = make_counter()\n  c()   # 1\n  c()   # 2\n  c()   # 3\n\nBest practice: avoid global/nonlocal whenever possible. Pass values as arguments and return results instead. Global state makes code hard to test and reason about.',
    bullets: [
      '🔍 LEGB: Python looks Local → Enclosing → Global → Built-in for each name',
      '⚠️  Assigning inside a function creates a LOCAL variable - not modifying the global',
      '🌍 global keyword: explicitly reach the module-level variable from inside a function',
      '🔗 nonlocal: reach the enclosing function\'s variable (used in closures)',
    ],
    tip: 'The most common scope bug: def f(): x += 1 where x is a global. Python sees the assignment "x = ..." and decides x is local for the entire function. Then when it tries to read x (for += 1), x hasn\'t been assigned yet locally → UnboundLocalError. The confusion: x IS defined globally, but Python decided it\'s local because of the assignment. Fix: global x, or pass x as a parameter and return the new value.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Python\'s name resolution follows the LEGB rule. The four scopes in lookup order are: Local, Enclosing, __________, and Built-in.',
    codeParts: ['# LEGB Rule demonstration\nx = "global"          # G - Global scope\n\ndef outer():\n    x = "enclosing"   # E - Enclosing scope\n    def inner():\n        x = "local"   # L - Local scope\n        print(x)      # "local" - L found first\n    inner()\n    print(x)          # "enclosing" - L not in outer, uses E\n\nouter()\nprint(x)              # "', '" - uses G scope'],
    answer: 'Global',
    tiles: ['Global', 'Module', 'External', 'Outer'],
  },
  {
    type: 'theory',
    title: 'Closures - Functions That Remember 🔐',
    text: 'A closure is a function that "closes over" variables from its enclosing scope - it remembers the environment in which it was created, even after that environment no longer exists.\n\nHow closures work:\n  def make_multiplier(factor):\n      def multiply(x):\n          return x * factor    # closes over "factor" from make_multiplier\n      return multiply          # returns the inner function\n\n  double = make_multiplier(2)  # factor=2 is captured\n  triple = make_multiplier(3)  # factor=3 is captured\n\n  double(5)    # 10 - factor is still 2, long after make_multiplier returned\n  triple(5)    # 15\n\nInspecting a closure:\n  double.__closure__           # (<cell at 0x...>,) - tuple of cell objects\n  double.__closure__[0].cell_contents  # 2 - the captured value\n\nReal-world closure uses:\n  # 1. Memoization / caching:\n  def make_cached(func):\n      cache = {}\n      def cached(*args):\n          if args not in cache:\n              cache[args] = func(*args)\n          return cache[args]\n      return cached\n\n  # 2. Partial application:\n  def make_adder(n):\n      return lambda x: x + n\n  add5 = make_adder(5)\n  add5(10)    # 15\n\n  # 3. Event handlers with state:\n  def make_button_handler(button_id):\n      def handler(event):\n          print(f"Button {button_id} clicked")\n      return handler',
    bullets: [
      '🔐 A closure captures variables (cells), not their values at a specific time',
      '📦 __closure__ attribute holds the captured cell objects',
      '🔄 Each call to the outer function creates a new closure with fresh captured vars',
      '🏭 Closures power decorators, factory functions, and callback patterns',
    ],
    tip: 'The distinction "closures capture variables, not values" explains the late-binding bug: closures in a list comprehension like [lambda: i for i in range(5)] all capture the SAME variable i (not the value of i at creation time). When called after the loop, i is 4 for all of them. The fix [lambda x=i: x for i in range(5)] uses a default argument to capture the VALUE at creation time - a completely different mechanism.',
  },
  {
    type: 'theory',
    title: 'Lambda Functions - Anonymous One-Liners ⚡',
    text: 'A lambda is an anonymous function defined with a single expression. It is syntactic sugar for a simple def - use it when a full function definition would be disproportionately verbose.\n\nSyntax:\n  lambda parameters: expression\n\nExamples:\n  square   = lambda x: x**2\n  add      = lambda x, y: x + y\n  identity = lambda x: x\n  always42 = lambda: 42      # no parameters\n\nWhere lambdas shine - passing functions as arguments:\n  # sorted() with custom key:\n  people = [("Alice",30), ("Bob",25), ("Carol",35)]\n  sorted(people, key=lambda p: p[1])   # sort by age\n  # [("Bob",25),("Alice",30),("Carol",35)]\n\n  sorted(words, key=lambda w: w.lower())  # case-insensitive sort\n  sorted(words, key=lambda w: len(w))     # sort by length\n\n  # min/max with key:\n  tallest = max(people, key=lambda p: p[2])  # third element = height\n\n  # filter/map:\n  evens = list(filter(lambda x: x%2==0, range(10)))\n  doubled = list(map(lambda x: x*2, range(5)))\n\nWhen NOT to use lambda:\n  # Don\'t assign to a variable (PEP 8 violation):\n  f = lambda x: x**2   # worse than def f(x): return x**2\n\n  # Don\'t use for complex logic - use def:\n  # lambda x: x if x>0 else (x*-1 if x<0 else 0)  ← unreadable',
    bullets: [
      '⚡ lambda: one-liners only - no statements (if, for, while), only expressions',
      '🔑 Best use: as key= argument in sorted(), min(), max(), groupby()',
      '🚫 Don\'t assign lambda to variable names - use def instead (PEP 8 says so)',
      '🔄 lambda x, y: x + y is 100% equivalent to a named def - same performance',
    ],
    tip: 'PEP 8, Python\'s style guide, explicitly says: "Always use a def statement instead of an assignment statement that binds a lambda expression directly to an identifier." The reason: a named def gives a proper name to the function (visible in tracebacks and debuggers), while f = lambda x: ... appears as <lambda> in stack traces. Use lambda only when you need to pass a function inline without naming it.',
  },
  {
    type: 'theory',
    title: 'Higher-Order Functions - Functions as Values 🏗️',
    text: 'A higher-order function is a function that takes other functions as arguments, returns a function, or both. This is possible because Python functions are first-class objects.\n\nBuilt-in higher-order functions:\n  map(func, iterable)     → apply func to every element (lazy)\n  filter(func, iterable)  → keep elements where func returns True (lazy)\n  sorted(iterable, key=func)  → sort using func to produce comparison key\n\nWriting your own:\n  def apply_twice(func, x):\n      return func(func(x))\n\n  apply_twice(lambda x: x+1, 5)    # 7   (5+1+1)\n  apply_twice(lambda x: x*2, 3)    # 12  (3*2*2)\n\nFunction factories (return a function):\n  def make_validator(min_val, max_val):\n      def validate(x):\n          return min_val <= x <= max_val\n      return validate\n\n  is_percentage = make_validator(0, 100)\n  is_percentage(75)    # True\n  is_percentage(150)   # False\n\nDecorators are higher-order functions:\n  def timer(func):              # takes a function\n      import time\n      def wrapper(*args, **kwargs):\n          start = time.time()\n          result = func(*args, **kwargs)  # calls the original\n          elapsed = time.time() - start\n          print(f"{func.__name__} took {elapsed:.4f}s")\n          return result\n      return wrapper            # returns a function\n\n  @timer\n  def slow_func(): time.sleep(0.1)\n  # @timer is syntactic sugar for: slow_func = timer(slow_func)',
    bullets: [
      '🎯 First-class functions: functions can be stored, passed, and returned like any value',
      '🔄 map()/filter() are the canonical higher-order functions in Python',
      '🏭 Function factories: functions that configure and return specialized functions',
      '🎀 Decorators are higher-order functions - @decorator is just syntactic sugar',
    ],
    tip: 'Higher-order functions enable one of the most powerful patterns in programming: separating WHAT to do from HOW to iterate. sorted(data, key=func) separates "how to sort" (the algorithm) from "what to compare" (your key function). map(func, data) separates "what to do to each element" from "how to iterate." This separation makes code dramatically more reusable and testable.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The @decorator syntax is shorthand for reassigning the function. Writing @timer above def slow_func() is exactly equivalent to writing slow_func = __________(slow_func) after the definition.',
    codeParts: ['# These two are 100% equivalent:\n\n# Version 1 - using @ syntax:\n@timer\ndef slow_func():\n    time.sleep(0.1)\n\n# Version 2 - explicit reassignment:\ndef slow_func():\n    time.sleep(0.1)\nslow_func = ', '(slow_func)\n\n# Both result in slow_func being the wrapped version'],
    answer: 'timer',
    tiles: ['timer', 'wrapper', 'decorator', 'apply'],
  },
  {
    type: 'theory',
    title: 'Decorators - The Full Picture 🎀',
    text: 'Decorators are one of Python\'s most powerful features. They wrap a function to extend its behavior without modifying its source code.\n\nDecorator that preserves metadata with functools.wraps:\n  from functools import wraps\n  def my_decorator(func):\n      @wraps(func)      # preserves __name__, __doc__, etc.\n      def wrapper(*args, **kwargs):\n          print(f"Calling {func.__name__}")\n          result = func(*args, **kwargs)\n          print(f"Done")\n          return result\n      return wrapper\n\nDecorator with arguments (factory pattern):\n  def repeat(n):           # outer: takes the argument\n      def decorator(func): # middle: takes the function\n          @wraps(func)\n          def wrapper(*args, **kwargs):\n              for _ in range(n):   # inner: calls func n times\n                  result = func(*args, **kwargs)\n              return result\n          return wrapper\n      return decorator\n\n  @repeat(3)\n  def say_hi(): print("Hi!")\n  say_hi()   # prints "Hi!" three times\n\nCommon real-world decorators:\n  @property         - turn method into computed attribute\n  @staticmethod     - method that doesn\'t receive self\n  @classmethod      - method that receives the class as cls\n  @functools.lru_cache(maxsize=128)  - memoize with LRU cache\n  @functools.cache  - unbounded memoization (Python 3.9+)\n  @abstractmethod   - mark method as required in subclasses\n  @dataclass        - auto-generate __init__, __repr__, __eq__\n\nStacking decorators:\n  @decorator_a\n  @decorator_b\n  def func(): ...\n  # Equivalent to: func = decorator_a(decorator_b(func))\n  # Bottom decorator wraps first, then top decorator wraps that',
    bullets: [
      '🎀 @wraps(func): always use it to preserve __name__, __doc__, __annotations__',
      '🔢 Decorator with args needs THREE levels: outer(arg) → decorator(func) → wrapper()',
      '📚 @property, @staticmethod, @classmethod are built-in decorators used constantly',
      '⚡ @functools.cache turns a recursive function into a memoized O(n) algorithm',
    ],
    tip: 'functools.lru_cache (or functools.cache in Python 3.9+) is one of the most practical decorators in Python. Adding @functools.cache to a recursive Fibonacci function transforms it from O(2ⁿ) exponential time to O(n) linear time - without changing a single line of the recursive logic. It automatically caches every (args) → result mapping and returns the cached value on repeated calls.',
  },
  {
    type: 'theory',
    title: 'Recursion - Functions That Call Themselves 🌀',
    text: 'Recursion is when a function calls itself. It is a powerful technique for problems that have self-similar structure - where the solution to the whole is built from solutions to smaller versions of the same problem.\n\nThree required parts of every recursive function:\n  1. BASE CASE - the simplest input where you return directly (no more recursion)\n  2. RECURSIVE CASE - reduce the problem and call self with smaller input\n  3. PROGRESS - each recursive call MUST move closer to the base case\n\nClassic example - factorial:\n  def factorial(n):               # n! = n × (n-1) × ... × 2 × 1\n      if n <= 1: return 1         # BASE CASE: 0! = 1! = 1\n      return n * factorial(n-1)   # RECURSIVE: n! = n × (n-1)!\n\n  factorial(5)\n  → 5 * factorial(4)\n  → 5 * 4 * factorial(3)\n  → 5 * 4 * 3 * factorial(2)\n  → 5 * 4 * 3 * 2 * factorial(1)\n  → 5 * 4 * 3 * 2 * 1 = 120\n\nThe call stack:\nEach recursive call adds a stack frame. Python\'s default recursion limit is 1000 (sys.getrecursionlimit()). Exceeding it raises RecursionError.\n\nTree traversal (recursion\'s natural domain):\n  def sum_tree(node):\n      if node is None: return 0   # base case: empty node\n      return node.val + sum_tree(node.left) + sum_tree(node.right)\n\nWhen recursion is natural vs when to avoid:\n  ✅ Natural: trees, graphs, divide-and-conquer, nested structures\n  ❌ Avoid: when a simple loop suffices (factorial - iterative is better)\n  ❌ Avoid: deep recursion (> ~900 levels) - Python has no tail call optimization',
    bullets: [
      '🌀 Every recursive function needs a base case - without it: infinite recursion',
      '📚 Python call stack limit: 1000 by default - RecursionError if exceeded',
      '🌳 Recursion is natural for trees, graphs, and divide-and-conquer algorithms',
      '⚡ For flat problems (factorial, sum): iteration is faster (no stack overhead)',
    ],
    tip: 'Python does NOT have tail call optimization (TCO). In languages with TCO (Scheme, Haskell, Elixir), a tail-recursive function is compiled into a loop - no stack growth. Python deliberately omits TCO (Guido said "I don\'t want to disguise recursion as iteration"). So in Python, deep recursion WILL blow the stack. For production code, prefer iteration for linear problems and reserve recursion for tree/graph structures.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Every recursive function requires a __________ case - the simplest input where the function returns directly without making another recursive call, stopping the infinite chain.',
    codeParts: ['def fibonacci(n):\n    # __________ case - stop recursion here:\n    if n <= 1:\n        return n\n    # Recursive case - move toward ', ' case:\n    return fibonacci(n - 1) + fibonacci(n - 2)\n\nprint(fibonacci(10))  # 55'],
    answer: 'base',
    tiles: ['base', 'stop', 'exit', 'return'],
  },
  {
    type: 'theory',
    title: 'docstrings - Documenting Functions Professionally 📖',
    text: 'A docstring is the first string literal inside a function body. It documents what the function does, its parameters, return value, and any exceptions. Python stores it in the function\'s __doc__ attribute and tools like help(), pydoc, and Sphinx read it automatically.\n\nOne-line docstring (simple functions):\n  def square(x):\n      """Return x raised to the power of 2.\"\"\"\n      return x ** 2\n\nMulti-line docstring - Google style (most common):\n  def divide(numerator, denominator):\n      """Divide numerator by denominator.\n\n      Args:\n          numerator (float): The dividend.\n          denominator (float): The divisor, must be non-zero.\n\n      Returns:\n          float: The quotient of numerator / denominator.\n\n      Raises:\n          ValueError: If denominator is zero.\n\n      Example:\n          >>> divide(10, 2)\n          5.0\n      \"\"\"\n      if denominator == 0:\n          raise ValueError("denominator must not be zero")\n      return numerator / denominator\n\nOther docstring styles:\n  NumPy style - popular in data science (Parameters / Returns sections)\n  reStructuredText (reST) - used by Sphinx documentation generator\n  Epytext - used by Epydoc\n\nAccessing docstrings:\n  help(divide)          # pretty-printed in terminal\n  print(divide.__doc__) # raw string',
    bullets: [
      '📖 Docstring = first string in function body; stored in func.__doc__',
      '🔍 help(func) renders the docstring in the terminal - your users read this',
      '📐 Google, NumPy, and reST are the three main docstring formats',
      '🧪 Doctest: >>> examples in docstrings can be run as tests with doctest module',
    ],
    tip: 'Type hints (annotations) and docstrings work together to fully document a function. def divide(numerator: float, denominator: float) -> float: combines machine-readable type information (IDEs use this for autocompletion and type checking) with human-readable documentation (the docstring explains WHY and edge cases). Together they are more powerful than either alone.',
  },
  {
    type: 'theory',
    title: 'Type Hints and Annotations - Typed Python 🔤',
    text: 'Type hints (PEP 484, Python 3.5+) let you annotate parameter types and return types. Python does NOT enforce them at runtime - they are documentation + tooling support.\n\nBasic syntax:\n  def add(x: int, y: int) -> int:\n      return x + y\n\n  def greet(name: str) -> str:\n      return f"Hello, {name}"\n\n  def nothing() -> None:\n      print("done")\n\nComplex types - from typing module:\n  from typing import List, Dict, Tuple, Optional, Union, Callable\n\n  def process(items: List[int]) -> Dict[str, int]:\n      pass\n\n  def find(items: List[str], target: str) -> Optional[int]:\n      # Optional[int] means "int or None"\n      pass\n\n  def apply(func: Callable[[int], int], val: int) -> int:\n      return func(val)\n\nPython 3.9+ - use built-ins directly (no typing import):\n  def f(items: list[int]) -> dict[str, int]: pass\n  def g(x: int | None) -> str: pass    # | syntax (3.10+)\n\nRuntime vs static checking:\n  add("a", "b")  # runs fine - Python ignores type hints at runtime\n  # But mypy, pyright, or Pylance will flag this as a type error\n\nIntrospecting annotations:\n  add.__annotations__  # {"x": int, "y": int, "return": int}',
    bullets: [
      '💡 Type hints are documentation - Python does NOT enforce them at runtime',
      '🔧 mypy / pyright / Pylance: static type checkers that read annotations',
      '📦 Python 3.9+: list[int], dict[str, int] - no typing import needed',
      '❓ Optional[X] is Union[X, None] - marks parameters that can be None',
    ],
    tip: 'Type hints pay off most in large codebases and team projects. When you see def process(data: DataFrame, config: Config) -> Result:, you know exactly what goes in and what comes out without reading the body. IDEs use annotations for autocomplete and catch many errors before you run the code. Starting a project with type hints from the beginning is far easier than adding them later.',
  },
  {
    type: 'theory',
    title: 'Modularity - Splitting Code Across Files 📁',
    text: 'Modularity is the practice of dividing a program into separate, self-contained modules - each responsible for one aspect of the system. In Python, a module is simply a .py file.\n\nWhy modularity matters:\n  🔍 Findability - know exactly which file contains which logic\n  🔧 Maintainability - change one module without touching others\n  🔬 Testability - test each module independently\n  🔄 Reusability - import a module in multiple projects\n  👥 Collaboration - different team members own different modules\n\nCreating a module:\n  # math_utils.py\n  PI = 3.14159\n\n  def circle_area(radius):\n      return PI * radius ** 2\n\n  def hypotenuse(a, b):\n      return (a**2 + b**2) ** 0.5\n\nImporting a module:\n  import math_utils                          # import the whole module\n  area = math_utils.circle_area(5)           # access via dot notation\n\n  from math_utils import circle_area         # import one function\n  area = circle_area(5)\n\n  from math_utils import circle_area as ca  # alias\n  area = ca(5)\n\n  from math_utils import *  # import everything (avoid - pollutes namespace)\n\nThe __name__ == "__main__" guard:\n  # In math_utils.py:\n  if __name__ == "__main__":  # True only when run directly, not when imported\n      print(circle_area(5))   # test code runs only when script is executed\n  # When imported, __name__ == "math_utils" → guard block is skipped',
    bullets: [
      '📄 A Python module = a .py file; package = a directory with __init__.py',
      '🛡️  if __name__ == "__main__": guards test code from running on import',
      '🚫 Avoid "from module import *" - pollutes your namespace with unknown names',
      '📦 import math_utils; math_utils.circle_area(5) - explicit is better than implicit',
    ],
    tip: '"from module import *" is almost always a mistake in production code. You don\'t know what names you\'re importing (unless the module defines __all__), you risk silently overwriting your own names, and readers can\'t tell where names come from. The one acceptable use: interactive Python shells (REPL) for convenience. In files: always explicit imports.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ == "__main__" guard prevents test/script code from running when a module is imported, because Python sets __name__ to the module\'s filename when it is imported.',
    codeParts: ['# utils.py\ndef add(a, b):\n    return a + b\n\n# This block only runs when utils.py is executed directly:\nif ', ' == "__main__":\n    # Test the function when running the script\n    print(add(2, 3))   # 5\n    print(add(10, 20)) # 30\n# When imported: __name__ == "utils", so this block is skipped'],
    answer: '__name__',
    tiles: ['__name__', '__main__', '__file__', '__module__'],
  },
  {
    type: 'theory',
    title: 'Packages - Organizing Modules into Directories 📦',
    text: 'A package is a directory of Python modules with a special __init__.py file that marks it as a package. Packages let you organize large projects into a hierarchy of namespaces.\n\nPackage structure:\n  my_project/\n  ├── main.py\n  └── utils/\n      ├── __init__.py      # makes "utils" a package\n      ├── math_utils.py\n      ├── string_utils.py\n      └── io/              # sub-package\n          ├── __init__.py\n          └── file_utils.py\n\nImporting from packages:\n  from utils.math_utils import circle_area\n  from utils.string_utils import slugify\n  from utils.io.file_utils import read_csv\n\nWhat __init__.py does:\n  # utils/__init__.py\n  # 1. Can be empty (just marks directory as package)\n  # 2. Can re-export for cleaner API:\n  from .math_utils import circle_area, hypotenuse\n  from .string_utils import slugify\n  # Now users can: from utils import circle_area (shorter!)\n\nRelative imports (within a package):\n  # In utils/string_utils.py:\n  from .math_utils import PI     # . = same package\n  from ..main import config      # .. = parent package\n\nPython 3.3+ namespace packages (no __init__.py needed):\n  In modern Python, __init__.py is optional.\n  But explicit __init__.py is still recommended for:\n  • Controlling what gets re-exported\n  • Package initialization code\n  • Compatibility with older tools',
    bullets: [
      '📁 Package = directory + __init__.py; sub-package = nested directory',
      '🔄 __init__.py re-exports: from .module import func - creates cleaner public API',
      '🔗 Relative imports: . means same package, .. means parent package',
      '🏗️  Real-world projects: src/packagename/ layout is the modern standard',
    ],
    tip: 'The __init__.py file controls what a package "looks like" to the outside world. A well-designed __init__.py imports and re-exports the public API so users write from mypackage import MyClass instead of from mypackage.submodule.deep.nested import MyClass. The __all__ variable further controls what gets exported with "from package import *". Together they create a clean, stable public interface.',
  },
  {
    type: 'theory',
    title: 'Pure Functions and Side Effects - Functional Thinking 🧪',
    text: 'A pure function always produces the same output for the same input and has no side effects. Understanding this distinction is crucial for writing testable, predictable code.\n\nPure function - same input → same output, no side effects:\n  def add(x, y):           # pure: depends only on inputs\n      return x + y         # no global state, no I/O, no mutations\n\n  def double_all(lst):     # pure: creates new list, doesn\'t modify input\n      return [x*2 for x in lst]\n\nImpure function - has side effects:\n  total = 0\n  def add_to_total(x):     # impure: modifies external state\n      global total\n      total += x\n      return total          # output depends on call history!\n\n  def log_and_add(x, y):  # impure: I/O is a side effect\n      print(f"Adding {x} + {y}")   # side effect: writes to stdout\n      return x + y\n\n  def sort_in_place(lst):  # impure: mutates argument\n      lst.sort()           # modifies the caller\'s list!\n      return lst\n\nSide effects include:\n  • Modifying a global variable\n  • Mutating a function argument\n  • Writing to a file, database, or network\n  • Printing to the screen\n  • Generating a random number\n  • Getting the current time\n\nWhy pure functions matter:\n  • Easily unit tested - no setup/teardown needed\n  • Safe to call multiple times - no surprising state changes\n  • Can be memoized - same input → same output means cacheable\n  • Easy to reason about - the function IS its input→output mapping',
    bullets: [
      '🧪 Pure functions are trivially testable: assert add(2,3) == 5 - done',
      '🔄 Immutability: return new data instead of mutating inputs (lst[:] vs lst.sort())',
      '⚡ Pure functions can be parallelized safely - no shared state to protect',
      '🚫 Not all side effects are bad - I/O is necessary; just isolate it',
    ],
    tip: 'The best architectural pattern: push all pure logic toward the center of your program, and push all I/O and side effects to the edges (the "functional core, imperative shell" pattern). Your core business logic (calculations, transformations, validations) should all be pure functions. Only the "shell" - reading from files, writing to databases, sending network requests - should have side effects. This makes 90% of your code trivially testable.',
  },
  {
    type: 'theory',
    title: 'Designing Good Functions - Principles and Patterns 🏆',
    text: 'Writing working functions is the beginning. Writing GOOD functions requires principled design.\n\n1. Single Responsibility Principle (SRP):\n  # BAD: does too many things\n  def process_order(order):\n      validate_payment(order)    # validation\n      apply_discount(order)      # business logic\n      save_to_db(order)          # persistence\n      send_confirmation(order)   # notification\n\n  # GOOD: each function does one thing\n  validated = validate_order(order)\n  discounted = apply_discount(validated)\n  save_order(discounted)\n  notify_customer(discounted)\n\n2. Command-Query Separation (CQS):\n  # Query: returns data, no side effects\n  def get_user(user_id): return db.find(user_id)\n  # Command: side effects, returns None\n  def delete_user(user_id): db.delete(user_id)\n  # Never mix! (pop() violates CQS - bad design)\n\n3. Ideal function length - "fits on one screen":\n  • 5–20 lines is the sweet spot for most functions\n  • If it needs more than one level of abstraction, split it\n\n4. Descriptive names:\n  # BAD: what does this do?\n  def f(x, y): return x * y + z\n  # GOOD: self-documenting\n  def calculate_total_price(unit_price, quantity): ...\n\n5. Fail fast / guard clauses:\n  def process(data):\n      if data is None: raise ValueError("data required")\n      if not data: return []   # early exit for empty\n      # happy path - no nesting\n      return [transform(x) for x in data]',
    bullets: [
      '🎯 SRP: one function, one responsibility, one reason to change',
      '🔀 CQS: commands (do things) should be separate from queries (return things)',
      '📏 Sweet spot: 5–20 lines - long enough to be useful, short enough to be clear',
      '🛡️  Guard clauses: handle edge cases early, keep happy path at top level',
    ],
    tip: 'The "newspaper test" for function naming: a good function name should let a reader understand what it does without reading the body - like a newspaper headline that summarizes the article. If the name requires reading the body to understand, it\'s probably doing too much (split it) or named poorly (rename it). calculate_monthly_interest_rate() passes; process() fails.',
  },
  {
    type: 'theory',
    title: 'functools - Essential Tools for Functions 🛠️',
    text: 'The functools module provides higher-order functions and tools for working with functions.\n\nfunctools.cache and lru_cache - memoization:\n  from functools import cache, lru_cache\n\n  @cache           # Python 3.9+ unbounded cache\n  def fib(n):\n      if n < 2: return n\n      return fib(n-1) + fib(n-2)\n  # Without cache: O(2ⁿ). With cache: O(n)!\n\n  @lru_cache(maxsize=128)   # bounded: evicts least-recently-used\n  def expensive(x): ...\n\nfunctools.partial - partial application:\n  from functools import partial\n  def power(base, exponent):\n      return base ** exponent\n\n  square = partial(power, exponent=2)\n  cube   = partial(power, exponent=3)\n  square(5)   # 25\n  cube(3)     # 27\n\n  # Useful for passing functions with pre-filled arguments:\n  from functools import partial\n  import os\n  join_data = partial(os.path.join, "/data")\n  join_data("users", "alice.csv")   # /data/users/alice.csv\n\nfunctools.reduce - fold left:\n  from functools import reduce\n  reduce(lambda acc, x: acc + x, [1,2,3,4,5])  # 15\n  reduce(lambda a,b: a*b, range(1,6))          # 120 (5!)\n\nfunctools.wraps - preserve metadata in decorators:\n  from functools import wraps\n  def log(func):\n      @wraps(func)    # copy __name__, __doc__, __annotations__\n      def wrapper(*a, **kw): return func(*a, **kw)\n      return wrapper',
    bullets: [
      '⚡ @functools.cache: one line converts O(2ⁿ) recursive fib → O(n) memoized',
      '🎯 functools.partial: pre-fill some arguments to create a specialized function',
      '🔢 lru_cache(maxsize=128): bounded cache - evicts old entries to save memory',
      '🎀 @wraps(func): essential in decorators - keeps the wrapped function\'s identity',
    ],
    tip: 'functools.partial is underused in Python. Any time you find yourself writing lambda x: some_func(x, fixed_arg=value) - that\'s a partial application waiting to happen. partial(some_func, fixed_arg=value) is cleaner, gives a better repr (shows the function and fixed args), and is slightly faster than a lambda. It\'s especially valuable when passing callbacks to higher-order functions.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'functools.__________ transforms an expensive recursive function into a memoized one by caching the result of every unique set of arguments, so each unique call is computed only once.',
    codeParts: ['from functools import ', '\n\n# Without cache: recomputes same subproblems exponentially\n# With cache: each unique (n,) computed exactly once → O(n)\n@', '\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(50))  # instant; without cache this would run ~10^10 operations'],
    answer: 'cache',
    tiles: ['cache', 'memoize', 'lru', 'store'],
  },
  {
    type: 'theory',
    title: 'Common Function Anti-Patterns to Avoid ❌',
    text: 'Knowing what NOT to do is as important as knowing best practices.\n\n1. God function - does everything:\n  def main():   # 500 lines - untestable, unreadable, unfixable\n      ... everything ...\n\n2. Boolean flag arguments (combinatorial explosion):\n  def process(data, is_strict, is_verbose, skip_validation):\n      # Every caller needs to know 3 internal details\n  # Better: split into separate functions\n\n3. Output arguments (mutation instead of return):\n  def fill_defaults(config):  # BAD: mutates the argument\n      config["timeout"] = 30\n  # Better:\n  def with_defaults(config):  # GOOD: returns new dict\n      return {**config, "timeout": 30}\n\n4. Functions with unpredictable return types:\n  def find_user(id):\n      if found: return user   # User object\n      return False            # BAD: returns False not None?\n  # Better: return None when not found, or raise an exception\n\n5. Long parameter lists (> 4 parameters):\n  def create(name,email,age,role,dept,manager,location,start):\n      pass\n  # Better: use a dataclass or dict:\n  @dataclass\n  class Employee:\n      name: str; email: str; age: int ...\n  def create(employee: Employee): pass\n\n6. Dead code and unnecessary complexity:\n  def get_name(user):\n      name = user.name\n      temp = name           # pointless intermediate\n      return temp\n  # Just: return user.name',
    bullets: [
      '🚫 Boolean flag args: "is_verbose=True" means the function does two things',
      '🚫 Output args: mutating a parameter makes callers harder to reason about',
      '🚫 Mixed return types: always return the same type (or None) - never False/User',
      '🚫 > 4 parameters: wrap in a config object/dataclass instead',
    ],
    tip: 'Boolean flag arguments are a strong signal that a function should be split. def render(fast=False) really means: there are two rendering modes that happen to share some code. A better design is two functions - render_fast() and render_quality() - that call a shared private helper. Each function has a clear name and callers don\'t need to pass a confusing flag.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding - you\'ve mastered Functions and Modularity end to end!\n\n✅ What are functions - DRY principle, why functions exist, function anatomy\n✅ Defining and calling functions - def syntax, return, multiple return values, early return\n✅ Parameters vs arguments - positional, keyword, default values, mutable default bug + fix\n✅ *args and **kwargs - variadic functions; * and ** in calls (unpacking)\n✅ Scope (LEGB) - Local, Enclosing, Global, Built-in; global keyword; nonlocal keyword\n✅ Closures - captured variables; __closure__; factory functions; event handlers\n✅ Lambda functions - syntax, where to use, PEP 8 on assignment, key= in sorted/max/min\n✅ Higher-order functions - first-class functions; map/filter/sorted; function factories\n✅ Decorators - @wraps; decorator with arguments; @property, @staticmethod, @classmethod, @cache\n✅ Recursion - base case, recursive case, progress; call stack; recursion limit; when to use\n✅ docstrings - one-line, Google/NumPy/reST style; __doc__; help(); doctests\n✅ Type hints - PEP 484; basic annotations; Optional, Union, Callable; mypy/pyright\n✅ Modularity - modules (.py files); import styles; __name__ == "__main__" guard\n✅ Packages - directory + __init__.py; re-exporting; relative imports; __all__\n✅ Pure functions - same input → same output; side effects; functional core, imperative shell\n✅ Function design - SRP, CQS, descriptive names, guard clauses, ideal length\n✅ functools - cache/lru_cache memoization; partial application; reduce; wraps\n✅ Anti-patterns - god functions, boolean flags, output args, mixed return types, long param lists',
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

export default function CSFunctionsModularityLessonPage() {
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
