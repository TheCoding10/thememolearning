import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'The `new` Keyword - What Actually Happens Step by Step 🔬',
    text: 'Every time you write `new ClassName()`, JavaScript performs four precise steps behind the scenes. Understanding these steps demystifies how objects come to life.\n\nThe four steps of `new`:\n  class Dog {\n      constructor(name, breed) {\n          this.name  = name;\n          this.breed = breed;\n          this.tricks = [];\n      }\n      bark() { return `${this.name} says: Woof!`; }\n  }\n\n  const rex = new Dog("Rex", "Labrador");\n\n  STEP 1 - Create a fresh empty object:\n    A brand-new plain object is allocated in memory: {}\n    JavaScript does NOT use any existing object.\n\n  STEP 2 - Link it to the class prototype:\n    The new object\'s internal [[Prototype]] is set to Dog.prototype.\n    This is what allows rex.bark() to work - bark() lives on the prototype,\n    not directly on rex itself.\n\n  STEP 3 - Run the constructor with `this` = the new object:\n    Dog\'s constructor executes with `this` pointing at the new empty object.\n    this.name = "Rex"   → adds name property to the object\n    this.breed = "Labrador" → adds breed property\n    this.tricks = []    → adds tricks property\n    The object is no longer empty: { name: "Rex", breed: "Labrador", tricks: [] }\n\n  STEP 4 - Return the object:\n    If the constructor returns nothing (or a primitive), `new` automatically\n    returns the newly created object.\n    If the constructor explicitly returns an OBJECT, that object is returned instead.\n    (This almost never comes up in practice - don\'t return from constructors.)\n\n  Result:\n    rex = { name: "Rex", breed: "Labrador", tricks: [] }\n    rex.bark()  // works - inherited from Dog.prototype\n    rex instanceof Dog  // true - [[Prototype]] chain confirmed\n\nWhat `new` does NOT do:\n  - It does NOT copy the class into the object\n  - It does NOT copy bark() into rex - bark lives on the prototype, shared\n  - It does NOT run any code other than the constructor\n  - It does NOT call any parent constructor unless you call super() explicitly',
    bullets: [
      '1️⃣  Allocate: fresh empty {} created in memory - no data yet',
      '2️⃣  Link: [[Prototype]] → ClassName.prototype - enables method lookup via prototype chain',
      '3️⃣  Execute: constructor runs with this = the new object - properties are added to it',
      '4️⃣  Return: new returns the constructed object automatically (unless constructor returns another object)',
    ],
    tip: 'The fact that methods live on the PROTOTYPE and not on each individual object is a critical performance detail. If you create 10,000 Dog instances, there is only ONE copy of the bark() method - on Dog.prototype - shared by all 10,000 instances. If bark() were copied onto each instance, you\'d have 10,000 copies of the same function in memory. This is why "methods should be defined in the class body (which puts them on the prototype)" and "don\'t attach methods with this.bark = function() {} inside the constructor (which creates one per instance)".',
  },
  {
    type: 'theory',
    title: 'Constructor Invocation Patterns - Flexible Object Creation 🏗️',
    text: 'The constructor is called once per object, at birth. Designing it well makes creating objects easy, safe, and self-documenting.\n\nPositional arguments - simple and direct:\n  class Point {\n      constructor(x, y) {\n          this.x = x;\n          this.y = y;\n      }\n  }\n  const origin  = new Point(0, 0);\n  const p       = new Point(3, 4);\n  // Clear for 1-3 arguments where order is obvious\n\nDefault parameter values - optional arguments:\n  class Circle {\n      constructor(radius = 1, color = "black", filled = false) {\n          this.radius = radius;\n          this.color  = color;\n          this.filled = filled;\n      }\n  }\n  const unit     = new Circle();         // radius=1, color="black", filled=false\n  const big      = new Circle(10);       // radius=10, others default\n  const bigRed   = new Circle(10, "red"); // radius=10, color="red", filled=false\n\nOptions object - named, self-documenting, all optional:\n  class Server {\n      constructor({\n          host        = "localhost",\n          port        = 3000,\n          timeout     = 5000,\n          maxConn     = 100,\n          debug       = false,\n          ssl         = false,\n      } = {}) {\n          this.host    = host;\n          this.port    = port;\n          this.timeout = timeout;\n          this.maxConn = maxConn;\n          this.debug   = debug;\n          this.ssl     = ssl;\n      }\n  }\n  const dev  = new Server({ debug: true });  // only override what you need\n  const prod = new Server({ host: "prod.server.com", port: 443, ssl: true, maxConn: 1000 });\n  const s    = new Server();  // all defaults - still works\n\nMixed strategy - required + optional:\n  class User {\n      constructor(id, email, { role = "user", verified = false } = {}) {\n          if (!id || !email) throw new Error("id and email are required");\n          this.id       = id;\n          this.email    = email;\n          this.role     = role;\n          this.verified = verified;\n      }\n  }\n  const admin = new User(1, "admin@co.com", { role: "admin", verified: true });\n  const guest = new User(2, "guest@co.com");  // role and verified use defaults',
    bullets: [
      '📍 Positional: clear for 1-3 obvious arguments (x, y); confusing beyond that',
      '⚙️  Defaults: constructor(x = 0, y = 0) - callers skip arguments they don\'t need to customize',
      '📋 Options object: constructor({ port = 3000, debug = false } = {}) - named, self-documenting, all optional',
      '🔀 Mixed: (required1, required2, { optional1 = default } = {}) - combines both worlds',
    ],
    tip: 'The `= {}` at the end of an options object parameter is critical and easy to forget: constructor({ port = 3000 } = {}). Without the `= {}`, calling new Server() with no arguments at all throws "Cannot destructure property \'port\' of undefined" - because undefined is passed to the destructuring pattern. With `= {}`, calling new Server() with no args destructures an empty object instead, and all the defaults kick in. Always add `= {}` when your constructor takes an options object and you want to allow zero-argument instantiation.',
  },
  {
    type: 'theory',
    title: 'Multiple Instances - Independence and Shared Behavior ♊',
    text: 'The key power of classes is creating many independent objects from one blueprint. Each instance has its own state but shares the same behavior.\n\nEach instance is completely independent:\n  class BankAccount {\n      #balance;\n      #owner;\n      #transactions = [];\n\n      constructor(owner, initialBalance = 0) {\n          this.#owner   = owner;\n          this.#balance = initialBalance;\n      }\n      deposit(amount) {\n          this.#balance += amount;\n          this.#transactions.push({ type: "deposit", amount, at: new Date() });\n      }\n      get balance() { return this.#balance; }\n      get owner()   { return this.#owner; }\n  }\n\n  const alice = new BankAccount("Alice", 1000);\n  const bob   = new BankAccount("Bob",   500);\n  const carol = new BankAccount("Carol", 2500);\n\n  alice.deposit(200);  // alice.balance = 1200\n  bob.deposit(100);    // bob.balance   = 600\n\n  // These are completely independent - alice\'s deposit does NOT affect bob:\n  console.log(alice.balance);  // 1200 ✅\n  console.log(bob.balance);    // 600  ✅\n  console.log(carol.balance);  // 2500 ✅ (untouched)\n\nWhat each instance HAS vs what instances SHARE:\n  EACH INSTANCE HAS ITS OWN (instance attributes):\n    alice.#balance  = 1200\n    bob.#balance    = 600\n    carol.#balance  = 2500\n    (each independently stored in memory)\n\n  ALL INSTANCES SHARE (prototype methods - one copy for all):\n    BankAccount.prototype.deposit    → the ONE deposit function\n    BankAccount.prototype.balance    → the ONE getter\n    // JavaScript looks up alice.deposit via the prototype chain:\n    // 1. Does alice have a property "deposit"? No.\n    // 2. Does BankAccount.prototype have "deposit"? Yes → call it with this = alice\n\nCreating many objects at once:\n  // Creating 100 user accounts from a data array:\n  const userData = [\n      { name: "Alice", role: "admin" },\n      { name: "Bob",   role: "user"  },\n      // ... 98 more\n  ];\n  const users = userData.map(data => new User(data.name, data.role));\n  // users is now an array of 100 independent User objects\n\nVerifying independence:\n  const a = new BankAccount("A");\n  const b = new BankAccount("B");\n  a === b;            // false - different objects in memory\n  a.balance === b.balance;  // true IF same number - but value coincidence, not shared memory',
    bullets: [
      '🔲 Independent state: alice.#balance and bob.#balance are DIFFERENT memory locations - not shared',
      '🔗 Shared behavior: deposit() lives ONCE on BankAccount.prototype - all instances access the same function',
      '🗺️  Prototype lookup: alice.deposit → JS searches alice, then BankAccount.prototype - finds it there',
      '📋 Array creation: userData.map(d => new User(d.name)) - construct many objects from any iterable',
    ],
    tip: 'The shared prototype is why class-based OOP is memory-efficient at scale. If you create 1,000,000 BankAccount objects, there is still only ONE copy of the deposit, withdraw, and getBalance functions - on BankAccount.prototype. Compare to a factory function that returns plain objects with methods defined inside: each call creates a new closure, so 1,000,000 objects means 1,000,000 copies of each function. For most apps this difference doesn\'t matter, but for high-frequency object creation (game entities, data processing) class-based shared prototypes win decisively.',
  },
  {
    type: 'theory',
    title: 'Object References - Variables Hold Addresses, Not Values 🔗',
    text: 'This is the concept that trips up most beginners and causes the most subtle bugs. When you assign an object to a variable, the variable holds a REFERENCE (memory address) to the object - not a copy of the object itself.\n\nPrimitives vs objects - the fundamental split:\n  // PRIMITIVES - value is copied on assignment:\n  let a = 42;\n  let b = a;    // b gets a COPY of 42\n  b = 99;       // modifying b does NOT change a\n  console.log(a);  // 42 ✅ unchanged\n\n  // OBJECTS - reference is copied on assignment:\n  const obj1 = { score: 42 };\n  const obj2 = obj1;  // obj2 gets a COPY of the REFERENCE (same address)\n  obj2.score = 99;    // modifying through obj2 ALSO changes obj1!\n  console.log(obj1.score);  // 99 ⚠️ changed - both vars point to the SAME object\n\nVisualizing references:\n  const alice = new User("Alice");\n  const ref1  = alice;  // ref1 → [Memory: 0x8F32] { name: "Alice" }\n  const ref2  = alice;  // ref2 → [Memory: 0x8F32] { name: "Alice" }\n  //                              ↑ SAME address - one object, two variables\n  ref1.name = "Alicia";\n  console.log(ref2.name);  // "Alicia" - ref2 sees the same change\n  console.log(alice.name); // "Alicia" - all three point to the same object\n\nThe mutation trap with class instances:\n  class Cart {\n      constructor()      { this.items = []; }\n      add(item)          { this.items.push(item); }\n  }\n\n  const cartA = new Cart();\n  cartA.add("apple");\n\n  const cartB = cartA;  // ⚠️ NOT a new cart - same cart with a different name\n  cartB.add("banana");  // modifies cartA too!\n  console.log(cartA.items);  // ["apple", "banana"] - both names, same data\n\n  // To get an independent copy:\n  const cartC = new Cart();    // NEW object\n  cartA.items.forEach(item => cartC.add(item));  // copy the data\n  cartC.add("cherry");          // independent - doesn\'t affect cartA\n\nReassignment vs mutation:\n  let cart = new Cart();\n  cart = new Cart();  // REASSIGNMENT - cart variable now points to a new, empty Cart\n                      // the old Cart is unreferenced (eligible for garbage collection)\n\n  cart.items.push("direct");  // MUTATION - modifies the object cart points to\n                              // cart variable still points to the same object',
    bullets: [
      '📋 Primitives: value copied - let b = a; changing b never affects a',
      '🔗 Objects: reference copied - const b = a; changing b.prop ALSO changes a.prop (same object)',
      '⚠️  Mutation trap: cartB = cartA is NOT a new cart - it\'s an alias pointing to the same object',
      '🔄 Reassignment vs mutation: cart = new Cart() changes what cart points to; cart.items.push() changes the object itself',
    ],
    tip: 'The most important question to ask when you\'re about to do obj2 = obj1 is: "Do I want an alias (two names for the same thing) or a copy (two independent objects)?" An alias is useful when you want multiple parts of your code to share the same live object - a cache, a singleton, a shared state object. A copy is what you want when obj2 should start with the same data but evolve independently. 95% of the time when beginners do obj2 = obj1, they want a copy but get an alias - and are surprised when obj1 changes. Always ask the question explicitly.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword is placed before a class name to create a new instance of that class. It allocates a new object, links it to the class prototype, runs the constructor with `this` pointing to the new object, and returns the result.',
    codeParts: ['class Rectangle {\n    constructor(width, height) {\n        if (width <= 0 || height <= 0) throw new RangeError("Dimensions must be positive");\n        this.width  = width;\n        this.height = height;\n    }\n    get area()      { return this.width * this.height; }\n    get perimeter() { return 2 * (this.width + this.height); }\n    toString()      { return `Rectangle(${this.width} × ${this.height})`; }\n    scale(factor)   { return ', ' Rectangle(this.width * factor, this.height * factor); }\n}\n\n// Creating objects with the __________ keyword:\nconst small  = ', ' Rectangle(4, 3);\nconst big    = ', ' Rectangle(20, 15);\nconst square = ', ' Rectangle(10, 10);\n\nconsole.log(small.area);       // 12\nconsole.log(big.perimeter);    // 70\nconsole.log(square.toString()); // "Rectangle(10 × 10)"\n\n// Factory pattern - static method returns a new instance:\nclass ShapeFactory {\n    static rect(w, h)   { return ', " Rectangle(w, h); }\n    static square(side) { return new Rectangle(side, side); }\n}\nconst r = ShapeFactory.rect(6, 4);\nconst s = ShapeFactory.square(5);\nconsole.log(r.area, s.area);  // 24, 25"],
    answer: 'new',
    tiles: ['new', 'make', 'create', 'build'],
  },
  {
    type: 'theory',
    title: 'Reference Equality vs Value Equality - The === Trap 🎭',
    text: '=== on objects checks whether two variables point to the SAME object in memory - not whether they hold the same data. This is the most common source of comparison bugs in OOP.\n\nReference equality - what === actually does:\n  const a = new Point(3, 4);\n  const b = new Point(3, 4);\n  const c = a;\n\n  a === b;  // false - different objects, even though data is identical\n  a === c;  // true  - same object (c is just another name for a)\n  a == b;   // false - == also checks reference for objects (no coercion help here)\n\n  // Visualization:\n  // a → [Memory: 0x1234] { x: 3, y: 4 }\n  // b → [Memory: 0x5678] { x: 3, y: 4 }   ← different address\n  // c → [Memory: 0x1234] { x: 3, y: 4 }   ← same address as a\n\nValue equality - comparing the DATA:\n  // Option 1: Compare specific fields:\n  function pointsEqual(p1, p2) {\n      return p1.x === p2.x && p1.y === p2.y;\n  }\n  pointsEqual(a, b);  // true - same coordinates\n\n  // Option 2: Add an equals() method to the class:\n  class Point {\n      constructor(x, y) { this.x = x; this.y = y; }\n      equals(other)    { return other instanceof Point && this.x === other.x && this.y === other.y; }\n      toString()       { return `(${this.x}, ${this.y})`; }\n  }\n  a.equals(b);  // true - same coordinates\n\n  // Option 3: JSON comparison (only for simple objects, no methods/circular refs):\n  JSON.stringify(a) === JSON.stringify(b);  // true - "{\"x\":3,\"y\":4}" === "{\"x\":3,\"y\":4}"\n  // ⚠️ Fragile - depends on key order, fails for Dates, functions, undefined\n\nPractical implications:\n  // Array.includes() and Set - use reference equality:\n  const set = new Set();\n  set.add(a);\n  set.has(a);   // true  - same reference\n  set.has(b);   // false - different reference, even though a.equals(b) is true\n\n  // Map keys with objects:\n  const map = new Map();\n  map.set(a, "point A");\n  map.get(a);   // "point A" - correct reference\n  map.get(b);   // undefined - different object\n\n  // find() in an array:\n  const points = [a, b];\n  points.find(p => p === a);       // finds a - reference match\n  points.find(p => p.equals(b));   // also finds b - value match (more useful)',
    bullets: [
      '⚡ === on objects: checks memory address - a === b is false even if all properties are equal',
      '🔗 Same reference: const c = a; then a === c is true - c is just another name for a',
      '✅ Value equality: implement equals(other) method; or compare specific fields manually',
      '⚠️  Set/Map: use reference equality for keys - add(new Point(3,4)) twice adds TWO entries',
    ],
    tip: 'The lack of built-in value equality for objects is a deliberate JavaScript design choice - the language can\'t know which fields matter for equality in your specific domain. Two users might be "equal" if they share the same id, or the same email, or both. Two money values are equal if the amount AND currency match. The solution is implementing an equals() method on your class that encodes YOUR domain\'s equality rules. This is the same pattern Java requires (overriding .equals() and .hashCode()), Python (.\_\_eq\_\_()), and Ruby (.==). It\'s not a limitation - it\'s flexibility.',
  },
  {
    type: 'theory',
    title: 'Copying Objects - Shallow vs Deep, and When Each Applies 📋',
    text: 'When you need an independent copy of an object (not an alias), you must explicitly copy it. The key question is: do you need a shallow copy or a deep copy?\n\nShallow copy - top-level properties only:\n  const original = { x: 3, y: 4, tags: ["a", "b"] };\n\n  // Method 1: Object spread (most common):\n  const copy1 = { ...original };\n\n  // Method 2: Object.assign():\n  const copy2 = Object.assign({}, original);\n\n  copy1.x = 99;      // ✅ independent - original.x still 3\n  copy1.tags.push("c"); // ⚠️ tags array is STILL SHARED - shallow copy!\n  console.log(original.tags);  // ["a", "b", "c"] - original\'s tags mutated!\n\n  // Shallow copy copies top-level properties - but NESTED objects/arrays\n  // are still shared references.\n\nDeep copy - fully independent at every level:\n  // Method 1: structuredClone() - modern, recommended (ES2022+):\n  const deep1 = structuredClone(original);\n  deep1.tags.push("d");  // completely independent\n  console.log(original.tags);  // ["a", "b"] - untouched ✅\n\n  // Method 2: JSON round-trip (older approach, has limitations):\n  const deep2 = JSON.parse(JSON.stringify(original));\n  // ⚠️ Loses: functions, undefined values, Date (becomes string),\n  //          Map/Set (become {}), Infinity/NaN (become null), Symbol\n\nDeep cloning class instances:\n  class Config {\n      constructor(settings) {\n          this.theme    = settings.theme ?? "light";\n          this.fontSize = settings.fontSize ?? 14;\n          this.plugins  = [...settings.plugins ?? []];\n          this.colors   = { ...settings.colors ?? {} };\n      }\n      clone() {\n          // Custom clone method - the cleanest approach for classes:\n          return new Config({\n              theme:    this.theme,\n              fontSize: this.fontSize,\n              plugins:  [...this.plugins],    // copy the array\n              colors:   { ...this.colors },   // copy the nested object\n          });\n      }\n  }\n  const cfg1 = new Config({ theme: "dark", plugins: ["A", "B"] });\n  const cfg2 = cfg1.clone();\n  cfg2.plugins.push("C");  // cfg1.plugins unaffected ✅\n\nWhen to use each:\n  Shallow copy   → simple flat objects, data transfer objects, no nested mutable state\n  structuredClone → nested plain data, arrays of objects, fully independent snapshots\n  JSON round-trip → only when you know the data is JSON-safe (no dates, functions, Maps)\n  Custom clone() → class instances, complex objects, need to preserve class type',
    bullets: [
      '📋 Shallow: { ...original } copies top-level - nested arrays/objects STILL SHARED',
      '🔬 Deep: structuredClone(obj) - fully independent at all levels; preferred modern approach',
      '⚠️  JSON round-trip: JSON.parse(JSON.stringify(obj)) - loses Dates, functions, undefined, Map/Set',
      '🏗️  Custom clone(): return new ClassName(...) - most reliable for class instances; preserves class type',
    ],
    tip: 'The "why not always deep copy?" question: deep copies are expensive for large object graphs. structuredClone has to traverse every nested property recursively, which is O(n) on the total size of the object. For simple objects passed between functions, a shallow copy or even no copy is usually fine - the caller promises not to mutate the object. Deep copying is most valuable for: undo/redo systems (snapshot full state), immutable update patterns (Redux-style), config cloning (test isolation), and anywhere you need a "snapshot in time" of an object\'s full state.',
  },
  {
    type: 'theory',
    title: 'Accessing Properties - Dot Notation, Brackets, and Dynamic Access 🔑',
    text: 'Once you have an object, you need to read and write its properties. JavaScript offers two syntaxes, each suited to different situations.\n\nDot notation - the standard choice:\n  const user = new User("Alice", "alice@example.com", "admin");\n\n  // Reading:\n  user.name;     // "Alice"\n  user.email;    // "alice@example.com"\n  user.role;     // "admin"\n\n  // Writing:\n  user.name = "Alicia";\n  user.email = "alicia@example.com";\n\n  // Chained access:\n  user.address.city;    // city of the nested address object\n  user.cart.items[0];   // first item of the cart\n\n  // Limitations of dot notation:\n  user.first-name;    // ❌ SyntaxError - hyphens not allowed in identifiers\n  user.1stItem;       // ❌ SyntaxError - identifiers can\'t start with numbers\n  user.class;         // ⚠️  Works in modern JS, but reserved words can cause issues\n\nBracket notation - dynamic and flexible:\n  // Same as dot notation, but the key is a string (any string):\n  user["name"];   // "Alice" - identical to user.name\n  user["email"];  // "alice@example.com"\n\n  // Required for: keys with special characters:\n  user["first-name"] = "Alice";    // ✅ works\n  user["1stItem"]    = "value";    // ✅ works\n  obj["@type"]       = "schema";   // ✅ works - common in JSON-LD\n\n  // Required for: DYNAMIC property access:\n  const field = "email";\n  user[field];           // "alice@example.com" - uses the variable\'s VALUE as key\n  user["em" + "ail"];   // "alice@example.com" - key computed at runtime\n\nDynamic property access patterns - powerful real-world uses:\n  // 1. Generic form field handler:\n  function handleFormChange(obj, field, value) {\n      obj[field] = value;  // field is a string from user input\n  }\n  handleFormChange(user, "name",  "Bob");\n  handleFormChange(user, "email", "bob@co.com");\n\n  // 2. Reading any column from data row:\n  function getColumn(row, colName) { return row[colName]; }\n\n  // 3. Computed property names in object literals:\n  const key = "dynamic";\n  const obj2 = {\n      [key]: "value",        // { dynamic: "value" }\n      [`${key}_2`]: "v2",    // { dynamic_2: "v2" }\n  };\n\n  // 4. Iterating all properties of an object:\n  for (const key of Object.keys(user)) {\n      console.log(`${key}: ${user[key]}`);\n  }',
    bullets: [
      '📌 Dot notation: standard for known, valid identifiers - user.name; - clean and readable',
      '🔤 Bracket notation: for keys with special chars, reserved words, or ANY string - user["first-name"]',
      '⚡ Dynamic access: user[variableName] - key is determined at runtime from a variable',
      '🔨 Computed properties: { [key]: value } - property name computed from an expression in an object literal',
    ],
    tip: 'Dynamic property access (obj[variable]) is a powerful pattern that enables generic code. A form handler that works for ANY form field: function update(obj, field, value) { obj[field] = value; } - this one function can update name, email, or any other field without knowing the field names at write time. Similarly, obj[key] in a loop lets you process all properties of any object without hardcoding field names. This is also how ORM libraries work: they map column names (strings) to object properties via bracket notation. Master this pattern and you\'ll write significantly more reusable code.',
  },
  {
    type: 'theory',
    title: 'Checking Object Properties - `in`, `hasOwn`, and Optional Chaining 🔍',
    text: 'Before reading a property, you often need to verify it exists. JavaScript provides several tools, each with different semantics.\n\nThe `in` operator - checks own AND inherited properties:\n  class Animal {\n      constructor(name) { this.name = name; }\n      speak() { return `${this.name} makes a sound.`; }\n  }\n  const dog = new Animal("Rex");\n\n  "name"     in dog;    // true  - own property\n  "speak"    in dog;    // true  - inherited from Animal.prototype\n  "toString" in dog;    // true  - inherited from Object.prototype\n  "fly"      in dog;    // false - doesn\'t exist anywhere in chain\n\nObject.hasOwn() - checks ONLY own properties (modern, recommended):\n  Object.hasOwn(dog, "name");     // true  - defined on this object directly\n  Object.hasOwn(dog, "speak");    // false - on prototype, not the object itself\n  Object.hasOwn(dog, "toString"); // false - on Object.prototype, not own\n\nhasOwnProperty() - older equivalent (avoid on untrusted objects):\n  dog.hasOwnProperty("name");   // true\n  dog.hasOwnProperty("speak");  // false\n  // ⚠️ Can be overridden: if someone does obj.hasOwnProperty = () => true, it breaks\n  // Object.hasOwn() is not overrideable - safer\n\nOptional chaining (?.) - access without null errors:\n  const user = { profile: null };\n\n  user.profile.avatar;     // ❌ TypeError: Cannot read properties of null\n  user.profile?.avatar;    // undefined - safely returns undefined when profile is null/undefined\n\n  // Chains:\n  user.profile?.address?.city;     // undefined - safe through multiple levels\n  user.cart?.items?.[0]?.name;     // undefined - safe array access too\n  user.getProfile?.();             // undefined - safe method call (only calls if method exists)\n\n  // With nullish coalescing for defaults:\n  user.profile?.displayName ?? "Anonymous";   // "Anonymous" if no profile or no displayName\n  user.settings?.theme     ?? "light";         // "light" if no settings or no theme\n\nCombining techniques:\n  function getNestedSafe(obj, ...keys) {\n      return keys.reduce((current, key) => current?.[key], obj);\n  }\n  getNestedSafe(user, "profile", "address", "city");  // safe multi-level access\n\nType checking with typeof:\n  typeof user.name === "string";    // true - check type before using\n  typeof user.age  === "number";    // check before arithmetic',
    bullets: [
      '🔍 `in` operator: "prop" in obj - true if anywhere in prototype chain (own OR inherited)',
      '✅ Object.hasOwn(): checks ONLY own properties - safer and recommended over hasOwnProperty',
      '🔗 Optional chaining (?.): user.profile?.city - returns undefined instead of throwing',
      '🔗 Nullish coalescing (??): value ?? "default" - use default only when null or undefined',
    ],
    tip: 'The `in` vs `Object.hasOwn()` distinction matters when working with class instances. "toString" in anyObject is always true (Object.prototype.toString exists), but Object.hasOwn(anyObject, "toString") is false for most objects (they don\'t define their own toString). When you\'re checking "does THIS object have this data property set?" - use Object.hasOwn(). When you\'re checking "can this object respond to this message (including inherited behavior)?" - use `in`. In practice, `in` is rarely what you want for property existence checks on class instances; Object.hasOwn() almost always matches intent better.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ operator is used with a class name to check if an object was created from that class (or inherits from it). It traverses the prototype chain to verify the relationship, returning true or false.',
    codeParts: ['class Shape {\n    constructor(color = "black") { this.color = color; }\n}\nclass Circle extends Shape {\n    constructor(r, color) { super(color); this.radius = r; }\n    get area() { return Math.PI * this.radius ** 2; }\n}\nclass Rectangle extends Shape {\n    constructor(w, h, color) { super(color); this.width = w; this.height = h; }\n    get area() { return this.width * this.height; }\n}\n\nconst c = new Circle(5, "red");\nconst r = new Rectangle(4, 6, "blue");\n\n// Checking type with the __________ operator:\nconsole.log(c ', ' Circle);     // true  - c is a Circle\nconsole.log(c ', ' Shape);      // true  - Circle extends Shape\nconsole.log(c ', ' Rectangle);  // false - c is not a Rectangle\nconsole.log(r ', ' Shape);      // true  - Rectangle extends Shape\n\n// Polymorphic function using __________:\nfunction describeShape(shape) {\n    const type = shape ', ' Circle ? "Circle" :\n                 shape ', " Rectangle ? \"Rectangle\" :\n                 \"Unknown Shape\";\n    return `${type} - area: ${shape.area.toFixed(2)}, color: ${shape.color}`;\n}\nconsole.log(describeShape(c));  // \"Circle - area: 78.54, color: red\"\nconsole.log(describeShape(r));  // \"Rectangle - area: 24.00, color: blue\"\n\n// Array.isArray is built on the same concept:\nArray.isArray([1,2,3]);   // true - equivalent to [] instanceof Array"],
    answer: 'instanceof',
    tiles: ['instanceof', 'typeof', 'isType', 'extends'],
  },
  {
    type: 'theory',
    title: 'Destructuring Objects - Extracting Properties Elegantly 📦',
    text: 'Destructuring lets you unpack properties from an object into individual variables in one clean expression - eliminating repetitive dot-access boilerplate.\n\nBasic destructuring:\n  const user = { name: "Alice", email: "alice@co.com", role: "admin", age: 30 };\n\n  // Without destructuring:\n  const name  = user.name;\n  const email = user.email;\n  const role  = user.role;\n\n  // With destructuring - same result, one line:\n  const { name, email, role } = user;\n  // name = "Alice", email = "alice@co.com", role = "admin"\n\nRenaming properties:\n  const { name: userName, email: userEmail } = user;\n  // userName = "Alice", userEmail = "alice@co.com"\n  // (original variable names "name" and "email" NOT created)\n\nDefault values (when property is undefined):\n  const { name, role = "user", bio = "" } = user;\n  // role = "admin" (exists), bio = "" (was undefined, uses default)\n\nSkipping properties - just pick what you need:\n  const { name, age } = user;  // only name and age extracted; email/role ignored\n\nNested destructuring:\n  const config = {\n      server: { host: "localhost", port: 3000 },\n      db:     { host: "db.local", name: "myapp" },\n      debug:  true,\n  };\n  const { server: { host, port }, db: { name: dbName } } = config;\n  // host = "localhost", port = 3000, dbName = "myapp"\n  // Note: "server" and "db" variables are NOT created - only the nested ones\n\nDestructuring in function parameters:\n  class Order {\n      format() {\n          const { id, customer, items, total, status } = this;  // within method\n          return `Order #${id}: ${customer.name}, ${items.length} items, $${total} (${status})`;\n      }\n  }\n\n  // Function parameter destructuring (very common in React/APIs):\n  function greet({ name, role = "user", greeting = "Hello" }) {\n      return `${greeting}, ${name}! You are a ${role}.`;\n  }\n  greet({ name: "Alice", role: "admin" });\n  greet({ name: "Bob" });\n\nRest in destructuring - collect remaining properties:\n  const { name, email, ...rest } = user;\n  // name = "Alice", email = "alice@co.com"\n  // rest = { role: "admin", age: 30 } - everything else',
    bullets: [
      '📦 Basic: const { name, email } = user - creates local variables from object properties',
      '🏷️  Rename: const { name: userName } = user - create userName variable from user.name',
      '⚙️  Default: const { role = "user" } = user - use "user" if property is undefined',
      '📭 Rest: const { name, ...rest } = user - name extracted, rest gets everything else',
    ],
    tip: 'Destructuring in function parameters is one of the most impactful patterns for readable code. Instead of function createUser(data) { data.name ... data.email } - you write function createUser({ name, email, role = "user" }) - the function signature documents exactly which properties it uses, and all properties have clear names. This is especially powerful in callback functions: array.map(({ name, price }) => ...) reads much more clearly than array.map(item => item.name + item.price). This pattern is ubiquitous in React (props destructuring), event handlers, and API response processing.',
  },
  {
    type: 'theory',
    title: 'Passing Objects to Functions - Reference Semantics in Practice 🔄',
    text: 'When you pass an object to a function, you\'re passing the reference - not a copy. The function receives a pointer to the same object. This leads to the two most important questions in object-passing: will this function mutate the object? Should it?\n\nMutating vs non-mutating functions:\n  class User {\n      constructor(name, points) { this.name = name; this.points = points; }\n  }\n\n  // MUTATING - modifies the passed object directly:\n  function addPoints(user, amount) {\n      user.points += amount;  // modifies the ACTUAL user object\n  }\n  const alice = new User("Alice", 100);\n  addPoints(alice, 50);\n  console.log(alice.points);  // 150 - alice was mutated\n\n  // NON-MUTATING - returns a NEW object, original unchanged:\n  function addPointsImmutable(user, amount) {\n      return new User(user.name, user.points + amount);\n  }\n  const alice2 = new User("Alice", 100);\n  const updated = addPointsImmutable(alice2, 50);\n  console.log(alice2.points);   // 100 - original unchanged ✅\n  console.log(updated.points);  // 150 - new object with updated value ✅\n\nWhen mutation is acceptable:\n  // Mutation is fine when the CALLER owns the object and expects it to change:\n  function populateUser(user, data) {\n      // Caller: const u = new User(""); populateUser(u, apiData);\n      // The caller created u specifically for this function to fill\n      user.name     = data.name;\n      user.email    = data.email;\n      user.settings = data.settings;\n  }\n\nDefensive copying - protect your data:\n  class Report {\n      #filters;\n      constructor(filters) {\n          this.#filters = { ...filters };  // copy - caller can\'t mutate our private state\n      }\n      getFilters() {\n          return { ...this.#filters };    // return a copy - caller can\'t mutate our private state\n      }\n  }\n  const filters = { date: "2024", region: "US" };\n  const report  = new Report(filters);\n  filters.region = "EU";  // mutating filters does NOT affect report.#filters ✅\n\nThe null/undefined pass - handling absent objects:\n  function formatUser(user) {\n      if (!user) return "No user";           // guard for null/undefined\n      if (!(user instanceof User)) return "Invalid user";  // type guard\n      return `${user.name} (${user.email})`;\n  }',
    bullets: [
      '🔗 Reference passed: function receives a pointer - modifying obj inside function modifies the original',
      '✏️  Mutating: function changes the object - caller should expect and desire this',
      '🆕 Non-mutating: return new Object(...) - original unchanged; caller gets a new version',
      '🛡️  Defensive copy: this.#data = { ...input } in constructor - caller can\'t reach private state',
    ],
    tip: 'The rule for choosing mutating vs non-mutating function design: if the function is a METHOD on the object itself (like deposit()), mutation is natural - that\'s what the method does. If the function is a STANDALONE function that receives an object as an argument, prefer non-mutating (return a new object) unless mutation is clearly the intent and the caller "owns" the object. Non-mutating functions are easier to test (no setup/teardown, no state to track between calls), easier to reason about (no hidden side effects), and safe to parallelize. The extra object allocation cost is almost never a real performance problem.',
  },
  {
    type: 'theory',
    title: 'Objects as Return Values - Factory Functions and Builder Pattern 🏭',
    text: 'Functions and methods can return fully constructed objects. This pattern is essential for encapsulating complex creation logic, applying defaults, validating inputs, and providing convenient construction shortcuts.\n\nSimple factory functions (no class needed):\n  // Factory function - returns a plain object:\n  function createPoint(x, y) {\n      if (typeof x !== "number" || typeof y !== "number") throw new TypeError("x and y must be numbers");\n      return { x, y, distanceTo: (other) => Math.hypot(x - other.x, y - other.y) };\n  }\n  const p = createPoint(3, 4);\n  p.distanceTo(createPoint(0, 0));  // 5\n\nStatic factory methods on classes:\n  class Color {\n      constructor(r, g, b, a = 1) {\n          this.r = r; this.g = g; this.b = b; this.a = a;\n      }\n      // Static factories - named, convenient constructors:\n      static fromHex(hex) {\n          const n = parseInt(hex.replace("#", ""), 16);\n          return new Color((n >> 16) & 255, (n >> 8) & 255, n & 255);\n      }\n      static fromHSL(h, s, l) {\n          // ... HSL to RGB conversion ...\n          return new Color(r, g, b);\n      }\n      static get white() { return new Color(255, 255, 255); }\n      static get black() { return new Color(0, 0, 0); }\n      static get transparent() { return new Color(0, 0, 0, 0); }\n  }\n  const red    = Color.fromHex("#FF0000");\n  const sky    = Color.fromHSL(210, 80, 60);\n  const bg     = Color.white;\n\nBuilder pattern - construct complex objects step by step:\n  class QueryBuilder {\n      #table;\n      #conditions = [];\n      #fields      = ["*"];\n      #orderBy     = null;\n      #limit       = null;\n\n      from(table)        { this.#table = table; return this; }\n      select(...fields)  { this.#fields = fields; return this; }\n      where(cond)        { this.#conditions.push(cond); return this; }\n      orderBy(field, dir = "ASC") { this.#orderBy = `${field} ${dir}`; return this; }\n      limit(n)           { this.#limit = n; return this; }\n      build() {\n          let sql = `SELECT ${this.#fields.join(", ")} FROM ${this.#table}`;\n          if (this.#conditions.length) sql += ` WHERE ${this.#conditions.join(" AND ")}`;\n          if (this.#orderBy) sql += ` ORDER BY ${this.#orderBy}`;\n          if (this.#limit)   sql += ` LIMIT ${this.#limit}`;\n          return sql;\n      }\n  }\n  const query = new QueryBuilder()\n      .from("users")\n      .select("id", "name", "email")\n      .where("active = true")\n      .where("role = \'admin\'")\n      .orderBy("name")\n      .limit(10)\n      .build();\n  // "SELECT id, name, email FROM users WHERE active = true AND role = \'admin\' ORDER BY name ASC LIMIT 10"',
    bullets: [
      '🏭 Factory function: createUser(data) - encapsulates creation logic; validates before returning',
      '🔧 Static factory: Color.fromHex("#ff0000") - named constructors more expressive than new Color(255,0,0)',
      '🏗️  Builder: .from().select().where().build() - chain methods to configure; one final .build() creates the object',
      '🔄 Return this: builder methods return this so calls can be chained in a fluent API',
    ],
    tip: 'Static factory methods (Color.fromHex(), Color.fromHSL()) solve a problem the constructor can\'t: they can have NAMES. Constructors must always have the same name as the class. But you might want to create a Color from hex, from HSL, from RGB, from a name - each requiring different logic. Without factory methods, you\'d need complex overloading inside the constructor. With factory methods, each path has a clear, self-documenting name. This is the "Named Constructor" pattern, used extensively in Java (Integer.valueOf(), LocalDate.of(), List.of()) and modern JavaScript (Promise.resolve(), URL.parse()).',
  },
  {
    type: 'theory',
    title: 'Arrays of Objects - Collecting and Processing Object Sets 📋',
    text: 'Real applications work with COLLECTIONS of objects - lists of users, products, orders. JavaScript\'s array methods become powerful tools for querying and transforming object sets.\n\nCreating collections:\n  class Product {\n      constructor(name, price, category, inStock = true) {\n          this.name     = name;\n          this.price    = price;\n          this.category = category;\n          this.inStock  = inStock;\n      }\n  }\n  const products = [\n      new Product("Laptop",      999,  "electronics"),\n      new Product("Phone",       699,  "electronics"),\n      new Product("T-Shirt",     25,   "clothing"),\n      new Product("Coffee Mug",  12,   "accessories"),\n      new Product("Headphones",  149,  "electronics", false),\n      new Product("Jeans",       59,   "clothing"),\n  ];\n\nFiltering objects - find items matching criteria:\n  const electronics  = products.filter(p => p.category === "electronics");\n  const affordable   = products.filter(p => p.price < 100);\n  const available    = products.filter(p => p.inStock);\n  const cheapInStock = products.filter(p => p.inStock && p.price < 100);\n\nFinding a single object:\n  const laptop  = products.find(p => p.name === "Laptop");\n  const noMatch = products.find(p => p.name === "Tablet");  // undefined\n\nTransforming objects - map:\n  const names       = products.map(p => p.name);          // ["Laptop", "Phone", ...]\n  const withTax     = products.map(p => ({               // new objects with tax\n      ...p, priceWithTax: (p.price * 1.1).toFixed(2)\n  }));\n  const namePrice   = products.map(({ name, price }) => ({ name, price }));  // extract fields\n\nAggregating - reduce:\n  const totalValue  = products.reduce((sum, p) => sum + p.price, 0);  // 1943\n  const byCategory  = products.reduce((acc, p) => {\n      acc[p.category] ??= [];\n      acc[p.category].push(p);\n      return acc;\n  }, {});  // { electronics: [...], clothing: [...], accessories: [...] }\n\nSorting objects:\n  const byPrice   = [...products].sort((a, b) => a.price - b.price);  // ascending\n  const byName    = [...products].sort((a, b) => a.name.localeCompare(b.name));\n  const byCategory= [...products].sort((a, b) => a.category.localeCompare(b.category) || a.price - b.price);\n  // ⚠️ sort() mutates the array - use [...products].sort() to sort a COPY\n\nChecking collections:\n  products.every(p => p.price > 0);     // true - ALL have positive price\n  products.some(p => p.price > 900);    // true - AT LEAST ONE over $900\n  products.some(p => p.category === "books");  // false - no books',
    bullets: [
      '🔍 filter(): returns new array of objects matching predicate - never mutates original',
      '🔄 map(): transforms each object - const names = products.map(p => p.name)',
      '📊 reduce(): aggregate into a single value or grouped object - total, count, by-category',
      '⚠️  sort() mutates: always [...arr].sort() to sort a copy - preserve original order',
    ],
    tip: 'The grouping pattern with reduce() is one of the most powerful and underused array operations. products.reduce((acc, p) => { acc[p.category] ??= []; acc[p.category].push(p); return acc; }, {}) transforms a flat list into a category-keyed object. This is the JavaScript equivalent of SQL\'s GROUP BY. The ??= (nullish assignment) operator initializes the array only if the key doesn\'t exist yet - a much cleaner way to write the traditional if (!acc[p.category]) acc[p.category] = [] pattern. Master this pattern and you\'ll rarely need to reach for a library to do data transformations.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ operator checks whether a property key exists anywhere in an object\'s prototype chain - including inherited properties from the class and from Object.prototype. It returns true or false.',
    codeParts: ['class Vehicle {\n    constructor(make, model, year) {\n        this.make  = make;\n        this.model = model;\n        this.year  = year;\n    }\n    getAge() { return new Date().getFullYear() - this.year; }\n}\n\nclass ElectricVehicle extends Vehicle {\n    constructor(make, model, year, range) {\n        super(make, model, year);\n        this.range        = range;\n        this.batteryLevel = 100;\n    }\n    charge() { this.batteryLevel = 100; }\n}\n\nconst tesla = new ElectricVehicle("Tesla", "Model 3", 2023, 358);\n\n// The __________ operator - true if property exists anywhere in chain:\n"make"      ', " tesla;     // true  - own property\n\"range\"     " + ' tesla;     // true  - own property\n"getAge"    ', ' tesla;     // true  - inherited from Vehicle.prototype\n"charge"    ', " tesla;     // true  - inherited from ElectricVehicle.prototype\n\"toString\"  " + ' tesla;     // true  - inherited from Object.prototype\n"fly"       ', ' tesla;     // false - not in chain\n\n// Object.hasOwn() - checks ONLY own properties:\nObject.hasOwn(tesla, "make");    // true  - own\nObject.hasOwn(tesla, "getAge");  // false - inherited, not own\n\n// Using __________ for safe property access:\nfunction safePrint(obj, key) {\n    if (key ', ' obj) { console.log(obj[key]); }\n    else { console.log(`Property "${key}" not found`); }\n}'],
    answer: 'in',
    tiles: ['in', 'has', 'of', 'from'],
  },
  {
    type: 'theory',
    title: 'Object Spread and Merging - Combining and Overriding Properties 🔀',
    text: 'Object spread (...) lets you combine objects, create modified copies, and apply defaults - all in compact, readable expressions.\n\nCreating a modified copy - immutable update pattern:\n  const user = { name: "Alice", role: "user", score: 100, active: true };\n\n  // Change just the role - all other fields unchanged:\n  const promoted = { ...user, role: "admin" };   // role overridden\n  console.log(user.role);      // "user" - original unchanged\n  console.log(promoted.role);  // "admin" - new object with updated role\n\n  // Later property wins - order matters:\n  const { ...user2 } = { ...user, score: 200 };  // score: 100 then 200 → 200 wins\n  const conflict = { a: 1, b: 2, ...{ b: 99, c: 3 } }; // { a: 1, b: 99, c: 3 }\n\nMerging multiple objects:\n  const defaults = { theme: "light", lang: "en", debug: false, timeout: 5000 };\n  const userPrefs = { theme: "dark", lang: "fr" };\n  const env       = { debug: true };\n\n  // Later sources override earlier ones:\n  const config = { ...defaults, ...userPrefs, ...env };\n  // { theme: "dark", lang: "fr", debug: true, timeout: 5000 }\n  // Explanation:\n  //   theme:   "light" → "dark" (userPrefs won)\n  //   lang:    "en"    → "fr"   (userPrefs won)\n  //   debug:   false   → true   (env won)\n  //   timeout: 5000    (no override - defaults kept)\n\nSpreading class instances - caution needed:\n  class Circle {\n      constructor(r) { this.radius = r; }\n      area() { return Math.PI * r ** 2; }\n  }\n  const c = new Circle(5);\n  const plain = { ...c };        // { radius: 5 } - PLAIN OBJECT, not a Circle\n  plain.area();                  // ❌ TypeError - area() not on the plain object\n  plain instanceof Circle;       // false - prototype link is lost\n\n  // To spread a class instance and keep its type:\n  const c2 = new Circle(c.radius * 2);  // create new instance with updated values\n  // OR - only if your class is designed for it:\n  // Object.assign(new Circle(0), c);\n\nObject.assign() - same as spread, imperative style:\n  const target = {};\n  Object.assign(target, defaults, userPrefs, env);  // mutates target\n  // Useful when target already exists and you want to add to it\n\nCommon patterns:\n  // Apply optional overrides from caller:\n  function createReport(data, options = {}) {\n      const settings = { format: "pdf", landscape: false, ...options };\n      // options override defaults; data is separate\n  }\n\n  // Remove a property (spread + omit):\n  const { password, ...safeUser } = user;  // safeUser has everything EXCEPT password',
    bullets: [
      '📋 Modified copy: { ...obj, field: newVal } - new object with one field changed, rest unchanged',
      '🔀 Merge: { ...defaults, ...overrides } - later properties win; combine any number of objects',
      '⚠️  Spread drops prototype: { ...classInstance } creates a PLAIN object - methods are lost',
      '🗑️  Omit pattern: const { secret, ...rest } = obj - rest has all fields except secret',
    ],
    tip: 'The "spread for defaults + overrides" pattern is everywhere in JavaScript configuration and React. The standard idiom is: const merged = { ...DEFAULTS, ...userOptions }. DEFAULTS provides safe fallback values for every key. userOptions overrides only what the caller cares about. Everything not in userOptions falls back to DEFAULTS. This completely replaces the old verbose pattern: const merged = { timeout: options.timeout ?? 5000, debug: options.debug ?? false, ... }. The spread pattern is not only shorter - it\'s also exhaustive: if you add a new default, it automatically appears in merged without updating any code.',
  },
  {
    type: 'theory',
    title: 'JSON and Objects - Serialization, Parsing, and Limitations 📡',
    text: 'JSON (JavaScript Object Notation) is the universal format for sending and storing JavaScript data. Understanding the JSON-object relationship - and especially its LIMITS - is essential for working with APIs and persistence.\n\nJSON.stringify() - object → JSON string:\n  const user = { name: "Alice", age: 30, roles: ["admin", "user"], active: true };\n  JSON.stringify(user);\n  // \'{"name":"Alice","age":30,"roles":["admin","user"],"active":true}\'\n\n  // Pretty printing:\n  JSON.stringify(user, null, 2);  // 2-space indentation\n\nJSON.parse() - JSON string → JavaScript object:\n  const json = \'{"name":"Bob","score":95}\';\n  const obj  = JSON.parse(json);\n  obj.name;   // "Bob"\n  obj.score;  // 95\n\nWhat JSON CANNOT represent (the silent data loss problem):\n  const data = {\n      name:      "Alice",\n      method:    function() {},     // ❌ DROPPED - functions are not JSON\n      symbol:    Symbol("id"),      // ❌ DROPPED - Symbols are not JSON\n      undef:     undefined,         // ❌ DROPPED - undefined → key removed\n      birth:     new Date("1990"),  // ⚠️  MANGLED - Date → ISO string (loses Date type)\n      map:       new Map([[1,2]]),  // ⚠️  MANGLED - Map → {} empty object\n      set:       new Set([1,2,3]), // ⚠️  MANGLED - Set → {} empty object\n      big:       BigInt(99),        // ❌ THROWS - BigInt not supported\n      circular:  { ref: null },     // ❌ THROWS - circular references crash\n  };\n  const json = JSON.stringify(data);\n  // { "name": "Alice", "birth": "1990-01-01T00:00:00.000Z" }\n  // method, symbol, undef are GONE. birth is a string now, not a Date.\n  // map and set become {}.\n\nRestoring class instances after JSON round-trip:\n  class Point {\n      constructor(x, y) { this.x = x; this.y = y; }\n      distanceTo(other) { return Math.hypot(this.x - other.x, this.y - other.y); }\n  }\n  const p = new Point(3, 4);\n  const json = JSON.stringify(p);           // \'{"x":3,"y":4}\'\n  const raw  = JSON.parse(json);             // plain object { x: 3, y: 4 }\n  raw instanceof Point;                      // false - prototype link is gone\n  raw.distanceTo;                            // undefined - method is gone\n\n  // Restore the type:\n  const restored = new Point(raw.x, raw.y); // recreate the class instance\n  restored instanceof Point;                 // true ✅\n  restored.distanceTo(new Point(0, 0));     // 5 ✅\n\nCustom serialization with toJSON():\n  class Money {\n      constructor(amount, currency) { this.amount = amount; this.currency = currency; }\n      toJSON() { return `${this.amount} ${this.currency}`; }  // custom format\n  }\n  JSON.stringify({ price: new Money(10.99, "USD") });  // \'{"price":"10.99 USD"}\'',
    bullets: [
      '📤 JSON.stringify(): object → string - for sending to APIs, storing in localStorage, logging',
      '📥 JSON.parse(): string → plain object - always a plain object, never a class instance',
      '⚠️  Silent drops: functions, undefined, Symbol silently removed; Date becomes a string',
      '🔄 Restore instances: const p = JSON.parse(str); return new Point(p.x, p.y) - rebuild from plain data',
    ],
    tip: 'The Date serialization trap is the most common JSON gotcha: new Date() is serialized as an ISO string "2024-01-15T10:30:00.000Z". When you JSON.parse() that back, you get a STRING - not a Date object. So date.getTime() becomes string.getTime() which is undefined. The solution: after JSON.parse(), explicitly reconstruct any Dates: const parsed = JSON.parse(json); parsed.createdAt = new Date(parsed.createdAt). Better yet: write a proper reviver function as the second argument to JSON.parse() that automatically converts ISO strings back to Dates based on field names.',
  },
  {
    type: 'theory',
    title: 'Object.keys, values, entries - Iterating and Transforming Objects 🗂️',
    text: 'These three methods bridge the gap between objects and arrays - they let you iterate, transform, filter, and reconstruct object properties using all the array methods you know.\n\nThe three core methods:\n  const scores = { alice: 95, bob: 87, carol: 92, diana: 78 };\n\n  Object.keys(scores);     // ["alice", "bob", "carol", "diana"] - array of keys\n  Object.values(scores);   // [95, 87, 92, 78] - array of values\n  Object.entries(scores);  // [["alice",95],["bob",87],["carol",92],["diana",78]]\n                           //  array of [key, value] pairs\n\nIterating with for...of:\n  for (const [name, score] of Object.entries(scores)) {\n      console.log(`${name}: ${score}`);\n  }\n  // alice: 95\n  // bob: 87 ...\n\nFiltering an object:\n  const highScores = Object.fromEntries(\n      Object.entries(scores).filter(([, score]) => score >= 90)\n  );\n  // { alice: 95, carol: 92 }\n  // Pattern: entries() → filter array → fromEntries() rebuilds object\n\nTransforming values:\n  const bonuses = Object.fromEntries(\n      Object.entries(scores).map(([name, score]) => [name, score * 0.1])\n  );\n  // { alice: 9.5, bob: 8.7, carol: 9.2, diana: 7.8 }\n\nObject.fromEntries() - reconstruct from entries:\n  const entries = [["x", 1], ["y", 2], ["z", 3]];\n  const point   = Object.fromEntries(entries);  // { x: 1, y: 2, z: 3 }\n\n  // Converting a Map to a plain object:\n  const map = new Map([["a", 1], ["b", 2]]);\n  const obj = Object.fromEntries(map);   // { a: 1, b: 2 }\n\nOther useful Object methods:\n  Object.freeze(obj);  // makes ALL properties non-writable/non-configurable (shallow)\n  Object.isFrozen(obj); // check if frozen\n\n  Object.keys(obj).length;  // count properties\n\n  // Check if object is empty:\n  Object.keys(obj).length === 0;  // true if no own enumerable properties\n\n  // Merge all own properties from source to target (mutates target):\n  Object.assign(target, source1, source2);\n\n  // Get property descriptor (writable, enumerable, configurable, value/get/set):\n  Object.getOwnPropertyDescriptor(obj, "name");\n\n  // List ALL properties (including non-enumerable):\n  Object.getOwnPropertyNames(obj);',
    bullets: [
      '🔑 Object.keys(): array of own enumerable keys - iterate, count, check if empty',
      '📊 Object.values(): array of own enumerable values - sum, find max/min, filter',
      '📋 Object.entries(): array of [key, value] pairs - transform object with filter/map',
      '🔄 Object.fromEntries(): rebuild object from entries array - closes the transform loop',
    ],
    tip: 'The entries → filter/map → fromEntries pipeline is the idiomatic way to "query" a plain object like a database. Object.fromEntries(Object.entries(obj).filter(([k, v]) => condition)) gives you a filtered object. Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, transform(v)])) gives you a value-transformed object. This is far cleaner than manually iterating and building a new object with a loop. Note the [, value] destructuring in filter: the leading comma skips the key argument when you only need the value - a common idiom in entries callbacks.',
  },
  {
    type: 'theory',
    title: 'Object Creation Patterns - Factory, Object.create(), and Builder 🏛️',
    text: 'Beyond `new ClassName()`, JavaScript offers several alternative object creation patterns, each solving different problems.\n\nFactory function pattern - flexible, no class required:\n  function createUser(name, email, role = "user") {\n      // Private state via closure:\n      let loginCount = 0;\n\n      return {\n          name, email, role,       // public properties\n          login() {\n              loginCount++;\n              return `${name} logged in (visit #${loginCount})`;\n          },\n          getLoginCount() { return loginCount; }\n          // loginCount is PRIVATE - only accessible through these methods\n      };\n  }\n  const alice = createUser("Alice", "alice@co.com", "admin");\n  alice.login();           // "Alice logged in (visit #1)"\n  alice.getLoginCount();   // 1\n  alice.loginCount;        // undefined - truly private via closure!\n\n  // Comparison to class-based approach:\n  // ✅ True privacy without # syntax\n  // ❌ Each factory call creates NEW function objects (no shared prototype)\n  // ✅ No new keyword required - just call the function\n\nObject.create() - explicit prototype setting:\n  const animalMethods = {\n      speak()   { return `${this.name} makes a sound.`; },\n      eat(food) { return `${this.name} eats ${food}.`; },\n  };\n\n  const dog = Object.create(animalMethods);  // new object, prototype = animalMethods\n  dog.name  = "Rex";\n  dog.breed = "Labrador";\n  dog.speak();  // "Rex makes a sound." - inherited from animalMethods\n\n  // Object.create(null) - object with NO prototype:\n  const pure = Object.create(null);  // no toString, no hasOwnProperty, truly empty\n  pure.key   = "value";\n  // Useful for objects used as pure hash maps (avoid prototype interference)\n\nObject literal - simple, direct:\n  // For simple one-off objects:\n  const config = {\n      debug:   false,\n      timeout: 5000,\n      retries: 3,\n      // Method shorthand:\n      log(msg) { if (this.debug) console.log(msg); },\n      // Computed property names:\n      [`${prefix}_key`]: "value",\n  };\n\nWhen to use which pattern:\n  class + new       → domain objects with behavior and private state (#); multiple instances\n  Factory function  → true privacy via closure; mixin-style composition; no new keyword\n  Object.create()   → explicit prototype control; prototype-based inheritance without classes\n  Object literal    → one-off config objects, DTOs, simple records with no behavior\n  structuredClone   → when you need an independent copy of existing data',
    bullets: [
      '🏭 Factory function: createUser() - true closure privacy; each call returns fresh object; no prototype sharing',
      '🔧 Object.create(proto): new object with explicit prototype - prototype chain without class syntax',
      '📋 Object literal: { key: val, method() {} } - for one-off configs, records, simple data',
      '📊 Decision: class for multiple instances + behavior; factory for closure privacy; literal for one-off data',
    ],
    tip: 'The factory function\'s closure privacy is genuinely private - not just conventionally private like _ prefixes, not even syntactically-enforced private like # fields. loginCount exists in the closure environment and is physically inaccessible from outside - there is NO way to read it except through getLoginCount(). The tradeoff: every factory call creates new function objects (login, getLoginCount) in memory, vs classes where all instances share ONE prototype copy of each method. For small numbers of objects (dozens to hundreds), factories are perfectly fine. For large numbers (thousands+), classes win on memory.',
  },
  {
    type: 'theory',
    title: 'Object Lifecycle - Creation, Mutation, and Garbage Collection ♻️',
    text: 'Every object has a lifecycle: it\'s created, used (possibly mutated), and eventually destroyed. Understanding this lifecycle helps you write code that\'s both correct and memory-efficient.\n\nPhase 1 - Creation:\n  // Object enters the world:\n  const order = new Order(customer, items);\n  // Memory allocated, constructor runs, attributes initialized\n  // order variable holds the reference\n\nPhase 2 - Use (read and mutation):\n  // READS - access state without changing it:\n  order.total;            // read only\n  order.items.length;     // read only\n\n  // MUTATIONS - state changes:\n  order.addItem(newItem);      // items array grows\n  order.applyDiscount(0.1);    // price updates\n  order.status = "shipped";    // direct mutation\n\n  // PASSING - share the reference:\n  notifyCustomer(order);   // order passed to function - same object in memory\n  logToAudit(order);       // another reference to same object\n\nPhase 3 - Deletion and garbage collection:\n  // Objects are garbage collected when NO references point to them:\n  let temp = new HeavyObject();\n  // ... use temp ...\n  temp = null;   // the ONLY reference is dropped - object eligible for GC\n  // JavaScript\'s GC (mark-and-sweep) will reclaim the memory "soon"\n\n  // Common reference leak patterns:\n  const cache = {};\n  function process(id) {\n      const obj = new LargeObject(id);\n      cache[id] = obj;  // ⚠️ cache holds a reference forever - object NEVER GCd\n  }\n  // Solution: use WeakMap so the GC can still collect when other refs are gone:\n  const cache2 = new WeakMap();\n\nWeakRef - hold a reference that doesn\'t prevent GC:\n  class ImageCache {\n      #refs = new Map();\n      store(id, img)    { this.#refs.set(id, new WeakRef(img)); }\n      get(id) {\n          const ref = this.#refs.get(id);\n          return ref?.deref();  // returns img if still alive, undefined if GCd\n      }\n  }\n\nObject identity across mutations:\n  const cart = new Cart();\n  cart.addItem("apple");\n  cart.addItem("banana");\n  // cart still points to the SAME object in memory - identity preserved through mutations\n  // Only if you do cart = new Cart() does the variable point to a different object\n\nImmutable patterns - never mutate, always return new:\n  // Each "mutation" returns a NEW object:\n  const cart2 = cart.withItem("cherry");   // new Cart with cherry added\n  // cart is unchanged, cart2 is the updated version\n  // Both can be referenced - useful for undo/redo, time-travel debugging',
    bullets: [
      '🌱 Create: new allocates memory, constructor initializes state - object enters the world',
      '🔄 Use: reads (no side effects) and mutations (change state) - object\'s purpose',
      '🗑️  GC: when ALL references are dropped (null, out of scope) - JS GC reclaims memory automatically',
      '🔗 WeakMap/WeakRef: hold references that don\'t prevent GC - for caches and registries',
    ],
    tip: 'Memory leaks in JavaScript are almost always about objects being unintentionally held in collections (arrays, plain objects, Maps) that live for a long time (global scope, module-level, closures over long-lived variables). The pattern: event listeners that reference a component still in memory (removeEventListener in cleanup), cache maps that grow without limit (LRU cache or WeakMap), and arrays that accumulate objects without being pruned. WeakMap and WeakSet are the idiomatic solutions when you want to associate data with an object without preventing it from being GC\'d when no other code needs it anymore.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ operator removes a property from an object entirely - the property no longer exists on that object. It returns true on success. Use it to strip properties from plain objects (not for class private fields, which use # access control).',
    codeParts: ['// The __________ operator removes a property from a plain object:\nconst session = {\n    userId:    42,\n    email:     "alice@co.com",\n    token:     "secret-jwt-token-xyz",\n    expiresAt: new Date(Date.now() + 3600000),\n    csrfToken: "abc123",\n};\n\n// Serialize for API response - strip sensitive fields before sending:\nconst response = { ...session };     // shallow copy first (don\'t mutate original)\n', ' response.token;        // removes the token field entirely\n', ' response.csrfToken;    // removes CSRF token\nconsole.log("token" in response);    // false - completely removed\nconsole.log(response);\n// { userId: 42, email: "alice@co.com", expiresAt: <Date> }\n\n// Alternative - destructuring to omit (often preferred):\nconst { token, csrfToken, ...safeResponse } = session;\n// safeResponse = { userId: 42, email: "alice@co.com", expiresAt: <Date> }\n\n// The __________ operator also works on array elements:\nconst arr = [1, 2, 3, 4];\n', ' arr[1];            // removes index 1 - arr becomes [1, empty, 3, 4]\nconsole.log(1 in arr);  // false - index 1 no longer exists\nconsole.log(arr.length);// 4 - length unchanged (use splice() to truly remove)'],
    answer: 'delete',
    tiles: ['delete', 'remove', 'drop', 'unset'],
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Exceptional - you\'ve mastered Creating and Using Objects from first principles!\n\n✅ new keyword mechanics - 4 steps: allocate {}, link [[Prototype]] to ClassName.prototype, run constructor with this = new object, return it; methods shared on prototype (not copied per instance)\n✅ Constructor patterns - positional (x, y), defaults (r = 1), options object ({ port = 3000 } = {}), mixed (required, optional) - = {} prevents "cannot destructure undefined"\n✅ Multiple instances - each has own state; all share prototype methods - ONE copy of methods for ALL instances → memory efficiency at scale\n✅ Reference semantics - variables hold memory addresses; const b = a copies the REFERENCE not the object; mutation through any alias affects all\n✅ Reassignment vs mutation - b = new X() changes what b points to; b.prop = v changes the object b points to\n✅ Reference vs value equality - a === b checks SAME object in memory; implement equals() for content comparison; Set/Map use reference equality\n✅ Shallow vs deep copy - { ...obj } / Object.assign() copies top-level only; nested objects STILL SHARED; structuredClone() for fully independent copy; JSON round-trip loses Dates/functions/undefined; custom clone() for class instances\n✅ Property access - dot notation (standard); bracket notation (dynamic keys, special chars, variables); computed property names [key] in literals\n✅ Property checking - "prop" in obj (own + inherited); Object.hasOwn() (own only, preferred); optional chaining (?.) for safe nested access; ?? for defaults\n✅ instanceof - checks prototype chain; c instanceof Circle true; c instanceof Shape also true (inheritance); polymorphic type dispatch\n✅ Destructuring - const { name, email } = obj; rename ({ name: n }); defaults ({ role = "user" }); nested; rest (...rest); in function params\n✅ Passing objects - function receives reference; mutating inside function mutates original; defensive copy in constructor ({ ...input })\n✅ Return values - factory functions, static factory methods (Color.fromHex()), Builder pattern (method chaining + .build())\n✅ Arrays of objects - filter/map/find/reduce/sort; [...arr].sort() to preserve original; grouping with reduce\n✅ Spread and merge - { ...defaults, ...overrides }; later keys win; { ...obj, field: newVal } for immutable updates; { secret, ...rest } to omit\n✅ JSON - JSON.stringify (functions/undefined/Symbol dropped; Date → string); JSON.parse (returns plain object, never class); restore with new Class(raw.x)\n✅ Object.keys/values/entries/fromEntries - iterate, filter, transform objects with array pipeline\n✅ Creation patterns - class+new (prototype sharing); factory function (closure privacy); Object.create() (explicit prototype); literal (one-off data)\n✅ Lifecycle - create (new), use (read/mutate), GC (no references → collected); WeakMap/WeakRef for non-preventing references',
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

export default function OOPCreatingObjectsLessonPage() {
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
