import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is an Object? The Core Model 📖',
    text: 'An object is a collection of key-value pairs where keys are strings (or Symbols) and values can be anything. Objects are the fundamental data structure in JavaScript - nearly everything is an object or behaves like one.\n\nCreating objects:\n  // Object literal - the most common form:\n  const user = {\n      name: "Alice",\n      age: 30,\n      isActive: true,\n  };\n\n  // new Object() - equivalent, but never used in practice:\n  const user = new Object();\n  user.name = "Alice";\n\n  // Object.create(proto) - creates with specific prototype:\n  const obj = Object.create(null);  // no prototype at all\n\nHow properties work - keys are always strings (or Symbols):\n  const obj = { 1: "one", true: "yes" };\n  // Internally: { "1": "one", "true": "yes" } - coerced to strings\n  obj[1]      // "one" - 1 is coerced to "1"\n  obj["1"]    // "one" - same property\n  obj.true    // "yes" - dot access works for valid identifiers\n  obj["true"] // "yes"\n\nAccessing properties:\n  const user = { name: "Alice", "home city": "NYC" };\n  user.name          // "Alice" - dot notation (identifier keys only)\n  user["name"]       // "Alice" - bracket notation\n  user["home city"]  // "NYC" - bracket required for keys with spaces\n  user.missing       // undefined - no error, just undefined\n\nAdding and modifying:\n  user.role = "admin";      // add new property\n  user.name = "Bob";        // modify existing\n  user["home city"] = "LA"; // bracket notation for special keys\n\nDeleting:\n  delete user.role;          // removes property entirely\n  "role" in user             // false - property gone\n  user.role                  // undefined (no longer exists)',
    bullets: [
      '📖 Object: collection of key-value pairs - keys are strings or Symbols, values are anything',
      '🔑 Dot notation: obj.key - only for valid identifiers (no spaces, no reserved words)',
      '📐 Bracket notation: obj["key"] - required for dynamic keys, spaces, or computed names',
      '🗑️  delete obj.key: removes the property entirely - different from setting to undefined',
    ],
    tip: 'The difference between obj.key = undefined and delete obj.key is significant. Setting to undefined leaves the property in the object - "key" in obj is still true. delete removes the property - "key" in obj becomes false. This matters when you iterate with Object.keys() (deleted keys don\'t appear) or when you distinguish "property not provided" from "property provided as undefined." JSON.stringify omits properties with undefined values, so delete is also important for clean serialization.',
  },
  {
    type: 'theory',
    title: 'Property Shorthand, Computed Keys, and Methods 🛠️',
    text: 'ES6 introduced several syntactic improvements that make object literals much more expressive.\n\nProperty shorthand - when variable name matches key name:\n  const name = "Alice";\n  const age  = 30;\n\n  // Old:\n  const user = { name: name, age: age };\n\n  // Shorthand (ES6):\n  const user = { name, age };\n  // Automatically uses variable name as both key and value\n\nComputed property names:\n  const prefix = "get";\n  const field  = "Name";\n  const obj = {\n      [prefix + field]: function() { return this.name; },  // "getName"\n      [`${prefix}Age`]: function() { return this.age; },   // "getAge"\n      [Symbol.iterator]: function*() { /* ... */ },        // Symbol key\n  };\n\n  // Common pattern - dynamic key:\n  function setProp(key, value) {\n      return { [key]: value };\n  }\n  setProp("color", "red")  // { color: "red" }\n\nMethod shorthand:\n  // Old:\n  const obj = {\n      greet: function() { return "Hello"; },\n  };\n\n  // Shorthand (ES6) - preferred:\n  const obj = {\n      greet() { return "Hello"; },\n      async fetchData() { return await getData(); },\n      *generate() { yield 1; yield 2; },\n  };\n\nMethod shorthand creates a NAMED function:\n  // greet() {} creates a function named "greet"\n  // Appears in stack traces, supports .name property\n  obj.greet.name  // "greet"\n\nMixing all features:\n  const type = "circle";\n  const radius = 5;\n  const shapes = {\n      [type]: {            // computed key: "circle"\n          radius,          // shorthand: radius: radius\n          area() {         // method shorthand\n              return Math.PI * this.radius ** 2;\n          },\n      },\n  };',
    bullets: [
      '⚡ Shorthand: { name, age } when variable names match property names - saves typing',
      '🔢 Computed: { [expression]: value } - any expression as key, evaluated at creation',
      '🔧 Method shorthand: greet() {} instead of greet: function() {} - always prefer this',
      '🔗 All three together: clean, concise, ES6 idiomatic object construction',
    ],
    tip: 'Property shorthand is one of the most-used ES6 features in React code. When you write const { name, age } = user and then pass props, you constantly write <Component name={name} age={age} /> - but if you had an object to build, { name, age } is much cleaner than { name: name, age: age }. Computed property names shine in dynamic forms: const formData = { [fieldName]: fieldValue } - letting you set a property based on a runtime value rather than writing dozens of if/else branches.',
  },
  {
    type: 'theory',
    title: 'The Prototype Chain - How Inheritance Works 🔗',
    text: 'Every JavaScript object has a hidden [[Prototype]] link to another object (or null). This forms the prototype chain - the mechanism behind inheritance in JavaScript.\n\nPrototype lookup:\n  When you access obj.prop, JavaScript:\n  1. Looks for prop directly on obj (own property)\n  2. If not found, follows [[Prototype]] to the parent object\n  3. Repeats up the chain\n  4. Returns undefined if not found anywhere\n\nAll plain objects inherit from Object.prototype:\n  const obj = { name: "Alice" };\n  obj.toString()         // works! - inherited from Object.prototype\n  obj.hasOwnProperty("name")  // true - own property\n  obj.hasOwnProperty("toString")  // false - inherited\n\nChecking the prototype:\n  Object.getPrototypeOf(obj)  // → Object.prototype\n  obj.__proto__               // same (legacy, avoid in production)\n\nCreating prototype chains:\n  const animal = {\n      breathe() { return "breathing"; },\n      alive: true,\n  };\n\n  const dog = Object.create(animal);  // dog\'s prototype is animal\n  dog.bark = function() { return "woof"; };\n\n  dog.bark()     // "woof" - own method\n  dog.breathe()  // "breathing" - inherited from animal\n  dog.alive      // true - inherited\n  Object.getPrototypeOf(dog) === animal  // true\n\nPrototype chain vs own properties:\n  // Own properties - directly on the object:\n  Object.keys(dog)         // ["bark"] - own enumerable keys only\n  Object.hasOwn(dog, "bark")     // true\n  Object.hasOwn(dog, "breathe")  // false (inherited)\n\n  // for...in - includes inherited enumerable properties:\n  for (const key in dog) console.log(key);  // "bark", "alive", "breathe"\n\nShadowing - own property hides prototype property:\n  const child = Object.create({ x: 1 });\n  child.x = 99;            // own property shadows prototype\'s x\n  child.x                  // 99 - own property wins\n  Object.getPrototypeOf(child).x  // 1 - prototype unchanged',
    bullets: [
      '🔗 Prototype chain: own props first, then [[Prototype]], then its [[Prototype]], up to null',
      '🏛️  Object.prototype: root of all plain objects - provides toString, hasOwnProperty, etc.',
      '🏗️  Object.create(proto): create object with specific prototype - explicit inheritance',
      '👥 Shadowing: own property with same name overrides inherited - prototype is unchanged',
    ],
    tip: 'The prototype chain is JavaScript\'s inheritance mechanism - very different from classical class-based inheritance but equally powerful. It\'s purely about property lookup delegation: "if I don\'t have this property, ask my prototype." Understanding this explains why Object.keys() only returns own properties (doesn\'t walk the chain), while for...in does walk it. It also explains why Object.hasOwn(obj, key) is important: it tells you if the property is truly on this object, not delegated to a parent.',
  },
  {
    type: 'theory',
    title: 'Object Descriptors - Property Attributes 🔒',
    text: 'Every property on an object has hidden attributes that control its behavior. Understanding these is key to understanding advanced JavaScript APIs.\n\nProperty descriptor attributes:\n  value     - the property\'s value\n  writable  - can the value be changed?\n  enumerable  - does it show in for...in / Object.keys()?\n  configurable - can the property be deleted or its descriptor changed?\n\nReading descriptors:\n  const user = { name: "Alice" };\n  Object.getOwnPropertyDescriptor(user, "name");\n  // { value: "Alice", writable: true, enumerable: true, configurable: true }\n\nDefining properties with custom descriptors:\n  const obj = {};\n  Object.defineProperty(obj, "PI", {\n      value: 3.14159,\n      writable: false,      // cannot be changed\n      enumerable: true,\n      configurable: false,  // cannot be deleted or redefined\n  });\n  obj.PI = 999;   // silently fails in sloppy, TypeError in strict!\n  obj.PI          // 3.14159 - unchanged\n\nObject.defineProperties():\n  Object.defineProperties(obj, {\n      name: { value: "Alice", writable: true, enumerable: true, configurable: true },\n      id:   { value: 1, writable: false, enumerable: true, configurable: false },\n  });\n\nObject integrity methods:\n  // Object.preventExtensions - cannot add new properties:\n  Object.preventExtensions(obj);\n  obj.newProp = "x";   // silently fails (TypeError in strict)\n  Object.isExtensible(obj);  // false\n\n  // Object.seal - prevent add/delete, allow modify:\n  Object.seal(obj);\n  obj.name = "Bob";    // OK - existing props can be modified\n  obj.newProp = "x";  // fails - no new props\n  delete obj.name;    // fails - cannot delete\n  Object.isSealed(obj);  // true\n\n  // Object.freeze - full immutability (shallow!):\n  Object.freeze(obj);\n  obj.name = "Carol"; // silently fails (TypeError in strict)\n  Object.isFrozen(obj);  // true\n  // NOTE: nested objects are NOT frozen - shallow only!',
    bullets: [
      '🔒 Descriptor: value + writable + enumerable + configurable - controls property behavior',
      '🚫 writable:false: cannot change value - Object.freeze sets this on all props',
      '👁️  enumerable:false: hidden from Object.keys, for...in, JSON.stringify',
      '🧊 Object.freeze(): shallow immutability - nested objects still mutable',
    ],
    tip: 'Object.freeze() is the most commonly used integrity method, especially in Redux and state management where you want to enforce immutability. But its "shallow" limitation is critical: const state = Object.freeze({ user: { name: "Alice" } }); state.user = {} fails (frozen), but state.user.name = "Bob" SUCCEEDS (the nested user object is not frozen). For deep immutability, you need either a recursive freeze function or use a library like Immer. The enumerable:false attribute is used internally by JavaScript to hide built-in methods from for...in loops.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Object.__________(obj) makes an object completely immutable at the top level - existing properties cannot be added, deleted, or modified. Nested objects are still mutable (shallow freeze only).',
    codeParts: ['const config = {\n    apiUrl: "https://api.example.com",\n    timeout: 5000,\n    retries: 3,\n};\n\nObject.', '(config);\n\nconfig.timeout = 10000;   // silently fails (TypeError in strict mode)\nconfig.newProp = "x";    // silently fails\ndelete config.apiUrl;    // silently fails\n\nconsole.log(config.timeout);  // 5000 - unchanged\nconsole.log(Object.isFrozen(config));  // true\n\n// SHALLOW: nested objects are still mutable!\nconst app = Object.freeze({ db: { host: "localhost" } });\napp.db = {};          // fails - property "db" is frozen\napp.db.host = "prod"; // WORKS - db object itself is not frozen!'],
    answer: 'freeze',
    tiles: ['freeze', 'seal', 'lock', 'protect'],
  },
  {
    type: 'theory',
    title: 'Object Methods - keys, values, entries, assign 🗝️',
    text: 'Object static methods provide powerful tools for inspecting, copying, and transforming objects.\n\nObject.keys / values / entries:\n  const user = { name: "Alice", age: 30, role: "admin" };\n\n  Object.keys(user)    // ["name","age","role"] - own enumerable keys\n  Object.values(user)  // ["Alice",30,"admin"] - own enumerable values\n  Object.entries(user) // [["name","Alice"],["age",30],["role","admin"]]\n\n  // Iterate with for...of:\n  for (const [key, value] of Object.entries(user)) {\n      console.log(`${key}: ${value}`);\n  }\n\n  // Convert entries back to object:\n  const rebuilt = Object.fromEntries(Object.entries(user));\n\nObject.assign() - shallow merge/copy:\n  const target = { a: 1, b: 2 };\n  const source = { b: 3, c: 4 };\n  Object.assign(target, source);\n  // target is now { a: 1, b: 3, c: 4 } - MUTATES target!\n\n  // Copy without mutation:\n  const copy = Object.assign({}, user);\n  const merged = Object.assign({}, defaults, overrides);\n\n  // Modern: spread is preferred over assign:\n  const merged = { ...defaults, ...overrides };\n\nObject.fromEntries() - transform entries:\n  // Convert Map to object:\n  const map = new Map([["a",1],["b",2]]);\n  Object.fromEntries(map)  // { a: 1, b: 2 }\n\n  // Transform object values:\n  const prices = { apple: 1.50, banana: 0.75, cherry: 3.00 };\n  const doubled = Object.fromEntries(\n      Object.entries(prices).map(([k, v]) => [k, v * 2])\n  );\n  // { apple: 3.00, banana: 1.50, cherry: 6.00 }\n\nObject.hasOwn() (ES2022):\n  Object.hasOwn(user, "name")   // true - own property\n  Object.hasOwn(user, "toString") // false - inherited\n  // Safer than user.hasOwnProperty("name") which can be overridden\n\nObject.getOwnPropertyNames():\n  // Includes non-enumerable own properties (unlike Object.keys):\n  Object.getOwnPropertyNames(arr)  // ["0","1","2","length"] for an array\n\nObject.create(null):\n  const pure = Object.create(null);  // true empty object, no prototype\n  pure.toString  // undefined - no inherited methods\n  // Safe as a dictionary - no prototype pollution risk',
    bullets: [
      '🗝️  keys/values/entries: own enumerable only - all return arrays, not live views',
      '🔄 fromEntries: array of [k,v] or Map → object - pair with entries() for transforms',
      '📋 Object.assign(target, ...sources): shallow merge - MUTATES target; prefer spread',
      '✅ Object.hasOwn(obj, key): safe own-property check - replaces hasOwnProperty()',
    ],
    tip: 'The Object.entries() + map() + Object.fromEntries() pipeline is the functional way to transform object values: Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, transform(v)])). It\'s the object equivalent of Array.map(). Before Object.fromEntries() (ES2019), this required a reduce. This pattern appears everywhere in JavaScript: normalizing API response data, applying discounts to price maps, toggling all boolean flags, etc. Master this three-step pipeline and you\'ll handle most object transformation tasks cleanly.',
  },
  {
    type: 'theory',
    title: 'Spread and Rest with Objects 🌊',
    text: 'The spread (...) operator and rest syntax work with objects just as they do with arrays, but with key-value semantics.\n\nObject spread - copy and merge:\n  const a = { x: 1, y: 2 };\n  const b = { y: 3, z: 4 };\n\n  const copy   = { ...a };           // { x:1, y:2 } - shallow copy\n  const merged = { ...a, ...b };     // { x:1, y:3, z:4 } - b overwrites a.y\n  const extended = { ...a, w: 5 };   // { x:1, y:2, w:5 } - add new prop\n\nOrder matters - last spread wins:\n  const defaults = { color: "blue", size: "medium", weight: 1.0 };\n  const overrides = { color: "red", weight: 2.0 };\n\n  const result = { ...defaults, ...overrides };\n  // { color:"red", size:"medium", weight:2.0 } - overrides wins on conflicts\n\n  const result2 = { ...overrides, ...defaults };\n  // { color:"blue", weight:1.0, size:"medium" } - defaults wins\n\nImmutable update pattern (very common in React/Redux):\n  const user = { name: "Alice", age: 30, role: "user" };\n\n  // Update one field without mutating:\n  const updated = { ...user, age: 31 };\n  // { name:"Alice", age:31, role:"user" }\n  // user is unchanged\n\n  // Update nested object (must spread each level):\n  const state = { user: { name: "Alice", settings: { theme: "dark" } } };\n  const newState = {\n      ...state,\n      user: {\n          ...state.user,\n          settings: {\n              ...state.user.settings,\n              theme: "light",  // only change this\n          },\n      },\n  };\n\nObject rest - collect remaining properties:\n  const { name, age, ...rest } = { name:"Alice", age:30, role:"admin", dept:"Eng" };\n  // name = "Alice", age = 30\n  // rest = { role:"admin", dept:"Eng" } - everything not destructured\n\n  // Remove a property immutably:\n  const { password, ...safeUser } = user;  // safeUser has no password\n  // Useful before sending user data to client',
    bullets: [
      '🌊 Spread: { ...obj } copies own enumerable props - shallow, last writer wins on conflicts',
      '🔄 Immutable update: { ...state, changedProp: newVal } - React/Redux pattern',
      '🗑️  Rest in destructuring: const { a, b, ...rest } = obj - rest gets leftover props',
      '🔒 Remove property: const { secret, ...safe } = obj - clean omission without delete',
    ],
    tip: 'The immutable update pattern with spread is the foundation of React state management. Instead of mutating: state.user.name = "Bob", you create a new object: setState({ ...state, user: { ...state.user, name: "Bob" } }). React uses reference equality to detect changes - if the object reference hasn\'t changed, React doesn\'t re-render. Spread creates a new object (new reference), so React sees the change. The deeper the nesting, the more spread levels you need - this verbosity is why libraries like Immer exist (they let you write mutating syntax while producing immutable updates under the hood).',
  },
  {
    type: 'theory',
    title: 'Object Destructuring - Unpacking Properties 📦',
    text: 'Object destructuring extracts properties into variables. It\'s one of the most-used ES6 features in modern JavaScript.\n\nBasic destructuring:\n  const user = { name: "Alice", age: 30, role: "admin" };\n  const { name, age } = user;\n  // name = "Alice", age = 30\n  // (role is ignored)\n\nRenaming while destructuring:\n  const { name: userName, age: userAge } = user;\n  // userName = "Alice", userAge = 30\n  // "name" and "age" are NOT declared as variables\n\nDefault values:\n  const { name, role = "user", score = 0 } = user;\n  // role = "admin" (exists in object, default not used)\n  // score = 0 (not in object, default used)\n\nRename + default:\n  const { name: n = "Anonymous", score: s = 0 } = user;\n\nNested destructuring:\n  const { address: { city, zip } } = {\n      name: "Alice",\n      address: { city: "NYC", zip: "10001" }\n  };\n  // city = "NYC", zip = "10001"\n  // address is NOT declared\n\nDestructuring in function parameters:\n  function displayUser({ name, age, role = "user" }) {\n      return `${name} (${age}) - ${role}`;\n  }\n  displayUser({ name: "Alice", age: 30 });  // "Alice (30) - user"\n\nRest in destructuring:\n  const { name, ...rest } = user;\n  // name = "Alice"\n  // rest = { age: 30, role: "admin" }\n\nCombined array + object:\n  const [{ name: first }, { name: second }] = [\n      { name: "Alice", score: 95 },\n      { name: "Bob",   score: 87 },\n  ];\n  // first = "Alice", second = "Bob"\n\nFor...of with destructuring:\n  const users = [{ id:1, name:"Alice" }, { id:2, name:"Bob" }];\n  for (const { id, name } of users) {\n      console.log(id, name);  // 1 Alice, 2 Bob\n  }',
    bullets: [
      '📦 const { a, b } = obj: extract properties into variables - missing props are undefined',
      '🏷️  Rename: const { name: alias } = obj - "name" key → "alias" variable',
      '⚙️  Default: const { score = 0 } = obj - used only when property is undefined',
      '🔗 Nested: const { address: { city } } = obj - dig into nested structures',
    ],
    tip: 'Destructuring in function parameters is the most important pattern to master. Instead of function fn(opts) { const name = opts.name; const age = opts.age; }, write function fn({ name, age = 18 }) directly. React component props are almost always destructured in the function signature: function Button({ label, onClick, disabled = false }) {...}. The rename syntax { name: userName } is often needed when multiple objects have a "name" property and you need both in the same scope.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'When destructuring, you can rename a property and provide a default at the same time using the syntax { originalKey: __________ = defaultValue }.',
    codeParts: ['const response = { status: 200, data: null };\n\n// Rename "status" to "code", default to 0 if missing\n// Rename "data" to "payload", default to {} if missing\n// Rename "error" to "err", default to null if missing\nconst {\n    status: code = 0,\n    data:   ', ' = {},\n    error:  err  = null,\n} = response;\n\nconsole.log(code);     // 200  (existed, default not used)\nconsole.log(payload);  // null (existed as null - default NOT triggered! Only for undefined)\nconsole.log(err);      // null (default used - "error" was not in response)\n\n// Note: null does NOT trigger the default!\n// Default only kicks in when the value is exactly undefined'],
    answer: 'payload',
    tiles: ['payload', 'body', 'result', 'content'],
  },
  {
    type: 'theory',
    title: 'Classes - Syntactic Sugar Over Prototypes 🏛️',
    text: 'ES6 classes provide a cleaner syntax for creating objects with shared methods via the prototype chain. They are syntactic sugar - under the hood, it\'s still prototypal inheritance.\n\nClass declaration:\n  class Animal {\n      constructor(name, sound) {\n          this.name  = name;    // instance property\n          this.sound = sound;\n      }\n      speak() {\n          return `${this.name} says ${this.sound}!`;\n      }\n      toString() {\n          return `Animal(${this.name})`;\n      }\n  }\n  const cat = new Animal("Cat", "meow");\n  cat.speak();   // "Cat says meow!"\n\nUnder the hood:\n  // The class above is equivalent to:\n  function Animal(name, sound) {\n      this.name = name;\n      this.sound = sound;\n  }\n  Animal.prototype.speak = function() {\n      return `${this.name} says ${this.sound}!`;\n  };\n  // Methods go on the prototype - shared by all instances (memory-efficient)\n  // Properties go directly on instances (each instance has its own copy)\n\nInheritance with extends:\n  class Dog extends Animal {\n      constructor(name) {\n          super(name, "woof");  // MUST call super() before using "this"\n          this.tricks = [];     // new instance property\n      }\n      learnTrick(trick) {\n          this.tricks.push(trick);\n          return this;\n      }\n      perform() {\n          return this.tricks.map(t => `${this.name} performs: ${t}!`).join("\\n");\n      }\n  }\n  const rex = new Dog("Rex");\n  rex.speak();    // "Rex says woof!" - inherited from Animal\n  rex.learnTrick("sit").learnTrick("roll over");  // method chaining\n\nstatic methods and properties:\n  class MathUtils {\n      static PI = 3.14159;\n      static add(a, b) { return a + b; }\n      static square(n) { return n * n; }\n  }\n  MathUtils.add(3, 4);  // 7 - no instance needed\n  MathUtils.PI;          // 3.14159',
    bullets: [
      '🏛️  class: constructor + prototype methods - syntactic sugar, still prototypal inheritance',
      '🔧 constructor(): runs on new - set instance properties (this.x = val)',
      '⬆️  extends + super(): inherit from parent; super() must be first in child constructor',
      '🔢 static: belongs to the class itself, not instances - utility/factory methods',
    ],
    tip: 'The key memory insight: class methods are defined on the PROTOTYPE, not on each instance. So 1,000 Dog instances share ONE copy of speak() on Dog.prototype. Instance properties (set with this.name = name in the constructor) are unique per instance. This is efficient - if methods lived on each instance, 1,000 instances would hold 1,000 copies of speak(). Understanding this also explains why you can add a method to ALL instances of a class at runtime: Dog.prototype.newMethod = function() {...} - every existing instance immediately gains it.',
  },
  {
    type: 'theory',
    title: 'Private Fields and Class Features (ES2022) 🔐',
    text: 'Modern JavaScript classes support truly private fields and methods, static blocks, and class fields - features that close the gap with traditional OOP languages.\n\nPrivate fields (# prefix):\n  class BankAccount {\n      #balance;          // private field - ONLY accessible inside this class\n      #owner;\n\n      constructor(owner, initialBalance) {\n          this.#owner   = owner;\n          this.#balance = initialBalance;\n      }\n\n      deposit(amount) {\n          if (amount <= 0) throw new RangeError("Amount must be positive");\n          this.#balance += amount;\n          return this;\n      }\n\n      withdraw(amount) {\n          if (amount > this.#balance) throw new Error("Insufficient funds");\n          this.#balance -= amount;\n          return this;\n      }\n\n      get balance() { return this.#balance; }  // public getter\n  }\n\n  const acc = new BankAccount("Alice", 100);\n  acc.deposit(50).withdraw(30);\n  acc.balance;    // 120 - via getter\n  acc.#balance;   // SyntaxError - truly private!\n\nClass fields (public):\n  class Counter {\n      count = 0;         // public instance field (no constructor needed)\n      step  = 1;\n\n      increment() { this.count += this.step; }\n  }\n\nPrivate methods:\n  class Validator {\n      #rules = [];\n      #validateEmail(email) {  // private method\n          return /^[^@]+@[^@]+\\.[^@]+$/.test(email);\n      }\n      validate(data) {\n          return this.#validateEmail(data.email);\n      }\n  }\n\nStatic private:\n  class IdGenerator {\n      static #count = 0;\n      static generate() { return ++IdGenerator.#count; }\n  }\n  IdGenerator.generate();  // 1\n  IdGenerator.generate();  // 2\n  IdGenerator.#count;      // SyntaxError - private!\n\nChecking private field membership:\n  class Node {\n      #value;\n      constructor(v) { this.#value = v; }\n      static isNode(obj) { return #value in obj; }  // private-in check\n  }',
    bullets: [
      '🔐 #field: truly private - SyntaxError to access from outside, not just "conventionally private"',
      '📋 Class fields: count = 0 at class level - cleaner than setting in constructor',
      '🔒 Private methods: #method() - implementation details hidden from all external code',
      '📊 Static private: static #count - class-level private state, shared across all instances',
    ],
    tip: 'Before private class fields (#), JavaScript developers used the convention _privateField (underscore prefix) to signal "don\'t touch this." But nothing actually prevented external access - it was purely a documentation convention. Private class fields with # are enforced by the JavaScript engine itself - accessing #balance from outside the class throws a SyntaxError at parse time, not just a runtime error. This is true encapsulation and it enables reliable API design: your public interface is explicit, and internal implementation can change without breaking consumers.',
  },
  {
    type: 'theory',
    title: 'Getters, Setters, and Computed Properties in Classes 🔄',
    text: 'Getters and setters define computed and validated properties that look like regular property access to consumers.\n\nGet/set in classes:\n  class Temperature {\n      #celsius;\n\n      constructor(celsius) {\n          this.#celsius = celsius;\n      }\n\n      get celsius()    { return this.#celsius; }\n      set celsius(c)   {\n          if (c < -273.15) throw new RangeError("Below absolute zero!");\n          this.#celsius = c;\n      }\n\n      get fahrenheit() { return this.#celsius * 9/5 + 32; }\n      set fahrenheit(f) { this.celsius = (f - 32) * 5/9; }  // reuses setter\n\n      get kelvin()     { return this.#celsius + 273.15; }\n\n      toString() {\n          return `${this.#celsius}°C / ${this.fahrenheit.toFixed(1)}°F`;\n      }\n  }\n\n  const t = new Temperature(100);\n  t.fahrenheit  // 212  - getter called\n  t.kelvin      // 373.15\n  t.fahrenheit = 32;  // setter called\n  t.celsius     // 0\n  t.celsius = -300;   // throws RangeError\n\nLazy initialization with get:\n  class HeavyData {\n      get expensiveData() {\n          // Compute only when accessed, cache the result:\n          const data = this.#computeExpensiveData();\n          Object.defineProperty(this, "expensiveData", {\n              value: data, writable: false, enumerable: true,\n          });\n          return data;  // subsequent accesses hit the own property, not the getter\n      }\n  }\n\nChaining with setters:\n  class Builder {\n      #config = {};\n      set host(h)  { this.#config.host = h; }\n      set port(p)  { this.#config.port = p; }\n      get config() { return Object.freeze({ ...this.#config }); }\n  }\n\nPrototype getters (non-class):\n  const obj = {};\n  Object.defineProperty(obj, "random", {\n      get() { return Math.random(); },\n      enumerable: true, configurable: true,\n  });',
    bullets: [
      '🔄 Getter: get prop() - called on property read; looks like a field but computes',
      '✏️  Setter: set prop(val) - called on assignment; enables validation before storing',
      '⚡ Lazy init: compute once on first access, then replace getter with cached value',
      '🔗 Setter chaining: set fahrenheit converts and calls set celsius - reuse validation',
    ],
    tip: 'Getters and setters enforce the uniform access principle: the caller cannot tell whether a property is stored data or computed. temperature.fahrenheit looks identical whether it\'s a stored number or a getter that computes from celsius. This matters for API design: you can start with a simple stored value, and later change it to a computed getter without breaking any code that reads it. The lazy initialization pattern (compute on first access, then replace yourself with the value) is a performance optimization for expensive computed properties that may not always be needed.',
  },
  {
    type: 'theory',
    title: 'Prototypal vs Class Inheritance - Deep Comparison 🔬',
    text: 'JavaScript supports both direct prototypal patterns and the class syntax. Understanding both is essential for reading all JavaScript code.\n\nPrototypal pattern (pre-ES6):\n  // Factory function:\n  function createUser(name, role) {\n      return {\n          name, role,\n          greet() { return `Hi, I\'m ${this.name}`; },\n          hasPermission(action) { return this.role === "admin"; },\n      };\n  }\n  const alice = createUser("Alice", "admin");\n  // Each object has its OWN copies of greet and hasPermission - less memory-efficient\n\n  // Constructor function + prototype:\n  function User(name, role) { this.name = name; this.role = role; }\n  User.prototype.greet = function() { return `Hi, I\'m ${this.name}`; };\n  const alice = new User("Alice", "admin");\n  // Methods shared via prototype - memory-efficient\n\nClass pattern (ES6+):\n  class User {\n      constructor(name, role) { this.name = name; this.role = role; }\n      greet() { return `Hi, I\'m ${this.name}`; }\n  }\n  // Exactly equivalent to constructor function + prototype\n\nMixin pattern - compose behaviors:\n  const Serializable = (Base) => class extends Base {\n      serialize()   { return JSON.stringify(this); }\n      static deserialize(json) { return Object.assign(new this(), JSON.parse(json)); }\n  };\n  const Validatable = (Base) => class extends Base {\n      validate()    { return Object.keys(this).every(k => this[k] != null); }\n  };\n\n  class User extends Serializable(Validatable(class {})) {\n      constructor(name, age) { super(); this.name = name; this.age = age; }\n  }\n  const u = new User("Alice", 30);\n  u.serialize();  // \'{"name":"Alice","age":30}\'\n  u.validate();   // true\n\nComposition over inheritance:\n  // Instead of deep inheritance chains, compose behaviors:\n  const canSwim  = { swim()  { return `${this.name} is swimming`; } };\n  const canFly   = { fly()   { return `${this.name} is flying`; } };\n  const canQuack = { quack() { return `${this.name} says quack`; } };\n\n  const duck = Object.assign(Object.create(null), canSwim, canFly, canQuack, { name: "Donald" });\n  duck.swim();  duck.fly();  duck.quack();',
    bullets: [
      '🏛️  Class = constructor function + prototype assignments - same under the hood',
      '🔀 Mixin: (Base) => class extends Base { ... } - compose behaviors without deep inheritance',
      '🧩 Composition: Object.assign(obj, mixin1, mixin2) - prefer over inheritance for flexible design',
      '📚 Both styles coexist: read prototypal patterns in legacy code, write classes in new code',
    ],
    tip: 'The "composition over inheritance" principle is about avoiding the "is-a" trap. Deep inheritance chains (Admin extends Manager extends Employee extends Person) are fragile - changing a base class breaks everything below it. Mixins and composition let you attach behaviors without rigid hierarchies. A Duck doesn\'t need to extend both Bird and Swimmer - it just HAS swimming and flying behaviors. In React, this philosophy is everywhere: instead of inheriting from a base Component, you compose behaviors with hooks (useEffect, useState, custom hooks).',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ operator checks if a property exists anywhere in an object\'s prototype chain. It returns true for both own and inherited properties.',
    codeParts: ['class Animal {\n    constructor(name) { this.name = name; }\n    breathe() { return "breathing"; }\n}\nclass Dog extends Animal {\n    bark() { return "woof"; }\n}\n\nconst rex = new Dog("Rex");\n\n// "in" checks own AND inherited properties:\nconsole.log("name"    ', ' rex);   // true - own property\nconsole.log("bark"    ', ' rex);   // true - own method (on Dog.prototype)\nconsole.log("breathe" ', ' rex);   // true - inherited (on Animal.prototype)\nconsole.log("fly"     ', ' rex);   // false - not anywhere in chain\n\n// vs Object.hasOwn - only own:\nconsole.log(Object.hasOwn(rex, "name"));    // true\nconsole.log(Object.hasOwn(rex, "bark"));    // false (on prototype)'],
    answer: 'in',
    tiles: ['in', 'of', 'instanceof', 'has'],
  },
  {
    type: 'theory',
    title: 'Symbols - Unique, Hidden Property Keys 🔮',
    text: 'A Symbol is a unique, immutable primitive value that can be used as an object property key. Symbols are invisible to most reflection operations.\n\nCreating symbols:\n  const id = Symbol();          // unique symbol\n  const id2 = Symbol();         // another unique symbol\n  id === id2                    // false - every Symbol is unique!\n\n  const named = Symbol("description");  // description is just a label\n  named.toString()    // "Symbol(description)"\n  named.description   // "description"\n\nSymbols as property keys:\n  const ID = Symbol("id");\n  const user = {\n      name: "Alice",\n      [ID]: 12345,    // Symbol as key - must use computed property syntax\n  };\n  user[ID]   // 12345 - access with the same Symbol reference\n  user.ID    // undefined - dot notation doesn\'t work\n\nSymbols are hidden from standard iteration:\n  Object.keys(user)         // ["name"] - no Symbol key\n  Object.values(user)       // ["Alice"]\n  JSON.stringify(user)      // \'{"name":"Alice"}\' - Symbol omitted\n  for (const k in user)     // only "name"\n\n  // To see Symbols:\n  Object.getOwnPropertySymbols(user)  // [Symbol(id)]\n  Reflect.ownKeys(user)               // ["name", Symbol(id)] - everything\n\nWell-known Symbols:\n  Symbol.iterator    - makes object iterable (for...of)\n  Symbol.toPrimitive - controls type coercion\n  Symbol.hasInstance - controls instanceof behavior\n  Symbol.toStringTag - controls Object.prototype.toString output\n\n  // Custom iterator via Symbol.iterator:\n  const range = {\n      from: 1, to: 5,\n      [Symbol.iterator]() {\n          let cur = this.from;\n          const last = this.to;\n          return { next() {\n              return cur <= last ? { value: cur++, done: false }\n                                : { value: undefined, done: true };\n          }};\n      }\n  };\n  [...range]  // [1, 2, 3, 4, 5]\n\nGlobal symbol registry:\n  const s1 = Symbol.for("shared");  // creates or retrieves\n  const s2 = Symbol.for("shared");  // retrieves same symbol\n  s1 === s2  // true - shared across realms/modules',
    bullets: [
      '🔮 Symbol(): always unique - no two Symbols are ever equal',
      '👁️  Hidden: Object.keys, JSON.stringify, for...in all ignore Symbol keys',
      '🌐 Well-known: Symbol.iterator, Symbol.toPrimitive - customize built-in behaviors',
      '🔗 Symbol.for(): global registry - same key → same symbol across modules',
    ],
    tip: 'Symbols are primarily used in two scenarios: (1) Avoiding property name collisions in libraries. If you write a library that adds properties to user objects, using a Symbol key (const MY_LIB_DATA = Symbol("my-lib")) ensures it never clashes with any application property, regardless of naming. (2) Implementing the iteration protocol via Symbol.iterator. Well-known symbols are how JavaScript lets you hook into the language\'s built-in operations - they\'re like "magic method names" but guaranteed unique and non-conflicting.',
  },
  {
    type: 'theory',
    title: 'Proxy and Reflect - Meta-Programming 🪄',
    text: 'Proxy lets you intercept and customize fundamental object operations. Reflect provides the default implementations of those operations.\n\nProxy basics:\n  const handler = {\n      get(target, prop, receiver) {\n          console.log(`Getting ${prop}`);\n          return Reflect.get(target, prop, receiver);  // default behavior\n      },\n      set(target, prop, value, receiver) {\n          if (typeof value !== "number") throw new TypeError("Numbers only!");\n          return Reflect.set(target, prop, value, receiver);\n      },\n  };\n\n  const proxy = new Proxy({}, handler);\n  proxy.x = 42;    // OK\n  proxy.x;         // logs "Getting x", returns 42\n  proxy.y = "hi";  // TypeError: Numbers only!\n\nAll proxy traps:\n  get, set, has, deleteProperty, apply, construct,\n  getPrototypeOf, setPrototypeOf, isExtensible,\n  preventExtensions, getOwnPropertyDescriptor,\n  defineProperty, ownKeys\n\nValidation proxy:\n  function createValidator(target, validator) {\n      return new Proxy(target, {\n          set(obj, prop, value) {\n              if (!validator[prop](value)) {\n                  throw new TypeError(`Invalid value for ${prop}: ${value}`);\n              }\n              return Reflect.set(obj, prop, value);\n          }\n      });\n  }\n  const user = createValidator({}, {\n      age:  v => Number.isInteger(v) && v >= 0 && v <= 150,\n      name: v => typeof v === "string" && v.length > 0,\n  });\n  user.name = "Alice";  // OK\n  user.age = -5;         // TypeError: Invalid value for age: -5\n\nObservable / reactive data:\n  function reactive(obj, onChange) {\n      return new Proxy(obj, {\n          set(target, prop, value) {\n              const old = target[prop];\n              Reflect.set(target, prop, value);\n              if (old !== value) onChange(prop, value, old);\n              return true;\n          }\n      });\n  }\n  const state = reactive({count: 0}, (prop, val) => console.log(`${prop} → ${val}`));\n  state.count++;  // logs "count → 1"\n  // This is conceptually how Vue 3\'s reactivity system works!',
    bullets: [
      '🪄 Proxy(target, handler): intercept get/set/delete/has and 10+ other operations',
      '🔍 Reflect.get/set: default implementations - always use in handlers to preserve behavior',
      '✅ Validation proxy: reject invalid values at assignment time with descriptive errors',
      '👁️  Reactive proxy: observe property changes - foundation of Vue 3 reactivity',
    ],
    tip: 'Proxy is one of JavaScript\'s most powerful but least commonly used features in application code. Where it shines is in framework internals: Vue 3\'s reactivity system uses Proxy to track which component reads which reactive data, then re-renders precisely when that data changes. MobX uses Proxy for observable state. Immer uses Proxy to let you write mutating code that produces immutable updates. If you\'re building a framework, ORM, validation library, or reactive state system, Proxy is essential. For regular application code, it\'s rarely needed.',
  },
  {
    type: 'theory',
    title: 'WeakRef, WeakMap, WeakSet - Memory-Sensitive Collections 🧠',
    text: 'Weak collections hold references that don\'t prevent garbage collection. They are specialized tools for memory-sensitive code.\n\nWeakMap - keys must be objects, not enumerable:\n  const cache = new WeakMap();\n\n  function processUser(user) {\n      if (cache.has(user)) return cache.get(user);\n      const result = expensiveComputation(user);\n      cache.set(user, result);\n      return result;\n  }\n  // When user object is garbage collected,\n  // its cache entry is AUTOMATICALLY removed\n  // No manual cleanup needed - no memory leak!\n\nWeakSet - stores objects, auto-removes garbage-collected ones:\n  const seen = new WeakSet();\n  function processOnce(obj) {\n      if (seen.has(obj)) return;  // already processed\n      seen.add(obj);\n      doWork(obj);\n  }\n\nWeakMap for private data (pre-#fields):\n  const _private = new WeakMap();\n  class MyClass {\n      constructor() {\n          _private.set(this, { secret: 42 });\n      }\n      getSecret() {\n          return _private.get(this).secret;\n      }\n  }\n  // When MyClass instance is collected, WeakMap entry is collected too\n\nWeakRef - hold reference without preventing GC:\n  let bigData = { /* huge dataset */ };\n  const ref = new WeakRef(bigData);\n  bigData = null;  // allow GC\n\n  // Later:\n  const data = ref.deref();  // may be undefined if collected\n  if (data) {\n      use(data);\n  } else {\n      data = recomputeBigData();\n  }\n\nFinalizationRegistry - run cleanup on GC:\n  const registry = new FinalizationRegistry((value) => {\n      console.log(`${value} was garbage collected`);\n  });\n  let obj = { name: "temp" };\n  registry.register(obj, "temp object");\n  obj = null;  // triggers eventual cleanup callback\n\nWhen to use:\n  • WeakMap: cache keyed by objects, private per-instance data\n  • WeakSet: track which objects have been processed\n  • WeakRef: large optional caches (load on demand, drop under memory pressure)',
    bullets: [
      '🧠 WeakMap/WeakSet: keys/values are object references - auto-removed when object is GC\'d',
      '🚫 Not enumerable: no .keys(), no .size - cannot iterate or inspect contents',
      '💾 Use case: per-object cache, processed-set tracking - avoids memory leaks automatically',
      '🔗 WeakRef: hold without preventing GC - check .deref() != undefined before using',
    ],
    tip: 'WeakMap is the correct solution for associating data with objects without creating memory leaks. If you maintain a Map<object, data>, the Map holds a strong reference - the object can never be garbage collected as long as the Map exists. WeakMap holds a WEAK reference - the object can be collected, and the WeakMap entry disappears too. The practical case: per-DOM-element state. If you store event listener metadata in a WeakMap keyed by DOM elements, you don\'t need cleanup code - when the element is removed from the DOM and GC\'d, the metadata vanishes too.',
  },
  {
    type: 'theory',
    title: 'Object Patterns - Practical Recipes 🍳',
    text: 'Common real-world object manipulation patterns used throughout production JavaScript.\n\nDeep clone (ES2022):\n  const clone = structuredClone(original);\n  // Handles: objects, arrays, Date, Map, Set, ArrayBuffer\n  // Does NOT handle: functions, DOM nodes, class instances\n\nMerge with deep nested update:\n  function deepMerge(target, source) {\n      const result = { ...target };\n      for (const key of Object.keys(source)) {\n          result[key] = (source[key] && typeof source[key] === "object"\n              && !Array.isArray(source[key]))\n              ? deepMerge(target[key] ?? {}, source[key])\n              : source[key];\n      }\n      return result;\n  }\n\nPickand omit utilities:\n  const pick = (obj, keys) =>\n      Object.fromEntries(keys.map(k => [k, obj[k]]));\n\n  const omit = (obj, keys) => {\n      const keySet = new Set(keys);\n      return Object.fromEntries(\n          Object.entries(obj).filter(([k]) => !keySet.has(k))\n      );\n  };\n  pick(user, ["name","email"])  // only those keys\n  omit(user, ["password"])      // everything except password\n\nGroupBy (Object.groupBy ES2024):\n  const people = [\n      {name:"Alice",dept:"Eng"},\n      {name:"Bob",dept:"Mkt"},\n      {name:"Carol",dept:"Eng"},\n  ];\n  // ES2024 native:\n  Object.groupBy(people, p => p.dept);\n  // { Eng: [{Alice},{Carol}], Mkt: [{Bob}] }\n\nFlattening nested object:\n  function flatten(obj, prefix = "") {\n      return Object.entries(obj).reduce((acc, [k, v]) => {\n          const key = prefix ? `${prefix}.${k}` : k;\n          return (v && typeof v === "object" && !Array.isArray(v))\n              ? { ...acc, ...flatten(v, key) }\n              : { ...acc, [key]: v };\n      }, {});\n  }\n  flatten({ a: { b: { c: 1 } }, d: 2 })\n  // { "a.b.c": 1, "d": 2 }\n\nObject diff:\n  function diff(a, b) {\n      const keys = new Set([...Object.keys(a), ...Object.keys(b)]);\n      return Object.fromEntries(\n          [...keys].filter(k => a[k] !== b[k]).map(k => [k, { from: a[k], to: b[k] }])\n      );\n  }',
    bullets: [
      '🎯 pick/omit: extract or remove specific keys - cleaner than manual destructuring for many keys',
      '🧬 deepMerge: recursive merge - handles nested objects (unlike spread which is shallow)',
      '📊 Object.groupBy (ES2024): native group-by - finally built in to the language',
      '🔍 diff(a, b): find changed keys - essential for state management and debugging',
    ],
    tip: 'The pick and omit utilities are so common that libraries like Lodash have them as _.pick() and _.omit(). They\'re especially useful when working with APIs: your user object might have 20 properties but you only want to send 5 to the client (omit the sensitive ones), or you want to extract just the fields you care about from a large API response. Implementing them yourself with Object.fromEntries + filter is clean and avoids a dependency. Memorize: pick = whitelist (keep listed keys), omit = blacklist (remove listed keys).',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Exceptional - you\'ve mastered JavaScript Objects & Destructuring at full depth!\n\n✅ Object fundamentals - key-value pairs; keys are strings or Symbols; dot vs bracket notation; adding/deleting properties\n✅ ES6 syntax - property shorthand { name, age }; computed keys [expr]; method shorthand greet() {}\n✅ Prototype chain - [[Prototype]] lookup; Object.prototype as root; Object.create(); shadowing; own vs inherited\n✅ Property descriptors - value/writable/enumerable/configurable; Object.defineProperty; Object.freeze/seal/preventExtensions\n✅ Object static methods - keys/values/entries; fromEntries; assign (mutates!); hasOwn; getOwnPropertyNames\n✅ Spread and rest - { ...obj } shallow copy; order matters (last wins); immutable update pattern; rest for leftovers\n✅ Object destructuring - positional; rename { key: alias }; defaults; nested; rest; function parameters\n✅ Classes - constructor; prototype methods; extends + super(); static; syntactic sugar over prototypes\n✅ Private fields - #field: truly private; class fields; private methods; static private; #in membership check\n✅ Getters/setters - computed property access; validation; lazy initialization; uniform access principle\n✅ Prototypal vs class - factory functions; constructor+prototype; mixin pattern; composition over inheritance\n✅ "in" operator - checks own AND inherited properties; vs Object.hasOwn (own only)\n✅ Symbols - always unique; hidden from Object.keys/JSON; well-known symbols (Symbol.iterator); Symbol.for registry\n✅ Proxy and Reflect - intercept get/set/has/delete; validation proxy; reactive/observable data (Vue 3 model)\n✅ WeakMap/WeakSet/WeakRef - GC-aware collections; per-object cache; no memory leaks; not enumerable\n✅ Object patterns - structuredClone; deepMerge; pick/omit; Object.groupBy; flatten; diff',
  },
];

function CodeDisplay({ slide, selected, feedback }) {
  if (slide.type !== 'fillblank') return null;
  const parts = slide.codeParts;
  const blankColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : selected ? '#fde047' : '#94a3b8';
  const borderColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : '#eab308';

  return (
    <div style={{
      background: '#1e1a00', borderRadius: 14, padding: '1.25rem 1.5rem',
      marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace",
      fontSize: '0.88rem', lineHeight: 1.8,
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)', whiteSpace: 'pre-wrap',
    }}>
      {parts.map((part, i) => {
        if (i === parts.length - 1) {
          return <span key={i} style={{ color: '#fef9c3' }}>{part}</span>;
        }
        return (
          <span key={i}>
            <span style={{ color: '#fef9c3' }}>{part}</span>
            <span style={{
              display: 'inline-block', minWidth: 72, padding: '1px 10px',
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

export default function JSObjectsLessonPage() {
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

  const accentColor = '#eab308';
  const accentDark = '#a16207';
  const accentLight = '#fefce8';
  const accentBorder = '#fde68a';

  return (
    <div style={{ minHeight: '100vh', background: '#fffdf0', fontFamily: "'Plus Jakarta Sans',sans-serif", display: 'flex', flexDirection: 'column' }}>

      <header style={{
        background: '#fff', borderBottom: '1px solid #e5e7eb',
        padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem',
        position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <Link to="/courses/cs/javascript" style={{ color: accentDark, fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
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
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#713f12', lineHeight: 1.65 }}>{slide.tip}</p>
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
                    boxShadow: isSelected ? `0 0 0 3px rgba(234,179,8,0.2)` : '0 2px 4px rgba(0,0,0,0.06)',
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
              color: '#1a1a1a', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: `0 4px 0 #78350f, 0 6px 20px rgba(234,179,8,0.35)`,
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
              background: selected && !feedback ? `linear-gradient(135deg,${accentColor},${accentDark})` : '#e2e8f0',
              color: selected && !feedback ? '#1a1a1a' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback ? `0 4px 0 #78350f,0 6px 20px rgba(234,179,8,0.35)` : 'none',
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
              padding: '1rem 1.2rem', fontSize: '0.87rem', color: '#713f12',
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
              onClick={() => navigate('/courses/cs/javascript')}
            >
              Back to JavaScript 🎉
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
