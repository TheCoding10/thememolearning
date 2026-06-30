import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is Abstraction? - Hiding Complexity, Showing Essentials 📐',
    text: 'Abstraction is the fourth pillar of OOP. It means revealing WHAT something does while hiding HOW it does it. You interact with a simplified model of a complex system - only the essential details are exposed.\n\nAbstraction in everyday life:\n  🚗 DRIVING A CAR - You use: steering wheel, pedals, gear shift\n     Hidden from you: fuel injection timing, engine valve actuation, transmission gear ratios,\n     ABS sensor readings, differential torque distribution...\n     You don\'t need to understand any of that to drive.\n\n  📱 USING A SMARTPHONE - You tap icons\n     Hidden: CPU scheduling, memory paging, radio frequency modulation,\n     TCP/IP packet routing, GPU shader compilation...\n\n  🏧 USING AN ATM - You press buttons\n     Hidden: bank mainframe communication, encryption, database transactions,\n     currency denomination selection logic...\n\nThe two levels of abstraction in OOP:\n  1. DATA ABSTRACTION - hide how data is stored; expose a clean interface\n     class Temperature {\n         #celsius;   // HOW it\'s stored - hidden\n         get fahrenheit() { return this.#celsius * 9/5 + 32; }  // WHAT it does - shown\n         get kelvin()     { return this.#celsius + 273.15; }\n     }\n     // Caller doesn\'t know it\'s stored in Celsius - could switch to Kelvin storage tomorrow\n\n  2. PROCEDURAL ABSTRACTION - hide HOW something is computed; expose WHAT it produces\n     // Caller sees:\n     const sorted = mergeSort([5, 2, 8, 1, 9]);\n     // Hidden from caller: divide-and-conquer recursion, merge step, base case handling\n     // Caller only needs to know: "give it an array, get back a sorted array"\n\nThe abstraction equation:\n  WHAT  →  visible (public interface)\n  HOW   →  hidden (private implementation)\n\n  Well-named methods ARE the abstraction:\n    fetchUserProfile(id)   - WHAT: fetch a user by id  |  HOW: HTTP, JSON parse, cache check → hidden\n    calculateMonthlyPayment(loan) - WHAT: get payment  |  HOW: amortization formula → hidden\n    sendNotification(user, msg)  - WHAT: notify user   |  HOW: email? SMS? push? → hidden\n\nWhy abstraction matters:\n  • Cognitive load: you can reason about 7±2 items; abstraction groups complexity\n  • Changeability: change the HOW without breaking the WHAT\n  • Reusability: abstract interfaces can be implemented many ways for many contexts\n  • Teamwork: one team owns the implementation; others use the interface',
    bullets: [
      '📐 Core idea: expose WHAT (the interface) - hide HOW (the implementation)',
      '🧠 Cognitive load: abstraction lets you think about "sort this" not "implement merge sort"',
      '🔄 Changeability: swap implementation (merge→radix) without callers noticing',
      '👥 Teamwork: interface is the contract; teams can work independently on each side',
    ],
    tip: 'Abstraction is arguably the most fundamental of the four OOP pillars - the other three (encapsulation, inheritance, polymorphism) are all mechanisms for ACHIEVING abstraction. Encapsulation hides state behind methods (data abstraction). Inheritance lets you code to a parent type, abstracting over specific subtypes. Polymorphism lets you call shape.area() without knowing which shape (procedural abstraction). The "fourth pillar" framing can make abstraction seem like one thing among equals - but it\'s really the overarching GOAL that the other three serve. When you ask "is this good OOP code?", you\'re really asking "is this well abstracted?"',
  },
  {
    type: 'theory',
    title: 'Abstract Classes in JavaScript - Partial Blueprints 🏗️',
    text: 'An abstract class is a class that is INCOMPLETE BY DESIGN - it defines some behaviour and declares (but does not implement) other behaviour, which concrete subclasses must fill in. Abstract classes cannot be instantiated directly.\n\nSimulating abstract classes in JavaScript with new.target:\n  class AbstractShape {\n      #color;\n      #lineWidth;\n\n      constructor(color = "black", lineWidth = 1) {\n          // GUARD: prevent direct instantiation:\n          if (new.target === AbstractShape) {\n              throw new TypeError(\n                  `AbstractShape is abstract - use Circle, Rectangle, etc. instead`\n              );\n          }\n          this.#color     = color;\n          this.#lineWidth = lineWidth;\n      }\n\n      // CONCRETE methods - fully implemented, shared by all subclasses:\n      get color()     { return this.#color; }\n      get lineWidth() { return this.#lineWidth; }\n      setColor(c)     { this.#color = c; return this; }  // fluent\n\n      // ABSTRACT methods - declared but not implemented:\n      area()       { AbstractShape.#mustOverride(this, "area"); }\n      perimeter()  { AbstractShape.#mustOverride(this, "perimeter"); }\n      draw(ctx)    { AbstractShape.#mustOverride(this, "draw"); }\n      toString()   { AbstractShape.#mustOverride(this, "toString"); }\n\n      // CONCRETE method that USES abstract methods (Template Method Pattern):\n      describe() {\n          return `${this.constructor.name}(color=${this.#color}) ` +\n                 `area=${this.area().toFixed(2)}, perimeter=${this.perimeter().toFixed(2)}`;\n      }\n      drawWithStyle(ctx) {\n          ctx.save();\n          ctx.strokeStyle = this.#color;\n          ctx.lineWidth   = this.#lineWidth;\n          this.draw(ctx);   // ← abstract - subclass fills in\n          ctx.restore();\n      }\n\n      static #mustOverride(instance, method) {\n          throw new Error(`${instance.constructor.name} must implement ${method}()`);\n      }\n  }\n\n  // Concrete subclasses - MUST implement all abstract methods:\n  class Circle extends AbstractShape {\n      #radius;\n      constructor(radius, color, lineWidth) {\n          super(color, lineWidth);\n          if (radius <= 0) throw new RangeError("radius must be positive");\n          this.#radius = radius;\n      }\n      get radius() { return this.#radius; }\n      area()       { return Math.PI * this.#radius ** 2; }          // ✅ implemented\n      perimeter()  { return 2 * Math.PI * this.#radius; }           // ✅ implemented\n      draw(ctx)    { ctx.beginPath(); ctx.arc(0, 0, this.#radius, 0, 2 * Math.PI); ctx.stroke(); } // ✅\n      toString()   { return `Circle(r=${this.#radius})`; }          // ✅ implemented\n  }\n\n  // Usage:\n  new AbstractShape();  // ❌ TypeError: AbstractShape is abstract\n  const c = new Circle(5, "blue", 2);  // ✅ concrete class\n  c.describe();          // uses inherited concrete method → calls Circle\'s area()/perimeter()\n  c.drawWithStyle(ctx);  // inherited template → calls Circle\'s draw()\n  c instanceof AbstractShape;  // true - Circle IS-A AbstractShape',
    bullets: [
      '🚫 new.target guard: if (new.target === AbstractShape) throw - prevents direct instantiation',
      '💥 Abstract method pattern: throw Error with "must implement X()" message - fail fast with clear guidance',
      '🪝 Template Method: concrete describe() and drawWithStyle() call abstract draw() - subclass fills the gaps',
      '🏗️  Partial blueprint: AbstractShape handles color/lineWidth/describe; each subclass handles geometry',
    ],
    tip: 'The `new.target` check is elegant because it automatically handles the multi-level case. If GoldenRetriever extends Dog extends AbstractAnimal, and you call new GoldenRetriever(), new.target inside AbstractAnimal\'s constructor is GoldenRetriever - not AbstractAnimal - so the throw doesn\'t fire. This is exactly right: you want to prevent new AbstractAnimal() but allow new GoldenRetriever(). The static #mustOverride helper centralizes the error throwing, keeping each abstract method declaration clean (a single line) while still producing informative error messages that name both the class and the missing method.',
  },
  {
    type: 'theory',
    title: 'Interfaces - Defining Pure Contracts in TypeScript 📋',
    text: 'An interface is a PURE CONTRACT - it defines a set of methods and properties that a class must have, with zero implementation. Unlike abstract classes, interfaces carry no code - they are entirely about WHAT, with nothing about HOW.\n\nJavaScript has no interface keyword - but TypeScript adds it:\n  // TypeScript interface syntax (compiled away at runtime - zero JS output):\n  interface Drawable {\n      draw(ctx: CanvasRenderingContext2D): void;\n      hitTest(x: number, y: number): boolean;\n      get bounds(): { x: number; y: number; width: number; height: number };\n  }\n\n  interface Serializable {\n      serialize(): string;\n      static deserialize(data: string): Serializable;  // static method\n  }\n\n  interface Comparable<T> {\n      compareTo(other: T): number;  // negative=less, 0=equal, positive=greater\n      equals(other: T): boolean;\n  }\n\n  // A class can implement MULTIPLE interfaces (unlike single inheritance):\n  class Rectangle implements Drawable, Serializable, Comparable<Rectangle> {\n      constructor(public x: number, public y: number,\n                  public width: number, public height: number) {}\n\n      // Must implement ALL methods from ALL interfaces:\n      draw(ctx: CanvasRenderingContext2D) {\n          ctx.strokeRect(this.x, this.y, this.width, this.height);\n      }\n      hitTest(px: number, py: number) {\n          return px >= this.x && px <= this.x + this.width &&\n                 py >= this.y && py <= this.y + this.height;\n      }\n      get bounds() { return { x: this.x, y: this.y, width: this.width, height: this.height }; }\n      serialize() { return JSON.stringify({ x:this.x, y:this.y, w:this.width, h:this.height }); }\n      static deserialize(data: string) { const d=JSON.parse(data); return new Rectangle(d.x,d.y,d.w,d.h); }\n      compareTo(other: Rectangle) { return this.area() - other.area(); }\n      equals(other: Rectangle) { return this.x===other.x && this.y===other.y && this.width===other.width && this.height===other.height; }\n      private area() { return this.width * this.height; }\n  }\n\nAbstract class vs Interface - when to use each:\n  INTERFACE:\n    ✅ Pure contract - no implementation at all\n    ✅ A class can implement MANY interfaces\n    ✅ No constructor, no state\n    ✅ Use when you want to define a ROLE (Drawable, Serializable, Comparable)\n\n  ABSTRACT CLASS:\n    ✅ Partial implementation - some methods concrete, some abstract\n    ✅ Can have constructor, private state, concrete methods\n    ✅ A class can only extend ONE abstract class\n    ✅ Use when subclasses share COMMON STATE or COMMON BEHAVIOUR\n\n  RULE OF THUMB:\n    Abstract class → "here is the common foundation + some gaps to fill"\n    Interface       → "here is the contract - you decide everything about HOW"',
    bullets: [
      '📋 Interface: PURE contract - no code, no state; only method/property signatures',
      '🔗 Multiple interfaces: class Rectangle implements Drawable, Serializable, Comparable - one class, many roles',
      '🏗️  Abstract class: partial implementation + gaps; interface: no implementation, pure shape',
      '✅ Rule: interface for ROLES (Drawable, Runnable); abstract class for SHARED FOUNDATION (AbstractShape)',
    ],
    tip: 'The "interface for roles" principle is key. A Rectangle plays multiple ROLES in a system: it\'s Drawable (the renderer needs this), Serializable (the persistence layer needs this), and Comparable (sorting algorithms need this). Representing each role as a separate interface means each consumer only depends on the interface it actually uses - the renderer imports Drawable, the storage module imports Serializable. This is the Interface Segregation Principle (ISP) - clients should not be forced to depend on methods they don\'t use. Three small focused interfaces are better than one large "everything" interface.',
  },
  {
    type: 'theory',
    title: 'The Abstraction Principle - "Implement Once, Use Anywhere" 🔑',
    text: 'The Abstraction Principle (formulated by Benjamin Pierce) states: each significant piece of functionality should be implemented in ONE place and accessed through a well-defined interface. It is the DRY principle elevated to system design.\n\nViolating the Abstraction Principle - scattered logic:\n  // Validation logic for email scattered in THREE places:\n  // In registration form:\n  if (!email.match(/^[^@]+@[^@]+\\.[^@]+$/)) setError("Invalid email");\n\n  // In profile update handler:\n  if (!userEmail.match(/^[^@]+@[^@]+\\.[^@]+$/)) throw new Error("Invalid email");\n\n  // In API handler:\n  if (!req.body.email.match(/^[^@]+@[^@]+\\.[^@]+$/)) res.status(400).send("Bad email");\n\n  // Three copies of the same regex - if the rule changes, update three places (and miss some)\n\nApplying the Abstraction Principle - one place:\n  // validation.js - ONE authoritative implementation:\n  export class EmailValidator {\n      static #PATTERN = /^[^@]+@[^@]{2,}\\.[^@]{2,}$/;\n      static #MAX_LENGTH = 254;  // RFC 5321\n\n      static validate(email) {\n          if (typeof email !== "string") return { valid: false, reason: "must be a string" };\n          if (!email.trim())            return { valid: false, reason: "cannot be empty" };\n          if (email.length > EmailValidator.#MAX_LENGTH)\n              return { valid: false, reason: `max ${EmailValidator.#MAX_LENGTH} chars` };\n          if (!EmailValidator.#PATTERN.test(email))\n              return { valid: false, reason: "invalid format" };\n          return { valid: true };\n      }\n      static isValid(email) { return EmailValidator.validate(email).valid; }\n      static assertValid(email) {\n          const r = EmailValidator.validate(email);\n          if (!r.valid) throw new TypeError(`Invalid email "${email}": ${r.reason}`);\n      }\n  }\n\n  // Now every use site is just:\n  // Registration: if (!EmailValidator.isValid(email)) setError(...);\n  // Profile:      EmailValidator.assertValid(userEmail);\n  // API:          EmailValidator.assertValid(req.body.email);\n  // One rule change → fixed everywhere instantly.\n\nThe Abstraction Principle at different scales:\n  FUNCTION LEVEL:  extract repeated logic into a named function\n  CLASS LEVEL:     group related data + behaviour into a class\n  MODULE LEVEL:    group related classes into a module with a clear public API\n  SERVICE LEVEL:   group related modules into a service with a well-defined contract\n  SYSTEM LEVEL:    group related services behind an API gateway\n\nEvery level asks the same question:\n  "What should callers know?" → expose that\n  "What should callers not know?" → hide that',
    bullets: [
      '📐 Abstraction Principle: each piece of logic lives in ONE place - not scattered; DRY at system scale',
      '📍 Single source of truth: EmailValidator owns email rules - fix once, fixed everywhere',
      '🏛️  Fractal: function → class → module → service → system - same principle at every level',
      '❓ The question: "What should callers know? What should they NOT know?" - draws the abstraction boundary',
    ],
    tip: 'The Abstraction Principle and DRY (Don\'t Repeat Yourself) are deeply related but not identical. DRY says "don\'t copy code." The Abstraction Principle says "find the RIGHT abstraction boundary and put the logic there." It\'s possible to follow DRY (extract a helper function) but violate the Abstraction Principle (the helper is in the wrong place, or the wrong level of abstraction). The Abstraction Principle asks: what is the CONCEPT here? Give it a name, give it a home, make it the single authoritative implementation. EmailValidator is not just "the regex in one place" - it\'s "the concept of what makes an email valid" in one place.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In TypeScript, the __________ keyword defines a pure structural contract - a named set of method signatures and property types that a class must implement. It carries no code or state, compiles to nothing at runtime, and can be implemented by as many unrelated classes as needed.',
    codeParts: ['// TypeScript - the __________ keyword defines a pure abstraction:\n\n// Abstract contract for anything that can be serialized to/from JSON:\n', ' Serializable {\n    serialize(): string;                      // method signature - no body\n    toJSON(): Record<string, unknown>;        // must implement this too\n}\n\n// Abstract contract for database entities:\n', ' Entity {\n    readonly id: string;\n    readonly createdAt: Date;\n    readonly updatedAt: Date;\n    validate(): boolean;\n}\n\n// Abstract contract for UI components:\n', ' Component {\n    render(): HTMLElement;\n    mount(parent: HTMLElement): void;\n    unmount(): void;\n    update(props: Record<string, unknown>): void;\n}\n\n// A class can implement MULTIPLE interfaces:\nclass UserRecord implements Serializable, Entity {\n    readonly id: string;\n    readonly createdAt: Date;\n    readonly updatedAt: Date;\n    #name: string;\n    #email: string;\n\n    constructor(id: string, name: string, email: string) {\n        this.id        = id;\n        this.#name     = name;\n        this.#email    = email;\n        this.createdAt = new Date();\n        this.updatedAt = new Date();\n    }\n    // Must implement Serializable:\n    serialize()  { return JSON.stringify(this.toJSON()); }\n    toJSON()     { return { id: this.id, name: this.#name, email: this.#email }; }\n    // Must implement Entity:\n    validate()   { return !!this.#name && this.#email.includes("@"); }\n    // At runtime: no trace of "Serializable" or "Entity" - compiled away\n}'],
    answer: 'interface',
    tiles: ['interface', 'abstract', 'type', 'class'],
  },
  {
    type: 'theory',
    title: 'Functions as Abstraction - Procedural Abstraction in Depth 🔧',
    text: 'Before OOP, the primary abstraction mechanism was the function. Functions remain the most fundamental abstraction: they give a NAME to a computation and hide the HOW behind that name. OOP builds on top of this, not instead of it.\n\nThe function abstraction hierarchy:\n  // Level 1 - raw code (no abstraction):\n  const r = arr.reduce((s, x) => s + x, 0) / arr.length;  // cognitive load: parse in full\n\n  // Level 2 - named function (one abstraction step):\n  const average = arr => arr.reduce((s, x) => s + x, 0) / arr.length;\n  const r = average(arr);  // cognitive load: just "average of arr"\n\n  // Level 3 - domain-specific name (deeper abstraction):\n  const calculateMeanTemperature = readings => average(readings);\n  const meanTemp = calculateMeanTemperature(sensorReadings);  // reads like the domain\n\nHigher-order functions as abstraction - abstracting PATTERNS of computation:\n  // The retry pattern - extracted as a function:\n  async function withRetry(operation, { maxAttempts = 3, delayMs = 1000, backoff = 2 } = {}) {\n      let lastError;\n      for (let attempt = 1; attempt <= maxAttempts; attempt++) {\n          try {\n              return await operation();  // try the operation\n          } catch (err) {\n              lastError = err;\n              if (attempt < maxAttempts) {\n                  await new Promise(r => setTimeout(r, delayMs * backoff ** (attempt - 1)));\n              }\n          }\n      }\n      throw lastError;\n  }\n  // Caller sees: withRetry(() => fetch(url))   - retry pattern abstracted away\n\n  // The measure pattern - time any operation:\n  async function withTiming(name, operation) {\n      const start = performance.now();\n      try {\n          const result = await operation();\n          console.log(`${name}: ${(performance.now()-start).toFixed(1)}ms ✅`);\n          return result;\n      } catch (err) {\n          console.log(`${name}: ${(performance.now()-start).toFixed(1)}ms ❌`);\n          throw err;\n      }\n  }\n\n  // COMPOSING abstractions:\n  const users = await withTiming("fetchUsers",\n      () => withRetry(() => fetch("/api/users").then(r => r.json()), { maxAttempts: 3 })\n  );\n  // One line of high-level code, backed by retry + timing logic - all hidden\n\nFunction composition as abstraction:\n  // Each function is one abstraction unit:\n  const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);\n\n  const processUser = pipe(\n      user => ({ ...user, name: user.name.trim() }),   // normalize\n      user => ({ ...user, email: user.email.toLowerCase() }), // normalize\n      user => ({ ...user, score: computeScore(user) }),       // enrich\n      user => validateUser(user),                             // validate\n  );\n  // Pipeline: caller just does processUser(rawUser) - each step hidden\n\nClosure as abstraction - hiding state:\n  function createCounter(start = 0, step = 1) {\n      let count = start;  // private - closure captures it\n      return {\n          increment: () => { count += step; return count; },\n          decrement: () => { count -= step; return count; },\n          reset:     () => { count = start; },\n          get value()  { return count; },\n      };\n  }\n  // Caller: const c = createCounter(10, 2); c.increment(); - state management abstracted',
    bullets: [
      '🔧 Named function = abstraction: average(arr) instead of arr.reduce((s,x)=>s+x,0)/arr.length',
      '♻️  Higher-order functions: withRetry, withTiming - abstract PATTERNS of computation, not just data',
      '🔗 Function composition: pipe(...fns) - chain of abstractions; caller sees one-step processUser()',
      '🔒 Closure abstraction: createCounter hides state; callers only see increment/decrement/reset',
    ],
    tip: 'Higher-order functions (functions that take or return functions) are one of the most powerful abstraction tools in JavaScript. withRetry, withTiming, withCaching, withTransaction - these are all "cross-cutting concerns" that would otherwise be duplicated everywhere. By abstracting them as higher-order functions, you separate the WHAT (fetch user data) from the WHEN/HOW-SURROUNDED (with retries, with timing, with caching). This is the same principle as Aspect-Oriented Programming (AOP), which decorators (a stage 3 TC39 proposal) formalize. The key insight: the retry logic doesn\'t know it\'s retrying a fetch; it just retries any operation. That generality IS the abstraction.',
  },
  {
    type: 'theory',
    title: 'Designing Stable Public APIs - The Art of the Right Boundary 🎨',
    text: 'Abstraction is most valuable when the abstraction boundary is drawn at the RIGHT place. A well-chosen boundary hides everything that might change while exposing everything callers genuinely need. This is API design.\n\nWhat makes an abstraction boundary "right":\n  class UserRepository {\n      // The RIGHT public interface:\n      async findById(id)               { /* ... */ }\n      async findByEmail(email)         { /* ... */ }\n      async findAll({ page, limit, filter } = {}) { /* ... */ }\n      async save(user)                 { /* ... */ }\n      async delete(id)                 { /* ... */ }\n\n      // PRIVATE - implementation details:\n      #db;                                        // which database\n      #buildWhereClause(filter)         { /* ... */ }  // SQL-specific helper\n      #mapRowToUser(row)               { /* ... */ }  // DB-to-domain mapping\n      #buildSelectQuery(opts)          { /* ... */ }  // SQL builder\n      async #executeWithRetry(query)   { /* ... */ }  // retry logic\n  }\n  // Why this boundary is RIGHT:\n  // - The public methods describe WHAT the repository does in domain terms\n  // - The private methods describe HOW it queries the database\n  // - Switching from PostgreSQL to MongoDB? Rewrite the private methods → public API unchanged\n  // - Callers (Service layer) only know "findById" - zero SQL knowledge required\n\nThe wrong boundaries - leaking abstraction:\n  // BAD - too specific, leaks implementation:\n  class BadRepository {\n      async executeQuery(sql, params)  { /* ... */ }  // ❌ exposes SQL to callers\n      async getFromCache(key)          { /* ... */ }  // ❌ exposes cache internals\n      buildPreparedStatement(sql)      { /* ... */ }  // ❌ exposes DB driver details\n  }\n  // Callers now know: it uses SQL (so switching to MongoDB breaks them),\n  // it uses a cache with string keys (so changing cache strategy breaks them)\n\n  // BAD - too abstract, hides too much:\n  class OverAbstracted {\n      async execute(operation, params)  { /* ... */ }  // ❌ no semantic meaning\n  }\n  // What is an "operation"? What are "params"? No guidance - callers guess.\n\nThe Goldilocks abstraction - examples:\n  // Too LOW (leaks details):\n  cache.setIfNotExists(user.id, JSON.stringify(user), 3600);\n\n  // Too HIGH (hides too much):\n  cache.storeEntity(user);\n\n  // JUST RIGHT (captures the concept clearly):\n  cache.cacheUser(user, { ttl: 3600 });\n  // "Cache this user" - the WHAT is clear; the HOW (key construction, serialization) is hidden\n\nStability hierarchy - what should be stable:\n  MOST STABLE (change rarely):  interfaces, abstract classes, public method names\n  MODERATELY STABLE:            concrete class implementations, algorithms\n  LEAST STABLE (change often):  specific queries, configurations, third-party integrations\n  Rule: stable things should not depend on unstable things',
    bullets: [
      '🎨 Right boundary: public = domain language (findById, save); private = implementation (SQL, cache)',
      '🚫 Too specific: executeQuery(sql) - leaks SQL to callers; switching DB breaks everything',
      '🚫 Too abstract: execute(operation, params) - meaningless; callers have no guidance',
      '⚖️  Goldilocks: cacheUser(user) - names the concept clearly; hides key construction, TTL, serialization',
    ],
    tip: 'A useful test for whether your abstraction boundary is in the right place: describe what each public method does in ONE sentence of business language, without mentioning any technical details. "findById returns the user with this ID" - good. "executeQuery runs this SQL against the database" - bad (mentions SQL, a technical detail). If you can\'t describe a method in business terms without technical language, the method is probably at the wrong abstraction level - it\'s too low. Conversely, if you can\'t say what the method does at all without asking "but what does it mean?", it\'s too high.',
  },
  {
    type: 'theory',
    title: 'Layered Abstraction - Building Systems in Levels 🏛️',
    text: 'Real systems are built from layers of abstraction, each level hiding the complexity of the level below. This is how humans manage the enormous complexity of modern software.\n\nThe classical layered architecture:\n  ┌────────────────────────────────────────────────────┐\n  │  PRESENTATION LAYER (HTTP handlers, React components)\n  │  Knows: request/response, UI events\n  │  Does NOT know: SQL, business rules internals\n  ├────────────────────────────────────────────────────┤\n  │  APPLICATION / SERVICE LAYER (use cases, workflows)\n  │  Knows: business rules, domain objects\n  │  Does NOT know: HTTP, SQL, external APIs\n  ├────────────────────────────────────────────────────┤\n  │  DOMAIN LAYER (entities, value objects, domain events)\n  │  Knows: pure business logic\n  │  Does NOT know: databases, HTTP, frameworks\n  ├────────────────────────────────────────────────────┤\n  │  INFRASTRUCTURE LAYER (database, email, storage, cache)\n  │  Knows: SQL, SMTP, S3, Redis\n  │  Does NOT know: business rules\n  └────────────────────────────────────────────────────┘\n\nConcrete example - processing a payment:\n  // PRESENTATION (controller):\n  app.post("/checkout", async (req, res) => {\n      const result = await checkoutService.checkout(req.user.id, req.body.cart);\n      res.json(result);\n  });\n\n  // APPLICATION SERVICE (orchestrates the use case):\n  class CheckoutService {\n      async checkout(userId, cart) {\n          const user    = await this.#userRepo.findById(userId);\n          const order   = Order.create(user, cart);\n          const payment = await this.#paymentGateway.charge(order.total, user.paymentMethod);\n          await this.#orderRepo.save(order.complete(payment.id));\n          await this.#emailService.sendReceipt(user, order);\n          return order.toSummary();\n      }\n  }\n  // Service doesn\'t know if payment is Stripe or PayPal - abstracted behind gateway interface\n  // Service doesn\'t know if email is SendGrid or Mailchimp - abstracted behind emailService\n\n  // DOMAIN (pure business logic, no I/O):\n  class Order {\n      static create(user, cart) { /* validate cart, apply discounts, compute total */ }\n      complete(paymentId) { /* transition state, return completed order */ }\n      toSummary() { /* return plain data for the presentation layer */ }\n  }\n  // Order has zero imports from infrastructure - completely portable\n\n  // INFRASTRUCTURE (implementation details):\n  class StripePaymentGateway {\n      async charge(amount, paymentMethod) {\n          const result = await stripe.charges.create(/* Stripe-specific API call */);\n          return { id: result.id, status: result.status };\n      }\n  }',
    bullets: [
      '🏛️  Each layer: uses the layer below; exposes a clean interface upward; hides its own details',
      '📦 Domain layer: zero infrastructure - pure business logic; most stable; most testable',
      '🔌 Infrastructure layer: all the messy I/O - hidden from domain and service layers',
      '🔄 Swap: change from Stripe to PayPal? Replace StripePaymentGateway - zero changes to CheckoutService',
    ],
    tip: 'The "Domain layer has zero infrastructure imports" constraint is extremely powerful. When your Order class imports nothing from databases, HTTP, or external services, you can run it in a plain unit test with no mocking required - just new Order(). This makes the domain layer the most testable code in your system. When infrastructure code infiltrates the domain (e.g., Order calls db.save()), tests require database setup, become slow, and break on database changes. Enforcing layer boundaries with explicit import restrictions (tools like dependency-cruiser or eslint-plugin-import) maintains this property automatically.',
  },
  {
    type: 'theory',
    title: 'Leaky Abstractions - When the HOW Bleeds Through the WHAT ☔',
    text: 'Joel Spolsky\'s "Law of Leaky Abstractions" states: all non-trivial abstractions, to some degree, are leaky. Understanding WHEN and HOW abstractions leak helps you design more robust ones and handle failures in existing ones.\n\nWhat a leaky abstraction looks like:\n  // Abstraction: "sort this array"\n  arr.sort((a, b) => a - b);\n  // LEAKS: sort is NOT stable in older V8 - equal elements may reorder!\n  // (Fixed in V8 7.0/Node.js 11 - but you need to KNOW this)\n\n  // Abstraction: "fetch from this URL"\n  const data = await fetch(url).then(r => r.json());\n  // LEAKS: DNS resolution failure, SSL errors, 401/403/500 - caller must know HTTP exists!\n  // A true "fetch data" abstraction would handle these, but perfect abstraction is impossible\n\n  // Abstraction: "store this value in the cache"\n  cache.set("user:42", user);\n  // LEAKS: cache can MISS (key expired, evicted, server restart)\n  // Caller must know: cache.get might return null even after cache.set\n\nLeaks in ORM (Object-Relational Mapping):\n  // The abstraction:\n  const users = await User.findAll({ where: { active: true } });\n  // Intended to abstract away SQL. But:\n  // LEAK 1: N+1 query problem - loading users.posts triggers N separate queries\n  //   must use: User.findAll({ include: Post }) - SQL join behaviour bleeding through\n  // LEAK 2: transactions - must know about DB transaction semantics\n  //   User.findAll({ transaction: t }) - SQL implementation leaking\n  // LEAK 3: connection pool exhaustion - too many concurrent "simple" calls overload DB\n\nHandling leaks - defence strategies:\n  // 1. ACKNOWLEDGE the leak in documentation:\n  /**\n   * Finds a user by ID.\n   * Note: may throw NetworkError if the database is unreachable.\n   * Note: returns null if the user was recently deleted (cache lag up to 5s).\n   */\n  async findById(id) { ... }\n\n  // 2. ABSORB leaks in a lower layer:\n  class ResilientUserRepository {\n      async findById(id) {\n          try {\n              const cached = await this.#cache.get(`user:${id}`);\n              if (cached) return cached;\n              const user = await this.#db.query(`SELECT * FROM users WHERE id = $1`, [id]);\n              await this.#cache.set(`user:${id}`, user, 300);\n              return user;\n          } catch (err) {\n              // Absorb cache failure - fall through to DB:\n              if (err instanceof CacheError) return this.#db.query(`SELECT * FROM users WHERE id = $1`, [id]);\n              throw err;  // other errors propagate\n          }\n      }\n  }',
    bullets: [
      '☔ Law of Leaky Abstractions: all non-trivial abstractions leak some implementation detail',
      '🔴 Common leaks: sort stability, cache misses, N+1 queries, network failures, transaction semantics',
      '📝 Strategy 1: document known leaks - callers can plan for them rather than being surprised',
      '🛡️  Strategy 2: absorb leaks - ResilientRepository catches cache failure internally, caller never knows',
    ],
    tip: 'The N+1 query problem is one of the most famous and painful abstraction leaks in software engineering. An ORM like Sequelize or TypeORM creates the illusion that you\'re just accessing JavaScript objects: user.posts feels like reading a property. But under the hood, each access might fire a SQL query. If you have 100 users and access user.posts for each one, you fire 101 SQL queries (1 for users + 100 for posts) - hence "N+1." The fix requires knowing about SQL JOINs and telling the ORM to eager-load: User.findAll({ include: Post }). The abstraction broke down. Understanding WHY it broke (ORM can\'t know at object-definition time whether you\'ll need posts) makes you a better developer than just knowing the workaround.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword defines an asynchronous function - one that always returns a Promise and can use the await keyword inside it. It\'s a powerful abstraction over callback-based asynchronous code, letting you write sequential-looking code that executes asynchronously.',
    codeParts: ['// __________ functions are an abstraction over Promises and callbacks:\n\n// WITHOUT abstraction - raw callbacks (hard to read, prone to "callback hell"):\nfunction fetchUserRaw(id, callback) {\n    xhr.get(`/users/${id}`, function(err, userRes) {\n        if (err) return callback(err);\n        xhr.get(`/roles/${userRes.roleId}`, function(err, roleRes) {\n            if (err) return callback(err);\n            callback(null, { ...userRes, role: roleRes });\n        });\n    });\n}\n\n// WITH __________ abstraction - reads like synchronous code:\n', ' function fetchUser(id) {\n    const user = await fetch(`/users/${id}`).then(r => r.json());\n    const role = await fetch(`/roles/${user.roleId}`).then(r => r.json());\n    return { ...user, role };\n}\n\n// __________ abstracts the retry + timeout pattern:\n', ' function withTimeout(operation, ms) {\n    return Promise.race([\n        operation(),\n        new Promise((_, reject) => setTimeout(() => reject(new Error(`Timed out after ${ms}ms`)), ms))\n    ]);\n}\n\n// __________ as abstraction layer - wraps entire external API:\nclass UserService {\n    ', ' getProfile(userId) {\n        return withTimeout(() => fetchUser(userId), 5000);\n    }\n    ', ' updateProfile(userId, updates) {\n        const validated = this.#validate(updates);\n        return fetch(`/users/${userId}`, { method: "PATCH", body: JSON.stringify(validated) })\n            .then(r => { if (!r.ok) throw new Error(r.statusText); return r.json(); });\n    }\n    ', " createUser(data) {\n        const user = User.create(data);   // domain logic - no I/O\n        await this.#repo.save(user);      // persistence - I/O\n        await this.#mailer.sendWelcome(user);  // notification - I/O\n        return user;\n    }\n}\n// Callers just: const user = await service.getProfile(42);\n// All async complexity abstracted away"],
    answer: 'async',
    tiles: ['async', 'await', 'defer', 'promise'],
  },
  {
    type: 'theory',
    title: 'The Abstract Factory Pattern - Abstraction Over Object Creation 🏭',
    text: 'The Abstract Factory pattern uses abstraction to decouple object creation from object use. Instead of calling new ConcreteClass() directly, you call factory.create() - and the factory can return any compatible implementation.\n\nThe problem - tight coupling to concrete classes:\n  // Without abstract factory - UI code tied to specific OS:\n  class Application {\n      createUI() {\n          if (platform === "windows") {\n              this.button = new WindowsButton();\n              this.input  = new WindowsInput();\n              this.modal  = new WindowsModal();\n          } else if (platform === "mac") {\n              this.button = new MacButton();\n              this.input  = new MacInput();\n              this.modal  = new MacModal();\n          }\n          // Add Linux? → modify Application\n          // All platform checks scattered everywhere\n      }\n  }\n\nWith Abstract Factory - creation is abstracted:\n  // ABSTRACT interface (or abstract class):\n  class UIFactory {\n      createButton() { throw new Error("abstract"); }\n      createInput()  { throw new Error("abstract"); }\n      createModal()  { throw new Error("abstract"); }\n      createDialog(title, content) {\n          // Concrete method using abstract factory methods:\n          const modal  = this.createModal();   // ← abstract call\n          const okBtn  = this.createButton();  // ← abstract call\n          modal.setTitle(title);\n          modal.setContent(content);\n          modal.addButton(okBtn);\n          return modal;\n      }\n  }\n\n  // CONCRETE factories - one per "family":\n  class WindowsUIFactory extends UIFactory {\n      createButton() { return new WindowsButton(); }\n      createInput()  { return new WindowsInput(); }\n      createModal()  { return new WindowsModal(); }\n  }\n  class MacUIFactory extends UIFactory {\n      createButton() { return new MacButton(); }\n      createInput()  { return new MacInput(); }\n      createModal()  { return new MacModal(); }\n  }\n  class WebUIFactory extends UIFactory {\n      createButton() { return new HTMLButton(); }\n      createInput()  { return new HTMLInput(); }\n      createModal()  { return new HTMLModal(); }\n  }\n\n  // APPLICATION - completely decoupled from concrete classes:\n  class Application {\n      #factory;\n      constructor(factory) { this.#factory = factory; }  // inject factory\n      init() {\n          this.button = this.#factory.createButton();  // don\'t know or care which\n          this.input  = this.#factory.createInput();\n      }\n  }\n\n  // SWITCHING PLATFORMS:\n  const factory = platform === "mac" ? new MacUIFactory() : new WindowsUIFactory();\n  const app = new Application(factory);  // same Application code for all platforms!\n  // Add Linux? → new LinuxUIFactory() - Application unchanged.',
    bullets: [
      '🏭 Problem: new ConcreteClass() inside Application couples it to that class forever',
      '🔑 Solution: inject factory; call factory.createButton() - factory decides WHICH concrete class',
      '🔄 One point of change: switch from Windows to Mac = change factory at composition root - zero other changes',
      '🪝 Concrete in abstract: createDialog() uses abstract createModal()/createButton() - Template Method',
    ],
    tip: 'The Abstract Factory pattern is the Dependency Inversion Principle applied to object creation. Instead of Application depending on the concrete WindowsButton (a low-level detail), it depends on UIFactory (a high-level abstraction). The factory is injected at the "composition root" - the place where the application is wired together (often main() or the app startup). This is why the pattern is so useful for platform-specific code, test doubles (inject a MockUIFactory in tests), and theming systems. The key: Application knows NOTHING about concrete implementations - only the factory interface.',
  },
  {
    type: 'theory',
    title: 'The Facade Pattern - Simplifying Complex Subsystems 🪟',
    text: 'The Facade pattern creates a SIMPLE interface to a COMPLEX subsystem. It doesn\'t add new functionality - it provides a new, simpler entry point that combines multiple subsystem calls into single, meaningful operations.\n\nA complex video processing subsystem:\n  // Many classes with complex interactions:\n  class VideoDecoder {\n      decode(buffer)  { /* H.264/H.265/VP9 decoding */ }\n      setFormat(fmt)  { /* ... */ }\n  }\n  class AudioDecoder {\n      decode(buffer)  { /* AAC/MP3/Opus decoding */ }\n      setSampleRate(hz) { /* ... */ }\n  }\n  class VideoEncoder {\n      encode(frames, config) { /* ... */ }\n      setCodec(codec)        { /* ... */ }\n      setBitrate(kbps)       { /* ... */ }\n  }\n  class AudioEncoder {\n      encode(samples, config) { /* ... */ }\n      setChannels(n)          { /* ... */ }\n  }\n  class StreamMuxer {\n      addVideoStream(stream)  { /* ... */ }\n      addAudioStream(stream)  { /* ... */ }\n      mux(output)             { /* ... */ }\n  }\n  class MetadataWriter {\n      setTitle(t)    { /* ... */ }\n      setDuration(d) { /* ... */ }\n      write(file)    { /* ... */ }\n  }\n\n  // Without Facade - callers must understand the whole subsystem:\n  const vDec = new VideoDecoder();\n  vDec.setFormat("H.264");\n  const frames = vDec.decode(inputBuffer);\n  const aDec = new AudioDecoder();\n  aDec.setSampleRate(44100);\n  const samples = aDec.decode(inputBuffer);\n  const vEnc = new VideoEncoder();\n  vEnc.setCodec("H.265"); vEnc.setBitrate(2000);\n  const vStream = vEnc.encode(frames, {});\n  // ... 10 more lines ...\n\n  // WITH Facade - callers see one simple method:\n  class VideoConverter {\n      #vDecoder = new VideoDecoder();\n      #aDecoder = new AudioDecoder();\n      #vEncoder = new VideoEncoder();\n      #aEncoder = new AudioEncoder();\n      #muxer    = new StreamMuxer();\n      #meta     = new MetadataWriter();\n\n      async convertToH265(inputPath, outputPath, { bitrate = 2000, audioChannels = 2 } = {}) {\n          const input   = await readFile(inputPath);\n          this.#vDecoder.setFormat("H.264");\n          const frames  = this.#vDecoder.decode(input);\n          this.#aDecoder.setSampleRate(44100);\n          const samples = this.#aDecoder.decode(input);\n          this.#vEncoder.setCodec("H.265");\n          this.#vEncoder.setBitrate(bitrate);\n          const vStream = this.#vEncoder.encode(frames, {});\n          this.#aEncoder.setChannels(audioChannels);\n          const aStream = this.#aEncoder.encode(samples, {});\n          this.#muxer.addVideoStream(vStream);\n          this.#muxer.addAudioStream(aStream);\n          const output  = await this.#muxer.mux();\n          await writeFile(outputPath, output);\n      }\n  }\n  // Caller: await converter.convertToH265("input.mp4", "output.mp4");\n  // All 6 subsystem classes - completely hidden.',
    bullets: [
      '🪟 Facade: ONE simple entry point to a COMPLEX subsystem - doesn\'t add capability, adds simplicity',
      '📦 Subsystem hidden: VideoDecoder/AudioDecoder/Muxer all private - callers see convertToH265()',
      '🎛️  Configuration distilled: bitrate and audioChannels - the two params callers actually care about',
      '🔗 Not replacement: Facade wraps the subsystem; experts can still use subsystem classes directly',
    ],
    tip: 'The Facade pattern is one of the most practically useful design patterns because it directly addresses cognitive load. The video subsystem might be deeply capable (supporting 20 codecs, custom demuxers, streaming output) - but 90% of callers just want to "convert this video." The Facade serves the 90% case simply while not preventing the 10% from accessing the full subsystem when needed. This is the Pareto principle applied to API design: 20% of the interface covers 80% of the use cases. Build that 20% first as the Facade, and make the rest accessible but not in the way.',
  },
  {
    type: 'theory',
    title: 'Interface Segregation Principle - Small, Focused Abstractions 🔬',
    text: 'The Interface Segregation Principle (ISP - the "I" in SOLID) states: clients should not be forced to depend on methods they don\'t use. It is a direct corollary of abstraction: create focused, role-specific interfaces rather than one "God interface."\n\nViolating ISP - the fat interface:\n  // BAD - one interface that covers everything:\n  class Animal {\n      breathe()    {} // all animals\n      eat()        {} // all animals\n      sleep()      {} // all animals\n      fly()        {} // ❌ only flying animals\n      swim()       {} // ❌ only aquatic animals\n      run()        {} // ❌ only terrestrial animals\n      layEggs()    {} // ❌ only oviparous animals\n      hibernate()  {} // ❌ only hibernating animals\n      echolocate() {} // ❌ only bats and cetaceans\n  }\n  class Ostrich extends Animal {\n      fly() { throw new Error("Can\'t fly"); }   // ❌ forced to implement what it can\'t do\n      swim() { throw new Error("Can\'t swim"); } // ❌ same\n  }\n\nApplying ISP - segregated interfaces:\n  // CORE interface - applies to all animals:\n  class Animal {\n      breathe()  {}\n      eat()      {}\n      sleep()    {}\n  }\n\n  // ROLE MIXINS - only applied to animals that have the capability:\n  const Flyable     = Base => class extends Base { fly()       { return "flying"; } };\n  const Swimmable   = Base => class extends Base { swim()      { return "swimming"; } };\n  const Runnable    = Base => class extends Base { run()       { return "running"; } };\n  const Oviparous   = Base => class extends Base { layEggs()   { return "laying eggs"; } };\n  const Hibernating = Base => class extends Base { hibernate() { return "hibernating"; } };\n\n  // Compose ONLY the capabilities each animal actually has:\n  class Duck     extends Swimmable(Flyable(Runnable(Animal))) { }\n  class Ostrich  extends Runnable(Animal)                    { }  // NO fly/swim\n  class Salmon   extends Swimmable(Animal)                   { }  // NO fly/run\n  class Bat      extends Flyable(Animal) {\n      echolocate() { return "click..."; }  // unique to bats\n  }\n\n  // Each consumer depends only on what it uses:\n  function makeItFly(flyable) {   // only needs: { fly() }\n      return flyable.fly();\n  }\n  function makeItSwim(swimmable) { // only needs: { swim() }\n      return swimmable.swim();\n  }\n  makeItFly(new Duck());   // ✅\n  makeItFly(new Ostrich()); // ❌ TypeError - Ostrich doesn\'t have fly() - correct!\n\nISP in TypeScript - explicit interface segregation:\n  interface Flyable     { fly(): string; }\n  interface Swimmable   { swim(): string; }\n  class Duck implements Flyable, Swimmable {\n      fly()  { return "flying"; }\n      swim() { return "swimming"; }\n  }',
    bullets: [
      '🔬 ISP: clients depend ONLY on what they use - no "fat interfaces" forcing empty or throwing implementations',
      '🚫 Fat interface: Ostrich inherits fly() - must throw or no-op - Liskov violation + unnecessary dependency',
      '🧩 Mixin solution: compose only the capabilities each class actually has - Duck gets Flyable + Swimmable',
      '📦 Consumer benefit: makeItFly only imports Flyable - not coupled to swim, layEggs, hibernate',
    ],
    tip: 'ISP and the Single Responsibility Principle (SRP) work together at the interface level. SRP says a class should have one reason to change. ISP says an interface should have one reason to be implemented. A "fat" Animal interface that includes fly(), swim(), echolocate(), and hibernate() changes for completely unrelated reasons - changing bat navigation doesn\'t affect dog running. Splitting into Flyable, Swimmable, Runnable means: changing the Flyable interface only affects flyers; changing Swimmable only affects swimmers. The interface boundary becomes the stability boundary.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'A __________ block wraps code that might fail, creating an abstraction over error handling. Together with catch and finally, it lets you write the "happy path" clearly and handle failure separately - abstracting away the branching logic that would otherwise clutter every operation.',
    codeParts: ['// __________ blocks abstract error handling from happy-path logic:\n\n// WITHOUT abstraction - error checks interleaved with logic:\nfunction parseConfigRaw(text) {\n    if (!text) return null;\n    let parsed;\n    try {\n        parsed = JSON.parse(text);\n    } catch (e) {\n        return null;\n    }\n    if (!parsed.version) return null;\n    if (parsed.version < 2) return null;\n    return parsed;\n}\n\n// WITH __________ abstraction - wrap the error handling pattern:\nfunction safeExecute(fn, fallback = null) {\n    ', ' {\n        return fn();            // happy path - clean and uncluttered\n    } catch (err) {\n        return fallback;        // error path - one place\n    }\n}\nfunction parseConfig(text) {\n    return safeExecute(() => {\n        const parsed = JSON.parse(text);\n        if (!parsed.version || parsed.version < 2)\n            throw new Error("Invalid config version");\n        return parsed;\n    });\n}\n\n// __________ / catch / finally as resource management abstraction:\nasync function withTransaction(db, operation) {\n    const txn = await db.beginTransaction();\n    ', ' {\n        const result = await operation(txn);   // caller\'s logic\n        await txn.commit();\n        return result;\n    } catch (err) {\n        await txn.rollback();  // automatic rollback on any error\n        throw err;             // re-throw so caller knows it failed\n    } finally {\n        txn.release();         // always release connection - even if commit/rollback throws\n    }\n}\n\n// Caller just writes the happy path - transaction management abstracted:\nawait withTransaction(db, async txn => {\n    await txn.query("INSERT INTO orders VALUES ($1)", [orderId]);\n    await txn.query("UPDATE inventory SET stock = stock - 1 WHERE id = $2", [itemId]);\n    // No BEGIN/COMMIT/ROLLBACK visible here - abstracted into withTransaction\n});'],
    answer: 'try',
    tiles: ['try', 'catch', 'do', 'run'],
  },
  {
    type: 'theory',
    title: 'Dependency Inversion Principle - Depend on Abstractions 🔼',
    text: 'The Dependency Inversion Principle (DIP - the "D" in SOLID) is the culmination of abstraction in architecture. It states: high-level modules should not depend on low-level modules. Both should depend on abstractions. This inverts the typical dependency direction.\n\nThe typical (wrong) dependency direction:\n  // HIGH-LEVEL module (business logic) depends on LOW-LEVEL module (database):\n  class OrderService {\n      #db = new MySQLDatabase();  // ❌ direct dependency on concrete class\n\n      async createOrder(items) {\n          const order = Order.create(items);\n          await this.#db.query("INSERT INTO orders ...", order);\n          return order;\n      }\n  }\n  // OrderService → MySQLDatabase (high → low)\n  // Switching to PostgreSQL: must modify OrderService\n  // Testing OrderService: must have a real MySQL database\n\nThe inverted (correct) dependency direction:\n  // Define an ABSTRACTION (interface) at the HIGH level:\n  class OrderRepository {  // ← this is the abstraction\n      async save(order) { throw new Error("abstract"); }\n      async findById(id) { throw new Error("abstract"); }\n  }\n\n  // HIGH-LEVEL module depends on ABSTRACTION (not concrete implementation):\n  class OrderService {\n      #repo;  // ← depends on OrderRepository abstraction, NOT MySQLOrderRepository\n      constructor(repo) { this.#repo = repo; }  // ← injected\n\n      async createOrder(items) {\n          const order = Order.create(items);\n          await this.#repo.save(order);  // calls abstraction\n          return order;\n      }\n  }\n\n  // LOW-LEVEL modules depend on the ABSTRACTION too:\n  class MySQLOrderRepository extends OrderRepository {\n      async save(order)     { /* MySQL-specific SQL */ }\n      async findById(id)    { /* MySQL-specific SQL */ }\n  }\n  class PostgresOrderRepository extends OrderRepository {\n      async save(order)     { /* Postgres-specific SQL */ }\n      async findById(id)    { /* Postgres-specific SQL */ }\n  }\n  class InMemoryOrderRepository extends OrderRepository {\n      #orders = new Map();\n      async save(order)     { this.#orders.set(order.id, order); }\n      async findById(id)    { return this.#orders.get(id); }\n  }\n\n  // WIRING at composition root:\n  const repo    = new MySQLOrderRepository(db);\n  const service = new OrderService(repo);  // inject concrete into abstract slot\n\n  // TESTING - inject in-memory implementation:\n  const testRepo    = new InMemoryOrderRepository();\n  const testService = new OrderService(testRepo);  // no database needed!\n\nDependency directions:\n  WITHOUT DIP:  OrderService → MySQLDatabase  (high depends on low)\n  WITH DIP:     OrderService → OrderRepository ← MySQLDatabase\n                               ↑ abstraction - both depend on IT, not on each other',
    bullets: [
      '🔼 DIP: high-level should NOT depend on low-level - both depend on an abstraction in the middle',
      '🔌 Inject: constructor(repo) receives the dependency - doesn\'t create it with new',
      '🧪 Testing benefit: inject InMemoryOrderRepository in tests - no database, instant, deterministic',
      '🔄 Swap: change from MySQL to Postgres → replace repository class; OrderService unchanged',
    ],
    tip: 'Dependency Injection (DI) is the TECHNIQUE; Dependency Inversion Principle is the WHY. DIP tells you that OrderService should depend on an abstraction (OrderRepository), not on a concrete class (MySQLDatabase). DI tells you HOW to wire it up: pass the concrete implementation into the constructor. The combination - define an abstraction, inject a concrete implementation - is the foundation of modular, testable software. Frameworks like NestJS and Angular have DI containers that automate this wiring. In plain JavaScript, you do it manually with constructor injection. The benefit is the same: change the infrastructure implementation without touching business logic.',
  },
  {
    type: 'theory',
    title: 'Iterator as Abstraction - Hiding Traversal Behind a Protocol 🔄',
    text: 'The Iterator pattern is abstraction applied to collection traversal. Instead of callers knowing whether a collection is an array, linked list, tree, or database cursor, they interact with a uniform iterator interface - next() returns {value, done}.\n\nThe Iterator protocol in JavaScript:\n  // Any object with a [Symbol.iterator]() method is iterable:\n  // Any object returned from that with a next() method is an iterator.\n\n  // CONCRETE EXAMPLE - a Tree that presents itself as iterable:\n  class BinaryTree {\n      #root = null;\n\n      insert(value) {\n          this.#root = this.#insertNode(this.#root, value);\n          return this;\n      }\n\n      // ABSTRACTION: callers iterate with for...of - DON\'T know it\'s a tree:\n      [Symbol.iterator]() {\n          const values = [];\n          this.#inorder(this.#root, values);  // collect in-order traversal\n          let i = 0;\n          return {\n              next() {\n                  return i < values.length\n                      ? { value: values[i++], done: false }\n                      : { value: undefined, done: true };\n              }\n          };\n      }\n      // Generator version (cleaner):\n      *[Symbol.iterator]() {\n          yield* this.#inorderGen(this.#root);\n      }\n\n      #insertNode(node, value) {\n          if (!node) return { value, left: null, right: null };\n          if (value < node.value) node.left  = this.#insertNode(node.left, value);\n          else                   node.right = this.#insertNode(node.right, value);\n          return node;\n      }\n      *#inorderGen(node) {\n          if (!node) return;\n          yield* this.#inorderGen(node.left);\n          yield node.value;\n          yield* this.#inorderGen(node.right);\n      }\n  }\n\n  const tree = new BinaryTree();\n  tree.insert(5).insert(3).insert(7).insert(1).insert(4);\n\n  // CALLER - no idea this is a tree, not an array:\n  for (const value of tree)      { console.log(value); }   // 1,3,4,5,7 - sorted!\n  const arr = [...tree];                                    // [1,3,4,5,7]\n  const [first, second] = tree;                            // destructuring works\n  Array.from(tree, x => x * 2);                            // [2,6,8,10,14]\n\n  // SAME for-of works on Array, Set, Map, Generator, BinaryTree, PaginatedAPI...\n  // The Iterator protocol is the ABSTRACTION - it equalizes all traversable things',
    bullets: [
      '🔄 Iterator abstraction: for...of works on Array, Set, Map, Generator, BinaryTree - same syntax',
      '🌳 Hidden traversal: BinaryTree hides the in-order algorithm; caller just iterates values in order',
      '🔌 Protocol: [Symbol.iterator]() returns {next()} - implement once, all iteration tools work',
      '✨ Generator: function*(){yield*...} - cleanest way to implement iterators (handles done automatically)',
    ],
    tip: 'The Iterator protocol is a perfect example of abstraction enabling generic algorithms. The array methods map, filter, reduce work on Arrays because they know about array indexing. Array.from and the spread operator work on ANYTHING with Symbol.iterator. Once you implement the iterator protocol on your BinaryTree, you get spread (...tree), destructuring ([a, b] = tree), for...of, Array.from(), and even the set constructor (new Set(tree)) for free. One method - dozens of capabilities unlocked. This is the multiplier effect of abstraction: define the interface once, benefit from all existing code that knows that interface.',
  },
  {
    type: 'theory',
    title: 'Promise and async/await - Abstraction Over Time ⏳',
    text: 'Promises and async/await are abstraction over ASYNCHRONOUS TIME - they let you write code that reads sequentially even though it executes non-sequentially. This is one of the most impactful abstractions in modern JavaScript.\n\nThe evolution of async abstraction:\n  // LEVEL 0 - raw callbacks (the 1990s approach):\n  readFile(path, function(err, data) {\n      if (err) handleError(err);\n      else parseJSON(data, function(err, json) {\n          if (err) handleError(err);\n          else fetchUser(json.userId, function(err, user) {\n              if (err) handleError(err);\n              else updateUI(user);\n          });\n      });\n  });\n  // Pyramid of doom - hard to read, error handling repeated everywhere\n\n  // LEVEL 1 - Promises:\n  readFile(path)\n      .then(data => parseJSON(data))\n      .then(json => fetchUser(json.userId))\n      .then(user => updateUI(user))\n      .catch(err => handleError(err));\n  // Better: linear, one error handler. But .then chains still feel awkward\n\n  // LEVEL 2 - async/await (abstraction over Promises):\n  async function loadUser(path) {\n      const data = await readFile(path);\n      const json = await parseJSON(data);\n      const user = await fetchUser(json.userId);\n      updateUI(user);\n  }\n  // Reads EXACTLY like synchronous code. Time is abstracted away.\n\nBuilding abstractions on top of async:\n  // Pattern: run N operations in parallel, wait for ALL:\n  const [users, products, orders] = await Promise.all([\n      userService.getAll(),\n      productService.getAll(),\n      orderService.getAll(),\n  ]);\n  // "Get all three concurrently" - one line, maximum parallelism\n\n  // Pattern: race - first one wins:\n  const data = await Promise.race([\n      fetch(primaryServer),\n      fetch(backupServer),    // whichever responds first\n  ]);\n\n  // Pattern: settle all - don\'t fail on partial failure:\n  const results = await Promise.allSettled([\n      riskyOperation1(),\n      riskyOperation2(),\n      riskyOperation3(),\n  ]);\n  const succeeded = results.filter(r => r.status === "fulfilled").map(r => r.value);\n  const failed    = results.filter(r => r.status === "rejected").map(r => r.reason);\n\nAsync generators - abstraction over async streams:\n  async function* streamFromServer(url) {\n      const reader = (await fetch(url)).body.getReader();\n      let chunk;\n      while (!(chunk = await reader.read()).done) {\n          yield chunk.value;  // each chunk as it arrives\n      }\n  }\n  for await (const chunk of streamFromServer("/api/stream")) {\n      processChunk(chunk);  // sequential reading - async complexity abstracted\n  }',
    bullets: [
      '⏳ Promise abstraction: linearizes callback pyramids - .then().then().catch() vs nested callbacks',
      '✨ async/await: abstraction over Promises - reads like sync code; time fully abstracted away',
      '⚡ Promise.all: run N operations in parallel - one line; wait for all to settle',
      '🌊 Async generators: yield from an async stream - sequential reading of data that arrives over time',
    ],
    tip: 'async/await is one of the clearest examples of a "pure abstraction" - it changes the SYNTAX (how code looks) without changing the SEMANTICS (what it does). Under the hood, async/await desugars to Promises and .then() chains, which themselves are abstractions over callbacks. The abstraction layers stack: callbacks → Promises → async/await. Each layer makes async code easier to read and reason about. The fact that each layer is built on the previous one (not replacing it) shows how abstraction enables progressive refinement - you can drop down to Promises when you need fine-grained control (Promise.race), and stay at async/await for linear happy paths.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword defines a named, reusable unit of behaviour - the most fundamental abstraction mechanism in programming. It encapsulates a computation behind a name, hides the implementation, and can be called from anywhere with the same interface.',
    codeParts: ['// __________ - the foundational abstraction unit:\n\n// Named computation - hide HOW, expose WHAT:\n', ' mergeSort(arr) {\n    if (arr.length <= 1) return arr;\n    const mid   = Math.floor(arr.length / 2);\n    const left  = mergeSort(arr.slice(0, mid));   // recursive - callers don\'t need to know\n    const right = mergeSort(arr.slice(mid));\n    return merge(left, right);\n}\n', ' merge(left, right) {\n    const result = [];\n    let l = 0, r = 0;\n    while (l < left.length && r < right.length)\n        result.push(left[l] <= right[r] ? left[l++] : right[r++]);\n    return [...result, ...left.slice(l), ...right.slice(r)];\n}\n// Caller: mergeSort([5,2,8,1]) - zero knowledge of divide-and-conquer required\n\n// Higher-order __________ - abstraction over patterns:\n', ' memoize(fn) {\n    const cache = new Map();\n    return ', ' (...args) {\n        const key = JSON.stringify(args);\n        if (!cache.has(key)) cache.set(key, fn(...args));\n        return cache.get(key);\n    };\n}\nconst expensiveCalc = memoize(', ' (n) { return n <= 1 ? n : expensiveCalc(n-1) + expensiveCalc(n-2); });\n\n// __________ as first-class abstraction - pass as argument:\nconst operations = {\n    add:      ', ' (a, b) => a + b,\n    subtract: ', ' (a, b) => a - b,\n    multiply: ', ' (a, b) => a * b,\n};\n', ' calculate(op, a, b) {\n    if (!(op in operations)) throw new Error(`Unknown op: ${op}`);\n    return operations[op](a, b);  // polymorphism through __________ references\n}\ncalculate("add", 5, 3);       // 8\ncalculate("multiply", 4, 7);  // 28'],
    answer: 'function',
    tiles: ['function', 'method', 'lambda', 'closure'],
  },
  {
    type: 'theory',
    title: 'Abstract Data Types - Abstraction Over Data Structure Behaviour 📊',
    text: 'An Abstract Data Type (ADT) defines a data structure by its BEHAVIOUR - the operations it supports and their guarantees - not by its implementation. Stack, Queue, Set, Map are all ADTs: you know what they do without knowing how they do it.\n\nStack ADT - defined by behaviour:\n  // The SPECIFICATION (the abstraction):\n  // Stack<T> supports:\n  //   push(item: T): void   - add item to top\n  //   pop(): T              - remove and return top item\n  //   peek(): T             - return top item without removing\n  //   isEmpty(): boolean    - true if stack has no items\n  //   size: number          - number of items\n  // Invariant: pop() returns items in LIFO order (last in, first out)\n\n  // IMPLEMENTATION 1 - backed by array:\n  class ArrayStack {\n      #items = [];\n      push(item)  { this.#items.push(item); }\n      pop()       { if (this.isEmpty()) throw new Error("Stack underflow"); return this.#items.pop(); }\n      peek()      { if (this.isEmpty()) throw new Error("Stack is empty"); return this.#items[this.#items.length-1]; }\n      isEmpty()   { return this.#items.length === 0; }\n      get size()  { return this.#items.length; }\n  }\n\n  // IMPLEMENTATION 2 - backed by linked list:\n  class LinkedStack {\n      #head = null;\n      #size = 0;\n      push(item)  { this.#head = { value: item, next: this.#head }; this.#size++; }\n      pop()       { if (!this.#head) throw new Error("Stack underflow"); const v=this.#head.value; this.#head=this.#head.next; this.#size--; return v; }\n      peek()      { if (!this.#head) throw new Error("Stack is empty"); return this.#head.value; }\n      isEmpty()   { return this.#head === null; }\n      get size()  { return this.#size; }\n  }\n\n  // CALLERS - completely oblivious to which implementation is used:\n  function reverseArray(arr) {\n      const stack = new ArrayStack();  // or LinkedStack - callers don\'t care\n      arr.forEach(item => stack.push(item));\n      const result = [];\n      while (!stack.isEmpty()) result.push(stack.pop());\n      return result;\n  }\n  // reverseArray([1,2,3,4]) → [4,3,2,1]\n  // works identically with ArrayStack or LinkedStack\n\nADT guarantees vs implementation details:\n  GUARANTEE (ADT):    pop() returns last item pushed (LIFO)\n  IMPLEMENTATION:     whether array.pop() or linked list head removal - irrelevant to caller\n\n  GUARANTEE (ADT):    Set has() is O(1) amortized\n  IMPLEMENTATION:     whether hash table, balanced BST - hidden\n\n  GUARANTEE (ADT):    Queue dequeue() returns oldest item (FIFO)\n  IMPLEMENTATION:     circular buffer, two-stack trick, doubly-linked list - all valid',
    bullets: [
      '📊 ADT: defined by OPERATIONS and GUARANTEES - not by implementation structure',
      '🔄 Two stacks (ArrayStack, LinkedStack): same interface, different internals - callers see no difference',
      '⚡ Algorithm correctness: reverseArray uses LIFO guarantee - which implementation satisfies it is irrelevant',
      '🔒 The ADT contract: push/pop/peek/isEmpty/size - these are the abstraction; array vs list is detail',
    ],
    tip: 'Abstract Data Types predate OOP - they were the subject of formal computer science research in the 1970s. The key insight was that what matters about a data structure is NOT how it stores data, but what operations it supports and what those operations guarantee. This insight is why we say "use a Set" (guarantees: O(1) membership test, no duplicates) rather than "use an array with indexOf" (same conceptual goal, very different performance). The ADT abstracts performance characteristics AND interface. OOP gives us the mechanism (classes, interfaces) to implement ADTs, but the concept is more fundamental: it\'s about defining contracts on behavior.',
  },
  {
    type: 'theory',
    title: 'Abstraction in the Wild - Recognizing It Everywhere 🌍',
    text: 'Once you understand abstraction, you\'ll see it everywhere in the tools and APIs you use daily. Recognizing these examples deepens your ability to design your own abstractions.\n\nAbstractions you use every day:\n  1. ARRAY METHODS - abstraction over iteration patterns:\n     arr.map(fn)    - "transform each element" (hides loop + new array creation)\n     arr.filter(fn) - "keep elements matching condition" (hides loop + push logic)\n     arr.reduce(fn) - "accumulate into one value" (hides loop + accumulator)\n     // You never write for loops for these operations anymore\n\n  2. FETCH API - abstraction over HTTP:\n     const data = await fetch(url).then(r => r.json());\n     // Hidden: TCP connection, HTTP/2 multiplexing, TLS handshake, header parsing,\n     //         chunked transfer encoding, gzip decompression, character encoding\n\n  3. REACT JSX - abstraction over DOM manipulation:\n     const ui = <Button onClick={handleClick} disabled={loading}>Submit</Button>;\n     // Hidden: createElement calls, virtual DOM diffing, fiber reconciliation,\n     //         event delegation, batch updates, DOM patching\n\n  4. CSS FLEXBOX - abstraction over layout math:\n     display: flex; justify-content: space-between; align-items: center;\n     // Hidden: box model calculations, block formatting contexts, reflow triggers\n\n  5. LOCALSTORAGE - abstraction over persistence:\n     localStorage.setItem("key", value);\n     // Hidden: file system access, serialization, OS buffers, journaling\n\nAbstractions in your codebase - a checklist:\n  ✅ Service classes: UserService, OrderService - abstract use cases\n  ✅ Repository classes: UserRepository - abstract data access\n  ✅ Gateway classes: PaymentGateway, EmailGateway - abstract external services\n  ✅ Factory classes/functions: createUser(), UIFactory - abstract object creation\n  ✅ Named utility functions: formatCurrency(), validateEmail() - abstract common computations\n  ✅ Custom hooks (React): useAuth(), useCart() - abstract stateful UI logic\n  ✅ Middleware: withRetry(), withTiming(), withLogging() - abstract cross-cutting concerns\n\nSigns you need more abstraction:\n  🔴 You see the SAME logic in multiple places → extract and name it\n  🔴 A function has a misleading or overly technical name → rename to the concept\n  🔴 Changing one technology forces changes in many files → add an abstraction layer\n  🔴 A function is hard to test because it has too many dependencies → inject abstractions\n  🔴 Reading code requires knowing implementation details to understand intent → add a layer',
    bullets: [
      '🗺️  Map/filter/reduce: language-level abstraction - hide loop patterns behind named operations',
      '🌐 Fetch API: HTTP-level abstraction - hide TCP, TLS, HTTP/2, encoding behind one call',
      '⚛️  JSX: framework-level abstraction - hide DOM diffing, reconciliation, event delegation',
      '🔴 Code smell: same logic in multiple files → extract; tech name in business layer → abstract',
    ],
    tip: 'The "reading code requires knowing implementation details" smell is one of the most important signals that abstraction is missing. If a new team member needs to understand how PostgreSQL transactions work to understand your order creation flow, your abstraction boundary is wrong. The order creation code should read like business language: "create order, charge payment, send receipt" - not like infrastructure language: "BEGIN TRANSACTION; INSERT INTO orders; UPDATE inventory; COMMIT; call sendgrid API." The withTransaction abstraction and the EmailService abstraction both exist to ensure that the business layer reads like business, not like infrastructure.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Phenomenal - you\'ve mastered Abstraction and Abstract Classes & Interfaces at full depth!\n\n✅ What is abstraction - WHAT vs HOW; data abstraction (hide storage) + procedural abstraction (hide computation); cognitive load reduction; changeability; teamwork enabler; the overarching goal that encapsulation/inheritance/polymorphism serve\n✅ Abstract classes in JS - new.target === AbstractShape → throw; abstract methods throw Error("must implement X()"); Template Method pattern: concrete describe()/drawWithStyle() call abstract draw() - subclass fills in; partial blueprint: parent handles shared state, child handles specifics\n✅ Interfaces in TypeScript - pure contract: method signatures only; zero runtime output; class implements Multiple, Interfaces, At, Once; interface for ROLES; abstract class for SHARED FOUNDATION\n✅ Abstraction Principle - each piece of logic lives in ONE place; EmailValidator owns email rules; DRY at system scale; fractal: function → class → module → service → system; same question at every level\n✅ interface - TypeScript keyword; pure structural contract; compiles away; class implements Serializable, Entity simultaneously; zero runtime trace\n✅ Functions as abstraction - named function = one abstraction step; withRetry/withTiming = higher-order abstraction over patterns; pipe(...fns) = composed abstraction pipeline; closure = state management abstraction\n✅ Designing stable APIs - public=domain language; private=implementation; too specific leaks SQL; too abstract gives no guidance; Goldilocks: cacheUser(user) names concept, hides key construction; stable things should not depend on unstable things\n✅ Layered abstraction - Presentation → Service → Domain → Infrastructure; domain has zero infrastructure imports → most testable; swap Stripe for PayPal → replace StripeGateway, CheckoutService unchanged\n✅ Leaky abstractions - Spolsky\'s Law: all non-trivial abstractions leak; sort stability, cache misses, N+1 queries; acknowledge leaks in docs; absorb leaks in lower layers (ResilientRepository catches cache failure)\n✅ async - async function returns Promise; reads like synchronous sequential code; withRetry/withTimeout as higher-order abstractions; async abstraction layer over external APIs\n✅ Abstract Factory - inject factory instead of calling new ConcreteClass(); factory.createButton() - factory decides which class; one change at composition root switches entire platform; Template Method within factory\n✅ Facade Pattern - one simple interface to complex subsystem; convertToH265() hides VideoDecoder/AudioEncoder/StreamMuxer; serves the 90% case; subsystem still accessible for 10%\n✅ Interface Segregation Principle - clients depend only on what they use; Ostrich should NOT inherit fly(); mixin composition: Duck extends Swimmable(Flyable(Animal)); TypeScript implements multiple interfaces\n✅ try - wraps happy path code; safeExecute() abstracts error handling; withTransaction() abstracts BEGIN/COMMIT/ROLLBACK; finally always releases resources\n✅ Dependency Inversion Principle - high-level (OrderService) depends on abstraction (OrderRepository), not concrete (MySQLDatabase); inject via constructor; InMemoryOrderRepository for tests; dependency direction: both depend on abstraction in the middle\n✅ Iterator as abstraction - Symbol.iterator makes BinaryTree iterable; for...of/spread/destructuring work on ANY iterable; generator function* simplifies implementation; one protocol unlocks all iteration tools\n✅ Promise/async - evolution: callbacks → Promises → async/await; each level abstracts the previous; Promise.all (parallel), Promise.race (first wins), Promise.allSettled (partial failure ok); async generators for streams\n✅ function - foundational abstraction unit; mergeSort hides divide-and-conquer; memoize() = higher-order abstraction; first-class: stored in object, passed as argument; compose abstractions via reference\n✅ Abstract Data Types - defined by operations and guarantees, not implementation; ArrayStack and LinkedStack satisfy same Stack ADT; callers use LIFO guarantee - implementation hidden; ADT predates OOP\n✅ Abstraction in the wild - map/filter/reduce; fetch API; JSX; CSS flexbox; localStorage; Service/Repository/Gateway/Factory/Middleware classes are all abstraction patterns; code smells that signal missing abstraction',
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

export default function OOPAbstractionLessonPage() {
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
