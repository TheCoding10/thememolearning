import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Why OOP Design Mistakes Are Costly - The Compounding Problem 🚫',
    text: 'OOP design mistakes are unique among programming errors: they don\'t cause immediate failures. A syntax error crashes on line 1. A logic error produces a wrong answer you can detect and test for. But a design mistake compiles, runs, and passes tests - yet silently makes your codebase harder to understand, change, and extend with every passing week.\n\nThe compounding nature of design mistakes:\n  WEEK 1: "God class" UserManager handles login, registration, profile, settings, billing.\n    → Code works. Tests pass. Ship it.\n\n  MONTH 3: Add two-factor authentication. UserManager is 800 lines.\n    → Engineer reads it for a day, finds the right place, adds 60 lines, ships it.\n    → Takes 2x longer than expected.\n\n  MONTH 6: Add OAuth login (Google, GitHub). UserManager is 1,100 lines.\n    → Three engineers debate where to put it. One adds to UserManager,\n       breaking two unrelated tests in the billing section.\n    → Takes 4x longer than expected. Introduces a subtle bug.\n\n  YEAR 1: UserManager is 2,400 lines. No single engineer understands all of it.\n    → New team member is terrified to touch it. Junior devs avoid it.\n    → Every change takes a week because of fear and analysis paralysis.\n    → Technical debt is now a load-bearing wall - can\'t be removed safely.\n\nThe pattern: design mistakes create ACCRETION - each change deposits more cruft onto a broken foundation. The initial mistake was cheap; removing it after 12 months of build-up is enormously expensive.\n\nThe 10 categories covered in this lesson:\n  1.  God Class / God Object - one class trying to do everything\n  2.  Anemic Domain Model - data without behaviour\n  3.  Breaking Encapsulation - leaking internals\n  4.  Global Mutable State - uncontrolled shared data\n  5.  Inheritance Overuse - wrong tool for code reuse\n  6.  Premature Abstraction - interfaces with only one implementation\n  7.  Missing / Wrong Error Handling - silent failures\n  8.  Mutable Shared State & Race Conditions - concurrency hazards\n  9.  The Singleton Anti-Pattern - global state in disguise\n  10. Feature Envy, Primitive Obsession, Temporal Coupling - structural smells\n  + How to detect, diagnose, and safely refactor each one.',
    bullets: [
      '⏱️  Compounding: design mistakes don\'t fail now - they make every future change harder and slower',
      '📈 Accretion: each new feature deposited on a bad foundation costs more than the last',
      '🧱 Technical debt becomes load-bearing: can\'t remove it without risk - the worst outcome',
      '🔟 10 categories: God Class, Anemic Model, encapsulation leaks, global state, inheritance abuse, and more',
    ],
    tip: 'Ward Cunningham coined the term "technical debt" in 1992 to describe the cost of design shortcuts. His original metaphor was financial: taking a loan (cutting corners) to ship faster, then paying interest (slower future development) on that debt. The key insight is that debt compounds. A small design mistake made on day 1 accrues interest every day - every new feature built on a bad foundation is slightly more expensive than the last. The best engineers recognize this compounding and fix root causes rather than papering over symptoms. The worst codebases are the ones where nobody paid off the debt early, and now the interest payments (slow feature development) cost more than the original loan.',
  },
  {
    type: 'theory',
    title: 'Mistake #1: The God Class - One Class That Does Everything 🐙',
    text: 'The God Class (also called God Object) is the most pervasive OOP design mistake. It\'s a class that has grown to encompass too many responsibilities - it "knows too much" and "does too much." It directly violates the Single Responsibility Principle (SRP).\n\nRecognizing a God Class:\n  // Signs you\'re looking at a God Class:\n  // 1. The name is vague: Manager, Handler, Controller, Helper, Utils, Service\n  // 2. It has hundreds of methods across unrelated domains\n  // 3. Every new feature gets added to it because "well, it\'s already in there"\n  // 4. No one dares touch it without running ALL tests\n  // 5. It imports from half the codebase\n\n  // A real God Class (simplified):\n  class UserManager {\n      // Authentication (responsibility 1):\n      login(email, password)         { /* ... 40 lines */ }\n      logout(sessionId)              { /* ... */ }\n      validateSession(token)         { /* ... */ }\n      refreshToken(oldToken)         { /* ... */ }\n\n      // Registration (responsibility 2):\n      register(email, password)      { /* ... 60 lines */ }\n      verifyEmail(token)             { /* ... */ }\n      sendVerificationEmail(user)    { /* ... */ }\n\n      // Profile (responsibility 3):\n      getProfile(userId)             { /* ... */ }\n      updateProfile(userId, data)    { /* ... */ }\n      uploadAvatar(userId, file)     { /* ... */ }\n      deleteAccount(userId)          { /* ... */ }\n\n      // Billing (responsibility 4):\n      addPaymentMethod(userId, card) { /* ... */ }\n      chargeUser(userId, amount)     { /* ... */ }\n      getInvoices(userId)            { /* ... */ }\n\n      // Settings (responsibility 5):\n      updateSettings(userId, prefs)  { /* ... */ }\n      toggleNotifications(userId)    { /* ... */ }\n\n      // Administration (responsibility 6):\n      banUser(userId, reason)        { /* ... */ }\n      listAllUsers(page, limit)      { /* ... */ }\n      exportUserData(filters)        { /* ... */ }\n  }\n  // 7 responsibilities in one class.\n  // Changing billing accidentally breaks authentication.\n  // Testing authentication requires setting up billing.\n\nThe refactoring: split by Single Responsibility:\n  class AuthService      { login(); logout(); validateSession(); refreshToken(); }\n  class RegistrationSvc  { register(); verifyEmail(); sendVerificationEmail(); }\n  class ProfileService   { getProfile(); updateProfile(); uploadAvatar(); deleteAccount(); }\n  class BillingService   { addPaymentMethod(); chargeUser(); getInvoices(); }\n  class SettingsService  { updateSettings(); toggleNotifications(); }\n  class AdminService     { banUser(); listAllUsers(); exportUserData(); }\n  // Each class: ONE reason to change. Change billing? Only BillingService is touched.',
    bullets: [
      '🐙 God Class symptoms: vague name (Manager/Handler), hundreds of methods, everyone scared to touch it',
      '❌ The real problem: 7 responsibilities in one class - changing billing can break authentication',
      '✅ SRP fix: one class per responsibility; AuthService, BillingService, ProfileService - each independent',
      '📏 Rule of thumb: if you need "and" to describe what a class does, it has too many responsibilities',
    ],
    tip: 'God Classes form through a process Robert Martin calls "software entropy" - the natural tendency of codebases to become more disordered over time. It starts innocently: "I\'ll add this one method to UserManager because it\'s related to users." Then another engineer adds another method. Then another. Each addition is individually reasonable; the accumulation is disastrous. The fix is to establish "class budgets" - a class should have one responsibility and its file should be under 200-300 lines. When a class exceeds these budgets, it\'s a signal to extract a new class. Some teams use automated linter rules to enforce file-length limits, making God Classes impossible to grow without a deliberate exception.',
  },
  {
    type: 'theory',
    title: 'Mistake #2: The Anemic Domain Model - Data Bags Without Behaviour 🧻',
    text: 'Martin Fowler described the Anemic Domain Model as an anti-pattern in 2003. It\'s when your domain classes are nothing but data containers (getters + setters, no business logic) - all the actual work is done in separate "service" classes. This sounds reasonable but is actually an inverted version of OOP: you get the ceremony of classes with none of the benefits.\n\nThe anemic model:\n  // These classes have ZERO behaviour - just data:\n  class Order {\n      constructor() {\n          this.id = null;\n          this.items = [];\n          this.status = "pending";\n          this.total = 0;\n          this.customerId = null;\n          this.shippingAddress = null;\n          this.createdAt = null;\n          this.discountCode = null;\n      }\n      // 30 getters + setters generated by an IDE... and NOTHING ELSE\n      getId()             { return this.id; }\n      setId(id)           { this.id = id; }\n      getItems()          { return this.items; }\n      setItems(items)     { this.items = items; }\n      getStatus()         { return this.status; }\n      setStatus(s)        { this.status = s; }   // ← allows invalid transitions!\n      getTotal()          { return this.total; }\n      setTotal(t)         { this.total = t; }     // ← allows negative totals!\n      // ...\n  }\n\n  // All the real logic is in a bloated service:\n  class OrderService {\n      processOrder(order) {\n          // Business rules OUTSIDE the domain object:\n          if (order.getStatus() !== "pending") throw new Error("Can only process pending orders");\n          order.getItems().forEach(item => {\n              if (item.getStock() <= 0) throw new Error(`Item ${item.getName()} out of stock`);\n          });\n          const subtotal = order.getItems().reduce((s, i) => s + i.getPrice() * i.getQty(), 0);\n          const discount = this.#applyDiscount(order.getDiscountCode(), subtotal);\n          order.setTotal(subtotal - discount);\n          order.setStatus("confirmed");\n          // ...\n      }\n  }\n  // Order knows NOTHING about itself - service does all the work.\n  // Business rules are scattered across services instead of on the entity.\n\nThe rich domain model (correct approach):\n  class Order {\n      #id; #items = []; #status = "pending"; #discountCode;\n\n      addItem(item) {\n          if (this.#status !== "pending") throw new Error("Cannot add items to a non-pending order");\n          if (item.stock <= 0) throw new Error(`${item.name} is out of stock`);\n          this.#items.push(item);\n          return this;\n      }\n      applyDiscount(code) {\n          const known = { SAVE10: 0.10, SAVE20: 0.20 };\n          if (!(code in known)) throw new Error(`Unknown discount code: ${code}`);\n          this.#discountCode = code;\n          return this;\n      }\n      get total() {\n          const sub = this.#items.reduce((s, i) => s + i.price * i.qty, 0);\n          const rate = this.#discountCode ? { SAVE10: 0.10, SAVE20: 0.20 }[this.#discountCode] : 0;\n          return sub * (1 - rate);\n      }\n      confirm() {\n          if (this.#status !== "pending") throw new Error("Order is not in pending state");\n          if (this.#items.length === 0) throw new Error("Cannot confirm an empty order");\n          this.#status = "confirmed";\n          return this;\n      }\n      get status() { return this.#status; }\n      get items()  { return [...this.#items]; }  // defensive copy\n  }',
    bullets: [
      '🧻 Anemic model: classes are just data bags (getters + setters); all logic lives in service classes',
      '❌ Consequences: setStatus() allows invalid transitions; setTotal() allows negative totals - no invariants',
      '❌ Logic scattered: business rules across 10 service files - can\'t find "where does the discount apply?"',
      '✅ Rich model: Order.confirm(), Order.addItem(), Order.applyDiscount() - class owns and enforces its rules',
    ],
    tip: 'The Anemic Domain Model is common in teams coming from procedural programming backgrounds, or those who learned OOP from frameworks that push all logic into Service classes (a pattern popular in some Java/Spring architectures). The key symptom is that you can call order.setStatus("confirmed") from anywhere - there\'s no protection of the business invariant "you can only confirm a pending order." In a rich domain model, that invariant lives inside Order.confirm() and is enforced there. The test: can you put an object in an invalid state by calling its setters? If yes, the model is anemic. Business rules should be WHERE the data lives - inside the class that owns the data.',
  },
  {
    type: 'theory',
    title: 'Mistake #3: Breaking Encapsulation - Leaking Your Internals 🔓',
    text: 'Encapsulation is the foundation of OOP, but it\'s surprisingly easy to break in subtle ways that aren\'t caught by the compiler or linter. Each leak gives callers access to internals they shouldn\'t know about.\n\nLeak #1 - Public fields (the obvious one):\n  class User {\n      name = "";      // ❌ anyone can set user.name = null; user.name = 42;\n      email = "";     // ❌ user.email = "not-an-email"\n      password = "";  // ❌ password exposed and settable - catastrophic\n  }\n  // Fix: use private # fields with controlled setters that validate\n\nLeak #2 - Returning mutable internal collections:\n  class Cart {\n      #items = [];\n      getItems() { return this.#items; }  // ❌ RETURNS THE ACTUAL ARRAY!\n  }\n  const cart = new Cart();\n  const items = cart.getItems();\n  items.push({ fake: true });  // ← external code just modified cart\'s internals!\n  items.length = 0;             // ← external code just EMPTIED the cart!\n  // Fix: return a defensive copy\n  getItems() { return [...this.#items]; }           // shallow copy\n  // or for deep immutability:\n  getItems() { return Object.freeze([...this.#items]); }\n\nLeak #3 - Returning references to mutable internal objects:\n  class Config {\n      #settings = { debug: false, maxRetries: 3, timeout: 5000 };\n      getSettings() { return this.#settings; }  // ❌ returns the object itself!\n  }\n  const cfg = new Config();\n  cfg.getSettings().debug = true;           // ← directly mutated the internal!\n  cfg.getSettings().maxRetries = Infinity;  // ← chaos\n  // Fix: return a frozen copy\n  getSettings() { return Object.freeze({ ...this.#settings }); }\n\nLeak #4 - Accepting mutable objects in constructors:\n  class Order {\n      #items;\n      constructor(items) {\n          this.#items = items;  // ❌ stores the REFERENCE - caller still owns the array!\n      }\n  }\n  const arr = [item1, item2];\n  const order = new Order(arr);\n  arr.push(item3);  // ← just modified an "immutable" order!\n  // Fix: defensive copy on intake\n  constructor(items) { this.#items = [...items]; }\n\nLeak #5 - Exposing internal implementation types:\n  class UserRepository {\n      async getUsers() {\n          // ❌ Returns a raw database row - exposes DB schema to callers:\n          return this.#db.query("SELECT * FROM users");\n      }\n  }\n  // Fix: map to domain objects before returning\n  async getUsers() {\n      const rows = await this.#db.query("SELECT * FROM users");\n      return rows.map(r => new User(r.id, r.name, r.email));\n  }',
    bullets: [
      '🔓 Leak #1: public fields - anyone can set user.password = "hacked" with no validation',
      '🔓 Leak #2: return this.#items directly - caller mutates internals; use return [...this.#items]',
      '🔓 Leak #3: return internal object reference - Object.freeze({...this.#settings}) is the fix',
      '🔓 Leak #4: store constructor arg reference - caller\'s array mutates the "private" data; copy on intake',
    ],
    tip: 'The "returning a mutable reference" leak is one of the most common bugs in OOP code and one of the hardest to find because it looks perfectly fine at the call site. cart.getItems() reads like "give me the items" - not like "give me a live wire into the cart\'s internals." The fix - return a copy - seems wasteful for large collections. In those cases, consider returning a read-only view: in JavaScript, Object.freeze() for objects, or a custom ReadonlyArray wrapper. The performance cost of copying is almost never significant compared to the debugging time of a mutation bug. When it IS significant (high-frequency hot path), that\'s the time to design an explicit mutation API (cart.addItem(), cart.removeItem()) rather than exposing the internals.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword declares a block-scoped, reassignable variable. When domain objects\' state is stored in module-level __________ variables instead of encapsulated in a class, ANY module that imports the file can read and mutate that state - creating hidden coupling, race conditions, and untestable code.',
    codeParts: ['// ❌ MISTAKE: Module-level mutable state - the __________ anti-pattern:\n\n// auth.js - state scattered at module level:\n', ' currentUser    = null;          // any module can read/overwrite this\n', ' sessionToken   = null;          // any module can clear the session\n', ' loginAttempts  = 0;             // any module can reset the counter\n', ' isLocked       = false;         // any module can unlock a locked account\n\nexport function login(email, password) {\n    loginAttempts++;               // mutating module-level state\n    if (isLocked) throw new Error("Account locked");\n    currentUser  = { email };      // mutating module-level state\n    sessionToken = generateToken(); // mutating module-level state\n    return currentUser;\n}\nexport function getUser() { return currentUser; }  // ← returns the mutable reference!\n\n// ✅ FIX: Encapsulate in a class - state is owned, protected, testable:\nclass AuthSession {\n    #currentUser  = null;\n    #sessionToken = null;\n    #loginAttempts = 0;\n    #isLocked     = false;\n    #maxAttempts;\n\n    constructor({ maxAttempts = 5 } = {}) {\n        this.#maxAttempts = maxAttempts;\n    }\n    login(email, password) {\n        if (this.#isLocked) throw new Error("Account locked - too many failed attempts");\n        this.#loginAttempts++;\n        if (!this.#validateCredentials(email, password)) {\n            if (this.#loginAttempts >= this.#maxAttempts) this.#isLocked = true;\n            throw new Error("Invalid credentials");\n        }\n        this.#loginAttempts = 0;\n        this.#sessionToken  = this.#generateToken();\n        this.#currentUser   = { email };\n        return { ...this.#currentUser };   // defensive copy - not the reference\n    }\n    logout() { this.#currentUser = null; this.#sessionToken = null; }\n    get isAuthenticated() { return this.#currentUser !== null; }\n    get user() { return this.#currentUser ? { ...this.#currentUser } : null; }\n    // Methods are private - no external code can touch loginAttempts or isLocked\n    #validateCredentials(email, password) { return true; /* real check */ }\n    #generateToken() { return crypto.randomUUID(); }\n}'],
    answer: 'let',
    tiles: ['let', 'var', 'global', 'module'],
  },
  {
    type: 'theory',
    title: 'Mistake #4: Inheritance Overuse - Extending for the Wrong Reasons 🧬',
    text: 'Inheritance is one of the most misused features in OOP. The mistake is using it as a code-reuse shortcut when the IS-A relationship doesn\'t genuinely hold - creating brittle, tightly coupled hierarchies that are hard to change and test.\n\nThe classic wrong use - extending for shared methods:\n  // Mistake: AbstractBase exists only to share utility methods:\n  class AbstractBase {\n      formatDate(d)     { return d.toLocaleDateString(); }\n      capitalize(s)     { return s[0].toUpperCase() + s.slice(1); }\n      roundToTwo(n)     { return Math.round(n * 100) / 100; }\n      isValidEmail(e)   { return /^[^@]+@[^@]+\\.[^@]+$/.test(e); }\n  }\n  class UserService    extends AbstractBase { /* uses formatDate, capitalize */ }\n  class ProductService extends AbstractBase { /* uses roundToTwo */ }\n  class OrderService   extends AbstractBase { /* uses formatDate, roundToTwo */ }\n\n  // Problems:\n  // 1. UserService IS-A AbstractBase? That\'s meaningless - it violates the IS-A test.\n  // 2. UserService is now coupled to ALL AbstractBase methods, including ones it never uses.\n  // 3. Adding a method to AbstractBase could break any of the three services.\n  // 4. You can\'t test UserService without AbstractBase; they\'re inseparable.\n\n  // Fix: utility functions in a module (no class needed):\n  // utils/format.js:\n  export const formatDate   = d  => d.toLocaleDateString();\n  export const capitalize   = s  => s[0].toUpperCase() + s.slice(1);\n  export const roundToTwo   = n  => Math.round(n * 100) / 100;\n  export const isValidEmail = e  => /^[^@]+@[^@]+\\.[^@]+$/.test(e);\n\n  // Each service imports only what it needs:\n  import { formatDate, capitalize } from "../utils/format.js";\n  class UserService { /* uses formatDate, capitalize - no AbstractBase coupling */ }\n\nThe constructor chaining trap:\n  // Each level adds one property in the constructor - a sign of misuse:\n  class Vehicle      { constructor(make, model) { this.make=make; this.model=model; } }\n  class Car          extends Vehicle { constructor(m,mo,doors) { super(m,mo); this.doors=doors; } }\n  class ElectricCar  extends Car { constructor(m,mo,d,range) { super(m,mo,d); this.range=range; } }\n  class TeslaModel3  extends ElectricCar { constructor(m,mo,d,r,autopilot) { super(m,mo,d,r); this.autopilot=autopilot; } }\n  // 4-level hierarchy just to build up a set of properties.\n  // Fix: composition - one class with all properties:\n  class Car {\n      constructor({ make, model, doors, range, autopilot } = {}) {\n          this.make = make; this.model = model; this.doors = doors;\n          this.range = range; this.autopilot = autopilot;\n      }\n      get isElectric() { return this.range != null; }\n      get hasAutopilot() { return !!this.autopilot; }\n  }',
    bullets: [
      '❌ Extending for shared utilities: UserService IS-A AbstractBase is meaningless - use module functions',
      '❌ Constructor property chain: 4-level hierarchy just to accumulate properties - one class with all props',
      '🔗 Hidden coupling: inheriting AbstractBase couples UserService to ALL its methods, even unused ones',
      '✅ Fix: utility module exports; each service imports only what it needs; no coupling via inheritance',
    ],
    tip: 'The "AbstractBase for shared utilities" pattern is extremely common in codebases that came from languages where free functions weren\'t idiomatic (early Java, for example, where everything had to be a class). JavaScript doesn\'t have this constraint - a function can exist at module scope, imported wherever needed. If you find a class whose name ends in "Base", "Abstract", "Helper", "Utils", or "Mixin" and which exists solely to be extended for its methods, that\'s a signal. Ask: "Does the IS-A relationship make semantic sense?" If not, extract those methods to a module of utility functions and import them where needed.',
  },
  {
    type: 'theory',
    title: 'Mistake #5: Premature Abstraction - Interfaces Before the Need 🔮',
    text: 'Premature abstraction is designing for flexibility you don\'t yet need. It violates the YAGNI principle (You Aren\'t Gonna Need It) and produces code that is more complex without being more capable. It\'s one of the most counterintuitive mistakes: the code LOOKS professional but is actually a liability.\n\nThe premature abstraction pattern:\n  // Engineer thinks: "We might need different DB implementations someday."\n  // Writes an interface BEFORE having a second implementation:\n  class AbstractUserRepository {\n      findById(id)           { throw new Error("abstract"); }\n      findAll(opts)          { throw new Error("abstract"); }\n      save(user)             { throw new Error("abstract"); }\n      delete(id)             { throw new Error("abstract"); }\n      findByEmail(email)     { throw new Error("abstract"); }\n      findByRole(role, opts) { throw new Error("abstract"); }\n  }\n  class PostgresUserRepository extends AbstractUserRepository {\n      findById(id)           { /* Postgres query */ }\n      findAll(opts)          { /* Postgres query */ }\n      save(user)             { /* Postgres query */ }\n      delete(id)             { /* Postgres query */ }\n      findByEmail(email)     { /* Postgres query */ }\n      findByRole(role, opts) { /* Postgres query */ }\n  }\n  // There is ONE implementation. There is no second database.\n  // Every call to findById now goes through two classes instead of one.\n  // Reading the code requires jumping between two files to understand one operation.\n  // The abstract class adds zero value - it\'s pure ceremony.\n\nWhy premature abstraction is harmful:\n  1. TWO FILES for one concept - reader has to navigate to understand anything\n  2. ENFORCES A CONTRACT that no one else has signed - only one impl exists\n  3. MAKES REFACTORING HARDER - changing the interface requires updating all impls\n     (of which there is one, but it still breaks)\n  4. MISLEADS FUTURE ENGINEERS - they think there are/will be multiple impls\n  5. HIDES INTENT - code that should be "Postgres database queries" is\n     called "AbstractUserRepository" - losing information\n\nThe correct approach - Rule of Three:\n  // Start concrete:\n  class UserRepository {\n      async findById(id)  { /* direct Postgres impl */ }\n      async findAll(opts) { /* direct Postgres impl */ }\n      // ...\n  }\n  // When you ACTUALLY need a second impl (MySQL, InMemory for tests):\n  // THEN extract the abstract interface - you now have TWO IMPLEMENTATIONS\n  // that tell you what the interface actually needs to be.\n  // The interface emerges from real needs, not speculation.',
    bullets: [
      '🔮 Premature: AbstractUserRepository with ONE implementation - pure ceremony, zero value',
      '❌ Two files for one concept; misleads engineers; makes refactoring harder; hides real intent',
      '📏 Rule of Three: wait until you have TWO real implementations before extracting an abstraction',
      '✅ Start concrete: class UserRepository { /* direct Postgres */ }; abstract WHEN the need is real',
    ],
    tip: 'Ron Jeffries coined YAGNI (You Aren\'t Gonna Need It) as an Extreme Programming principle. The version relevant to premature abstraction is: don\'t write the abstraction until you need to switch between two concrete implementations. The hardest part is that premature abstractions feel responsible and forward-thinking. "I\'m being a good engineer - I\'m thinking about the future!" But speculative abstractions are wrong more often than they\'re right, because the second use case always turns out to need slightly different things than the first. The abstraction you drew around the first case doesn\'t fit the second - and now you\'re fighting the abstraction instead of solving your problem. The Rule of Three (abstract when you have three similar cases) is a more conservative version that still protects against the worst premature abstraction.',
  },
  {
    type: 'theory',
    title: 'Mistake #6: Wrong Error Handling in OOP - Silent Failures & Abuse ⚡',
    text: 'Error handling in OOP has several specific failure modes that compound over time. The two most common are (1) silently swallowing errors and (2) using exceptions for normal control flow.\n\nSilent error swallowing - the deadliest pattern:\n  class PaymentService {\n      async chargeCustomer(customerId, amount) {\n          try {\n              const result = await this.#gateway.charge(customerId, amount);\n              return result;\n          } catch (error) {\n              // ❌ Silent swallow - nothing happens:\n              console.log("Payment failed");  // and then... nothing\n              return null;                    // returns null as if charge succeeded\n          }\n      }\n  }\n  // Caller: const result = await paymentService.chargeCustomer(id, 99.99);\n  // If the charge failed, result is null.\n  // Does caller check for null? Probably not - it "succeeded".\n  // Customer gets the product without being charged. Silent revenue leak.\n\nUsing exceptions for control flow:\n  // ❌ Anti-pattern: throw to break out of normal logic:\n  class Parser {\n      parse(tokens) {\n          tokens.forEach(token => {\n              if (token.type === "EOF") throw new StopIteration(); // ← not an error!\n              this.#processToken(token);\n          });\n      }\n      parseAll(input) {\n          try {\n              this.parse(this.tokenize(input));\n          } catch (e) {\n              if (!(e instanceof StopIteration)) throw e;  // if it\'s not "our" exception, rethrow\n          }\n      }\n  }\n  // Exceptions should mean "something unexpected happened" - not "I\'m done looping".\n  // Performance: exceptions are expensive to construct (stack trace capture)\n  // Readability: try/catch is for error handling, not loop termination\n  // Fix: use a return value, a flag, or break\n\nThe correct error handling hierarchy:\n  class AppError extends Error {\n      constructor(message, code, statusCode = 500) {\n          super(message);\n          this.name = this.constructor.name;\n          this.code = code;\n          this.statusCode = statusCode;\n      }\n  }\n  class PaymentError    extends AppError { constructor(msg) { super(msg, "PAYMENT_FAILED", 402); } }\n  class InsufficientFundsError extends PaymentError {\n      constructor(available, required) {\n          super(`Insufficient funds: need ${required}, have ${available}`);\n          this.available = available;\n          this.required = required;\n      }\n  }\n\n  class PaymentService {\n      async chargeCustomer(customerId, amount) {\n          try {\n              return await this.#gateway.charge(customerId, amount);\n          } catch (err) {\n              // ✅ Wrap, log, and rethrow - never swallow:\n              this.#log.error("Charge failed", { customerId, amount, err: err.message });\n              if (err.code === "insufficient_funds")\n                  throw new InsufficientFundsError(err.available, amount);\n              throw new PaymentError(`Charge failed: ${err.message}`);\n          }\n      }\n  }',
    bullets: [
      '💀 Silent swallow: catch(err) { return null; } - caller thinks it succeeded; revenue leak, data corruption',
      '❌ Exceptions for control flow: throw StopIteration to end a loop - exceptions are for ERRORS',
      '✅ Wrap and rethrow: log the original error + throw a domain-specific error the caller can handle',
      '🏗️  Error hierarchy: AppError → PaymentError → InsufficientFundsError - catch at the right abstraction level',
    ],
    tip: 'The "silent catch" is arguably the single most dangerous pattern in software development. Unlike a crash (which is visible and forces investigation), a silent failure allows the program to continue in a corrupted state - sometimes for hours or days before the damage is discovered. The rule: NEVER let an exception die in a catch block without at minimum logging it with enough context to diagnose the problem, and in most cases rethrowing it (possibly wrapped in a more specific exception). The only legitimate uses of "swallowing" an exception are: (1) when the error is truly expected and truly ignorable (like "file not found" when checking if an optional config file exists), and (2) when you convert it to an explicit return value (Result<T> pattern). Both cases should be heavily documented.',
  },
  {
    type: 'theory',
    title: 'Mistake #7: The Singleton Anti-Pattern - Global State in Disguise 🌐',
    text: 'The Singleton pattern (ensuring only one instance of a class exists) is one of the GoF "Gang of Four" design patterns - but it\'s so widely misused that many engineers consider it an anti-pattern. The core problem: it\'s global state dressed in OOP clothing.\n\nThe classic Singleton and its problems:\n  class Database {\n      static #instance = null;\n      #connection;\n\n      static getInstance() {\n          if (!Database.#instance) Database.#instance = new Database();\n          return Database.#instance;\n      }\n      private constructor() {\n          this.#connection = createConnection(process.env.DATABASE_URL);\n      }\n      query(sql, params) { return this.#connection.query(sql, params); }\n  }\n\n  // Usage throughout the codebase:\n  Database.getInstance().query("SELECT * FROM users");  // UserService\n  Database.getInstance().query("SELECT * FROM orders"); // OrderService\n  Database.getInstance().query("UPDATE inventory ...");  // InventoryService\n\n  // THE PROBLEMS:\n  // 1. HIDDEN DEPENDENCY: every class that calls Database.getInstance() has\n  //    an implicit dependency on the database - invisible from the class signature\n\n  // 2. TESTING: you CANNOT swap the database for a test double:\n  //    Database.getInstance() always returns the real database connection.\n  //    Every test that touches Database hits the REAL database.\n  //    Running tests requires a live database.\n\n  // 3. GLOBAL STATE: Database.#instance is shared across ALL code in the process.\n  //    Test A\'s state leaks into Test B. Tests must run in specific order.\n  //    Parallel test execution is impossible.\n\n  // 4. LIFECYCLE: when should the connection be closed? Who is responsible?\n  //    The Singleton never goes out of scope - resource never released.\n\nThe fix - dependency injection:\n  class UserService {\n      #db;  // explicit dependency - visible in constructor signature\n      constructor(db) { this.#db = db; }  // injected - caller decides which db\n\n      async getUser(id) {\n          return this.#db.query("SELECT * FROM users WHERE id = $1", [id]);\n      }\n  }\n\n  // PRODUCTION: inject the real database:\n  const db      = new PostgresDatabase(config.DATABASE_URL);\n  const userSvc = new UserService(db);\n\n  // TESTING: inject a fake database - no real DB needed:\n  const fakeDb  = new InMemoryDatabase();\n  const userSvc = new UserService(fakeDb);\n  // Test A uses one fakeDb instance, Test B uses another - zero state sharing',
    bullets: [
      '🌐 Singleton = global state in disguise: Database.getInstance() is a global variable with extra steps',
      '❌ Hidden dependency: every caller depends on Database but it\'s invisible from their class signature',
      '❌ Testing nightmare: can\'t swap for a test double; all tests hit the real database; no isolation',
      '✅ Fix: inject via constructor; UserService(db) - explicit, swappable, testable, lifecycle-managed',
    ],
    tip: 'The testing argument against Singletons is the most practical one. When UserService calls Database.getInstance() internally, there is NO way to test UserService without a real database - the dependency is hardcoded and unreachable from outside. With dependency injection, you pass a fake or in-memory database in the constructor, and UserService has no idea it\'s talking to a fake. Tests become fast, deterministic, and isolated. This is why the principle "if it\'s hard to test, it\'s a design problem" is so powerful: the testing pain from Singletons is a direct symptom of the design problem (hidden global state). Fix the design, testing becomes easy automatically.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword introduces the error-handling block of a try statement. One of the most dangerous OOP anti-patterns is an empty __________ block that silently swallows exceptions - the program continues in a potentially corrupted state while the error disappears without a trace.',
    codeParts: ['// ❌ MISTAKE: Empty catch - the "error graveyard" anti-pattern:\n\nclass OrderService {\n    async processOrder(orderId) {\n        try {\n            const order  = await this.#repo.findById(orderId);\n            const charge = await this.#billing.charge(order.customerId, order.total);\n            await this.#repo.markConfirmed(orderId, charge.transactionId);\n            await this.#email.sendConfirmation(order);\n            return { success: true, orderId };\n        } ', ' (err) {\n            // ❌ Nothing - error dies silently.\n            // - Billing may or may not have charged the customer.\n            // - Order status is still "pending" in the DB.\n            // - Customer received no email.\n            // - Engineering team has zero visibility into the failure.\n            return { success: false };  // caller has no idea what went wrong\n        }\n    }\n}\n\n// ✅ CORRECT: Always log + rethrow, or return a typed Result:\nclass OrderService {\n    async processOrder(orderId) {\n        try {\n            const order  = await this.#repo.findById(orderId);\n            const charge = await this.#billing.charge(order.customerId, order.total);\n            await this.#repo.markConfirmed(orderId, charge.transactionId);\n            await this.#email.sendConfirmation(order);\n            return { ok: true, orderId };\n        } ', ' (err) {\n            // ✅ Log with enough context to diagnose:\n            this.#log.error("processOrder failed", {\n                orderId,\n                error:   err.message,\n                stack:   err.stack,\n                phase:   err.phase ?? "unknown",\n            });\n            // ✅ Wrap in a domain error and rethrow:\n            throw new OrderProcessingError(\n                `Failed to process order ${orderId}: ${err.message}`,\n                { cause: err, orderId }\n            );\n        }\n    }\n}'],
    answer: 'catch',
    tiles: ['catch', 'except', 'handle', 'rescue'],
  },
  {
    type: 'theory',
    title: 'Mistake #8: Long Constructor Parameter Lists & Temporal Coupling ⏰',
    text: 'Two structural design mistakes that make classes hard to use correctly: constructors with too many parameters (confusing, error-prone, hard to extend) and temporal coupling (methods that must be called in a specific order, but the type system doesn\'t enforce it).\n\nLong constructor parameter lists:\n  // ❌ 8 positional parameters - order matters, easy to confuse:\n  class Report {\n      constructor(\n          title, author, department, startDate, endDate,\n          format, timezone, locale\n      ) { /* ... */ }\n  }\n  new Report(\n      "Q4 Sales", "Alice", "Finance",\n      new Date("2024-10-01"), new Date("2024-12-31"),\n      "PDF", "UTC", "en-US"\n  );\n  // Problems:\n  // - Which comes first: startDate or endDate? Author or department?\n  // - Swapping two arguments of the same type (string) → silent wrong output\n  // - Adding a parameter breaks EVERY existing call site\n  // - IDE shows 8 unnamed parameters - reader must count positions\n\n  // ✅ Fix - Builder pattern or options object:\n  class Report {\n      constructor({ title, author, department, startDate, endDate,\n                    format = "PDF", timezone = "UTC", locale = "en-US" } = {}) {\n          // validate:\n          if (!title)     throw new TypeError("title is required");\n          if (!author)    throw new TypeError("author is required");\n          if (!startDate) throw new TypeError("startDate is required");\n          if (!endDate)   throw new TypeError("endDate is required");\n          if (endDate < startDate) throw new RangeError("endDate must be after startDate");\n          // assign:\n          this.title      = title;\n          this.author     = author;\n          // ...\n      }\n  }\n  new Report({ title: "Q4 Sales", author: "Alice", department: "Finance",\n               startDate: new Date("2024-10-01"), endDate: new Date("2024-12-31") });\n  // Readable: each field named, defaults provided, order irrelevant, adding fields is non-breaking\n\nTemporal coupling - order-dependent methods:\n  // ❌ Must call in order, but nothing enforces it:\n  const exporter = new DataExporter();\n  exporter.connect();       // must be first - but what if you forget?\n  exporter.loadData(data);  // must be after connect()\n  exporter.transform();     // must be after loadData()\n  exporter.export();        // must be after transform()\n  exporter.disconnect();    // must be last\n\n  // If export() is called before transform() → silent wrong output or cryptic error\n\n  // ✅ Fix - enforce order via state machine or Builder:\n  DataExporter\n      .connect()\n      .then(e => e.loadData(data))\n      .then(e => e.transform())\n      .then(e => e.export())\n      .finally(e => e.disconnect());\n  // OR: make each method return the next valid step (fluent state machine)',
    bullets: [
      '❌ 8 positional params: swap two same-type args → silent wrong output; order is invisible at call site',
      '✅ Options object: { title, author, startDate } - named, defaultable, order-irrelevant, non-breaking additions',
      '⏰ Temporal coupling: methods must be called in order but nothing enforces it - silent failure if wrong',
      '✅ Fix: Builder pattern or fluent state machine - each step returns the next valid step',
    ],
    tip: 'The "options object" pattern (also called "configuration object" or "named parameters") is one of the most impactful improvements you can make to a class\'s API. It solves four problems at once: readability (you see the name of each argument), safety (wrong order is impossible), extensibility (adding a new optional parameter doesn\'t break existing callers), and documentation (the object structure IS the documentation). The only downside is slightly more verbose call sites. In TypeScript, this is even better: the options type is explicitly declared and IDEs provide autocomplete and type checking on every field.',
  },
  {
    type: 'theory',
    title: 'Mistake #9: Feature Envy & Primitive Obsession - Structural Smells 🕵️',
    text: 'Feature Envy and Primitive Obsession are two of the "code smells" catalogued by Martin Fowler in his book "Refactoring" (1999). They signal that behaviour is in the wrong class, or that a concept is being modelled too primitively.\n\nFeature Envy - a method interested in another class\'s data:\n  class OrderReport {\n      #order;\n      constructor(order) { this.#order = order; }\n\n      generateSummary() {\n          // ❌ This method is OBSESSED with order\'s internals:\n          const items       = this.#order.getItems();\n          const subtotal    = items.reduce((s, i) => s + i.getPrice() * i.getQuantity(), 0);\n          const discount    = this.#order.getDiscountCode()\n              ? subtotal * this.#order.getDiscountRate()\n              : 0;\n          const tax         = (subtotal - discount) * this.#order.getTaxRate();\n          const total       = subtotal - discount + tax;\n          const itemCount   = items.reduce((c, i) => c + i.getQuantity(), 0);\n          return { subtotal, discount, tax, total, itemCount };\n      }\n  }\n  // generateSummary reaches into order 6 times for data.\n  // This method BELONGS on Order itself:\n\n  class Order {\n      // ...\n      getSummary() {\n          const subtotal  = this.#items.reduce((s, i) => s + i.price * i.qty, 0);\n          const discount  = this.#discountCode ? subtotal * this.#discountRate : 0;\n          const tax       = (subtotal - discount) * this.#taxRate;\n          return { subtotal, discount, tax, total: subtotal - discount + tax,\n                   itemCount: this.#items.reduce((c, i) => c + i.qty, 0) };\n      }\n  }\n  // OrderReport now just calls: this.#order.getSummary() - no envy\n\nPrimitive Obsession - using primitives instead of value objects:\n  // ❌ Using string/number/array primitives for domain concepts:\n  class User {\n      constructor(\n          name,          // string - what format? max length? empty ok?\n          email,         // string - is it validated? normalized? case-sensitive?\n          phone,         // string - what format? country code? optional?\n          age,           // number - can it be negative? float ok?\n          address        // string - city+street+zip? separate fields?\n      ) { /* ... */ }\n  }\n  user.email.toLowerCase()  // repeated everywhere - who normalizes?\n  user.phone.replace(/\\D/g, ""); // repeated everywhere - strip non-digits\n\n  // ✅ Value objects for domain concepts:\n  class Email {\n      #value;\n      constructor(raw) {\n          const normalized = raw.trim().toLowerCase();\n          if (!/^[^@]+@[^@]{2,}\\.[^@]{2,}$/.test(normalized))\n              throw new TypeError(`Invalid email: ${raw}`);\n          this.#value = normalized;\n      }\n      get value()      { return this.#value; }\n      get domain()     { return this.#value.split("@")[1]; }\n      equals(other)    { return other instanceof Email && other.value === this.#value; }\n      toString()       { return this.#value; }\n  }\n  // Now: const email = new Email("Alice@EXAMPLE.com"); email.value → "alice@example.com"\n  // Validation: once, in one place. Normalization: automatic. Format: guaranteed.',
    bullets: [
      '🕵️ Feature Envy: generateSummary calls order.getItems(), getDiscountCode(), getTaxRate()... it BELONGS on Order',
      '📏 Diagnostic: count how many times a method calls another class - if more than your own, move it',
      '💎 Primitive Obsession: email as string - who validates? who normalizes? who checks length?',
      '✅ Value object: Email class - validates once in constructor; normalizes automatically; equals() defined',
    ],
    tip: 'The Email value object is one of the most impactful small refactors you can make in a codebase. Before: email validation is sprinkled in 8 different places, each slightly different. Normalization (toLowerCase) is done in some places and not others, causing subtle bugs where "Alice@example.com" and "alice@example.com" are treated as different users. After: new Email("Alice@EXAMPLE.COM") always produces a correctly normalized, validated email. Every domain concept that appears repeatedly as a primitive - email, phone number, money amount, URL, UUID, date range - is a candidate for a value object. The investment of writing a 20-line value class pays dividends every time the concept appears in the codebase.',
  },
  {
    type: 'theory',
    title: 'Mistake #10: Refused Bequest - Inheriting What You Can\'t Honor 🚫',
    text: 'Refused Bequest is a code smell where a subclass inherits from a parent but refuses to support some (or most) of the inherited interface - throwing exceptions, returning empty values, or leaving methods as no-ops. It\'s a direct Liskov Substitution Principle violation baked into the design.\n\nRefused Bequest in action:\n  class Collection {\n      #items = [];\n      add(item)      { this.#items.push(item); return this; }\n      remove(index)  { this.#items.splice(index, 1); return this; }\n      get(index)     { return this.#items[index]; }\n      get size()     { return this.#items.length; }\n      clear()        { this.#items = []; return this; }\n      toArray()      { return [...this.#items]; }\n  }\n\n  // ❌ ReadOnlyCollection extends Collection but refuses most of it:\n  class ReadOnlyCollection extends Collection {\n      add(item)    { throw new Error("This collection is read-only"); }    // ❌ refused\n      remove(idx)  { throw new Error("This collection is read-only"); }    // ❌ refused\n      clear()      { throw new Error("This collection is read-only"); }    // ❌ refused\n  }\n  // ReadOnlyCollection IS-A Collection but breaks the Collection contract.\n  // Function expecting a Collection:\n  function fillCollection(coll, items) {\n      items.forEach(i => coll.add(i));  // throws if coll is ReadOnlyCollection!\n  }\n  // LSP violated: ReadOnlyCollection CANNOT substitute Collection.\n\n  // Root cause: the hierarchy is wrong. ReadOnlyCollection is NOT a Collection\n  // in the behavioural sense - it refuses the core "add/remove" behaviour.\n\nFix 1 - Separate interfaces:\n  class ReadableCollection {\n      #items;\n      constructor(items) { this.#items = [...items]; }  // snapshot - immutable\n      get(index)   { return this.#items[index]; }\n      get size()   { return this.#items.length; }\n      toArray()    { return [...this.#items]; }\n      [Symbol.iterator]() { return this.#items[Symbol.iterator](); }\n  }\n  class MutableCollection extends ReadableCollection {\n      // extends ReadableCollection - IS-A in the behavioural sense\n      #items;\n      constructor(items) { super(items); this.#items = [...items]; }\n      add(item)    { this.#items.push(item); return this; }\n      remove(idx)  { this.#items.splice(idx, 1); return this; }\n      clear()      { this.#items = []; return this; }\n      toArray()    { return [...this.#items]; }\n  }\n  // Now: ReadableCollection has ONLY what it supports - no refused bequest.\n  // MutableCollection IS-A ReadableCollection in every behavioural sense.\n\nOther Refused Bequest examples:\n  // Penguin refuses fly() from Bird\n  // Square refuses independent setWidth()/setHeight() from Rectangle\n  // Stack inheriting from Array, then overriding splice() to throw\n  // All signal: the inheritance hierarchy is wrong. Fix the hierarchy.',
    bullets: [
      '🚫 Refused Bequest: inheriting from Collection but add()/remove()/clear() all throw - LSP violated',
      '❌ Function expecting Collection breaks silently with ReadOnlyCollection - a runtime surprise',
      '✅ Fix: separate ReadableCollection from MutableCollection; each only has what it can honor',
      '🔑 Diagnostic: if you override a method to throw, empty no-op, or return default - the hierarchy is wrong',
    ],
    tip: 'The Java standard library has a notorious Refused Bequest: java.util.Arrays.asList() returns a fixed-size List that throws UnsupportedOperationException when you call add() or remove(). It inherits from AbstractList (which is a mutable collection) but refuses to support mutation. This has caused countless runtime bugs for Java developers - the code compiles perfectly, and the only way to know the list is fixed-size is to read the javadoc or hit the exception at runtime. This is a direct consequence of Refused Bequest at the design level. The "correct" design would have been for Arrays.asList() to return a FixedSizeList (a subtype of List that only reads) - making the limitation explicit in the type.',
  },
  {
    type: 'theory',
    title: 'Mistake #11: Mutable Shared State - Concurrency Hazards in OOP 🔀',
    text: 'Mutable shared state is the source of some of the hardest bugs in OOP systems. When multiple parts of a program read and write the same object without coordination, the result depends on execution order - and in concurrent environments, execution order is unpredictable.\n\nThe problem - shared mutable state in a class:\n  class BankAccount {\n      #balance;\n      constructor(initial) { this.#balance = initial; }\n\n      async deposit(amount) {\n          const current = await this.#fetchBalance();  // async: reads current balance\n          await this.#saveBalance(current + amount);   // async: writes new balance\n      }\n      async withdraw(amount) {\n          const current = await this.#fetchBalance();  // async: reads current balance\n          if (current < amount) throw new Error("Insufficient funds");\n          await this.#saveBalance(current - amount);   // async: writes new balance\n      }\n  }\n\n  // ❌ Race condition:\n  const account = new BankAccount(100);\n  // Two operations fire concurrently:\n  await Promise.all([\n      account.deposit(50),    // reads 100, will write 150\n      account.withdraw(80),   // reads 100 (before deposit writes!), will write 20\n  ]);\n  // Whichever finishes last wins - balance might be 150 OR 20, but NEVER 70 (correct).\n  // One of the operations is lost. This is a classic "lost update" race condition.\n\nMitigation strategies:\n  // 1. IMMUTABLE VALUE OBJECTS - no mutation, no race:\n  class Money {\n      #amount; #currency;\n      constructor(amount, currency) { this.#amount = amount; this.#currency = currency; }\n      add(other) {\n          if (other.currency !== this.#currency) throw new Error("Currency mismatch");\n          return new Money(this.#amount + other.amount, this.#currency); // returns NEW object\n      }\n      subtract(other) {\n          if (other.currency !== this.#currency) throw new Error("Currency mismatch");\n          if (other.amount > this.#amount) throw new Error("Insufficient funds");\n          return new Money(this.#amount - other.amount, this.#currency); // returns NEW object\n      }\n      get amount()   { return this.#amount; }\n      get currency() { return this.#currency; }\n  }\n  // money.add(other) doesn\'t mutate money - it creates a new Money.\n  // Immutable objects can be safely shared: read from any goroutine/Promise.\n\n  // 2. OPTIMISTIC LOCKING - detect conflicts:\n  class VersionedAccount {\n      async withdraw(amount, expectedVersion) {\n          const { balance, version } = await this.#db.findById(this.id);\n          if (version !== expectedVersion) throw new ConflictError("Account was modified");\n          if (balance < amount) throw new InsufficientFundsError();\n          await this.#db.updateIfVersionMatches(this.id, balance - amount, version, version + 1);\n      }\n  }',
    bullets: [
      '🔀 Race condition: deposit and withdraw read the same balance concurrently → one update is lost',
      '🔑 Root cause: mutable shared state + concurrent access = undefined behavior',
      '✅ Strategy 1: immutable value objects - Money.add() returns a NEW Money; no mutation, no race',
      '✅ Strategy 2: optimistic locking - detect concurrent modification; retry on conflict',
    ],
    tip: 'The "lost update" race condition in BankAccount is not just a theoretical problem - it\'s a documented production failure mode. The 2014 Mt. Gox bitcoin exchange collapse was partly caused by a race condition in their withdrawal code: the same race condition (concurrent reads of the same balance before any write has committed) allowed users to withdraw the same funds multiple times. At scale, concurrency bugs become existential. The immutable value object approach is elegant because it eliminates the problem at the design level: if objects can\'t be mutated, there\'s nothing to race on. This is why functional programming languages (Haskell, Erlang, Elixir) that default to immutability are popular for high-concurrency financial systems.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ statement creates a loop that executes as long as a condition is true. Using __________ loops to "busy-wait" or poll for state changes is an OOP anti-pattern: it wastes CPU cycles, blocks the event loop, and should be replaced with event-driven design, callbacks, or Promises.',
    codeParts: ['// ❌ MISTAKE: Busy-waiting / polling with a __________ loop:\n\nclass OrderTracker {\n    #orderId;\n    constructor(id) { this.#orderId = id; }\n\n    // ❌ Blocks the event loop - nothing else can run!\n    waitUntilShipped() {\n        ', ' (this.getStatus() !== "shipped") {\n            // Polls as fast as the CPU can go - wastes 100% of one core\n            // JavaScript is single-threaded: THIS LOOP BLOCKS EVERYTHING\n        }\n        return "Your order shipped!";\n    }\n\n    // ❌ Slightly better but still wrong - polling with sleep:\n    async waitUntilShippedWithSleep() {\n        ', ' ((await this.getStatusAsync()) !== "shipped") {\n            await new Promise(r => setTimeout(r, 1000)); // poll every 1s - still wasteful\n        }\n        return "Shipped!";\n    }\n\n    getStatus() { return "pending"; /* DB query */ }\n    async getStatusAsync() { return "pending"; }\n}\n\n// ✅ CORRECT DESIGNS:\n\n// 1. Event-driven (Observer pattern):\nclass EventDrivenOrderTracker {\n    #emitter = new EventEmitter();\n\n    notifyWhenShipped(orderId, callback) {\n        this.#emitter.once(`order:${orderId}:shipped`, callback);\n    }\n    // When order ships (triggered by the system):\n    markShipped(orderId) {\n        this.#db.update(orderId, { status: "shipped" });\n        this.#emitter.emit(`order:${orderId}:shipped`, { orderId });  // notify listeners\n    }\n    // Caller: tracker.notifyWhenShipped(42, () => console.log("Shipped!"));\n    // Zero CPU wasted; immediate notification on event\n}\n\n// 2. Promise-based reactive:\nclass ReactiveOrderTracker {\n    waitForShipment(orderId) {\n        return new Promise((resolve, reject) => {\n            this.#subscribe(orderId, "shipped", resolve);\n            setTimeout(() => reject(new Error("Shipment timeout")), 30_000);\n        });\n    }\n}'],
    answer: 'while',
    tiles: ['while', 'until', 'repeat', 'loop'],
  },
  {
    type: 'theory',
    title: 'Mistake #12: Inappropriate Intimacy - Classes That Know Too Much ❤️‍🔥',
    text: 'Inappropriate Intimacy is when two classes are too tightly coupled - each one reaches into the other\'s internals. It creates bidirectional dependency that makes it impossible to change or test either class independently.\n\nThe intimacy problem:\n  class ShoppingCart {\n      #items = [];\n      #user;\n\n      constructor(user) { this.#user = user; }\n\n      // ❌ Cart reaches deep into User\'s internals:\n      checkout() {\n          const address  = this.#user.shippingAddresses[this.#user.defaultAddressIndex];\n          const card     = this.#user.paymentMethods[this.#user.defaultPaymentIndex];\n          const discount = this.#user.loyaltyPoints > 1000 ? 0.10 : 0;\n          // ...\n      }\n  }\n\n  class User {\n      shippingAddresses = [];\n      defaultAddressIndex = 0;\n      paymentMethods = [];\n      defaultPaymentIndex = 0;\n      loyaltyPoints = 0;\n\n      // ❌ User reaches into Cart\'s internals:\n      getCartValue() {\n          return this.#cart.#items.reduce((s, i) => s + i.price * i.qty, 0);\n          // accesses Cart\'s PRIVATE #items directly - requires access to private!\n      }\n  }\n  // Changing Cart\'s internal structure for items → breaks User.getCartValue()\n  // Changing User\'s address structure → breaks ShoppingCart.checkout()\n  // Can\'t test Cart without a real User; can\'t test User without a real Cart\n\nThe fix - Law of Demeter ("talk to friends, not strangers"):\n  class User {\n      // Expose domain-level methods, not internal data structures:\n      getDefaultShippingAddress() { return this.#addresses[this.#defaultAddressIdx]; }\n      getDefaultPaymentMethod()   { return this.#payments[this.#defaultPaymentIdx]; }\n      getLoyaltyDiscount()        { return this.#loyaltyPoints > 1000 ? 0.10 : 0; }\n  }\n\n  class ShoppingCart {\n      checkout() {\n          // Calls USER\'s OWN methods - not User\'s internals\n          const address  = this.#user.getDefaultShippingAddress();  // ✅ one level\n          const payment  = this.#user.getDefaultPaymentMethod();    // ✅ one level\n          const discount = this.#user.getLoyaltyDiscount();         // ✅ one level\n          // Cart knows NOTHING about addresses being an array or loyalty points being a number\n      }\n  }\n  // The Law of Demeter (LoD): only call methods on:\n  //   - The object itself\n  //   - Objects passed as arguments\n  //   - Objects your constructor injected\n  //   - Objects you create locally\n  // NEVER on objects RETURNED by those (the "two dots" smell: obj.getPart().getDetail())',
    bullets: [
      '❤️‍🔥 Inappropriate Intimacy: Cart reaches into User\'s array indices; User accesses Cart\'s private items',
      '❌ Consequence: change either class\'s internal structure → the other class breaks',
      '📏 Law of Demeter: only call methods on your own members, args, injected deps, or locally created objects',
      '✅ Fix: User exposes getDefaultShippingAddress() - Cart calls that, not user.addresses[user.defaultIdx]',
    ],
    tip: 'The Law of Demeter (formulated at Northeastern University in 1987) is sometimes phrased as "only talk to your immediate friends" or "don\'t talk to strangers." The practical heuristic is the "two dots" or "train wreck" smell: order.getCustomer().getAddress().getCity(). Each dot is a level of coupling - you\'re now dependent on Order having a customer, that customer having an address, and that address having a city. If Customer changes how it stores addresses, your code breaks - even though you\'re in Order\'s code. The fix: order.getCustomerCity() - one method that encapsulates the path. Or even better: if you need city for shipping, pass city as a method parameter rather than reaching into the object graph.',
  },
  {
    type: 'theory',
    title: 'Mistake #13: Speculative Generality & Over-Engineering 🔭',
    text: 'Speculative Generality is building for hypothetical future requirements that may never arrive. It produces systems that are complex to understand, slow to change, and often wrong for the actual future needs when they finally arrive.\n\nSpeculative Generality patterns:\n  // 1. ABSTRACT FACTORIES "just in case":\n  // We have ONE database. But the architect adds:\n  abstract class AbstractDatabaseFactory {\n      abstract createConnection(): Connection;\n      abstract createTransaction(): Transaction;\n      abstract createQueryBuilder(): QueryBuilder;\n  }\n  class PostgresFactory extends AbstractDatabaseFactory { /* 80 lines */ }\n  // Reason: "we might need MySQL someday"\n  // Reality: 3 years later, still only Postgres. 80 lines of dead complexity.\n\n  // 2. PLUGIN SYSTEMS for 2 use cases:\n  class DiscountEngine {\n      #plugins = [];\n      registerPlugin(plugin) { this.#plugins.push(plugin); }\n      calculateDiscount(order) {\n          return this.#plugins.reduce((d, p) => d + p.calculate(order), 0);\n      }\n  }\n  // Built a full plugin architecture for discount calculation.\n  // In 2 years: exactly 2 discount types exist (percentage + fixed amount).\n  // Both could have been two if-statements in one function.\n  // The plugin system added: 40 lines of engine, registration ceremony,\n  // ordering complexity, debugging difficulty - for zero actual gain.\n\n  // 3. STRATEGY PATTERN where there is only one strategy:\n  class SortStrategy  { sort(arr) { throw new Error("abstract"); } }\n  class QuickSort     extends SortStrategy { sort(arr) { /* ... */ } }\n  // One implementation. sort(arr) is called with arr.sort() everywhere.\n  // The abstraction adds zero value.\n\nHow to fight speculative generality:\n  THE RULE OF THREE:\n    - ONCE: write inline code. Don\'t abstract.\n    - TWICE: note the duplication. Consider a TODO.\n    - THREE TIMES: now abstract. You have enough examples to know what the interface should be.\n  This prevents both duplication (don\'t abstract once) and premature abstraction (don\'t abstract twice).\n\n  ASK BEFORE ADDING INDIRECTION:\n    "What is the CONCRETE REQUIREMENT this solves TODAY?"\n    "How many implementations will exist in the NEXT SIX MONTHS?"\n    If the answer is "zero" or "one" - simplify.\n\n  OVER-ENGINEERING COSTS:\n    - Complexity: more concepts for new engineers to learn\n    - Indirection: reading code requires jumping through more layers\n    - Wrong abstraction: when the real requirement arrives, it doesn\'t fit\n    - Maintenance: more code = more code to maintain, update, and test',
    bullets: [
      '🔭 Speculative Generality: building plugin systems, abstract factories, strategy patterns for 1 use case',
      '📏 Rule of Three: abstract ONCE = don\'t; TWICE = consider; THREE TIMES = now you know the interface',
      '❓ The test: "what CONCRETE requirement does this solve TODAY?" - no answer = don\'t build it',
      '❌ Over-engineering costs: wrong abstraction when real requirement arrives; complexity; indirection overhead',
    ],
    tip: 'The "wrong abstraction when the real requirement arrives" point deserves emphasis. Speculative abstractions are based on a GUESS about future requirements. When the real requirement comes, it almost always needs something slightly different than the guessed abstraction provided. Now you\'re in the worst position: you have an abstraction that doesn\'t fit, you can\'t easily remove it (other code depends on it), and you have to either force the new requirement into the wrong abstraction or fight the abstraction to work around it. Sandi Metz captured this perfectly: "The cost of the wrong abstraction is higher than the cost of duplication." Duplication can be removed when you understand the right abstraction. Wrong abstractions are load-bearing - they\'re far harder to remove.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ block executes REGARDLESS of whether the try block succeeded or threw an exception. It\'s the correct tool for cleanup code (releasing connections, closing files, cancelling timers) - and a missing __________ is a resource leak waiting to happen in any class that manages external resources.',
    codeParts: ['// ❌ MISTAKE: Missing __________ - resource leak on failure:\n\nclass DatabaseService {\n    async runMigration(sql) {\n        const conn = await this.#pool.acquire();\n        try {\n            await conn.begin();\n            await conn.execute(sql);\n            await conn.commit();\n            conn.release();                   // ❌ only releases on SUCCESS\n        } catch (err) {\n            await conn.rollback();\n            conn.release();                   // ❌ duplicated - easy to forget\n            throw err;\n        }\n        // If commit() throws, we never reach conn.release() - CONNECTION LEAK!\n        // If rollback() itself throws, conn.release() in catch is skipped too!\n    }\n\n    // ✅ FIX: Use __________ for guaranteed cleanup:\n    async runMigrationFixed(sql) {\n        const conn = await this.#pool.acquire();\n        try {\n            await conn.begin();\n            await conn.execute(sql);\n            await conn.commit();\n        } catch (err) {\n            await conn.rollback().catch(() => {});  // best-effort rollback\n            throw err;                              // rethrow - caller must know\n        } ', ' {\n            conn.release();   // ✅ ALWAYS releases - success, error, AND if rollback throws\n        }\n    }\n}\n\n// ✅ Pattern: withResource() abstraction using __________:\nasync function withConnection(pool, operation) {\n    const conn = await pool.acquire();\n    try {\n        return await operation(conn);\n    } ', ' {\n        conn.release();   // always runs - zero chance of leak\n    }\n}\n\n// Callers: always-safe resource management:\nawait withConnection(pool, async conn => {\n    await conn.begin();\n    await conn.execute("INSERT INTO ...");\n    await conn.commit();\n    // No release() call needed - withConnection handles it in finally\n});'],
    answer: 'finally',
    tiles: ['finally', 'always', 'cleanup', 'ensure'],
  },
  {
    type: 'theory',
    title: 'Diagnosing Design Mistakes - The Code Review Checklist 🔍',
    text: 'Recognizing design mistakes before they compound requires a systematic approach. Here is a complete diagnostic checklist organized by the SOLID principles - the most widely used framework for OOP design quality.\n\nS - Single Responsibility Principle:\n  ❓ Can you describe what this class does in ONE sentence without "and"?\n  ❓ If you change the billing logic, do you also need to touch authentication code?\n  ❓ Does this file import from 10+ other modules? (God Class symptom)\n  ❓ Is the class name vague? (Manager, Handler, Helper, Utils → red flag)\n  → If any YES: split the class. One class, one responsibility.\n\nO - Open/Closed Principle:\n  ❓ To add a new behaviour, do you have to modify this class?\n  ❓ Is there a long if/switch that changes the class\'s behaviour based on a type?\n  ❓ Each time a new payment type ships, does PaymentService get a new else-if?\n  → If YES: introduce polymorphism or strategy pattern. Open for extension, closed for modification.\n\nL - Liskov Substitution Principle:\n  ❓ Does any subclass override a method to throw UnsupportedOperationException?\n  ❓ Does a function that takes a parent type need to check instanceof to work correctly?\n  ❓ Does any subclass method do LESS than the parent\'s method promises?\n  → If YES: the hierarchy is wrong. Flatten it, split it, or use composition.\n\nI - Interface Segregation Principle:\n  ❓ Does a class implement an interface but have to throw on half the methods?\n  ❓ Does a consumer import a large interface but only use 2 of its 20 methods?\n  ❓ When you change one part of a large interface, do unrelated classes break?\n  → If YES: split the interface into focused, role-specific interfaces.\n\nD - Dependency Inversion Principle:\n  ❓ Does this class create its own dependencies with new SomeConcreteClass()?\n  ❓ Is this class hard to test without setting up a real database/network/filesystem?\n  ❓ To test UserService, do you need a real SMTP server running?\n  → If YES: inject dependencies via constructor; depend on interfaces, not concrete classes.\n\nAdditional diagnostic signals:\n  🔴 Methods longer than 20 lines → extract methods\n  🔴 Deeply nested if/for/try blocks (3+ levels) → extract or refactor\n  🔴 Comments explaining WHAT the code does → rename until self-explanatory\n  🔴 Duplicated logic in 2+ places → extract and name it\n  🔴 Tests require extensive setup just to construct the object → inject dependencies\n  🔴 No tests at all → design is too coupled to test; redesign first',
    bullets: [
      '📋 S: can you describe the class in ONE sentence without "and"? If not → split it',
      '📋 O: adding a new type requires modifying the class? → polymorphism/strategy',
      '📋 L: subclass overrides to throw? → hierarchy is wrong; flatten or compose',
      '📋 D: hard to test without real database? → inject dependencies via constructor',
    ],
    tip: 'The SOLID principles were named and popularized by Robert "Uncle Bob" Martin in the early 2000s, though some principles (like LSP) were formulated decades earlier. They work best as DIAGNOSTIC TOOLS rather than rigid rules. When a design is causing pain - hard to test, hard to change, hard to understand - running through SOLID often pinpoints WHY. The SRP test ("describe in one sentence without and") is particularly practical because it\'s fast and requires no code reading. You can often identify God Classes from their names alone. The DIP test ("hard to test without real infrastructure") is the most powerful: if you can\'t test a class in isolation, it has hidden dependencies that are coupling it to infrastructure. Fix the coupling, and both the testability and the design improve simultaneously.',
  },
  {
    type: 'theory',
    title: 'Refactoring Design Mistakes Safely - The Strangler Fig Pattern 🪴',
    text: 'Knowing what\'s wrong is half the battle; fixing it safely without breaking production is the other half. Large design mistakes can\'t be fixed in one pull request. The Strangler Fig Pattern (named by Martin Fowler after the strangler fig tree) is the most effective strategy for incremental, safe refactoring.\n\nThe Strangler Fig approach:\n  // PHASE 1: Identify the God Class boundary and add a seam.\n  // Before: everything in UserManager\n  class UserManager {\n      login(email, password)     { /* auth code */ }\n      chargeUser(id, amount)     { /* billing code */ }\n      updateProfile(id, data)    { /* profile code */ }\n  }\n\n  // PHASE 2: Extract ONE responsibility into a new class, delegate from old:\n  class AuthService {\n      login(email, password) { /* extracted auth code */ }\n  }\n  class UserManager {   // ← temporarily delegates:\n      #auth = new AuthService();\n      login(email, password)     { return this.#auth.login(email, password); } // delegates!\n      chargeUser(id, amount)     { /* still here */ }\n      updateProfile(id, data)    { /* still here */ }\n  }\n  // All callers of UserManager.login() still work - zero breaking changes.\n  // AuthService now exists and can be independently tested.\n\n  // PHASE 3: Migrate callers one by one:\n  // Old code: await userManager.login(email, password);\n  // New code: await authService.login(email, password);\n  // Run both paths in parallel until all callers are migrated.\n\n  // PHASE 4: Remove the delegation wrapper:\n  class UserManager {\n      // login() no longer exists here - all callers have migrated\n      chargeUser(id, amount)  { /* still here, migrate next */ }\n      updateProfile(id, data) { /* still here, migrate next */ }\n  }\n  // Repeat for each responsibility until UserManager is empty.\n  // Delete UserManager. The strangler fig has consumed the tree.\n\nSafe refactoring rules:\n  1. NEVER refactor and add features at the same time - one change type per commit\n  2. WRITE TESTS BEFORE REFACTORING - the tests verify behaviour is preserved\n  3. DELEGATE BEFORE DELETE - old code delegates to new code; old code removed only after all callers migrate\n  4. SMALL STEPS - each step is independently deployable; a step that\'s "too big to deploy safely" is too big\n  5. PARALLEL RUN - if the stakes are high, run old and new implementations simultaneously\n     and compare outputs before switching over\n  6. FEATURE FLAGS - wrap the new implementation behind a flag; gradually roll out to a % of traffic',
    bullets: [
      '🪴 Strangler Fig: extract ONE responsibility at a time; old delegates to new; callers migrate gradually',
      '🔒 Never: refactor + add feature in the same commit - one change type per PR',
      '✅ Write tests BEFORE refactoring - they\'re your safety net that behaviour is preserved',
      '🚦 Parallel run: high-stakes changes run old + new simultaneously; compare outputs; switch when confident',
    ],
    tip: 'The Strangler Fig Pattern gets its name from the strangler fig tree (Ficus aurea), which begins life as a vine growing on a host tree. Over decades, the fig\'s roots grow to the ground and wrap around the host, gradually taking over its structure. Eventually the host tree dies and rots away, leaving the fig standing independently - having "strangled" the original tree. Fowler chose this metaphor because the strangler fig refactoring NEVER breaks the host (old code): it wraps around it, adding new capability while the old code continues to work. Only when the new code fully takes over is the old code removed. This makes it safe for large-scale refactors in production codebases where "rewrite it all" is not an option.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Exceptional - you\'ve mastered Common OOP Design Mistakes at full depth!\n\n✅ Why design mistakes are costly - compounding: UserManager grows from 200 → 2,400 lines; each change takes longer; technical debt accrues interest; Ward Cunningham\'s debt metaphor; accretion on broken foundations\n✅ God Class - one class with 7 responsibilities (auth, registration, profile, billing, settings, admin); vague name; everyone scared to touch it; SRP fix: one class per responsibility; "if you need AND to describe it, it has too many"\n✅ Anemic Domain Model - Order with 30 getters/setters; setStatus() allows invalid transitions; business logic scattered across service classes; rich domain model: Order.confirm(), Order.addItem() own and enforce invariants; Martin Fowler 2003\n✅ Breaking Encapsulation - 5 leak types: public fields; returning this.#items (return [...this.#items]); returning object reference (Object.freeze({...this.#settings})); storing constructor arg reference (copy on intake); returning raw DB rows instead of domain objects\n✅ let - module-level mutable state (let currentUser, let sessionToken) - any module overwrites it; fix: AuthSession class owns all state as private # fields; defensive copy in getters; no external access to loginAttempts or isLocked\n✅ Inheritance Overuse - AbstractBase for shared utils (UserService IS-A AbstractBase is meaningless); fix: utility module exports, import only what\'s needed; constructor property chain (4-level hierarchy to accumulate properties) → one class with options object\n✅ Premature Abstraction - AbstractUserRepository with ONE implementation; Rule of Three (once: inline, twice: TODO, three times: abstract); YAGNI principle; wrong abstraction when real requirement arrives; Sandi Metz: "wrong abstraction costs more than duplication"\n✅ Wrong Error Handling - silent swallow: catch(err){ return null; } = revenue leak, data corruption; exceptions for flow control: throw StopIteration to end a loop; correct: log + wrap + rethrow; error hierarchy AppError → PaymentError → InsufficientFundsError\n✅ Singleton Anti-Pattern - global state in OOP clothing; hidden dependency (invisible from constructor signature); testing nightmare (can\'t swap for test double); fix: constructor injection - UserService(db); inject InMemoryDatabase in tests\n✅ catch - empty catch block: program continues in corrupted state; billing may or may not have charged; correct: log with context (orderId, error, stack, phase) + throw OrderProcessingError with cause\n✅ Long Parameters / Temporal Coupling - 8 positional params: swap same-type args = silent wrong output; options object fix: named, defaultable, order-irrelevant; temporal coupling: connect() → loadData() → transform() → export() with no enforcement; Builder/fluent state machine fix\n✅ Feature Envy / Primitive Obsession - generateSummary reaches into order 6 times → move method to Order; email as string: who validates, who normalizes? → Email value object: validates once in constructor, toLowerCase automatic, equals() defined\n✅ Refused Bequest - ReadOnlyCollection inherits Collection but add/remove/clear all throw; LSP violated; fillCollection(readOnly) crashes at runtime; fix: ReadableCollection (read-only) ← MutableCollection (extends it); each class only has what it can honor; Java Arrays.asList() cautionary tale\n✅ Mutable Shared State - deposit + withdraw concurrent: both read balance=100; one update lost; immutable value object fix: Money.add() returns NEW Money; optimistic locking fix: check version before write; Mt. Gox bitcoin exchange example\n✅ while - busy-waiting: while(status !== "shipped") blocks event loop; polling every 1s still wasteful; event-driven fix: EventEmitter.once() - zero CPU wasted, immediate notification; Promise-based reactive: waitForShipment() resolves when event fires\n✅ Inappropriate Intimacy - Cart reaches into user.shippingAddresses[user.defaultAddressIndex]; User accesses cart.#items directly; Law of Demeter: only talk to your immediate friends; fix: User.getDefaultShippingAddress() - Cart calls that; no "train wreck" obj.getPart().getDetail()\n✅ Speculative Generality - AbstractDatabaseFactory for ONE database; plugin system for 2 discount types; Strategy with one strategy; Rule of Three; "what CONCRETE requirement does this solve TODAY?"; wrong abstraction when real requirement arrives\n✅ finally - missing finally = resource leak on failure; conn.release() only in try = leaks on commit throw; conn.release() in catch and try = duplicated, easy to miss; finally: always runs - success, error, rollback exception; withConnection(pool, op) abstraction\n✅ SOLID diagnostic checklist - S: one sentence without "and"; O: adding type requires class modification → polymorphism; L: subclass throws → hierarchy wrong; I: consumer imports 20 methods uses 2 → split; D: hard to test without real DB → inject; additional signals: 20+ line methods, 3-level nesting, comments explaining WHAT\n✅ Strangler Fig refactoring - extract ONE responsibility; delegate from old to new; callers migrate one by one; remove delegation wrapper; never refactor + feature in same commit; write tests before refactoring; parallel run for high-stakes; feature flags for gradual rollout',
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

export default function OOPDesignMistakesLessonPage() {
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
