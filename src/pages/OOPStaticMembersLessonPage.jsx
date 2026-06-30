import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Are Static Members? - Class-Level vs Instance-Level 📌',
    text: 'Every property and method you have used so far has belonged to an INSTANCE - each object gets its own copy. A static member flips that: it belongs to the CLASS ITSELF, and there is only ever ONE copy, shared by every instance (and accessible even if no instance exists at all).\n\nThe factory analogy:\n  Each car that rolls off the line has its OWN license plate, OWN mileage, OWN owner - these are instance properties.\n  The FACTORY itself tracks things like "total cars built" and "current model year" - these belong to the factory, not to any single car. That is a static member.\n\nDeclaring static members - the `static` keyword:\n  class Car {\n      static totalCars = 0;             // STATIC property - one copy, owned by Car itself\n      static manufacturer = "Acme Motors";\n\n      constructor(model) {\n          this.model = model;            // INSTANCE property - its own copy per object\n          Car.totalCars++;                // mutate the ONE shared copy\n      }\n  }\n\n  const c1 = new Car("Sedan");\n  const c2 = new Car("Truck");\n\n  console.log(Car.totalCars);            // 2 - accessed on the CLASS\n  console.log(c1.model, c2.model);       // "Sedan" "Truck" - each instance has its own\n  console.log(c1.totalCars);             // undefined - NOT visible through an instance!\n\nWhy c1.totalCars is undefined:\n  Instance property lookup walks: c1 → Car.prototype → Object.prototype.\n  Static members live on Car itself (the constructor function), which is NOT part of that chain.\n  So instances simply cannot see static members through normal property access - you must go through the class name (or this.constructor, covered later).',
    bullets: [
      '📌 Static = belongs to the CLASS, not to any instance; exactly ONE shared copy exists',
      '🏭 Factory analogy: each car has its own plate (instance); the factory tracks totalCars (static)',
      '🔑 Access static members via ClassName.member - e.g. Car.totalCars, never instance.totalCars',
      '🚫 Instances cannot see static members through normal property lookup - different storage location entirely',
    ],
    tip: 'A common beginner mistake is writing `this.totalCars++` inside the constructor, expecting it to update the shared counter. That actually creates a brand-new INSTANCE property called totalCars on that one object, completely separate from the static Car.totalCars - and the real shared counter never moves. Always write the class name explicitly (Car.totalCars++) inside instance methods when you mean to touch a static member, since `this` inside a constructor or instance method refers to the instance, not the class.',
  },
  {
    type: 'theory',
    title: 'Static Properties in Depth - One Copy, Shared Policy 🗂️',
    text: 'Static properties (often called "class variables") are perfect for data that describes the CLASS as a whole rather than any one object: shared configuration, shared counters, shared lookup tables, or a policy that should apply identically to every instance.\n\nExample - a shared interest rate that can be changed for every account at once:\n  class BankAccount {\n      static interestRate = 0.02;        // shared POLICY - same for every account\n      #balance;\n\n      constructor(initialBalance) {\n          this.#balance = initialBalance;  // instance state - unique per account\n      }\n\n      addInterest() {\n          this.#balance += this.#balance * BankAccount.interestRate;  // READ the shared rate\n          return this.#balance;\n      }\n\n      static setInterestRate(rate) {       // change the policy for ALL accounts at once\n          BankAccount.interestRate = rate;\n      }\n  }\n\n  const a = new BankAccount(1000);\n  const b = new BankAccount(5000);\n\n  BankAccount.setInterestRate(0.05);     // ONE call changes behaviour everywhere\n  a.addInterest();                        // uses 0.05\n  b.addInterest();                        // uses 0.05 too - same shared rate, no per-instance copy\n\nMemory model - instance vs static side by side:\n  INSTANCE property (#balance):     each object → its own private slot in memory\n  STATIC property (interestRate):   the class itself → exactly one slot, period\n\n  a.#balance  ──┐                      BankAccount.interestRate ── 0.05\n  b.#balance  ──┘  (two separate values)   (ONE value - read by both a and b)\n\nStatic properties can be any type - numbers, strings, arrays, objects, even Maps and Sets used as shared registries (you will see that pattern later in this lesson).',
    bullets: [
      '🗂️ Static property = shared policy/config/counter that applies to the whole class at once',
      '💰 BankAccount.interestRate: ONE value; changing it once changes behaviour for every existing account',
      '🧠 Memory model: instance fields = N separate slots; static fields = exactly 1 slot, period',
      '📦 Static properties can hold any value: numbers, strings, arrays, Maps, Sets - not just primitives',
    ],
    tip: 'Because there is only one copy, static properties are a double-edged sword: they make "change this for everyone at once" trivial (great for shared configuration), but they also mean every instance is coupled to that single shared value (dangerous if instances secretly expect independent behaviour). Before reaching for a static property, ask: "should EVERY instance, present and future, be forced to share this exact value?" If even one instance might reasonably need a different value, it belongs on the instance instead.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword, placed before a property or method inside a class body, makes that member belong to the class itself rather than to individual instances - there is exactly one shared copy, accessed through the class name.',
    codeParts: ['// The __________ keyword creates class-level (not instance-level) members:\n\nclass Car {\n    ', ' totalCars = 0;                 // class variable - one shared copy\n    ', ' manufacturer = "Acme Motors";  // another shared, class-level value\n\n    constructor(model) {\n        this.model = model;            // instance property - its own copy per object\n        Car.totalCars++;                // mutate the shared class variable\n    }\n\n    ', ' resetCount() {                 // class-level method - operates on shared state\n        Car.totalCars = 0;\n    }\n}\n\nconst c1 = new Car("Sedan");\nconst c2 = new Car("Truck");\nconsole.log(Car.totalCars);            // 2 - read from the CLASS, not an instance\nconsole.log(c1.totalCars);             // undefined - instances cannot see static members\nCar.resetCount();\nconsole.log(Car.totalCars);            // 0'],
    answer: 'static',
    tiles: ['static', 'const', 'this', 'class'],
  },
  {
    type: 'theory',
    title: 'Static Methods - Utility Functions That Belong to the Class 🧰',
    text: 'A static method is a function attached to the class itself, called as ClassName.method() instead of instance.method(). Static methods are ideal for behaviour that does not depend on any one instance\'s data - pure utilities, validation helpers, and factory functions.\n\nDeclaring and calling static methods:\n  class Temperature {\n      #celsius;\n\n      constructor(celsius) {\n          if (!Temperature.isValid(celsius)) throw new RangeError("Below absolute zero");\n          this.#celsius = celsius;\n      }\n\n      static isValid(celsius) {            // does NOT need any particular instance\n          return celsius >= -273.15;\n      }\n\n      static fromFahrenheit(f) {           // a FACTORY - also static\n          return new Temperature((f - 32) * 5 / 9);\n      }\n\n      get celsius() { return this.#celsius; }\n  }\n\n  Temperature.isValid(-300);               // false - called on the CLASS\n  const t = Temperature.fromFahrenheit(98.6);\n  t.celsius;                                // 37 (approximately)\n  t.isValid(20);                            // ❌ TypeError: t.isValid is not a function\n\nWhy t.isValid(20) fails:\n  Exactly like static properties, static METHODS live on the constructor function, not on the\n  prototype that instances inherit from. There is no bridge between an instance and the class\'s\n  own static methods - you must call them through the class name.\n\nBuilt-ins you already use are static methods:\n  Array.isArray([1,2,3])     // not [1,2,3].isArray()\n  Array.from("abc")\n  Object.keys(obj)\n  Number.parseFloat("3.14")\n  Math.max(1, 9, 4)\n  Promise.all([p1, p2, p3])\n  JSON.stringify(obj)\n  Every one of these is called on the "class" (Array, Object, Number, Math, Promise, JSON),\n  never on an instance - that is the static method pattern, used constantly in everyday JS.',
    bullets: [
      '🧰 Static method = function on the class, called as ClassName.method(), not instance.method()',
      '✅ Use case: validation, utilities, and factories that don\'t need any one instance\'s state',
      '🚫 t.isValid(20) throws TypeError - static methods are invisible to instances, same as static properties',
      '🌍 Array.isArray, Object.keys, Math.max, Promise.all, JSON.stringify - all static methods you use daily',
    ],
    tip: 'A useful mental test for "should this be a static method?": try to write the method body without ever typing `this.someInstanceField`. If you genuinely never need an instance\'s private state, it is a strong candidate for static - it documents, at the call site, that the operation does not depend on (or mutate) any particular object\'s data. Validation helpers (isValid), parsers, and factories (fromX) are the three most common static method shapes you will write in real code.',
  },
  {
    type: 'theory',
    title: '`this` Inside Static Methods - Referring to the Class Itself 🪞',
    text: 'Inside an instance method, `this` refers to the instance. Inside a STATIC method, `this` refers to the CLASS the method was called on - which is not always the class where the method was originally written, because static methods are inherited too (more on that soon).\n\nWhy this matters - polymorphic factory methods:\n  class Shape {\n      static create(...args) {\n          return new this(...args);   // `this` = whichever class .create() was called on\n      }\n  }\n\n  class Circle extends Shape {\n      constructor(radius) { super(); this.radius = radius; }\n  }\n\n  class Square extends Shape {\n      constructor(side) { super(); this.side = side; }\n  }\n\n  const c = Circle.create(5);\n  const s = Square.create(10);\n\n  c instanceof Circle;     // true  - `this` was Circle when .create() ran\n  s instanceof Square;     // true  - `this` was Square when .create() ran\n\nWhat would break with a hardcoded class name instead:\n  static create(...args) {\n      return new Shape(...args);   // ❌ ALWAYS creates a Shape, even when called as Circle.create()\n  }\n  // Circle.create(5) would wrongly return a plain Shape, not a Circle - polymorphism lost!\n\nThe key rule:\n  `this` in a static method = the class on the LEFT of the dot at the call site.\n  Circle.create()  → this === Circle\n  Square.create()  → this === Square\n  Shape.create()   → this === Shape\n  Exactly one function body, three different behaviours - because `this` is determined by HOW\n  the method is called, not by where it was written.',
    bullets: [
      '🪞 this inside a static method = the class it was called ON (left of the dot), not where it was defined',
      '🏭 new this(...args) inside a static factory keeps subclasses creating instances of THEMSELVES',
      '🚫 Hardcoding new Shape(...) instead of new this(...) silently breaks subclass factories',
      '🔀 Same method body, different this each call: Circle.create() → Circle; Square.create() → Square',
    ],
    tip: 'This is exactly the same "this is determined by the call site, not the definition site" rule that applies to instance methods - static methods just apply it to the class instead of an object. It is why nearly every well-designed base class in JavaScript that offers a static factory (Array.of, Promise.resolve-style helpers in custom code, ORMs\' Model.create()) is careful to write `new this(...)` rather than hardcoding the base class name - it is what makes the factory pattern correctly inheritable.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Inside a static method, __________ refers to the class on which the method was actually called - not necessarily the class where the method was written. Writing `new __________(...)` inside a static factory keeps subclasses producing instances of themselves.',
    codeParts: ['// Inside a static method, __________ is the class it was called ON:\n\nclass Shape {\n    static create(...args) {\n        return new ', '(...args);   // whichever class .create() was called on\n    }\n}\n\nclass Circle extends Shape {\n    constructor(radius) { super(); this.radius = radius; }\n}\nclass Square extends Shape {\n    constructor(side) { super(); this.side = side; }\n}\n\nconst c = Circle.create(5);\nconst s = Square.create(10);\n\nconsole.log(c instanceof Circle);   // true  - ', ' was Circle when .create() ran\nconsole.log(s instanceof Square);   // true  - ', ' was Square when .create() ran\n\n// If create() had hardcoded "new Shape(...args)" instead of "new ', '(...args)",\n// BOTH calls above would wrongly return plain Shape instances - polymorphism lost.'],
    answer: 'this',
    tiles: ['this', 'self', 'super', 'class'],
  },
  {
    type: 'theory',
    title: 'Private Static Fields and Methods - Encapsulating Shared State 🔐',
    text: 'Static members can be private too - prefix the name with `#`, exactly like private instance fields. A private static field is shared by the whole class, but can only be read or written from CODE INSIDE THAT CLASS BODY, never from outside.\n\nAn ID generator built on a private static counter:\n  class User {\n      static #nextId = 1;              // PRIVATE shared counter - untouchable from outside\n      #id;\n      #name;\n\n      constructor(name) {\n          this.#id = User.#nextId++;    // read AND increment the shared private counter\n          this.#name = name;\n      }\n\n      get id() { return this.#id; }\n\n      static get count() {              // PUBLIC read-only window onto the private counter\n          return User.#nextId - 1;\n      }\n\n      static #isTaken(id) {             // PRIVATE static helper - internal use only\n          return id < User.#nextId;\n      }\n  }\n\n  const u1 = new User("Ada");\n  const u2 = new User("Linus");\n\n  console.log(u1.id, u2.id);           // 1 2\n  console.log(User.count);              // 2 - read through the PUBLIC static getter\n  User.#nextId = 9999;                  // ❌ SyntaxError outside the class body - fully private\n  User.#isTaken(1);                     // ❌ SyntaxError outside the class body - fully private\n\nWhy this matters:\n  Without the `#`, anyone could write `User.nextId = -1` and corrupt every future ID.\n  With `#nextId` private, the ONLY way to change it is through code you wrote yourself inside\n  the class (the constructor\'s increment) - true encapsulation, applied at the class level.',
    bullets: [
      '🔐 static #field - a private class variable; readable/writable ONLY from inside the class body',
      '🆔 ID generator pattern: static #nextId++ inside the constructor - guarantees unique, untamperable IDs',
      '🪟 Expose a controlled public view with a static getter (static get count()) instead of the raw private field',
      '🚫 static #helper() - private static methods exist purely for internal use, invisible to all outside callers',
    ],
    tip: 'Private static state is one of the cleanest ways to implement "module-level" behaviour without an actual JS module - every instance of the class can trigger a side effect on the shared private counter, but nothing outside the class can read it directly, set it directly, or skip the increment logic. This is strictly safer than a plain (non-private) static property, where any code anywhere - including a typo like `User.nextid = 1` silently creating an unrelated public property - could never corrupt your invariant, because the `#` makes that mistake a SyntaxError instead of a silent bug.',
  },
  {
    type: 'theory',
    title: 'Static Initialization Blocks - Complex One-Time Setup (ES2022) 🧱',
    text: 'A static block - `static { ... }` - runs exactly once, the moment the class itself is defined (not when an instance is created). Use it when setting up static state needs more than a single expression: try/catch, loops, conditionals, or coordinating several private static fields together.\n\nWhy a plain field initializer is not always enough:\n  class Config {\n      static #settings = JSON.parse(loadConfigFile());   // ❌ no way to catch a parse failure here\n  }\n\nThe same logic, correctly handled with a static block:\n  class Config {\n      static #settings;\n\n      static {\n          // Arbitrary imperative code - impossible in a single field initializer:\n          try {\n              this.#settings = JSON.parse(loadConfigFile());\n          } catch {\n              this.#settings = { debug: false, retries: 3 };   // safe fallback defaults\n          }\n      }\n\n      static get(key) { return this.#settings[key]; }\n  }\n\n  Config.get("retries");   // works whether the config file loaded or not\n\nA real-world pattern - Web Components registering themselves:\n  class StarRating extends HTMLElement {\n      static tag = "star-rating";\n      static {\n          customElements.define(this.tag, this);   // register once, when the class is defined\n      }\n  }\n\nKey rules for static blocks:\n  • `this` inside a static block refers to the class itself (same rule as static methods)\n  • Multiple static blocks are allowed; they run in the order they appear in the source\n  • A static block CAN see and set the class\'s own private static fields (#settings above)\n  • It runs once, ever, no matter how many instances you later create',
    bullets: [
      '🧱 static { } - runs once, when the class is defined; not per-instance, not on demand',
      '🛡️ Use it for setup that needs try/catch, loops, or multiple coordinated private fields',
      '🤖 this inside a static block = the class itself, same as inside a static method',
      '🔗 Real pattern: a Web Component registering itself via customElements.define(this.tag, this)',
    ],
    tip: 'Static blocks were added in ES2022 specifically to close a gap: before them, anything more complex than a simple expression had to be hacked together with an IIFE assigned to a static field, e.g. `static settings = (() => { try {...} catch {...} })();` - functionally similar, but noticeably less readable and unable to coordinate multiple private fields cleanly in one place. If you ever see that IIFE pattern in older code, a static block is almost always a direct, cleaner replacement.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The same __________ keyword, followed by a block instead of a property or method name, defines a static initialization block - code that runs exactly once, when the class itself is defined, and can set up private static fields using arbitrary logic like try/catch or loops.',
    codeParts: ['// A __________ block runs ONCE, when the class is defined - not per instance:\n\nclass Config {\n    static #settings;\n\n    ', ' {\n        // Arbitrary imperative setup - impossible in a single field initializer:\n        try {\n            this.#settings = JSON.parse(loadConfigFile());\n        } catch {\n            this.#settings = { debug: false, retries: 3 };   // fallback defaults\n        }\n    }\n\n    ', ' get(key) {\n        return this.#settings[key];\n    }\n}\n\nconsole.log(Config.get("retries"));   // works whether the file loaded or not\n// The block above ran exactly once - creating ten Config instances would NOT re-run it.'],
    answer: 'static',
    tiles: ['static', 'init', 'const', 'block'],
  },
  {
    type: 'theory',
    title: 'Static Members and Inheritance - A Subtle Gotcha 🧬',
    text: 'When a class extends another class, it inherits ALL of the parent\'s static members automatically - both static methods and static properties. A subclass can also override an inherited static method, and call the parent\'s version explicitly with `super.method()`.\n\nOverriding a static method, and calling the parent version:\n  class Animal {\n      static describe() { return "A living organism"; }\n  }\n\n  class Dog extends Animal {\n      static describe() {\n          return super.describe() + " and a loyal companion";   // calls Animal.describe()\n      }\n  }\n\n  Animal.describe();   // "A living organism"\n  Dog.describe();      // "A living organism and a loyal companion"\n\nStatic properties ARE inherited too - but watch this carefully:\n  class Vehicle {\n      static count = 0;\n  }\n  class Car extends Vehicle { }   // Car does NOT redeclare count\n\n  console.log(Car.count);     // 0 - READ falls through the prototype chain to Vehicle.count\n  Car.count++;                  // equivalent to: Car.count = Car.count + 1\n  console.log(Car.count);     // 1 - but this WRITE created a brand-new OWN property on Car!\n  console.log(Vehicle.count); // 0 - completely unaffected - the two are now SEPARATE values\n\nWhy this happens:\n  Reading a property walks the prototype chain (Car → Vehicle) until it finds one.\n  Writing a property does NOT walk the chain - it creates a new property directly on the\n  object you assigned to (Car), shadowing the parent\'s value from then on.\n  This is the exact same read-vs-write rule that governs every object\'s prototype chain in\n  JavaScript - classes are not a special case, even though the syntax looks different.',
    bullets: [
      '🧬 Subclasses inherit ALL static methods AND static properties from their parent automatically',
      '🔁 super.describe() inside a static method calls the PARENT class\'s static version - same idea as instance methods',
      '⚠️ Gotcha: Car.count++ creates Car\'s own count property - it does NOT mutate the shared Vehicle.count',
      '📖 Rule: static property READS walk the prototype chain; static property WRITES create an own property',
    ],
    tip: 'This read/write asymmetry is one of the most common sources of confusing bugs with static counters in subclassed hierarchies. If you actually want Car instances to increment a counter that Vehicle (and every other subclass) shares, increment `Vehicle.count++` explicitly by name inside the constructor, rather than relying on an unqualified `Car.count++` or `this.constructor.count++` - the latter silently forks a separate counter the first time any subclass increments it.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Inside a static method, calling __________.methodName() invokes the PARENT class\'s static version of that method - the exact same mechanism used to call a parent\'s instance method, just applied at the class level.',
    codeParts: ['// __________ inside a static method calls the PARENT class\'s static version:\n\nclass Animal {\n    static describe() {\n        return "A living organism";\n    }\n}\n\nclass Dog extends Animal {\n    static describe() {\n        return ', '.describe() + " and a loyal companion";   // call Animal\'s version\n    }\n}\n\nconsole.log(Animal.describe());   // "A living organism"\nconsole.log(Dog.describe());      // "A living organism and a loyal companion"\n\n// Without "', '.describe()", Dog would have to repeat Animal\'s string manually,\n// duplicating logic that already lives in the parent class.'],
    answer: 'super',
    tiles: ['super', 'this', 'parent', 'Animal'],
  },
  {
    type: 'theory',
    title: 'Common Patterns: Singleton, Factories, and Registries 🏭',
    text: 'Static members unlock several extremely common design patterns. Three of the most useful: the Singleton (exactly one instance, ever), named static factories (clearer than overloading the constructor), and class-level registries (tracking every instance or every subclass).\n\nPattern 1 - Singleton (force exactly one instance to ever exist):\n  class Database {\n      static #instance;\n      constructor() {\n          if (Database.#instance) throw new Error("Use Database.getInstance() instead of new");\n      }\n      static getInstance() {\n          if (!Database.#instance) Database.#instance = new Database();\n          return Database.#instance;\n      }\n  }\n  const db1 = Database.getInstance();\n  const db2 = Database.getInstance();\n  db1 === db2;   // true - always the exact same object\n\nPattern 2 - named static factories (clearer than a constructor with many flags):\n  class Color {\n      constructor(r, g, b) { this.r = r; this.g = g; this.b = b; }\n      static fromHex(hex) {\n          const n = parseInt(hex.replace("#", ""), 16);\n          return new Color((n >> 16) & 255, (n >> 8) & 255, n & 255);\n      }\n      static fromRGB(r, g, b) { return new Color(r, g, b); }\n      static black() { return new Color(0, 0, 0); }\n  }\n  Color.fromHex("#ff8800");   // self-documenting - no guessing what the constructor args mean\n\nPattern 3 - class-level registry (every instance tracks itself):\n  class Widget {\n      static #all = new Set();         // shared registry - one Set for the whole class\n      constructor(name) {\n          this.name = name;\n          Widget.#all.add(this);         // register this instance\n      }\n      destroy() { Widget.#all.delete(this); }   // unregister\n      static getAll() { return [...Widget.#all]; }\n  }\n  new Widget("A"); new Widget("B");\n  Widget.getAll().length;   // 2 - the class itself can list every live instance',
    bullets: [
      '🔒 Singleton: a private static #instance + a static getInstance() guarantees exactly one object ever exists',
      '🏭 Named factories (fromHex, fromRGB, black) are far more readable than constructor argument guessing',
      '📋 Registry pattern: static #all = new Set() - the class can enumerate every instance currently alive',
      '🧩 All three patterns rely on the SAME core idea: private static state, exposed through public static methods',
    ],
    tip: 'Be cautious with the Singleton pattern specifically - it is one of the most overused patterns in software design. A true singleton makes the class effectively a piece of global mutable state, which makes testing harder (you cannot easily swap in a fake Database for a unit test, since getInstance() always returns the real shared one unless you add extra escape hatches). Reach for Singleton only when "exactly one of these, globally, for the whole running program" is a genuine requirement (a hardware connection, a single source of truth for app-wide config) - not just as a convenient way to avoid passing an object around.',
  },
  {
    type: 'theory',
    title: 'Static Constants and All-Static Utility Classes 📐',
    text: 'Static properties are also the natural home for class-level CONSTANTS - values that describe the class\'s rules or limits and should never change at runtime. By convention, constants are named in ALL_CAPS with underscores, signalling "do not reassign this."\n\nStatic constants:\n  class Game {\n      static MAX_PLAYERS = 4;\n      static BOARD_SIZE = 8;\n      static DIFFICULTY_LEVELS = ["easy", "normal", "hard", "nightmare"];\n\n      constructor(playerCount) {\n          if (playerCount > Game.MAX_PLAYERS) {\n              throw new RangeError(`Cannot exceed ${Game.MAX_PLAYERS} players`);\n          }\n          this.playerCount = playerCount;\n      }\n  }\n  new Game(6);   // ❌ RangeError: Cannot exceed 4 players - the constant guards every new Game\n\nAll-static "utility" classes - when EVERY member is static:\n  class MathUtils {\n      static PI = 3.14159;\n      static square(x) { return x * x; }\n      static cube(x)   { return x ** 3; }\n      static clamp(x, min, max) { return Math.min(Math.max(x, min), max); }\n  }\n  MathUtils.square(5);          // 25 - never need to write `new MathUtils()`\n  MathUtils.clamp(150, 0, 100); // 100\n\nUtility class vs plain exported functions - the real tradeoff:\n  // Option A - all-static class:                  // Option B - plain module functions:\n  class StringUtils {                               export function capitalize(s) { ... }\n      static capitalize(s) { ... }                   export function truncate(s, n) { ... }\n      static truncate(s, n) { ... }                  export function slugify(s) { ... }\n  }\n  Both are equally valid in modern JavaScript. A static utility class groups related helpers\n  under one importable name and reads naturally if the codebase is already class-heavy; plain\n  exported functions are slightly more idiomatic in pure ES module codebases and tree-shake a\n  little more easily, since unused functions can be dropped individually.',
    bullets: [
      '📐 Static constants: ALL_CAPS naming convention signals "this should never be reassigned"',
      '🛡️ Game.MAX_PLAYERS guards every constructor call - one constant, enforced everywhere it is used',
      '🧰 All-static "utility" class: every member is static; you never call `new` on it at all',
      '⚖️ Static utility class vs exported functions: both valid - pick whichever fits the codebase\'s existing style',
    ],
    tip: 'JavaScript has no true `const`-like enforcement for class fields - `static MAX_PLAYERS = 4` can technically still be reassigned with `Game.MAX_PLAYERS = 999` from anywhere, since plain static fields are ordinary mutable properties. If you need a constant that genuinely cannot be changed, combine the ALL_CAPS convention with `Object.freeze` on the class, or simply trust the naming convention as a strong social contract - in practice, ALL_CAPS naming alone is usually sufficient discipline for a team, and is exactly how most real-world JavaScript codebases handle this.',
  },
  {
    type: 'theory',
    title: 'Static Members in the Wild - You Already Use Them Daily 🌍',
    text: 'Once you know what to look for, static members are everywhere in the JavaScript you already write. Recognizing them sharpens your instinct for when to reach for `static` in your own classes.\n\nBuilt-in static properties (constants on the "class"):\n  Number.MAX_SAFE_INTEGER     // 9007199254740991\n  Number.EPSILON               // smallest representable difference\n  Math.PI, Math.E              // mathematical constants\n  Array.prototype is NOT static - but Array.prototype itself lives on the Array function\n\nBuilt-in static methods (utilities and factories on the "class"):\n  Array.isArray(value)         // utility - doesn\'t need an instance\n  Array.from(iterable)         // factory - produces a new Array\n  Array.of(1, 2, 3)             // another factory\n  Object.keys(obj), Object.entries(obj), Object.freeze(obj)\n  Number.parseFloat("3.14"), Number.isInteger(5)\n  Promise.all([...]), Promise.race([...]), Promise.resolve(value)\n  JSON.parse(text), JSON.stringify(value)\n  Date.now()                   // current timestamp - no Date instance needed\n  Symbol.for("key")             // global symbol registry lookup\n\nWhy these are static and not instance methods:\n  Array.isArray(value) must work on a plain VALUE that might not even be an array yet - there is\n  no instance to call it on. Promise.all(...) combines MULTIPLE promises into one - it does not\n  belong to any single Promise instance. Date.now() needs no Date object at all. In every case,\n  the operation is about the TYPE in general, not about one specific object\'s data - exactly the\n  static method test from earlier in this lesson.\n\nA modern real-world pattern - a Web Component registering its own tag name:\n  class StarRating extends HTMLElement {\n      static tag = "star-rating";\n      static observedAttributes = ["value", "max"];   // static config the browser reads\n      static { customElements.define(this.tag, this); }   // static block - registers once\n  }',
    bullets: [
      '🌍 Math.PI, Number.MAX_SAFE_INTEGER - static properties (constants) you already rely on',
      '🧰 Array.isArray, Object.keys, Promise.all, JSON.stringify, Date.now - all static methods, called on the "class"',
      '🤔 The static test: does this operation belong to the TYPE in general, or to one specific object\'s data?',
      '🧩 Modern pattern: Web Components use static fields + a static block to self-register their tag name',
    ],
    tip: 'Every built-in static method above predates the `class` keyword itself (classes only arrived in ES2015) - Array.isArray and Math.max were implemented as plain properties on the Array and Math constructor functions long before `static` syntax existed. That history is exactly why static class members feel so natural once you learn them: you are not learning a new concept, you are learning the modern, readable syntax for a pattern JavaScript has used since its earliest versions.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Excellent - you\'ve mastered Static Members and Class Variables at full depth!\n\n✅ What are static members - belong to the CLASS itself, not instances; exactly ONE shared copy; factory analogy: each car has its own plate (instance), the factory tracks totalCars (static); accessed via ClassName.member, never instance.member\n✅ Static properties - shared policy/config/counter for the whole class; BankAccount.interestRate changed once affects every account; memory model: N instance slots vs exactly 1 static slot\n✅ static keyword - declares class-level properties AND methods; Car.totalCars / Car.resetCount(); instances cannot see static members through normal property lookup (different storage location)\n✅ Static methods - utility/validation/factory functions called as ClassName.method(); Temperature.isValid(), Temperature.fromFahrenheit(); t.isValid() throws TypeError - invisible to instances\n✅ Built-in statics - Array.isArray, Array.from, Object.keys, Math.max, Promise.all, JSON.stringify all called on the type itself, never an instance - the same mechanism you just learned\n✅ this in static methods - refers to the class it was called ON (left of the dot), not where written; new this(...args) keeps factory methods polymorphic across subclasses; Circle.create() → this is Circle\n✅ Private static fields/methods - static #nextId, static #helper(); only code inside the class body can read/write them; ID generator pattern guarantees untamperable unique IDs; expose a safe public view with a static getter\n✅ Static initialization blocks (ES2022) - static { } runs once, when the class is defined; handles try/catch, loops, multi-field setup that a single field initializer cannot express; real pattern: customElements.define(this.tag, this)\n✅ Static members and inheritance - subclasses inherit ALL static methods and properties automatically; super.describe() calls the parent\'s static version; gotcha: Car.count++ creates Car\'s OWN property, it does not mutate the shared Vehicle.count (reads walk the chain, writes create an own property)\n✅ super in static methods - same mechanism as instance methods, applied at the class level; calls the parent class\'s static version of the method being overridden\n✅ Singleton pattern - private static #instance + static getInstance() guarantees exactly one object ever exists; db1 === db2 always true; use sparingly - it is global mutable state\n✅ Named static factories - Color.fromHex(), Color.fromRGB(), Color.black() read far more clearly than constructor argument guessing\n✅ Registry pattern - static #all = new Set() lets the class enumerate every currently-live instance; constructor registers, a method can unregister\n✅ Static constants - ALL_CAPS naming convention (Game.MAX_PLAYERS); guards logic everywhere it is referenced; not truly immutable in JS - convention plus optional Object.freeze\n✅ All-static utility classes - every member static, never call new; valid alternative to plain exported module functions - pick whichever fits the codebase\'s style\n✅ Static members in the wild - Math.PI, Number.MAX_SAFE_INTEGER, Date.now, Symbol.for; the static test: does this belong to the TYPE in general, or to one specific object\'s data?',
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
              display: 'inline-block', minWidth: 88, padding: '1px 10px',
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

export default function OOPStaticMembersLessonPage() {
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
