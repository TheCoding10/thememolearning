import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Are Errors? The Three Categories 🚨',
    text: 'Every programmer encounters errors constantly - they are not a sign of failure, they are part of the process. Understanding the three categories of errors is the first step to fixing them fast.\n\n1. SYNTAX ERRORS - code that violates language grammar rules:\n  The interpreter/compiler can\'t even parse the code. Detected before execution.\n  Examples:\n    if x > 5    # missing colon → SyntaxError: expected \':\'\n    def f(x     # unclosed paren → SyntaxError\n    x = (1 + 2  # unclosed paren\n    pritn("hi") # this is NOT a syntax error - it\'s a NameError at runtime\n\n2. RUNTIME ERRORS (Exceptions) - valid syntax that fails during execution:\n  Code parses fine but crashes when it runs. The exact line and moment depends on what data arrives.\n  Examples:\n    1 / 0                    # ZeroDivisionError\n    int("hello")             # ValueError\n    my_list[100]             # IndexError (list too short)\n    None.upper()             # AttributeError (NoneType has no upper)\n    open("missing.txt")      # FileNotFoundError\n\n3. LOGIC ERRORS - code runs but produces wrong results:\n  The most dangerous type - no crash, no error message. The program gives a wrong answer silently.\n  Examples:\n    def average(lst):         # looks right, works on many inputs\n        return sum(lst) / len(lst) + 1  # off-by-one bug hidden in formula\n    average([2, 4, 6])  # returns 5.0 instead of 4.0 - wrong, no crash',
    bullets: [
      '🚨 Syntax errors: detected before running - fix before you can execute at all',
      '💥 Runtime errors: crash during execution with a traceback - line number shown',
      '🐛 Logic errors: worst kind - silent wrong answers, no traceback to guide you',
      '📊 In practice: syntax errors are trivial, runtime errors are common, logic errors are hard',
    ],
    tip: 'Logic errors are the hardest because they require you to know what the correct answer SHOULD be. This is why tests are so valuable - they encode your expectations ("average([2,4,6]) should return 4.0") so you automatically catch logic errors the moment they appear. Without tests, logic errors can live in production code for months before a user notices.',
  },
  {
    type: 'theory',
    title: 'Python\'s Exception Hierarchy - Every Built-in Exception 🗂️',
    text: 'Python organizes all exceptions into a class hierarchy. Every exception is an instance of BaseException or a subclass. Understanding this tree helps you catch the right exceptions.\n\nTop of the hierarchy:\n  BaseException\n  ├── SystemExit          # sys.exit() - program should exit\n  ├── KeyboardInterrupt   # Ctrl+C pressed\n  ├── GeneratorExit       # generator.close() called\n  └── Exception           # all "normal" exceptions inherit from here\n      ├── ArithmeticError\n      │   ├── ZeroDivisionError   # 1/0 or 1//0 or 1%0\n      │   ├── OverflowError       # result too large for float\n      │   └── FloatingPointError  # floating-point operation failed\n      ├── LookupError\n      │   ├── IndexError    # list[999] - index out of range\n      │   └── KeyError      # dict["missing"] - key not present\n      ├── ValueError        # right type, wrong value: int("abc")\n      ├── TypeError         # wrong type: "a" + 1\n      ├── AttributeError    # obj.missing_attr\n      ├── NameError         # undefined variable name\n      │   └── UnboundLocalError  # local var used before assignment\n      ├── OSError (IOError)\n      │   ├── FileNotFoundError\n      │   ├── PermissionError\n      │   └── TimeoutError\n      ├── RuntimeError\n      │   └── RecursionError     # recursion limit exceeded\n      ├── StopIteration          # iterator exhausted\n      ├── ImportError\n      │   └── ModuleNotFoundError\n      ├── AssertionError         # assert statement failed\n      └── NotImplementedError    # abstract method not implemented',
    bullets: [
      '🌳 All normal exceptions inherit from Exception - catch Exception to handle any',
      '⛔ Never catch BaseException - it swallows SystemExit and KeyboardInterrupt',
      '🔍 LookupError is parent of IndexError and KeyError - catch both with one clause',
      '📁 OSError covers FileNotFoundError, PermissionError, TimeoutError, and more',
    ],
    tip: 'Always catch the most specific exception you can. Catching a broad exception like "except Exception" hides bugs - if you expected a KeyError but a TypeError occurs (due to a different bug), a broad catch silently swallows it and you lose the error signal. The rule: catch exactly what you expect and let unexpected exceptions propagate so you can see and fix them.',
  },
  {
    type: 'theory',
    title: 'try / except / else / finally - Complete Exception Handling 🛡️',
    text: 'Python\'s exception handling has four clauses. Most developers only use try/except - knowing all four makes your error handling significantly more robust.\n\nFull syntax:\n  try:\n      risky_code()         # code that might raise an exception\n  except SomeError as e:   # caught if SomeError (or subclass) is raised\n      handle_error(e)      # handle it\n  except (TypeError, ValueError) as e:  # catch multiple types\n      handle_type_or_value(e)\n  except Exception as e:   # catch anything else (broad - use carefully)\n      log_unexpected(e)\n  else:\n      success_code()       # runs ONLY if NO exception was raised in try\n  finally:\n      cleanup()            # ALWAYS runs - even if exception not caught\n\nThe else clause - underused and powerful:\n  try:\n      result = int(input("Enter a number: "))\n  except ValueError:\n      print("That\'s not a valid integer")\n  else:\n      print(f"You entered: {result}")  # only runs if no ValueError\n  # Much cleaner than putting this line in the try block\n  # (where other errors could accidentally trigger it)\n\nThe finally clause - guaranteed cleanup:\n  f = open("data.txt")\n  try:\n      data = f.read()\n      process(data)\n  except OSError as e:\n      print(f"Read failed: {e}")\n  finally:\n      f.close()   # ALWAYS runs: after success, after except, even after return!\n  # But: prefer context managers (with) over manual finally for resources',
    bullets: [
      '✅ else: runs only when NO exception occurred - separates success from error path',
      '🔒 finally: runs unconditionally - even if return or raise happens in try/except',
      '📦 except (TypeError, ValueError): catch multiple types in one clause',
      '🏷️  "as e": bind the exception to a variable - access e.args, str(e), type(e)',
    ],
    tip: 'The try/else pattern solves a subtle problem. If you put post-success code inside the try block, an exception it raises gets caught by your except clause - potentially hiding a new bug. Putting that code in else means: "this code runs only on success, and any exceptions from it propagate normally." This makes your try blocks smaller and your exception handling more precise.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ clause in a try/except block runs unconditionally - after both success and failure - making it perfect for cleanup like closing files or releasing resources.',
    codeParts: ['connection = open_db_connection()\ntry:\n    result = connection.query("SELECT * FROM users")\n    process(result)\nexcept DatabaseError as e:\n    log_error(e)\n', ':\n    connection.close()  # ALWAYS runs - success OR failure\n\n# The __________ clause guarantees cleanup even if:\n# - try succeeds normally\n# - except catches an error\n# - an uncaught exception propagates'],
    answer: 'finally',
    tiles: ['finally', 'else', 'always', 'cleanup'],
  },
  {
    type: 'theory',
    title: 'Raising Exceptions - Signaling Errors Yourself ⚠️',
    text: 'You can raise exceptions explicitly to signal error conditions in your code. Good exception raising is as important as good exception handling.\n\nRaising built-in exceptions:\n  def divide(a, b):\n      if b == 0:\n          raise ValueError("denominator cannot be zero")\n      return a / b\n\n  def get_user(user_id):\n      if not isinstance(user_id, int):\n          raise TypeError(f"user_id must be int, got {type(user_id).__name__}")\n      if user_id <= 0:\n          raise ValueError(f"user_id must be positive, got {user_id}")\n\nCreating custom exception classes:\n  class AppError(Exception):         # base for all app errors\n      pass\n\n  class ValidationError(AppError):   # specific validation failure\n      def __init__(self, field, message):\n          self.field = field\n          super().__init__(f"Validation failed for \'{field}\': {message}")\n\n  class NotFoundError(AppError):     # resource not found\n      def __init__(self, resource, id):\n          super().__init__(f"{resource} with id={id} not found")\n\n  # Usage:\n  raise ValidationError("email", "must contain @")\n  raise NotFoundError("User", 42)\n\nException chaining:\n  try:\n      data = json.loads(raw)\n  except json.JSONDecodeError as e:\n      raise ValueError(f"Invalid config file: {path}") from e\n  # "raise X from Y" preserves the original exception as __cause__\n  # Traceback shows both errors clearly\n\nRe-raising:\n  try:\n      risky()\n  except Exception:\n      log_error()    # log it\n      raise          # re-raise the SAME exception (not raise Exception())',
    bullets: [
      '🎯 Raise the most specific exception type that fits the error',
      '🏗️  Custom exceptions: inherit from Exception (or your app\'s base error class)',
      '🔗 raise X from Y: exception chaining - preserves root cause in __cause__',
      '↩️  Bare raise: re-raises the current exception without creating a new one',
    ],
    tip: 'Exception chaining ("raise X from Y") is crucial for debugging layered systems. When a low-level json.JSONDecodeError is the root cause of a high-level "Invalid configuration" error, chaining preserves BOTH in the traceback. Without chaining, you see "Invalid configuration" but have no idea which line of JSON was bad. With chaining: "The above exception was the direct cause of the following exception" - both tracebacks are shown.',
  },
  {
    type: 'theory',
    title: 'Reading a Traceback - Decoding Python\'s Error Messages 🔍',
    text: 'A traceback (stack trace) is Python\'s error report. Learning to read it quickly is one of the most important debugging skills.\n\nExample traceback:\n  Traceback (most recent call last):           ← always starts here\n    File "app.py", line 42, in main            ← outermost frame\n      result = process_data(data)\n    File "app.py", line 18, in process_data    ← middle frame\n      return compute(data["values"])\n    File "app.py", line 7, in compute          ← innermost frame\n      total = sum(values) / len(values)\n  ZeroDivisionError: division by zero          ← exception type: message\n\nHow to read it:\n  1. Start at the BOTTOM - the last line is the actual error\n  2. The exception type (ZeroDivisionError) tells you WHAT went wrong\n  3. The message ("division by zero") gives more detail\n  4. The bottommost frame is where it crashed (line 7, in compute)\n  5. Walk UP the stack to understand how you got there\n\nCommon error messages decoded:\n  AttributeError: \'NoneType\' object has no attribute \'split\'\n    → A variable you thought had a string value is actually None\n  TypeError: unsupported operand type(s) for +: \'int\' and \'str\'\n    → You\'re mixing incompatible types in an operation\n  KeyError: \'name\'  → dict["name"] but "name" not in dict\n  RecursionError: maximum recursion depth exceeded\n    → Missing base case or infinite recursion\n  IndentationError: unexpected indent\n    → Inconsistent spaces vs tabs, or wrong indentation level',
    bullets: [
      '👇 Always read the traceback bottom-up - the last line is the actual error',
      '📍 The bottommost frame shows the exact line that crashed',
      '🧭 Walk up the stack to understand the call chain that led to the crash',
      '📖 Error message after the colon often tells you exactly what the problem is',
    ],
    tip: '"AttributeError: \'NoneType\' object has no attribute X" is one of the most common runtime errors. It means a variable that you expected to contain an object is actually None. Trace back to where that variable was assigned - usually a function that you expected to return a value returned None instead. Check: did you forget "return" in that function? Did a database query return no results?',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'When reading a Python traceback, you should start at the __________ of the output - the last line shows the exception type and message, which is the actual error that occurred.',
    codeParts: ['# Python traceback - always read bottom-up:\n# Traceback (most recent call last):\n#   File "app.py", line 42, in main\n#     result = process(data)\n#   File "app.py", line 7, in process\n#     return data["key"]        ← where crash happened\n# KeyError: \'key\'               ← START HERE: actual error\n\n# Rule: read from the ', ' up\n# Last line = exception type + message = the actual problem\n# Lines above = call stack = how you got there'],
    answer: 'bottom',
    tiles: ['bottom', 'top', 'middle', 'end'],
  },
  {
    type: 'theory',
    title: 'Debugging Strategies - A Systematic Toolkit 🔬',
    text: 'Debugging is a skill, not luck. Expert debuggers use systematic strategies rather than random guessing.\n\n1. REPRODUCE IT FIRST - before fixing, ensure you can make it happen:\n  • What exact inputs trigger the bug?\n  • Is it always reproducible or intermittent?\n  • What is the smallest input that still causes the bug? (minimal reproduction)\n\n2. READ THE ERROR MESSAGE CAREFULLY:\n  • What type of exception? What is the message?\n  • What line? What function? What file?\n  • Don\'t skim - 80% of bugs are explained by the error message\n\n3. PRINT DEBUGGING - quick and universal:\n  print(f"DEBUG: variable x = {x}, type = {type(x)}")\n  print(f"DEBUG: entering function, args: {args}")\n  print(f"DEBUG: loop iteration {i}, item = {item}")\n  # Pros: simple, always available\n  # Cons: clutters code, must remove later\n\n4. RUBBER DUCK DEBUGGING:\n  Explain your code line by line to an inanimate object (or a colleague).\n  The act of explaining forces you to think slowly and carefully - you often\n  discover the bug while explaining it, before finishing.\n\n5. BISECT / BINARY SEARCH approach:\n  Comment out half the code. Does the bug still occur?\n  If yes → bug is in the remaining half.\n  If no → bug was in the commented half.\n  Repeat until you\'ve isolated the exact faulty line.\n\n6. CHECK RECENT CHANGES:\n  If code was working yesterday, what changed? Use git diff to see exactly\n  what lines were modified. The bug is almost certainly in the diff.\n\n7. ASSUME NOTHING, VERIFY EVERYTHING:\n  Don\'t trust your assumptions. Print/inspect EVERY variable\n  that the faulty code depends on.',
    bullets: [
      '🔍 Reproduce first - can\'t fix what you can\'t reliably trigger',
      '🦆 Rubber duck debugging works - explaining forces careful thinking',
      '✂️  Bisect: comment out half the code to narrow down the location',
      '📜 git diff: if it broke recently, the bug is almost certainly in recent changes',
    ],
    tip: '"Assume nothing, verify everything" is the single most important debugging mindset. Every bug exists because the programmer held a false assumption ("I thought this variable would be a string"). Debugging is the process of finding WHICH assumption is wrong. The fastest path: print/inspect every variable the failing code depends on, one by one, until you find the one with an unexpected value.',
  },
  {
    type: 'theory',
    title: 'The Python Debugger (pdb) - Step-Through Debugging 🐞',
    text: 'pdb is Python\'s built-in interactive debugger. It lets you pause execution, inspect variables, and step through code line by line - far more powerful than print statements.\n\nStarting pdb:\n  # Method 1 - breakpoint() (Python 3.7+, recommended):\n  def process(data):\n      result = transform(data)\n      breakpoint()       # execution pauses here\n      return result\n\n  # Method 2 - programmatic:\n  import pdb; pdb.set_trace()   # same as breakpoint()\n\n  # Method 3 - post-mortem (debug after a crash):\n  import pdb\n  try:\n      risky_function()\n  except Exception:\n      pdb.post_mortem()   # inspect the call stack at crash point\n\n  # Method 4 - run script in debugger:\n  python -m pdb script.py\n\npdb commands:\n  n (next)      → execute current line, stop at next (stay in function)\n  s (step)      → step INTO the function call on current line\n  c (continue)  → run until next breakpoint or end\n  l (list)      → show surrounding source code\n  p expr        → print/evaluate expression: p x, p len(data), p data[0]\n  pp expr       → pretty-print (for dicts, lists)\n  w (where)     → print current call stack\n  u/d           → move up/down the call stack\n  b 42          → set breakpoint at line 42\n  q (quit)      → exit debugger\n  h (help)      → list all commands',
    bullets: [
      '⏸️  breakpoint(): Python 3.7+ built-in - pauses execution at that exact line',
      '👣 n (next) stays in current function; s (step) goes INTO called functions',
      '🔍 p expr: evaluate any expression at current state - p [x**2 for x in data]',
      '📚 w (where): see the full call stack - who called what to get here',
    ],
    tip: 'The PYTHONBREAKPOINT environment variable controls what breakpoint() does. PYTHONBREAKPOINT=0 disables all breakpoints (useful in CI/production). PYTHONBREAKPOINT=ipdb.set_trace makes breakpoint() open ipdb (enhanced debugger with syntax highlighting) instead of plain pdb. VS Code, PyCharm, and other IDEs also hook into breakpoint() - clicking a line number in an IDE sets a breakpoint that pdb (or the IDE\'s debugger) will stop at.',
  },
  {
    type: 'theory',
    title: 'assert Statements - Defensive Programming 🛡️',
    text: 'assert is a sanity check built directly into Python. It tests an assumption and crashes with AssertionError if the assumption is false. It is a tool for DEVELOPMENT - not production error handling.\n\nSyntax:\n  assert condition              # AssertionError if condition is False\n  assert condition, "message"  # AssertionError with message\n\nExamples:\n  def calculate_discount(price, rate):\n      assert isinstance(price, (int, float)), f"price must be numeric, got {type(price)}"\n      assert 0 <= rate <= 1, f"rate must be between 0 and 1, got {rate}"\n      assert price >= 0, f"price must be non-negative, got {price}"\n      return price * (1 - rate)\n\n  def binary_search(sorted_list, target):\n      assert sorted_list == sorted(sorted_list), "list must be sorted for binary search"\n      ...\n\nAssert vs raise:\n  assert condition, msg     # development tool - can be disabled\n  if not condition: raise ValueError(msg)  # always enforced\n\nCritical rule - NEVER use assert for input validation:\n  # WRONG:\n  assert user_id > 0, "invalid user_id"  # silently disabled in production!\n  # RIGHT:\n  if user_id <= 0:\n      raise ValueError(f"user_id must be positive, got {user_id}")\n\nWhy: Python can be run with -O flag (optimize) which strips all assert statements.\nProduction code often runs optimized. Your input validation disappears silently.',
    bullets: [
      '🛡️  assert: verify programmer assumptions during development and testing',
      '⚠️  python -O strips all assert statements - never rely on them in production',
      '🚫 Never assert for user input validation - use if/raise instead',
      '✅ assert is perfect for: preconditions, postconditions, invariants in algorithms',
    ],
    tip: 'The best use of assert is documenting invariants that should never be violated in correct code. "assert len(left) + len(right) == len(original)" in a merge-sort function documents and verifies that no items were lost. If this assert ever fails, it means the algorithm has a bug - not user error. These assertions serve as executable documentation AND automatic correctness checks during testing.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'You should NEVER use assert for user input validation because Python\'s __________ flag (python -O) strips all assert statements, silently removing your validation in production.',
    codeParts: ['# WRONG - assert is stripped by python -O:\ndef set_age(age):\n    assert age >= 0, "age must be non-negative"  # DISAPPEARS in production!\n    self.age = age\n\n# RIGHT - if/raise is always enforced:\ndef set_age(age):\n    if age < 0:\n        raise ValueError(f"age must be non-negative, got {age}")\n    self.age = age\n\n# python -', ' script.py   ← strips all assert statements'],
    answer: 'O',
    tiles: ['O', 'D', 'X', 'S'],
  },
  {
    type: 'theory',
    title: 'Logging - Production-Grade Diagnostics 📋',
    text: 'The logging module is the professional replacement for print() in production code. It adds levels, timestamps, destinations, and filtering - all configurable without changing the code.\n\nFive logging levels (increasing severity):\n  DEBUG    (10) - detailed diagnostic info for developers\n  INFO     (20) - confirmation that things are working normally\n  WARNING  (30) - something unexpected, but recoverable (DEFAULT level)\n  ERROR    (40) - a serious problem; function couldn\'t complete\n  CRITICAL (50) - program may be unable to continue\n\nBasic usage:\n  import logging\n\n  logging.basicConfig(\n      level=logging.DEBUG,\n      format="%(asctime)s %(levelname)s %(name)s: %(message)s",\n  )\n\n  logging.debug("Processing %d items", len(items))   # only in DEBUG mode\n  logging.info("Server started on port %d", port)\n  logging.warning("Config file missing, using defaults")\n  logging.error("Failed to connect to database: %s", str(e))\n  logging.critical("Out of disk space! Shutting down.")\n\nNamed loggers (recommended for libraries/modules):\n  logger = logging.getLogger(__name__)  # name = module name\n  logger.info("module loaded")\n  logger.debug("processing: %s", item)\n\nLogging to a file:\n  logging.basicConfig(\n      filename="app.log",\n      level=logging.WARNING,   # only WARNING and above go to file\n  )\n\nlogging vs print:\n  ❌ print("DEBUG: x =", x)    # always prints, can\'t filter, no timestamp\n  ✅ logger.debug("x = %s", x) # filtered by level, has timestamp, goes to file',
    bullets: [
      '🔢 Five levels: DEBUG < INFO < WARNING < ERROR < CRITICAL',
      '🏷️  logger = logging.getLogger(__name__) - best practice for modules',
      '🔧 Change level at runtime - no code changes needed to toggle verbosity',
      '📁 Logging can write to console, file, network, database simultaneously',
    ],
    tip: 'Use % formatting in logging calls, NOT f-strings: logger.debug("value: %s", x) NOT logger.debug(f"value: {x}"). Why: with % formatting, the string interpolation is SKIPPED if the message won\'t be logged (e.g., DEBUG when level is WARNING). With f-strings, the string is ALWAYS built even if it\'s immediately discarded. For expensive-to-compute messages, this matters significantly.',
  },
  {
    type: 'theory',
    title: 'Unit Testing - The Foundation of Software Quality 🧪',
    text: 'A unit test verifies that a single unit of code (typically one function) works correctly in isolation. Unit tests are the foundation of software quality - they catch bugs automatically, prevent regressions, and enable refactoring with confidence.\n\nWhy unit tests are indispensable:\n  🐛 Bug detection - catch errors the moment they\'re introduced\n  🔒 Regression prevention - ensure old bugs never return\n  🏗️  Refactoring safety - change internal implementation without breaking the API\n  📖 Documentation - tests show HOW code is meant to be used\n  🎯 Design pressure - hard-to-test code is usually bad design\n\nPython\'s unittest module (standard library):\n  import unittest\n\n  def add(a, b): return a + b\n  def divide(a, b):\n      if b == 0: raise ZeroDivisionError("cannot divide by zero")\n      return a / b\n\n  class TestMath(unittest.TestCase):\n      def test_add_positive(self):\n          self.assertEqual(add(2, 3), 5)\n\n      def test_add_negative(self):\n          self.assertEqual(add(-1, -1), -2)\n\n      def test_divide_normal(self):\n          self.assertEqual(divide(10, 2), 5.0)\n\n      def test_divide_by_zero(self):\n          with self.assertRaises(ZeroDivisionError):\n              divide(10, 0)\n\n  if __name__ == "__main__":\n      unittest.main()\n\nRunning tests:\n  python -m unittest test_math.py       # run one file\n  python -m unittest discover           # find and run all test files',
    bullets: [
      '🧪 Unit test = verify ONE function in isolation with controlled inputs',
      '🔒 Regression tests: tests that verify a fixed bug never comes back',
      '📖 Tests ARE documentation - they show the intended behavior by example',
      '🏃 Run tests often - ideally after every change (watch mode or CI)',
    ],
    tip: 'Test-Driven Development (TDD) flips the order: write the test FIRST, watch it fail (red), then write the minimal code to make it pass (green), then refactor (refactor). The "red-green-refactor" cycle forces you to think about the intended behavior before implementation, and guarantees you end up with tests for everything. Even if you don\'t do strict TDD, writing tests alongside code (not after) improves both.',
  },
  {
    type: 'theory',
    title: 'pytest - The Industry Standard Test Framework 🔬',
    text: 'pytest is the most widely used Python testing framework. It is simpler to write, produces clearer output, and is more powerful than unittest.\n\nInstall: pip install pytest\n\npytest test style - no classes required:\n  # test_math.py\n  from mymodule import add, divide\n  import pytest\n\n  def test_add_positive():           # any function starting with test_\n      assert add(2, 3) == 5         # plain assert - pytest rewrites it!\n\n  def test_add_float():\n      assert add(0.1, 0.2) == pytest.approx(0.3)  # float comparison!\n\n  def test_divide_by_zero():\n      with pytest.raises(ZeroDivisionError):\n          divide(10, 0)\n\n  def test_divide_message():\n      with pytest.raises(ZeroDivisionError, match="cannot divide"):\n          divide(10, 0)   # match= checks the error message\n\nParametrize - test multiple inputs with one test:\n  @pytest.mark.parametrize("a, b, expected", [\n      (2, 3, 5),\n      (-1, 1, 0),\n      (0, 0, 0),\n      (100, -100, 0),\n  ])\n  def test_add(a, b, expected):\n      assert add(a, b) == expected   # runs 4 separate tests\n\nRunning pytest:\n  pytest                    # discover and run all tests\n  pytest test_math.py       # specific file\n  pytest -v                 # verbose: show each test name and result\n  pytest -k "add"           # run only tests with "add" in name\n  pytest --tb=short         # shorter traceback on failure',
    bullets: [
      '✅ pytest uses plain assert - no self.assertEqual - much cleaner syntax',
      '🔢 @pytest.mark.parametrize: one test function, many input sets',
      '🎯 pytest.approx: correct float comparison (0.1 + 0.2 ≈ 0.3)',
      '🔍 pytest rewrites assert for detailed failure messages: "assert 4 == 5" → shows both values',
    ],
    tip: 'pytest\'s assert rewriting is magical. When you write "assert result == expected" and it fails, pytest doesn\'t just say "AssertionError". It shows you: "assert 42 == 40" with full context, the values of both sides, and even diffs for complex objects. This is why plain assert in pytest is MORE informative than unittest\'s self.assertEqual, not less.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In pytest, the __________ decorator lets you run the same test function with multiple different sets of inputs, generating a separate test case for each set.',
    codeParts: ['import pytest\n\n@pytest.mark.', '("n, expected", [\n    (0, 1),     # 0! = 1\n    (1, 1),     # 1! = 1\n    (5, 120),   # 5! = 120\n    (10, 3628800),\n])\ndef test_factorial(n, expected):\n    assert factorial(n) == expected\n# Generates 4 separate test cases automatically'],
    answer: 'parametrize',
    tiles: ['parametrize', 'repeat', 'cases', 'inputs'],
  },
  {
    type: 'theory',
    title: 'Fixtures - Test Setup and Teardown 🏗️',
    text: 'Fixtures provide shared test setup and teardown. They create the objects and state that tests depend on - and clean up after tests finish.\n\nBasic pytest fixture:\n  import pytest\n\n  @pytest.fixture\n  def sample_user():\n      return {"name": "Alice", "age": 30, "email": "alice@example.com"}\n\n  def test_user_name(sample_user):      # pytest injects the fixture\n      assert sample_user["name"] == "Alice"\n\n  def test_user_age(sample_user):\n      assert sample_user["age"] == 30   # same fresh dict every test\n\nFixture with teardown using yield:\n  @pytest.fixture\n  def temp_file(tmp_path):   # tmp_path is a built-in pytest fixture\n      path = tmp_path / "test.txt"\n      path.write_text("initial content")\n      yield path             # test runs here\n      # teardown happens after yield:\n      path.unlink(missing_ok=True)  # cleanup\n\nFixture scope - how often is the fixture created:\n  @pytest.fixture(scope="function")  # default: fresh for every test\n  @pytest.fixture(scope="class")     # once per test class\n  @pytest.fixture(scope="module")    # once per test file\n  @pytest.fixture(scope="session")   # once for the entire test run\n\nBuilt-in pytest fixtures:\n  tmp_path     → provides a temporary directory (Path object)\n  capsys       → capture stdout/stderr\n  monkeypatch  → temporarily replace functions/attributes\n  caplog       → capture log output',
    bullets: [
      '🏗️  Fixtures: reusable setup/teardown shared across multiple tests',
      '🔄 yield in fixture: code before = setup, code after = teardown',
      '⚡ scope="session": expensive fixtures (DB connections) created once per run',
      '🔧 monkeypatch: replace external dependencies (HTTP calls, DB) for isolated tests',
    ],
    tip: 'The monkeypatch fixture is the key to testing code that depends on external services. monkeypatch.setattr(requests, "get", mock_get) replaces the real requests.get with your mock function for the duration of the test - then restores it automatically. This lets you test "what happens when the API returns a 500 error" without actually hitting a broken API.',
  },
  {
    type: 'theory',
    title: 'Mocking - Isolating Code from External Dependencies 🎭',
    text: 'Mocking replaces real dependencies (databases, APIs, file systems) with controlled fake versions during testing. This makes tests fast, reliable, and independent.\n\nunittest.mock - Python\'s built-in mocking library:\n  from unittest.mock import Mock, MagicMock, patch\n\nMock objects:\n  m = Mock()\n  m.return_value = 42      # set what it returns when called\n  m(1, 2, 3)               # → 42\n  m.some_attr              # → Mock() (attributes auto-created)\n  m.method(x=5)            # → Mock()\n\n  # Inspect calls:\n  m.assert_called_once()\n  m.assert_called_with(1, 2, 3)\n  m.call_count             # → 1\n  m.call_args_list         # → all calls with their arguments\n\npatch - replace real objects temporarily:\n  from unittest.mock import patch\n\n  def send_email(address, message):   # calls an external email service\n      smtp_client.send(address, message)\n\n  # In test - replace smtp_client.send with a mock:\n  @patch("mymodule.smtp_client")\n  def test_send_email(mock_smtp):\n      mock_smtp.send.return_value = True\n      send_email("test@example.com", "Hello")\n      mock_smtp.send.assert_called_once_with("test@example.com", "Hello")\n\npatch as context manager:\n  with patch("mymodule.requests.get") as mock_get:\n      mock_get.return_value.json.return_value = {"status": "ok"}\n      result = fetch_data("https://api.example.com")\n  assert result["status"] == "ok"',
    bullets: [
      '🎭 Mock: a fake object that records how it was called and returns preset values',
      '🔧 patch: replace a real object with a Mock for the duration of a test',
      '✅ assert_called_with(): verify the mock was called with the right arguments',
      '⚡ Mocks make tests fast - no network, no database, no file system needed',
    ],
    tip: 'The rule for mocking: mock at the boundary where YOUR code calls someone else\'s code. Don\'t mock your own functions - test them directly. Do mock: HTTP requests (requests.get), database calls, file I/O, time.time(), random.random(). The goal is to test YOUR logic independently of external systems, so tests are fast, reliable, and don\'t require infrastructure setup.',
  },
  {
    type: 'theory',
    title: 'Test Coverage - Measuring What You\'ve Tested 📊',
    text: 'Test coverage measures what percentage of your code is executed by your tests. It identifies untested code paths - potential bug hiding spots.\n\nInstall: pip install pytest-cov\n\nRunning with coverage:\n  pytest --cov=mymodule          # coverage for mymodule\n  pytest --cov=mymodule --cov-report=html   # generate HTML report\n  pytest --cov=. --cov-report=term-missing  # show uncovered lines\n\nReading coverage output:\n  Name           Stmts   Miss  Cover\n  ----------------------------------\n  mymodule.py       45      8    82%\n\n  # --cov-report=term-missing shows which lines are NOT covered:\n  mymodule.py: 23, 45-48, 67   ← these lines never executed by tests\n\nTypes of coverage:\n  Statement coverage - was each line executed? (most common)\n  Branch coverage    - was each if/else branch taken?\n  Path coverage      - was every possible path through the code taken?\n\nThe 100% coverage myth:\n  100% coverage means every line ran - NOT that every scenario is tested.\n  def divide(a, b): return a / b\n  test: assert divide(10, 2) == 5  → 100% coverage, but zero=0 untested!\n\nGood coverage targets:\n  • 70–80%: acceptable for most projects\n  • 80–90%: good for important business logic\n  • 90%+: aim for critical security/financial code\n  • 100%: rarely practical; focus on meaningful tests',
    bullets: [
      '📊 pytest --cov: shows what % of lines ran during tests',
      '⚠️  100% coverage ≠ 100% correct - tests must also check edge cases',
      '🔍 --cov-report=term-missing: shows exact line numbers never executed',
      '🎯 Focus coverage on critical paths: business logic, security, error handling',
    ],
    tip: 'Branch coverage is more meaningful than statement coverage. A function with if/else requires TWO tests to achieve full branch coverage (one for True, one for False) but only ONE test for 100% statement coverage. pytest-cov --branch flag enables branch coverage tracking. If you\'re going to measure coverage, measure branches - it reveals far more gaps in testing than statement coverage alone.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Test coverage measures what percentage of code lines are executed by tests. The flag --cov-report=term-__________ shows you exactly which line numbers were never reached.',
    codeParts: ['# Run pytest with coverage and show missing lines:\n# pytest --cov=mymodule --cov-report=term-', '\n\n# Output example:\n# Name           Stmts   Miss  Cover   Missing\n# mymodule.py       45      8    82%   23, 45-48, 67\n#                                       ↑ these lines have no tests'],
    answer: 'missing',
    tiles: ['missing', 'uncovered', 'empty', 'skipped'],
  },
  {
    type: 'theory',
    title: 'Test Organization and Best Practices 📐',
    text: 'Well-organized tests are as important as well-organized code. Poor test organization makes tests brittle, slow, and hard to maintain.\n\nFile and naming conventions:\n  tests/                    # top-level tests directory\n  ├── __init__.py\n  ├── test_auth.py           # test_ prefix: pytest auto-discovers\n  ├── test_database.py\n  └── integration/          # separate integration tests\n      ├── test_api.py\n      └── test_end_to_end.py\n\nTest naming - describe the scenario:\n  def test_divide_returns_float():         ✅\n  def test_divide_raises_on_zero():        ✅\n  def test_divide_handles_negative():      ✅\n  def test_d():                            ❌ cryptic\n\nAAA pattern - Arrange, Act, Assert:\n  def test_calculate_discount():\n      # Arrange - set up data\n      price = 100.0\n      rate = 0.2\n      # Act - call the code\n      result = calculate_discount(price, rate)\n      # Assert - verify the result\n      assert result == 80.0\n\nOne assertion per test (ideally):\n  # BAD: multiple things tested at once\n  def test_user():\n      u = User("Alice", 30)\n      assert u.name == "Alice"\n      assert u.age == 30\n      assert u.is_adult() == True\n  # GOOD: separate tests for separate behaviors\n\nTest isolation - tests must not depend on each other:\n  Tests must pass in any order. Each test creates its own state.\n  Never: "test B assumes test A ran first." Use fixtures instead.',
    bullets: [
      '📁 tests/ directory, test_*.py files, test_*() functions - pytest conventions',
      '🔤 Descriptive test names: test_divide_raises_when_denominator_is_zero',
      '🔺 AAA: Arrange (setup) → Act (call) → Assert (verify)',
      '🔒 Test isolation: each test creates its own state, no shared mutable globals',
    ],
    tip: 'The best test names read like documentation. "test_user_cannot_withdraw_more_than_balance" immediately tells you: the user entity, the action (withdraw), and the constraint (balance limit). When a test with this name fails, you know exactly what behavior broke - no need to read the test body. Name tests for the BEHAVIOR they verify, not the function they call.',
  },
  {
    type: 'theory',
    title: 'Types of Testing - Beyond Unit Tests 🏗️',
    text: 'Unit tests are the foundation, but professional software uses multiple layers of testing - the "testing pyramid."\n\nThe Testing Pyramid:\n  ╔══════════════════╗\n  ║  End-to-End (E2E) ║   ← few, slow, expensive\n  ╠══════════════════╣\n  ║ Integration Tests  ║  ← moderate number\n  ╠══════════════════╣\n  ║   Unit Tests       ║  ← many, fast, cheap\n  ╚══════════════════╝\n\nUnit tests:\n  Test one function in isolation. All dependencies mocked.\n  Fast (milliseconds), many of them (hundreds+).\n\nIntegration tests:\n  Test how two or more components work together.\n  Example: test that your function correctly reads from a real database.\n  Slower (may need DB, filesystem), fewer than unit tests.\n\nEnd-to-End (E2E) tests:\n  Test the entire system from a user\'s perspective.\n  Example: open browser, log in, submit a form, verify response.\n  Tools: Selenium, Playwright, Cypress.\n  Very slow (seconds each), have the fewest of these.\n\nOther test types:\n  Performance/load testing - system behavior under heavy load (locust, k6)\n  Security testing - vulnerability scanning (bandit, OWASP ZAP)\n  Regression testing - verify that previously fixed bugs stay fixed\n  Smoke testing - quick sanity check that the system starts and basics work\n  Property-based testing - generate random inputs to find edge cases (Hypothesis)\n\nHypothesis - property-based testing:\n  from hypothesis import given, strategies as st\n  @given(st.integers(), st.integers())\n  def test_add_commutative(a, b):\n      assert add(a, b) == add(b, a)   # tested with 100 random pairs!',
    bullets: [
      '🔺 Testing pyramid: many unit tests, fewer integration, very few E2E',
      '🔗 Integration tests: test real component interactions (real DB, real files)',
      '🌐 E2E tests: simulate real user behavior in a browser (Playwright/Selenium)',
      '🎲 Hypothesis: generate 100 random inputs per test - finds edge cases you missed',
    ],
    tip: 'Property-based testing with Hypothesis is one of the most powerful testing techniques available. Instead of thinking up specific test cases, you describe PROPERTIES that should always hold (add(a,b) == add(b,a) for all integers), and Hypothesis generates hundreds of random inputs - including edge cases like 0, -1, maxint, empty strings - that you would never think to test manually. It\'s particularly good at finding off-by-one errors and boundary bugs.',
  },
  {
    type: 'theory',
    title: 'Common Bugs and How to Prevent Them 🐛',
    text: 'Every programmer makes similar mistakes. Knowing the most common bugs prevents them.\n\n1. Off-by-one errors:\n  for i in range(1, n):   # misses i=0 or i=n depending on intent\n  if idx < len(lst):      # wrong: should be <= or idx <= len-1\n  Prevention: unit test boundary values: empty list, single item, last item\n\n2. Mutating a shared default argument:\n  def f(data=[]):  data.append(1)  # all calls share the same list!\n  Prevention: def f(data=None): data = data or []\n\n3. Integer division vs float division:\n  7 / 2    # Python 3 → 3.5  ✓\n  7 // 2   # Python 3 → 3    ✓\n  # In Python 2: 7/2 → 3   (not an issue in Python 3)\n\n4. Late binding in closures:\n  fns = [lambda: i for i in range(5)]  # all return 4!\n  Prevention: lambda x=i: x (default arg captures value)\n\n5. Modifying a list while iterating:\n  for item in lst: lst.remove(item)  # skips elements!\n  Prevention: for item in lst[:]: lst.remove(item)\n\n6. Floating-point equality:\n  0.1 + 0.2 == 0.3   # False in Python (and ALL languages)!\n  Prevention: abs(a - b) < 1e-9, or math.isclose(a, b)\n\n7. Silent NoneType errors:\n  result = some_function()   # forgot to check if None\n  result.process()           # AttributeError: NoneType\n  Prevention: always check/handle None returns from functions\n\n8. Shallow copy when deep copy needed:\n  b = a[:]   # copies the list, but nested objects are still shared!\n  Prevention: import copy; b = copy.deepcopy(a)',
    bullets: [
      '🔢 Off-by-one: test with empty, single-element, and boundary inputs',
      '🔗 Shallow copy pitfall: b = a[:] shares nested objects - use deepcopy if needed',
      '📊 Float equality: NEVER use == for floats; use math.isclose(a, b)',
      '🔄 Mutation during iteration: iterate over a copy (lst[:]) when removing items',
    ],
    tip: 'The floating-point equality bug (0.1 + 0.2 != 0.3) surprises every programmer once. It is not a Python bug - it is a fundamental property of IEEE 754 binary floating-point representation. 0.1 cannot be represented exactly in binary, so small errors accumulate. The fix: math.isclose(a, b, rel_tol=1e-9) or round(a, 9) == round(b, 9). For financial calculations, use Python\'s decimal.Decimal which provides exact decimal arithmetic.',
  },
  {
    type: 'theory',
    title: 'Debugging Tools and IDE Integration 🖥️',
    text: 'Modern development uses multiple tools beyond pdb for debugging and code quality.\n\nIDE Debuggers:\n  VS Code: click the line number gutter to set breakpoints → F5 to start debug\n    • Variables panel: see all local/global variables\n    • Watch expressions: track specific expressions as you step\n    • Call stack panel: see the full call chain\n    • Debug console: evaluate expressions at any breakpoint\n  PyCharm: similar interface, excellent Python-specific features\n\nStatic analysis - find bugs WITHOUT running code:\n  pylint - comprehensive linter, style checker, and bug finder\n    pylint mymodule.py\n  flake8 - fast style (PEP 8) + pyflakes (logical errors)\n    flake8 mymodule.py\n  mypy - static type checker (reads type annotations)\n    mypy mymodule.py\n  bandit - security vulnerability scanner\n    bandit -r myproject/\n\nCode formatting - eliminate style debates:\n  black - opinionated auto-formatter (no configuration by design)\n    black mymodule.py\n  isort - auto-sorts imports alphabetically and by type\n    isort mymodule.py\n\nPre-commit hooks - run tools automatically before every commit:\n  # .pre-commit-config.yaml\n  repos:\n    - repo: https://github.com/psf/black\n      hooks: [{id: black}]\n    - repo: https://github.com/pycqa/flake8\n      hooks: [{id: flake8}]\n  # Runs black + flake8 on every git commit - enforces quality',
    bullets: [
      '🖥️  IDE debugger: visual breakpoints, variable inspection, step-through - much easier than pdb',
      '🔍 pylint/flake8: find bugs and style issues WITHOUT running code',
      '📝 mypy: catch type errors before runtime - finds bugs that tests might miss',
      '🪝 Pre-commit hooks: enforce quality automatically on every commit',
    ],
    tip: 'Running a linter like pylint or flake8 on your code BEFORE your colleague reviews it catches the easy mistakes automatically - undefined variables, unused imports, shadowed names, unreachable code. This means your code review can focus on design and logic instead of style nits. Most professional projects run linting in CI (GitHub Actions, GitLab CI) and fail the build if linting fails.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Exceptional work - you\'ve mastered Debugging, Errors, and Testing completely!\n\n✅ Three error categories - syntax errors, runtime errors, logic errors; why logic errors are worst\n✅ Exception hierarchy - BaseException tree; all major built-in exceptions and when they occur\n✅ try/except/else/finally - all four clauses; else separates success; finally guarantees cleanup\n✅ Raising exceptions - raise built-ins; custom exception classes; exception chaining (from); re-raise\n✅ Reading tracebacks - bottom-up approach; decoding common error messages\n✅ Debugging strategies - reproduce first; print debugging; rubber duck; bisect; git diff; verify assumptions\n✅ pdb debugger - breakpoint(); n/s/c/l/p/w commands; post-mortem debugging\n✅ assert statements - defensive programming; -O flag strips asserts; never use for input validation\n✅ logging module - 5 levels (DEBUG→CRITICAL); named loggers; % vs f-string formatting\n✅ Unit testing with unittest - TestCase; assertEqual/assertRaises; test discovery\n✅ pytest - plain assert rewriting; parametrize; pytest.approx; test discovery\n✅ Fixtures - @pytest.fixture; yield for teardown; scope; monkeypatch; tmp_path\n✅ Mocking - Mock/MagicMock; patch decorator/context manager; assert_called_with\n✅ Test coverage - pytest-cov; statement vs branch coverage; --cov-report=term-missing\n✅ Test organization - AAA pattern; descriptive names; test isolation; one assertion per test\n✅ Testing pyramid - unit → integration → E2E; Hypothesis for property-based testing\n✅ Common bugs - off-by-one, mutable defaults, shallow copy, float equality, closure late binding\n✅ Debugging tools - IDE debugger; pylint/flake8/mypy/bandit; black; pre-commit hooks',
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

export default function CSDebuggingErrorsTestingLessonPage() {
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
