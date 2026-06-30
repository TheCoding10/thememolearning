import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is a Function? 🔧',
    text: 'A function is a named, reusable block of code that performs a specific task. Instead of writing the same logic over and over, you define it once and call it by name whenever you need it.\n\nYou\'ve already used functions - print(), len(), type(), and range() are all built-in functions Python provides. Now you\'ll learn to write your own.',
    bullets: [
      '📦 Groups related code under a single name',
      '♻️ Write once, call many times - eliminates repetition',
      '🧩 Breaks big problems into small, manageable pieces',
      '🐛 Easier to test and debug than one giant block of code',
    ],
    tip: 'Functions are the foundation of all programming. Every real program - a web app, a game, an AI model - is thousands of functions calling each other. Master this and you can build anything.',
    code: '# Built-in functions you already know\nprint("Hello")          # print is a function\nlength = len("Python")  # len is a function\nkind = type(42)         # type is a function\n\n# Your own function - defined once, used many times\ndef greet():\n    print("Hello, World!")\n\ngreet()   # Hello, World!\ngreet()   # Hello, World!\ngreet()   # Hello, World!',
  },
  {
    type: 'theory',
    title: 'Defining a Function - def 📝',
    text: 'You create a function with the def keyword followed by a name, parentheses, and a colon. The indented block below it is the function body - the code that runs when the function is called.\n\nImportant: defining a function does NOT run it. It just tells Python "here\'s a recipe named X." Nothing happens until you call it.',
    bullets: [
      'def - keyword that starts every function definition',
      'Function name - follows the same snake_case rules as variables',
      '() - parentheses hold parameters (can be empty)',
      ': - colon opens the indented body block',
    ],
    tip: 'A function body must have at least one line. If you want an empty placeholder function, use pass: def do_nothing(): pass',
    code: '# Anatomy of a function definition\ndef say_hello():\n    print("Hello!")\n    print("Nice to meet you.")\n\n# Nothing has run yet - we only defined the function\n# Now call it:\nsay_hello()\n# Hello!\n# Nice to meet you.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'What keyword do you use to define a function in Python?',
    codeParts: ['', ' add_numbers():\n    print(1 + 2)'],
    answer: 'def',
    tiles: ['def', 'func', 'function', 'define'],
  },
  {
    type: 'theory',
    title: 'Calling a Function 📞',
    text: 'Calling a function means running it. You call a function by writing its name followed by parentheses. Python jumps into the function body, runs every line, then comes back to where you called it and continues.\n\nYou can call a function as many times as you want - each call is a fresh, independent run.',
    bullets: [
      'name() - the parentheses are required to call',
      '⬇️ Python jumps into the body, runs it top to bottom',
      '⬆️ When body finishes, Python returns to the caller',
      '🔁 Every call is independent - no shared state between calls',
    ],
    tip: 'Writing the function name WITHOUT parentheses does NOT call it - it just refers to the function object itself. greet is the object; greet() is the call. This distinction matters a lot in Python.',
    code: 'def countdown():\n    print("3")\n    print("2")\n    print("1")\n    print("Go!")\n\ncountdown()   # runs the whole body\nprint("---")\ncountdown()   # runs it again, independently\n\n# Each call: 3, 2, 1, Go!',
  },
  {
    type: 'theory',
    title: 'Parameters & Arguments 📥',
    text: 'A parameter is a variable listed in the function definition - a placeholder for a value to be provided later. An argument is the actual value you pass when calling the function.\n\nThey refer to the same thing at different moments: parameter during definition, argument during the call.',
    bullets: [
      'Parameter - the variable name in def f(name):',
      'Argument  - the value passed in the call f("Alice")',
      '🔗 Arguments are assigned to parameters in order',
      '⚠️ Passing the wrong number of arguments causes a TypeError',
    ],
    tip: 'Think of parameters as the blanks on a form, and arguments as the values you fill in. The form defines what\'s needed; you supply the specifics each time you use it.',
    code: '# "name" is the parameter\ndef greet(name):\n    print("Hello,", name)\n\n# "Alice" and "Bob" are arguments\ngreet("Alice")   # Hello, Alice\ngreet("Bob")     # Hello, Bob\ngreet("World")   # Hello, World',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the function call to pass "Jordan" as the argument.',
    codeParts: ['def greet(name):\n    print("Hi,", name)\n\ngreet(', ')'],
    answer: '"Jordan"',
    tiles: ['"Jordan"', 'Jordan', 'name', '"name"'],
  },
  {
    type: 'theory',
    title: 'Multiple Parameters 📥📥',
    text: 'A function can accept any number of parameters, separated by commas. When you call it, you pass the arguments in the same order - this is called positional argument passing.\n\nEach parameter becomes a local variable inside the function that holds its corresponding argument.',
    bullets: [
      'Separate parameters with commas: def f(a, b, c):',
      '📌 Order matters - arguments match parameters left to right',
      '⚠️ Too few or too many arguments raises a TypeError',
      '🔢 No limit on how many parameters a function can have',
    ],
    tip: 'Aim for functions with 3 or fewer parameters. If you need more, consider grouping related values into a dictionary or object - it makes calls much clearer.',
    code: 'def add(a, b):\n    print(a + b)\n\nadd(3, 5)     # 8\nadd(10, 20)   # 30\n\ndef describe(name, age, city):\n    print(name, "is", age, "years old, from", city)\n\ndescribe("Alice", 25, "Paris")  # Alice is 25 years old, from Paris\ndescribe("Bob", 30, "Tokyo")    # Bob is 30 years old, from Tokyo',
  },
  {
    type: 'theory',
    title: 'The return Statement 📤',
    text: 'So far our functions print things but don\'t produce a usable value. The return statement sends a value back to the caller - the function call expression evaluates to that value.\n\nAs soon as Python hits return, the function stops immediately. Any lines after return are never reached.',
    bullets: [
      'return <value> - sends the value back to the caller',
      '⏹️ Function stops the moment return is reached',
      '❌ Lines after return are dead code - never executed',
      'None - a function with no return statement returns None',
    ],
    tip: 'return is what makes functions composable. Without it, a function is like a vending machine that makes noise but never gives you your snack. With it, you get a result you can actually use.',
    code: 'def add(a, b):\n    return a + b\n\nresult = add(3, 5)   # result = 8\nprint(result)         # 8\n\n# You can use the return value directly\nprint(add(10, 20))   # 30\nprint(add(1, 1) * 5) # 10\n\n# Early return\ndef is_adult(age):\n    if age >= 18:\n        return True\n    return False',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the function so it sends the result back to the caller.',
    codeParts: ['def multiply(a, b):\n    ', ' a * b\n\nprint(multiply(3, 4))  # 12'],
    answer: 'return',
    tiles: ['return', 'print', 'give', 'send'],
  },
  {
    type: 'theory',
    title: 'return vs print - Key Difference 🖨️ vs 📤',
    text: 'This is one of the most common points of confusion for beginners. print() displays a value on the screen but the function still returns None. return sends a value back so you can store it, pass it to another function, or use it in a calculation.\n\nIf a function uses print instead of return, you cannot use its "result" in further computation.',
    bullets: [
      'print(x) → shows x on screen, function returns None',
      'return x  → sends x back, nothing shown automatically',
      '🚫 result = print_add(3,5) gives you None, not 8',
      '✅ result = return_add(3,5) gives you 8',
    ],
    tip: 'Rule of thumb: use return when the caller needs the value. Use print only for debugging or final output to the user. A well-designed function returns a value; the caller decides whether to print it.',
    code: '# ❌ Only prints - caller gets None\ndef bad_add(a, b):\n    print(a + b)\n\nresult = bad_add(3, 5)   # shows 8\nprint(result)             # None ← lost!\n\n# ✅ Returns - caller gets the value\ndef good_add(a, b):\n    return a + b\n\nresult = good_add(3, 5)  # nothing shown\nprint(result)             # 8 ← usable!',
  },
  {
    type: 'theory',
    title: 'Default Parameter Values 🎛️',
    text: 'You can give a parameter a default value. If the caller doesn\'t pass an argument for that parameter, Python uses the default. If they do pass one, the default is overridden.\n\nDefault parameters must come after all required parameters in the definition.',
    bullets: [
      'Syntax: def f(name, greeting="Hello"):',
      '🎯 Default used when argument is omitted',
      '🔄 Caller can still override the default by passing a value',
      '⚠️ Required params first, default params last - always',
    ],
    tip: 'Never use a mutable object (list, dict) as a default value - it\'s shared across all calls and causes hard-to-find bugs. Use None as the default and create the object inside the function body instead.',
    code: 'def greet(name, greeting="Hello"):\n    print(greeting + ",", name + "!")\n\ngreet("Alice")              # Hello, Alice!\ngreet("Bob", "Hi")          # Hi, Bob!\ngreet("Carol", "Welcome")   # Welcome, Carol!\n\ndef power(base, exponent=2):\n    return base ** exponent\n\nprint(power(3))     # 9  (3²)\nprint(power(3, 3))  # 27 (3³)',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Fill in a default value of 1 for the quantity parameter.',
    codeParts: ['def order(item, quantity=', '):\n    print(item, "x", quantity)\n\norder("Pizza")     # Pizza x 1\norder("Soda", 3)   # Soda x 3'],
    answer: '1',
    tiles: ['1', '0', '"1"', 'None'],
  },
  {
    type: 'theory',
    title: 'Keyword Arguments 🏷️',
    text: 'When calling a function you can pass arguments by name instead of position. These are called keyword arguments. They make call sites much more readable and let you pass arguments in any order.\n\nYou can mix positional and keyword arguments, but positional must come first.',
    bullets: [
      'Syntax: f(param_name=value)',
      '🔀 Order does not matter when using keyword args',
      '📖 Makes function calls self-documenting',
      '🔢 Can mix positional and keyword: f(a, b, c=3)',
    ],
    tip: 'Keyword arguments shine in functions with many parameters. print("a", "b", sep=", ", end="!\\n") is clearer than relying on positional order for sep and end.',
    code: 'def describe_pet(animal, name, age):\n    print(name, "is a", age, "year old", animal)\n\n# Positional - order matters\ndescribe_pet("dog", "Rex", 3)\n\n# Keyword - order doesn\'t matter\ndescribe_pet(name="Rex", age=3, animal="dog")\n\n# Mixed - positional first, keyword after\ndescribe_pet("dog", name="Rex", age=3)',
  },
  {
    type: 'theory',
    title: 'Variable Scope 🔭',
    text: 'Scope determines where a variable can be seen and used. Variables created inside a function are local - they exist only for the duration of that function call and disappear when it ends.\n\nVariables defined outside all functions are global - visible everywhere. Local variables shadow global ones with the same name inside their function.',
    bullets: [
      '🏠 Local - created inside a function, gone when it returns',
      '🌍 Global - created outside functions, visible everywhere',
      '🔭 Functions can READ globals but should not WRITE to them',
      '⚠️ Two functions can have a local x with no conflict',
    ],
    tip: 'Avoid modifying global variables from inside functions - it makes code unpredictable and hard to debug. Instead, pass the value as a parameter and return the new value. This is called "pure function" style.',
    code: 'score = 100   # global variable\n\ndef add_bonus():\n    bonus = 50    # local variable - only exists here\n    print(score)  # ✅ can READ globals\n    print(bonus)\n\nadd_bonus()       # 100, 50\nprint(score)      # 100 - unchanged\n# print(bonus)   # ❌ NameError - bonus is gone!\n\ndef update_score(current, points):\n    return current + points   # ✅ pure: no global mutation\n\nscore = update_score(score, 50)  # 150',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A variable defined inside a function is called a _____ variable.',
    codeParts: ['# A variable inside a function is:\n# ', '\ndef example():\n    x = 10   # this is a _____ variable'],
    answer: 'local',
    tiles: ['local', 'global', 'private', 'inner'],
  },
  {
    type: 'theory',
    title: 'Functions Calling Functions 🪢',
    text: 'Functions can call other functions - this is how you build complex programs from simple parts. Each function does one job well, and you compose them to solve bigger problems.\n\nThis style is called decomposition: breaking a big task into smaller, named sub-tasks.',
    bullets: [
      '🧩 Each function does one specific job',
      '🔗 Call other functions from inside a function body',
      '📐 The result of one function can be the argument to another',
      '🔍 Easier to test - verify each piece individually',
    ],
    tip: 'f(g(x)) passes the return value of g(x) directly to f as an argument, all on one line. This is called function composition and is a powerful, concise pattern.',
    code: 'def square(n):\n    return n * n\n\ndef sum_of_squares(a, b):\n    return square(a) + square(b)  # calls square twice\n\nprint(sum_of_squares(3, 4))   # 9 + 16 = 25\n\n# Nesting calls inline\nprint(square(square(2)))   # square(4) → 16\n\ndef is_even(n):\n    return n % 2 == 0\n\ndef describe(n):\n    if is_even(n):          # calls is_even\n        print(n, "is even")\n    else:\n        print(n, "is odd")',
  },
  {
    type: 'theory',
    title: 'Docstrings - Documenting Functions 📄',
    text: 'A docstring is a string literal placed as the very first line inside a function body. It describes what the function does, what its parameters mean, and what it returns. Python stores it on the function object so tools and help() can display it.\n\nGood documentation is as important as good code - it tells future readers (including future you) how to use the function.',
    bullets: [
      'Triple quotes """ """ wrap the docstring',
      'Placed as the FIRST statement in the function body',
      'help(function_name) prints it in the console',
      '📖 Describe: what it does, params, and return value',
    ],
    tip: 'One-liners fit on one line. Longer docs use three lines: summary, blank line, then details. Tools like VS Code and Jupyter show docstrings as hover tooltips - write them and they pay off immediately.',
    code: 'def add(a, b):\n    """Return the sum of a and b."""\n    return a + b\n\ndef clamp(value, minimum, maximum):\n    """\n    Clamp value to the range [minimum, maximum].\n\n    Returns minimum if value < minimum,\n    maximum if value > maximum,\n    otherwise returns value unchanged.\n    """\n    if value < minimum:\n        return minimum\n    if value > maximum:\n        return maximum\n    return value\n\nprint(clamp(15, 0, 10))  # 10',
  },
  {
    type: 'theory',
    title: 'Returning Multiple Values 📦📦',
    text: 'Python functions can return more than one value by separating them with commas. Python packs them into a tuple, and the caller can unpack them into separate variables in one line.\n\nThis is far cleaner than creating a list just to hold a couple of return values.',
    bullets: [
      'return a, b  - Python returns the tuple (a, b)',
      'x, y = f()  - unpacks both values at once',
      '🐍 This is called tuple unpacking',
      '📌 Order of return values must match order of variables',
    ],
    tip: 'You can also return a dictionary for named return values: return {"width": w, "height": h}. This is better when you have many return values or when names make the meaning clearer.',
    code: 'def min_max(numbers):\n    return min(numbers), max(numbers)\n\nlo, hi = min_max([3, 1, 9, 2, 7])\nprint("Min:", lo)   # Min: 1\nprint("Max:", hi)   # Max: 9\n\ndef divide(a, b):\n    quotient = a // b\n    remainder = a % b\n    return quotient, remainder\n\nq, r = divide(17, 5)\nprint(q, r)   # 3 2',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the unpacking to capture both return values from the function.',
    codeParts: ['def bounds():\n    return 0, 100\n\n', ', high = bounds()\nprint(low, high)   # 0 100'],
    answer: 'low',
    tiles: ['low', 'min', 'first', 'a'],
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding work! You now have a thorough understanding of functions - one of the most important concepts in all of programming.\n\n✅ def - defines a named, reusable block of code\n✅ Calling - name() runs the function body\n✅ Parameters / Arguments - inputs to the function\n✅ Multiple parameters - comma-separated, positional by default\n✅ return - sends a value back to the caller\n✅ return vs print - return gives, print only shows\n✅ Default values - def f(x=10): used when arg omitted\n✅ Keyword arguments - pass by name, any order\n✅ Scope - local vars die when function ends; prefer pure functions\n✅ Functions calling functions - decompose big problems\n✅ Docstrings - document what, params, and return\n✅ Multiple return values - return a, b → unpack with x, y = f()',
    code: '# Everything together\ndef greet(name, greeting="Hello"):\n    """Return a personalised greeting string."""\n    return f"{greeting}, {name}!"\n\ndef shout(message):\n    """Return message in uppercase with exclamation."""\n    return message.upper() + "!!!"\n\n# Composing functions\nresult = shout(greet("Jordan"))\nprint(result)   # HELLO, JORDAN!!!',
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
          minWidth: 72, padding: '1px 10px',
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
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.85rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {slide.code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/("""[\s\S]*?"""|\"[^"]*\"|'[^']*'|print|input|type|int|float|str|bool|len|range|min|max|help|def|return|if|elif|else|for|while|break|continue|and|or|not|in|True|False|None|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^"""[\s\S]*"""$/.test(tok)) return <span key={j} style={{ color: '#98c379', fontStyle: 'italic' }}>{tok}</span>;
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|type|int|float|str|bool|len|range|min|max|help)$/.test(tok)) return <span key={j} style={{ color: '#61afef' }}>{tok}</span>;
                if (/^(def|return|if|elif|else|for|while|break|continue|and|or|not|in)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function CSIntroProgFunctionsLessonPage() {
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
          <ul style={{ margin: '0 0 1.2rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {slide.bullets.map((b, i) => (
              <li key={i} style={{
                fontSize: '0.88rem', color: '#334155', lineHeight: 1.55,
                background: '#f1f5f9', borderRadius: 10,
                padding: '0.55rem 0.9rem',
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
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#166534', lineHeight: 1.6 }}>{slide.tip}</p>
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
                    fontWeight: 700, fontSize: '0.93rem',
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
              localStorage.setItem('intro_prog_functions_done', '1');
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
