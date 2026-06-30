import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'The Software Crisis - Why OOP Was Invented 🚨',
    text: 'Object-Oriented Programming was not invented because programmers liked the idea - it was invented because software was failing catastrophically at scale. Understanding the crisis that birthed OOP explains everything about why it is designed the way it is.\n\nThe 1960s–70s software crisis:\n  The term "software crisis" was coined at the 1968 NATO Software Engineering Conference.\n  Projects were failing at an alarming rate:\n  - IBM OS/360 operating system: massively over budget, years late, bug-ridden at release\n  - US Air Force SAGE air-defense system: one of the largest software projects ever - almost unmaintainable\n  - Countless business systems cancelled mid-development after millions spent\n\nFrederick Brooks captured the problem in "The Mythical Man-Month" (1975):\n  "Adding manpower to a late software project makes it later."\n  The reason: code written by 100 developers shares state and logic in ways\n  that create exponentially more complexity, not linearly more.\n\nWhat was going wrong:\n  1. Programs were written as one big sequence of instructions (procedural/imperative)\n  2. Global variables were shared everywhere - change one, break ten things\n  3. GOTO statements created "spaghetti code" - impossible to follow execution flow\n  4. No way to hide complexity - every programmer had to understand the whole system\n  5. Code reuse was copy-paste - same logic duplicated everywhere, bugs duplicated too\n  6. Testing was nearly impossible - functions depended on global state set up elsewhere\n\nThe scale problem:\n  A 100-line program: one person can hold it all in their head\n  A 10,000-line program: one person can understand it with effort\n  A 1,000,000-line program: no single person can understand it\n  A 10,000,000-line program (like Windows): requires ORGANIZATION, not just intelligence\n\nOOP\'s core promise:\n  Divide a large system into self-contained objects.\n  Each object owns its own data and the functions that operate on it.\n  Objects communicate through defined interfaces.\n  No single programmer needs to understand the whole system - just their objects.',
    bullets: [
      '🚨 1968 NATO conference: coined "software crisis" - large programs failing at scale worldwide',
      '📈 Complexity grows faster than size: 10× more code → 100× more possible interactions between parts',
      '🍝 Spaghetti code + global state: the two symptoms that OOP directly attacks',
      '🧩 OOP\'s answer: divide into self-contained objects - each owns its data and behavior',
    ],
    tip: 'The software crisis was not about programmers being bad at math or logic - it was an organizational and structural problem. Even brilliant engineers couldn\'t manage the interactions between thousands of global variables and functions across hundreds of thousands of lines of code. OOP was an engineering solution to an engineering problem: how do you build software systems as large as bridges or airplanes, with the same kind of reliable, modular, testable components that physical engineering relies on? Every feature of OOP - encapsulation, inheritance, polymorphism - directly addresses a specific failure mode of procedural programming at scale.',
  },
  {
    type: 'theory',
    title: 'The Procedural Codebase Problem - Global State Hell 🌐',
    text: 'To truly appreciate OOP, you need to feel the pain of the problem it solves. Let\'s look at what a real procedural codebase looks like as it grows.\n\nA bank account system in procedural style:\n  // Global state - everything accessible everywhere:\n  var accountNumber = 12345;\n  var balance = 1000.0;\n  var ownerName = "Alice";\n  var isLocked = false;\n  var transactionHistory = [];\n\n  // Functions operating on global state:\n  function deposit(amount) {\n      balance = balance + amount;  // directly mutates global\n      transactionHistory.push({ type: "deposit", amount });\n  }\n  function withdraw(amount) {\n      if (amount > balance) { console.log("Insufficient funds"); return; }\n      balance = balance - amount;\n      transactionHistory.push({ type: "withdrawal", amount });\n  }\n  function getBalance() { return balance; }\n\nThis looks fine for ONE account. Now imagine 10,000 accounts:\n  // Which account does balance refer to?\n  // You need arrays or parallel data structures:\n  var balances = [1000, 500, 2500, ...];  // 10000 entries\n  var names    = ["Alice", "Bob", ...];   // parallel array\n  var locked   = [false, false, true, ...];\n  var histories = [[], [], [], ...];      // array of arrays\n\n  function depositToAccount(accountIndex, amount) {\n      balances[accountIndex] += amount;\n      histories[accountIndex].push(...);\n  }\n  // Now: what if you forget to update histories? The arrays get out of sync!\n  // What if two functions modify balances[i] at the same time?\n  // What if someone writes: balances[5] = -99999 accidentally?\n\nThe explosion of problems:\n  1. No protection: balance = -99999 is a valid statement - no invariant enforcement\n  2. Parallel arrays: 5 arrays for one "account" - no grouping, easy to desync\n  3. Naming collision: add Customer later and you also have names[], locked[]...\n  4. Functions scattered: deposit() could be in any of 50 files - hard to find\n  5. Testing: to test withdraw(), you must set up ALL global variables first\n  6. Concurrency: two threads touching balances[i] simultaneously - data corruption\n  7. Extensibility: add "premium accounts" - fork all 20 functions into premium versions\n\nThe procedural programmer\'s only tools:\n  - Functions (group related operations)\n  - Modules/files (group related functions)\n  - Naming conventions (balance_account vs balance_ledger - fragile!)\n  None of these enforce structure - they\'re just conventions that discipline requires.',
    bullets: [
      '🌐 Global state: shared by every function - any code anywhere can corrupt any data at any time',
      '📊 Parallel arrays: no grouping of related data - arrays fall out of sync as code evolves',
      '🔓 No invariant enforcement: balance = -99999 is syntactically valid - logic bugs become data bugs',
      '🧪 Untestable: functions depend on global state set up in a specific sequence before calling',
    ],
    tip: 'The parallel arrays problem illustrates why data grouping matters so much. When you have names[], ages[], emails[], balances[], locked[] - five separate arrays that are conceptually one "account" per index - you\'re one off-by-one error or missing update away from "Alice" having Bob\'s balance. The arrays represent a customer record, but the language doesn\'t know that. OOP\'s solution: a class groups all the related data (name, age, email, balance, locked) and the functions that operate on them into one coherent unit. The language enforces that unit - you can\'t accidentally mix up which balance goes with which name.',
  },
  {
    type: 'theory',
    title: 'Coupling - The Root Cause of Brittle Code 🔗',
    text: 'Coupling measures how much one piece of code depends on the internal details of another. High coupling is the primary reason large procedural codebases become unmaintainable.\n\nWhat coupling means in practice:\n  // TIGHTLY COUPLED: processOrder knows internal details of every subsystem\n  function processOrder(orderId) {\n      var order = orderDB[orderId];           // knows DB structure\n      inventory[order.productId] -= order.qty; // knows inventory structure\n      if (userTiers[order.userId] === "gold") { // knows user tier system\n          order.price *= 0.9;                   // knows pricing rules\n      }\n      emailQueue.push({                         // knows email queue format\n          to: userEmails[order.userId],         // knows user email structure\n          subject: "Order #" + orderId + " confirmed"\n      });\n      payments[orderId] = chargeCard(          // knows payment structure\n          userCards[order.userId], order.price\n      );\n  }\n  // This function touches 6 different global data structures!\n  // Change ANY of them and processOrder might break.\n\nThe dependency graph explosion:\n  With 10 modules each dependent on 3 others:\n  10 modules × 3 dependencies = 30 connections\n\n  But each connection is bidirectional in practice:\n  Change module A → must check all 3 things it touches\n  Each of those may also affect others\n\n  Result: changing one function requires understanding the entire system\n\nCohesion - the opposite goal:\n  // HIGH COHESION: everything in a module is closely related\n  // A "User" module contains: User data + User operations\n  // An "Order" module contains: Order data + Order operations\n  // They communicate through clean interfaces, not shared globals\n\nOOP\'s solution - encapsulation breaks coupling:\n  class Order {\n      #data;  // private - no external access\n\n      constructor(product, qty, user) {\n          this.#data = { product, qty, user, status: "pending" };\n      }\n      process() {\n          // Coordinates internally - no external function touches internals\n          this.#validateInventory();\n          this.#applyDiscount();\n          this.#charge();\n          this.#notify();\n      }\n  }\n  // processOrder() now calls: new Order(p, q, u).process()\n  // Only ONE connection from outside to Order - through its public interface\n\nTypes of coupling (from worst to best):\n  Content coupling:  one module modifies another\'s internals  ← worst\n  Global coupling:   modules share global data\n  Control coupling:  one passes flags to control another\'s logic\n  Data coupling:     modules share only necessary data via parameters  ← best\n  OOP enforces data coupling - the best kind.',
    bullets: [
      '🔗 Coupling: how much one module depends on another\'s internals - high coupling = fragile code',
      '💥 Dependency explosion: change one thing → check everything it touches → check what those touch',
      '🔒 Encapsulation breaks coupling: private internals = no external dependency on implementation details',
      '📊 Cohesion: related things grouped together - OOP keeps data and its operations in the same class',
    ],
    tip: 'Imagine coupling as a spider web. In a tightly coupled procedural system, touching any thread vibrates the whole web. In a well-designed OOP system, each object is an island - you can change its internal implementation completely as long as the public interface (the methods it exposes) stays the same. This is called "programming to an interface, not an implementation." The rest of the system doesn\'t care HOW an Order processes itself - just that when you call order.process(), it works. This makes refactoring, testing, and extending safe and predictable.',
  },
  {
    type: 'theory',
    title: 'Real-World Modeling - Objects Mirror How We Think 🧠',
    text: 'One of OOP\'s most powerful ideas is that it maps naturally to how humans already understand the world. We think in terms of objects - things with properties and behaviors - not in terms of procedures operating on raw data.\n\nHow humans naturally think:\n  When you think about a car, you think:\n  - It has properties: color, speed, fuel level, gear\n  - It has behaviors: accelerate, brake, steer, refuel\n  - It has rules: cannot accelerate above max speed, fuel must be > 0 to move\n  - It communicates: turn signals, dashboard display\n\n  NOT: "there is a global array of speeds indexed by car ID"\n\nNouns and verbs in system design:\n  Step 1 - Read the requirements. Identify the NOUNS:\n  "The system manages Customers who place Orders for Products.\n   Customers have a ShoppingCart. Orders have a payment status.\n   Products have an Inventory. A Warehouse ships Orders."\n\n  Nouns → Classes:\n  Customer, Order, Product, ShoppingCart, Payment, Inventory, Warehouse\n\n  Step 2 - Identify the VERBS (behaviors each noun performs):\n  Customer: register, login, addToCart, checkout\n  Order: place, cancel, ship, refund\n  Product: updatePrice, restock, discontinue\n\nThe power of the natural mapping:\n  // Real world: "Alice added a book to her cart"\n  alice.cart.add(book);  // reads almost like English!\n\n  // Real world: "The warehouse shipped the order"\n  warehouse.ship(order);\n\n  // Real world: "Check if the order is paid"\n  order.isPaid();\n\n  // Each of these reads like a sentence describing the real-world action.\n  // Procedural equivalent:\n  addToCart(aliceCartId, bookId);  // which cart? which book?\n  shipOrder(warehouseId, orderId); // what warehouse? what order?\n  checkOrderPaymentStatus(orderId); // verbose and less clear\n\nDomain-Driven Design (a descendant of this idea):\n  The language of the code should match the language of the business.\n  If the business analyst says "a Customer has a LoyaltyTier that\n  determines their Discount on an Order" - the code should have\n  Customer, LoyaltyTier, Discount, and Order classes.\n  When requirements change, you know exactly which class to modify.\n\nWhy this matters beyond syntax:\n  - Shared vocabulary: developers and non-technical stakeholders\n    can discuss the system using the same class names\n  - Reasoning about behavior: "what does an Order do?" has a clear\n    answer - look at the Order class\n  - Change isolation: "discount rules changed" → open Discount class',
    bullets: [
      '🧠 OOP maps to human thinking: objects have properties (data) and behaviors (methods) like real things',
      '📝 Design from requirements: nouns → classes, verbs → methods - requirements drive the class structure',
      '📖 Code as readable language: alice.cart.add(book) describes the real-world action clearly',
      '🏢 Shared vocabulary: class names match business terms - developers and analysts speak the same language',
    ],
    tip: 'The noun/verb analysis technique for discovering classes is called "noun extraction from requirements" and it\'s a real-world design technique. When you get a requirements document, literally highlight all the nouns - those are your candidate classes. Then for each noun, highlight what it does (verbs) - those are your methods. "A Customer can place an Order for Products in their ShoppingCart" gives you: Customer (place), Order, Product, ShoppingCart. Not every noun becomes a class (articles like "a" and "the" don\'t), but the content nouns almost always do. This keeps code and business logic aligned.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: '__________ is the OOP principle of bundling related data and the methods that operate on that data together inside a single unit (a class), and restricting direct access to the internal data from outside. It is the primary mechanism that breaks tight coupling.',
    codeParts: ['// Without encapsulation (procedural - tightly coupled):\nvar balance = 1000;\nfunction withdraw(amount) {\n    balance -= amount; // anyone can also write: balance = -99999\n}\n\n// With encapsulation (OOP - protected state):\nclass BankAccount {\n    #balance;  // private - cannot be accessed from outside\n\n    constructor(initialBalance) {\n        this.#balance = initialBalance;\n    }\n    withdraw(amount) {\n        if (amount > this.#balance) throw new Error("Insufficient funds");\n        if (amount <= 0) throw new Error("Invalid amount");\n        this.#balance -= amount;\n        // Invariant: balance is ALWAYS >= 0 and changes are ALWAYS validated\n    }\n    get balance() { return this.#balance; }\n}\n\n// This is called __________:\n// 1. Data (#balance) is hidden inside the class\n// 2. Only the class\'s own methods can change it\n// 3. External code can only interact through the public interface\nconst account = new BankAccount(1000);\naccount.withdraw(200);    // OK - goes through validation\naccount.#balance = -9999; // ERROR: private field not accessible'],
    answer: 'Encapsulation',
    tiles: ['Encapsulation', 'Abstraction', 'Inheritance', 'Polymorphism'],
  },
  {
    type: 'theory',
    title: 'Encapsulation - Why Hiding Data Is a Feature, Not a Limitation 🔒',
    text: 'Encapsulation is the most fundamental OOP concept. It means an object owns its data and controls all access to it. External code cannot directly read or write the object\'s internals.\n\nThe invariant protection argument:\n  An invariant is a rule that must ALWAYS be true about an object\'s state.\n  BankAccount invariant: balance >= 0\n  Circle invariant: radius > 0\n  Person invariant: age >= 0 && age <= 150\n\n  Without encapsulation:\n  circle.radius = -5;   // violates invariant - ALLOWED by language\n  person.age = 999;     // impossible in reality - ALLOWED by language\n  account.balance = -1000000;  // illegal overdraft - ALLOWED by language\n\n  With encapsulation:\n  class Circle {\n      #radius;\n      constructor(r) {\n          if (r <= 0) throw new RangeError("Radius must be positive");\n          this.#radius = r;\n      }\n      set radius(r) {\n          if (r <= 0) throw new RangeError("Radius must be positive");\n          this.#radius = r;\n      }\n      get radius() { return this.#radius; }\n      get area()   { return Math.PI * this.#radius ** 2; }\n  }\n  // The Circle class GUARANTEES radius is always positive - forever.\n  // No matter how many files or developers work with Circle, this invariant holds.\n\nThe "change implementation freely" argument:\n  // Version 1: store radius\n  class Circle { #radius; area() { return Math.PI * this.#radius**2; } }\n\n  // Version 2: store area directly (maybe from external measurement)\n  class Circle { #area; area() { return this.#area; } }\n  // External code calling circle.area() NEVER breaks.\n  // The implementation changed; the interface stayed the same.\n\nInformation hiding - reducing cognitive load:\n  When you use a List object, you don\'t need to know:\n  - Whether it\'s backed by an array or a linked list\n  - How much memory it allocates\n  - What its internal pointer structure looks like\n  You only need to know: add(), remove(), get(), size()\n  This is why encapsulation makes programming EASIER - less to think about.\n\nLevels of access in OOP languages:\n  public:    accessible from anywhere\n  protected: accessible from class and subclasses\n  private:   accessible only within the class itself\n  // Java, C++, C#: explicit keywords\n  // JavaScript: # prefix for private fields\n  // Python: _ convention (not enforced), __ name mangling',
    bullets: [
      '🔒 Encapsulation: private data + public interface - class is the only thing that can break its own invariants',
      '✅ Invariant guarantee: validation in setters/constructors runs EVERY time - external code can\'t bypass it',
      '🔄 Free to change implementation: external code uses the interface, not the internals - safe refactoring',
      '🧠 Reduced cognitive load: users of a class only need to understand its public interface, not its internals',
    ],
    tip: 'Encapsulation is sometimes dismissed as "just hiding data" but its real power is the invariant guarantee. A class\'s constructor and setters run validation ONCE and then the class OWNS that guarantee for its entire lifetime. Compare this to procedural code where every function that touches balance must re-validate it - and if one developer forgets to add the check, the invariant breaks. With encapsulation, you validate in ONE place (the class), and that invariant is automatically true for all code that uses the class, forever. This is why OOP makes large systems more reliable: invariants are structurally enforced, not conventionally maintained.',
  },
  {
    type: 'theory',
    title: 'Inheritance - Reuse Without Repetition 🧬',
    text: 'Inheritance solves one of the most painful problems in large codebases: duplicated code. When ten similar classes share 80% of the same logic, maintenance becomes a nightmare.\n\nThe DRY principle (Don\'t Repeat Yourself):\n  "Every piece of knowledge must have a single, unambiguous, authoritative\n   representation within a system." - Andy Hunt & Dave Thomas, The Pragmatic Programmer\n\n  Violation example - duplicated validation logic:\n  function validateEmployee(emp) {\n      if (!emp.name || emp.name.trim() === "") throw new Error("Name required");\n      if (emp.salary < 0) throw new Error("Invalid salary");\n      if (!emp.department) throw new Error("Department required");\n  }\n  function validateManager(mgr) {\n      // COPIED from validateEmployee:\n      if (!mgr.name || mgr.name.trim() === "") throw new Error("Name required");\n      if (mgr.salary < 0) throw new Error("Invalid salary");\n      if (!mgr.department) throw new Error("Department required");\n      // Manager-specific:\n      if (!mgr.reports || mgr.reports.length === 0)\n          throw new Error("Manager must have reports");\n  }\n  // Bug found in name validation? Fix it in TWO places.\n  // Add a new employee type? Copy-paste AGAIN.\n\nInheritance eliminates the duplication:\n  class Employee {\n      constructor(name, salary, department) {\n          if (!name?.trim()) throw new Error("Name required");\n          if (salary < 0) throw new Error("Invalid salary");\n          if (!department) throw new Error("Department required");\n          this.name = name;\n          this.salary = salary;\n          this.department = department;\n      }\n      describe() { return `${this.name} in ${this.department}`; }\n      giveRaise(pct) { this.salary *= (1 + pct / 100); }\n  }\n\n  class Manager extends Employee {\n      constructor(name, salary, department, reports) {\n          super(name, salary, department);  // reuses ALL of Employee\'s validation!\n          if (!reports?.length) throw new Error("Manager needs reports");\n          this.reports = reports;\n      }\n      describe() { return `${super.describe()} (manages ${this.reports.length})`; }\n  }\n\n  class Contractor extends Employee {\n      constructor(name, salary, department, endDate) {\n          super(name, salary, department);  // same base validation!\n          this.endDate = endDate;\n      }\n  }\n\nThe inheritance hierarchy captures real-world relationships:\n  Animal → Dog, Cat, Bird\n  Vehicle → Car, Truck, Motorcycle\n  Shape → Circle, Rectangle, Triangle\n  Employee → Manager, Engineer, Contractor, Executive\n\nWhat gets inherited:\n  - All public and protected methods\n  - All public and protected fields\n  - The constructor can be called via super()\n  - Subclass can override any method (extend or replace behavior)',
    bullets: [
      '🧬 Inheritance: subclass gets all parent\'s behavior automatically - base class logic maintained in ONE place',
      '✅ DRY principle: bug fixed in Employee.giveRaise() → fixed for Manager, Contractor, Executive too',
      '⬆️  super(): call parent constructor to reuse initialization and validation code',
      '🌳 Is-a relationship: Manager IS-A Employee - inheritance models this real-world relationship',
    ],
    tip: 'Inheritance is powerful but it\'s also the most misused OOP feature. The key test before using inheritance is the "is-a" test: is a Manager truly an Employee? Yes - every Manager IS an Employee. Is a Dog truly an Animal? Yes. But is a Car truly a Vehicle? Depends - is a Boat a Vehicle? Maybe not if your Vehicle class assumes wheels. Inheritance should model genuine "is-a" relationships from the domain. The most common mistake is using inheritance for code reuse alone: "Stack has some Array methods I want" - that doesn\'t mean Stack should extend Array. For reuse without is-a, use composition (covered in a later lesson).',
  },
  {
    type: 'theory',
    title: 'Polymorphism - One Interface, Many Behaviors 🎭',
    text: 'Polymorphism means "many forms." It lets you write code that works with a general type, while the actual behavior is determined by the specific object at runtime. This is what makes OOP systems extensible without modification.\n\nThe problem without polymorphism:\n  // Every time you add a new shape, you must modify this function:\n  function calculateTotalArea(shapes) {\n      let total = 0;\n      for (const s of shapes) {\n          if (s.type === "circle") {\n              total += Math.PI * s.radius ** 2;\n          } else if (s.type === "rectangle") {\n              total += s.width * s.height;\n          } else if (s.type === "triangle") {\n              total += 0.5 * s.base * s.height;\n          }\n          // Adding Hexagon? Must edit THIS function.\n          // Adding Pentagon? Must edit THIS function.\n          // This file is touched every time a new shape is added.\n      }\n      return total;\n  }\n\nPolymorphism - the same code works for ALL shapes:\n  class Shape {\n      area() { throw new Error("Subclass must implement area()"); }\n  }\n  class Circle    extends Shape { area() { return Math.PI * this.r ** 2; } }\n  class Rectangle extends Shape { area() { return this.w * this.h; } }\n  class Triangle  extends Shape { area() { return 0.5 * this.b * this.h; } }\n  class Hexagon   extends Shape { area() { return (3*Math.sqrt(3)/2) * this.s**2; } }\n\n  function calculateTotalArea(shapes) {\n      return shapes.reduce((sum, s) => sum + s.area(), 0);\n      // This function NEVER CHANGES when new shapes are added!\n  }\n\n  // Works for any Shape subclass:\n  const shapes = [new Circle(5), new Rectangle(4,6), new Hexagon(3)];\n  calculateTotalArea(shapes);  // 78.54 + 24 + 23.38 = 125.92\n\nThe Open/Closed Principle (OCP):\n  "Software entities should be open for extension but closed for modification."\n  Polymorphism enables this:\n  - OPEN for extension: add new Shape subclasses anytime\n  - CLOSED for modification: calculateTotalArea never changes\n\nRuntime polymorphism (dynamic dispatch):\n  // The same method name dispatches to different implementations:\n  const s: Shape = new Circle(5);  // runtime type: Circle\n  s.area();  // calls Circle\'s area() - determined at RUNTIME, not compile time\n\nDuck typing polymorphism (JavaScript, Python):\n  // Doesn\'t even need a class hierarchy - just the same method name:\n  function makeNoise(animals) {\n      animals.forEach(a => a.speak());\n  }\n  // Works for any object with a speak() method:\n  makeNoise([new Dog(), new Cat(), new Duck(), { speak() { return "Hi!"; } }]);',
    bullets: [
      '🎭 Polymorphism: same method name, different behavior per class - one interface, many implementations',
      '🔓 Open/Closed Principle: extend behavior by adding classes, not modifying existing code',
      '⚡ Dynamic dispatch: runtime determines WHICH implementation to call based on actual object type',
      '🦆 Duck typing: if it has the right methods, it works - no inheritance required in dynamic languages',
    ],
    tip: 'Polymorphism is what enables frameworks and plugins. When a game engine calls entity.update() on every game object, it doesn\'t need to know if it\'s a Player, Enemy, Bullet, or Tree - each class implements update() differently but the engine\'s loop never changes. When a serialization library calls obj.serialize(), it works for any class that implements serialize(). This "write code that works with any type that fulfills a contract" pattern scales infinitely. The calculateTotalArea example never needs to change even if you add 100 new shape types. That\'s the power: code that is automatically extensible without being modified.',
  },
  {
    type: 'theory',
    title: 'Abstraction - Managing Complexity by Hiding It 🎯',
    text: 'Abstraction means focusing on WHAT an object does rather than HOW it does it. It is the mechanism that lets programmers build on top of complex systems without being overwhelmed by them.\n\nAbstraction in everyday life:\n  You drive a car without knowing how the engine works.\n  You use a microwave without understanding electromagnetic radiation.\n  You call a function without reading its source code.\n  The INTERFACE is simple; the IMPLEMENTATION is complex and hidden.\n\nAbstraction in OOP - the two forms:\n\n1. Abstract classes - "partial blueprint":\n   abstract class Animal {\n       abstract speak(): string;  // subclass MUST implement this\n       breathe()  { return "inhale → exhale"; }  // common behavior defined here\n       eat(food)  { this.hunger -= food.calories; }\n   }\n   // You cannot create: new Animal() - it\'s abstract, incomplete\n   // You CAN create: new Dog(), new Cat() - they\'re concrete\n\n2. Interfaces - "pure contract":\n   interface Serializable {\n       serialize(): string;    // implement this\n       deserialize(s: string): void;  // and this\n   }\n   // Any class that implements Serializable guarantees these methods exist\n   // No shared implementation - just a contract\n\nAbstraction levels in a real system:\n  // Level 1 (very abstract) - what the user sees:\n  paymentProcessor.charge(order);\n\n  // Level 2 - what PaymentProcessor knows:\n  class PaymentProcessor {\n      charge(order) {\n          const token = this.tokenizeCard(order.card);\n          return this.gateway.submit(token, order.total);\n      }\n  }\n\n  // Level 3 - what the gateway knows:\n  class StripeGateway {\n      submit(token, amount) { /* HTTP to Stripe API */ }\n  }\n\n  // Level 4 - what HTTP knows: TCP/IP sockets...\n  // Each layer abstracts the one below it.\n\nWhy abstraction matters for team development:\n  Developer A: writes PaymentGateway implementation\n  Developer B: writes ShoppingCart using PaymentGateway interface\n  Developer C: writes UI layer\n\n  They work simultaneously - B and C don\'t need A to finish first.\n  They only need the INTERFACE (what methods exist, what they do).\n  A can change the entire implementation of PaymentGateway later\n  and B and C\'s code works unchanged - as long as the interface is kept.',
    bullets: [
      '🎯 Abstraction: use complex systems through simple interfaces - drive a car without knowing the engine',
      '📐 Abstract classes: partial blueprint - defines what subclasses must implement (abstract methods)',
      '📋 Interfaces: pure contract - any class implementing it guarantees those methods exist',
      '🏗️  Layered abstraction: each layer uses the one below via an interface - enables parallel development',
    ],
    tip: 'The most practical benefit of abstraction is that it decouples the PACE of development. In a team of 10 developers, without abstraction, developer 2 can\'t start until developer 1 finishes the layer below them. With abstraction, you first design the interfaces (the contracts between layers), then all developers implement their layer simultaneously - each faking the layers they depend on. This is called "contract-first" or "interface-first" design and it\'s how large systems (operating systems, cloud platforms, enterprise software) are built by teams of hundreds. The interface design meeting is worth more than the implementation time.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: '__________ allows a subclass to reuse code from a parent class, establishing an "is-a" relationship. The child class inherits all public methods and properties, can override them, and can add its own using the extends keyword.',
    codeParts: ['// Without __________ - duplicated validation in every employee type:\nfunction createEngineer(name, salary, dept, techStack) {\n    if (!name) throw new Error("Name required");\n    if (salary < 0) throw new Error("Invalid salary");\n    // ... same validation repeated in createManager, createIntern, etc.\n}\n\n// With __________ - base validation written ONCE in parent:\nclass Employee {\n    constructor(name, salary, dept) {\n        if (!name?.trim()) throw new Error("Name required");\n        if (salary < 0)   throw new Error("Invalid salary");\n        this.name = name; this.salary = salary; this.dept = dept;\n    }\n    describe() { return `${this.name}, ${this.dept}`; }\n    giveRaise(pct) { this.salary *= (1 + pct / 100); }\n}\n\n// Engineer uses __________ to get all Employee behavior automatically:\nclass Engineer extends Employee {\n    constructor(name, salary, dept, techStack) {\n        super(name, salary, dept);  // reuse parent validation\n        this.techStack = techStack; // add Engineer-specific data\n    }\n    describe() { return `${super.describe()} [${this.techStack.join(",")}]`; }\n}\n\nconst eng = new Engineer("Alice", 95000, "Backend", ["JS","Python"]);\neng.giveRaise(10);  // inherited from Employee - works without rewriting!'],
    answer: 'Inheritance',
    tiles: ['Inheritance', 'Encapsulation', 'Composition', 'Abstraction'],
  },
  {
    type: 'theory',
    title: 'History of OOP - From Simula to Modern Languages 📜',
    text: 'Object-Oriented Programming did not appear overnight. It evolved over decades as programmers discovered better ways to organize growing codebases.\n\nSimula 67 - the first OOP language (1967):\n  Created by Ole-Johan Dahl and Kristen Nygaard at the Norwegian Computing Center.\n  Built to simulate physical systems (ships, factories).\n  Introduced: classes, objects, inheritance, and virtual methods.\n  The name "Simula" reflects its original purpose - simulation.\n\n  Key insight: "Why not model the simulation as objects that mirror\n  real-world entities?" A ship object, a dock object, a cargo object.\n  Each simulates its own behavior. The program emerges from their interaction.\n\nSmalltalk - pure OOP (1972, Xerox PARC):\n  Created by Alan Kay (who coined the term "object-oriented programming").\n  Alan Kay\'s original vision: "The big idea is \'messaging\'."\n  In Smalltalk: EVERYTHING is an object. Numbers, booleans, classes themselves.\n  Influenced: Objective-C, Ruby, and the GUI paradigm (the Xerox Star desktop!).\n\n  Alan Kay later said he regretted emphasizing "objects" over "messaging":\n  "OOP to me means only messaging, local retention and protection and hiding\n  of state-process, and extreme late-binding of all things."\n\nC++ - pragmatic OOP (1979, Bjarne Stroustrup):\n  Started as "C with Classes" - added OOP to C while keeping its performance.\n  Made OOP mainstream in systems programming (games, OS, databases).\n  Introduced: multiple inheritance, templates, operator overloading.\n  The first OOP language to be widely used in industry (1980s–90s).\n\nJava - OOP with platform independence (1995, Sun Microsystems):\n  "Write once, run anywhere" - the JVM abstracted the OS.\n  Made OOP the dominant paradigm for enterprise software.\n  Everything is inside a class - even main() must be in a class.\n  Popularized: interfaces, abstract classes, design patterns, garbage collection.\n\nModern era - OOP + other paradigms:\n  Python (1991): OOP + procedural + functional - flexible\n  C# (2000): similar to Java, Microsoft ecosystem\n  Kotlin (2011): OOP + functional on the JVM\n  Swift (2014): OOP + functional, type-safe\n  TypeScript (2012): adds OOP type system to JavaScript\n  Rust (2015): no classes, but traits - "OOP-inspired without inheritance"',
    bullets: [
      '🏛️  1967 Simula: first OOP language - classes, objects, inheritance to model simulations',
      '💬 1972 Smalltalk: Alan Kay coins "OOP" - everything is an object, message-passing is central',
      '⚙️  1979 C++: OOP in systems programming - made OOP mainstream in industry',
      '☕ 1995 Java: "write once run anywhere" - OOP dominates enterprise; everything is a class',
    ],
    tip: 'Alan Kay, who coined the term "object-oriented programming," often says he regrets the name because it focuses attention on objects rather than messaging. His original vision was inspired by biological cells - each cell is self-contained, communicates via chemical messages, can be replaced without the body knowing the implementation details, and the body (program) emerges from millions of cells interacting. He was thinking of an internet-scale program where components ran on different machines, sent messages, and were independently replaceable. What we call OOP today is a simplified version of that vision - but understanding the original intent (messaging, encapsulation, late-binding) helps explain why these features are what they are.',
  },
  {
    type: 'theory',
    title: 'Procedural vs OOP - A Direct Comparison 🔄',
    text: 'The clearest way to understand why OOP exists is to implement the same system both ways and compare what happens as it grows.\n\nBank account - Procedural (everything works at small scale):\n  var balance = 1000;\n  var transactions = [];\n\n  function deposit(amount) {\n      balance += amount;\n      transactions.push({ type: "deposit", amount, date: new Date() });\n  }\n  function withdraw(amount) {\n      if (amount > balance) { return false; }\n      balance -= amount;\n      transactions.push({ type: "withdraw", amount, date: new Date() });\n      return true;\n  }\n  function getBalance() { return balance; }\n\nNow add multiple accounts - procedural falls apart:\n  // Must change EVERYTHING to support multiple accounts:\n  var balances = {};\n  var transactions = {};\n  function deposit(accountId, amount) { balances[accountId] += amount; }\n  function withdraw(accountId, amount) { ... }  // ALL functions get a new param\n  // Every calling site must be updated. What if you have 200 functions?\n\nBank account - OOP (scales naturally):\n  class BankAccount {\n      #balance;\n      #transactions = [];\n\n      constructor(initialBalance) {\n          this.#balance = initialBalance;\n      }\n      deposit(amount) {\n          this.#balance += amount;\n          this.#transactions.push({ type:"deposit", amount, date: new Date() });\n      }\n      withdraw(amount) {\n          if (amount > this.#balance) return false;\n          this.#balance -= amount;\n          this.#transactions.push({ type:"withdraw", amount, date: new Date() });\n          return true;\n      }\n      get balance()      { return this.#balance; }\n      get history()      { return [...this.#transactions]; }\n  }\n\n  // Multiple accounts - trivial:\n  const alice = new BankAccount(1000);\n  const bob   = new BankAccount(500);\n  alice.deposit(200);  // affects ONLY alice\'s balance\n  bob.withdraw(100);   // affects ONLY bob\'s balance\n\nKey comparison:\n  Procedural                  Object-Oriented\n  ──────────────────────────  ─────────────────────────────\n  Data scattered globally     Data owned by objects\n  Functions anywhere in code  Methods live with their data\n  1 account: fine             1 account: fine\n  1000 accounts: chaos        1000 accounts: new BankAccount() × 1000\n  Adding a field: update ALL  Adding a field: update the class\n  Testing: set up globals     Testing: create an instance',
    bullets: [
      '📊 Procedural scales poorly: multiple accounts require changing EVERY function signature',
      '🏗️  OOP scales naturally: new BankAccount() × 1000 - each owns its own data, no conflicts',
      '🧪 Testing OOP: create an instance with known state - no global setup required',
      '📦 Adding features: add to the class - all instances get the new behavior automatically',
    ],
    tip: 'The "adding a new account" example illustrates the fundamental difference in scalability. In procedural code, the data model (globals) and the operations (functions) are separate - so adding a new concept (multiple accounts) requires touching every function that touches account data. In OOP, the data model and operations are bundled together in the class - adding multiple accounts is just creating multiple instances of the same class. This is why OOP is sometimes described as "organizing code around data" rather than "organizing code around operations." The data structure becomes the primary organizing principle.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: '__________ means an object or method can take many forms - the same method call produces different behavior depending on which specific subclass it is called on. It allows code to work with a general type while the specific behavior is determined at runtime.',
    codeParts: ['// This is __________ in action:\n// One method name ("speak"), different behavior per class.\n\nclass Animal {\n    speak() { throw new Error("Subclass must implement speak()"); }\n}\nclass Dog  extends Animal { speak() { return "Woof!"; } }\nclass Cat  extends Animal { speak() { return "Meow!"; } }\nclass Duck extends Animal { speak() { return "Quack!"; } }\n\n// __________ lets this single function work for ALL animal types:\nfunction makeAllSpeak(animals) {\n    return animals.map(a => a.speak());\n    // The runtime decides WHICH speak() to call based on actual type.\n    // No if/else needed. No switch needed.\n    // Adding Cow later? Zero changes to makeAllSpeak.\n}\n\nconst animals = [new Dog(), new Cat(), new Duck()];\nconsole.log(makeAllSpeak(animals));  // ["Woof!", "Meow!", "Quack!"]\n\n// This is the Open/Closed Principle enabled by __________:\n// OPEN for extension (add new Animal subclasses)\n// CLOSED for modification (makeAllSpeak never changes)'],
    answer: 'Polymorphism',
    tiles: ['Polymorphism', 'Encapsulation', 'Inheritance', 'Abstraction'],
  },
  {
    type: 'theory',
    title: 'When OOP Shines - Ideal Use Cases ✨',
    text: 'OOP is not universally the best paradigm - but there are domains where it is demonstrably superior to alternatives.\n\n1. Modeling complex domains with rich state:\n   Business applications: Customer, Order, Product, Invoice, Payment\n   These real-world entities have state (data) and behavior (rules)\n   OOP maps directly to domain expert vocabulary - "a Customer places an Order"\n   When requirements change ("add LoyaltyPoints to Customer") the change\n   is localized to the Customer class, not spread across 50 functions.\n\n2. GUI frameworks and components:\n   Button, TextField, Dropdown, Modal, Form - each is a self-contained widget\n   Each has: appearance (data) + behavior (event handlers) + lifecycle (show/hide)\n   Inheritance: BaseComponent → InputComponent → TextField, NumberField\n   Every major GUI framework (Qt, Swing, WinForms, iOS UIKit) is OOP at its core\n   React components are OOP-inspired even in their functional form\n\n3. Game development:\n   Game entities: Player, Enemy, Projectile, Obstacle, PowerUp\n   Each entity has: position, velocity, health (state)\n   Each entity has: update(), render(), handleCollision() (behavior)\n   Polymorphism: game loop calls entity.update() for ALL entities - different behavior per type\n   Inheritance: Enemy → Goblin, Dragon, Boss - shared movement code, different attacks\n\n4. Large-team software development:\n   APIs as interfaces: Team A implements PaymentGateway; Team B uses it via interface\n   Teams can work in parallel without stepping on each other\n   Code reviews are easier: "what does this class do?" has a focused answer\n   Module boundaries enforced by class visibility (private/public)\n\n5. Frameworks and extensible libraries:\n   Template Method pattern: framework defines the algorithm skeleton\n   Subclasses plug in specific behavior at defined extension points\n   Examples: ORMs (extend BaseModel), test frameworks (extend TestCase),\n   web frameworks (extend Controller, View, Model)',
    bullets: [
      '🏢 Domain modeling: Customer, Order, Payment - OOP maps code to business vocabulary naturally',
      '🖥️  GUI components: Button, Modal, Form - each is stateful, has behavior and lifecycle',
      '🎮 Game entities: Player, Enemy, Bullet - polymorphic update()/render() loop across all types',
      '👥 Large teams: interface contracts let parallel development without coupling to implementations',
    ],
    tip: 'The most telling indicator that OOP is the right choice: when you\'re building something that a non-programmer could naturally describe using nouns. "A Customer has a ShoppingCart. When they Checkout, Orders are created for each Product." Every bolded word is a class candidate. When you\'re building a system whose requirements sound like a story about objects interacting, OOP will produce code that reads like that story. When the requirements are computational ("transform this JSON through 5 pipeline steps"), functional programming might be clearer. Match the paradigm to the problem.',
  },
  {
    type: 'theory',
    title: 'When OOP Is Overkill - The Downsides ⚠️',
    text: 'OOP is a powerful tool with real costs. Knowing when NOT to use it is as important as knowing when to use it.\n\nOver-engineering - the enterprise Java problem:\n  // "FizzBuzz" in enterprise OOP - satirized by David Raganato:\n  // (Actual enterprise codebases have patterns like this)\n\n  interface FizzBuzzInputProvider {\n      int[] getInput();\n  }\n  interface FizzBuzzOutputHandler {\n      void handle(String output);\n  }\n  interface DivisibilityStrategy {\n      boolean test(int n);\n      String label();\n  }\n  class FizzStrategy implements DivisibilityStrategy { ... }\n  class BuzzStrategy implements DivisibilityStrategy { ... }\n  class FizzBuzzOrchestrator {\n      private List<DivisibilityStrategy> strategies;\n      private FizzBuzzInputProvider input;\n      private FizzBuzzOutputHandler output;\n      // ... 100 more lines\n  }\n\n  // The non-OOP solution:\n  for (let i = 1; i <= 100; i++)\n      console.log(i%15===0?"FizzBuzz":i%3===0?"Fizz":i%5===0?"Buzz":i);\n  // 1 line. The OOP version solved a problem that didn\'t exist.\n\nReal costs of OOP:\n  1. Verbosity: simple operations need class + constructor + methods\n  2. Overhead: object allocation, vtable dispatch, GC pressure\n  3. Deep hierarchies: 6-level inheritance chains become incomprehensible\n  4. The Gorilla/Banana problem (Joe Armstrong, Erlang creator):\n     "You want a banana, but you get a gorilla holding the banana\n      and the entire jungle."\n     Inheriting a class means inheriting ALL its behavior - even unwanted parts.\n  5. Rigid hierarchies: wrong abstraction chosen early → painful refactoring later\n  6. Shared mutable state: objects mutate each other → concurrency bugs\n\nWhen functional/procedural is better:\n  - Data transformation pipelines: parse → validate → transform → serialize\n    [data].filter(isValid).map(transform).reduce(accumulate) - no classes needed\n  - Stateless operations: mathematical computations, pure functions\n  - Small scripts: less than 200 lines of single-purpose code\n  - Concurrent/parallel systems: immutable data (functional) eliminates shared-state bugs\n  - Event stream processing: stream of events → transformed outputs\n\nThe modern pragmatic approach:\n  Most languages (Python, Kotlin, TypeScript, Swift, Rust) support BOTH.\n  Use OOP for stateful domain objects.\n  Use functional for data transformations.\n  Mix as needed - this is not a religious war.',
    bullets: [
      '⚠️  Over-engineering: wrapping trivial logic in layers of classes and interfaces creates complexity, not clarity',
      '🍌 Gorilla/Banana: inheriting a class means inheriting everything - often more than you wanted',
      '📊 Rigid hierarchies: wrong abstraction baked in early = expensive refactoring as requirements evolve',
      '⚡ Functional alternatives: pipelines, pure functions, streams - better than OOP for data transformation',
    ],
    tip: 'The "right tool for the job" philosophy applies to paradigms too. A rule of thumb: use classes when you have data that changes over time (state) and operations that must maintain invariants on that state. Use functions when you\'re transforming data from one form to another (stateless operations). A banking system is stateful - BankAccount needs OOP. A data analysis script that reads a CSV, filters rows, calculates averages, and writes output is a pipeline - pure functions are clearer. The best codebases mix both: OOP for the domain model, functional for the data processing.',
  },
  {
    type: 'theory',
    title: 'State Management - OOP\'s Most Practical Value 📦',
    text: 'The core practical value of OOP is managing state safely. State (data that changes over time) is what makes programs useful and what makes them hard to get right.\n\nWhat state means in programs:\n  Stateful: shopping cart contents, user login status, game score, file position\n  Stateless: a mathematical function (sin, cos), a string formatter\n\n  Stateful code is inherently harder:\n  - The same function can return different results depending on current state\n  - Bugs depend on the SEQUENCE of operations, not just individual calls\n  - Concurrent access to shared state causes race conditions\n\nOOP\'s approach - objects own their state:\n  // Each object is a "state machine" - its methods transition it between valid states\n  class TrafficLight {\n      #state = "red";\n      #cycle = ["red", "green", "amber"];\n\n      advance() {\n          const idx = this.#cycle.indexOf(this.#state);\n          this.#state = this.#cycle[(idx + 1) % this.#cycle.length];\n      }\n      get current()   { return this.#state; }\n      get canGo()     { return this.#state === "green"; }\n  }\n  // Traffic light is ALWAYS in a valid state - red, green, or amber.\n  // No external code can put it in state "purple" or "stopped".\n  // All state transitions go through advance() - one validated path.\n\nLocalized mutation - knowing WHERE state changes:\n  // Procedural: state scattered across 50 functions\n  // When the balance is wrong: it could have been changed in any of 50 places!\n  function deposit()  { balance += amount; }  // file 1\n  function charge()   { balance -= fee; }     // file 15\n  function refund()   { balance += amount; }  // file 30\n  function adjust()   { balance = newVal; }   // file 47 - the bug is here!\n\n  // OOP: state only changes inside BankAccount methods\n  // When the balance is wrong: it was changed in BankAccount.js - period.\n  // Debugging scope: 1 file instead of all 50 files.\n\nObject lifecycle - state with a clear beginning and end:\n  const session = new UserSession(user);\n  session.addItem(product);      // modify state\n  session.applyDiscount(code);   // modify state\n  const order = session.checkout(); // final state transition\n  session.end();                 // cleanup\n  // session is garbage-collected - state goes away cleanly\n\nComparison with global state:\n  Global mutable state: "anything can change anything" - debugging nightmare\n  OOP encapsulated state: "only these methods change this data" - debuggable',
    bullets: [
      '📦 Objects own state: all mutations to an object\'s data go through its methods - no surprises',
      '🚦 State machine: an object is always in a valid state - transitions through validated methods only',
      '🔍 Localized mutation: "balance is wrong" → look in BankAccount class - not all 50 files',
      '♻️  Lifecycle: object created → state transitions → garbage collected - clean start and end',
    ],
    tip: 'Thinking of objects as state machines is one of the most powerful mental models in software design. A TrafficLight can be in state {red, green, amber}. A Connection can be {disconnected, connecting, connected, error}. An Order can be {draft, submitted, paid, shipped, delivered, cancelled}. Each state has rules: you can\'t ship a draft order; you can\'t cancel a delivered order. By encoding these as a state machine inside a class (with private state and public transition methods), you make illegal state transitions impossible. The class becomes a specification of valid behavior, not just a code organizer.',
  },
  {
    type: 'theory',
    title: 'Large Codebases - OOP as Organizational Architecture 🏗️',
    text: 'One of OOP\'s biggest practical benefits is how it structures large codebases across teams, files, and time.\n\nPackage/module structure mirrors class hierarchy:\n  src/\n  ├── domain/          ← core business objects\n  │   ├── Customer.js\n  │   ├── Order.js\n  │   └── Product.js\n  ├── services/        ← business logic coordinating domain objects\n  │   ├── OrderService.js\n  │   └── PaymentService.js\n  ├── repositories/    ← data access layer\n  │   ├── CustomerRepository.js\n  │   └── OrderRepository.js\n  └── api/             ← external interface\n      └── routes.js\n  // This structure (Domain, Service, Repository) emerges naturally from OOP\n  // A new developer can navigate to the right place immediately\n\nOwnership and responsibility:\n  // "Who is responsible for calculating order totals?"\n  // Procedural answer: "Uh... let me grep for calculateTotal across 200 files"\n  // OOP answer: "Order class - look in Order.js"\n\n  // "Who can change the discount rules?"\n  // Procedural: "Whoever finds all the discount logic scattered across files"\n  // OOP: "Only Discount class / Order.applyDiscount() - it\'s encapsulated"\n\nInterfaces as API contracts between teams:\n  // Team A owns PaymentGateway. They publish this interface:\n  interface PaymentGateway {\n      charge(amount: number, token: string): Promise<ChargeResult>;\n      refund(chargeId: string, amount: number): Promise<RefundResult>;\n  }\n  // Team A can refactor their implementation endlessly.\n  // Team B uses the interface - they don\'t need to wait for A to finish.\n  // Team C writes tests using a FakePaymentGateway that implements the same interface.\n\nVersion control benefits:\n  // Each class is typically in its own file.\n  // Git blame on Order.js shows who changed order logic.\n  // Pull request for Order.js only affects order behavior - easy review.\n  // Merge conflicts in Cart.js don\'t affect Order.js - independent changes.\n\nOnboarding new developers:\n  // New dev task: "fix the bug where orders aren\'t getting discounts correctly"\n  // Step 1: look at Order class - find applyDiscount() method\n  // Step 2: look at Discount class - understand discount rules\n  // They don\'t need to read 200 files of procedural code\n  // The class structure provides a MAP of the codebase',
    bullets: [
      '📁 Structure: Domain / Service / Repository layers emerge naturally from OOP class design',
      '👤 Ownership: "who owns discount logic?" → Discount class - clear, not grep-across-200-files',
      '🤝 Interfaces as contracts: Team A implements, Team B consumes - parallel development enabled',
      '🗺️  Onboarding map: class names and structure guide new developers to the right code quickly',
    ],
    tip: 'The "single responsibility" discovery is one of OOP\'s most practical benefits in team settings. When you ask "where does the bug live?", the answer in a well-designed OOP codebase is always "in the class responsible for that behavior." When the answer is "anywhere in these 50 files," you have either a poorly designed OOP codebase or a procedural one. The act of designing classes forces you to MAKE a decision about responsibility - which is a decision you must make anyway, but in procedural code you can defer it until the codebase is too tangled to reorganize.',
  },
  {
    type: 'theory',
    title: 'OOP vs Functional Programming - Different Philosophies 🔀',
    text: 'OOP and Functional Programming (FP) are fundamentally different approaches to organizing programs. Understanding both helps you choose when to use each.\n\nThe core philosophical difference:\n  OOP: "Model the world as objects that have STATE and BEHAVIOR."\n        Computation = objects sending messages, changing state.\n\n  FP:  "Model the world as DATA flowing through TRANSFORMATIONS."\n        Computation = applying pure functions to immutable data.\n\nMutability - the key divide:\n  // OOP - objects mutate over time:\n  const cart = new ShoppingCart();\n  cart.add(item1);   // cart changes\n  cart.add(item2);   // cart changes again\n  cart.remove(item1); // cart changes again\n\n  // FP - immutable transformations:\n  const cart1 = [];\n  const cart2 = add(cart1, item1);  // new array, cart1 unchanged\n  const cart3 = add(cart2, item2);  // new array, cart2 unchanged\n  const cart4 = remove(cart3, item1);  // new array, cart3 unchanged\n\nSide effects:\n  OOP: objects have side effects - that\'s the POINT. Changing state IS the work.\n  FP: pure functions have NO side effects - given same input, always same output.\n      Side effects (network, UI, database) are isolated at the edges of the system.\n\nWhere each shines:\n  OOP strong:\n  - Long-lived stateful objects (user sessions, game entities, UI components)\n  - Complex domain models with invariants to maintain\n  - Shared mutable state that must be controlled (bank accounts)\n  - Simulations, games, real-time systems\n\n  FP strong:\n  - Data pipelines: read → parse → validate → transform → serialize\n  - Concurrent/parallel processing: no shared state = no race conditions\n  - Mathematical/statistical computation\n  - Financial calculations where exactness is critical\n  - Event sourcing: history of immutable events → current state\n\nModern languages support both:\n  // In JavaScript/Python/Kotlin: mix freely\n  class Order {  // OOP for stateful domain object\n      process() {\n          // FP for data transformation inside the method:\n          const validItems = this.items\n              .filter(i => i.isAvailable())\n              .map(i => ({ ...i, price: applyTax(i.price) }))\n              .reduce((acc, i) => ({ ...acc, total: acc.total + i.price }), { total: 0 });\n          return validItems;\n      }\n  }',
    bullets: [
      '🔄 OOP: objects + state + behavior - good for long-lived stateful entities with invariants',
      '⚡ FP: data + transformations + pure functions - good for pipelines, concurrency, computation',
      '🔒 Mutability split: OOP embraces mutation (objects change); FP avoids it (new values instead)',
      '🧩 Both together: OOP for domain model structure, FP for data processing inside methods',
    ],
    tip: 'The modern synthesis is using OOP for structure and FP for logic. Your classes define WHAT entities exist and WHAT invariants they maintain (OOP). Inside methods, you process data with map/filter/reduce chains (FP). React, the most popular UI library, uses exactly this hybrid: class-like components (OOP-inspired structure) with functional rendering and hooks (FP-inspired state management via immutable updates). The class vs function component debate in React is really the OOP vs FP debate applied to UI components - and the industry has concluded "use both, context-dependent."',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The four pillars of OOP are Encapsulation, Inheritance, Polymorphism, and __________. The fourth pillar means hiding complex implementation details behind a simple interface - users of a class interact with WHAT it does, not HOW it does it.',
    codeParts: ['// Without the fourth pillar - implementation details leak out:\nfunction calculateMortgagePayment(principal, annualRate, years) {\n    // Caller must know the formula to understand what\'s happening:\n    const r = annualRate / 12 / 100;\n    const n = years * 12;\n    return principal * (r * Math.pow(1+r, n)) / (Math.pow(1+r, n) - 1);\n}\n\n// With the fourth pillar - simple interface, complex implementation hidden:\nclass MortgageCalculator {\n    #principal; #annualRate; #years;\n\n    constructor(principal, annualRate, years) {\n        this.#principal  = principal;\n        this.#annualRate = annualRate;\n        this.#years      = years;\n    }\n    // Public interface - users call this without knowing the formula:\n    get monthlyPayment() {\n        return this.#computeAmortization();\n    }\n    get totalCost() {\n        return this.monthlyPayment * this.#years * 12;\n    }\n    // Private - the complex math is hidden:\n    #computeAmortization() {\n        const r = this.#annualRate / 12 / 100;\n        const n = this.#years * 12;\n        return this.#principal * (r * (1+r)**n) / ((1+r)**n - 1);\n    }\n}\n// Caller only needs: calc.monthlyPayment - this is __________'],
    answer: 'Abstraction',
    tiles: ['Abstraction', 'Encapsulation', 'Polymorphism', 'Inheritance'],
  },
  {
    type: 'theory',
    title: 'Design Vocabulary - Patterns, UML, and Team Communication 💬',
    text: 'OOP gave software engineers a shared vocabulary for describing solutions to common problems - dramatically improving how teams design and communicate about systems.\n\nDesign patterns - catalogued solutions to recurring problems:\n  In 1994, the "Gang of Four" (Gamma, Helm, Johnson, Vlissides) published\n  "Design Patterns: Elements of Reusable Object-Oriented Software" -\n  one of the most influential books in software engineering.\n\n  Instead of saying "I made a class that ensures only one instance exists and\n  provides a global access point to it," you say: "I used the Singleton pattern."\n\n  Common patterns every OOP developer knows:\n  Creational:  Factory, Singleton, Builder, Prototype\n  Structural:  Adapter, Decorator, Facade, Composite, Proxy\n  Behavioral:  Observer, Strategy, Command, Iterator, Template Method\n\nUML class diagrams - a common visual language:\n  ┌─────────────────────┐\n  │       Animal        │   ← Class name\n  ├─────────────────────┤\n  │ - name: string      │   ← Attributes (- private)\n  │ - age: int          │\n  ├─────────────────────┤\n  │ + speak(): string   │   ← Methods (+ public)\n  │ + eat(food): void   │\n  └─────────────────────┘\n           △              ← Inheritance arrow (open triangle)\n      ┌────┴────┐\n  ┌───┴──┐  ┌───┴──┐\n  │ Dog  │  │ Cat  │\n  └──────┘  └──────┘\n\n  UML lets teams discuss architecture without writing code:\n  "Here\'s the class diagram for the payment system" - one picture\n  communicates the structure that would take paragraphs to describe in words.\n\nPattern as communication shorthand:\n  Developer 1: "I\'m going to use the Observer pattern for the event system."\n  Developer 2: "Got it - so Component subscribes to EventBus and gets notified?"\n  Developer 1: "Exactly."\n  // 10 seconds. No code needed. Design communicated.\n\nSOLID Principles - the higher-level OOP design rules:\n  S - Single Responsibility: each class does ONE thing\n  O - Open/Closed: open for extension, closed for modification\n  L - Liskov Substitution: subclasses can replace base classes\n  I - Interface Segregation: many small interfaces > one large interface\n  D - Dependency Inversion: depend on abstractions, not concrete classes\n  (Each is a lesson of its own - covered in Chapter 4)',
    bullets: [
      '📚 Design patterns: named solutions to recurring OOP problems - Singleton, Factory, Observer, Strategy',
      '📊 UML: visual class diagrams let teams design architecture without writing code',
      '💬 Shared vocabulary: "use the Observer pattern" communicates a complete design in 4 words',
      '🏛️  SOLID principles: the five higher-level rules of good OOP design - covered in depth later',
    ],
    tip: 'The value of design patterns is 80% vocabulary, 20% solution. When you say "Observer pattern," every experienced OOP developer immediately understands: there\'s a subject, there are observers, observers register/unregister, the subject notifies them of state changes. No explanation needed. This shared vocabulary is what makes OOP so collaborative - teams can design systems at a whiteboard using pattern names and UML arrows, and everyone understands the structure. Functional programming has its own patterns (functor, monad, lens) but they\'re less universally known. OOP design patterns are effectively a second language that millions of developers share.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Exceptional - you\'ve mastered Why Object-Oriented Programming Exists at full depth!\n\n✅ The Software Crisis - 1968 NATO conference coined "software crisis"; large procedural programs failing at scale; spaghetti code, global state, no reuse\n✅ Procedural codebase problem - global variables accessible everywhere; parallel arrays out of sync; no invariant enforcement; untestable; naming collisions\n✅ Coupling - tight coupling means changing one thing breaks others; dependency graph explosion; OOP enforces data coupling (the best kind)\n✅ Real-world modeling - OOP maps to human thinking; noun/verb extraction from requirements; code reads like natural language; shared business vocabulary\n✅ Encapsulation - private data + public interface; invariant protection (balance always ≥ 0); free to change implementation; reduced cognitive load; access modifiers\n✅ Inheritance - DRY principle; base class logic written once, used everywhere; super() calls parent constructor; is-a relationship; fix bug once, fixed everywhere\n✅ Polymorphism - same method, different behavior; Open/Closed Principle; dynamic dispatch at runtime; extends code without modifying existing code\n✅ Abstraction - WHAT not HOW; abstract classes (partial blueprints); interfaces (pure contracts); layered abstraction enables parallel team development\n✅ OOP History - Simula 67 (first OOP, 1967); Smalltalk and Alan Kay coins "OOP" (1972); C++ makes OOP mainstream (1979); Java "everything is a class" (1995)\n✅ Procedural vs OOP - direct bank account comparison; procedural scales poorly (all functions change); OOP scales naturally (new instances)\n✅ When OOP shines - domain modeling, GUI frameworks, games, large teams, extensible libraries\n✅ When OOP is overkill - simple scripts, data pipelines, over-engineering, rigid hierarchies, Gorilla/Banana problem\n✅ State management - objects own state safely; state machines with validated transitions; localized mutation for debuggability\n✅ Large codebases - Domain/Service/Repository structure; clear ownership; interface contracts for parallel team work\n✅ OOP vs Functional - objects + mutation (OOP) vs data + transformations (FP); modern languages use both; FP inside OOP methods\n✅ Design vocabulary - Gang of Four design patterns; UML class diagrams; SOLID principles preview; shared vocabulary accelerates team communication',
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

export default function OOPWhyOOPLessonPage() {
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
