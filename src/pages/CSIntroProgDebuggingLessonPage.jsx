import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is a Bug? 🐛',
    text: 'A bug is any mistake in code that causes it to behave incorrectly. Every programmer - beginner and expert alike - writes bugs constantly. Debugging is the skill of finding and fixing them.\n\nThere are exactly three kinds of errors in programming. Knowing which kind you\'re dealing with tells you immediately how to approach fixing it.',
    bullets: [
      '🔴 Syntax Error - broken grammar; Python refuses to run at all',
      '💥 Runtime Error (Exception) - valid syntax, but crashes while running',
      '🤔 Logic Error - runs without crashing, but produces the wrong answer',
      '🐛 "Bug" comes from a 1947 moth found inside a Harvard computer relay',
    ],
    tip: 'When something goes wrong, your first question should always be: "Which of the three types is this?" The answer tells you exactly where to look. A crash with a traceback is a runtime error. Wrong output with no crash is a logic error.',
    code: '# Syntax Error - Python won\'t even start\n# print("Hello"   ← missing closing parenthesis\n\n# Runtime Error - crashes while running\n# x = int("hello")  ← can\'t convert text to int\n\n# Logic Error - runs fine but wrong answer\ndef add(a, b):\n    return a - b   # wrong operator - should be +\n\nprint(add(3, 5))   # prints -2 instead of 8',
  },
  {
    type: 'theory',
    title: 'Syntax Errors 🔴',
    text: 'A syntax error means your code violates Python\'s grammar rules. Python detects these before running a single line - the entire program is rejected.\n\nThe error message always includes a file name, a line number, and a caret (^) pointing to where Python got confused. Fix the line it points to (or sometimes the line just before it).',
    bullets: [
      'Missing colon after if/for/while/def',
      'Mismatched or unclosed brackets, quotes, parentheses',
      'Misspelled keywords (pritn, iff, whlie)',
      'Invalid indentation (mixing tabs and spaces)',
      'Assigning to a literal: 5 = x',
    ],
    tip: 'The caret (^) points to where Python gave up, not always where the mistake is. A missing opening quote on line 3 might only be flagged on line 7 when Python reaches the next quote. Look at the lines just before the arrow too.',
    code: '# SyntaxError: missing colon\n# if x > 5\n#     print("big")\n\n# SyntaxError: unclosed string\n# message = "Hello\n\n# SyntaxError: invalid syntax\n# for i in range(5)\n#     print(i)\n\n# All of the above fixed:\nif True:\n    print("Syntax is valid!")\nfor i in range(3):\n    print(i)',
  },
  {
    type: 'theory',
    title: 'Reading a Traceback 📋',
    text: 'When Python crashes with a runtime error it prints a traceback - a trail of every function call that led to the crash. It looks scary at first, but it follows a simple format: read it from the BOTTOM UP.\n\nThe very last two lines are the most important: the error type and the human-readable message.',
    bullets: [
      'Line 1: "Traceback (most recent call last):"',
      'Middle: each step in the call stack, innermost last',
      'Second to last: the exact file and line that crashed',
      'Last line: ErrorType: message ← start reading HERE',
      '⬆️ Read bottom-up: error type → crashing line → how you got there',
    ],
    tip: 'Google the last line verbatim. "TypeError: unsupported operand type(s) for +: \'int\' and \'str\'" has been solved millions of times. Copy the error type and message into a search engine - you\'ll almost always find the answer in seconds.',
    code: '# Example traceback:\n# Traceback (most recent call last):\n#   File "main.py", line 8, in <module>\n#     result = divide(10, 0)\n#   File "main.py", line 3, in divide\n#     return a / b\n# ZeroDivisionError: division by zero\n#\n# Reading it:\n# 1. ZeroDivisionError: division by zero  ← the problem\n# 2. line 3 in divide: return a / b       ← where it crashed\n# 3. line 8: result = divide(10, 0)       ← what called it',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'When reading a traceback, you should start reading from the _____ up.',
    codeParts: ['# A traceback should be read from the:\n# ', '\n# The last line always shows the error type and message.'],
    answer: 'bottom',
    tiles: ['bottom', 'top', 'middle', 'left'],
  },
  {
    type: 'theory',
    title: 'Common Runtime Errors 💥',
    text: 'Python has many built-in exception types, each describing a specific category of runtime failure. Recognising them on sight lets you jump straight to the fix without guessing.',
    bullets: [
      'NameError     - used a variable that was never defined',
      'TypeError     - wrong type for an operation (int + str)',
      'ValueError    - right type, wrong value (int("abc"))',
      'IndexError    - list index out of range',
      'KeyError      - dictionary key does not exist',
      'ZeroDivisionError - divided by zero',
      'AttributeError - called a method that doesn\'t exist on that type',
      'FileNotFoundError - tried to open a file that doesn\'t exist',
    ],
    tip: 'The error name is self-describing by design. NameError → check your variable names. TypeError → check what types you\'re combining. ValueError → check the value you\'re passing. The name alone usually points you to the solution.',
    code: '# NameError - typo in variable name\n# print(naem)   → NameError: name \'naem\' is not defined\n\n# TypeError - mixing incompatible types\n# print("Age: " + 25)  → TypeError: can only concatenate str to str\n\n# ValueError - right type, bad value\n# int("3.14")  → ValueError: invalid literal for int()\n\n# IndexError - past end of list\n# items = [1, 2, 3]\n# print(items[5])  → IndexError: list index out of range\n\n# ZeroDivisionError\n# result = 10 / 0  → ZeroDivisionError: division by zero',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'What error is raised when you use a variable that was never defined?',
    codeParts: ['# Using an undefined variable causes a:\n# ', '\n\n# Example:\n# print(undefined_var)  → this error'],
    answer: 'NameError',
    tiles: ['NameError', 'TypeError', 'ValueError', 'KeyError'],
  },
  {
    type: 'theory',
    title: 'Logic Errors 🤔',
    text: 'A logic error is the trickiest kind - the program runs without crashing but produces incorrect results. Python has no way to know your intent, so it can\'t warn you. You have to find these yourself.\n\nCommon sources: wrong operator, off-by-one in a range, comparing with = instead of ==, or operations in the wrong order.',
    bullets: [
      '= vs ==: using = (assign) instead of == (compare) in a condition',
      'Off-by-one: range(n) vs range(1, n+1), < vs <=',
      'Wrong operator: - instead of +, * instead of **',
      'Variable shadowing: reusing a name and overwriting something important',
      'Wrong logic: and vs or in a compound condition',
    ],
    tip: 'Logic errors are found by testing with known inputs and checking outputs. Write out what the program SHOULD do step by step, then trace what it ACTUALLY does. The first line that diverges is your bug.',
    code: '# Bug: wrong operator\ndef average(nums):\n    return sum(nums) / len(nums) - 1   # ← -1 is wrong!\n\nprint(average([4, 6, 8]))   # 5.0  (should be 6.0)\n\n# Bug: off-by-one\nfor i in range(1, 10):   # ← stops at 9, misses 10\n    print(i)\n\n# Bug: = instead of == (logic error in some languages)\n# In Python this is a SyntaxError in an if, but common in while:\ncount = 0\nwhile count < 5:   # correct\n    count += 1     # if you forgot this → infinite loop!',
  },
  {
    type: 'theory',
    title: 'try / except - Catching Exceptions 🛡️',
    text: 'Instead of letting your program crash, you can catch an exception with a try/except block. Python attempts the code inside try - if an exception occurs, execution jumps immediately to the except block instead of crashing.',
    bullets: [
      'try:    - the code that might fail goes here',
      'except: - runs only if an exception was raised in try',
      '✅ Program continues normally after the except block',
      '⚡ Code after the error in try is SKIPPED when exception occurs',
      '🔄 try/except is the standard Python approach to error handling',
    ],
    tip: 'A bare except: catches ALL exceptions including KeyboardInterrupt (Ctrl+C) and SystemExit - don\'t use it in production. Always specify the exception type you expect, like except ValueError:',
    code: '# Without try/except - crashes\n# number = int(input("Enter a number: "))\n# print(10 / number)\n\n# With try/except - handles errors gracefully\ntry:\n    number = int("abc")   # this will fail\n    print("Got:", number)\nexcept:\n    print("That didn\'t work!")\n\nprint("Program continues...")   # this still runs\n\n# Output:\n# That didn\'t work!\n# Program continues...',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the keyword that catches the exception.',
    codeParts: ['try:\n    result = 10 / 0\n', ':\n    print("Cannot divide by zero!")'],
    answer: 'except',
    tiles: ['except', 'catch', 'handle', 'error'],
  },
  {
    type: 'theory',
    title: 'Catching Specific Exceptions 🎯',
    text: 'You should always catch the specific exception you expect, not all exceptions. This prevents accidentally swallowing unexpected errors that would hide real bugs. You can have multiple except blocks for different error types, and use "as e" to access the error message.',
    bullets: [
      'except ValueError:          - catches only ValueError',
      'except (TypeError, ValueError): - catches either type',
      'except ValueError as e:     - e holds the error message',
      'except Exception as e:      - catches all non-system errors',
      'Multiple except blocks: checked top to bottom, first match wins',
    ],
    tip: 'Put more specific exceptions before broader ones. If you put except Exception: first, the specific blocks below it will never be reached - Python always takes the first match.',
    code: 'def safe_divide(a, b):\n    try:\n        result = a / b\n        return result\n    except ZeroDivisionError:\n        print("Error: cannot divide by zero")\n        return None\n    except TypeError as e:\n        print(f"Error: wrong type - {e}")\n        return None\n\nprint(safe_divide(10, 2))    # 5.0\nprint(safe_divide(10, 0))    # Error: cannot divide by zero\nprint(safe_divide(10, "x"))  # Error: wrong type - ...',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Catch the specific ValueError when converting invalid input.',
    codeParts: ['try:\n    age = int("abc")\nexcept ', ':\n    print("Please enter a valid number")'],
    answer: 'ValueError',
    tiles: ['ValueError', 'TypeError', 'Exception', 'Error'],
  },
  {
    type: 'theory',
    title: 'else and finally 🔚',
    text: 'try/except can have two additional optional clauses that give you fine-grained control over what happens after the attempt.\n\nelse runs only when NO exception was raised - it\'s the "success" branch. finally ALWAYS runs regardless of whether an exception occurred - it\'s for cleanup code that must execute no matter what.',
    bullets: [
      'else:    - runs if try succeeded with NO exception',
      'finally: - ALWAYS runs, even if exception was uncaught',
      '🧹 finally is for cleanup: close files, release locks, disconnect',
      '📦 Full order: try → (except if error) → (else if no error) → finally',
    ],
    tip: 'finally is critical for resource management. Even if an unexpected exception propagates, finally guarantees the file gets closed or the database connection gets released. Without it, you can leak resources.',
    code: 'def read_number(text):\n    try:\n        value = int(text)\n    except ValueError:\n        print("Not a number!")\n    else:\n        print(f"Success: {value * 2}")  # only if no error\n    finally:\n        print("Attempt complete.")       # always runs\n\nread_number("42")\n# Success: 84\n# Attempt complete.\n\nread_number("abc")\n# Not a number!\n# Attempt complete.',
  },
  {
    type: 'theory',
    title: 'Raising Exceptions - raise 🚨',
    text: 'You can raise an exception yourself using the raise keyword. This is how you signal to callers that something went wrong - invalid input, a broken precondition, or a state that shouldn\'t be possible.\n\nRaising exceptions in the right place makes bugs surface immediately at the source, rather than causing mysterious failures much later.',
    bullets: [
      'raise ValueError("message")   - raise with a message',
      'raise TypeError("message")    - raise a different type',
      'raise                          - re-raise the current exception',
      '📍 Raise at the point of the problem, not where you notice it',
      '✅ Use built-in types: ValueError, TypeError, RuntimeError, etc.',
    ],
    tip: 'raise without arguments can only be used inside an except block - it re-raises the caught exception. This is useful when you want to log the error but still let it propagate up.',
    code: 'def set_age(age):\n    if not isinstance(age, int):\n        raise TypeError(f"age must be int, got {type(age).__name__}")\n    if age < 0 or age > 150:\n        raise ValueError(f"age {age} is out of range 0–150")\n    return age\n\ntry:\n    set_age(-5)\nexcept ValueError as e:\n    print("ValueError:", e)\n\ntry:\n    set_age("twenty")\nexcept TypeError as e:\n    print("TypeError:", e)',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in the keyword to signal an error when the input is invalid.',
    codeParts: ['def divide(a, b):\n    if b == 0:\n        ', ' ValueError("Cannot divide by zero")\n    return a / b'],
    answer: 'raise',
    tiles: ['raise', 'throw', 'error', 'except'],
  },
  {
    type: 'theory',
    title: 'print() Debugging 🖨️',
    text: 'The simplest and most universal debugging technique is inserting print() statements to inspect what your program is actually doing - what values variables hold, which branches are taken, and how many times a loop runs.\n\nIt feels primitive but professional developers use it constantly alongside fancier tools. It works in every environment with zero setup.',
    bullets: [
      'Print variable values at key points: print("x =", x)',
      'Confirm a branch was reached: print("DEBUG: entered if block")',
      'Trace loop iterations: print(f"Loop i={i}, total={total}")',
      'Check types: print(type(value))',
      '🗑️ Remove or comment out debug prints before production',
    ],
    tip: 'Add a "DEBUG:" prefix to your print statements so they\'re easy to find and remove later: print("DEBUG:", value). Or use the logging module for permanent, toggleable debug output in larger programs.',
    code: 'def find_max(numbers):\n    if not numbers:\n        return None\n\n    best = numbers[0]\n    print(f"DEBUG: starting with best={best}")  # ← debug\n\n    for n in numbers:\n        print(f"DEBUG: checking {n}, best so far={best}")  # ← debug\n        if n > best:\n            best = n\n\n    print(f"DEBUG: final best={best}")  # ← debug\n    return best\n\nresult = find_max([3, 1, 9, 2, 7])\nprint("Max:", result)',
  },
  {
    type: 'theory',
    title: 'assert Statements 🔬',
    text: 'An assert statement checks that a condition is True. If it\'s False, Python immediately raises an AssertionError with your message. It\'s a way of documenting and enforcing assumptions in your code.\n\nAsserts are invaluable during development - they catch bugs at the exact moment an assumption breaks, rather than letting wrong data silently corrupt results downstream.',
    bullets: [
      'assert condition            - crashes if condition is False',
      'assert condition, "msg"     - crashes with helpful message',
      '💥 Raises AssertionError if condition is False',
      '🚀 Skipped when Python runs with the -O flag (optimised mode)',
      '🔬 Use for internal logic checks, not user input validation',
    ],
    tip: 'Don\'t use assert to validate user input - asserts can be disabled with python -O and don\'t give users helpful error messages. Use if/raise for user-facing validation; reserve assert for "this should never happen" programmer checks.',
    code: 'def calculate_average(nums):\n    assert len(nums) > 0, "List must not be empty"\n    assert all(isinstance(n, (int, float)) for n in nums), \\\n           "All items must be numbers"\n\n    return sum(nums) / len(nums)\n\nprint(calculate_average([4, 6, 8]))   # 6.0\n\n# This will crash with AssertionError:\n# calculate_average([])  → AssertionError: List must not be empty\n\n# Quick spot checks during development:\nx = compute_something()\nassert x >= 0, f"Expected non-negative, got {x}"',
  },
  {
    type: 'theory',
    title: 'Defensive Programming 🛡️',
    text: 'Defensive programming means writing code that anticipates mistakes - wrong input types, empty lists, missing values - and handles them gracefully before they cause a crash.\n\nPython has two philosophies for this. LBYL (Look Before You Leap) checks before trying. EAFP (Easier to Ask Forgiveness than Permission) just tries and catches the error. Python prefers EAFP for most cases.',
    bullets: [
      'LBYL: if key in d: value = d[key]  - check first',
      'EAFP: try: value = d[key] except KeyError: ...  - try/catch',
      '🐍 Python style prefers EAFP - cleaner and avoids race conditions',
      'Validate inputs at function boundaries before using them',
      '📏 Fail fast and loudly - surface bugs at the source',
    ],
    tip: 'EAFP is faster in Python when success is the common case. The overhead of try/except is only paid when the exception actually occurs. LBYL checks the condition every time, even when nothing is wrong.',
    code: '# LBYL (Look Before You Leap)\ndef get_lbyl(data, key):\n    if key in data:\n        return data[key]\n    return "not found"\n\n# EAFP (Easier to Ask Forgiveness than Permission)\ndef get_eafp(data, key):\n    try:\n        return data[key]\n    except KeyError:\n        return "not found"\n\n# Defensive input validation\ndef safe_sqrt(n):\n    if not isinstance(n, (int, float)):\n        raise TypeError(f"Expected number, got {type(n).__name__}")\n    if n < 0:\n        raise ValueError(f"Cannot take sqrt of negative: {n}")\n    return n ** 0.5\n\nprint(safe_sqrt(9))    # 3.0\nprint(safe_sqrt(-1))   # raises ValueError',
  },
  {
    type: 'theory',
    title: 'Debugging Strategies 🗺️',
    text: 'Beyond print statements, experienced programmers use proven strategies to locate bugs systematically. The goal is always the same: reduce the search space until you\'ve isolated the exact line that causes the problem.',
    bullets: [
      '🦆 Rubber duck debugging - explain the code line-by-line to someone (or something). The act of explaining often reveals the bug.',
      '✂️ Binary search - split the program in half. Does the bug exist in the first half or second half? Repeat until isolated.',
      '🔁 Reproduce consistently - a bug you can reliably trigger is halfway fixed. Find the exact input that causes it.',
      '📖 Read error messages carefully - the answer is usually right there.',
      '↩️ Undo recent changes - if it worked before, what did you change?',
    ],
    tip: '"The most effective debugging tool is still careful thought, coupled with judiciously placed print statements." - Brian Kernighan. Before reaching for a complex debugger, re-read the failing code slowly and ask: "What do I assume, and is that assumption true?"',
    code: '# Strategy: isolate with a minimal example\n# If a 200-line function is broken, find the smallest\n# version that still reproduces the bug.\n\n# Before (complex, hard to debug):\ndef process_data(data, config, user):\n    # 50 lines of code...\n    pass\n\n# After isolating (minimal reproducer):\ndata = [1, -2, 3]\nresult = [x for x in data if x > 0]\nprint(result)   # Is this right? Yes → bug is elsewhere.\n# Now you\'ve ruled out the filtering logic.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'An assert statement raises an _____ if the condition is False.',
    codeParts: ['# assert raises this error when condition is False:\n# ', '\n\nassert 2 + 2 == 4, "Math is broken"  # passes fine\n# assert 2 + 2 == 5  → raises this error'],
    answer: 'AssertionError',
    tiles: ['AssertionError', 'ValueError', 'RuntimeError', 'TypeError'],
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding! You now have a professional understanding of debugging and error handling.\n\n✅ Three types - Syntax, Runtime (Exception), Logic errors\n✅ Syntax errors - grammar violations; Python won\'t run the file\n✅ Reading tracebacks - start at the bottom, work up\n✅ Common exceptions - NameError, TypeError, ValueError, IndexError, KeyError, ZeroDivisionError\n✅ Logic errors - no crash, but wrong output; trace carefully\n✅ try / except - catch exceptions and recover gracefully\n✅ Specific exceptions - except ValueError: beats bare except:\n✅ else - runs only when try succeeded\n✅ finally - ALWAYS runs; use for cleanup\n✅ raise - signal errors from your own code\n✅ print() debugging - inspect values and trace execution\n✅ assert - enforce assumptions during development\n✅ Defensive programming - LBYL vs EAFP; validate at boundaries\n✅ Debugging strategies - rubber duck, binary search, minimal repro',
    code: '# Error handling all together\ndef safe_divide(a, b):\n    """Divide a by b with full error handling."""\n    try:\n        assert isinstance(a, (int, float)), "a must be a number"\n        assert isinstance(b, (int, float)), "b must be a number"\n        if b == 0:\n            raise ValueError("Cannot divide by zero")\n        result = a / b\n    except AssertionError as e:\n        print(f"Input error: {e}")\n        return None\n    except ValueError as e:\n        print(f"Value error: {e}")\n        return None\n    else:\n        print(f"{a} / {b} = {result}")\n        return result\n    finally:\n        print("--- done ---")\n\nsafe_divide(10, 2)\nsafe_divide(10, 0)',
  },
];

function CodeDisplay({ slide, selected, feedback }) {
  if (slide.type === 'fillblank') {
    const [before, after] = slide.codeParts;
    const blankColor = feedback === 'correct' ? '#4ade80'
      : feedback === 'wrong' ? '#f87171'
      : selected ? '#c4b5fd' : '#94a3b8';
    const borderColor = feedback === 'correct' ? '#4ade80'
      : feedback === 'wrong' ? '#f87171'
      : '#7c3aed';

    return (
      <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.95rem', lineHeight: 1.8, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', whiteSpace: 'pre-wrap' }}>
        <span style={{ color: '#e2e8f0' }}>{before}</span>
        <span style={{
          display: 'inline-block',
          minWidth: 90, padding: '1px 10px',
          borderBottom: `2.5px solid ${borderColor}`,
          color: blankColor,
          fontWeight: 700, textAlign: 'center',
          transition: 'color 0.2s, border-color 0.2s',
          verticalAlign: 'middle',
        }}>
          {selected || '    '}
        </span>
        <span style={{ color: '#e2e8f0' }}>{after}</span>
      </div>
    );
  }

  return (
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.83rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {slide.code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(f"[^"]*"|f'[^']*'|\"[^"]*\"|'[^']*'|print|input|len|type|int|float|str|bool|isinstance|all|sum|try|except|else|finally|raise|assert|pass|def|return|if|elif|for|while|break|continue|and|or|not|in|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^f["']/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|len|type|int|float|str|bool|isinstance|all|sum)$/.test(tok)) return <span key={j} style={{ color: '#61afef' }}>{tok}</span>;
                if (/^(try|except|else|finally|raise|assert|pass)$/.test(tok)) return <span key={j} style={{ color: '#e5c07b' }}>{tok}</span>;
                if (/^(def|return|if|elif|for|while|break|continue|and|or|not|in)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
                if (/^(True|False|None)$/.test(tok)) return <span key={j} style={{ color: '#f78c6c' }}>{tok}</span>;
                if (/^\d+\.?\d*$/.test(tok)) return <span key={j} style={{ color: '#f78c6c' }}>{tok}</span>;
                return <span key={j} style={{ color: '#e2e8f0' }}>{tok}</span>;
              })}
            </div>
          );
        })}
      </pre>
    </div>
  );
}

export default function CSIntroProgDebuggingLessonPage() {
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
      setTimeout(() => {
        setFeedback(null);
        setSelected(null);
      }, 900);
    }
  }

  const contentStyle = {
    transition: 'opacity 0.28s ease, transform 0.28s ease',
    opacity: sliding ? 0 : 1,
    transform: sliding
      ? slideOut ? 'translateX(-32px)' : 'translateX(32px)'
      : 'translateX(0)',
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans',sans-serif", display: 'flex', flexDirection: 'column' }}>

      <header style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem', position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <Link to="/courses/cs/intro-to-programming" style={{ color: '#365314', fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
        <div style={{ flex: 1, height: 12, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${progress}%`,
            background: 'linear-gradient(90deg,#84cc16,#365314)',
            borderRadius: 999, transition: 'width 0.45s ease',
          }} />
        </div>
        <div style={{ display: 'flex', gap: 3, flexShrink: 0 }}>
          {Array.from({ length: MAX_HEARTS }, (_, i) => (
            <span key={i} style={{ fontSize: '1.05rem', opacity: i < hearts ? 1 : 0.18, transition: 'opacity 0.3s' }}>❤️</span>
          ))}
        </div>
      </header>

      <main style={{ flex: 1, maxWidth: 620, margin: '0 auto', width: '100%', padding: '2rem 1.5rem 2.5rem', display: 'flex', flexDirection: 'column', ...contentStyle }}>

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
          <p style={{ fontSize: '0.97rem', color: '#475569', margin: '0 0 1.2rem', lineHeight: 1.75, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {slide.bullets && (
          <ul style={{ margin: '0 0 1.2rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {slide.bullets.map((b, i) => (
              <li key={i} style={{
                fontSize: '0.87rem', color: '#334155', lineHeight: 1.5,
                background: '#f1f5f9', borderRadius: 10,
                padding: '0.5rem 0.9rem',
                borderLeft: '3px solid #84cc16',
              }}>
                {b}
              </li>
            ))}
          </ul>
        )}

        {slide.tip && (
          <div style={{
            background: '#f0fdf4', border: '1.5px solid #86efac',
            borderRadius: 12, padding: '0.7rem 1rem',
            marginBottom: '1.2rem', display: 'flex', gap: '0.6rem', alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: 1 }}>💡</span>
            <p style={{ margin: 0, fontSize: '0.87rem', color: '#166534', lineHeight: 1.6 }}>{slide.tip}</p>
          </div>
        )}

        {(slide.code || slide.codeParts) && (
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
            {feedback === 'correct' ? '✅ Correct! Nice work!' : '❌ Not quite - try again!'}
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
                    padding: '0.6rem 1.15rem',
                    borderRadius: 10,
                    border: `2px solid ${isSelected ? '#84cc16' : '#e2e8f0'}`,
                    background: isSelected ? '#f7fee7' : '#fff',
                    color: isSelected ? '#365314' : '#1e293b',
                    fontWeight: 700, fontSize: '0.9rem',
                    cursor: 'pointer',
                    fontFamily: "'Fira Code','Courier New',monospace",
                    boxShadow: isSelected ? '0 0 0 3px rgba(132,204,22,0.2)' : '0 2px 4px rgba(0,0,0,0.06)',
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
              background: 'linear-gradient(135deg,#84cc16,#365314)',
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: '0 4px 0 #1a2e05,0 6px 20px rgba(84,130,22,0.3)',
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
              background: selected && !feedback ? 'linear-gradient(135deg,#84cc16,#365314)' : '#e2e8f0',
              color: selected && !feedback ? '#fff' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback ? '0 4px 0 #1a2e05,0 6px 20px rgba(84,130,22,0.3)' : 'none',
              transition: 'all 0.2s ease',
              letterSpacing: '0.01em', fontFamily: 'inherit',
            }}
            onClick={checkAnswer}
            disabled={!selected || !!feedback}
          >
            Check Answer
          </button>
        )}

        {slide.type === 'complete' && (
          <button
            style={{
              width: '100%', padding: '0.95rem',
              background: 'linear-gradient(135deg,#84cc16,#365314)',
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: '0 4px 0 #1a2e05,0 6px 20px rgba(84,130,22,0.3)',
              letterSpacing: '0.01em', fontFamily: 'inherit',
            }}
            onClick={() => {
              localStorage.setItem('intro_prog_debugging_done', '1');
              navigate('/courses/cs/intro-to-programming');
            }}
          >
            Back to Intro to Programming 🎉
          </button>
        )}

      </main>
    </div>
  );
}
