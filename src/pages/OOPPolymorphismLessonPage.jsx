import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is Polymorphism? - Many Forms, One Interface 🎭',
    text: 'Polymorphism (from Greek: poly = many, morphe = form) is the ability of different objects to respond to the same message (method call) in their own way. One interface - many implementations. Code that calls .area() on a Shape doesn\'t need to know if it\'s a Circle or a Rectangle; it just calls .area() and gets the right result.\n\nThe fundamental idea:\n  // ONE interface - many forms:\n  shapes.forEach(shape => console.log(shape.area()));\n  //                              ↑ same call\n  //  Circle returns: Math.PI * r²\n  //  Rectangle returns: width * height\n  //  Triangle returns: 0.5 * base * height\n  //  Hexagon returns: (3√3/2) * side²\n  // Each responds correctly - the CALLER doesn\'t know or care which type it is.\n\nWithout polymorphism - the caller must know every type:\n  function printArea(shape) {\n      if (shape.type === "circle")    console.log(Math.PI * shape.r ** 2);\n      else if (shape.type === "rect") console.log(shape.w * shape.h);\n      else if (shape.type === "tri")  console.log(0.5 * shape.b * shape.h);\n      // Add new shape? → MUST modify printArea → fragile, coupled\n  }\n\nWith polymorphism - the caller is shielded from types:\n  function printArea(shape) {\n      console.log(shape.area());  // just ask the shape - it knows its own area\n      // Add new shape? → just define a new class with area() → printArea unchanged\n  }\n\nThe "many forms" in one line:\n  class Circle    { area() { return Math.PI * this.r ** 2; } }\n  class Rectangle { area() { return this.w * this.h; } }\n  class Triangle  { area() { return 0.5 * this.b * this.h; } }\n  class Hexagon   { area() { return (3 * Math.sqrt(3) / 2) * this.s ** 2; } }\n\n  const shapes = [new Circle(5), new Rectangle(4, 6), new Triangle(3, 8), new Hexagon(2)];\n  shapes.forEach(s => console.log(s.area().toFixed(2)));\n  // 78.54 - from Circle\n  // 24.00 - from Rectangle\n  // 12.00 - from Triangle\n  // 10.39 - from Hexagon\n  // same .area() call → 4 different computations\n\nWhy polymorphism matters:\n  • Callers don\'t depend on concrete types - they depend on behavior\n  • New types can be added WITHOUT modifying existing code\n  • Code is shorter, cleaner, and far easier to extend',
    bullets: [
      '🎭 Definition: one method name → many implementations; caller uses same interface for all types',
      '🔑 The key: the TYPE of the object at runtime determines WHICH implementation runs',
      '🚫 Without it: if/else or switch chains - every new type requires modifying existing code',
      '✅ With it: caller code is stable and extensible - add new types without touching caller logic',
    ],
    tip: 'The word "interface" here doesn\'t mean a TypeScript interface keyword - it means the set of methods an object responds to. Polymorphism is the principle that you can write code against this interface (shape.area()) and it works correctly for ANY object that implements it, regardless of that object\'s concrete type. This is one of the most powerful ideas in programming: it lets you write code that\'s open for extension (add new shapes) but closed for modification (never touch the forEach loop). You\'ll encounter this principle formally as the "Open/Closed Principle" - one of the SOLID principles - which polymorphism is the primary enabler of.',
  },
  {
    type: 'theory',
    title: 'Four Types of Polymorphism - The Full Landscape 🗺️',
    text: 'Polymorphism is not one thing - it\'s a family of related concepts. JavaScript supports all four major types, though some are more idiomatic than others.\n\nType 1 - SUBTYPE POLYMORPHISM (the OOP classic):\n  // Different class instances respond to the same method call:\n  class Animal { makeSound() { return "..."; } }\n  class Dog extends Animal { makeSound() { return "Woof!"; } }\n  class Cat extends Animal { makeSound() { return "Meow!"; } }\n  class Duck extends Animal { makeSound() { return "Quack!"; } }\n\n  const animals = [new Dog(), new Cat(), new Duck()];\n  animals.forEach(a => console.log(a.makeSound()));\n  // "Woof!", "Meow!", "Quack!" - same call, different results\n  // Requires: inheritance hierarchy (extends)\n\nType 2 - DUCK TYPING (JavaScript\'s natural style):\n  // No inheritance needed - just have the right method:\n  class Robot   { makeSound() { return "Beep boop!"; } }  // no Animal extension!\n  class Alien   { makeSound() { return "Zzzrk!"; } }      // totally unrelated!\n  class Human   { makeSound() { return "Hello!"; } }\n\n  const beings = [new Robot(), new Alien(), new Human()];\n  beings.forEach(b => console.log(b.makeSound()));\n  // Works perfectly - JavaScript only cares that makeSound() exists and is callable\n  // "If it quacks like a duck, it is a duck"\n\nType 3 - AD-HOC POLYMORPHISM (function overloading simulation):\n  // One function name, different behaviour based on argument types/count:\n  function add(a, b) {\n      if (typeof a === "string" && typeof b === "string") return a + b;   // string concat\n      if (typeof a === "number" && typeof b === "number") return a + b;   // numeric add\n      if (Array.isArray(a) && Array.isArray(b)) return [...a, ...b];      // array merge\n      throw new TypeError(`Cannot add ${typeof a} and ${typeof b}`);\n  }\n  add(1, 2);             // 3\n  add("hello ", "world"); // "hello world"\n  add([1,2], [3,4]);     // [1,2,3,4]\n\nType 4 - PARAMETRIC POLYMORPHISM (generics):\n  // Same code works for ANY type - Array is the best JS example:\n  const numArr  = [1, 2, 3];\n  const strArr  = ["a", "b", "c"];\n  const boolArr = [true, false, true];\n\n  numArr.map(x => x * 2);    // [2, 4, 6]\n  strArr.map(s => s + "!")   // ["a!","b!","c!"]\n  boolArr.map(b => !b);       // [false, true, false]\n  // Array.map is ONE implementation that works for ANY element type T\n  // This is parametric polymorphism - TypeScript spells it Array<T>',
    bullets: [
      '① Subtype: class Dog extends Animal - hierarchy enables same-method, different-implementation',
      '② Duck typing: no hierarchy needed - just have the right method (JavaScript\'s default approach)',
      '③ Ad-hoc: one function, dispatch on argument types - simulate overloading with typeof/Array.isArray',
      '④ Parametric: same logic for ANY type - Array.map<T>, Array.filter<T> work regardless of element type',
    ],
    tip: 'JavaScript is unique among mainstream OOP languages in making duck typing its PRIMARY polymorphism mechanism, not a secondary feature. In Java/C#, you must formally declare that a class implements an interface to use it polymorphically. In JavaScript, any object with the right methods just works - no declaration required. This is extraordinarily flexible but requires discipline: there\'s no compiler checking that your Robot actually has makeSound(). TypeScript adds optional compile-time interface checking on top of JavaScript\'s duck typing, giving you the best of both worlds: duck typing flexibility with compile-time safety.',
  },
  {
    type: 'theory',
    title: 'Subtype Polymorphism - The Classic OOP Shape 🔷',
    text: 'Subtype polymorphism is the form you most commonly see in OOP textbooks and design patterns. A parent class defines the interface; each subclass provides its own implementation. Code that works with the parent type automatically works with all child types.\n\nA complete worked example - payment processing:\n  class PaymentMethod {\n      #owner;\n      #currency;\n\n      constructor(owner, currency = "USD") {\n          if (new.target === PaymentMethod)\n              throw new TypeError("PaymentMethod is abstract");\n          this.#owner    = owner;\n          this.#currency = currency;\n      }\n\n      get owner()    { return this.#owner; }\n      get currency() { return this.#currency; }\n\n      // ABSTRACT - each payment type implements differently:\n      processPayment(amount) { throw new Error(`${this.constructor.name} must implement processPayment`); }\n      refund(amount, txId)   { throw new Error(`${this.constructor.name} must implement refund`); }\n      get displayName()      { throw new Error(`${this.constructor.name} must implement displayName`); }\n\n      // CONCRETE - same for all payment methods:\n      formatAmount(amount) {\n          return new Intl.NumberFormat("en-US", { style: "currency", currency: this.#currency }).format(amount);\n      }\n  }\n\n  class CreditCard extends PaymentMethod {\n      #last4; #network;\n      constructor(owner, last4, network) {\n          super(owner);\n          this.#last4 = last4; this.#network = network;\n      }\n      processPayment(amount) {\n          return { ok: true, method: "card", amount, network: this.#network,\n                   msg: `Charged ${this.formatAmount(amount)} to ${this.#network} ****${this.#last4}` };\n      }\n      refund(amount, txId) {\n          return { ok: true, method: "card", msg: `Refunded ${this.formatAmount(amount)} to ****${this.#last4}` };\n      }\n      get displayName() { return `${this.#network} ****${this.#last4}`; }\n  }\n\n  class PayPal extends PaymentMethod {\n      #email;\n      constructor(owner, email) { super(owner); this.#email = email; }\n      processPayment(amount) {\n          return { ok: true, method: "paypal", amount,\n                   msg: `PayPal: sent ${this.formatAmount(amount)} from ${this.#email}` };\n      }\n      refund(amount, txId) {\n          return { ok: true, method: "paypal", msg: `PayPal refund of ${this.formatAmount(amount)} to ${this.#email}` };\n      }\n      get displayName() { return `PayPal (${this.#email})`; }\n  }\n\n  class CryptoWallet extends PaymentMethod {\n      #address; #coin;\n      constructor(owner, address, coin) { super(owner, coin); this.#address = address; this.#coin = coin; }\n      processPayment(amount) {\n          return { ok: true, method: "crypto", amount,\n                   msg: `Sent ${amount} ${this.#coin} to ${this.#address.slice(0,8)}...` };\n      }\n      refund(amount, txId) {\n          return { ok: true, method: "crypto", msg: `Crypto refund: TX ${txId}` };\n      }\n      get displayName() { return `${this.#coin} wallet ${this.#address.slice(0,8)}...`; }\n  }\n\n  // POLYMORPHIC checkout - works for ANY PaymentMethod:\n  function checkout(cart, paymentMethod) {\n      const total = cart.reduce((s, i) => s + i.price, 0);\n      const result = paymentMethod.processPayment(total);  // ← polymorphic call\n      console.log(`[${paymentMethod.displayName}] ${result.msg}`);\n      return result;\n  }\n\n  const cc  = new CreditCard("Alice", "4242", "Visa");\n  const pp  = new PayPal("Bob",   "bob@example.com");\n  const btc = new CryptoWallet("Carol", "0x1a2b3c4d", "BTC");\n  const cart = [{ price: 29.99 }, { price: 15.00 }];\n\n  checkout(cart, cc);   // [Visa ****4242] Charged $44.99 to Visa ****4242\n  checkout(cart, pp);   // [PayPal (bob@...)] PayPal: sent $44.99 from bob@example.com\n  checkout(cart, btc);  // [BTC wallet 0x1a2b3c...] Sent 44.99 BTC to 0x1a2b3c...',
    bullets: [
      '📋 Abstract parent: defines interface (processPayment, refund, displayName) + concrete helpers',
      '🎭 Each subclass: completely different implementation of the same method names',
      '🔑 Polymorphic caller: checkout() takes PaymentMethod - works for ALL subtypes, past and future',
      '🆕 Extensibility: add CryptoCurrency class? checkout() works immediately - zero changes needed',
    ],
    tip: 'The checkout() function is the perfect example of polymorphism\'s power: it was written once and will work forever, regardless of how many payment methods are added to the system later. When the business team says "add Apple Pay support," you create a new ApplePay extends PaymentMethod class, implement processPayment, refund, and displayName - and every place in the codebase that accepts a PaymentMethod (checkout, refund processor, receipt generator) automatically works with it. No if/else to update, no switch to extend. This is the Open/Closed Principle in action: checkout is open for extension (new payment types) but closed for modification (checkout\'s code never changes).',
  },
  {
    type: 'theory',
    title: 'Dynamic Dispatch - How JavaScript Chooses the Right Method at Runtime ⚡',
    text: 'Dynamic dispatch is the runtime mechanism that makes polymorphism work. When you call obj.method(), JavaScript doesn\'t decide at compile time which function to run - it looks up the method on the ACTUAL object at runtime.\n\nStep-by-step: how obj.method() resolves:\n  class Animal {\n      speak() { return "..."; }\n  }\n  class Dog extends Animal {\n      speak() { return "Woof!"; }  // overrides Animal.speak\n  }\n  class Cat extends Animal {\n      speak() { return "Meow!"; }  // overrides Animal.speak\n  }\n\n  const animals = [new Dog(), new Cat(), new Dog()];\n\n  // At runtime for each element:\n  //  animals[0].speak():\n  //    1. Lookup: what is animals[0]? → a Dog instance\n  //    2. Check Dog.prototype for speak → found: Dog.prototype.speak\n  //    3. Call Dog.prototype.speak with this = animals[0]\n  //    4. Returns "Woof!"\n  //\n  //  animals[1].speak():\n  //    1. Lookup: what is animals[1]? → a Cat instance\n  //    2. Check Cat.prototype for speak → found: Cat.prototype.speak\n  //    3. Call Cat.prototype.speak with this = animals[1]\n  //    4. Returns "Meow!"\n\nDynamic vs static dispatch:\n  // STATIC (compile-time, not JS):\n  //   Animal a = new Dog();  // declared as Animal\n  //   a.speak();             // in static dispatch → always calls Animal.speak\n  //                          // (some languages do this without virtual keyword)\n\n  // DYNAMIC (JavaScript - always):\n  const a = new Dog();   // variable type doesn\'t matter\n  a.speak();             // ALWAYS calls Dog.speak - actual runtime type wins\n\nProving dynamic dispatch in action:\n  class Logger {\n      log(message) { console.log(`[LOG] ${message}`); }\n      format(data)  { return JSON.stringify(data); }\n      process(data) {\n          const formatted = this.format(data);  // ← this.format - DYNAMICALLY dispatched\n          this.log(formatted);                  // ← this.log - DYNAMICALLY dispatched\n      }\n  }\n  class PrettyLogger extends Logger {\n      format(data) { return JSON.stringify(data, null, 2); }  // override with pretty print\n      log(message) { console.log(`\\x1b[36m[PRETTY]\\x1b[0m ${message}`); }  // colored output\n  }\n\n  const logger  = new Logger();\n  const pretty  = new PrettyLogger();\n\n  // Both call process() - INHERITED from Logger. But:\n  logger.process({ x: 1 });  // calls Logger.format + Logger.log\n  pretty.process({ x: 1 });  // calls PrettyLogger.format + PrettyLogger.log!!\n  //                           ↑ even though process() is inherited from Logger,\n  //                             this.format and this.log resolve to PrettyLogger\'s versions\n  // This is the Template Method pattern - parent defines skeleton, child fills in steps.',
    bullets: [
      '⚡ Dynamic dispatch: method resolved at RUNTIME based on actual object type, not variable type',
      '🔍 Lookup order: check actual class prototype first, walk up chain until found',
      '🪝 Template Method: inherited method calls this.step() - dispatches to SUBCLASS\'s step() dynamically',
      '🔄 Always dynamic in JS: unlike some languages requiring `virtual`, all JS methods are virtually dispatched',
    ],
    tip: 'The Template Method pattern (Logger.process calls this.format and this.log) is one of the most elegant consequences of dynamic dispatch. You write a "skeleton" algorithm in the parent class using method calls that resolve dynamically. Subclasses override individual steps without touching the overall algorithm. process() is written once and works for all Logger variants - current and future. This is why dynamic dispatch is described as "the other half of inheritance." Inheritance gives you the structure; dynamic dispatch gives you the behavior. Without dynamic dispatch, inherited methods would always call the parent\'s versions of other methods - defeating the purpose of overriding.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword in a for loop iterates over any iterable (array, Set, Map, string, generator) - it\'s the idiomatic way to process a polymorphic collection of objects, calling the same method on each regardless of its concrete type.',
    codeParts: ['class Shape {\n    area()      { throw new Error(`${this.constructor.name} must implement area()`); }\n    perimeter() { throw new Error(`${this.constructor.name} must implement perimeter()`); }\n    describe()  { return `${this.constructor.name}: area=${this.area().toFixed(2)}, perimeter=${this.perimeter().toFixed(2)}`; }\n}\nclass Circle    extends Shape {\n    constructor(r)    { super(); this.r = r; }\n    area()      { return Math.PI * this.r ** 2; }\n    perimeter() { return 2 * Math.PI * this.r; }\n}\nclass Rectangle extends Shape {\n    constructor(w, h) { super(); this.w = w; this.h = h; }\n    area()      { return this.w * this.h; }\n    perimeter() { return 2 * (this.w + this.h); }\n}\nclass Triangle  extends Shape {\n    constructor(a, b, c) {\n        super();\n        this.a = a; this.b = b; this.c = c;\n        const s = (a+b+c)/2;\n        this.h = Math.sqrt(s*(s-a)*(s-b)*(s-c)) * 2 / a;  // height from base\n    }\n    area()      { const s=(this.a+this.b+this.c)/2; return Math.sqrt(s*(s-this.a)*(s-this.b)*(s-this.c)); }\n    perimeter() { return this.a + this.b + this.c; }\n}\n\nconst shapes = [new Circle(5), new Rectangle(4, 6), new Triangle(3, 4, 5)];\n\n// Polymorphic iteration with for...', ':\nfor (const shape ', ' shapes) {\n    // SAME call for ALL types - dynamic dispatch picks the right area()/perimeter():\n    console.log(shape.describe());\n}\n// Circle: area=78.54, perimeter=31.42\n// Rectangle: area=24.00, perimeter=20.00\n// Triangle: area=6.00, perimeter=12.00\n\n// Equivalently with forEach (also idiomatic):\nshapes.forEach(shape => console.log(shape.describe()));\n\n// Total area - polymorphic reduce:\nconst totalArea = shapes.reduce((sum, shape) => sum + shape.area(), 0);\nconsole.log(`Total area: ${totalArea.toFixed(2)}`);  // 108.54'],
    answer: 'of',
    tiles: ['of', 'in', 'from', 'as'],
  },
  {
    type: 'theory',
    title: 'The switch Problem - Why Polymorphism Replaces Type Dispatch 🚫',
    text: 'Before understanding polymorphism deeply, it helps to see exactly what it replaces: the switch-on-type pattern. This is sometimes called the "type code smell" and is a strong signal that polymorphism should be applied.\n\nThe switch-on-type anti-pattern:\n  // Version 1 - switch on shape type:\n  function calculateArea(shape) {\n      switch (shape.type) {\n          case "circle":    return Math.PI * shape.r ** 2;\n          case "rectangle": return shape.w * shape.h;\n          case "triangle":  { const s=(shape.a+shape.b+shape.c)/2; return Math.sqrt(s*(s-shape.a)*(s-shape.b)*(s-shape.c)); }\n          default: throw new Error(`Unknown shape: ${shape.type}`);\n      }\n  }\n  function calculatePerimeter(shape) {\n      switch (shape.type) {   // ← SAME switch, duplicated\n          case "circle":    return 2 * Math.PI * shape.r;\n          case "rectangle": return 2 * (shape.w + shape.h);\n          case "triangle":  return shape.a + shape.b + shape.c;\n          default: throw new Error(`Unknown shape: ${shape.type}`);\n      }\n  }\n  function drawShape(shape, ctx) {\n      switch (shape.type) {   // ← SAME switch, duplicated AGAIN\n          case "circle":    ctx.arc(0, 0, shape.r, 0, Math.PI*2); break;\n          case "rectangle": ctx.rect(0, 0, shape.w, shape.h); break;\n          case "triangle":  /* ... */ break;\n          default: throw new Error(`Unknown shape: ${shape.type}`);\n      }\n  }\n  // Problem: add "hexagon"? → must find and update ALL THREE functions!\n\nThe cost of the switch approach:\n  1. SCATTERING: shape logic spread across calculateArea, calculatePerimeter, drawShape, serializeShape, printShape...\n  2. FRAGILITY: add new shape → must update EVERY switch in the codebase (easy to miss one)\n  3. COUPLING: every function that touches shapes must know ALL shape types\n  4. GROWTH: as types grow, every switch grows; functions become long and hard to read\n\nPolymorphism refactor - each shape owns its logic:\n  class Circle {\n      constructor(r)        { this.r = r; }\n      area()      { return Math.PI * this.r ** 2; }\n      perimeter() { return 2 * Math.PI * this.r; }\n      draw(ctx)   { ctx.arc(0, 0, this.r, 0, Math.PI * 2); }\n  }\n  class Rectangle {\n      constructor(w, h)     { this.w = w; this.h = h; }\n      area()      { return this.w * this.h; }\n      perimeter() { return 2 * (this.w + this.h); }\n      draw(ctx)   { ctx.rect(0, 0, this.w, this.h); }\n  }\n  // Add "Hexagon"? → create class Hexagon with its own methods → zero changes elsewhere\n\n  // All callers become simple:\n  shapes.forEach(s => s.draw(ctx));           // no switch\n  const areas = shapes.map(s => s.area());    // no switch\n  const total = shapes.reduce((t,s) => t + s.area(), 0);  // no switch\n\nThe Open/Closed Principle:\n  Switch-on-type code is CLOSED FOR EXTENSION (add type → modify every switch)\n  Polymorphic code is OPEN FOR EXTENSION (add type → add new class → done)',
    bullets: [
      '🚫 Switch smell: same switch(shape.type) duplicated across calculateArea, draw, serialize, print...',
      '💥 Adding a type: must update EVERY switch in the codebase - easy to miss one, causes bugs',
      '🧩 Polymorphism fix: each class owns its own logic - callers just call the method, never check type',
      '✅ Open/Closed: polymorphic code is open for extension, closed for modification - add class, touch nothing',
    ],
    tip: 'The "Replace Conditional with Polymorphism" refactoring (from Martin Fowler\'s Refactoring book) is one of the most commonly applied OOP transformations. The tell-tale sign: you see the same switch(type) or if(type === "x") pattern duplicated in multiple places. Each branch of that switch is really saying "here is what TYPE X does" - and that logic belongs in TYPE X\'s class, not scattered across the codebase. The key insight: data (what a circle\'s radius is) belongs in the object, and behavior (how to compute a circle\'s area) belongs in the class. Switch statements centralize behavior in the caller; polymorphism distributes it to the objects themselves.',
  },
  {
    type: 'theory',
    title: 'Duck Typing - JavaScript\'s Natural Polymorphism 🦆',
    text: '"If it walks like a duck and quacks like a duck, it\'s a duck." Duck typing means: we don\'t care what class an object belongs to - we only care whether it has the methods we need. In JavaScript, duck typing is the primary form of polymorphism.\n\nDuck typing in action - no inheritance required:\n  // Three completely unrelated classes:\n  class DatabaseLogger {\n      log(msg) { db.insert("logs", { msg, at: new Date() }); }\n      flush()  { db.commit(); }\n  }\n  class ConsoleLogger {\n      log(msg) { console.log(`[${new Date().toISOString()}] ${msg}`); }\n      flush()  { /* no-op for console */ }\n  }\n  class FileLogger {\n      #buffer = [];\n      log(msg) { this.#buffer.push(msg); }\n      flush()  { fs.appendFileSync("app.log", this.#buffer.join("\\n")); this.#buffer = []; }\n  }\n  class NullLogger {\n      log()   { /* intentionally does nothing - used in tests */ }\n      flush() { }\n  }\n\n  // NONE of these extend a common Logger class - but they all work here:\n  function runApplication(logger) {\n      logger.log("App starting");\n      try {\n          doWork();\n          logger.log("Work complete");\n      } catch(e) {\n          logger.log(`Error: ${e.message}`);\n      } finally {\n          logger.flush();\n      }\n  }\n  // runApplication only cares that logger has .log() and .flush()\n  // The ACTUAL class doesn\'t matter at all\n  runApplication(new DatabaseLogger());\n  runApplication(new ConsoleLogger());\n  runApplication(new FileLogger());\n  runApplication(new NullLogger());  // for tests - logs nothing\n\nThe duck-typing test:\n  // Instead of instanceof, test for the METHOD:\n  function safeLog(logger, msg) {\n      if (typeof logger?.log !== "function")\n          throw new TypeError("logger must have a log() method");\n      logger.log(msg);\n  }\n  // Any object with a log() method works - regardless of class or prototype\n\nDuck typing vs instanceof:\n  // instanceof approach - rigid:\n  if (!(logger instanceof Logger)) throw new TypeError("need a Logger");\n  // Fails for third-party objects, mocks, objects from other frames\n\n  // Duck typing - flexible:\n  if (typeof logger?.log !== "function") throw new TypeError("need .log()");\n  // Works for ANY object with .log() - no matter its origin or class\n\nWhy JS chooses duck typing:\n  1. No compiler to check formal types → runtime check is the only option\n  2. Works across module boundaries (no shared base class needed)\n  3. Enables easy mocking in tests (just provide an object with the right methods)\n  4. Plays well with third-party libraries that don\'t share your class hierarchy',
    bullets: [
      '🦆 "If it has .log() and .flush(), it\'s a logger" - no inheritance required',
      '🧪 Testing benefit: pass { log: () => {}, flush: () => {} } as logger - no real logger needed',
      '🔄 typeof check: typeof obj?.log === "function" is the duck-type safety check - not instanceof',
      '🌐 Cross-boundary: works between modules, libraries, iframes without shared base class',
    ],
    tip: 'Duck typing is why JavaScript is so easy to test. When a function accepts a "logger" by duck typing, you can pass any object with the right methods in tests - you don\'t need to instantiate a real database or file system. This is called a "mock" or "stub." In contrast, if the function required instanceof Logger, you\'d need to create an actual Logger subclass for tests, coupling your tests to your production class hierarchy. Duck typing makes dependency injection natural: pass any object with the right interface. This is why experienced JavaScript developers often prefer duck-type checks (typeof obj.method === "function") over instanceof checks - they\'re more flexible and work in more situations.',
  },
  {
    type: 'theory',
    title: 'Ad-Hoc Polymorphism - Overloading and Multiple Dispatch in JavaScript 🔧',
    text: 'Ad-hoc polymorphism (also called function overloading) means one function name has different behavior depending on the TYPE or NUMBER of arguments. JavaScript has no built-in overloading, but you can simulate it with argument inspection.\n\nSimulating overloading - checking argument type and count:\n  class Vector {\n      #x; #y;\n\n      constructor(x, y) { this.#x = x; this.#y = y; }\n      get x() { return this.#x; }\n      get y() { return this.#y; }\n\n      // OVERLOADED add - works with number, Vector, or array:\n      add(other) {\n          if (typeof other === "number") {\n              return new Vector(this.#x + other, this.#y + other);      // scalar add\n          }\n          if (other instanceof Vector) {\n              return new Vector(this.#x + other.x, this.#y + other.y); // vector add\n          }\n          if (Array.isArray(other) && other.length === 2) {\n              return new Vector(this.#x + other[0], this.#y + other[1]); // array add\n          }\n          throw new TypeError(`Cannot add Vector and ${typeof other}`);\n      }\n\n      // OVERLOADED scale - scalar or per-axis:\n      scale(x, y = x) {\n          return new Vector(this.#x * x, this.#y * y);\n      }\n      // scale(2)    → both axes × 2 (y defaults to x)\n      // scale(2, 3) → x × 2, y × 3 (different per axis)\n\n      // "Overloaded" constructor - factory methods simulate multiple constructors:\n      static fromAngle(angleDeg, magnitude = 1) {\n          const r = angleDeg * Math.PI / 180;\n          return new Vector(Math.cos(r) * magnitude, Math.sin(r) * magnitude);\n      }\n      static fromArray([x, y]) { return new Vector(x, y); }\n      static fromObject({ x, y }) { return new Vector(x, y); }\n      static zero() { return new Vector(0, 0); }\n\n      dot(other)    { return this.#x * other.x + this.#y * other.y; }\n      magnitude()   { return Math.sqrt(this.#x ** 2 + this.#y ** 2); }\n      normalize()   { const m = this.magnitude(); return new Vector(this.#x/m, this.#y/m); }\n      toString()    { return `Vector(${this.#x}, ${this.#y})`; }\n  }\n\n  const v = new Vector(3, 4);\n  v.add(10);              // Vector(13, 14) - scalar\n  v.add(new Vector(1,2)); // Vector(4, 6)  - vector\n  v.add([5, 6]);          // Vector(8, 10) - array\n  v.scale(2);             // Vector(6, 8)  - uniform scale\n  v.scale(2, 3);          // Vector(6, 12) - per-axis scale\n  Vector.fromAngle(45);   // Vector(0.707, 0.707)\n  Vector.fromObject({ x: 1, y: 2 }); // Vector(1, 2)',
    bullets: [
      '🔧 No native overloading: JavaScript only has one function per name - simulate with typeof/instanceof checks',
      '📐 Argument count: scale(x, y = x) - optional y defaults to x, enabling two behaviours from one method',
      '🏭 Factory methods: fromAngle, fromArray, fromObject - named constructors for each "overloaded" constructor',
      '⚠️  Order matters: check most-specific type first (instanceof Vector before Array.isArray)',
    ],
    tip: 'The factory method pattern (static fromAngle, static fromArray) is the idiomatic JavaScript solution to constructor overloading - since a class can only have one constructor(). Instead of trying to detect argument types in the constructor, provide multiple named static methods that each accept a specific input form. This is actually BETTER than constructor overloading: the names are explicit (Vector.fromAngle(45) vs new Vector(45) - which is clearer?), callers don\'t need to know the internal conversion logic, and you can add new forms without touching the constructor. TypeScript supports this with method overload signatures for compile-time type checking.',
  },
  {
    type: 'theory',
    title: 'Built-in Polymorphism Hooks - toString, valueOf, Symbol.toPrimitive 🪝',
    text: 'JavaScript itself uses polymorphism through well-known hooks - special methods that the runtime calls when it needs to convert your object. By overriding these, you make your objects work naturally with operators, template literals, and comparison.\n\ntoString() - string conversion hook:\n  class Color {\n      #r; #g; #b;\n      constructor(r, g, b) { this.#r = r; this.#g = g; this.#b = b; }\n\n      toString() {\n          return `rgb(${this.#r}, ${this.#g}, ${this.#b})`;\n      }\n      toHex() {\n          return "#" + [this.#r, this.#g, this.#b].map(v => v.toString(16).padStart(2,"0")).join("");\n      }\n  }\n  const red = new Color(255, 0, 0);\n  `Color is: ${red}`;     // "Color is: rgb(255, 0, 0)" - template literal calls toString()\n  "Color: " + red;        // "Color: rgb(255, 0, 0)"    - concatenation calls toString()\n  console.log(red);       // Color { ... } - console uses toString()\n\nvalueOf() - numeric conversion hook:\n  class Money {\n      #amount; #currency;\n      constructor(amount, currency) { this.#amount = amount; this.#currency = currency; }\n      valueOf()   { return this.#amount; }  // used in numeric contexts\n      toString()  { return `${this.#currency} ${this.#amount.toFixed(2)}`; }\n  }\n  const price = new Money(29.99, "USD");\n  const tax   = new Money(3.00,  "USD");\n  price + tax;   // 32.99 - valueOf() used for + operator (when both numeric)\n  price > 20;    // true  - valueOf() used for comparison\n  `Total: ${price}`;  // "Total: USD 29.99" - toString() used in template literal\n\nSymbol.toPrimitive - full control over conversion:\n  class Temperature {\n      #celsius;\n      constructor(c) { this.#celsius = c; }\n\n      [Symbol.toPrimitive](hint) {\n          // hint is "number", "string", or "default":\n          if (hint === "number") return this.#celsius;\n          if (hint === "string") return `${this.#celsius}°C`;\n          return this.#celsius;  // "default" - treat as number\n      }\n  }\n  const t = new Temperature(100);\n  +t;              // 100   - numeric hint\n  `Temp: ${t}`;   // "Temp: 100°C" - string hint\n  t + 0;          // 100   - default hint\n  t > 50;         // true  - numeric comparison\n\nSymbol.iterator - iterable protocol (polymorphic iteration):\n  class Range {\n      constructor(start, end, step = 1) {\n          this.start = start; this.end = end; this.step = step;\n      }\n      [Symbol.iterator]() {\n          let current = this.start;\n          const { end, step } = this;\n          return {\n              next() {\n                  if (current <= end) { const value = current; current += step; return { value, done: false }; }\n                  return { value: undefined, done: true };\n              }\n          };\n      }\n  }\n  for (const n of new Range(1, 5))      { console.log(n); }  // 1,2,3,4,5\n  for (const n of new Range(0, 10, 2))  { console.log(n); }  // 0,2,4,6,8,10\n  [...new Range(1, 3)];   // [1, 2, 3] - spread uses iterator\n  Array.from(new Range(1, 3)); // [1, 2, 3] - Array.from uses iterator',
    bullets: [
      '📝 toString(): called in template literals and string concatenation - control how object looks as string',
      '🔢 valueOf(): called in arithmetic and comparison - control how object behaves as number',
      '🎛️  Symbol.toPrimitive: full control - receives "number"/"string"/"default" hint, return appropriate value',
      '🔄 Symbol.iterator: makes your class iterable - works in for...of, spread, destructuring, Array.from',
    ],
    tip: 'Symbol.toPrimitive is more powerful than separate toString/valueOf because it receives a hint about the CONTEXT of the conversion. When JavaScript needs a string (template literal, String()), hint is "string". When it needs a number (+obj, obj > 5), hint is "number". When it\'s ambiguous (obj + something), hint is "default". This lets you return the most appropriate value for each context. The Money class example is particularly useful: money + money should work numerically (use valueOf), but console.log(money) should show "USD 29.99" (use toString). Symbol.toPrimitive lets you handle both correctly with a single method.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Before polymorphism was applied, code that handles multiple types often used a __________ statement to dispatch to different logic based on a type tag. This is a common "code smell" - when you find yourself adding cases here for every new type, it\'s a signal to replace the conditional with polymorphism.',
    codeParts: ['// BEFORE polymorphism - type-tag dispatch (the anti-pattern):\nfunction render(element, ctx) {\n    ', " (element.type) {\n        case 'rect':\n            ctx.fillRect(element.x, element.y, element.w, element.h);\n            break;\n        case 'circle':\n            ctx.beginPath();\n            ctx.arc(element.x, element.y, element.r, 0, Math.PI * 2);\n            ctx.fill();\n            break;\n        case 'text':\n            ctx.fillText(element.content, element.x, element.y);\n            break;\n        case 'image':\n            ctx.drawImage(element.src, element.x, element.y, element.w, element.h);\n            break;\n        // Add new type? → MUST come here and add a case\n        default:\n            throw new Error(`Unknown element type: ${element.type}`);\n    }\n}\n\n// AFTER polymorphism - each element knows how to render itself:\nclass RectElement  { render(ctx) { ctx.fillRect(this.x, this.y, this.w, this.h); } }\nclass CircleElement { render(ctx) { ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI*2); ctx.fill(); } }\nclass TextElement  { render(ctx) { ctx.fillText(this.content, this.x, this.y); } }\nclass ImageElement { render(ctx) { ctx.drawImage(this.src, this.x, this.y, this.w, this.h); } }\n// Add new type? → just create new class - render loop never changes:\n\nconst elements = [new RectElement(), new CircleElement(), new TextElement()];\nelements.forEach(el => el.render(ctx));  // no ", " in sight"],
    answer: 'switch',
    tiles: ['switch', 'if', 'match', 'select'],
  },
  {
    type: 'theory',
    title: 'Polymorphic Collections - Mixed Types Working Uniformly 📦',
    text: 'One of polymorphism\'s most practical benefits is the ability to store objects of different types in the same collection and treat them all uniformly. All JavaScript array methods (map, filter, reduce, forEach, sort) work polymorphically.\n\nA polymorphic collection in practice - a UI widget system:\n  class Widget {\n      constructor(id, x, y) { this.id = id; this.x = x; this.y = y; }\n      render(ctx) { throw new Error(`${this.constructor.name}.render() not implemented`); }\n      hitTest(px, py) { throw new Error(`${this.constructor.name}.hitTest() not implemented`); }\n      update(dt) {}  // default: no update needed - subclasses override if needed\n      serialize() { return { type: this.constructor.name, id: this.id, x: this.x, y: this.y }; }\n  }\n\n  class Button extends Widget {\n      constructor(id, x, y, label, onClick) {\n          super(id, x, y);\n          this.label   = label;\n          this.onClick = onClick;\n          this.w = 120; this.h = 40;\n      }\n      render(ctx)    { ctx.fillRect(this.x, this.y, this.w, this.h); ctx.fillText(this.label, this.x+10, this.y+20); }\n      hitTest(px,py) { return px>=this.x && px<=this.x+this.w && py>=this.y && py<=this.y+this.h; }\n  }\n  class Slider extends Widget {\n      constructor(id, x, y, min, max) { super(id,x,y); this.min=min; this.max=max; this.value=min; this.w=200; }\n      render(ctx)    { ctx.fillRect(this.x,this.y,this.w,4); /* track + thumb */ }\n      hitTest(px,py) { return Math.abs(py-this.y)<10 && px>=this.x && px<=this.x+this.w; }\n      update(dt)     { /* animate if needed */ }\n  }\n  class TextInput extends Widget {\n      constructor(id,x,y,placeholder) { super(id,x,y); this.placeholder=placeholder; this.value=""; this.w=180;this.h=32; }\n      render(ctx)    { ctx.strokeRect(this.x,this.y,this.w,this.h); ctx.fillText(this.value||this.placeholder,this.x+6,this.y+20); }\n      hitTest(px,py) { return px>=this.x && px<=this.x+this.w && py>=this.y && py<=this.y+this.h; }\n  }\n  class Image extends Widget {\n      constructor(id,x,y,src) { super(id,x,y); this.src=src; }\n      render(ctx)    { ctx.drawImage(this.src, this.x, this.y); }\n      hitTest(px,py) { return false; }  // images not interactive\n  }\n\n  // POLYMORPHIC COLLECTION - different types, uniform treatment:\n  const widgets = [\n      new Button("btn1", 10, 10, "Submit", () => console.log("submit")),\n      new Slider("sl1",  10, 60, 0, 100),\n      new TextInput("ti1",10,110,"Enter name..."),\n      new Image("img1",  10,160, logoSrc),\n  ];\n\n  // ONE LOOP renders everything - no type checks:\n  function renderAll(ctx)    { widgets.forEach(w => w.render(ctx)); }\n  function updateAll(dt)     { widgets.forEach(w => w.update(dt)); }  // no-op for most\n  function hitTestAll(px,py) { return widgets.filter(w => w.hitTest(px, py)); }\n  function findById(id)      { return widgets.find(w => w.id === id); }\n  function saveLayout()      { return widgets.map(w => w.serialize()); }',
    bullets: [
      '📦 Mixed collection: Button, Slider, TextInput, Image - all in one array, treated uniformly',
      '🔄 forEach/map/filter/reduce: all work polymorphically - call the same method, get type-appropriate results',
      '🎯 hitTestAll: filter uses hitTest() - each type knows its own bounds without caller checking type',
      '💾 saveLayout: map calls serialize() - each class serializes itself appropriately',
    ],
    tip: 'The update(dt) {} empty implementation in the base Widget class is an important pattern: provide a "do nothing" default for methods that only SOME subclasses need. Button doesn\'t need animation, so it inherits the empty update(). Slider might need animation, so it overrides update(). Calling widgets.forEach(w => w.update(dt)) always works - Buttons silently do nothing, Sliders animate. Without this default, you\'d need if (w.update) w.update(dt) everywhere - a duck-type check that pollutes every call site. Providing sensible defaults in the base class keeps callers clean and uniform.',
  },
  {
    type: 'theory',
    title: 'Protocol Polymorphism - Interfaces Without the Interface Keyword 📋',
    text: 'JavaScript has no formal interface keyword (unlike Java or TypeScript), but you can define and enforce behavioral protocols - sets of methods an object must implement. Protocol polymorphism is duck typing made explicit and checkable.\n\nDefining and checking protocols:\n  // Define what a "Comparable" must implement:\n  function assertComparable(obj) {\n      if (typeof obj.compareTo !== "function")\n          throw new TypeError(`${obj.constructor?.name} must implement compareTo(other)`);\n      if (typeof obj.equals !== "function")\n          throw new TypeError(`${obj.constructor?.name} must implement equals(other)`);\n  }\n\n  class Temperature {\n      #celsius;\n      constructor(c) { this.#celsius = c; }\n      compareTo(other) { return this.#celsius - other.toCelsius(); }\n      equals(other)    { return Math.abs(this.#celsius - other.toCelsius()) < 0.001; }\n      toCelsius()      { return this.#celsius; }\n      toFahrenheit()   { return this.#celsius * 9/5 + 32; }\n  }\n\n  class Date_ {\n      #ms;  // milliseconds since epoch\n      constructor(ms) { this.#ms = ms; }\n      compareTo(other) { return this.#ms - other.toMs(); }\n      equals(other)    { return this.#ms === other.toMs(); }\n      toMs()           { return this.#ms; }\n  }\n\n  // POLYMORPHIC sort - works for ANY "Comparable":\n  function sortItems(items) {\n      items.forEach(assertComparable);  // validate protocol first\n      return [...items].sort((a, b) => a.compareTo(b));\n  }\n  const temps = [new Temperature(30), new Temperature(-5), new Temperature(22)];\n  sortItems(temps);  // sorted by celsius\n\nNamed protocol patterns:\n  // Printable protocol:\n  const Printable = { hasInstance(obj) { return typeof obj?.print === "function"; } };\n\n  // Serializable protocol:\n  function validateSerializable(obj) {\n      const needed = ["serialize", "deserialize"];\n      needed.forEach(m => {\n          if (typeof obj[m] !== "function") throw new TypeError(`Missing: ${m}()`);\n      });\n  }\n\n  // Closeable protocol (like Java\'s AutoCloseable):\n  async function withResource(resource, fn) {\n      if (typeof resource.close !== "function") throw new TypeError("resource must have close()");\n      try { return await fn(resource); }\n      finally { await resource.close(); }\n  }\n  // Works with DatabaseConnection, FileHandle, NetworkSocket - anything with close()\n  await withResource(new DatabaseConnection(cfg), async db => {\n      const users = await db.query("SELECT * FROM users");\n      return users;\n  });  // db.close() called automatically',
    bullets: [
      '📋 Protocol: a named set of methods an object must have - duck typing made explicit and checked',
      '✅ assertProtocol: validate at the entry point - fail fast with clear error rather than cryptic TypeError later',
      '🔄 Polymorphic utilities: sortItems, withResource - work for ANY object implementing the protocol',
      '🔣 Symbol.hasInstance: implement [Symbol.hasInstance] to enable instanceof for duck-type protocols',
    ],
    tip: 'Protocol validation (assertComparable at function entry) is the runtime version of TypeScript\'s compile-time interface checking. The difference: TypeScript catches mismatches before the code runs; assertComparable catches them the moment a non-Comparable is passed. Both serve the same purpose: fail early with a clear error message rather than failing later with a cryptic "TypeError: a.compareTo is not a function" deep in the sort implementation. The best practice: validate protocols at PUBLIC function entry points - the first line of any function that accepts a "protocol-typed" argument. This makes error messages point to the CALLER\'s mistake, not to your implementation.',
  },
  {
    type: 'theory',
    title: 'Covariance and Contravariance - Subtype Relationships for Types 📐',
    text: 'Covariance and contravariance describe how type relationships carry through function types. These concepts are fundamental to understanding why some polymorphic code is safe and other code is not.\n\nCovariance - narrower return types in subclasses:\n  class Animal { breathe() { return "breathes"; } }\n  class Dog extends Animal { bark() { return "barks"; } }\n\n  class AnimalFactory {\n      create() { return new Animal(); }  // returns Animal\n  }\n  class DogFactory extends AnimalFactory {\n      create() { return new Dog(); }  // returns Dog - COVARIANT (narrower type)\n      // This is safe: code expecting Animal gets a Dog - which IS-A Animal\n  }\n\n  // Safe to use DogFactory where AnimalFactory is expected:\n  function useFactory(factory) {\n      const animal = factory.create();\n      animal.breathe();  // always safe - Dog has breathe() (inherited)\n  }\n  useFactory(new AnimalFactory());  // ✅\n  useFactory(new DogFactory());     // ✅ Dog is still an Animal\n\nContravariance - broader parameter types in subclasses (TypeScript):\n  // If parent accepts Dog, subclass can accept Animal (broader = more permissive):\n  // class DogHandler  { handle(dog: Dog) { dog.bark(); } }\n  // class AnimalHandler extends DogHandler {\n  //     handle(animal: Animal) { animal.breathe(); }  // contravariant - broader input\n  // }\n\nInvariance in JavaScript - why arrays of subtype aren\'t always safe:\n  // Conceptual example:\n  const dogs = [new Dog(), new Dog()];\n  // If treated as Animal[]:\n  function addAnimal(arr, animal) { arr.push(animal); }\n  addAnimal(dogs, new Cat());  // ⚠️ Cat is an Animal, but dogs array is now "corrupted"\n  dogs.forEach(d => d.bark());  // ❌ Cat doesn\'t have bark()\n  // This is why TypeScript treats Array<Dog> as invariant (not a subtype of Array<Animal>)\n\nPractical covariance in JavaScript - builder pattern:\n  class QueryBuilder {\n      #conditions = [];\n      where(condition) {\n          this.#conditions.push(condition);\n          return this;  // returns this - type is QueryBuilder (or subclass)\n      }\n      build() { return { conditions: [...this.#conditions] }; }\n  }\n  class UserQueryBuilder extends QueryBuilder {\n      #userId = null;\n      forUser(id) { this.#userId = id; return this; }  // covariant: returns UserQueryBuilder\n      build() {\n          const base = super.build();\n          return { ...base, userId: this.#userId };\n      }\n  }\n  const q = new UserQueryBuilder()\n      .where("active = true")   // .where() returns UserQueryBuilder (covariant)\n      .forUser(42)              // .forUser() available - still UserQueryBuilder\n      .build();',
    bullets: [
      '📤 Covariance: subclass can return a NARROWER type - DogFactory.create() returns Dog (not just Animal)',
      '📥 Contravariance: subclass can accept a BROADER type - DogHandler handles Animal (not just Dog)',
      '🔒 Array invariance: Array<Dog> is NOT safely substitutable for Array<Cat> - mutation breaks it',
      '🔗 Builder covariance: return this in inherited methods preserves subclass type for chaining',
    ],
    tip: 'The builder pattern covariance issue (fluent interface chaining) is one where JavaScript has an advantage over statically typed languages. In TypeScript or Java, if .where() is defined on the parent QueryBuilder and returns QueryBuilder, you can\'t call .forUser() after .where() - the type system says you have a QueryBuilder, not a UserQueryBuilder. You need to use generics (class QueryBuilder<T extends QueryBuilder<T>>) to make it work. In JavaScript, this just works because there\'s no static type - `return this` always returns the actual subclass instance at runtime, regardless of what class where() was defined in.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A dispatch table is a data structure that maps type names (or event names) to handler functions. Using a __________ for this purpose is cleaner than if/else chains and more flexible than switch statements - and it\'s itself a form of polymorphism implemented as data rather than method overriding.',
    codeParts: ["// Dispatch table using __________ - a form of data-driven polymorphism:\n\nclass EventSystem {\n    #handlers = new ", "();\n\n    on(event, handler) {\n        if (!this.#handlers.has(event)) this.#handlers.set(event, []);\n        this.#handlers.get(event).push(handler);\n        return this;\n    }\n    off(event, handler) {\n        const list = this.#handlers.get(event) ?? [];\n        this.#handlers.set(event, list.filter(h => h !== handler));\n        return this;\n    }\n    emit(event, data) {\n        const handlers = this.#handlers.get(event) ?? [];\n        handlers.forEach(h => h(data));   // POLYMORPHIC: each handler is a different function\n        return this;\n    }\n    once(event, handler) {\n        const wrapper = (data) => { handler(data); this.off(event, wrapper); };\n        return this.on(event, wrapper);\n    }\n}\n\n// Command dispatch table - ", " maps command name → handler:\nfunction createCommandDispatcher() {\n    const commands = new ", "();\n\n    return {\n        register(name, handler) { commands.set(name, handler); },\n        execute(name, ...args)  {\n            const handler = commands.get(name);\n            if (!handler) throw new Error(`Unknown command: ${name}`);\n            return handler(...args);  // POLYMORPHIC: different function for each command name\n        },\n        has(name) { return commands.has(name); },\n    };\n}\n\nconst dispatcher = createCommandDispatcher();\ndispatcher.register('add',    (a, b) => a + b);\ndispatcher.register('sub',    (a, b) => a - b);\ndispatcher.register('mul',    (a, b) => a * b);\ndispatcher.register('greet',  (name) => `Hello, ${name}!`);\n\ndispatcher.execute('add', 3, 4);    // 7\ndispatcher.execute('greet', 'Ali'); // 'Hello, Ali!'\n// Add new command? → dispatcher.register('new', fn) - no switch to modify"],
    answer: 'Map',
    tiles: ['Map', 'Set', 'Object', 'WeakMap'],
  },
  {
    type: 'theory',
    title: 'Parametric Polymorphism - Generics and Type-Independent Code 🔬',
    text: 'Parametric polymorphism means writing code that works correctly for ANY type, without checking what that type is. JavaScript achieves this naturally (arrays, iterables, callbacks work for any T); TypeScript makes it explicit and safe.\n\nJavaScript\'s inherent parametric polymorphism:\n  // Array methods are parametrically polymorphic - they work for any element type:\n  function first(arr)           { return arr[0]; }           // T → T\n  function last(arr)            { return arr[arr.length-1]; } // T → T\n  function take(arr, n)         { return arr.slice(0, n); }  // T[] → T[]\n  function chunk(arr, size)     {\n      const result = [];\n      for (let i = 0; i < arr.length; i += size)\n          result.push(arr.slice(i, i + size));\n      return result;\n  }  // T[] → T[][]\n  function zip(a, b) { return a.map((v, i) => [v, b[i]]); } // T[], U[] → [T,U][]\n\n  first([1, 2, 3]);          // 1 (number)\n  first(["a", "b"]);         // "a" (string)\n  first([new Dog(), new Cat()]); // Dog instance\n  // ONE function, works for every possible element type\n\nTypeScript generics - making parametric polymorphism explicit:\n  // TypeScript syntax (for illustration):\n  // function first<T>(arr: T[]): T { return arr[0]; }\n  // function zip<T, U>(a: T[], b: U[]): [T, U][] { ... }\n  // function identity<T>(x: T): T { return x; }\n\n  // Generic class:\n  // class Stack<T> {\n  //     #items: T[] = [];\n  //     push(item: T): void { this.#items.push(item); }\n  //     pop(): T | undefined { return this.#items.pop(); }\n  //     peek(): T | undefined { return this.#items[this.#items.length-1]; }\n  // }\n  // const numStack = new Stack<number>();\n  // numStack.push(1); numStack.push(2);\n  // const top: number = numStack.pop();  // type-safe\n\n  // Generic constraints:\n  // function sortAndFirst<T extends Comparable>(items: T[]): T {\n  //     return [...items].sort((a, b) => a.compareTo(b))[0];\n  // }\n\nJS generic patterns - writing type-safe utilities without TypeScript:\n  // Result type - parametric error handling:\n  class Result {\n      #ok; #value; #error;\n      static ok(value)    { const r = new Result(); r.#ok=true;  r.#value=value;  return r; }\n      static err(error)   { const r = new Result(); r.#ok=false; r.#error=error;  return r; }\n      isOk()              { return this.#ok; }\n      get value()         { if (!this.#ok) throw new Error("Result is an error"); return this.#value; }\n      get error()         { if (this.#ok)  throw new Error("Result is ok");       return this.#error; }\n      map(fn)             { return this.#ok ? Result.ok(fn(this.#value)) : this; }\n      flatMap(fn)         { return this.#ok ? fn(this.#value) : this; }\n  }\n  // Works for any T:\n  const parsed = Result.ok(JSON.parse(input))\n      .flatMap(data => data.userId ? Result.ok(data.userId) : Result.err("missing userId"))\n      .map(id => Number(id));',
    bullets: [
      '🔬 Parametric: same code, ANY type - first([1,2]) and first(["a","b"]) share one implementation',
      '🏷️  TypeScript generics: function first<T>(arr: T[]): T - compiler verifies type safety explicitly',
      '📦 JS generic patterns: Result<T>, Option<T> - parameterize behaviour without TypeScript',
      '🔗 Generic constraints: T extends Comparable - restrict which types are acceptable while staying generic',
    ],
    tip: 'The Result type pattern (sometimes called Either or Try) is one of the most useful generic patterns in JavaScript. Instead of throwing exceptions (which are untyped and can be missed), functions return Result.ok(value) on success and Result.err(reason) on failure. Callers then use .map() and .flatMap() to chain operations safely - only running if the previous step succeeded. This is a form of parametric polymorphism: the Result class works for any value type T, and .map(fn) applies fn only if the result is OK. TypeScript would spell this Result<T>, but in plain JavaScript it works just as well - types are just unchecked.',
  },
  {
    type: 'theory',
    title: 'Design Patterns Enabled by Polymorphism - Strategy, Command, Observer 🏛️',
    text: 'Many of the classic "Gang of Four" design patterns are essentially applications of polymorphism. Understanding this connection shows you WHY polymorphism is taught as a core OOP concept.\n\nStrategy Pattern - swap algorithms polymorphically:\n  class Sorter {\n      #strategy;\n      constructor(strategy) { this.#strategy = strategy; }\n      setStrategy(s) { this.#strategy = s; }\n      sort(arr) { return this.#strategy.sort([...arr]); }  // ← polymorphic call\n  }\n  class BubbleSort { sort(arr) { /* O(n²) - good for tiny arrays */   return arr; } }\n  class MergeSort  { sort(arr) { /* O(n log n) - good for large arrays */ return arr; } }\n  class RadixSort  { sort(arr) { /* O(nk) - best for integers */       return arr; } }\n\n  const sorter = new Sorter(new MergeSort());\n  sorter.sort([5,2,8,1]);\n  sorter.setStrategy(new RadixSort());  // swap algorithm at runtime!\n  sorter.sort([5,2,8,1]);              // now uses RadixSort\n\nObserver Pattern - multiple listeners polymorphically:\n  class EventBus {\n      #observers = new Map();  // event → Set of observers\n      subscribe(event, observer) {\n          if (!this.#observers.has(event)) this.#observers.set(event, new Set());\n          this.#observers.get(event).add(observer);\n      }\n      publish(event, data) {\n          (this.#observers.get(event) ?? new Set())\n              .forEach(o => o.onEvent(event, data));  // ← polymorphic: each observer different\n      }\n  }\n  class EmailNotifier  { onEvent(event, data) { /* send email */ } }\n  class SlackNotifier  { onEvent(event, data) { /* post to Slack */ } }\n  class AuditLogger    { onEvent(event, data) { /* write to audit log */ } }\n  class Analytics      { onEvent(event, data) { /* update metrics */ } }\n  // Add new observer? Zero changes to EventBus.\n\nCommand Pattern - encapsulate operations polymorphically:\n  class CommandHistory {\n      #history = [];\n      #redoStack = [];\n      execute(command) {\n          command.execute();        // ← polymorphic\n          this.#history.push(command);\n          this.#redoStack = [];\n      }\n      undo() {\n          const cmd = this.#history.pop();\n          if (cmd) { cmd.undo(); this.#redoStack.push(cmd); }  // ← polymorphic\n      }\n      redo() {\n          const cmd = this.#redoStack.pop();\n          if (cmd) { cmd.execute(); this.#history.push(cmd); } // ← polymorphic\n      }\n  }\n  class MoveCommand   { execute() { /* move item */ }   undo() { /* move back */ } }\n  class DeleteCommand { execute() { /* delete item */ } undo() { /* restore */ } }\n  class ResizeCommand { execute() { /* resize */ }      undo() { /* restore size */ } }\n  // Universal Ctrl+Z system - works for ANY Command subclass',
    bullets: [
      '♟️  Strategy: wrap algorithm in object, call strategy.sort() - swap algorithm at runtime polymorphically',
      '👁️  Observer: call o.onEvent() on all observers - Email/Slack/Audit all respond differently to same call',
      '⌨️  Command: call command.execute() and command.undo() - every action type implements the same interface',
      '🏛️  Insight: most Gang-of-Four patterns = polymorphism applied to a specific problem structure',
    ],
    tip: 'The Strategy pattern is polymorphism applied to algorithms. The Observer pattern is polymorphism applied to event notifications. The Command pattern is polymorphism applied to operations (enabling undo/redo). Recognizing this pattern - "I have multiple variants of something that needs to be swappable or extensible" - is the key OOP design skill. When you find yourself writing if (sortMethod === "bubble") { ... } else if (sortMethod === "merge") { ... }, you\'ve found a Strategy pattern opportunity. Extract each algorithm into a class with a common interface, and your caller becomes: this.#strategy.sort(arr). Simpler, extensible, testable.',
  },
  {
    type: 'theory',
    title: 'Polymorphism in the DOM and Async Code - Real-World Contexts 🌐',
    text: 'Polymorphism isn\'t just for your own classes - it\'s baked into the browser\'s DOM API and JavaScript\'s async model. Understanding this helps you recognize polymorphism in code you use every day.\n\nDOM Event polymorphism:\n  // addEventListener is polymorphic - it accepts:\n  // 1. A function:\n  button.addEventListener("click", (event) => console.log(event.target));\n  // 2. An object with handleEvent method:\n  const handler = {\n      handleEvent(event) { console.log(`Handled: ${event.type}`); }\n  };\n  button.addEventListener("click",       handler);  // calls handler.handleEvent\n  button.addEventListener("mouseover",   handler);  // same object, different event\n  button.addEventListener("keydown",     handler);\n  // The SAME object handles multiple event types - duck typing!\n\n  // DOM node types - all extend Node:\n  const elements = document.querySelectorAll("*");\n  // elements contains: HTMLDivElement, HTMLSpanElement, HTMLInputElement, Text, Comment...\n  elements.forEach(el => {\n      el.textContent;   // works on all - polymorphic Node property\n      if (el.style) el.style.color = "red";  // HTMLElement-specific - duck-type check first\n  });\n\nPromise polymorphism - thenable protocol:\n  // Any "thenable" (object with .then()) works with await and Promise.resolve:\n  const customThenable = {\n      then(resolve, reject) {\n          setTimeout(() => resolve("done after 1s"), 1000);\n      }\n  };\n  const result = await customThenable;  // ✅ works - duck typing on .then()\n  // You don\'t need class MyPromise extends Promise - just have .then()\n\nAsyncIterator protocol - async polymorphic iteration:\n  class PaginatedAPI {\n      constructor(baseUrl) { this.baseUrl = baseUrl; this.page = 1; }\n      async *[Symbol.asyncIterator]() {\n          while (true) {\n              const res = await fetch(`${this.baseUrl}?page=${this.page++}`);\n              const { data, hasMore } = await res.json();\n              yield* data;  // yield each item from this page\n              if (!hasMore) break;\n          }\n      }\n  }\n\n  // Polymorphic iteration over paginated API - caller doesn\'t know about pages:\n  const api = new PaginatedAPI("https://api.example.com/users");\n  for await (const user of api) {\n      console.log(user.name);  // automatically fetches next page when needed\n  }\n  // Same for...of syntax whether source is Array, Set, Generator, PaginatedAPI...',
    bullets: [
      '🖱️  handleEvent: addEventListener accepts any object with handleEvent() - duck typing in the browser API',
      '🔗 DOM node hierarchy: HTMLDivElement, HTMLInputElement all extend Node - polymorphic textContent access',
      '⏳ Thenable protocol: any object with .then() works with await - not just native Promise instances',
      '🔄 AsyncIterator: Symbol.asyncIterator makes your class work in for await...of - arrays, generators, APIs unified',
    ],
    tip: 'The Thenable protocol is one of the most impactful examples of duck typing in JavaScript. The Promise specification says: when you await something, check if it has a .then() method. If yes, call it. The object doesn\'t need to be an instance of Promise - any object with the right .then() signature works. This is why third-party promise libraries (Bluebird, Q, When.js) worked seamlessly with async/await even before native Promises were widely supported. The JavaScript runtime is doing duck typing at the language level: "does this thing have .then? Great, treat it as a promise."',
  },
  {
    type: 'theory',
    title: 'Polymorphism Anti-Patterns - When It Goes Wrong ⚠️',
    text: 'Polymorphism can be misapplied in ways that create more complexity than they solve. Knowing the anti-patterns helps you use polymorphism with discipline.\n\nAnti-pattern 1 - Inappropriate Base Class (Refused Bequest):\n  class Bird {\n      fly() { return "flying"; }    // all birds can fly?\n      makeSound() { return "chirp"; }\n  }\n  class Ostrich extends Bird {\n      fly() { throw new Error("Ostriches can\'t fly!"); }  // ❌ Liskov violation!\n  }\n  // Code expecting a Bird calls fly() → explodes on Ostrich\n  // Fix: remove fly() from Bird; only FlyingBird extends Bird has fly()\n  class FlyingBird extends Bird { fly() { return "flying"; } }\n  class Ostrich2 extends Bird { /* no fly() */ }\n\nAnti-pattern 2 - Type Checking Inside Polymorphic Code:\n  function renderAll(shapes) {\n      shapes.forEach(s => {\n          // ❌ WRONG - defeats the purpose of polymorphism:\n          if (s instanceof Circle) { ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); }\n          else if (s instanceof Rect) { ctx.fillRect(s.x, s.y, s.w, s.h); }\n      });\n  }\n  // If you have instanceof chains inside a polymorphic loop, move logic to the classes:\n  shapes.forEach(s => s.render(ctx));  // ✅ polymorphic - no instanceof\n\nAnti-pattern 3 - Deep Hierarchy for Code Reuse:\n  // DON\'T inherit just to reuse code - prefer composition:\n  class Button extends Rectangle { /* ❌ Button is NOT a Rectangle */ }\n  // Why wrong: Button inherits scaleX(), rotate(), shear() from Rectangle - nonsensical\n  // Better:\n  class Button2 {\n      #bounds = new Rectangle(/* */);  // HAS-A Rectangle for layout\n      get width() { return this.#bounds.width; }\n  }\n\nAnti-pattern 4 - Interface Bloat (too many methods in the base):\n  class Animal {\n      breathe() {}\n      eat() {}\n      sleep() {}\n      fly() {}       // ❌ not all animals fly\n      swim() {}      // ❌ not all animals swim\n      hibernate() {} // ❌ not all animals hibernate\n      layEggs() {}   // ❌ not all animals lay eggs\n  }\n  // Any subclass that can\'t implement these must throw or no-op - Liskov violation\n  // Fix: Interface Segregation - small, focused protocols:\n  class Animal2 { breathe() {}; eat() {}; sleep() {} }  // core animal\n  const Flyable   = B => class extends B { fly() {} };   // optional mixin\n  const Swimmable = B => class extends B { swim() {} };  // optional mixin\n  class Duck extends Swimmable(Flyable(Animal2)) { makeSound() { return "quack"; } }',
    bullets: [
      '🚫 Refused Bequest: Ostrich.fly() throws - violates Liskov; fix by reorganizing hierarchy',
      '🚫 instanceof inside polymorphic loop: negates polymorphism entirely; move logic to the classes',
      '🚫 Inherit for reuse: Button extends Rectangle - Button IS NOT a Rectangle; use composition',
      '🚫 Bloated interface: Animal has fly/swim/layEggs - not all animals do these; use smaller mixins',
    ],
    tip: 'The "Refused Bequest" smell (Ostrich can\'t fly but inherits fly()) and the "Interface Segregation Principle" (ISP, the "I" in SOLID) are closely related. ISP says: clients should not be forced to depend on methods they don\'t use. A class that inherits methods it must throw or no-op is being forced to "implement" an interface it doesn\'t support. The fix is always to split the interface: FlyingBird and NonFlyingBird, rather than one Bird with everything. Mixins handle this elegantly: you only add Flyable to classes that actually fly. This gives you the code reuse of inheritance without forcing unimplemented methods on classes that don\'t need them.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ global object provides static methods that are themselves examples of parametric polymorphism: __________.isArray() works on any value, __________.from() converts any iterable to an array of any element type, and __________.of() creates an array from any set of arguments - all without knowing the element type.',
    codeParts: ['// __________ - built-in parametric polymorphism:\n\n// 1. Array.isArray() - works for any value, any element type:\nconst isArr = v => ', ".isArray(v);\nisArr([1, 2, 3]);           // true - number array\nisArr(['a', 'b']);           // true - string array\nisArr(new Set([1, 2]));      // false - Set is not an array\nisArr(null);                 // false - null is not an array\n\n// 2. Array.from() - converts ANY iterable to an array:\nconst set  = new Set([1, 2, 3, 2, 1]);  // Set removes duplicates\nconst map  = new Map([['a', 1], ['b', 2]]);\nconst str  = 'hello';\n\n", '.from(set);          // [1, 2, 3] - from Set\n', ".from(map);          // [['a',1],['b',2]] - from Map\n", ".from(str);          // ['h','e','l','l','o'] - from String\n", ".from({length: 3}, (_, i) => i * 2);  // [0, 2, 4] - from array-like + map fn\n\n// 3. Array.of() - creates array from arguments (any type):\n", ".of(1, 2, 3);       // [1, 2, 3]\n", ".of('a', 'b');      // ['a', 'b']\n", ".of(new Dog(), new Cat());  // [Dog, Cat] - polymorphic collection!\n\n// Polymorphic collection built with Array.from + generator:\nfunction* shapes() { yield new Circle(5); yield new Rectangle(4,6); yield new Triangle(3,4,5); }\nconst allShapes = ", '.from(shapes());\nconst totalArea = allShapes.reduce((sum, s) => sum + s.area(), 0);'],
    answer: 'Array',
    tiles: ['Array', 'Object', 'Reflect', 'Iterator'],
  },
  {
    type: 'theory',
    title: 'Polymorphism at Scale - Plugin Systems and Extensible Architectures 🏗️',
    text: 'At the architectural level, polymorphism enables plugin systems, middleware pipelines, and extensible frameworks - the same principle (one interface, many implementations) applied to entire subsystems.\n\nPlugin system - polymorphism at the module level:\n  class PluginSystem {\n      #plugins = [];\n      #hooks   = new Map();\n\n      // Any object with { name, hooks } qualifies as a plugin (duck typing):\n      register(plugin) {\n          if (typeof plugin.name !== "string") throw new TypeError("plugin.name required");\n          if (typeof plugin.hooks !== "object") throw new TypeError("plugin.hooks required");\n          this.#plugins.push(plugin);\n          Object.entries(plugin.hooks).forEach(([hook, fn]) => {\n              if (!this.#hooks.has(hook)) this.#hooks.set(hook, []);\n              this.#hooks.get(hook).push(fn);\n          });\n          console.log(`Plugin registered: ${plugin.name}`);\n      }\n\n      async trigger(hook, context) {\n          const fns = this.#hooks.get(hook) ?? [];\n          let ctx = context;\n          for (const fn of fns) {\n              ctx = await fn(ctx) ?? ctx;  // each plugin can transform the context\n          }\n          return ctx;\n      }\n  }\n\n  // Plugins implement the same interface but do completely different things:\n  const AuthPlugin = {\n      name: "auth",\n      hooks: {\n          "request.before": async (req) => { if (!req.token) throw new Error("Unauthorized"); return req; },\n          "request.after":  async (res) => { console.log(`Auth: ${res.status}`); return res; },\n      }\n  };\n  const LogPlugin = {\n      name: "logger",\n      hooks: {\n          "request.before": async (req) => { console.log(`→ ${req.method} ${req.url}`); return req; },\n          "request.after":  async (res) => { console.log(`← ${res.status}`); return res; },\n          "error": async (err) => { console.error("ERROR:", err.message); return err; },\n      }\n  };\n  const RateLimitPlugin = {\n      name: "rate-limit",\n      hooks: {\n          "request.before": async (req) => { if (tooManyRequests(req)) throw new Error("Rate limited"); return req; }\n      }\n  };\n\n  const plugins = new PluginSystem();\n  plugins.register(AuthPlugin);\n  plugins.register(LogPlugin);\n  plugins.register(RateLimitPlugin);\n\n  // Middleware pipeline - polymorphism in async sequence:\n  async function handleRequest(req) {\n      const processedReq = await plugins.trigger("request.before", req);\n      const res = await processRequest(processedReq);\n      return await plugins.trigger("request.after", res);\n  }\n  // Adding a new plugin? register() it - handleRequest changes ZERO lines.',
    bullets: [
      '🔌 Plugin system: duck typing - any object with { name, hooks } is a valid plugin',
      '🔗 Middleware pipeline: each plugin transforms the context - trigger() runs them polymorphically',
      '🆕 Extension: register new plugin → handleRequest unchanged - pure Open/Closed at architecture level',
      '🌐 Real examples: Express.js app.use(middleware), Webpack plugins, Babel transforms - all this pattern',
    ],
    tip: 'The plugin/middleware pattern (Express.js, Webpack, Rollup, ESLint) is polymorphism at the framework level. Express\'s app.use(fn) accepts any function with (req, res, next) - the "middleware interface." Webpack\'s plugin system accepts any object with an apply(compiler) method. ESLint accepts objects with rules that implement a specific visitor pattern interface. You don\'t need to extend a base class in any of these - you just implement the expected interface (duck typing). This is why JavaScript frameworks tend to use duck typing rather than class hierarchies: it\'s more flexible, works across module boundaries, and requires less boilerplate.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Phenomenal - you\'ve mastered Polymorphism at full depth!\n\n✅ What is polymorphism - "many forms, one interface"; shapes.forEach(s => s.area()) - caller doesn\'t know or care which shape; without: fragile if/else per type; with: stable caller code, unlimited extensibility\n✅ Four types - ① subtype (extends hierarchy, method override); ② duck typing (just have the right method - no inheritance); ③ ad-hoc (overloading simulation via typeof/instanceof dispatch); ④ parametric (same code for any T - Array.map)\n✅ Subtype polymorphism - PaymentMethod hierarchy; checkout() written once, works for CreditCard/PayPal/Crypto forever; adding new type = zero changes to checkout()\n✅ Dynamic dispatch - method resolved at RUNTIME based on actual type; PrettyLogger.process() inherited from Logger but calls PrettyLogger.format() - Template Method pattern\n✅ for...of - idiomatic polymorphic iteration over any iterable; shapes.forEach(s => s.area()) equivalently\n✅ switch problem - same switch(type) duplicated across calculateArea, draw, serialize - adding type means updating ALL switches; polymorphism: each class owns its logic - callers never check type\n✅ Duck typing - no inheritance needed; just have the right methods; typeof obj.method === "function" is the duck-type check; enables mocking and cross-boundary usage\n✅ Ad-hoc polymorphism - Vector.add(number|Vector|array); factory methods for "constructor overloading" (fromAngle, fromArray, fromObject)\n✅ Built-in hooks - toString() (template literals, concat), valueOf() (arithmetic, comparison), Symbol.toPrimitive (hint-aware: "number"/"string"/"default"), Symbol.iterator (for...of, spread, Array.from)\n✅ switch - the anti-pattern that polymorphism replaces; Replace Conditional with Polymorphism refactoring; Open/Closed Principle: switch = closed for extension, polymorphism = open\n✅ Polymorphic collections - mixed Widget types in one array; forEach/map/filter/reduce work uniformly; base class provides sensible defaults (empty update()) so callers don\'t need duck-type checks\n✅ Protocol polymorphism - assertComparable validates entry; withResource works for any closeable; Symbol.hasInstance for instanceof duck-type checks\n✅ Covariance - DogFactory.create() returns Dog (narrower) - safe; return this in builders is covariant; array invariance - Array<Dog> not safely assignable to Array<Animal>\n✅ Map - dispatch table; Map<event, handlers[]>; command dispatcher; cleaner than switch, more flexible - data-driven polymorphism\n✅ Parametric polymorphism - first<T>, zip<T,U> - one implementation, any element type; TypeScript generics make it explicit; Result<T> pattern for type-safe error handling\n✅ Design patterns - Strategy (swap algorithm object); Observer (multiple listener types with onEvent()); Command (execute/undo polymorphically for undo/redo system)\n✅ DOM polymorphism - handleEvent object for addEventListener; DOM node hierarchy; Thenable protocol (any .then() works with await); AsyncIterator (Symbol.asyncIterator for for await...of)\n✅ Anti-patterns - Refused Bequest (Ostrich.fly() throws = Liskov violation); instanceof inside polymorphic loop; inherit for reuse (Button extends Rectangle); Interface Bloat (add mixin only to classes that need it)\n✅ Array - Array.isArray(), Array.from(iterable), Array.of(...args) - parametric polymorphism over any element type; Array.from(generator) builds polymorphic collections\n✅ Plugin systems - duck typing at architecture level; register({ name, hooks }) pattern; middleware pipeline; Open/Closed at scale - add plugin, touch nothing',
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

export default function OOPPolymorphismLessonPage() {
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
