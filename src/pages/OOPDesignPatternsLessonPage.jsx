import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Are Design Patterns? - Proven Solutions to Recurring Problems 🧰',
    text: 'A design pattern is a named, reusable solution to a problem that comes up again and again in software design. Patterns are not finished code you copy-paste - they are TEMPLATES for how to structure classes and objects to solve a specific kind of problem well.\n\nWhere design patterns come from:\n  In 1994, four authors - Erich Gamma, Richard Helm, Ralph Johnson, and John Vlissides, known\n  collectively as the "Gang of Four" (GoF) - published "Design Patterns: Elements of Reusable\n  Object-Oriented Software," cataloguing 23 patterns observed across real, working systems.\n  They did not INVENT these patterns - they NOTICED that good programmers kept arriving at the\n  same shapes of solution independently, and gave each shape a name.\n\nThe three GoF categories:\n  CREATIONAL  - patterns about how objects get CREATED (Factory, Singleton, Builder, Prototype)\n  STRUCTURAL  - patterns about how objects are COMPOSED (Adapter, Decorator, Facade, Composite)\n  BEHAVIOURAL - patterns about how objects COMMUNICATE (Observer, Strategy, Command, Iterator)\n  This lesson focuses on two of the most widely used CREATIONAL patterns: Factory and Singleton.\n\nWhy learn named patterns at all:\n  SHARED VOCABULARY - saying "just use a Factory here" communicates an entire design instantly\n  to another engineer, instead of re-explaining the idea from scratch every time.\n  PROVEN SOLUTIONS - each pattern has been stress-tested across decades of real software; you\n  inherit that experience instead of re-discovering the same tradeoffs through trial and error.\n  RECOGNIZING THE SHAPE - once you know the patterns, you start noticing them everywhere: in\n  libraries, frameworks, and even problems you have already solved without knowing the name.',
    bullets: [
      '🧰 Design pattern = a NAMED, reusable solution template - not literal code to copy-paste',
      '📖 Gang of Four (1994): Gamma, Helm, Johnson, Vlissides catalogued 23 patterns in 3 categories',
      '🏗️ Creational (Factory, Singleton, Builder) · Structural (Adapter, Facade) · Behavioural (Observer, Strategy)',
      '🗣️ Shared vocabulary: "use a Factory here" communicates a whole design in four words',
    ],
    tip: 'A common trap for newer engineers is pattern-hunting: trying to force a named pattern into code where a simpler, more direct solution would do. Patterns exist to solve SPECIFIC, recurring problems - tight coupling to concrete classes (Factory), needing exactly one shared instance (Singleton), and so on. If you do not currently have the problem a pattern solves, applying it anyway adds indirection without benefit. The right way to learn these two patterns is to first deeply understand the PROBLEM each one solves - then the pattern itself will feel like the obvious answer rather than a rule to memorize.',
  },
  {
    type: 'theory',
    title: 'The Problem Factory Solves - Tight Coupling to `new` 🔗',
    text: 'Every time your code writes `new ConcreteClass(...)` directly, it becomes tightly coupled to that EXACT class. If the class name changes, if construction logic grows complex, or if you need to choose between several related classes at runtime, that `new` call has to be edited everywhere it appears.\n\nThe problem, concretely:\n  function renderShape(type, size) {\n      if (type === "circle")    return new Circle(size);\n      if (type === "square")    return new Square(size);\n      if (type === "triangle")  return new Triangle(size);\n      throw new Error("Unknown shape: " + type);\n  }\n  // If this if/else chain is duplicated in FIVE different files (because five different\n  // features all need to create shapes), adding a new shape type means editing FIVE files -\n  // and forgetting even one of them is a silent, easy-to-miss bug.\n\nWhy this matters as software grows:\n  • Construction logic (validation, defaults, choosing a subclass) gets duplicated everywhere\n    a new ConcreteClass() call appears, instead of living in exactly one place.\n  • Code that creates objects becomes hard to test - you cannot easily substitute a fake Circle\n    when the real Circle class is hardcoded by name inside many unrelated functions.\n  • Adding a new variant (a new shape, a new payment provider, a new file format) means hunting\n    down and editing every `new` call that might need to know about it.\n\nThe Factory pattern\'s core idea:\n  Move ALL the "which concrete class do I construct, and how" logic into ONE place - a factory -\n  so the rest of the codebase asks the factory for an object instead of constructing it directly.\n  This is the same instinct behind Dependency Inversion: depend on a stable thing (the factory\'s\n  interface) instead of many unstable things (every concrete class\'s constructor signature).',
    bullets: [
      '🔗 Problem: scattering `new ConcreteClass()` everywhere tightly couples callers to exact class names',
      '🧬 Duplicated construction logic: validation/defaults/branching repeated in every file that creates objects',
      '🧪 Hard to test: a hardcoded `new Circle()` cannot be swapped for a fake in a unit test',
      '🏭 Factory\'s core idea: move "which class, and how to build it" into ONE place - everyone else just asks',
    ],
    tip: 'It is worth noticing that the Factory pattern is really just the Single Responsibility and Dependency Inversion principles applied specifically to the ACT of creating objects. Construction logic is its own responsibility (deciding which class, validating inputs, applying defaults) - separate from whatever the calling code is actually trying to accomplish (rendering a shape, processing an order). Once you see Factory as "SRP and DIP for object creation," the pattern stops being an arbitrary rule and becomes an obvious consequence of principles you already know.',
  },
  {
    type: 'theory',
    title: 'Simple Factory - A Single, Centralized Creation Point ✨',
    text: 'The simplest version of the pattern, sometimes called a "Simple Factory," is just a single function or static method that encapsulates the branching logic and returns the right kind of object. It is not officially one of the 23 GoF patterns, but it is the natural first step and the most common form you will write day to day.\n\nBefore - scattered branching logic:\n  function renderShape(type, size) {\n      if (type === "circle")   return new Circle(size);\n      if (type === "square")   return new Square(size);\n      if (type === "triangle") return new Triangle(size);\n      throw new Error("Unknown shape: " + type);\n  }\n\nAfter - one Simple Factory, called from everywhere:\n  class ShapeFactory {\n      static create(type, size) {\n          switch (type) {\n              case "circle":   return new Circle(size);\n              case "square":   return new Square(size);\n              case "triangle": return new Triangle(size);\n              default: throw new Error("Unknown shape: " + type);\n          }\n      }\n  }\n\n  // Every feature now goes through the SAME single decision point:\n  const a = ShapeFactory.create("circle", 5);\n  const b = ShapeFactory.create("square", 10);\n\n  // Adding a new shape - edit ONE method, in ONE file, ever again:\n  case "hexagon": return new Hexagon(size);\n\nWhy this already solves most of the original problem:\n  Validation, defaults, and the type-to-class mapping now live in exactly one method. Five\n  features calling ShapeFactory.create() share that ONE implementation - there is no longer\n  any way for them to drift out of sync with each other. Testing renderShape-style code becomes\n  easier too: you can test ShapeFactory.create() once, thoroughly, instead of testing the same\n  branching logic five separate times.',
    bullets: [
      '✨ Simple Factory: one function/static method that owns the "which class, and how" decision',
      '🏭 ShapeFactory.create("circle", 5) - callers never write `new Circle(...)` themselves',
      '➕ Adding a new shape = editing ONE method, in ONE file - no more hunting through five callers',
      '🧪 Test the factory once, thoroughly - every caller automatically benefits from that one tested path',
    ],
    tip: 'A Simple Factory is "just a function with a switch statement," and that simplicity is exactly the point - do not feel like you need a fancier pattern (Factory Method, Abstract Factory) until a Simple Factory genuinely stops being enough. The upgrade triggers are specific: you need DIFFERENT FAMILIES of related objects (Abstract Factory), or you need SUBCLASSES to control which concrete type gets created without the base logic knowing every possible type in advance (Factory Method) - both covered next. Until you hit one of those triggers, a Simple Factory is the right amount of structure.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "A factory's whole job is to centralize calls to __________ in one place - callers ask the factory for an object instead of writing __________ ConcreteClass(...) themselves, scattered across many files.",
    codeParts: ['// A factory centralizes every call to __________ in ONE place:\n\nclass ShapeFactory {\n    static create(type, size) {\n        switch (type) {\n            case "circle":   return ', ' Circle(size);\n            case "square":   return ', ' Square(size);\n            case "triangle": return ', ' Triangle(size);\n            default: throw new Error("Unknown shape: " + type);\n        }\n    }\n}\n\n// Callers never write "', ' Circle(...)" themselves - they ask the factory:\nconst a = ShapeFactory.create("circle", 5);\nconst b = ShapeFactory.create("square", 10);'],
    answer: 'new',
    tiles: ['new', 'static', 'this', 'class'],
  },
  {
    type: 'theory',
    title: 'Factory Method Pattern - Let Subclasses Decide What to Create 🔧',
    text: 'The Factory Method pattern (one of the official 23 GoF patterns) goes a step further than a Simple Factory: instead of one function that knows about EVERY possible class, you define an ABSTRACT factory method on a base class, and let each SUBCLASS decide which concrete class it produces.\n\nThe problem Simple Factory cannot solve cleanly:\n  A Simple Factory needs to know about every possible product type in advance, hardcoded inside\n  its switch statement. But what if entirely new, independent modules - written by other teams,\n  or shipped as plugins - need to add NEW product types without ever editing that switch?\n\nFactory Method - an abstract creator, with concrete creators deciding the product:\n  class DocumentCreator {                       // abstract "Creator"\n      createDocument() { throw new Error("must implement createDocument()"); }   // the factory method\n\n      openAndRender() {                            // a TEMPLATE method that USES the factory method\n          const doc = this.createDocument();        // doesn\'t know or care which concrete class\n          doc.open();\n          return doc.render();\n      }\n  }\n\n  class PdfCreator extends DocumentCreator {\n      createDocument() { return new PdfDocument(); }    // THIS subclass decides: a PDF\n  }\n  class WordCreator extends DocumentCreator {\n      createDocument() { return new WordDocument(); }   // THIS subclass decides: a Word doc\n  }\n  class MarkdownCreator extends DocumentCreator {       // added later, by a different team -\n      createDocument() { return new MarkdownDocument(); } // zero edits to DocumentCreator needed\n  }\n\n  function open(creator) { return creator.openAndRender(); }   // works with ANY creator\n  open(new PdfCreator());\n  open(new MarkdownCreator());   // a brand-new creator the original author never saw\n\nSimple Factory vs Factory Method - the real difference:\n  SIMPLE FACTORY:   ONE class/function knows about ALL product types (a closed, finite list)\n  FACTORY METHOD:    each SUBCLASS knows about exactly ONE product type - the list is OPEN-ENDED,\n                      because adding a new product means adding a new subclass, never editing\n                      the base Creator - this is the Open/Closed Principle in direct action.',
    bullets: [
      '🔧 Factory Method: an ABSTRACT factory method on a base Creator; each SUBCLASS implements it differently',
      '🧩 The template method (openAndRender) uses the factory method without knowing which product it gets',
      '➕ MarkdownCreator added later by a different team - zero edits to DocumentCreator, ever',
      '⚖️ Simple Factory = one closed list of types; Factory Method = open-ended, extended via new subclasses',
    ],
    tip: 'Factory Method is one of the clearest real-world demonstrations of the Open/Closed Principle: DocumentCreator is permanently CLOSED for modification (you never touch it again), while the system as a whole stays OPEN for extension (any team can add MarkdownCreator, ExcelCreator, or a dozen others by writing a brand-new subclass). The "template method" detail - openAndRender() calling the abstract createDocument() - is also a named pattern in its own right (the Template Method pattern): a base class defines the SKELETON of an algorithm, deferring just one customizable step to subclasses.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In the Factory Method pattern, a concrete creator __________ the abstract base Creator and overrides its factory method - new product types are added by writing new subclasses, never by editing the base class.',
    codeParts: ['// A concrete creator __________ the abstract base and overrides the factory method:\n\nclass DocumentCreator {\n    createDocument() { throw new Error("must implement createDocument()"); }\n    openAndRender() {\n        const doc = this.createDocument();\n        doc.open();\n        return doc.render();\n    }\n}\n\nclass PdfCreator ', ' DocumentCreator {\n    createDocument() { return new PdfDocument(); }\n}\nclass MarkdownCreator ', ' DocumentCreator {   // added later - zero edits to DocumentCreator\n    createDocument() { return new MarkdownDocument(); }\n}\n\nfunction open(creator) { return creator.openAndRender(); }   // works with ANY creator that ', ' DocumentCreator'],
    answer: 'extends',
    tiles: ['extends', 'implements', 'creates', 'calls'],
  },
  {
    type: 'theory',
    title: 'Abstract Factory Pattern - Families of Related Objects 🏗️',
    text: 'The Abstract Factory pattern is "a factory of factories." Where Factory Method produces ONE kind of product, Abstract Factory produces a whole FAMILY of related products that are designed to work together - and guarantees you never accidentally mix incompatible objects from different families.\n\nThe problem - UI components that must match within a theme:\n  A "Light" theme button must always pair with a "Light" theme checkbox, never a "Dark" one.\n  Creating each component separately risks accidentally mixing themes by mistake.\n\nAbstract Factory - one factory interface, one concrete factory PER FAMILY:\n  class UIFactory {                                // the ABSTRACT factory interface\n      createButton()   { throw new Error("must implement"); }\n      createCheckbox()  { throw new Error("must implement"); }\n  }\n\n  class LightThemeFactory extends UIFactory {       // produces the ENTIRE light family\n      createButton()   { return new LightButton(); }\n      createCheckbox() { return new LightCheckbox(); }\n  }\n  class DarkThemeFactory extends UIFactory {        // produces the ENTIRE dark family\n      createButton()   { return new DarkButton(); }\n      createCheckbox() { return new DarkCheckbox(); }\n  }\n\n  function buildToolbar(factory) {                  // depends ONLY on the abstract interface\n      const button   = factory.createButton();\n      const checkbox = factory.createCheckbox();\n      return { button, checkbox };                   // GUARANTEED to match - same factory made both\n  }\n\n  const factory = userPrefersDark ? new DarkThemeFactory() : new LightThemeFactory();\n  buildToolbar(factory);   // every component comes from the SAME family - no mixing possible\n\nFactory Method vs Abstract Factory - the real difference:\n  FACTORY METHOD:     ONE factory method, producing ONE kind of product (a document)\n  ABSTRACT FACTORY:    MULTIPLE factory methods on ONE factory object, producing a whole MATCHED\n                        FAMILY of products (a button AND a checkbox that are guaranteed to agree)\n  Abstract Factory is often implemented USING several Factory Methods internally - the two\n  patterns compose naturally rather than competing with each other.',
    bullets: [
      '🏗️ Abstract Factory: "a factory of factories" - produces a whole FAMILY of related, matching objects',
      '🎨 LightThemeFactory and DarkThemeFactory each produce an entire matched set: button + checkbox',
      '🔒 buildToolbar(factory) cannot accidentally mix a light button with a dark checkbox - same factory, same family',
      '⚖️ Factory Method = one product; Abstract Factory = a whole family - and often BUILT FROM several Factory Methods',
    ],
    tip: 'A great way to recognize when you need Abstract Factory rather than several independent Simple Factories is to ask: "could mixing outputs from two different factories accidentally produce an invalid combination?" If creating a LightButton alongside a DarkCheckbox would be a real bug in your application (an inconsistent, broken-looking UI), that is the signal that the related objects form a FAMILY, and a single Abstract Factory per family is what prevents that bug at the design level - rather than relying on every caller remembering to be careful.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'An Abstract Factory is often selected through a __________ method that inspects the current context (like a theme preference) and returns the one concrete factory whose entire family of products should be used together.',
    codeParts: ['// A __________ method picks the right factory for the whole matched family:\n\nclass UIFactory {\n    createButton()   { throw new Error("must implement"); }\n    createCheckbox() { throw new Error("must implement"); }\n}\nclass LightThemeFactory extends UIFactory {\n    createButton()   { return new LightButton(); }\n    createCheckbox() { return new LightCheckbox(); }\n}\nclass DarkThemeFactory extends UIFactory {\n    createButton()   { return new DarkButton(); }\n    createCheckbox() { return new DarkCheckbox(); }\n}\n\nclass ThemeFactoryProvider {\n    ', ' getFactory(theme) {\n        return theme === "dark" ? new DarkThemeFactory() : new LightThemeFactory();\n    }\n}\n\nconst factory = ThemeFactoryProvider.getFactory(userPrefersDark ? "dark" : "light");\n// Every component built from "factory" belongs to the SAME matched family.'],
    answer: 'static',
    tiles: ['static', 'this', 'super', 'new'],
  },
  {
    type: 'theory',
    title: 'The Singleton Pattern - Exactly One Instance, Guaranteed 🔒',
    text: 'The Singleton pattern guarantees that a class has EXACTLY ONE instance for the entire lifetime of the program, and provides one well-known global access point to reach it. It solves a fundamentally different problem than Factory: Factory controls HOW objects are created; Singleton controls HOW MANY of them are ever allowed to exist.\n\nWhen exactly-one genuinely matters:\n  A single connection pool managing a fixed set of database connections, a single application-\n  wide logger writing to one file, a single configuration object loaded once from disk - creating\n  a SECOND instance of any of these would be wasteful, inconsistent, or outright incorrect.\n\nImplementing Singleton - a private constructor guard plus a static accessor:\n  class Database {\n      static #instance;        // the ONE shared instance, private to the class\n      #connection;\n\n      constructor() {\n          if (Database.#instance) {\n              throw new Error("Use Database.getInstance() instead of new Database()");\n          }\n          this.#connection = openExpensiveConnection();   // expensive - should happen ONCE\n      }\n\n      static getInstance() {\n          if (!Database.#instance) {\n              Database.#instance = new Database();         // create lazily, on first request\n          }\n          return Database.#instance;\n      }\n\n      query(sql) { return this.#connection.run(sql); }\n  }\n\n  const db1 = Database.getInstance();\n  const db2 = Database.getInstance();\n  db1 === db2;        // true - the EXACT same object, every time\n  new Database();     // ❌ throws - direct construction is blocked\n\nThe two essential pieces, and why both matter:\n  1. A GUARD inside the constructor (or making the constructor private in languages that support\n     it) prevents anyone from bypassing the pattern with a direct `new Database()` call.\n  2. A STATIC ACCESSOR (getInstance) is the ONE official way to reach the instance - and it can\n     create the instance LAZILY, the first time it is actually needed, rather than always at\n     program startup, which matters if construction is slow or has side effects.',
    bullets: [
      '🔒 Singleton: exactly ONE instance, ever, for the whole running program - plus one global access point',
      '🛡️ Constructor guard: `if (Database.#instance) throw` - blocks anyone from bypassing the pattern with `new`',
      '🚪 static getInstance() - the ONE official door in; creates the instance LAZILY on first call',
      '✅ db1 === db2 - always true; new Database() directly - always throws',
    ],
    tip: 'Lazy initialization (creating the instance only inside getInstance(), the first time it is called) is preferable to eager initialization (creating it immediately when the class is defined) whenever construction is expensive or has side effects - opening a real database connection, reading a large config file from disk. If the Singleton is never actually needed during a particular program run (e.g., a debug-only logger), lazy initialization means that cost is never paid at all. Eager initialization is simpler and fine when construction is cheap and the instance will certainly be needed anyway.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "A Singleton's __________ checks whether the one shared instance already exists and throws if it does - this guard is what stops any code from bypassing the pattern with a direct `new` call.",
    codeParts: ['// The guard inside the __________ blocks anyone from bypassing the Singleton with `new`:\n\nclass Database {\n    static #instance;\n    #connection;\n\n    ', '() {\n        if (Database.#instance) {\n            throw new Error("Use Database.getInstance() instead of new Database()");\n        }\n        this.#connection = openExpensiveConnection();\n    }\n\n    static getInstance() {\n        if (!Database.#instance) Database.#instance = new Database();\n        return Database.#instance;\n    }\n}\n\nconst db1 = Database.getInstance();\nconst db2 = Database.getInstance();\nconsole.log(db1 === db2);   // true\nnew Database();              // throws - the ', ' guard catches the second attempt'],
    answer: 'constructor',
    tiles: ['constructor', 'static', 'getInstance', 'this'],
  },
  {
    type: 'theory',
    title: 'Singleton Variations - Eager, Lazy, and the ES Module Singleton 📦',
    text: 'The private-constructor-plus-getInstance() shape is the classic OOP textbook Singleton, but JavaScript has a second, more idiomatic way to get the exact same guarantee: ES modules are singletons BY DEFAULT, simply because of how the module system works.\n\nThe ES module Singleton - no class ceremony required:\n  // logger.js\n  class Logger {\n      #logs = [];\n      log(message) { this.#logs.push(message); console.log(message); }\n      getHistory()  { return [...this.#logs]; }\n  }\n  export default new Logger();   // construct it ONCE, right here, and export the INSTANCE\n\n  // fileA.js\n  import logger from "./logger.js";\n  logger.log("fileA started");\n\n  // fileB.js\n  import logger from "./logger.js";   // a SEPARATE import statement...\n  logger.log("fileB started");        // ...but it is the SAME logger object as in fileA!\n\nWhy this works - the module registry caches evaluation:\n  A JavaScript module is evaluated EXACTLY ONCE, the first time it is imported anywhere in the\n  program. Every subsequent `import` of that same module file - no matter how many different\n  files import it - receives the SAME cached module object, including the SAME `new Logger()`\n  instance created the first time. The runtime\'s own module loader is doing the Singleton\'s job.\n\nClassic Singleton vs ES Module Singleton - when to use each:\n  CLASS-BASED (getInstance()):  needed when the instance must be created CONDITIONALLY or LAZILY\n                                  based on runtime information not known at import time, or when\n                                  you specifically need to GUARD against `new` being called directly\n  MODULE-BASED (export default new X()):  simpler, more idiomatic in modern JavaScript/TypeScript\n                                  codebases; perfect when the instance can be constructed eagerly,\n                                  with no runtime configuration needed first',
    bullets: [
      '📦 ES modules are singletons automatically - a module is evaluated once, then cached by the loader',
      '✅ export default new Logger() - every importer of logger.js receives the EXACT same object',
      '🆚 Classic getInstance() Singleton: needed for lazy/conditional construction, or to guard against `new`',
      '🆚 Module Singleton: simpler, more idiomatic in modern JS/TS - no class ceremony required at all',
    ],
    tip: 'Module-based singletons are now the dominant style in modern JavaScript and TypeScript codebases specifically because the language gives you the guarantee for free - there is no need to write a private static #instance field and a getInstance() method just to get "exactly one, shared everywhere" when `export default new Thing()` already provides it. Reach for the classic class-based Singleton specifically when you need LAZY creation (the instance should not be built until first actually requested) or when you need to actively PREVENT a direct `new` call somewhere in a large codebase where module boundaries alone would not stop a stray import of the class itself.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "In an ES module Singleton, the module is evaluated exactly once and cached by the runtime's module loader - every later __________ of that same file receives the identical cached instance, never a new one.",
    codeParts: ['// logger.js - constructed ONCE, the moment this module first runs:\nclass Logger {\n    #logs = [];\n    log(message) { this.#logs.push(message); console.log(message); }\n}\nexport default new Logger();\n\n// fileA.js\n', ' logger from "./logger.js";\nlogger.log("fileA started");\n\n// fileB.js - a SEPARATE ', ' statement, but the runtime hands back the SAME cached object:\n', ' logger from "./logger.js";\nlogger.log("fileB started");\n\n// No matter how many files ', ' "./logger.js", there is only ever ONE Logger instance.'],
    answer: 'import',
    tiles: ['import', 'export', 'require', 'clone'],
  },
  {
    type: 'theory',
    title: 'Singleton Pitfalls - Global State, Hidden Coupling, Hard to Test ⚠️',
    text: 'Singleton is simultaneously one of the most-used AND most-criticized of the 23 GoF patterns. Understanding why it earns criticism helps you use it only where its tradeoffs are genuinely worth paying.\n\nPitfall 1 - it is global mutable state, wearing a design-pattern costume:\n  Any code, anywhere in the program, can call Database.getInstance() and mutate shared state.\n  That is exactly the problem global variables cause - Singleton just gives it a respectable name.\n\nPitfall 2 - hidden dependencies:\n  class OrderService {\n      placeOrder(order) {\n          Database.getInstance().save(order);   // ❌ a HIDDEN dependency - not visible in the signature\n      }\n  }\n  // Looking at `new OrderService()` tells you NOTHING about its dependency on Database.\n  // Compare to constructor injection (from the Dependency Inversion lesson), where the\n  // dependency is an explicit, visible parameter: constructor(database) { this.db = database; }\n\nPitfall 3 - hard to test in isolation:\n  Because Database.getInstance() always returns the SAME real instance, a unit test for\n  OrderService cannot easily substitute a fake database - every test that touches OrderService\n  ends up needing a real (or heavily mocked) Database, even if the test has nothing to do with\n  persistence specifically.\n\nThe mitigation - combine Singleton with Dependency Injection:\n  const db = Database.getInstance();         // ONE place in the whole app creates/fetches it -\n  const service = new OrderService(db);        // then it is INJECTED everywhere else, explicitly\n  // Now OrderService\'s dependency is visible in its constructor, and tests can inject a fake:\n  const testService = new OrderService(fakeDatabase);\n  // Singleton still guarantees "exactly one real Database" - but only ONE call site needs to\n  // know that fact; everywhere else just receives whatever was passed in.',
    bullets: [
      '⚠️ Singleton = global mutable state with a respectable design-pattern name - same underlying risks',
      '🙈 Hidden dependency: Database.getInstance() buried inside a method is invisible from the class\'s public signature',
      '🧪 Hard to test: every test touching OrderService needs a real Database unless it is mocked',
      '🛡️ Mitigation: fetch the singleton ONCE at the top, then inject it everywhere else like any other dependency',
    ],
    tip: 'The healthiest modern advice on Singleton is: it is fine to have exactly one Database instance in your whole program - that is often a genuinely correct requirement. What is NOT fine is letting every class reach out and grab that instance for itself via getInstance() calls scattered throughout the codebase. Fetch the singleton in exactly one place - typically your application\'s startup/composition code - and then pass it down explicitly through constructors from there, exactly like the Dependency Inversion Principle recommends. You get the "exactly one" guarantee from Singleton and the testability/visibility benefits of explicit injection at the same time.',
  },
  {
    type: 'theory',
    title: 'Design Patterns in the Real World - Where You Already See Them 🌍',
    text: 'Factory and Singleton are not academic exercises - they appear constantly in the frameworks, runtimes, and libraries you already use every day.\n\nFactory examples you already use:\n  document.createElement("button")     // a FACTORY METHOD - returns the right Element subtype\n  React.createElement(Button, props)   // React\'s factory for virtual DOM nodes\n  Array.from(iterable)                  // a factory that builds an Array from any iterable\n  Object.create(proto)                  // a factory for objects with a specific prototype\n  Intl.NumberFormat("en-US").format     // factory-constructed formatter objects, pre-configured\n\nSingleton examples you already use:\n  window (in browsers) and globalThis   // exactly ONE global object per running page/process\n  A single Redux/Zustand store           // the WHOLE app deliberately shares ONE state container\n  A single instance exported from a logging library - most npm logging packages (e.g. typical\n      "logger" setups) export one pre-configured instance via `export default new Logger()`\n  Node.js\'s `require` cache              // each module file is only ever evaluated once per process\n      - Node\'s CommonJS module system and ES modules both give you Singleton-by-default behaviour\n\nA real combination - a connection POOL acting as both Factory and Singleton:\n  class ConnectionPool {\n      static #instance;\n      #connections = new Map();          // a REGISTRY, keyed by config - combines both patterns\n\n      static getInstance() {              // SINGLETON half - exactly one pool for the whole app\n          if (!ConnectionPool.#instance) ConnectionPool.#instance = new ConnectionPool();\n          return ConnectionPool.#instance;\n      }\n      getConnection(configKey) {          // FACTORY half - creates (or reuses) per key\n          if (!this.#connections.has(configKey)) {\n              this.#connections.set(configKey, createNewConnection(configKey));\n          }\n          return this.#connections.get(configKey);\n      }\n  }\n  // ONE pool (Singleton) that manufactures and caches MANY connections (Factory) - both\n  // patterns, working together, solving two genuinely different problems at once.',
    bullets: [
      '🏭 document.createElement, React.createElement, Array.from, Object.create - Factory patterns you use daily',
      '🔒 window/globalThis, a single Redux store, Node\'s require cache - Singleton patterns you rely on daily',
      '🧩 ConnectionPool: Singleton (exactly one pool) + Factory (creates/caches a connection per key) - combined',
      '🌍 Recognizing these patterns in tools you already use is the fastest way to internalize when to reach for them yourself',
    ],
    tip: 'Notice that the ConnectionPool example answers a question that often confuses learners: "if I need MULTIPLE connections, doesn\'t that mean I cannot use Singleton?" The resolution is that Singleton applies to the POOL itself (exactly one pool manager for the whole application), not to the connections it manufactures (there can be many of those, created and cached by the Factory half of the same class). The two patterns are solving different problems - "how many of THIS coordinating object exist" (Singleton) versus "how are the THINGS it manages created" (Factory) - and combining them is a completely standard, common technique, not a contradiction.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Fantastic - you\'ve mastered the Factory and Singleton design patterns at full depth!\n\n✅ What are design patterns - named, reusable solution TEMPLATES, not literal code; Gang of Four (1994) catalogued 23 patterns in 3 categories: Creational, Structural, Behavioural; shared vocabulary + proven solutions, not a checklist to force everywhere\n✅ The problem Factory solves - scattering `new ConcreteClass()` tightly couples callers to exact class names; duplicated construction logic across files; hard to substitute fakes in tests; Factory = SRP + DIP applied to object creation\n✅ new - a factory\'s whole job is centralizing every `new` call in one place; callers ask the factory instead of constructing directly\n✅ Simple Factory - one function/static method (ShapeFactory.create) owning the "which class, how" decision; adding a new type = editing one method, not hunting through every caller\n✅ Factory Method - abstract factory method on a base Creator; each subclass overrides it to decide the concrete product; MarkdownCreator added later with zero edits to DocumentCreator - Open/Closed Principle in direct action\n✅ extends - concrete creators extend the abstract base Creator and override the factory method; the mechanism that makes Factory Method open-ended\n✅ Abstract Factory - "a factory of factories"; produces a whole MATCHED FAMILY of related objects (LightThemeFactory → button + checkbox); prevents accidentally mixing incompatible objects from different families\n✅ static - an Abstract Factory is often selected via a static method (getFactory) that inspects context (theme, environment) and returns the right concrete factory for the whole family\n✅ Singleton - guarantees exactly ONE instance for the whole program; private/guarded constructor + static getInstance(); lazy initialization defers expensive construction until first actually needed\n✅ constructor - the Singleton\'s guard (`if (#instance) throw`) lives inside the constructor, blocking any direct `new` call from bypassing the pattern\n✅ ES Module Singleton - `export default new Logger()`; the module loader evaluates a module once and caches it; every import of that file receives the IDENTICAL instance - Singleton built into the language itself\n✅ import - every import of the same module file receives the same cached instance; no class ceremony needed for the module-based Singleton\n✅ Singleton pitfalls - global mutable state in disguise; hidden dependencies invisible in a class\'s public signature; hard to substitute fakes in tests; mitigation: fetch the singleton ONCE, then inject it explicitly everywhere else\n✅ Design patterns in the real world - document.createElement/React.createElement/Array.from (Factory); window/Redux store/require cache (Singleton); ConnectionPool combining both: one pool (Singleton) manufacturing many cached connections (Factory)',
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

export default function OOPDesignPatternsLessonPage() {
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
