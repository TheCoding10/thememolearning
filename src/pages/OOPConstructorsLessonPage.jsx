import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is a Constructor? - The Object\'s Birth Ritual 🌱',
    text: 'A constructor is a special method that runs exactly once - the moment an object is born. Its sole job is to bring an object from "empty memory" to "fully initialized and valid state."\n\nThe constructor in context:\n  class BankAccount {\n      constructor(owner, initialBalance) {\n          // This runs ONCE when you write: new BankAccount(...)\n          // At this point, `this` is the newly allocated empty object.\n          // By the time constructor exits, the object must be valid.\n          this.owner   = owner;\n          this.balance = initialBalance;\n          this.id      = BankAccount.#nextId++;\n          this.created = new Date();\n          this.txns    = [];\n      }\n      static #nextId = 1;\n  }\n  const acct = new BankAccount("Alice", 1000);\n  // acct is now FULLY INITIALIZED - every attribute is set, invariants hold\n\nWhat makes a constructor special - 5 properties:\n  1. NAME: always literally "constructor" - no other name works\n  2. CALLED BY: the `new` keyword, never by you directly\n  3. RUNS: exactly once, at object creation time - never again\n  4. RETURNS: nothing explicitly - `new` returns the object automatically\n  5. THIS: inside the constructor, `this` is the brand-new object being built\n\nEvery class has a constructor - implicit or explicit:\n  // No constructor written:\n  class Point {\n      x = 0;\n      y = 0;\n  }\n  // JavaScript adds an IMPLICIT constructor:\n  // constructor() {}  ← empty constructor, does nothing extra\n  // You can still do: new Point() → { x: 0, y: 0 }\n\n  // Explicit constructor:\n  class Point2 {\n      constructor(x, y) {\n          this.x = x;\n          this.y = y;\n      }\n  }\n  // new Point2(3, 4) → { x: 3, y: 4 }\n\nThe contract the constructor must fulfill:\n  // BEFORE constructor: empty object {} with prototype linked\n  // AFTER constructor:  fully valid object ready to use\n  // The object\'s invariants MUST hold when the constructor exits.\n  // Invariants = rules that are always true for the object\'s lifetime\n  // e.g. "balance is always >= 0" must be guaranteed by the constructor\n  //       if you don\'t enforce it here, every method must check it forever',
    bullets: [
      '🌱 Called once: constructor runs exactly once when `new ClassName(...)` is used - never again',
      '🔑 Special name: must be literally "constructor" - not "init", "setup", "initialize"',
      '📦 Returns nothing: constructor never returns a value - `new` handles the return automatically',
      '📋 Implicit default: classes with no constructor get an empty constructor() {} automatically',
    ],
    tip: 'The constructor\'s most important responsibility is establishing INVARIANTS - rules that must always be true about the object. A BankAccount\'s balance must be >= 0. A User must have a non-empty email. A Rectangle\'s dimensions must be positive. If you check these rules in the constructor, you can trust them everywhere else in the class - methods don\'t need to re-check them. If you skip constructor validation, EVERY method must defensively re-verify. "Objects should be born valid, not gradually coerced into validity" is the guiding principle.',
  },
  {
    type: 'theory',
    title: 'Constructor Syntax In Full - Every Detail 📝',
    text: 'The constructor keyword has specific syntax rules and interactions with class features. Understanding each detail prevents subtle bugs.\n\nFull constructor syntax:\n  class Product {\n      // Class field declarations - initialized BEFORE constructor body runs:\n      #id;                   // private, set in constructor\n      #reviews   = [];       // private, pre-initialized to empty array\n      isActive   = true;     // public, pre-initialized to true\n      static #count = 0;    // static - shared across all instances\n\n      constructor(name, price, category) {\n          // 1. Class fields are already initialized when this line is reached\n          // 2. this = the new empty Product object (with fields set)\n          // 3. Now we set the values that need constructor arguments:\n          Product.#count++;\n          this.#id       = Product.#count;\n          this.name      = name;\n          this.price     = price;\n          this.category  = category;\n          // this.#reviews is already [] - no need to set it here\n          // this.isActive is already true - no need to set it here\n      }\n      static get totalCreated() { return Product.#count; }\n  }\n\nOnly ONE constructor per class (no overloading):\n  // ❌ SyntaxError - two constructors not allowed:\n  class BadClass {\n      constructor(x)    { this.x = x; }    // first\n      constructor(x, y) { this.x = x; this.y = y; }  // ← SyntaxError!\n  }\n  // JavaScript classes allow EXACTLY one constructor keyword per class.\n  // To handle multiple creation patterns, use default params or static factories.\n\nThe `new.target` meta-property:\n  class Shape {\n      constructor() {\n          // new.target = the class being directly instantiated\n          if (new.target === Shape) {\n              throw new Error("Shape is abstract - instantiate a subclass instead");\n          }\n          // When you do: new Circle(...) → new.target is Circle, not Shape\n          // So this check prevents: new Shape() but allows: new Circle()\n      }\n  }\n  class Circle extends Shape {\n      constructor(r) { super(); this.r = r; }  // new.target = Circle ✅\n  }\n  new Circle(5);   // ✅ works\n  new Shape();     // ❌ Error: Shape is abstract\n\nReturn value from constructor:\n  class Weirdness {\n      constructor() {\n          this.built = true;\n          return { surprise: true };  // returns an OBJECT\n      }\n  }\n  const w = new Weirdness();\n  w.built;    // undefined - the returned object replaced the instance!\n  w.surprise; // true - the plain object was returned instead\n  // RULE: if constructor returns an object, that object is used instead\n  // if constructor returns a primitive (or nothing), the new object is used\n  // In practice: NEVER return anything from a constructor',
    bullets: [
      '📋 One per class: exactly ONE constructor keyword - SyntaxError if you write two',
      '🔢 Field order: class fields initialize BEFORE the constructor body runs - use them as defaults',
      '🎯 new.target: the class actually being instantiated - lets abstract base classes detect direct use',
      '⚠️  Never return: returning an object from a constructor replaces the instance - always unexpected',
    ],
    tip: 'The `new.target` pattern for abstract base classes is the idiomatic JavaScript way to prevent instantiation of a base class that\'s only meant to be subclassed. TypeScript provides an `abstract` keyword that does this at compile time, but plain JavaScript has no such keyword - `new.target` is the runtime equivalent. The check if (new.target === Shape) throw new Error("abstract") is far more helpful than just silently creating a broken object that fails when you try to call unimplemented methods. Fail fast, fail clearly.',
  },
  {
    type: 'theory',
    title: 'Constructor Parameters - All Patterns and When to Use Each 🎛️',
    text: 'How you design the constructor\'s parameters defines the API for creating objects of your class. Good parameter design makes object creation readable, self-documenting, and forgiving.\n\nPattern 1 - Positional required parameters:\n  class Vector {\n      constructor(x, y, z) {\n          this.x = x; this.y = y; this.z = z;\n      }\n  }\n  new Vector(1, 2, 3);  // clear - all 3 are obviously the coordinates\n  // Good for: 1-3 params of obvious, fixed semantic meaning\n  // Bad for:  4+ params or any boolean (boolean position args are confusing)\n\nPattern 2 - Default parameter values:\n  class Circle {\n      constructor(radius = 1, x = 0, y = 0, color = "black") {\n          this.radius = radius; this.x = x; this.y = y; this.color = color;\n      }\n  }\n  new Circle();            // unit circle at origin, black\n  new Circle(5);           // radius=5, rest default\n  new Circle(5, 10, 20);   // radius=5, centered at (10,20), black\n  // Good for: simple classes where most params have sensible defaults\n\nPattern 3 - Options object (most flexible):\n  class Server {\n      constructor({\n          host      = "localhost",\n          port      = 3000,\n          timeout   = 5000,\n          maxConns  = 100,\n          ssl       = false,\n          debug     = false,\n      } = {}) {\n          this.host     = host;\n          this.port     = port;\n          this.timeout  = timeout;\n          this.maxConns = maxConns;\n          this.ssl      = ssl;\n          this.debug    = debug;\n      }\n  }\n  new Server();                              // all defaults\n  new Server({ port: 8080 });               // only change port\n  new Server({ ssl: true, port: 443 });     // two overrides\n  // Good for: 4+ optional params, any boolean params, config objects\n  // MUST have = {} at end to allow zero-argument construction\n\nPattern 4 - Mixed: required + options:\n  class Database {\n      constructor(connectionString, {\n          poolSize    = 5,\n          timeout     = 30000,\n          ssl         = false,\n          retries     = 3,\n      } = {}) {\n          if (!connectionString) throw new Error("connectionString is required");\n          this.url      = connectionString;\n          this.poolSize = poolSize;\n          this.timeout  = timeout;\n          this.ssl      = ssl;\n          this.retries  = retries;\n      }\n  }\n  new Database("postgres://...");            // required + all defaults\n  new Database("postgres://...", { ssl: true, poolSize: 20 });\n\nPattern 5 - Data object (maps a plain data object):\n  class UserDTO {\n      constructor({ id, name, email, role = "user", createdAt } = {}) {\n          this.id        = id;\n          this.name      = name;\n          this.email     = email;\n          this.role      = role;\n          this.createdAt = createdAt ? new Date(createdAt) : new Date();\n      }\n  }\n  new UserDTO(apiResponse);  // map API response to typed object',
    bullets: [
      '📍 Positional: (x, y, z) - clear for 2-3 obvious fixed-meaning args; confusing beyond that',
      '⚙️  Default params: (r = 1, x = 0) - callers skip what they don\'t need to override',
      '📋 Options object: ({ port = 3000, ssl = false } = {}) - named, self-documenting, all optional',
      '🔀 Mixed: (required, { optional = default } = {}) - combines clarity for required + flexibility for optional',
    ],
    tip: 'The single most impactful constructor design decision is: "should I use an options object?" Use it whenever you have 3+ parameters where any are optional, OR any are boolean. The reason booleans are dangerous in positional arguments: new Server("host", 3000, true, false, 5000) - what does `true` mean? What does `false` mean? You have to count positions and check the signature. With an options object: new Server("host", { ssl: true, debug: false, timeout: 5000 }) - the intent is perfectly clear. Every boolean parameter is essentially a named argument.',
  },
  {
    type: 'theory',
    title: 'Validation in Constructors - Fail Fast, Fail Clearly ✅',
    text: 'Constructor validation ensures objects are born valid. An invalid object that passes construction will cause mysterious errors far away from the actual mistake - validation at construction time pinpoints the bug immediately.\n\nType validation - check input types:\n  class Temperature {\n      constructor(value, unit = "C") {\n          // Type check:\n          if (typeof value !== "number" || isNaN(value)) {\n              throw new TypeError(`Temperature value must be a number, got: ${typeof value} (${value})`);\n          }\n          // Enum validation:\n          const validUnits = ["C", "F", "K"];\n          if (!validUnits.includes(unit)) {\n              throw new RangeError(`Unit must be C, F, or K - got: "${unit}"`);\n          }\n          // Range validation for Kelvin:\n          if (unit === "K" && value < 0) {\n              throw new RangeError(`Kelvin cannot be negative, got: ${value}`);\n          }\n          this.value = value;\n          this.unit  = unit;\n      }\n  }\n  new Temperature(100);        // ✅ 100°C\n  new Temperature("hot");      // ❌ TypeError: value must be a number\n  new Temperature(100, "X");   // ❌ RangeError: unit must be C, F, or K\n  new Temperature(-5, "K");    // ❌ RangeError: Kelvin cannot be negative\n\nObject/reference validation:\n  class Order {\n      constructor(customer, items) {\n          if (!customer)                     throw new TypeError("customer is required");\n          if (!(customer instanceof Customer)) throw new TypeError("customer must be a Customer instance");\n          if (!Array.isArray(items))         throw new TypeError("items must be an array");\n          if (items.length === 0)            throw new RangeError("Order must have at least one item");\n          if (!items.every(i => i instanceof Item)) throw new TypeError("All items must be Item instances");\n\n          this.customer = customer;\n          this.items    = [...items];  // defensive copy - caller can\'t mutate our items\n          this.id       = Order.#generateId();\n          this.created  = new Date();\n          this.status   = "pending";\n      }\n  }\n\nValidation helpers - keep the constructor readable:\n  class Money {\n      constructor(amount, currency) {\n          Money.#validateAmount(amount);\n          Money.#validateCurrency(currency);\n          this.amount   = Math.round(amount * 100) / 100;  // normalize to cents\n          this.currency = currency.toUpperCase();\n      }\n      static #validateAmount(v) {\n          if (typeof v !== "number" || isNaN(v)) throw new TypeError(`amount must be a number`);\n          if (v < 0)    throw new RangeError(`amount must be >= 0, got ${v}`);\n          if (v > 1e9)  throw new RangeError(`amount exceeds maximum (1 billion)`);\n      }\n      static #validateCurrency(v) {\n          if (typeof v !== "string")  throw new TypeError(`currency must be a string`);\n          if (!/^[A-Z]{3}$/.test(v.toUpperCase())) throw new RangeError(`currency must be a 3-letter code`);\n      }\n  }',
    bullets: [
      '🛡️  Fail fast: validate at construction - errors surface at the point of bad input, not 10 calls later',
      '📝 Descriptive errors: include what was expected AND what was received - TypeError vs RangeError',
      '🔍 Type AND range: check typeof first, then check value range/enum/content separately',
      '🏗️  Private helpers: static #validate() methods - keeps constructor body readable while validating deeply',
    ],
    tip: 'There are two schools of thought on constructor validation: "validate everything" vs "trust your callers." The practical middle ground: validate at the BOUNDARIES of your system (input from users, data from APIs, arguments from external code) - but trust internally when you control the callers. If BankAccount is only ever constructed with data you control, you might skip some checks. But if BankAccount is part of a library other developers use, validate aggressively. The descriptive error message rule is absolute: throw new RangeError(`balance must be >= 0, got ${balance}`) is infinitely more helpful than throw new Error("invalid") - the latter requires debugger investigation; the former self-explains.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ statement is used inside a constructor to signal that an argument is invalid. It stops execution immediately, creates an error object with a descriptive message, and forces the caller to handle the problem - preventing invalid objects from being created.',
    codeParts: ['class Rectangle {\n    #width;\n    #height;\n\n    constructor(width, height) {\n        // Validate BEFORE storing - fail fast, fail clearly:\n        if (typeof width !== "number"  || isNaN(width)) {\n            ', ' new TypeError(`width must be a number, got: ${typeof width}`);\n        }\n        if (typeof height !== "number" || isNaN(height)) {\n            ', ' new TypeError(`height must be a number, got: ${typeof height}`);\n        }\n        if (width  <= 0) ', ' new RangeError(`width must be > 0, got: ${width}`);\n        if (height <= 0) ', " new RangeError(`height must be > 0, got: ${height}`);\n\n        // All validation passed - now it's safe to store:\n        this.#width  = width;\n        this.#height = height;\n    }\n\n    get area()      { return this.#width * this.#height; }\n    get perimeter() { return 2 * (this.#width + this.#height); }\n    get isSquare()  { return this.#width === this.#height; }\n}\n\nnew Rectangle(4, 6);    // ✅ valid\nnew Rectangle(-1, 5);   // ❌ RangeError: width must be > 0, got: -1\nnew Rectangle(\"4\", 6); // ❌ TypeError: width must be a number, got: string\nnew Rectangle(0, 10);   // ❌ RangeError: width must be > 0, got: 0"],
    answer: 'throw',
    tiles: ['throw', 'return', 'raise', 'error'],
  },
  {
    type: 'theory',
    title: 'Initialization Order - Fields, Constructor, and Inheritance Sequence 📐',
    text: 'JavaScript initializes object members in a precise, guaranteed order. Knowing this order is essential for understanding why some initialization patterns work and others silently produce undefined.\n\nInitialization order within a single class:\n  class Example {\n      // PHASE 1 - Class field declarations are processed in source order:\n      a = 1;                          // initialized: a = 1\n      b = this.a * 2;                 // initialized: b = 2 (a already set)\n      c = this.helper();              // initialized: c = result of helper()\n      // ⚠️ Methods can be called in field initializers - but only instance methods\n      //    (private methods work too; static methods are available)\n\n      // PHASE 2 - Constructor body runs:\n      constructor(x) {\n          // At this point: a=1, b=2, c=<result> are ALL already set\n          this.x = x;        // adding more in constructor\n          this.d = this.b + x; // b is already 2 - safe to use\n      }\n      helper() { return this.a + 10; }  // a is already set when this is called in field\n  }\n\nOrder matters for field initializers:\n  class Problem {\n      b = this.a * 2;  // ⚠️ a is undefined here - b is declared BEFORE a\n      a = 5;\n      // b = undefined * 2 = NaN - silent bug!\n  }\n  class Fixed {\n      a = 5;           // a declared first\n      b = this.a * 2;  // b = 10 ✅\n  }\n\nInheritance initialization order (CRITICAL):\n  class Animal {\n      #name;\n      sound = "...";\n      constructor(name) {\n          // Parent constructor runs FIRST in the prototype chain\n          this.#name  = name;\n          this.#sound = this.sound;  // subclass fields not set yet!\n      }\n  }\n  class Dog extends Animal {\n      sound = "Woof";  // ← this sets AFTER super() returns\n      constructor(name) {\n          super(name);   // Animal constructor runs\n          // AFTER super() - now Dog\'s own fields are initialized:\n          // sound is now "Woof"\n      }\n  }\n\nThe precise order for class inheritance:\n  STEP 1: Allocate empty object, link prototype chain\n  STEP 2: Run the TOPMOST parent\'s field initializers (Object → ... → Animal)\n  STEP 3: Run the TOPMOST parent\'s constructor body (Animal\'s constructor)\n  STEP 4: Run the next child\'s field initializers (Dog\'s: sound = "Woof")\n  STEP 5: Run the next child\'s constructor body (Dog\'s constructor body after super())\n  [Repeat steps 4-5 for each level of inheritance]',
    bullets: [
      '1️⃣  Fields first: class field declarations run BEFORE the constructor body - in source order',
      '⚠️  Order matters: b = this.a uses current a value at init time - declare a BEFORE b',
      '🏛️  Inheritance: parent constructor runs FIRST; child fields set AFTER super() returns',
      '🔍 Super timing: child\'s own fields are NOT yet set when parent constructor body executes',
    ],
    tip: 'The "child\'s own fields are not set when parent constructor runs" is one of the trickiest initialization traps. If Animal\'s constructor calls this.initialize() - a virtual method - and Dog overrides initialize() to use this.sound, it will read undefined because Dog\'s sound field hasn\'t been set yet (we\'re still inside Animal\'s constructor, before Dog\'s fields are initialized). This is called the "virtual method call in constructor" anti-pattern. The fix: parent constructors should NEVER call virtual/overridable methods that subclasses might use to access their own uninitialized fields. Initialize using only parent-class data inside the parent constructor.',
  },
  {
    type: 'theory',
    title: '`this` Inside the Constructor - What It Is and Common Pitfalls ⚡',
    text: '`this` inside a constructor always refers to the newly created object being initialized. But several common patterns can cause `this` to be lost or point to the wrong thing.\n\n`this` is the new object:\n  class Timer {\n      constructor(label, interval) {\n          this.label    = label;    // ← this is the new Timer being built\n          this.interval = interval;\n          this.count    = 0;\n          // ↑ all these properties go onto the new object in memory\n      }\n  }\n\nLost `this` - the most common bug:\n  class Button {\n      constructor(label) {\n          this.label   = label;\n          this.clicks  = 0;\n\n          // ❌ WRONG - `this` in the callback will be undefined (strict mode)\n          //   or `window` (sloppy mode) - NOT the Button:\n          document.querySelector("button").addEventListener(\n              "click",\n              function() { this.clicks++; }  // ← this ≠ the Button!\n          );\n\n          // ✅ FIX 1 - Arrow function: captures `this` from constructor scope:\n          document.querySelector("button").addEventListener(\n              "click",\n              () => { this.clicks++; }  // ← this IS the Button ✅\n          );\n\n          // ✅ FIX 2 - .bind(this): explicitly binds this:\n          this.handleClick = this.handleClick.bind(this);\n          document.querySelector("button").addEventListener("click", this.handleClick);\n      }\n      handleClick() { this.clicks++; }\n  }\n\nArrow functions as class fields - permanent binding:\n  class Component {\n      constructor(id) {\n          this.id = id;\n      }\n      // Arrow function field - permanently bound to THIS instance:\n      handleEvent = (e) => {\n          console.log(`Component ${this.id} handled: ${e.type}`);\n          // this is ALWAYS this specific Component, no matter how the function is called\n      };\n      // vs regular method - this depends on how it\'s called:\n      handleEventMethod(e) {\n          console.log(`Component ${this.id}`);\n          // this is undefined if called as a detached callback\n      }\n  }\n\nPassing `this` before it\'s ready:\n  class Cache {\n      #data = {};\n      constructor(loader) {\n          // ❌ Passing `this` to loader here - constructor hasn\'t finished yet!\n          loader(this);  // loader might call methods on this before it\'s fully set up\n\n          // ✅ Safer: defer to after construction:\n          setTimeout(() => loader(this), 0);\n          // Or better: let the caller initialize explicitly:\n      }\n  }',
    bullets: [
      '✅ this = new object: inside constructor body, this is always the object being built',
      '⚠️  Callback trap: function() callbacks lose this - use arrow functions (() =>) or .bind(this)',
      '🏹 Arrow field: handleEvent = (e) => {} as a class field permanently binds this - safe to pass as callback',
      '🚧 Leak hazard: passing `this` before constructor finishes - external code gets a half-built object',
    ],
    tip: 'Arrow function class fields (handleEvent = (e) => { ... }) are the modern solution to the "this in callbacks" problem. Unlike regular methods which live on the prototype (one copy shared), arrow fields create a new function bound to `this` for EACH instance - which has a memory cost. For an application with 10 button instances this is irrelevant; for 10,000 instances it might matter. When React class components used this pattern universally (onClick = () => this.setState({}))), the memory overhead was acceptable because components are typically few. For high-count objects like game entities, prefer .bind() in the constructor or other patterns.',
  },
  {
    type: 'theory',
    title: 'Default Values - Three Strategies and When to Use Each 🗂️',
    text: 'Providing sensible defaults means objects are usable immediately after construction, even with minimal arguments. JavaScript offers three distinct places to set defaults.\n\nStrategy 1 - Class field declaration (static, always the same):\n  class Config {\n      // Defaults declared at class body level:\n      timeout    = 5000;      // always 5000 unless overridden in constructor\n      retries    = 3;         // always 3\n      debug      = false;     // always false\n      tags       = [];        // ⚠️ SHARED? No - each instance gets its OWN []\n                              //    (class fields create new values per instance)\n\n      constructor(overrides = {}) {\n          Object.assign(this, overrides);  // caller can override any field\n      }\n  }\n  // Good for: defaults that never depend on constructor arguments\n  // The [] is NOT shared - each new Config() gets a fresh empty array\n\nStrategy 2 - Parameter defaults (argument-based):\n  class Padding {\n      constructor(top = 0, right = top, bottom = top, left = right) {\n          //                     ↑ CSS-like: missing sides copy from others\n          this.top    = top;\n          this.right  = right;\n          this.bottom = bottom;\n          this.left   = left;\n      }\n  }\n  new Padding(10);           // {top:10, right:10, bottom:10, left:10}\n  new Padding(10, 20);       // {top:10, right:20, bottom:10, left:20}\n  new Padding(10, 20, 30);   // {top:10, right:20, bottom:30, left:20}\n  // Good for: defaults that depend on other parameter values\n\nStrategy 3 - Nullish coalescing in constructor body (conditional logic):\n  class Connection {\n      constructor(host, options = {}) {\n          this.host     = host;\n          // ?? means: use options.port if it\'s not null/undefined; else use default\n          this.port     = options.port     ?? 3000;\n          this.timeout  = options.timeout  ?? (this.host === "localhost" ? 1000 : 5000);\n          // ↑ default DEPENDS on another value - can\'t use parameter default for this\n          this.ssl      = options.ssl      ?? (this.port === 443);\n          // ↑ default depends on ANOTHER option that was just set\n          this.maxConns = options.maxConns ?? (this.ssl ? 50 : 100);\n      }\n  }\n  new Connection("localhost");           // port=3000, timeout=1000, ssl=false\n  new Connection("prod.com", { port: 443 }); // port=443, ssl=true, maxConns=50\n\nLazy initialization - defer expensive defaults:\n  class HeavyReport {\n      #data;\n      #chartCache = null;   // null = "not computed yet"\n\n      get chart() {\n          // Compute only when first accessed:\n          if (!this.#chartCache) {\n              this.#chartCache = this.#buildChart(this.#data);\n          }\n          return this.#chartCache;\n      }\n  }',
    bullets: [
      '📋 Class fields: = 0, = [], = false - static defaults, always the same; each instance gets its own []',
      '⚙️  Parameter defaults: (top = 0, right = top) - defaults can reference other params',
      '🔀 Body (??): this.ssl = options.ssl ?? (this.port === 443) - defaults that depend on computed values',
      '⏳ Lazy: = null; get prop() { this.#cache ??= compute() } - defer expensive initialization to first access',
    ],
    tip: 'A critical detail about class field arrays/objects: `tags = []` in a class field declaration does NOT create a single shared array like you might expect from JavaScript object prototype inheritance. Each time `new Config()` runs, the field initializer creates a FRESH empty array for that specific instance. This is guaranteed by the spec. The old prototype-based pitfall (where `SomeClass.prototype.tags = []` was shared between instances) does NOT apply to class field syntax. This is one of the reasons class fields with `= []` are preferred over setting this.tags = [] in the constructor - both are correct, but the field version is clearly documented.',
  },
  {
    type: 'theory',
    title: 'Subclass Constructors and `super()` - The Binding Requirement 🧬',
    text: '`super()` calls the parent class\'s constructor. In a subclass constructor, calling super() is not optional - it\'s a hard requirement that enforces proper initialization of the inherited portion of the object.\n\nThe rule: call super() before accessing `this` in a subclass:\n  class Animal {\n      constructor(name, sound) {\n          this.name  = name;\n          this.sound = sound;\n          this.alive = true;\n      }\n      speak() { return `${this.name} says ${this.sound}!`; }\n  }\n\n  class Dog extends Animal {\n      constructor(name, breed) {\n          // ❌ this.breed = breed;  ← ReferenceError: must call super() FIRST\n          super(name, "Woof");   // ✅ parent constructor runs here\n          // AFTER super(): `this` is fully initialized with Animal\'s properties:\n          // this.name = name, this.sound = "Woof", this.alive = true\n          // Now we can safely use this:\n          this.breed   = breed;\n          this.tricks  = [];\n      }\n  }\n\n  const rex = new Dog("Rex", "Labrador");\n  rex.name;    // "Rex"\n  rex.sound;   // "Woof"\n  rex.breed;   // "Labrador"\n  rex.speak(); // "Rex says Woof!" - inherited from Animal\n\nWhy super() must come first - the technical reason:\n  In JavaScript, a derived class constructor does not automatically create `this`.\n  The BASE class constructor is responsible for creating the object and binding `this`.\n  Until super() runs, `this` does not exist in the subclass constructor.\n  Any attempt to access `this` before super() → ReferenceError.\n\nPassing arguments to super():\n  class PremiumAccount extends BankAccount {\n      constructor(owner, balance, creditLimit) {\n          super(owner, balance);       // passes owner+balance to BankAccount constructor\n          this.creditLimit = creditLimit;  // PremiumAccount-specific\n          this.isPremium   = true;\n      }\n  }\n\nCalling super() conditionally:\n  class SmartAnimal extends Animal {\n      constructor(name, sound, options = {}) {\n          super(name, sound ?? "...");\n          this.iq    = options.iq    ?? 50;\n          this.trained = options.trained ?? false;\n      }\n  }\n\nOmitting the constructor in a subclass:\n  class GoldenRetriever extends Dog {\n      // No constructor written - implicit default:\n      // constructor(...args) { super(...args); }\n      // This is correct - passes ALL arguments straight to Dog\n  }\n  new GoldenRetriever("Buddy", "Golden Retriever");  // works perfectly',
    bullets: [
      '⚡ super() must be FIRST: accessing `this` before super() → ReferenceError (no exceptions)',
      '🔗 Why: base class creates `this` - derived class only extends it; `this` doesn\'t exist until super() runs',
      '📨 Passing args: super(name, sound) - forward appropriate arguments to parent constructor',
      '📋 Implicit subclass: no constructor = constructor(...args) { super(...args); } - pass-through automatically',
    ],
    tip: 'The "super() before this" rule catches a real initialization hazard: if you could access `this` before super() in a subclass, you\'d be reading/writing properties on an object whose base-class initialization hasn\'t run yet - the Animal part of a Dog wouldn\'t exist. The base class constructor is responsible for establishing the baseline invariants of the object. A Dog MUST have name, sound, and alive set (by Animal) before it can be a Dog. Enforcing this at the language level (as a ReferenceError) prevents subtle bugs that would be nearly impossible to diagnose if allowed silently.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In a subclass constructor, the __________ keyword calls the parent class\'s constructor. It MUST be called before accessing `this` - failing to do so causes a ReferenceError because the base class is responsible for creating and binding the `this` object.',
    codeParts: ['class Vehicle {\n    #make; #model; #year;\n\n    constructor(make, model, year) {\n        if (!make || !model)    throw new TypeError("make and model are required");\n        if (year < 1886 || year > new Date().getFullYear() + 2)\n            throw new RangeError(`Invalid year: ${year}`);\n        this.#make  = make;\n        this.#model = model;\n        this.#year  = year;\n        this.speed  = 0;\n    }\n    get make()  { return this.#make; }\n    get model() { return this.#model; }\n    get year()  { return this.#year; }\n    describe()  { return `${this.#year} ${this.#make} ${this.#model}`; }\n}\n\nclass ElectricVehicle extends Vehicle {\n    #range; #batteryLevel;\n\n    constructor(make, model, year, range) {\n        // MUST call __________ before accessing this:\n        ', '(make, model, year);     // runs Vehicle\'s constructor first\n        // Only AFTER __________ can we use this:\n        if (range <= 0) throw new RangeError("range must be positive");\n        this.#range        = range;\n        this.#batteryLevel = 100;\n    }\n    get range()        { return this.#range; }\n    get batteryLevel() { return this.#batteryLevel; }\n    charge()           { this.#batteryLevel = 100; }\n}\n\nclass HybridVehicle extends Vehicle {\n    constructor(make, model, year, mpg, electricRange) {\n        ', '(make, model, year);\n        this.mpg           = mpg;\n        this.electricRange = electricRange;\n    }\n}\n\nconst tesla  = new ElectricVehicle("Tesla", "Model 3", 2023, 358);\nconst prius  = new HybridVehicle("Toyota", "Prius", 2024, 52, 25);\nconsole.log(tesla.describe());  // "2023 Tesla Model 3"\nconsole.log(prius.describe());  // "2024 Toyota Prius"'],
    answer: 'super',
    tiles: ['super', 'parent', 'base', 'this'],
  },
  {
    type: 'theory',
    title: 'Constructor Overloading - Simulating Multiple Signatures 🔀',
    text: 'JavaScript has exactly ONE constructor per class - unlike Java or C++ where you can define multiple constructors with different parameter lists. But you can simulate overloading with several clean patterns.\n\nWhy there\'s only one constructor:\n  // ❌ SyntaxError in JavaScript - NOT allowed:\n  class Point {\n      constructor(x, y)   { ... }  // first constructor\n      constructor(r, angle) { ... }  // SyntaxError!\n  }\n  // Java/C++ allow this; JavaScript does not.\n\nPattern 1 - Check argument types/count inside one constructor:\n  class Color {\n      constructor(r, g, b) {\n          if (typeof r === "string") {\n              // Called as: new Color("#FF0000") or new Color("red")\n              const parsed = Color.#parseString(r);\n              this.r = parsed.r; this.g = parsed.g; this.b = parsed.b;\n          } else if (r instanceof Color) {\n              // Called as: new Color(otherColor) - copy constructor\n              this.r = r.r; this.g = r.g; this.b = r.b;\n          } else {\n              // Called as: new Color(255, 128, 0)\n              this.r = r; this.g = g; this.b = b;\n          }\n      }\n      static #parseString(s) { /* hex/name parsing */ }\n  }\n\nPattern 2 - Static factory methods (PREFERRED for clean APIs):\n  class Color {\n      #r; #g; #b;\n      constructor(r, g, b) {\n          this.#r = r; this.#g = g; this.#b = b;\n      }\n      // Named factories for each creation scenario:\n      static fromRGB(r, g, b) { return new Color(r, g, b); }\n      static fromHex(hex) {\n          const n = parseInt(hex.replace("#",""), 16);\n          return new Color((n>>16)&255, (n>>8)&255, n&255);\n      }\n      static fromHSL(h, s, l) {\n          const [r,g,b] = Color.#hslToRgb(h,s,l);\n          return new Color(r,g,b);\n      }\n      static fromColor(other) { return new Color(other.#r, other.#g, other.#b); }\n      static get white()  { return new Color(255,255,255); }\n      static get black()  { return new Color(0,0,0); }\n  }\n  Color.fromHex("#FF5500");    // clearer than new Color("#FF5500")\n  Color.fromHSL(30, 1, 0.5);  // clearer than new Color(30, 1, 0.5)\n\nPattern 3 - Optional parameters with defaults:\n  class Rectangle {\n      constructor(width, height = width) {  // height defaults to width → square\n          this.width  = width;\n          this.height = height;\n      }\n  }\n  new Rectangle(5);     // square: width=5, height=5\n  new Rectangle(4, 6);  // rectangle: width=4, height=6\n\nPattern 4 - Null signaling:\n  class Matrix {\n      constructor(rows, cols, fill = 0) {\n          if (fill === null) {\n              this.data = Array.from({ length: rows }, () => new Array(cols));\n          } else {\n              this.data = Array.from({ length: rows }, () => new Array(cols).fill(fill));\n          }\n      }\n  }',
    bullets: [
      '🚫 No overloading: JavaScript allows exactly ONE constructor - SyntaxError with two',
      '🔍 Type dispatch: check typeof/instanceof inside the constructor - handle each case separately',
      '⭐ Static factories: Color.fromHex(), Color.fromHSL() - PREFERRED; named, self-documenting, readable',
      '⚙️  Default params: height = width - one param can default to another',
    ],
    tip: 'Static factory methods are almost always the better solution to constructor overloading. The problem with type-dispatch inside one constructor is that it grows complex and hard to read as the number of creation scenarios increases. Compare: new Color("#FF5500") vs Color.fromHex("#FF5500"). The factory method version is self-documenting - the caller knows exactly what format they\'re passing. The constructor version requires reading the documentation or source to understand what a string argument means. Additionally, factory methods can have different return types (return null for invalid input), while constructors must always return an instance or throw.',
  },
  {
    type: 'theory',
    title: 'Object.defineProperty in Constructors - Read-Only and Configured Properties 🔧',
    text: 'Beyond simple `this.x = value` assignment, Object.defineProperty() gives fine-grained control over each property\'s behavior - whether it\'s writable, enumerable, or configurable.\n\nProperty descriptors - the four flags:\n  // Every property has a descriptor:\n  Object.getOwnPropertyDescriptor(obj, "name");\n  // Returns:\n  // {\n  //   value:        "Alice",  // the actual value\n  //   writable:     true,     // can the value be changed?\n  //   enumerable:   true,     // shows up in for...in, Object.keys?\n  //   configurable: true,     // can the descriptor itself be changed?\n  // }\n\nMaking read-only properties in a constructor:\n  class ImmutablePoint {\n      constructor(x, y) {\n          Object.defineProperty(this, "x", { value: x, writable: false, enumerable: true, configurable: false });\n          Object.defineProperty(this, "y", { value: y, writable: false, enumerable: true, configurable: false });\n      }\n  }\n  const p = new ImmutablePoint(3, 4);\n  p.x = 99;  // silently fails in sloppy mode, throws TypeError in strict mode\n\nHiding implementation properties (non-enumerable):\n  class LinkedList {\n      constructor() {\n          Object.defineProperty(this, "_head", {\n              value:        null,\n              writable:     true,   // we can change what _head points to\n              enumerable:   false,  // won\'t show up in console.log, JSON, for...in\n              configurable: false,\n          });\n          Object.defineProperty(this, "_size", {\n              value:        0,\n              writable:     true,\n              enumerable:   false,\n          });\n      }\n  }\n  const list = new LinkedList();\n  console.log(list);  // {} - _head and _size hidden from console!\n  JSON.stringify(list);  // \"{}\" - non-enumerable = not serialized\n\nComputed read-only properties using getters via defineProperty:\n  class Circle {\n      constructor(r) {\n          this.radius = r;\n          Object.defineProperty(this, "area", {\n              get:          () => Math.PI * this.radius ** 2,\n              enumerable:   true,\n              configurable: false,\n          });\n          Object.defineProperty(this, "circumference", {\n              get: () => 2 * Math.PI * this.radius,\n              enumerable: true,\n          });\n      }\n  }\n  // Note: for most cases, using the `get` syntax in the class body is cleaner\n  // Object.defineProperty is most useful when you need configurable:false\n  //   or when building generic utility functions that configure objects\n\nObject.freeze() - make ALL properties immutable at once:\n  class Config {\n      constructor(settings) {\n          Object.assign(this, settings);\n          Object.freeze(this);  // all properties now read-only\n      }\n  }\n  const cfg = new Config({ theme: "dark", lang: "en" });\n  cfg.theme = "light";  // silently fails or throws in strict mode',
    bullets: [
      '🔧 defineProperty: per-property control over writable, enumerable, and configurable flags',
      '🔒 Read-only: writable: false - assignment silently fails (strict mode throws TypeError)',
      '👁️  Non-enumerable: enumerable: false - hidden from Object.keys, JSON.stringify, for...in',
      '🧊 Object.freeze(): makes ALL properties immutable at once - for fully immutable config objects',
    ],
    tip: 'The most practical use of Object.defineProperty in constructors is for non-enumerable internal bookkeeping properties. When you have a property like _head or _version that external code shouldn\'t think about, making it non-enumerable means it won\'t appear in JSON.stringify output, won\'t show up in Object.keys() loops, and won\'t clutter console.log output. Private fields (#) achieve this better in modern JavaScript - they\'re truly private, not just hidden. But for libraries that need to support older environments, or when you need to attach metadata to objects created externally, non-enumerable properties via defineProperty remain valuable.',
  },
  {
    type: 'theory',
    title: 'Async Initialization - Constructors Are Always Synchronous ⚡',
    text: 'Constructors cannot be async - `new MyClass()` always returns the object immediately, synchronously. This creates a fundamental challenge when object initialization requires async operations like database queries, API calls, or file reads.\n\nThe problem - `new` returns synchronously:\n  // ❌ IMPOSSIBLE - constructor cannot be async:\n  class UserRepo {\n      constructor(userId) {\n          this.user = await fetch(`/api/users/${userId}`);  // SyntaxError!\n          // Even if it were syntactically valid, new UserRepo() would return\n          // a Promise, not a UserRepo - completely breaking expectations.\n      }\n  }\n\nPattern 1 - Static async factory method (BEST):\n  class UserRepo {\n      #user;\n      constructor(user) {\n          // Constructor receives ALREADY-LOADED data:\n          this.#user = user;\n      }\n      static async create(userId) {\n          // All async work happens here BEFORE constructing:\n          const response = await fetch(`/api/users/${userId}`);\n          if (!response.ok) throw new Error(`User ${userId} not found`);\n          const data = await response.json();\n          return new UserRepo(data);  // construct with ready data\n      }\n      get name()  { return this.#user.name; }\n      get email() { return this.#user.email; }\n  }\n  // Usage:\n  const repo = await UserRepo.create(42);\n  repo.name;  // "Alice"\n\nPattern 2 - Explicit init() method:\n  class Database {\n      #connection = null;\n      #ready      = false;\n\n      constructor(connectionString) {\n          this.connectionString = connectionString;\n          // Note: not connected yet - caller must call init()\n      }\n      async init() {\n          this.#connection = await createConnection(this.connectionString);\n          this.#ready      = true;\n          return this;  // return this for chaining: await db.init()\n      }\n      async query(sql) {\n          if (!this.#ready) throw new Error("Call init() first");\n          return this.#connection.execute(sql);\n      }\n  }\n  const db = new Database("postgres://...");\n  await db.init();  // must remember to call this - a downside\n  await db.query("SELECT * FROM users");\n\nPattern 3 - Self-initializing with hidden promise:\n  class LazyService {\n      #initPromise;\n      constructor(config) {\n          this.#initPromise = this.#initialize(config);  // starts immediately\n      }\n      async #initialize(config) {\n          this.data = await loadData(config);\n      }\n      async getReady() { await this.#initPromise; return this; }\n  }',
    bullets: [
      '🚫 No async constructors: `new` always returns synchronously - await in constructor is a SyntaxError',
      '⭐ Static async factory: static async create() { const data = await ...; return new Cls(data); } - BEST pattern',
      '🔧 init() method: construct first, call await obj.init() after - works but callers must remember',
      '⚡ Lazy init: store a promise in the constructor, await it on first use - hides the async from callers',
    ],
    tip: 'The static async factory pattern (static async create()) is the cleanest solution and the one used by major libraries. The key insight: the constructor should receive ALREADY-RESOLVED data. All the async work of fetching, validating, and transforming data happens BEFORE construction. This keeps the constructor pure and synchronous - it just stores already-ready data. The async create() method acts as a controlled entry point that enforces proper initialization. Users of your class call await MyClass.create(args) instead of new MyClass(args) - the await makes the async nature explicit and visible at the call site.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword is used in a subclass declaration to inherit from a parent class. It establishes the prototype chain connection and makes `super()` available inside the subclass constructor. Without it, there is no inheritance relationship.',
    codeParts: ['// Base class - Shape hierarchy:\nclass Shape {\n    constructor(color = "black", lineWidth = 1) {\n        this.color     = color;\n        this.lineWidth = lineWidth;\n        this.createdAt = new Date();\n    }\n    toString() {\n        return `${this.constructor.name}(color=${this.color})`;\n    }\n}\n\n// __________ keyword creates the inheritance relationship:\nclass Circle ', ' Shape {\n    constructor(radius, color, lineWidth) {\n        super(color, lineWidth);   // calls Shape\'s constructor\n        if (radius <= 0) throw new RangeError("radius must be positive");\n        this.radius = radius;\n    }\n    get area()        { return Math.PI * this.radius ** 2; }\n    get circumference() { return 2 * Math.PI * this.radius; }\n}\n\nclass Rectangle ', ' Shape {\n    constructor(width, height, color, lineWidth) {\n        super(color, lineWidth);\n        this.width  = width;\n        this.height = height;\n    }\n    get area()      { return this.width * this.height; }\n    get perimeter() { return 2 * (this.width + this.height); }\n}\n\nclass Square ', " Shape {\n    constructor(side, color) {\n        super(color);\n        this.side = side;\n    }\n    get area() { return this.side ** 2; }\n}\n\nconst c = new Circle(5, \"red\");\nconst r = new Rectangle(4, 6, \"blue\");\nconst s = new Square(3, \"green\");\n\nconsole.log(c instanceof Shape);  // true - Circle __________ Shape\nconsole.log(c.toString());         // \"Circle(color=red)\"\nconsole.log(r.area);               // 24\nconsole.log(s.area);               // 9"],
    answer: 'extends',
    tiles: ['extends', 'inherits', 'from', 'implements'],
  },
  {
    type: 'theory',
    title: 'Copy Constructors - Creating an Object from Another Instance 📋',
    text: 'A copy constructor creates a new object initialized from the data of another object of the same (or compatible) type. JavaScript doesn\'t have a built-in copy constructor syntax, but the pattern is important and widely used.\n\nBasic copy constructor pattern:\n  class Point {\n      constructor(xOrPoint, y) {\n          if (xOrPoint instanceof Point) {\n              // Copy constructor path - accept another Point:\n              this.x = xOrPoint.x;\n              this.y = xOrPoint.y;\n          } else {\n              // Normal construction path:\n              this.x = xOrPoint;\n              this.y = y;\n          }\n      }\n      translate(dx, dy) {\n          return new Point(this.x + dx, this.y + dy);\n      }\n  }\n  const p1 = new Point(3, 4);\n  const p2 = new Point(p1);      // copy: x=3, y=4\n  p2.x = 99;                     // independent - p1.x still 3\n\nPreferred: named static factory (more readable):\n  class Config {\n      constructor(settings) {\n          this.theme    = settings.theme    ?? "light";\n          this.fontSize = settings.fontSize ?? 14;\n          this.plugins  = [...(settings.plugins ?? [])];\n          this.colors   = { ...(settings.colors ?? {}) };\n      }\n      // Named copy factory - clearer than overloading the constructor:\n      static from(other) {\n          return new Config({\n              theme:    other.theme,\n              fontSize: other.fontSize,\n              plugins:  [...other.plugins],  // deep copy the array\n              colors:   { ...other.colors }, // deep copy the nested object\n          });\n      }\n      // Immutable "update" pattern - copy with overrides:\n      with(overrides) {\n          return new Config({ ...this, ...overrides });\n      }\n  }\n  const defaultCfg  = new Config({ theme: "light" });\n  const darkCfg     = Config.from(defaultCfg);\n  darkCfg.theme = "dark";         // independent copy\n\n  const bigDarkCfg = defaultCfg.with({ theme: "dark", fontSize: 18 });\n  // defaultCfg unchanged - bigDarkCfg is a new object\n\nDeep vs shallow copy in copy constructors:\n  class Team {\n      constructor(name, members) {\n          this.name    = name;\n          // Shallow copy array - new array but SAME member references:\n          this.members = [...members];\n          // ⚠️ Adding/removing members is independent (array is new)\n          // ⚠️ Mutating a member object (member.name = "X") affects both teams\n      }\n      static deepCopy(team) {\n          return new Team(\n              team.name,\n              team.members.map(m => new Member(m.name, m.role))\n          );\n      }\n  }',
    bullets: [
      '📋 Copy ctor: new Point(otherPoint) - create from existing instance; both objects are independent',
      '⭐ Named static: Config.from(other) - preferred over overloading constructor; intent is crystal-clear',
      '🔄 .with() pattern: obj.with({ field: newVal }) - immutable update; new object with overridden fields',
      '🔬 Shallow vs deep: spread [...arr] = new array, same element refs; map(m => new M(m)) = truly independent',
    ],
    tip: 'The .with() immutable update pattern (return new Config({ ...this, ...overrides })) is the JavaScript equivalent of Kotlin\'s data class .copy() method or Scala\'s case class .copy(). It enables a functional programming style where you "change" an object by creating a new one with the modifications applied. This is the foundation of Redux-style state management - state is never mutated, only replaced with a new version. For domain objects where history matters (undo/redo, time-travel), this pattern lets you keep previous versions alive without worrying about unexpected mutations.',
  },
  {
    type: 'theory',
    title: 'Constructor Pitfalls - `new.target`, Forgetting `new`, and More ⚠️',
    text: 'Several subtle bugs specifically affect constructors. Understanding them prevents hard-to-diagnose issues.\n\nForgetting `new` - the most classic mistake:\n  class User {\n      constructor(name) {\n          this.name = name;\n      }\n  }\n\n  const u = User("Alice");  // ← forgot new!\n  // In strict mode:  TypeError: Class constructor User cannot be invoked without \'new\'\n  // Classes ALWAYS enforce strict mode - so this always throws ✅\n  // (Old constructor functions would silently pollute the global object without new)\n  // Modern classes are safe - they throw if called without new.\n\n`new.target` - knowing what was actually instantiated:\n  class AbstractShape {\n      constructor() {\n          console.log(new.target.name);  // logs the actual class being newed\n          if (new.target === AbstractShape) {\n              throw new Error("AbstractShape cannot be instantiated directly");\n          }\n      }\n  }\n  class Triangle extends AbstractShape {\n      constructor(base, height) {\n          super();    // new.target inside super() is still Triangle\n          this.base   = base;\n          this.height = height;\n      }\n  }\n  new AbstractShape();  // Error: AbstractShape cannot be instantiated directly\n  new Triangle(3, 4);   // works - new.target is Triangle\n\nConstructor referencing `this` in a callback before ready:\n  class EventSource {\n      constructor() {\n          this.listeners = [];\n          // ❌ This fires synchronously if \'ready\' already fired:\n          someEmitter.once("ready", () => this.#setup());\n          // The callback might run before the constructor finishes!\n      }\n  }\n\nCircular construction - A creates B, B creates A:\n  class Node {\n      constructor(value, next = null) {\n          this.value = value;\n          this.next  = next;  // ✅ fine - next is passed in, not constructed here\n      }\n  }\n  // Linking AFTER construction is safe:\n  const a = new Node("A");\n  const b = new Node("B");\n  a.next = b;  // set the link after both exist\n\nExcess properties in options objects - strict mode error vs silent ignore:\n  class Config {\n      constructor({ theme = "light", lang = "en" } = {}) {\n          this.theme = theme;\n          this.lang  = lang;\n      }\n  }\n  // ⚠️ Extra properties silently ignored:\n  new Config({ theme: "dark", teme: "dark" });  // typo "teme" → silently discarded\n  // Solution: validate or use Object.keys check:\n  // if (Object.keys(opts).some(k => !["theme","lang"].includes(k))) throw ...',
    bullets: [
      '✅ Forgot new: classes always enforce strict mode - calling without new throws TypeError automatically',
      '🎯 new.target: available inside constructor/super; use to prevent abstract class instantiation',
      '⚠️  Callback before ready: async callbacks triggered from constructor may run mid-construction',
      '🔡 Typo in options: extra keys silently ignored - validate options keys to catch typos',
    ],
    tip: 'The "typo in options object" pitfall is particularly sneaky: new Config({ teme: "dark" }) silently creates a Config with the default theme because "teme" is not a recognized key and gets discarded. You intended to override the theme, but got the default instead, and no error was thrown. The solution is an options validation function: const VALID_KEYS = new Set(["theme","lang","debug"]); Object.keys(opts).forEach(k => { if (!VALID_KEYS.has(k)) throw new TypeError(`Unknown option: "${k}". Valid: ${[...VALID_KEYS].join(", ")}`); }). This transforms a silent failure into an immediate, clear error.',
  },
  {
    type: 'theory',
    title: 'Dependency Injection via Constructor - Testability and IoC 🧪',
    text: 'Dependency Injection (DI) is a pattern where an object receives its dependencies (other objects it needs) through the constructor rather than creating them internally. This makes code testable, flexible, and loosely coupled.\n\nWithout DI - tight coupling:\n  class OrderService {\n      constructor() {\n          this.db       = new DatabaseConnection("postgres://prod");  // hardcoded!\n          this.emailer  = new EmailService();                         // hardcoded!\n          this.logger   = new Logger("production");                   // hardcoded!\n      }\n      processOrder(order) {\n          this.db.save(order);\n          this.emailer.send(order.customer.email, "Order confirmed");\n          this.logger.log(`Order ${order.id} processed`);\n      }\n  }\n  // Can\'t test without a real database, email server, and logger\n  // Can\'t swap implementations without editing OrderService\n\nWith DI - loose coupling:\n  class OrderService {\n      #db; #emailer; #logger;\n\n      constructor(db, emailer, logger) {\n          if (!db)      throw new TypeError("db is required");\n          if (!emailer) throw new TypeError("emailer is required");\n          if (!logger)  throw new TypeError("logger is required");\n          this.#db      = db;\n          this.#emailer = emailer;\n          this.#logger  = logger;\n      }\n      processOrder(order) {\n          this.#db.save(order);\n          this.#emailer.send(order.customer.email, "Order confirmed");\n          this.#logger.log(`Order ${order.id} processed`);\n      }\n  }\n  // Production:\n  const svc = new OrderService(new PostgresDB(), new SendGridEmailer(), new Logger());\n  // Testing:\n  const mockDb      = { save: jest.fn() };\n  const mockEmailer = { send: jest.fn() };\n  const mockLogger  = { log:  jest.fn() };\n  const testSvc = new OrderService(mockDb, mockEmailer, mockLogger);\n  testSvc.processOrder(fakeOrder);\n  expect(mockDb.save).toHaveBeenCalledWith(fakeOrder);\n\nOptions object injection - for many dependencies:\n  class App {\n      constructor({ db, cache, mailer, auth, logger }) {\n          this.db     = db;\n          this.cache  = cache;\n          this.mailer = mailer;\n          this.auth   = auth;\n          this.logger = logger;\n      }\n  }\n  // All wired up in one place (composition root):\n  const app = new App({ db: prodDb, cache: redis, mailer: sendgrid, auth: jwt, logger: winston });\n\nDefault dependency injection - fallback for convenience:\n  class Logger {\n      constructor(transport = console) {\n          this.transport = transport;  // defaults to console, can inject custom\n      }\n      log(msg) { this.transport.log(msg); }\n  }',
    bullets: [
      '🔗 Tight coupling: creating deps inside constructor - can\'t test, can\'t swap without editing class',
      '💉 DI: receive deps as constructor args - swap real for mock during tests; swap implementations freely',
      '🧪 Testability: inject mock objects in tests - verify behavior without real database/network',
      '🔌 Default injection: constructor(transport = console) - real default for use, override for testing',
    ],
    tip: 'Dependency injection via constructor is the foundational pattern that makes unit testing possible. Without it, testing OrderService requires a real database running. With it, you inject a mock: { save: jest.fn() } - a plain object that pretends to be a database but just records that it was called. You can then assert that save was called with the right arguments. This is Inversion of Control (IoC): instead of the class controlling which implementation it uses, the CALLER controls it. The class says "I need something that can save" and the caller decides whether that\'s PostgresDB, SQLiteDB, or MockDB.',
  },
  {
    type: 'theory',
    title: 'Initialization Completeness - Invariants Must Hold After Construction 🔒',
    text: 'The most important rule of constructor design: when the constructor exits, the object must be in a VALID, COMPLETE, and CONSISTENT state. It must never be necessary to call another setup method before the object can be safely used.\n\nWhat "complete initialization" means:\n  class Order {\n      constructor(customer, items) {\n          // VALIDATION - ensure inputs are valid:\n          if (!customer)          throw new TypeError("customer is required");\n          if (!items?.length)     throw new RangeError("order must have items");\n\n          // NORMALIZATION - transform to internal representation:\n          this.#customer    = customer;\n          this.#items       = items.map(i => new OrderItem(i));  // normalize to OrderItem\n          this.#id          = Order.#generateId();\n          this.#createdAt   = new Date();\n          this.#status      = "pending";  // always starts as "pending"\n          this.#subtotal    = this.#items.reduce((s, i) => s + i.price, 0);\n          this.#tax         = this.#subtotal * 0.08;\n          this.#total       = this.#subtotal + this.#tax;\n\n          // POST-CONDITION CHECK - verify invariants hold:\n          console.assert(this.#total >= 0, "total must be non-negative");\n          console.assert(this.#status === "pending", "new order must be pending");\n          console.assert(this.#items.length > 0, "order must have items");\n      }\n      // Methods can now TRUST the object is in a valid state - no defensive rechecks\n  }\n\nThe "two-phase construction" anti-pattern (AVOID):\n  // BAD - requires a setup() call after construction:\n  class BrokenService {\n      constructor(config) {\n          this.config = config;\n          // "Finished" but NOT usable yet - connect() hasn\'t been called\n      }\n      connect() {\n          this.connection = createConnection(this.config);\n      }\n      query(sql) {\n          if (!this.connection) throw new Error("Call connect() first!");\n          return this.connection.execute(sql);\n      }\n  }\n  // ❌ Every user must remember: new BrokenService(cfg) → connect() → then use\n  // Missing connect() leads to runtime errors, not construction-time errors.\n\nObject invariants - constraints that must always hold:\n  class Stack {\n      #items = [];\n      #maxSize;\n\n      constructor(maxSize = Infinity) {\n          if (maxSize <= 0) throw new RangeError("maxSize must be positive");\n          this.#maxSize = maxSize;\n          // INVARIANT: items.length <= maxSize  (must be true after construction AND after every operation)\n          // INVARIANT: maxSize > 0  (established here, never changes)\n      }\n      push(item) {\n          if (this.#items.length >= this.#maxSize) throw new Error("Stack is full");\n          this.#items.push(item);\n          // INVARIANT still holds: we only pushed if items.length < maxSize\n      }\n  }',
    bullets: [
      '✅ Complete: every attribute fully set before constructor exits - no "call setup() first" requirement',
      '📐 Consistent: all invariants hold - "status is always pending on new Order" enforced at construction',
      '🚫 Two-phase anti-pattern: constructor + required init() call - users forget, get runtime errors',
      '🔍 Post-conditions: console.assert() after setting attributes - catch initialization bugs in development',
    ],
    tip: 'The two-phase construction anti-pattern (constructor + mandatory init/connect/setup call) is one of the most common OOP design mistakes. Every consumer of the class must remember the two-step dance, and the consequence of forgetting is a runtime error somewhere deep in the call stack - not at the point of construction. The correct solutions are: (1) if initialization is synchronous, do EVERYTHING in the constructor; (2) if initialization is async, use a static async factory method that does all the async work before calling the constructor; (3) if the object truly has a "connected" and "disconnected" state, model that state explicitly and let all methods handle both states gracefully.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ operator checks the data type of a value and returns it as a string. Used in constructors, it validates that arguments have the expected primitive type before storing them - the first line of defense against invalid input.',
    codeParts: ['class Matrix {\n    #rows; #cols; #data;\n\n    constructor(rows, cols, fillValue = 0) {\n        // Type validation using __________:\n        if (', " rows !== \"number\" || !Number.isInteger(rows) || rows <= 0)\n            throw new TypeError(`rows must be a positive integer, got: ${typeof rows} (${rows})`);\n        if (", " cols !== \"number\" || !Number.isInteger(cols) || cols <= 0)\n            throw new TypeError(`cols must be a positive integer, got: ${typeof cols} (${cols})`);\n        if (", " fillValue !== \"number\")\n            throw new TypeError(`fillValue must be a number, got: ${typeof fillValue}`);\n\n        this.#rows = rows;\n        this.#cols = cols;\n        // Initialize 2D array with fillValue:\n        this.#data = Array.from({ length: rows }, () => new Array(cols).fill(fillValue));\n    }\n\n    get rows()  { return this.#rows; }\n    get cols()  { return this.#cols; }\n    get(r, c)   { return this.#data[r][c]; }\n    set(r, c, v) { this.#data[r][c] = v; }\n\n    toString() {\n        return this.#data.map(row => row.join(\"\\t\")).join(\"\\n\");\n    }\n}\n\nnew Matrix(3, 3);       // ✅ 3x3 zeros\nnew Matrix(2, 4, 1);    // ✅ 2x4 ones\nnew Matrix(\"3\", 3);     // ❌ TypeError: rows must be a positive integer, got: string (3)\nnew Matrix(3.5, 3);     // ❌ TypeError: rows must be a positive integer, got: number (3.5)"],
    answer: 'typeof',
    tiles: ['typeof', 'instanceof', 'typecheck', 'isType'],
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Brilliant - you\'ve mastered Constructors and Initialization at full depth!\n\n✅ What is a constructor - special method called once by `new`; must be named "constructor"; implicit empty constructor if omitted; establishes invariants before exiting\n✅ Constructor syntax - exactly ONE per class (SyntaxError with two); class fields initialize BEFORE constructor body; never return a value; new.target detects abstract instantiation\n✅ Parameter patterns - positional (2-3 obvious args); default values (r = 1); options object ({ port = 3000 } = {}); mixed required + optional; data DTO mapping\n✅ Validation - fail fast at construction; TypeError for wrong type; RangeError for out-of-range; descriptive messages with expected + received; private static #validate() helpers\n✅ throw - stop execution immediately; force caller to handle bad input; prevents half-initialized objects from existing\n✅ Initialization order - class fields run in source-order BEFORE constructor body; parent constructor runs BEFORE child fields; field B = this.A only works if A declared first\n✅ this in constructors - always the new object; function() callbacks lose this → use arrow functions (() =>) or .bind(this); arrow class fields permanently bind this; avoid leaking this before constructor finishes\n✅ Default value strategies - class fields (static defaults); parameter defaults (can reference other params); body with ?? (conditional, computed defaults); lazy init (null → compute on first access)\n✅ super() - MUST be first in subclass constructor; `this` does not exist before super(); parent constructor creates and binds `this`; pass appropriate parent args; implicit subclass passes all args\n✅ extends - establishes inheritance; enables super(); sets up prototype chain; missing it = no inheritance, no super()\n✅ Constructor overloading - one constructor per class; simulate with typeof/instanceof dispatch; prefer static factory methods (Color.fromHex()) - named, self-documenting\n✅ Object.defineProperty - writable/enumerable/configurable flags; read-only properties; non-enumerable (hidden from JSON/keys); Object.freeze() for all-immutable config\n✅ Async initialization - constructors are synchronous only; static async create() - async work before construction; init() method - two-step (remember to call); lazy promise stored internally\n✅ Copy constructors - new Point(otherPoint) dispatch; preferred: static Config.from(other); .with(overrides) for immutable updates; shallow vs deep array/object copying\n✅ Constructor pitfalls - forgetting new (classes throw automatically in strict mode); new.target for abstract detection; callback leaking mid-construction; typo in options silently ignored\n✅ Dependency injection - inject dependencies as constructor args; enables mocks in tests; Inversion of Control; default fallbacks for convenience\n✅ typeof - typeof x === "number"; validates primitive types; combine with Number.isInteger, isNaN for complete number validation\n✅ Initialization completeness - all attributes set, all invariants hold, object fully usable when constructor exits; two-phase construction is an anti-pattern',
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
              display: 'inline-block', minWidth: 76, padding: '1px 10px',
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

export default function OOPConstructorsLessonPage() {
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
