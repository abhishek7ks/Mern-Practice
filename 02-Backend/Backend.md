# Backend Engineering Mastery Roadmap (2026–2027)

**Complete checklist:** 495 questions · 13 phases · 18 modern projects  
**Level:** Beginner → Intermediate → Advanced → Production Engineering  
**Research snapshot:** 24 November 2026  
**Status:** Future learning track. The current primary focus remains the separate JavaScript Q1–Q520 roadmap.

> This is a learning plan, not a promise that a fixed number of questions creates expertise. Use the projects, independent implementation, testing, debugging and operational exercises as proof of mastery. Re-check package/runtime compatibility when you actually begin this track; versions change.

## How to use this roadmap

- [ ] Read the task and identify what it is asking before coding.
- [ ] Attempt it independently before looking up a solution.
- [ ] If stuck, use this sequence: hint → approach → concept → pseudocode → full solution only when needed.
- [ ] After seeing a solution, close it and recreate the solution independently.
- [ ] Test normal cases, edge cases, invalid input, authorization failures and dependency failures where relevant.
- [ ] Keep a revision marker for tasks you solved only with hints or copied an implementation for.
- [ ] Build each phase's project/checkpoint before moving on.
- [ ] Keep notes on trade-offs: why a design was selected, alternatives considered, failure modes and security implications.

### Progress markers

- `[ ]` Not attempted
- `[x]` Solved independently and tested
- `[~]` Learned with help; repeat without notes
- `[!]` Needs debugging or revision
- `[P]` Implemented in a project and verified

**Suggested review rule:** revisit `[~]` and `[!]` tasks after 2–3 days, then again after 1–2 weeks. Do not tick a task just because you watched a tutorial or understood someone else's solution.

## Chosen learning stack

| Area | Primary choice | Role / notes |
| --- | --- | --- |
| Runtime | Node.js, current supported LTS | Use an LTS version supported by all selected libraries. Check the official release schedule before setup. |
| Language | TypeScript, strict mode | Learn JavaScript runtime behavior first; use TypeScript for maintainable backend applications. |
| HTTP framework | Express 5 | Main framework for this track; learn middleware, routing, errors and app structure deeply. |
| API style | RESTful HTTP APIs | Mandatory core: resource modelling, semantics, pagination, errors, idempotency, OpenAPI and security. |
| Document database | MongoDB + official Node driver + Mongoose | MongoDB is a substantial track, not a token topic. Learn the native driver before leaning on Mongoose. |
| Relational database | PostgreSQL + SQL | Primary relational database for constraints, transactions, joins, reporting and relational modelling. |
| PostgreSQL access | `node-postgres` + Drizzle ORM | Learn SQL and the driver first; use Drizzle for typed schema/query work. Prisma is a comparison/alternative, not a second mandatory ORM. |
| Validation | Zod | Validate HTTP input and environment configuration; keep API DTOs separate from persistence models. |
| Testing | Node test runner and/or Vitest, Supertest | Pick one primary test runner when starting; learn unit, integration, contract and end-to-end testing. |
| Logging / telemetry | Pino + OpenTelemetry concepts | Structured logs, request IDs, traces, metrics and redaction. |
| Cache / queues | Redis + BullMQ | Add after core databases and API fundamentals; understand when queues and cache are actually needed. |
| Media | Multer + Cloudinary | Upload validation, signed uploads, asset metadata, cleanup and failure recovery. |
| Email | Nodemailer / SMTP provider | Transactional email templates and delivery through background jobs. |
| Payments | Razorpay (India-focused integration) | Test-mode orders, server-side signature verification, webhooks, idempotency, refunds and reconciliation. |
| Deployment | Docker + Compose; Railway and Render | Learn containers and deployment concepts, then deploy to a managed platform. Recheck provider capabilities and pricing. |
| API specification | OpenAPI | Keep API contracts and implementation aligned; use the current supported OpenAPI specification/tooling. |

### Database strategy: MongoDB and PostgreSQL both matter

**MongoDB:** learn document modelling, embedding vs referencing, access-pattern-driven design, indexes, aggregation, transactions, replica sets, sharding concepts, consistency, backup/restore and Mongoose/native-driver trade-offs.

**PostgreSQL:** learn SQL properly, schema design, constraints, joins, transactions, isolation, MVCC, query plans, indexing, migrations, backups, connection pooling, row-level security and Drizzle.

Do not put both databases into every project. Select the database that fits the data shape, consistency needs, query patterns and operational constraints. Some projects intentionally compare both approaches.

### Version and compatibility policy

This file is dated **24 November 2026**. The versions below are a starting baseline, not permanent pins:

- Node.js 26 is listed as LTS by the Node.js release schedule. Before adopting it, verify that your MongoDB driver, native modules, ORM and deployment environment explicitly support it. If a dependency's compatibility matrix lags, use a supported LTS runtime such as Node.js 24 until the matrix catches up.
- Express 5 is the target major version. Its documented minimum is Node.js 18, but use a currently supported LTS runtime rather than the minimum.
- PostgreSQL 19 was announced on 19 November 2026. If a managed provider or client tool does not support it yet, use PostgreSQL 18 for practice and keep SQL portable where practical.
- MongoDB 8.x + Mongoose 9 is a conservative learning pairing based on Mongoose's compatibility table. Re-check the live compatibility table before upgrading the server or driver.
- Use current compatible releases of TypeScript, Zod, Drizzle, Redis client, BullMQ, Docker and other packages when the track begins. Do not copy hard-coded package versions from an old tutorial.
- Prefer official documentation and security advisories over a random tutorial's version numbers.

---

## Part I — 495 Questions

Difficulty: 🟢 Easy · 🟡 Medium · 🔴 Hard · 🟣 Advanced / Production

## Phase 1 — Backend foundations, tooling & TypeScript (Q1–Q20)

**Expected skill:** professional Node project setup, modules and type-safe foundations.

- [ ] Q1 🟢 Install Node.js from the official release channel and verify the runtime and npm.
- [ ] Q2 🟢 Create and execute your first Node.js application.
- [ ] Q3 🟢 Install a Node version manager and switch between Node versions.
- [ ] Q4 🟢 Initialize a Git repository and configure `.gitignore`.
- [ ] Q5 🟢 Initialize a project using `npm init`.
- [ ] Q6 🟢 Configure development, production and test scripts in `package.json`.
- [ ] Q7 🟢 Explain CommonJS versus ES Modules and choose ESM for a new project.
- [ ] Q8 🟢 Create multiple modules using `import` and `export`.
- [ ] Q9 🟢 Explain dependencies, devDependencies and optional dependencies.
- [ ] Q10 🟢 Explain `package-lock.json` and reproducible dependency installation.
- [ ] Q11 🟡 Configure npm scripts for linting, formatting and testing.
- [ ] Q12 🟡 Inspect dependency vulnerabilities using `npm audit` and evaluate safe upgrades.
- [ ] Q13 🟢 Configure environment variables without exposing credentials.
- [ ] Q14 🟡 Build a centralized application configuration module.
- [ ] Q15 🟡 Make the application fail safely when required configuration is missing.
- [ ] Q16 🟢 Add TypeScript to a Node.js ESM project.
- [ ] Q17 🟡 Configure `tsconfig.json` with strict type checking.
- [ ] Q18 🟡 Create interfaces, types and generic response structures such as `PaginatedResponse<T>`.
- [ ] Q19 🟡 Use type narrowing, unions, type guards, `typeof`, `keyof` and utility types.
- [ ] Q20 🔴 Build a small typed Node CLI application with separated modules, configuration and error handling.

## Phase 2 — Node.js Core Engineering (Q21–Q65)

**Expected skill:** understand Node runtime, asynchronous execution, streams, events and process management.

- [ ] Q21 🟢 Read CLI arguments using `process.argv`.
- [ ] Q22 🟢 Access and modify environment variables using `process.env`.
- [ ] Q23 🟢 Understand `process`, `global`, `Buffer` and `__dirname` alternatives in ESM.
- [ ] Q24 🟢 Handle process exit codes correctly.
- [ ] Q25 🟢 Work with paths using the `path` module.
- [ ] Q26 🟢 Read files using `node:fs/promises`.
- [ ] Q27 🟢 Write and append files asynchronously.
- [ ] Q28 🟡 Create directories and recursively inspect file structures.
- [ ] Q29 🟡 Read large files using readable streams.
- [ ] Q30 🟡 Write data using writable streams.
- [ ] Q31 🟡 Create a Transform stream that converts CSV data into structured records.
- [ ] Q32 🔴 Explain stream backpressure and solve a producer-consumer mismatch.
- [ ] Q33 🟡 Use `stream.pipeline()` with error handling.
- [ ] Q34 🟡 Understand Buffer, byte length and UTF-8 encoding.
- [ ] Q35 🟢 Create an event emitter using `EventEmitter`.
- [ ] Q36 🟡 Build a custom event-driven notification system.
- [ ] Q37 🟡 Remove event listeners and prevent listener leaks.
- [ ] Q38 🟢 Compare `setTimeout`, `setImmediate` and `process.nextTick`.
- [ ] Q39 🟡 Trace call stack execution in Node.js.
- [ ] Q40 🟡 Explain microtasks and macrotasks with executable examples.
- [ ] Q41 🟡 Explain how asynchronous I/O works in Node.js.
- [ ] Q42 🔴 Predict event loop execution order for a mixed asynchronous program.
- [ ] Q43 🟡 Compare concurrency and parallelism.
- [ ] Q44 🟡 Execute CPU-heavy operations using Worker Threads.
- [ ] Q45 🟡 Start child processes using `spawn()`.
- [ ] Q46 🔴 Compare `spawn()`, `exec()` and `fork()` and prevent shell injection.
- [ ] Q47 🟢 Create an HTTP server using `node:http`.
- [ ] Q48 🟡 Implement basic routing without Express.
- [ ] Q49 🟡 Stream an HTTP response instead of loading everything into memory.
- [ ] Q50 🟢 Use the built-in `fetch()` API to call an external service.
- [ ] Q51 🟡 Cancel outgoing requests using `AbortController`.
- [ ] Q52 🟡 Implement timeout handling for an external HTTP request.
- [ ] Q53 🟢 Generate secure random identifiers using `node:crypto`.
- [ ] Q54 🟡 Create and verify an HMAC signature.
- [ ] Q55 🟡 Explain hashing, encryption and password hashing with different use cases.
- [ ] Q56 🟡 Compress data using Node.js compression APIs.
- [ ] Q57 🟢 Parse and construct URLs using `URL` and `URLSearchParams`.
- [ ] Q58 🟡 Resolve hostnames and understand DNS lookup behavior.
- [ ] Q59 🟡 Inspect process memory usage and interpret heap statistics.
- [ ] Q60 🔴 Diagnose a memory leak using heap snapshots.
- [ ] Q61 🔴 Identify and resolve event listener leaks.
- [ ] Q62 🟡 Handle uncaught exceptions with a safe shutdown strategy.
- [ ] Q63 🟡 Handle unhandled promise rejections correctly.
- [ ] Q64 🔴 Implement graceful shutdown on `SIGTERM` and `SIGINT`.
- [ ] Q65 🟣 Build a reliable background file-processing CLI using streams, workers, retries and structured errors.

## Phase 3 — Networking & HTTP Fundamentals (Q66–Q95)

**Expected skill:** understand what happens between browser, API server and external services.

- [ ] Q66 🟢 Explain the complete HTTP request-response lifecycle.
- [ ] Q67 🟢 Break down a URL into protocol, hostname, port, path and query string.
- [ ] Q68 🟢 Explain GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS.
- [ ] Q69 🟡 Identify safe and idempotent HTTP methods with examples.
- [ ] Q70 🟢 Understand common HTTP status codes and when to return each.
- [ ] Q71 🟢 Explain request and response headers.
- [ ] Q72 🟢 Compare `Content-Type` and `Accept`.
- [ ] Q73 🟡 Implement custom request headers and inspect them.
- [ ] Q74 🟡 Understand cookies and their attributes.
- [ ] Q75 🟡 Explain HTTPS, TLS certificates and encrypted communication.
- [ ] Q76 🟡 Trace DNS resolution when an API hostname is requested.
- [ ] Q77 🟢 Explain same-origin policy and CORS.
- [ ] Q78 🟡 Handle CORS preflight requests.
- [ ] Q79 🟡 Implement browser and server caching using `Cache-Control`.
- [ ] Q80 🔴 Implement ETag-based conditional requests.
- [ ] Q81 🟡 Use `Last-Modified` and `If-Modified-Since`.
- [ ] Q82 🟡 Return `304 Not Modified` when appropriate.
- [ ] Q83 🟡 Enable and evaluate HTTP response compression.
- [ ] Q84 🟡 Explain persistent connections and keep-alive.
- [ ] Q85 🔴 Configure connection and request timeouts.
- [ ] Q86 🟡 Protect APIs from excessively large request bodies.
- [ ] Q87 🟡 Understand multipart form data and file transmission.
- [ ] Q88 🟡 Explain reverse proxies and forwarded headers.
- [ ] Q89 🟡 Compare HTTP/1.1, HTTP/2 and HTTP/3 at a practical level.
- [ ] Q90 🟢 Inspect HTTP requests using `curl`.
- [ ] Q91 🟡 Implement appropriate content negotiation.
- [ ] Q92 🟡 Design consistent HTTP error responses using Problem Details.
- [ ] Q93 🔴 Explain why webhook signature verification sometimes requires the original raw request body.
- [ ] Q94 🔴 Diagnose slow API requests by separating DNS, connection, TLS and server processing time.
- [ ] Q95 🔴 Create an HTTP troubleshooting report for an API with intermittent timeouts.

## Phase 4 — RESTful API Design & Engineering (Q96–Q135)

**Expected skill:** design professional, predictable, documented RESTful APIs.

- [ ] Q96 🟢 Explain REST architecture and the concept of resources.
- [ ] Q97 🟢 Design resource-oriented URL structures.
- [ ] Q98 🟡 Design nested resource routes without excessive nesting.
- [ ] Q99 🟢 Design a GET endpoint for a resource collection.
- [ ] Q100 🟢 Design a GET endpoint for a single resource.
- [ ] Q101 🟢 Design a POST endpoint that creates a resource.
- [ ] Q102 🟢 Design a PUT endpoint that replaces a resource.
- [ ] Q103 🟢 Design a PATCH endpoint for partial updates.
- [ ] Q104 🟢 Design a DELETE endpoint with appropriate behavior.
- [ ] Q105 🟡 Create a method and status-code matrix for a complete API.
- [ ] Q106 🟡 Return `201 Created` with an appropriate `Location` header.
- [ ] Q107 🟡 Decide when to return `200`, `202` and `204`.
- [ ] Q108 🟡 Design a consistent validation error response.
- [ ] Q109 🟢 Implement filtering using query parameters.
- [ ] Q110 🟢 Implement sorting using allowlisted fields.
- [ ] Q111 🟡 Implement offset-based pagination.
- [ ] Q112 🔴 Implement cursor-based pagination for large datasets.
- [ ] Q113 🟡 Implement multi-field search.
- [ ] Q114 🟡 Design field-selection and response-expansion parameters.
- [ ] Q115 🟡 Design APIs for one-to-many and many-to-many resources.
- [ ] Q116 🔴 Design safe bulk create/update endpoints.
- [ ] Q117 🔴 Implement an idempotency-key strategy for important POST requests.
- [ ] Q118 🔴 Prevent duplicate operations when clients retry requests.
- [ ] Q119 🔴 Implement optimistic concurrency using ETags and `If-Match`.
- [ ] Q120 🟡 Define caching policies for different resource types.
- [ ] Q121 🟡 Design URL-based API versioning.
- [ ] Q122 🔴 Plan backward-compatible API changes and deprecations.
- [ ] Q123 🟡 Add request IDs and correlation IDs to API responses.
- [ ] Q124 🟡 Return pagination metadata and navigation links consistently.
- [ ] Q125 🟡 Implement a reusable Problem Details error structure.
- [ ] Q126 🟡 Create an OpenAPI description for an API.
- [ ] Q127 🟡 Reuse schemas and response definitions in OpenAPI.
- [ ] Q128 🔴 Document authentication and authorization requirements in API contracts.
- [ ] Q129 🔴 Document rate limits, error responses and retry behavior.
- [ ] Q130 🔴 Write contract tests that verify implementation against the OpenAPI description.
- [ ] Q131 🟡 Create a Postman collection with environment variables and automated assertions.
- [ ] Q132 🔴 Detect breaking API changes before deployment.
- [ ] Q133 🟡 Compare REST, RPC and GraphQL and select the appropriate style for given requirements.
- [ ] Q134 🔴 Evaluate statelessness, resource representations and other REST constraints in an API design.
- [ ] Q135 🟣 Design the complete REST API contract for a multi-tenant developer platform, including endpoints, errors, pagination, permissions and versioning.

## Phase 5 — Express.js 5 (Q136–Q180)

**Expected skill:** build maintainable, secure and testable backend APIs.

- [ ] Q136 🟢 Create an Express 5 application.
- [ ] Q137 🟢 Start and configure an HTTP server using Express.
- [ ] Q138 🟢 Create modular routers.
- [ ] Q139 🟢 Read route parameters using `req.params`.
- [ ] Q140 🟢 Read query strings using `req.query`.
- [ ] Q141 🟢 Parse JSON and URL-encoded request bodies.
- [ ] Q142 🟢 Implement a custom 404 handler.
- [ ] Q143 🟢 Create application-level middleware.
- [ ] Q144 🟡 Understand middleware execution order.
- [ ] Q145 🟡 Build request logging middleware.
- [ ] Q146 🟡 Handle rejected async route handlers in Express 5.
- [ ] Q147 🟡 Build a centralized error-handling middleware.
- [ ] Q148 🟡 Create a custom `AppError` class.
- [ ] Q149 🟡 Build consistent success and error response helpers.
- [ ] Q150 🟡 Separate controllers, services and repositories.
- [ ] Q151 🟡 Organize a modular backend directory structure.
- [ ] Q152 🟡 Configure environment-specific application settings.
- [ ] Q153 🟡 Build reusable Zod validation middleware.
- [ ] Q154 🟡 Validate query parameters with Zod.
- [ ] Q155 🟡 Validate request parameters and bodies.
- [ ] Q156 🔴 Map validation errors into a stable API error format.
- [ ] Q157 🟡 Configure CORS with explicit allowed origins.
- [ ] Q158 🟡 Configure Helmet and appropriate security headers.
- [ ] Q159 🟡 Configure response compression carefully.
- [ ] Q160 🟡 Implement request rate limiting.
- [ ] Q161 🔴 Configure request size limits and request timeouts.
- [ ] Q162 🟡 Add unique request IDs to incoming requests.
- [ ] Q163 🟡 Create authentication middleware.
- [ ] Q164 🔴 Create role and permission authorization middleware.
- [ ] Q165 🟡 Build reusable pagination utilities.
- [ ] Q166 🟡 Implement safe dynamic filtering.
- [ ] Q167 🔴 Prevent unsafe client-controlled sorting and query construction.
- [ ] Q168 🟡 Implement a route-specific file-upload middleware.
- [ ] Q169 🟡 Connect Express routes to a database connection pool.
- [ ] Q170 🟢 Implement a health-check endpoint.
- [ ] Q171 🟡 Implement a readiness endpoint that checks dependencies.
- [ ] Q172 🔴 Implement graceful shutdown for Express and database connections.
- [ ] Q173 🔴 Handle in-flight requests during application shutdown.
- [ ] Q174 🟡 Write tests for successful and failed Express routes.
- [ ] Q175 🔴 Debug a broken Express application with middleware-order and async-error issues.
- [ ] Q176 🟡 Build versioned API routers.
- [ ] Q177 🔴 Create a testable application factory separate from the listening server.
- [ ] Q178 🟡 Serve generated OpenAPI documentation.
- [ ] Q179 🔴 Add response validation for sensitive API outputs.
- [ ] Q180 🟣 Build a complete Express REST API using controllers, services, validation, authentication, database integration and automated tests.

## Phase 6 — MongoDB + Native Driver + Mongoose (Q181–Q225)

**Expected skill:** become capable of designing and operating document-oriented data systems.

- [ ] Q181 🟢 Explain relational databases versus document databases.
- [ ] Q182 🟢 Install MongoDB locally and connect using MongoDB Compass.
- [ ] Q183 🟢 Connect Node.js using the official MongoDB Node.js Driver.
- [ ] Q184 🟢 Implement `insertOne()` and `insertMany()`.
- [ ] Q185 🟢 Retrieve documents using `find()` and `findOne()`.
- [ ] Q186 🟢 Project only required fields from a document.
- [ ] Q187 🟢 Update documents using `$set`, `$inc` and `$unset`.
- [ ] Q188 🟢 Delete documents safely.
- [ ] Q189 🟡 Sort, limit and skip query results.
- [ ] Q190 🟡 Implement cursor-based MongoDB pagination.
- [ ] Q191 🟡 Choose between embedding and referencing related documents.
- [ ] Q192 🟡 Design collections based on real application access patterns.
- [ ] Q193 🔴 Model denormalized data and explain the trade-offs.
- [ ] Q194 🟡 Query embedded documents and arrays.
- [ ] Q195 🟡 Create unique indexes.
- [ ] Q196 🟡 Create compound indexes for multiple query fields.
- [ ] Q197 🟡 Use multikey indexes for array fields.
- [ ] Q198 🟡 Create TTL indexes for automatically expiring records.
- [ ] Q199 🟡 Implement text and geospatial queries.
- [ ] Q200 🔴 Use `explain()` to investigate a slow MongoDB query.
- [ ] Q201 🟡 Build an aggregation pipeline using `$match` and `$project`.
- [ ] Q202 🟡 Aggregate records using `$group`.
- [ ] Q203 🟡 Process nested arrays using `$unwind`.
- [ ] Q204 🔴 Join collections using `$lookup`.
- [ ] Q205 🔴 Build dashboard statistics using `$facet`.
- [ ] Q206 🔴 Implement a paginated aggregation pipeline.
- [ ] Q207 🟡 Configure MongoDB schema validation.
- [ ] Q208 🟢 Install Mongoose and create a connection.
- [ ] Q209 🟢 Define Mongoose schemas and models.
- [ ] Q210 🟢 Perform CRUD operations using Mongoose.
- [ ] Q211 🟡 Implement Mongoose validation and custom validators.
- [ ] Q212 🟡 Use middleware/hooks for controlled model behavior.
- [ ] Q213 🟡 Use `populate()` appropriately.
- [ ] Q214 🔴 Identify and solve N+1-style query behavior caused by repeated `populate()` or queries.
- [ ] Q215 🟡 Compare normal Mongoose documents with `.lean()` results.
- [ ] Q216 🟡 Define indexes at the schema level and inspect actual indexes.
- [ ] Q217 🔴 Execute multi-document transactions using sessions.
- [ ] Q218 🟡 Explain why MongoDB transactions require an appropriate deployment configuration.
- [ ] Q219 🔴 Choose suitable read concerns and write concerns.
- [ ] Q220 🔴 Consume MongoDB change streams for data-change notifications.
- [ ] Q221 🔴 Plan and test backup and restore procedures.
- [ ] Q222 🔴 Evolve existing document schemas without breaking older records.
- [ ] Q223 🟣 Explain replica sets, sharding and their operational trade-offs.
- [ ] Q224 🔴 Configure connection pooling and prevent connection exhaustion.
- [ ] Q225 🟣 Build a production-style document-based content service using the Native Driver and Mongoose, comparing query behavior, validation and performance.

## Phase 7 — SQL & PostgreSQL (Q226–Q285)

**Expected skill:** design relational databases and optimize complex SQL.

- [ ] Q226 🟢 Install PostgreSQL and connect through `psql`.
- [ ] Q227 🟢 Create databases, schemas and database roles.
- [ ] Q228 🟢 Create tables using `CREATE TABLE`.
- [ ] Q229 🟢 Choose suitable SQL data types.
- [ ] Q230 🟢 Apply primary keys, foreign keys, unique and check constraints.
- [ ] Q231 🟢 Insert records using `INSERT`.
- [ ] Q232 🟢 Retrieve data using `SELECT`.
- [ ] Q233 🟢 Filter results using `WHERE`.
- [ ] Q234 🟢 Sort results using `ORDER BY`.
- [ ] Q235 🟢 Use `LIMIT` and `OFFSET`.
- [ ] Q236 🟢 Aggregate data using `COUNT`, `SUM`, `AVG`, `MIN` and `MAX`.
- [ ] Q237 🟡 Group records using `GROUP BY` and filter with `HAVING`.
- [ ] Q238 🟡 Perform INNER JOIN operations.
- [ ] Q239 🟡 Perform LEFT JOIN operations.
- [ ] Q240 🟡 Solve a self-join problem.
- [ ] Q241 🟡 Use cross joins and understand their results.
- [ ] Q242 🟡 Write correlated and non-correlated subqueries.
- [ ] Q243 🟡 Use `EXISTS` and `NOT EXISTS`.
- [ ] Q244 🟡 Structure complex queries using CTEs.
- [ ] Q245 🔴 Build a recursive CTE for hierarchical data.
- [ ] Q246 🔴 Use window functions such as `ROW_NUMBER`, `RANK` and `LAG`.
- [ ] Q247 🟡 Use `CASE WHEN` to derive conditional values.
- [ ] Q248 🟡 Work with date, timestamp and interval operations.
- [ ] Q249 🟡 Store and query JSONB data.
- [ ] Q250 🟡 Implement PostgreSQL full-text search.
- [ ] Q251 🟡 Explain first, second and third normal forms.
- [ ] Q252 🟡 Design an ER diagram from a product specification.
- [ ] Q253 🟡 Model one-to-many relationships.
- [ ] Q254 🟡 Model many-to-many relationships using junction tables.
- [ ] Q255 🟡 Choose appropriate cascading delete and update behavior.
- [ ] Q256 🟢 Implement a transaction using `BEGIN`, `COMMIT` and `ROLLBACK`.
- [ ] Q257 🟡 Explain ACID properties using a banking example.
- [ ] Q258 🔴 Compare PostgreSQL transaction isolation levels.
- [ ] Q259 🔴 Explain MVCC and how PostgreSQL handles concurrent transactions.
- [ ] Q260 🔴 Diagnose row-level locking problems.
- [ ] Q261 🔴 Reproduce and resolve a database deadlock.
- [ ] Q262 🟡 Create B-tree indexes for commonly queried columns.
- [ ] Q263 🔴 Design composite indexes based on query patterns.
- [ ] Q264 🔴 Use partial indexes.
- [ ] Q265 🔴 Use expression indexes.
- [ ] Q266 🔴 Understand GIN indexes and suitable JSONB/full-text use cases.
- [ ] Q267 🟢 Inspect query plans using `EXPLAIN`.
- [ ] Q268 🔴 Use `EXPLAIN ANALYZE` to diagnose a slow query.
- [ ] Q269 🔴 Compare sequential scans and index scans.
- [ ] Q270 🔴 Identify an N+1 query problem in a Node.js data-access layer.
- [ ] Q271 🔴 Fix N+1 behavior using joins, batching and appropriate eager loading.
- [ ] Q272 🔴 Configure and size a PostgreSQL connection pool.
- [ ] Q273 🔴 Prevent SQL injection using parameterized queries.
- [ ] Q274 🟡 Create and apply database migrations.
- [ ] Q275 🔴 Plan backward-compatible expand-and-contract migrations.
- [ ] Q276 🟡 Create database backups and restore them.
- [ ] Q277 🔴 Explain point-in-time recovery and backup retention.
- [ ] Q278 🟡 Create restricted roles and grant least-privilege permissions.
- [ ] Q279 🔴 Apply Row-Level Security for tenant-specific data access.
- [ ] Q280 🔴 Partition a large table and compare query behavior.
- [ ] Q281 🔴 Explain streaming replication and read replicas.
- [ ] Q282 🔴 Use advisory locks for a suitable coordination problem.
- [ ] Q283 🟡 Design an index strategy for a search-heavy API.
- [ ] Q284 🟣 Optimize a real slow query using its execution plan and measured results.
- [ ] Q285 🟣 Design a relational schema for a multi-tenant analytics platform with reporting requirements, indexes and access rules.

## Phase 8 — Drizzle ORM, TypeScript & Zod (Q286–Q320)

**Expected skill:** type-safe data access, migrations and reliable validation.

- [ ] Q286 🟢 Connect Drizzle ORM to PostgreSQL using `node-postgres`.
- [ ] Q287 🟡 Configure and manage the underlying PostgreSQL connection pool.
- [ ] Q288 🟢 Define tables and columns using Drizzle schema definitions.
- [ ] Q289 🟡 Define relationships using foreign keys.
- [ ] Q290 🟡 Define unique and composite indexes.
- [ ] Q291 🟢 Insert data through Drizzle.
- [ ] Q292 🟢 Query records using Drizzle.
- [ ] Q293 🟡 Implement conditional filters.
- [ ] Q294 🟡 Perform joins and select typed results.
- [ ] Q295 🟡 Combine aggregate queries and raw SQL where appropriate.
- [ ] Q296 🔴 Implement multi-step business operations inside transactions.
- [ ] Q297 🔴 Handle rollback when one database operation fails.
- [ ] Q298 🟢 Generate migrations using Drizzle Kit.
- [ ] Q299 🟢 Apply migrations safely in development.
- [ ] Q300 🔴 Plan production migrations and forward-recovery strategies.
- [ ] Q301 🟡 Define and query relational data using appropriate relation patterns.
- [ ] Q302 🟡 Implement a repository layer around database operations.
- [ ] Q303 🔴 Keep transaction boundaries inside appropriate service operations.
- [ ] Q304 🟡 Execute parameterized custom SQL where ORM queries are insufficient.
- [ ] Q305 🟡 Infer application types from Drizzle schemas.
- [ ] Q306 🟡 Separate database models from API response DTOs.
- [ ] Q307 🟢 Create Zod schemas for request validation.
- [ ] Q308 🟢 Validate and parse incoming request data.
- [ ] Q309 🟡 Infer TypeScript types using Zod.
- [ ] Q310 🟡 Use Zod transformations, refinements and defaults.
- [ ] Q311 🟡 Build reusable pagination validation schemas.
- [ ] Q312 🔴 Create type-safe cursor validation and parsing.
- [ ] Q313 🔴 Test database operations against an isolated test database.
- [ ] Q314 🟡 Compare Mongoose schema validation with Zod validation.
- [ ] Q315 🟡 Compare Drizzle and Prisma for relational application requirements.
- [ ] Q316 🔴 Compare a raw `node-postgres` implementation against Drizzle.
- [ ] Q317 🔴 Resolve N+1 query behavior within a typed ORM-based service.
- [ ] Q318 🔴 Measure ORM query performance using PostgreSQL execution plans.
- [ ] Q319 🔴 Implement soft deletion without compromising unique constraints or data integrity.
- [ ] Q320 🟣 Build a reusable TypeScript data-access layer with Drizzle, Zod, transactions and tested repository methods.

## Phase 9 — Authentication, Authorization & Backend Security (Q321–Q365)

**Expected skill:** build secure identity, access-control and data-protection systems.

- [ ] Q321 🟢 Differentiate authentication and authorization.
- [ ] Q322 🟡 Hash passwords using a suitable Argon2id implementation.
- [ ] Q323 🟡 Explain salts, work factors and password-hashing requirements.
- [ ] Q324 🟡 Implement a secure registration flow.
- [ ] Q325 🟡 Implement login with generic failure responses.
- [ ] Q326 🟡 Build server-side session authentication.
- [ ] Q327 🟡 Configure `HttpOnly`, `Secure` and `SameSite` cookies.
- [ ] Q328 🔴 Protect cookie-authenticated requests against CSRF.
- [ ] Q329 🔴 Prevent session fixation and rotate session IDs appropriately.
- [ ] Q330 🔴 Implement logout and multi-device session revocation.
- [ ] Q331 🟢 Explain JWT header, payload and signature.
- [ ] Q332 🔴 Validate JWT algorithms and signatures safely.
- [ ] Q333 🔴 Validate issuer, audience, expiry and other required token claims.
- [ ] Q334 🔴 Implement refresh-token rotation.
- [ ] Q335 🔴 Implement refresh-token revocation and reuse detection.
- [ ] Q336 🔴 Compare sessions and JWT-based authentication and select one for a browser application.
- [ ] Q337 🔴 Implement OAuth Authorization Code flow with PKCE.
- [ ] Q338 🔴 Validate OAuth `state` and applicable identity-flow protections.
- [ ] Q339 🟡 Build email verification with expiring, single-use tokens.
- [ ] Q340 🟡 Build secure password-reset workflows.
- [ ] Q341 🔴 Protect authentication endpoints against brute-force attempts.
- [ ] Q342 🔴 Implement abuse detection and sensible account lockout or delay policies.
- [ ] Q343 🔴 Explain MFA and passkeys and determine where step-up authentication is useful.
- [ ] Q344 🟡 Implement role-based access control (RBAC).
- [ ] Q345 🔴 Implement attribute-based access control (ABAC) for resource permissions.
- [ ] Q346 🔴 Enforce tenant isolation in a multi-tenant application.
- [ ] Q347 🔴 Reproduce and fix Broken Object Level Authorization (BOLA).
- [ ] Q348 🔴 Prevent mass-assignment vulnerabilities.
- [ ] Q349 🔴 Identify SQL injection and demonstrate the parameterized-query fix.
- [ ] Q350 🔴 Identify NoSQL operator injection and secure MongoDB filters.
- [ ] Q351 🔴 Distinguish input validation, output encoding and XSS prevention.
- [ ] Q352 🔴 Implement CSRF protection appropriate to the authentication design.
- [ ] Q353 🔴 Configure restrictive and correct CORS rules.
- [ ] Q354 🔴 Identify and prevent Server-Side Request Forgery (SSRF).
- [ ] Q355 🔴 Prevent command injection in file and process operations.
- [ ] Q356 🔴 Prevent path traversal in file-access routes.
- [ ] Q357 🔴 Create a secure file-upload validation policy.
- [ ] Q358 🔴 Manage production secrets without committing credentials.
- [ ] Q359 🟡 Enforce HTTPS and understand TLS termination.
- [ ] Q360 🟡 Apply security headers through Express and Helmet.
- [ ] Q361 🔴 Audit and update vulnerable third-party dependencies.
- [ ] Q362 🔴 Redact passwords, tokens and personal information from logs.
- [ ] Q363 🔴 Build an audit trail for sensitive account and administrative actions.
- [ ] Q364 🟣 Threat-model a multi-tenant SaaS API.
- [ ] Q365 🟣 Perform a security review against OWASP API Security Top 10 scenarios.

## Phase 10 — File Uploads, Cloudinary, Email & Payments (Q366–Q390)

**Expected skill:** integrate real external services safely.

- [ ] Q366 🟢 Explain multipart form uploads.
- [ ] Q367 🟡 Implement route-specific uploads using Multer.
- [ ] Q368 🔴 Set file size, number-of-files and field limits.
- [ ] Q369 🔴 Validate file types using more than client-supplied MIME headers.
- [ ] Q370 🔴 Avoid globally registering Multer and restrict upload routes.
- [ ] Q371 🔴 Implement temporary file cleanup and failure recovery.
- [ ] Q372 🟡 Configure the Cloudinary Node.js SDK.
- [ ] Q373 🟡 Upload assets using signed server-side Cloudinary requests.
- [ ] Q374 🔴 Implement secure direct-to-cloud uploads where appropriate.
- [ ] Q375 🔴 Save Cloudinary asset identifiers and metadata reliably.
- [ ] Q376 🟢 Configure Nodemailer with an SMTP transport.
- [ ] Q377 🟡 Create reusable HTML and text email templates.
- [ ] Q378 🔴 Implement verification and password-reset emails.
- [ ] Q379 🟡 Configure SMTP connection pooling and delivery error handling.
- [ ] Q380 🔴 Send transactional emails through a background queue with retries.
- [ ] Q381 🟢 Configure Razorpay test-mode credentials.
- [ ] Q382 🟡 Create Razorpay orders on the backend using integer minor currency units.
- [ ] Q383 🔴 Verify payment signatures on the server.
- [ ] Q384 🔴 Validate Razorpay webhook signatures using the original raw body and HMAC.
- [ ] Q385 🔴 Make webhook processing idempotent so repeated events do not duplicate operations.
- [ ] Q386 🔴 Design payment state transitions and prevent invalid transitions.
- [ ] Q387 🔴 Never treat a frontend success callback as proof of payment.
- [ ] Q388 🔴 Implement a refund workflow with durable payment records.
- [ ] Q389 🟣 Reconcile local payment state with provider payment and refund records.
- [ ] Q390 🟣 Build an end-to-end sandbox payment integration with webhook verification, duplicate delivery handling and failure scenarios.

## Phase 11 — Testing, Logging & Observability (Q391–Q425)

**Expected skill:** find failures before users experience them and understand production behavior.

- [ ] Q391 🟢 Understand unit, integration and end-to-end testing.
- [ ] Q392 🟢 Write tests using Arrange, Act and Assert.
- [ ] Q393 🟡 Mock time and external dependencies correctly.
- [ ] Q394 🟡 Test service logic independently from HTTP and database layers.
- [ ] Q395 🔴 Set up isolated integration tests using a test database.
- [ ] Q396 🟡 Test Express endpoints using Supertest.
- [ ] Q397 🟡 Test success, validation, authentication and failure responses.
- [ ] Q398 🔴 Validate implementation behavior against an API contract.
- [ ] Q399 🔴 Test authorization across multiple users and tenants.
- [ ] Q400 🔴 Write regression tests for BOLA and permission vulnerabilities.
- [ ] Q401 🟡 Test PostgreSQL queries with realistic records.
- [ ] Q402 🟡 Isolate MongoDB integration test data.
- [ ] Q403 🔴 Test transaction rollback when an intermediate operation fails.
- [ ] Q404 🟡 Mock Cloudinary and email provider integrations.
- [ ] Q405 🔴 Test payment webhooks using valid, invalid and replayed signatures.
- [ ] Q406 🔴 Test retry behavior and failure handling for external API requests.
- [ ] Q407 🔴 Test background jobs for idempotency and duplicate execution.
- [ ] Q408 🔴 Load-test an API and interpret latency percentiles.
- [ ] Q409 🟡 Build reusable test fixtures and factories.
- [ ] Q410 🟡 Configure structured logging using Pino.
- [ ] Q411 🟡 Propagate request and correlation IDs.
- [ ] Q412 🔴 Collect health and application performance metrics.
- [ ] Q413 🔴 Introduce OpenTelemetry tracing across API and database operations.
- [ ] Q414 🔴 Create alerts for elevated error rate and latency.
- [ ] Q415 🔴 Integrate error monitoring and meaningful exception grouping.
- [ ] Q416 🔴 Redact sensitive data in logs, traces and errors.
- [ ] Q417 🟣 Create service-level indicators and basic service objectives.
- [ ] Q418 🟡 Generate test coverage reports and interpret uncovered code.
- [ ] Q419 🔴 Configure CI checks to run tests, type checks and linting.
- [ ] Q420 🔴 Add dependency and security scanning to CI.
- [ ] Q421 🔴 Add database migration checks to the release pipeline.
- [ ] Q422 🔴 Build a deployment pipeline that blocks releases when critical tests fail.
- [ ] Q423 🔴 Diagnose a failed deployment from its logs and health checks.
- [ ] Q424 🟣 Write an incident report from a simulated production outage.
- [ ] Q425 🟣 Establish a release checklist including tests, observability, security and rollback.

## Phase 12 — Redis, Queues, Workers & Real-Time Systems (Q426–Q460)

**Expected skill:** asynchronous processing, caching and scalable coordination.

- [ ] Q426 🟢 Explain when Redis is useful and when a database is more appropriate.
- [ ] Q427 🟢 Run Redis locally and connect from Node.js.
- [ ] Q428 🟢 Store, retrieve and expire values using Redis strings.
- [ ] Q429 🟢 Use Redis hashes for structured key-value records.
- [ ] Q430 🟡 Use sets for membership and uniqueness checks.
- [ ] Q431 🟡 Use sorted sets for rankings and time-based leaderboards.
- [ ] Q432 🟡 Understand Redis Streams and consumer groups.
- [ ] Q433 🟡 Design consistent Redis key names and expiration policies.
- [ ] Q434 🟡 Implement cache-aside for frequently requested API data.
- [ ] Q435 🔴 Design cache invalidation after database updates.
- [ ] Q436 🔴 Prevent cache stampedes.
- [ ] Q437 🟡 Implement basic rate limiting using Redis counters.
- [ ] Q438 🔴 Implement token-bucket or sliding-window rate limiting.
- [ ] Q439 🔴 Share rate-limit state across multiple API instances.
- [ ] Q440 🟡 Store server-side sessions in Redis.
- [ ] Q441 🟢 Set up BullMQ using Redis.
- [ ] Q442 🟡 Create job producers and workers.
- [ ] Q443 🟡 Implement retry policies and exponential backoff.
- [ ] Q444 🔴 Configure worker concurrency and control resource usage.
- [ ] Q445 🔴 Make jobs idempotent when retries or duplicate submissions occur.
- [ ] Q446 🔴 Handle permanently failed jobs and dead-letter workflows.
- [ ] Q447 🟡 Schedule recurring and delayed jobs.
- [ ] Q448 🟡 Report background job progress to an API consumer.
- [ ] Q449 🔴 Implement the transactional outbox pattern.
- [ ] Q450 🔴 Shut down workers gracefully without losing in-flight work.
- [ ] Q451 🔴 Monitor queue depth, failure count and job latency.
- [ ] Q452 🟡 Implement Server-Sent Events (SSE).
- [ ] Q453 🟡 Implement WebSocket connections using Node.js.
- [ ] Q454 🔴 Authenticate WebSocket connections and authorize their messages.
- [ ] Q455 🔴 Broadcast events across multiple API instances.
- [ ] Q456 🔴 Compare Redis Pub/Sub, Streams and a job queue for different delivery guarantees.
- [ ] Q457 🔴 Implement online-user presence with expiry.
- [ ] Q458 🔴 Design a safe distributed-lock use case and explain lock expiry hazards.
- [ ] Q459 🔴 Implement cache versioning for frequently changing resources.
- [ ] Q460 🟣 Build a reliable distributed job-processing service with queues, retries, observability and graceful recovery.

## Phase 13 — Docker, Deployment & Production Architecture (Q461–Q495)

**Expected skill:** deploy, operate, troubleshoot and evolve backend systems.

- [ ] Q461 🟢 Write a Dockerfile for a Node.js application.
- [ ] Q462 🟡 Build a multi-stage Docker image.
- [ ] Q463 🔴 Run containers as a non-root user with minimal permissions.
- [ ] Q464 🟢 Use Docker Compose for Node.js, PostgreSQL, MongoDB and Redis.
- [ ] Q465 🔴 Add container health checks and dependency readiness.
- [ ] Q466 🟡 Inject production configuration and secrets safely.
- [ ] Q467 🟡 Create a CI workflow that builds and tests a Docker image.
- [ ] Q468 🟡 Deploy an Express application to Render.
- [ ] Q469 🟡 Deploy an Express application to Railway.
- [ ] Q470 🔴 Configure correct public port binding and network settings.
- [ ] Q471 🔴 Configure secure database connectivity from a deployed service.
- [ ] Q472 🔴 Run database migrations during a safe release process.
- [ ] Q473 🔴 Roll back a failed application release.
- [ ] Q474 🟡 Deploy PostgreSQL and MongoDB-backed services using managed database providers.
- [ ] Q475 🔴 Keep application instances stateless where practical.
- [ ] Q476 🔴 Explain horizontal scaling and load balancing.
- [ ] Q477 🔴 Share session and cache state across multiple instances.
- [ ] Q478 🔴 Calculate safe database connection-pool sizes for multiple replicas.
- [ ] Q479 🔴 Explain when a connection pooler such as PgBouncer is appropriate.
- [ ] Q480 🔴 Investigate slow database queries under production load.
- [ ] Q481 🔴 Create database backup schedules and test restoration.
- [ ] Q482 🟣 Define recovery point and recovery time objectives (RPO/RTO).
- [ ] Q483 🟡 Use a CDN for public media and static assets.
- [ ] Q484 🔴 Perform database schema changes without breaking old application instances.
- [ ] Q485 🔴 Design graceful shutdown and restart behavior for deployed services.
- [ ] Q486 🔴 Apply rate limiting and request protection at the application and infrastructure layers.
- [ ] Q487 🔴 Monitor API availability, error rates, latency and resource utilization.
- [ ] Q488 🔴 Perform load and stress tests and identify the first bottleneck.
- [ ] Q489 🔴 Complete a production security audit using an OWASP-oriented checklist.
- [ ] Q490 🔴 Evaluate hosting, database, storage and observability costs.
- [ ] Q491 🟣 Write an incident response plan for database failure and external-provider outages.
- [ ] Q492 🔴 Use feature flags to release risky functionality gradually.
- [ ] Q493 🔴 Design a modular monolith with clear module boundaries.
- [ ] Q494 🟣 Explain when to extract a service and when microservices would add unnecessary complexity.
- [ ] Q495 🟣 Produce a production architecture proposal with deployment topology, database choices, security boundaries, backups, monitoring and scaling strategy.

---

## Part II — 18 Modern Backend Projects

These are not substitutes for the question track. Use them to combine concepts into working systems. Avoid tutorial-only CRUD clones; each project must have requirements, tests, error handling and a short technical README.

## P1 — API Platform Starter Kit

**Purpose:** create a reusable Express API foundation.

**Requirements:** typed configuration, centralized errors, validation, authentication hooks, OpenAPI documentation, structured logging, tests and Docker.

**Milestones:**

1. Bootstrap TypeScript + Express 5 and configuration validation.
2. Add modular routing, controllers, services and error middleware.
3. Add Zod validation, OpenAPI contract and request IDs.
4. Add unit/integration tests, Docker and health/readiness endpoints.

**Demonstrates:** reusable backend architecture and API consistency.

## P2 — Identity & Access Management Service

**Requirements:** registration, login, session management, refresh tokens, email verification, password recovery, RBAC, OAuth and multi-device logout.

**Milestones:** user model and password hashing; sessions/tokens; email flows; roles/permissions; security tests and audit logs.

**Demonstrates:** secure identity, authorization, token lifecycle and account recovery.

## P3 — Document-Based Knowledge Platform

**Stack:** MongoDB, official driver and Mongoose.

**Requirements:** nested content, revisions, search, tags, aggregation analytics, document validation and indexes.

**Milestones:** design access-pattern-driven document model; implement CRUD; build aggregation/search; measure queries; test schema evolution and backup/restore.

**Demonstrates:** document modelling and MongoDB query expertise.

## P4 — Relational Analytics & Reporting API

**Stack:** PostgreSQL, SQL and Drizzle.

**Requirements:** complex joins, dashboards, aggregation, CTEs, transactions, tenant-scoped reporting, query optimization and exports.

**Milestones:** ERD/schema; query/report endpoints; indexing and explain plans; transaction and tenant tests; export path.

**Demonstrates:** relational modelling and SQL engineering.

## P5 — Media Processing Platform

**Stack:** Multer + Cloudinary, with background workers where appropriate.

**Requirements:** secure upload, signed upload, image/video transformation, metadata, cleanup, processing status and failure recovery.

**Milestones:** safe upload contract; asset storage; Cloudinary integration; asynchronous processing; retries and cleanup tests.

**Demonstrates:** file handling and third-party media integration.

## P6 — Transactional Email Infrastructure

**Stack:** Nodemailer/SMTP + Redis queue.

**Requirements:** email templates, verification, password recovery, batch notifications, retries, delivery logs and suppression rules.

**Milestones:** templates and provider transport; queue producer/worker; retry/idempotency; delivery observability; test provider failures.

**Demonstrates:** dependable transactional notifications.

## P7 — Payment & Subscription Service

**Stack:** Razorpay test mode + PostgreSQL.

**Requirements:** orders, signature verification, payment states, webhooks, idempotency, refunds, subscription records and reconciliation.

**Milestones:** model payment lifecycle; create server-side orders; verify callbacks and raw-body webhooks; deduplicate events; test refunds and reconciliation.

**Demonstrates:** safe payment integration and financial-state correctness. Never use a frontend callback alone as proof of payment.

## P8 — Multi-Tenant SaaS Management Platform

**Requirements:** organizations, teams, roles, tenant-level permissions, invitations, billing records and audit trails.

**Milestones:** tenant schema and isolation; membership and invitations; RBAC/ABAC; tenant-scoped queries; cross-tenant security tests.

**Demonstrates:** multi-tenant data architecture and authorization.

## P9 — Audit Log & Compliance Service

**Requirements:** append-only audit events, event history, filtering, search, retention policies and access controls.

**Milestones:** event model; write-only service interface; search/filter API; retention and export; tamper-resistance and access tests.

**Demonstrates:** traceability and data governance.

## P10 — Webhook Delivery & Management Platform

**Requirements:** event subscriptions, signed webhooks, retry schedules, dead-letter handling, delivery attempts, replay and developer logs.

**Milestones:** subscription management; HMAC signing; queue-based delivery; backoff and dead-letter handling; replay and event history.

**Demonstrates:** durable event delivery and idempotency.

## P11 — Event Ingestion & Product Analytics Backend

**Requirements:** high-volume event ingestion, batching, aggregation, deduplication, time-range reports and background processing.

**Milestones:** ingestion API; event validation; queue/batch workers; aggregates and indexes; load tests and cost measurements.

**Demonstrates:** data pipelines and query optimization.

## P12 — Advanced Search API

**Requirements:** full-text search, filters, facets, cursor pagination, sorting, indexing and relevance tuning.

**Milestones:** search requirements and schema; index strategy; endpoint contract; ranking/facets; query-plan and latency tests.

**Demonstrates:** search-oriented data engineering.

## P13 — Workflow Automation Engine

**Requirements:** trigger-condition-action nodes, scheduling, execution history, retries, worker queues and failure recovery.

**Milestones:** workflow definition schema; validation; execution engine; scheduled jobs; retry/history; safe cancellation and observability.

**Demonstrates:** job orchestration and workflow execution.

## P14 — Real-Time Collaboration Backend

**Requirements:** WebSockets, presence, rooms, permissions, event delivery, reconnect handling and synchronization.

**Milestones:** authenticated socket sessions; rooms/presence; event permissions; multi-instance event distribution; reconnect and ordering tests.

**Demonstrates:** real-time backend architecture.

## P15 — Data Export & Import Infrastructure

**Requirements:** CSV/JSON uploads, validation, background processing, progress events, export jobs and downloadable files.

**Milestones:** streaming parser; validation/error report; worker processing; progress endpoint/SSE; large-file tests and cleanup.

**Demonstrates:** streams, workers and large-data processing.

## P16 — Developer API Usage & Billing Platform

**Requirements:** API key creation, key rotation, quotas, rate limiting, usage metering, billing records and API analytics.

**Milestones:** API-key lifecycle; secure storage/rotation; usage collection; Redis rate limiting; billing aggregation and tenant reports.

**Demonstrates:** developer-platform engineering and metering.

## P17 — Notification & Activity Infrastructure

**Requirements:** in-app notifications, email notifications, event preferences, unread counts, delivery retries and user-specific channels.

**Milestones:** notification model; preference rules; queue delivery; unread/read endpoints; real-time updates; retries and observability.

**Demonstrates:** event-driven notification systems.

## P18 — Final Capstone: PostForge Backend Platform

**Goal:** build a production-style backend for an AI content and media platform.

**Core modules:**

- User identity and organization management
- Workspace and project permissions
- REST API platform and OpenAPI contract
- PostgreSQL relational data
- MongoDB document data only where it provides a genuine benefit
- Media uploads through Cloudinary
- AI-generation job orchestration
- Redis and background workers
- Email notifications
- Payment and usage tracking
- Webhooks and third-party integrations
- Audit logs and analytics
- Automated tests and CI/CD
- Docker deployment to Railway or Render
- Monitoring, backups, recovery and error handling

**Milestones:**

1. Write product requirements, architecture diagram and data ownership boundaries.
2. Define REST API contracts and database schemas.
3. Implement identity, tenancy and authorization.
4. Implement core product APIs and media workflows.
5. Add asynchronous AI/media jobs, retries and progress reporting.
6. Add payment, email, webhook and usage-metering integrations.
7. Add automated tests, security checks, logging and tracing.
8. Dockerize and deploy; configure backups, alerts and rollback.
9. Run failure drills and publish a technical case study with trade-offs and measurements.

**Demonstrates:** an integrated, independently designed backend rather than a copied tutorial project.

---

## Study Order, Checkpoints & Completion Criteria

### Recommended study order

1. Q1–Q20: tooling, project setup and TypeScript foundations.
2. Q21–Q65: Node.js core and runtime behavior.
3. Q66–Q95: HTTP and networking.
4. Q96–Q135: REST API design before implementing APIs.
5. Q136–Q180: Express implementation.
6. Q181–Q225: MongoDB and Mongoose.
7. Q226–Q285: SQL and PostgreSQL.
8. Q286–Q320: Drizzle, TypeScript and Zod integration.
9. Q321–Q365: authentication and security.
10. Q366–Q390: uploads, email and payments.
11. Q391–Q425: testing, logging and observability.
12. Q426–Q460: Redis, queues and real-time systems.
13. Q461–Q495: Docker, deployment and production architecture.
14. Complete projects progressively; reserve P18 for the end.

## Phase gates

| Phase | Gate: demonstrate before moving on |
| --- | --- |
| 1 | Set up a typed ESM project with validated configuration and reproducible scripts. |
| 2 | Explain and implement streams, events, async work and graceful process shutdown. |
| 3 | Inspect and diagnose HTTP requests, caching, CORS and timeouts. |
| 4 | Produce a coherent REST contract with pagination, errors, idempotency and OpenAPI. |
| 5 | Build a tested Express API with modular layers, validation and centralized errors. |
| 6 | Model MongoDB documents, select indexes, write aggregations and explain trade-offs. |
| 7 | Design relational schemas, write joins/CTEs/window functions and optimize with query plans. |
| 8 | Implement typed repository/service logic, safe migrations and Zod validation. |
| 9 | Pass authorization, session/token, tenant-isolation and common API security tests. |
| 10 | Safely upload media, send email and process test-mode payments/webhooks idempotently. |
| 11 | Maintain unit/integration tests, structured logs, traces, metrics and CI checks. |
| 12 | Process jobs reliably with retries, concurrency limits, deduplication and graceful shutdown. |
| 13 | Deploy, monitor, back up, restore, diagnose and document a production-style service. |

## How to get a question checked

When asking for review, send:

```text
Question: Q___
What I understood:
My approach:
My code:
Expected output / behavior:
Actual output / error:
What I tried:
Review mode: Hint only / Evaluate only / Full explanation
```

Ask for a strict review across:

1. Correctness — does it satisfy the requirement and edge cases?
2. Reasoning — is the approach valid and are assumptions clear?
3. Data integrity — can it create duplicate, lost or inconsistent data?
4. Security — can a user bypass validation or authorization?
5. Performance — queries, memory, I/O, concurrency and scaling.
6. Maintainability — naming, modularity, types, tests and readability.

Do not demand an arbitrary numeric grade for every task. A clear verdict, concrete bug list, risk explanation and retest cases are more useful.

## Completion criteria: what “backend mastery” should mean here

You should be able to independently:

- Design resource-oriented REST APIs and document them with OpenAPI.
- Implement secure Node.js/Express services with clear boundaries and reliable error handling.
- Choose MongoDB or PostgreSQL based on access patterns, consistency and relational needs.
- Design indexes and diagnose slow queries, including N+1 behavior.
- Protect authentication, authorization, tenant boundaries, files, payments and webhooks.
- Build tests that cover happy paths, edge cases, failure modes and security regressions.
- Use Redis and background jobs only when justified, with retries, idempotency and observability.
- Dockerize and deploy a service, monitor it, back it up and recover it.
- Explain architectural trade-offs and debug an unfamiliar production-style issue.

**The 495 questions are a structured practice set, not a guarantee or a deadline.** Add questions when an actual gap appears; merge or remove duplicates when practice reveals repetition. The goal is independent engineering ability, not completing a number quickly.

---

## Official Documentation & Reference Links

Use these as the source of truth. The package/version state can change; re-check compatibility and lifecycle pages when beginning the backend track.

## Runtime, language and framework

- [Node.js release schedule](https://nodejs.org/en/about/previous-releases)
- [Node.js API documentation](https://nodejs.org/api/)
- [Express 5 documentation](https://expressjs.com/en/)
- [Express 5 migration guide](https://expressjs.com/en/guide/migrating-5.html)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Zod documentation](https://zod.dev/)

## HTTP, REST and API security

- [MDN HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [MDN HTTP methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)
- [MDN CORS guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
- [OWASP API Security Project / Top 10](https://owasp.org/www-project-api-security/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)

## MongoDB

- [MongoDB Server manual](https://www.mongodb.com/docs/manual/)
- [MongoDB Node.js Driver](https://www.mongodb.com/docs/drivers/node/current/)
- [MongoDB Node.js driver compatibility](https://www.mongodb.com/docs/drivers/compatibility/)
- [Mongoose documentation](https://mongoosejs.com/docs/)
- [Mongoose version support](https://mongoosejs.com/docs/version-support.html)
- [Mongoose MongoDB compatibility table](https://mongoosejs.com/docs/compatibility.html)

## PostgreSQL and data access

- [PostgreSQL documentation](https://www.postgresql.org/docs/)
- [PostgreSQL release news](https://www.postgresql.org/about/news/)
- [node-postgres documentation](https://node-postgres.com/)
- [Drizzle ORM documentation](https://orm.drizzle.team/docs/overview)
- [Drizzle with PostgreSQL](https://orm.drizzle.team/docs/get-started-postgresql)
- [Prisma documentation](https://www.prisma.io/docs)

## Redis, queues and observability

- [Redis documentation](https://redis.io/docs/latest/)
- [BullMQ documentation](https://docs.bullmq.io/)
- [OpenTelemetry documentation](https://opentelemetry.io/docs/)
- [Pino documentation](https://getpino.io/)

## Integrations and deployment

- [Multer documentation](https://github.com/expressjs/multer)
- [Cloudinary Node.js documentation](https://cloudinary.com/documentation/node_integration)
- [Nodemailer documentation](https://nodemailer.com/)
- [Razorpay developer documentation](https://razorpay.com/docs/)
- [Docker documentation](https://docs.docker.com/)
- [Railway documentation](https://docs.railway.com/)
- [Render documentation](https://render.com/docs)

---

## Research notes (24 November 2026)

- Node.js publishes an official lifecycle/release schedule; production should use a currently supported LTS release. Verify individual package support instead of assuming every library supports the newest runtime.
- Express 5 supports modern async route-handler error forwarding, but middleware order, explicit validation, safe error responses and operational shutdown still need deliberate design.
- PostgreSQL 19 was announced on 19 November 2026. A managed provider may not offer it immediately; PostgreSQL 18 is a sensible fallback for practice where necessary.
- The Mongoose compatibility table should be checked before pairing a Mongoose release with a MongoDB server release. MongoDB 8.x is the conservative practice baseline described in this roadmap.
- Drizzle's PostgreSQL integration supports both `node-postgres` and `postgres.js`; this plan uses `node-postgres` as the default driver to keep the data-access layer explicit.
- OpenAPI 3.2.1 is the current specification snapshot referenced by this plan. Confirm tool support before adopting version-specific features.
- OWASP API Security Top 10 is a useful threat-model checklist, not a substitute for threat modelling, secure design, code review and security testing.

**Roadmap maintenance rule:** when starting the backend track, re-check every runtime, driver, ORM, database, payment, cloud-storage and deployment compatibility page. Update versions first; keep the learning outcomes stable.
