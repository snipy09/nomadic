/** Dev syllabus: backend core. AI-drafted, status draft. */
import type { DevSyllabus } from '../defs';

export const BACKEND_SYLLABUS: DevSyllabus = {
  // ── Node.js: zero to a small REST API ──────────────────────────────────────
  nodejs: [
    {
      key: 'nodejs',
      title: 'Node.js runtime, ES modules and npm',
      min: 30,
      sum: 'Node.js runs JavaScript outside the browser on the V8 engine, with built-in modules for files, networking and processes instead of the DOM. Modern projects use **ES modules** (`"type": "module"` in `package.json`, `import`/`export`) and manage dependencies with npm. Learn to start a project, run scripts and read command-line input before touching a framework.',
      pts: [
        'Set "type": "module" in package.json so .js files use import/export; .cjs files stay CommonJS.',
        "Built-in modules use the node: prefix, e.g. import { readFile } from 'node:fs/promises'.",
        'Commit package-lock.json and install with npm ci in CI for repeatable installs.',
      ],
      learn: [
        'Install and versions: install an LTS release (22 or later), check with node -v and npm -v, run a file with node app.js',
        'Globals: process.argv, process.env, process.exit(code), and that window and document do not exist in Node',
        'ES modules: named vs default exports, import.meta.dirname, top-level await, and file extensions required in import paths',
        'npm init: package.json fields name, version, type, scripts, dependencies vs devDependencies',
        'npm commands: npm install, npm install -D, npm ci, npm run <script>, npx, and what package-lock.json pins',
        'Semver ranges: ^1.4.0 allows 1.x minor and patch updates, ~1.4.0 allows patches only',
        'Dev loop: node --watch app.js restarts on save; node --env-file=.env loads environment variables',
        'CLI input: util.parseArgs for flags, process.stdout.write, and non-zero exit codes on failure',
      ],
      tasks: [
        {
          key: 'build-word-count-cli',
          kind: 'build',
          title:
            'Build a word-count CLI that reads a file path from process.argv and prints lines, words and the 5 most common words',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'In a package.json with "type": "module", how is a file named config.cjs treated?',
          options: ['As an ES module', 'As a CommonJS module', 'As JSON', 'It cannot be loaded'],
          answer: 1,
          why: 'The .cjs extension always means CommonJS and .mjs always means ES module, whatever the package type field says.',
        },
        {
          q: 'Which dependency range accepts 2.3.9 but rejects 2.4.0?',
          options: ['^2.3.0', '*', '~2.3.0', '>=2.3.0'],
          answer: 2,
          why: 'A tilde range allows patch updates only, so 2.3.x matches and 2.4.0 does not; a caret range would accept 2.4.0.',
        },
      ],
    },
    {
      key: 'nodejs-async-io',
      title: 'Event loop, async file I/O and streams',
      min: 35,
      sum: 'Node handles many connections on one JavaScript thread: slow work such as disk and network is handed to the operating system or the libuv thread pool, and callbacks run when results are ready. Learn the event loop order, use `async`/`await` with `node:fs/promises`, and process large data with **streams** so memory stays flat.',
      pts: [
        'CPU-heavy code (big loops, sync hashing) blocks every request; move it to worker_threads or a job queue.',
        'process.nextTick and promise callbacks run before timers and I/O callbacks of the next phase.',
        'Use pipeline from node:stream/promises: it forwards errors and handles backpressure.',
      ],
      learn: [
        'Event loop phases: timers, poll (I/O callbacks), check (setImmediate), close; microtasks run between each callback',
        'Order puzzle: predict the output of console.log, setTimeout 0, setImmediate, Promise.resolve().then and process.nextTick',
        'libuv thread pool: fs, dns.lookup, crypto.pbkdf2 and zlib run there (4 threads by default, UV_THREADPOOL_SIZE)',
        'fs/promises: readFile, writeFile, readdir, stat, mkdir with recursive: true; avoid the Sync versions in servers',
        'Parallel work: Promise.all for independent awaits, Promise.allSettled when some may fail',
        'Streams: Readable, Writable, Transform; fs.createReadStream for large files; readline for line-by-line reads',
        'Backpressure: write() returns false when the buffer is full; pipeline waits for drain for you',
        'Events: EventEmitter on/once/emit, and why an unhandled error event crashes the process',
      ],
      tasks: [
        {
          key: 'practice-event-loop-order',
          kind: 'practice',
          title:
            'Write 8 snippets mixing timers, setImmediate, nextTick and promises; predict each output, then run them to check',
          minutes: 25,
        },
        {
          key: 'build-log-stream-filter',
          kind: 'build',
          title:
            'Stream a large log file through a Transform that keeps only ERROR lines and gzip the result with pipeline',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'A route runs a synchronous loop that takes 2 seconds. What happens to other requests during those 2 seconds?',
          options: [
            'They run on other threads',
            'They wait, because the event loop is blocked',
            'Node cancels the slow request',
            'They are answered from cache',
          ],
          answer: 1,
          why: 'Your JavaScript runs on a single thread; while it is busy, no other callbacks, including other requests, can run.',
        },
        {
          q: 'Why prefer pipeline(source, transform, dest) over chaining .pipe() calls?',
          options: [
            'It is synchronous',
            'It loads the file into memory first',
            'It works only with gzip',
            'It forwards errors from every stream and cleans them up',
          ],
          answer: 3,
          why: 'With .pipe() an error in one stream is not forwarded and streams can leak; pipeline propagates errors and destroys all streams.',
        },
      ],
    },
    {
      key: 'nodejs-express',
      title: 'HTTP servers, Express 5 routing and middleware',
      min: 40,
      sum: 'The `node:http` module shows what every framework does underneath: parse a request, write status, headers and a body. **Express 5** adds routing, JSON body parsing and **middleware**, functions that run in order and either call `next()` or end the response. Build CRUD routes for one resource with an in-memory array before adding a database.',
      pts: [
        'Middleware runs in the order you register it; one that neither responds nor calls next() leaves the request hanging.',
        'Express 5 sends rejected promises from async handlers to the error middleware automatically.',
        'req.body is undefined unless a body parser such as express.json() is registered first.',
      ],
      learn: [
        'node:http: createServer((req, res) => ...), req.method, req.url, res.writeHead(status, headers), res.end(body)',
        'Express app: express(), app.get/post/put/patch/delete, app.listen(port), and res.status(201).json(obj)',
        'Request data: req.params for /items/:id, req.query for ?page=2, req.body after app.use(express.json())',
        'Middleware signature (req, res, next); logging, auth and parsing are all middleware; order matters',
        "Routers: express.Router() per resource, mounted with app.use('/api/items', itemsRouter)",
        'Error middleware: four arguments (err, req, res, next), registered last, maps errors to status and JSON',
        'Express 5 changes: async errors forwarded, wildcards must be named (/*splat), optional parts written {/:id}',
        'Static files and CORS: express.static for a folder; the cors package only when a browser on another origin calls you',
      ],
      tasks: [
        {
          key: 'build-notes-crud',
          kind: 'build',
          title: 'Build an Express 5 notes API with GET list, GET by id, POST, PATCH and DELETE on an in-memory array',
          minutes: 50,
        },
        {
          key: 'practice-raw-http',
          kind: 'practice',
          title: 'Rewrite GET /health and POST /echo with plain node:http to see what Express does for you',
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'In Express, how do you register an error-handling middleware?',
          options: [
            'A function with four parameters (err, req, res, next), added after the routes',
            'A function named onError',
            'app.error(handler) before the routes',
            'Any middleware that returns false',
          ],
          answer: 0,
          why: 'Express recognises error handlers by their four parameters and calls them when next(err) runs or an async handler rejects.',
        },
        {
          q: 'A POST handler reads req.body.title but req.body is undefined. What is the most likely cause?',
          options: [
            'The route uses PATCH',
            'Express 5 removed req.body',
            'express.json() was not registered before the route',
            'The client sent too few headers',
          ],
          answer: 2,
          why: 'Express does not parse bodies by default; express.json() must run before the route to fill req.body from a JSON request.',
        },
      ],
    },
    {
      key: 'nodejs-rest-api',
      title: 'Node REST API: validation, config and tests',
      min: 40,
      depth: 'standard',
      sum: 'Turn the CRUD routes into a small production-shaped API: validate every input with a schema library such as **zod**, return consistent JSON errors, read settings from environment variables, and store data in a database through a query library. Test it end to end with the built-in `node:test` runner and `fetch` against a server started on a random port.',
      pts: [
        'Validate body, params and query at the edge; reject bad input with 400 and a list of field errors.',
        'Never build SQL with string concatenation; use parameterised queries ($1, ?) from the driver.',
        'Start the test server with listen(0) so tests get a free port and can run in parallel.',
      ],
      learn: [
        'Schema validation: define a zod schema, call safeParse(req.body), return 400 with issues when success is false',
        'Error shape: one JSON format for all errors, e.g. { error: { code, message, fields } }, from the error middleware',
        'Config: read PORT and DATABASE_URL from process.env, fail fast at startup when a required value is missing',
        'Database access: a driver such as pg or better-sqlite3, a connection pool, and parameterised queries',
        'Project layout: routes call services, services call a data layer; export the app separately from app.listen',
        'node:test: describe/it or test(), assert from node:assert/strict, run with node --test, before/after hooks',
        'HTTP tests: start the app on port 0, read server.address().port, call it with fetch, close the server after',
        'Graceful shutdown: on SIGTERM stop accepting requests with server.close() and end the DB pool',
      ],
      tasks: [
        {
          key: 'build-validated-api',
          kind: 'build',
          title: 'Add zod validation, a JSON error handler and SQLite or PostgreSQL storage to your notes API',
          minutes: 50,
        },
        {
          key: 'practice-node-test',
          kind: 'practice',
          title: 'Write node:test tests for create, list, get missing id (404) and invalid body (400) using fetch',
          minutes: 35,
        },
      ],
      quiz: [
        {
          q: "Why is db.query('SELECT * FROM users WHERE email = $1', [email]) safer than building the string with the email inside?",
          options: [
            'It is faster to type',
            'The value is sent separately, so it can never change the SQL (no injection)',
            'It encrypts the email',
            'It caches the result',
          ],
          answer: 1,
          why: 'With a parameterised query the driver sends the value apart from the SQL text, so input cannot alter the statement.',
        },
        {
          q: 'Which command runs tests written with the built-in node:test module?',
          options: ['node --check', 'npm audit', 'node --inspect', 'node --test'],
          answer: 3,
          why: 'node --test finds and runs test files with the built-in runner; no extra test framework is needed.',
        },
      ],
    },
  ],

  // ── Python core ────────────────────────────────────────────────────────────
  python: [
    {
      key: 'python',
      title: 'Python setup, types and control flow',
      min: 35,
      sum: 'Python is a readable, dynamically typed language used for scripts, backends, data and ML. Start by installing Python 3.12 or later, running files and the REPL, and learning the built-in types and control flow. Indentation is syntax: a block is defined by its indentation, not braces.',
      pts: [
        'Use // for integer division and / for true division; 7 // 2 is 3 but 7 / 2 is 3.5.',
        'Empty strings, 0, None and empty collections are falsy; everything else is truthy.',
        'Compare values with ==; use is only for None checks, as in if x is None.',
      ],
      learn: [
        'Setup: install Python 3.12+, run python --version, start the REPL, run a file with python main.py',
        'Built-in types: int (no overflow), float, bool, str, None; check with type() and isinstance()',
        'Operators: + - * / // % **, comparison chains like 0 < x < 10, and, or, not',
        "Strings: f-strings f'{name} is {age}', slicing s[1:4] and s[::-1], split, join, strip, lower, in",
        'Control flow: if/elif/else, for over range(n) and over sequences, while, break, continue',
        'match statement: match a value against literal, sequence and dict patterns with case _ as the default',
        'Input and output: input() returns a str, convert with int(); print with sep and end arguments',
        'Style: four-space indentation, snake_case names, and a formatter such as black or ruff format',
      ],
      tasks: [
        {
          key: 'practice-basics-drills',
          kind: 'practice',
          title:
            'Solve 6 drills: FizzBuzz, reverse a string, count vowels, sum of digits, grade from marks with match, simple calculator',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'What does print(7 // 2, 7 / 2, 7 % 2) output in Python 3?',
          options: ['3 3.5 1', '3.5 3.5 1', '3 3 1', '4 3.5 1'],
          answer: 0,
          why: '// is floor division (3), / is true division and always returns a float (3.5), and % is the remainder (1).',
        },
        {
          q: 'Which value is truthy in Python?',
          options: ['0', "''", '[0]', 'None'],
          answer: 2,
          why: '[0] is a list with one element, so it is non-empty and truthy; 0, the empty string and None are falsy.',
        },
      ],
    },
    {
      key: 'python-collections',
      title: 'Lists, dicts, sets, tuples and comprehensions',
      min: 40,
      sum: 'Most Python code is built from four collections: **list** (ordered, mutable), **tuple** (ordered, immutable), **dict** (key to value, insertion ordered) and **set** (unique items, fast membership). Comprehensions build them in one readable line. Know the cost of common operations, because it matters in interviews and in loops over real data.',
      pts: [
        'x in a set or dict is O(1) on average; x in a list is O(n).',
        'b = a copies the reference, not the list; use a.copy() or list(a) for a shallow copy.',
        'Only immutable (hashable) values such as str, int and tuple can be dict keys or set items.',
      ],
      learn: [
        'Lists: append, extend, insert, pop, remove, sort vs sorted, indexing a[-1], slicing and list(range(5))',
        'Tuples: packing and unpacking a, b = b, a; star unpacking first, *rest = items; tuples as dict keys',
        'Dicts: d[k] vs d.get(k, default), setdefault, items(), keys(), values(), update, del, the | merge operator',
        'Sets: add, discard, union |, intersection &, difference -, and using a set to remove duplicates',
        'Comprehensions: [x*x for x in nums if x > 0], {k: v for k, v in pairs}, {w.lower() for w in words}',
        'collections: Counter.most_common(k), defaultdict(list) for grouping, deque for O(1) pops from the left',
        'Sorting: sorted(items, key=lambda p: (p.age, p.name), reverse=True); sort is stable',
        'Copies: shallow copy vs copy.deepcopy for nested lists; the [[0]*3]*3 shared-row trap',
      ],
      tasks: [
        {
          key: 'practice-collection-drills',
          kind: 'practice',
          title:
            'Solve: two-sum with a dict, group anagrams with defaultdict, top-k words with Counter, dedupe while keeping order',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'grid = [[0] * 3] * 3; grid[0][0] = 1. What is grid?',
          options: [
            '[[1,0,0],[0,0,0],[0,0,0]]',
            '[[1,0,0],[1,0,0],[1,0,0]]',
            'An error is raised',
            '[[1,1,1],[0,0,0],[0,0,0]]',
          ],
          answer: 1,
          why: 'Multiplying the outer list repeats a reference to the same inner list, so all three rows change. Use [[0]*3 for _ in range(3)].',
        },
        {
          q: 'Which can be used as a dictionary key?',
          options: ['[1, 2]', '{1, 2}', '{"a": 1}', '(1, 2)'],
          answer: 3,
          why: 'Dict keys must be hashable. Tuples of immutable values are hashable; lists, sets and dicts are mutable and are not.',
        },
      ],
    },
    {
      key: 'python-functions',
      title: 'Functions, modules and virtual environments',
      min: 35,
      sum: 'Functions in Python take positional, keyword and default arguments and are first-class values you can pass around. Group code into **modules** and **packages**, and give each project its own **virtual environment** so its dependencies do not clash with other projects. These habits are what make a script grow into an application.',
      pts: [
        'Default values are evaluated once: def f(x, items=[]) shares one list across calls; use None and create it inside.',
        'Code under if __name__ == "__main__": runs only when the file is executed, not when imported.',
        'Create a venv per project and record dependencies in requirements.txt or pyproject.toml.',
      ],
      learn: [
        'def basics: parameters, return values, returning several values as a tuple, docstrings',
        'Arguments: positional, keyword, defaults, *args, **kwargs, keyword-only after *, positional-only before /',
        'Mutable default trap: why def add(x, acc=[]) leaks state and the acc=None fix',
        'Scope: local, enclosing, global, built-in (LEGB); global and nonlocal; closures that capture variables',
        'Functions as values: lambda, passing key functions, map and filter vs comprehensions',
        'Modules and packages: import x, from x import y, a folder with __init__.py, relative imports in a package',
        'Virtual env: python -m venv .venv, activate (.venv\\Scripts\\activate on Windows), pip install, pip freeze',
        'Entry point: the if __name__ == "__main__": guard and a main() function',
      ],
      tasks: [
        {
          key: 'build-expense-package',
          kind: 'build',
          title:
            'Build an expense tracker package with models, storage and cli modules, run inside a venv with one pip dependency',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'def add(x, acc=[]): acc.append(x); return acc. What do add(1) then add(2) return?',
          options: ['[1] then [2]', '[1] then [1, 2]', '[1] then an error', '[] then [2]'],
          answer: 1,
          why: 'The default list is created once when the function is defined, so both calls append to the same list.',
        },
        {
          q: 'What does a virtual environment give a project?',
          options: [
            'Its own Python packages, isolated from other projects',
            'Faster code execution',
            'Automatic type checking',
            'A Docker container',
          ],
          answer: 0,
          why: 'A venv has its own site-packages, so each project can pin its own dependency versions without conflicts.',
        },
      ],
    },
    {
      key: 'python-oop',
      title: 'Classes, dataclasses and dunder methods',
      min: 35,
      sum: 'Classes bundle data with behaviour. Learn `__init__` and `self`, instance vs class attributes, inheritance with `super()`, and the **dunder methods** that make objects print, compare and behave like built-ins. For plain data holders, `@dataclass` writes the boilerplate for you and is what most modern code uses.',
      pts: [
        '@dataclass generates __init__, __repr__ and __eq__; frozen=True makes instances immutable and hashable.',
        'Prefer composition (an object holds another) over deep inheritance chains.',
        'Use @property to add validation or computed values without changing how callers access the attribute.',
      ],
      learn: [
        'Class basics: class, __init__, self, instance attributes, methods, creating objects',
        'Class vs instance attributes: a list defined on the class is shared by all instances',
        'Inheritance: subclassing, overriding methods, super().__init__(...), isinstance and issubclass',
        'Dunder methods: __repr__ and __str__, __eq__ and __hash__, __lt__ for sorting, __len__ and __iter__',
        'Decorated methods: @property with a setter, @classmethod as an alternative constructor, @staticmethod',
        'Dataclasses: @dataclass, field(default_factory=list), frozen=True, order=True',
        'Abstract interfaces: abc.ABC with @abstractmethod, and duck typing as the Pythonic default',
      ],
      tasks: [
        {
          key: 'build-library-model',
          kind: 'build',
          title:
            'Model a library with Book and Member dataclasses and a Library class that lends, returns and lists overdue books',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'What does @dataclass generate for a class by default?',
          options: [
            'A database table',
            '__init__, __repr__ and __eq__',
            'Getters and setters for every field',
            'A JSON serialiser',
          ],
          answer: 1,
          why: 'By default the decorator writes __init__, __repr__ and __eq__ from the annotated fields; order and frozen are opt-in.',
        },
        {
          q: 'Which decorator suits an alternative constructor such as User.from_dict(data)?',
          options: ['@property', '@staticmethod', '@abstractmethod', '@classmethod'],
          answer: 3,
          why: 'A classmethod receives the class (cls) so it can build and return an instance, and it works correctly for subclasses.',
        },
      ],
    },
    {
      key: 'python-errors-files',
      title: 'Exceptions, files, JSON and type hints',
      min: 35,
      depth: 'standard',
      sum: 'Robust programs expect failure: catch specific exceptions, clean up with context managers and raise clear errors of your own. Read and write text, CSV and JSON files safely with `pathlib`. Add **type hints** so editors and a checker such as mypy catch mistakes before you run the code; they are also how FastAPI and Pydantic read your intent.',
      pts: [
        'Catch the narrowest exception you can handle; a bare except: also swallows bugs and Ctrl+C.',
        'with open(path, encoding="utf-8") as f closes the file even when an exception is raised.',
        'Type hints are not checked at run time by Python itself; run a type checker to enforce them.',
      ],
      learn: [
        'try/except/else/finally: what runs when, catching several types, except ValueError as e',
        'Raising: raise ValueError("..."), custom exception classes, raise NewError(...) from err to keep the cause',
        'Context managers: with for files and locks; write one with contextlib.contextmanager',
        'pathlib: Path("data") / "file.txt", exists, read_text, write_text, glob, mkdir(parents=True, exist_ok=True)',
        'Formats: json.load/json.dump with indent, csv.DictReader and DictWriter, always encoding="utf-8"',
        'Type hints: list[int], dict[str, float], str | None, Callable, function return types, type aliases',
        'Checking: run mypy or pyright on a small module and fix the reported errors',
        'Logging: logging.basicConfig(level=logging.INFO) and logger.exception inside except blocks',
      ],
      tasks: [
        {
          key: 'build-csv-to-json',
          kind: 'build',
          title:
            'Convert a marks CSV to JSON with per-student averages, handling missing files and bad rows with clear errors',
          minutes: 40,
        },
        {
          key: 'practice-add-type-hints',
          kind: 'practice',
          title: 'Add type hints to your expense tracker and make mypy report no errors',
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'In try/except/else/finally, when does the else block run?',
          options: [
            'Always',
            'Only if an exception was raised',
            'Only if no exception was raised in the try block',
            'Only if finally fails',
          ],
          answer: 2,
          why: 'else runs when the try block finished without raising; finally runs in every case.',
        },
        {
          q: 'What does raise ParseError("bad row") from err add?',
          options: [
            'It records err as the direct cause in the traceback',
            'It suppresses err',
            'It retries the operation',
            'It converts err to a warning',
          ],
          answer: 0,
          why: 'from sets __cause__, so the traceback shows the original error and the new one, which helps debugging.',
        },
      ],
    },
    {
      key: 'python-iterators-async',
      title: 'Generators, decorators and asyncio',
      min: 40,
      depth: 'optional',
      sum: 'Three features power most Python frameworks. **Generators** produce values lazily with `yield`, so you can stream large data. **Decorators** wrap functions to add behaviour such as timing, caching or routing. **asyncio** runs many I/O-bound tasks concurrently on one thread with `async` and `await`, which is how async web frameworks serve many requests.',
      pts: [
        'A generator keeps its state between yields and is consumed once.',
        'Use functools.wraps in decorators so the wrapped function keeps its name and docstring.',
        'Inside async code never call blocking functions such as time.sleep; use await asyncio.sleep.',
      ],
      learn: [
        'Iterator protocol: iter() and next(), StopIteration, and why a for loop works on any iterable',
        'Generators: yield, generator expressions (x for x in ...), reading a large file line by line lazily',
        'itertools: islice, chain, groupby (needs sorted input), product, and accumulate',
        'Decorators: a function returning a wrapper, *args/**kwargs pass-through, functools.wraps, decorators with arguments',
        'Built-in caching: functools.cache and lru_cache(maxsize=...) for pure functions',
        'asyncio basics: async def, await, asyncio.run(main()), asyncio.gather for concurrent awaits',
        'Concurrency choice: asyncio or threads for I/O-bound work, multiprocessing for CPU-bound work (the GIL)',
      ],
      tasks: [
        {
          key: 'build-timing-decorator',
          kind: 'build',
          title: 'Write a @timed decorator and a @retry(times=3) decorator and test both on a flaky function',
          minutes: 35,
        },
        {
          key: 'practice-async-fetch',
          kind: 'practice',
          title:
            'Simulate 10 slow API calls with asyncio.sleep, run them with gather and compare time against a sequential loop',
          minutes: 25,
        },
      ],
      quiz: [
        {
          q: 'What does sum(x * x for x in range(10**8)) avoid compared with sum([x * x for x in range(10**8)])?',
          options: ['Using the CPU', 'Building a list of 10**8 items in memory', 'Integer overflow', 'Calling sum'],
          answer: 1,
          why: 'The generator expression yields one value at a time, so memory stays constant instead of holding the whole list.',
        },
        {
          q: 'Two coroutines each await asyncio.sleep(1). Run with asyncio.gather, roughly how long does it take?',
          options: ['2 seconds', '0 seconds', 'It raises an error', '1 second'],
          answer: 3,
          why: 'gather runs both concurrently on the event loop; while one waits, the other waits too, so the total is about 1 second.',
        },
      ],
    },
  ],

  // ── Python web frameworks: FastAPI first, then Django and Flask ────────────
  'python-web-frameworks': [
    {
      key: 'python-web-frameworks',
      title: 'First API with FastAPI: routes and parameters',
      min: 35,
      sum: '**FastAPI** builds APIs from ordinary Python functions with type hints: it reads path and query parameters from the signature, validates and converts them, and generates interactive OpenAPI docs. Install it in a venv, run the dev server and build read-only endpoints first. Flask and Django come later; the HTTP ideas are the same.',
      pts: [
        'Type hints on parameters are the validation: item_id: int rejects "abc" with a 422 response.',
        'Function parameters not in the path become query parameters; give them defaults to make them optional.',
        'Interactive docs at /docs come free from your type hints; use them to test while building.',
      ],
      learn: [
        'Setup: python -m venv .venv, pip install "fastapi[standard]", fastapi dev main.py for auto-reload',
        'App and routes: app = FastAPI(), @app.get("/items"), @app.post, @app.put, @app.delete',
        'Path parameters: @app.get("/items/{item_id}") with item_id: int, converted and validated automatically',
        'Query parameters: q: str | None = None, limit: int = 10; Query(ge=1, le=100) for limits',
        'Responses: return a dict or list and FastAPI serialises it to JSON; status_code=201 on the decorator',
        'Errors: raise HTTPException(status_code=404, detail="Item not found") for unknown ids',
        'Docs: open /docs (Swagger UI) and /openapi.json to see the schema generated from your code',
      ],
      tasks: [
        {
          key: 'build-books-read-api',
          kind: 'build',
          title:
            'Build GET /books (with limit and author filters) and GET /books/{id} over an in-memory list, returning 404 for unknown ids',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'A FastAPI route is declared as def get_item(item_id: int). What happens on a request to /items/abc?',
          options: [
            'item_id is the string "abc"',
            'The server crashes',
            'FastAPI returns a 422 validation error',
            'item_id becomes 0',
          ],
          answer: 2,
          why: 'FastAPI validates path parameters from the type hint; "abc" is not an int, so it replies 422 with details.',
        },
        {
          q: 'In @app.get("/items") def list_items(limit: int = 10), what is limit?',
          options: [
            'An optional query parameter, e.g. /items?limit=5',
            'A path parameter',
            'A header',
            'A request body field',
          ],
          answer: 0,
          why: 'Parameters that are not in the path and are simple types are read from the query string; the default makes it optional.',
        },
      ],
    },
    {
      key: 'python-web-frameworks-pydantic',
      title: 'Pydantic models, validation and dependencies',
      min: 40,
      sum: 'Request and response bodies are described with **Pydantic** models: FastAPI parses JSON into them, validates every field and documents them. Use separate models for input and output so clients cannot set server fields and you never leak secrets. **Dependencies** with `Depends` share things like the current user or a database session across routes.',
      pts: [
        'Have separate models such as ItemCreate (input) and ItemOut (output); never return a model holding a password hash.',
        'response_model filters the output to the declared fields, even if you return extra data.',
        'A dependency that uses yield runs its cleanup code after the response is sent.',
      ],
      learn: [
        'BaseModel: fields with types and defaults, Field(min_length=1, max_length=200), Field(gt=0) for prices',
        'Body parsing: a parameter typed as a model is read from the JSON body; invalid input returns 422 with field errors',
        'Model methods: model_dump(), model_dump(exclude_unset=True) for PATCH, model_validate(data)',
        'Output models: response_model=ItemOut or a return type annotation; list[ItemOut] for collections',
        'Custom validation: @field_validator for one field, @model_validator for checks across fields',
        'Dependencies: def get_settings(), Annotated[Settings, Depends(get_settings)], dependencies calling dependencies',
        'Yield dependencies: def get_db(): open session, yield it, close in finally',
        'Routers: APIRouter(prefix="/items", tags=["items"]) and app.include_router to split files',
      ],
      tasks: [
        {
          key: 'build-books-crud',
          kind: 'build',
          title:
            'Add POST, PATCH and DELETE to the books API with BookCreate, BookUpdate and BookOut models and an APIRouter',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'Why use model_dump(exclude_unset=True) when handling a PATCH request?',
          options: [
            'To include default values',
            'To validate the body twice',
            'To speed up JSON parsing',
            'To update only the fields the client actually sent',
          ],
          answer: 3,
          why: 'exclude_unset drops fields the client did not send, so defaults do not overwrite stored values in a partial update.',
        },
        {
          q: 'What does response_model=UserOut do when the handler returns an object that also has password_hash?',
          options: [
            'Returns password_hash too',
            'Filters the response to the fields declared on UserOut',
            'Raises a 500 error',
            'Encrypts password_hash',
          ],
          answer: 1,
          why: 'FastAPI validates and serialises the return value through the response model, keeping only its declared fields.',
        },
      ],
    },
    {
      key: 'python-web-frameworks-database',
      title: 'FastAPI with SQLAlchemy, migrations and tests',
      min: 45,
      depth: 'standard',
      sum: 'A real API stores data in a database. Use **SQLAlchemy 2.0** to map classes to tables and query them, create schema changes with **Alembic** migrations, and inject a session per request with a dependency. Test endpoints with `TestClient` and pytest, swapping the real database for a test one through `dependency_overrides`.',
      pts: [
        'One session per request, opened and closed by a yield dependency; never share a session globally.',
        'Change the schema only through migrations so every environment ends up with the same tables.',
        'A plain def endpoint runs in a thread pool; an async def endpoint must use async drivers only.',
      ],
      learn: [
        'Models: class Base(DeclarativeBase), class Book(Base) with Mapped[int] and mapped_column(primary_key=True)',
        'Engine and session: create_engine(url), sessionmaker, Session; SQLite for local work, PostgreSQL in production',
        'Queries: session.get(Book, id), session.scalars(select(Book).where(Book.author == a)).all(), add, commit',
        'Relationships: ForeignKey and relationship(back_populates=...), and avoiding N+1 with selectinload',
        'Alembic: alembic init, revision --autogenerate -m "msg", upgrade head, and reviewing the generated file',
        'Testing: pytest test files, client = TestClient(app), client.post("/books", json=...), assert status_code',
        'Overrides: app.dependency_overrides[get_db] = a function yielding a session on a test database',
        'Sync vs async: def endpoints for blocking drivers, async def only with async drivers such as asyncpg',
      ],
      tasks: [
        {
          key: 'build-books-sqlalchemy',
          kind: 'build',
          title:
            'Store the books API in SQLite with SQLAlchemy 2.0, create the table with an Alembic migration, keep all routes working',
          minutes: 50,
        },
        {
          key: 'practice-pytest-api',
          kind: 'practice',
          title: 'Write pytest tests with TestClient for create, list, 404 and 422 cases using a dependency override',
          minutes: 35,
        },
      ],
      quiz: [
        {
          q: 'Inside an async def FastAPI endpoint you call a blocking database driver. What is the problem?',
          options: [
            'It blocks the event loop, so other requests stall',
            'FastAPI refuses to start',
            'Nothing; FastAPI moves it to a thread',
            'The query runs twice',
          ],
          answer: 0,
          why: 'async def endpoints run on the event loop; a blocking call stops it. Use a plain def endpoint or an async driver.',
        },
        {
          q: 'How do you make tests use a test database without editing route code?',
          options: [
            'Set a global variable',
            'Run the tests against production',
            'Override the get_db dependency with app.dependency_overrides',
            'Delete the routes',
          ],
          answer: 2,
          why: 'dependency_overrides replaces a dependency for the whole app, so every route receives the test session instead.',
        },
      ],
    },
    {
      key: 'python-web-frameworks-django-flask',
      title: 'Django and Flask compared with FastAPI',
      min: 40,
      depth: 'optional',
      sum: '**Django** is a batteries-included framework: ORM, migrations, admin site, auth and forms, with Django REST Framework for APIs. **Flask** is a minimal core where you pick each extension yourself. Many Indian product companies and startups run Django, so learn its project layout and build the same small API once to compare.',
      pts: [
        'Django: models.py defines tables, makemigrations creates migration files, migrate applies them.',
        'The Django admin gives a working data editor from your models in minutes.',
        'Flask leaves validation, ORM and auth to extensions you choose; FastAPI includes validation and docs.',
      ],
      learn: [
        'Django project: django-admin startproject, python manage.py startapp, INSTALLED_APPS, runserver',
        'Models and migrations: models.Model, CharField, ForeignKey, makemigrations, migrate',
        'ORM queries: Book.objects.filter(author=a), get, exclude, order_by, select_related to avoid N+1',
        'Admin: createsuperuser, admin.site.register(Book), list_display and search_fields',
        'URLs and views: urls.py with path("books/<int:pk>/", view), function views returning JsonResponse',
        'Django REST Framework: ModelSerializer, ModelViewSet, a router, and built-in pagination settings',
        'Flask: app = Flask(__name__), @app.get("/books/<int:id>"), request.get_json(), returning dicts, blueprints',
        'Choosing: Django for admin-heavy products, FastAPI for typed async APIs, Flask for small services',
      ],
      tasks: [
        {
          key: 'build-django-books',
          kind: 'build',
          title:
            'Build the books API in Django with DRF (ModelSerializer plus ModelViewSet) and manage books in the admin',
          minutes: 55,
        },
      ],
      quiz: [
        {
          q: 'After adding a field to a Django model, which commands update the database?',
          options: [
            'python manage.py runserver',
            'python manage.py makemigrations, then migrate',
            'pip install, then collectstatic',
            'python manage.py flush',
          ],
          answer: 1,
          why: 'makemigrations writes a migration file describing the change and migrate applies it to the database.',
        },
        {
          q: 'What does select_related("author") do in a Django queryset?',
          options: [
            "Fetches each book's author in the same query with a JOIN",
            'Sorts by author',
            'Filters out books without authors',
            'Caches the queryset forever',
          ],
          answer: 0,
          why: 'select_related follows foreign keys with a SQL JOIN, avoiding one extra query per book (the N+1 problem).',
        },
      ],
    },
  ],

  // ── Java and Spring Boot ───────────────────────────────────────────────────
  'java-spring': [
    {
      key: 'java-spring',
      title: 'Java 21 basics: JDK, types and control flow',
      min: 35,
      sum: 'Java is a statically typed language compiled to bytecode that runs on the JVM, and it is the most common backend language in Indian service and product companies. Install JDK 21, compile and run a class, and learn primitive types, strings, arrays and modern control flow such as switch expressions.',
      pts: [
        'Compare strings with equals(), not ==; == checks whether two references point to the same object.',
        'int overflows silently past about 2.1 billion; use long for large counts and sums.',
        'Arrays have a fixed length; use ArrayList when the size changes.',
      ],
      learn: [
        'Setup: install JDK 21, check java -version, run a single file with java Main.java, or javac then java',
        'Program shape: public class Main, public static void main(String[] args), packages and file names',
        'Primitive types: int, long, double, boolean, char; casting; integer division and overflow',
        'Strings: immutable, equals vs ==, length, charAt, substring, split, StringBuilder for loops',
        'Control flow: if/else, for, enhanced for, while, break/continue, and var for local type inference',
        'Switch expressions: case A, B -> value; yield in blocks; text blocks with triple quotes',
        'Arrays: new int[n], int[] a = {1, 2}, a.length, Arrays.sort, Arrays.toString, 2D arrays',
        'Methods: static methods, parameters passed by value (object references are copied too), overloading',
      ],
      tasks: [
        {
          key: 'practice-java-drills',
          kind: 'practice',
          title:
            'Solve in Java: reverse a string, check a palindrome, count word frequency with arrays, print a multiplication table',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'String a = new String("hi"); String b = "hi"; What do a == b and a.equals(b) return?',
          options: ['true and true', 'false and false', 'false and true', 'true and false'],
          answer: 2,
          why: '== compares references and new String creates a separate object; equals compares the characters, which match.',
        },
        {
          q: 'What is the value of 7 / 2 in Java when both operands are int?',
          options: ['3', '3.5', '4', 'A compile error'],
          answer: 0,
          why: 'Integer division truncates towards zero, so 7 / 2 is 3. Use 7 / 2.0 for 3.5.',
        },
      ],
    },
    {
      key: 'java-spring-oop',
      title: 'Java OOP: classes, interfaces, records, enums',
      min: 40,
      sum: 'Java code is organised into classes. Learn encapsulation with private fields, constructors, inheritance and **interfaces**, and the modern features that cut boilerplate: **records** for immutable data, **enums** for fixed sets, and sealed types with pattern matching in Java 21. The equals/hashCode contract matters as soon as objects go into a HashMap.',
      pts: [
        'If you override equals you must override hashCode, or HashMap and HashSet will misbehave.',
        'Program to interfaces (List, Repository) so implementations can be swapped and mocked.',
        'Records give immutable data classes with constructor, accessors, equals, hashCode and toString.',
      ],
      learn: [
        'Classes: fields, constructors, this, private/protected/public, getters, static vs instance members',
        'Inheritance: extends, super(...), @Override, polymorphism through a parent-type reference',
        'Abstract classes vs interfaces: implements, default methods, when to use which',
        'Object contract: equals, hashCode and toString; why equal objects must have equal hash codes',
        'Records: record Point(int x, int y), compact constructors for validation, records as DTOs',
        'Enums: values(), fields and methods on enums, switch over an enum',
        'Java 21 patterns: sealed interfaces with permits, switch pattern matching and record patterns',
      ],
      tasks: [
        {
          key: 'build-shapes-hierarchy',
          kind: 'build',
          title:
            'Model a sealed Shape interface with Circle, Rectangle and Triangle records and compute areas with a pattern-matching switch',
          minutes: 35,
        },
        {
          key: 'practice-bank-account',
          kind: 'practice',
          title:
            'Write a BankAccount class with private balance, deposit and withdraw that rejects overdrafts with an exception',
          minutes: 25,
        },
      ],
      quiz: [
        {
          q: 'A class overrides equals but not hashCode. What goes wrong?',
          options: [
            'It will not compile',
            'toString stops working',
            'Equal objects may land in different HashMap buckets, so lookups fail',
            'Nothing',
          ],
          answer: 2,
          why: 'HashMap finds the bucket with hashCode first; equal objects with different hash codes are never compared with equals.',
        },
        {
          q: 'What does record User(String name, int age) {} generate?',
          options: [
            'Only a constructor',
            'Setters for name and age',
            'A database table',
            'A constructor, name() and age() accessors, equals, hashCode and toString',
          ],
          answer: 3,
          why: 'Records are immutable data carriers; the compiler generates the canonical constructor, accessors and the Object methods.',
        },
      ],
    },
    {
      key: 'java-spring-collections',
      title: 'Collections, generics, lambdas and streams',
      min: 40,
      sum: 'The Collections Framework (List, Set, Map, Deque) is used in every Java program and every coding interview. **Generics** make collections type-safe. **Lambdas** and the **Stream API** let you filter, transform and group data declaratively, which is how most modern Spring code processes lists.',
      pts: [
        'HashMap gives O(1) average get/put without order; LinkedHashMap keeps insertion order; TreeMap keeps keys sorted.',
        'List.of(...) and stream.toList() return unmodifiable lists; adding to them throws an exception.',
        'Streams are lazy and single-use: nothing runs until a terminal operation such as toList() or count().',
      ],
      learn: [
        'Lists: ArrayList vs LinkedList, add, get, remove, contains, sort with Comparator.comparing',
        'Sets and maps: HashSet, HashMap get/put/getOrDefault/merge/computeIfAbsent, iterating entrySet()',
        'Ordered variants: LinkedHashMap, TreeMap, ArrayDeque as stack and queue, PriorityQueue',
        'Generics: List<String>, writing a generic method <T>, bounded types <T extends Comparable<T>>',
        'Lambdas: functional interfaces Function, Predicate, Supplier, Consumer; method references User::name',
        'Streams: filter, map, sorted, distinct, limit, reduce, anyMatch, toList()',
        'Collectors: groupingBy, counting, toMap, joining; building a word count with groupingBy',
        'Optional: findFirst returns Optional; orElse, orElseThrow, map; never call get() without a check',
      ],
      tasks: [
        {
          key: 'practice-stream-queries',
          kind: 'practice',
          title:
            'Given a list of Student records, use streams to get the top 3 by marks, average per branch and names joined by commas',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'You need a map that iterates in sorted key order. Which do you choose?',
          options: ['HashMap', 'TreeMap', 'LinkedHashMap', 'ArrayList'],
          answer: 1,
          why: 'TreeMap is a red-black tree that keeps keys sorted, with O(log n) operations; HashMap has no order guarantee.',
        },
        {
          q: 'What happens in names.stream().filter(n -> n.startsWith("A")); with no terminal operation?',
          options: [
            'The filter runs and prints results',
            'The list is modified',
            'A compile error',
            'Nothing runs, because streams are lazy',
          ],
          answer: 3,
          why: 'Intermediate operations only describe the pipeline; work happens when a terminal operation such as toList() runs.',
        },
      ],
    },
    {
      key: 'java-spring-build-tools',
      title: 'Exceptions, Maven/Gradle and project layout',
      min: 35,
      sum: 'Before Spring, learn how Java handles failure and how real projects are built. Java separates **checked** exceptions (must be declared or caught) from **unchecked** ones. **Maven** or **Gradle** download dependencies, compile, test and package your app into a jar; Spring Boot projects ship with a wrapper script so everyone uses the same build tool version.',
      pts: [
        'try-with-resources closes anything that implements AutoCloseable, even when an exception is thrown.',
        'Use the wrapper (./mvnw or ./gradlew) instead of a globally installed build tool.',
        'Source code lives in src/main/java and tests in src/test/java; the build tool expects this layout.',
      ],
      learn: [
        'Exceptions: try/catch/finally, multi-catch, throw, throws, checked (IOException) vs unchecked (RuntimeException)',
        'Custom exceptions: class NotFoundException extends RuntimeException, with a clear message',
        'try-with-resources: try (var reader = Files.newBufferedReader(path)) { ... }',
        'Maven: pom.xml groupId, artifactId, dependencies with scope, mvn test, mvn package, target/*.jar',
        'Gradle: build.gradle(.kts) dependencies with implementation and testImplementation, ./gradlew build',
        'Layout: src/main/java, src/main/resources, src/test/java, and package names matching folders',
        'JUnit 5: @Test, assertEquals, assertThrows, @BeforeEach; run with mvn test or ./gradlew test',
      ],
      tasks: [
        {
          key: 'build-maven-cli',
          kind: 'build',
          title:
            'Create a Maven project that reads a CSV of marks, prints averages, throws a custom exception on bad rows, with 3 JUnit tests',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'Which statement about checked exceptions in Java is true?',
          options: [
            'The compiler forces you to catch or declare them',
            'They extend RuntimeException',
            'They cannot be caught',
            'They only happen at compile time',
          ],
          answer: 0,
          why: 'Checked exceptions such as IOException must be caught or declared with throws; RuntimeException subclasses are unchecked.',
        },
        {
          q: 'Where does a Maven or Gradle project put its unit tests by convention?',
          options: ['src/main/test', 'test/', 'src/test/java', 'resources/tests'],
          answer: 2,
          why: 'The standard layout puts production code in src/main/java and tests in src/test/java; both tools find them there.',
        },
      ],
    },
    {
      key: 'java-spring-boot-basics',
      title: 'Spring Boot 3: beans, DI and first controller',
      min: 40,
      sum: 'Spring Boot creates and wires your objects (**beans**) for you through **dependency injection**, and auto-configures a web server, JSON and database support based on the starters on your classpath. Generate a project with Spring Initializr (Java 21, Maven or Gradle, Spring Web), understand the layers, and expose your first GET endpoint.',
      pts: [
        'Use constructor injection with final fields; it makes dependencies explicit and classes easy to test.',
        '@SpringBootApplication scans its own package and subpackages for components; keep classes below it.',
        'Configuration goes in application.properties or application.yml and can be overridden by environment variables.',
      ],
      learn: [
        'Project: Spring Initializr with Java 21 and Spring Web, the main class with @SpringBootApplication, ./mvnw spring-boot:run',
        'Inversion of control: the application context creates beans and injects them into constructors',
        'Stereotypes: @Component, @Service, @Repository, @RestController, and the controller-service-repository layers',
        'Explicit beans: @Configuration classes with @Bean methods for objects you do not own',
        'Config: application.properties, server.port, @Value("${app.name}"), @ConfigurationProperties records',
        'Profiles: application-dev.properties, spring.profiles.active=dev, environment variable overrides',
        'First endpoint: @RestController with @GetMapping("/hello") returning a record that becomes JSON',
        'Actuator: add spring-boot-starter-actuator and check /actuator/health',
      ],
      tasks: [
        {
          key: 'build-hello-service',
          kind: 'build',
          title:
            'Create a Spring Boot app with a GreetingService injected into a controller, a configurable greeting and a dev profile',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'Why is constructor injection preferred over field injection with @Autowired on fields?',
          options: [
            'It starts faster',
            'Dependencies are explicit, can be final, and tests can pass mocks into the constructor',
            'Field injection is not supported in Spring Boot 3',
            'It avoids writing a controller',
          ],
          answer: 1,
          why: 'Constructor injection makes required dependencies visible and immutable, and plain unit tests can call the constructor.',
        },
        {
          q: 'A @Service class sits in a package outside the main application class package. What happens?',
          options: [
            'It is found anyway',
            'Spring copies it into the main package',
            'The app fails to compile',
            'Component scanning may not find it, so injecting it fails',
          ],
          answer: 3,
          why: '@SpringBootApplication scans its own package and below by default; classes elsewhere are not registered as beans.',
        },
      ],
    },
    {
      key: 'java-spring-rest',
      title: 'Spring REST controllers, validation and errors',
      min: 40,
      depth: 'standard',
      sum: 'Build a full CRUD REST API in Spring: map routes with `@GetMapping` and friends, read path variables, query parameters and JSON bodies, and return the right status codes with `ResponseEntity`. Validate request DTOs with Bean Validation and turn exceptions into consistent JSON errors in one `@RestControllerAdvice`.',
      pts: [
        'Use separate request and response DTOs (records); never bind JSON straight onto JPA entities.',
        '@Valid on a @RequestBody triggers Bean Validation; failures become a 400 response.',
        'Return 201 Created with a Location header for POST, and 204 No Content for DELETE.',
      ],
      learn: [
        'Mappings: @RequestMapping("/api/books") on the class, @GetMapping, @PostMapping, @PutMapping, @DeleteMapping',
        'Inputs: @PathVariable Long id, @RequestParam(defaultValue = "0") int page, @RequestBody CreateBookRequest req',
        'Responses: ResponseEntity.ok(body), ResponseEntity.created(uri).body(dto), ResponseEntity.noContent().build()',
        'Validation: spring-boot-starter-validation, @NotBlank, @Size, @Positive, @Email on record fields, @Valid',
        'Error handling: @RestControllerAdvice with @ExceptionHandler(NotFoundException.class) returning 404',
        'Problem details: return ProblemDetail.forStatusAndDetail(...) for a standard error JSON body',
        'Testing the web layer: @WebMvcTest with MockMvc, perform(get(...)), andExpect(status().isNotFound())',
      ],
      tasks: [
        {
          key: 'build-books-rest',
          kind: 'build',
          title:
            'Build a books CRUD API in Spring with DTO records, validation, a 404 for unknown ids and a global exception handler',
          minutes: 50,
        },
        {
          key: 'practice-mockmvc',
          kind: 'practice',
          title:
            'Write @WebMvcTest tests for create (201), invalid body (400) and missing book (404) with a mocked service',
          minutes: 35,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A POST body fails a @NotBlank check on a @Valid @RequestBody. What status does Spring return by default?',
          options: ['400 Bad Request', '500 Internal Server Error', '404 Not Found', '200 OK with nulls'],
          answer: 0,
          why: 'Validation failure raises MethodArgumentNotValidException, which Spring maps to 400 Bad Request.',
        },
        {
          q: 'Which annotation lets one class handle exceptions thrown by all controllers and return JSON?',
          options: ['@Service', '@RestControllerAdvice', '@Transactional', '@ResponseBody on each method'],
          answer: 1,
          why: 'A @RestControllerAdvice class with @ExceptionHandler methods applies to every controller and writes JSON responses.',
        },
      ],
    },
    {
      key: 'java-spring-data-jpa',
      title: 'Spring Data JPA: entities, repositories, SQL',
      min: 45,
      depth: 'standard',
      sum: 'Spring Data JPA maps Java classes to tables with Hibernate and generates repository implementations from interfaces. Define entities, use `JpaRepository` for CRUD and paging, write derived and custom queries, and manage transactions. Know the N+1 problem and lazy loading, because both show up in interviews and in slow APIs.',
      pts: [
        'Repository methods named findByEmailAndActive are turned into SQL automatically.',
        'Use Flyway migrations for schema changes; avoid ddl-auto=update beyond quick experiments.',
        'Lazy relations loaded in a loop cause N+1 queries; fetch them with a join fetch or an entity graph.',
      ],
      learn: [
        'Setup: spring-boot-starter-data-jpa plus a driver (H2 for tests, PostgreSQL for real), spring.datasource.* settings',
        'Entities: @Entity, @Id, @GeneratedValue(strategy = GenerationType.IDENTITY), @Column(nullable = false, unique = true)',
        'Repositories: interface BookRepository extends JpaRepository<Book, Long>; save, findById, findAll, deleteById',
        'Queries: derived methods findByAuthorOrderByTitle, @Query with JPQL and named parameters',
        'Paging: Pageable from ?page=0&size=20&sort=title, returning Page<T> or a mapped list of DTOs',
        'Relationships: @ManyToOne, @OneToMany(mappedBy = ...), FetchType.LAZY, and the N+1 problem',
        'Transactions: @Transactional on service methods, rollback on unchecked exceptions, readOnly = true',
        'Migrations: Flyway files V1__create_books.sql in db/migration, applied at startup',
      ],
      tasks: [
        {
          key: 'build-books-jpa',
          kind: 'build',
          title:
            'Persist the books API with Spring Data JPA and a Flyway migration, add paging and a findByAuthor endpoint',
          minutes: 55,
        },
      ],
      quiz: [
        {
          q: 'Listing 50 orders and calling order.getCustomer().getName() on each lazy relation runs how many queries?',
          options: ['1', '2', '51 (1 for orders plus 1 per customer)', '50'],
          answer: 2,
          why: 'This is the N+1 problem: each lazy customer loads separately. A join fetch or entity graph loads them in one query.',
        },
        {
          q: 'By default, which exceptions make a @Transactional method roll back?',
          options: [
            'Unchecked exceptions (RuntimeException and Error)',
            'Only checked exceptions',
            'None; you must call rollback()',
            'Any log message at ERROR level',
          ],
          answer: 0,
          why: 'Spring rolls back on RuntimeException and Error by default; checked exceptions commit unless rollbackFor is set.',
        },
      ],
    },
    {
      key: 'java-spring-production',
      title: 'Spring Boot tests, security and virtual threads',
      min: 40,
      depth: 'optional',
      sum: 'Finish the service the way teams ship it: integration tests across the layers, a basic **Spring Security** setup that protects endpoints, and Java 21 **virtual threads** so blocking request handling scales. Package it as a runnable jar and check it starts with the production profile.',
      pts: [
        'Adding Spring Security locks every endpoint by default; configure a SecurityFilterChain to open public routes.',
        'spring.threads.virtual.enabled=true runs request handling on virtual threads in Spring Boot 3.2+.',
        '@SpringBootTest starts the whole context: thorough but slower, so keep most tests narrower.',
      ],
      learn: [
        'Test slices: @WebMvcTest for controllers, @DataJpaTest for repositories, @SpringBootTest for full flows',
        'Mocks: Mockito when(...).thenReturn(...), @MockitoBean (replaces the older @MockBean) in Spring tests',
        'Spring Security: a SecurityFilterChain bean, permitAll for public routes, authenticated() for the rest',
        'Passwords: a PasswordEncoder bean with BCryptPasswordEncoder; never store plain passwords',
        'Token auth: oauth2ResourceServer().jwt() to validate JWT bearer tokens issued by an identity provider',
        'Virtual threads: what they are, enabling them with one property, and why pinning on synchronized matters less in newer JDKs',
        'Packaging: ./mvnw package, java -jar target/app.jar --spring.profiles.active=prod',
      ],
      tasks: [
        {
          key: 'build-secure-books',
          kind: 'build',
          title:
            'Protect POST, PUT and DELETE in the books API with Spring Security while keeping GET public, and test both cases',
          minutes: 50,
        },
      ],
      quiz: [
        {
          q: 'You add spring-boot-starter-security and change nothing else. What happens to your endpoints?',
          options: [
            'Nothing changes',
            'Only POST is protected',
            'The app fails to start',
            'All endpoints require authentication by default',
          ],
          answer: 3,
          why: 'Spring Security secures everything by default; you open public routes with a SecurityFilterChain configuration.',
        },
        {
          q: 'What is the main benefit of Java 21 virtual threads for a Spring MVC service?',
          options: [
            'Faster CPU-bound maths',
            'Many concurrent blocking requests without a large platform thread pool',
            'Automatic caching',
            'No need for a database',
          ],
          answer: 1,
          why: 'Virtual threads are cheap; a blocked one releases its carrier thread, so thread-per-request code handles many waits.',
        },
      ],
    },
  ],

  // ── Go: zero to a small REST API ───────────────────────────────────────────
  go: [
    {
      key: 'go',
      title: 'Go toolchain, syntax and basic types',
      min: 35,
      sum: 'Go is a small, compiled, statically typed language built for network services and tools. Install the toolchain, create a module, and learn variables, basic types, functions and the single `for` loop. The tools are part of the language: `go fmt`, `go vet` and `go test` come built in.',
      pts: [
        'Every variable has a zero value: 0, "", false or nil; there is no uninitialised memory.',
        ':= declares and assigns inside functions; var works everywhere, including package level.',
        'Go has one loop keyword, for, which also covers while-style and infinite loops.',
      ],
      learn: [
        'Toolchain: install Go 1.22+, go version, go mod init example.com/app, go run ., go build',
        'Program shape: package main, import blocks, func main(), and that unused imports and variables are errors',
        'Variables: var x int, x := 5, const, multiple assignment, zero values for every type',
        'Basic types: int, int64, float64, string, bool, byte, rune; explicit conversions like float64(n)',
        'Functions: parameters, multiple return values, named results, variadic ...int',
        'Control flow: for i := 0; i < n; i++, for cond, for range, if with an init statement, switch without fallthrough',
        'Range over int (Go 1.22): for i := range 10, and per-iteration loop variables',
        'Tools: go fmt, go vet, and reading errors from the compiler',
      ],
      tasks: [
        {
          key: 'practice-go-drills',
          kind: 'practice',
          title:
            'Solve in Go: FizzBuzz, reverse a string by runes, sum digits, and a function returning both min and max of a list',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'What is the value of s after var s string in Go?',
          options: ['nil', 'An empty string ""', 'Undefined', 'A compile error'],
          answer: 1,
          why: 'Every Go type has a zero value; for string it is the empty string. Only pointers, slices, maps and similar can be nil.',
        },
        {
          q: 'A Go file imports "os" but never uses it. What happens?',
          options: ['The import is ignored', 'A warning only', 'It fails to compile', 'It runs but slower'],
          answer: 2,
          why: 'Unused imports and unused local variables are compile errors in Go, which keeps code clean.',
        },
      ],
    },
    {
      key: 'go-collections-structs',
      title: 'Slices, maps, structs and methods',
      min: 40,
      sum: "Slices and maps are Go's everyday collections, and structs with methods replace classes. A slice is a view over an array with a length and capacity, so `append` and sharing behave in ways you must understand. Methods can have value or pointer receivers, which decides whether they can change the struct.",
      pts: [
        'append may return a new backing array; always write s = append(s, x).',
        'Reading a missing map key returns the zero value; use v, ok := m[k] to tell absent from zero.',
        'Use a pointer receiver when a method changes the struct or the struct is large.',
      ],
      learn: [
        'Arrays vs slices: [3]int is fixed, []int is a slice; len, cap, make([]int, 0, 10)',
        'Slicing: s[1:3] shares the backing array; copy(dst, src) for an independent copy',
        'append: growth and reallocation, and why two slices can unexpectedly share data',
        'Maps: make(map[string]int), m[k]++, v, ok := m[k], delete(m, k), random iteration order',
        'Packages slices and maps: slices.Sort, slices.Contains, slices.Index, maps.Keys',
        'Structs: type User struct { Name string; Age int }, literals, embedding, struct tags `json:"name"`',
        'Methods: func (u User) Greet() vs func (u *User) Rename(n string); automatic & and * on calls',
        'Pointers: &x, *p, new; nil pointers; no pointer arithmetic',
      ],
      tasks: [
        {
          key: 'build-gradebook',
          kind: 'build',
          title:
            'Build a gradebook with a Student struct, a map from roll number to student and methods to add marks and rank students',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'm := map[string]int{}; v := m["x"]. What is v?',
          options: ['0', 'nil', 'A panic', '-1'],
          answer: 0,
          why: 'A missing key returns the value type\'s zero value, 0 for int. Use v, ok := m["x"] to know whether the key exists.',
        },
        {
          q: 'func (c Counter) Inc() { c.n++ } is called as c.Inc(). Why does c.n not change?',
          options: [
            'Methods cannot change fields',
            'n must be exported',
            'Inc must return c',
            'The value receiver gets a copy; use a pointer receiver (c *Counter)',
          ],
          answer: 3,
          why: 'A value receiver works on a copy of the struct; a pointer receiver modifies the original.',
        },
      ],
    },
    {
      key: 'go-interfaces-errors',
      title: 'Interfaces, errors and packages',
      min: 40,
      sum: 'Go interfaces are satisfied implicitly: any type with the right methods fits, which keeps code decoupled and easy to test. Errors are ordinary values returned as the last result and checked with `if err != nil`; wrap them with context and inspect them with `errors.Is` and `errors.As`. Organise code into packages where capitalised names are exported.',
      pts: [
        'Keep interfaces small and define them where they are used, not where they are implemented.',
        'Wrap with fmt.Errorf("load user %d: %w", id, err) so callers can still match the cause.',
        'panic is for programmer bugs; expected failures such as bad input or a missing row return an error.',
      ],
      learn: [
        'Interfaces: type Store interface { Get(id int) (Item, error) }, implicit satisfaction, io.Reader and io.Writer',
        'any and type assertions: v, ok := x.(string), and type switches with switch v := x.(type)',
        'Error basics: errors.New, return nil on success, the if err != nil pattern',
        'Wrapping: fmt.Errorf with %w, errors.Is(err, ErrNotFound), errors.As(err, &target)',
        'Sentinel and custom errors: var ErrNotFound = errors.New(...), a struct type with an Error() method',
        'Packages: one folder per package, exported names start with a capital letter, internal/ for private code',
        'Generics: func Map[T, U any](s []T, f func(T) U) []U, and constraints such as cmp.Ordered',
      ],
      tasks: [
        {
          key: 'build-store-interface',
          kind: 'build',
          title:
            'Define a Store interface with an in-memory implementation that returns a wrapped ErrNotFound, and check it with errors.Is',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'How does a Go type declare that it implements an interface?',
          options: [
            'With the implements keyword',
            "By having all the interface's methods; no declaration is needed",
            'By embedding the interface name',
            'By registering it in init()',
          ],
          answer: 1,
          why: 'Go interfaces are satisfied implicitly: if the method set matches, the type implements the interface.',
        },
        {
          q: 'err := fmt.Errorf("get user: %w", ErrNotFound). What does errors.Is(err, ErrNotFound) return?',
          options: [
            'false, because the message changed',
            'It panics',
            'true, because %w keeps the wrapped error in the chain',
            'Only true in tests',
          ],
          answer: 2,
          why: '%w wraps the original error, and errors.Is walks the chain of wrapped errors to find a match.',
        },
      ],
    },
    {
      key: 'go-http-api',
      title: 'REST API with net/http and JSON',
      min: 45,
      sum: "Go's standard library is enough for a production REST API. Since Go 1.22, `http.ServeMux` supports method and wildcard patterns such as `GET /items/{id}`, so you rarely need a router library. Decode and encode JSON with struct tags, write correct status codes, and add middleware by wrapping handlers.",
      pts: [
        'Each request runs in its own goroutine; protect shared in-memory data with a sync.Mutex.',
        'Set the Content-Type header and call WriteHeader before writing the body; later header changes are ignored.',
        'Always configure server timeouts such as ReadHeaderTimeout instead of a bare http.ListenAndServe in production.',
      ],
      learn: [
        'Handlers: func(w http.ResponseWriter, r *http.Request), http.HandlerFunc, mux := http.NewServeMux()',
        'Go 1.22 patterns: mux.HandleFunc("GET /items/{id}", h), r.PathValue("id"), automatic 405 on wrong method',
        'JSON in: json.NewDecoder(r.Body).Decode(&req), DisallowUnknownFields, 400 on decode errors',
        'JSON out: w.Header().Set("Content-Type", "application/json"), w.WriteHeader(201), json.NewEncoder(w).Encode(v)',
        'Struct tags: `json:"title"`, omitempty, and the json:"-" tag to hide a field',
        'Shared state: a store struct with a sync.Mutex (or RWMutex) guarding a map of items',
        'Middleware: func(next http.Handler) http.Handler for logging and recovery; log/slog for structured logs',
        'Server: &http.Server{Addr, Handler, ReadHeaderTimeout}, srv.ListenAndServe(), strconv.Atoi for ids',
      ],
      tasks: [
        {
          key: 'build-todo-api',
          kind: 'build',
          title:
            'Build a todo REST API with net/http 1.22 patterns: list, get, create, update and delete, with a mutex-guarded map',
          minutes: 55,
        },
      ],
      quiz: [
        {
          q: 'With Go 1.22+ ServeMux, how do you read the id in a handler registered for "GET /todos/{id}"?',
          options: ['r.URL.Query().Get("id")', 'mux.Vars(r)["id"]', 'r.Header.Get("id")', 'r.PathValue("id")'],
          answer: 3,
          why: 'Go 1.22 added wildcard patterns to ServeMux; r.PathValue returns the matched segment as a string.',
        },
        {
          q: 'Two requests update the same in-memory map at once in a net/http server. What is the risk?',
          options: [
            'A data race, possibly a crash with a concurrent map write error',
            'None; handlers run one at a time',
            'The second request waits automatically',
            'Go copies the map per request',
          ],
          answer: 0,
          why: 'The server runs each request in its own goroutine; unsynchronised map writes are a race and Go may abort the program.',
        },
      ],
    },
    {
      key: 'go-concurrency',
      title: 'Goroutines, channels, select and context',
      min: 45,
      depth: 'standard',
      sum: "Concurrency is Go's signature feature. **Goroutines** are cheap functions running concurrently and **channels** pass values between them safely. `select` waits on several channels, `sync.WaitGroup` waits for a group, and `context.Context` carries cancellation and deadlines through a request so no goroutine is left running forever.",
      pts: [
        'Every goroutine you start needs a clear way to stop; a goroutine blocked forever is a leak.',
        'Only the sender closes a channel; sending on a closed channel panics.',
        'Pass ctx as the first parameter and stop work when ctx.Done() is closed.',
      ],
      learn: [
        'Goroutines: go f(), why main exiting kills them, and sync.WaitGroup Add/Done/Wait',
        'Channels: make(chan int), unbuffered vs buffered, send and receive block, close and range over a channel',
        'select: waiting on several channels, a default case, and time.After for timeouts',
        'Patterns: worker pool with a jobs channel, fan-out and fan-in, a semaphore with a buffered channel',
        'Shared memory: sync.Mutex, sync.RWMutex, sync.Once, and atomic counters',
        'context: context.WithTimeout, WithCancel, defer cancel(), checking ctx.Done() and ctx.Err()',
        'Request contexts: r.Context() in handlers, passed to database and outgoing HTTP calls',
        'Race detector: go test -race and go run -race to find data races',
      ],
      tasks: [
        {
          key: 'build-worker-pool',
          kind: 'build',
          title:
            'Build a worker pool that checks 50 URLs from a slice with 5 workers, a 2-second timeout per call via context, and collects results',
          minutes: 50,
        },
      ],
      quiz: [
        {
          q: 'What happens when you send on an unbuffered channel and no goroutine is receiving?',
          options: [
            'The value is dropped',
            'The sender blocks until a receiver is ready',
            'The channel grows automatically',
            'It returns an error',
          ],
          answer: 1,
          why: 'An unbuffered channel hands the value directly to a receiver, so the sender waits; with none, it blocks (deadlock if forever).',
        },
        {
          q: 'Why call defer cancel() after ctx, cancel := context.WithTimeout(parent, 2*time.Second)?',
          options: [
            'To start the timer',
            'It is required for the code to compile',
            "To release the context's resources as soon as the work is done",
            'To retry the operation',
          ],
          answer: 2,
          why: 'cancel stops the timer and frees the context; not calling it leaks resources until the timeout fires (go vet warns).',
        },
      ],
    },
    {
      key: 'go-testing-db',
      title: 'Go tests, database/sql and graceful shutdown',
      min: 45,
      depth: 'optional',
      sum: 'Finish the Go API: test handlers with `httptest`, write table-driven tests, store data in PostgreSQL or SQLite through `database/sql`, and shut down cleanly so in-flight requests finish. These are the habits interviewers look for when you say you built a Go service.',
      pts: [
        'Table-driven tests with t.Run give one named sub-test per case and are idiomatic Go.',
        'Always close rows with defer rows.Close() and check rows.Err() after the loop.',
        'srv.Shutdown(ctx) stops new connections and waits for running requests to finish.',
      ],
      learn: [
        'Testing basics: files ending _test.go, func TestX(t *testing.T), t.Errorf vs t.Fatalf, go test ./...',
        'Table-driven tests: a slice of cases with name, input and want, looped with t.Run(tc.name, ...)',
        'HTTP tests: httptest.NewRecorder with handler.ServeHTTP, or httptest.NewServer for a real client',
        'database/sql: sql.Open with a driver (pgx or a SQLite driver), db.PingContext, connection pool settings',
        'Queries: QueryRowContext(...).Scan(&a, &b), QueryContext with rows.Next, ExecContext, $1 placeholders',
        'Not found: errors.Is(err, sql.ErrNoRows) mapped to a 404 response',
        'Graceful shutdown: signal.NotifyContext(ctx, os.Interrupt), then srv.Shutdown with a timeout context',
      ],
      tasks: [
        {
          key: 'build-todo-postgres',
          kind: 'build',
          title:
            'Move the todo API to database/sql with SQLite or PostgreSQL, map sql.ErrNoRows to 404 and add graceful shutdown',
          minutes: 50,
        },
        {
          key: 'practice-table-tests',
          kind: 'practice',
          title: 'Write table-driven httptest tests for the todo API covering 201, 400, 404 and 405 responses',
          minutes: 35,
        },
      ],
      quiz: [
        {
          q: 'QueryRowContext(...).Scan(&title) finds no row. What does Scan return?',
          options: ['nil, with title empty', 'A panic', 'io.EOF', 'sql.ErrNoRows'],
          answer: 3,
          why: 'Scan returns sql.ErrNoRows when the query matched nothing; check it with errors.Is and map it to 404.',
        },
        {
          q: 'What does an httptest.ResponseRecorder let you do?',
          options: [
            'Call a handler directly and inspect the status, headers and body it wrote',
            'Record production traffic',
            'Replay requests against a live server',
            'Mock the database',
          ],
          answer: 0,
          why: 'NewRecorder implements http.ResponseWriter in memory, so a test can call ServeHTTP and assert on rec.Code and rec.Body.',
        },
      ],
    },
  ],

  // ── REST API design ────────────────────────────────────────────────────────
  'rest-api-design': [
    {
      key: 'rest-api-design',
      title: 'Resources, HTTP methods and status codes',
      min: 35,
      sum: 'A REST API exposes **resources** as nouns in URLs and uses HTTP methods as the verbs. Learn which methods are safe and idempotent, how to name and nest resources, and which status code to return in each common case. Getting these basics right makes an API predictable for every client and is a frequent interview topic.',
      pts: [
        'Plural nouns, no verbs in paths: POST /orders, not /createOrder.',
        'GET, PUT and DELETE are idempotent; POST is not, and PATCH is not guaranteed to be.',
        '401 means not authenticated; 403 means authenticated but not allowed.',
      ],
      learn: [
        'Resources: collections /users and items /users/42, nesting one level for ownership /users/42/orders',
        'Methods: GET reads, POST creates, PUT replaces, PATCH updates part, DELETE removes',
        'Safe and idempotent: safe = no state change (GET, HEAD); idempotent = repeating has the same effect (PUT, DELETE)',
        'Success codes: 200 OK with body, 201 Created with a Location header, 204 No Content',
        'Client errors: 400 malformed, 401 unauthenticated, 403 forbidden, 404 not found, 409 conflict, 422 failed validation',
        'Server errors: 500 for unexpected failures, 503 when temporarily unavailable; never 200 with an error inside',
        'Representations: JSON bodies, Content-Type and Accept headers, consistent camelCase or snake_case field names',
      ],
      tasks: [
        {
          key: 'practice-design-endpoints',
          kind: 'practice',
          title:
            'Design the endpoints, methods and status codes for a college library API with books, members and loans, in a table',
          minutes: 35,
        },
      ],
      quiz: [
        {
          q: 'A client creates an order successfully. Which response is most correct?',
          options: [
            '200 OK with no body',
            '201 Created with a Location header pointing to the new order',
            '204 No Content',
            '202 Accepted always',
          ],
          answer: 1,
          why: '201 signals that a resource was created, and Location tells the client its URL.',
        },
        {
          q: "A signed-in user requests another user's private invoice. What should the API return?",
          options: [
            '401 Unauthorized',
            '400 Bad Request',
            '403 Forbidden (or 404 to hide that it exists)',
            '500 Internal Server Error',
          ],
          answer: 2,
          why: 'The user is authenticated but not allowed; 403 fits, and some APIs use 404 so they do not reveal the invoice exists.',
        },
      ],
    },
    {
      key: 'rest-api-design-collections',
      title: 'Pagination, filtering, errors and versioning',
      min: 35,
      sum: 'Real APIs return lists that grow without limit, receive bad input and change over time. Paginate every list, support filtering and sorting through query parameters, return errors in one documented format, and plan how to version without breaking existing clients. Prefer additive changes; a new version is for breaking ones.',
      pts: [
        'Never return an unbounded list; set a default page size and a maximum.',
        'Cursor pagination stays correct when rows are inserted; offset pagination can skip or repeat items.',
        'Adding an optional field is non-breaking; renaming or removing one is breaking.',
      ],
      learn: [
        'Offset pagination: ?limit=20&offset=40, simple but slow for deep pages and unstable under inserts',
        'Cursor pagination: ?limit=20&after=<cursor>, an opaque cursor encoding the last sort key, and a next cursor in the response',
        'Filtering and sorting: ?status=open&sort=-created_at, allow-listing sortable fields',
        'Error format: problem details (RFC 9457) with type, title, status, detail and per-field errors',
        'Validation: validate types, ranges and required fields at the boundary, and report all field errors at once',
        'Versioning: /v1 in the path or a header; deprecate old versions with notice instead of breaking them',
        'Compatibility: additive changes, tolerant clients that ignore unknown fields, never reuse a field name',
      ],
      tasks: [
        {
          key: 'build-cursor-pagination',
          kind: 'build',
          title:
            'Add cursor pagination, a status filter and problem-details errors to the API you built in your server language',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'Why is cursor pagination preferred for a feed where new items keep arriving?',
          options: [
            'It allows jumping to page 500 directly',
            'It needs no index',
            'It is the only kind browsers support',
            'It continues from the last seen item, so inserts do not cause skips or repeats',
          ],
          answer: 3,
          why: 'Offsets shift when rows are added; a cursor anchors on the last item returned, so pages stay consistent.',
        },
        {
          q: 'Which change to a public API response is non-breaking for well-behaved clients?',
          options: [
            'Adding a new optional field',
            'Renaming a field',
            'Changing a number field to a string',
            'Removing a field',
          ],
          answer: 0,
          why: 'Clients that ignore unknown fields keep working when a field is added; renames, removals and type changes break them.',
        },
      ],
    },
    {
      key: 'rest-api-design-reliability',
      title: 'Idempotency keys, caching, rate limits, OpenAPI',
      min: 35,
      depth: 'standard',
      sum: 'Networks fail, so clients retry; your API must make retries safe. **Idempotency keys** stop a retried POST from charging twice, **ETags** enable caching and safe concurrent updates, and **rate limits** protect the service. Describe the whole contract in an **OpenAPI** document so clients, docs and tests share one source of truth.',
      pts: [
        'Store the result of a POST against its Idempotency-Key and replay it for repeated requests with the same key.',
        'If-Match with an ETag rejects stale updates with 412 instead of silently overwriting.',
        'Return 429 with a Retry-After header when a client exceeds its rate limit.',
      ],
      learn: [
        'Idempotency keys: client sends an Idempotency-Key header on POST; the server stores key, request hash and response',
        'Retries: retry only idempotent requests or those with a key, with exponential backoff and jitter',
        'Caching: Cache-Control max-age and no-store, ETag with If-None-Match returning 304 Not Modified',
        'Optimistic concurrency: ETag or version field, If-Match on PUT/PATCH, 412 Precondition Failed on mismatch',
        'Rate limiting: per-user or per-key limits, token bucket idea, 429 Too Many Requests with Retry-After',
        'Long operations: 202 Accepted with a status resource the client polls',
        'OpenAPI 3.1: paths, operations, schemas, responses and security schemes; generate docs and clients from it',
      ],
      tasks: [
        {
          key: 'build-idempotent-post',
          kind: 'build',
          title:
            'Add Idempotency-Key support to a POST /payments endpoint so that a repeated key returns the first response unchanged',
          minutes: 45,
        },
        {
          key: 'practice-openapi-spec',
          kind: 'practice',
          title: 'Write an OpenAPI 3.1 file for your library API with two paths, request schemas and error responses',
          minutes: 35,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A client times out on POST /payments and retries with the same Idempotency-Key. What should the server do?',
          options: [
            'Create a second payment',
            'Return 409 always',
            'Return the stored result of the first request without charging again',
            'Ignore the key',
          ],
          answer: 2,
          why: 'The key identifies the operation; the server replays the saved response so a retry never repeats the side effect.',
        },
        {
          q: 'A GET includes If-None-Match with the current ETag of the resource. What is the correct response?',
          options: [
            '304 Not Modified with no body',
            '200 OK with the full body',
            '412 Precondition Failed',
            '204 No Content',
          ],
          answer: 0,
          why: "A matching ETag means the client's cached copy is current, so the server sends 304 and saves the transfer.",
        },
      ],
    },
  ],

  // ── Authentication and authorisation ───────────────────────────────────────
  authentication: [
    {
      key: 'authentication',
      title: 'Passwords, sessions and JWTs',
      min: 40,
      sum: '**Authentication** proves who a user is; **authorisation** decides what they may do. Store passwords only as slow salted hashes, then keep users signed in with either a **server-side session** (a random ID in a secure cookie) or a signed **JWT**. Know the trade-offs: sessions are easy to revoke, JWTs avoid a lookup but are hard to revoke before they expire.',
      pts: [
        'Hash passwords with argon2id or bcrypt; never store plain text or a fast hash such as SHA-256.',
        'A JWT is signed, not encrypted: anyone holding it can read the payload.',
        'Session cookies should be HttpOnly, Secure and SameSite=Lax or Strict.',
      ],
      learn: [
        'AuthN vs AuthZ: identity first, then permission checks on every request, on the server only',
        'Password storage: argon2id or bcrypt with a per-user salt and a work factor; verify with the library compare function',
        'Login hygiene: generic "invalid email or password" errors, rate limiting and lockout against guessing',
        'Sessions: random session ID in a cookie, data in a server store, delete on logout, new ID after login',
        'Cookie flags: HttpOnly (no JavaScript access), Secure (HTTPS only), SameSite against CSRF, Max-Age',
        'JWT structure: header.payload.signature in base64url, claims sub, exp, iat, iss and aud',
        'JWT checks: verify signature with a pinned algorithm, check exp, iss and aud; reject alg none',
        'Access and refresh tokens: short-lived access token (minutes), rotating refresh token, revocation list on logout',
      ],
      tasks: [
        {
          key: 'build-auth-endpoints',
          kind: 'build',
          title:
            'Add register and login to your API with bcrypt or argon2 hashing, issue a 15-minute JWT, and protect one route with it',
          minutes: 55,
        },
      ],
      quiz: [
        {
          q: 'Which statement about a JWT is true?',
          options: [
            'Its payload is encrypted, so it can hold secrets',
            'The server must store every JWT it issues',
            'Anyone can decode the payload; the signature only proves it was not altered',
            'It never expires',
          ],
          answer: 2,
          why: 'The payload is base64url-encoded JSON, readable by anyone; the signature protects integrity, not confidentiality.',
        },
        {
          q: 'Why is bcrypt or argon2 used for passwords instead of SHA-256?',
          options: [
            'They are deliberately slow and salted, making brute force costly',
            'They produce shorter hashes',
            'They are reversible for password reset',
            'SHA-256 cannot hash strings',
          ],
          answer: 0,
          why: 'Fast hashes let attackers try billions of guesses; slow, salted, tunable hashes make cracking leaked hashes far harder.',
        },
      ],
    },
    {
      key: 'authentication-oauth',
      title: 'OAuth 2.0 with PKCE, OpenID Connect and RBAC',
      min: 40,
      depth: 'standard',
      sum: '"Sign in with Google" uses **OAuth 2.0** with **OpenID Connect**: the user signs in at the identity provider, your app receives a short-lived code and exchanges it for tokens. Public clients (mobile, desktop, single-page apps) must use **PKCE**. Once you know who the user is, enforce permissions with roles and object-level ownership checks.',
      pts: [
        'Use the Authorization Code flow with PKCE; the implicit flow is deprecated.',
        'OAuth access tokens grant API access; the OIDC ID token says who signed in. Do not use one for the other.',
        'Check ownership on every object: being signed in does not mean /orders/42 belongs to this user.',
      ],
      learn: [
        'OAuth roles: resource owner (user), client (your app), authorisation server, resource server (the API)',
        'Code flow: redirect to the provider with client_id, redirect_uri, scope and state; receive a code; exchange it for tokens',
        'PKCE: random code_verifier, code_challenge = base64url(SHA-256(verifier)), method S256, verifier sent at exchange',
        'Safety checks: exact redirect URI match, state against CSRF, nonce in OIDC, tokens never in URLs or logs',
        'OpenID Connect: openid scope, ID token claims sub, email, aud and exp; userinfo endpoint',
        'Machine-to-machine: client credentials flow for service calls without a user',
        'RBAC: roles map to permissions (admin can delete, user can read); checked in middleware or service code',
        "Object-level authorisation: query by id and owner, return 404 or 403 for other users' records (IDOR)",
      ],
      tasks: [
        {
          key: 'practice-pkce-generator',
          kind: 'practice',
          title:
            'Generate a PKCE code_verifier and S256 code_challenge in your server language and verify the pair matches',
          minutes: 25,
        },
        {
          key: 'build-rbac-middleware',
          kind: 'build',
          title:
            'Add roles to your API: users edit only their own records, admins edit any, with tests for each 403 case',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'What does PKCE protect against in the Authorization Code flow?',
          options: [
            'Slow logins',
            'An attacker who intercepts the authorisation code being able to exchange it for tokens',
            'Weak user passwords',
            'Expired refresh tokens',
          ],
          answer: 1,
          why: 'Only the client that created the code_verifier can redeem the code, so a stolen code alone is useless.',
        },
        {
          q: 'User A is signed in and calls GET /invoices/77, which belongs to user B. The API returns it. What is the flaw?',
          options: [
            'Missing HTTPS',
            'Wrong status code',
            'Missing pagination',
            'Broken object-level authorisation (IDOR): ownership was not checked',
          ],
          answer: 3,
          why: 'Authentication passed, but the server never checked that invoice 77 belongs to user A, so any user can read any invoice.',
        },
      ],
    },
  ],

  // ── GraphQL ────────────────────────────────────────────────────────────────
  graphql: [
    {
      key: 'graphql',
      title: 'GraphQL schemas, queries, mutations, resolvers',
      min: 40,
      sum: 'GraphQL exposes one endpoint with a typed **schema**; clients send a query naming exactly the fields they want and get back JSON of the same shape. **Resolvers** are functions that fetch each field. Learn the schema language, write queries and mutations with variables, and implement resolvers in your server language.',
      pts: [
        'A ! marks a field non-null; [Post!]! is a non-null list of non-null posts.',
        'Pass user input through variables, never by building query strings.',
        'Errors usually come back in an errors array next to partial data, often with HTTP 200.',
      ],
      learn: [
        'Schema language: type, scalar types Int, Float, String, Boolean, ID, lists and the ! non-null marker',
        'Root types: type Query for reads, type Mutation for writes, type Subscription for pushed updates',
        'Inputs and enums: input CreatePostInput, enum Status, and arguments on fields such as post(id: ID!)',
        'Queries: selection sets, nested fields, variables ($id: ID!), aliases and fragments',
        'Resolvers: (parent, args, context, info), resolving nested fields from the parent object',
        'Context: per-request data such as the signed-in user and database handle passed to every resolver',
        'Responses: data and errors keys, partial results, and introspection for tooling',
      ],
      tasks: [
        {
          key: 'build-blog-graphql',
          kind: 'build',
          title:
            'Build a GraphQL server for users and posts with queries user(id), posts(limit) and a createPost mutation',
          minutes: 50,
        },
      ],
      quiz: [
        {
          q: 'What does the type [String!] allow?',
          options: [
            'A null list, or a list with no null items',
            'A non-null list that may contain nulls',
            'Only a non-null list of non-null strings',
            'A single string',
          ],
          answer: 0,
          why: 'The inner ! forbids null items; without an outer ! the list itself may be null.',
        },
        {
          q: 'What is the main advantage of GraphQL over a set of fixed REST endpoints for a mobile screen?',
          options: [
            'It is always faster on the server',
            'It removes the need for authentication',
            'The client fetches exactly the fields it needs, often in one request',
            'It caches every response automatically',
          ],
          answer: 2,
          why: 'Clients shape the response, avoiding over-fetching and several round trips; server-side caching becomes harder.',
        },
      ],
    },
    {
      key: 'graphql-performance-security',
      title: 'GraphQL N+1, DataLoader, pagination and limits',
      min: 35,
      depth: 'standard',
      sum: 'Because resolvers run per field, a list of 50 posts with their authors can trigger 51 database queries: the **N+1 problem**. **DataLoader** batches and caches those lookups per request. Paginate lists with connections, and protect the single endpoint from expensive queries with depth and complexity limits and field-level authorisation.',
      pts: [
        'Create DataLoader instances per request so cached data never leaks between users.',
        'Limit query depth and cost; one nested query can otherwise ask for millions of objects.',
        'Check permissions in resolvers or the business layer, not only at the endpoint.',
      ],
      learn: [
        'N+1: count queries for posts { author { name } } with naive resolvers and see one per post',
        'DataLoader: batch function from keys to values in the same order, load(id) in resolvers, one loader per request',
        'Pagination: connections with edges, node, cursor and pageInfo { hasNextPage, endCursor }, first and after args',
        'Abuse limits: maximum depth, query cost analysis, timeouts, and persisted (allow-listed) queries',
        'Authorisation: user from context, field-level checks, never trusting IDs sent by the client',
        'Caching: POST requests bypass HTTP caches; persisted queries over GET and per-field cache hints help',
        'When to choose GraphQL: many clients with different needs vs a simple CRUD API where REST is easier',
      ],
      tasks: [
        {
          key: 'practice-dataloader',
          kind: 'practice',
          title:
            'Log SQL queries for posts { author { name } }, then add a per-request DataLoader and confirm it drops to 2 queries',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'Why should a DataLoader be created per request rather than once globally?',
          options: [
            'Global loaders are slower to create',
            "Its cache would otherwise serve one user's data to another and grow stale",
            'GraphQL forbids globals',
            'Batching only works on the first request',
          ],
          answer: 1,
          why: 'DataLoader caches by key; a shared instance would keep stale or permission-sensitive data across users and requests.',
        },
        {
          q: 'Which measure protects a GraphQL API from a deeply nested, very expensive query?',
          options: [
            'Enabling CORS',
            'Returning HTTP 200 for errors',
            'Using mutations instead of queries',
            'Query depth and complexity limits',
          ],
          answer: 3,
          why: 'Depth and cost limits reject queries that would fetch huge nested graphs before any resolver runs.',
        },
      ],
    },
  ],
};
