import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Are Attributes? The Data Inside Every Object 📊',
    text: 'Attributes (also called instance variables, fields, or properties) are the named pieces of data stored inside every object. They represent the STATE of an object - what it knows, what it remembers, what currently describes it.\n\nTerminology across languages:\n  Java/C++:   "instance variable" or "field"\n  Python:     "attribute" or "instance variable"\n  JavaScript: "property"\n  C#:         "property" or "field"\n  Ruby:       "instance variable" (prefixed with @)\n  All refer to the same concept - data stored on an object.\n\nAttributes vs local variables vs parameters:\n  class Employee {\n      constructor(name, salary) {\n          // "name" and "salary" here are PARAMETERS - they exist only\n          // during the constructor call, then disappear:\n          let tempId = generateId();  // LOCAL VARIABLE - also temporary\n\n          // ATTRIBUTES - stored on the object, persist for its entire lifetime:\n          this.name      = name;\n          this.salary    = salary;\n          this.id        = tempId;\n          this.hireDate  = new Date();  // created here, lives on the object\n          this.isActive  = true;\n          this.projects  = [];          // starts empty, grows over time\n      }\n  }\n  // After the constructor runs:\n  // name/salary params are GONE\n  // tempId local var is GONE\n  // this.name, this.salary, this.id etc. PERSIST on the object\n\nThe state of an object at any moment:\n  const emp = new Employee("Alice", 75000);\n  // emp\'s current state:\n  // { id: 1, name: "Alice", salary: 75000, hireDate: <today>,\n  //   isActive: true, projects: [] }\n\n  emp.projects.push("Apollo");\n  emp.salary = 80000;  // state changes\n  // emp\'s new state:\n  // { id: 1, name: "Alice", salary: 80000, hireDate: <today>,\n  //   isActive: true, projects: ["Apollo"] }\n\nWhat attributes represent:\n  Identity:      id, name, code - what uniquely identifies this object\n  Status:        isActive, status, phase - current lifecycle state\n  Measurements:  salary, width, speed, temperature - quantitative values\n  Relationships: manager, department, owner - references to other objects\n  Collections:   projects, items, tags - groups of related values\n  Configuration: timeout, maxRetries, debug - behavioral settings',
    bullets: [
      '📊 Attributes: named data stored ON the object - persist for the object\'s entire lifetime',
      '⏳ vs local variables: locals live only during the method call; attributes live as long as the object',
      '🔄 State: attributes collectively describe the object\'s current condition - change as methods run',
      '🗂️  Types: identity (id/name), status (isActive), measurements (salary), relationships, collections',
    ],
    tip: 'The distinction between an attribute and a local variable is about LIFETIME. A local variable is born when a method is called and dies when it returns - it\'s scratch space for computation. An attribute is born in the constructor and dies when the object is garbage collected - it\'s persistent memory. When you\'re deciding "should this be an attribute or a local variable?", ask: "does the object need to remember this between method calls?" If yes, it\'s an attribute. If it\'s only needed during one computation, it\'s a local variable. Storing too much as attributes is a common smell - it makes objects harder to reason about.',
  },
  {
    type: 'theory',
    title: 'Declaring Instance Attributes - Three Modern Patterns 📝',
    text: 'JavaScript offers three distinct ways to declare instance attributes on a class. Each has different tradeoffs for readability, privacy, and initialization.\n\nPattern 1 - In the constructor (classic, universally supported):\n  class Car {\n      constructor(make, model, year) {\n          this.make   = make;    // public - directly assigned from params\n          this.model  = model;\n          this.year   = year;\n          this.speed  = 0;      // public - initialized to default\n          this.fuel   = 100;    // public - initialized to full\n      }\n  }\n  // All attributes live inside the constructor.\n  // To know what attributes a Car has, read the constructor.\n\nPattern 2 - Class field declarations (ES2022, widely supported):\n  class Car {\n      // Declared at class body level - BEFORE constructor:\n      make;           // public field, initialized to undefined\n      model;          // public field\n      year;           // public field\n      speed = 0;      // public field with default value\n      fuel  = 100;    // public field with default value\n\n      constructor(make, model, year) {\n          this.make  = make;\n          this.model = model;\n          this.year  = year;\n          // speed and fuel already initialized - no need to set defaults here\n      }\n  }\n  // Benefits: all attributes are DOCUMENTED at the top of the class,\n  // like a table of contents of what the object holds.\n\nPattern 3 - Private class fields (# prefix, ES2022):\n  class Car {\n      // Private fields - ONLY accessible inside Car class:\n      #make;\n      #model;\n      #year;\n      #speed = 0;\n      #fuel  = 100;\n      #engineOn = false;\n\n      constructor(make, model, year) {\n          this.#make  = make;\n          this.#model = model;\n          this.#year  = year;\n      }\n\n      // Public interface - controlled access:\n      get make()  { return this.#make; }\n      get model() { return this.#model; }\n      get speed() { return this.#speed; }\n\n      accelerate(amount) {\n          if (!this.#engineOn) throw new Error("Start the engine first");\n          if (this.#fuel <= 0) throw new Error("Out of fuel");\n          this.#speed = Math.min(this.#speed + amount, 200);\n          this.#fuel -= amount * 0.1;\n      }\n  }\n\nMixing patterns - common in practice:\n  class User {\n      // Public metadata (class field, self-documenting):\n      id;\n      createdAt = new Date();\n\n      // Private sensitive data (#):\n      #email;\n      #passwordHash;\n      #sessions = [];\n\n      constructor(id, email, passwordHash) {\n          this.id             = id;\n          this.#email         = email;\n          this.#passwordHash  = passwordHash;\n      }\n  }',
    bullets: [
      '🏗️  Constructor pattern: classic - this.prop = value inside constructor; all attributes set in one place',
      '📋 Class fields: declare at class body - serves as documentation; defaults without constructor boilerplate',
      '🔐 Private fields: # prefix - only accessible inside the class; must declare at class body before use',
      '🔀 Mix freely: public metadata as class fields, private state as # fields - clarity + encapsulation',
    ],
    tip: 'Using class field declarations at the top of the class is excellent documentation practice. When a developer opens your class, they can immediately see "what data does this object hold?" without reading the entire constructor. Think of class fields as the "table of contents" for your object\'s data. Private (#) fields declared at the top make the encapsulation explicit and visible. A class like User with #email, #passwordHash, #sessions at the top immediately signals: "these are the sensitive internals - the public interface is defined by the methods below." This intent is invisible if everything is buried inside the constructor.',
  },
  {
    type: 'theory',
    title: 'Attribute Data Types - What Attributes Can Hold 🗃️',
    text: 'Attributes can hold any JavaScript value - primitives, objects, arrays, functions, or even other class instances. Understanding what type each attribute holds shapes how you design methods to work with them.\n\nPrimitive attributes:\n  class Product {\n      name     = "";         // string\n      price    = 0;          // number\n      inStock  = true;       // boolean\n      quantity = 0;          // integer (number in JS)\n      weight   = null;       // null - not yet known\n      sku      = undefined;  // undefined - not set\n      id       = Symbol();   // Symbol - unique identifier\n  }\n  // Primitives are COPIED when assigned - modifying one variable\n  // does not affect another variable pointing to the same primitive value.\n\nObject attributes - composition:\n  class Order {\n      constructor(customer) {\n          this.customer  = customer;          // reference to a Customer object\n          this.address   = customer.address;  // reference to an Address object\n          this.createdAt = new Date();        // Date object\n          this.metadata  = {};                // plain object for extra data\n      }\n  }\n  // Object attributes are REFERENCES - both the Order and the Customer\n  // point to the SAME address object. Modifying order.address.city\n  // also changes the customer\'s address! (Reference semantics)\n\nArray attributes:\n  class ShoppingCart {\n      #items    = [];        // array of Item objects\n      #coupons  = [];        // array of strings\n      #history  = [];        // array of action records\n\n      addItem(item) {\n          this.#items.push(item);\n          this.#history.push({ action: "add", item, at: Date.now() });\n      }\n      removeItem(id) {\n          this.#items = this.#items.filter(i => i.id !== id);\n      }\n      get total() {\n          return this.#items.reduce((sum, i) => sum + i.price, 0);\n      }\n  }\n\nFunction/method reference attributes:\n  class EventEmitter {\n      #handlers = new Map();  // Map<string, Function[]>\n\n      on(event, fn)  { /* fn is stored as an attribute */ }\n      emit(event, d) { this.#handlers.get(event)?.forEach(fn => fn(d)); }\n  }\n\nOther class instances (deep composition):\n  class Car {\n      #engine;   // Engine instance\n      #gps;      // GPS instance\n      #doors;    // Door[] array of Door instances\n\n      constructor(engineSpec) {\n          this.#engine = new Engine(engineSpec);\n          this.#gps    = new GPS();\n          this.#doors  = [new Door("FL"), new Door("FR"), new Door("RL"), new Door("RR")];\n      }\n  }',
    bullets: [
      '🔢 Primitives: string, number, boolean, null, undefined, Symbol - copied on assignment, independent',
      '🔗 Objects: stored by reference - Order and Customer share the SAME Address object in memory',
      '📋 Arrays: store ordered collections; use push/filter/map to manage - declare as empty [] by default',
      '🧩 Class instances: Car HAS-A Engine - attribute holds a reference to another class instance (composition)',
    ],
    tip: 'The shared-reference trap is the most common bug with object-type attributes. If you do: this.address = customer.address - both objects share the SAME Address instance. When the customer later changes their address, your order\'s address changes too. To avoid this, make a copy at assignment time: this.address = new Address(customer.address.street, customer.address.city). Or use a shallow copy: this.address = { ...customer.address }. The rule: if an attribute should be INDEPENDENT from its source, copy it. If it SHOULD track changes to the source (like a live reference to the current user), keep the shared reference intentional and documented.',
  },
  {
    type: 'theory',
    title: 'Attribute Defaults, Null Patterns, and Optional Data 🗂️',
    text: 'Not every attribute is always known at construction time. Designing for missing, optional, and defaulted data correctly prevents null-pointer errors and makes objects more robust.\n\nDefault values - sensible starting states:\n  class GameCharacter {\n      name;\n      health      = 100;     // starts at full health\n      mana        = 50;      // starts at half mana\n      level       = 1;       // starts at level 1\n      experience  = 0;       // starts with no XP\n      inventory   = [];      // starts with empty inventory\n      isAlive     = true;    // starts alive\n      buffs       = new Map(); // starts with no buffs\n\n      constructor(name) {\n          this.name = name;\n          // health, mana, level etc. already have defaults\n      }\n  }\n  // Good defaults = object is valid and usable immediately after construction\n\nnull vs undefined - the intentional distinction:\n  class Person {\n      constructor(name) {\n          this.name         = name;\n          this.middleName   = null;      // null = "exists but has no value" (optional field)\n          this.spouse       = null;      // null = "not married yet" (intentionally empty)\n          this.deathDate    = null;      // null = "still alive"\n          // NOT set at all = undefined (attribute doesn\'t exist on the object)\n      }\n  }\n  // Convention:\n  // null     = the attribute EXISTS, but currently has no value (person has no spouse)\n  // undefined = the attribute was NEVER SET (you tried to access a typo)\n\nOptional attribute access with optional chaining:\n  const person = new Person("Alice");\n  person.spouse?.name;          // undefined (safe - no error when spouse is null)\n  person.address?.city;         // undefined (safe even if address is null/undefined)\n  person.spouse?.address?.city; // works through multiple potentially null refs\n\nNullish coalescing - default when null/undefined:\n  const displayName = person.nickname ?? person.name;  // use nickname if set, else name\n  const city = person.address?.city ?? "Unknown";      // "Unknown" if no address\n\nLazy initialization - set on first access:\n  class Repository {\n      #connection = null;  // NOT created until first use\n\n      get connection() {\n          if (!this.#connection) {\n              this.#connection = new DatabaseConnection(this.#config);\n              // Expensive! Only created when actually needed.\n          }\n          return this.#connection;\n      }\n  }\n\nImmutable attributes - set once, never change:\n  class ImmutablePoint {\n      constructor(x, y) {\n          Object.defineProperty(this, "x", { value: x, writable: false, enumerable: true });\n          Object.defineProperty(this, "y", { value: y, writable: false, enumerable: true });\n      }\n  }\n  // Or simply: use # fields with only getters and no setters.',
    bullets: [
      '✅ Defaults: set sensible values at declaration - health=100, inventory=[] - object valid immediately',
      '🎯 null vs undefined: null = "intentionally empty"; undefined = "never set" - use null for optional fields',
      '🔗 Optional chaining (?.): safely access nested attributes - no null pointer error',
      '⏳ Lazy init: set expensive attributes to null initially, create on first access - deferred cost',
    ],
    tip: 'The null vs undefined distinction matters more than most developers realize. When you log an object and see middleName: null, you understand "this person doesn\'t have a middle name." When you see middleName: undefined (or it\'s missing from the output entirely), you wonder "is this a bug - was this field forgotten?" Explicitly initializing optional fields to null in the constructor signals intent: "I know this field exists and I know it\'s currently unset." It also makes destructuring with defaults work correctly: const { middleName = "" } = person works as expected only when middleName is a recognized key on the object.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A computed attribute is defined using the __________ keyword followed by a property name and a function body. It is accessed like a regular property (no parentheses) but executes code to compute its value on each access.',
    codeParts: ['class Rectangle {\n    #width;\n    #height;\n\n    constructor(w, h) {\n        if (w <= 0 || h <= 0) throw new RangeError("Dimensions must be positive");\n        this.#width  = w;\n        this.#height = h;\n    }\n\n    // Computed attributes - look like properties, work like functions:\n    ', ' area()        { return this.#width * this.#height; }\n    ', ' perimeter()   { return 2 * (this.#width + this.#height); }\n    ', ' diagonal()    { return Math.sqrt(this.#width**2 + this.#height**2); }\n    ', ' isSquare()    { return this.#width === this.#height; }\n    ', ' aspectRatio() { return (this.#width / this.#height).toFixed(2); }\n\n    // Mutable attribute with validation:\n    set width(w)  {\n        if (w <= 0) throw new RangeError("Width must be positive");\n        this.#width = w;\n    }\n    ', ' width()  { return this.#width; }\n    set height(h) {\n        if (h <= 0) throw new RangeError("Height must be positive");\n        this.#height = h;\n    }\n    ', ' height() { return this.#height; }\n}\n\nconst r = new Rectangle(4, 6);\nconsole.log(r.area);         // 24  - no () needed!\nconsole.log(r.perimeter);    // 20\nconsole.log(r.isSquare);     // false\nconsole.log(r.diagonal.toFixed(2)); // "7.21"'],
    answer: 'get',
    tiles: ['get', 'set', 'compute', 'def'],
  },
  {
    type: 'theory',
    title: 'Class-Level (Static) Attributes - Shared Data Across All Instances 🏛️',
    text: 'Static attributes belong to the CLASS itself - not to any individual instance. They are shared across every object of that class and are ideal for constants, counters, registries, and class-level configuration.\n\nStatic attributes - declared with static keyword:\n  class DatabaseConnection {\n      // Static attributes - shared across ALL connections:\n      static #totalConnections = 0;\n      static #maxConnections   = 10;\n      static #pool             = [];\n\n      // Instance attributes - each connection has its own:\n      #id;\n      #host;\n      #isOpen = false;\n\n      constructor(host) {\n          if (DatabaseConnection.#totalConnections >= DatabaseConnection.#maxConnections) {\n              throw new Error("Connection pool exhausted");\n          }\n          this.#id   = ++DatabaseConnection.#totalConnections;  // uses class counter\n          this.#host = host;\n          DatabaseConnection.#pool.push(this);\n      }\n\n      // Static getters - read class-level state:\n      static get activeCount()  { return DatabaseConnection.#totalConnections; }\n      static get poolSize()     { return DatabaseConnection.#pool.length; }\n      static get maxAllowed()   { return DatabaseConnection.#maxConnections; }\n\n      close() {\n          this.#isOpen = false;\n          DatabaseConnection.#pool = DatabaseConnection.#pool.filter(c => c !== this);\n          DatabaseConnection.#totalConnections--;\n      }\n  }\n\n  const c1 = new DatabaseConnection("db1.server.com");  // totalConnections: 1\n  const c2 = new DatabaseConnection("db2.server.com");  // totalConnections: 2\n  DatabaseConnection.activeCount;   // 2 - class-level, not instance-level\n\nStatic constants - unchanging class-level values:\n  class HttpStatus {\n      static OK                = 200;\n      static CREATED           = 201;\n      static BAD_REQUEST       = 400;\n      static UNAUTHORIZED      = 401;\n      static NOT_FOUND         = 404;\n      static INTERNAL_ERROR    = 500;\n  }\n  res.status(HttpStatus.NOT_FOUND).send("Page not found");\n\nStatic registry - track all instances:\n  class Widget {\n      static #registry = new Map();\n\n      constructor(id, type) {\n          this.id   = id;\n          this.type = type;\n          Widget.#registry.set(id, this);  // register self\n      }\n      static find(id)      { return Widget.#registry.get(id); }\n      static getAll()      { return [...Widget.#registry.values()]; }\n      static getByType(t)  { return Widget.getAll().filter(w => w.type === t); }\n      destroy()            { Widget.#registry.delete(this.id); }\n  }',
    bullets: [
      '🏛️  Static: belongs to CLASS - accessed via ClassName.attr, not instance.attr',
      '🔢 Counters: static #total = 0 - incremented in constructor, tracks all instances ever created',
      '📖 Constants: static OK = 200 - class-level constants avoid magic numbers throughout code',
      '🗂️  Registry: static Map() - track all instances for lookup, iteration, or cleanup',
    ],
    tip: 'A clear mental test: ask "does this data belong to ONE object, or to the CONCEPT of this type?" A bank account\'s balance belongs to one specific account - instance attribute. The interest rate for ALL savings accounts belongs to the concept of savings accounts - static attribute. A player\'s health belongs to one player - instance. The maximum allowed level for any player - static. The total number of players created - static. If changing the value should affect ALL objects of this type simultaneously, it\'s static. If each object needs its own independent value, it\'s instance.',
  },
  {
    type: 'theory',
    title: 'Attribute Visibility - Public, Private, and Protected 🔒',
    text: 'Visibility controls which parts of your program can read or write an attribute. Getting visibility right is the practical implementation of encapsulation.\n\nPublic attributes - no restriction:\n  class Point {\n      x;  // public - readable and writable by anyone\n      y;  // public\n      constructor(x, y) { this.x = x; this.y = y; }\n  }\n  const p = new Point(3, 4);\n  p.x = 99;  // ALLOWED - public attribute\n  p.y = -5;  // ALLOWED - public attribute\n  // Fine for simple value objects, but dangerous when invariants must hold\n\nPrivate attributes - # enforced by language:\n  class BankAccount {\n      #balance;     // private - ONLY accessible inside BankAccount\n      #pin;         // private - sensitive data\n      #transactions = [];\n\n      constructor(balance, pin) {\n          this.#balance = balance;\n          this.#pin     = pin;\n      }\n      // Only the class can read/write #balance\n      // External code CANNOT do: account.#balance = 0\n  }\n\nProtected convention - underscore prefix (not enforced):\n  class Shape {\n      _color = "black";    // _ = "treat as protected" by convention\n      _lineWidth = 1;      // _ = intended for subclasses, not external code\n      // JavaScript has no true "protected" - _ is a team agreement, not enforced\n  }\n  class Circle extends Shape {\n      draw() {\n          ctx.strokeStyle = this._color;  // subclass accesses _color - OK by convention\n          ctx.lineWidth   = this._lineWidth;\n      }\n  }\n\nChoosing visibility - a decision framework:\n  Does external code NEED to read this attribute?\n    Yes → public getter (get balance())\n    No  → private (#)\n\n  Does external code NEED to WRITE this attribute?\n    Yes, freely     → public field (this.name = ...)\n    Yes, with rules → public setter with validation (set price(v) { ... })\n    No, never       → private (#), read-only getter only\n\n  Should subclasses access but not external code?\n    → _ convention (or protected in TypeScript/Java/C++)\n\nRead-only public attributes - getter without setter:\n  class Order {\n      #id;\n      #createdAt;\n      constructor() {\n          this.#id        = crypto.randomUUID();\n          this.#createdAt = new Date();\n      }\n      get id()        { return this.#id; }        // readable\n      get createdAt() { return this.#createdAt; } // readable\n      // No setters → effectively read-only from outside\n  }',
    bullets: [
      '🌐 Public: no restriction - readable/writable by any code; use for simple value objects',
      '🔐 Private (#): language-enforced - accessible ONLY inside the class; for sensitive/invariant data',
      '🛡️  Protected (_): convention only in JS - signals "subclass use OK, external use discouraged"',
      '📖 Read-only: getter without setter - external code can read but never write',
    ],
    tip: 'A practical visibility strategy for most classes: start everything as private (#). Then, for each attribute, ask "does any code outside this class need this?" If yes, add a public getter. Then ask "does outside code need to CHANGE this?" If yes, add a setter with validation. This "private by default, expose what\'s needed" approach gives you the smallest possible public surface area. A smaller public surface means fewer places where bugs can enter, and fewer things to consider when refactoring. It\'s always easy to make a private attribute public later; making a public attribute private is a breaking change for all consumers.',
  },
  {
    type: 'theory',
    title: 'Attribute Design Principles - Naming, Cohesion, and Immutability 🎨',
    text: 'Well-designed attributes make a class self-documenting, maintainable, and correct. These principles guide good attribute design.\n\nNaming conventions - communicating intent:\n  // Boolean attributes - use is/has/can/should prefix:\n  isActive, isVerified, hasChildren, canEdit, shouldNotify\n  // NOT: active (ambiguous), verified (noun?)\n\n  // Collection attributes - plural noun:\n  items, orders, tags, permissions\n  // NOT: item (singular), orderList (redundant "List")\n\n  // Object attributes - noun describing the relationship:\n  owner, manager, address, config\n  // NOT: ownerObject, managerRef (redundant suffixes)\n\n  // Numeric attributes - noun + optional unit:\n  price, heightPx, widthCm, durationMs, timeoutSec\n\nSingle Responsibility for attributes - cohesion:\n  // LOW COHESION - attributes from different concerns mixed:\n  class User {\n      name; email; password;       // identity\n      cartItems; wishlist;         // shopping\n      shippingAddress; billingAddr;// payment\n      lastLogin; sessionToken;     // auth\n      prefTheme; prefLanguage;     // preferences\n  }\n  // Better: split into focused objects composed together:\n  class User {\n      identity;     // { name, email, password }\n      cart;         // Cart object\n      payment;      // PaymentInfo object\n      session;      // Session object\n      preferences;  // Preferences object\n  }\n\nImmutable-first design - minimize mutable state:\n  class Invoice {\n      // Immutable - set once in constructor, never changes:\n      #id;\n      #createdAt;\n      #customer;\n      #lineItems;\n\n      // Mutable - changes over lifecycle:\n      #status = "draft";   // draft → sent → paid → cancelled\n      #paidAt = null;\n\n      constructor(customer, items) {\n          this.#id        = generateId();\n          this.#createdAt = new Date();\n          this.#customer  = customer;\n          this.#lineItems = Object.freeze([...items]);  // freeze the array\n      }\n  }\n  // Immutable attributes = no threading bugs, no surprise state changes,\n  // easy to test (no "set up state before calling method" complexity)\n\nAvoid redundant derived attributes:\n  // BAD - stores derived data that can go out of sync:\n  class Cart {\n      items = [];\n      total = 0;  // DANGER: must update this every time items changes!\n      itemCount = 0;  // DANGER: same problem\n  }\n  // GOOD - compute derived values on demand:\n  class Cart {\n      #items = [];\n      get total()     { return this.#items.reduce((s, i) => s + i.price, 0); }\n      get itemCount() { return this.#items.length; }\n      // total and itemCount are always correct - never stale\n  }',
    bullets: [
      '📝 Boolean naming: isActive, hasPermission, canEdit - unambiguous intent at a glance',
      '🧩 Cohesion: group related attributes into composed objects - User with Cart, not 30 flat attributes',
      '🔒 Immutable-first: set in constructor, never change - fewer bugs, easier testing, thread-safe',
      '🚫 Avoid derived storage: don\'t cache total/count as attributes - compute via getter to stay current',
    ],
    tip: 'The "avoid redundant derived attributes" principle eliminates an entire class of bugs. When you store both items[] and total as attributes, you must remember to update total EVERY time items changes - in addItem(), removeItem(), updateQuantity(), applyDiscount(), and clearCart(). Miss one and your total is wrong. By making total a getter that computes from items, it is ALWAYS correct, automatically. The performance concern ("computing total on every access is slow") is almost never real - modern JS engines handle this in microseconds, and if it becomes a bottleneck you can add caching with a dirty flag. Correctness first, optimize only when measured.',
  },
  {
    type: 'theory',
    title: 'What Are Methods? The Complete Taxonomy 🔧',
    text: 'Methods are functions defined inside a class that operate on the object\'s data. But "method" is an umbrella term - there are many distinct types, each with a different role.\n\nComplete taxonomy of method types:\n\n1. INSTANCE METHODS - operate on a specific object (most common):\n   account.deposit(100);      // changes THIS account\'s balance\n   user.login(password);      // authenticates THIS user\n   cart.addItem(product);     // modifies THIS cart\n\n2. STATIC METHODS - operate on the class, not an instance:\n   BankAccount.create("Alice", 1000);\n   User.findById(42);\n   MathUtils.clamp(value, 0, 100);\n\n3. GETTER METHODS - read computed properties:\n   account.balance     // not account.balance()\n   user.fullName       // computed from firstName + lastName\n   cart.total          // computed from items\n\n4. SETTER METHODS - validate before writing:\n   account.owner = "Alice";  // triggers set owner(name) { ... }\n   product.price = -5;       // throws - setter validates\n\n5. PRIVATE METHODS - internal helpers, not part of public API:\n   this.#validate()           // only called inside the class\n   this.#formatOutput()       // implementation detail\n   this.#notifyObservers()    // internal coordination\n\n6. ABSTRACT METHODS - contract for subclasses (pattern in JS):\n   class Shape {\n       area() { throw new Error("Subclass must implement area()"); }\n   }\n\n7. CONSTRUCTOR - object initialization (not a "normal" method):\n   new BankAccount("Alice", 1000)  // automatically called by new\n\nMethods vs standalone functions:\n  // Standalone function - operates on data passed as arguments:\n  function formatCurrency(amount, currency) {\n      return `${currency}${amount.toFixed(2)}`;\n  }\n  formatCurrency(10.5, "$");  // "$10.50"\n\n  // Instance method - operates on the object\'s OWN data:\n  class Money {\n      format() {\n          return `${this.#currency}${this.#amount.toFixed(2)}`;\n          // No arguments needed - data is ALREADY on the object\n      }\n  }\n  price.format();  // "$10.50" - data from the object itself\n\n  // Rule of thumb: if a function would always take the same first argument\n  // (the "subject" being operated on), it should probably be a method.',
    bullets: [
      '🔧 Instance: operates on ONE specific object via this; Static: operates on the class itself',
      '🔑 Getter/Setter: property-like access with computation or validation hidden behind the dot',
      '🔐 Private (#): internal helpers - reduce the public API surface; implementation details',
      '📋 Abstract: throws to force subclasses to implement - defines a required method contract',
    ],
    tip: 'The "rule of thumb" for deciding method vs standalone function is powerful: if you find yourself repeatedly passing the same first argument to a function, that argument should probably become the receiver (this). Consider: processOrder(order, discount) → order.process(discount). The order is always the first argument because we\'re always "doing something to an order." Making it a method removes that repetitive argument and makes the code read more naturally. Conversely, functions that work on many different types of data (like a sort utility) or have no clear "owner object" are better as standalone functions or static methods.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword before a method name makes it a class-level method - called on the class name itself rather than on an instance. These methods cannot access instance attributes through "this" (since there is no instance).',
    codeParts: ['class Temperature {\n    #celsius;\n    constructor(c) { this.#celsius = c; }\n\n    // Instance method - needs an object:\n    toFahrenheit() { return this.#celsius * 9/5 + 32; }\n    toString()     { return `${this.#celsius}°C`; }\n\n    // __________ methods - called on the class, not an object:\n    ', ' fromFahrenheit(f)  { return new Temperature((f - 32) * 5/9); }\n    ', ' fromKelvin(k)      { return new Temperature(k - 273.15); }\n    ', ' average(...temps)  {\n        const sum = temps.reduce((s, t) => s + t.#celsius, 0);\n        return new Temperature(sum / temps.length);\n    }\n    ', ' compare(a, b) { return a.#celsius - b.#celsius; }  // for sorting\n\n    // __________ property - constants shared by all:\n    ', ' get ABSOLUTE_ZERO() { return new Temperature(-273.15); }\n    ', ' get BOILING()       { return new Temperature(100); }\n}\n\n// __________ methods called on the CLASS:\nconst body   = Temperature.fromFahrenheit(98.6);\nconst melting = Temperature.fromKelvin(273.15);\nconst avg    = Temperature.average(body, melting);\nconst sorted = [body, melting, avg].sort(Temperature.compare);\nconsole.log(Temperature.BOILING.toString());  // "100°C"\n\n// Instance method called on an OBJECT:\nconsole.log(body.toFahrenheit());  // 98.6'],
    answer: 'static',
    tiles: ['static', 'class', 'shared', 'global'],
  },
  {
    type: 'theory',
    title: 'Instance Methods - How They Access and Modify Attributes 🔩',
    text: 'Instance methods are the most common type. They are the behavioral heart of any class - they read attributes, update them, enforce invariants, and coordinate with other objects.\n\nThe three things instance methods do:\n\n1. READ attributes (queries - should not change state):\n  class Product {\n      #name; #price; #category; #stock;\n\n      // Pure read - just returns computed value:\n      isAvailable()  { return this.#stock > 0; }\n      isOnSale(threshold) { return this.#price < threshold; }\n      describe()     { return `${this.#name} (${this.#category}) - $${this.#price}`; }\n      toJSON()       { return { name: this.#name, price: this.#price }; }\n  }\n\n2. MODIFY attributes (commands - changes state):\n  class Inventory {\n      #stock = 0;\n      #reserved = 0;\n\n      restock(amount) {\n          if (amount <= 0) throw new RangeError("Must restock positive amount");\n          this.#stock += amount;          // modifies attribute\n      }\n      reserve(qty) {\n          if (qty > this.#stock - this.#reserved) throw new Error("Insufficient stock");\n          this.#reserved += qty;          // modifies attribute\n          this.#stock    -= qty;          // modifies attribute\n      }\n  }\n\n3. COORDINATE - delegate to other objects:\n  class Order {\n      #customer; #cart; #payment;\n\n      process() {\n          this.#cart.validate();           // delegates to Cart\n          this.#payment.charge(this.total); // delegates to Payment\n          this.#customer.notify(this);     // delegates to Customer\n          this.#status = "processed";\n      }\n  }\n\nMethod scope and this:\n  class Counter {\n      #count = 0;\n      #step;\n      constructor(step = 1) { this.#step = step; }\n\n      increment() { this.#count += this.#step;  return this; }  // this = the Counter\n      decrement() { this.#count -= this.#step;  return this; }\n      reset()     { this.#count = 0;            return this; }\n      get value() { return this.#count; }\n  }\n  const c = new Counter(5);\n  c.increment().increment().increment().decrement();\n  c.value;  // 10 (3 increments of 5 = 15, minus 5 = 10)\n\nMethod granularity - one thing per method:\n  // BAD: one method does too much:\n  processAndSendAndLog(order) {\n      // 50 lines of mixed concerns...\n  }\n  // GOOD: each method has one clear responsibility:\n  process(order)  { ... }\n  send(order)     { ... }\n  log(order)      { ... }\n  handleOrder(order) { this.process(order); this.send(order); this.log(order); }',
    bullets: [
      '👁️  Query methods: read and return data - should NOT modify attributes (no side effects)',
      '✏️  Command methods: modify attributes - should NOT return data (except this for chaining)',
      '🤝 Coordination: delegate work to composed objects - Order tells Cart, Payment, Customer what to do',
      '🎯 One thing: each method does ONE thing - compose larger behavior from small, clear methods',
    ],
    tip: 'The Command Query Separation (CQS) principle says methods should be either commands (change state, return void/this) OR queries (return data, change nothing) - but not both. A method that both modifies data AND returns a result is harder to reason about and test. list.pop() is a famous CQS violation - it both removes AND returns the last element. Good OOP tends toward: getTotal() returns the value without changes, addItem() modifies without needing to return the new total (caller can call getTotal() separately). This separation makes behavior predictable and tests straightforward.',
  },
  {
    type: 'theory',
    title: 'Method Signatures - Name, Parameters, and Return Types 📋',
    text: 'A method\'s signature is its external contract - the name, what it accepts, and what it returns. Good signature design makes APIs intuitive and self-documenting.\n\nMethod naming conventions:\n  // Verb + Noun pattern - describes an action:\n  getUser(), setPrice(), addItem(), removeTag()\n  createOrder(), deleteAccount(), updateProfile()\n  findById(), searchByName(), filterByCategory()\n\n  // Question pattern for booleans:\n  isValid(), hasPermission(), canAfford(), containsItem()\n  isEmpty(), isExpired(), matchesFilter()\n\n  // Conversion pattern:\n  toString(), toJSON(), toArray(), toCurrency()\n  fromString(), fromJSON(), parse(), format()\n\n  // Lifecycle pattern:\n  initialize(), connect(), disconnect(), refresh(), destroy()\n\nParameter design - clear and self-documenting:\n  // BAD - unclear what arguments mean:\n  createUser(true, "Alice", 3, 5000);\n\n  // BETTER - named parameters via options object:\n  createUser({ name: "Alice", isAdmin: true, level: 3, maxItems: 5000 });\n\n  // The method:\n  createUser({ name, isAdmin = false, level = 1, maxItems = 100 } = {}) {\n      // All parameters named, all have clear defaults\n  }\n\nPositional vs named parameters:\n  // Positional - order matters, 2-3 max before confusion:\n  add(a, b)          // clear - both are just numbers\n  resize(width, height)  // clear - two measurements\n\n  // Named (options object) - when 3+ params or any are boolean:\n  connect({ host, port, timeout, secure, maxRetries })\n  sendEmail({ to, cc, subject, body, attachments, priority })\n\nReturn type conventions:\n  // Consistent, predictable return values:\n  findUser(id):   User | null      // returns the user or null if not found\n  getAllUsers():  User[]            // always returns an array (never null/undefined)\n  isValid():     boolean           // always boolean\n  save():        Promise<void>     // async - no meaningful return value\n  create():      User              // always returns the created object\n\n  // Factory methods return the created instance:\n  static create(data): Order { return new Order(data); }\n\n  // Builder methods return this:\n  where(cond): QueryBuilder { ...; return this; }\n\n  // Search methods that might not find:\n  find(pred):     T | undefined\n  findAll(pred):  T[]  // never null - empty array if nothing matches',
    bullets: [
      '📝 Verb+Noun: getUser, addItem, deleteAccount - action verbs make intent instantly clear',
      '❓ Boolean methods: isValid, hasPermission, canAfford - prefix communicates return type',
      '🎛️  Options object: createUser({ name, isAdmin }) vs createUser(true, "Alice") - self-documenting',
      '📤 Consistent returns: find → T|null; findAll → T[] (never null); create → T (the new object)',
    ],
    tip: 'The rule "findAll always returns an array, never null" eliminates a whole class of null-check bugs on the calling side. If getAllUsers() might return null, every caller must write: const users = getAllUsers(); if (users) { users.forEach(...) } - defensive boilerplate everywhere. If getAllUsers() guarantees an array (empty if no users), callers write: getAllUsers().forEach(...) - clean and safe. Design return types to be the most useful for callers: collections are always arrays/empty, single-item lookups are null or the item, boolean queries are always boolean - never null or undefined.',
  },
  {
    type: 'theory',
    title: 'Method Parameters In Depth - All the Patterns 🎛️',
    text: 'JavaScript provides rich parameter syntax - defaults, rest, destructuring, and options objects. Using each correctly makes methods flexible and self-documenting.\n\nDefault parameter values:\n  class Email {\n      send(to, subject, body, {\n          priority    = "normal",\n          html        = false,\n          attachments = [],\n          retries     = 3,\n          delay       = 0,\n      } = {}) {\n          // All optional parameters have safe defaults\n          // Callers only pass what they need to override\n      }\n  }\n  email.send("alice@x.com", "Hello", "Hi!");         // all defaults\n  email.send("a@x.com", "Hi", "Msg", { html: true }); // override just html\n\nRest parameters - variable argument count:\n  class Logger {\n      #prefix;\n      constructor(prefix) { this.#prefix = prefix; }\n\n      log(level, ...messages) {   // ...messages collects all extra args into array\n          const text = messages.join(" ");\n          console.log(`[${this.#prefix}] [${level}] ${text}`);\n      }\n      info(...msgs)  { this.log("INFO",  ...msgs); }\n      warn(...msgs)  { this.log("WARN",  ...msgs); }\n      error(...msgs) { this.log("ERROR", ...msgs); }\n  }\n  const log = new Logger("App");\n  log.info("Server started on port", 3000);\n  log.error("Database", "connection", "failed:", errorCode);\n\nDestructuring parameters - pull out specific fields:\n  class UserService {\n      create({ name, email, role = "user", bio = "" }) {\n          // Destructuring: extracts exactly the fields we need\n          const user = new User({ name, email, role, bio });\n          return user;\n      }\n\n      update(id, { name, email, ...rest } = {}) {\n          // ...rest captures any other fields not explicitly named\n          const user = this.find(id);\n          if (name)  user.name  = name;\n          if (email) user.email = email;\n          Object.assign(user, rest);  // apply remaining fields\n      }\n  }\n\nParameter validation - defensive programming:\n  class Vector {\n      constructor(x, y) {\n          if (typeof x !== "number" || isNaN(x)) throw new TypeError(`x must be a number, got: ${x}`);\n          if (typeof y !== "number" || isNaN(y)) throw new TypeError(`y must be a number, got: ${y}`);\n          this.x = x; this.y = y;\n      }\n      add(other) {\n          if (!(other instanceof Vector)) throw new TypeError("Expected a Vector");\n          return new Vector(this.x + other.x, this.y + other.y);\n      }\n  }',
    bullets: [
      '⚙️  Default params: fn(x, options = {}) - callers only pass overrides; method works with no args',
      '📦 Rest (...args): collects unlimited extra args into an array - variadic methods like log(level, ...msgs)',
      '🔑 Destructuring: fn({ name, email, role = "user" }) - named params, self-documenting, with defaults',
      '🛡️  Validate inputs: check types and ranges at entry - throw descriptive errors before any state changes',
    ],
    tip: 'The options object pattern ({ key: value } as the last parameter) solves two problems at once: it names the parameters (so callers don\'t have to remember argument order) and it makes all parameters optional with defaults. Compare: connect("localhost", 3000, true, 5000, 3) - what do those last three booleans/numbers mean? vs connect({ host: "localhost", port: 3000, secure: true, timeout: 5000, retries: 3 }) - completely self-documenting. Always use an options object when you have more than 2-3 parameters, or when any are boolean, or when some are optional.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ syntax (three dots before a parameter name) creates a rest parameter that collects all remaining arguments passed to a method into a single array. It must always be the last parameter.',
    codeParts: ['class EventSystem {\n    #listeners = new Map();\n\n    on(event, handler) {\n        if (!this.#listeners.has(event)) this.#listeners.set(event, []);\n        this.#listeners.get(event).push(handler);\n        return this;\n    }\n\n    // The __________ parameter collects ALL extra arguments into one array:\n    emit(event, ', 'args) {\n        // args is now an ARRAY containing everything after "event"\n        this.#listeners.get(event)?.forEach(fn => fn(...args));\n        return this;\n    }\n\n    // Use case: emit can be called with any number of arguments:\n    // bus.emit("login",  user)               → args = [user]\n    // bus.emit("error",  code, message, ctx) → args = [code, message, ctx]\n    // bus.emit("resize", 800, 600)           → args = [800, 600]\n}\n\nclass Logger {\n    log(level, ', 'parts) {\n        // parts collects: log("INFO", "Server", "started", "on", "port", 3000)\n        // → parts = ["Server", "started", "on", "port", 3000]\n        const message = parts.join(" ");\n        console.log(`[${level}] ${message}`);\n    }\n    info(', 'parts)  { this.log("INFO",  ...parts); }\n    error(', 'parts) { this.log("ERROR", ...parts); }\n}\n\nconst log = new Logger();\nlog.info("Server", "started", "on", "port", 3000);\n// → [INFO] Server started on port 3000'],
    answer: '...',
    tiles: ['...', '**', '[]', '>>'],
  },
  {
    type: 'theory',
    title: 'Return Values - What Methods Communicate Back 📤',
    text: 'A method\'s return value is its output contract. Designing return values thoughtfully makes APIs predictable, safe, and composable.\n\nThe four categories of return value:\n\n1. The computed result (query methods):\n   get balance()        → number      // the actual balance\n   getUser(id)          → User | null // user or null\n   getAllOrders()        → Order[]     // never null, empty array if none\n   isValid()            → boolean     // always true or false\n   calculateTax(amount) → number      // the computed tax amount\n\n2. this - for method chaining (fluent interface):\n   addItem(item)   { this.#items.push(item);     return this; }\n   setStatus(s)    { this.#status = s;           return this; }\n   applyDiscount(d){ this.#discount = d;         return this; }\n   // Enables: cart.addItem(book).addItem(pen).applyDiscount(0.1)\n\n3. A new transformed object (immutable style):\n   add(other)   → new Vector(this.x + other.x, this.y + other.y)\n   scale(n)     → new Money(this.amount * n, this.currency)\n   withName(n)  → new User({ ...this, name: n })  // immutable update\n\n4. void / undefined (pure commands that only modify state):\n   deposit(amount):  modifies balance, returns nothing meaningful\n   reset():          clears state, returns nothing\n   destroy():        cleanup, returns nothing\n\nSignaling failure - several approaches:\n  // 1. Return null/undefined (caller must check):\n  findUser(id) { return this.#users.get(id) ?? null; }\n  // Caller: const u = repo.findUser(42); if (u) { ... }\n\n  // 2. Throw an exception (caller must catch):\n  getUser(id) {\n      const u = this.#users.get(id);\n      if (!u) throw new NotFoundError(`User ${id} not found`);\n      return u;\n  }\n  // Caller: try { const u = repo.getUser(42); } catch (e) { ... }\n\n  // 3. Return a Result object (explicit success/failure):\n  withdraw(amount) {\n      if (amount > this.#balance) return { ok: false, error: "Insufficient funds" };\n      this.#balance -= amount;\n      return { ok: true, newBalance: this.#balance };\n  }\n  // Caller: const result = account.withdraw(100); if (result.ok) { ... }\n\nConsistency within a class:\n  // INCONSISTENT - sometimes null, sometimes throws, sometimes empty array:\n  findById(id)   → User | null  (one convention)\n  findByEmail(e) → throws       (different convention!)\n  findAll()      → User[] | null (null?! breaks conventions)\n\n  // CONSISTENT - predictable:\n  find*(...)   always → T | null   (single item lookups)\n  findAll*() always → T[]         (collection queries, never null)',
    bullets: [
      '📤 Four categories: computed result, this (chaining), new transformed object, void (pure command)',
      '❌ Failure: null (caller checks), throw (caller catches), Result object (explicit ok/error)',
      '✅ findAll: always return T[], never null - empty array is the correct "nothing found" answer',
      '🔄 Consistency: all find* return T|null; all findAll* return T[] - never mix within a class',
    ],
    tip: 'Throwing exceptions vs returning null is one of the most debated API design decisions. The rule of thumb: throw when the situation is unexpected and the caller should not continue without handling it (user MUST exist for this operation to make sense). Return null when not-finding is a normal, expected outcome (the user might or might not be logged in). findById(id) for a required resource → throw NotFoundError. findCurrentUser() → return null if not logged in. Mixing these inconsistently is what causes "I forgot to check for null" bugs and "I didn\'t expect an exception" crashes.',
  },
  {
    type: 'theory',
    title: 'Method Visibility - Public, Private, and Protected Methods 🛡️',
    text: 'Like attributes, methods can be public (part of the API) or private (implementation details). Method visibility is a critical part of designing a clean, maintainable class interface.\n\nPublic methods - the official API:\n  class OrderProcessor {\n      // PUBLIC - external code can call these:\n      process(order)  { ... }   // the main entry point\n      cancel(orderId) { ... }   // cancel an order\n      getStatus(id)   { ... }   // query status\n\n      // All the complexity is hidden in private methods below\n  }\n  // Users of OrderProcessor only need to know these 3 methods.\n  // They don\'t need to know HOW processing works internally.\n\nPrivate methods - implementation details:\n  class OrderProcessor {\n      process(order) {\n          // Orchestrates internal steps:\n          this.#validate(order);\n          this.#reserveInventory(order);\n          const charge = this.#chargePayment(order);\n          this.#sendConfirmation(order, charge);\n          this.#logToAuditTrail(order);\n      }\n\n      // PRIVATE - internal helpers, not part of public API:\n      #validate(order) {\n          if (!order.customer)    throw new Error("No customer");\n          if (!order.items.length) throw new Error("Empty order");\n          order.items.forEach(item => {\n              if (!item.isAvailable()) throw new Error(`${item.name} unavailable`);\n          });\n      }\n      #reserveInventory(order) { /* ... */ }\n      #chargePayment(order)    { /* ... */ }\n      #sendConfirmation(order, charge) { /* ... */ }\n      #logToAuditTrail(order)  { /* ... */ }\n  }\n  // External code: orderProcessor.process(order)  ← ONE call\n  // They never see #validate, #chargePayment etc.\n\nWhy private methods matter:\n  1. Smaller public API surface:\n     External code only sees 3 methods → less to learn, less to break\n  2. Free to refactor:\n     Split #chargePayment into two private methods → zero external impact\n  3. Testability via public interface:\n     Test the public process() method with various inputs →\n     private helpers are automatically tested through it\n  4. Prevents misuse:\n     #validate() takes a partially-constructed order → dangerous to call externally\n\nProtected-like patterns for inheritance:\n  class Component {\n      // "Protected" convention - _ prefix:\n      _render()      { /* subclasses override this */ }\n      _update()      { /* subclasses override this */ }\n\n      // Template Method pattern - public method calls protected hooks:\n      refresh() {\n          this.#beforeRefresh();\n          this._render();    // hook - subclass provides implementation\n          this._update();    // hook\n          this.#afterRefresh();\n      }\n      #beforeRefresh() { /* private setup */ }\n      #afterRefresh()  { /* private teardown */ }\n  }',
    bullets: [
      '🌐 Public: the official API - every method here is a commitment to external callers',
      '🔐 Private (#): implementation helpers - internal only, free to change without breaking callers',
      '🎛️  Small API surface: fewer public methods = less for callers to learn, less surface for bugs',
      '🏗️  Template Method: public method calls protected _hooks() - subclasses override behavior points',
    ],
    tip: 'The ratio of private to public methods is a quality signal. A class with 30 public methods and 5 private ones is exposing its implementation - it\'s doing 30 things externally visible, which is too many responsibilities. A class with 5 public methods and 20 private ones is well-encapsulated - it has a simple API (5 things callers need) backed by rich internal logic. The goal is a minimal, cohesive public API. Every public method is a contract you must maintain forever. Every private method is an implementation detail you can freely change. Prefer private unless external access is genuinely required.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Private methods are declared with the __________ prefix - the same as private fields. They can only be called from inside the class itself and are invisible to external code and subclasses.',
    codeParts: ['class CreditCard {\n    #number;\n    #expiry;\n    #cvv;\n    #isValid = false;\n\n    constructor(number, expiry, cvv) {\n        // Validate using private helpers before storing:\n        if (!this.', 'luhnCheck(number))   throw new Error("Invalid card number");\n        if (!this.', 'checkExpiry(expiry)) throw new Error("Card is expired");\n        if (!this.', 'checkCvv(cvv))      throw new Error("Invalid CVV");\n\n        this.#number  = this.', 'mask(number);\n        this.#expiry  = expiry;\n        this.#cvv     = null;  // never store CVV after validation!\n        this.#isValid = true;\n    }\n\n    // PUBLIC interface - what callers need:\n    get last4()    { return this.#number.slice(-4); }\n    get isExpired(){\n        const [m, y] = this.#expiry.split("/");\n        return new Date() > new Date(`20${y}`, m - 1);\n    }\n    toString()     { return `Card ending ${this.last4}`; }\n\n    // PRIVATE helpers - implementation details, invisible externally:\n    ', "luhnCheck(n)    { /* Luhn algorithm */ return n.length >= 13; }\n    " + '#checkExpiry(e) { const [m,y] = e.split("/"); return Number(y) >= 24; }\n    ', 'checkCvv(cvv)   { return /^\\d{3,4}$/.test(cvv); }\n    ', 'mask(n)         { return n.replace(/.(?=.{4})/g, "*"); }\n}\n\nconst card = new CreditCard("4111111111111111", "12/27", "123");\nconsole.log(card.last4);   // "1111"\nconsole.log(card.toString()); // "Card ending 1111"\ncard.#luhnCheck("...");    // SyntaxError - private!'],
    answer: '#',
    tiles: ['#', '_', '__', 'private'],
  },
  {
    type: 'theory',
    title: 'Accessor Methods - Getters and Setters In Full Depth 🔑',
    text: 'Accessor methods are the bridge between an object\'s private attributes and the outside world. They implement controlled, validated, and computed access.\n\nThe getter spectrum - from simple to complex:\n  class Employee {\n      #firstName; #lastName; #salary; #startDate; #role;\n\n      // Simple pass-through getter (read-only access to private field):\n      get firstName()  { return this.#firstName; }\n\n      // Computed getter (derived from multiple attributes):\n      get fullName()   { return `${this.#firstName} ${this.#lastName}`; }\n      get initials()   { return `${this.#firstName[0]}.${this.#lastName[0]}.`; }\n\n      // Formatted getter (transforms data for display):\n      get salaryDisplay() { return `$${this.#salary.toLocaleString()}/yr`; }\n      get tenure()  {\n          const years = (Date.now() - this.#startDate) / (1000 * 60 * 60 * 24 * 365);\n          return `${Math.floor(years)} years`;\n      }\n\n      // Computed boolean getter:\n      get isSenior()   { return this.tenure >= 5; }\n      get isManager()  { return this.#role.includes("Manager"); }\n\n      // Lazy computed getter with caching:\n      get performanceScore() {\n          if (!this.#scoreCache) {\n              this.#scoreCache = this.#computeExpensiveScore();\n          }\n          return this.#scoreCache;\n      }\n  }\n\nThe setter spectrum - validation depth:\n  class Product {\n      #price; #name; #category;\n\n      // Simple with type check:\n      set name(n) {\n          if (typeof n !== "string" || !n.trim()) throw new TypeError("Name must be non-empty string");\n          this.#name = n.trim();\n      }\n\n      // Numeric with range validation:\n      set price(p) {\n          if (typeof p !== "number" || isNaN(p)) throw new TypeError("Price must be a number");\n          if (p < 0)     throw new RangeError("Price cannot be negative");\n          if (p > 1e6)   throw new RangeError("Price exceeds maximum ($1M)");\n          this.#price = Math.round(p * 100) / 100;  // round to cents\n      }\n\n      // Enum validation:\n      set category(c) {\n          const allowed = ["electronics", "clothing", "food", "books"];\n          if (!allowed.includes(c)) throw new Error(`Category must be one of: ${allowed.join(", ")}`);\n          this.#category = c;\n      }\n\n      // Immutable setter (write once):\n      #id = null;\n      set id(v) {\n          if (this.#id !== null) throw new Error("ID is immutable once set");\n          this.#id = v;\n      }\n      get id() { return this.#id; }\n  }',
    bullets: [
      '🔑 Getter types: pass-through, computed, formatted, lazy-cached - all look identical to the caller',
      '✅ Setter validation: type check → range check → enum check → then store - validate before mutating',
      '🧮 Computed getters: fullName, tenure, isSenior - derived from stored attributes, always current',
      '🔒 Immutable setter: throw if already set - write-once ID; caller cannot change it after first assignment',
    ],
    tip: 'The lazy-cached getter pattern is a powerful optimization that maintains clean API semantics. Without caching, every access to performanceScore runs an expensive computation. With a simple cache, the first access computes and stores, every subsequent access returns the cached value instantly. The key is knowing when to invalidate: if the underlying attributes change (employee gets a raise), the cached score must be cleared. Add a #scoreCache = null field, set it to null in the salary setter, and the getter automatically recomputes on next access. This gives you lazy evaluation + automatic invalidation with clean API.',
  },
  {
    type: 'theory',
    title: 'Overriding and Overloading Methods in JavaScript 🔀',
    text: 'Method overriding (redefining a parent\'s method) and method overloading (different signatures for the same name) are key OOP techniques. JavaScript handles each differently.\n\nMethod overriding - the correct OOP tool:\n  class Animal {\n      speak() { return `${this.name} makes a sound.`; }\n      describe() { return `I am ${this.name}, a ${this.constructor.name}.`; }\n  }\n\n  class Dog extends Animal {\n      speak() { return `${this.name} barks: Woof!`; }  // OVERRIDES parent\n      // describe() is NOT overridden - inherited as-is\n  }\n\n  class Cat extends Animal {\n      speak() { return `${this.name} meows: Meow!`; }  // OVERRIDES parent\n  }\n\n  class GuideDog extends Dog {\n      speak() {\n          const base = super.speak();  // calls Dog\'s speak()\n          return `${base} (trained guide dog, please do not pet)`;\n      }\n  }\n\n  new Dog("Rex").speak();      // "Rex barks: Woof!"\n  new Cat("Luna").speak();     // "Luna meows: Meow!"\n  new GuideDog("K9").speak();  // "K9 barks: Woof! (trained guide dog...)\n\nMethod overloading - JavaScript simulation:\n  // JavaScript does NOT natively support overloading (one name, multiple signatures).\n  // But you can simulate it by checking argument types/count:\n\n  class Collection {\n      add(item) {\n          // Simulate overloading based on what was passed:\n          if (Array.isArray(item)) {\n              item.forEach(i => this.#items.push(i));     // add array of items\n          } else if (item instanceof Collection) {\n              this.add([...item]);                          // add another collection\n          } else if (typeof item === "object" && item !== null) {\n              this.#items.push(item);                      // add single object\n          } else {\n              throw new TypeError(`Cannot add: ${typeof item}`);\n          }\n          return this;\n      }\n  }\n  coll.add(singleItem);          // single item\n  coll.add([item1, item2]);      // multiple items\n  coll.add(otherCollection);     // merge collection\n\nSuper - calling the parent\'s version:\n  class Manager extends Employee {\n      describe() {\n          const base = super.describe();  // call Employee\'s describe()\n          return `${base} | Reports: ${this.reports.map(r => r.name).join(", ")}`;\n          // Extend, not replace - builds on parent\'s output\n      }\n  }\n  // Use super when you want to EXTEND parent behavior\n  // Skip super when you want to REPLACE parent behavior entirely',
    bullets: [
      '🔀 Override: subclass defines same method name - replaces parent behavior; runtime selects correct version',
      '⬆️  super.method(): call the parent\'s version - extend rather than replace; add to parent\'s behavior',
      '🔧 Overloading simulation: check argument types/count inside one method - JS has no native overloading',
      '🎭 Polymorphism in action: Dog, Cat, GuideDog all have speak() - different behavior per type at runtime',
    ],
    tip: 'The super.method() call is often the right choice when overriding - it allows you to extend the parent\'s behavior rather than completely replacing it. Think of it as: "do everything the parent does, then also do this." Manager.describe() calls super.describe() to get the Employee description, then appends manager-specific info. Without super, you\'d have to duplicate the Employee description logic. The risk of NOT using super: if Employee.describe() changes (adds a new field), Manager.describe() automatically gets the update. If you duplicated the logic, you\'d have to update both. Always prefer extending with super when the parent\'s behavior is still valid and useful.',
  },
  {
    type: 'theory',
    title: 'Abstract Methods - Contracts and Enforced Patterns 📐',
    text: 'An abstract method is a method that MUST be implemented by subclasses. It defines a required behavior contract without providing an implementation. JavaScript doesn\'t have a built-in abstract keyword, but the pattern is essential to understand and implement.\n\nSimulating abstract methods in JavaScript:\n  class Shape {\n      // "Abstract" method - throws if not overridden:\n      area() {\n          throw new Error(`${this.constructor.name} must implement area()`);\n      }\n      perimeter() {\n          throw new Error(`${this.constructor.name} must implement perimeter()`);\n      }\n      describe() {\n          throw new Error(`${this.constructor.name} must implement describe()`);\n      }\n\n      // Concrete method - using the "abstract" ones:\n      // Works for ALL shapes because area() and perimeter() are overridden:\n      printInfo() {\n          console.log(`Shape: ${this.constructor.name}`);\n          console.log(`Area: ${this.area().toFixed(2)}`);\n          console.log(`Perimeter: ${this.perimeter().toFixed(2)}`);\n      }\n  }\n\n  class Circle extends Shape {\n      constructor(r) { super(); this.#r = r; }\n      area()       { return Math.PI * this.#r ** 2; }    // REQUIRED - implements contract\n      perimeter()  { return 2 * Math.PI * this.#r; }    // REQUIRED\n      describe()   { return `Circle with radius ${this.#r}`; }  // REQUIRED\n  }\n\n  class Triangle extends Shape {\n      constructor(a, b, c) { super(); this.sides = [a, b, c]; }\n      perimeter() { return this.sides.reduce((s, n) => s + n, 0); }  // REQUIRED\n      area() {  // Heron\'s formula:\n          const s = this.perimeter() / 2;\n          return Math.sqrt(s * (s-this.sides[0]) * (s-this.sides[1]) * (s-this.sides[2]));\n      }\n      describe() { return `Triangle with sides ${this.sides.join(", ")}`; }\n  }\n\n  // Trying to use Shape directly fails fast:\n  const s = new Shape();\n  s.area();  // Error: Shape must implement area()\n\nThe Template Method pattern - abstract + concrete combined:\n  class DataExporter {\n      // Template method - defines the algorithm skeleton:\n      export(data) {\n          const prepared = this.prepare(data);  // "abstract" - subclass provides\n          const formatted = this.format(prepared); // "abstract"\n          const result = this.write(formatted);    // "abstract"\n          this.cleanup();                          // concrete - common cleanup\n          return result;\n      }\n\n      prepare(data)    { throw new Error("Must implement prepare()"); }\n      format(data)     { throw new Error("Must implement format()"); }\n      write(data)      { throw new Error("Must implement write()"); }\n      cleanup()        { /* concrete default - subclasses can override */ }\n  }\n  class CSVExporter extends DataExporter {\n      prepare(data)  { return data.map(row => Object.values(row)); }\n      format(rows)   { return rows.map(r => r.join(",")).join("\\n"); }\n      write(csv)     { return csv; }\n  }',
    bullets: [
      '📐 Abstract method: throws with descriptive message if not overridden - fails fast, helpful error',
      '📋 Contract: subclasses MUST implement area(), perimeter() etc. - enforced at runtime, not compile time',
      '🏗️  Template Method: parent defines algorithm skeleton; abstract methods are the fill-in-the-blank points',
      '🔍 constructor.name: ${this.constructor.name} in the error shows WHICH subclass forgot to implement it',
    ],
    tip: 'The error message in abstract method implementations matters more than developers realize. throw new Error("Must implement area()") is unhelpful - which class forgot? throw new Error(`${this.constructor.name} must implement area()`) tells you exactly: "Circle must implement area()" - you know which subclass to fix immediately. This small detail saves debugging time. TypeScript solves this at compile time with the abstract keyword - TypeScript won\'t let you instantiate a class with unimplemented abstract methods. If you\'re using TypeScript, prefer abstract classes and methods over this throw pattern.',
  },
  {
    type: 'theory',
    title: 'Method Design Principles - CQS, SRP, and Tell-Don\'t-Ask 🏛️',
    text: 'Well-designed methods follow principles that make them easier to understand, test, and maintain. These aren\'t rigid rules - they\'re guidelines that improve code quality.\n\nCommand Query Separation (CQS):\n  // QUERY - returns data, changes NOTHING (pure read):\n  getBalance(): number        // just returns - no side effects\n  isExpired(): boolean        // pure computation\n  getAllOrders(): Order[]     // retrieves data\n\n  // COMMAND - changes state, returns nothing meaningful:\n  deposit(amount): void       // modifies balance\n  cancel(): void              // changes order status\n  reset(): void               // clears state\n\n  // VIOLATION - does both:\n  list.pop(): T               // removes AND returns - common in JS, but mixed concern\n  // Prefer: const last = list.last(); list.removeLast();\n\nSingle Responsibility for methods:\n  // BAD - method does too many things:\n  processPaymentAndSendEmailAndUpdateInventory(order) { ... }\n\n  // GOOD - each method has exactly one responsibility:\n  chargeCard(order)         { ... }  // payment only\n  sendConfirmation(order)   { ... }  // email only\n  decrementInventory(order) { ... }  // inventory only\n  process(order) {\n      this.chargeCard(order);\n      this.sendConfirmation(order);\n      this.decrementInventory(order);\n  }  // orchestrator - delegates to focused methods\n\nTell, Don\'t Ask:\n  // BAD - "asking" object for data, then deciding externally:\n  if (employee.getRole() === "manager" && employee.getDept() === "sales") {\n      employee.salary *= 1.2;\n  }\n  // External code makes decisions about Employee internals - tightly coupled!\n\n  // GOOD - "telling" the object what to do:\n  employee.applySalesManagerRaise();\n  // OR more general:\n  employee.applyRaiseIfEligible();\n  // The EMPLOYEE knows its own role and department - let it decide!\n\nMethod length - the 10-line guideline:\n  // If a method exceeds ~10-15 lines, it usually does too much.\n  // Signs it should be split:\n  // - You need a comment to explain a section of the method\n  // - The method has multiple "phases" of logic\n  // - Testing it requires many different scenarios\n  // Solution: extract each phase into a private helper method.\n  // A method that only has 4-5 calls to private helpers is a well-designed orchestrator.',
    bullets: [
      '🔀 CQS: queries return data (no side effects); commands change state (return void/this) - don\'t mix',
      '🎯 SRP for methods: one clear purpose per method - long methods with "and" in their name need splitting',
      '💬 Tell Don\'t Ask: let objects make their own decisions - don\'t interrogate them and decide externally',
      '📏 10-line rule: methods longer than ~15 lines usually need extraction into focused private helpers',
    ],
    tip: 'The "Tell, Don\'t Ask" principle is perhaps the most transformative method design guideline. It says: don\'t ask an object for its data and then make decisions based on that data outside the object. Tell the object what you want done - let IT decide how to do it based on its own state. Code that constantly does if (obj.getX() === "y") { obj.doSomething() } is tightly coupled to obj\'s internal structure. Code that does obj.handleConditionY() is loosely coupled - it doesn\'t know or care how obj determines eligibility, it just makes the request. This is the behavioral complement to encapsulation: don\'t just hide the DATA, also hide the DECISION LOGIC.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding - you\'ve mastered Attributes and Methods at full depth!\n\n✅ Attributes defined - named data on objects; persist for object lifetime vs local vars (temporary); identity/status/measurement/collection/relationship types\n✅ Declaration patterns - constructor (this.x = v); class fields (x = default at body level); private class fields (# must declare before use)\n✅ Attribute data types - primitives (copied), objects (reference - beware shared mutation), arrays (declare as []), class instances (composition)\n✅ Defaults and null - sensible defaults = valid immediately; null = "intentionally empty"; undefined = "never set"; optional chaining (?.); lazy init (null until first access)\n✅ Computed attributes - get keyword; look like properties, run like functions; derived always current; lazy caching with invalidation\n✅ Static attributes - belong to CLASS; constants, counters, registries; accessed via ClassName.attr\n✅ Visibility - public (open); private # (language-enforced SyntaxError outside class); protected _ (convention); read-only = getter without setter\n✅ Attribute design - boolean naming (isActive); cohesion (split large objects); immutable-first; avoid derived redundancy (use getters, not stored total)\n✅ Method taxonomy - instance, static, getter, setter, private, abstract, constructor - each with distinct role\n✅ Instance methods - query (read only), command (modify state), coordination (delegate to composed objects); one thing per method\n✅ Method signatures - Verb+Noun naming; options object for 3+ params; boolean returns from isX/hasX/canX\n✅ Parameters - default values; rest ...args collects into array; destructuring for named params; validate at entry\n✅ Return values - computed result, this (chaining), new object (immutable), void; null vs throw for not-found; findAll always []\n✅ Method visibility - public = committed API; private # = implementation details; small API surface = fewer commitments\n✅ Getters/setters depth - pass-through, computed, formatted, lazy-cached getters; type/range/enum/immutable setters\n✅ Override and super - override replaces; super.method() extends; overloading simulated via type checks\n✅ Abstract methods - throw with class name for clear error; Template Method pattern (skeleton + fill-in-the-blank hooks)\n✅ Design principles - CQS (queries vs commands); SRP per method; Tell Don\'t Ask; 10-line extraction heuristic',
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

export default function OOPAttributesMethodsLessonPage() {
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
