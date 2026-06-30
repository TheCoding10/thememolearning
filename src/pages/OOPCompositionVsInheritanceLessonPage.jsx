import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'Composition vs. Inheritance - Two Ways to Reuse Code 🧩⚖️',
    text: 'There are two fundamental strategies for reusing code in OOP: INHERITANCE and COMPOSITION. They answer the same question - "how do I share behaviour between objects?" - but with different trade-offs.\n\nINHERITANCE ("is-a" relationship):\n  A subclass IS a more specific kind of its parent.\n  class Dog extends Animal { ... }\n  // Dog IS-AN Animal - every Dog method + Animal\'s methods\n  // Dog automatically gets everything Animal has\n  // Relationship baked in at DEFINITION time - static, permanent\n\nCOMPOSITION ("has-a" / "can-do" relationship):\n  An object is ASSEMBLED from smaller, focused parts it contains or delegates to.\n  class Dog {\n      #leg = new Leg();       // Dog HAS-A Leg\n      #voice = new Voice();   // Dog HAS-A Voice\n      #coat = new Coat();     // Dog HAS-A Coat\n  }\n  // Dog is built FROM smaller pieces - no locked-in hierarchy\n  // Relationship established at RUNTIME - flexible, swappable\n\nThe two big questions when choosing:\n  1. IS-A: "Is a Dog truly an Animal in every context, forever?"\n     → If YES → inheritance is natural\n     → If "sometimes" or "in some roles" → prefer composition\n\n  2. BEHAVIOUR REUSE: "Do I want shared code, or shared type identity?"\n     → Shared type identity (Dog IS-AN Animal) → inheritance\n     → Shared behaviour (both Dog and Robot can Walk) → composition\n\nA quick history:\n  Early OOP (1970s–1990s): inheritance was heavily promoted as THE reuse mechanism.\n  Experience taught: deep hierarchies create rigidity, fragility, and coupling.\n  Modern OOP (2000s–present): "Favor Composition Over Inheritance" (GoF Design Patterns book, 1994)\n  became one of the most cited pieces of software design advice.\n  Languages like Go and Rust have no class inheritance at all - only composition.\n  React famously documented that "composition beats inheritance" in its component model.',
    bullets: [
      '🔴 Inheritance = IS-A: Dog IS-AN Animal; subclass gets everything parent has - static, permanent',
      '🟢 Composition = HAS-A: Dog HAS-A Leg, Voice, Coat - assembled from focused parts, flexible',
      '❓ The IS-A test: is Dog truly an Animal in EVERY context forever? If not, composition is safer',
      '📜 GoF (1994): "Favor composition over inheritance" - one of the most influential OOP guidelines ever written',
    ],
    tip: 'The Go programming language was deliberately designed with no class inheritance - only struct embedding (composition) and interface satisfaction. Go\'s creators (Ken Thompson, Rob Pike, Robert Griesemer - three legends of systems programming) had decades of experience with C++ inheritance hierarchies and found them more trouble than they were worth. The language\'s success proves that you can build very large, very robust systems with composition alone. JavaScript, meanwhile, has full prototype-based inheritance AND excellent composition tools - giving you the choice. The expertise is knowing when each applies.',
  },
  {
    type: 'theory',
    title: 'The IS-A vs HAS-A Test - Drawing the Right Boundary 🔍',
    text: 'The IS-A / HAS-A test is the most practical tool for deciding between inheritance and composition. It often reveals hidden design problems before you write a line of code.\n\nIS-A relationships that hold up - inheritance is right:\n  ✅ Circle IS-A Shape - every Circle is genuinely a Shape in all contexts\n  ✅ SavingsAccount IS-A BankAccount - always, every savings account is a bank account\n  ✅ Employee IS-A Person - employees are always people\n  ✅ TypeError IS-A Error - every TypeError is genuinely an Error\n\nIS-A relationships that DON\'T hold up - inheritance is wrong:\n  ❌ Stack IS-A Array? NO.\n     Java made this mistake (java.util.Stack extends java.util.Vector).\n     A Stack should only allow push/pop/peek - but extending Array exposes\n     add(index, element), remove(index), set(index, element)... violating the Stack ADT.\n     Users can bypass the Stack contract entirely. The IS-A failed.\n\n  ❌ Bird IS-A Animal, Penguin IS-A Bird, therefore Penguin can fly()?\n     The Liskov Substitution Principle says: if Penguin overrides fly() to throw,\n     then Penguin is NOT a proper Bird - the inheritance hierarchy is wrong.\n\n  ❌ Square IS-A Rectangle?\n     Mathematically: yes (a square IS a rectangle).\n     In code: if Rectangle allows setWidth(w) and setHeight(h) independently,\n     and Square must keep width === height, then Square cannot behave as Rectangle.\n     LSP violated. Inheritance is wrong here despite the math.\n\n  ❌ Logger IS-A EventEmitter?\n     Many logging libraries extend EventEmitter just to get the emit/on pattern.\n     But a Logger is NOT an EventEmitter - it just needs some of its behaviour.\n     → Composition: Logger HAS-AN EventEmitter internally.\n\nHAS-A relationships that signal composition:\n  ✅ Car HAS-A Engine - swap engine type without reimagining what a Car is\n  ✅ User HAS-A Address - Address is a value object composed into User\n  ✅ Connection HAS-A RetryStrategy - swap retry logic at construction time\n  ✅ Logger HAS-A Formatter + HAS-A Transport - composable pipeline',
    bullets: [
      '✅ Good IS-A: Circle→Shape, SavingsAccount→BankAccount - substitutable in ALL contexts',
      '❌ Bad IS-A: Stack extends Array (Java mistake), Square extends Rectangle - LSP violated',
      '🐧 Penguin problem: if Penguin overrides fly() to throw, the hierarchy itself is the bug',
      '🔄 HAS-A signals: "I need SOME of its behaviour, not its type identity" → compose instead',
    ],
    tip: 'The Stack-extends-Vector mistake in the Java standard library is a cautionary tale cited in almost every OOP textbook. It happened because in the early days of Java (1998), inheritance was seen as the primary reuse mechanism. Today, Java developers are told to use ArrayDeque instead of Stack precisely because of this design error. The lesson: the pressure to reuse code via inheritance is real and seductive, but the IS-A test prevents mistakes that haunt a codebase for decades. In Java\'s case, literally for 25+ years.',
  },
  {
    type: 'theory',
    title: 'The Fragile Base Class Problem - When Parents Break Children ⚠️',
    text: 'The Fragile Base Class Problem (FBCP) is one of the strongest arguments for preferring composition. When you change a base class, you can break all subclasses - even without touching them - because subclasses depend on the INTERNAL BEHAVIOUR of the parent, not just its public interface.\n\nThe problem in action:\n  class List {\n      #items = [];\n      #count = 0;\n\n      add(item) {\n          this.#items.push(item);\n          this.#count++;\n      }\n      addAll(items) {\n          for (const item of items) this.add(item);  // calls this.add()\n          return this;\n      }\n      get count() { return this.#count; }\n  }\n\n  // Subclass that counts how many items were added:\n  class CountingList extends List {\n      #added = 0;\n\n      add(item) {\n          this.#added++;           // count additions\n          super.add(item);         // delegate to parent\n      }\n      get totalAdded() { return this.#added; }\n  }\n\n  const cl = new CountingList();\n  cl.add("a");\n  cl.add("b");\n  cl.addAll(["c", "d"]);   // calls parent\'s addAll → which calls this.add (OVERRIDDEN!)\n  cl.totalAdded;  // What is this?\n  // Expected: 4 (added 4 items)\n  // Actual:   4 - OK here!\n\n  // BUT - if List changes addAll() to use array spread instead of calling this.add():\n  // addAll(items) { this.#items.push(...items); this.#count += items.length; return this; }\n  // Now: cl.addAll([\'c\',\'d\']) SKIPS the overridden add() entirely\n  // cl.totalAdded is now 2 - WRONG\n  // CountingList is broken by a List change it knew NOTHING about.\n\nWhy this happens:\n  Subclasses depend on HOW the parent implements methods, not just WHAT they do.\n  addAll() calling this.add() is an INTERNAL IMPLEMENTATION DETAIL of List.\n  But CountingList relies on it - secretly.\n  When the implementation changes, the subclass silently breaks.\n\nThe composition solution:\n  class CountingList {\n      #inner;      // HAS-A List - composes instead of inheriting\n      #added = 0;\n\n      constructor() { this.#inner = new List(); }\n\n      add(item)      { this.#added++; this.#inner.add(item); return this; }\n      addAll(items)  { items.forEach(i => this.add(i)); return this; }  // always goes through our add()\n      get count()    { return this.#inner.count; }\n      get totalAdded() { return this.#added; }\n  }\n  // Now CountingList fully controls the delegation - no surprise call chains from the parent',
    bullets: [
      '⚠️  FBCP: changing a base class can silently break all subclasses - without modifying them',
      '🔗 Hidden coupling: CountingList secretly depends on addAll() calling this.add() internally',
      '💥 Silent breakage: parent changes addAll() implementation → child\'s count is wrong, no compile error',
      '✅ Composition fix: CountingList HAS-A List; owns its own addAll(); no hidden call-chain dependency',
    ],
    tip: 'The Fragile Base Class Problem was formally described by Mikhail Mikhajlov and Mikhail Potanin in their 1998 paper "Fragile Base Class Problem." The core insight is that inheritance creates a form of coupling that is more insidious than most - it couples the subclass to the INTERNAL IMPLEMENTATION of the parent, not just the public interface. Encapsulation is supposed to protect internals, but inheritance punches through encapsulation: the child can call super.method() and override methods that the parent calls internally. This is why some languages (Kotlin, C# by default, Swift classes) make classes non-inheritable unless explicitly marked as "open" - preventing accidental Fragile Base Class problems.',
  },
  {
    type: 'theory',
    title: 'Deep Inheritance - The Banana Gorilla Jungle Problem 🌿',
    text: 'Joe Armstrong (creator of Erlang) famously described the worst case of deep inheritance: "You wanted a banana but you got a gorilla holding the banana - and the entire jungle." Deep inheritance trees pull in enormous amounts of state and behaviour you never asked for.\n\nWhat deep inheritance looks like:\n  Animal\n  └── Vertebrate\n      └── Mammal\n          └── Primate\n              └── Ape\n                  └── Human\n                      └── Employee\n                          └── Manager\n                              └── RegionalManager\n\n  // To create a RegionalManager, you instantiate a chain of 8 classes:\n  // RegionalManager constructor → Manager constructor → Employee constructor\n  // → Human constructor → Ape constructor → Primate constructor\n  // → Mammal constructor → Vertebrate constructor → Animal constructor\n  // The object carries ALL their state and ALL their methods - even ones you never use.\n\nThe six problems with deep inheritance:\n  1. UNDERSTANDING COST:\n     To understand RegionalManager, read 8 classes across 8 files.\n     Overrides may shadow methods several levels up - hard to trace.\n\n  2. TESTING COST:\n     To unit-test RegionalManager, you must set up valid state for ALL ancestors.\n     "Simple" tests require elaborate setup just to make the object constructable.\n\n  3. CHANGE PROPAGATION:\n     Change Animal → check Vertebrate, Mammal, Primate, Ape, Human,\n     Employee, Manager, RegionalManager for breakage. Every class, every time.\n\n  4. DIAMOND PROBLEM (in languages with multiple inheritance):\n     If Employee extends both Worker and Citizen, and both extend Person,\n     which Person.speak() does Employee.speak() use?\n     JavaScript sidesteps this by only allowing single inheritance,\n     but it resurfaces in mixin ordering.\n\n  5. METHOD RESOLUTION COMPLEXITY:\n     Long prototype chains mean property lookups traverse many levels.\n     Performance: JavaScript checks each level until found or reaches Object.prototype.\n\n  6. INFLEXIBILITY:\n     Employee\'s entire type identity is locked at class definition.\n     Can\'t make an Employee also be an Author without another level of hierarchy.\n\nThe 3-level rule of thumb:\n  Maximum 3 levels of inheritance in most production code:\n    Level 1: Error (built-in)\n    Level 2: AppError extends Error (your base)\n    Level 3: ValidationError extends AppError (specific type)\n  If you feel you need a 4th level, reach for composition instead.',
    bullets: [
      '🌿 "Banana-gorilla-jungle": wanted one method, got 8 classes of state and behaviour',
      '📚 Understanding cost: reading RegionalManager means reading ALL 8 ancestor classes',
      '🧪 Testing cost: must set up valid state for ALL ancestors just to instantiate the object',
      '📏 3-level rule: Error → AppError → ValidationError; 4th level → reach for composition',
    ],
    tip: 'The 3-level rule is a heuristic, not an absolute law - framework code (like DOM classes: EventTarget → Node → Element → HTMLElement → HTMLInputElement) legitimately goes deeper because it models a real, stable hierarchy. The rule applies to YOUR application code. When your inheritance tree starts to feel like a research project, that\'s a signal. The test: can a new engineer understand what a class does without reading its entire ancestry? If yes, the depth is manageable. If they need to read five files to understand one class, the hierarchy is a liability.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword declares a block-scoped, non-reassignable binding - the preferred way in modern JavaScript to declare behaviour objects, mixin factories, and composed capabilities. In composition patterns, each behavior is typically a __________ declaration: clear, immutable, and immediately self-documenting.',
    codeParts: ['// Composition via behaviour objects - each capability declared with __________:\n\n', ' canFly = {\n    fly()   { return `${this.name} soars through the sky!`; },\n    land()  { return `${this.name} touches down gracefully.`; },\n    glide() { return `${this.name} glides on the thermals.`; },\n};\n\n', ' canSwim = {\n    swim()  { return `${this.name} glides through the water!`; },\n    dive()  { return `${this.name} plunges beneath the surface.`; },\n    float() { return `${this.name} drifts effortlessly.`; },\n};\n\n', ' canRun = {\n    run()    { return `${this.name} sprints at full speed!`; },\n    sprint() { return `${this.name} reaches top velocity.`; },\n    trot()   { return `${this.name} trots steadily.`; },\n};\n\n', ' canSing = {\n    sing()  { return `${this.name} belts out a tune!`; },\n    chirp() { return `${this.name} chirps cheerfully.`; },\n};\n\n// Compose a Duck - pick only the capabilities it actually has:\n', ' Duck = (name) => {\n    ', ' self = { name };\n    return Object.assign(self, canFly, canSwim, canRun, canSing);\n};\n\n// Compose an Ostrich - can run but NOT fly, swim, or sing:\n', ' Ostrich = (name) => Object.assign({ name }, canRun);\n\n// Compose an Eagle - flies and runs, doesn\'t swim or sing:\n', ' Eagle = (name) => Object.assign({ name }, canFly, canRun);\n\n', ' duck = Duck("Donald");\nduck.fly();   // "Donald soars through the sky!"\nduck.swim();  // "Donald glides through the water!"\nduck.run();   // "Donald sprints at full speed!"'],
    answer: 'const',
    tiles: ['const', 'let', 'var', 'static'],
  },
  {
    type: 'theory',
    title: 'Functional Mixins - Composing Capabilities Into Classes 🧬',
    text: 'Functional mixins are the most powerful composition pattern in modern JavaScript. A mixin is a function that TAKES a base class and RETURNS a new class with additional capabilities mixed in. This lets you layer behaviours onto any class without building a fixed hierarchy.\n\nThe functional mixin pattern:\n  // Each mixin is a function: Base => extended class\n  const Serializable = (Base) => class extends Base {\n      serialize()   { return JSON.stringify(this); }\n      static deserialize(json) { return Object.assign(new this(), JSON.parse(json)); }\n      toJSON() {\n          const keys = Object.keys(this);\n          return Object.fromEntries(keys.map(k => [k, this[k]]));\n      }\n  };\n\n  const Timestamped = (Base) => class extends Base {\n      #createdAt = new Date();\n      #updatedAt = new Date();\n      touch() { this.#updatedAt = new Date(); return this; }\n      get createdAt() { return this.#createdAt; }\n      get updatedAt()  { return this.#updatedAt; }\n  };\n\n  const Validatable = (Base) => class extends Base {\n      #errors = [];\n      get errors()    { return [...this.#errors]; }\n      get isValid()   { return this.#errors.length === 0; }\n      addError(field, msg) { this.#errors.push({ field, msg }); return this; }\n      clearErrors()   { this.#errors = []; return this; }\n  };\n\n  const Taggable = (Base) => class extends Base {\n      #tags = new Set();\n      addTag(tag)     { this.#tags.add(tag); return this; }\n      removeTag(tag)  { this.#tags.delete(tag); return this; }\n      hasTag(tag)     { return this.#tags.has(tag); }\n      get tags()      { return [...this.#tags]; }\n  };\n\n  // The base class - minimal:\n  class Entity {\n      constructor(id) { this.id = id; }\n  }\n\n  // COMPOSE: mix exactly the capabilities each class needs:\n  class User extends Serializable(Timestamped(Validatable(Taggable(Entity)))) {\n      #name;\n      #email;\n      constructor(id, name, email) {\n          super(id);\n          this.#name  = name;\n          this.#email = email;\n      }\n      get name()  { return this.#name; }\n      get email() { return this.#email; }\n      validate() {\n          this.clearErrors();\n          if (!this.#name.trim())         this.addError("name", "required");\n          if (!this.#email.includes("@")) this.addError("email", "invalid format");\n          return this.isValid;\n      }\n  }\n\n  class Product extends Serializable(Timestamped(Taggable(Entity))) {\n      // Product is Serializable + Timestamped + Taggable - but NOT Validatable\n      constructor(id, sku, price) {\n          super(id);\n          this.sku   = sku;\n          this.price = price;\n      }\n  }\n\n  const user = new User("u1", "Alice", "alice@example.com");\n  user.validate();          // uses Validatable\n  user.serialize();         // uses Serializable\n  user.touch();             // uses Timestamped\n  user.addTag("premium");   // uses Taggable\n  user instanceof Entity;   // true',
    bullets: [
      '🧬 Mixin = (Base) => class extends Base { ...extras }; - takes a class, returns a richer class',
      '🔗 Stacking: Serializable(Timestamped(Validatable(Taggable(Entity)))) - each layer adds capabilities',
      '🎯 Precision: User gets all 4 mixins; Product skips Validatable - exactly what each class needs',
      '🏷️  Private fields in mixins: each mixin\'s #tags, #errors, #createdAt - truly isolated, no collisions',
    ],
    tip: 'The functional mixin pattern solves one of the most persistent problems in class-based OOP: you want multiple inheritance of behaviour without the diamond problem. The mixin chain Serializable(Timestamped(Validatable(Taggable(Entity)))) creates a single linear prototype chain - no diamond. The ORDER matters though: if two mixins define the same method, the outermost one wins (Serializable\'s method takes priority over Timestamped\'s). This is the same Method Resolution Order (MRO) that Python\'s C3 linearization algorithm formalizes. In JavaScript, since mixins build a left-to-right chain, the leftmost mixin\'s method wins. Design mixins to be as independent as possible to avoid these conflicts.',
  },
  {
    type: 'theory',
    title: 'Composition via Injection - HAS-A with Private Members 🔒',
    text: 'The most encapsulated form of composition injects dependencies as PRIVATE MEMBERS. The outer class holds references to composed objects internally - callers see only the outer class\'s clean interface, with no knowledge of the internal structure.\n\nInjected composition - full example:\n  // Small, focused pieces:\n  class Logger {\n      #prefix;\n      constructor(prefix) { this.#prefix = prefix; }\n      info(msg)  { console.log(`[INFO]  ${this.#prefix}: ${msg}`); }\n      warn(msg)  { console.warn(`[WARN]  ${this.#prefix}: ${msg}`); }\n      error(msg) { console.error(`[ERROR] ${this.#prefix}: ${msg}`); }\n  }\n\n  class RetryStrategy {\n      #maxAttempts; #delayMs; #backoff;\n      constructor({ maxAttempts=3, delayMs=1000, backoff=2 } = {}) {\n          this.#maxAttempts = maxAttempts;\n          this.#delayMs     = delayMs;\n          this.#backoff     = backoff;\n      }\n      async execute(operation) {\n          let last;\n          for (let n = 1; n <= this.#maxAttempts; n++) {\n              try { return await operation(); }\n              catch (err) {\n                  last = err;\n                  if (n < this.#maxAttempts)\n                      await new Promise(r => setTimeout(r, this.#delayMs * this.#backoff ** (n-1)));\n              }\n          }\n          throw last;\n      }\n  }\n\n  class Cache {\n      #store = new Map();\n      #ttlMs;\n      constructor(ttlMs = 60_000) { this.#ttlMs = ttlMs; }\n      set(key, value)  { this.#store.set(key, { value, exp: Date.now() + this.#ttlMs }); }\n      get(key)         { const e = this.#store.get(key); return e && e.exp > Date.now() ? e.value : null; }\n      has(key)         { return this.get(key) !== null; }\n      delete(key)      { this.#store.delete(key); }\n  }\n\n  // COMPOSED class - HAS-A Logger + HAS-A RetryStrategy + HAS-A Cache:\n  class UserService {\n      #repo;\n      #log    = new Logger("UserService");               // HAS-A Logger\n      #retry  = new RetryStrategy({ maxAttempts: 3 });   // HAS-A RetryStrategy\n      #cache  = new Cache(5 * 60_000);                   // HAS-A Cache (5 min TTL)\n\n      constructor(repo) { this.#repo = repo; }\n\n      async getUser(id) {\n          if (this.#cache.has(id)) {\n              this.#log.info(`cache hit for user ${id}`);\n              return this.#cache.get(id);\n          }\n          this.#log.info(`fetching user ${id} from repo`);\n          const user = await this.#retry.execute(() => this.#repo.findById(id));\n          this.#cache.set(id, user);\n          return user;\n      }\n      async updateUser(id, updates) {\n          this.#log.info(`updating user ${id}`);\n          const user = await this.#retry.execute(() => this.#repo.update(id, updates));\n          this.#cache.delete(id);  // invalidate\n          return user;\n      }\n  }\n  // Callers only see: getUser(id), updateUser(id, updates)\n  // Logger, RetryStrategy, Cache - completely hidden behind private members',
    bullets: [
      '🔒 Private composition: #log, #retry, #cache - HAS-A relationships hidden behind # fields',
      '🧹 Clean interface: callers see getUser()/updateUser(); zero knowledge of Logger/RetryStrategy/Cache',
      '🔄 Swappable: inject a different RetryStrategy in tests (aggressive retry, or no retry); Logger unchanged',
      '🏗️  Testability: pass a MockCache or InMemoryRepo in the constructor - no infrastructure needed in tests',
    ],
    tip: 'There is an important distinction between composition with injection and composition with hard-coded instances. `this.#log = new Logger(...)` inside the constructor is "hard-coded" composition - Logger is baked in and cannot be swapped. `constructor(log, retry, cache)` is "injected" composition - callers provide the pieces, enabling testing and flexibility. The choice depends on context: if Logger never needs to be mocked or swapped (e.g., it always logs to console), hard-coding is fine and simpler. If you need to test UserService without real logging, or swap to a silent logger in tests, injection is better. Start with the simpler approach; add injection when the need is concrete.',
  },
  {
    type: 'theory',
    title: '"Favor Composition Over Inheritance" - The GoF Principle Explained 📖',
    text: 'The Design Patterns book (Gang of Four, 1994) gave this advice in its introduction and then demonstrated it with almost every pattern in the book. It\'s often misquoted as "never use inheritance" - but the real message is more nuanced.\n\nWhat the GoF actually said:\n  "Favor object composition over class inheritance ... our experience is that designers overuse\n  inheritance as a reuse technique, and designs are often made more reusable (and simpler) by\n  depending more on object composition."\n\nWhen to FAVOR COMPOSITION:\n  1. BEHAVIOUR REUSE without type identity:\n     "I need both Dog and Robot to have walk() behaviour, but a Dog IS-NOT-A Robot"\n     → Composition: const walkable = { walk() {...} }; Object.assign(Dog.prototype, walkable);\n\n  2. MIXING UNRELATED CONCERNS:\n     "I need logging, caching, and retry on my UserService"\n     → Composition: UserService HAS-A Logger, HAS-A Cache, HAS-A RetryStrategy\n     (A UserService IS-NOT-A Logger)\n\n  3. RUNTIME VARIATION:\n     "The payment strategy should be configurable per merchant"\n     → Strategy pattern (composition): PaymentService HAS-A PaymentStrategy\n     (which can be Stripe, PayPal, or CryptoGateway)\n\n  4. AVOIDING FRAGILE BASE CLASS:\n     "If I extend this library class, future library updates might silently break me"\n     → Compose instead: wrap the library class in a private member\n\nWhen to USE INHERITANCE:\n  1. TRUE IS-A THAT SATISFIES LSP:\n     "ValidationError IS-AN Error - every ValidationError can substitute an Error"\n     → class ValidationError extends Error {} - correct use\n\n  2. FRAMEWORK EXTENSION POINTS:\n     Frameworks explicitly design for inheritance:\n     class MyPlugin extends BasePlugin {}  - expected and documented\n     React class components: class MyComp extends React.Component {} (legacy, but valid)\n\n  3. STABLE, WELL-UNDERSTOOD TAXONOMIES:\n     DOM: HTMLButtonElement extends HTMLElement extends Element extends Node extends EventTarget\n     These hierarchies are stable, documented standards - inheritance is correct\n\n  4. SHARING STATE THAT IS NATURALLY INHERITED:\n     AbstractShape has #color and #lineWidth - all shapes share these; inheritance distributes them\n\nThe combined approach:\n  class EventEmitter {\n      // concrete base - inheritance for EventTarget behaviour\n  }\n  class Logger extends EventEmitter {\n      // HAS-A Formatter (composition) - because Logger IS-AN EventEmitter\n      #formatter = new JsonFormatter();  // but USES a Formatter, not IS-A Formatter\n  }',
    bullets: [
      '📖 GoF quote: "designers OVERuse inheritance" - the advice is to rebalance, not eliminate',
      '🟢 Use composition: behaviour reuse without type identity; mixing unrelated concerns; runtime variation',
      '🟡 Use inheritance: true LSP-satisfying IS-A; framework extension points; stable taxonomies',
      '🎯 Best: BOTH - class Logger extends EventEmitter (IS-A) with #formatter = new JsonFormatter() (HAS-A)',
    ],
    tip: 'A useful mental model: inheritance models TYPES (what something IS), while composition models CAPABILITIES (what something CAN DO). A Dog IS-AN Animal - so inheritance captures the type relationship. But "can fly", "can swim", "can hibernate" are CAPABILITIES that cut across type boundaries. A Duck IS-AN Animal (inheritance) AND CAN fly AND CAN swim (composition). When you ask "what type is this?", inheritance gives you the answer. When you ask "what can this do?", capabilities via composition give you the answer. Most real objects need both - they have a type identity AND they have capabilities. Using both mechanisms for their respective jobs is idiomatic modern OOP.',
  },
  {
    type: 'theory',
    title: 'The Liskov Substitution Principle - The Inheritance Fitness Test 🧪',
    text: 'The Liskov Substitution Principle (LSP - the "L" in SOLID) is the clearest test for whether inheritance is being used correctly. If a subclass cannot substitute its parent in all contexts without breaking callers, the inheritance hierarchy is wrong.\n\nFormal definition (Barbara Liskov, 1987):\n  If S is a subtype of T, then objects of type T in a program may be replaced\n  with objects of type S without altering any desirable property of the program.\n\nThe Square-Rectangle Problem - the canonical LSP violation:\n  class Rectangle {\n      #width; #height;\n      constructor(w, h) { this.#width = w; this.#height = h; }\n      setWidth(w)   { this.#width  = w; }  // can change dimensions independently\n      setHeight(h)  { this.#height = h; }\n      get area()    { return this.#width * this.#height; }\n  }\n\n  class Square extends Rectangle {\n      setWidth(w)   { super.setWidth(w);  super.setHeight(w); }  // must keep equal\n      setHeight(h)  { super.setWidth(h);  super.setHeight(h); }  // must keep equal\n  }\n\n  // A function that expects a Rectangle:\n  function stretchHorizontally(rect) {\n      rect.setWidth(rect.width * 2);  // "just double the width"\n      // Caller assumes: only width changes\n  }\n  // With a Rectangle: area doubles - expected ✅\n  // With a Square:    BOTH width AND height double - area quadruples - unexpected ❌\n  // Square CANNOT substitute Rectangle. LSP violated. Inheritance is wrong.\n\nFix 1 - make both immutable (compose instead of inherit):\n  class Rectangle {\n      constructor(width, height) { this.width = width; this.height = height; }\n      get area() { return this.width * this.height; }\n      withWidth(w)  { return new Rectangle(w, this.height); }  // returns NEW Rectangle\n      withHeight(h) { return new Rectangle(this.width, h); }\n  }\n  class Square {\n      constructor(side) { this.side = side; }\n      get area() { return this.side ** 2; }\n      withSide(s) { return new Square(s); }\n  }\n  // No inheritance needed - different shapes, different contracts.\n\nThe LSP checklist for an inheritance decision:\n  ✅ Method postconditions: subclass should only STRENGTHEN guarantees (or keep them)\n  ✅ Method preconditions: subclass should only WEAKEN requirements (or keep them)\n  ✅ No throwing where parent doesn\'t: if parent\'s fly() returns a string, child can\'t throw\n  ✅ Substitutability: swap parent for child throughout - nothing should break',
    bullets: [
      '🧪 LSP: replace parent with child anywhere - no behaviour should break for the caller',
      '📐 Square-Rectangle failure: stretchHorizontally(square) quadruples area instead of doubling - LSP violated',
      '🔧 Fix: make shapes immutable with withWidth()/withHeight() returning new instances - no mutation surprises',
      '✅ LSP checklist: stronger postconditions OK; weaker preconditions OK; no new throws; fully substitutable',
    ],
    tip: 'The Square-Rectangle problem is philosophically subtle: mathematically, a square IS a rectangle. But in OOP, types are defined by BEHAVIOUR, not mathematical set membership. A Rectangle\'s behaviour contract includes "setWidth changes only the width" - a contract that Square CANNOT fulfill. This is why LSP talks about "behavioural subtyping" not "mathematical subtyping." The lesson for practice: if you find yourself overriding a method to do LESS than the parent (throw an exception, return a different type, have surprising side effects), you\'re violating LSP and inheritance is the wrong tool. The behavioural contract must be a proper subset - strictly honoured.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ statement iterates over the VALUES of any iterable object - arrays, Sets, Maps, generators, and any object implementing the iterator protocol. It\'s the standard tool for traversing composed behavior maps, capability registries, and plugin systems built on composition.',
    codeParts: ['// Composition via a behavior registry - iterate with __________:\n\nclass CompositeEntity {\n    #name;\n    #behaviors = new Map();   // behavior name → implementation object\n\n    constructor(name) { this.#name = name; }\n\n    use(name, behavior) {\n        this.#behaviors.set(name, behavior);\n        // Mix behavior methods onto this object:\n        ', ' (const [methodName, fn] of Object.entries(behavior)) {\n            this[methodName] = fn.bind(this);   // bind so "this" is this CompositeEntity\n        }\n        return this;\n    }\n\n    can(name) { return this.#behaviors.has(name); }\n\n    describe() {\n        const caps = [];\n        ', ' (const [name] of this.#behaviors) {\n            caps.push(name);\n        }\n        return `${this.#name} can: ${caps.join(", ")}`;\n    }\n\n    get name() { return this.#name; }\n}\n\n// Behavior definitions - plain objects:\nconst flying  = { fly:  function() { return `${this.name} takes flight!`; }, land: function() { return `${this.name} lands.`; } };\nconst swimming = { swim: function() { return `${this.name} dives in!`; } };\nconst running  = { run:  function() { return `${this.name} runs!`; } };\nconst climbing = { climb: function() { return `${this.name} scales the cliff!`; } };\n\n// Compose a Duck at RUNTIME - add/remove behaviors dynamically:\nconst duck = new CompositeEntity("Donald")\n    .use("flying",  flying)\n    .use("swimming", swimming)\n    .use("running",  running);\n\nduck.fly();          // "Donald takes flight!"\nduck.swim();         // "Donald dives in!"\nduck.can("climbing"); // false\nduck.describe();     // "Donald can: flying, swimming, running"\n\n// Compose differently ', ' (const [cap, impl] of new Map([["flying", flying], ["climbing", climbing]])) {\n    // Could add capabilities to another entity dynamically\n}'],
    answer: 'for',
    tiles: ['for', 'while', 'each', 'loop'],
  },
  {
    type: 'theory',
    title: 'Object.create() - Prototype-Based Composition Without Classes 🔗',
    text: 'JavaScript\'s prototype system allows a lighter form of composition that doesn\'t need class syntax at all. Object.create(proto) creates a new object that delegates property lookups to proto - a direct expression of the prototype chain without inheritance ceremony.\n\nPrototype delegation for shared behaviour:\n  // Define behaviour objects (prototypes, not classes):\n  const flyable = {\n      fly()   { return `${this.name} takes to the sky!`; },\n      land()  { return `${this.name} descends.`; },\n  };\n  const swimmable = {\n      swim()  { return `${this.name} glides through water.`; },\n      dive()  { return `${this.name} plunges deep.`; },\n  };\n  const runnable = {\n      run()   { return `${this.name} sprints!`; },\n      rest()  { return `${this.name} rests.`; },\n  };\n\n  // Compose a "duck" prototype from multiple behaviours:\n  const duckProto = Object.assign(Object.create(null), flyable, swimmable, runnable);\n  // Object.create(null) → clean object with NO Object.prototype methods\n  // Object.assign copies all methods into one prototype object\n\n  // Factory function - creates duck instances delegating to duckProto:\n  function createDuck(name, breed) {\n      return Object.assign(Object.create(duckProto), { name, breed });\n  }\n\n  const donald = createDuck("Donald", "Mallard");\n  donald.fly();    // → "Donald takes to the sky!"   (delegated to duckProto → flyable)\n  donald.swim();   // → "Donald glides through water." (delegated to duckProto → swimmable)\n  donald.run();    // → "Donald sprints!"              (delegated to duckProto → runnable)\n\n  // donald\'s own properties: { name: "Donald", breed: "Mallard" }\n  // donald\'s prototype:  duckProto (has fly, land, swim, dive, run, rest)\n  // No classes, no extends, no new keyword required\n\nDelegation chains - OLOO style (Objects Linking to Other Objects):\n  // Kyle Simpson\'s "OLOO" pattern avoids class entirely:\n  const Animal = {\n      init(name, sound) { this.name = name; this.sound = sound; return this; },\n      speak()  { return `${this.name} says ${this.sound}`; },\n  };\n  const Dog = Object.assign(Object.create(Animal), {\n      init(name) { Animal.init.call(this, name, "woof"); return this; },\n      fetch(item) { return `${this.name} fetches the ${item}!`; },\n  });\n\n  const rex = Object.create(Dog).init("Rex");\n  rex.speak();      // "Rex says woof" - delegates to Animal\n  rex.fetch("ball"); // "Rex fetches the ball!" - own method on Dog\n  Object.getPrototypeOf(rex) === Dog;     // true\n  Object.getPrototypeOf(Dog) === Animal;  // true - delegation chain',
    bullets: [
      '🔗 Object.create(proto): new object delegates lookups to proto - composition without class syntax',
      '🧹 Object.create(null): creates object with zero prototype - no toString, valueOf, hasOwnProperty',
      '🔄 Factory + Object.assign: createDuck combines own data (name, breed) + delegated methods (fly, swim)',
      '🏷️  OLOO: Kyle Simpson\'s pattern - pure prototype delegation; no class, no new, no extends anywhere',
    ],
    tip: 'Object.create() is what\'s happening under the hood when you write class Dog extends Animal - the class syntax is syntactic sugar over prototype linkage. Understanding Object.create() gives you a mental model of exactly how the prototype chain works without the syntax layer. OLOO (Objects Linking to Other Objects) is Kyle Simpson\'s argument that JavaScript\'s native object system is actually BETTER than class-based OOP for composition, and that the class syntax imports problems from classical OOP without adding much value. Whether or not you agree with that position, understanding OLOO deeply illuminates how JavaScript actually works.',
  },
  {
    type: 'theory',
    title: 'Mixin Conflicts - Collision Resolution and Safe Mixins 🔀',
    text: 'When you compose multiple mixins, method name conflicts are the primary hazard. Understanding how to detect and resolve them makes the difference between a robust composition system and a subtle, hard-to-debug one.\n\nConflict scenario:\n  const Serializable = Base => class extends Base {\n      toString() { return JSON.stringify(this); }  // ← toString defined\n  };\n  const Loggable = Base => class extends Base {\n      toString() { return `[${this.constructor.name}]`; }  // ← toString ALSO defined\n  };\n\n  class Entity {}\n  class User extends Serializable(Loggable(Entity)) {}\n  // Mixin order: Entity → Loggable → Serializable\n  // Serializable is outermost → its toString() WINS\n  new User().toString();  // JSON.stringify result - Loggable\'s version is SILENTLY OVERRIDDEN\n\nSafe mixin pattern - check for conflicts at apply time:\n  function applyMixin(Base, mixin) {\n      // Get all methods that the mixin would add:\n      const mixinMethods = Object.getOwnPropertyNames(\n          Object.getPrototypeOf(mixin(class {})).prototype ?? {}\n      );\n      // Check if any already exist on Base (excluding constructor, Object.prototype methods):\n      const skip = new Set(["constructor", "toString", "valueOf", "hasOwnProperty"]);\n      const conflicts = mixinMethods.filter(m => !skip.has(m) && m in Base.prototype);\n      if (conflicts.length > 0) {\n          console.warn(`Mixin conflict: methods [${conflicts.join(", ")}] already exist on ${Base.name}`);\n      }\n      return mixin(Base);\n  }\n\nNaming conventions for conflict avoidance:\n  // Prefix mixin method names with a unique prefix:\n  const Serializable = Base => class extends Base {\n      serializable_toJSON() { return JSON.stringify(this); }   // prefixed\n      serializable_fromJSON(s) { return Object.assign(new this.constructor(), JSON.parse(s)); }\n  };\n\n  // OR use Symbols as method names - guaranteed unique:\n  const SERIALIZE   = Symbol("serialize");\n  const DESERIALIZE = Symbol("deserialize");\n  const Serializable = Base => class extends Base {\n      [SERIALIZE]() { return JSON.stringify(this); }\n  };\n\n  class User extends Serializable(Entity) {}\n  const u = new User("Alice");\n  u[SERIALIZE]();  // works - no possible conflict with any other method\n\nThe conflict rules:\n  1. Outermost mixin wins on same-named methods\n  2. Explicitly override in the final class to control which version runs\n  3. Use Symbol keys for "private" mixin API - zero collision risk\n  4. Document which methods each mixin adds (a key to readable composition)',
    bullets: [
      '⚠️  Conflict: two mixins defining toString() - outermost wins silently; inner version lost',
      '🛡️  Safe applyMixin: check for conflicts at apply time, warn when detected',
      '🏷️  Prefix strategy: serializable_toJSON() - namespace prevents accidental collision',
      '🔑 Symbol keys: const SERIALIZE = Symbol() - mathematically unique; zero collision risk ever',
    ],
    tip: 'Symbol-keyed mixin methods are the most robust solution to mixin conflicts because Symbols are guaranteed to be unique - no two Symbols are ever equal, even if created with the same description string. Symbol("serialize") !== Symbol("serialize"). This means a mixin can use Symbols as method names and be 100% certain that no other mixin or user code will accidentally shadow or be shadowed by those methods. The downside is that callers must hold a reference to the Symbol to call the method - it can\'t be discovered by name alone. This is a feature in some designs (a form of capability security) but a nuisance in others. Use Symbols for mixin-internal protocols; use named methods (with prefix conventions) for mixin-public APIs.',
  },
  {
    type: 'theory',
    title: 'React and Composition - How a Framework Rejected Inheritance 🎨',
    text: 'React\'s evolution from class components to hooks is one of the most prominent real-world endorsements of composition over inheritance. React\'s official documentation explicitly states: "At Facebook, we use React in thousands of components, and we haven\'t found any use cases where we would recommend creating component inheritance hierarchies. Props and composition give you all the flexibility you need."\n\nThe class component era - where inheritance WAS used:\n  class Component extends React.Component {\n      // React\'s own internal base class - one level of inheritance that React owns\n  }\n  class MyComp extends React.Component {\n      // Users inherit from React.Component - but should NOT inherit from each other\n      // There is no pattern like class MyComp extends OtherComp\n  }\n\nThe HOC pattern - composition via function wrapping:\n  // Higher-Order Component: a function that takes a component and returns an enhanced one\n  function withAuth(WrappedComponent) {\n      return function AuthWrapper(props) {\n          const user = useAuth();\n          if (!user) return <Redirect to="/login" />;\n          return <WrappedComponent {...props} user={user} />;\n      };\n  }\n  function withLogging(WrappedComponent) {\n      return function LoggingWrapper(props) {\n          useEffect(() => { console.log("mount:", WrappedComponent.name); }, []);\n          return <WrappedComponent {...props} />;\n      };\n  }\n  // Compose: withLogging(withAuth(UserProfile)) - stack wrappers like mixins\n\nThe hooks era - composition via custom hooks:\n  // Custom hooks are the modern composition mechanism:\n  function useAuth() {\n      const [user, setUser] = useState(null);\n      useEffect(() => { AuthService.getCurrentUser().then(setUser); }, []);\n      return user;\n  }\n  function useCart() {\n      const [items, setItems] = useState([]);\n      const addItem    = useCallback(item => setItems(prev => [...prev, item]), []);\n      const removeItem = useCallback(id => setItems(prev => prev.filter(i => i.id !== id)), []);\n      return { items, addItem, removeItem };\n  }\n  function useDebounce(value, delay) {\n      const [debouncedValue, setDebouncedValue] = useState(value);\n      useEffect(() => {\n          const timer = setTimeout(() => setDebouncedValue(value), delay);\n          return () => clearTimeout(timer);  // cleanup\n      }, [value, delay]);\n      return debouncedValue;\n  }\n\n  // A component COMPOSES hooks - no inheritance at all:\n  function CheckoutPage() {\n      const user    = useAuth();            // composed auth logic\n      const { items, addItem } = useCart(); // composed cart logic\n      const search  = useDebounce(query, 300); // composed debounce logic\n      // All state management: composed from small hooks, zero class hierarchy\n  }',
    bullets: [
      '🎨 React\'s verdict: "haven\'t found any use cases where component inheritance hierarchies are needed"',
      '🔧 HOC pattern: withAuth(withLogging(Component)) - composition via function wrapping, like mixins',
      '🪝 Hooks era: useAuth(), useCart(), useDebounce() - compose stateful logic like functions, not classes',
      '📦 Hooks insight: share logic without sharing a class hierarchy; each hook is an independent composable unit',
    ],
    tip: 'The move from HOCs to hooks in React 2019 is interesting from a composition perspective. HOCs compose components - they\'re essentially functional mixins for React components. But they had problems: "wrapper hell" (deeply nested component trees), prop drilling and naming collisions, and opaque debugging. Hooks solve the same composition goal but at the logic level, not the component level. Instead of wrapping your component in another component to add auth logic, you call useAuth() inside your component. This is more direct, more readable, and eliminates the naming conflict problem entirely. The evolution illustrates that "how to compose" is an active research question - there\'s no final answer.',
  },
  {
    type: 'theory',
    title: 'Entity-Component-System - Composition at Industrial Scale 🎮',
    text: 'The Entity-Component-System (ECS) pattern is used in game engines (Unity, Unreal Engine 5, DOTS) and high-performance simulations. It takes composition to its logical extreme: objects have NO methods of their own - all behaviour comes from SYSTEMS operating on COMPONENTS attached to entities.\n\nECS architecture:\n  ENTITY: just an ID - a number, nothing else:\n    const PLAYER_ENTITY   = 1;\n    const ENEMY_ENTITY    = 2;\n    const PROJECTILE      = 3;\n\n  COMPONENT: pure data - no methods:\n    class Position  { constructor(x, y) { this.x = x; this.y = y; } }\n    class Velocity  { constructor(vx, vy) { this.vx = vx; this.vy = vy; } }\n    class Health    { constructor(hp, max) { this.hp = hp; this.max = max; } }\n    class Renderable { constructor(sprite, zIndex) { this.sprite = sprite; this.zIndex = zIndex; } }\n    class Collider  { constructor(radius) { this.radius = radius; } }\n    class Player    {}   // tag component - no data, just marks "this is player-controlled"\n    class Enemy     { constructor(aggro = 200) { this.aggro = aggro; } }\n\n  WORLD: maps entity IDs to their components:\n    class World {\n        #components = new Map();  // Map<EntityId, Map<ComponentType, ComponentInstance>>\n        #nextId = 1;\n\n        createEntity() { return this.#nextId++; }\n\n        addComponent(entityId, component) {\n            if (!this.#components.has(entityId)) this.#components.set(entityId, new Map());\n            this.#components.get(entityId).set(component.constructor, component);\n            return this;\n        }\n        getComponent(entityId, Type) {\n            return this.#components.get(entityId)?.get(Type);\n        }\n        query(...types) {\n            // Returns entities that have ALL requested component types:\n            const result = [];\n            for (const [id, comps] of this.#components) {\n                if (types.every(T => comps.has(T))) result.push(id);\n            }\n            return result;\n        }\n    }\n\n  SYSTEM: logic that operates on entities with specific components:\n    class MovementSystem {\n        update(world, dt) {\n            for (const id of world.query(Position, Velocity)) {\n                const pos = world.getComponent(id, Position);\n                const vel = world.getComponent(id, Velocity);\n                pos.x += vel.vx * dt;\n                pos.y += vel.vy * dt;\n            }\n        }\n    }\n    class HealthSystem {\n        update(world) {\n            for (const id of world.query(Health)) {\n                const h = world.getComponent(id, Health);\n                if (h.hp <= 0) world.destroyEntity(id);\n            }\n        }\n    }\n\n  // Building entities via composition:\n  const world = new World();\n  const player = world.createEntity();\n  world\n      .addComponent(player, new Position(0, 0))\n      .addComponent(player, new Velocity(0, 0))\n      .addComponent(player, new Health(100, 100))\n      .addComponent(player, new Renderable("hero.png", 10))\n      .addComponent(player, new Collider(16))\n      .addComponent(player, new Player());   // tag: player-controlled',
    bullets: [
      '🎮 ECS: Entity = ID only; Component = pure data; System = logic operating on entities with specific components',
      '🔧 Zero class hierarchy: a "player" is just an entity with specific components attached - not a PlayerClass',
      '🔄 Dynamic composition: add/remove components at runtime to change an entity\'s behaviour - a ghost gains Collider when it materialises',
      '⚡ Performance: systems process contiguous component arrays - CPU cache-friendly; used in AAA game engines (Unity DOTS)',
    ],
    tip: 'ECS is the ultimate "composition over inheritance" architecture. There are no class hierarchies at all - just entities (IDs), components (data bags), and systems (logic). A "player" is not a PlayerClass that extends CharacterClass that extends EntityClass. It\'s just an entity with Position, Velocity, Health, Player, and Renderable components. An "enemy" is an entity with Position, Velocity, Health, Enemy, and Renderable - nearly the same components, different behavior from the Enemy component\'s data (aggro range, AI state). Unity\'s DOTS (Data-Oriented Technology Stack) uses ECS specifically for performance: components stored in contiguous arrays, systems process them in cache-friendly linear loops - often 100x faster than class-based approaches for large simulations.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword brings bindings from another module into the current scope. Module-level composition - __________ specific behavior factories from dedicated files - is one of the cleanest architectural patterns for managing composed capabilities in large applications.',
    codeParts: ['// Module-level composition: __________ specific behaviors from dedicated modules:\n\n// behaviors/flyable.js:\n// export const Flyable = Base => class extends Base { fly() {...} land() {...} };\n\n// behaviors/swimmable.js:\n// export const Swimmable = Base => class extends Base { swim() {...} dive() {...} };\n\n// behaviors/serializable.js:\n// export const Serializable = Base => class extends Base { serialize() {...} };\n\n// behaviors/validatable.js:\n// export const Validatable = Base => class extends Base { validate() {...} };\n\n// entities/user.js - ', ' ONLY the behaviors User actually needs:\n', ' { Serializable, Validatable } from "../behaviors/serializable.js";\n\n// Note: we do NOT import Flyable or Swimmable - User has neither capability\n\n// entities/eagle.js - ', ' flying + serialization (not swimming, not validation):\n', ' { Flyable }        from "../behaviors/flyable.js";\n', ' { Serializable }   from "../behaviors/serializable.js";\n\n// entities/duck.js - ', ' all locomotion behaviors:\n', ' { Flyable }      from "../behaviors/flyable.js";\n', ' { Swimmable }    from "../behaviors/swimmable.js";\n\n// Each entity file imports ONLY what it needs - clear capability declaration at file top.\n// A new developer reading duck.js immediately knows:\n//   "A Duck can fly and swim" - just from the imports.'],
    answer: 'import',
    tiles: ['import', 'require', 'include', 'use'],
  },
  {
    type: 'theory',
    title: 'Role Modeling - When One Object Plays Many Roles 🎭',
    text: 'One of the strongest arguments for composition is modeling objects that play MULTIPLE UNRELATED ROLES. A Person can be both an Employee AND an Author AND a Volunteer. Single inheritance can\'t model this without artificial hierarchies - composition handles it naturally.\n\nThe multiple-role problem with inheritance:\n  // Attempt: Employee extends Person, Author extends Person\n  // But JavaScript allows only one parent class!\n  // Wrong approach 1: deep chain (Employee extends Author extends Person)\n  //   → An Employee IS-AN Author? No - only if the person happens to be both.\n  //   → All employees are now authors - incorrect.\n  // Wrong approach 2: multiple copies (EmployeeAuthor extends Person)\n  //   → Combinatorial explosion: EmployeeVolunteer, AuthorVolunteer, EmployeeAuthorVolunteer...\n\nThe composition solution - role mixins:\n  // Core identity class:\n  class Person {\n      #name; #dob;\n      constructor(name, dob) { this.#name = name; this.#dob = dob; }\n      get name()  { return this.#name; }\n      get age()   { return new Date().getFullYear() - this.#dob.getFullYear(); }\n  }\n\n  // Role mixins - each models ONE role:\n  const Employee = Base => class extends Base {\n      #department; #salary; #hireDate;\n      initEmployee({ department, salary, hireDate }) {\n          this.#department = department;\n          this.#salary     = salary;\n          this.#hireDate   = hireDate;\n          return this;\n      }\n      get department()  { return this.#department; }\n      get salary()      { return this.#salary; }\n      get yearsService() {\n          return new Date().getFullYear() - this.#hireDate.getFullYear();\n      }\n      requestLeave(days) { return `${this.name} requests ${days} days leave.`; }\n  };\n\n  const Author = Base => class extends Base {\n      #publications = [];\n      #penName;\n      initAuthor({ penName } = {}) { this.#penName = penName; return this; }\n      publish(title, year) { this.#publications.push({ title, year }); return this; }\n      get publications() { return [...this.#publications]; }\n      get penName()      { return this.#penName ?? this.name; }\n      get publishedCount() { return this.#publications.length; }\n  };\n\n  const Volunteer = Base => class extends Base {\n      #organization; #hoursLogged = 0;\n      initVolunteer(org) { this.#organization = org; return this; }\n      logHours(h) { this.#hoursLogged += h; return this; }\n      get organization()  { return this.#organization; }\n      get hoursLogged()   { return this.#hoursLogged; }\n  };\n\n  // Alice plays all three roles:\n  class Alice extends Employee(Author(Volunteer(Person))) {}\n  const alice = new Alice("Alice Chen", new Date("1988-03-15"));\n  alice.initEmployee({ department: "Engineering", salary: 120_000, hireDate: new Date("2018-01-10") });\n  alice.initAuthor({ penName: "A.C. Chen" });\n  alice.initVolunteer("Code for Good");\n  alice.publish("Clean Code Patterns", 2022);\n  alice.logHours(40);\n\n  alice.requestLeave(5);   // Employee role\n  alice.publications;      // Author role\n  alice.hoursLogged;       // Volunteer role\n  alice.age;               // Person identity',
    bullets: [
      '🎭 Multiple roles: Alice is Employee + Author + Volunteer - single inheritance can\'t model this without explosion',
      '💥 Combinatorial problem: EmployeeAuthor, EmployeeVolunteer, AuthorVolunteer... 2^n classes for n roles',
      '✅ Role mixin solution: Employee(Author(Volunteer(Person))) - compose exactly the roles Alice plays',
      '🔌 Separate init: initEmployee(), initAuthor(), initVolunteer() - each role\'s setup is independent',
    ],
    tip: 'The combinatorial explosion problem is real and painful in large codebases. Suppose you have 4 roles (Employee, Author, Volunteer, Investor). With inheritance you\'d need to model every possible combination of roles a person might play - that\'s 2^4 - 1 = 15 subclasses. Add a 5th role (BoardMember): 31 subclasses. 6th role: 63. With composition, you have 6 role mixins and compose them freely - O(n) mixins handle O(2^n) combinations. This scaling difference is why role-based modeling almost always leads to composition in practice. The mixin pattern was explicitly designed to solve this exponential combinatorial problem.',
  },
  {
    type: 'theory',
    title: 'Cross-Cutting Concerns - Composition for Logging, Caching, Timing 🔄',
    text: 'Cross-cutting concerns are behaviours that "cut across" many classes - logging, caching, validation, timing, transaction management, authorization. They don\'t belong to any one class but need to apply to many. Composition (via higher-order classes or decorators) is the canonical solution.\n\nThe problem - scattered concern:\n  class UserService {\n      async getUser(id) {\n          console.time("UserService.getUser");    // logging - duplicated\n          console.log("[INFO] getUser called");    // logging - duplicated\n          const result = await this.#repo.findById(id);\n          console.timeEnd("UserService.getUser"); // logging - duplicated\n          return result;\n      }\n  }\n  class OrderService {\n      async getOrder(id) {\n          console.time("OrderService.getOrder"); // SAME logging boilerplate - duplicated\n          console.log("[INFO] getOrder called");\n          const result = await this.#repo.findById(id);\n          console.timeEnd("OrderService.getOrder");\n          return result;\n      }\n  }\n  // Logging logic copy-pasted into every service method\n\nComposition solution - cross-cutting concerns as class factories:\n  // Apply timing + logging to ANY class:\n  function withTiming(Base) {\n      return class extends Base {\n          // Wrap every method with timing:\n          constructor(...args) {\n              super(...args);\n              const proto = Object.getPrototypeOf(Base.prototype);\n              Object.getOwnPropertyNames(Base.prototype).forEach(method => {\n                  if (method === "constructor" || typeof this[method] !== "function") return;\n                  const original = this[method].bind(this);\n                  this[method] = async function (...args) {\n                      const start = performance.now();\n                      try {\n                          const r = await original(...args);\n                          console.log(`${Base.name}.${method}: ${(performance.now()-start).toFixed(1)}ms ✅`);\n                          return r;\n                      } catch (err) {\n                          console.log(`${Base.name}.${method}: ${(performance.now()-start).toFixed(1)}ms ❌`);\n                          throw err;\n                      }\n                  };\n              });\n          }\n      };\n  }\n\n  function withCache(ttlMs = 60_000) {\n      return Base => class extends Base {\n          #cache = new Map();\n          async getUser(id) {\n              const hit = this.#cache.get(id);\n              if (hit && hit.exp > Date.now()) return hit.value;\n              const v = await super.getUser(id);\n              this.#cache.set(id, { value: v, exp: Date.now() + ttlMs });\n              return v;\n          }\n      };\n  }\n\n  // Compose: plain service + timing + caching:\n  const TimedCachedUserService = withCache(60_000)(withTiming(UserService));\n  const svc = new TimedCachedUserService(repo);\n  svc.getUser(42);  // cached, timed, logged - zero changes to UserService itself',
    bullets: [
      '🔄 Cross-cutting: logging, caching, timing need to apply to many classes - not owned by any one',
      '❌ Duplication: same timing boilerplate copy-pasted into every service - maintenance nightmare',
      '✅ withTiming(Base): wraps every method with timing - apply once, works on any class',
      '🎯 Compose: withCache(60_000)(withTiming(UserService)) - add both concerns without touching UserService',
    ],
    tip: 'Cross-cutting concerns solved via composition are the foundation of Aspect-Oriented Programming (AOP). AOP as a formal paradigm (AspectJ for Java) tried to solve this problem with special language syntax ("pointcuts" and "advice"). JavaScript achieves the same result with functional class factories (withTiming, withCache) or the TC39 Stage 3 Decorators proposal (@timed, @cached applied to class methods as annotations). The decorator pattern and the mixin pattern are solving the same fundamental problem: applying behaviour to classes without modifying them. When decorator support in JavaScript stabilizes, `@timed @cached class UserService {}` will be the idiomatic way to compose cross-cutting concerns.',
  },
  {
    type: 'theory',
    title: 'TypeScript - Type-Level Composition with Intersection Types 🔷',
    text: 'TypeScript adds a type system on top of JavaScript\'s composition patterns. Intersection types (&) let you compose types the same way functional mixins compose behaviour - creating a combined type that has all members of both.\n\nIntersection types - type-level composition:\n  // Define role interfaces:\n  interface Serializable {\n      serialize(): string;\n      deserialize(data: string): void;\n  }\n  interface Timestamped {\n      readonly createdAt: Date;\n      readonly updatedAt: Date;\n      touch(): void;\n  }\n  interface Validatable {\n      readonly isValid: boolean;\n      readonly errors: Array<{field: string; msg: string}>;\n      validate(): boolean;\n  }\n  interface Taggable {\n      readonly tags: string[];\n      addTag(tag: string): this;\n      removeTag(tag: string): this;\n      hasTag(tag: string): boolean;\n  }\n\n  // INTERSECTION: combine any set of interfaces:\n  type UserRecord = Serializable & Timestamped & Validatable & Taggable & {\n      readonly id: string;\n      name: string;\n      email: string;\n  };\n  // UserRecord has ALL members of all four interfaces + id/name/email\n  // TypeScript enforces that any class claiming to be UserRecord implements everything\n\n  // Type-safe mixin factory:\n  type Constructor<T = {}> = new (...args: any[]) => T;\n\n  function Serializable<TBase extends Constructor>(Base: TBase) {\n      return class extends Base implements Serializable {\n          serialize()              { return JSON.stringify(this); }\n          deserialize(data: string) { Object.assign(this, JSON.parse(data)); }\n      };\n  }\n  function Timestamped<TBase extends Constructor>(Base: TBase) {\n      return class extends Base {\n          readonly createdAt = new Date();\n          updatedAt = new Date();\n          touch() { (this as any).updatedAt = new Date(); return this; }\n      };\n  }\n\n  // TypeScript infers the composed type automatically:\n  const TimestampedSerializableEntity = Serializable(Timestamped(Entity));\n  //    TypeScript knows: TimestampedSerializableEntity has serialize(), deserialize(),\n  //    createdAt, updatedAt, touch() - AND all of Entity\'s members\n\n  // Utility types for composition:\n  type ReadonlyTimestamped = Readonly<Timestamped>;  // all properties readonly\n  type PartialUser = Partial<UserRecord>;             // all properties optional (for updates)\n  type UserKeys = keyof UserRecord;                  // "id" | "name" | "email" | ...\n  type PickedUser = Pick<UserRecord, "id" | "name">; // only id and name',
    bullets: [
      '🔷 Intersection types: A & B & C - combined type that has ALL members of all three',
      '🎯 Type inference: TypeScript infers Serializable(Timestamped(Entity))\'s type automatically',
      '📐 Constructor<T>: generic mixin constraint - Base must be a class constructor; type-safe mixin factory',
      '🛠️  Utility types: Partial<T>, Readonly<T>, Pick<T,K>, Omit<T,K> - type-level composition tools',
    ],
    tip: 'TypeScript\'s type system uses structural typing (duck typing at the type level), which means intersection types compose types by their SHAPE, not by a declared hierarchy. If type A has {name: string} and type B has {age: number}, then A & B is {name: string; age: number} - regardless of any class relationships. This is different from nominal typing (Java/C# where types are compatible based on declared inheritance). Structural typing is naturally suited to composition: if your object has the right shape, it satisfies the type - no inheritance required. This is one reason TypeScript feels so natural to JavaScript developers who already compose via prototype chain and mixins.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword makes a value, function, or class available to other modules that import it. In composition-based architectures, each behavior module __________ its mixin factory - keeping each capability in its own file, cleanly separated, and importable on demand.',
    codeParts: ['// Each behavior module exports its mixin - clean, separated, importable on demand:\n\n// ---------- behaviors/flyable.js ----------\n', ' const Flyable = (Base) => class extends Base {\n    #airspeed = 0;\n    fly(speed = 60) {\n        this.#airspeed = speed;\n        return `${this.name} takes off at ${speed} km/h!`;\n    }\n    land() {\n        this.#airspeed = 0;\n        return `${this.name} lands smoothly.`;\n    }\n    get airspeed() { return this.#airspeed; }\n};\n\n// ---------- behaviors/swimmable.js ----------\n', ' const Swimmable = (Base) => class extends Base {\n    #depth = 0;\n    swim(depth = 0) {\n        this.#depth = depth;\n        return `${this.name} swims at ${depth}m depth.`;\n    }\n    get depth() { return this.#depth; }\n};\n\n// ---------- behaviors/trackable.js ----------\n', ' const Trackable = (Base) => class extends Base {\n    #history = [];\n    recordLocation(lat, lng) {\n        this.#history.push({ lat, lng, time: Date.now() });\n        return this;\n    }\n    get locationHistory() { return [...this.#history]; }\n    get lastLocation() { return this.#history.at(-1) ?? null; }\n};\n\n// ---------- entities/duck.js - import and compose ----------\n// import { Flyable }   from "../behaviors/flyable.js";\n// import { Swimmable } from "../behaviors/swimmable.js";\n// import { Trackable } from "../behaviors/trackable.js";\n\nclass Entity {\n    constructor(name) { this.name = name; }\n}\n\n// Compose Duck from imported behaviors:\nclass Duck extends Flyable(Swimmable(Trackable(Entity))) {}\n\nconst duck = new Duck("Daffy");\nduck.fly(80);              // "Daffy takes off at 80 km/h!"\nduck.swim(2);              // "Daffy swims at 2m depth."\nduck.recordLocation(51.5, -0.12);  // records GPS location\nduck.lastLocation;        // { lat: 51.5, lng: -0.12, time: ... }\n\n// Note: ', ' makes each mixin available; import brings it in where needed.\n// One module = one behavior = one clear responsibility.'],
    answer: 'export',
    tiles: ['export', 'module', 'provide', 'expose'],
  },
  {
    type: 'theory',
    title: 'When Inheritance IS the Right Choice - Recognizing True IS-A 🟢',
    text: 'After all the arguments for composition, it\'s important to be precise about when inheritance is genuinely the right tool. Composition is often better, but inheritance is not wrong - it\'s just frequently misapplied. Here are the clearest cases where inheritance wins.\n\nCase 1: Framework extension points (designed for inheritance):\n  // Frameworks explicitly design base classes for users to extend:\n  class React.Component { /* lifecycle, setState, forceUpdate */ }\n  class MyComp extends React.Component { render() { return <div>...</div>; } }\n  // This is the intended usage - inheritance is correct here.\n\nCase 2: Stable, well-known taxonomies:\n  // DOM hierarchy - stable for 25+ years:\n  EventTarget → Node → Element → HTMLElement → HTMLInputElement\n  // These are genuinely IS-A relationships; incredibly stable; well-documented.\n  // The HTMLInputElement IS-AN HTMLElement IS-AN Element IS-A Node - always.\n\nCase 3: Error hierarchies - canonical use of inheritance:\n  class AppError       extends Error { constructor(msg, code)   { super(msg); this.code = code; } }\n  class NetworkError   extends AppError { constructor(url, status) { super(`${status} ${url}`, "NETWORK"); this.url = url; } }\n  class AuthError      extends NetworkError { constructor(url) { super(url, 401); } }\n  class NotFoundError  extends NetworkError { constructor(url) { super(url, 404); } }\n\n  // Perfect IS-A: AuthError IS-A NetworkError IS-AN AppError IS-AN Error\n  // Callers can catch at any level:\n  try { ... } catch (e) {\n      if (e instanceof AuthError)    { redirect("/login"); }\n      else if (e instanceof NetworkError) { showNetworkBanner(); }\n      else if (e instanceof AppError)     { logAppError(e); }\n      else throw e;  // unknown - rethrow\n  }\n  // instanceof works up the chain - catching AppError catches NetworkError and AuthError too\n\nCase 4: Sharing NON-TRIVIAL state that is naturally common:\n  class AbstractShape {\n      #color; #lineWidth;\n      constructor(color, lineWidth) { this.#color = color; this.#lineWidth = lineWidth; }\n      get color()    { return this.#color; }\n      setColor(c)    { this.#color = c; return this; }\n      // ... shared state that every shape genuinely has\n  }\n  // Circle, Rectangle, Triangle all genuinely ARE-A Shape, and they all genuinely HAVE color + lineWidth.\n  // Inheritance distributes this common state correctly.\n\nCase 5: TypeScript/Java-style framework class hierarchies:\n  // NestJS controllers:\n  @Controller("/users")\n  class UsersController extends BaseController { ... }  // designed for this\n\nThe inheritance rulebook:\n  ✅ TRUE IS-A satisfying LSP\n  ✅ Framework explicitly designed for it\n  ✅ Stable taxonomy (errors, DOM, UI components)\n  ✅ Sharing genuine common state\n  ❌ Just to reuse some methods (use composition)\n  ❌ More than 3 levels deep (usually wrong)\n  ❌ Overriding to throw or no-op (LSP violation)',
    bullets: [
      '🟢 Framework extension: React.Component, BaseController - designed for inheritance; use it',
      '🟢 Error hierarchies: AuthError → NetworkError → AppError → Error - textbook IS-A chain',
      '🟢 Stable taxonomies: DOM, UI component trees - stable 25+ years; hierarchy is load-bearing',
      '❌ "Just to reuse methods": use composition; ❌ 4+ levels deep: almost always wrong',
    ],
    tip: 'Error hierarchies are the example where inheritance is nearly always the right choice, and it\'s worth examining why. Error subclasses satisfy all the inheritance criteria: AuthError IS-A NetworkError IS-AN AppError IS-AN Error - the is-a relationship is true in every context. The hierarchy is stable (these HTTP error semantics don\'t change). Callers genuinely use instanceof to catch at the right abstraction level. And the shared data (message, stack trace) is genuinely common to all errors. Compare this to the Stack-extends-Vector mistake: Stack IS-NOT-A Vector; the type identity was wrong. The contrast makes the principle concrete: IS-A in name vs IS-A in behaviour are very different things.',
  },
  {
    type: 'theory',
    title: 'Anti-Patterns - Getting Composition and Inheritance Wrong 🚩',
    text: 'Both inheritance AND composition can be misused. Knowing the anti-patterns of each approach completes the picture.\n\nInheritance anti-patterns:\n  1. INHERITANCE FOR REUSE (not IS-A):\n     class MyUtils extends Array { ... }\n     // MyUtils is NOT an Array - don\'t want push/pop/splice as your public API\n     // Solution: MyUtils HAS-A array internally\n\n  2. CONCRETE-CONCRETE INHERITANCE:\n     class Dog extends Animal { ... }\n     class GoldenRetriever extends Dog { ... }\n     class GoldenRetrieverPuppy extends GoldenRetriever { ... }  // ❌ too specific, too deep\n     // After 3 levels of concrete classes, reconsider\n\n  3. OVERRIDING TO THROW / EMPTY:\n     class Ostrich extends Bird {\n         fly() { throw new Error("Ostriches can\'t fly"); } // ❌ LSP violation\n     }\n     // If you override to throw, the hierarchy is wrong\n\n  4. USING INHERITANCE TO ADD UNRELATED BEHAVIOUR:\n     class Manager extends Employee {  // Employee IS-A Person - correct\n         // Now adding completely unrelated behaviour:\n         sendEmailNewsletter() { ... }  // ❌ Manager IS-NOT-A NewsletterSender\n         // Better: NewsletterSender mixin\n     }\n\nComposition anti-patterns:\n  1. OVER-DECOMPOSITION:\n     class Engine { }\n     class Piston { }\n     class CylinderHead { }\n     class FuelInjector { }\n     class ThrottleBody { }\n     // Every piece is its own class - "compose" becomes reading 40 files to understand 1 concept\n     // Compose at the RIGHT granularity; don\'t decompose past the point of clarity\n\n  2. COMPOSITION TO AVOID UNDERSTANDING THE DOMAIN:\n     // Using composition to dodge answering "is this an IS-A relationship?"\n     // Sometimes the answer IS inheritance - not a problem to be avoided\n\n  3. WRAPPER CHAINS WITHOUT VALUE:\n     const a = new LoggingWrapper(new CachingWrapper(new RetryingWrapper(new AuthWrapper(repo))));\n     // 5 layers, each adding one thing - vs just injecting all behaviours as a composed class\n\n  4. MIXIN OVERUSE - everything is a mixin:\n     // When every behaviour is a mixin, mixin conflict debugging becomes a full-time job\n     // Reserve mixins for genuinely cross-cutting behaviour\n\nThe balanced approach:\n  Default to composition - it\'s more flexible in more situations.\n  Reach for inheritance when the IS-A test AND LSP both pass clearly.\n  Use mixins for cross-cutting capabilities that span otherwise-unrelated types.\n  Never exceed 3 levels of application-code inheritance.',
    bullets: [
      '🚩 Inheritance abuse: extending for reuse (not IS-A); 4+ levels deep; overriding to throw',
      '🚩 Composition abuse: over-decomposition (40 tiny classes); wrapper chains adding no value; mixins for everything',
      '✅ Default: composition - more flexible; reach for inheritance only when IS-A + LSP both clearly pass',
      '📏 The rule: composition for capabilities; inheritance for type identity; mixins for cross-cutting concerns',
    ],
    tip: 'The "wrapper chains without value" anti-pattern is sometimes called "decorator hell" - the same problem React was trying to solve with hooks instead of HOCs. When you wrap LoggingWrapper(CachingWrapper(RetryWrapper(AuthWrapper(repo)))), the call stack becomes 5 levels deep, debugging shows cryptic wrapper class names instead of the class you care about, and the mental model requires understanding 5 different wrappers. A composed class that simply HAS-A logger, cache, retry strategy, and auth checker - all as private members - is usually clearer. Use wrapper chains when the order of application matters dynamically; use private-member composition when the combination is fixed at construction time.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding - you\'ve mastered Composition vs. Inheritance at full depth!\n\n✅ Composition vs Inheritance - IS-A vs HAS-A; inheritance = type identity; composition = capability assembly; the GoF "favour composition" advice in context; Go and Rust chose composition-only; history from 1970s OOP to modern practice\n✅ IS-A vs HAS-A test - ✅ Circle IS-A Shape; ❌ Stack IS-A Array (Java mistake), ❌ Square IS-A Rectangle (LSP fails); Logger IS-NOT-AN EventEmitter → compose; the test catches design errors before they\'re written\n✅ Fragile Base Class Problem - CountingList relies on addAll() calling this.add() internally; List changes addAll() → child silently broken; composition fix: CountingList HAS-A List, owns its own addAll() - no hidden call chain\n✅ Deep inheritance - banana-gorilla-jungle; 8-level chain; understanding cost; testing cost; change propagation; diamond problem; the 3-level rule for application code\n✅ const - object literal behaviour composition (canFly, canSwim, canRun); Object.assign to compose; Duck gets all four; Ostrich gets only canRun; declarative at the binding site\n✅ Functional mixins - (Base) => class extends Base {}; Serializable/Timestamped/Validatable/Taggable; stack like onion layers; private # fields in mixins isolate per-mixin state; mixin order determines method precedence\n✅ Composition via injection - #log, #retry, #cache as private members; UserService.getUser uses all three; callers see only getUser()/updateUser(); swap components in tests; hard-coded vs injected distinction\n✅ GoF principle - "designers OVERuse inheritance"; use composition for: behaviour reuse without type identity, mixing unrelated concerns, runtime variation, avoiding FBCP; use inheritance for: true LSP IS-A, framework extension, stable taxonomies, shared common state\n✅ Liskov Substitution Principle - formal definition; Square-Rectangle violation: stretchHorizontally(square) quadruples area; fix: immutable withWidth()/withHeight() returning new instances; LSP checklist: no new throws, substitutability preserved\n✅ for - for...of iterating over a Map of composed behaviors; CompositeEntity.use() mixes in methods; describe() traverses #behaviors Map; runtime-composable entity; capabilities added dynamically\n✅ Object.create() - prototype delegation without class syntax; flyable/swimmable/runnable as plain objects; duckProto = Object.assign(Object.create(null), ...behaviours); OLOO pattern; Kyle Simpson\'s all-composition style\n✅ Mixin conflicts - outermost mixin\'s method wins silently; safe applyMixin with conflict detection; prefix strategy (serializable_toJSON); Symbol keys (const SERIALIZE = Symbol()) - mathematically unique, zero collision risk\n✅ React and composition - "haven\'t found use cases for inheritance hierarchies"; HOC pattern = functional mixin for components; hooks (useAuth, useCart, useDebounce) = composable logic units; hooks solved HOC wrapper hell\n✅ ECS pattern - Entity = ID only; Component = pure data; System = logic on component-sets; Unity DOTS; addComponent(player, new Position()) at runtime; world.query(Position, Velocity) returns matching entities; 100x perf vs class-based for simulations\n✅ import - import { Flyable } from behaviors/flyable.js; module-level composition; each file imports ONLY the mixins it uses; new dev reads imports → immediately knows capabilities; separation of each behaviour into its own module\n✅ Role modeling - Alice is Employee + Author + Volunteer; single inheritance: combinatorial explosion (2^n subclasses); composition: Employee(Author(Volunteer(Person))); separate init methods per role; O(n) mixins handle O(2^n) role combinations\n✅ Cross-cutting concerns - logging/caching/timing scattered in every class → duplication; withTiming(Base) wraps all methods automatically; withCache(60_000)(withTiming(UserService)); AOP paradigm; TC39 Decorators Stage 3\n✅ TypeScript - intersection types: A & B & C; Constructor<T> generic constraint for type-safe mixin factories; TypeScript infers composed type automatically; Partial<T>, Readonly<T>, Pick<T,K> utility composition\n✅ export - export const Flyable/Swimmable/Trackable; one module = one behavior = one responsibility; clear import graph shows capability ownership; import brings in only needed behaviors\n✅ When inheritance IS right - framework extension (React.Component); error hierarchies (AuthError→NetworkError→AppError→Error); stable DOM taxonomy; sharing genuine common state (AbstractShape #color); 3 levels max for application code\n✅ Anti-patterns - inheritance: for reuse not IS-A, concrete-concrete 4+ deep, override to throw, add unrelated behaviour; composition: over-decomposition, wrapper chains without value, mixin overuse; balanced rule: composition default, inheritance when IS-A + LSP pass, mixins for cross-cutting',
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

export default function OOPCompositionVsInheritanceLessonPage() {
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
