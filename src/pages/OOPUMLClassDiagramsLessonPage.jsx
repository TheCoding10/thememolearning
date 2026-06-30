import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is UML? - A Visual Language for Software Design 🗺️',
    text: 'UML (Unified Modeling Language) is a standardized set of diagram notations for describing the structure and behaviour of object-oriented systems - independent of any particular programming language. It lets engineers communicate a design BEFORE a single line of code is written.\n\nWhere UML came from:\n  In the mid-1990s, three separate, competing notations existed for modeling OO systems: Grady\n  Booch\'s "Booch method," James Rumbaugh\'s "OMT" (Object Modeling Technique), and Ivar Jacobson\'s\n  "OOSE" (Object-Oriented Software Engineering). The three of them - nicknamed the "Three Amigos"\n  - joined Rational Software and merged their notations into ONE unified standard: UML.\n  In 1997, the OMG (Object Management Group) adopted UML as an official industry standard,\n  and it remains the OMG\'s standard today, now at version 2.5.\n\nThe two big families of UML diagrams:\n  STRUCTURAL diagrams - describe the STATIC shape of a system (what exists, how it is organized):\n      Class diagrams, Object diagrams, Component diagrams, Deployment diagrams, Package diagrams\n  BEHAVIOURAL diagrams - describe DYNAMIC behaviour (what happens, in what order):\n      Use Case diagrams, Sequence diagrams, Activity diagrams, State Machine diagrams\n  This lesson focuses on the single most widely used structural diagram: the CLASS DIAGRAM.\n\nWhy class diagrams are worth learning deeply:\n  • They are language-agnostic - the exact same diagram could become Java, Python, C++, or\n    TypeScript code; the notation describes DESIGN, not syntax.\n  • They communicate a design to non-programmers (architects, stakeholders) and programmers alike.\n  • Nearly every other OOP concept you have already learned - classes, attributes, methods,\n    visibility, inheritance, interfaces, composition - has a PRECISE, standardized visual symbol\n    in a class diagram. Learning the notation deepens your understanding of the concepts themselves.',
    bullets: [
      '🗺️ UML = standardized, language-agnostic notation for describing OO system structure and behaviour',
      '🤝 Created by the "Three Amigos" (Booch, Rumbaugh, Jacobson) in the mid-1990s; OMG standard since 1997',
      '🏗️ Structural diagrams (Class, Object, Component) vs Behavioural diagrams (Use Case, Sequence, Activity, State)',
      '🎯 This lesson\'s focus: the CLASS DIAGRAM - the most widely used structural diagram of all',
    ],
    tip: 'A common misconception is that UML is "extra work" layered on top of real programming. In practice, most professional engineers do not draw a complete, formal UML diagram for every class they write - but they DO use the vocabulary and mental model UML provides constantly, in whiteboard sketches, code review comments ("this should probably be composition, not aggregation"), and architecture documents. Learning UML precisely is less about producing perfect diagrams and more about gaining a shared, exact vocabulary for relationships between classes that you have already been using informally throughout this entire OOP course.',
  },
  {
    type: 'theory',
    title: 'Anatomy of a Class Box - Three Compartments 📦',
    text: 'A class in a UML class diagram is drawn as a rectangle divided into up to three horizontal compartments: the class NAME at the top, ATTRIBUTES in the middle, and OPERATIONS (methods) at the bottom.\n\nThe three-compartment class box:\n  ┌───────────────────────────────┐\n  │           BankAccount           │   ← compartment 1: class name (centered, bold)\n  ├───────────────────────────────┤\n  │ - balance: number                │   ← compartment 2: attributes\n  │ - owner: string                  │\n  ├───────────────────────────────┤\n  │ + deposit(amount: number): void  │   ← compartment 3: operations (methods)\n  │ + withdraw(amount: number): boolean │\n  │ + getBalance(): number           │\n  └───────────────────────────────┘\n\nThe exact same design, as real JavaScript:\n  class BankAccount {\n      #balance;            // matches "- balance: number"\n      #owner;               // matches "- owner: string"\n\n      deposit(amount)      { /* matches "+ deposit(amount: number): void" */ }\n      withdraw(amount)     { /* matches "+ withdraw(amount: number): boolean" */ }\n      getBalance()          { /* matches "+ getBalance(): number" */ }\n  }\n\nWhy the box is divided this way:\n  Anyone reading the diagram instantly knows WHAT KIND of information they are looking at, based\n  purely on which compartment it sits in - no need to read every line to tell an attribute from\n  an operation. Either compartment can be omitted if it is empty (a class with no attributes simply\n  has a two-compartment box: name, then operations).',
    bullets: [
      '📦 Class box = up to 3 compartments: NAME (top) → ATTRIBUTES (middle) → OPERATIONS (bottom)',
      '🏷️ The name compartment is centered and bold - always present, even if the other two are empty',
      '🔁 Direct mapping: attributes compartment ↔ class fields; operations compartment ↔ class methods',
      '✂️ Empty compartments can be omitted entirely - a class with no attributes is just name + operations',
    ],
    tip: 'When you are first learning to read class diagrams, it helps to mentally "compile" each box into the class it represents, exactly as shown in this slide. Once that translation becomes automatic, the diagram stops feeling like an abstract drawing and starts feeling like a compact, visual summary of code you could write directly. This is the entire point of UML: a faithful, structured shorthand for the class definitions and relationships you already know how to write.',
  },
  {
    type: 'theory',
    title: 'Visibility Modifiers - Who Can Access What 🔐',
    text: 'Every attribute and operation in a UML class diagram is prefixed with a single visibility symbol, indicating exactly who is allowed to access it. These four symbols map directly onto the access-control concepts from the Encapsulation lesson.\n\nThe four UML visibility symbols:\n  +   PUBLIC      - accessible from anywhere, by any other class\n  -   PRIVATE     - accessible ONLY from within the same class\n  #   PROTECTED   - accessible from the class itself AND its subclasses\n  ~   PACKAGE     - accessible from any class in the same package/module (less common; Java-style)\n\nMapping UML visibility onto real JavaScript:\n  UML SYMBOL    MEANING        JAVASCRIPT EQUIVALENT\n  +             public          a normal field/method - `balance` (no special syntax needed)\n  -             private         a true private field - `#balance` (enforced by the language itself)\n  #             protected       JavaScript has NO true protected keyword - only a NAMING CONVENTION\n                                 (e.g. `_balance`) signals "subclasses only," but it is not enforced\n  ~             package         JavaScript has NO package concept - closest equivalent is simply NOT\n                                 exporting something from a module, so only that file can use it\n\nA fully annotated example:\n  ┌───────────────────────────────┐\n  │           Employee              │\n  ├───────────────────────────────┤\n  │ - salary: number                 │   private - only Employee itself can read/write it\n  │ # employeeId: string             │   protected - Employee AND its subclasses (e.g. Manager)\n  │ + name: string                   │   public - anyone can read/write it directly\n  ├───────────────────────────────┤\n  │ + getSalary(): number            │   public - the controlled "window" onto the private salary\n  └───────────────────────────────┘',
    bullets: [
      '🔐 Four visibility symbols: + public, - private, # protected, ~ package',
      '🟢 + public ↔ a plain JS field/method; 🔴 - private ↔ a true #privateField, enforced by the language',
      '🟡 # protected ↔ JS has no real keyword - only a naming convention (e.g. _field), unenforced',
      '⚪ ~ package ↔ JS has no package concept - closest match is simply not exporting something from a module',
    ],
    tip: 'It is genuinely useful that JavaScript lacks a true "protected" keyword, because it forces you to confront a real limitation when translating # protected from a UML diagram (often drawn by someone modeling a Java or C# system) into JavaScript. The honest translation is: there is no enforced protected access in JS - you either use a plain public field/method (anyone can call it, including non-subclasses) or a true #private field (NO ONE outside the class can call it, not even subclasses). When you see # protected in a diagram for a JS project, treat it as a documented INTENTION ("subclasses only, please") rather than a guarantee the runtime will enforce.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'In UML class diagrams, the symbol __________ prefixing an attribute or operation means PRIVATE - accessible only from within the class itself, exactly like a JavaScript `#private` field.',
    codeParts: ['┌───────────────────────────────┐\n│           BankAccount           │\n├───────────────────────────────┤\n', ' balance: number                 // PRIVATE - same symbol as below\n', ' owner: string                   // PRIVATE - same symbol\n├───────────────────────────────┤\n+ deposit(amount: number): void\n+ getBalance(): number\n└───────────────────────────────┘\n\n// balance and owner both use the same ', ' symbol - matching JavaScript\'s #balance and #owner.'],
    answer: '-',
    tiles: ['-', '+', '#', '~'],
  },
  {
    type: 'theory',
    title: 'Attribute and Operation Notation - Reading the Full Syntax 📝',
    text: 'Beyond the visibility symbol, UML defines a precise, full syntax for writing out attributes and operations - including types, default values, and parameters - so a diagram can communicate exactly as much detail as the real code would.\n\nFull attribute syntax:\n  visibility name : type [= defaultValue]\n\n  - balance : number = 0          // private, type number, defaults to 0\n  + owner : string                // public, type string, no default shown\n  # createdAt : Date              // protected, type Date\n\nFull operation syntax:\n  visibility name(paramName : paramType, ...) : returnType\n\n  + deposit(amount : number) : void\n  + withdraw(amount : number) : boolean\n  + transferTo(target : BankAccount, amount : number) : void\n\nTwo special notations every UML diagram uses constantly:\n  UNDERLINED name      → a STATIC member (belongs to the class itself, not instances) -\n                          exactly the static keyword from the Static Members lesson:\n                          + totalAccounts : number     (shown underlined in real diagrams)\n                          + getInstance() : Database   (an underlined static method)\n\n  *italicized* name     → an ABSTRACT member - declared but not implemented, must be overridden:\n                          + *calculateArea()* : number  (shown in italics in real diagrams)\n                          The CLASS NAME itself is also italicized if the whole class is abstract.\n\nReading a fully-annotated box:\n  ┌───────────────────────────────┐\n  │         <<abstract>> Shape       │   ← «abstract» stereotype, name in italics\n  ├───────────────────────────────┤\n  │ # color : string                 │\n  ├───────────────────────────────┤\n  │ + *area()* : number              │   ← italics = abstract operation, must be overridden\n  │ + totalShapesCreated() : number  │   ← UNDERLINED = static operation (shown underlined for real)\n  └───────────────────────────────┘',
    bullets: [
      '📝 Attribute syntax: visibility name : type [= default] - e.g. "- balance : number = 0"',
      '📝 Operation syntax: visibility name(param : type) : returnType - e.g. "+ deposit(amount : number) : void"',
      '➖ UNDERLINED name = static member - belongs to the class itself, exactly like JS `static`',
      '🔤 *Italicized* name = abstract member (or abstract class) - declared, not implemented, must be overridden',
    ],
    tip: 'Because plain text cannot show real underlines or italics cleanly inside a code-style box, this lesson marks static members with the word UNDERLINED and abstract members with *asterisks* - but in any real UML diagramming tool (Lucidchart, draw.io, PlantUML, Visual Paradigm), these render as genuine underlined and italicized text. When you see an underlined member in a real diagram, your brain should immediately think "static - accessed via the class name, one shared copy." When you see italics, think "abstract - this exact class cannot be instantiated, or this exact method must be overridden by a subclass."',
  },
  {
    type: 'theory',
    title: 'Association - The Most Basic Relationship, Plus Multiplicity 🔗',
    text: 'An association is the simplest relationship between two classes: a plain line connecting two class boxes, meaning "objects of one class are connected to, or aware of, objects of the other." Associations are usually annotated with multiplicity and role names to say exactly HOW MANY and IN WHAT ROLE.\n\nA basic association:\n  ┌─────────────┐                    ┌─────────────┐\n  │  Professor   │ ───────────────── │    Course    │\n  └─────────────┘     teaches        └─────────────┘\n  // A plain line: a Professor is associated with a Course (and vice versa)\n\nAdding multiplicity - exactly how many on each end:\n  ┌─────────────┐  1            0..*  ┌─────────────┐\n  │  Professor   │ ───────────────── │    Course    │\n  └─────────────┘     teaches        └─────────────┘\n  // Read it from each end inward:\n  // "1"     next to Professor → each Course is taught by exactly 1 Professor\n  // "0..*"  next to Course    → each Professor teaches anywhere from 0 to many Courses\n\nThe full multiplicity vocabulary:\n  1        exactly one                0..1     zero or one (optional)\n  0..*  or  *    zero or more          1..*     one or more (at least one)\n  3        exactly three               2..5     between two and five, inclusive\n\nNavigability - does the arrow point one way, or is it open both ways?\n  Professor ────────────► Course      // Professor KNOWS about Course; Course does NOT know\n                                       // about Professor (a one-directional, navigable association)\n  Professor ───────────── Course      // no arrowhead = BIDIRECTIONAL - both classes hold a\n                                       // reference to each other\n\nMapping to real code - multiplicity becomes the SHAPE of a field:\n  class Course    { professor;        }   // multiplicity "1" → a single reference, not an array\n  class Professor { courses = [];     }   // multiplicity "0..*" → an array (or Set) of references',
    bullets: [
      '🔗 Association = a plain line between two classes - "is connected to / is aware of"',
      '🔢 Multiplicity (1, 0..1, *, 0..*, 1..*, exact ranges) - read from each end inward, toward the OTHER class',
      '➡️ An arrowhead shows navigability - which class actually holds a reference to the other',
      '🧬 Multiplicity directly predicts the field shape in code: "1" → a single reference; "0..*" → an array',
    ],
    tip: 'The most common mistake when reading multiplicity is reading it on the wrong side. The number written NEXT TO a class describes how many instances of THAT class can participate from the perspective of the OTHER end - it answers "for one instance on the other side, how many of THIS class can there be?" In the Professor–Course example, the "0..*" sits next to Course, and it answers the question "for one Professor, how many Courses can there be?" - not "how many Professors does a Course have." Always anchor the question at the OPPOSITE end from the number you are reading.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The notation written near each end of an association line - values like 1, 0..1, or * specifying how many instances may participate in the relationship - is called __________.',
    codeParts: ['// The number near each end of an association line is its __________:\n\n┌─────────────┐  1            0..*  ┌─────────────┐\n│  Professor   │ ───────────────── │    Course    │\n└─────────────┘     teaches        └─────────────┘\n\n// "1" is the ', ' next to Professor - each Course has exactly 1 Professor.\n// "0..*" is the ', ' next to Course - each Professor teaches 0 or more Courses.\n\nclass Course    { professor;     }   // ', ' "1"    → a single reference\nclass Professor { courses = []; }   // ', ' "0..*" → an array of references'],
    answer: 'multiplicity',
    tiles: ['multiplicity', 'visibility', 'navigability', 'stereotype'],
  },
  {
    type: 'theory',
    title: 'Aggregation vs Composition - Two Kinds of "Has-A" 💎',
    text: 'Both aggregation and composition describe a "whole/part" relationship - one class is made up of, or contains, instances of another. The crucial difference is OWNERSHIP and LIFECYCLE: does the part survive if the whole is destroyed?\n\nAggregation - a HOLLOW diamond - weak ownership, the part can outlive the whole:\n  ┌──────────────┐                    ┌─────────────┐\n  │  Department   │ ◇─────────────── │  Professor   │\n  └──────────────┘                    └─────────────┘\n  // A Department HAS Professors, but if the Department is dissolved, the Professors still\n  // exist - they can move to a different department. The hollow diamond sits on the WHOLE side.\n\nComposition - a FILLED diamond - strong ownership, the part dies with the whole:\n  ┌──────────────┐                    ┌─────────────┐\n  │     House      │ ◆─────────────── │     Room     │\n  └──────────────┘                    └─────────────┘\n  // A House is composed of Rooms. Destroy the House, and conceptually the Rooms cease to exist\n  // too - they have no independent identity outside their House. The filled diamond sits on\n  // the WHOLE side (the container), exactly like the hollow diamond does for aggregation.\n\nThe code-level tell - WHO calls `new`?\n  // COMPOSITION - the container CREATES its own parts; nothing external can substitute them:\n  class Car {\n      #engine;\n      constructor() {\n          this.#engine = new Engine();   // Car owns the WHOLE lifecycle of this Engine\n      }\n  }\n\n  // AGGREGATION - the part is created ELSEWHERE and simply handed in:\n  class Department {\n      #professors = [];\n      addProfessor(professor) {           // professor was constructed somewhere else entirely\n          this.#professors.push(professor);   // Department just HOLDS a reference to it\n      }\n  }\n\nWhy this distinction matters in real design:\n  Composition implies tighter coupling and simpler reasoning (the part\'s entire life is controlled\n  by the whole) - but less flexibility (you cannot reuse that exact Engine instance elsewhere).\n  Aggregation implies looser coupling and more flexibility (the same Professor can belong to\n  multiple departments, or be reassigned) - at the cost of needing to manage that object\'s\n  lifecycle separately, somewhere else in the system.',
    bullets: [
      '💎 Aggregation (hollow ◇ diamond): weak "has-a" - the part can exist independently of the whole',
      '🖤 Composition (filled ◆ diamond): strong "has-a" - the part\'s lifecycle is bound to the whole',
      '🏗️ Code tell: composition = container calls `new` itself; aggregation = the part is passed in from outside',
      '⚖️ Composition = simpler, tighter coupling; aggregation = looser coupling, more reuse/flexibility',
    ],
    tip: 'This distinction connects directly back to the Dependency Inversion and constructor-injection material from the SOLID Principles lesson. A class using COMPOSITION (creating its own dependency with `new` internally) is exactly the pattern DIP warns against for important, swappable dependencies - it is hard to test and hard to reconfigure. A class using AGGREGATION (receiving its parts via constructor injection) is exactly the DIP-friendly shape. In other words: composition is the right UML relationship for tightly-bound implementation details (a Car genuinely owns its specific Engine instance), while aggregation is the right relationship for anything you might want to substitute, share, or test with a fake - which is precisely when constructor injection is also the right code-level technique.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "When a class creates its own part inside its constructor - and that part has no meaningful existence once the container is destroyed - the relationship is called __________, shown in UML as a FILLED diamond.",
    codeParts: ['// __________ - the container CREATES its own part; the part dies with the container:\n\nclass Car {\n    #engine;\n    constructor() {\n        this.#engine = new Engine();   // Car owns the Engine\'s WHOLE lifecycle - this is ', '\n    }\n}\n\n// Compare to AGGREGATION - the part is constructed elsewhere and just handed in:\nclass Car2 {\n    #engine;\n    constructor(engine) {\n        this.#engine = engine;   // received from outside - weak ownership, NOT ', '\n    }\n}\n\n// UML: a FILLED ◆ diamond on the Car side means ', '; a hollow ◇ diamond would mean aggregation.'],
    answer: 'composition',
    tiles: ['composition', 'aggregation', 'association', 'inheritance'],
  },
  {
    type: 'theory',
    title: 'Generalization and Realization - Inheritance and Interfaces 🔼',
    text: 'UML has two distinct arrow notations that both use a HOLLOW (unfilled) triangle arrowhead, but differ in line style - and they map to the two different relationships you already know from code: `extends` and `implements`.\n\nGeneralization - a SOLID line with a hollow triangle - class inheritance, "is-a":\n  ┌─────────────┐                    ┌─────────────┐\n  │     Dog       │ ──────────▷       │   Animal      │\n  └─────────────┘                    └─────────────┘\n  // The hollow triangle points to the PARENT (the more general class). Solid line.\n  // In code: class Dog extends Animal { }\n\nRealization - a DASHED line with the SAME hollow triangle - interface implementation:\n  ┌─────────────┐                    ┌──────────────┐\n  │     Duck      │ ─ ─ ─ ─ ─ ▷       │ «interface»    │\n  └─────────────┘                    │   Flyable      │\n                                       └──────────────┘\n  // The hollow triangle points to the INTERFACE. Dashed line - signalling a LOOSER contract\n  // than inheritance: Duck promises to fulfil Flyable\'s methods, but inherits no implementation.\n  // In code: class Duck implements Flyable { fly() { ... } }\n\nWhy the SAME arrowhead, but different line styles:\n  Both relationships describe a class CONFORMING TO a more general type above it - that is why\n  they share the hollow triangle. The line style encodes HOW MUCH is inherited:\n  SOLID line (generalization)  → inherits BOTH the contract AND any concrete implementation\n  DASHED line (realization)     → inherits ONLY the contract (method signatures); zero implementation\n\nMultiple realization, single generalization:\n  A class can REALIZE (implement) many interfaces at once - dashed lines to each - but in most\n  mainstream OOP languages (Java, TypeScript, JavaScript via single-prototype-chain classes) a\n  class can only GENERALIZE (extend) exactly ONE parent class. The diagram makes this visible\n  immediately: count the solid hollow-triangle arrows (at most one) versus dashed ones (many).',
    bullets: [
      '🔼 Generalization: SOLID line + hollow triangle → "is-a", class inheritance (extends)',
      '🔽 Realization: DASHED line + hollow triangle → "implements", interface conformance, zero shared implementation',
      '🎯 Same arrowhead (hollow triangle) for both - only the LINE STYLE (solid vs dashed) differs',
      '🔢 At most ONE generalization arrow per class (single inheritance); MANY realization arrows allowed',
    ],
    tip: 'A quick way to remember which line style goes with which relationship: solid lines, throughout UML, generally mean "real, structural, always-there" relationships, while dashed lines mean "looser, contractual, or transient" relationships. Generalization is solid because a subclass IS, structurally and permanently, an instance of its parent type - it inherits real implementation. Realization is dashed because implementing an interface is a looser promise: "I conform to this shape," with zero inherited code. You will see this same solid-vs-dashed convention again in the next slide, when dependency (the loosest relationship of all) is drawn with a dashed line too.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: "A SOLID line with a hollow triangle arrowhead represents __________ - class inheritance, mapped directly to `extends` in code. The SAME hollow triangle on a DASHED line instead represents realization - interface implementation.",
    codeParts: ['// A SOLID line + hollow triangle = __________ (class inheritance, "is-a"):\n\n┌─────────────┐                    ┌─────────────┐\n│     Dog       │ ──────────▷       │   Animal      │   ← ', '\n└─────────────┘                    └─────────────┘\n// In code: class Dog extends Animal { }\n\n// A DASHED line + the SAME hollow triangle = realization (interface implementation):\n┌─────────────┐                    ┌──────────────┐\n│     Duck      │ ─ ─ ─ ─ ─ ▷       │ «interface»    │   ← realization, NOT ', '\n└─────────────┘                    │   Flyable      │\n                                     └──────────────┘\n// In code: class Duck implements Flyable { fly() { ... } }\n\n// At most ONE ', ' arrow per class (single inheritance) - but MANY realization arrows are allowed.'],
    answer: 'generalization',
    tiles: ['generalization', 'realization', 'aggregation', 'dependency'],
  },
  {
    type: 'theory',
    title: 'Dependency - The Weakest Relationship, "Uses-A" 〈┄┄┄〉',
    text: 'A dependency is the loosest, most transient relationship in UML: one class USES another, typically just for the duration of a single method call, WITHOUT storing a long-lived reference to it as a field. It is drawn as a dashed line with an open (non-triangular) arrowhead.\n\nDependency notation:\n  ┌──────────────────┐                    ┌─────────────────┐\n  │  OrderProcessor    │ ─ ─ ─ ─ ─ ─ ─ ─ ─ ▻ │  PaymentGateway   │\n  └──────────────────┘                    └─────────────────┘\n  // Dashed line, OPEN arrowhead (not the hollow triangle used for generalization/realization)\n\nAssociation vs Dependency - the key distinguishing question:\n  "Does the class STORE a reference to the other one as a field, for a long time?"\n  YES → ASSOCIATION (solid line) - e.g. a Course holds onto its professor field permanently\n  NO, only WITHIN one method → DEPENDENCY (dashed line) - e.g.:\n\n  class OrderProcessor {\n      process(order, gateway) {        // gateway arrives as a PARAMETER -\n          gateway.charge(order.total);  // used right here, then forgotten - never stored as a field\n      }\n  }\n  // OrderProcessor depends on PaymentGateway only for the duration of this ONE call.\n  // Compare to: class OrderProcessor { #gateway; constructor(gateway) { this.#gateway = gateway; } }\n  // - THAT version stores it permanently as a field, which is an ASSOCIATION, not a dependency.\n\nOther common sources of dependency arrows:\n  • A method\'s parameter type (as shown above)\n  • A local variable created and used inside one method, then discarded\n  • One class simply calling a STATIC method on another (Math.max(), MathUtils.square())\n  • A class that merely RETURNS another type from one of its methods, without storing it\n\nWhy "weakest" relationship matters for software design:\n  Dependencies are the easiest relationships to change, because nothing is stored long-term -\n  changing PaymentGateway\'s shape only affects the few methods that directly call it, not every\n  field and constructor across the whole class. Minimizing how many ASSOCIATIONS (permanent,\n  stored references) you create - and preferring dependencies where a transient interaction is\n  all that is actually needed - is a direct, practical way to reduce coupling in your designs.',
    bullets: [
      '〈┄┄┄〉 Dependency: dashed line, OPEN arrowhead - the loosest, most transient "uses-a" relationship',
      '❓ The test: does the class STORE a reference long-term (association) or just use it within ONE method (dependency)?',
      '📥 Common sources: a method parameter, a local variable, a static method call, a return type',
      '🪶 Weakest = easiest to change - minimizing permanent associations in favour of transient dependencies reduces coupling',
    ],
    tip: 'Dependency is frequently the relationship newer engineers forget to draw at all, because it feels "too small to matter" compared to a stored field. But dependency arrows are exactly what make a UML diagram useful for impact analysis: if you are about to change PaymentGateway\'s method signature, scanning a diagram for every incoming dependency AND association arrow tells you precisely which classes need to be checked - the dependency arrows just as much as the association arrows, even though no field is involved. Omitting them gives a falsely simple picture of how coupled your system actually is.',
  },
  {
    type: 'theory',
    title: 'Interfaces in UML - The «interface» Stereotype and Lollipop Notation 🍭',
    text: 'UML represents an interface in TWO common ways: the full class-box notation with a «interface» stereotype label, or a compact shorthand called "lollipop notation" - a small circle on a stick attached to the class that provides it.\n\nFull notation - «interface» stereotype on a class box:\n  ┌──────────────────┐\n  │   «interface»       │   ← the stereotype, in guillemets («»), labels this as an interface\n  │     Flyable          │\n  ├──────────────────┤\n  │ + fly() : void        │   ← interfaces typically have NO attributes, only abstract operations\n  │ + altitude() : number │     (every operation is implicitly abstract - no implementation shown)\n  └──────────────────┘\n\nLollipop notation - a compact shorthand, common in component/architecture diagrams:\n  ┌─────────┐\n  │   Duck    │──○ Flyable        ← the small circle ("lollipop") IS the Flyable interface;\n  └─────────┘                        Duck PROVIDES this interface to other classes\n\nInterface vs Abstract Class, side by side in UML:\n  «interface» STEREOTYPE:           *Abstract Class* (italicized name):\n    - no attributes (typically)        - CAN have attributes and concrete methods\n    - every operation is abstract      - SOME operations concrete, some abstract (italicized)\n    - a class can realize MANY         - a class can generalize (extend) only ONE\n    - dashed arrow (realization)       - solid arrow (generalization)\n  This mirrors exactly the Abstract Classes vs Interfaces material from the Abstraction lesson -\n  UML simply gives each of those two concepts its own precise, standardized visual symbol.\n\nWhy UML bothers with a separate notation for interfaces at all:\n  Distinguishing «interface» from a regular (even abstract) class at a GLANCE tells a reader\n  immediately: "this defines a pure contract, with zero shared implementation, and many unrelated\n  classes might realize it" - exactly the Interface Segregation Principle\'s spirit, made visible.',
    bullets: [
      '🍭 Interfaces shown two ways: full «interface» stereotype box, or compact lollipop (○) notation',
      '📋 Interfaces typically have NO attributes - only abstract operations, all implicitly unimplemented',
      '🆚 «interface»: many realizations allowed, dashed arrows; *Abstract class*: one generalization, solid arrow',
      '👁️ The stereotype lets a reader instantly recognize "pure contract" vs "partial shared implementation"',
    ],
    tip: 'Lollipop notation is worth recognizing even though it appears less often in class diagrams specifically - it is the standard way component diagrams and architecture diagrams show "this component provides this interface" (a filled lollipop/circle) and "this component requires this interface" (a half-circle "socket" notation, which plugs into another component\'s lollipop like a key into a socket). If you ever see two components connected by a circle plugging into a matching half-circle, you are looking at a provided interface satisfying a required interface - the architecture-diagram cousin of the realization arrow you just learned in class diagrams.',
  },
  {
    type: 'theory',
    title: 'Putting It All Together - Reading a Real Class Diagram 🧩',
    text: 'Real class diagrams combine every relationship from this lesson in one picture. Reading one fluently means recognizing each line style and arrowhead instantly, the same way you read punctuation in a sentence without consciously thinking about it.\n\nA small Library system, using every relationship type learned so far:\n  ┌───────────────┐                                    ┌──────────────────┐\n  │ «interface»      │ ◁ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ │      Book          │\n  │  Borrowable       │      realization (implements)    ├──────────────────┤\n  ├───────────────┤                                    │ - title : string    │\n  │ + checkOut() : void │                                │ - isbn : string     │\n  └───────────────┘                                    └──────────────────┘\n                                                                  ◆\n                                                                  │  composition\n                                                                  │  (Library OWNS its Books)\n  ┌───────────────┐         1                    0..*     ┌───┴──────────┐\n  │     Member       │ ◇──────────────────────────────── │    Library       │\n  └───────────────┘   aggregation (Members exist          └──────────────────┘\n          │              independently of the Library)               │\n          │ 0..*                                           ┌──────────┘\n          │            association: "borrows"              │ dependency\n          └─────────────────────────────────────────────▻ LateFeeCalculator\n                                                              (used only inside one method,\n                                                               never stored as a field)\n\nReading it relationship by relationship:\n  • Book REALIZES Borrowable (dashed, hollow triangle) - Book promises a checkOut() method\n  • Library is COMPOSED of Books (filled diamond) - destroy the Library, its Book records go too\n  • Library AGGREGATES Members (hollow diamond) - Members exist whether or not this Library does\n  • Member and Book have an ASSOCIATION ("borrows"), multiplicity 0..* on both ends - a member can\n    borrow many books, and a book can (over time) be borrowed by many different members\n  • Something in Library has a DEPENDENCY on LateFeeCalculator - used transiently, not stored\n\nThe payoff of fluent reading:\n  A new engineer can look at this single diagram and correctly predict: Book has a checkOut()\n  method (from the interface); Library\'s constructor probably creates Book instances directly;\n  Member objects are passed into Library from elsewhere; and there is a calculation step somewhere\n  that calls into a separate LateFeeCalculator - all without reading a single line of source code.',
    bullets: [
      '🧩 Real diagrams combine every relationship type studied: realization, composition, aggregation, association, dependency',
      '📚 Library system: Book realizes Borrowable; Library composes Books; Library aggregates Members',
      '🔢 Member↔Book "borrows" association, 0..* both ends - many-to-many, read independently at each end',
      '🎯 Fluent reading lets you predict code structure (constructors, fields, method calls) without seeing the source',
    ],
    tip: 'When you are first reading a dense diagram like this, work through it relationship by relationship rather than trying to absorb the whole picture at once - exactly as the breakdown above does. Pick one line, identify whether it is solid or dashed, identify the arrowhead shape (open arrow, hollow triangle, hollow diamond, filled diamond, or none), and only then read the multiplicity and role label near it. This systematic habit is far more reliable than trying to "just see" the meaning of a complex diagram all at once, and it is exactly the skill that becomes automatic with practice.',
  },
  {
    type: 'theory',
    title: 'Beyond Class Diagrams - Other UML Diagram Types, Briefly 📐',
    text: 'Class diagrams describe STATIC structure - what classes exist and how they relate. But software also has BEHAVIOUR over time, which class diagrams cannot show. UML has dedicated diagram types for that.\n\nSequence diagrams - objects interacting over TIME:\n  Professor          Course           Database\n     │                   │                  │\n     │── enroll(student) ─►                 │   each vertical line is a "lifeline" (one object);\n     │                   │── save(record) ──►   arrows are MESSAGES, read top-to-bottom as a timeline\n     │                   │ ◄── confirmed ────│\n     │ ◄── enrolled ─────│                  │\n  // Shows the EXACT order of method calls between specific objects - class diagrams cannot show this.\n\nUse Case diagrams - what a SYSTEM lets ACTORS do, at a high level:\n  (Student) ──── enroll in course ──── (Registration System)\n  (Student) ──── drop a course    ──── (Registration System)\n  // Stick figures (actors) connected to ovals (use cases) - the most business-facing UML diagram,\n  // often used in early requirements gathering, before any classes are designed at all.\n\nActivity diagrams - WORKFLOWS and business logic, like a structured flowchart:\n  [Start] → (Check inventory) → <in stock?> ─yes→ (Ship order) → [End]\n                                        └─no──→ (Backorder) → [End]\n  // Shows BRANCHING and PARALLEL steps in a process - useful for business logic, not just code.\n\nState Machine diagrams - the STATES an object can be in, and what triggers a transition:\n  [Pending] ──pay()──► [Paid] ──ship()──► [Shipped] ──deliver()──► [Delivered]\n      │                                                                  \n      └──cancel()──► [Cancelled]\n  // Useful for any object with a clear lifecycle (an Order, a connection, a game character).\n\nWhen to reach for each diagram type:\n  Designing the SHAPE of your classes and their relationships     → Class diagram (this lesson)\n  Designing the ORDER of calls between specific objects             → Sequence diagram\n  Gathering requirements from non-technical stakeholders             → Use Case diagram\n  Modeling a business process with branching/parallel steps          → Activity diagram\n  Modeling an object with a clear lifecycle of distinct states       → State Machine diagram',
    bullets: [
      '⏱️ Sequence diagrams: lifelines + messages over time - show the EXACT order of method calls',
      '🎭 Use Case diagrams: actors (stick figures) + use cases (ovals) - high-level, business-facing requirements',
      '🔀 Activity diagrams: structured flowcharts - branching/parallel business logic and workflows',
      '🔁 State Machine diagrams: states + transitions - for any object with a clear lifecycle (Order, Connection)',
    ],
    tip: 'In real engineering practice, class diagrams and sequence diagrams are by far the two most commonly drawn UML diagrams, because they answer the two questions engineers ask most often: "what is the shape of this system?" (class diagram) and "in what order do these specific objects talk to each other?" (sequence diagram). Use Case, Activity, and State Machine diagrams are extremely valuable for SPECIFIC situations - early requirements work, complex business workflows, and lifecycle-heavy objects respectively - but you will reach for them far less often than the two structural and behavioural workhorses just mentioned.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'UML has been an official industry standard maintained by the __________ since 1997, currently at version 2.5.',
    codeParts: ['// UML has been a standard maintained by the __________ since 1997:\n\n1994 - Booch, Rumbaugh, and Jacobson (the "Three Amigos") unify their separate notations\n1997 - the ', ' (Object Management Group) adopts UML as an official standard\n2005 - UML 2.0 released, with major additions to behavioural diagrams\nToday - UML 2.5 remains the current version, still maintained by the ', '\n\n// The ', ' also standardizes other specifications, such as CORBA and BPMN.'],
    answer: 'OMG',
    tiles: ['OMG', 'ISO', 'W3C', 'IEEE'],
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Wonderful - you\'ve mastered UML and Class Diagrams at full depth!\n\n✅ What is UML - standardized, language-agnostic notation; created by the "Three Amigos" (Booch, Rumbaugh, Jacobson), OMG standard since 1997; structural diagrams (Class, Object, Component) vs behavioural diagrams (Use Case, Sequence, Activity, State)\n✅ Class box anatomy - 3 compartments: Name (top) → Attributes (middle) → Operations (bottom); empty compartments can be omitted; direct mapping to real class fields and methods\n✅ Visibility modifiers - + public, - private, # protected, ~ package; JS has true #private but only naming-convention "protected" and no package concept at all\n✅ - (minus) - the UML symbol for PRIVATE, matching JavaScript\'s #privateField exactly\n✅ Attribute/operation syntax - "visibility name : type = default" and "visibility name(param : type) : returnType"; UNDERLINED = static member; *italicized* = abstract member or abstract class\n✅ Association and multiplicity - plain line = "is connected to"; multiplicity (1, 0..1, *, 0..*, 1..*, exact ranges) read from each end toward the OPPOSITE class; navigability arrows show which side holds the reference\n✅ multiplicity - the term for the 1 / 0..1 / * / 0..* notation on association lines; predicts whether a field is a single reference or an array\n✅ Aggregation vs Composition - hollow ◇ diamond (weak, part outlives whole) vs filled ◆ diamond (strong, part dies with whole); code tell: composition creates its own part with `new`, aggregation receives the part from outside\n✅ composition - strong "has-a"; the container owns the part\'s entire lifecycle, shown as a filled diamond\n✅ Generalization vs Realization - both use a hollow triangle arrowhead; SOLID line = generalization (extends, inherits implementation); DASHED line = realization (implements, contract only); single generalization, multiple realization allowed\n✅ generalization - solid line + hollow triangle; maps directly to `extends` and class inheritance\n✅ Dependency - dashed line, open arrowhead; the loosest "uses-a" relationship; a parameter, local variable, or static call - never a stored field; minimizing associations in favour of dependencies reduces coupling\n✅ Interfaces in UML - full «interface» stereotype box (no attributes, all abstract operations) vs compact lollipop (○) notation; many realizations allowed vs one generalization for abstract classes\n✅ Reading combined diagrams - a Library system example combining realization, composition, aggregation, association, and dependency in one picture; read systematically, one relationship at a time\n✅ Beyond class diagrams - Sequence (lifelines + messages over time), Use Case (actors + ovals), Activity (branching workflows), State Machine (states + transitions) - each answers a different design question\n✅ OMG - the Object Management Group, the standards body that has maintained UML since 1997, currently at version 2.5',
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

export default function OOPUMLClassDiagramsLessonPage() {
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
