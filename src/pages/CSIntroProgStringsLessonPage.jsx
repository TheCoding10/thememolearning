import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What is a String? 🔤',
    text: 'A string is an ordered sequence of characters - letters, digits, spaces, punctuation, emojis, anything you can type. In Python, strings are surrounded by single or double quotes, and both work identically.\n\nStrings are one of the most used data types in all of programming. Every username, message, URL, file path, and piece of user-facing text is a string.',
    bullets: [
      '📜 Ordered sequence - characters have positions (indices)',
      '🔒 Immutable - you cannot change a character in place',
      '🎨 Any character - letters, digits, spaces, symbols, emojis',
      '🔢 Zero-indexed - first character is at position 0',
    ],
    tip: 'Python has no separate "character" type like C or Java. A single character is just a string of length 1. type("a") → <class \'str\'>',
    code: '# Both quote styles produce identical strings\ngreeting = "Hello, World!"\ngreeting2 = \'Hello, World!\'\n\n# A string is a sequence of characters\nword = "Python"\nprint(len(word))     # 6\nprint(type(word))    # <class \'str\'>\n\n# Strings can hold any characters\nmixed = "Hello 123 !@# 🐍"',
  },
  {
    type: 'theory',
    title: 'Creating Strings & Escape Characters 🪄',
    text: 'You can create strings with single quotes, double quotes, or triple quotes (for multiline text). Escape sequences let you embed special characters that would otherwise be hard to type or would break the string.',
    bullets: [
      '\\n  - newline (move to next line)',
      '\\t  - tab (horizontal indent)',
      '\\\\  - literal backslash',
      '\\\' or \\"  - literal quote inside a string',
      'r"path\\to\\file"  - raw string, backslashes not escaped',
    ],
    tip: 'Use double quotes when your string contains a single quote: "don\'t". Use single quotes when it contains a double quote: \'He said "hi"\'. Or use a backslash to escape: "He said \\"hi\\"".',
    code: '# Single and double quotes\nname = "Alice"\ncity = \'Paris\'\n\n# Escape sequences\nprint("Line 1\\nLine 2")   # newline\nprint("Name:\\tAlice")     # tab\nprint("It\'s fine")        # apostrophe\nprint("She said \\"hi\\"")  # quotes inside\n\n# Raw string - backslash is literal\npath = r"C:\\Users\\Alice\\docs"\nprint(path)   # C:\\Users\\Alice\\docs',
  },
  {
    type: 'theory',
    title: 'Multiline Strings 📄',
    text: 'Triple quotes - either """ or \'\'\' - let a string span multiple lines without escape characters. Every newline you type inside them is preserved in the string.\n\nTriple-quoted strings are also used for docstrings - the documentation comments inside functions and classes.',
    bullets: [
      '"""...""" or \'\'\'...\'\'\'  - spans multiple lines',
      '↩️ Newlines preserved exactly as typed',
      '📝 Used for docstrings inside functions',
      '🔲 Useful for long messages, SQL queries, HTML templates',
    ],
    tip: 'Triple-quoted strings include any leading whitespace on each line. If indentation looks odd, use textwrap.dedent() to strip the common leading whitespace.',
    code: 'message = """Dear Alice,\n\nThank you for your message.\nWe will reply soon.\n\nBest,\nBob"""\n\nprint(message)\n# Dear Alice,\n#\n# Thank you for your message.\n# We will reply soon.\n#\n# Best,\n# Bob',
  },
  {
    type: 'theory',
    title: 'Indexing & Slicing Strings ✂️',
    text: 'Strings behave just like lists for indexing and slicing. Use square brackets to access individual characters by position. Use start:stop to extract a substring, and start:stop:step to skip characters.',
    bullets: [
      's[0]      - first character',
      's[-1]     - last character',
      's[1:4]    - characters at index 1, 2, 3',
      's[::-1]   - entire string reversed',
      's[::2]    - every other character',
    ],
    tip: 'Remember: the stop index is excluded. s[1:4] gives characters at positions 1, 2, and 3 - not 4. This is consistent with range() and list slicing.',
    code: 'word = "Python"\n#       P y t h o n\n#       0 1 2 3 4 5\n\nprint(word[0])      # P\nprint(word[-1])     # n\nprint(word[1:4])    # yth\nprint(word[:2])     # Py   (first two)\nprint(word[3:])     # hon  (from index 3 to end)\nprint(word[::-1])   # nohtyP  (reversed)\nprint(word[::2])    # Pto  (every other char)',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Extract the first 3 characters from the string "Programming".',
    codeParts: ['s = "Programming"\nfirst_three = s[', '3]\nprint(first_three)  # Pro'],
    answer: ':',
    tiles: [':', '0:', '0,', '0..'],
  },
  {
    type: 'theory',
    title: 'Concatenation & Repetition ➕',
    text: 'The + operator joins two strings together (concatenation). The * operator repeats a string a given number of times. Both always produce a brand-new string - the originals are unchanged because strings are immutable.',
    bullets: [
      '"Hello" + " " + "World" → "Hello World"',
      '"Ha" * 3                → "HaHaHa"',
      'str += " more"          - reassign to append',
      '⚠️ Cannot + a string and a number: "Age: " + 25 → TypeError',
      '✅ Convert first: "Age: " + str(25) → "Age: 25"',
    ],
    tip: 'Building a string by concatenating in a loop is slow because each + creates a new string. For many pieces, use "".join(list_of_parts) - it\'s much faster and is the Pythonic idiom.',
    code: 'first = "Hello"\nlast = "World"\n\n# Concatenation\nfull = first + ", " + last + "!"\nprint(full)      # Hello, World!\n\n# Repetition\nline = "-" * 20\nprint(line)      # --------------------\n\n# Building up with +=\nresult = ""\nfor word in ["one", "two", "three"]:\n    result += word + " "\nprint(result.strip())  # one two three',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Join the two strings with a space between them.',
    codeParts: ['first = "Hello"\nlast = "Alice"\ngreeting = first + " " ', ' last\nprint(greeting)  # Hello Alice'],
    answer: '+',
    tiles: ['+', '&', ',', '++'],
  },
  {
    type: 'theory',
    title: 'Case Methods 🔠',
    text: 'Python strings have built-in methods for transforming letter case. These are essential for normalising user input - if you compare "Python" and "python" directly they are NOT equal, but lowercasing both first makes the comparison case-insensitive.',
    bullets: [
      '.upper()      - ALL UPPERCASE',
      '.lower()      - all lowercase',
      '.title()      - Title Case Every Word',
      '.capitalize() - First letter uppercase, rest lower',
      '.swapcase()   - sWAP eVERY lETTER\'s cASE',
      '.isupper() / .islower() - check current case',
    ],
    tip: 'Case-insensitive comparison: if user_input.lower() == "yes": is more robust than if user_input == "yes": because it handles "YES", "Yes", "yEs" etc.',
    code: 'text = "hello, WORLD!"\n\nprint(text.upper())       # HELLO, WORLD!\nprint(text.lower())       # hello, world!\nprint(text.title())       # Hello, World!\nprint(text.capitalize())  # Hello, world!\nprint(text.swapcase())    # HELLO, world!\n\n# Case-insensitive comparison\nanswer = "YES"\nif answer.lower() == "yes":\n    print("Confirmed!")',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Convert the username to all lowercase for comparison.',
    codeParts: ['username = "AlIcE"\nnormalised = username.', '()\nprint(normalised)  # alice'],
    answer: 'lower',
    tiles: ['lower', 'upper', 'title', 'strip'],
  },
  {
    type: 'theory',
    title: 'Stripping Whitespace & Replacing 🧹',
    text: 'Whitespace (spaces, tabs, newlines) at the start or end of a string is one of the most common sources of bugs when processing user input or reading files. The strip family removes it instantly.\n\nreplace() swaps every occurrence of one substring for another - a simple but powerful text transformation tool.',
    bullets: [
      '.strip()        - remove whitespace from both ends',
      '.lstrip()       - remove from left end only',
      '.rstrip()       - remove from right end only',
      '.strip("xy")    - remove specific characters from ends',
      '.replace(a, b)  - replace ALL occurrences of a with b',
      '.replace(a,b,n) - replace at most n occurrences',
    ],
    tip: 'Always strip() user input before storing or comparing it. Users accidentally add trailing spaces constantly. input().strip() as a habit will save you hours of confusing bugs.',
    code: 'raw = "   hello world   "\n\nprint(raw.strip())    # "hello world"\nprint(raw.lstrip())   # "hello world   "\nprint(raw.rstrip())   # "   hello world"\n\n# Replace\nsentence = "I love cats. Cats are great."\nprint(sentence.replace("cats", "dogs"))\n# I love dogs. dogs are great.\n\n# Replace only first occurrence\nprint(sentence.replace("Cats", "Dogs", 1))\n# I love cats. Dogs are great.',
  },
  {
    type: 'theory',
    title: 'Finding Substrings 🔍',
    text: 'Python gives you several ways to search inside a string. The in operator is the fastest for a simple yes/no check. find() returns the exact position (or -1 if not found). index() is the same but raises ValueError if missing.',
    bullets: [
      '"sub" in s        - True/False membership check',
      's.find("sub")     - first index of sub, or -1',
      's.rfind("sub")    - last index of sub, or -1',
      's.index("sub")    - like find but raises ValueError',
      's.count("sub")    - number of non-overlapping occurrences',
      's.startswith("x") - True if string begins with x',
      's.endswith("x")   - True if string ends with x',
    ],
    tip: 'Use in for simple existence checks - it\'s the most readable. Use find() when you need the position but want to handle "not found" yourself. Use index() only when missing is genuinely an error.',
    code: 'email = "alice@example.com"\n\n# Membership\nprint("@" in email)          # True\nprint("gmail" in email)      # False\n\n# Position\nprint(email.find("@"))       # 5\nprint(email.find("xyz"))     # -1  (not found)\n\n# Count\ntext = "banana"\nprint(text.count("an"))      # 2\n\n# Start / end checks\nprint(email.startswith("alice"))  # True\nprint(email.endswith(".com"))     # True',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Check if the word "Python" appears anywhere in the sentence.',
    codeParts: ['sentence = "I love Python programming"\nif "Python" ', ' sentence:\n    print("Found it!")'],
    answer: 'in',
    tiles: ['in', '==', 'find', 'has'],
  },
  {
    type: 'theory',
    title: 'split() and join() 🔪🔗',
    text: 'split() breaks a string into a list of substrings by cutting at a delimiter. join() does the reverse - it combines a list of strings into one string using a separator.\n\nTogether they are the core of text parsing. CSV rows, file paths, sentences, and command-line arguments are all handled with split/join.',
    bullets: [
      's.split(",")    - split on commas → list of parts',
      's.split()       - split on ANY whitespace, removes extras',
      's.split(",", 2) - split at most 2 times',
      '"sep".join(lst) - join list into string with sep between',
      '" ".join(lst)   - join words with spaces',
      '"".join(lst)    - join with no separator',
    ],
    tip: 'Note the order: join() is a string method called on the separator, not the list. So it\'s ", ".join(items), not items.join(", "). This trips up almost every beginner at first.',
    code: '# split - string → list\nsentence = "Python is fun"\nwords = sentence.split()\nprint(words)          # [\'Python\', \'is\', \'fun\']\n\ncsv_row = "Alice,25,Paris"\nfields = csv_row.split(",")\nprint(fields)         # [\'Alice\', \'25\', \'Paris\']\n\n# join - list → string\nfruits = ["apple", "banana", "cherry"]\nresult = ", ".join(fruits)\nprint(result)         # apple, banana, cherry\n\n# Reverse of split\noriginal = " ".join(words)\nprint(original)       # Python is fun',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Join the list of words into a single string separated by spaces.',
    codeParts: ['words = ["Hello", "from", "Python"]\nsentence = " ".', '(words)\nprint(sentence)  # Hello from Python'],
    answer: 'join',
    tiles: ['join', 'split', 'merge', 'concat'],
  },
  {
    type: 'theory',
    title: 'Checking String Content ✅',
    text: 'Python provides a family of is___() methods that check what kind of characters a string contains. They all return True or False and are invaluable for validating user input before processing it.',
    bullets: [
      '.isdigit()   - True if ALL characters are digits (0–9)',
      '.isalpha()   - True if ALL characters are letters',
      '.isalnum()   - True if ALL chars are letters or digits',
      '.isspace()   - True if ALL characters are whitespace',
      '.isnumeric() - like isdigit but includes ², ½ etc.',
      '.isidentifier() - True if valid Python variable name',
    ],
    tip: 'isdigit() returns False for "-5" or "3.14" - they contain non-digit characters. To check if a string is a valid number (including negatives and decimals), use a try/except around float(s) instead.',
    code: 'print("12345".isdigit())    # True\nprint("3.14".isdigit())     # False  (dot!)\nprint("hello".isalpha())    # True\nprint("hello123".isalpha()) # False  (digits!)\nprint("hello123".isalnum()) # True\nprint("   ".isspace())      # True\n\n# Validate input before converting\nage_input = "25"\nif age_input.isdigit():\n    age = int(age_input)\n    print("Age:", age)\nelse:\n    print("Invalid age")',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Which method checks if every character in the string is a digit?',
    codeParts: ['user_input = "42"\nif user_input.', '():\n    print("Valid number!")'],
    answer: 'isdigit',
    tiles: ['isdigit', 'isalpha', 'isalnum', 'isnumeric'],
  },
  {
    type: 'theory',
    title: 'f-strings - Formatted String Literals ✨',
    text: 'f-strings (introduced in Python 3.6) are the modern, cleanest way to embed variables and expressions directly inside a string. Prefix the string with f and put variables or expressions inside curly braces {}.\n\nThey replaced the older % formatting and .format() method and are now the standard Pythonic approach.',
    bullets: [
      'f"Hello {name}" - embed any variable',
      'f"{2 + 2}"      - any expression works',
      'f"{price:.2f}"  - format to 2 decimal places',
      'f"{name!u}"     - apply conversion (!r, !s, !a)',
      'f"{value:>10}"  - right-align in a field of width 10',
      'f"{n:04d}"      - pad with zeros: 007',
    ],
    tip: 'f-strings are evaluated at runtime - the expression inside {} is actually executed. f"{x * 2}" computes the multiplication. You can even call functions: f"{name.upper()}".',
    code: 'name = "Alice"\nage = 25\nbalance = 1234.5678\n\n# Basic embedding\nprint(f"Hello, {name}!")\nprint(f"{name} is {age} years old")\n\n# Expressions\nprint(f"Next year: {age + 1}")\nprint(f"Uppercase: {name.upper()}")\n\n# Number formatting\nprint(f"Balance: ${balance:.2f}")  # $1234.57\nprint(f"PI: {3.14159:.3f}")        # PI: 3.142\n\n# Alignment (width 10)\nlabel = "left"\nprint(f"{label:<10}|")   # left-align\nprint(f"{label:>10}|")   # right-align',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Complete the f-string to embed the variable score.',
    codeParts: ['score = 95\nmessage = ', '"Your score is {score}!"\nprint(message)  # Your score is 95!'],
    answer: 'f',
    tiles: ['f', 'r', 'b', 's'],
  },
  {
    type: 'theory',
    title: 'String Immutability 🔒',
    text: 'Strings in Python are immutable - once created, you cannot change any character in place. Trying to assign to an index raises a TypeError.\n\nInstead, every string method and operation returns a NEW string. The original is never modified. This is why you must always assign the result: text = text.upper(), not just text.upper().',
    bullets: [
      '❌ s[0] = "J" → TypeError: str does not support item assignment',
      '✅ s = "J" + s[1:] → create a new string',
      '✅ s = s.replace("H", "J") → returns a new string',
      '🔄 All methods return new strings - originals unchanged',
      '🗑️ Original is garbage-collected when no variable holds it',
    ],
    tip: 'This is the most common beginner mistake with strings: forgetting to capture the return value. name.strip() does nothing on its own - you must write name = name.strip() to keep the result.',
    code: 'word = "Hello"\n\n# This CRASHES:\n# word[0] = "J"  → TypeError\n\n# Correct: build a new string\nnew_word = "J" + word[1:]\nprint(new_word)   # Jello\nprint(word)       # Hello  ← original untouched\n\n# Methods return new strings\nresult = word.upper()\nprint(result)     # HELLO\nprint(word)       # Hello  ← still unchanged\n\n# Must reassign to keep the change\nword = word.lower()\nprint(word)       # hello',
  },
  {
    type: 'theory',
    title: 'Common Text Processing Patterns 🛠️',
    text: 'Putting it all together - here are four classic text-processing tasks that combine the methods you\'ve learned. These patterns appear constantly in real programs: validating input, parsing data, counting things, and checking properties.',
    bullets: [
      '🔐 Validate email - check for @ and a dot after it',
      '📊 Count word frequency - split then count',
      '🔁 Palindrome check - s == s[::-1]',
      '📋 Parse CSV line - split(",") then strip each field',
    ],
    tip: 'For serious text processing - emails, phone numbers, dates - use the re module (regular expressions). It handles complex pattern matching that string methods can\'t. You\'ll learn it later; for now, string methods cover 80% of everyday cases.',
    code: '# 1. Validate an email (basic)\nemail = "  alice@example.com  "\nemail = email.strip().lower()\nvalid = "@" in email and email.endswith((".com",".org",".net"))\nprint(valid)   # True\n\n# 2. Word count\ntext = "the cat sat on the mat the cat"\ncounts = {}\nfor word in text.split():\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)  # {\'the\': 3, \'cat\': 2, ...}\n\n# 3. Palindrome\ndef is_palindrome(s):\n    s = s.lower().replace(" ", "")\n    return s == s[::-1]\nprint(is_palindrome("racecar"))     # True\nprint(is_palindrome("A man a plan a canal Panama"))  # True\n\n# 4. Parse CSV row\nrow = " Alice , 25 , Paris "\nfields = [f.strip() for f in row.split(",")]\nprint(fields)  # [\'Alice\', \'25\', \'Paris\']',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Excellent! You now have a thorough understanding of strings and text processing.\n\n✅ Strings - immutable ordered sequences of characters\n✅ Quotes - single, double, triple; escape with \\\n✅ Multiline strings - triple quotes preserve newlines\n✅ Indexing & slicing - s[i], s[-1], s[start:stop:step]\n✅ Concatenation - + joins, * repeats\n✅ Case - upper(), lower(), title(), capitalize()\n✅ Stripping - strip(), lstrip(), rstrip()\n✅ Replacing - replace(old, new, count)\n✅ Finding - in, find(), rfind(), count(), startswith(), endswith()\n✅ Splitting & joining - split(sep), "sep".join(list)\n✅ Validation - isdigit(), isalpha(), isalnum(), isspace()\n✅ f-strings - f"{var:.2f}" for clean formatted output\n✅ Immutability - methods return NEW strings; always reassign\n✅ Patterns - palindrome, CSV parsing, word count, email check',
    code: '# Strings in action\ndef clean_and_greet(raw_name):\n    """Normalise a name and return a greeting."""\n    name = raw_name.strip().title()\n    if not name.replace(" ", "").isalpha():\n        return "Invalid name"\n    return f"Welcome, {name}! ({len(name)} chars)"\n\nprint(clean_and_greet("  alice  "))    # Welcome, Alice! (5 chars)\nprint(clean_and_greet("BOB SMITH"))   # Welcome, Bob Smith! (9 chars)\nprint(clean_and_greet("  abc123  "))  # Invalid name',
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
    <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace", fontSize: '0.83rem', lineHeight: 1.75, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', overflowX: 'auto' }}>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {slide.code.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          if (isComment) return <div key={i} style={{ color: '#6a737d', fontStyle: 'italic' }}>{line}</div>;
          const tokens = line.split(/(f"[^"]*"|f'[^']*'|r"[^"]*"|r'[^']*'|"""[\s\S]*?"""|\"[^"]*\"|'[^']*'|print|input|len|type|int|float|str|bool|range|list|sorted|def|return|if|elif|else|for|while|and|or|not|in|True|False|None|upper|lower|title|capitalize|swapcase|strip|lstrip|rstrip|replace|find|rfind|index|count|startswith|endswith|split|join|isdigit|isalpha|isalnum|isspace|isupper|islower|get|\b\d+\.?\d*\b)/g);
          return (
            <div key={i}>
              {tokens.map((tok, j) => {
                if (/^f["']/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^r["']/.test(tok)) return <span key={j} style={{ color: '#e5c07b' }}>{tok}</span>;
                if (/^\"[^"]*\"$|^'[^']*'$/.test(tok)) return <span key={j} style={{ color: '#98c379' }}>{tok}</span>;
                if (/^(print|input|len|type|int|float|str|bool|range|list|sorted)$/.test(tok)) return <span key={j} style={{ color: '#61afef' }}>{tok}</span>;
                if (/^(upper|lower|title|capitalize|swapcase|strip|lstrip|rstrip|replace|find|rfind|index|count|startswith|endswith|split|join|isdigit|isalpha|isalnum|isspace|isupper|islower|get)$/.test(tok)) return <span key={j} style={{ color: '#56b6c2' }}>{tok}</span>;
                if (/^(def|return|if|elif|else|for|while|and|or|not|in)$/.test(tok)) return <span key={j} style={{ color: '#c792ea' }}>{tok}</span>;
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

export default function CSIntroProgStringsLessonPage() {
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
                fontFamily: /^\.(upper|lower|title|strip|replace|find|split|join|is)|^f"|^s\[|^"[^"]+"\s*(→|\+)|^\\/.test(b.trim())
                  ? "'Fira Code','Courier New',monospace" : 'inherit',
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
              localStorage.setItem('intro_prog_strings_done', '1');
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
