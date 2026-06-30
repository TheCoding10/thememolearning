import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'OOP in Real Software - Beyond the Textbook 🌍',
    text: 'Textbook OOP teaches you Animal → Dog → GoldenRetriever. Real software looks completely different. Understanding the gap between classroom OOP and production OOP is what separates junior developers from senior ones.\n\nWhat textbook OOP looks like:\n  class Animal { speak() {} }\n  class Dog extends Animal { speak() { return "Woof"; } }\n  const dog = new Dog();\n  dog.speak();\n\nWhat production OOP actually looks like:\n  // A real Node.js backend service (simplified):\n  class UserService {\n      #repo; #cache; #mailer; #log; #events;\n\n      constructor({ repo, cache, mailer, log, events }) {\n          this.#repo   = repo;\n          this.#cache  = cache;\n          this.#mailer = mailer;\n          this.#log    = log;\n          this.#events = events;\n      }\n\n      async registerUser(dto) {\n          await this.#validateRegistration(dto);\n          const user  = User.create(dto);\n          await this.#repo.save(user);\n          await this.#cache.invalidate(`users:${user.email}`);\n          await this.#mailer.sendWelcome(user);\n          this.#events.emit("user.registered", { userId: user.id });\n          this.#log.info("User registered", { userId: user.id, email: user.email });\n          return user.toDTO();\n      }\n      async #validateRegistration(dto) {\n          if (await this.#repo.existsByEmail(dto.email))\n              throw new ConflictError(`Email ${dto.email} is already registered`);\n      }\n  }\n\nKey differences between textbook and production OOP:\n  TEXTBOOK               PRODUCTION\n  ─────────────────────────────────────────────────\n  1–2 responsibilities   1 focused responsibility per class\n  No dependencies        4–6 injected dependencies\n  Synchronous            Async/await throughout\n  No error handling      Typed errors, logging, retry\n  No encapsulation       Private # fields everywhere\n  No testing concerns    Designed for testability from day one\n  Standalone classes     Layers: Controller → Service → Repo\n  Simple inheritance     Composition + minimal inheritance\n\nWhere OOP appears in real software:\n  🖥️  BACKENDS:      Service layers, repositories, domain models, middleware\n  🎨  FRONTENDS:     Component classes, state machines, form validators\n  🗄️  DATABASES:     ORM models, migrations, query builders\n  🧪  TESTING:       Test doubles, factories, test containers\n  🎮  GAMES:         Entity systems, state machines, physics engines\n  🔧  DEVOPS/CLI:    Plugin architectures, command pattern, config parsers\n  📡  APIS:          GraphQL resolvers, REST controllers, gRPC stubs\n  🏗️  FRAMEWORKS:    Every framework you use is built with OOP internals',
    bullets: [
      '📚 Gap: textbook OOP = 1 dependency, synchronous; production OOP = 4–6 injected deps, async throughout',
      '🏗️  Production class: constructor receives repo/cache/mailer/log/events - all injected, all swappable',
      '🔄 Layers: HTTP request hits Controller → Service (business logic) → Repository (DB) → back up',
      '🌍 OOP is everywhere: backends, frontends, ORMs, games, CLI tools, testing frameworks, APIs',
    ],
    tip: 'The most important mental shift from textbook to production OOP is moving from "what does this class DO?" to "what does this class KNOW and what does it DELEGATE?" In production, a UserService shouldn\'t know how to send emails - it delegates to MailerService. It shouldn\'t know how to query the database - it delegates to UserRepository. It shouldn\'t know how to cache - it delegates to CacheService. A well-designed production class\'s constructor is a window into its entire responsibility surface: every constructor argument is a dependency; the number of dependencies tells you roughly how much the class is responsible for. Four to six injected dependencies is normal for a service class. More than eight is a signal the class is doing too much.',
  },
  {
    type: 'theory',
    title: 'The Layered Architecture - OOP\'s Most Common Real Pattern 🏛️',
    text: 'The vast majority of web backends use a layered architecture (also called n-tier or Clean Architecture). Each layer is implemented as a set of classes with a defined direction of dependency. Understanding this pattern is understanding how OOP organizes real applications.\n\nThe three core layers:\n  ┌──────────────────────────────────────────────────┐\n  │  PRESENTATION LAYER (Controllers/Routes/Handlers)\n  │  Receives HTTP request, validates input, formats output\n  │  Knows: HTTP, JSON, request/response, validation\n  │  Delegates to: Service Layer\n  ├──────────────────────────────────────────────────┤\n  │  SERVICE / APPLICATION LAYER (Services/Use Cases)\n  │  Orchestrates business workflows\n  │  Knows: business rules, domain objects\n  │  Delegates to: Repository Layer\n  ├──────────────────────────────────────────────────┤\n  │  DATA ACCESS LAYER (Repositories/DAOs)\n  │  Reads and writes to the database\n  │  Knows: SQL, ORM, DB schema\n  │  Delegates to: Database driver\n  └──────────────────────────────────────────────────┘\n\nA real Express.js example - tracing a POST /users request:\n  // 1. ROUTE (wires URL to controller method):\n  router.post("/users", authMiddleware, userController.create.bind(userController));\n\n  // 2. CONTROLLER - presentation layer:\n  class UserController {\n      #svc;\n      constructor(userService) { this.#svc = userService; }\n\n      async create(req, res, next) {\n          try {\n              const dto  = CreateUserDTO.from(req.body);  // validate + parse input\n              const user = await this.#svc.registerUser(dto);\n              res.status(201).json(user);                 // format output\n          } catch (err) {\n              next(err);  // pass to error middleware\n          }\n      }\n  }\n\n  // 3. SERVICE - business layer:\n  class UserService {\n      #repo; #mailer;\n      constructor(repo, mailer) { this.#repo = repo; this.#mailer = mailer; }\n\n      async registerUser(dto) {\n          if (await this.#repo.existsByEmail(dto.email))\n              throw new ConflictError("Email already in use");\n          const user = User.create(dto.name, dto.email, dto.password);\n          await this.#repo.save(user);\n          await this.#mailer.sendWelcome(user);\n          return user.toDTO();\n      }\n  }\n\n  // 4. REPOSITORY - data layer:\n  class UserRepository {\n      #db;\n      constructor(db) { this.#db = db; }\n\n      async save(user)              { await this.#db.query("INSERT INTO users ...", [user.id, user.name, user.email]); }\n      async findById(id)            { const r = await this.#db.query("SELECT * FROM users WHERE id=$1",[id]); return r ? User.fromRow(r) : null; }\n      async existsByEmail(email)    { const r = await this.#db.query("SELECT 1 FROM users WHERE email=$1",[email]); return !!r; }\n  }\n\n  // DEPENDENCY DIRECTION (enforced - never reversed):\n  // Controller → Service → Repository → Database',
    bullets: [
      '🏛️  Three layers: Controller (HTTP) → Service (business) → Repository (DB) - dependency only flows down',
      '📨 Request journey: POST /users → UserController.create → UserService.registerUser → UserRepository.save',
      '🔒 Each layer: knows only its own concerns; delegates the rest; never reaches two levels down',
      '🔄 Dependency rule: Controller knows Service; Service knows Repository; Repository knows DB; never reversed',
    ],
    tip: 'The "dependency direction" rule is crucial and often violated. If a Repository starts calling a Service method, or a Service starts formatting HTTP responses, the layers have mixed concerns and the architecture collapses. The practical enforcement: when you\'re writing a Repository class and you feel the urge to call a method from a Service class - stop. That logic belongs one layer up. Robert Martin\'s "Clean Architecture" formalizes this as the "Dependency Rule": dependencies point inward (from infrastructure toward domain), never outward. In the layered architecture, "inward" means toward the business logic, not toward HTTP or SQL.',
  },
  {
    type: 'theory',
    title: 'The Repository Pattern - OOP\'s Bridge to the Database 🗄️',
    text: 'The Repository pattern is one of the most universally adopted OOP patterns in real backends. It wraps data access (SQL, NoSQL, file system, external API) behind a clean collection-like interface - as if the data source were a simple array of domain objects.\n\nThe full production repository:\n  class UserRepository {\n      #db;\n      #log;\n\n      constructor(db, log) {\n          this.#db  = db;\n          this.#log = log;\n      }\n\n      // Collection-like reads:\n      async findById(id) {\n          this.#log.debug("findById", { id });\n          const row = await this.#db.queryOne(\n              "SELECT id, name, email, role, created_at FROM users WHERE id = $1 AND deleted_at IS NULL",\n              [id]\n          );\n          return row ? this.#mapToUser(row) : null;\n      }\n\n      async findByEmail(email) {\n          const row = await this.#db.queryOne(\n              "SELECT id, name, email, role, created_at FROM users WHERE LOWER(email) = LOWER($1) AND deleted_at IS NULL",\n              [email]\n          );\n          return row ? this.#mapToUser(row) : null;\n      }\n\n      async findAll({ page = 1, limit = 20, role, search } = {}) {\n          const offset     = (page - 1) * limit;\n          const conditions = ["deleted_at IS NULL"];\n          const params     = [];\n          if (role)   { conditions.push(`role = $${params.push(role)}`); }\n          if (search) { conditions.push(`name ILIKE $${params.push(`%${search}%`)}`); }\n          params.push(limit, offset);\n          const where = conditions.join(" AND ");\n          const rows  = await this.#db.query(\n              `SELECT id, name, email, role, created_at FROM users WHERE ${where} LIMIT $${params.length - 1} OFFSET $${params.length}`,\n              params\n          );\n          return rows.map(r => this.#mapToUser(r));\n      }\n\n      // Mutations:\n      async save(user) {\n          await this.#db.query(\n              `INSERT INTO users (id, name, email, password_hash, role, created_at)\n               VALUES ($1, $2, $3, $4, $5, $6)\n               ON CONFLICT (id) DO UPDATE SET name=$2, email=$3, role=$5`,\n              [user.id, user.name, user.email, user.passwordHash, user.role, user.createdAt]\n          );\n      }\n\n      async softDelete(id) {\n          await this.#db.query(\n              "UPDATE users SET deleted_at = NOW() WHERE id = $1",\n              [id]\n          );\n      }\n\n      // Private: DB row → domain object mapping:\n      #mapToUser(row) {\n          return new User(row.id, row.name, row.email, row.role, row.created_at);\n      }\n  }',
    bullets: [
      '🗄️  Repository = collection-like interface; findById/findAll/save/delete; callers never see SQL',
      '🔄 #mapToUser: private method converts raw DB row → domain User object; one mapping place',
      '🔍 Flexible queries: findAll({ page, limit, role, search }) - filter params built safely; no SQL injection',
      '✅ Testability: swap db injection for InMemory fake → all callers tested without a real database',
    ],
    tip: 'The `ON CONFLICT (id) DO UPDATE` pattern in the save() method implements "upsert" - insert if new, update if exists. This lets the repository use a single save() method whether the user is new or already persisted, matching the collection analogy: you just "put" an item in the collection and don\'t need to know if it was already there. This is the Active Record pattern\'s save() method brought into the Repository pattern. The key advantage over separate insert() and update() methods: the Service layer doesn\'t need to know whether a user already exists in the database - it just calls save(). The database upsert handles the distinction.',
  },
  {
    type: 'theory',
    title: 'The Service Layer - Where Business Logic Actually Lives 🧠',
    text: 'The Service layer is the heart of a real application. It contains all the business rules - the "what this application does" separate from "how it talks to the database" (repository) and "how it talks to the network" (controller).\n\nA complete production service class:\n  class OrderService {\n      #orderRepo; #productRepo; #userRepo;\n      #paymentGateway; #inventoryService; #mailer; #events; #log;\n\n      constructor(deps) {\n          this.#orderRepo        = deps.orderRepo;\n          this.#productRepo      = deps.productRepo;\n          this.#userRepo         = deps.userRepo;\n          this.#paymentGateway   = deps.paymentGateway;\n          this.#inventoryService = deps.inventoryService;\n          this.#mailer           = deps.mailer;\n          this.#events           = deps.events;\n          this.#log              = deps.log;\n      }\n\n      async placeOrder(customerId, items) {\n          // 1. Load domain objects:\n          const customer = await this.#userRepo.findById(customerId);\n          if (!customer) throw new NotFoundError(`Customer ${customerId} not found`);\n\n          // 2. Build order domain object (business rules applied in constructor):\n          const products = await Promise.all(items.map(i => this.#productRepo.findById(i.productId)));\n          const order    = Order.create(customer, items, products);\n\n          // 3. Reserve inventory (can throw InsufficientInventoryError):\n          await this.#inventoryService.reserve(order.lineItems);\n\n          // 4. Charge payment (can throw PaymentDeclinedError):\n          let payment;\n          try {\n              payment = await this.#paymentGateway.charge(customer.paymentMethod, order.total);\n          } catch (err) {\n              await this.#inventoryService.release(order.lineItems);  // rollback reservation\n              throw err;\n          }\n\n          // 5. Persist:\n          order.confirm(payment.transactionId);\n          await this.#orderRepo.save(order);\n\n          // 6. Side effects (non-critical - failures don\'t abort the order):\n          await this.#mailer.sendOrderConfirmation(customer, order).catch(e =>\n              this.#log.warn("Failed to send confirmation email", { orderId: order.id, err: e.message })\n          );\n          this.#events.emit("order.placed", { orderId: order.id, customerId, total: order.total });\n          this.#log.info("Order placed", { orderId: order.id, customerId, total: order.total });\n\n          return order.toDTO();\n      }\n  }',
    bullets: [
      '🧠 Service = business logic coordinator: loads domain objects, applies rules, persists, emits events',
      '🔄 Compensation: if payment fails → release inventory reservation (manual rollback for multi-step workflows)',
      '⚡ Non-critical side effects: email failure is logged and swallowed - order still succeeds without it',
      '📦 Returns DTO: order.toDTO() - plain data for the controller; domain object stays inside the service',
    ],
    tip: 'The "non-critical side effect" pattern (sending email with .catch()) is a real production decision. Sending a confirmation email is important but not critical - if the email server is temporarily down, you don\'t want to roll back a successfully paid order. The order IS placed; the email failure is a separate concern. Logging the failure at WARN level ensures it\'s visible for monitoring without aborting the transaction. In production systems, you\'d also push failed emails to a retry queue (Redis/SQS) so they eventually get delivered. This pattern - "best effort side effects" - appears constantly in real service classes.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ operator pauses execution of an async function until a Promise resolves, then returns its resolved value. In real OOP service and repository classes, nearly every database call, network request, and file operation is prefixed with __________ - it\'s the heartbeat of modern JavaScript backend code.',
    codeParts: ['// Production repository - __________ on every I/O operation:\n\nclass ProductRepository {\n    #db;\n    #cache;\n    constructor(db, cache) { this.#db = db; this.#cache = cache; }\n\n    async findById(id) {\n        // Try cache first:\n        const cached = ', ' this.#cache.get(`product:${id}`);\n        if (cached) return cached;\n\n        // Cache miss - hit the database:\n        const row = ', ' this.#db.queryOne(\n            "SELECT id, sku, name, price, stock_qty FROM products WHERE id = $1",\n            [id]\n        );\n        if (!row) return null;\n\n        const product = Product.fromRow(row);\n        ', ' this.#cache.set(`product:${id}`, product, 300);  // TTL 5 minutes\n        return product;\n    }\n\n    async findBySku(sku) {\n        const row = ', ' this.#db.queryOne(\n            "SELECT id, sku, name, price, stock_qty FROM products WHERE UPPER(sku) = UPPER($1)",\n            [sku]\n        );\n        return row ? Product.fromRow(row) : null;\n    }\n\n    async decrementStock(productId, qty) {\n        const result = ', ' this.#db.queryOne(\n            `UPDATE products\n             SET stock_qty = stock_qty - $2\n             WHERE id = $1 AND stock_qty >= $2\n             RETURNING id, stock_qty`,\n            [productId, qty]\n        );\n        if (!result) throw new InsufficientStockError(productId, qty);\n        ', ' this.#cache.delete(`product:${productId}`);  // invalidate stale cache\n        return result.stock_qty;\n    }\n\n    async save(product) {\n        ', ' this.#db.query(\n            `INSERT INTO products (id, sku, name, price, stock_qty)\n             VALUES ($1, $2, $3, $4, $5)\n             ON CONFLICT (id) DO UPDATE SET name=$3, price=$4, stock_qty=$5`,\n            [product.id, product.sku, product.name, product.price, product.stockQty]\n        );\n        ', ' this.#cache.delete(`product:${product.id}`);\n    }\n}'],
    answer: 'await',
    tiles: ['await', 'async', 'defer', 'resolve'],
  },
  {
    type: 'theory',
    title: 'OOP in Express.js - Real Node.js Backend Architecture 🚂',
    text: 'Express.js is the most widely used Node.js backend framework. While Express itself is function-based, production Express applications almost universally use classes to organize controllers, services, and repositories. Here\'s how real Express + OOP looks.\n\nController class:\n  class PostController {\n      #svc;\n      constructor(postService) { this.#svc = postService; }\n\n      // CRUD handlers - each thin: validate input, call service, format output:\n      async list(req, res, next) {\n          try {\n              const { page = 1, limit = 20, tag, authorId } = req.query;\n              const result = await this.#svc.listPosts({ page: +page, limit: +limit, tag, authorId });\n              res.json({ data: result.posts, meta: { page: +page, total: result.total } });\n          } catch (err) { next(err); }\n      }\n      async getOne(req, res, next) {\n          try {\n              const post = await this.#svc.getPost(req.params.id);\n              if (!post) return res.status(404).json({ error: "Post not found" });\n              res.json(post);\n          } catch (err) { next(err); }\n      }\n      async create(req, res, next) {\n          try {\n              const dto  = CreatePostDTO.validate(req.body);  // throws ValidationError on bad input\n              const post = await this.#svc.createPost(req.user.id, dto);\n              res.status(201).json(post);\n          } catch (err) { next(err); }\n      }\n      async update(req, res, next) {\n          try {\n              const dto  = UpdatePostDTO.validate(req.body);\n              const post = await this.#svc.updatePost(req.params.id, req.user.id, dto);\n              res.json(post);\n          } catch (err) { next(err); }\n      }\n      async delete(req, res, next) {\n          try {\n              await this.#svc.deletePost(req.params.id, req.user.id);\n              res.status(204).send();\n          } catch (err) { next(err); }\n      }\n  }\n\nRouter registration:\n  function createPostRouter(deps) {\n      const controller = new PostController(deps.postService);\n      const router     = express.Router();\n\n      router.get("/",           auth, controller.list.bind(controller));\n      router.get("/:id",        auth, controller.getOne.bind(controller));\n      router.post("/",          auth, controller.create.bind(controller));\n      router.patch("/:id",      auth, controller.update.bind(controller));\n      router.delete("/:id",     auth, controller.delete.bind(controller));\n\n      return router;\n  }\n\nError handling middleware (a class-based approach):\n  class ErrorHandler {\n      handle(err, req, res, next) {\n          if (err instanceof ValidationError)  return res.status(400).json({ error: err.message, fields: err.fields });\n          if (err instanceof NotFoundError)    return res.status(404).json({ error: err.message });\n          if (err instanceof ConflictError)    return res.status(409).json({ error: err.message });\n          if (err instanceof UnauthorizedError) return res.status(401).json({ error: "Unauthorized" });\n          console.error("Unhandled error:", err);\n          res.status(500).json({ error: "Internal server error" });\n      }\n  }',
    bullets: [
      '🚂 Controller = thin: validate input → call service → format response; NO business logic',
      '🔒 .bind(controller): required when passing a method as a callback; preserves `this` context',
      '❌ Error middleware: classifies error types (Validation/NotFound/Conflict) → appropriate HTTP status',
      '📦 DTO class: CreatePostDTO.validate(req.body) - validates and parses in one step; throws on bad input',
    ],
    tip: 'The `.bind(controller)` calls are a real source of bugs for developers new to OOP in JavaScript. When you write `router.get("/", controller.list)`, Express calls the function without `this` - so inside `list`, `this` is undefined (in strict mode) and `this.#svc` throws. The fix is `.bind(controller)`, which creates a new function permanently bound to the controller instance. Modern alternatives: arrow function class fields (`list = async (req, res, next) => { ... }`) automatically bind `this` to the instance, avoiding the need for `.bind()` at the call site. Many production Express codebases use this pattern.',
  },
  {
    type: 'theory',
    title: 'OOP in Frontend - React, Angular, Vue, and the DOM 🎨',
    text: 'Frontend OOP looks different from backend OOP, but the principles are identical. The DOM API itself is a massive OOP hierarchy. React, Angular, and Vue all use OOP patterns - just with different syntax and idioms.\n\nThe DOM as OOP (you use it every day):\n  // The DOM is a deep class hierarchy:\n  EventTarget\n  └── Node\n      └── Element\n          └── HTMLElement\n              ├── HTMLDivElement\n              ├── HTMLButtonElement      // button element\n              ├── HTMLInputElement       // input element\n              └── HTMLFormElement        // form element\n\n  const btn = document.createElement("button");  // new HTMLButtonElement()\n  btn instanceof HTMLButtonElement;  // true\n  btn instanceof HTMLElement;        // true (IS-A)\n  btn instanceof Element;            // true (IS-A)\n  btn instanceof EventTarget;        // true (IS-A)\n  btn.addEventListener("click", handler);  // inherited from EventTarget\n\nAngular - full OOP class model:\n  @Injectable({ providedIn: "root" })\n  class UserService {\n      constructor(private http: HttpClient, private auth: AuthService) {}\n\n      getUsers(): Observable<User[]> {\n          return this.http.get<User[]>("/api/users").pipe(\n              map(rows => rows.map(r => User.fromJSON(r))),\n              catchError(err => this.handleError(err))\n          );\n      }\n      private handleError(err: HttpErrorResponse): Observable<never> {\n          console.error("API error", err);\n          return throwError(() => new AppError(err.message));\n      }\n  }\n  // Angular uses constructor injection natively - @Injectable is a class decorator\n  // Services are Singletons by default (providedIn: "root")\n\nReact - OOP via custom hooks (function + closure = same as a class):\n  // Custom hooks ARE composition - same concept as functional mixins:\n  function useUserForm(userId) {\n      const [user, setUser]     = useState(null);\n      const [errors, setErrors] = useState({});\n      const [saving, setSaving] = useState(false);\n\n      useEffect(() => {\n          userService.findById(userId).then(setUser);\n      }, [userId]);\n\n      const validate = (data) => {\n          const errs = {};\n          if (!data.name?.trim())         errs.name  = "Name is required";\n          if (!data.email?.includes("@")) errs.email = "Invalid email";\n          return errs;\n      };\n\n      const save = async (formData) => {\n          const errs = validate(formData);\n          if (Object.keys(errs).length) return setErrors(errs);\n          setSaving(true);\n          try {\n              const updated = await userService.update(userId, formData);\n              setUser(updated);\n          } finally { setSaving(false); }\n      };\n\n      return { user, errors, saving, save };\n  }\n  // useUserForm encapsulates state + behaviour - conceptually a class in functional form',
    bullets: [
      '🌐 DOM IS OOP: HTMLButtonElement → HTMLElement → Element → Node → EventTarget; you use it every day',
      '🅰️  Angular: constructor injection natively; @Injectable classes; @Component classes; full OOP model',
      '⚛️  React hooks: useState + logic = class in functional form; useUserForm encapsulates state + behaviour',
      '🔄 Same principles: dependency injection, encapsulation, single responsibility - different syntax',
    ],
    tip: 'React\'s transition from class components to hooks is a fascinating OOP story. Class components (extending React.Component) were full OOP: constructor for initialization, lifecycle methods for setup/teardown, this.state for encapsulated state. Hooks achieved the same encapsulation goals without inheritance: useState replaces this.state, useEffect replaces componentDidMount/componentDidUpdate, custom hooks replace the mixin pattern. The data shows that hooks produce smaller, more composable, and easier-to-test code than class components. But the CONCEPTS are identical - encapsulation, composition, and single responsibility apply equally to both. React didn\'t abandon OOP; it found a better way to implement OOP principles.',
  },
  {
    type: 'theory',
    title: 'OOP in ORMs - How Objects Map to Databases 🗺️',
    text: 'Object-Relational Mappers (ORMs) are the most direct application of OOP to databases. They let you work with JavaScript objects (User, Order, Product) instead of SQL rows and JOIN results. Understanding how ORMs work illuminates both OOP and databases.\n\nMongoose (MongoDB ORM) - Schema and Model:\n  import mongoose from "mongoose";\n\n  // Schema defines the shape (like a class definition):\n  const userSchema = new mongoose.Schema({\n      name:      { type: String, required: true, trim: true, minlength: 2 },\n      email:     { type: String, required: true, unique: true, lowercase: true, match: /.+@.+/ },\n      role:      { type: String, enum: ["user", "admin", "moderator"], default: "user" },\n      createdAt: { type: Date, default: Date.now },\n      posts:     [{ type: mongoose.Schema.Types.ObjectId, ref: "Post" }],  // relation\n  });\n\n  // Instance methods (like class methods):\n  userSchema.methods.toSafeObject = function() {\n      const { _id, name, email, role } = this;\n      return { id: _id.toString(), name, email, role };\n  };\n  // Static methods (like class static methods):\n  userSchema.statics.findByEmail = function(email) {\n      return this.findOne({ email: email.toLowerCase() });\n  };\n  // Middleware (like lifecycle hooks):\n  userSchema.pre("save", async function() {\n      if (this.isModified("password")) {\n          this.password = await bcrypt.hash(this.password, 12);\n      }\n  });\n\n  export const User = mongoose.model("User", userSchema);\n\n  // Usage - feels like working with class instances:\n  const user = new User({ name: "Alice", email: "alice@example.com" });\n  await user.save();                          // INSERT\n  const found = await User.findByEmail("alice@example.com");  // SELECT\n  found.name = "Alicia";\n  await found.save();                         // UPDATE\n  await User.findByIdAndDelete(userId);       // DELETE\n  // Relations:\n  const userWithPosts = await User.findById(id).populate("posts"); // JOIN equivalent\n\nSequelize (SQL ORM) - Model class:\n  class Post extends Model {}\n  Post.init({\n      title:     { type: DataTypes.STRING(255), allowNull: false },\n      content:   { type: DataTypes.TEXT,        allowNull: false },\n      published: { type: DataTypes.BOOLEAN,     defaultValue: false },\n  }, { sequelize, modelName: "Post" });\n\n  // Associations (relationships between models):\n  User.hasMany(Post, { foreignKey: "authorId", as: "posts" });\n  Post.belongsTo(User, { foreignKey: "authorId", as: "author" });\n\n  // Query with eager loading (avoids N+1):\n  const posts = await Post.findAll({\n      where: { published: true },\n      include: [{ model: User, as: "author", attributes: ["id","name","email"] }],\n      order: [["createdAt", "DESC"]],\n      limit: 20, offset: 0,\n  });',
    bullets: [
      '🗺️  ORM: write JavaScript objects (User, Post); ORM generates SQL; you never write SELECT in service code',
      '🪝 Schema middleware: userSchema.pre("save", ...) - runs before every save; used for password hashing',
      '🔗 Relations: User.hasMany(Post); Post.belongsTo(User) - defines the foreign key relationship in code',
      '⚠️  N+1 problem: loading 100 users then accessing user.posts fires 100+1 queries; include: eager-load with JOIN',
    ],
    tip: 'The N+1 query problem is the most common performance mistake when using ORMs. It happens because ORMs make accessing related data feel like accessing a property: `user.posts` feels free, but it actually fires a SQL query. Do that for each of 100 users in a loop and you fire 101 SQL queries (1 for users + 100 for posts). The fix is eager loading: tell the ORM to JOIN the posts table when fetching users, returning all data in one query. Mongoose uses `.populate("posts")`, Sequelize uses `include: [Post]`. The principle: think about access patterns BEFORE writing the query, not after seeing slow load times in production.',
  },
  {
    type: 'theory',
    title: 'Event-Driven OOP - Domain Events and Pub/Sub in Real Systems 📡',
    text: 'Real production systems are event-driven - objects communicate via events rather than direct method calls. This decouples producers from consumers and is one of the most powerful OOP patterns in backend architecture.\n\nThe EventEmitter as OOP foundation:\n  import { EventEmitter } from "events";\n\n  // A typed event bus:\n  class DomainEventBus extends EventEmitter {\n      publish(eventName, payload) {\n          console.log(`[EVENT] ${eventName}`, payload);\n          this.emit(eventName, payload);\n      }\n      subscribe(eventName, handler) {\n          this.on(eventName, handler);\n          return () => this.off(eventName, handler);  // unsubscribe function\n      }\n  }\n\n  const bus = new DomainEventBus();\n\n  // PRODUCER - doesn\'t know or care who listens:\n  class OrderService {\n      #bus; #repo;\n      constructor(bus, repo) { this.#bus = bus; this.#repo = repo; }\n\n      async placeOrder(order) {\n          await this.#repo.save(order);\n          this.#bus.publish("order.placed", {   // fire event - no coupling to subscribers\n              orderId:    order.id,\n              customerId: order.customerId,\n              total:      order.total,\n              items:      order.items.length,\n          });\n      }\n  }\n\n  // CONSUMERS - subscribe independently; each has ONE job:\n  class InventoryService {\n      constructor(bus, repo) {\n          bus.subscribe("order.placed", ({ items }) => this.reserveStock(items));\n      }\n      async reserveStock(items) { /* decrement stock for each item */ }\n  }\n  class NotificationService {\n      constructor(bus, mailer) {\n          bus.subscribe("order.placed", ({ customerId, orderId }) =>\n              this.sendConfirmation(customerId, orderId)\n          );\n      }\n  }\n  class AnalyticsService {\n      constructor(bus, analytics) {\n          bus.subscribe("order.placed", (payload) =>\n              analytics.track("order_placed", payload)\n          );\n      }\n  }\n\n  // The event bus DECOUPLES OrderService from all its consumers:\n  // OrderService never imports InventoryService, NotificationService, or AnalyticsService.\n  // Adding a new consumer? Just subscribe to "order.placed" - zero changes to OrderService.\n  // This is the Open/Closed Principle at the architecture level:\n  //   OrderService is CLOSED for modification but OPEN for extension via new subscribers.',
    bullets: [
      '📡 Event bus: OrderService publishes "order.placed"; subscribers react independently - zero direct coupling',
      '🔌 OCP at architecture level: add AnalyticsService subscriber → zero changes to OrderService',
      '🧩 Each consumer = one job: InventoryService reserves stock; NotificationService sends email; Analytics tracks',
      '🔄 Unsubscribe function: bus.subscribe() returns a cleanup function - prevent memory leaks on teardown',
    ],
    tip: 'Event-driven architecture taken to its logical extreme becomes CQRS (Command Query Responsibility Segregation) and Event Sourcing - architectural patterns used at companies like Netflix, Uber, and LinkedIn. In Event Sourcing, instead of storing the current state of an object, you store ALL the events that led to that state. To get the current state, you replay the events. This makes the entire history of every domain object queryable, enables temporal queries ("what was this order\'s status on March 5th?"), and eliminates many race conditions. The domain event bus in this slide is the first step toward that model: once you\'re publishing typed domain events, storing them in a log (Kafka, EventStoreDB) is a small additional step.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword pauses a generator function and produces a value to the caller. In real software, generator functions prefixed with * use __________ to stream large datasets, paginate API results, and implement lazy sequences - producing one item at a time without loading everything into memory.',
    codeParts: ['// Production generator - __________ one page at a time for large datasets:\n\nclass UserRepository {\n    #db;\n    constructor(db) { this.#db = db; }\n\n    // Async generator - streams all users page by page without loading all into RAM:\n    async * streamAll({ pageSize = 100, filter = {} } = {}) {\n        let page = 0;\n        while (true) {\n            const rows = await this.#db.query(\n                "SELECT id, name, email FROM users WHERE deleted_at IS NULL LIMIT $1 OFFSET $2",\n                [pageSize, page * pageSize]\n            );\n            if (rows.length === 0) break;  // no more pages\n            for (const row of rows) {\n                ', ' User.fromRow(row);   // yield one user at a time\n            }\n            if (rows.length < pageSize) break;  // last partial page\n            page++;\n        }\n    }\n\n    // Generator for cursor-based pagination (more efficient for large tables):\n    async * streamFromCursor(afterId = null, { pageSize = 50 } = {}) {\n        let cursor = afterId;\n        while (true) {\n            const rows = await this.#db.query(\n                `SELECT id, name, email FROM users\n                 WHERE deleted_at IS NULL ${ cursor ? "AND id > $2" : "" }\n                 ORDER BY id ASC LIMIT $1`,\n                cursor ? [pageSize, cursor] : [pageSize]\n            );\n            if (!rows.length) break;\n            for (const row of rows) {\n                ', ' User.fromRow(row);\n            }\n            cursor = rows.at(-1).id;\n            if (rows.length < pageSize) break;\n        }\n    }\n}\n\n// Caller - streams 1,000,000 users without loading all into memory:\nasync function exportAllUsers(repo, writableStream) {\n    let count = 0;\n    for await (const user of repo.streamAll({ pageSize: 500 })) {\n        writableStream.write(JSON.stringify(user) + "\\n");\n        count++;\n    }\n    return count;  // total users exported\n}'],
    answer: 'yield',
    tiles: ['yield', 'return', 'emit', 'send'],
  },
  {
    type: 'theory',
    title: 'Design Patterns in Production - Strategy, Observer, Factory, Decorator 🏭',
    text: 'The 23 GoF design patterns were distilled from production code. In real software, you encounter them constantly - often without realising it. Here are the four most common patterns in production JavaScript.\n\nStrategy Pattern - swappable algorithms:\n  // Payment processing with pluggable strategies:\n  class PaymentProcessor {\n      #strategy;\n      constructor(strategy) { this.#strategy = strategy; }\n      async charge(amount, currency, metadata) {\n          return this.#strategy.charge(amount, currency, metadata);\n      }\n      async refund(chargeId, amount) {\n          return this.#strategy.refund(chargeId, amount);\n      }\n  }\n  class StripeStrategy {\n      async charge(amount, currency, { customerId }) {\n          return stripe.paymentIntents.create({ amount: amount * 100, currency, customer: customerId });\n      }\n      async refund(chargeId, amount) { return stripe.refunds.create({ charge: chargeId, amount: amount*100 }); }\n  }\n  class PayPalStrategy {\n      async charge(amount, currency, { email }) { /* PayPal API */ }\n      async refund(orderId, amount) { /* PayPal API */ }\n  }\n  // Selecting at runtime based on merchant config:\n  const processor = new PaymentProcessor(\n      merchant.paymentProvider === "paypal" ? new PayPalStrategy() : new StripeStrategy()\n  );\n\nDecorator Pattern - cross-cutting concerns without modifying classes:\n  // Add logging to ANY repository without modifying it:\n  function withLogging(repo, log) {\n      return new Proxy(repo, {\n          get(target, prop) {\n              if (typeof target[prop] !== "function") return target[prop];\n              return async function(...args) {\n                  log.debug(`${target.constructor.name}.${prop}`, { args });\n                  const t0  = Date.now();\n                  const res = await target[prop].apply(target, args);\n                  log.debug(`${target.constructor.name}.${prop} done`, { ms: Date.now()-t0 });\n                  return res;\n              };\n          }\n      });\n  }\n  const loggedUserRepo = withLogging(new UserRepository(db), log);\n  // Every method call on loggedUserRepo is logged - without touching UserRepository\n\nFactory Pattern - creating objects without coupling to concrete classes:\n  class StorageFactory {\n      static create(config) {\n          switch (config.provider) {\n              case "s3":    return new S3Storage(config.s3);\n              case "gcs":   return new GCSStorage(config.gcs);\n              case "azure": return new AzureBlobStorage(config.azure);\n              case "local": return new LocalFileStorage(config.localPath);\n              default: throw new Error(`Unknown storage provider: ${config.provider}`);\n          }\n      }\n  }\n  const storage = StorageFactory.create(process.env);  // wired at startup',
    bullets: [
      '⚡ Strategy: PaymentProcessor HAS-A strategy; swap Stripe/PayPal at runtime by injecting different strategy',
      '🪞 Decorator via Proxy: withLogging(repo) wraps every method transparently - zero changes to UserRepository',
      '🏭 Factory: StorageFactory.create(config) returns S3/GCS/Azure/Local - caller never sees concrete class',
      '📡 Observer: EventBus.subscribe("order.placed", handler) - the event system from the previous slide',
    ],
    tip: 'The Proxy-based decorator is particularly powerful in JavaScript because it can wrap ANY object\'s methods dynamically at runtime - you don\'t need to know the method names in advance. `withLogging(repo)` works on UserRepository, ProductRepository, OrderRepository - any repository - without modification. The Proxy intercepts every property access, checks if it\'s a function, and wraps it with timing/logging. This is how popular ORM libraries like Sequelize add query logging, how debugging proxies work, and how automatic retry decorators are implemented. The downside: Proxy calls have a small performance overhead, and they can confuse debuggers that show the Proxy wrapper instead of the underlying object.',
  },
  {
    type: 'theory',
    title: 'OOP in Authentication - JWT, Sessions, and OAuth 🔐',
    text: 'Authentication is one of the most OOP-intensive parts of any real application. JWT handling, session management, OAuth flows, and password hashing are all organized as classes in production code.\n\nJWT Service class:\n  class JWTService {\n      #secret; #accessTTL; #refreshTTL;\n\n      constructor({ secret, accessTTL = "15m", refreshTTL = "7d" }) {\n          if (!secret || secret.length < 32) throw new Error("JWT secret must be ≥ 32 chars");\n          this.#secret     = secret;\n          this.#accessTTL  = accessTTL;\n          this.#refreshTTL = refreshTTL;\n      }\n\n      signAccess(payload)  { return jwt.sign(payload, this.#secret, { expiresIn: this.#accessTTL }); }\n      signRefresh(payload) { return jwt.sign(payload, this.#secret, { expiresIn: this.#refreshTTL }); }\n\n      verify(token) {\n          try {\n              return { ok: true, payload: jwt.verify(token, this.#secret) };\n          } catch (err) {\n              return { ok: false, error: err.name }; // "JsonWebTokenError" | "TokenExpiredError"\n          }\n      }\n      decode(token) { return jwt.decode(token); }  // no verification\n  }\n\nAuth Service - orchestrates the full auth workflow:\n  class AuthService {\n      #userRepo; #jwt; #bcrypt;\n      constructor(userRepo, jwt, bcrypt) {\n          this.#userRepo = userRepo; this.#jwt = jwt; this.#bcrypt = bcrypt;\n      }\n\n      async login(email, password) {\n          const user = await this.#userRepo.findByEmail(email);\n          if (!user) throw new UnauthorizedError("Invalid credentials");\n          const valid = await this.#bcrypt.compare(password, user.passwordHash);\n          if (!valid) throw new UnauthorizedError("Invalid credentials");\n          // Never reveal whether email or password was wrong - same error message\n          return {\n              accessToken:  this.#jwt.signAccess({ sub: user.id, role: user.role }),\n              refreshToken: this.#jwt.signRefresh({ sub: user.id }),\n              user: user.toDTO(),\n          };\n      }\n\n      async refresh(refreshToken) {\n          const { ok, payload, error } = this.#jwt.verify(refreshToken);\n          if (!ok) throw new UnauthorizedError(`Token ${error}`);\n          const user = await this.#userRepo.findById(payload.sub);\n          if (!user) throw new UnauthorizedError("User no longer exists");\n          return { accessToken: this.#jwt.signAccess({ sub: user.id, role: user.role }) };\n      }\n  }\n\nAuth Middleware (OOP approach):\n  class AuthMiddleware {\n      #jwt; #userRepo;\n      constructor(jwt, userRepo) { this.#jwt = jwt; this.#userRepo = userRepo; }\n\n      required() {\n          return async (req, res, next) => {\n              const token = req.headers.authorization?.slice(7);  // "Bearer <token>"\n              if (!token) return res.status(401).json({ error: "No token provided" });\n              const { ok, payload, error } = this.#jwt.verify(token);\n              if (!ok) return res.status(401).json({ error: `Token ${error}` });\n              req.user = await this.#userRepo.findById(payload.sub);\n              next();\n          };\n      }\n      requireRole(...roles) {\n          const check = this.required();\n          return async (req, res, next) => {\n              await check(req, res, () => {});\n              if (!req.user || !roles.includes(req.user.role))\n                  return res.status(403).json({ error: "Forbidden" });\n              next();\n          };\n      }\n  }',
    bullets: [
      '🔐 JWTService: encapsulates secret, TTLs, sign/verify/decode; never expose the secret outside the class',
      '🛡️  Security: "Invalid credentials" - same message for wrong email and wrong password; prevents email enumeration',
      '🔄 Refresh flow: verify refreshToken → load user → sign new accessToken; stateless JWT rotation',
      '🚦 AuthMiddleware.requireRole("admin"): reusable; chains check + role validation; no duplication in routes',
    ],
    tip: 'The "same error message for wrong email and wrong password" design is a real security principle called preventing enumeration attacks. If you return "email not found" for a wrong email, an attacker can enumerate valid emails by trying thousands. If you return "wrong password" for a valid email with wrong password, they know the email exists. The fix: always return the same "Invalid credentials" message regardless of which failed. This is an OOP design decision: AuthService.login() knows internally whether the email or password was wrong, but deliberately returns the same external error in both cases. The information asymmetry (internal vs external) is encapsulation applied to security.',
  },
  {
    type: 'theory',
    title: 'OOP in Testing - Test Doubles, Fakes, and the Testing Pyramid 🧪',
    text: 'Well-designed OOP - specifically dependency injection - makes testing dramatically easier. When every dependency is injected via the constructor, you can swap any of them for a test double in seconds.\n\nThe four types of test doubles:\n  1. STUB - returns pre-defined values:\n     class StubUserRepository {\n         findById(id)         { return Promise.resolve({ id, name: "Test User", email: "test@test.com" }); }\n         existsByEmail(email) { return Promise.resolve(false); }\n         save(user)           { return Promise.resolve(); }\n     }\n\n  2. FAKE - real logic, lightweight implementation:\n     class FakeUserRepository {\n         #store = new Map();\n         async findById(id)           { return this.#store.get(id) ?? null; }\n         async findByEmail(email)      { return [...this.#store.values()].find(u => u.email === email) ?? null; }\n         async existsByEmail(email)    { return !!(await this.findByEmail(email)); }\n         async save(user)              { this.#store.set(user.id, user); }\n         async delete(id)              { this.#store.delete(id); }\n         // Test helpers (not on the real interface):\n         count()   { return this.#store.size; }\n         getAll()  { return [...this.#store.values()]; }\n         seed(user){ this.#store.set(user.id, user); return this; }  // pre-populate\n     }\n\n  3. MOCK - verifies interactions:\n     class MockMailer {\n         #sent = [];\n         async sendWelcome(user) { this.#sent.push({ type: "welcome", to: user.email }); }\n         assertSentWelcomeTo(email) {\n             const sent = this.#sent.find(m => m.type === "welcome" && m.to === email);\n             if (!sent) throw new Error(`Expected welcome email to ${email} - none sent`);\n         }\n         assertNothingSent() {\n             if (this.#sent.length) throw new Error(`Expected no emails - got ${this.#sent.length}`);\n         }\n     }\n\n  4. SPY - wraps real implementation, records calls:\n     class SpyLogger {\n         #real; calls = [];\n         constructor(real) { this.#real = real; }\n         info(msg, meta)  { this.calls.push({level:"info",msg,meta}); this.#real.info(msg, meta); }\n         error(msg, meta) { this.calls.push({level:"error",msg,meta}); this.#real.error(msg, meta); }\n     }\n\nUsing doubles in a real test:\n  test("registerUser sends welcome email and saves user", async () => {\n      const repo   = new FakeUserRepository();\n      const mailer = new MockMailer();\n      const svc    = new UserService(repo, mailer);    // inject fakes\n\n      await svc.registerUser({ name: "Alice", email: "alice@test.com", password: "secret" });\n\n      expect(repo.count()).toBe(1);                   // verify persistence\n      const saved = repo.getAll()[0];\n      expect(saved.email).toBe("alice@test.com");\n      mailer.assertSentWelcomeTo("alice@test.com");   // verify email sent\n  });',
    bullets: [
      '🧪 Stub: returns pre-defined data; use when you need specific values but don\'t care about interactions',
      '🏗️  Fake: real logic with in-memory storage; best for integration-style unit tests; has test helpers (seed, count)',
      '🔍 Mock: verifies that specific calls were made; assertSentWelcomeTo("alice@test.com")',
      '🕵️  Spy: wraps a real impl and records calls; use when you want real behaviour AND interaction verification',
    ],
    tip: 'The FakeUserRepository is the most valuable test double pattern. Unlike a Stub (which only returns pre-defined values), a Fake has real logic - findByEmail actually searches, save actually stores. This means your tests exercise real code paths without needing a database. The test helper methods (seed, count, getAll) are the "test API" of the Fake - they make assertions easy. A well-designed Fake lives in your test utilities folder and is maintained as a first-class citizen alongside the real implementation. When the real repository grows a new method (findByRole), the Fake should get it too. Some teams use a shared test suite ("repository contract tests") that runs against both the Fake and the real implementation to keep them in sync.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ keyword (in `export __________`) makes a class the primary exported value of a module - the thing callers get when they `import ClassName from "./module"` without braces. In real applications, each module file typically has one __________ export: the class it exists to provide.',
    codeParts: ['// Real module architecture: one __________ export per file\n\n// services/user-service.js:\nexport ', ' class UserService {\n    #repo; #mailer; #log;\n    constructor({ repo, mailer, log }) {\n        this.#repo   = repo;\n        this.#mailer = mailer;\n        this.#log    = log;\n    }\n    async registerUser(dto) { /* ... */ }\n    async updateProfile(userId, updates) { /* ... */ }\n    async deleteAccount(userId) { /* ... */ }\n}\n\n// repositories/user-repository.js:\nexport ', ' class UserRepository {\n    #db;\n    constructor(db) { this.#db = db; }\n    async findById(id) { /* ... */ }\n    async findByEmail(email) { /* ... */ }\n    async save(user) { /* ... */ }\n}\n\n// errors/app-errors.js - named exports for a related group:\nexport class AppError     extends Error { constructor(msg, code) { super(msg); this.code = code; } }\nexport class NotFoundError extends AppError { constructor(r) { super(`${r} not found`, "NOT_FOUND"); } }\nexport class ConflictError extends AppError { constructor(r) { super(`${r} already exists`, "CONFLICT"); } }\n// (No __________ here - exporting a family of related things uses named exports)\n\n// container.js - wires dependencies (the "composition root"):\nimport UserService    from "./services/user-service.js";\nimport UserRepository from "./repositories/user-repository.js";\nimport { createDb }   from "./db.js";\nimport { createMailer } from "./mailer.js";\nimport { createLogger } from "./logger.js";\n\nexport ', ' function createContainer() {\n    const db     = createDb(process.env.DATABASE_URL);\n    const mailer = createMailer(process.env.SMTP_URL);\n    const log    = createLogger();\n    const repo   = new UserRepository(db);\n    const svc    = new UserService({ repo, mailer, log });\n    return { userService: svc };  // expose only public interface\n}'],
    answer: 'default',
    tiles: ['default', 'export', 'module', 'public'],
  },
  {
    type: 'theory',
    title: 'OOP in GraphQL - Resolvers, DataLoader, and Schema Design 📊',
    text: 'GraphQL APIs have their own OOP conventions. Resolver classes organize query handling, DataLoader batches database calls to prevent N+1, and the schema maps cleanly to domain classes.\n\nResolver classes:\n  class UserResolver {\n      #userService; #loader;\n\n      constructor(userService, userLoader) {\n          this.#userService = userService;\n          this.#loader      = userLoader;\n      }\n\n      // Query resolvers:\n      async user(_, { id }) {\n          const user = await this.#userService.findById(id);\n          if (!user) throw new UserInputError(`User ${id} not found`);\n          return user;\n      }\n      async users(_, { page = 1, limit = 20, search }) {\n          return this.#userService.listUsers({ page, limit, search });\n      }\n      async me(_, __, { currentUser }) {\n          if (!currentUser) throw new AuthenticationError("Not authenticated");\n          return this.#userService.findById(currentUser.id);\n      }\n\n      // Mutation resolvers:\n      async register(_, { input }) {\n          const dto = RegisterDTO.validate(input);\n          return this.#userService.register(dto);\n      }\n      async updateProfile(_, { input }, { currentUser }) {\n          if (!currentUser) throw new AuthenticationError();\n          return this.#userService.updateProfile(currentUser.id, input);\n      }\n\n      // Field resolvers - resolve sub-fields of a User:\n      async posts(user) {\n          return this.#loader.postsFor(user.id);  // batched via DataLoader\n      }\n  }\n\nDataLoader - the N+1 solution as an OOP pattern:\n  class UserPostsLoader {\n      #repo;\n      #loader;  // DataLoader instance\n\n      constructor(postRepository) {\n          this.#repo   = postRepository;\n          this.#loader = new DataLoader(async (userIds) => {\n              // Called ONCE per batch - batch of [userId1, userId2, ...userId100]:\n              const posts   = await this.#repo.findByAuthorIds(userIds);\n              const byUser  = new Map(userIds.map(id => [id, []]));\n              posts.forEach(p => byUser.get(p.authorId).push(p));\n              return userIds.map(id => byUser.get(id));  // same order as input\n          });\n      }\n\n      postsFor(userId) { return this.#loader.load(userId); }\n      // 100 resolver calls → DataLoader collects all userId args → ONE batch query\n  }',
    bullets: [
      '📊 Resolver class: organizes all handlers for a type; queries, mutations, and field resolvers together',
      '🔍 DataLoader: 100 calls to postsFor() in one request → batched to ONE SQL WHERE authorId IN (...)',
      '🔒 Context pattern: ({ currentUser }) destructured from GraphQL context - auth without query coupling',
      '📦 DTO validation: RegisterDTO.validate(input) - validates GraphQL input before it reaches the service',
    ],
    tip: 'DataLoader is one of the most elegant OOP solutions to a common distributed systems problem. It was created by Facebook for their GraphQL server. The key insight: within a single GraphQL request, many resolvers may call postsFor(userId) for different users. DataLoader collects all those calls during the current tick of the event loop, then fires ONE batched SQL query (WHERE author_id IN ($1, $2, ...)) for all of them combined. The result is automatically distributed back to the original callers. This is transparent batching: the resolver code doesn\'t know or care that it\'s being batched. Each DataLoader is typically created per-request (in the context factory), ensuring no data leaks between users\' requests.',
  },
  {
    type: 'theory',
    title: 'OOP in Microservices - Service Clients and Circuit Breakers ⚡',
    text: 'In microservice architectures, OOP classes model the COMMUNICATION between services as well as the services themselves. Service client classes, circuit breakers, and retry strategies are real production OOP patterns used at scale.\n\nService client class (typed HTTP client for a microservice):\n  class InventoryServiceClient {\n      #httpClient; #baseUrl; #log;\n\n      constructor({ httpClient, baseUrl, log }) {\n          this.#httpClient = httpClient;\n          this.#baseUrl    = baseUrl;\n          this.#log        = log;\n      }\n\n      async checkStock(productId, qty) {\n          const res = await this.#httpClient.get(\n              `${this.#baseUrl}/products/${productId}/stock`\n          );\n          if (!res.ok) throw new ServiceError("InventoryService", res.status);\n          const { available } = await res.json();\n          return available >= qty;\n      }\n\n      async reserveStock(productId, qty, orderId) {\n          const res = await this.#httpClient.post(\n              `${this.#baseUrl}/reservations`,\n              { body: JSON.stringify({ productId, qty, orderId }) }\n          );\n          if (res.status === 409) throw new StockUnavailableError(productId, qty);\n          if (!res.ok) throw new ServiceError("InventoryService", res.status);\n          return res.json();\n      }\n  }\n\nCircuit Breaker Pattern - fail fast instead of cascade:\n  class CircuitBreaker {\n      #state   = "CLOSED";   // CLOSED=normal, OPEN=failing, HALF_OPEN=probing\n      #failures = 0;\n      #lastFailureTime = null;\n      #threshold;     // failures before opening\n      #resetTimeout;  // ms before attempting HALF_OPEN\n\n      constructor({ threshold = 5, resetTimeout = 30_000 } = {}) {\n          this.#threshold    = threshold;\n          this.#resetTimeout = resetTimeout;\n      }\n\n      async execute(operation) {\n          if (this.#state === "OPEN") {\n              const elapsed = Date.now() - this.#lastFailureTime;\n              if (elapsed < this.#resetTimeout)\n                  throw new CircuitOpenError("Circuit breaker is OPEN - fast-failing");\n              this.#state = "HALF_OPEN";\n          }\n          try {\n              const result    = await operation();\n              this.#onSuccess();\n              return result;\n          } catch (err) {\n              this.#onFailure();\n              throw err;\n          }\n      }\n      #onSuccess() { this.#failures = 0; this.#state = "CLOSED"; }\n      #onFailure() {\n          this.#failures++;\n          this.#lastFailureTime = Date.now();\n          if (this.#failures >= this.#threshold) this.#state = "OPEN";\n      }\n      get state() { return this.#state; }\n  }',
    bullets: [
      '⚡ Service client class: typed wrapper over HTTP; callers use reserveStock() not fetch("/api/...")  ',
      '🔌 Circuit Breaker states: CLOSED (normal) → OPEN (fast-fail) → HALF_OPEN (probing) → CLOSED',
      '🛡️  Fast fail: when InventoryService is down, circuit opens → orders fail immediately vs hanging 30s each',
      '📦 Encapsulated state: #failures, #state, #lastFailureTime - all private; callers just call execute()',
    ],
    tip: 'The Circuit Breaker pattern gets its name from electrical engineering. An electrical circuit breaker "opens" (disconnects) when it detects a fault - protecting the downstream circuit from damage. In microservices, if InventoryService is returning errors or timing out, every order request takes 30 seconds waiting for the timeout, holding threads/connections and making ALL services slow. The circuit breaker detects the failure rate and "opens" - immediately throwing an error without waiting. After a reset timeout (30 seconds), it transitions to HALF_OPEN and lets one request through. If that succeeds, it "closes" and resumes normal operation. This prevents "cascading failures" - the situation where one slow service drags down the entire system.',
  },
  {
    type: 'theory',
    title: 'Domain-Driven Design - OOP at the Architecture Level 🏗️',
    text: 'Domain-Driven Design (DDD), introduced by Eric Evans in 2003, is the most comprehensive application of OOP principles to real software architecture. It provides a vocabulary and structure for modeling complex business domains in code.\n\nDDD core concepts in JavaScript:\n  // VALUE OBJECT - identified by value, not ID; immutable:\n  class Money {\n      #amount; #currency;\n      constructor(amount, currency) {\n          if (amount < 0)  throw new RangeError("Amount cannot be negative");\n          if (!currency)   throw new TypeError("Currency is required");\n          this.#amount   = Math.round(amount * 100) / 100;  // normalize to 2 decimals\n          this.#currency = currency.toUpperCase();\n      }\n      add(other)      {\n          if (other.currency !== this.#currency) throw new Error("Currency mismatch");\n          return new Money(this.#amount + other.amount, this.#currency);\n      }\n      multiply(factor) { return new Money(this.#amount * factor, this.#currency); }\n      get amount()    { return this.#amount; }\n      get currency()  { return this.#currency; }\n      equals(other)   { return other instanceof Money && other.amount === this.#amount && other.currency === this.#currency; }\n      toString()      { return `${this.#currency} ${this.#amount.toFixed(2)}`; }\n  }\n\n  // ENTITY - identified by ID; mutable lifecycle:\n  class Order {\n      #id; #customerId; #lineItems = []; #status = "draft"; #total;\n\n      constructor(id, customerId) { this.#id = id; this.#customerId = customerId; }\n\n      addItem(product, qty) {\n          if (this.#status !== "draft") throw new Error("Cannot modify a non-draft order");\n          const existing = this.#lineItems.find(i => i.productId === product.id);\n          if (existing) existing.qty += qty;\n          else this.#lineItems.push({ productId: product.id, name: product.name, price: product.price, qty });\n          this.#recalculateTotal();\n      }\n      submit() {\n          if (this.#lineItems.length === 0) throw new Error("Cannot submit empty order");\n          if (this.#status !== "draft") throw new Error("Order is not in draft state");\n          this.#status = "submitted";\n      }\n      #recalculateTotal() {\n          this.#total = this.#lineItems.reduce(\n              (sum, item) => sum.add(item.price.multiply(item.qty)),\n              new Money(0, "USD")\n          );\n      }\n      get id()         { return this.#id; }\n      get status()     { return this.#status; }\n      get total()      { return this.#total; }\n      get lineItems()  { return [...this.#lineItems]; }\n  }\n\n  // AGGREGATE ROOT - Order is the root; LineItem only accessible through Order\n  // Repository operates on aggregates:\n  class OrderRepository {\n      async save(order) { /* persist all of order + its line items atomically */ }\n      async findById(id) { /* load order + all its line items */ }\n  }',
    bullets: [
      '💎 Value Object: Money - immutable, identified by value; Money(10,"USD").equals(Money(10,"USD")) is true',
      '🏛️  Entity: Order - identified by ID; mutable state (draft→submitted→confirmed); enforces its own invariants',
      '🌳 Aggregate Root: Order owns its LineItems; LineItem can only be accessed/modified through Order',
      '📚 Ubiquitous Language: addItem(), submit(), lineItems - code speaks the domain language, not technical jargon',
    ],
    tip: 'The "ubiquitous language" principle in DDD is one of its most practical contributions. It says: the same vocabulary should be used in both the domain expert\'s conversation AND the code. If a product manager says "the customer submits an order," the code should have order.submit() - not order.setStatus("submitted") or order.changeState(OrderState.SUBMITTED). When code speaks business language, business people can review it; when business people and engineers use the same words, miscommunication drops dramatically. This is why DDD practitioners spend significant time with domain experts before writing code - understanding the language of the domain IS understanding the domain.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The __________ statement immediately exits the innermost loop or switch. In real OOP code - search algorithms, validation chains, and early-exit patterns - __________ is used to stop processing as soon as a result is found, avoiding unnecessary iterations over large collections.',
    codeParts: ['// Real-world __________ usage in OOP - early exit for efficiency:\n\nclass SearchService {\n    #repos;  // Array of repository instances to search across\n    constructor(...repos) { this.#repos = repos; }\n\n    // Find a user across multiple repositories (primary DB, cache, archive):\n    async findUserAnywhere(userId) {\n        let found = null;\n        for (const repo of this.#repos) {\n            const user = await repo.findById(userId);\n            if (user) {\n                found = user;\n                ', ';   // found it - no need to search remaining repos\n            }\n        }\n        return found;\n    }\n\n    // Validate a list of rules - stop at the first failure:\n    validateAll(value, rules) {\n        const errors = [];\n        for (const rule of rules) {\n            const error = rule.check(value);\n            if (error) {\n                errors.push(error);\n                if (rule.fatal) ', ';   // a fatal rule stops all further validation\n            }\n        }\n        return errors;\n    }\n}\n\n// Permission checker - stop at the first matching permission:\nclass PermissionChecker {\n    #policies;  // Array of PolicyRule objects\n    constructor(policies) { this.#policies = policies; }\n\n    check(user, resource, action) {\n        let decision = "deny";   // default: deny\n        for (const policy of this.#policies) {\n            const result = policy.evaluate(user, resource, action);\n            if (result === "deny")  { decision = "deny";  ', '; }  // explicit deny: always wins\n            if (result === "allow") { decision = "allow"; ', '; }  // first allow is enough\n        }\n        return decision;\n    }\n}\n\n// Batch processor with circuit breaker - stop batch if too many failures:\nclass BatchProcessor {\n    async processBatch(items, handler, { maxFailures = 3 } = {}) {\n        let failures = 0;\n        const results = [];\n        for (const item of items) {\n            try {\n                results.push(await handler(item));\n            } catch (err) {\n                results.push({ error: err.message, item });\n                failures++;\n                if (failures >= maxFailures) ', ';  // stop processing - too many failures\n            }\n        }\n        return results;\n    }\n}'],
    answer: 'break',
    tiles: ['break', 'stop', 'exit', 'return'],
  },
  {
    type: 'theory',
    title: 'Reading Real OOP Codebases - Navigating Unfamiliar Code 🗺️',
    text: 'A crucial skill is reading production OOP codebases you didn\'t write. Large codebases look intimidating - but there are systematic strategies that work every time.\n\nStrategy 1 - Find the entry points:\n  // For a web backend: start at the router registration\n  // app.js or server.js - the composition root:\n  const app = express();\n  app.use("/api/users",  userRouter);   // ← follow this\n  app.use("/api/orders", orderRouter);  // ← follow this\n\n  // Follow a route inward:\n  // Route file → Controller class → Service class → Repository class → DB query\n  // You\'ll understand the architecture in 30 minutes.\n\nStrategy 2 - Read the constructor first:\n  class OrderService {\n      constructor(orderRepo, userRepo, paymentGateway, mailer, log) { ... }\n      //         ^^^^^^^^^  ^^^^^^^^  ^^^^^^^^^^^^^^^^  ^^^^^^  ^^^^\n      //         4 dependencies injected - this class does these 4 things\n  }\n  // The constructor tells you:\n  // - What dependencies this class has (= what it delegates to)\n  // - Roughly how many things it\'s responsible for (more deps = more responsibility)\n  // - Whether it follows DI (injected) or not (creates its own with new)\n\nStrategy 3 - Trace a single user journey:\n  // Pick one concrete thing: "What happens when a user submits an order?"\n  // 1. Find: POST /orders  → OrderController.create()\n  // 2. Read: OrderController.create() → calls orderService.placeOrder(dto)\n  // 3. Read: OrderService.placeOrder() → calls orderRepo.save(), paymentGateway.charge()\n  // 4. Read: OrderRepository.save() → SQL INSERT\n  // You now understand the full stack for one feature.\n\nStrategy 4 - Read tests first:\n  // Tests are the best documentation in the codebase.\n  // A test like:\n  //   await orderService.placeOrder({ customerId: "u1", items: [...] });\n  //   expect(orderRepo.count()).toBe(1);\n  //   mockMailer.assertSentConfirmationTo("alice@test.com");\n  // tells you EXACTLY what placeOrder is supposed to do in plain English.\n\nStrategy 5 - Check the domain model:\n  // Find the "domain" or "models" folder.\n  // Read the constructors and methods of the entity classes.\n  // These are the CONCEPTS the codebase is built around.\n  // Understanding Order, User, Product deeply = understanding 80% of what the system does.\n\nWhat to look for when evaluating code quality:\n  ✅ Short, named methods (< 20 lines each)\n  ✅ Constructors receive dependencies (DI)\n  ✅ Private # fields - encapsulation enforced\n  ✅ Domain language in method names (placeOrder, not processData)\n  ✅ Tests exist and are readable\n  🔴 God classes (> 300 lines, vague names)\n  🔴 Static calls everywhere (global state, untestable)\n  🔴 Long method chains (Law of Demeter violations)\n  🔴 No tests, or tests with elaborate setup',
    bullets: [
      '🗺️  Entry points: start at router/main; follow one route from HTTP → controller → service → repo',
      '📋 Read constructor: dependencies = responsibilities; 6 injected deps = class does 6 things',
      '🧪 Tests = best docs: test cases describe EXACTLY what each method is supposed to do',
      '🏛️  Domain model first: understanding Order/User/Product = understanding 80% of the system',
    ],
    tip: 'The "trace one user journey" strategy is the fastest way to understand a large codebase. Instead of trying to understand every class and every method, you follow one specific path from top to bottom. After tracing "what happens when a user registers?", "what happens when they place an order?", and "what happens when they request a refund?", you\'ll have read the most important service classes, understood the data model, seen the error handling patterns, and formed a mental map of the architecture - all in a few hours. This is far more effective than trying to read every class alphabetically.',
  },
  {
    type: 'theory',
    title: 'OOP at Scale - Teams, Contracts, and Maintaining Large Codebases 🏢',
    text: 'At scale - 10+ engineers, 100k+ lines of code, multiple teams - OOP design choices have team-level consequences. Class interfaces become team contracts. Module boundaries become team boundaries. Understanding this dimension is what distinguishes senior engineers from junior ones.\n\nModule ownership and class interfaces as contracts:\n  // Team A owns: UserService, UserRepository\n  // Team B owns: OrderService, OrderRepository\n  // Team C owns: PaymentGateway, BillingService\n\n  // When Team B needs to get a user:\n  // They call UserService.findById(id) - that is the CONTRACT.\n  // Team A can change everything about how findById works internally.\n  // Team A CANNOT change what findById accepts or returns without coordinating.\n\n  // Explicit interface contract:\n  class UserService {\n      /**\n       * @param {string} id - UUID format\n       * @returns {Promise<UserDTO | null>} - null if not found; throws on DB error\n       */\n      async findById(id) { /* ... */ }\n  }\n  // This docstring is a TEAM CONTRACT - other teams depend on this exact signature.\n\nVersioning and deprecation of class interfaces:\n  class PaymentGateway {\n      // OLD method - being deprecated:\n      /** @deprecated Use chargeV2() instead. Will be removed in v3.0 */\n      async charge(amount, cardToken) { return this.chargeV2({ amount, source: cardToken }); }\n\n      // NEW method with richer API:\n      async chargeV2({ amount, currency = "USD", source, customerId, metadata = {} }) {\n          /* ... */\n      }\n  }\n  // Old callers still work via the adapter; new callers use the richer API;\n  // v3.0 removes the old method after all callers have migrated.\n\nOOP patterns that scale - summary:\n  1. BOUNDED CONTEXTS: divide the system into domains (Users, Orders, Billing);\n     each domain owns its own classes and DB tables; cross-context communication via events or APIs\n\n  2. INTERFACE-DRIVEN DEVELOPMENT: define the interface contract before writing any implementation;\n     other teams build against the interface while you build the implementation in parallel\n\n  3. FEATURE FLAGS: new OOP classes can be deployed behind a flag;\n     the new class is instantiated only when the flag is on;\n     safe incremental rollout\n\n  4. CONSUMER-DRIVEN CONTRACTS: automated tests that verify the interface contract is maintained;\n     if Team A changes UserService in a breaking way, Team B\'s contract tests fail in CI\n\n  5. HEXAGONAL ARCHITECTURE (Ports & Adapters):\n     Domain classes (pure business logic) in the center;\n     Adapters (HTTP, DB, email) on the outside;\n     Ports (interfaces) between them;\n     Any adapter can be swapped without touching the domain - maximum team isolation',
    bullets: [
      '🏢 At scale: class interfaces ARE team contracts - changing a signature requires cross-team coordination',
      '🔄 Deprecation pattern: old method delegates to new method; new callers use richer API; old removed in next major',
      '🗺️  Bounded contexts: Users/Orders/Billing own separate class trees; cross-context via events or typed APIs',
      '🏗️  Hexagonal: domain classes at center; DB/HTTP/email as swappable adapters on the outside',
    ],
    tip: 'Conway\'s Law (1967) states: "Organizations design systems that mirror their communication structure." This means: if your team has three sub-teams (frontend, backend, database), you\'ll likely end up with three layers (presentation, service, data) - because each sub-team owns one layer. If you want a different architecture (e.g., feature teams owning vertical slices of the stack), you need to restructure the team first. For OOP in large codebases, this means: class boundaries that match team boundaries are more maintainable than class boundaries that cut across teams. DDD\'s "bounded contexts" are often drawn to match team boundaries for exactly this reason - reducing cross-team coordination overhead.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Incredible - you\'ve mastered OOP in Real Software at full depth!\n\n✅ Beyond the textbook - production class: 4–6 injected dependencies; async throughout; typed errors; private # fields; designed for testability; compared to textbook (1 dep, sync, no errors); OOP appears in backends/frontends/ORMs/games/CLI/APIs/testing\n✅ Layered Architecture - Controller (HTTP) → Service (business) → Repository (DB); dependency flows only downward; POST /users: Controller.create → Service.registerUser → Repository.save → DB INSERT; dependency rule: never reversed\n✅ Repository Pattern - collection-like interface; findById/findAll/save/softDelete; private #mapToUser converts DB rows to domain objects; findAll({ page, limit, role, search }) builds safe parameterized queries; swap db for InMemory → testable without DB\n✅ Service Layer - OrderService.placeOrder: load domain objects, build Order, reserve inventory, charge payment, compensate on failure, persist, side effects (email failure logged+swallowed), emit domain event; returns DTO not domain object\n✅ await - async repository: await this.#db.queryOne() for cache miss; await this.#cache.set() for cache write; await this.#db.query() for decrementStock/save; every I/O operation prefixed with await\n✅ Express.js OOP - PostController (thin: validate→call service→format); .bind(controller) preserves `this`; CreatePostDTO.validate(req.body); error middleware classifies ValidationError/NotFoundError/ConflictError → HTTP status\n✅ Frontend OOP - DOM IS OOP: HTMLButtonElement→HTMLElement→Element→Node→EventTarget; Angular: @Injectable class with constructor injection; React hooks = class in functional form (useState=encapsulated state, useEffect=lifecycle, custom hook=mixin)\n✅ OOP in ORMs - Mongoose: Schema + methods/statics/pre-save middleware; User.findByEmail (static); user.save() (instance); .populate() for relations; Sequelize: class extends Model; User.hasMany(Post); findAll({include}) for eager loading; N+1 problem\n✅ Event-Driven OOP - DomainEventBus extends EventEmitter; OrderService publishes "order.placed"; InventoryService/NotificationService/AnalyticsService subscribe independently; OCP at architecture level: new subscriber = zero changes to producer; unsubscribe cleanup\n✅ yield - async generator streamAll(): yield User.fromRow(row) per page; for await caller streams 1M users without loading all into RAM; streamFromCursor for cursor-based pagination; generators as lazy sequences\n✅ Design Patterns in Production - Strategy: PaymentProcessor swaps StripeStrategy/PayPalStrategy at runtime; Decorator: withLogging(repo) via Proxy wraps all methods transparently; Factory: StorageFactory.create(config) returns S3/GCS/Azure/Local; Observer: EventBus from slide 9\n✅ OOP in Authentication - JWTService: private #secret, signAccess/signRefresh/verify/decode; AuthService.login: same error for wrong email OR wrong password (prevents enumeration); refresh flow: verify→load user→sign new access; AuthMiddleware.required() and requireRole()\n✅ OOP in Testing - 4 test doubles: Stub (pre-defined values), Fake (real in-memory logic + seed/count/getAll helpers), Mock (assertSentWelcomeTo), Spy (wraps real + records); FakeUserRepository enables integration-style tests without DB\n✅ Domain-Driven Design - Value Object: Money (immutable, identified by value, add/multiply return new); Entity: Order (identified by ID, mutable draft→submitted, enforces own invariants); Aggregate Root: Order owns LineItems; Ubiquitous Language: addItem(), submit() speak domain\n✅ default - export default class UserService; export default class UserRepository; named exports for related groups (AppError, NotFoundError, ConflictError); export default function createContainer() - composition root wires all dependencies\n✅ GraphQL OOP - UserResolver class: query/mutation/field resolvers; DataLoader: collects 100 postsFor(userId) calls → ONE batch SQL query → distributed back to callers; context pattern: ({currentUser}) for auth; per-request DataLoader prevents cross-user data leaks\n✅ Microservices OOP - InventoryServiceClient: typed wrapper over HTTP; reserveStock vs raw fetch; CircuitBreaker: CLOSED→OPEN (after threshold failures)→HALF_OPEN (after reset timeout)→CLOSED; fast-fail prevents cascading timeouts; #state/#failures/#lastFailureTime private\n✅ Domain-Driven Design at scale - bounded contexts (Users/Orders/Billing own separate class trees); aggregate roots; interface-driven development; feature flags for new classes; consumer-driven contract tests; Hexagonal Architecture (domain center, adapters outside)\n✅ break - SearchService.findUserAnywhere: break when found across multiple repos; validateAll: break on fatal rule; PermissionChecker: break on explicit deny (wins) or first allow; BatchProcessor: break when maxFailures reached; early exit avoids unnecessary iteration\n✅ Reading real codebases - entry points (router→controller); read constructor first (dependencies = responsibilities); trace one user journey; read tests as documentation; domain model = 80% of understanding; quality signals: short methods, DI, private fields, tests\n✅ OOP at scale - class interfaces as team contracts; deprecation pattern (adapter → removal in next major); bounded contexts match team boundaries; Conway\'s Law; interface-driven dev; Hexagonal Architecture; consumer-driven contract tests in CI',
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

export default function OOPRealSoftwareLessonPage() {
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
