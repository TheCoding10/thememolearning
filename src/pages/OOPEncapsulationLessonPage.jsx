import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is Encapsulation? - The First Pillar of OOP 🔒',
    text: 'Encapsulation is the principle of bundling data (attributes) and the operations that work on that data (methods) into a single unit (a class), while controlling which parts of that bundle are visible to the outside world.\n\nTwo ideas in one principle:\n  1. BUNDLING - data and behaviour live together in the same class\n  2. HIDING   - internal details are concealed; only a controlled interface is public\n\nThe banking analogy:\n  Think of a BankAccount like a vending machine.\n  You know the PUBLIC interface:\n    - Insert money\n    - Press a button\n    - Get the product\n  You do NOT know (or need to know) the PRIVATE internals:\n    - How the coin mechanism works\n    - Where the products are stored\n    - How change is calculated\n  The machine\'s "encapsulation" lets you USE it without knowing HOW it works.\n\n  class BankAccount {\n      // PRIVATE internals - the "inside of the vending machine":\n      #balance;\n      #owner;\n      #transactions = [];\n      #pin;\n\n      constructor(owner, initialBalance, pin) {\n          this.#owner   = owner;\n          this.#balance = initialBalance;\n          this.#pin     = pin;\n      }\n\n      // PUBLIC interface - the "buttons on the front":\n      deposit(amount)       { /* validated + logged internally */ }\n      withdraw(amount, pin) { /* pin checked internally */ }\n      get balance()         { return this.#balance; }  // read-only access\n      get owner()           { return this.#owner; }\n  }\n\nWhat changes with encapsulation:\n  WITHOUT encapsulation:\n    account.balance -= 50;  // anyone can do this - no validation, no logging\n    account.pin = "0000";   // pin can be changed by anyone\n\n  WITH encapsulation:\n    account.balance -= 50;  // TypeError - #balance is private!\n    account.withdraw(50, enteredPin);  // must go through validated method\n    // Withdrawal is now always: logged, pin-verified, range-checked',
    bullets: [
      '📦 Bundling: data + methods that operate on that data live together in one class',
      '🔒 Hiding: internal details are private; only the interface is public - like a vending machine',
      '🔑 Controlled access: external code reads/writes through YOUR defined interface only',
      '🛡️  Protection: invariants (balance >= 0) are enforced because nothing bypasses your methods',
    ],
    tip: 'The word "encapsulation" comes from "capsule" - a sealed container. A medicine capsule keeps its contents protected from the environment; you interact with it only at the defined entry point (swallowing it). Similarly, a well-encapsulated class keeps its data protected from arbitrary external modification; other code interacts with it only through the defined methods. The key insight is that encapsulation isn\'t just about hiding data - it\'s about ensuring that ALL access to that data goes through code YOU control, so you can enforce rules, log changes, notify observers, and maintain invariants every time the data changes.',
  },
  {
    type: 'theory',
    title: 'Information Hiding - The Why Behind Encapsulation 🎯',
    text: 'Information hiding is the deeper motivation for encapsulation. It asks: "what does the caller NEED to know?" - and hides everything else. Understanding WHY we hide information makes encapsulation decisions intuitive rather than mechanical.\n\nWhat "need to know" means in practice:\n  // A traffic light controller - what does a pedestrian NEED to know?\n  class TrafficLight {\n      // They DO need to know:\n      get currentColor() { return this.#color; }    // which color is showing\n      requestWalk()      { /* signal that a pedestrian wants to cross */ }\n\n      // They do NOT need to know (hidden):\n      #color        = "red";\n      #timer        = null;\n      #cycleIndex   = 0;\n      #durations    = [30000, 5000, 25000];  // red/yellow/green ms\n      #pendingWalk  = false;\n      #startCycle() { /* timer management */ }\n      #advanceCycle() { /* color sequencing logic */ }\n  }\n\nFour reasons information hiding matters:\n\n  1. SIMPLICITY - callers see a clean interface, not 20 internal methods:\n     // User of the class only needs to learn these:\n     account.deposit(amount)\n     account.withdraw(amount, pin)\n     account.balance\n     // NOT: #validatePin, #logTransaction, #updateLedger, #notifyFraud...\n\n  2. CHANGE FREEDOM - you can rewrite internals without breaking callers:\n     // Today: store balance as a number\n     #balance = 1000;\n     // Tomorrow: store as BigDecimal for precision - refactor freely!\n     #balance = new Decimal("1000.00");\n     // External code still just calls account.balance - unchanged.\n\n  3. CORRECTNESS - impossible to bypass validation:\n     // Without hiding: someone can do account.balance = -1000000 (corruption!)\n     // With hiding:    account.#balance is inaccessible - corruption is impossible\n\n  4. REDUCED COUPLING - callers depend on the interface, not the implementation:\n     // If callers read account.#balance directly, they\'re coupled to the\n     // EXACT representation of balance. If you change it, they all break.\n     // If they call account.balance (getter), they\'re coupled only to\n     // "balance returns a number" - you can change the representation freely.\n\nThe "need to know" checklist:\n  Before making a method or property public, ask:\n  ✅ Does any code OUTSIDE this class genuinely need this?\n  ✅ Is there no alternative way for callers to get what they need?\n  ✅ Can I maintain this as part of the public API forever?\n  If any answer is "no" - keep it private.',
    bullets: [
      '🧹 Simplicity: callers learn the clean interface, not 20 internal methods - cognitive load reduced',
      '🔄 Change freedom: refactor internals freely - callers still use the same public interface',
      '✅ Correctness: validation can\'t be bypassed - all changes go through your controlled methods',
      '🔗 Reduced coupling: callers depend on behavior, not representation - implementation can evolve',
    ],
    tip: 'The "change freedom" benefit is the one that pays off most over a long project lifetime. When account.#balance is private and exposed only via a get balance() getter, you are free to change the implementation from a plain number to a BigDecimal, from a local field to a database-backed property, from a simple value to one validated against a fraud detection API - WITHOUT changing any calling code. This is the "Open for extension, closed for modification" principle in practice. If #balance were public, changing its type would require updating every piece of code that reads it. Encapsulation is the enabler of fearless refactoring.',
  },
  {
    type: 'theory',
    title: 'Private Class Fields (#) - Language-Enforced Privacy in JavaScript 🔐',
    text: 'Private class fields, introduced in ES2022, use the `#` prefix to create truly private properties - enforced by the JavaScript engine itself, not just by convention.\n\nDeclaring and using private fields:\n  class User {\n      // Private fields MUST be declared at the class body level:\n      #id;\n      #email;\n      #passwordHash;\n      #createdAt = new Date();\n      #loginCount = 0;\n      #sessions   = [];\n\n      constructor(id, email, password) {\n          this.#id           = id;\n          this.#email        = email;\n          this.#passwordHash = this.#hash(password);\n      }\n\n      // Public interface:\n      get id()    { return this.#id; }\n      get email() { return this.#email; }\n\n      login(password) {\n          if (!this.#verify(password)) throw new Error("Invalid credentials");\n          this.#loginCount++;\n          const token = this.#createSession();\n          return token;\n      }\n\n      // Private methods - part of the capsule:\n      #hash(pw)          { return btoa(pw); /* simplified */ }\n      #verify(pw)        { return this.#hash(pw) === this.#passwordHash; }\n      #createSession()   { const t = crypto.randomUUID(); this.#sessions.push(t); return t; }\n      static #nextId = 1;\n  }\n\nWhat makes # truly private (not just conventional):\n  const u = new User(1, "alice@co.com", "secret");\n\n  u.#email;         // ❌ SyntaxError - not just undefined, but a PARSE error\n  u["#email"];      // undefined - the string "#email" is a different key entirely\n  u.#loginCount++;  // ❌ SyntaxError - cannot increment private field externally\n  u.#hash("x");     // ❌ SyntaxError - cannot call private methods externally\n\n  // Even with reflection tools:\n  Object.keys(u);           // [] - private fields don\'t appear at all\n  JSON.stringify(u);        // "{}" - private fields not serialized\n  Object.getOwnPropertyNames(u);  // [] - private fields hidden from all reflection\n\n  // The only way in: through methods YOU wrote on the class.\n\nPrivate fields vs public fields - side by side:\n  class Example {\n      publicField  = "anyone can read/write this";\n      #privateField = "only Example methods touch this";\n\n      readPrivate()  { return this.#privateField; }  // ✅ inside class\n      writePrivate(v){ this.#privateField = v; }      // ✅ inside class\n  }\n  const e = new Example();\n  e.publicField  = "changed";   // ✅ works\n  e.#privateField = "changed";  // ❌ SyntaxError',
    bullets: [
      '# prefix: must declare at class body level BEFORE using in constructor or methods',
      '⚡ Engine-enforced: e.#field outside the class = SyntaxError (parse time!) - not runtime undefined',
      '👻 Invisible: Object.keys(), JSON.stringify(), for...in - private fields never appear in any enumeration',
      '🔐 True privacy: the ONLY access path is through methods defined inside the class body',
    ],
    tip: 'The difference between a SyntaxError and a runtime error is profound for security and debugging. With the underscore convention (_password), accessing user._password from outside just works - the underscore is only a social signal, not enforcement. A determined or careless developer ignores it. With #password, accessing user.#password from outside causes a SyntaxError - the JavaScript parser rejects the code before it ever runs. This means privacy violations are caught at development time, not runtime, and they cannot slip through in production. This is the difference between "we agreed not to" and "the language prevents it."',
  },
  {
    type: 'theory',
    title: 'Private Methods (#) - Hiding Implementation Details 🔧',
    text: 'Just as attributes can be private, methods can be private too. Private methods are implementation details - internal helpers that support the public interface but should never be called from outside.\n\nPrivate method syntax and usage:\n  class EmailService {\n      #apiKey;\n      #from;\n      #rateLimit = new Map();\n\n      constructor(apiKey, from) {\n          this.#apiKey = apiKey;\n          this.#from   = from;\n      }\n\n      // PUBLIC methods - the interface callers use:\n      async send(to, subject, body) {\n          this.#validateEmail(to);\n          this.#checkRateLimit(to);\n          const payload = this.#buildPayload(to, subject, body);\n          return await this.#callAPI(payload);\n      }\n\n      async sendBulk(recipients, subject, body) {\n          recipients.forEach(r => this.#validateEmail(r));\n          const payloads = recipients.map(r => this.#buildPayload(r, subject, body));\n          return await Promise.all(payloads.map(p => this.#callAPI(p)));\n      }\n\n      // PRIVATE methods - implementation details, not part of the API:\n      #validateEmail(email) {\n          if (!/^[^@]+@[^@]+\\.[^@]+$/.test(email))\n              throw new TypeError(`Invalid email: ${email}`);\n      }\n      #checkRateLimit(to) {\n          const count = this.#rateLimit.get(to) ?? 0;\n          if (count >= 10) throw new Error(`Rate limit exceeded for ${to}`);\n          this.#rateLimit.set(to, count + 1);\n      }\n      #buildPayload(to, subject, body) {\n          return { from: this.#from, to, subject, text: body,\n                   timestamp: new Date().toISOString() };\n      }\n      async #callAPI(payload) {\n          const res = await fetch("https://api.email.service/send", {\n              method: "POST",\n              headers: { Authorization: `Bearer ${this.#apiKey}`, "Content-Type": "application/json" },\n              body: JSON.stringify(payload),\n          });\n          if (!res.ok) throw new Error(`Email API error: ${res.status}`);\n          return res.json();\n      }\n  }\n  // External code only sees: send() and sendBulk()\n  // #validateEmail, #buildPayload, #callAPI, #checkRateLimit - invisible\n\nBenefits of private methods:\n  1. Smaller public API: callers learn 2 methods, not 6\n  2. Free refactoring: split #buildPayload into 3 methods later - zero external impact\n  3. Prevent misuse: #callAPI should never be called without validation first\n  4. Testability: test through public send() - private helpers are covered automatically',
    bullets: [
      '🔧 Same # syntax: #methodName() {} - private methods work identically to private fields',
      '🎯 Implementation detail: #buildPayload, #callAPI - internal steps callers never need to know exist',
      '📉 Smaller API: 6 methods → 2 public + 4 private - callers learn 2, not 6',
      '♻️  Free refactoring: split/rename/merge private methods with zero external impact',
    ],
    tip: 'The ratio of private to public methods is one of the best signals of class design quality. A class that exposes 15 public methods likely has too many responsibilities - each public method is a commitment to external callers. A class that exposes 3 public methods backed by 15 private helpers has a clean, focused interface. The private methods represent the full richness of the internal implementation, but callers interact with the clean summary. When you\'re writing a new class, try to limit public methods to the absolute minimum needed. If something CAN be private, it SHOULD be private - you can always make it public later if needed, but making a public method private is a breaking change.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword before a method name (alongside a property name and body) defines a setter - a special accessor method that is called whenever external code tries to assign a value to that property. Setters enforce encapsulation by validating or transforming the value before storing it.',
    codeParts: ['class Temperature {\n    #celsius;\n\n    constructor(celsius) {\n        // Use the setter from the start - validation runs even here:\n        this.celsius = celsius;\n    }\n\n    // Getter - controlled read access:\n    get celsius()     { return this.#celsius; }\n    get fahrenheit()  { return this.#celsius * 9/5 + 32; }\n    get kelvin()      { return this.#celsius + 273.15; }\n    get isAbsoluteZero() { return this.#celsius === -273.15; }\n\n    // Setter - controlled WRITE access with validation:\n    ', ' celsius(c) {\n        if (typeof c !== "number" || isNaN(c))\n            throw new TypeError(`celsius must be a number, got: ${typeof c}`);\n        if (c < -273.15)\n            throw new RangeError(`${c}°C is below absolute zero (-273.15°C)`);\n        this.#celsius = c;\n    }\n    ', ' fahrenheit(f) {\n        // Setter that converts - store in Celsius, accept Fahrenheit:\n        this.celsius = (f - 32) * 5/9;  // delegates to celsius setter for validation\n    }\n    ', ' kelvin(k) {\n        this.celsius = k - 273.15;      // delegates to celsius setter for validation\n    }\n}\n\nconst t = new Temperature(100);\nt.celsius     = 0;    // calls setter - OK\nt.fahrenheit  = 212;  // calls setter - converts to 100°C, stores\nt.celsius     = -300; // ❌ RangeError: below absolute zero\nconsole.log(t.kelvin); // 373.15'],
    answer: 'set',
    tiles: ['set', 'get', 'let', 'put'],
  },
  {
    type: 'theory',
    title: 'Getters In Depth - Computed, Lazy, Read-Only, and Formatted Access 🔑',
    text: 'Getters are accessor methods that look like property reads but execute code. They are a key tool for encapsulation - providing read access to private data while controlling exactly what form that data takes.\n\nThe getter spectrum:\n  class Employee {\n      #firstName;\n      #lastName;\n      #salary;\n      #startDate;\n      #department;\n      #role;\n\n      constructor(first, last, salary, dept, role) {\n          this.#firstName  = first;\n          this.#lastName   = last;\n          this.#salary     = salary;\n          this.#startDate  = new Date();\n          this.#department = dept;\n          this.#role       = role;\n      }\n\n      // 1. Pass-through - controlled read of private field:\n      get firstName()  { return this.#firstName; }\n      get lastName()   { return this.#lastName; }\n      get department() { return this.#department; }\n\n      // 2. Computed - derived from multiple private fields:\n      get fullName()   { return `${this.#firstName} ${this.#lastName}`; }\n      get initials()   { return `${this.#firstName[0]}.${this.#lastName[0]}.`; }\n\n      // 3. Formatted - transforms private data for display:\n      get salaryDisplay() {\n          return `$${this.#salary.toLocaleString("en-US")}/yr`;\n      }\n      get tenure() {\n          const ms    = Date.now() - this.#startDate.getTime();\n          const years = ms / (1000 * 60 * 60 * 24 * 365.25);\n          return `${Math.floor(years)}y ${Math.floor((years % 1) * 12)}m`;\n      }\n\n      // 4. Computed boolean - derived condition:\n      get isSenior()    { return (Date.now() - this.#startDate) > 5 * 365.25 * 86400000; }\n      get isManager()   { return this.#role.toLowerCase().includes("manager"); }\n      get canApprove()  { return this.isManager && this.isSenior; }\n\n      // 5. Read-only via getter-only (no setter):\n      get id()          { return this.#id; }  // no set id() → assignment throws TypeError\n  }\n\nGetter vs plain property - the key advantages:\n  // Plain property:\n  this.fullName = `${first} ${last}`;  // stored, possibly stale if first/last change\n\n  // Getter:\n  get fullName() { return `${this.#firstName} ${this.#lastName}`; }\n  // Always correct - computed fresh each time first or last changes\n  // Cannot become stale\n  // Cannot be accidentally overwritten\n\nLazy-evaluated getter with caching:\n  class Report {\n      #data;\n      #summaryCache = null;\n\n      constructor(data) { this.#data = data; }\n\n      get summary() {\n          // Compute only on first access - cache result:\n          this.#summaryCache ??= this.#computeSummary();\n          return this.#summaryCache;\n      }\n      #computeSummary() {\n          // Expensive computation - runs at most once\n          return { total: this.#data.reduce((s,v) => s+v, 0), count: this.#data.length };\n      }\n  }',
    bullets: [
      '🔑 Pass-through: get firstName() { return this.#firstName; } - read private field safely',
      '🧮 Computed: get fullName() { return `${first} ${last}`; } - always current, can\'t be stale',
      '📅 Formatted: get tenure() - transform private data to a display-ready string',
      '⏳ Lazy cache: this.#cache ??= this.#compute() - expensive computation deferred until first access',
    ],
    tip: 'The "always current" property of computed getters eliminates an entire class of bugs. If you store fullName = firstName + " " + lastName as a plain attribute, and later the user updates their first name, fullName is now stale and wrong. You must remember to update fullName every time firstName or lastName changes. With a getter, fullName is computed fresh on every access - it is physically impossible for it to go out of sync. This is why computed attributes should ALWAYS be getters rather than stored values. The only reason to cache (as in the lazy getter) is performance - only do this when you\'ve measured that the computation is expensive.',
  },
  {
    type: 'theory',
    title: 'Setters In Depth - Validation, Normalization, and Side Effects ✅',
    text: 'Setters are the other half of the accessor pair. Where getters control how you READ data, setters control how you WRITE it - enforcing rules before any change is committed to the object\'s state.\n\nWhat a setter can do (beyond just storing):\n  class Product {\n      #name;\n      #price;\n      #category;\n      #stock;\n      #priceHistory = [];\n\n      // 1. TYPE VALIDATION:\n      set name(n) {\n          if (typeof n !== "string")  throw new TypeError("name must be a string");\n          if (!n.trim())              throw new RangeError("name cannot be empty");\n          this.#name = n.trim();      // also NORMALIZES - trims whitespace\n      }\n\n      // 2. RANGE VALIDATION + NORMALIZATION:\n      set price(p) {\n          if (typeof p !== "number" || isNaN(p)) throw new TypeError("price must be a number");\n          if (p < 0)      throw new RangeError("price cannot be negative");\n          if (p > 1e6)    throw new RangeError("price exceeds $1,000,000 limit");\n          const rounded = Math.round(p * 100) / 100;  // round to cents\n          this.#priceHistory.push({ from: this.#price, to: rounded, at: new Date() });\n          this.#price = rounded;\n          // SIDE EFFECT: automatically records price history\n      }\n\n      // 3. ENUM VALIDATION:\n      set category(c) {\n          const valid = ["electronics","clothing","food","books","sports"];\n          if (!valid.includes(c))\n              throw new RangeError(`category must be one of: ${valid.join(", ")}`);\n          this.#category = c;\n      }\n\n      // 4. COERCION (accept multiple types, store canonical form):\n      set stock(s) {\n          const n = Number(s);  // coerce string "10" → number 10\n          if (!Number.isInteger(n) || n < 0)\n              throw new RangeError("stock must be a non-negative integer");\n          this.#stock = n;\n      }\n\n      // Getters for all private fields:\n      get name()     { return this.#name; }\n      get price()    { return this.#price; }\n      get category() { return this.#category; }\n      get stock()    { return this.#stock; }\n      get priceHistory() { return [...this.#priceHistory]; }  // defensive copy\n  }\n\n  const p = new Product();\n  p.name     = "  Laptop  ";  // stored as "Laptop" (trimmed)\n  p.price    = 999.999;       // stored as 1000.00 (rounded to cents)\n  p.category = "gadget";      // ❌ RangeError - not in valid list\n  p.stock    = "5";           // stored as 5 (coerced to number)\n\nRead-only property - getter without setter:\n  set id is NOT defined → attempting assignment throws TypeError in strict mode',
    bullets: [
      '✅ Type + range: validate typeof AND range/enum before any change - throw on first violation',
      '🔄 Normalization: trim strings, round decimals, coerce types - canonical form stored internally',
      '📋 Side effects: record history, notify observers, clear cache - every write triggers controlled logic',
      '🔒 Read-only: getter with NO setter → assignment to that property throws TypeError automatically',
    ],
    tip: 'The setter side-effect pattern (recording price history automatically) is one of the most powerful aspects of encapsulation. The caller does product.price = 200 - a simple assignment - but internally this triggers: validation, rounding, history logging. The caller doesn\'t need to remember to log the history - the setter handles it. This is "tell, don\'t ask" at the property level: tell the object to change its price, and let it manage all the bookkeeping. Compare to: the old approach where callers do the logging themselves - they might forget. Setters eliminate the "you have to remember to..." problem by making the side effect automatic and inescapable.',
  },
  {
    type: 'theory',
    title: 'The Minimal Public Interface - Designing Your API Surface 🎨',
    text: 'The public interface of a class is the contract you make with every caller - forever. Every public method or property you expose is something you must maintain, document, and never change incompatibly. Minimalism is a virtue.\n\nThe Minimal Interface Principle:\n  // OVER-EXPOSED class - too many public members:\n  class OverExposedCart {\n      items = [];          // public - anyone can mutate directly\n      discount = 0;        // public - anyone can set to any value\n      calculateSubtotal()  { ... }  // should be private - only total() needs it\n      applyDiscount(d)     { ... }  // should be private - part of checkout()\n      buildReceiptData()   { ... }  // should be private - internal representation\n      formatCurrency(n)    { ... }  // utility - should be a module-level function\n      addItem(item)        { ... }  // OK - public\n      removeItem(id)       { ... }  // OK - public\n      checkout()           { ... }  // OK - public\n      get total()          { ... }  // OK - public\n  }\n\n  // WELL-ENCAPSULATED class - minimal interface:\n  class Cart {\n      #items    = [];\n      #discount = 0;\n\n      addItem(item)          { /* validates, adds, clears cache */ }\n      removeItem(id)         { /* finds and removes */ }\n      applyDiscount(code)    { /* validates and sets #discount */ }\n      checkout()             { /* orchestrates the full process */ }\n      get total()            { return this.#subtotal * (1 - this.#discount); }\n      get itemCount()        { return this.#items.length; }\n\n      // PRIVATE - implementation details:\n      get #subtotal()        { return this.#items.reduce((s, i) => s + i.price, 0); }\n      #buildReceiptData()    { /* internal representation */ }\n      #formatCurrency(n)     { /* private utility */ }\n  }\n  // 4 public methods + 2 public getters. Clean.\n\nPublic interface decision checklist:\n  ✅ Make public if: external code genuinely needs this to use the object\n  ✅ Make public if: this is a stable, documented behavior the object should own\n  ❌ Keep private if: this is only called by other methods of this class\n  ❌ Keep private if: this is an implementation detail that might change\n  ❌ Keep private if: callers could misuse this (calling in wrong order, with wrong data)\n\nProgressive exposure - start private, expose when needed:\n  // Start: everything private\n  // Someone needs access → add getter\n  // Someone needs to change it → add setter WITH validation\n  // Never go the other direction (removing public = breaking change)',
    bullets: [
      '📐 Every public member is a promise: you must maintain it, document it, never break it',
      '🧹 Default to private: if it CAN be private, it SHOULD be - expose only when genuinely needed',
      '📊 Signal of quality: 3-5 public methods backed by 10 private helpers = good; 15 public methods = too many concerns',
      '🔺 Progressive exposure: start private → add getter when read needed → add setter only with validation',
    ],
    tip: 'A useful analogy: think of your class as a remote control. A well-designed remote has a small number of clearly labeled buttons (public interface). A poorly designed one has 50 tiny buttons with no labels (over-exposed class). The 50-button remote can do more things, but the cognitive overhead of learning and using it is enormous. Most of those 50 buttons are only used once a year - they should be hidden in a compartment (private). The same applies to classes: expose the frequently-needed, general-purpose operations publicly; tuck implementation details, rarely-needed utilities, and internal steps inside private methods.',
  },
  {
    type: 'theory',
    title: 'Encapsulation and Invariants - Protecting Rules Objects Must Follow 📐',
    text: 'An invariant is a rule that must always be true about an object\'s state. Encapsulation is what makes invariants enforceable - if all paths to changing state go through your controlled methods, you can check the rule on every change.\n\nDefining and enforcing invariants:\n  class BoundedQueue {\n      #items  = [];\n      #maxSize;\n\n      // INVARIANTS this class guarantees:\n      //   1. items.length <= maxSize  (never over-full)\n      //   2. maxSize >= 1             (never zero-capacity)\n      //   3. items contains only non-null values\n\n      constructor(maxSize) {\n          if (maxSize < 1) throw new RangeError("maxSize must be at least 1");\n          this.#maxSize = maxSize;\n          // Invariant 2: established here\n      }\n\n      enqueue(item) {\n          if (item == null)              throw new TypeError("item cannot be null/undefined");\n          if (this.#items.length >= this.#maxSize) throw new Error("Queue is full");\n          this.#items.push(item);\n          // Invariant 1: checked before push - still holds after\n          // Invariant 3: checked before push - still holds after\n      }\n\n      dequeue() {\n          if (this.#items.length === 0) throw new Error("Queue is empty");\n          return this.#items.shift();\n          // Invariant 1: we only removed, so length decreases - still holds\n      }\n\n      get size()    { return this.#items.length; }\n      get isFull()  { return this.#items.length === this.#maxSize; }\n      get isEmpty() { return this.#items.length === 0; }\n      // NOTICE: no direct access to #items - callers can\'t violate the invariants\n  }\n\nWhy private fields are essential for invariants:\n  // With public items array:\n  const q = new BoundedQueue(3);\n  q.items.push(1);\n  q.items.push(2);\n  q.items.push(3);\n  q.items.push(4);  // ❌ Invariant 1 VIOLATED - queue has 4 items, max is 3!\n  // The invariant cannot be enforced because items is directly accessible.\n\n  // With private #items:\n  q.#items.push(4);  // ❌ SyntaxError - impossible to bypass enqueue() check\n  // The invariant cannot be violated by external code.\n\nDesign by Invariant - state machine approach:\n  class Order {\n      // INVARIANT: status follows this sequence only:\n      //   pending → processing → shipped → delivered\n      //   pending → cancelled\n      // NEVER: shipped → pending, delivered → cancelled, etc.\n      #status = "pending";\n      #validTransitions = {\n          "pending":    ["processing", "cancelled"],\n          "processing": ["shipped", "cancelled"],\n          "shipped":    ["delivered"],\n          "delivered":  [],\n          "cancelled":  [],\n      };\n      set status(next) {\n          if (!this.#validTransitions[this.#status].includes(next))\n              throw new Error(`Cannot transition from ${this.#status} to ${next}`);\n          this.#status = next;\n      }\n      get status() { return this.#status; }\n  }',
    bullets: [
      '📐 Invariant: a rule always true about the object\'s state - "balance >= 0", "queue.length <= max"',
      '🔒 Private fields make invariants possible: external code can\'t bypass your validation',
      '⚡ Every method that changes state must preserve ALL invariants - check before and after mutation',
      '🔄 State machine: use validTransitions map to enforce legal state progressions - illegal ones throw',
    ],
    tip: 'Invariants are the "laws of physics" for your objects. Once you establish them in the constructor and maintain them in every setter/mutating method, you can TRUST them everywhere else in the class. A Stack that guarantees "items.length <= maxSize" means the push() method can blindly compute without range-checking again - the invariant was checked at the entry point. This is called "design by contract" - the constructor establishes the invariants (a post-condition of construction), and each mutating method maintains them (pre: invariants hold, post: invariants still hold). Encapsulation is the enforcement mechanism that makes this contract trustworthy.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword declares a class - the fundamental encapsulation unit in JavaScript. It bundles private fields (#), private methods (#), and a controlled public interface (getters, setters, and public methods) into a single named, reusable blueprint.',
    codeParts: ['// The __________ keyword is the encapsulation unit:\n', ' BankAccount {\n    // PRIVATE - internal state (encapsulated):\n    #balance;\n    #owner;\n    #pin;\n    #transactions = [];\n    static #nextId = 1;\n\n    constructor(owner, balance, pin) {\n        if (!owner)        throw new TypeError("owner required");\n        if (balance < 0)   throw new RangeError("balance cannot be negative");\n        this.#owner       = owner;\n        this.#balance     = balance;\n        this.#pin         = String(pin).padStart(4, "0");\n        this.id           = BankAccount.#nextId++;\n    }\n\n    // PUBLIC interface - controlled access:\n    deposit(amount) {\n        if (amount <= 0) throw new RangeError("deposit must be positive");\n        this.#balance += amount;\n        this.#log("deposit", amount);\n        return this;\n    }\n    withdraw(amount, pin) {\n        if (String(pin) !== this.#pin) throw new Error("Invalid PIN");\n        if (amount > this.#balance)    throw new Error("Insufficient funds");\n        this.#balance -= amount;\n        this.#log("withdrawal", amount);\n        return this;\n    }\n    get balance() { return this.#balance; }\n    get owner()   { return this.#owner; }\n\n    // PRIVATE helper - not visible outside:\n    #log(type, amount) {\n        this.#transactions.push({ type, amount, at: new Date(), bal: this.#balance });\n    }\n}\n\nconst acct = new BankAccount("Alice", 1000, 1234);\nacct.deposit(500).withdraw(200, 1234);\nconsole.log(acct.balance);   // 1300\nacct.#balance;               // ❌ SyntaxError - encapsulated!'],
    answer: 'class',
    tiles: ['class', 'object', 'module', 'struct'],
  },
  {
    type: 'theory',
    title: 'Convention-Based Privacy - The Underscore Era and Its Limits 🏴',
    text: 'Before private class fields (#) were standardized in 2022, JavaScript developers used naming conventions to signal "this is private." Understanding this era is important because you\'ll encounter it in existing codebases, and its limitations illuminate why # was necessary.\n\nThe underscore convention (_):\n  class OldStyleUser {\n      constructor(name, email, password) {\n          this.name     = name;        // public\n          this.email    = email;       // public\n          this._password = hash(password);  // "private" by convention\n          this._loginCount = 0;        // "private" by convention\n          this._sessions   = [];       // "private" by convention\n      }\n      login(password) {\n          if (hash(password) !== this._password) throw new Error("Bad password");\n          this._loginCount++;          // OK - used inside class\n          return this;\n      }\n  }\n\n  // The _ is just a social contract:\n  const u = new OldStyleUser("Alice", "alice@co.com", "secret");\n  u._password;           // works - underscore is just a name prefix\n  u._loginCount = 9999;  // works - no actual enforcement\n  u._sessions.length;    // works - full access\n  Object.keys(u);        // ["name","email","_password","_loginCount","_sessions"]\n  // All "private" fields appear in object inspection, JSON, for...in loops\n\nWhy convention fails:\n  1. No enforcement: developers (especially new ones) routinely access _ properties\n  2. Libraries may introspect: serialization, ORMs, loggers see everything\n  3. No static checking: even TypeScript can\'t enforce prefix-based privacy at access sites\n  4. Documentation noise: underscore properties appear in console output, JSON, Object.keys\n\nDouble-underscore (__dunder__) - Python influence:\n  this.__password = hash(password);  // Even stronger "DO NOT TOUCH" signal\n  // Same problem: still fully accessible, just by a longer name\n\nThe Symbol trick - slightly better:\n  const _password = Symbol("password");   // a unique key\n  class SymbolUser {\n      constructor(password) {\n          this[_password] = hash(password);  // not accessible via string name\n      }\n  }\n  const u = new SymbolUser("secret");\n  u[_password];       // ✅ accessible if you have the Symbol - somewhat private\n  // Object.getOwnPropertySymbols(u) - still discoverable via reflection\n  // Not true privacy - just obscurity\n\nConvention today:\n  _ : still used for "protected" (intended for subclasses) - not external code\n  # : true private - for data no external code should ever access',
    bullets: [
      '_ prefix: social contract only - no enforcement; any code can read/write/enumerate _fields',
      '📋 Visible to all: underscore fields appear in Object.keys(), JSON.stringify(), for...in',
      '🔣 Symbol trick: slightly harder to access by accident - but discoverable via reflection',
      '⚖️  Today\'s usage: _ = "protected/internal" convention; # = true private enforcement',
    ],
    tip: 'The underscore convention is still valuable today - not for privacy, but for communication. _processPayment() signals to fellow developers "this is an internal implementation detail, don\'t call it from outside." This is useful for the "protected" concept (intended for subclass use but not external callers) since JavaScript has no protected keyword. The distinction to remember: _ is a convention that can be ignored by anyone; # is a language rule that CANNOT be ignored. Use _ for "intended for internal/subclass use" and # for "absolutely must not be accessible outside this class."',
  },
  {
    type: 'theory',
    title: 'Closure-Based Encapsulation - True Privacy Without # 🔐',
    text: 'Before private class fields existed, the cleanest way to achieve true encapsulation was through closures - leveraging JavaScript\'s lexical scoping to make data genuinely inaccessible from outside.\n\nFactory function with closure privacy:\n  function createBankAccount(owner, initialBalance) {\n      // These variables are in the closure scope:\n      // They exist only inside createBankAccount and the returned object\'s methods.\n      let balance      = initialBalance;\n      const txns       = [];\n      const id         = Math.random().toString(36).slice(2);\n\n      function log(type, amount) {\n          txns.push({ type, amount, balance, at: new Date() });\n      }\n\n      // The returned PLAIN OBJECT is the public interface:\n      return {\n          get owner()   { return owner; },\n          get balance() { return balance; },\n          get id()      { return id; },\n\n          deposit(amount) {\n              if (amount <= 0) throw new RangeError("must be positive");\n              balance += amount;  // accessing closure variable\n              log("deposit", amount);\n              return this;\n          },\n          withdraw(amount) {\n              if (amount > balance) throw new Error("Insufficient funds");\n              balance -= amount;  // accessing closure variable\n              log("withdrawal", amount);\n              return this;\n          },\n          getHistory() { return [...txns]; },  // copy - prevents external mutation\n      };\n  }\n\n  const acct = createBankAccount("Alice", 1000);\n  acct.deposit(500);\n  acct.balance;   // 1500\n  acct.balance = 0;  // ⚠️ sets a NEW property on the plain object - doesn\'t affect closure variable!\n  // Because balance is exposed via getter, assignment creates a shadow property.\n  // But the real balance (closure variable) is truly inaccessible.\n\nComparison: class # vs closure:\n  CLOSURE (factory function):\n    ✅ True privacy (closure variable, not even reflection can reach it)\n    ✅ No `new` keyword needed\n    ❌ Each factory call creates NEW function objects - no prototype sharing\n    ❌ instanceof checks don\'t work naturally\n    ❌ No inheritance via extends\n\n  CLASS WITH # (modern):\n    ✅ True privacy (SyntaxError at parse time)\n    ✅ Prototype sharing (one copy of each method for all instances)\n    ✅ instanceof and extends work\n    ✅ Better tooling/IDE support\n    ❌ Requires # syntax to be known/understood',
    bullets: [
      '🔐 Closure privacy: variables in the factory function scope are PHYSICALLY inaccessible outside',
      '📦 Factory returns plain object: just the public methods - no prototype, no class',
      '🔄 Per-instance functions: each factory call creates new function objects - no shared prototype',
      '⚖️  Today: prefer class + # for shared prototype efficiency; factory + closure for ultra-small usage',
    ],
    tip: 'Closure-based encapsulation shows why private class fields were needed: the closure approach achieves true privacy but at the cost of prototype sharing. 10,000 BankAccount instances created by a class share ONE copy of deposit() on BankAccount.prototype. 10,000 "accounts" created by a factory function have 10,000 separate copies of the deposit function - one per closure. For a small number of objects (under a few hundred), this is a non-issue. For high-frequency object creation (game entities, data pipeline records), the class approach with # fields is dramatically more memory-efficient and should be preferred.',
  },
  {
    type: 'theory',
    title: 'Module-Level Encapsulation - Privacy at the File Boundary 📁',
    text: 'Encapsulation isn\'t just about individual classes - JavaScript\'s module system (ES modules) provides encapsulation at the file level. Symbols, variables, and functions that are not exported are completely private to the module.\n\nModule-level private state:\n  // database.js - a module\n  // These are module-private - invisible to all importers:\n  let connectionPool = null;\n  let queryCount     = 0;\n  const CONFIG       = {\n      host:    process.env.DB_HOST,\n      port:    5432,\n      maxConns: 10,\n  };\n\n  // Private helper functions - not exported:\n  function createConnection() {\n      return { query: (sql) => executeSQL(sql), close: () => { /* ... */ } };\n  }\n  function executeSQL(sql) {\n      queryCount++;\n      return connectionPool.execute(sql);\n  }\n\n  // Only these are exported - the PUBLIC interface of the module:\n  export async function connect() {\n      if (connectionPool) return;  // already connected\n      connectionPool = await createPool(CONFIG);\n  }\n  export async function query(sql, params) {\n      if (!connectionPool) throw new Error("Call connect() first");\n      return executeSQL(sql, params);\n  }\n  export function getStats() {\n      return { queries: queryCount, connected: !!connectionPool };\n  }\n  // connectionPool, queryCount, CONFIG, createConnection - ALL PRIVATE\n\nImporters only see the public interface:\n  // app.js\n  import { connect, query, getStats } from "./database.js";\n  // connectionPool → does not exist from app.js\'s perspective\n  // CONFIG        → does not exist from app.js\'s perspective\n  // createConnection → does not exist from app.js\'s perspective\n\nModule + class = double encapsulation:\n  // auth.js\n  class TokenStore {     // class itself is module-private (not exported)\n      #tokens = new Map();\n      add(key, val)  { this.#tokens.set(key, val); }\n      get(key)       { return this.#tokens.get(key); }\n      delete(key)    { this.#tokens.delete(key); }\n  }\n  const store = new TokenStore();  // singleton, module-private\n\n  export function storeToken(userId, token)  { store.add(userId, token); }\n  export function getToken(userId)            { return store.get(userId); }\n  export function revokeToken(userId)         { store.delete(userId); }\n  // External code can never access store, TokenStore, or any token directly.',
    bullets: [
      '📁 Module privacy: non-exported symbols are COMPLETELY invisible to importers',
      '🔒 No access mechanism: you can\'t even reach non-exported symbols via reflection from outside',
      '🏗️  Double encapsulation: unexported class + private fields = two layers of protection',
      '🌐 Ideal for singletons: module-level state (connectionPool) shared within module, hidden externally',
    ],
    tip: 'Module-level encapsulation is one of JavaScript\'s most underappreciated features. When you create a module, every declaration that isn\'t exported is completely invisible to the rest of the application - not just conventionally private, not just hard to access, but literally inaccessible. There is no import path, no require trick, no reflection mechanism that can reach a non-exported identifier from another module. This makes modules an excellent unit of encapsulation for application-level concerns: the database connection pool, the authentication state, the singleton cache - all can live at module scope, protected by the module boundary, without needing class-level # fields at all.',
  },
  {
    type: 'theory',
    title: 'Object.freeze and Object.seal - Structural Encapsulation 🧊',
    text: 'Sometimes you want to prevent changes to an object\'s structure or values from outside - not through class-level access control, but by making the object itself immutable or sealed at runtime.\n\nObject.freeze() - complete immutability:\n  const CONFIG = Object.freeze({\n      apiUrl:   "https://api.example.com",\n      version:  "2.1.0",\n      maxRetry: 3,\n      timeout:  5000,\n  });\n  CONFIG.apiUrl  = "https://evil.com";  // silently ignored (sloppy mode)\n                                         // throws TypeError (strict mode)\n  CONFIG.newKey  = "oops";              // silently ignored / throws\n  delete CONFIG.version;                // silently ignored / throws\n\n  Object.isFrozen(CONFIG);  // true\n\n  // Note: freeze is SHALLOW - nested objects are NOT frozen:\n  const settings = Object.freeze({ server: { port: 3000 } });\n  settings.server = {};       // ❌ frozen - can\'t replace server\n  settings.server.port = 9999; // ✅ NOT frozen - nested object still mutable!\n  // For deep freezing, recursively freeze all nested objects.\n\nObject.seal() - no adding/deleting, but values can change:\n  const person = Object.seal({ name: "Alice", age: 30 });\n  person.name = "Bob";   // ✅ OK - existing properties can be changed\n  person.email = "a@co"; // ❌ cannot add new properties (silently ignored / throws)\n  delete person.age;     // ❌ cannot delete properties (silently ignored / throws)\n  Object.isSealed(person);  // true\n\nObject.defineProperty - per-property control:\n  const point = {};\n  Object.defineProperty(point, "x", { value: 3, writable: false, enumerable: true, configurable: false });\n  Object.defineProperty(point, "y", { value: 4, writable: false, enumerable: true, configurable: false });\n  point.x = 99;  // TypeError in strict mode - x is read-only\n\nFreeze in constructors - immutable value objects:\n  class Color {\n      constructor(r, g, b) {\n          // Validate:\n          [r, g, b].forEach((v, i) => {\n              if (!Number.isInteger(v) || v < 0 || v > 255)\n                  throw new RangeError(`Channel ${i}: must be integer 0-255`);\n          });\n          this.r = r;\n          this.g = g;\n          this.b = b;\n          Object.freeze(this);  // now immutable\n      }\n      mix(other) {\n          // Return a new Color - can\'t mutate this one:\n          return new Color(\n              Math.round((this.r + other.r) / 2),\n              Math.round((this.g + other.g) / 2),\n              Math.round((this.b + other.b) / 2),\n          );\n      }\n  }\n  const red   = new Color(255, 0, 0);\n  const white = new Color(255, 255, 255);\n  const pink  = red.mix(white);  // new Color - red and white unchanged',
    bullets: [
      '🧊 Object.freeze(): makes all properties non-writable, non-configurable, non-addable - shallow',
      '🏷️  Object.seal(): prevents add/delete but allows value changes - structure fixed, values mutable',
      '🔧 Object.defineProperty(): per-property flags - writable, enumerable, configurable control',
      '📦 Immutable value objects: freeze in constructor - Color, Point, Money that can\'t change after creation',
    ],
    tip: 'Object.freeze() is perfect for configuration objects and value objects that should never change. The key limitation to remember is that freeze is SHALLOW: Object.freeze({ server: { port: 3000 } }) freezes the top-level object (you can\'t replace server) but the nested { port: 3000 } object is still mutable (you can change server.port). For truly deep immutability, you need to recursively freeze all nested objects. Libraries like Immer and Immutable.js provide this automatically. In practice, Object.freeze() is most valuable for top-level config constants where all values are primitives - a common and practical pattern.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ global object provides static methods like .freeze(), .seal(), .defineProperty(), .keys(), .values(), and .entries() that are essential tools for controlling how objects can be accessed and modified - a structural form of encapsulation.',
    codeParts: ['// __________ provides structural encapsulation tools:\n\n// 1. Object.freeze - makes ALL properties immutable:\nconst DEFAULTS = ', '.freeze({\n    theme:    "light",\n    lang:     "en",\n    fontSize: 14,\n    debug:    false,\n});\nDEFAULTS.theme = "dark";  // silently ignored - frozen!\n\n// 2. Object.defineProperty - fine-grained control:\nclass ImmutableId {\n    constructor(id) {\n        ', ".defineProperty(this, 'id', {\n            value:        id,\n            writable:     false,   // can't be changed\n            enumerable:   true,    // shows in Object.keys()\n            configurable: false,   // can't be redefined\n        });\n    }\n}\nconst item = new ImmutableId(42);\nitem.id = 99;  // silently ignored / TypeError in strict mode\n\n// 3. Object.seal - allow changes, prevent structure mutations:\nconst session = ", '.seal({\n    userId:    1,\n    token:     "abc123",\n    expiresAt: new Date(),\n});\nsession.token     = "xyz789";  // ✅ allowed - existing property\nsession.newField  = "oops";   // ❌ silently ignored - sealed\n\n// 4. Object.fromEntries - rebuild from filtered entries:\nconst publicUser = ', ".fromEntries(\n    Object.entries({ id: 1, name: 'Alice', password: 'secret', role: 'admin' })\n          .filter(([key]) => key !== 'password')\n);\n// { id: 1, name: 'Alice', role: 'admin' } - password removed"],
    answer: 'Object',
    tiles: ['Object', 'Class', 'Array', 'Global'],
  },
  {
    type: 'theory',
    title: 'Encapsulation and Changeability - Fearless Refactoring 🔄',
    text: 'The greatest long-term benefit of encapsulation is the freedom to change implementations without breaking callers. When internals are private, you can refactor, optimize, and redesign them with complete confidence.\n\nScenario: changing the internal representation:\n  // Version 1 - balance stored as a float:\n  class Account {\n      #balance = 0.0;  // float - has precision issues with decimals\n\n      get balance() { return this.#balance; }\n      deposit(amount) { this.#balance += amount; }\n  }\n  const acct = new Account();\n  acct.deposit(0.1);\n  acct.deposit(0.2);\n  acct.balance;  // 0.30000000000000004 - floating point error!\n\n  // Version 2 - store as integer cents (breaking change avoided by encapsulation):\n  class Account {\n      #cents = 0;  // integer cents - no float issues\n\n      get balance() { return this.#cents / 100; }  // expose as dollars\n      deposit(amountInDollars) { this.#cents += Math.round(amountInDollars * 100); }\n  }\n  const acct = new Account();\n  acct.deposit(0.1);\n  acct.deposit(0.2);\n  acct.balance;  // 0.30 ✅ correct\n  // External code: acct.balance still returns a number in dollars\n  // ZERO changes required for callers - they see no difference.\n\nScenario: adding caching transparently:\n  // Before:\n  class Report {\n      get summary() { return this.#data.reduce(/* expensive */); }\n  }\n  // After - add caching WITHOUT changing the public API:\n  class Report {\n      #summaryCache = null;\n      get summary() {\n          this.#summaryCache ??= this.#data.reduce(/* expensive */);\n          return this.#summaryCache;\n      }\n  }\n  // Every caller still does: report.summary - unchanged. Caching is invisible.\n\nScenario: adding logging/monitoring transparently:\n  class PaymentService {\n      #processor;\n      constructor(processor) { this.#processor = processor; }\n\n      // Before: return this.#processor.charge(amount);\n      // After - add monitoring without changing callers:\n      async charge(amount) {\n          const start = performance.now();\n          try {\n              const result = await this.#processor.charge(amount);\n              metrics.record("charge_success", performance.now() - start);\n              return result;\n          } catch(err) {\n              metrics.record("charge_failure", performance.now() - start);\n              logger.error("Payment failed", { amount, err });\n              throw err;\n          }\n      }\n  }',
    bullets: [
      '🔄 Change representation: float → integer cents - callers see the same balance; only internal changes',
      '⚡ Add caching: wrap expensive getter in cache - transparent to callers',
      '📊 Add monitoring: wrap methods with timing/logging - callers are unaffected',
      '🛡️  The rule: if callers use the public interface, ANY internal change is safe - encapsulation enables this',
    ],
    tip: 'This freedom to change internals without breaking callers is sometimes called the "Liskov Substitution Principle applied internally" - from the outside, the object\'s behavior is unchanged, but the implementation improved. The key requirement is that callers MUST interact only through the public interface. If even one caller directly accesses account.#balance (even if they could), changing its type would break them. The moment you allow any direct field access, you\'ve lost the freedom to change the representation. This is why "start private, expose through getters" is not just a style preference - it\'s the strategy that protects your ability to evolve your code.',
  },
  {
    type: 'theory',
    title: 'Breaking Encapsulation - Anti-Patterns and Their Consequences 💥',
    text: 'Knowing how encapsulation is broken helps you recognize and avoid these patterns in your own code and code reviews.\n\nAnti-pattern 1 - Public fields with no getters/setters:\n  class Circle {\n      radius;  // public - anyone can write circle.radius = -5 (invalid!)\n      x = 0;\n      y = 0;\n  }\n  const c = new Circle();\n  c.radius = -99;  // invalid but unchecked - invariant violated silently\n  // Solution: use #radius with getter and validated setter\n\nAnti-pattern 2 - Returning references to private mutable data:\n  class Library {\n      #books = [{ title: "SICP" }, { title: "Clean Code" }];\n\n      getBooks() {\n          return this.#books;  // ❌ returns the ACTUAL array - caller can mutate!\n      }\n  }\n  const lib = new Library();\n  lib.getBooks().push({ title: "Hacker" });  // mutates Library\'s private data!\n  lib.getBooks().length;  // 3 - we\'ve corrupted the library\n\n  // Solution: return a copy:\n  getBooks() { return [...this.#books]; }           // shallow copy\n  // Or a frozen copy:\n  getBooks() { return Object.freeze([...this.#books]); }  // immutable view\n\nAnti-pattern 3 - "God getter" that exposes everything:\n  class Config {\n      #data = { apiKey: "secret", theme: "dark", debug: true };\n      getData() { return this.#data; }  // ❌ exposes the ENTIRE private object\n  }\n  // Caller can now modify any Config internals through the returned reference.\n  // Solution: expose specific fields individually, or return a frozen copy.\n\nAnti-pattern 4 - Constructor parameter stored AND exposed as-is:\n  class Router {\n      constructor(routes) {\n          this.routes = routes;  // ❌ public, and same reference - caller can mutate\n      }\n  }\n  const r = new Router(myRoutes);\n  myRoutes.push({ path: "/hack", handler: malicious });  // Router\'s routes corrupted!\n  // Solution: this.#routes = [...routes]; (defensive copy + private)\n\nAnti-pattern 5 - Exposing internal class instances directly:\n  class OrderProcessor {\n      #db = new Database();\n      getDatabase() { return this.#db; }  // ❌ caller now controls YOUR database!\n  }\n  // Caller can call db.dropAll() - processor\'s critical resource is exposed.\n  // Solution: expose OPERATIONS not the dependencies themselves.\n  async getOrderCount() { return this.#db.count("orders"); }  // expose behavior, not internals',
    bullets: [
      '🚫 Public mutable fields: circle.radius = -5 - no validation, invariants broken silently',
      '⚠️  Return reference: return this.#books - caller holds the SAME array, can corrupt private state',
      '🎁 Defensive return: return [...this.#books] - caller gets a copy; internal data safe',
      '🔗 Exposing dependencies: return this.#db - caller now controls YOUR critical resources',
    ],
    tip: 'The "returning a reference to private data" anti-pattern is subtle and extremely common. The problem: you defined #items as private to protect it, but then return this.#items from a getter - effectively making it public again. Any caller who receives the reference now has the same access as internal code. The fix is always to return a copy: [...this.#arr], { ...this.#obj }, or structuredClone(this.#data) for nested objects. For arrays of objects, if the objects themselves are mutable, you may need to deep-copy: this.#items.map(i => ({ ...i })). A useful heuristic: if the return type is an array or object, ask "what happens if the caller mutates this?" If the answer is "the object\'s state is corrupted," return a copy.',
  },
  {
    type: 'theory',
    title: 'TypeScript Access Modifiers - private, protected, readonly 🏷️',
    text: 'TypeScript adds access modifiers as first-class language features, providing compile-time enforcement that goes beyond JavaScript\'s runtime # enforcement. Understanding both systems makes you effective in TypeScript codebases and gives you clarity on what # in JavaScript is actually modeling.\n\nTypeScript access modifiers:\n  class BankAccount {\n      // TypeScript modifiers (compile-time checks):\n      private   balance: number;     // only inside BankAccount\n      protected owner:   string;     // inside BankAccount AND subclasses\n      readonly  id:      string;     // can be set in constructor, never changed again\n      public    currency: string;    // explicit public (same as no modifier)\n\n      constructor(id: string, owner: string, balance: number) {\n          this.id      = id;       // readonly: set in constructor - OK\n          this.owner   = owner;    // protected: set here - OK\n          this.balance = balance;  // private: set here - OK\n          this.currency = "USD";   // public: set here - OK\n      }\n\n      deposit(amount: number): void {\n          this.balance += amount;  // ✅ private but accessible inside class\n      }\n  }\n\n  class SavingsAccount extends BankAccount {\n      #interestRate: number;\n      constructor(id: string, owner: string, balance: number, rate: number) {\n          super(id, owner, balance);\n          this.#interestRate = rate;\n      }\n      applyInterest(): void {\n          // this.balance  ← ❌ TypeScript error: balance is private to BankAccount\n          // this.owner    ← ✅ TypeScript allows: owner is protected\n          this.deposit(this.balance * this.#interestRate);  // use deposit instead\n      }\n  }\n\n  const acct = new BankAccount("1", "Alice", 1000);\n  acct.balance;  // ❌ TypeScript compile error: Property \'balance\' is private\n  acct.owner;    // ❌ TypeScript compile error: Property \'owner\' is protected\n  acct.id = "2"; // ❌ TypeScript compile error: Cannot assign to \'id\' (readonly)\n\nTypeScript `private` vs JavaScript `#`:\n  // TypeScript private:\n  acct.balance;  // compile error - but at RUNTIME it\'s a plain JS property\n  acct["balance"]  // ✅ WORKS at runtime - TypeScript can be circumvented\n\n  // JavaScript #:\n  acct.#balance;     // SyntaxError at parse time - truly impossible\n  acct["#balance"];  // undefined - the string "#balance" is a different key\n\n  // Modern TypeScript supports # (private class fields) too:\n  class Modern {\n      #balance: number = 0;  // TypeScript + private class field - doubly enforced\n  }',
    bullets: [
      '🏷️  private: TypeScript compile-time check - still a plain JS property at runtime (circumventable)',
      '🛡️  protected: accessible inside class + all subclasses - for "intended for subclass use"',
      '🔒 readonly: settable in constructor only - immutable after that; TypeScript enforces at compile time',
      '⚡ # + TypeScript: use both together - compile-time TypeScript + runtime JavaScript enforcement',
    ],
    tip: 'The TypeScript private vs JavaScript # distinction matters in real codebases. TypeScript private is a compile-time annotation - at runtime, the property is a plain JavaScript property, accessible via bracket notation (obj["privateProp"]). If you serialize a TypeScript class instance to JSON and inspect it, "private" properties are visible. JavaScript # private fields, however, are invisible to JSON.stringify and truly inaccessible at runtime - there is no JavaScript code that can read them from outside the class. For security-critical data (passwords, tokens, keys), use JavaScript # not just TypeScript private. For developer-experience concerns (API clarity, IDE errors), TypeScript private is often sufficient.',
  },
  {
    type: 'theory',
    title: 'Design by Contract - Preconditions, Postconditions, and Invariants 📋',
    text: 'Design by Contract (DbC) is a formal approach to defining the responsibilities of software components through verifiable "contracts." Encapsulation is the mechanism that makes contracts enforceable.\n\nThe three elements of a contract:\n  class SortedList {\n      #items = [];  // always sorted in ascending order - CLASS INVARIANT\n\n      // PRECONDITION: what must be true when this method is called\n      // POSTCONDITION: what will be true when this method returns\n      insert(value) {\n          // PRECONDITION: value must be a number\n          if (typeof value !== "number") throw new TypeError("value must be a number");\n          // PRECONDITION: value must be finite\n          if (!isFinite(value)) throw new RangeError("value must be finite");\n\n          // Implementation:\n          const idx = this.#findInsertionIndex(value);\n          this.#items.splice(idx, 0, value);\n\n          // POSTCONDITION: list remains sorted (enforced by insertion logic)\n          // We can assert this in development:\n          console.assert(\n              this.#items.every((v, i) => i === 0 || v >= this.#items[i-1]),\n              "SortedList invariant violated: list not sorted after insert"\n          );\n      }\n      // CLASS INVARIANT: #items is always sorted - verified above\n      // If encapsulation is tight, the invariant CANNOT be broken externally.\n\n      #findInsertionIndex(value) {\n          let lo = 0, hi = this.#items.length;\n          while (lo < hi) {\n              const mid = (lo + hi) >> 1;\n              if (this.#items[mid] < value) lo = mid + 1;\n              else hi = mid;\n          }\n          return lo;\n      }\n\n      get(index) {\n          // PRECONDITION: valid index\n          if (!Number.isInteger(index) || index < 0 || index >= this.#items.length)\n              throw new RangeError(`Index ${index} out of bounds (size: ${this.#items.length})`);\n          // POSTCONDITION: returns the item at that index\n          return this.#items[index];\n          // No invariant to check - read-only operation\n      }\n\n      get size()   { return this.#items.length; }\n      get min()    { return this.#items[0]; }\n      get max()    { return this.#items[this.#items.length - 1]; }\n  }\n\nWhy encapsulation makes contracts trustworthy:\n  // If #items were public, ANY code could do:\n  list.#items.push(0);  // not sorted - invariant destroyed\n  // The contract is meaningless without enforcement.\n  // PRIVATE #items = only insert() can modify the list = invariant maintained.\n\nRuntime contract checking with Proxy:\n  // Advanced: Proxy can intercept ALL property access to enforce contracts:\n  function withContracts(obj) {\n      return new Proxy(obj, {\n          set(target, prop, value) {\n              if (!target.validate?.(prop, value)) throw new Error("Contract violated");\n              return Reflect.set(target, prop, value);\n          }\n      });\n  }',
    bullets: [
      '📋 Precondition: what must be true when method is called - validated at method entry (throw if violated)',
      '✅ Postcondition: what will be true when method returns - guaranteed by implementation',
      '📐 Invariant: always true about the object - established in constructor, maintained by every mutating method',
      '🔒 Encapsulation → contracts work: private fields prevent external invariant violations',
    ],
    tip: 'console.assert() in production code is contentious - it runs in all environments and can have performance impact. A better pattern for contract assertions is to only run them in development mode: if (process.env.NODE_ENV === "development") { console.assert(condition, "invariant violated"); }. Or use a dedicated assertion library that strips assertions in production builds. The goal is: in development, catch contract violations immediately with a clear message; in production, trust that the contracts were designed correctly and skip the assertion overhead. Some teams prefer to write unit tests that verify invariants hold after various operations - a more systematic approach to contract verification.',
  },
  {
    type: 'theory',
    title: 'Encapsulation at Scale - Layers, Packages, and Architecture 🏛️',
    text: 'Encapsulation is a fractal principle - it applies at every level of scale, from individual fields to entire system layers. Good software architecture uses encapsulation at every level.\n\nThree scales of encapsulation:\n\n  LEVEL 1 - FIELD (what we\'ve focused on):\n    class User { #email; #password; }  // email and password private to User\n\n  LEVEL 2 - MODULE (file-level):\n    // db.js exports only: connect, query, disconnect\n    // connection pool, raw SQL builders - private to the module\n\n  LEVEL 3 - PACKAGE / LAYER (system-level):\n    // A "User Service" package exposes:\n    //   createUser(), getUser(), updateUser(), deleteUser()\n    // It hides:\n    //   Which database is used\n    //   SQL queries\n    //   Caching strategy\n    //   Password hashing implementation\n\nLayered architecture - each layer encapsulates its concerns:\n  ┌─────────────────────────────────────┐\n  │  PRESENTATION LAYER (UI/API)        │\n  │  Knows: request/response shapes     │\n  │  Hidden from: business rules, DB    │\n  ├─────────────────────────────────────┤\n  │  SERVICE LAYER (Business Logic)     │\n  │  Knows: domain rules                │\n  │  Hidden from: HTTP, SQL, UI details │\n  ├─────────────────────────────────────┤\n  │  REPOSITORY LAYER (Data Access)     │\n  │  Knows: database queries            │\n  │  Hidden from: business rules, HTTP  │\n  ├─────────────────────────────────────┤\n  │  DATABASE                           │\n  └─────────────────────────────────────┘\n  Each layer encapsulates its implementation details.\n  Changing the database → only Repository layer changes.\n  Changing the UI → only Presentation layer changes.\n\nThe Dependency Rule (Clean Architecture):\n  // Each layer depends only on the layer below it:\n  // UI calls Service; Service calls Repository; Repository calls DB\n  // NEVER: DB knows about Service; Repository knows about UI\n  // This enforces "information hiding" at the architecture level.\n\nWhat breaks architectural encapsulation:\n  // API handler directly calls SQL:\n  app.get("/users", (req, res) => {\n      const users = db.query("SELECT * FROM users");  // ❌ bypasses service layer\n      res.json(users);\n  });\n  // Now the API layer knows about SQL - tight coupling at architectural level.',
    bullets: [
      '🔬 Field level: #field hides data from outside the class',
      '📁 Module level: non-exported symbols hidden from all importers',
      '🏗️  Package/layer level: UserService hides database, SQL, caching from callers',
      '🔄 Dependency rule: each layer hides implementation from the layer above - DB changes don\'t ripple up',
    ],
    tip: 'The most impactful architectural encapsulation decision you can make is defining the boundaries between layers and enforcing them. If your API handler directly calls SQL, changing the database requires updating API handlers - a change that should only affect the repository layer ripples to the entire application. A Repository interface (findById, save, delete) isolates all SQL into one layer. Changing from PostgreSQL to MongoDB means rewriting the Repository implementations - the Service layer and API layer are untouched because they depend on the Repository INTERFACE, not its implementation. This is encapsulation at the largest scale.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In a getter method, the __________ statement sends the computed value back to the caller. Without it, the getter would complete execution but the caller would receive undefined - even if the value was correctly computed inside the method body.',
    codeParts: ['class Circle {\n    #radius;\n    #colorHex;\n\n    constructor(radius, colorHex = "#000000") {\n        if (radius <= 0) throw new RangeError("radius must be positive");\n        this.#radius   = radius;\n        this.#colorHex = colorHex;\n    }\n\n    // Each getter uses __________ to send the value to the caller:\n    get radius()     { ', ' this.#radius; }\n    get diameter()   { ', ' this.#radius * 2; }\n    get area()       { ', ' Math.PI * this.#radius ** 2; }\n    get circumference() { ', ' 2 * Math.PI * this.#radius; }\n    get color()      { ', ' this.#colorHex; }\n\n    // Computed getters - still need __________:\n    get isLarge()    { ', ' this.#radius > 100; }\n    get description() {\n        ', ' `Circle(r=${this.#radius}, color=${this.#colorHex}, area=${this.area.toFixed(2)})`;\n    }\n\n    // Setter - does NOT return a value:\n    set radius(r) {\n        if (r <= 0) throw new RangeError("radius must be positive");\n        this.#radius = r;\n        // No return here - setters intentionally return nothing\n    }\n}\n\nconst c = new Circle(5, "#FF0000");\nconsole.log(c.area.toFixed(2));   // "78.54"\nconsole.log(c.description);       // "Circle(r=5, color=#FF0000, area=78.54)"'],
    answer: 'return',
    tiles: ['return', 'yield', 'output', 'send'],
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding - you\'ve mastered Encapsulation and Access Modifiers at full depth!\n\n✅ What is encapsulation - TWO ideas: bundling (data + methods in one class) and hiding (private internals, public interface); vending machine analogy - use it without knowing how it works\n✅ Information hiding - "need to know" principle; 4 benefits: simplicity (clean API), change freedom (refactor internals freely), correctness (validation can\'t be bypassed), reduced coupling (depend on behavior not representation)\n✅ Private class fields (#) - must declare at class body level; SyntaxError (not runtime error) when accessed outside; invisible to Object.keys, JSON.stringify, for...in, all reflection tools\n✅ Private methods (#) - same syntax; implementation helpers; smaller public API; free refactoring; callers test through public methods\n✅ set keyword - setter accessor; called on assignment (obj.prop = value); validates/normalizes before storing; side effects (logging, cache invalidation); read-only = getter without setter\n✅ Getters - pass-through, computed (always current), formatted (display-ready), boolean, lazy-cached (??= pattern); getter vs plain field: can\'t become stale\n✅ Setters - type validation, range validation, enum validation, coercion, normalization, side effects; all paths through controlled code\n✅ Minimal public interface - every public member is a forever promise; default private; expose only what external code genuinely needs; 3-5 public methods backed by private helpers = quality signal\n✅ Invariants - rules always true about the object; enforced because all mutation paths go through your methods; state machine transitions via validTransitions map\n✅ class keyword - the encapsulation unit in JavaScript; bundles #private fields + #private methods + public interface\n✅ Convention-based privacy (_) - social contract only; no enforcement; fully visible to all enumeration; still useful to signal "protected/internal"\n✅ Closure-based encapsulation - factory functions; truly inaccessible closure variables; no prototype sharing (per-instance function objects) - tradeoff vs class\n✅ Module-level encapsulation - non-exported symbols completely invisible; ideal for singletons; double encapsulation with class + non-export\n✅ Object.freeze/seal/defineProperty - structural encapsulation; freeze = all immutable (shallow); seal = no add/delete (values changeable); defineProperty = per-property flags\n✅ Object global - provides .freeze(), .seal(), .defineProperty(), .keys(), .values(), .entries(), .fromEntries() - encapsulation utility toolkit\n✅ Changeability - encapsulation enables fearless refactoring: change representation (float→cents), add caching, add monitoring - callers see no difference\n✅ Anti-patterns - public mutable fields; returning references to private data (return copy instead); god getters; exposing dependencies\n✅ TypeScript modifiers - private (compile-time, circumventable at runtime); protected (class + subclasses); readonly (constructor-settable only); # in TypeScript = compile + runtime enforcement\n✅ Design by Contract - preconditions (throw if violated at entry); postconditions (guaranteed by implementation); class invariants (always true, maintained by every mutating method)\n✅ return - sends computed value from getter to caller; setters never return a value\n✅ Architecture-level encapsulation - field → module → package/layer; Dependency Rule; Repository pattern hides SQL from business logic',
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

export default function OOPEncapsulationLessonPage() {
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
