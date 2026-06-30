import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Blueprint vs Instance - Class and Object Defined 🏗️',
    text: 'A class is a blueprint. An object is a thing built from that blueprint. This is the most fundamental distinction in all of OOP, and getting it deeply right sets up everything else.\n\nThe blueprint analogy:\n  An architectural blueprint for a house is NOT a house.\n  It describes: number of rooms, dimensions, materials, wiring layout.\n  From ONE blueprint you can build MANY houses.\n  Each house is independent: painting one does not paint the others.\n  Each house shares the same STRUCTURE (from the blueprint)\n  but has its own STATE (furniture, paint color, occupants).\n\nIn programming:\n  The CLASS = the blueprint\n    - Describes what data every instance will have\n    - Describes what behaviors every instance can perform\n    - Exists once in memory (in the class definition)\n    - Cannot "do" anything itself - it\'s a description\n\n  The OBJECT = a specific instance built from that blueprint\n    - Has its own copy of the data (instance variables)\n    - Can perform the behaviors described in the class\n    - Exists in memory at runtime\n    - You can create as many objects as you need\n\nConcrete example:\n  class Dog {                    // ← BLUEPRINT: the Dog class\n      constructor(name, breed) {\n          this.name  = name;\n          this.breed = breed;\n      }\n      bark() { return `${this.name} says: Woof!`; }\n  }\n\n  const rex  = new Dog("Rex",  "German Shepherd");  // ← OBJECT (instance)\n  const luna = new Dog("Luna", "Labrador");          // ← OBJECT (different instance)\n  const max  = new Dog("Max",  "Poodle");            // ← OBJECT (third instance)\n\n  rex.bark();   // "Rex says: Woof!"\n  luna.bark();  // "Luna says: Woof!"\n  max.bark();   // "Max says: Woof!"\n\n  // Three independent objects, ONE class definition.\n  // Changing rex.name does NOT affect luna.name.\n\nThe "new" keyword:\n  new Dog("Rex", "German Shepherd")\n  // 1. Allocates memory for a new Dog object\n  // 2. Creates an empty object {}\n  // 3. Sets its prototype to Dog.prototype\n  // 4. Runs the constructor with "Rex" and "German Shepherd" as arguments\n  // 5. Returns the new object (assigned to rex)\n  // The word "new" is the signal: "build me an INSTANCE of this class"',
    bullets: [
      '📐 Class: the blueprint - describes structure and behavior; exists once; is not itself an object',
      '📦 Object: an instance - built from the blueprint; has its own state; many can exist simultaneously',
      '🔑 new keyword: allocates memory, runs constructor, returns the new instance',
      '🔀 Independence: rex.name changed does not affect luna.name - each instance owns its own data',
    ],
    tip: 'The blueprint metaphor breaks down in one important way: when you change an architectural blueprint, the existing houses are not affected. In programming, if you change a class\'s METHOD (behavior), all existing instances of that class immediately get the new behavior - because instance objects share the class\'s method definitions through the prototype chain. Only instance DATA (properties set in the constructor) is truly independent per-object. Method code lives once, on the class (prototype), and is shared. This is actually an efficiency feature - 10,000 Dog instances share ONE copy of the bark() method, not 10,000 copies.',
  },
  {
    type: 'theory',
    title: 'What Is an Object? Properties, State, and Identity 🎯',
    text: 'An object is a bundle of related data and behavior that represents one specific thing in your program. Understanding what makes an object an object is key to using them correctly.\n\nThe three aspects of every object:\n\n1. STATE - the data it holds right now:\n   A BankAccount object\'s state:\n     balance:     1250.00    (changes over time)\n     owner:       "Alice"    (stays the same)\n     isLocked:    false      (can change)\n     transactions: [...]     (grows over time)\n   State is what the object "knows" or "remembers".\n\n2. BEHAVIOR - what it can do:\n   A BankAccount object\'s behavior:\n     deposit(amount)  → adds to balance\n     withdraw(amount) → subtracts from balance\n     lock()           → sets isLocked to true\n     getStatement()   → returns formatted transaction list\n   Behavior is what the object can "do" - expressed as methods.\n\n3. IDENTITY - what distinguishes it from other objects:\n   alice_account and bob_account are both BankAccounts.\n   But they are DIFFERENT objects - different identity.\n   Even if both have balance: 1000, they are NOT the same object.\n\n   const a = new BankAccount("Alice", 1000);\n   const b = new BankAccount("Alice", 1000);  // identical data!\n   a === b;  // false - different objects, different identity\n   // Two people can have the same name and balance - they\'re still different people.\n\nObjects are reference types:\n  const account = new BankAccount("Alice", 1000);\n  const ref = account;  // ref points to THE SAME object, not a copy!\n\n  ref.balance = 999;    // modifies the ORIGINAL object\n  console.log(account.balance);  // 999 - both names point to same object\n\n  // Contrast with primitives (value types):\n  let x = 5;\n  let y = x;  // y gets a COPY of the value\n  y = 10;\n  console.log(x);  // still 5 - primitives are copied, not referenced\n\nObject properties - two types:\n  Own properties:      data stored directly on the instance (balance, owner)\n  Inherited properties: methods from the class prototype (deposit, withdraw)\n\n  Object.hasOwn(account, "balance")    // true - own property\n  Object.hasOwn(account, "deposit")    // false - inherited from prototype',
    bullets: [
      '🗂️  State: the data an object holds right now - changes over time as methods are called',
      '⚙️  Behavior: methods that read or modify state - defines what the object CAN do',
      '🪪  Identity: each object is unique - two objects with identical data are still different objects',
      '🔗 Reference type: variables hold a REFERENCE to the object, not the object itself - assignment shares',
    ],
    tip: 'The reference type behavior is one of the most important - and most surprising - aspects of objects for beginners. When you do const b = a (where a is an object), b does NOT get a copy. Both a and b point to the SAME object in memory. Modifying b.balance changes a.balance too because they\'re the same thing. This is why functions that receive objects as arguments can modify the original: function zero(account) { account.balance = 0; } - after calling zero(alice), alice.balance is actually 0. To get a true copy, you need Object.assign({}, obj) or the spread { ...obj } - but both are SHALLOW copies; nested objects are still shared.',
  },
  {
    type: 'theory',
    title: 'Class Syntax - Every Part Explained 📝',
    text: 'Modern JavaScript class syntax (ES2015+) is clean and readable. Every keyword and placement has precise meaning.\n\nComplete class anatomy:\n  class BankAccount {\n      // 1. CLASS FIELDS (declared at class body level - modern syntax):\n      #balance;               // private instance field\n      #transactions = [];     // private field with default value\n      owner;                  // public field (less common - prefer constructor)\n\n      // 2. CONSTRUCTOR - runs when new BankAccount() is called:\n      constructor(owner, initialBalance = 0) {\n          this.owner   = owner;\n          this.#balance = initialBalance;\n      }\n\n      // 3. INSTANCE METHODS - available on every instance:\n      deposit(amount) {\n          if (amount <= 0) throw new RangeError("Amount must be positive");\n          this.#balance += amount;\n          this.#transactions.push({ type: "deposit", amount });\n          return this;  // enables method chaining\n      }\n\n      withdraw(amount) {\n          if (amount > this.#balance) throw new Error("Insufficient funds");\n          this.#balance -= amount;\n          this.#transactions.push({ type: "withdrawal", amount });\n          return this;\n      }\n\n      // 4. GETTERS - accessed like properties, computed on demand:\n      get balance()       { return this.#balance; }\n      get transactionCount() { return this.#transactions.length; }\n\n      // 5. SETTERS - validate before setting:\n      set owner(name) {\n          if (!name?.trim()) throw new TypeError("Owner name required");\n          this._owner = name.trim();\n      }\n      get owner() { return this._owner; }\n\n      // 6. STATIC MEMBERS - belong to the CLASS, not instances:\n      static #interestRate = 0.035;\n      static create(owner, balance) { return new BankAccount(owner, balance); }\n      static get defaultRate()  { return BankAccount.#interestRate; }\n\n      // 7. toString - called when object is used as a string:\n      toString() {\n          return `BankAccount[${this.owner}: $${this.#balance.toFixed(2)}]`;\n      }\n  }\n\nKey syntax rules:\n  - No commas between class members (unlike object literals)\n  - No function keyword before method names\n  - # prefix = private (enforced by the language)\n  - static keyword = belongs to the class, not instances\n  - get/set before a name = property accessor pair',
    bullets: [
      '📝 Class body: no commas between members; no function keyword; methods defined directly by name',
      '🔒 # prefix: private field/method - enforced by JS engine, not just convention',
      '📐 get/set: property accessors - accessed like data (account.balance) but computed like a method',
      '🏷️  static: class-level - called on the CLASS not an instance (BankAccount.create(), not account.create())',
    ],
    tip: 'Class fields declared at the top of the class body (outside the constructor) are a newer syntax but important to know. #balance; at the top declares the private field before the constructor runs - this is required for private fields in some engines. Without the declaration, using this.#balance in the constructor would be a syntax error. Public fields like owner; declared at class level are initialized to undefined and then overwritten by the constructor - functionally equivalent to just setting this.owner in the constructor, but declaring them at the top serves as documentation: "these are all the properties this class will have."',
  },
  {
    type: 'theory',
    title: 'The Constructor - Initialization, Validation, and Defaults ⚙️',
    text: 'The constructor is the most important method in a class. It runs exactly once per object - at creation time - and is responsible for putting the object into a valid initial state.\n\nConstructor fundamentals:\n  class Person {\n      constructor(firstName, lastName, birthYear) {\n          // Validation runs here - before any data is stored:\n          if (!firstName?.trim()) throw new TypeError("firstName required");\n          if (!lastName?.trim())  throw new TypeError("lastName required");\n          if (!Number.isInteger(birthYear) || birthYear < 1900 || birthYear > new Date().getFullYear())\n              throw new RangeError(`Invalid birth year: ${birthYear}`);\n\n          // Assign validated data to instance properties:\n          this.firstName = firstName.trim();\n          this.lastName  = lastName.trim();\n          this.birthYear = birthYear;\n      }\n      get fullName() { return `${this.firstName} ${this.lastName}`; }\n      get age()      { return new Date().getFullYear() - this.birthYear; }\n  }\n\n  const alice = new Person("Alice", "Smith", 1990);\n  const bad   = new Person("", "Smith", 1990);   // throws TypeError\n  // Once Person is created successfully, it is ALWAYS in a valid state.\n\nDefault parameter values:\n  class Config {\n      constructor({\n          host     = "localhost",\n          port     = 3000,\n          debug    = false,\n          timeout  = 5000,\n          retries  = 3,\n      } = {}) {  // ← destructured options object with defaults\n          this.host    = host;\n          this.port    = port;\n          this.debug   = debug;\n          this.timeout = timeout;\n          this.retries = retries;\n      }\n  }\n  const cfg1 = new Config();                          // all defaults\n  const cfg2 = new Config({ port: 8080 });            // only port overridden\n  const cfg3 = new Config({ host: "prod", debug: true }); // host + debug\n\nConstructor vs factory function:\n  // Constructor (new keyword required):\n  const account = new BankAccount("Alice", 1000);\n  // If you forget new: BankAccount("Alice", 1000) - bugs, or error in strict mode\n\n  // Factory function (no new keyword - returns explicitly):\n  function createAccount(owner, balance) {\n      return new BankAccount(owner, balance);\n  }\n  const account2 = createAccount("Bob", 500);  // no new needed at call site\n\n  // Static factory method on the class (combines both):\n  class BankAccount {\n      static create(owner, balance = 0) {\n          return new BankAccount(owner, balance);\n      }\n  }\n  const acc3 = BankAccount.create("Carol");  // static factory - named, no new',
    bullets: [
      '⚙️  Constructor: runs once at creation - validate ALL inputs before storing any data',
      '✅ Validation first: throw an error in the constructor = impossible to create an invalid object',
      '🎛️  Options object: { host, port, debug } = {} pattern - named params, defaults, order-independent',
      '🏭 Static factory: BankAccount.create("Alice") - named creation methods, can return subclasses',
    ],
    tip: 'The "validate everything in the constructor" rule is critically important for maintaining invariants. Once an object is created and the constructor returns without throwing, the object is guaranteed to be in a valid state. This guarantee holds for the entire lifetime of the object, as long as every mutating method also validates its inputs. The alternative - validating in every function that uses the object - means you can forget validation in one place and create subtle bugs. Centralizing validation in the constructor (and setters) is what makes OOP programs reliably correct.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ method is the special function inside a class that runs automatically when you create a new instance with the new keyword. It initializes the object\'s properties and validates the input data.',
    codeParts: ['class Rectangle {\n    #width;\n    #height;\n\n    // This special method runs automatically when you call new Rectangle(w, h):\n    ', '(width, height) {\n        if (width  <= 0) throw new RangeError("Width must be positive");\n        if (height <= 0) throw new RangeError("Height must be positive");\n        this.#width  = width;\n        this.#height = height;\n        // After this method returns, the Rectangle is GUARANTEED valid.\n    }\n\n    get area()      { return this.#width * this.#height; }\n    get perimeter() { return 2 * (this.#width + this.#height); }\n    get isSquare()  { return this.#width === this.#height; }\n}\n\nconst rect = new Rectangle(4, 6);  // ← triggers the ' + "'__________' automatically\n" + 'console.log(rect.area);       // 24\nconsole.log(rect.perimeter);  // 20\nconsole.log(rect.isSquare);   // false\n\nconst bad = new Rectangle(-1, 5);  // throws RangeError - caught in the __________'],
    answer: 'constructor',
    tiles: ['constructor', 'initialize', 'init', 'create'],
  },
  {
    type: 'theory',
    title: 'Instance Methods - The Behavior of Objects 🔧',
    text: 'Instance methods define what an object can DO. They operate on the object\'s own data through `this` and are shared (via the prototype) across all instances.\n\nMethod fundamentals:\n  class Temperature {\n      constructor(celsius) {\n          this._celsius = celsius;\n      }\n\n      // Instance methods - available on EVERY Temperature object:\n      toCelsius()    { return this._celsius; }\n      toFahrenheit() { return this._celsius * 9/5 + 32; }\n      toKelvin()     { return this._celsius + 273.15; }\n\n      add(degrees)   {\n          return new Temperature(this._celsius + degrees);  // returns NEW instance\n      }\n      toString() {\n          return `${this._celsius}°C (${this.toFahrenheit().toFixed(1)}°F)`;\n      }\n  }\n\n  const boiling  = new Temperature(100);\n  const freezing = new Temperature(0);\n\n  boiling.toFahrenheit();  // 212\n  freezing.toKelvin();     // 273.15\n\nMethods are shared, data is not:\n  // Both instances share the SAME method functions (efficiency!)\n  boiling.toFahrenheit === freezing.toFahrenheit;  // true - same function object\n\n  // But each instance has its own data:\n  boiling._celsius !== freezing._celsius;  // true - independent data\n\nMutation vs transformation:\n  // MUTATING - modifies the object in place:\n  class Counter {\n      count = 0;\n      increment() { this.count++; return this; }  // changes this object\n      reset()     { this.count = 0; return this; }\n  }\n\n  // TRANSFORMING - returns a new object, original unchanged (immutable style):\n  class Money {\n      constructor(amount, currency) {\n          this.amount = amount; this.currency = currency;\n      }\n      add(other)     { return new Money(this.amount + other.amount, this.currency); }\n      multiply(n)    { return new Money(this.amount * n, this.currency); }\n      toString()     { return `${this.currency}${this.amount.toFixed(2)}`; }\n  }\n  const price    = new Money(10.00, "$");\n  const doubled  = price.multiply(2);    // new Money - price unchanged\n  const withTax  = price.add(new Money(0.80, "$"));\n\nPrivate helper methods:\n  class EmailValidator {\n      validate(email) {\n          return this.#hasAtSign(email) && this.#hasDomain(email);\n      }\n      #hasAtSign(e) { return e.includes("@"); }   // private - internal detail\n      #hasDomain(e) { return e.split("@")[1]?.includes("."); }  // private\n  }',
    bullets: [
      '🔧 Instance methods: functions on the class - accessed via this, shared across all instances via prototype',
      '📊 Shared vs independent: method CODE is shared (one copy); instance DATA is independent (per object)',
      '🔄 Mutation: modifies this object in place; Transformation: returns a new object, original unchanged',
      '🔒 Private methods (#): implementation helpers - not accessible from outside the class',
    ],
    tip: 'The choice between mutation (modifying the object) and transformation (returning a new object) is a fundamental design decision. Mutable objects are efficient (no new allocation) and natural for things that have a real-world changing state (a shopping cart IS the same cart - it just has more items). Immutable/transforming objects are safer for concurrent code, easier to track changes over time (each change creates a new object you can inspect), and work well with React\'s rendering model (which depends on reference changes to detect updates). For domain objects like BankAccount, mutation makes sense. For value objects like Money or Temperature, transformation is often cleaner.',
  },
  {
    type: 'theory',
    title: 'Getters and Setters - Smart Property Access 🔑',
    text: 'Getters and setters look like property accesses from outside the class but execute code - enabling computed values, validation, and lazy evaluation with a clean API.\n\nBasic getter syntax:\n  class Circle {\n      constructor(radius) {\n          this._radius = radius;\n      }\n\n      // Getter - called when you READ circle.area (no parentheses!):\n      get area()        { return Math.PI * this._radius ** 2; }\n      get circumference() { return 2 * Math.PI * this._radius; }\n      get diameter()    { return this._radius * 2; }\n\n      // Setter - called when you WRITE circle.radius = 5:\n      set radius(r) {\n          if (r <= 0) throw new RangeError("Radius must be positive");\n          this._radius = r;\n      }\n      get radius() { return this._radius; }\n  }\n\n  const c = new Circle(5);\n  c.area;          // 78.54 - looks like a property, runs a function!\n  c.circumference; // 31.42\n  c.radius = 10;   // calls the setter - validates, then stores\n  c.radius = -1;   // throws RangeError - setter caught the invalid value\n\nWhy getters are powerful:\n  class User {\n      constructor(first, last, birthYear) {\n          this.firstName = first;\n          this.lastName  = last;\n          this.birthYear = birthYear;\n      }\n\n      // Derived/computed - calculated from stored data:\n      get fullName()    { return `${this.firstName} ${this.lastName}`; }\n      get age()         { return new Date().getFullYear() - this.birthYear; }\n      get isAdult()     { return this.age >= 18; }\n      get initials()    { return `${this.firstName[0]}.${this.lastName[0]}.`; }\n\n      // External callers use user.fullName - they don\'t know or care\n      // if it\'s a stored field or a computed getter.\n  }\n\nLazy evaluation - compute once, cache:\n  class ExpensiveReport {\n      get data() {\n          if (!this._cache) {\n              this._cache = this.#runExpensiveQuery();  // only runs first time\n          }\n          return this._cache;\n      }\n      invalidateCache() { this._cache = null; }\n  }\n\nVirtual properties - look like fields, are actually logic:\n  // Version 1 (field-based):\n  class Rect { constructor(w, h) { this.width = w; this.height = h; this.area = w*h; } }\n  // Problem: area can go stale if width is changed after construction!\n\n  // Version 2 (getter - always accurate):\n  class Rect {\n      constructor(w, h) { this.width = w; this.height = h; }\n      get area() { return this.width * this.height; }  // always current\n  }',
    bullets: [
      '🔑 Getter: get propName() {} - accessed without () - looks like a field, executes like a method',
      '✅ Setter: set propName(val) {} - called on assignment - validate before storing',
      '📐 Derived properties: fullName, age, area - computed from stored data, always current',
      '⏳ Lazy evaluation: compute expensive values only on first access, cache for subsequent reads',
    ],
    tip: 'A rule of thumb for when to use getters vs regular methods: if the operation is "reading a property of this object" with no side effects and it takes no arguments, make it a getter. If it takes arguments, or has side effects, or is more of a "command" than a "query," make it a regular method. user.fullName is clearly a property (getter). user.sendEmail() is clearly an action (method). user.getTransactions(startDate, endDate) takes arguments - regular method. This follows the Command Query Separation (CQS) principle: queries (getters/pure methods) should not change state; commands (mutating methods) should not return values.',
  },
  {
    type: 'theory',
    title: 'Private Fields - True Encapsulation in JavaScript 🔐',
    text: 'JavaScript\'s # private fields (introduced in ES2022 and widely supported) provide genuine language-enforced encapsulation - unlike the older underscore _ convention which is just a suggestion.\n\nThe evolution of JavaScript privacy:\n  // 1990s–2015: No true privacy - just naming convention:\n  this._balance = 100;   // _ means "treat as private" - but nothing enforces it\n  obj._balance = -9999;  // WORKS - the _ is ignored by the engine\n\n  // 2015–2022: Closure-based privacy (hard to work with in classes):\n  function createAccount(bal) {\n      let balance = bal;  // truly private via closure\n      return { deposit: (n) => { balance += n; }, getBalance: () => balance };\n  }\n  // Works but not a real class - can\'t use instanceof, inheritance is awkward\n\n  // 2022+: # private fields - language-enforced in actual classes:\n  class BankAccount {\n      #balance;        // declared at class body\n      #transactions = [];\n      #pin;\n\n      constructor(balance, pin) {\n          this.#balance = balance;\n          this.#pin     = pin;\n      }\n      get balance() { return this.#balance; }\n      withdraw(amount, pin) {\n          if (pin !== this.#pin)  throw new Error("Wrong PIN");\n          if (amount > this.#balance) throw new Error("Insufficient funds");\n          this.#balance -= amount;\n      }\n  }\n\n  const acc = new BankAccount(1000, 1234);\n  acc.balance;        // 1000 - public getter works\n  acc.#balance;       // SyntaxError - truly inaccessible!\n  acc.#pin;           // SyntaxError - the language prevents this\n\nPrivate fields vs private methods:\n  class Parser {\n      #rawData;        // private field\n      #config = {};    // private field with default\n\n      parse(input) {\n          this.#rawData = input;\n          const cleaned = this.#sanitize(input);   // private method\n          return this.#tokenize(cleaned);           // private method\n      }\n      #sanitize(s) { return s.trim().toLowerCase(); }  // private method\n      #tokenize(s) { return s.split(/\\s+/); }          // private method\n  }\n  // sanitize() and tokenize() are implementation details - users of Parser\n  // only need to know about parse(). The private methods are hidden.\n\nChecking private field membership:\n  class Node {\n      #value;\n      constructor(v) { this.#value = v; }\n      static isNode(obj) { return #value in obj; }  // "in" operator for private fields\n  }\n  Node.isNode(new Node(5));  // true\n  Node.isNode({});           // false',
    bullets: [
      '🔐 # fields: language-enforced privacy - accessing obj.#field outside the class is a SyntaxError',
      '⚠️  _ convention: just a naming hint - nothing prevents external modification; avoid for real privacy',
      '🛡️  Private methods: #sanitize() - hide implementation details, reduce public API surface',
      '🔍 #field in obj: check if object has private field - useful for custom instanceof checks',
    ],
    tip: 'Why does language-enforced privacy matter versus convention-based (_balance)? Three reasons. First, correctness: a bug where code accidentally sets obj._balance = NaN is possible; obj.#balance = NaN outside the class is a SyntaxError caught at parse time - the bug can\'t happen. Second, refactoring: when #balance is private, you can rename it, remove it, or change its type without checking every file in the codebase - nothing external can reference it. Third, IDE tooling: auto-complete and type checkers know # fields are off-limits and won\'t suggest them for external code. Convention is culture; privacy is architecture.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In JavaScript, private fields and methods are declared with the __________ prefix. The language (not just convention) prevents access to these members from outside the class - attempting to do so throws a SyntaxError.',
    codeParts: ['class Counter {\n    ', 'count = 0;       // private field - ONLY accessible inside Counter\n    ', 'limit;           // private field declared (set in constructor)\n\n    constructor(limit) {\n        this.', 'limit = limit;\n    }\n\n    increment() {\n        if (this.', 'count >= this.', 'limit) throw new Error("Limit reached");\n        this.', 'count++;\n        return this;\n    }\n    reset()       { this.', 'count = 0; return this; }\n    get value()   { return this.', 'count; }\n    get hasRoom() { return this.', 'count < this.', 'limit; }\n}\n\nconst c = new Counter(3);\nc.increment().increment().increment();\nconsole.log(c.value);  // 3\n\nc.increment();         // throws Error("Limit reached")\nc.', 'count;           // SyntaxError - private field not accessible outside class\nc.', 'limit = 100;    // SyntaxError - private field not accessible outside class'],
    answer: '#',
    tiles: ['#', '_', '__', 'private'],
  },
  {
    type: 'theory',
    title: 'Static Members - Class-Level Properties and Methods 🏛️',
    text: 'Static members belong to the CLASS itself, not to any instance. They are called on the class name, not on an object. They\'re ideal for factory methods, utility operations, and class-level configuration.\n\nStatic methods:\n  class MathUtils {\n      static square(n)    { return n * n; }\n      static cube(n)      { return n * n * n; }\n      static clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }\n      static lerp(a, b, t)    { return a + (b - a) * t; }\n  }\n  MathUtils.square(4);       // 16\n  MathUtils.clamp(150, 0, 100);  // 100\n  // No instance needed - these are pure utility functions\n\nStatic factory methods - the best way to create objects:\n  class Color {\n      #r; #g; #b;\n      constructor(r, g, b) { this.#r = r; this.#g = g; this.#b = b; }\n\n      // Multiple named creation paths:\n      static fromRGB(r, g, b) { return new Color(r, g, b); }\n      static fromHex(hex) {\n          const n = parseInt(hex.replace("#",""), 16);\n          return new Color((n>>16)&255, (n>>8)&255, n&255);\n      }\n      static fromHSL(h, s, l) { /* conversion logic */ return new Color(...); }\n      static get WHITE() { return new Color(255, 255, 255); }\n      static get BLACK() { return new Color(0, 0, 0); }\n\n      toString() { return `rgb(${this.#r},${this.#g},${this.#b})`; }\n  }\n\n  const red     = Color.fromRGB(255, 0, 0);\n  const blue    = Color.fromHex("#0000ff");\n  const white   = Color.WHITE;\n\nStatic properties - class-level state:\n  class IdGenerator {\n      static #nextId = 1;   // shared across ALL instances\n\n      constructor(name) {\n          this.id   = IdGenerator.#nextId++;  // each instance gets a unique id\n          this.name = name;\n      }\n      static reset() { IdGenerator.#nextId = 1; }  // for testing\n  }\n\n  const a = new IdGenerator("Alice");  // id: 1\n  const b = new IdGenerator("Bob");    // id: 2\n  const c = new IdGenerator("Carol");  // id: 3\n\nStatic vs instance - the rule:\n  // Static:   belongs to the CLASS - call on class name\n  //           "operation involving the class itself"\n  //           validation helpers, factory methods, constants, registries\n  // Instance: belongs to an OBJECT - call on an instance\n  //           "operation on this specific object\'s data"',
    bullets: [
      '🏛️  Static: belongs to the class, not an instance - call as ClassName.method(), not obj.method()',
      '🏭 Factory methods: Color.fromHex("#fff") - named creation paths, can conditionally return subclasses',
      '🔢 Static properties: shared across ALL instances - ID counters, registries, class-level config',
      '🧮 Utility statics: pure helper functions grouped under a class namespace (MathUtils, StringUtils)',
    ],
    tip: 'Static factory methods are superior to multiple constructors (which JavaScript doesn\'t support anyway) because they have names that communicate intent. new Color(255, 255, 255) - what are those numbers? Color.fromRGB(255, 255, 255) is self-explanatory. Color.fromHex("#ffffff") makes the format explicit. Color.WHITE makes the semantic obvious. Named factory methods also allow returning cached instances (Color.WHITE can return the same object each time - a flyweight pattern), returning subclasses, or performing complex setup that wouldn\'t fit cleanly in a constructor. This is why many libraries prefer static factory methods over public constructors.',
  },
  {
    type: 'theory',
    title: 'Multiple Instances - Independence and Shared Behavior 🔀',
    text: 'Creating multiple instances from one class is fundamental to OOP\'s power. Understanding what is shared and what is independent is critical.\n\nEach instance has its own data:\n  class Player {\n      static #count = 0;\n\n      constructor(name) {\n          this.name    = name;\n          this.health  = 100;\n          this.score   = 0;\n          this.level   = 1;\n          this.id      = ++Player.#count;\n      }\n      takeDamage(dmg) { this.health = Math.max(0, this.health - dmg); }\n      heal(amount)    { this.health = Math.min(100, this.health + amount); }\n      addScore(pts)   { this.score += pts; this.#checkLevelUp(); }\n      #checkLevelUp() { if (this.score >= this.level * 100) this.level++; }\n      get isAlive()   { return this.health > 0; }\n  }\n\n  const p1 = new Player("Alice");   // id: 1, health: 100, score: 0\n  const p2 = new Player("Bob");     // id: 2, health: 100, score: 0\n  const p3 = new Player("Carol");   // id: 3, health: 100, score: 0\n\n  p1.takeDamage(30);   // p1.health = 70\n  p2.addScore(150);    // p2.score = 150, p2.level = 2\n  p3.heal(50);         // p3.health = 100 (already at max)\n\n  // Each player\'s state is completely independent:\n  console.log(p1.health);  // 70\n  console.log(p2.health);  // 100  - untouched\n  console.log(p2.level);   // 2\n  console.log(p3.level);   // 1    - untouched\n\nShared across instances:\n  // 1. Methods (on prototype - one copy shared by all instances)\n  p1.takeDamage === p2.takeDamage;  // true - same function\n  p1.takeDamage === p3.takeDamage;  // true - same function\n\n  // 2. Static properties (on the class itself)\n  // Player.#count tracks ALL players created - shared counter\n\n  // 3. Class reference\n  p1.constructor === p2.constructor;  // true - both are Player\n\nIterating over instances:\n  // Pattern: keep a registry on the class:\n  class Entity {\n      static #all = [];\n      constructor(name) {\n          this.name = name;\n          Entity.#all.push(this);\n      }\n      static getAll()   { return [...Entity.#all]; }  // return a copy\n      static findByName(name) { return Entity.#all.find(e => e.name === name); }\n      static count()    { return Entity.#all.length; }\n  }\n  const e1 = new Entity("A");\n  const e2 = new Entity("B");\n  Entity.count();          // 2\n  Entity.findByName("A");  // e1',
    bullets: [
      '🔀 Independent data: each instance has its own copy of all properties set in the constructor',
      '🤝 Shared methods: all instances share the same method functions via the prototype - memory efficient',
      '🔢 Static registry: static #all = [] - class-level list of all instances for lookup/iteration',
      '🆔 Auto-increment ID: static #count - increments per-construction, gives each instance a unique ID',
    ],
    tip: 'The prototype sharing of methods is a key JavaScript optimization. If you have 10,000 Player instances, there are 10,000 separate copies of name, health, score, level (instance data) - but only ONE copy of takeDamage, heal, addScore in memory (on Player.prototype). This is why classes are memory-efficient. The apparent "each object has methods" is a mental shortcut - really, each object has a prototype link to the class, and methods are resolved through that link. Direct property inspection confirms this: Object.hasOwn(player, "health") is true (own property); Object.hasOwn(player, "takeDamage") is false (inherited from prototype).',
  },
  {
    type: 'theory',
    title: 'Object References, Equality, and Copying 🔗',
    text: 'Understanding how objects behave in memory - references, equality checks, and copying - prevents subtle bugs that trip up many developers.\n\nReference semantics - how object variables work:\n  const a = new Point(1, 2);\n  const b = a;             // b holds a REFERENCE to the SAME object\n\n  b.x = 99;               // modifies THE SAME object a refers to\n  console.log(a.x);       // 99 - a and b are the same object!\n\n  // To confirm they\'re the same:\n  console.log(a === b);   // true - same reference\n\nEquality for objects:\n  const p1 = new Point(1, 2);\n  const p2 = new Point(1, 2);  // DIFFERENT object, same data\n\n  p1 === p2;   // false - different objects in memory\n  p1 == p2;    // false - same result\n\n  // To compare by VALUE, you must implement equals():\n  class Point {\n      constructor(x, y) { this.x = x; this.y = y; }\n      equals(other) {\n          return other instanceof Point && this.x === other.x && this.y === other.y;\n      }\n  }\n  p1.equals(p2);  // true - value equality\n\nShallow copy - one level deep:\n  const original = { name: "Alice", address: { city: "NYC" } };\n\n  // Spread operator (shallow):\n  const copy1 = { ...original };\n  copy1.name = "Bob";              // only affects copy1\n  copy1.address.city = "LA";      // ALSO affects original! (shared reference)\n\n  // Object.assign (also shallow):\n  const copy2 = Object.assign({}, original);\n\nDeep copy - all levels:\n  // Simple but limited (no functions, no Date, no undefined):\n  const deep1 = JSON.parse(JSON.stringify(original));\n\n  // Modern (handles more types):\n  const deep2 = structuredClone(original);  // native deep clone (ES2022)\n\n  // For class instances with custom logic - implement clone():\n  class BankAccount {\n      clone() {\n          const copy = new BankAccount(this.owner, this.#balance);\n          copy.#transactions = [...this.#transactions];  // shallow copy of array\n          return copy;\n      }\n  }\n\nPassing objects to functions:\n  function zero(account) {\n      account.balance = 0;  // MODIFIES the original - no copy made!\n  }\n  const acc = new BankAccount("Alice", 1000);\n  zero(acc);\n  console.log(acc.balance);  // 0 - the original was mutated!',
    bullets: [
      '🔗 References: object variables store a reference (address) not a copy - assignment shares the same object',
      '❌ === on objects: checks identity (same reference), not value equality - implement equals() for value comparison',
      '📄 Shallow copy: { ...obj } copies top-level - nested objects are still shared references',
      '📋 Deep copy: structuredClone(obj) - native deep clone (ES2022); handles all JSON-safe types',
    ],
    tip: 'The "function modifies the original" behavior is one of the most common JavaScript gotchas. When you pass an object to a function, the function gets a reference to the same object. Any property mutations inside the function affect the original. This is sometimes intentional (the function\'s purpose IS to modify the object) and sometimes a bug (the function was supposed to work on a copy). The solution: if a function should not modify its input, either document that it mutates, or have the function make a copy at the start: const local = { ...input }. In functional programming, the convention is to always return new objects rather than mutating inputs.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword declares a method or property that belongs to the CLASS itself rather than to any instance. It is called directly on the class name (e.g. ClassName.method()) and cannot access instance data through "this".',
    codeParts: ['class Temperature {\n    #celsius;\n\n    constructor(celsius) { this.#celsius = celsius; }\n\n    // Instance methods - called on an object:\n    toFahrenheit() { return this.#celsius * 9/5 + 32; }\n    toKelvin()     { return this.#celsius + 273.15; }\n\n    // ', ' methods - called on the CLASS, not an instance:\n    ', ' fromFahrenheit(f) { return new Temperature((f - 32) * 5/9); }\n    ', ' fromKelvin(k)     { return new Temperature(k - 273.15); }\n    ', ' absolute_zero()   { return new Temperature(-273.15); }\n\n    // ', ' property - belongs to the class:\n    ', ' get BOILING_POINT() { return new Temperature(100); }\n\n    get celsius() { return this.#celsius; }\n    toString()    { return `${this.#celsius.toFixed(1)}°C`; }\n}\n\n// Calling instance methods (need an object):\nconst t = new Temperature(25);\nconsole.log(t.toFahrenheit());    // 77\n\n// Calling ', ' methods (called on the CLASS directly):\nconst boiling = Temperature.BOILING_POINT;\nconst body    = Temperature.fromFahrenheit(98.6);\nconsole.log(body.celsius.toFixed(1));  // 37.0'],
    answer: 'static',
    tiles: ['static', 'class', 'shared', 'global'],
  },
  {
    type: 'theory',
    title: '`this` Inside Classes - Context and Binding 🎯',
    text: '`this` inside a class method refers to the current instance. But `this` can be lost - understanding binding prevents a whole category of bugs.\n\nHow `this` works in methods:\n  class Timer {\n      constructor(label) {\n          this.label   = label;\n          this.elapsed = 0;\n      }\n      tick() {\n          this.elapsed++;  // `this` is the Timer instance\n          console.log(`${this.label}: ${this.elapsed}s`);\n      }\n  }\n\n  const t = new Timer("Workout");\n  t.tick();  // "Workout: 1s" - `this` is t ✓\n\nThe `this` problem - losing context:\n  const tick = t.tick;     // extract the method into a variable\n  tick();                  // TypeError: Cannot read properties of undefined\n  // `this` is undefined (strict mode) or window (sloppy mode)\n  // because the method is called WITHOUT an object before the dot!\n\n  // Why? `this` in JS is determined by HOW a function is CALLED:\n  t.tick();      // ← called as a method of t  → this = t   ✓\n  tick();        // ← called as a plain function → this = undefined  ✗\n  tick.call(t);  // ← explicitly set this = t  → this = t   ✓\n\nWhen `this` gets lost:\n  // 1. Passing method as callback:\n  setTimeout(t.tick, 1000);       // `this` is lost inside setTimeout\n\n  // 2. Event listener:\n  button.addEventListener("click", t.tick);  // `this` is the button, not t\n\n  // 3. Destructuring:\n  const { tick } = t;  // detached from t\n  tick();              // `this` is undefined\n\nFixes for lost `this`:\n  // Fix 1 - arrow function wrapper (captures `this` from enclosing scope):\n  setTimeout(() => t.tick(), 1000);  // arrow captures t ✓\n  button.addEventListener("click", () => t.tick());\n\n  // Fix 2 - .bind() - creates a new function with `this` permanently set:\n  const boundTick = t.tick.bind(t);\n  setTimeout(boundTick, 1000);  // always uses t ✓\n\n  // Fix 3 - class field arrow function (auto-bound to instance):\n  class Timer {\n      tick = () => {  // arrow function as class field - this is always the instance\n          this.elapsed++;\n          console.log(`${this.label}: ${this.elapsed}s`);\n      };\n  }\n  // Cost: each instance gets its OWN copy of tick (not shared on prototype)\n  // But this is fine for event handlers that need bound callbacks.',
    bullets: [
      '🎯 this in a method: the object BEFORE the dot - t.tick() makes this = t',
      '⚠️  Lost this: extracting a method into a variable detaches it from its object - this becomes undefined',
      '🔗 .bind(obj): creates a permanently bound copy of the function - this always equals obj',
      '➡️  Arrow class field: tick = () => {} - each instance gets its own copy, always bound to the instance',
    ],
    tip: 'The rule for `this` in JavaScript: `this` is determined at CALL TIME, not at DEFINITION TIME (unlike most OOP languages where `this` always means the current instance). The method that "lives on" an object is just a function reference - when detached and called without context, JavaScript has no object to bind to `this`. The arrow function fix works because arrow functions don\'t have their own `this` - they inherit it from the enclosing lexical scope. When you write tick = () => { this.elapsed++ } in a class field, the arrow captures `this` from the constructor scope (which IS the instance). React developers hit this constantly: passing this.handleClick to onClick in JSX - always bind or use arrow class fields for event handlers.',
  },
  {
    type: 'theory',
    title: 'Method Chaining - The Fluent Interface Pattern ⛓️',
    text: 'Method chaining lets you call multiple methods on the same object in a single expression. It creates readable, pipeline-style code by returning `this` from methods.\n\nBasic method chaining:\n  class QueryBuilder {\n      #table = "";\n      #conditions = [];\n      #orderByField = null;\n      #limitNum = null;\n      #selectFields = ["*"];\n\n      from(table)    { this.#table = table;          return this; }\n      select(...f)   { this.#selectFields = f;       return this; }\n      where(cond)    { this.#conditions.push(cond);  return this; }\n      orderBy(field) { this.#orderByField = field;   return this; }\n      limit(n)       { this.#limitNum = n;           return this; }\n\n      build() {\n          let sql = `SELECT ${this.#selectFields.join(",")} FROM ${this.#table}`;\n          if (this.#conditions.length)\n              sql += ` WHERE ${this.#conditions.join(" AND ")}`;\n          if (this.#orderByField)\n              sql += ` ORDER BY ${this.#orderByField}`;\n          if (this.#limitNum)\n              sql += ` LIMIT ${this.#limitNum}`;\n          return sql;\n      }\n  }\n\n  // Without chaining:\n  const q = new QueryBuilder();\n  q.from("users");\n  q.select("name", "email");\n  q.where("age > 18");\n  q.where("active = true");\n  q.orderBy("name");\n  q.limit(10);\n  const sql = q.build();\n\n  // WITH chaining - reads like a natural query description:\n  const sql = new QueryBuilder()\n      .from("users")\n      .select("name", "email")\n      .where("age > 18")\n      .where("active = true")\n      .orderBy("name")\n      .limit(10)\n      .build();\n\nReal-world examples of fluent interfaces:\n  // JavaScript array methods (built-in chaining):\n  const result = [1,2,3,4,5]\n      .filter(n => n % 2 === 0)\n      .map(n => n * 10)\n      .reduce((sum, n) => sum + n, 0);  // 60\n\n  // Axios (HTTP client):\n  axios.get("/api/users").then(r => r.data).catch(handleError);\n\nWhen to return `this` vs a new instance:\n  // Mutable builder - return this (same object modified):\n  builder.where("x > 0").limit(10)  // same builder object\n\n  // Immutable value objects - return new instance:\n  const doubled = money.multiply(2);  // new Money, original unchanged\n  // Both are valid patterns - choose based on whether mutation is appropriate',
    bullets: [
      '⛓️  Chaining: return this from mutating methods - lets callers chain multiple calls on one line',
      '📖 Readability: chain reads left-to-right like a description of intent - close to natural language',
      '🏗️  Builder pattern: create complex objects step-by-step - QueryBuilder, EmailBuilder, RequestBuilder',
      '🔄 Array methods: filter, map, reduce already chain - same return-new-value pattern',
    ],
    tip: 'Method chaining is most valuable when you have a "configuration" or "building" phase with many optional settings. QueryBuilder, EmailBuilder, or a test assertion like expect(value).toBe(5).not.toBeNull() - these all benefit from chaining because you\'re making a series of related decisions about one thing. The key design decision: if your method MUTATES the object, return this for chaining. If it TRANSFORMS (produces a value object), return the new instance. Mixing both in one class is confusing. Lodash\'s chain() wrapper and JavaScript\'s Promise (.then().catch().finally()) are both classic chainable interfaces.',
  },
  {
    type: 'theory',
    title: 'Object Literals vs Classes - When to Use Which 🤔',
    text: 'Not every object needs a class. JavaScript has two main ways to create objects - knowing when to use each is a mark of good judgment.\n\nObject literals - for simple, one-off data containers:\n  // Configuration object - just data, no behavior needed:\n  const config = {\n      host:     "localhost",\n      port:     3000,\n      debug:    false,\n      timeout:  5000,\n  };\n\n  // Point in space - simple value, maybe some methods:\n  const point = {\n      x: 3, y: 4,\n      distanceTo(other) {\n          return Math.sqrt((this.x-other.x)**2 + (this.y-other.y)**2);\n      },\n      toString() { return `(${this.x}, ${this.y})`; },\n  };\n\n  // API response parsing - one-time data shape:\n  const user = { id: 1, name: "Alice", role: "admin" };\n\nClasses - when you need these capabilities:\n  // 1. Multiple instances:\n  const a = new BankAccount("Alice", 1000);\n  const b = new BankAccount("Bob",   500);\n\n  // 2. Invariant enforcement (validation in constructor/setters):\n  class Email {\n      constructor(address) {\n          if (!/^[^@]+@[^@]+\\.[^@]+$/.test(address))\n              throw new TypeError("Invalid email");\n          this._address = address;\n      }\n  }\n\n  // 3. instanceof checks:\n  if (thing instanceof BankAccount) { ... }\n\n  // 4. Inheritance:\n  class SavingsAccount extends BankAccount { ... }\n\n  // 5. Private state:\n  class Session { #token; #expires; ... }\n\n  // 6. Method sharing (one prototype copy for thousands of instances):\n  // 10,000 objects sharing methods efficiently\n\nPOJO (Plain Old JavaScript Object) - just data:\n  // Ideal for: API payloads, config, simple records, DTO (data transfer objects)\n  const order = { id: 42, items: [...], total: 99.99, status: "pending" };\n  // No behavior, no invariants, no multiple instances - object literal wins.\n\nThe decision flowchart:\n  Need multiple instances?   → class\n  Need inheritance?          → class\n  Need private state?        → class\n  Need instanceof checks?    → class\n  Just grouping related data? → object literal\n  One-time configuration?    → object literal',
    bullets: [
      '📝 Object literal: simple one-off data grouping - config objects, API responses, simple records',
      '🏗️  Class: multiple instances, invariants, inheritance, private state, instanceof checks',
      '📦 POJO: plain object for data transfer - no methods, no invariants, just a named bag of values',
      '🧭 Decision: if you\'ll ever say "create five of these" → class; if it\'s one unique thing → literal',
    ],
    tip: 'A common over-engineering mistake is creating classes for everything. A function that returns a configuration object doesn\'t need to be a class - it\'s just data. The smell of over-engineering: a class with only one instance ever created (a singleton that could be a module); a class with only static methods (just use a module/namespace); a class whose constructor takes no arguments (just create an object literal). Conversely, the smell of under-using classes: the same object shape created in 20 different places with repeated logic (use a factory function or class); objects that have validation rules that are sometimes respected and sometimes not (use a class with a constructor).',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Inside a class method, __________ refers to the current instance - the specific object on which the method was called. It gives the method access to the object\'s own properties and other methods.',
    codeParts: ['class Rectangle {\n    constructor(width, height) {\n        // __________ refers to the new instance being created:\n        ', '.width  = width;\n        ', '.height = height;\n    }\n\n    get area()      { return ', '.width * ', '.height; }\n    get perimeter() { return 2 * (', '.width + ', '.height); }\n    get isSquare()  { return ', '.width === ', '.height; }\n\n    scale(factor) {\n        // Returns a NEW Rectangle - doesn\'t mutate this one\n        return new Rectangle(', '.width * factor, ', '.height * factor);\n    }\n\n    describe() {\n        return `Rectangle: ${', '.width}×${', '.height} (area: ${', '.area})`;\n    }\n}\n\nconst r = new Rectangle(4, 6);\nconsole.log(r.area);           // 24\nconsole.log(r.describe());     // "Rectangle: 4×6 (area: 24)"\n\nconst big = r.scale(3);\nconsole.log(big.describe());   // "Rectangle: 12×18 (area: 216)"'],
    answer: 'this',
    tiles: ['this', 'self', 'instance', 'object'],
  },
  {
    type: 'theory',
    title: 'The Prototype Chain - How JavaScript Classes Work 🔬',
    text: 'JavaScript classes are syntactic sugar over the prototype system. Understanding prototypes explains how method sharing, inheritance, and instanceof actually work under the hood.\n\nPrototype - the shared method store:\n  class Animal {\n      constructor(name) { this.name = name; }\n      speak() { return `${this.name} makes a noise.`; }\n  }\n\n  // Under the hood, class creates:\n  // Animal.prototype.speak = function() { ... }\n\n  const dog = new Animal("Rex");\n\n  // dog has its OWN property: name = "Rex"\n  // dog does NOT have its own speak - it looks up the prototype chain:\n  // dog → Animal.prototype (has speak) ✓\n\nThe prototype lookup chain:\n  dog.speak()  →  dog.speak?  No → Animal.prototype.speak?  Yes ✓ Call it.\n\n  // Every object has an internal [[Prototype]] link:\n  Object.getPrototypeOf(dog) === Animal.prototype;   // true\n  Object.getPrototypeOf(Animal.prototype) === Object.prototype;  // true\n  Object.getPrototypeOf(Object.prototype) === null;  // end of chain\n\n  // Full chain: dog → Animal.prototype → Object.prototype → null\n\ninspecting the chain:\n  dog.hasOwnProperty = undefined;  // NOT on dog itself\n  // How can we call dog.hasOwnProperty()?\n  // Answer: inherited from Object.prototype!\n\n  // Methods every object gets from Object.prototype:\n  dog.hasOwnProperty("name")   // true (own)\n  dog.hasOwnProperty("speak")  // false (inherited)\n  dog.toString()               // inherited from Object.prototype\n  dog.valueOf()                // inherited from Object.prototype\n\nHow `new` actually works:\n  function Animal_old(name) {\n      this.name = name;      // 3. Set properties on the new object\n  }\n  Animal_old.prototype.speak = function() { return this.name + " speaks"; };\n\n  // new Animal_old("Rex") does:\n  // 1. Create empty object: obj = {}\n  // 2. Set prototype: Object.setPrototypeOf(obj, Animal_old.prototype)\n  // 3. Run constructor with this=obj: Animal_old.call(obj, "Rex")\n  // 4. Return obj\n\nWhy this matters practically:\n  // Checking instance type:\n  dog instanceof Animal;  // true - Animal.prototype is in dog\'s chain\n\n  // Checking own vs inherited:\n  Object.hasOwn(dog, "name");   // true\n  Object.hasOwn(dog, "speak");  // false - inherited\n\n  // Performance: 10,000 Animal instances share ONE speak function on Animal.prototype',
    bullets: [
      '🔬 Prototype: every class creates a .prototype object - methods are stored there, shared by all instances',
      '🔗 Lookup chain: property not found → check prototype → check prototype\'s prototype → Object.prototype → null',
      '🧬 Class = sugar: class syntax creates constructor functions + prototype wiring automatically',
      '⚡ Efficiency: 10,000 instances share methods on ONE prototype - not 10,000 separate function copies',
    ],
    tip: 'You don\'t need to manually use the prototype chain in modern code - class syntax handles it correctly. But understanding it explains several behaviors: why instanceof works (it walks the prototype chain), why toString() exists on every object (inherited from Object.prototype), why adding a method to a class after creating instances still works for those instances (they look up the prototype dynamically, not a snapshot). It also explains why class fields (this.name in constructor) are OWN properties while methods are PROTOTYPE properties - they behave differently under Object.hasOwn() and for...in loops.',
  },
  {
    type: 'theory',
    title: 'Composition - Objects Inside Objects 🧩',
    text: 'Composition means building complex objects by combining simpler ones - an object\'s properties can be other objects. This is often preferable to deep inheritance.\n\nComposition vs Inheritance - the fundamental comparison:\n  // INHERITANCE (is-a): Car IS-A Vehicle\n  class Vehicle { fuel; speed; accelerate() {} }\n  class Car extends Vehicle { doors; trunk; } }\n\n  // COMPOSITION (has-a): Car HAS-A Engine, HAS-A GPS\n  class Engine { horsepower; rpm; start() {} throttle() {} }\n  class GPS    { location; route; navigate(dest) {} }\n  class Car {\n      engine = new Engine(200);\n      gps    = new GPS();\n      // HAS an engine, HAS a GPS - doesn\'t inherit from either\n  }\n\nComposition example - a rich user object:\n  class Address {\n      constructor(street, city, country) {\n          this.street  = street;\n          this.city    = city;\n          this.country = country;\n      }\n      toString() { return `${this.street}, ${this.city}, ${this.country}`; }\n  }\n\n  class PaymentMethod {\n      #cardNumber; #expiry;\n      constructor(last4, expiry, brand) {\n          this.last4  = last4;\n          this.#expiry = expiry;\n          this.brand  = brand;\n      }\n      isExpired() { return new Date() > new Date(this.#expiry); }\n      display()   { return `${this.brand} ending ${this.last4}`; }\n  }\n\n  class User {\n      constructor(name, email) {\n          this.name    = name;\n          this.email   = email;\n          this.address = null;         // composed part - set later\n          this.payments = [];          // array of composed objects\n      }\n      setAddress(street, city, country) {\n          this.address = new Address(street, city, country);\n      }\n      addPayment(last4, expiry, brand) {\n          this.payments.push(new PaymentMethod(last4, expiry, brand));\n      }\n      get primaryPayment() {\n          return this.payments.find(p => !p.isExpired());\n      }\n  }\n\n  const alice = new User("Alice", "alice@example.com");\n  alice.setAddress("123 Main St", "NYC", "USA");\n  alice.addPayment("4242", "2026-12", "Visa");\n  console.log(alice.address.toString());\n  console.log(alice.primaryPayment.display());',
    bullets: [
      '🧩 Composition: has-a relationship - Car HAS-A Engine; User HAS-A Address; Order HAS-A PaymentMethod',
      '⚖️  vs Inheritance: is-a = inherit; has-a = compose - prefer composition when in doubt',
      '🔧 Encapsulated parts: Address and PaymentMethod hide their internals from User',
      '📦 Complex from simple: build rich domain objects by assembling focused, single-responsibility parts',
    ],
    tip: 'The "composition over inheritance" principle is one of the most important in software design. Inheritance creates tight coupling between parent and child classes - changing the parent can break all children. Composition is looser: a User USES an Address object but doesn\'t inherit from it. If Address changes internally, User is unaffected as long as Address.toString() still works. A common rule: prefer composition unless you need (1) genuine is-a relationships, (2) polymorphism (different subclasses substituted at runtime), or (3) you need to override individual methods. If you only want code reuse, use composition or helper functions.',
  },
  {
    type: 'theory',
    title: 'Well-Known Methods - toString, valueOf, Symbol.iterator 🔮',
    text: 'JavaScript calls certain method names automatically in specific situations. Implementing these makes your objects work seamlessly with built-in language features.\n\ntoString() - string coercion:\n  class Color {\n      constructor(r, g, b) { this.r = r; this.g = g; this.b = b; }\n\n      toString() {\n          const hex = n => n.toString(16).padStart(2, "0");\n          return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}`;\n      }\n  }\n\n  const red = new Color(255, 0, 0);\n  `Color: ${red}`;          // "Color: #ff0000" - template literal calls toString()\n  "Color: " + red;          // "Color: #ff0000" - string concat calls toString()\n  console.log(red);         // Color { r:255, g:0, b:0 } - console uses its own repr\n\nvalueOf() - numeric coercion:\n  class Money {\n      constructor(amount, currency) { this.amount = amount; this.currency = currency; }\n      valueOf()  { return this.amount; }  // called in arithmetic context\n      toString() { return `${this.currency}${this.amount.toFixed(2)}`; }\n  }\n  const price    = new Money(10.00, "$");\n  const discount = new Money(2.50, "$");\n\n  price + discount;        // 12.5 - uses valueOf()\n  price > discount;        // true - uses valueOf()\n  `${price}`;              // "$10.00" - uses toString()\n\n[Symbol.iterator]() - make objects iterable:\n  class Range {\n      constructor(start, end, step = 1) {\n          this.start = start; this.end = end; this.step = step;\n      }\n      [Symbol.iterator]() {\n          let current = this.start;\n          const end   = this.end;\n          const step  = this.step;\n          return {\n              next() {\n                  if (current <= end) {\n                      const value = current;\n                      current += step;\n                      return { value, done: false };\n                  }\n                  return { value: undefined, done: true };\n              }\n          };\n      }\n  }\n\n  const r = new Range(1, 5);\n  for (const n of r) console.log(n);  // 1, 2, 3, 4, 5\n  [...new Range(0, 10, 2)];           // [0, 2, 4, 6, 8, 10]\n  const [first, second] = new Range(100, 200, 50);  // 100, 150\n\n[Symbol.toPrimitive] - full control over coercion:\n  class Temperature {\n      #c;\n      constructor(c) { this.#c = c; }\n      [Symbol.toPrimitive](hint) {\n          if (hint === "number") return this.#c;\n          if (hint === "string") return `${this.#c}°C`;\n          return this.#c;  // default\n      }\n  }',
    bullets: [
      '🔤 toString(): called in string contexts - template literals, string concatenation - define for readable output',
      '🔢 valueOf(): called in numeric/comparison contexts - define for arithmetic on value objects like Money',
      '🔄 [Symbol.iterator](): makes objects work with for...of, spread [...obj], destructuring',
      '🎛️  [Symbol.toPrimitive](hint): full control over coercion - receives "number", "string", or "default"',
    ],
    tip: 'Implementing Symbol.iterator transforms your custom classes into first-class citizens of JavaScript\'s iteration protocol. Any class with [Symbol.iterator]() works with for...of, the spread operator, Array.from(), destructuring assignment, and Promise.all(). This is how built-in types like Array, Map, Set, and String are iterable - they all implement this protocol. Creating a Range, Pagination, or Tree class that supports for...of makes consuming code dramatically cleaner. Similarly, toString() is often the first method worth adding to any domain class - it makes logging and debugging far easier.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding - you\'ve mastered Objects and Classes at full depth!\n\n✅ Blueprint vs Instance - class is the blueprint (one definition); object is an instance (many can exist); new keyword: allocate → prototype → constructor → return\n✅ Object anatomy - state (data), behavior (methods), identity (uniqueness); reference types - variables store references not copies; own vs inherited properties\n✅ Class syntax - no commas; no function keyword; # for private; static for class-level; get/set for accessors; constructor; instance methods\n✅ Constructor - runs once at creation; validate all inputs first; throw on invalid data; default params with destructured options object; static factory methods as alternatives\n✅ Instance methods - shared on prototype (one copy); operate via this; mutation (modify in place) vs transformation (return new object); private helper methods with #\n✅ Getters/setters - get prop() accessed without (); set prop(v) called on assignment; computed derived properties; lazy caching; virtual properties always current\n✅ Private fields (#) - language-enforced (SyntaxError if accessed outside); _ was convention only; #field in obj for membership test; private methods too\n✅ Static members - belong to CLASS not instances; factory methods (Color.fromHex); class-level counters and registries; utility namespacing (MathUtils)\n✅ Multiple instances - independent data per instance; shared method code on prototype; static registry pattern; auto-increment ID with static counter\n✅ References and equality - assignment shares reference; === checks identity not value; implement equals() for value comparison; shallow vs deep copy (structuredClone)\n✅ this binding - determined at call time; lost when method detached; fixes: arrow wrapper, .bind(), arrow class field (own copy per instance, always bound)\n✅ Method chaining - return this from mutating methods; fluent builder pattern; QueryBuilder example; vs transforming methods that return new instances\n✅ Object literals vs classes - literals for simple one-off data; classes for multiple instances / invariants / inheritance / private state / instanceof\n✅ Prototype chain - class creates constructor + .prototype; methods stored on .prototype; lookup: instance → Class.prototype → Object.prototype → null; instanceof walks chain\n✅ Composition - has-a relationship; User HAS-A Address, HAS-A PaymentMethod; prefer over inheritance for code reuse; loose coupling between parts\n✅ Well-known methods - toString() for string contexts; valueOf() for numeric; [Symbol.iterator]() enables for...of/spread/destructuring; [Symbol.toPrimitive] for full coercion control',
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
      background: '#001a18', borderRadius: 14, padding: '1.25rem 1.5rem',
      marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace",
      fontSize: '0.88rem', lineHeight: 1.8,
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)', whiteSpace: 'pre-wrap',
    }}>
      {parts.map((part, i) => {
        if (i === parts.length - 1) {
          return <span key={i} style={{ color: '#ccfbf1' }}>{part}</span>;
        }
        return (
          <span key={i}>
            <span style={{ color: '#ccfbf1' }}>{part}</span>
            <span style={{
              display: 'inline-block', minWidth: 110, padding: '1px 10px',
              borderBottom: `2.5px solid ${borderColor}`,
              color: blankColor, fontWeight: 700, textAlign: 'center',
              transition: 'color 0.2s, border-color 0.2s', verticalAlign: 'middle',
            }}>
              {selected || '           '}
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function OOPClassesObjectsLessonPage() {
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
          <p style={{ fontSize: '0.94rem', color: '#334155', margin: '0 0 1.2rem', lineHeight: 1.82, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {slide.bullets && (
          <ul style={{ margin: '0 0 1.2rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {slide.bullets.map((b, i) => (
              <li key={i} style={{
                fontSize: '0.89rem', color: '#334155', lineHeight: 1.55,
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
