import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is SOLID? - Five Principles for Maintainable OOP 🏛️',
    text: 'SOLID is an acronym for five design principles that make object-oriented software easier to understand, extend, and maintain over time. The term was popularized by Robert C. Martin ("Uncle Bob") in the early 2000s, building on ideas he and others had been writing about since the 1990s.\n\nThe five letters:\n  S - Single Responsibility Principle    - a class should have only one reason to change\n  O - Open/Closed Principle              - open for extension, closed for modification\n  L - Liskov Substitution Principle      - subtypes must be usable wherever the base type is expected\n  I - Interface Segregation Principle    - many small, focused interfaces beat one large one\n  D - Dependency Inversion Principle     - depend on abstractions, not concrete implementations\n\nWhy these five, together:\n  Robert Martin\'s original essays identified four "design smells" that make codebases painful:\n  RIGIDITY    - one change forces a cascade of changes elsewhere\n  FRAGILITY   - a change in one place breaks unrelated code\n  IMMOBILITY  - code is hard to reuse because it is too entangled with its surroundings\n  VISCOSITY   - doing things the "wrong" (hacky) way is easier than doing them the "right" way\n  Each SOLID principle is a targeted defence against one or more of these smells.\n\nSOLID is not a checklist to apply blindly everywhere:\n  These are PRINCIPLES, not laws of physics - they describe a direction to lean toward as code\n  grows and changes, not a mandatory shape every class must take from day one. A ten-line script\n  does not need five layers of abstraction. SOLID earns its value as complexity and the number\n  of contributors increase.',
    bullets: [
      '🏛️ SOLID = 5 principles popularized by Robert "Uncle Bob" Martin for maintainable OOP design',
      '🔡 S-O-L-I-D: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion',
      '🦠 Four design smells SOLID fights: rigidity, fragility, immobility, viscosity',
      '⚖️ Principles, not laws - apply them as complexity grows, not as a mandatory checklist for every file',
    ],
    tip: 'A useful way to read SOLID is as five different answers to the same underlying question: "where should the boundaries between parts of my system be drawn, and what should be allowed to know about what?" SRP draws boundaries around reasons to change. OCP draws a boundary between code that is stable and code that varies. LSP polices the boundary between a base type and its subtypes. ISP draws boundaries between roles a class plays. DIP draws a boundary between high-level policy and low-level detail. Once you see all five as boundary-drawing principles, they stop feeling like five unrelated rules and start feeling like one coherent way of thinking about structure.',
  },
  {
    type: 'theory',
    title: 'S - Single Responsibility Principle 1️⃣',
    text: 'The Single Responsibility Principle (SRP) states: a class should have only one reason to change. "Responsibility" here means an axis of change driven by a particular actor or stakeholder - not "does only one tiny thing" in a narrow literal sense.\n\nViolating SRP - one class, multiple reasons to change:\n  class Invoice {\n      calculateTotal()  { /* business: tax rules, discounts */ }\n      printToConsole()  { /* presentation: formatting for display */ }\n      saveToDatabase()  { /* persistence: SQL, connection handling */ }\n      emailToCustomer() { /* infrastructure: SMTP, templates */ }\n  }\n  // FOUR different reasons this class might need to change:\n  //   1. Finance team changes tax calculation rules\n  //   2. Design team changes how invoices are displayed\n  //   3. DBA team migrates from MySQL to PostgreSQL\n  //   4. Marketing team changes the email template\n  // Each of those teams touching THIS SAME FILE is a recipe for merge conflicts and accidental breakage.\n\nApplying SRP - one reason to change, per class:\n  class Invoice {                        // ONLY reason to change: invoice business rules\n      calculateTotal() { /* tax, discounts */ }\n  }\n  class InvoicePrinter {                  // ONLY reason to change: display formatting\n      print(invoice) { /* formatting */ }\n  }\n  class InvoiceRepository {               // ONLY reason to change: persistence technology\n      save(invoice) { /* SQL */ }\n  }\n  class InvoiceMailer {                   // ONLY reason to change: email delivery/template\n      send(invoice, customer) { /* SMTP */ }\n  }\n  // Now the finance team, design team, DBA, and marketing team each touch a DIFFERENT file.\n\nThe "actor" test for finding responsibilities:\n  Ask: "who would ask me to change this code, and why?" If you can name TWO DIFFERENT people or\n  teams who might request a change to the same class for unrelated reasons, that class has more\n  than one responsibility and is a candidate for splitting.',
    bullets: [
      '1️⃣ SRP: a class should have only ONE reason to change - not "do only one thing" literally',
      '🎭 "Reason to change" = a distinct actor/stakeholder who could request a change for an unrelated reason',
      '💥 Invoice doing calculation + printing + persistence + email = 4 teams editing one file = conflicts',
      '🧪 The actor test: "who would ask me to change this, and why?" - two different answers means split it',
    ],
    tip: 'SRP is the most frequently MISAPPLIED of the five principles, usually in the direction of over-splitting: turning every single method into its own one-method class "just in case." The actual test is about REASONS TO CHANGE driven by different stakeholders, not line count. A UserValidator class with five related validation methods (validateEmail, validatePassword, validateAge...) is usually fine as one class - they all change for the same reason (the validation team changes validation rules). Splitting it into five classes adds indirection without reducing coupling to any real, distinct actor.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Single Responsibility means a class should have only one __________ to change - one stakeholder or concern whose updates would require modifying that class.',
    codeParts: ['// SRP: a class should have only one __________ to change\n\n// VIOLATION - four different __________', "s to change in ONE class:\nclass Invoice {\n    calculateTotal()  { /* finance team's tax rules */ }\n    printToConsole()  { /* design team's display formatting */ }\n    saveToDatabase()  { /* DBA team's persistence technology */ }\n    emailToCustomer() { /* marketing team's email template */ }\n}\n\n// FIXED - one class per ", ':\nclass Invoice           { calculateTotal()  { /* ... */ } }\nclass InvoicePrinter    { print(invoice)    { /* ... */ } }\nclass InvoiceRepository { save(invoice)     { /* ... */ } }\nclass InvoiceMailer     { send(invoice, c)  { /* ... */ } }\n// Each class now has exactly one ', ' to change - and one team owns each file.'],
    answer: 'reason',
    tiles: ['reason', 'responsibility', 'feature', 'module'],
  },
  {
    type: 'theory',
    title: 'O - Open/Closed Principle 🔓',
    text: 'The Open/Closed Principle (OCP) states: software entities (classes, modules, functions) should be OPEN for extension but CLOSED for modification. You should be able to add new behaviour without editing code that already works and is already tested.\n\nViolating OCP - a growing switch statement:\n  class ShippingCalculator {\n      calculate(order, method) {\n          if (method === "standard")  return order.weight * 0.5;\n          if (method === "express")   return order.weight * 1.5;\n          if (method === "overnight") return order.weight * 3.0;\n          // Adding "drone" delivery means EDITING this method - risking the existing cases\n          throw new Error("Unknown shipping method");\n      }\n  }\n\nApplying OCP - polymorphism instead of branching:\n  class ShippingStrategy {\n      calculate(order) { throw new Error("must implement calculate()"); }\n  }\n  class StandardShipping extends ShippingStrategy {\n      calculate(order) { return order.weight * 0.5; }\n  }\n  class ExpressShipping extends ShippingStrategy {\n      calculate(order) { return order.weight * 1.5; }\n  }\n  class OvernightShipping extends ShippingStrategy {\n      calculate(order) { return order.weight * 3.0; }\n  }\n  class ShippingCalculator {\n      calculate(order, strategy) { return strategy.calculate(order); }   // never changes again\n  }\n\n  // Adding drone delivery - a BRAND NEW file, zero edits to existing tested code:\n  class DroneShipping extends ShippingStrategy {\n      calculate(order) { return order.weight * 5.0; }\n  }\n  calculator.calculate(order, new DroneShipping());   // works immediately\n\nWhy "closed for modification" matters:\n  StandardShipping, ExpressShipping, and ShippingCalculator are already tested and deployed.\n  Adding DroneShipping touches NONE of them - there is zero risk of breaking what already works.\n  Compare that to editing one giant if/else chain, where a typo in the new branch can break\n  the "standard" case that thousands of existing orders depend on.',
    bullets: [
      '🔓 OCP: open for EXTENSION (add new behaviour), closed for MODIFICATION (don\'t edit working code)',
      '🚫 Growing if/else or switch chains violate OCP - every new case risks the existing ones',
      '🧩 Strategy pattern: extract varying behaviour into interchangeable classes behind one interface',
      '✅ Add DroneShipping as a NEW file - ShippingCalculator and all existing strategies stay untouched',
    ],
    tip: 'OCP does not mean you can never modify a class again - it means the places most likely to change should be designed so that the common kind of change (adding a new variant) is an ADDITION, not an EDIT. You cannot make code closed for every conceivable future modification - that would require predicting the future perfectly. The practical version of OCP is: identify the axis along which your code is most likely to grow (new shipping methods, new payment providers, new file formats), and use polymorphism, strategy objects, or plugin-style registration along exactly that axis - while leaving the rest of the code as plain, ordinary, editable code.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In the Open/Closed Principle, new behaviour is added by writing a brand-new class that __________ a shared base, rather than editing the existing, already-tested code.',
    codeParts: ['// OCP: add new behaviour by writing a class that __________ the shared base -\n// never by editing code that already works:\n\nclass ShippingStrategy {\n    calculate(order) { throw new Error("must implement calculate()"); }\n}\n\nclass StandardShipping ', ' ShippingStrategy {\n    calculate(order) { return order.weight * 0.5; }\n}\nclass ExpressShipping ', ' ShippingStrategy {\n    calculate(order) { return order.weight * 1.5; }\n}\n\n// Adding drone delivery - a BRAND NEW class, zero edits to the two above:\nclass DroneShipping ', ' ShippingStrategy {\n    calculate(order) { return order.weight * 5.0; }\n}\n\nclass ShippingCalculator {\n    calculate(order, strategy) { return strategy.calculate(order); }   // never needs to change\n}'],
    answer: 'extends',
    tiles: ['extends', 'implements', 'calls', 'imports'],
  },
  {
    type: 'theory',
    title: 'L - Liskov Substitution Principle 🔄',
    text: 'The Liskov Substitution Principle (LSP), formulated by Barbara Liskov in 1987, states: if S is a subtype of T, any code written to work with T must continue to work correctly when given an S instead - without knowing or caring that the substitution happened.\n\nThe classic violation - Square "is-a" Rectangle, but breaks substitutability:\n  class Rectangle {\n      setWidth(w)  { this.width = w; }\n      setHeight(h) { this.height = h; }\n      area()       { return this.width * this.height; }\n  }\n  class Square extends Rectangle {\n      setWidth(w)  { this.width = w; this.height = w; }   // forces height to match - "helpful"?\n      setHeight(h) { this.width = h; this.height = h; }   // forces width to match - "helpful"?\n  }\n\n  function resizeAndCheck(rect) {\n      rect.setWidth(5);\n      rect.setHeight(10);\n      console.assert(rect.area() === 50, "Expected area 50");   // a totally reasonable assumption\n  }\n\n  resizeAndCheck(new Rectangle());   // ✅ passes - area is 50\n  resizeAndCheck(new Square());      // ❌ FAILS - area is 100! setHeight silently changed width too\n  // Square IS mathematically a rectangle, but Square the CLASS breaks code written for Rectangle.\n  // That is exactly what LSP forbids: Square is a bad subtype of Rectangle in this design.\n\nApplying LSP - model the actual contract, not just the math:\n  class Shape {\n      area() { throw new Error("must implement"); }\n  }\n  class Rectangle extends Shape {\n      constructor(width, height) { super(); this.width = width; this.height = height; }\n      area() { return this.width * this.height; }\n  }\n  class Square extends Shape {\n      constructor(side) { super(); this.side = side; }\n      area() { return this.side ** 2; }\n  }\n  // Neither class promises mutable setWidth/setHeight that the other can violate.\n  // Both honestly satisfy the SAME contract: "shape has an area()" - nothing more is assumed.\n\nLSP in terms of pre/postconditions:\n  A subtype OVERRIDING a method must NOT:\n    • Require MORE from the caller than the base type did (strengthened precondition)\n    • Promise LESS to the caller than the base type did (weakened postcondition)\n    • Throw NEW exceptions the caller could not have anticipated from the base type\n  Square.setHeight breaks this: callers of Rectangle never expected setHeight to silently mutate\n  width too - that is an unannounced side effect the base contract never promised.',
    bullets: [
      '🔄 LSP (Barbara Liskov, 1987): code written for a base type must work correctly with any subtype',
      '📐 Square extends Rectangle but overrides setWidth/setHeight to force both dimensions - breaks resizeAndCheck()',
      '🧮 Mathematically Square IS a Rectangle; as CLASSES with mutable setters, Square is NOT a valid substitute',
      '📜 Overriding rule: never demand MORE from callers, never promise LESS, never throw surprise exceptions',
    ],
    tip: 'The Rectangle/Square example is famous precisely because it shows that "is-a" in the English/mathematical sense is not the same as "is-a valid subtype" in OOP. The fix is rarely to abandon inheritance - it is to model the contract honestly. Here, the real problem is that Rectangle\'s public API promised independently mutable width and height, and Square cannot honor that promise without breaking its own invariant (width always equals height). Once both classes only promise area() - something both can deliver without surprises - the inheritance relationship becomes valid again.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "The classic Liskov example checks whether an object is an __________ of the expected base type - but LSP is really about whether substituting a subtype changes the program's BEHAVIOUR, not just whether that check passes.",
    codeParts: ["// LSP isn't satisfied just because obj __________ Rectangle returns true -\n// it's satisfied only if substituting the subtype doesn't change behaviour:\n\nfunction resizeAndCheck(rect) {\n    console.log(rect ", ' Rectangle);   // true for BOTH Rectangle and Square - the check alone proves nothing\n\n    rect.setWidth(5);\n    rect.setHeight(10);\n    console.assert(rect.area() === 50, "Expected area 50");\n}\n\nresizeAndCheck(new Rectangle());   // ✅ passes\nresizeAndCheck(new Square());      // ❌ fails - even though new Square() ', ' Rectangle is also true\n// Passing the ', ' check is necessary but NOT sufficient for LSP - behaviour must match too.'],
    answer: 'instanceof',
    tiles: ['instanceof', 'typeof', 'extends', 'in'],
  },
  {
    type: 'theory',
    title: 'I - Interface Segregation Principle 🔬',
    text: 'The Interface Segregation Principle (ISP) states: clients should not be forced to depend on methods they do not use. Prefer several small, role-specific interfaces over one large, "fat" interface that tries to cover every possible capability.\n\nViolating ISP - one fat interface for every kind of printer:\n  class MultiFunctionDevice {\n      print(doc) { throw new Error("must implement"); }\n      scan(doc)  { throw new Error("must implement"); }\n      fax(doc)   { throw new Error("must implement"); }\n  }\n  class BasicPrinter extends MultiFunctionDevice {\n      print(doc) { /* actually prints */ }\n      scan(doc)  { throw new Error("This printer cannot scan"); }   // ❌ forced to "implement" it\n      fax(doc)   { throw new Error("This printer cannot fax"); }    // ❌ forced to "implement" it\n  }\n  // Any code that receives a MultiFunctionDevice and calls .scan() might be calling a printer\n  // that throws - the type promised a capability that does not actually exist here.\n\nApplying ISP - small, focused roles:\n  class Printable { print(doc) { throw new Error("must implement"); } }\n  class Scannable { scan(doc)  { throw new Error("must implement"); } }\n  class Faxable   { fax(doc)   { throw new Error("must implement"); } }\n\n  // Mixins compose ONLY the capabilities a device actually has:\n  const WithScan = Base => class extends Base { scan(doc) { /* real scan logic */ } };\n  const WithFax  = Base => class extends Base { fax(doc)  { /* real fax logic */ } };\n\n  class BasicPrinter   extends Printable                       { print(doc) { /* prints */ } }\n  class OfficeAllInOne extends WithFax(WithScan(Printable))     { print(doc) { /* ... */ } }\n\n  // Code that only needs printing depends ONLY on Printable:\n  function printDocument(printable) { printable.print(myDoc); }   // works with EITHER device\n  // Code that only needs printing is never coupled to scan() or fax() existing at all.\n\nISP in TypeScript - explicit, compiler-checked segregation:\n  interface Printable { print(doc: Document): void; }\n  interface Scannable { scan(doc: Document): Promise<Document>; }\n  class OfficeAllInOne implements Printable, Scannable { /* must implement both, fully */ }',
    bullets: [
      '🔬 ISP: clients depend ONLY on the methods they actually use - no forced "fake" implementations',
      '🖨️ Fat interface: BasicPrinter forced to "implement" scan()/fax() by throwing - broken promise to callers',
      '🧩 Segregated roles: Printable, Scannable, Faxable - compose only the capabilities a device truly has',
      '✅ printDocument(printable) depends on Printable alone - never coupled to scan/fax existing at all',
    ],
    tip: 'ISP and the Single Responsibility Principle are closely related but operate at different levels: SRP is about why a CLASS changes; ISP is about why an INTERFACE (or, in JS, an implicit "shape" of expected methods) is depended upon. A fat MultiFunctionDevice interface changes for unrelated reasons - adding a new fax protocol should not force every Printable consumer to recompile or re-check their code. Splitting into Printable, Scannable, and Faxable means each consumer is coupled only to the slice of behaviour it actually relies on - the same "narrow the blast radius of change" instinct that drives SRP, just applied to the consumer side of a relationship instead of the class itself.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "In TypeScript, a class declares which contracts it fulfils with the __________ keyword - and following ISP means each contract listed there should be small and focused, so a class never has to fake methods it doesn't really support.",
    codeParts: ['// A class declares which small, focused contracts it fulfils with __________:\n\ninterface Printable { print(doc: Document): void; }\ninterface Scannable { scan(doc: Document): Promise<Document>; }\ninterface Faxable   { fax(doc: Document): void; }\n\nclass BasicPrinter ', ' Printable {\n    print(doc) { /* prints - and ONLY prints */ }\n}\n\nclass OfficeAllInOne ', ' Printable, Scannable, Faxable {\n    print(doc) { /* ... */ }\n    scan(doc)  { /* ... */ }\n    fax(doc)   { /* ... */ }\n}\n\n// BasicPrinter never has to fake scan() or fax() - it only ', 's the ONE contract it actually fulfils.'],
    answer: 'implements',
    tiles: ['implements', 'extends', 'interface', 'class'],
  },
  {
    type: 'theory',
    title: 'D - Dependency Inversion Principle 🔼',
    text: 'The Dependency Inversion Principle (DIP) states: high-level modules (business logic) should not depend on low-level modules (technical detail). Both should depend on an abstraction sitting between them - and that abstraction should be owned by the high-level side.\n\nViolating DIP - business logic tightly coupled to a concrete technology:\n  class OrderService {\n      #mailer = new SendGridMailer();   // ❌ OrderService directly creates a CONCRETE class\n\n      async placeOrder(order) {\n          await this.#save(order);\n          await this.#mailer.send(order.customerEmail, "Your order is confirmed!");\n      }\n  }\n  // Switching from SendGrid to Mailchimp means EDITING OrderService.\n  // Unit-testing placeOrder() means real network calls to SendGrid unless heavily mocked.\n\nApplying DIP - depend on an abstraction, inject the concrete detail:\n  class NotificationSender {                  // the ABSTRACTION both sides depend on\n      send(to, message) { throw new Error("must implement"); }\n  }\n  class SendGridMailer extends NotificationSender {\n      send(to, message) { /* real SendGrid API call */ }\n  }\n  class FakeNotificationSender extends NotificationSender {\n      sent = [];\n      send(to, message) { this.sent.push({ to, message }); }   // records instead of sending\n  }\n\n  class OrderService {\n      #sender;\n      constructor(sender) { this.#sender = sender; }   // ← INJECTED, not created internally\n\n      async placeOrder(order) {\n          await this.#save(order);\n          await this.#sender.send(order.customerEmail, "Your order is confirmed!");\n      }\n  }\n\n  // PRODUCTION wiring:\n  const service = new OrderService(new SendGridMailer());\n\n  // TEST wiring - no network calls, fully deterministic:\n  const fakeSender  = new FakeNotificationSender();\n  const testService = new OrderService(fakeSender);\n  await testService.placeOrder(sampleOrder);\n  console.assert(fakeSender.sent.length === 1);   // verify behaviour without touching SendGrid\n\nThe inversion, visualised:\n  WITHOUT DIP:  OrderService  →  SendGridMailer                (high depends directly on low)\n  WITH DIP:     OrderService  →  NotificationSender  ←  SendGridMailer\n                                  (both depend on the abstraction in the middle - neither on the other)',
    bullets: [
      '🔼 DIP: high-level business logic depends on an ABSTRACTION, never directly on a concrete technology',
      '💉 Constructor injection: new OrderService(sender) - the dependency is PASSED IN, not created inside',
      '🧪 Swap SendGridMailer for FakeNotificationSender in tests - zero network calls, fully deterministic',
      '🔄 Switching email providers means writing a new class - OrderService itself never changes',
    ],
    tip: 'Dependency Inversion and Dependency Injection are often confused. DIP is the DESIGN PRINCIPLE - "depend on abstractions, not concrete classes." Dependency Injection is the TECHNIQUE most commonly used to satisfy that principle - "pass the concrete implementation in from outside, usually via the constructor." You can technically do dependency injection without fully satisfying DIP (injecting a concrete SendGridMailer instead of an abstract NotificationSender still lets you swap instances, but OrderService\'s own code still mentions SendGridMailer by name). True DIP requires that the high-level class\'s source code never references the low-level concrete class at all - only the abstraction.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Dependency Inversion is most often satisfied through constructor injection: the dependency is received as a parameter of the __________, rather than created with `new` inside the class that uses it.',
    codeParts: ['// DIP via constructor injection - the dependency arrives through the __________,\n// it is never created with `new` inside the class that uses it:\n\nclass NotificationSender {\n    send(to, message) { throw new Error("must implement"); }\n}\n\nclass OrderService {\n    #sender;\n    ', '(sender) {\n        this.#sender = sender;   // ← injected through the ', ', not hardcoded\n    }\n    async placeOrder(order) {\n        await this.#sender.send(order.customerEmail, "Order confirmed!");\n    }\n}\n\n// Swap implementations freely - OrderService\'s own code never changes:\nconst real = new OrderService(new SendGridMailer());\nconst test = new OrderService(new FakeNotificationSender());'],
    answer: 'constructor',
    tiles: ['constructor', 'static', 'this', 'new'],
  },
  {
    type: 'theory',
    title: 'How the Five Principles Work Together 🧩',
    text: 'SOLID principles are not five isolated rules - they reinforce each other, and a well-designed module usually satisfies several at once. Seeing them work together on one example makes the relationships concrete.\n\nA payment module that applies all five principles:\n  // S - PaymentService has ONE reason to change: payment orchestration logic.\n  // D - it depends on an ABSTRACTION (PaymentGateway), not a concrete provider.\n  class PaymentGateway {\n      charge(amountCents, token) { throw new Error("must implement"); }\n  }\n\n  // O - adding a new provider means a NEW class, never editing existing ones.\n  // L - every subtype honours the exact same contract: charge() resolves with a receipt\n  //     or rejects with a PaymentError - no provider silently behaves differently.\n  class StripeGateway extends PaymentGateway {\n      async charge(amountCents, token) { /* real Stripe call */ }\n  }\n  class PaypalGateway extends PaymentGateway {\n      async charge(amountCents, token) { /* real PayPal call */ }\n  }\n\n  // I - PaymentService only depends on the slice of behaviour it actually needs (charge),\n  //     not a fat interface also requiring refund(), payout(), webhookVerify(), etc.\n  class PaymentService {\n      #gateway;\n      constructor(gateway) { this.#gateway = gateway; }   // D - injected abstraction\n\n      async pay(order) {                                    // S - one responsibility\n          return this.#gateway.charge(order.totalCents, order.paymentToken);\n      }\n  }\n\n  const service = new PaymentService(new StripeGateway());   // swap to PaypalGateway anytime\n\nWhere the principles can pull against each other:\n  • ISP encourages MORE, SMALLER interfaces; OCP and DIP sometimes invite MORE classes (one per\n    variant + one abstraction). Taken to an extreme, you get "interface-itis" - dozens of tiny\n    files for a feature that only ever needed two implementations.\n  • SRP says "split when there are multiple reasons to change" - but splitting too early, before\n    a second reason has ever actually appeared, adds indirection for a need that may never arrive.\n  • The practical resolution: apply SOLID to the parts of the system that are ALREADY changing\n    often, or where a second implementation is CONCRETELY anticipated (a second payment provider\n    is already on the roadmap) - not everywhere, all the time, on principle alone.',
    bullets: [
      '🧩 One well-designed module typically satisfies several SOLID principles simultaneously, not just one',
      '💳 PaymentService: S (one responsibility) + D (depends on PaymentGateway abstraction) + O/L (new gateways = new subclasses, same contract)',
      '⚠️ Tension: ISP/DIP encourage more small classes; over-applied, this becomes "interface-itis" - too much indirection',
      '🎯 Practical rule: apply SOLID where change is ALREADY happening or CONCRETELY anticipated - not everywhere by default',
    ],
    tip: 'Robert Martin himself has written that SOLID principles should be applied where "the cost of applying them is justified by the rate of change" - code that genuinely never changes does not need to be open for extension, and a class that will only ever have one implementation does not need an abstraction injected via DIP just for the sake of it. Experienced engineers often write the FIRST version of a feature in a simple, direct, even slightly "violating" style, and then refactor toward SOLID specifically at the moment a second case, a second provider, or a second team actually shows up. That is usually a more honest and less wasteful way to apply these principles than predicting every future need upfront.',
  },
  {
    type: 'theory',
    title: 'Common Misconceptions and Pitfalls ⚠️',
    text: 'SOLID is widely taught but frequently misapplied. Knowing the common misconceptions helps you use the principles as intended rather than as dogma.\n\nMisconception 1 - "SRP means each class should have only one METHOD":\n  SRP is about REASONS TO CHANGE, not method count. A class with ten methods that all serve\n  the same actor and the same concern (e.g., ten validation rules owned by one validation team)\n  satisfies SRP perfectly well. Splitting it into ten one-method classes adds files, not clarity.\n\nMisconception 2 - "OCP means never edit a class again, ever":\n  OCP targets the axis of change you can reasonably anticipate (new shipping methods, new file\n  formats). It does not mean freezing every class forever - fixing an actual bug, or improving\n  an implementation detail that is genuinely private, is still completely normal and expected.\n\nMisconception 3 - "LSP is only about the classic Rectangle/Square example":\n  That example illustrates ONE kind of violation (mutable state breaking an invariant). LSP\n  violations also include: throwing a NEW exception type callers never expected, returning null\n  where the base type\'s contract guaranteed a value, or silently ignoring an argument the base\n  type\'s contract said it would honour.\n\nMisconception 4 - "ISP means TypeScript interfaces specifically":\n  ISP applies to ANY implicit contract - duck-typed JavaScript objects, abstract base classes,\n  even a function\'s parameter object shape. The principle is about the SIZE of any depended-upon\n  contract, not about a specific language keyword.\n\nMisconception 5 - "DIP means every class needs an injected dependency":\n  If a class truly will only ever have ONE implementation forever (a pure math utility, a value\n  object like Money), injecting an abstraction for it adds ceremony with zero practical benefit.\n  DIP earns its keep specifically where MULTIPLE implementations exist or are genuinely expected\n  (multiple payment providers, multiple storage backends, swapping real vs fake in tests).',
    bullets: [
      '⚠️ SRP ≠ "one method per class" - it is about reasons to change, driven by distinct actors',
      '⚠️ OCP ≠ "never touch this class again" - bug fixes and private implementation tweaks are still normal',
      '⚠️ LSP violations go beyond Rectangle/Square - new exception types, null where a value was promised, ignored arguments',
      '⚠️ DIP is not free - injecting an abstraction for a class with exactly one implementation forever adds ceremony with no payoff',
    ],
    tip: 'If you remember nothing else about misapplying SOLID, remember this: every one of these principles trades a small amount of UPFRONT complexity for a large amount of LATER flexibility. That trade is only worth making when the later flexibility is actually needed. Applying all five principles maximally to a small, stable, rarely-changing module is not "good architecture" - it is unnecessary complexity wearing architecture\'s clothes. The skill is not memorizing the five letters; it is judging, for each specific class, whether the flexibility each principle buys is worth its price right now.',
  },
  {
    type: 'theory',
    title: 'SOLID in the Real World - Frameworks and Libraries 🌍',
    text: 'SOLID principles show up constantly in the frameworks and libraries you already use - recognizing them there builds intuition for applying them in your own code.\n\nExpress.js middleware - Open/Closed in action:\n  app.use(cors());\n  app.use(express.json());\n  app.use(rateLimiter());\n  app.use(authMiddleware());\n  // Adding a new middleware = ONE new app.use() line. Express\'s core request-handling pipeline\n  // is never edited to support a new behaviour - it is CLOSED for modification, OPEN for extension.\n\nReact components - Interface Segregation in props:\n  function Avatar({ src, alt })       { /* only needs src + alt */ }\n  function UserCard({ user, onEdit }) { /* only needs user + onEdit */ }\n  // A well-designed component depends only on the props it actually uses - passing an entire\n  // giant "app state" object to every component (instead of the specific slice each needs)\n  // is the React equivalent of an ISP violation.\n\nNestJS / Angular - Dependency Inversion as a first-class framework feature:\n  @Injectable()\n  class OrderService {\n      constructor(private readonly paymentGateway: PaymentGateway) {}   // DIP - framework injects it\n  }\n  // The framework\'s dependency-injection CONTAINER reads the constructor\'s parameter types and\n  // automatically wires up a concrete implementation - DIP built directly into the platform.\n\nArray.prototype methods - Liskov Substitution, invisibly:\n  function sumAll(arr) { return arr.reduce((s, x) => s + x, 0); }\n  sumAll([1, 2, 3]);                  // works on a plain Array\n  sumAll(Int32Array.from([1, 2, 3])); // ALSO works - typed arrays substitute for plain arrays\n  // reduce() is specified generically enough that any array-like satisfying the same contract\n  // can be substituted - exactly the LSP guarantee, enforced by the language\'s own specification.\n\nPlugin systems - Open/Closed at the architecture level:\n  ESLint, Webpack, Babel, VS Code extensions - every one of these is built so that THIRD-PARTY\n  code can add capabilities (a new lint rule, a new bundler loader, a new editor feature) WITHOUT\n  ever touching the host application\'s own source code. That is OCP, scaled up to an entire\n  ecosystem of independent contributors.',
    bullets: [
      '🌍 Express middleware: app.use(newThing()) - OCP at the framework level, no core code edited',
      '⚛️ React props: components should depend only on the specific props they use - ISP in UI design',
      '💉 NestJS/Angular: constructor parameter types automatically wired by a DI container - DIP built into the platform',
      '🔌 Plugin ecosystems (ESLint, Webpack, VS Code): third parties extend the host without editing its source - OCP at scale',
    ],
    tip: 'Recognizing SOLID in frameworks you already use is one of the fastest ways to internalize the principles, because the frameworks have already done the hard design work for you - you just have to notice the SHAPE of what they did. Every time you write app.use(middleware()) or define an @Injectable() service, you are PARTICIPATING in someone else\'s OCP- or DIP-respecting architecture. Paying attention to how these systems let you, a third party, extend them safely is a direct lesson in how to design your own classes to be extended safely by your future self or your teammates.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding - you\'ve mastered the SOLID Principles at full depth!\n\n✅ What is SOLID - 5 principles (Robert "Uncle Bob" Martin); fights 4 design smells: rigidity, fragility, immobility, viscosity; principles to lean toward as complexity grows, not a mandatory checklist\n✅ S - Single Responsibility Principle - a class should have only one REASON to change, driven by a distinct actor/stakeholder; Invoice split into Invoice/InvoicePrinter/InvoiceRepository/InvoiceMailer; the actor test: "who would ask me to change this, and why?"\n✅ reason - the exact word in "only one reason to change"; SRP is not "one method per class" - it is about who/why, not line count\n✅ O - Open/Closed Principle - open for EXTENSION, closed for MODIFICATION; growing if/else chains violate OCP; Strategy pattern: ShippingStrategy + StandardShipping/ExpressShipping/DroneShipping - new variants are new files, never edits\n✅ extends - new shipping/payment classes extend a shared base instead of editing existing tested code; the mechanism that makes OCP concrete\n✅ L - Liskov Substitution Principle (Barbara Liskov, 1987) - subtypes must work correctly anywhere the base type is expected; classic Square extends Rectangle breaks resizeAndCheck() by forcing both dimensions; overriding rule: never demand more, promise less, or throw surprise exceptions\n✅ instanceof - passing an instanceof check is necessary but NOT sufficient for LSP; behaviour must match, not just the type check\n✅ I - Interface Segregation Principle - clients depend ONLY on methods they use; fat MultiFunctionDevice forces BasicPrinter to fake scan()/fax(); segregated Printable/Scannable/Faxable composed via mixins or implemented selectively\n✅ implements - TypeScript keyword declaring which small, focused contracts a class fulfils; BasicPrinter implements only Printable, never fakes scan/fax\n✅ D - Dependency Inversion Principle - high-level OrderService depends on NotificationSender abstraction, not concrete SendGridMailer; constructor injection swaps SendGridMailer for FakeNotificationSender in tests with zero network calls\n✅ constructor - where the injected dependency arrives; DIP is the principle, Dependency Injection is the technique that satisfies it\n✅ Principles working together - PaymentService example: S (one responsibility) + D (PaymentGateway abstraction) + O/L (new gateways, same contract) + I (only needs charge()); tension: over-applying ISP/DIP causes "interface-itis"\n✅ Common misconceptions - SRP ≠ one method per class; OCP ≠ never edit again; LSP violations beyond Rectangle/Square (new exceptions, null, ignored args); DIP not free for single-implementation classes\n✅ SOLID in the real world - Express middleware (OCP), React props (ISP), NestJS/Angular DI containers (DIP), Array.prototype generic methods (LSP), plugin ecosystems like ESLint/Webpack/VS Code (OCP at scale)',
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

export default function OOPSolidPrinciplesLessonPage() {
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
