/**
 * Practice item seed (AI-drafted, status "draft" until reviewed).
 * Every skill has at least one item so a lesson check is always possible.
 * Code problems are adapted from resourceVault.ts (Promise.all polyfill,
 * LRU cache) plus a few short warm-ups; they run in the in-browser runner.
 */
import type { PracticeItem, PracticeSolution } from '../../src/types';

type Diff = 'easy' | 'medium' | 'hard';
const base = (skill: string, n: number, prompt: string, explanation: string, difficulty: Diff = 'easy') => ({
  id: `${skill}-q${n}`,
  skill_id: skill,
  lesson_id: `lesson-${skill}`,
  prompt,
  explanation,
  difficulty,
  company_tags: [] as string[],
  status: 'draft' as const,
  ai_drafted: true,
  version: 1,
});

const mcq = (
  skill: string,
  n: number,
  prompt: string,
  options: string[],
  correct: number | number[],
  explanation: string,
  difficulty: Diff = 'easy'
): PracticeItem => ({
  ...base(skill, n, prompt, explanation, difficulty),
  kind: 'mcq',
  options,
  correct: Array.isArray(correct) ? correct : [correct],
});

const fill = (
  skill: string,
  n: number,
  prompt: string,
  blanks: string[][],
  explanation: string,
  difficulty: Diff = 'easy',
  caseSensitive = false
): PracticeItem => ({
  ...base(skill, n, prompt, explanation, difficulty),
  kind: 'fill_in',
  blanks,
  case_sensitive: caseSensitive,
});

const order = (
  skill: string,
  n: number,
  prompt: string,
  items: string[],
  explanation: string,
  difficulty: Diff = 'easy'
): PracticeItem => ({
  ...base(skill, n, prompt, explanation, difficulty),
  kind: 'ordering',
  items,
});

export const PRACTICE_ITEMS: PracticeItem[] = [
  // Foundations
  mcq(
    'programming-fundamentals',
    1,
    'What does a function return if it has no return statement in JavaScript?',
    ['null', 'undefined', '0', 'It throws an error'],
    1,
    'Functions without an explicit return produce undefined.'
  ),
  order(
    'programming-fundamentals',
    2,
    'Order an effective debugging process.',
    [
      'Reproduce the bug reliably',
      'Isolate the smallest failing case',
      'Form a hypothesis and test one assumption',
      'Fix and add a regression test',
    ],
    'Reproduce, isolate, test hypotheses, then fix with a test.'
  ),
  mcq(
    'cli-basics',
    1,
    'Which operator sends the output of one command into another command?',
    ['>', '|', '&&', '<'],
    1,
    'The pipe `|` connects stdout of one command to stdin of the next.'
  ),
  fill(
    'cli-basics',
    2,
    'The environment variable that lists directories searched for executables is ___.',
    [['PATH', '$PATH']],
    'PATH is searched left to right for commands.'
  ),
  mcq(
    'git',
    1,
    'You and a teammate edited the same line on different branches. What happens when you merge?',
    [
      'Git keeps the newest change automatically',
      'A merge conflict you must resolve',
      'The merge is rejected forever',
      'Both lines are silently kept',
    ],
    1,
    'Git marks the conflict and you choose the final content.'
  ),
  order(
    'git',
    2,
    'Order the everyday Git loop for shipping a change.',
    ['git switch -c feature', 'Edit files', 'git add', 'git commit', 'git push and open a pull request'],
    'Branch, edit, stage, commit, push, review.'
  ),
  mcq(
    'http-fundamentals',
    1,
    'Which status code class means the client sent a bad request?',
    ['2xx', '3xx', '4xx', '5xx'],
    2,
    '4xx = client error; 5xx = server error.'
  ),
  mcq(
    'http-fundamentals',
    2,
    'Which HTTP method should never change server data?',
    ['POST', 'GET', 'PATCH', 'DELETE'],
    1,
    'GET is safe: it must not have side effects.'
  ),
  mcq(
    'dsa',
    1,
    'What is the average time complexity of looking up a key in a hash map?',
    ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    0,
    'Hash maps give constant-time average lookups.'
  ),
  mcq(
    'dsa',
    2,
    'Which traversal finds the shortest path in an unweighted graph?',
    ['Depth-first search', 'Breadth-first search', 'In-order traversal', 'Binary search'],
    1,
    'BFS explores level by level, so the first time it reaches a node is via a shortest path.',
    'medium'
  ),
  mcq(
    'testing-fundamentals',
    1,
    'What is the usual structure of a unit test?',
    ['Arrange, Act, Assert', 'Assert, Act, Arrange', 'Mock, Stub, Spy', 'Build, Deploy, Verify'],
    0,
    'Set up, perform the action, then check the result.'
  ),
  mcq(
    'testing-fundamentals',
    2,
    'According to the testing pyramid you should have the MOST of which tests?',
    ['End-to-end tests', 'Manual tests', 'Unit tests', 'Load tests'],
    2,
    'Unit tests are fast and cheap, so they form the base.'
  ),
  mcq(
    'system-design',
    1,
    'Reads are overwhelming your single database. What is usually the FIRST thing to add?',
    ['Sharding', 'A cache and/or read replicas', 'A message queue', 'A second data centre'],
    1,
    'Caches and replicas scale reads cheaply; sharding is for write scale.',
    'medium'
  ),
  mcq(
    'system-design',
    2,
    'Under a network partition, the CAP theorem says a distributed system must choose between:',
    ['Cost and performance', 'Consistency and availability', 'Latency and throughput', 'Durability and security'],
    1,
    'With a partition you trade consistency against availability.',
    'medium'
  ),
  mcq(
    'web-security',
    1,
    'What is the primary defence against SQL injection?',
    ['Escaping HTML output', 'Parameterised queries', 'CORS headers', 'HTTPS'],
    1,
    'Parameters keep data separate from the SQL statement.',
    'medium'
  ),
  mcq(
    'web-security',
    2,
    'Which statement about CORS is correct?',
    [
      'CORS authenticates users',
      'CORS controls which origins may read cross-origin responses',
      'CORS encrypts traffic',
      'CORS prevents SQL injection',
    ],
    1,
    'CORS is a browser read-permission mechanism, not auth.',
    'medium'
  ),
  order(
    'behavioral-interviews',
    1,
    'Order the parts of a STAR answer.',
    ['Situation', 'Task', 'Action', 'Result'],
    'Situation, Task, Action, Result.'
  ),

  // Frontend
  mcq(
    'html',
    1,
    'Which element should you use for a clickable control that submits or triggers an action?',
    ['<div onclick>', '<span>', '<button>', '<a> without href'],
    2,
    'Buttons are focusable and keyboard operable by default.'
  ),
  mcq(
    'html',
    2,
    'What is the purpose of the alt attribute on images?',
    ['Tooltip styling', 'Text alternative for screen readers and broken images', 'SEO keywords only', 'Lazy loading'],
    1,
    'alt describes the image for assistive technology.'
  ),
  mcq(
    'css',
    1,
    'Which selector has the highest specificity?',
    ['.card p', '#main', 'div p', 'p'],
    1,
    'An id selector beats classes and elements.'
  ),
  fill(
    'css',
    2,
    "With `box-sizing: ___`, padding and border are included in an element's declared width.",
    [['border-box']],
    'border-box includes padding and border in width/height.'
  ),
  mcq(
    'css-layout',
    1,
    'In a row flex container, which property aligns items along the main (horizontal) axis?',
    ['align-items', 'justify-content', 'align-content', 'flex-wrap'],
    1,
    'justify-content works on the main axis.'
  ),
  mcq(
    'css-layout',
    2,
    'Which is best suited for a two-dimensional page layout with rows and columns?',
    ['Flexbox', 'CSS Grid', 'Floats', 'Tables'],
    1,
    'Grid controls rows and columns together.'
  ),
  mcq(
    'responsive-design',
    1,
    'In a mobile-first stylesheet, media queries typically use:',
    ['max-width', 'min-width', 'orientation only', 'device-pixel-ratio only'],
    1,
    'Base styles target small screens; min-width adds styles as space grows.'
  ),
  mcq(
    'accessibility',
    1,
    'What is the WCAG AA minimum contrast ratio for normal body text?',
    ['3:1', '4.5:1', '7:1', '2:1'],
    1,
    '4.5:1 for normal text, 3:1 for large text.'
  ),
  mcq(
    'accessibility',
    2,
    'A custom modal is open. What should happen to keyboard focus?',
    [
      'Nothing special',
      'Focus is trapped inside the modal and returns to the trigger on close',
      'Focus moves to the page footer',
      'Focus is disabled',
    ],
    1,
    'Trap focus while open and restore it on close.',
    'medium'
  ),
  mcq(
    'javascript',
    1,
    'What does `[1, 2, 3].map(x => x * 2)` return?',
    ['[1, 2, 3]', '[2, 4, 6]', '12', 'undefined'],
    1,
    'map returns a new array with each element transformed.'
  ),
  mcq(
    'javascript',
    2,
    'What is a closure?',
    [
      'A function bundled with references to its surrounding scope',
      'A way to end a loop early',
      'A private class field',
      'A promise that has settled',
    ],
    0,
    'Closures keep access to outer variables after the outer function returns.',
    'medium'
  ),
  fill(
    'javascript',
    3,
    '`const` prevents ___ of the binding, but objects it points to can still be mutated.',
    [['reassignment', 'reassigning', 're-assignment']],
    'const blocks reassignment, not mutation.'
  ),
  mcq(
    'dom-apis',
    1,
    'Event delegation relies on which behaviour?',
    ['Event capturing only', 'Event bubbling', 'Synchronous rendering', 'Shadow DOM'],
    1,
    'Events bubble up to a parent that handles them for its children.'
  ),
  mcq(
    'async-javascript',
    1,
    'What is logged? `setTimeout(() => console.log("A")); Promise.resolve().then(() => console.log("B")); console.log("C");`',
    ['A B C', 'C B A', 'C A B', 'B C A'],
    1,
    'Sync code first (C), then microtasks (B), then macrotasks (A).',
    'medium'
  ),
  mcq(
    'async-javascript',
    2,
    'Promise.all rejects when:',
    ['All promises reject', 'The first promise rejects', 'The last promise settles', 'Never'],
    1,
    'Promise.all fails fast on the first rejection.'
  ),
  mcq(
    'typescript',
    1,
    'Which type forces you to check a value before using it?',
    ['any', 'unknown', 'never', 'object'],
    1,
    'unknown must be narrowed before use; any disables checking.'
  ),
  mcq(
    'typescript',
    2,
    'Do TypeScript types exist at runtime?',
    ['Yes, always', 'No, they are erased when compiled', 'Only interfaces do', 'Only in strict mode'],
    1,
    'Types are erased; validate runtime data separately (e.g. with zod).'
  ),
  mcq(
    'react',
    1,
    'Why should list items rendered with map have a stable key?',
    [
      'For CSS styling',
      'So React can match items between renders',
      'To make them clickable',
      'Keys are optional decorations',
    ],
    1,
    'Keys let React preserve and reorder elements correctly.'
  ),
  mcq(
    'react',
    2,
    'You need fullName from firstName and lastName state. Best approach?',
    ['Store fullName in state and sync with useEffect', 'Compute it during render', 'Use a ref', 'Use context'],
    1,
    'Derived values should be computed, not stored.',
    'medium'
  ),
  mcq(
    'react-state-management',
    1,
    'Data fetched from an API and cached on the client is best handled by:',
    ['useState in the root component', 'A server-state library like TanStack Query', 'localStorage', 'CSS variables'],
    1,
    'Server state has caching/revalidation needs that query libraries handle.',
    'medium'
  ),
  mcq(
    'nextjs',
    1,
    'Which of these can a React Server Component NOT use?',
    ['async/await data fetching', 'useState', 'Importing other components', 'Reading environment variables'],
    1,
    'Server Components have no state or effects.',
    'medium'
  ),
  mcq(
    'tailwind-css',
    1,
    'In Tailwind, what does the `md:` prefix do?',
    [
      'Applies the utility at the md breakpoint and up',
      'Applies only on hover',
      'Marks markdown content',
      'Applies in dark mode',
    ],
    0,
    'Breakpoint prefixes are min-width based.'
  ),
  mcq(
    'build-tools',
    1,
    'What does tree-shaking do?',
    ['Removes unused exports from the bundle', 'Sorts imports', 'Minifies CSS', 'Runs tests'],
    0,
    'Static ES module imports let bundlers drop dead code.'
  ),
  mcq(
    'frontend-testing',
    1,
    'Which Testing Library query is generally preferred?',
    ['getByTestId', 'getByRole', 'container.querySelector', 'getByClassName'],
    1,
    'Role queries mirror how users and assistive tech find elements.'
  ),
  mcq(
    'web-performance',
    1,
    'Which Core Web Vital measures responsiveness to user input?',
    ['LCP', 'CLS', 'INP', 'TTFB'],
    2,
    'Interaction to Next Paint measures responsiveness.'
  ),
  mcq(
    'vue',
    1,
    'In Vue 3 script setup, how do you read a value created with ref(0)?',
    ['count', 'count.value', 'count()', 'this.count'],
    1,
    'refs are accessed with .value in script (auto-unwrapped in templates).'
  ),
  mcq(
    'angular',
    1,
    'What do Angular signals primarily improve?',
    ['Routing', 'Fine-grained change detection', 'HTTP caching', 'Form validation'],
    1,
    'Signals let Angular update only what depends on changed values.',
    'medium'
  ),

  // Backend
  mcq(
    'nodejs',
    1,
    'Why should you avoid heavy CPU work in an Express request handler?',
    [
      'It uses too much memory',
      'It blocks the event loop and stalls all requests',
      'Express forbids it',
      'It disables HTTPS',
    ],
    1,
    'Node serves all requests on one event loop thread.'
  ),
  mcq(
    'python',
    1,
    'What is wrong with `def add(item, items=[]):`?',
    ['Nothing', 'The default list is shared across calls', 'Lists cannot be defaults', 'It is a syntax error'],
    1,
    'Default values are evaluated once; use None and create the list inside.',
    'medium'
  ),
  mcq(
    'python',
    2,
    'Which Python collection is immutable?',
    ['list', 'dict', 'set', 'tuple'],
    3,
    'Tuples cannot be changed after creation.'
  ),
  mcq(
    'python-web-frameworks',
    1,
    'In FastAPI, what validates and parses a JSON request body?',
    ['A Pydantic model', 'A Django form', 'Jinja templates', 'SQLAlchemy'],
    0,
    'FastAPI uses Pydantic models from type hints.'
  ),
  mcq(
    'rest-api-design',
    1,
    'Which status code fits a successful POST that created a resource?',
    ['200', '201', '204', '302'],
    1,
    '201 Created, ideally with a Location header.'
  ),
  mcq(
    'rest-api-design',
    2,
    'Which methods are idempotent by definition?',
    ['POST', 'PUT', 'DELETE', 'PATCH (always)'],
    [1, 2],
    'PUT and DELETE are idempotent; use idempotency keys for POST.',
    'medium'
  ),
  mcq(
    'authentication',
    1,
    'What is true about a standard JWT?',
    [
      'Its payload is encrypted',
      'Its payload is signed but readable',
      'It can be revoked instantly by default',
      'It must be stored in a database',
    ],
    1,
    'JWTs are signed (integrity), not encrypted (confidentiality).',
    'medium'
  ),
  mcq(
    'authentication',
    2,
    'Where must authorization checks be enforced?',
    ['Only in the UI', 'On the server for every request', 'In the database only', 'In CSS'],
    1,
    'Clients can be bypassed; the server is the authority.'
  ),
  mcq(
    'sql',
    1,
    'Which clause filters groups after aggregation?',
    ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
    1,
    'WHERE filters rows; HAVING filters groups.'
  ),
  mcq(
    'sql',
    2,
    'A LEFT JOIN returns:',
    [
      'Only matching rows',
      'All rows from the left table plus matches from the right',
      'All rows from both tables',
      'Only non-matching rows',
    ],
    1,
    'Unmatched right-side columns are NULL.'
  ),
  fill(
    'sql',
    3,
    'To find rows with a missing email, write `WHERE email IS ___`.',
    [['NULL']],
    'Comparisons with = NULL are never true.'
  ),
  order(
    'sql',
    4,
    'Order the logical evaluation of a SQL query.',
    ['FROM / JOIN', 'WHERE', 'GROUP BY', 'HAVING', 'SELECT', 'ORDER BY'],
    'This is why SELECT aliases are not visible in WHERE.',
    'medium'
  ),
  mcq(
    'advanced-sql',
    1,
    'How do window functions differ from GROUP BY?',
    ['They are slower', 'They keep every input row', 'They only work on dates', 'They cannot use PARTITION BY'],
    1,
    'Window functions add computed columns without collapsing rows.',
    'medium'
  ),
  mcq(
    'advanced-sql',
    2,
    'Scores 100, 100, 90 ranked with DENSE_RANK give:',
    ['1, 2, 3', '1, 1, 3', '1, 1, 2', '0, 0, 1'],
    2,
    'DENSE_RANK leaves no gaps; RANK would give 1, 1, 3.',
    'medium'
  ),
  mcq(
    'database-design',
    1,
    'How do you model a many-to-many relationship between students and courses?',
    ['A comma-separated column', 'A join table with two foreign keys', 'Duplicate rows in both tables', 'A JSON blob'],
    1,
    'A join table (enrollments) references both sides.'
  ),
  mcq(
    'postgresql',
    1,
    'What is the main cost of adding an index?',
    ['Slower reads', 'Slower writes and extra storage', 'Data loss risk', 'Locks the table forever'],
    1,
    'Indexes speed reads but must be maintained on every write.',
    'medium'
  ),
  mcq(
    'postgresql',
    2,
    'Which command shows the actual execution plan with timings?',
    ['DESCRIBE', 'EXPLAIN ANALYZE', 'SHOW PLAN', 'VACUUM'],
    1,
    'EXPLAIN ANALYZE runs the query and reports real timings.'
  ),
  mcq(
    'nosql',
    1,
    'What should drive a DynamoDB/MongoDB data model?',
    ['Entity diagrams only', "The application's access patterns", 'Alphabetical order', 'The number of tables'],
    1,
    'NoSQL schemas are designed around how data is read.',
    'medium'
  ),
  mcq(
    'orms',
    1,
    'Loading 100 posts and then querying the author of each one separately is called:',
    ['The N+1 query problem', 'Eager loading', 'Sharding', 'Connection pooling'],
    0,
    'Fix with a join or eager loading.'
  ),
  mcq(
    'caching',
    1,
    'In the cache-aside pattern, what happens on a cache miss?',
    [
      'Return an error',
      'Read from the database, then store the value in the cache',
      'Wait for the cache to refill itself',
      'Write to the cache only',
    ],
    1,
    'The application populates the cache after reading the source of truth.'
  ),
  mcq(
    'message-queues',
    1,
    'With at-least-once delivery, consumers must be:',
    ['Fast', 'Idempotent', 'Single-threaded', 'Stateless only'],
    1,
    'Duplicates happen, so processing twice must be safe.',
    'medium'
  ),
  mcq(
    'graphql',
    1,
    'What tool commonly fixes N+1 queries in GraphQL resolvers?',
    ['DataLoader', 'Webpack', 'Redux', 'Nginx'],
    0,
    'DataLoader batches and caches per-request lookups.',
    'medium'
  ),
  mcq(
    'microservices',
    1,
    'Which pattern stops a failing downstream service from cascading failures?',
    ['Circuit breaker', 'Singleton', 'Observer', 'Active record'],
    0,
    'Circuit breakers fail fast after repeated errors.',
    'medium'
  ),
  mcq(
    'go',
    1,
    'What is the idiomatic way to stop a long-running goroutine?',
    [
      'Kill the process',
      'Cancel a context.Context it listens to',
      'Call goroutine.stop()',
      'Use a global flag without synchronization',
    ],
    1,
    'Pass a context and select on ctx.Done().',
    'medium'
  ),
  mcq(
    'java-spring',
    1,
    "What does Spring's dependency injection do?",
    [
      'Compiles Java to native code',
      'Creates and wires objects (beans) for you',
      'Manages database migrations',
      'Minifies JavaScript',
    ],
    1,
    'The container constructs beans and injects dependencies.'
  ),
  mcq(
    'fullstack-architecture',
    1,
    'Why share a validation schema between client and server?',
    [
      'To skip server validation',
      'So the API contract cannot drift between them',
      'To make bundles larger',
      'Browsers require it',
    ],
    1,
    'One schema, both sides; the server still validates.',
    'medium'
  ),
  mcq(
    'deployment-basics',
    1,
    'Where should API keys for a deployed app live?',
    [
      'Committed in the repo',
      'In environment variables / the platform secret store',
      'In the frontend bundle',
      'In the README',
    ],
    1,
    'Secrets never belong in git or client code.'
  ),

  // DevOps
  mcq(
    'linux',
    1,
    'What does `chmod 755 script.sh` give the owner?',
    ['Read only', 'Read, write and execute', 'Execute only', 'No access'],
    1,
    '7 = rwx for owner; 5 = r-x for group and others.',
    'medium'
  ),
  mcq(
    'linux',
    2,
    'Which command manages services on most modern distributions?',
    ['systemctl', 'apt-get', 'chmod', 'crontab'],
    0,
    'systemctl start/stop/enable controls systemd units.'
  ),
  fill(
    'bash-scripting',
    1,
    'Start robust Bash scripts with `set -euo ___`.',
    [['pipefail']],
    'pipefail makes a pipeline fail if any command in it fails.',
    'medium'
  ),
  mcq(
    'networking',
    1,
    'How many addresses are in a /24 CIDR block?',
    ['24', '128', '256', '65,536'],
    2,
    '32 - 24 = 8 host bits, 2^8 = 256.',
    'medium'
  ),
  mcq(
    'networking',
    2,
    'Which protocol provides reliable, ordered delivery?',
    ['UDP', 'TCP', 'ICMP', 'ARP'],
    1,
    'TCP retransmits and orders packets; UDP does not.'
  ),
  mcq(
    'docker',
    1,
    'Why copy package.json and install dependencies BEFORE copying the source code in a Dockerfile?',
    [
      'It is required syntax',
      'So the dependency layer is cached when only source changes',
      'To make the image larger',
      'To run as root',
    ],
    1,
    'Layer caching skips reinstalling when manifests are unchanged.',
    'medium'
  ),
  mcq(
    'docker',
    2,
    'What do multi-stage builds achieve?',
    [
      'Faster networking',
      'Smaller final images without build tools',
      'Running multiple apps in one container',
      'Automatic scaling',
    ],
    1,
    "Only the final stage's files ship."
  ),
  mcq(
    'ci-cd',
    1,
    'What does continuous integration mean?',
    [
      'Deploying once a month',
      'Building and testing every change automatically',
      'Writing integration tests only',
      'Manual QA before release',
    ],
    1,
    'Every push is built and tested.'
  ),
  mcq(
    'kubernetes',
    1,
    'Which probe decides whether a pod should receive traffic?',
    ['Liveness probe', 'Readiness probe', 'Startup probe', 'Health check annotation'],
    1,
    'Failing readiness removes the pod from Service endpoints.',
    'medium'
  ),
  mcq(
    'kubernetes',
    2,
    'Which object manages replicas and rolling updates of stateless pods?',
    ['Service', 'Deployment', 'ConfigMap', 'Ingress'],
    1,
    'Deployments manage ReplicaSets and rollouts.'
  ),
  mcq(
    'cloud-platforms',
    1,
    'The principle of least privilege in IAM means:',
    [
      'Give admin to everyone for speed',
      'Grant only the permissions needed',
      'Use the root account daily',
      'Share credentials across services',
    ],
    1,
    'Minimise permissions to limit blast radius.'
  ),
  mcq(
    'terraform',
    1,
    'What should you always run and review before terraform apply?',
    ['terraform destroy', 'terraform plan', 'terraform fmt only', 'Nothing'],
    1,
    'plan shows exactly what will change.'
  ),
  mcq(
    'observability',
    1,
    'Which is NOT one of the four golden signals?',
    ['Latency', 'Traffic', 'Errors', 'Lines of code'],
    3,
    'Golden signals: latency, traffic, errors, saturation.'
  ),
  mcq(
    'sre-practices',
    1,
    'A 99.9% monthly availability SLO allows roughly how much downtime per 30 days?',
    ['4 minutes', '43 minutes', '7 hours', '3 days'],
    1,
    '0.1% of 43,200 minutes is about 43 minutes.',
    'medium'
  ),
  mcq(
    'gitops',
    1,
    'In GitOps, how do you roll back a bad deployment?',
    ['SSH into nodes', 'Revert the commit in the config repository', 'Delete the cluster', 'Edit pods by hand'],
    1,
    'Git is the source of truth; the agent syncs the revert.',
    'medium'
  ),
  mcq(
    'devsecops',
    1,
    'Where should container image vulnerability scanning happen?',
    [
      'Only after an incident',
      'In the CI pipeline before deployment',
      'Never; images are safe',
      'Only on developer laptops',
    ],
    1,
    'Shift left: scan in CI and fail on critical findings.'
  ),
  mcq(
    'nginx',
    1,
    'Which header passes the original client IP through a reverse proxy?',
    ['X-Forwarded-For', 'Content-Type', 'Accept-Encoding', 'Cache-Control'],
    0,
    'Proxies append the client address to X-Forwarded-For.',
    'medium'
  ),

  // Data
  mcq(
    'excel',
    1,
    'In the formula `=A1*$B$1` copied down a column, which reference stays fixed?',
    ['A1', '$B$1', 'Both', 'Neither'],
    1,
    'The $ signs lock both column and row.'
  ),
  mcq(
    'excel',
    2,
    'Which tool summarises thousands of rows by category without writing formulas?',
    ['Pivot table', 'Conditional formatting', 'Data validation', 'Freeze panes'],
    0,
    'Pivot tables aggregate interactively.'
  ),
  mcq(
    'statistics',
    1,
    'A dataset of salaries has a few extremely high values. Which measure best represents a typical salary?',
    ['Mean', 'Median', 'Maximum', 'Range'],
    1,
    'The median is robust to outliers.'
  ),
  mcq(
    'statistics',
    2,
    'A p-value of 0.03 means:',
    [
      'There is a 3% chance the null hypothesis is true',
      'If the null were true, data this extreme would occur about 3% of the time',
      'The effect is 3% large',
      'The result is 97% certain to replicate',
    ],
    1,
    'p-values are conditional on the null hypothesis being true.',
    'hard'
  ),
  mcq(
    'data-cleaning',
    1,
    'What should you do FIRST with a new dataset?',
    [
      'Build a dashboard',
      'Profile it: counts, nulls, distinct values, types',
      'Delete all rows with nulls',
      'Train a model',
    ],
    1,
    'Profiling reveals what needs cleaning.'
  ),
  mcq(
    'numpy',
    1,
    'Adding an array of shape (3, 1) to one of shape (1, 4) gives shape:',
    ['(3, 4)', '(1, 1)', '(4, 3)', 'An error'],
    0,
    'Broadcasting stretches size-1 dimensions.',
    'medium'
  ),
  mcq(
    'pandas',
    1,
    'Which pandas operation is equivalent to SQL GROUP BY with aggregation?',
    ['df.merge()', 'df.groupby().agg()', 'df.pivot()', 'df.sort_values()'],
    1,
    'groupby + agg summarises groups.'
  ),
  mcq(
    'data-visualization',
    1,
    'Which chart best shows a metric changing over 12 months?',
    ['Pie chart', 'Line chart', 'Scatter plot', 'Treemap'],
    1,
    'Line charts show trends over time.'
  ),
  mcq(
    'data-visualization',
    2,
    'Why should bar chart value axes start at zero?',
    [
      'Software requires it',
      'Bar length encodes value, so truncation exaggerates differences',
      'It looks nicer',
      'To save space',
    ],
    1,
    'Length must be proportional to value.'
  ),
  mcq(
    'bi-tools',
    1,
    'Why define a metric once as a measure in the BI model?',
    [
      'To slow down dashboards',
      'So every report uses the same definition',
      'Measures are required for colours',
      'To hide data',
    ],
    1,
    'Single definitions prevent conflicting numbers.'
  ),
  mcq(
    'analytics-engineering',
    1,
    'In a star schema, the central table that records events is the:',
    ['Dimension table', 'Fact table', 'Staging table', 'Lookup table'],
    1,
    'Facts hold measurable events; dimensions describe them.'
  ),
  order(
    'data-storytelling',
    1,
    'Order an executive data presentation.',
    ['Recommendation and answer', 'Key supporting evidence', 'Expected impact', 'Caveats and next steps'],
    'Lead with the answer.'
  ),
  mcq(
    'ab-testing',
    1,
    'Why is "peeking" at an A/B test and stopping when it looks significant a problem?',
    ['It wastes traffic', 'It inflates the false-positive rate', 'It reduces sample size requirements', 'It is fine'],
    1,
    'Repeated looks increase the chance of a spurious win.',
    'medium'
  ),
  mcq(
    'product-analytics',
    1,
    'A good North Star metric should:',
    [
      'Count page views',
      'Reflect value delivered to users and predict long-term success',
      'Be revenue only',
      'Change daily',
    ],
    1,
    'North Star captures delivered user value.'
  ),
  mcq(
    'product-analytics',
    2,
    'Healthy cohort retention curves typically:',
    ['Drop to zero', 'Flatten out at some level', 'Rise every week', 'Are always straight lines'],
    1,
    'Flattening means a retained core of users.',
    'medium'
  ),

  // ML
  mcq(
    'math-for-ml',
    1,
    'Multiplying a (2 x 3) matrix by a (3 x 4) matrix gives:',
    ['(2 x 4)', '(3 x 3)', '(4 x 2)', 'Undefined'],
    0,
    'Inner dimensions match; outer dimensions remain.'
  ),
  mcq(
    'math-for-ml',
    2,
    'In gradient descent, parameters are updated:',
    ['In the direction of the gradient', 'Against the direction of the gradient', 'Randomly', 'Only once'],
    1,
    'Step opposite the gradient to reduce loss.'
  ),
  mcq(
    'ml-fundamentals',
    1,
    'Training accuracy is 99% but validation accuracy is 70%. This indicates:',
    ['Underfitting', 'Overfitting', 'Data is perfect', 'Learning rate is zero'],
    1,
    'The model memorised training data.'
  ),
  mcq(
    'ml-fundamentals',
    2,
    'For fraud detection where 0.5% of transactions are fraud, which metric is LEAST useful alone?',
    ['Precision', 'Recall', 'Accuracy', 'PR-AUC'],
    2,
    'Predicting "not fraud" always gives 99.5% accuracy.',
    'medium'
  ),
  order(
    'deep-learning',
    1,
    'Order one PyTorch training step.',
    ['Forward pass', 'Compute loss', 'loss.backward()', 'optimizer.step()', 'optimizer.zero_grad()'],
    'zero_grad can also come first, but must happen once per step.',
    'medium'
  ),
  mcq(
    'nlp-transformers',
    1,
    'What does self-attention let a transformer do?',
    ['Skip tokenisation', 'Weigh every token against every other token', 'Train without data', 'Run without GPUs'],
    1,
    'Attention computes token-to-token relevance.',
    'medium'
  ),
  mcq(
    'llm-applications',
    1,
    'An LLM feature returns JSON. What should your code do before using it?',
    ['Trust it', 'Validate it against a schema and handle failures', 'Display it raw', 'Retry forever'],
    1,
    'Validate structured output; fall back on failure.'
  ),
  mcq(
    'llm-applications',
    2,
    'Should an LLM be trusted to generate resource URLs for users?',
    [
      'Yes, models know URLs',
      'No, links must come from a verified source',
      'Only for YouTube',
      'Only with temperature 0',
    ],
    1,
    'Models hallucinate links; use a curated, link-checked library.'
  ),
  mcq(
    'rag-vector-search',
    1,
    'In RAG, what is stored in the vector database?',
    ['Raw PDFs only', 'Embeddings of document chunks', 'Model weights', 'User passwords'],
    1,
    'Chunks are embedded and searched by similarity.'
  ),
  mcq(
    'mlops',
    1,
    'What is data drift?',
    [
      'A storage failure',
      'Production input data changing distribution from training data',
      'Model weights shrinking',
      'Slow GPUs',
    ],
    1,
    'Drift degrades model performance over time.',
    'medium'
  ),
  mcq(
    'data-pipelines',
    1,
    'Why make pipeline tasks idempotent?',
    [
      'To make them faster',
      'So retries and backfills do not duplicate data',
      'Airflow requires it syntactically',
      'To use less memory',
    ],
    1,
    'Reruns must produce the same result.',
    'medium'
  ),
  mcq(
    'computer-vision',
    1,
    'Object detection outputs:',
    ['A single label per image', 'Bounding boxes with labels', 'A pixel-level mask only', 'Text captions'],
    1,
    'Detection = boxes + classes; segmentation = masks.'
  ),
  mcq(
    'llm-fine-tuning',
    1,
    'What does LoRA train?',
    ['All model weights', 'Small low-rank adapter matrices', 'Only the tokenizer', 'The embedding table only'],
    1,
    'Adapters are cheap to train and swap.',
    'hard'
  ),

  // Product
  mcq(
    'product-discovery',
    1,
    'Which interview question follows The Mom Test best?',
    [
      'Would you use an app that does X?',
      'When did you last deal with this problem, and what did you do?',
      'Do you like my idea?',
      'How much would you pay for this?',
    ],
    1,
    'Ask about past behaviour, not hypotheticals or opinions.'
  ),
  mcq(
    'market-research',
    1,
    'Which ordering of market sizes is correct?',
    ['SOM > SAM > TAM', 'TAM > SAM > SOM', 'SAM > TAM > SOM', 'They are equal'],
    1,
    'Total > serviceable > obtainable.'
  ),
  mcq(
    'prd-writing',
    1,
    'Which belongs at the top of a PRD?',
    ['Database schema', 'Problem statement and success metrics', 'Button colours', 'Sprint velocity'],
    1,
    'Start with why and how success is measured.'
  ),
  fill(
    'prd-writing',
    2,
    'A user story follows: As a ___, I want ___, so that ___.',
    [
      ['user', 'persona', 'role', 'type of user'],
      ['goal', 'capability', 'feature', 'action'],
      ['benefit', 'value', 'reason', 'outcome'],
    ],
    'Role, goal, benefit.',
    'medium'
  ),
  fill(
    'prioritization',
    1,
    'RICE score = (Reach x Impact x ___) / Effort.',
    [['Confidence']],
    'Confidence discounts uncertain estimates.'
  ),
  mcq(
    'agile-delivery',
    1,
    'Which is a core Kanban practice?',
    ['Fixed two-week sprints', 'Limiting work in progress', 'Story points are mandatory', 'Yearly planning only'],
    1,
    'WIP limits keep flow smooth.'
  ),
  mcq(
    'product-strategy',
    1,
    'A good product roadmap primarily communicates:',
    [
      'Exact feature ship dates for two years',
      'Outcomes and problems the team will tackle',
      'Every bug ticket',
      'Engineering headcount',
    ],
    1,
    'Outcome roadmaps survive learning; date lists do not.'
  ),
  mcq(
    'stakeholder-management',
    1,
    'A project will slip by two weeks. When should you tell stakeholders?',
    ['After it ships', 'As soon as you know, with options', 'Only if asked', 'Never'],
    1,
    'Early bad news preserves trust.'
  ),
  order(
    'product-sense',
    1,
    'Order a product sense interview answer.',
    [
      'Clarify the goal',
      'Choose a user segment',
      'List and prioritise pain points',
      'Brainstorm and choose a solution',
      'Define success metrics and risks',
    ],
    'Goal, users, pains, solutions, metrics.',
    'medium'
  ),

  // Design
  mcq(
    'design-principles',
    1,
    'Placing related form fields close together and unrelated groups farther apart uses which principle?',
    ['Contrast', 'Proximity', 'Repetition', 'Symmetry'],
    1,
    'Proximity signals grouping.'
  ),
  mcq(
    'typography',
    1,
    'A comfortable line length for body text is roughly:',
    ['10-20 characters', '45-75 characters', '120-160 characters', 'Unlimited'],
    1,
    'Long lines make it hard to find the next line.'
  ),
  mcq(
    'color-theory',
    1,
    'Why should colour never be the only way to convey status?',
    ['Colours are expensive', 'Colour-blind users may not perceive it', 'Browsers ignore colour', 'It looks bad'],
    1,
    'Pair colour with text or icons.'
  ),
  mcq(
    'grid-systems',
    1,
    'Which spacing set follows an 8-point system?',
    ['5, 10, 15, 20', '8, 16, 24, 32', '7, 14, 21, 28', '3, 6, 9, 12'],
    1,
    'Multiples of 8 (with 4 for fine adjustments).'
  ),
  mcq(
    'figma',
    1,
    'In Figma, what is a frame most like?',
    ['A layer style', 'A screen or container', 'A plugin', 'A font'],
    1,
    'Frames hold layouts and can have Auto Layout.'
  ),
  mcq(
    'figma-auto-layout',
    1,
    "An Auto Layout child that should stretch to the parent's width uses:",
    ['Hug contents', 'Fill container', 'Fixed width', 'Absolute position'],
    1,
    'Fill container stretches like flex: 1.'
  ),
  mcq(
    'design-systems',
    1,
    'Which token name is most resilient to a rebrand?',
    ['blue-500', 'color.action.primary', 'brandBlueNew', 'button-blue'],
    1,
    'Purpose-based names survive palette changes.',
    'medium'
  ),
  mcq(
    'wireframing',
    1,
    'Why keep early wireframes low-fidelity?',
    [
      'To save file space',
      'To focus feedback on structure and keep iterations cheap',
      'Clients prefer grey',
      'High fidelity is impossible',
    ],
    1,
    'Polish invites nitpicks about colour instead of flow.'
  ),
  mcq(
    'prototyping',
    1,
    'What should a usability-test prototype include?',
    [
      'Every screen in the product',
      'The paths needed for the tasks being tested',
      'Only the home screen',
      'Production code',
    ],
    1,
    'Prototype what you are testing.'
  ),
  mcq(
    'interaction-design',
    1,
    'Roughly how fast should a UI acknowledge an action to feel instant?',
    ['10 seconds', '1 second', 'About 100 milliseconds', 'No feedback needed'],
    2,
    'Around 100 ms feels immediate.'
  ),
  mcq(
    'usability-testing',
    1,
    'During a think-aloud test, a participant is stuck. What should you do?',
    ['Show them the answer', 'Ask what they expect to happen and observe', 'End the session', 'Redesign on the spot'],
    1,
    'Do not lead; learn from where they struggle.'
  ),
  mcq(
    'information-architecture',
    1,
    'Which method checks whether users can find items in a proposed navigation tree?',
    ['Card sorting', 'Tree testing', 'A/B testing', 'Heatmaps'],
    1,
    'Card sorting generates structure; tree testing validates it.',
    'medium'
  ),
  mcq(
    'ux-writing',
    1,
    'Which button label is best for saving a form?',
    ['OK', 'Submit', 'Save changes', 'Click here'],
    2,
    'Labels should describe the result.'
  ),
  mcq(
    'design-portfolio',
    1,
    'What do hiring managers most want to see in a case study?',
    [
      'Only final mockups',
      'Your role, process, trade-offs and outcomes',
      'Every project you ever did',
      'Tool certifications',
    ],
    1,
    'Process and impact show how you think.'
  ),

  // Code problems (in-browser runner; hidden tests are graded but not shown)
  {
    ...base(
      'async-javascript',
      10,
      'Implement `customPromiseAll(values)` without using Promise.all. It returns a promise that resolves to the results in input order, treats non-promise values as resolved, resolves `[]` for an empty array, and rejects with the first rejection.',
      'Wrap each value in Promise.resolve, store results by index, count completions.',
      'medium'
    ),
    company_tags: ['Google', 'Meta', 'Uber', 'Stripe'],
    kind: 'code',
    language: 'javascript',
    starter_code:
      'function customPromiseAll(values) {\n  return new Promise((resolve, reject) => {\n    // your code here\n  });\n}\n',
    entry_point: 'customPromiseAll',
    tests: [
      { args: [[1, 2, 3]], expected: [1, 2, 3], hidden: false, description: 'plain values' },
      { args: [[]], expected: [], hidden: false, description: 'empty array' },
      { args: [['a', 'b']], expected: ['a', 'b'], hidden: true },
    ],
    timeout_ms: 3000,
  },
  {
    ...base(
      'dsa',
      10,
      'Given an array of integers `nums` and a `target`, return the indices `[i, j]` (i < j) of the two numbers that add up to target. Exactly one solution exists.',
      'Use a hash map from value to index for O(n).',
      'easy'
    ),
    company_tags: ['Amazon', 'Google', 'AMD'],
    kind: 'code',
    language: 'javascript',
    starter_code: 'function twoSum(nums, target) {\n  // your code here\n}\n',
    entry_point: 'twoSum',
    tests: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1], hidden: false },
      { args: [[3, 2, 4], 6], expected: [1, 2], hidden: false },
      { args: [[3, 3], 6], expected: [0, 1], hidden: true },
      { args: [[-1, -2, -3, -4, -5], -8], expected: [2, 4], hidden: true },
    ],
    timeout_ms: 3000,
  },
  {
    ...base(
      'dsa',
      11,
      'Implement an LRU cache. `lruOps(capacity, ops)` is provided: it creates `new LRUCache(capacity)` and runs ops like `["put",1,1]` or `["get",1]`, returning the results of each get. Implement `get(key)` (returns -1 if missing) and `put(key, value)` in O(1), evicting the least recently used key when full.',
      'A Map keeps insertion order: delete and re-set a key to mark it recently used; evict map.keys().next().value.',
      'medium'
    ),
    company_tags: ['Amazon', 'Microsoft', 'Meta', 'Bloomberg'],
    kind: 'code',
    language: 'javascript',
    starter_code:
      'class LRUCache {\n  constructor(capacity) {\n    this.capacity = capacity;\n  }\n  get(key) {\n    return -1;\n  }\n  put(key, value) {\n  }\n}\n\nfunction lruOps(capacity, ops) {\n  const cache = new LRUCache(capacity);\n  const out = [];\n  for (const [op, k, v] of ops) {\n    if (op === "get") out.push(cache.get(k));\n    else cache.put(k, v);\n  }\n  return out;\n}\n',
    entry_point: 'lruOps',
    tests: [
      {
        args: [
          2,
          [
            ['put', 1, 1],
            ['put', 2, 2],
            ['get', 1],
            ['put', 3, 3],
            ['get', 2],
            ['put', 4, 4],
            ['get', 1],
            ['get', 3],
            ['get', 4],
          ],
        ],
        expected: [1, -1, -1, 3, 4],
        hidden: false,
      },
      {
        args: [
          1,
          [
            ['put', 2, 1],
            ['get', 2],
            ['put', 3, 2],
            ['get', 2],
            ['get', 3],
          ],
        ],
        expected: [1, -1, 2],
        hidden: true,
      },
    ],
    timeout_ms: 3000,
  },
  {
    ...base(
      'javascript',
      10,
      'Write `groupBy(items, key)` that groups an array of objects by the value of `key`, returning an object whose keys are the distinct values and whose values are arrays of items in original order.',
      'reduce into an object, creating arrays on first sight.',
      'easy'
    ),
    kind: 'code',
    language: 'javascript',
    starter_code: 'function groupBy(items, key) {\n  // your code here\n}\n',
    entry_point: 'groupBy',
    tests: [
      {
        args: [
          [
            { t: 'a', v: 1 },
            { t: 'b', v: 2 },
            { t: 'a', v: 3 },
          ],
          't',
        ],
        expected: {
          a: [
            { t: 'a', v: 1 },
            { t: 'a', v: 3 },
          ],
          b: [{ t: 'b', v: 2 }],
        },
        hidden: false,
      },
      { args: [[], 't'], expected: {}, hidden: true },
    ],
    timeout_ms: 2000,
  },
  {
    ...base(
      'python',
      10,
      'Write `word_counts(text)` that returns a dict mapping each lower-cased word to how many times it appears. Words are separated by whitespace; ignore case.',
      'Split, lower-case, and count with a dict or collections.Counter.',
      'easy'
    ),
    kind: 'code',
    language: 'python',
    starter_code: 'def word_counts(text):\n    # your code here\n    pass\n',
    entry_point: 'word_counts',
    tests: [
      { args: ['the cat the hat'], expected: { the: 2, cat: 1, hat: 1 }, hidden: false },
      { args: ['A a A'], expected: { a: 3 }, hidden: false },
      { args: [''], expected: {}, hidden: true },
    ],
    timeout_ms: 5000,
  },
  {
    ...base(
      'programming-fundamentals',
      10,
      'Write `fizzbuzz(n)` returning a list of strings for 1..n: "Fizz" for multiples of 3, "Buzz" for multiples of 5, "FizzBuzz" for both, otherwise the number as a string.',
      'Check divisibility by 15 first.',
      'easy'
    ),
    kind: 'code',
    language: 'python',
    starter_code: 'def fizzbuzz(n):\n    # your code here\n    pass\n',
    entry_point: 'fizzbuzz',
    tests: [
      { args: [5], expected: ['1', '2', 'Fizz', '4', 'Buzz'], hidden: false },
      {
        args: [15],
        expected: [
          '1',
          '2',
          'Fizz',
          '4',
          'Buzz',
          'Fizz',
          '7',
          '8',
          'Fizz',
          'Buzz',
          '11',
          'Fizz',
          '13',
          '14',
          'FizzBuzz',
        ],
        hidden: true,
      },
    ],
    timeout_ms: 5000,
  },
];

export const PRACTICE_SOLUTIONS: PracticeSolution[] = [
  {
    item_id: 'async-javascript-q10',
    solution_code:
      'function customPromiseAll(values) {\n  return new Promise((resolve, reject) => {\n    const results = [];\n    let done = 0;\n    if (values.length === 0) return resolve(results);\n    values.forEach((v, i) => {\n      Promise.resolve(v).then((val) => {\n        results[i] = val;\n        done += 1;\n        if (done === values.length) resolve(results);\n      }, reject);\n    });\n  });\n}\n',
    notes: 'Adapted from resourceVault.ts q-js-promise-all.',
  },
  {
    item_id: 'dsa-q10',
    solution_code:
      'function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}\n',
    notes: '',
  },
  {
    item_id: 'dsa-q11',
    solution_code:
      'class LRUCache {\n  constructor(capacity) { this.capacity = capacity; this.map = new Map(); }\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const v = this.map.get(key);\n    this.map.delete(key);\n    this.map.set(key, v);\n    return v;\n  }\n  put(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.capacity) this.map.delete(this.map.keys().next().value);\n  }\n}\n\nfunction lruOps(capacity, ops) {\n  const cache = new LRUCache(capacity);\n  const out = [];\n  for (const [op, k, v] of ops) {\n    if (op === "get") out.push(cache.get(k));\n    else cache.put(k, v);\n  }\n  return out;\n}\n',
    notes: 'Adapted from resourceVault.ts q-dsa-lru-cache.',
  },
  {
    item_id: 'javascript-q10',
    solution_code:
      'function groupBy(items, key) {\n  return items.reduce((acc, item) => {\n    (acc[item[key]] ||= []).push(item);\n    return acc;\n  }, {});\n}\n',
    notes: '',
  },
  {
    item_id: 'python-q10',
    solution_code:
      'def word_counts(text):\n    counts = {}\n    for w in text.lower().split():\n        counts[w] = counts.get(w, 0) + 1\n    return counts\n',
    notes: '',
  },
  {
    item_id: 'programming-fundamentals-q10',
    solution_code:
      'def fizzbuzz(n):\n    out = []\n    for i in range(1, n + 1):\n        if i % 15 == 0:\n            out.append("FizzBuzz")\n        elif i % 3 == 0:\n            out.append("Fizz")\n        elif i % 5 == 0:\n            out.append("Buzz")\n        else:\n            out.append(str(i))\n    return out\n',
    notes: '',
  },
];
