import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is Inheritance? - The "is-a" Relationship 🧬',
    text: 'Inheritance is a mechanism that lets one class (a subclass / child class) acquire the properties and behaviours of another class (a superclass / parent class). It models the "is-a" relationship in the real world.\n\nThe core idea:\n  A Dog IS-A Animal - it has everything animals have (name, age, breathe(), eat()) PLUS its own extras (breed, bark())\n  A SavingsAccount IS-A BankAccount - it has everything accounts have (balance, owner, deposit(), withdraw()) PLUS its own extras (interestRate, applyInterest())\n\nWithout inheritance:\n  // Duplicating ALL of Animal in Dog:\n  class Animal {\n      name; age;\n      breathe()  { console.log(`${this.name} breathes`); }\n      eat(food)  { console.log(`${this.name} eats ${food}`); }\n      sleep()    { console.log(`${this.name} sleeps`); }\n      toString() { return `Animal(${this.name}, age ${this.age})`; }\n  }\n  class Dog {\n      name; age; breed;                        // ← duplicated\n      breathe()  { console.log(`${this.name} breathes`); }  // ← duplicated\n      eat(food)  { console.log(`${this.name} eats ${food}`); }  // ← duplicated\n      sleep()    { console.log(`${this.name} sleeps`); }     // ← duplicated\n      bark()     { console.log(`${this.name} barks!`); }     // only new thing\n  }\n  // 4 of 5 members are duplicated - a maintenance nightmare\n\nWith inheritance:\n  class Dog extends Animal {\n      breed;\n      constructor(name, age, breed) {\n          super(name, age);   // reuse Animal\'s constructor\n          this.breed = breed;\n      }\n      bark() { console.log(`${this.name} barks!`); }\n      // breathe, eat, sleep, toString - INHERITED from Animal, no repetition\n  }\n  const rex = new Dog("Rex", 3, "Labrador");\n  rex.breathe();    // "Rex breathes" - inherited\n  rex.bark();       // "Rex barks!" - Dog\'s own\n  rex.toString();   // "Animal(Rex, age 3)" - inherited',
    bullets: [
      '🧬 "is-a" relationship: Dog is-a Animal - subclass gets all parent members automatically',
      '♻️  Code reuse: define once in parent, available in ALL subclasses - change once, fixes everywhere',
      '🏗️  Specialization: subclass adds own properties/methods on top of the parent foundation',
      '🌳 Hierarchy: Animal → Dog, Cat, Bird; Vehicle → Car, Truck; BankAccount → Checking, Savings',
    ],
    tip: 'The "is-a" test is the key decision tool for inheritance. Ask: "Is a Dog an Animal?" Yes → inheritance is appropriate. "Is a Car a Motor?" No, a Car HAS-A motor (composition) → don\'t use inheritance. Misapplying inheritance where composition is correct is one of the most common OOP design mistakes. The rule: use inheritance when the subclass IS genuinely a more-specific version of the parent. Use composition when the class merely USES or CONTAINS another class. A Stack is NOT an Array (even though it uses one internally) - Stack.push()/pop() have different semantics from Array.push()/pop(), so Stack should contain an Array, not extend it.',
  },
  {
    type: 'theory',
    title: 'The extends Keyword - Declaring a Subclass 🔗',
    text: 'The `extends` keyword is how you declare that one class inherits from another. It wires up the prototype chain and makes all the parent\'s public and protected members available in the child.\n\nextends syntax and what it does:\n  class Animal {\n      #name;\n      #age;\n\n      constructor(name, age) {\n          if (!name) throw new TypeError("name required");\n          if (age < 0) throw new RangeError("age cannot be negative");\n          this.#name = name;\n          this.#age  = age;\n      }\n\n      get name() { return this.#name; }\n      get age()  { return this.#age; }\n\n      breathe()  { return `${this.#name} inhales and exhales`; }\n      eat(food)  { return `${this.#name} eats ${food}`; }\n      sleep(hours) { return `${this.#name} sleeps ${hours}h`; }\n      toString() { return `${this.constructor.name}(${this.#name}, age ${this.#age})`; }\n  }\n\n  // extends Animal - Dog inherits everything Animal has:\n  class Dog extends Animal {\n      #breed;\n      #tricks = [];\n\n      constructor(name, age, breed) {\n          super(name, age);     // ← MUST call super first\n          this.#breed = breed;\n      }\n\n      get breed() { return this.#breed; }\n\n      bark()               { return `${this.name} says: Woof!`; }\n      learn(trick)         { this.#tricks.push(trick); }\n      perform()            { return this.#tricks.map(t => `${this.name} performs: ${t}`); }\n      toString()           { return `Dog(${this.name}, ${this.#breed})`; }  // override\n  }\n\n  // Cat also extends Animal:\n  class Cat extends Animal {\n      #indoor;\n      constructor(name, age, indoor = true) {\n          super(name, age);\n          this.#indoor = indoor;\n      }\n      meow()   { return `${this.name} says: Meow!`; }\n      purr()   { return `${this.name} purrs contentedly`; }\n      get indoor() { return this.#indoor; }\n  }\n\n  const rex   = new Dog("Rex",   3, "Labrador");\n  const kitty = new Cat("Kitty", 2);\n\n  rex.breathe();    // ✅ "Rex inhales and exhales" - inherited from Animal\n  rex.eat("kibble"); // ✅ "Rex eats kibble" - inherited\n  rex.bark();        // ✅ "Rex says: Woof!" - Dog\'s own\n  rex.meow();        // ❌ TypeError - meow is Cat\'s, not inherited\n  kitty.breathe();   // ✅ "Kitty inhales and exhales" - inherited\n  kitty.bark();      // ❌ TypeError - bark is Dog\'s, not inherited',
    bullets: [
      '`class Dog extends Animal` - Dog inherits all of Animal\'s public/protected members',
      '🚫 Private # fields are NOT inherited: Animal\'s #name is accessible in Animal methods only',
      '🔀 Sibling classes (Dog, Cat) both inherit from Animal but do NOT share each other\'s methods',
      '📐 The child class adds its own constructor, fields, and methods on top of the inherited base',
    ],
    tip: 'Private fields (#) and inheritance have an important interaction: Animal\'s #name is NOT accessible in Dog\'s code, even though Dog extends Animal. The field physically lives on the instance (rex.#name), but the # syntax only works inside the class body where it was declared (Animal). This is different from TypeScript\'s private, which subclasses CAN access (it\'s only a compile-time check). In JavaScript, if you need a field to be readable by subclasses but private to external code, use a getter in the parent (get name() { return this.#name; }) or use the _ convention (#name → _name when subclass access is needed). Private class fields with # mean "private to this class definition", not "private to this inheritance hierarchy".',
  },
  {
    type: 'theory',
    title: 'super() in Constructors - Initializing the Parent First 🌱',
    text: 'When a subclass has a constructor, it MUST call super() before accessing `this`. This requirement enforces a fundamental rule: the parent must be fully initialized before the child adds its own data.\n\nWhy super() is required:\n  class Vehicle {\n      #make;\n      #model;\n      #year;\n      #mileage = 0;\n\n      constructor(make, model, year) {\n          if (year < 1886 || year > new Date().getFullYear() + 2)\n              throw new RangeError(`Invalid year: ${year}`);\n          this.#make    = make;\n          this.#model   = model;\n          this.#year    = year;\n      }\n      get make()    { return this.#make; }\n      get model()   { return this.#model; }\n      get year()    { return this.#year; }\n      get mileage() { return this.#mileage; }\n\n      drive(miles) {\n          if (miles <= 0) throw new RangeError("miles must be positive");\n          this.#mileage += miles;\n          return this;\n      }\n      describe() { return `${this.#year} ${this.#make} ${this.#model}`; }\n  }\n\n  class ElectricCar extends Vehicle {\n      #batteryCapacity;  // kWh\n      #charge = 100;      // percent\n\n      constructor(make, model, year, batteryKwh) {\n          // 1. MUST call super() FIRST - before ANY reference to this:\n          super(make, model, year);  // initializes Vehicle\'s #make, #model, #year\n\n          // 2. NOW we can use this:\n          if (batteryKwh <= 0) throw new RangeError("battery must be positive");\n          this.#batteryCapacity = batteryKwh;\n      }\n\n      get charge()   { return this.#charge; }\n      get range()    { return Math.round(this.#batteryCapacity * (this.#charge / 100) * 4); }  // km approx\n\n      chargeBattery(toPercent) {\n          if (toPercent < 0 || toPercent > 100) throw new RangeError("0–100 only");\n          this.#charge = toPercent;\n          return this;\n      }\n      describe() {\n          return `${super.describe()} EV | Battery: ${this.#batteryCapacity}kWh | Range: ${this.range}km`;\n      }\n  }\n\n  class GasCar extends Vehicle {\n      #engineCC;\n      #fuel = 50;  // litres\n\n      constructor(make, model, year, engineCC) {\n          super(make, model, year);  // MUST come first\n          this.#engineCC = engineCC;\n      }\n      refuel(litres)  { this.#fuel = Math.min(50, this.#fuel + litres); }\n      get fuelLevel() { return this.#fuel; }\n  }\n\nWhat happens without super():\n  class BadCar extends Vehicle {\n      #color;\n      constructor(make, model, year, color) {\n          this.#color = color;  // ❌ ReferenceError: Must call super before accessing \'this\'\n          super(make, model, year);\n      }\n  }',
    bullets: [
      '⚡ super() MUST be called before any `this` access in a subclass constructor - ReferenceError otherwise',
      '📦 super(args) passes arguments to the PARENT constructor - parent initializes its own private fields',
      '🔗 After super() returns, the parent is fully initialized and `this` is ready for child use',
      '🚫 If a subclass has NO constructor, JavaScript automatically calls super(...args) implicitly',
    ],
    tip: 'The rule "call super() before this" is enforced by the JavaScript engine at runtime, not just a style convention. This design ensures that when parent constructor code runs, the `this` object is in a known, valid initial state. Think of it like building a house: you must build the foundation (parent) before the walls (child). If the parent constructor throws, the child constructor never reaches its own initialization - the object is abandoned entirely. A practical tip: when designing constructor argument lists, put parent-required arguments first, then child-specific ones: constructor(make, model, year, /* parent args */ batteryKwh /* child arg */). This makes the super(make, model, year) call at the top natural to read.',
  },
  {
    type: 'theory',
    title: 'super in Methods - Calling Parent Behaviour 📞',
    text: 'Beyond constructors, `super` can be used inside any method to call the parent class\'s version of an overridden method. This lets you EXTEND parent behaviour rather than replace it entirely.\n\nsuper.method() - augmenting vs replacing:\n  class Shape {\n      #color;\n      #lineWidth;\n\n      constructor(color = "black", lineWidth = 1) {\n          this.#color     = color;\n          this.#lineWidth = lineWidth;\n      }\n      get color()     { return this.#color; }\n      get lineWidth() { return this.#lineWidth; }\n\n      draw(ctx) {\n          ctx.strokeStyle = this.#color;\n          ctx.lineWidth   = this.#lineWidth;\n      }\n      describe() {\n          return `Shape(color=${this.#color}, lineWidth=${this.#lineWidth})`;\n      }\n      area()      { return 0; }          // subclasses should override\n      perimeter() { return 0; }          // subclasses should override\n  }\n\n  class Rectangle extends Shape {\n      #width;\n      #height;\n\n      constructor(width, height, color, lineWidth) {\n          super(color, lineWidth);  // parent constructor\n          this.#width  = width;\n          this.#height = height;\n      }\n\n      get width()  { return this.#width; }\n      get height() { return this.#height; }\n      area()       { return this.#width * this.#height; }\n      perimeter()  { return 2 * (this.#width + this.#height); }\n\n      // AUGMENTING - call super first, THEN add Rectangle-specific drawing:\n      draw(ctx) {\n          super.draw(ctx);  // ← sets strokeStyle and lineWidth (reuse parent logic)\n          ctx.strokeRect(0, 0, this.#width, this.#height);  // then add own logic\n      }\n\n      // AUGMENTING describe() - extend the string:\n      describe() {\n          return `Rectangle(${this.#width}×${this.#height}) extends ${super.describe()}`;\n          //                                                            ↑ parent\'s describe()\n      }\n  }\n\n  class Circle extends Shape {\n      #radius;\n      constructor(radius, color, lineWidth) {\n          super(color, lineWidth);\n          this.#radius = radius;\n      }\n      area()      { return Math.PI * this.#radius ** 2; }\n      perimeter() { return 2 * Math.PI * this.#radius; }  // circumference\n      draw(ctx) {\n          super.draw(ctx);             // parent handles color/lineWidth\n          ctx.beginPath();\n          ctx.arc(0, 0, this.#radius, 0, 2 * Math.PI);\n          ctx.stroke();\n      }\n  }\n\n  // super in a method refers to the PARENT CLASS\'s prototype:\n  const r = new Rectangle(100, 50, "blue", 2);\n  r.describe();\n  // "Rectangle(100×50) extends Shape(color=blue, lineWidth=2)"\n\nsuper in static methods:\n  class Animal {\n      static create(name) { return new this(name); }  // `this` is the class itself\n      static describe()   { return "I am Animal"; }\n  }\n  class Dog extends Animal {\n      static describe() { return super.describe() + " → Dog"; }  // augments static\n  }\n  Dog.describe();  // "I am Animal → Dog"',
    bullets: [
      '📞 super.method() calls the PARENT\'s version of that method - useful for augmenting, not just replacing',
      '🔺 Common pattern: super.draw(ctx) + own drawing code - parent handles shared setup, child adds specifics',
      '📝 super.describe() in child → extend the parent\'s string output with child-specific details',
      '📌 super in static methods: calls the PARENT class\'s static method (same syntax, works the same)',
    ],
    tip: 'The choice between using super.method() or not in an override reveals your intent. If you call super.method() first (before your own logic), you\'re saying "do what the parent does, then I\'ll add more." If you call super.method() last, you\'re saying "do my setup first, then let the parent finish." If you DON\'T call super.method() at all, you\'re saying "I\'m completely replacing the parent\'s behaviour." All three are valid - the key is being intentional. For draw() methods, calling super first (to set up colors/line widths) is natural. For toString()/describe(), calling super and appending its result is natural. For area() - which must be completely re-calculated per shape - you never call super.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Every JavaScript object has an internal link to its parent (a [[Prototype]] link). Object.getPrototype__________(instance) reads that link - it returns the prototype object that the instance inherits from, which equals ParentClass.__________.',
    codeParts: ['class Animal {\n    constructor(name) { this.name = name; }\n    breathe() { return `${this.name} breathes`; }\n}\nclass Dog extends Animal {\n    constructor(name, breed) {\n        super(name);\n        this.breed = breed;\n    }\n    bark() { return `${this.name} barks!`; }\n}\n\nconst rex = new Dog("Rex", "Labrador");\n\n// Reading the prototype chain with Object.get', 'Of():\nconst dogProto = Object.get', 'Of(rex);\nconsole.log(dogProto === Dog.', ');        // true - rex inherits from Dog.prototype\n\nconst animalProto = Object.get', 'Of(dogProto);\nconsole.log(animalProto === Animal.', '); // true - Dog.prototype inherits from Animal.prototype\n\nconst objectProto = Object.get', 'Of(animalProto);\nconsole.log(objectProto === Object.', '); // true - Animal.prototype inherits from Object.prototype\n\nconst chainEnd = Object.get', 'Of(objectProto);\nconsole.log(chainEnd);                     // null - end of the chain\n\n// The full chain: rex → Dog.prototype → Animal.prototype → Object.prototype → null\n// Each link is readable via Object.get', 'Of()\n// instanceof checks this chain: rex instanceof Animal → true'],
    answer: 'prototype',
    tiles: ['prototype', 'parent', 'base', 'origin'],
  },
  {
    type: 'theory',
    title: 'Method Overriding - Customizing Inherited Behaviour ✍️',
    text: 'Method overriding is when a subclass defines a method with the SAME NAME as one in the parent class. The child\'s version takes precedence for instances of the child class.\n\nHow overriding works:\n  class Employee {\n      #name;\n      #baseSalary;\n      #department;\n\n      constructor(name, baseSalary, department) {\n          this.#name       = name;\n          this.#baseSalary = baseSalary;\n          this.#department = department;\n      }\n\n      get name()       { return this.#name; }\n      get department() { return this.#department; }\n\n      // Base implementation - will be overridden:\n      calculatePay() {\n          return this.#baseSalary;  // simple: just the base salary\n      }\n      describe() {\n          return `${this.#name} (${this.#department}): $${this.calculatePay().toLocaleString()}`;\n      }\n  }\n\n  class SalesPerson extends Employee {\n      #commissionRate;\n      #sales;\n\n      constructor(name, baseSalary, sales, commissionRate) {\n          super(name, baseSalary, "Sales");\n          this.#commissionRate = commissionRate;\n          this.#sales          = sales;\n      }\n\n      // OVERRIDE calculatePay - different logic:\n      calculatePay() {\n          const base       = super.calculatePay();  // reuse parent\'s base\n          const commission = this.#sales * this.#commissionRate;\n          return base + commission;  // adds commission on top\n      }\n      // describe() is INHERITED - and it calls THIS.calculatePay()!\n      // So describe() on a SalesPerson calls SalesPerson\'s calculatePay.\n      // This is DYNAMIC DISPATCH - the method called depends on the actual type.\n  }\n\n  class Manager extends Employee {\n      #bonus;\n      #directReports;\n\n      constructor(name, baseSalary, department, bonus, directReports) {\n          super(name, baseSalary, department);\n          this.#bonus         = bonus;\n          this.#directReports = directReports;\n      }\n\n      // OVERRIDE with completely different logic (no super call):\n      calculatePay() {\n          return super.calculatePay() + this.#bonus;\n      }\n      // OVERRIDE describe() to add direct reports:\n      describe() {\n          return super.describe() + ` | Manages ${this.#directReports} people`;\n      }\n  }\n\n  const e = new Employee("Alice",    50000, "Engineering");\n  const s = new SalesPerson("Bob",   40000, 200000, 0.05);\n  const m = new Manager("Carol",    80000, "Engineering", 20000, 8);\n\n  e.calculatePay();  // 50000\n  s.calculatePay();  // 40000 + 10000 = 50000\n  m.calculatePay();  // 80000 + 20000 = 100000\n  e.describe();      // "Alice (Engineering): $50,000"\n  s.describe();      // "Bob (Sales): $50,000" - inherited describe() calls overridden calculatePay()\n  m.describe();      // "Carol (Engineering): $100,000 | Manages 8 people"',
    bullets: [
      '✍️  Same name, different class: subclass method REPLACES parent\'s for that class\'s instances',
      '⚡ Dynamic dispatch: this.calculatePay() in inherited describe() calls the ACTUAL type\'s version',
      '🔺 Augment with super: super.calculatePay() + commission - reuse parent logic, add child variation',
      '🔄 Complete replacement: define new logic without calling super - parent\'s version fully replaced',
    ],
    tip: 'Dynamic dispatch - the fact that this.method() always resolves to the ACTUAL object\'s type, not the variable\'s declared type - is what makes override so powerful. In the Employee example, describe() is defined once on Employee and inherited by SalesPerson. Inside describe(), `this.calculatePay()` resolves to SalesPerson\'s calculatePay at runtime because `this` is a SalesPerson instance. You didn\'t have to change describe() at all - just override calculatePay, and all code that calls calculatePay on any Employee-like object automatically gets the right version. This is the foundation of polymorphism (the next pillar of OOP).',
  },
  {
    type: 'theory',
    title: 'The Prototype Chain - How JavaScript Implements Inheritance 🔗',
    text: 'JavaScript\'s inheritance is prototype-based. Every object has a hidden [[Prototype]] link pointing to another object. When you access a property or method, JavaScript walks up this chain until it finds it (or reaches null).\n\nThe prototype chain step by step:\n  class Animal {\n      breathe() { return "breathes"; }\n      eat()     { return "eats"; }\n  }\n  class Dog extends Animal {\n      bark()  { return "barks"; }\n  }\n\n  const rex = new Dog();\n\n  // The chain (simplified):\n  // rex (instance)\n  //   [[Prototype]] → Dog.prototype\n  //       .bark()         ← defined here\n  //       [[Prototype]] → Animal.prototype\n  //           .breathe()  ← defined here\n  //           .eat()      ← defined here\n  //           [[Prototype]] → Object.prototype\n  //               .toString()\n  //               .hasOwnProperty()\n  //               .valueOf()\n  //               [[Prototype]] → null\n\n  // Property lookup order:\n  rex.bark();      // 1. Check rex (instance) → not found\n                   // 2. Check Dog.prototype → found! return Dog.prototype.bark\n  rex.breathe();   // 1. Check rex → not found\n                   // 2. Check Dog.prototype → not found\n                   // 3. Check Animal.prototype → found! return Animal.prototype.breathe\n  rex.toString();  // walks to Object.prototype.toString\n  rex.fly();       // walks entire chain → not found → TypeError\n\nWhat `extends` actually does (under the hood):\n  // class Dog extends Animal is roughly equivalent to:\n  Dog.prototype.__proto__  = Animal.prototype;  // sets up the chain\n  Dog.__proto__            = Animal;             // static method inheritance too\n\nWhere methods LIVE - on the prototype, NOT on instances:\n  const d1 = new Dog();\n  const d2 = new Dog();\n\n  d1.bark === d2.bark;         // true - same function, shared on Dog.prototype\n  d1.hasOwnProperty("bark");   // false - bark is NOT on d1, it\'s on the prototype\n  Object.keys(d1);             // [] - no own enumerable properties (from class body)\n\n  // Prototype lookup is LIVE:\n  Dog.prototype.fetch = function() { return "fetches!"; };\n  d1.fetch();  // works immediately - both instances see it',
    bullets: [
      '🔗 Every object has a [[Prototype]] - a link to the object it inherits from',
      '🔍 Property lookup: check instance → prototype → parent prototype → ... → Object.prototype → null',
      '📦 Methods live on the PROTOTYPE, not on each instance - 1000 Dogs share one breathe function',
      '⚡ Dynamic: add a method to Dog.prototype and ALL existing Dog instances see it immediately',
    ],
    tip: 'The prototype chain is why JavaScript is described as "prototype-based" inheritance rather than "class-based." The `class` syntax (introduced in ES6) is syntactic sugar over the prototype system - it doesn\'t change the underlying mechanism. Understanding prototypes explains several JavaScript quirks: why d1.bark === d2.bark is true (same function object on the shared prototype); why Object.keys() doesn\'t show methods (they\'re on the prototype, not own enumerable properties); why you can "monkey-patch" built-in types by adding to their prototype (though this is generally a bad practice). The prototype chain is one of the most important mental models in JavaScript.',
  },
  {
    type: 'theory',
    title: 'instanceof and Type Checking in Hierarchies 🔍',
    text: 'The `instanceof` operator checks whether a constructor\'s prototype appears anywhere in an object\'s prototype chain - making it aware of the full inheritance hierarchy, not just the immediate class.\n\ninstanceof in a hierarchy:\n  class Animal    { }\n  class Dog extends Animal { }\n  class GoldenRetriever extends Dog { }\n\n  const goldie = new GoldenRetriever();\n\n  // instanceof checks the ENTIRE CHAIN:\n  goldie instanceof GoldenRetriever;  // true  - GoldenRetriever.prototype in chain\n  goldie instanceof Dog;              // true  - Dog.prototype in chain\n  goldie instanceof Animal;           // true  - Animal.prototype in chain\n  goldie instanceof Object;           // true  - Object.prototype always in chain\n\n  const rex = new Dog();\n  rex instanceof GoldenRetriever;     // false - GoldenRetriever.prototype NOT in rex\'s chain\n  rex instanceof Dog;                 // true\n  rex instanceof Animal;              // true\n\nUsing instanceof for type-based behaviour (polymorphic dispatch):\n  function processAnimal(animal) {\n      if (animal instanceof GoldenRetriever) {\n          console.log(`${animal.name}: fetch training mode`);\n      } else if (animal instanceof Dog) {\n          console.log(`${animal.name}: basic obedience training`);\n      } else if (animal instanceof Animal) {\n          console.log(`${animal.name}: general animal care`);\n      } else {\n          throw new TypeError("Not an Animal!");\n      }\n  }\n  // Note: check most-specific FIRST (GoldenRetriever before Dog before Animal)\n  // because instanceof is inclusive of the entire chain.\n\nAlternative type checks:\n  // 1. constructor.name - fragile (minifiers change names):\n  goldie.constructor.name;  // "GoldenRetriever"\n\n  // 2. Object.getPrototypeOf - explicit chain walking:\n  Object.getPrototypeOf(goldie) === GoldenRetriever.prototype;  // true\n\n  // 3. .constructor check - same as instanceof for direct type:\n  goldie.constructor === GoldenRetriever;  // true (but can be fooled)\n\n  // 4. Tagged types - add a type field:\n  class TypedAnimal {\n      get type() { return this.constructor.name; }  // always current class name\n  }\n\ninstanceof edge cases:\n  null instanceof Animal;   // false - never throws, null is not an object\n  undefined instanceof Animal; // false\n  {} instanceof Animal;     // false - plain object, not in hierarchy',
    bullets: [
      '✅ instanceof checks the ENTIRE chain: goldie instanceof Animal is true even if 3 levels up',
      '🔺 Check most-specific first in if/else chains - GoldenRetriever before Dog before Animal',
      '🔗 goldie instanceof Object is ALWAYS true for any class instance - Object is root of all chains',
      '⚠️  instanceof fails across frames/realms (iframes) - use Array.isArray() or Object.prototype.toString for builtins',
    ],
    tip: 'The "check most-specific first" rule is critical. If you check animal instanceof Animal before animal instanceof GoldenRetriever, a GoldenRetriever will match the Animal branch and never reach its own. This is because instanceof Animal is true for ALL animal types including GoldenRetriever. Always order instanceof checks from the leaf (most specific) to the root (most general). A better pattern for complex type dispatch is to use method overriding (polymorphism) instead of instanceof - define train() on each class and call animal.train(). The animal itself knows how to train; you don\'t need to ask its type.',
  },
  {
    type: 'theory',
    title: 'hasOwnProperty vs Inherited Properties - Own vs Chain 🏠',
    text: 'When you access a property on an object, JavaScript checks the instance\'s own properties FIRST, then walks up the prototype chain. Understanding the distinction between own and inherited properties is essential for correct object inspection.\n\nOwn vs inherited - the full picture:\n  class Animal {\n      #name;\n      constructor(name) {\n          this.#name   = name;\n          this.species = "Unknown";  // own property, set in constructor\n      }\n      get name()  { return this.#name; }  // on prototype (getter)\n      breathe()   { return "breathes"; }   // on prototype\n      toString()  { return this.#name; }   // on prototype\n  }\n\n  class Dog extends Animal {\n      constructor(name, breed) {\n          super(name);\n          this.breed = breed;  // own property, set in constructor\n      }\n      bark() { return "barks"; }  // on Dog.prototype\n  }\n\n  const rex = new Dog("Rex", "Labrador");\n\n  // OWN properties - on the instance itself:\n  rex.hasOwnProperty("species");  // true  - set in Animal constructor: this.species\n  rex.hasOwnProperty("breed");    // true  - set in Dog constructor: this.breed\n\n  // INHERITED - on prototypes, not on the instance:\n  rex.hasOwnProperty("bark");     // false - on Dog.prototype\n  rex.hasOwnProperty("breathe");  // false - on Animal.prototype\n  rex.hasOwnProperty("name");     // false - # field, + getter on prototype\n  rex.hasOwnProperty("toString"); // false - on Object.prototype\n\n  // Access works transparently (JavaScript walks the chain):\n  rex.bark();     // found on Dog.prototype\n  rex.breathe();  // found on Animal.prototype\n  rex.toString(); // found on Animal.prototype (overrides Object.prototype\'s)\n\nModern alternatives to hasOwnProperty:\n  // Object.hasOwn() - preferred in modern code:\n  Object.hasOwn(rex, "breed");   // true\n  Object.hasOwn(rex, "bark");    // false\n  // hasOwnProperty can be shadowed; Object.hasOwn() cannot.\n\nEnumerating own vs all:\n  Object.keys(rex);              // ["species", "breed"] - OWN enumerable only\n  for (let k in rex) { ... }    // species, breed, AND inherited enumerable props\n                                 // (class methods are non-enumerable - not included)\n\nSetting vs the chain:\n  rex.breathe = "custom";  // creates OWN property "breathe" on rex\n  rex.breathe;             // "custom" - own shadows the prototype method!\n  delete rex.breathe;      // remove own property - prototype method visible again\n  rex.breathe();           // "breathes" - prototype method back',
    bullets: [
      '🏠 Own: set via this.x in constructor or after creation - lives on the instance itself',
      '🔗 Inherited: class methods, getters, etc. - live on the prototype, shared by all instances',
      '✅ Object.hasOwn(obj, "key"): preferred modern check - "is this key on the instance itself?"',
      '⚠️  Shadowing: assigning a property name that exists on prototype creates an own property that hides it',
    ],
    tip: 'The distinction between own and inherited properties matters most when you\'re serializing objects or comparing them. JSON.stringify() only serializes own enumerable properties - class methods (on the prototype) are NOT serialized, which is usually what you want. But if you set a method as this.method = function(){} inside a constructor (own), it WILL serialize to JSON - usually a mistake. Class body method definitions (outside the constructor) always go on the prototype, not the instance - this is one of the key ergonomic benefits of the class syntax over old-style constructor functions.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Before ES6 classes, JavaScript developers achieved inheritance by manually setting up the prototype chain. The Function.prototype.__________ method was used to "borrow" a constructor - calling it with a specific `this` context so it would initialize the current object as if it were an instance of the parent class.',
    codeParts: ['// Pre-ES6 inheritance pattern (still seen in older codebases):\n// 1. Define parent constructor function:\nfunction Animal(name, age) {\n    this.name = name;\n    this.age  = age;\n}\nAnimal.prototype.breathe = function() { return this.name + " breathes"; };\nAnimal.prototype.eat     = function(f) { return this.name + " eats " + f; };\n\n// 2. Define child constructor function:\nfunction Dog(name, age, breed) {\n    // "Borrow" Animal\'s constructor using .', '():\n    Animal.', '(this, name, age);  // equivalent to super(name, age)\n    //   ↑ call Animal with THIS dog as `this`\n    //   ↑ Animal initializes this.name and this.age ON THE DOG INSTANCE\n    this.breed = breed;\n}\n\n// 3. Set up prototype chain:\nDog.prototype = Object.create(Animal.prototype);\nDog.prototype.constructor = Dog;  // restore constructor property\nDog.prototype.bark = function() { return this.name + " barks!"; };\n\nconst rex = new Dog("Rex", 3, "Labrador");\nrex.breathe();  // "Rex breathes" - via prototype chain\nrex.bark();     // "Rex barks!" - on Dog.prototype\nrex instanceof Animal;  // true\n\n// Modern equivalent using class syntax:\n// class Dog extends Animal {\n//     constructor(name, age, breed) {\n//         super(name, age);  // replaces Animal.', '(this, name, age)\n//         this.breed = breed;\n//     }\n//     bark() { return this.name + " barks!"; }\n// }\n// The class syntax handles steps 1–3 automatically.'],
    answer: 'call',
    tiles: ['call', 'bind', 'apply', 'invoke'],
  },
  {
    type: 'theory',
    title: 'Multi-Level Inheritance - Chaining Classes 🌳',
    text: 'Inheritance can be chained: a subclass can itself be subclassed, forming a hierarchy. JavaScript supports any depth of inheritance chain, though deep hierarchies (more than 3–4 levels) are generally a design smell.\n\nA three-level hierarchy:\n  class LivingThing {\n      #alive = true;\n      get alive() { return this.#alive; }\n      die()       { this.#alive = false; }\n      metabolize() { return "converts energy"; }\n  }\n\n  class Animal extends LivingThing {\n      #name;\n      #age;\n      constructor(name, age) {\n          super();  // ← calls LivingThing constructor\n          this.#name = name;\n          this.#age  = age;\n      }\n      get name() { return this.#name; }\n      get age()  { return this.#age; }\n      breathe()  { return `${this.#name} breathes`; }\n      eat(food)  { return `${this.#name} eats ${food}`; }\n  }\n\n  class Dog extends Animal {\n      #breed;\n      #tricks = [];\n      constructor(name, age, breed) {\n          super(name, age);  // ← calls Animal constructor (which calls super() → LivingThing)\n          this.#breed = breed;\n      }\n      get breed() { return this.#breed; }\n      bark()      { return `${this.name} barks!`; }\n      learn(t)    { this.#tricks.push(t); }\n  }\n\n  class ServiceDog extends Dog {\n      #serviceType;\n      #handler;\n      constructor(name, age, breed, serviceType, handler) {\n          super(name, age, breed);  // ← calls Dog constructor (→ Animal → LivingThing)\n          this.#serviceType = serviceType;\n          this.#handler     = handler;\n      }\n      get serviceType() { return this.#serviceType; }\n      describe() {\n          return `${this.name} (${this.breed}) - ${this.#serviceType} dog for ${this.#handler}`;\n      }\n      // Inherits: alive, metabolize, breathe, eat, bark, learn\n  }\n\n  const buddy = new ServiceDog("Buddy", 4, "German Shepherd", "Guide", "Alice");\n  buddy.metabolize(); // LivingThing - 4 levels up, still works\n  buddy.breathe();    // Animal - 3 levels up\n  buddy.bark();       // Dog - 2 levels up\n  buddy.describe();   // ServiceDog - own method\n  buddy instanceof LivingThing;  // true - all the way up the chain\n\nsuperclass chain in constructor call order:\n  // When `new ServiceDog(...)` is called:\n  // 1. ServiceDog constructor runs → calls super() → 2.\n  // 2. Dog constructor runs → calls super() → 3.\n  // 3. Animal constructor runs → calls super() → 4.\n  // 4. LivingThing constructor runs → calls super() → Object (implicit)\n  // 5. Returns from LivingThing → Dog → Animal → ServiceDog\n  // Constructors run TOP-DOWN (root first), return BOTTOM-UP (leaf last)',
    bullets: [
      '🌳 Any depth: ServiceDog → Dog → Animal → LivingThing → Object - each super() propagates up',
      '🔝 Constructors run ROOT-FIRST: LivingThing initializes, then Animal, then Dog, then ServiceDog',
      '🔗 Methods resolved LEAF-FIRST: ServiceDog.describe() found before checking Dog, Animal, LivingThing',
      '⚠️  Deep hierarchies (4+ levels) are usually a design smell - consider flattening or using composition',
    ],
    tip: 'The constructor chain call order (parent initializes before child) has an important implication: you cannot rely on child-specific state in the parent constructor. When Animal\'s constructor runs (step 3 above), this is the ServiceDog instance, but ServiceDog\'s #serviceType and #handler haven\'t been set yet (step 1 hasn\'t finished). This is why calling overridden methods in a parent constructor is dangerous - if a child overrides a method and that method accesses child-specific state, the state isn\'t initialized yet when the parent calls it. This is one of the most common inheritance bugs. Safe rule: parent constructors should only use properties initialized by the parent itself.',
  },
  {
    type: 'theory',
    title: 'Static Members and Inheritance - Class-Level Hierarchy 📌',
    text: 'Static methods and properties are also inherited in JavaScript. A subclass inherits static members from its parent class - they are available on the class itself, not on instances.\n\nStatic inheritance in action:\n  class Counter {\n      static #total = 0;           // tracks all instances ever created\n      static #registry = new Map(); // maps id → instance\n\n      #id;\n      #name;\n\n      constructor(name) {\n          Counter.#total++;\n          this.#id   = Counter.#total;\n          this.#name = name;\n          Counter.#registry.set(this.#id, this);\n      }\n\n      get id()   { return this.#id; }\n      get name() { return this.#name; }\n\n      // STATIC methods - on the class, not instances:\n      static getTotal()        { return Counter.#total; }\n      static find(id)          { return Counter.#registry.get(id); }\n      static create(name)      { return new this(name); }  // `this` = the class being called\n      static describe()        { return `Counter class - ${Counter.#total} created`; }\n  }\n\n  class NamedCounter extends Counter {\n      #label;\n\n      constructor(name, label) {\n          super(name);            // increments Counter.#total\n          this.#label = label;\n      }\n\n      get label() { return this.#label; }\n\n      // OVERRIDE static describe() - augmenting:\n      static describe() {\n          return super.describe() + " (NamedCounter subclass)";\n      }\n      // getTotal, find, create - all INHERITED from Counter\n  }\n\n  Counter.getTotal();         // 0 - static method on Counter\n  const c1 = new Counter("c1");\n  Counter.getTotal();         // 1\n  const nc = new NamedCounter("nc", "Label");\n  Counter.getTotal();         // 2 - Counter.#total incremented by subclass too\n  NamedCounter.getTotal();    // 2 - INHERITED static method\n  NamedCounter.find(1);       // the c1 Counter - inherited static\n  NamedCounter.describe();    // "Counter class - 2 created (NamedCounter subclass)"\n\n  // Static `create` with `new this` - crucial for correct subclass factory:\n  const c = Counter.create("test");          // returns Counter instance\n  const nc2 = NamedCounter.create("test2"); // returns NamedCounter instance!\n  // Because `this` inside static create = the class it was called on.\n  nc2 instanceof NamedCounter;  // true - because `new this` used NamedCounter',
    bullets: [
      '📌 Static members are inherited: NamedCounter.getTotal() works even though getTotal is on Counter',
      '🔗 Static chain: NamedCounter.__proto__ === Counter (classes also have prototype chain)',
      '⚡ `new this` in static method: `this` is the CLASS, so new this creates instance of subclass',
      '⚠️  Static # fields (Counter.#total) are NOT inherited - they belong to the declaring class only',
    ],
    tip: 'The `new this` pattern in static factory methods is subtle but powerful. When Counter.create("x") runs, `this` inside create is Counter, so new this = new Counter. When NamedCounter.create("x") runs (inherited create), `this` is NamedCounter, so new this = new NamedCounter. This is the standard way to write inheritable factory methods - using `new this` instead of `new Counter` ensures the factory creates the right class when called on a subclass. If you used `new Counter(name)` instead, NamedCounter.create() would return a Counter instance, not a NamedCounter - breaking the expected behavior.',
  },
  {
    type: 'theory',
    title: 'Private Fields (#) in Subclasses - What Inherits and What Doesn\'t 🔐',
    text: 'Private class fields are the ONE exception to the "subclasses inherit everything" rule. Private fields declared with # are strictly isolated to the class that declares them - subclasses cannot access them directly, even though the fields exist on shared instances.\n\nPrivate fields isolation - the important details:\n  class BankAccount {\n      #balance;\n      #owner;\n\n      constructor(owner, balance) {\n          this.#owner   = owner;\n          this.#balance = balance;\n      }\n\n      get balance() { return this.#balance; }   // PUBLIC access path for subclasses\n      get owner()   { return this.#owner; }\n\n      deposit(amount) {\n          if (amount <= 0) throw new RangeError("must be positive");\n          this.#balance += amount;\n          return this;\n      }\n      withdraw(amount) {\n          if (amount > this.#balance) throw new Error("Insufficient funds");\n          this.#balance -= amount;\n          return this;\n      }\n      toString() { return `${this.#owner}: $${this.#balance}`; }\n  }\n\n  class SavingsAccount extends BankAccount {\n      #interestRate;\n      #interestEarned = 0;\n\n      constructor(owner, balance, annualRate) {\n          super(owner, balance);\n          if (annualRate <= 0 || annualRate > 1) throw new RangeError("rate 0–1");\n          this.#interestRate = annualRate;\n      }\n\n      applyMonthlyInterest() {\n          // Can NOT do: this.#balance += ...  ← SyntaxError - #balance is BankAccount\'s\n          // MUST go through public interface:\n          const interest = this.balance * (this.#interestRate / 12);  // this.balance = getter\n          this.deposit(interest);  // uses BankAccount\'s deposit() method\n          this.#interestEarned += interest;\n          return this;\n      }\n\n      get interestRate()    { return this.#interestRate; }\n      get totalInterestEarned() { return this.#interestEarned; }\n\n      toString() {\n          return super.toString() + ` (Savings, ${(this.#interestRate * 100).toFixed(1)}% APR)`;\n      }\n  }\n\n  const savings = new SavingsAccount("Alice", 1000, 0.05);\n  savings.applyMonthlyInterest();  // calls deposit() internally - OK\n  savings.balance;                  // 1004.17 - via getter - OK\n  savings.#balance;                 // ❌ SyntaxError even here - # is BankAccount\'s\n\nThe rule:\n  // Private fields with # belong EXCLUSIVELY to the class that declares them.\n  // Subclasses interact with parent private state through the parent\'s public interface\n  // (getters, setters, public methods) - NEVER directly.',
    bullets: [
      '🔐 Private # fields do NOT inherit: SavingsAccount cannot read BankAccount\'s #balance',
      '🔗 Access path: subclass uses parent\'s public getters/methods to read or modify parent state',
      '📦 Own # fields: subclass CAN declare its own #fields that are private to the subclass',
      '✅ Design consequence: parent\'s PUBLIC interface becomes the contract subclasses depend on',
    ],
    tip: 'This constraint - that private fields are not inherited - is actually a feature, not a limitation. It forces a clean contract between parent and subclass: the subclass interacts with parent state ONLY through the parent\'s public interface (getters, setters, methods). This means the parent can change its internal representation (e.g., change #balance from a float to an integer cents representation) without breaking any subclasses - because no subclass directly touches #balance. Compare this to TypeScript\'s protected, which allows subclass access but couples the subclass to the parent\'s internal representation. JavaScript\'s # with getter/setter exposure is a stricter but more maintainable pattern.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Object.create(__________ ) creates a plain object with NO prototype - not Object.prototype, not any class prototype. The resulting object inherits nothing: no toString(), no hasOwnProperty(), no valueOf(). This is useful for creating pure dictionary/hash-map objects where you want no inherited surprises.',
    codeParts: ['// Object.create(__________ ) - an object with NO prototype chain:\nconst pureDict = Object.create(', ');\n// pureDict inherits NOTHING - not even Object.prototype methods:\npureDict.key1 = "value1";\npureDict.key2 = "value2";\n\n// Safe for key-value storage - no inherited key conflicts:\npureDict.toString;         // undefined - no inherited toString!\npureDict.hasOwnProperty;   // undefined - no inherited hasOwnProperty!\nObject.getPrototypeOf(pureDict);  // null - end of chain immediately\n\n// Contrast with a regular object:\nconst regular = {};\nObject.getPrototypeOf(regular) === Object.prototype;  // true\nregular.toString;    // [Function: toString] - inherited\nregular.constructor; // [Function: Object]  - inherited\n\n// Prototype chain visualization:\n// pureDict    → null            (no chain at all)\n// regular     → Object.prototype → null\n// new Dog()   → Dog.prototype → Animal.prototype → Object.prototype → null\n\n// Object.create(', ') is also used to set up inheritance chains manually:\n// (pre-ES6 pattern)\nfunction Animal(name) { this.name = name; }\nfunction Dog(name, breed) { Animal.call(this, name); this.breed = breed; }\nDog.prototype = Object.create(Animal.prototype);  // NOT null here - Animal.prototype\nDog.prototype.constructor = Dog;\n// Result: new Dog() → Dog.prototype → Animal.prototype → Object.prototype → ', ''],
    answer: 'null',
    tiles: ['null', 'undefined', 'false', 'void'],
  },
  {
    type: 'theory',
    title: 'Mixins - Simulating Multiple Inheritance in JavaScript 🧩',
    text: 'JavaScript only allows a class to extend ONE parent (single inheritance). But you can compose behaviour from multiple sources using mixins - functions that add methods to a class without creating a formal inheritance relationship.\n\nThe mixin pattern:\n  // A mixin is a plain function that takes a Base class and returns an extended class:\n  const Serializable = (Base) => class extends Base {\n      serialize()         { return JSON.stringify(this.toJSON()); }\n      static deserialize(json) { return Object.assign(new this(), JSON.parse(json)); }\n      toJSON() {\n          // Return own properties (subclass may override for more control):\n          return Object.fromEntries(\n              Object.entries(this).filter(([k]) => !k.startsWith("#"))\n          );\n      }\n  };\n\n  const Validatable = (Base) => class extends Base {\n      #errors = [];\n      get errors() { return [...this.#errors]; }\n      get isValid() { return this.#errors.length === 0; }\n      addError(msg) { this.#errors.push(msg); return this; }\n      clearErrors()  { this.#errors = []; return this; }\n      validate() {\n          this.clearErrors();\n          this.doValidation();  // hook - subclasses override this\n          return this.isValid;\n      }\n      doValidation() {}  // hook method - override in concrete class\n  };\n\n  const Timestamped = (Base) => class extends Base {\n      #createdAt = new Date();\n      #updatedAt = new Date();\n      get createdAt() { return this.#createdAt; }\n      get updatedAt() { return this.#updatedAt; }\n      touch()         { this.#updatedAt = new Date(); return this; }\n  };\n\n  // COMPOSE multiple mixins on ONE base class:\n  class Model {}\n  class User extends Timestamped(Validatable(Serializable(Model))) {\n      #name;\n      #email;\n\n      constructor(name, email) {\n          super();\n          this.#name  = name;\n          this.#email = email;\n      }\n      get name()  { return this.#name; }\n      get email() { return this.#email; }\n\n      doValidation() {  // override the hook:\n          if (!this.#name)  this.addError("name required");\n          if (!this.#email?.includes("@")) this.addError("invalid email");\n      }\n  }\n\n  const u = new User("Alice", "alice@example.com");\n  u.validate();         // true - all valid\n  u.isValid;            // true\n  u.serialize();        // JSON string\n  u.touch();            // updates updatedAt\n  u.createdAt;          // Date of creation\n  u instanceof User;    // true\n  // Note: u instanceof Serializable → FALSE (mixins don\'t create instanceof relationships)',
    bullets: [
      '🧩 Mixin: a function (Base) => class extends Base - returns a class that extends the input',
      '🔗 Composing: class User extends Timestamped(Validatable(Serializable(Model))) - chains mixins',
      '🪝 Hook methods: doValidation() {} - empty base, override in concrete class (Template Method pattern)',
      '⚠️  instanceof: u instanceof Serializable → false - mixins add behaviour but NOT instanceof links',
    ],
    tip: 'Mixins are the standard JavaScript solution to the "multiple inheritance" problem. The pattern `(Base) => class extends Base { ... }` creates an anonymous class that extends whatever Base you give it. You can stack them: Timestamped(Validatable(Serializable(Model))) wraps Model in three layers, each adding its own methods. The order matters: the outermost mixin\'s methods take precedence. The key difference from true multiple inheritance (as in Python or C++): instanceof doesn\'t recognize mixin relationships. If you need isinstance checks, you need to use symbols or duck-typing checks (\'validate\' in obj).',
  },
  {
    type: 'theory',
    title: 'Liskov Substitution Principle - The Core Rule of Good Inheritance 📐',
    text: 'The Liskov Substitution Principle (LSP) is the "L" in SOLID. It states: any code that works with a parent class object must work correctly when given a subclass object instead - WITHOUT knowing it\'s a subclass.\n\nFormal statement:\n  If P is a parent class and C is a subclass,\n  then any code expecting a P should work correctly with a C.\n  C must honour P\'s CONTRACT - not just its structure.\n\nLSP SATISFIED - GoodSquare correctly substitutes for Rectangle:\n  class Rectangle {\n      #w; #h;\n      constructor(w, h) { this.#w = w; this.#h = h; }\n      get width()   { return this.#w; }\n      get height()  { return this.#h; }\n      set width(w)  { this.#w = w; }\n      set height(h) { this.#h = h; }\n      area()        { return this.#w * this.#h; }\n  }\n\n  // Code that works on Rectangle:\n  function testDoubleWidth(rect) {\n      const h = rect.height;\n      rect.width *= 2;\n      console.assert(rect.area() === rect.width * h, "area must equal width * height");\n  }\n\n  // BadSquare VIOLATES LSP:\n  class BadSquare extends Rectangle {\n      set width(s)  { super.width = s; super.height = s; }  // side effect!\n      set height(s) { super.width = s; super.height = s; }  // side effect!\n  }\n  const sq = new BadSquare(5, 5);\n  testDoubleWidth(sq);  // ❌ FAILS - doubling width also doubles height → area is 4× not 2×\n\nLSP VIOLATIONS - common patterns:\n  1. Subclass throws where parent didn\'t:\n     class Bird   { fly() { return "flying"; } }\n     class Penguin extends Bird {\n         fly() { throw new Error("Penguins can\'t fly!"); }  // ❌ violates Bird.fly() contract\n     }\n\n  2. Subclass weakens preconditions:\n     // Parent accepts positive numbers; child requires integers - narrower input = violation\n\n  3. Subclass strengthens postconditions inconsistently:\n     // Parent returns a number; child sometimes returns null - callers must handle both\n\nHow to fix LSP violations:\n  // Bad: Square extends Rectangle\n  // Better: Square and Rectangle are separate, unrelated classes\n  // Or: use a common interface/abstract base (Shape) that makes no claims about width/height\n  class Shape { area() { return 0; } }\n  class Rectangle2 extends Shape { /* has independent width and height */ }\n  class Square2    extends Shape { /* has side, area = side*side */ }',
    bullets: [
      '📐 LSP: code using Parent P must work correctly with any Subclass C - behavioral contracts must hold',
      '🚫 Violation 1: subclass narrows what the parent accepts (stricter preconditions)',
      '🚫 Violation 2: subclass changes what the parent guarantees (weaker postconditions)',
      '✅ Fix: flatten hierarchy - Square and Rectangle as siblings, not parent-child',
    ],
    tip: 'The "Square is-a Rectangle" inheritance feels mathematically correct (a square IS a special rectangle) but violates LSP in an object-oriented context because Rectangle\'s contract includes "width and height can change independently." A square breaks this contract. This is a famous example showing that mathematical "is-a" relationships don\'t always map to correct inheritance hierarchies. The practical takeaway: when designing inheritance, ask not just "is this a kind-of?" but "does this class honour ALL the behavioral contracts of the parent?" If any method\'s expected behavior changes, you likely have an LSP violation. The fix is usually to pull up to a more abstract parent that doesn\'t over-promise.',
  },
  {
    type: 'theory',
    title: 'Simulating Abstract Classes and Abstract Methods in JavaScript 📋',
    text: 'JavaScript has no `abstract` keyword (unlike Java, C#, TypeScript). But you can simulate abstract classes - base classes that define the interface but are not meant to be instantiated directly - using a few patterns.\n\nPattern 1 - Throw in constructor and abstract methods:\n  class AbstractAnimal {\n      constructor(name) {\n          // Prevent direct instantiation:\n          if (new.target === AbstractAnimal) {\n              throw new TypeError(\n                  `AbstractAnimal is abstract - instantiate a concrete subclass instead`\n              );\n          }\n          this._name = name;\n      }\n      get name() { return this._name; }\n\n      // "Abstract" methods - must be overridden:\n      speak()      { throw new Error(`${this.constructor.name} must implement speak()`); }\n      describe()   { throw new Error(`${this.constructor.name} must implement describe()`); }\n\n      // "Concrete" method - uses abstract methods (Template Method Pattern):\n      introduce() {\n          return `${this.describe()} and I ${this.speak()}`;\n          // Calls abstract methods - works because subclasses override them\n      }\n  }\n\n  class Dog extends AbstractAnimal {\n      #breed;\n      constructor(name, breed) {\n          super(name);           // OK - new.target is Dog, not AbstractAnimal\n          this.#breed = breed;\n      }\n      speak()    { return "bark"; }                          // ✅ implements abstract\n      describe() { return `I am ${this.name}, a ${this.#breed}`; }  // ✅ implements abstract\n  }\n\n  class Cat extends AbstractAnimal {\n      speak()    { return "meow"; }                          // ✅ implements abstract\n      describe() { return `I am ${this.name}, a cat`; }     // ✅ implements abstract\n  }\n\n  new AbstractAnimal("X");  // ❌ TypeError: AbstractAnimal is abstract\n  new Dog("Rex", "Lab");    // ✅ fine\n  new Dog("Rex", "Lab").introduce();  // "I am Rex, a Lab and I bark"\n\nPattern 2 - Symbol.hasInstance for isinstance checking:\n  // Define a "protocol" with Symbol.hasInstance:\n  const Drawable = {\n      [Symbol.hasInstance](instance) {\n          return typeof instance.draw === "function";\n      }\n  };\n  class Circle { draw(ctx) { /* ... */ } }\n  class Square { draw(ctx) { /* ... */ } }\n  class Text   { }  // no draw method\n\n  new Circle() instanceof Drawable;  // true  - has draw()\n  new Square() instanceof Drawable;  // true  - has draw()\n  new Text()   instanceof Drawable;  // false - no draw()',
    bullets: [
      '🚫 Prevent instantiation: if (new.target === AbstractAnimal) throw - only subclasses can be new\'d',
      '💥 Abstract methods: throw Error with message - subclasses that forget to implement fail fast',
      '🪝 Template Method: abstract base calls its own abstract methods - concrete implementations fill them in',
      '🔣 Symbol.hasInstance: custom isinstance check - "does this object implement this interface?"',
    ],
    tip: 'The `new.target` check is one of the most elegant patterns in JavaScript class design. new.target refers to the constructor that was directly called with new. When you do new Dog("Rex", "Lab"), new.target inside AbstractAnimal\'s constructor is Dog, not AbstractAnimal - so the throw doesn\'t fire. When you do new AbstractAnimal("X"), new.target inside the constructor IS AbstractAnimal - the throw fires. This is an ES6 feature specifically designed for "abstract class" simulation. Combined with the "throw in abstract methods" pattern, it gives you robust compile-time-like safety at runtime.',
  },
  {
    type: 'theory',
    title: 'When NOT to Use Inheritance - Favour Composition 🧱',
    text: 'Inheritance is powerful but often overused. The guideline "favour composition over inheritance" (from the Gang of Four Design Patterns book) is one of the most important principles in OOP. Knowing when NOT to use inheritance is as important as knowing how.\n\nSigns that inheritance is wrong for the situation:\n\n  1. The "is-a" test fails:\n     // Stack USES an array internally - it does NOT "is-a" array:\n     class BadStack extends Array {  // ❌ Stack is not an Array\n         push(item) { super.push(item); }  // duplicates Array.push\n         pop()      { return super.pop(); }\n         peek()     { return this[this.length - 1]; }\n     }\n     const s = new BadStack();\n     s.push(1); s.push(2);\n     s.map(x => x * 2);  // ❌ map() on a Stack? - leaks Array interface\n     s.sort();           // ❌ sort() on a Stack? - Stack should never expose this\n     // A Stack should NOT have Array\'s full interface\n\n     // BETTER - composition (Stack HAS an array):\n     class Stack {\n         #items = [];\n         push(item) { this.#items.push(item); }\n         pop()      { return this.#items.pop(); }\n         peek()     { return this.#items[this.#items.length - 1]; }\n         get size() { return this.#items.length; }\n         isEmpty()  { return this.#items.length === 0; }\n         // Only Stack-appropriate methods - Array internals fully hidden\n     }\n\n  2. You want to reuse just one method, not the whole class:\n     // Inheriting 20 methods to reuse 1 = too much coupling\n     // INSTEAD: extract that method to a utility function or mixin\n\n  3. The hierarchy needs to change at runtime:\n     // Inheritance is STATIC - you can\'t change a Dog into a Cat after creation\n     // Composition (Strategy pattern) allows swapping behaviours at runtime:\n     class Animal {\n         #strategy;  // can change at runtime\n         constructor(strategy) { this.#strategy = strategy; }\n         move()   { return this.#strategy.move(); }\n         setStrategy(s) { this.#strategy = s; }\n     }\n\n  4. Deep inheritance hierarchies (3+ levels):\n     // GrandchilClass → ChildClass → ParentClass → GrandparentClass\n     // → difficult to understand, test, and change\n     // Flatten by extracting shared behaviour into mixins or utilities\n\nThe rule of thumb:\n  Inheritance: when subclass IS the parent type AND honours all its contracts\n  Composition: when class USES, CONTAINS, or WRAPS another class',
    bullets: [
      '🚫 Bad: BadStack extends Array - Stack is NOT an Array; exposes map, sort, splice - leaks interface',
      '✅ Good: Stack CONTAINS an Array - composition; only exposes push/pop/peek/size',
      '🔄 Runtime flexibility: composition (Strategy pattern) can swap behaviours; inheritance cannot',
      '🌳 Deep hierarchies: 3+ levels → hard to maintain → flatten with mixins or utilities',
    ],
    tip: 'The Stack-vs-Array example is canonical. BadStack extends Array leaks 30+ Array methods through inheritance - splice(), sort(), find(), map(), filter() - none of which make semantic sense on a Stack. A Stack is a LIFO container; you should only be able to push, pop, and peek. Inheritance blew the encapsulation wide open by exposing the entire Array interface. The composition version (Stack contains #items array) perfectly encapsulates the implementation - callers only see the 5 Stack-appropriate methods. This illustrates why "favour composition over inheritance" is such enduring advice: inheritance creates structural coupling that composition avoids entirely.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'You can customize how the instanceof operator works for your class by defining a static [__________.hasInstance]() method. When JavaScript evaluates obj instanceof MyClass, it first checks if MyClass has a [Symbol.hasInstance] method - if so, it calls THAT instead of the default prototype-chain check.',
    codeParts: ['// __________.hasInstance - customizing instanceof behaviour:\n\nconst Serializable = {\n    // Anything with a serialize() method "is" Serializable:\n    [', '.hasInstance](instance) {\n        return instance != null && typeof instance.serialize === \'function\';\n    }\n};\n\nconst Drawable = {\n    // Anything with a draw() method "is" Drawable:\n    [', '.hasInstance](instance) {\n        return instance != null && typeof instance.draw === "function";\n    }\n};\n\n// Standard classes with no explicit prototype link:\nclass ApiResponse {\n    constructor(data) { this.data = data; }\n    serialize() { return JSON.stringify(this.data); }  // has serialize()\n}\nclass Canvas {\n    draw(ctx) { /* renders */ }  // has draw()\n}\nclass RawData {\n    constructor(d) { this.d = d; }  // neither serialize() nor draw()\n}\n\nconst r = new ApiResponse({ id: 1 });\nconst c = new Canvas();\nconst d = new RawData([1, 2, 3]);\n\nr instanceof Serializable;  // true  - has serialize()\nc instanceof Serializable;  // false - no serialize()\nd instanceof Serializable;  // false - no serialize()\n\nc instanceof Drawable;      // true  - has draw()\nr instanceof Drawable;      // false - no draw()\n\n// Customized: instanceof now checks BEHAVIOUR (duck typing) not prototype chain\n// This enables interface-style isinstance checks in plain JavaScript'],
    answer: 'Symbol',
    tiles: ['Symbol', 'Reflect', 'Proxy', 'Iterator'],
  },
  {
    type: 'theory',
    title: 'super in Static Methods and the Full super Map 🗺️',
    text: 'Now that you\'ve seen super in constructors, instance methods, and static methods - let\'s map out the complete super system and some advanced patterns that bring it all together.\n\nThe complete super map:\n  class Animal {\n      // INSTANCE level:\n      constructor(name) { this._name = name; }\n      speak()    { return `${this._name} makes a sound`; }\n      describe() { return `Animal: ${this._name}`; }\n\n      // STATIC level:\n      static kingdom()  { return "Animalia"; }\n      static create(n)  { return new this(n); }  // factory\n  }\n\n  class Dog extends Animal {\n      #breed;\n\n      // 1. super() IN CONSTRUCTOR - calls parent constructor:\n      constructor(name, breed) {\n          super(name);       // ← Animal\'s constructor\n          this.#breed = breed;\n      }\n\n      // 2. super.method() IN INSTANCE METHOD - calls parent instance method:\n      speak() {\n          return super.speak() + " (specifically: barks)";  // ← Animal.prototype.speak\n      }\n      describe() {\n          return super.describe() + ` (${this.#breed})`;   // ← Animal.prototype.describe\n      }\n\n      // 3. super.method() IN STATIC METHOD - calls parent static method:\n      static kingdom() {\n          return super.kingdom() + " → Mammalia → Canidae"; // ← Animal.kingdom\n      }\n      static create(name, breed) {\n          const dog = super.create(name);  // ← calls Animal.create with Dog as `this`\n          // Animal.create calls new this(name) where this=Dog → new Dog(name)\n          // but Dog constructor needs breed... this pattern has limits\n          return dog;\n      }\n  }\n\n  Dog.kingdom();            // "Animalia → Mammalia → Canidae"\n  new Dog("Rex","Lab").speak();   // "Rex makes a sound (specifically: barks)"\n  new Dog("Rex","Lab").describe(); // "Animal: Rex (Labrador)"\n\nsuper in object literal methods (rarely needed):\n  const animal = {\n      speak() { return "sound"; }\n  };\n  const dog = {\n      __proto__: animal,  // set prototype directly\n      speak() { return super.speak() + " (bark)"; }  // super works in object literals too\n  };\n  dog.speak();  // "sound (bark)"\n\nsuper is lexically bound - cannot be changed:\n  // Unlike `this`, super is resolved at definition time based on the class structure.\n  // You cannot change what super refers to with .call(), .bind(), or .apply().\n  // This makes super reliable - it always refers to the parent in the hierarchy.',
    bullets: [
      '① super() in constructor → calls parent\'s constructor to initialize parent state',
      '② super.method() in instance method → calls parent class\'s version of that method',
      '③ super.method() in static method → calls parent class\'s static method',
      '🔒 super is LEXICALLY bound - cannot be changed with .call/.bind/.apply - always refers to structural parent',
    ],
    tip: 'One subtle but important point: super is lexically scoped, not dynamically bound like `this`. When you write super.speak() inside Dog.prototype.speak, JavaScript knows at parse time that super refers to Animal.prototype (one level up in the prototype chain). You cannot override or change this with .bind() or .call(). This is a deliberate design choice: super\'s value should be predictable and stable, based on the class structure as written in code - not something that changes at runtime. Contrast with `this`, which is dynamically bound and can be changed with .call/.bind/.apply. Understanding both `this` (dynamic) and `super` (lexical) is key to reasoning about inheritance correctly.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Exceptional - you\'ve mastered Inheritance and super() at full depth!\n\n✅ What is inheritance - "is-a" relationship; code reuse + specialization; `extends` wires the prototype chain; child gets parent public/protected members automatically\n✅ extends keyword - class Dog extends Animal; sibling classes (Dog, Cat) don\'t share each other\'s methods; private # fields NOT inherited\n✅ super() in constructors - MUST call before `this`; passes args to parent constructor; parent initializes its own state; parent constructor runs top-down (root first), return bottom-up\n✅ super in methods - super.speak() calls parent\'s instance version; super.describe() + child additions = augmenting pattern; not calling super = complete replacement; super in static methods calls parent static\n✅ prototype - Object.getPrototypeOf(instance); chain: instance → MyClass.prototype → Parent.prototype → Object.prototype → null; methods live on prototype (shared), own data on instance\n✅ Method overriding - same name, child version takes precedence; dynamic dispatch: this.method() in inherited code uses ACTUAL type\'s version; super.calculatePay() + child addition\n✅ Prototype chain - [[Prototype]] link; property lookup walks chain until found or null; instanceof checks chain; methods on prototype shared by all instances; adding to prototype live-updates all instances\n✅ instanceof hierarchy - checks ENTIRE chain; check most-specific first in if/else; goldie instanceof Animal = true (3 levels up); instanceof Object always true\n✅ hasOwnProperty vs inherited - own: set via this.x in constructor; inherited: class methods on prototype; Object.hasOwn() preferred; for...in includes inherited, Object.keys() own only\n✅ call - Function.prototype.call(thisArg, args) - pre-ES6 constructor borrowing; Animal.call(this, name, age) = manual super(name, age); class syntax replaced this pattern\n✅ Multi-level inheritance - any depth chain; ServiceDog → Dog → Animal → LivingThing → Object; constructor order: root runs first; method resolution: leaf checked first\n✅ Static inheritance - NamedCounter.getTotal() inherits Counter.getTotal; `new this` in static factory creates correct subclass; static # fields NOT shared across subclasses\n✅ Private fields in subclasses - # fields belong to DECLARING class only; subclasses use parent\'s getters/setters/methods to interact with parent state\n✅ null - Object.create(null) = object with no prototype; no toString, no hasOwnProperty, no valueOf; used for pure dictionaries and manual prototype setup\n✅ Mixins - (Base) => class extends Base {}; compose multiple mixins: C extends M1(M2(M3(Base))); hook methods (doValidation) + Template Method pattern; instanceof doesn\'t recognize mixins\n✅ Liskov Substitution Principle - subclass must honour ALL parent contracts; BadSquare violates because width/height change independently; fix: flatten hierarchy, common abstract parent\n✅ Abstract classes - new.target === AbstractClass → throw; abstract methods → throw Error; Template Method pattern: abstract base calls abstract methods, concrete subclasses fill them in\n✅ Composition over inheritance - Stack should CONTAIN array, not extend Array; runtime flexibility via Strategy pattern; deep hierarchies → flatten with mixins; "is-a" test must pass\n✅ Symbol - Symbol.hasInstance customizes instanceof; duck-typing isinstance: check typeof instance.method === "function"; enables interface-style checks without prototype chain\n✅ super complete map - ① constructor: super(args); ② instance: super.method(); ③ static: super.staticMethod(); super is lexically bound - cannot change with .call/.bind',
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

export default function OOPInheritanceLessonPage() {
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
