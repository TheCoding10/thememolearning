import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Programming Paradigm? 🧠',
    text: 'Before we can understand Object-Oriented Programming, we need to understand what a "programming paradigm" is.\n\nA programming paradigm is a fundamental style or philosophy for structuring code - a mental model for HOW to think about and organize programs.\n\nThe major paradigms:\n  IMPERATIVE: you write step-by-step commands telling the computer exactly what to do\n    x = 1\n    x = x + 1\n    print(x)\n\n  PROCEDURAL: imperative + organize commands into named procedures/functions\n    function addOne(x) { return x + 1; }\n    print(addOne(1));\n\n  OBJECT-ORIENTED (OOP): organize code around objects that combine data + behavior\n    const counter = new Counter(1);\n    counter.increment();\n    counter.print();\n\n  FUNCTIONAL: organize code around pure functions and immutable data\n    const result = print(addOne(1));\n\nNone of these paradigms is universally "best" - they are different lenses for thinking about problems. OOP excels at modeling real-world systems, large teams, and complex state management.',
    bullets: [
      '🧠 A paradigm is a mental model for structuring code - not just a syntax style',
      '📜 Procedural: step-by-step functions; OOP: objects with data + behavior; Functional: pure functions',
      '🌍 OOP excels at modeling real-world systems and managing complexity in large codebases',
      '⚖️ No paradigm is best for everything - most modern languages support multiple paradigms',
    ],
    tip: 'Most modern languages are "multi-paradigm" - JavaScript, Python, and Java all support OOP, procedural, and functional styles simultaneously. You\'re not forced to use one paradigm exclusively. In practice, experienced developers mix paradigms: OOP for modeling domain entities (User, Order, Product), functional style for data transformations (map, filter, reduce), and procedural style for scripts and utilities.',
  },
  {
    type: 'theory',
    title: 'The History of OOP - How We Got Here 📜',
    text: 'OOP didn\'t appear out of nowhere. It was invented to solve real, painful problems that programmers encountered as software grew larger.\n\nTIMELINE OF PROGRAMMING EVOLUTION:\n\n  1940s-50s: Machine Code & Assembly\n    Programs written as raw binary or symbolic instructions.\n    Each instruction directly controls CPU registers and memory.\n    Problem: incomprehensible, unmaintainable, machine-specific.\n\n  1950s-60s: High-Level Languages (FORTRAN, COBOL, C)\n    Variables, loops, functions - abstraction over machine code.\n    Programmers could think about "compute payroll" not "MOV AX, 0x1234".\n    Problem: as programs grew to thousands of lines, spaghetti code emerged.\n\n  1960s-70s: Structured Programming (C, Pascal)\n    Functions, modules, local scope, clear control flow.\n    Problem: data and functions were still separate - functions could corrupt any data.\n\n  1960s-70s: Simula 67 - THE BIRTH OF OOP\n    Ole-Johan Dahl and Kristen Nygaard at the Norwegian Computing Center\n    invented "class" and "object" to simulate physical systems.\n    Simula could model ships, customers, and processes as objects with\n    both data (position, speed) and behaviors (move, stop).\n\n  1972-1980: Smalltalk - Pure OOP\n    Alan Kay at Xerox PARC - coined the term "Object-Oriented Programming"\n    Everything in Smalltalk is an object, even integers and classes.\n    Kay\'s vision: objects as "biological cells" communicating via messages.\n\n  1980s: C++ - OOP meets Systems Programming\n    Bjarne Stroustrup added classes to C.\n    OOP became practical for real-world systems programming.\n\n  1991-1995: Python and Java - OOP Goes Mainstream\n    Java made OOP the default paradigm for enterprise software.\n    Python made OOP accessible to everyone.\n\n  Today: OOP is the dominant paradigm in industry software.\n    Used in web backends, mobile apps, game engines, operating systems.',
    bullets: [
      '📜 Simula 67 (1967) by Dahl & Nygaard: invented "class" and "object" to simulate physical systems',
      '🔬 Smalltalk (1972): Alan Kay coined "Object-Oriented Programming"; everything is an object',
      '⚡ C++ (1980s): OOP meets systems programming; Bjarne Stroustrup added classes to C',
      '🌍 Java (1995): made OOP the dominant enterprise paradigm; OOP is now the industry default',
    ],
    tip: 'Alan Kay - the person who coined "Object-Oriented Programming" - has famously said that what he meant by OOP was not classes and inheritance (which is what Java/C++ focused on), but rather "messaging" - the idea that objects communicate by sending messages to each other, completely hiding their internal state. Kay modeled this on biology: cells communicate via chemical signals without knowing each other\'s internal chemistry. Modern OOP drifted toward class hierarchies, which Kay considers a misinterpretation of his original vision. This is why you\'ll often hear "favor composition over inheritance" - that\'s actually closer to Kay\'s original intent.',
  },
  {
    type: 'theory',
    title: 'The Problem OOP Solved - Spaghetti Code 🍝',
    text: 'To appreciate OOP, you need to feel the pain of what came before it. Consider a bank account system written in procedural style:\n\n  // PROCEDURAL STYLE - data and functions are separate:\n  let accountBalance = 0;\n  let accountOwner = "";\n  let accountNumber = "";\n  let transactionHistory = [];\n\n  function deposit(amount) {\n      if (amount <= 0) { console.log("Invalid amount"); return; }\n      accountBalance += amount;\n      transactionHistory.push({ type: "deposit", amount });\n  }\n\n  function withdraw(amount) {\n      if (amount > accountBalance) { console.log("Insufficient funds"); return; }\n      accountBalance -= amount;\n      transactionHistory.push({ type: "withdraw", amount });\n  }\n\n  function getBalance() { return accountBalance; }\n\nThis looks fine for ONE account. But what happens when you need 1000 accounts?\n\n  // PROBLEM 1: How do you handle multiple accounts?\n  let account1Balance = 0, account1Owner = "";\n  let account2Balance = 0, account2Owner = "";\n  // ... repeat 998 more times? Use parallel arrays?\n  let balances = [], owners = [], numbers = [], histories = [];\n  // Nightmare to maintain.\n\n  // PROBLEM 2: Nothing prevents corruption:\n  accountBalance = -999999;  // Any code anywhere can directly corrupt the data!\n  transactionHistory = [];   // Wipe history - no protection!\n\n  // PROBLEM 3: Functions are disconnected from data:\n  deposit(500);  // Which account? The global one? What if there are 1000?\n  depositForAccount(2, 500);  // You have to pass account IDs everywhere.\n\n  // PROBLEM 4: Scaling to teams:\n  // Developer A\'s "balance" variable conflicts with Developer B\'s "balance".\n  // No natural grouping - everything is in one flat namespace.\n\nOOP solves all four problems:\n  - Multiple accounts: just create multiple objects - each has its own data\n  - Data protection: private fields - code outside the object can\'t corrupt data\n  - Functions belong to objects: account.deposit(500) - no ID needed\n  - Teams work in separate class files - natural boundaries, no conflicts',
    bullets: [
      '🍝 Procedural problem 1: multiple instances require parallel arrays or manual ID tracking - a maintenance nightmare',
      '🔓 Procedural problem 2: no data protection - any code anywhere can corrupt the balance variable directly',
      '🔗 Procedural problem 3: functions disconnected from data - must pass IDs everywhere',
      '👥 Procedural problem 4: flat namespace causes team conflicts; OOP provides natural team/file boundaries via classes',
    ],
    tip: '"Spaghetti code" gets its name because the flow of control jumps everywhere - like tangled spaghetti - making it impossible to trace what happens when. As programs grew from hundreds to thousands of lines in the 1960s and 70s, this became a serious crisis. Edsger Dijkstra wrote a famous 1968 letter titled "Go To Statement Considered Harmful" arguing against unstructured jumps. OOP can be seen as the culmination of this movement: not just removing GoTo, but giving data and functions a home together in objects, creating structure and boundaries in large programs.',
  },
  {
    type: 'theory',
    title: 'What Is Object-Oriented Programming? 🔷',
    text: 'Object-Oriented Programming (OOP) is a programming paradigm that organizes software around objects - self-contained units that bundle together:\n  1. DATA (called fields, attributes, or properties)\n  2. BEHAVIOR (called methods or functions)\n\nThe core OOP idea: model your program as a collection of interacting objects, just like the real world is a collection of interacting things.\n\nReal world → Code:\n  Real-world car:\n    Data:     color, speed, fuel level, gear\n    Behavior: accelerate(), brake(), refuel(), shiftGear()\n\n  OOP car object:\n    class Car {\n        color = "red";\n        speed = 0;\n        fuelLevel = 100;\n        gear = 1;\n\n        accelerate(amount) { this.speed += amount; this.fuelLevel -= amount * 0.1; }\n        brake(amount)      { this.speed = Math.max(0, this.speed - amount); }\n        refuel(liters)     { this.fuelLevel = Math.min(100, this.fuelLevel + liters); }\n    }\n\nReal-world bank account:\n    Data:     owner, balance, transactionHistory\n    Behavior: deposit(), withdraw(), getBalance(), getStatement()\n\n  OOP bank account:\n    class BankAccount {\n        #owner;\n        #balance = 0;\n        #history = [];\n\n        constructor(owner) { this.#owner = owner; }\n        deposit(amount)    { this.#balance += amount; this.#history.push(+amount); }\n        withdraw(amount)   { this.#balance -= amount; this.#history.push(-amount); }\n        getBalance()       { return this.#balance; }\n    }\n\n    // Now you can have 1000 accounts - each is its own self-contained object:\n    const aliceAccount = new BankAccount("Alice");\n    const bobAccount   = new BankAccount("Bob");\n    aliceAccount.deposit(500);  // Alice\'s balance\n    bobAccount.deposit(200);    // Bob\'s balance - completely separate!\n\nKey OOP terms:\n  CLASS:   the blueprint/template that defines what data and behavior an object has\n  OBJECT:  a specific instance created from a class (also called an "instance")\n  FIELD:   a piece of data stored in an object (also: attribute, property)\n  METHOD:  a function that belongs to an object and can access its data',
    bullets: [
      '🔷 OOP bundles data (fields) + behavior (methods) into objects - self-contained units',
      '🌍 Real world → code: Car has color/speed/fuel (data) + accelerate/brake (behavior)',
      '📦 Class = blueprint/template; Object = specific instance created from a class',
      '✅ 1000 bank accounts = 1000 BankAccount objects - each self-contained, no naming conflicts',
    ],
    tip: 'The phrase "self-contained" is the key insight of OOP. A BankAccount object knows its own balance, enforces its own rules (can\'t withdraw more than balance), and records its own history - without any outside coordinator. This is called "high cohesion": everything related to a bank account lives in one place. The opposite is "low cohesion": data scattered in global variables and functions scattered in different files, making it hard to understand what belongs together. OOP maximizes cohesion by physically co-locating data and the functions that operate on that data.',
  },
  {
    type: 'theory',
    title: 'Classes - The Blueprint 📐',
    text: 'A class is a blueprint or template that defines:\n  - What DATA every object of this type will have (fields)\n  - What BEHAVIORS every object of this type will support (methods)\n\nA class does NOT contain data itself - it describes what data future objects will hold.\n\nSyntax across languages:\n\n  JavaScript:\n    class Dog {\n        // Fields - data every Dog object will have:\n        name;   // will hold a string\n        breed;  // will hold a string\n        age;    // will hold a number\n\n        // Constructor - called when creating a new Dog:\n        constructor(name, breed, age) {\n            this.name  = name;\n            this.breed = breed;\n            this.age   = age;\n        }\n\n        // Methods - behaviors every Dog supports:\n        bark()    { return `${this.name} says: Woof!`; }\n        greet()   { return `Hi, I\'m ${this.name}, a ${this.breed}!`; }\n        birthday(){ this.age++; return `${this.name} is now ${this.age}!`; }\n    }\n\n  Python (for comparison):\n    class Dog:\n        def __init__(self, name, breed, age):\n            self.name  = name\n            self.breed = breed\n            self.age   = age\n\n        def bark(self):     return f"{self.name} says: Woof!"\n        def greet(self):    return f"Hi, I\'m {self.name}, a {self.breed}!"\n        def birthday(self): self.age += 1; return f"{self.name} is now {self.age}!"\n\n  Java (for comparison):\n    public class Dog {\n        String name;\n        String breed;\n        int age;\n\n        public Dog(String name, String breed, int age) {\n            this.name  = name;\n            this.breed = breed;\n            this.age   = age;\n        }\n\n        public String bark()     { return name + " says: Woof!"; }\n        public String greet()    { return "Hi, I\'m " + name + ", a " + breed + "!"; }\n        public String birthday() { age++; return name + " is now " + age + "!"; }\n    }\n\nThe class defines STRUCTURE. No memory is allocated until you create an object.\nA class is like an architectural blueprint - the blueprint describes a house, but\nyou can build (instantiate) many houses from the same blueprint.',
    bullets: [
      '📐 Class = blueprint: defines what fields and methods every object of this type will have',
      '🔧 Constructor: special method called when creating a new object; initializes the fields',
      '💾 No memory allocated for a class itself - only when you create objects from it',
      '🌍 Same class syntax concept across JavaScript, Python, Java - different syntax, same idea',
    ],
    tip: 'The blueprint analogy runs deep: an architectural blueprint doesn\'t "exist" as a physical thing - it\'s information describing a structure. The houses built from it are real, physical things. Similarly, a class is just a definition in your code - it describes structure. When your program runs and you create objects from the class, THEN memory is allocated and actual data is stored. This is why experienced developers say "a class describes; an object exists." You can look at a class definition and understand all objects of that type - just like reading a blueprint tells you everything about every house built from it.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In OOP, you define a __________ to serve as a blueprint for objects. The keyword __________ tells JavaScript (and most OOP languages) that you are defining a new type with its own fields and methods.',
    codeParts: ['// Define a __________ - a blueprint for all Rectangle objects:\n__________ Rectangle {\n    width;\n    height;\n\n    constructor(width, height) {\n        this.width  = width;\n        this.height = height;\n    }\n\n    area()      { return this.width * this.height; }\n    perimeter() { return 2 * (this.width + this.height); }\n    describe()  { return `Rectangle ${this.width}×${this.height}, area=${this.area()}`; }\n}\n\n// The __________ is just a blueprint - no object exists yet.\n// Now create objects from the __________:\nconst small = new Rectangle(3, 4);\nconst large = new Rectangle(10, 20);\n\nconsole.log(small.area());      // 12\nconsole.log(large.area());      // 200\nconsole.log(small.describe());  // "Rectangle 3×4, area=12"\n\n// Both objects share the same __________ definition\n// but each holds its OWN width and height values.'],
    answer: 'class',
    tiles: ['class', 'object', 'function', 'module'],
  },
  {
    type: 'theory',
    title: 'Objects - Instances Brought to Life 🌱',
    text: 'An object is a specific instance created from a class. While a class is the blueprint, an object is the actual "thing" in memory - with its own specific data values.\n\nCreating objects with the `new` keyword:\n  const fido   = new Dog("Fido",   "Labrador", 3);\n  const buddy  = new Dog("Buddy",  "Poodle",   5);\n  const max    = new Dog("Max",    "Husky",    2);\n\n  // Each object is completely independent:\n  console.log(fido.name);   // "Fido"\n  console.log(buddy.name);  // "Buddy" - NOT "Fido"\n  console.log(max.age);     // 2\n\n  // Each object has its own data:\n  fido.birthday();           // fido.age becomes 4\n  console.log(fido.age);    // 4\n  console.log(buddy.age);   // 5 - unchanged! buddy is a separate object\n\nWhat happens when `new Dog("Fido", "Labrador", 3)` runs:\n  Step 1: A new empty object is created in memory { }\n  Step 2: `this` inside the constructor refers to this new object\n  Step 3: The constructor runs: this.name = "Fido", this.breed = "Labrador", this.age = 3\n  Step 4: The filled object is returned and stored in `fido`\n  Step 5: fido now points to { name: "Fido", breed: "Labrador", age: 3 }\n\nVisualization of three Dog objects in memory:\n  fido  → { name: "Fido",  breed: "Labrador", age: 3 }\n  buddy → { name: "Buddy", breed: "Poodle",   age: 5 }\n  max   → { name: "Max",   breed: "Husky",    age: 2 }\n\nEach object:\n  - Holds its own DATA (name, breed, age - different values)\n  - Shares the same METHODS (bark, greet, birthday - same code)\n  - Is completely independent - modifying fido never affects buddy or max\n\nObject vs primitive:\n  Primitive: const x = 5;        - x IS the value 5; direct storage\n  Object:    const fido = new Dog(...)  - fido is a REFERENCE to an object in memory\n\nThis is why:\n  const a = fido;   // a and fido BOTH point to the same object!\n  a.age = 99;       // modifies the shared object\n  console.log(fido.age);  // 99 - because a and fido reference the same memory',
    bullets: [
      '🌱 Object = specific instance created from a class; allocated in memory with actual data values',
      '🔄 `new Dog("Fido", "Labrador", 3)`: creates empty object → runs constructor → returns filled object',
      '📦 Each object holds its own DATA but all instances share the same METHOD definitions (saves memory)',
      '🔗 Objects are references: `const a = fido` means a and fido point to the SAME object in memory',
    ],
    tip: 'The difference between "value" and "reference" is one of the most fundamental and confusing aspects of OOP in languages like JavaScript, Python, and Java. Primitives (numbers, strings, booleans) are copied by value - `let b = a` gives b its own independent copy. Objects are passed by reference - `const b = a` gives b a second pointer to the SAME object. This is why `fido.age = 99` also changes `a.age` if `a = fido`. To truly copy an object, you need to explicitly clone it: `const copy = { ...fido }` (shallow) or `structuredClone(fido)` (deep). Every JavaScript developer eventually gets bitten by this once.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'To create an object from a class, you use the __________ keyword followed by the class name and any constructor arguments. The __________ keyword tells JavaScript to allocate memory for a new object and run the constructor.',
    codeParts: ['class Circle {\n    radius;\n    constructor(radius) { this.radius = radius; }\n    area()         { return Math.PI * this.radius ** 2; }\n    circumference(){ return 2 * Math.PI * this.radius; }\n    toString()     { return `Circle(r=${this.radius})`; }\n}\n\n// Use __________ to create objects from the class:\nconst small  = __________ Circle(5);\nconst medium = __________ Circle(10);\nconst large  = __________ Circle(25);\n\n// Each object is independent:\nconsole.log(small.area().toFixed(2));   // 78.54\nconsole.log(medium.area().toFixed(2));  // 314.16\nconsole.log(large.area().toFixed(2));   // 1963.50\n\n// Modifying one does NOT affect others:\nsmall.radius = 1;\nconsole.log(small.area().toFixed(2));   // 3.14 - changed\nconsole.log(medium.area().toFixed(2));  // 314.16 - unchanged\n\n// Without __________, calling Circle() as a function:\n// const broken = Circle(5);  // Error or unexpected behavior!\n// __________ is what triggers object creation + constructor call.'],
    answer: 'new',
    tiles: ['new', 'create', 'make', 'init'],
  },
  {
    type: 'theory',
    title: 'The Four Pillars of OOP - A Preview 🏛️',
    text: 'OOP is built on four foundational principles - called the "Four Pillars." Every OOP feature, pattern, and best practice traces back to one or more of these pillars.\n\nPILLAR 1 - ENCAPSULATION 🔒\n  Bundling data and methods together, and hiding internal details.\n  The object controls access to its own data - outsiders use the public interface.\n\n  class BankAccount {\n      #balance = 0;  // private - nobody outside can directly read or change this\n      deposit(amount) { if (amount > 0) this.#balance += amount; }\n      getBalance()    { return this.#balance; }  // controlled read access\n  }\n  // Caller cannot do: account.#balance = -999  ← BLOCKED by encapsulation\n\nPILLAR 2 - INHERITANCE 🧬\n  A class can extend another class, inheriting its fields and methods.\n  Enables code reuse and "is-a" relationships.\n\n  class Animal { eat()   { return "eating..."; } }\n  class Dog extends Animal { bark()  { return "Woof!"; } }\n  class Cat extends Animal { meow()  { return "Meow!"; } }\n\n  const dog = new Dog();\n  dog.eat();   // "eating..." - inherited from Animal\n  dog.bark();  // "Woof!" - defined in Dog\n\nPILLAR 3 - POLYMORPHISM 🎭\n  The same method name behaves differently depending on the object.\n  "Many forms" - one interface, multiple implementations.\n\n  class Shape   { area() { return 0; } }\n  class Circle  extends Shape { area() { return Math.PI * this.r ** 2; } }\n  class Square  extends Shape { area() { return this.s ** 2; } }\n\n  const shapes = [new Circle(5), new Square(4)];\n  shapes.forEach(s => console.log(s.area()));  // each calls its OWN area()\n\nPILLAR 4 - ABSTRACTION 🎨\n  Hide complexity behind a simple interface.\n  Users interact with "what" without knowing "how".\n\n  const engine = new Engine();\n  engine.start();  // One method call - you don\'t need to know about\n                   // fuel injection, spark timing, or piston cycles\n\nThe four pillars work together:\n  ENCAPSULATION makes objects safe (protects data)\n  INHERITANCE makes code reusable (share behavior)\n  POLYMORPHISM makes code flexible (one interface, many behaviors)\n  ABSTRACTION makes code manageable (hide complexity)',
    bullets: [
      '🔒 Encapsulation: bundle data + methods; hide internals; protect data from direct outside access',
      '🧬 Inheritance: child class extends parent; inherits fields + methods; "is-a" relationship',
      '🎭 Polymorphism: same method name, different behavior per class; shapes.forEach(s => s.area())',
      '🎨 Abstraction: hide complexity behind simple interface; engine.start() hides 50 internal steps',
    ],
    tip: 'You\'ll often see these called "the four pillars of OOP" in textbooks, but in practice they are deeply intertwined rather than separate. Encapsulation is what MAKES abstraction possible (you can hide complexity because the data is private). Inheritance is what ENABLES polymorphism (subclasses override parent methods). Understanding not just WHAT each pillar is, but HOW they connect to each other, is what takes you from "knowing OOP syntax" to "understanding OOP design." Each pillar has its own lesson in this course - this is just your first glimpse at the complete picture.',
  },
  {
    type: 'theory',
    title: 'The `this` Keyword - How an Object Refers to Itself 🪞',
    text: '`this` is one of the most important and most confusing concepts in OOP. Every method inside a class can use `this` to refer to the specific object that the method was called on.\n\nWhy `this` is necessary:\n  class Dog {\n      name;\n      constructor(name) {\n          this.name = name;  // "this" refers to the specific Dog being created\n      }\n      bark() {\n          return `${this.name} says Woof!`;  // "this" = whichever Dog called bark()\n      }\n  }\n\n  const fido  = new Dog("Fido");\n  const buddy = new Dog("Buddy");\n\n  fido.bark();   // "Fido says Woof!"  - this.name = "Fido"\n  buddy.bark();  // "Buddy says Woof!" - this.name = "Buddy"\n\n  // The SAME bark() method, but `this` changes based on who calls it!\n\nWithout `this`, you cannot distinguish between objects:\n  class Dog {\n      name = "unknown";\n      bark() {\n          return `${name} says Woof!`;  // ERROR - which "name"? Not this object\'s!\n      }  // name is not a local variable - this.name is the field\n  }\n\n`this` in the constructor:\n  constructor(name) {\n      this.name = name;  // LEFT side: this.name  = the field on this object\n                         // RIGHT side: name       = the parameter passed in\n      // Without "this.": you\'d just create a local variable, not set the field\n  }\n\n`this` in methods - calling other methods on the same object:\n  class Calculator {\n      result = 0;\n      add(n)      { this.result += n; return this; }  // return this = method chaining!\n      multiply(n) { this.result *= n; return this; }\n      getValue()  { return this.result; }\n  }\n\n  const calc = new Calculator();\n  calc.add(5).multiply(3).add(2).getValue();  // (0+5)*3+2 = 17\n  // Method chaining works because each method returns `this` - the same object\n\nCommon `this` confusion:\n  const fido = new Dog("Fido");\n  const barkFn = fido.bark;     // extract the method\n  barkFn();                     // ERROR - `this` is undefined or global!\n  // Solution: const barkFn = fido.bark.bind(fido);  // bind `this` to fido',
    bullets: [
      '🪞 `this` inside a method refers to the specific object that the method was called on',
      '🔑 `this.name = name` in constructor: left side = object field; right side = constructor parameter',
      '🔗 Returning `this` from methods enables method chaining: calc.add(5).multiply(3).getValue()',
      '⚠️  `this` confusion: extracting a method from an object loses `this` binding - use .bind() to fix',
    ],
    tip: '`this` behaves very differently in JavaScript compared to Python and Java. In Python, the first parameter is always explicitly named `self` - it\'s not a keyword. In Java, `this` always reliably refers to the current instance. In JavaScript, `this` is dynamically determined by HOW a function is called, not WHERE it is defined. This is the source of endless bugs: `const fn = obj.method; fn()` loses `this`. Arrow functions solve one case: `() => this.name` captures `this` from the surrounding lexical scope. But arrow functions can\'t be used as methods because then `this` would refer to the outer scope, not the object. This JavaScript quirk is why understanding `this` is a rite of passage for every JS developer.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Inside a class method, use __________ to refer to the current object\'s own data. Without __________, you cannot access the object\'s fields from within its methods.',
    codeParts: ['class Counter {\n    count = 0;\n    label;\n\n    constructor(label) {\n        // __________.label refers to the field on this object:\n        ', '.label = label;  // "label" (right side) = constructor parameter\n    }\n\n    increment() {\n        ', '.count++;         // increment THIS object\'s count field\n        return ', ';\n    }\n\n    decrement() {\n        ', '.count--;\n        return ', ';\n    }\n\n    reset()    { ', '.count = 0; return ', '; }\n    getValue() { return ', '.count; }\n    toString() { return `[${', '.label}: ${ ', '.count}]`; }\n}\n\nconst likes   = new Counter("likes");\nconst views   = new Counter("views");\n\nlikes.increment().increment().increment();  // chaining via "return this"\nviews.increment();\n\nconsole.log(likes.toString());   // "[likes: 3]"\nconsole.log(views.toString());   // "[views: 1]"\n// likes and views have SEPARATE count fields - this is why "this" is essential'],
    answer: 'this',
    tiles: ['this', 'self', 'me', 'object'],
  },
  {
    type: 'theory',
    title: 'OOP vs Procedural - A Direct Comparison ⚖️',
    text: 'The clearest way to understand OOP is to see the SAME program written both ways.\n\nPROBLEM: Build a todo list app.\n\n  ─────────── PROCEDURAL APPROACH ───────────\n  // Data stored in plain arrays/variables:\n  let todos = [];\n  let nextId = 1;\n\n  // Functions operate on the global todos array:\n  function addTodo(text) {\n      todos.push({ id: nextId++, text, completed: false });\n  }\n  function completeTodo(id) {\n      const todo = todos.find(t => t.id === id);\n      if (todo) todo.completed = true;\n  }\n  function deleteTodo(id) {\n      todos = todos.filter(t => t.id !== id);\n  }\n  function getPending() {\n      return todos.filter(t => !t.completed);\n  }\n\n  // Problems:\n  addTodo("Buy milk");        // What if I need TWO separate todo lists?\n  todos[0].completed = true; // Direct mutation - no protection!\n  todos = null;              // Entire list wiped - no protection!\n\n  ─────────── OOP APPROACH ───────────\n  class TodoList {\n      #todos = [];   // PRIVATE - nobody outside can wipe or corrupt this\n      #nextId = 1;\n\n      add(text) {\n          this.#todos.push({ id: this.#nextId++, text, completed: false });\n      }\n      complete(id) {\n          const todo = this.#todos.find(t => t.id === id);\n          if (todo) todo.completed = true;\n      }\n      delete(id) {\n          this.#todos = this.#todos.filter(t => t.id !== id);\n      }\n      getPending()   { return this.#todos.filter(t => !t.completed); }\n      getCompleted() { return this.#todos.filter(t =>  t.completed); }\n      count()        { return this.#todos.length; }\n  }\n\n  // Now you can have MULTIPLE lists - no conflicts:\n  const workList     = new TodoList();\n  const personalList = new TodoList();\n\n  workList.add("Write report");\n  workList.add("Review PR");\n  personalList.add("Buy milk");\n\n  workList.#todos = null;  // SyntaxError - private field is protected!\n  workList.complete(1);\n  console.log(workList.getPending().length);  // 1\n\nSummary of differences:\n  Feature          Procedural        OOP\n  Multiple lists   Hard (parallel arrays) Easy (multiple objects)\n  Data protection  None (global state)    ✅ Private fields\n  Organization     Functions + data apart  ✅ Methods + data together\n  Team scaling     Naming conflicts        ✅ Class files separate concerns',
    bullets: [
      '⚖️  Procedural: global state, no protection, functions disconnected from data, hard to duplicate',
      '✅ OOP: each object has own state, private fields protected, methods live with data, easily duplicated',
      '🔒 `#todos = []` private: `list.#todos = null` is a SyntaxError - the data is protected',
      '👥 OOP scales to teams: workList and personalList are completely independent, no naming conflicts',
    ],
    tip: 'The "multiple instances" problem is where OOP wins most clearly. With procedural code and global state, having two simultaneous todo lists requires either duplicating all your variables (`todos1`, `todos2`) or using arrays of arrays and passing IDs everywhere. With OOP, `new TodoList()` creates a fresh, independent object in one line. This scales: you can create 1000 todo list objects without any naming conflicts or code changes. The pattern "want to model multiple independent things of the same type → use a class" is one of the clearest signals to reach for OOP.',
  },
  {
    type: 'theory',
    title: 'OOP in the Real World - What It Actually Looks Like 🌍',
    text: 'OOP isn\'t just an academic concept - virtually all production software uses it. Here\'s what OOP looks like in real systems:\n\nWEB BACKEND (Node.js/Express/Java Spring):\n  class User {\n      #id; #email; #passwordHash; #role;\n\n      constructor(id, email, passwordHash) {\n          this.#id = id;\n          this.#email = email;\n          this.#passwordHash = passwordHash;\n          this.#role = "user";\n      }\n\n      verifyPassword(plaintext) { return bcrypt.compare(plaintext, this.#passwordHash); }\n      isAdmin()    { return this.#role === "admin"; }\n      toPublicJSON(){ return { id: this.#id, email: this.#email }; }  // never exposes hash!\n  }\n\n  class OrderService {\n      #userRepo; #orderRepo; #paymentGateway;\n\n      constructor(userRepo, orderRepo, paymentGateway) {\n          this.#userRepo       = userRepo;\n          this.#orderRepo      = orderRepo;\n          this.#paymentGateway = paymentGateway;\n      }\n\n      async placeOrder(userId, items) {\n          const user  = await this.#userRepo.findById(userId);\n          const order = new Order(user, items);\n          await this.#paymentGateway.charge(user, order.total);\n          await this.#orderRepo.save(order);\n          return order;\n      }\n  }\n\nFRONTEND (React components are OOP):\n  // React class components are literally OOP:\n  class MyComponent extends React.Component {\n      state = { count: 0 };\n      increment() { this.setState({ count: this.state.count + 1 }); }\n      render() { return <button onClick={() => this.increment()}>{this.state.count}</button>; }\n  }\n\nGAME DEVELOPMENT:\n  class GameObject { x; y; width; height; update() {} draw() {} }\n  class Player extends GameObject { health; score; jump() {} shoot() {} }\n  class Enemy  extends GameObject { speed; damage; moveToward(target) {} }\n  class Bullet extends GameObject { velocity; owner; checkCollision() {} }\n\n  // Game loop:\n  const entities = [player, ...enemies, ...bullets];\n  entities.forEach(e => e.update());  // polymorphism - each updates differently\n  entities.forEach(e => e.draw());    // polymorphism - each draws differently\n\nDATABASE ORMs (Sequelize, TypeORM, Prisma):\n  // Database tables → OOP classes:\n  class Product extends Model {\n      static tableName = "products";\n      name; price; stock;\n      isAvailable() { return this.stock > 0; }\n  }\n  const products = await Product.findAll({ where: { price: { lt: 100 } } });',
    bullets: [
      '🌐 Web backend: User class (hides passwordHash), OrderService (coordinates repos + payment)',
      '🎮 Games: GameObject base class; Player, Enemy, Bullet extend it; polymorphic update() + draw() loop',
      '🗃️  ORMs: database tables become classes (Product extends Model); rows become objects',
      '⚛️  React: class components literally extend React.Component - OOP built into the framework',
    ],
    tip: 'ORMs (Object-Relational Mappers) are one of the most widespread uses of OOP in web development. The core idea: a database table is like a class definition (it describes columns/types), and each row in the table is like an object instance (it has specific values). An ORM maps between these two worlds, letting you write `const user = await User.findById(1)` and get back a real JavaScript object with methods, instead of raw SQL rows as plain data. Sequelize, TypeORM, Prisma, ActiveRecord (Ruby), Hibernate (Java), SQLAlchemy (Python) - all of these use OOP at their core.',
  },
  {
    type: 'theory',
    title: 'OOP Languages - A World Tour 🌐',
    text: 'OOP is not tied to any single language. The same concepts appear across all major programming languages, with slightly different syntax.\n\n  JAVA - "Pure" OOP (everything is in a class)\n    • Every function must be inside a class - no standalone functions allowed\n    • Strongly typed, compiled, explicit interfaces\n    • The dominant language for enterprise backend and Android apps\n    • Syntax: class Dog { String name; void bark() { System.out.println("Woof!"); } }\n\n  PYTHON - OOP + Multi-Paradigm\n    • Classes are optional - you can write OOP or procedural\n    • Dynamic typing, interpreted, very readable syntax\n    • Dominant in data science, scripting, backend APIs\n    • Syntax: class Dog: def bark(self): print("Woof!")\n\n  JAVASCRIPT / TYPESCRIPT - OOP + Functional\n    • Class syntax added in ES6 (2015); prototype-based under the hood\n    • The ONLY language that runs in browsers; also runs on servers (Node.js)\n    • TypeScript adds static types on top of JavaScript\n    • Syntax: class Dog { bark() { return "Woof!"; } }\n\n  C++ - OOP + Systems Programming\n    • The original "add OOP to C" language by Bjarne Stroustrup\n    • Used for game engines (Unreal), operating systems, high-performance software\n    • Manual memory management (new/delete) - no garbage collector\n    • Syntax: class Dog { public: void bark() { cout << "Woof!"; } };\n\n  C# - Microsoft\'s Java\n    • Very similar to Java but with more modern features (LINQ, properties, async/await)\n    • Dominant for Windows apps, Unity game engine (3D games), Azure cloud\n    • Syntax: class Dog { public void Bark() { Console.WriteLine("Woof!"); } }\n\n  RUBY - Everything is an Object\n    • Even literals like `5` and `true` are objects with methods: 5.times, true.to_s\n    • Ruby on Rails framework dominates web development in Ruby\n    • Known for beautiful, expressive syntax\n    • Syntax: class Dog; def bark; "Woof!"; end; end\n\n  SWIFT / KOTLIN - Modern OOP for Mobile\n    • Swift (iOS/Mac apps), Kotlin (Android apps) - both strongly typed with modern OOP\n    • Null safety built in (prevents common null pointer crashes)\n    • Syntax: class Dog { func bark() -> String { return "Woof!" } }\n\n  Key insight: once you learn OOP in ONE language, you can read OOP code in ANY language.\n  The concepts (class, object, this, constructor, extends) are universal.',
    bullets: [
      '☕ Java: everything in a class; enterprise + Android; most "pure OOP" of mainstream languages',
      '🐍 Python: OOP optional; dynamic; dominant in data science; self instead of this',
      '🌐 JavaScript: prototype-based; class syntax since ES6; only browser language; TypeScript adds types',
      '🎯 Key insight: learn OOP in one language → can read OOP in ALL languages; concepts are universal',
    ],
    tip: 'JavaScript\'s OOP system is subtly different from Java/Python/C#. Under the hood, JavaScript uses "prototype-based inheritance" rather than "class-based inheritance." When you write `class Dog extends Animal`, JavaScript creates a prototype chain - not the true class hierarchy that Java has. The `class` keyword in JavaScript is "syntactic sugar" over prototypes. This is mostly invisible in daily coding, but it explains some JavaScript quirks: methods are not truly bound to instances by default (the `this` binding issue), and performance characteristics differ from Java-style OOP. TypeScript is a thin layer of types over this same prototype system.',
  },
  {
    type: 'theory',
    title: 'Messages Between Objects - How OOP Systems Communicate 📨',
    text: 'One of Alan Kay\'s original OOP ideas was that objects should communicate by sending messages to each other. In practice, this means calling methods on other objects.\n\nA realistic example - an e-commerce checkout system:\n\n  class ShoppingCart {\n      #items = [];\n      add(product, qty)  { this.#items.push({ product, qty }); }\n      total()            { return this.#items.reduce((s,i) => s + i.product.price * i.qty, 0); }\n      getItems()         { return [...this.#items]; }\n  }\n\n  class PaymentProcessor {\n      charge(amount, card) {\n          console.log(`Charging $${amount.toFixed(2)} to card ending in ${card.last4}`);\n          return { success: true, transactionId: "TXN-" + Date.now() };\n      }\n  }\n\n  class EmailService {\n      sendConfirmation(user, order) {\n          console.log(`Sending confirmation to ${user.email} for order #${order.id}`);\n      }\n  }\n\n  class OrderService {\n      #payments; #emails;\n      constructor(payments, emails) {\n          this.#payments = payments;\n          this.#emails   = emails;\n      }\n\n      // Objects communicate by calling each other\'s methods (sending messages):\n      checkout(user, cart, card) {\n          const total  = cart.total();                        // message to cart\n          const result = this.#payments.charge(total, card);  // message to payment processor\n          if (!result.success) throw new Error("Payment failed");\n          const order  = new Order(user, cart.getItems(), total);\n          this.#emails.sendConfirmation(user, order);          // message to email service\n          return order;\n      }\n  }\n\n  // Usage:\n  const cart     = new ShoppingCart();\n  const payments = new PaymentProcessor();\n  const emails   = new EmailService();\n  const orders   = new OrderService(payments, emails);\n\n  cart.add({ name: "Book", price: 29.99 }, 2);\n  cart.add({ name: "Pen",  price:  2.99 }, 5);\n  orders.checkout(currentUser, cart, paymentCard);\n\nEach object does ONE thing well:\n  ShoppingCart:     tracks items and computes totals\n  PaymentProcessor: handles charging credit cards\n  EmailService:     handles sending emails\n  OrderService:     coordinates the others to complete checkout\n\nThis is "separation of concerns" - each class has one clear responsibility.',
    bullets: [
      '📨 Objects communicate by calling each other\'s methods (sending messages)',
      '🛒 Checkout system: ShoppingCart + PaymentProcessor + EmailService + OrderService - each does one thing',
      '🔗 OrderService coordinates the others: cart.total() → payments.charge() → emails.sendConfirmation()',
      '🎯 "Separation of concerns": each class has ONE clear responsibility - the Single Responsibility Principle',
    ],
    tip: 'The pattern in the OrderService - where one object coordinates others by calling their methods - is called the "Service Layer" pattern, one of the most common architectural patterns in backend development. Rather than having one huge class that does everything (God Object anti-pattern), you create focused classes for each responsibility and a coordinator that wires them together. This also enables "dependency injection": OrderService receives PaymentProcessor and EmailService through its constructor. This makes testing easy - you can inject a "FakePaymentProcessor" that doesn\'t charge real cards, and test OrderService without a real payment gateway.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A child class uses the __________ keyword to inherit from a parent class, gaining all of the parent\'s fields and methods automatically. This models "is-a" relationships: a Dog __________ Animal means every Dog IS an Animal.',
    codeParts: ['// Parent class - defines shared behavior for all animals:\nclass Animal {\n    name;\n    constructor(name) { this.name = name; }\n    eat()     { return `${this.name} is eating.`; }\n    sleep()   { return `${this.name} is sleeping.`; }\n    breathe() { return `${this.name} is breathing.`; }\n}\n\n// Child class - inherits from Animal AND adds dog-specific behavior:\nclass Dog __________ Animal {\n    breed;\n    constructor(name, breed) {\n        super(name);        // call Animal\'s constructor to set this.name\n        this.breed = breed;\n    }\n    bark()  { return `${this.name} says: Woof!`; }\n    fetch() { return `${this.name} fetches the ball!`; }\n}\n\nclass Cat __________ Animal {\n    indoor;\n    constructor(name, indoor) {\n        super(name);\n        this.indoor = indoor;\n    }\n    meow()  { return `${this.name} says: Meow!`; }\n    purr()  { return `${this.name} is purring...`; }\n}\n\nconst dog = new Dog("Fido", "Labrador");\nconst cat = new Cat("Whiskers", true);\n\n// Inherited from Animal:\nconsole.log(dog.eat());     // "Fido is eating."    - from Animal!\nconsole.log(cat.sleep());   // "Whiskers is sleeping." - from Animal!\n\n// Dog-specific and Cat-specific:\nconsole.log(dog.bark());    // "Fido says: Woof!"\nconsole.log(cat.meow());    // "Whiskers says: Meow!"\n\n// Dog IS-A Animal. Cat IS-A Animal. Proven by: instanceof\nconsole.log(dog instanceof Animal);  // true\nconsole.log(cat instanceof Animal);  // true'],
    answer: 'extends',
    tiles: ['extends', 'inherits', 'uses', 'imports'],
  },
  {
    type: 'theory',
    title: 'When to Use OOP - and When Not To 🤔',
    text: 'OOP is powerful, but it\'s not always the right tool. Knowing when to apply it is as important as knowing how.\n\nUSE OOP WHEN:\n\n  ✅ You are modeling real-world entities with shared behavior:\n    Users, Products, Orders, Cars, Animals, GameCharacters - natural fit for classes.\n    If you find yourself asking "what can a ___ do?", it\'s a good OOP candidate.\n\n  ✅ You need multiple instances of the same "thing":\n    If you need 1000 User objects, 500 Product objects, or 100 Enemy objects,\n    OOP is far cleaner than procedural alternatives.\n\n  ✅ You need to protect data from accidental modification:\n    Private fields ensure that only the object\'s own methods can modify its state.\n    Critical for financial data, authentication, game state.\n\n  ✅ You are building a large system with multiple developers:\n    Class files provide natural team boundaries - the User team owns User.js,\n    the Payment team owns PaymentProcessor.js.\n\n  ✅ You have shared behavior across types (inheritance use case):\n    All animals eat and breathe; dogs also bark; cats also meow.\n    Inheritance eliminates duplicating the eat() and breathe() methods.\n\nDO NOT FORCE OOP WHEN:\n\n  ❌ You just need a simple transformation (use a function instead):\n    // OOP: overkill\n    class TemperatureConverter { celsiusToFahrenheit(c) { return c * 9/5 + 32; } }\n    const tc = new TemperatureConverter();\n    tc.celsiusToFahrenheit(100);\n\n    // Better: just a function\n    const celsiusToFahrenheit = c => c * 9/5 + 32;\n    celsiusToFahrenheit(100);\n\n  ❌ You are writing a simple script (< 100 lines, one-time use):\n    A 50-line data processing script doesn\'t need classes.\n\n  ❌ The data has no behavior - it\'s just data:\n    A configuration object { host: "localhost", port: 3000 } doesn\'t need a class.\n    Use a plain object literal instead.\n\n  ❌ You are doing heavy data transformations (use functional instead):\n    map, filter, reduce are often cleaner than OOP for data pipelines.',
    bullets: [
      '✅ Use OOP for: real-world entities, multiple instances, data protection, large team codebases',
      '✅ Use OOP for: shared behavior across types (inheritance), long-lived complex state',
      '❌ Skip OOP for: simple one-off functions, scripts under 100 lines, data-only config objects',
      '❌ Skip OOP for: data transformations - map/filter/reduce (functional) is cleaner there',
    ],
    tip: 'The biggest OOP mistake beginners make is "OOP everything" - wrapping every function in a class that has exactly one method. `class MathUtils { add(a,b) { return a+b; } }` is worse than `const add = (a,b) => a+b`. A class with only static methods and no state is just a namespace - and most languages have better ways to do namespaces (modules, packages, files). OOP is for things that have STATE (data that persists and changes) AND BEHAVIOR (methods that read and modify that state). If your "class" has no state, it\'s not really an object - it\'s just functions wearing a class costume.',
  },
  {
    type: 'theory',
    title: 'Key OOP Vocabulary - The Complete Glossary 📖',
    text: 'OOP has its own vocabulary. Understanding these terms lets you read documentation, talk to teammates, and ace interviews.\n\n  CLASS\n    A blueprint/template defining the structure and behavior of objects.\n    Example: class BankAccount { ... }\n\n  OBJECT / INSTANCE\n    A specific thing created from a class, allocated in memory.\n    Example: const myAccount = new BankAccount("Alice");\n\n  FIELD / ATTRIBUTE / PROPERTY\n    A piece of data stored in an object. These three words mean the same thing.\n    Example: this.balance = 0;  (field named "balance")\n\n  METHOD\n    A function that belongs to a class/object. Can access `this`.\n    Example: deposit(amount) { this.balance += amount; }\n\n  CONSTRUCTOR\n    A special method called when creating a new object with `new`.\n    Initializes the object\'s fields to starting values.\n    Example: constructor(owner) { this.owner = owner; }\n\n  INSTANTIATION\n    The act of creating an object from a class.\n    Example: const acc = new BankAccount("Alice");  ← instantiation\n\n  `this`\n    Inside a method/constructor, refers to the current object.\n    Lets methods access and modify the object\'s own fields.\n\n  ENCAPSULATION\n    Bundling data + methods together and hiding internal details (private fields).\n\n  INHERITANCE\n    A class (child) extending another class (parent), gaining its members.\n    Example: class Dog extends Animal { ... }\n\n  POLYMORPHISM\n    Same method name, different behavior in different classes.\n    Example: circle.area() and square.area() - same name, different formulas.\n\n  ABSTRACTION\n    Hiding complexity behind a simple interface.\n    Example: engine.start() - hides fuel injection, timing, pistons.\n\n  PRIVATE\n    A field/method accessible ONLY within the class (not from outside).\n    JavaScript: #balance;  Java: private int balance;  Python: _balance (convention)\n\n  PUBLIC\n    A field/method accessible from anywhere.\n    All class members are public by default in JavaScript.\n\n  STATIC\n    Belongs to the CLASS itself, not to any specific object.\n    Example: Math.PI, Math.random() - you don\'t need `new Math()` to use them.\n\n  SUPER\n    Inside a child class, refers to the parent class.\n    super(name) calls the parent\'s constructor.\n    super.eat() calls the parent\'s eat() method.',
    bullets: [
      '📖 Field/attribute/property: three names for the same thing - data stored in an object',
      '🔧 Constructor: special method called by `new`; sets up the object\'s initial state',
      '🔒 Private: only accessible within the class; #balance in JS, private int in Java',
      '📌 Static: belongs to the class, not instances; Math.PI not new Math().PI',
    ],
    tip: 'Different languages use different vocabulary for the same concepts, which causes confusion when switching languages. Java says "field" and "method"; Python says "attribute" and "method"; JavaScript says "property" and "method." Java\'s `private` keyword enforces encapsulation at compile time; Python uses a single underscore convention (`_name`) which is just a signal to other developers (not enforced); JavaScript uses `#name` (enforced by the engine). The underlying concept is identical - implementation details should be hidden from callers. Learn the concept, then learn your language\'s specific mechanism.',
  },
  {
    type: 'theory',
    title: 'Common OOP Misconceptions - What OOP Is NOT ❌',
    text: 'As you start learning OOP, you\'ll encounter several common misconceptions. Clearing them up early will save you from bad habits.\n\n  MISCONCEPTION 1: "OOP means using classes for everything"\n    REALITY: OOP is a TOOL. Not every problem needs a class.\n    Good OOP code uses classes where they add value (modeling entities with state)\n    and uses plain functions or objects where classes are overkill.\n\n  MISCONCEPTION 2: "More inheritance = better OOP"\n    REALITY: Deep inheritance hierarchies are an ANTI-PATTERN.\n    Animal → Mammal → Dog → GoldenRetriever → ShowDog → ChampionShowDog\n    (6 levels deep) is fragile and hard to maintain.\n    The modern advice: "Favor composition over inheritance" - build complex\n    objects by combining simple ones rather than long chains.\n\n  MISCONCEPTION 3: "OOP is always more organized than procedural"\n    REALITY: Bad OOP can be worse than good procedural code.\n    A "God class" (one class with 2000 lines and 50 methods doing everything)\n    is terrible OOP. Good OOP means SMALL, FOCUSED classes.\n\n  MISCONCEPTION 4: "Private means secure"\n    REALITY: Private fields prevent ACCIDENTAL misuse, not malicious access.\n    In JavaScript, private #fields are enforced by the engine, but in Python\n    _name is just a convention - anyone can still access it.\n    Privacy is about API design and encapsulation, not security.\n\n  MISCONCEPTION 5: "OOP is the best paradigm"\n    REALITY: OOP, Functional, and Procedural are different tools for different jobs.\n    React Hooks (functional) replaced React Class Components (OOP) for UI.\n    Data processing pipelines are often cleaner in functional style.\n    Most modern code MIXES paradigms - class for entities, functions for transformations.\n\n  MISCONCEPTION 6: "You need to inherit to reuse code"\n    REALITY: Composition achieves code reuse without inheritance.\n    class EmailLogger { log(msg) { sendEmail(msg); } }\n    class UserService {\n        #logger = new EmailLogger();  // COMPOSITION - not extending EmailLogger!\n        createUser(data) {\n            const user = new User(data);\n            this.#logger.log(`User created: ${user.id}`);\n            return user;\n        }\n    }',
    bullets: [
      '❌ Misconception: classes for everything - OOP is a tool; plain functions are often better',
      '❌ Misconception: more inheritance = better - deep hierarchies are fragile; prefer composition',
      '❌ Misconception: OOP is always more organized - a God class (2000 lines) is terrible OOP',
      '❌ Misconception: OOP is the best paradigm - mix OOP + functional + procedural appropriately',
    ],
    tip: 'The "favor composition over inheritance" principle comes from the Gang of Four (GoF) book "Design Patterns" (1994) - the most influential software engineering book of the 20th century. The authors observed that deep inheritance hierarchies tend to become rigid, brittle, and hard to change - because changes to a parent class ripple through all descendants. Composition (having a field of type X rather than extending X) is more flexible: you can swap out the composed object at runtime, test components in isolation, and avoid the "fragile base class" problem. This is why modern frameworks like React moved from class components (inheritance) to hooks (composition/functional).',
  },
  {
    type: 'theory',
    title: 'Your First Complete OOP Program 🚀',
    text: 'Let\'s put it all together with a complete, realistic OOP program - a simple library management system:\n\n  class Book {\n      #isbn;\n      #title;\n      #author;\n      #available = true;\n\n      constructor(isbn, title, author) {\n          this.#isbn   = isbn;\n          this.#title  = title;\n          this.#author = author;\n      }\n\n      borrow() {\n          if (!this.#available) throw new Error(`"${this.#title}" is already borrowed`);\n          this.#available = false;\n          return this;\n      }\n      return_() {\n          this.#available = true;\n          return this;\n      }\n      isAvailable()  { return this.#available; }\n      getTitle()     { return this.#title; }\n      getAuthor()    { return this.#author; }\n      getISBN()      { return this.#isbn; }\n      toString()     { return `"${this.#title}" by ${this.#author} [${this.#available ? "available" : "borrowed"}]`; }\n  }\n\n  class Library {\n      #name;\n      #books = new Map();  // isbn → Book object\n\n      constructor(name) { this.#name = name; }\n\n      addBook(book)  { this.#books.set(book.getISBN(), book); return this; }\n\n      borrowBook(isbn) {\n          const book = this.#books.get(isbn);\n          if (!book) throw new Error(`Book ${isbn} not found`);\n          return book.borrow();\n      }\n\n      returnBook(isbn) {\n          const book = this.#books.get(isbn);\n          if (!book) throw new Error(`Book ${isbn} not found`);\n          return book.return_();\n      }\n\n      getAvailable() {\n          return [...this.#books.values()].filter(b => b.isAvailable());\n      }\n\n      printCatalog() {\n          console.log(`=== ${this.#name} Catalog ===`);\n          this.#books.forEach(book => console.log(" ", book.toString()));\n      }\n  }\n\n  // Usage:\n  const lib = new Library("City Library");\n  lib.addBook(new Book("978-0", "Clean Code", "Robert Martin"))\n     .addBook(new Book("978-1", "The Pragmatic Programmer", "Dave Thomas"))\n     .addBook(new Book("978-2", "Design Patterns", "Gang of Four"));\n\n  lib.printCatalog();\n  lib.borrowBook("978-0");\n  console.log("Available:", lib.getAvailable().map(b => b.getTitle()));\n\nThis uses ALL four pillars:\n  Encapsulation:  #isbn, #books - private fields protect data\n  Inheritance:    (would add if we had EBook extends Book)\n  Polymorphism:   (would add if multiple Book types override methods)\n  Abstraction:    lib.borrowBook("978-0") hides the lookup + validation + state update',
    bullets: [
      '🚀 Full example: Library + Book classes using all four OOP pillars together',
      '🔒 Encapsulation: #isbn, #books private; borrow() enforces "cannot borrow already-borrowed book"',
      '🗺️  Library uses Map (isbn → Book): O(1) lookup by ISBN; addBook returns `this` for chaining',
      '🎨 Abstraction: lib.borrowBook("978-0") hides 4 steps (lookup, validate, update state, return)',
    ],
    tip: 'Notice that Book\'s `borrow()` method returns `this` - so you can chain: `book.borrow().getTitle()`. Similarly, Library\'s `addBook()` returns `this` - so you can chain: `lib.addBook(a).addBook(b).addBook(c)`. This "fluent interface" or "method chaining" pattern is common in OOP for builder-style APIs. jQuery popularized this in JavaScript: `$("div").addClass("active").fadeIn(300).text("Hello")`. The trick is always returning `this` from methods that modify state, so the caller can immediately call another method on the same object.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'You\'ve mastered the foundations of Object-Oriented Programming!\n\n✅ Programming Paradigms - OOP is one of several paradigms: procedural (step-by-step), OOP (objects with data+behavior), functional (pure functions); most modern languages support all three; OOP excels at modeling real-world entities and managing complexity at scale\n\n✅ History of OOP - Simula 67 (1967, Dahl & Nygaard) invented class/object; Smalltalk (1972, Alan Kay) coined "OOP"; C++ (1980s, Stroustrup) made OOP practical; Java (1995) made it the industry standard; today OOP is the dominant paradigm\n\n✅ Problem OOP Solved - procedural code with global state: no multiple instances, no data protection, functions disconnected from data, naming conflicts at scale; OOP solves all four with objects, private fields, methods, and class file boundaries\n\n✅ What Is OOP - organizes code around objects that bundle DATA (fields) + BEHAVIOR (methods); class = blueprint; object = specific instance; field = stored data; method = function on the object\n\n✅ Classes - keyword `class`; defines structure + behavior; blueprint for objects; no memory until instantiated; constructor runs when `new` is called; consistent across JS/Python/Java/C#\n\n✅ class - keyword to define a class (the blueprint); followed by name + body with constructor and methods; `class Rectangle { ... }` defines the Rectangle type\n\n✅ Objects - keyword `new` creates instance: allocates memory → runs constructor → returns filled object; each object independent; objects are references (const b = a means both point to same object)\n\n✅ new - keyword to create objects: `const r = new Rectangle(3,4)` triggers allocation + constructor; without `new`, calling a class as a function fails\n\n✅ Four Pillars - Encapsulation (bundle + hide); Inheritance (child extends parent, gains members); Polymorphism (same method, different behavior per class); Abstraction (hide complexity behind simple interface); pillars interconnect: encapsulation enables abstraction, inheritance enables polymorphism\n\n✅ this - inside a method/constructor, refers to the current object; `this.name = name` sets field; returns `this` from methods enables chaining; JavaScript quirk: extracting a method loses `this` binding → use .bind() or arrow functions carefully\n\n✅ this - Counter.increment() uses `this.count++` to modify THIS object\'s count; returning `this` enables chaining: likes.increment().increment().toString()\n\n✅ OOP vs Procedural - procedural TodoList: global state, direct corruption possible, one list only; OOP TodoList: private #todos, multiple independent lists, methods enforce rules\n\n✅ OOP in Real World - web backend (User with #passwordHash, OrderService coordinating repos/payment); games (GameObject → Player/Enemy/Bullet with polymorphic update()/draw()); ORMs (database tables → classes, rows → objects); React class components extend React.Component\n\n✅ OOP Languages - Java (pure OOP, enterprise/Android), Python (optional OOP, data science), JavaScript (prototype-based, ES6 class syntax, browser), C++ (systems, games), C# (Microsoft/Unity), Ruby (everything is an object), Swift/Kotlin (mobile); concepts universal across all\n\n✅ Messages Between Objects - objects communicate by calling each other\'s methods; OrderService calls cart.total(), payments.charge(), emails.sendConfirmation(); separation of concerns = each class has ONE responsibility\n\n✅ extends - child class uses `extends` to inherit from parent; gains all parent fields + methods; `class Dog extends Animal` means every Dog IS-A Animal; `super(name)` calls parent constructor\n\n✅ When to Use OOP - YES for: real-world entities, multiple instances, data protection, large teams, shared behavior; NO for: simple one-off functions, scripts under 100 lines, data-only configs, heavy data transformations (use functional)\n\n✅ Misconceptions - not "classes for everything"; deep inheritance is an anti-pattern; God class is bad OOP; private ≠ secure; OOP is not "the best" paradigm; composition achieves reuse without inheritance\n\n✅ First OOP Program - Library + Book system: Book protects isbn/available with private fields; Library uses Map for O(1) ISBN lookup; borrowBook() hides 4 steps behind 1 method call; all four pillars demonstrated',
  },
];

function CodeDisplay({ slide, selected, feedback }) {
  if (slide.type !== 'fillblank') return null;
  const parts = slide.codeParts;
  const blankColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : selected ? '#5eead4' : '#94a3b8';
  const borderColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : '#0d9488';

  return (
    <div style={{
      background: '#0a1628', borderRadius: 14, padding: '1.25rem 1.5rem',
      marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace",
      fontSize: '0.88rem', lineHeight: 1.8,
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)', whiteSpace: 'pre-wrap',
    }}>
      {parts.map((part, i) => {
        if (i === parts.length - 1) {
          return <span key={i} style={{ color: '#a7f3d0' }}>{part}</span>;
        }
        return (
          <span key={i}>
            <span style={{ color: '#a7f3d0' }}>{part}</span>
            <span style={{
              display: 'inline-block', minWidth: 80, padding: '1px 10px',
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

export default function OOPIntroLessonPage() {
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
    transform: sliding
      ? slideOut ? 'translateX(-32px)' : 'translateX(32px)'
      : 'translateX(0)',
  };

  const accentColor  = '#0d9488';
  const accentDark   = '#0f766e';
  const accentLight  = '#f0fdfc';
  const accentBorder = '#99f6e4';

  return (
    <div style={{ minHeight: '100vh', background: '#f0fdfc', fontFamily: "'Plus Jakarta Sans',sans-serif", display: 'flex', flexDirection: 'column' }}>

      <header style={{
        background: '#fff', borderBottom: '1px solid #e5e7eb',
        padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem',
        position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <Link to="/courses/cs/oop" style={{ color: accentDark, fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
        <div style={{ flex: 1, height: 12, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: `linear-gradient(90deg,${accentColor},${accentDark})`, borderRadius: 999, transition: 'width 0.45s ease' }} />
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
          <p style={{ fontSize: '0.94rem', color: '#134e4a', margin: '0 0 1.2rem', lineHeight: 1.82, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {slide.bullets && (
          <ul style={{ margin: '0 0 1.2rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {slide.bullets.map((b, i) => (
              <li key={i} style={{
                fontSize: '0.89rem', color: '#134e4a', lineHeight: 1.55,
                background: accentLight, borderRadius: 10,
                padding: '0.55rem 0.9rem',
                borderLeft: `3px solid ${accentColor}`,
              }}>
                {b}
              </li>
            ))}
          </ul>
        )}

        {slide.tip && (
          <div style={{
            background: accentLight, border: `1.5px solid ${accentBorder}`,
            borderRadius: 12, padding: '0.75rem 1rem',
            marginBottom: '1.2rem', display: 'flex', gap: '0.6rem', alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: 2 }}>💡</span>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#134e4a', lineHeight: 1.65 }}>{slide.tip}</p>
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
                    border: `2px solid ${isSelected ? accentColor : '#e2e8f0'}`,
                    background: isSelected ? accentLight : '#fff',
                    color: isSelected ? accentDark : '#1e293b',
                    fontWeight: 700, fontSize: '0.93rem', cursor: 'pointer',
                    boxShadow: isSelected ? `0 0 0 3px rgba(13,148,136,0.18)` : '0 2px 4px rgba(0,0,0,0.06)',
                    transition: 'all 0.15s ease',
                    transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                    fontFamily: "'Fira Code',monospace",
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
              background: `linear-gradient(135deg,${accentColor},${accentDark})`,
              color: '#fff', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: `0 4px 0 #115e59, 0 6px 20px rgba(13,148,136,0.35)`,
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
              background: selected && !feedback
                ? `linear-gradient(135deg,${accentColor},${accentDark})`
                : '#e2e8f0',
              color: selected && !feedback ? '#fff' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback
                ? `0 4px 0 #115e59,0 6px 20px rgba(13,148,136,0.35)`
                : 'none',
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
              background: accentLight,
              border: `1.5px solid ${accentBorder}`, borderRadius: 14,
              padding: '1rem 1.2rem', fontSize: '0.87rem', color: '#134e4a',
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
              onClick={() => navigate('/courses/cs/oop')}
            >
              Back to OOP 🎉
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
