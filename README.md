# Hard 90 —  Engineer Bootcamp Roadmap

**Mission:** Become a product-based Full Stack Engineer (JS/TS, React, Node) and get hired — targeting Pune-based or remote companies — within 90 days.

**Starting point (Day 1 baseline):**
- Can build small frontend/full-stack projects, but not production-grade
- Zero DSA experience
- Weak backend depth (REST/Auth/DB not solid)

**Daily Rules (non-negotiable):**
- Code every day. Push ≥1 meaningful commit every day.
- Never skip DSA on weekdays.
- Build projects like production software, not tutorials.
- Understand before memorizing. Ask "why" before "how."
- Finish what you start. Consistency beats perfection.
- Apply to 5 Pune/remote companies every day.

---

## How to read this roadmap

Each week has a **DSA pattern**, a **project milestone**, and a **backend topic**. We go day-by-day in actual mentoring sessions — this is the map, not the lesson. Check off days as you complete them. Update the "Status" column in your own copy.

---

## Phase 1: Foundations (Weeks 1–3) — Days 1–15

**Goal:** Comfortable with basic patterns, ship Project 1 (Auth-based CRUD app), understand HTTP/REST/PostgreSQL cold.

### Week 1 — Arrays, Hashing, Two Pointers | Project 1 Kickoff

| Day | DSA Pattern | Project Milestone | Backend Topic |
|---|---|---|---|
| 1 | Two Pointers (intro) — pair sum, reverse array | Define Project 1 scope, repo setup, folder structure | HTTP fundamentals: request/response cycle, methods, status codes |
| 2 | Two Pointers — remove duplicates, container with most water | Project skeleton: Express server boots, basic routing | REST principles: resources, statelessness, idempotency |
| 3 | Sliding Window (intro) — max subarray sum, fixed window | DB schema design for Project 1 | PostgreSQL setup, basic SQL (SELECT/INSERT/JOIN) |
| 4 | Sliding Window — variable window, longest substring | Connect Express to PostgreSQL (raw `pg` driver first) | SQL constraints, indexes, normalization basics |
| 5 | Hashing — frequency maps, two-sum (unsorted) | CRUD routes: Create + Read endpoints working end-to-end | Request validation, error handling middleware |
| 6 (Sat) | Mock review of Week 1 problems, redo weakest one timed | Refactor Day 1-5 code, clean commit history | — |
| 7 (Sun) | Rest / light reading on pattern recognition | — | — |

### Week 2 — Recursion, Stacks/Queues | Auth + Prisma

| Day | DSA Pattern | Project Milestone | Backend Topic |
|---|---|---|---|
| 8 | Recursion fundamentals — base case/recursive case, factorial, Fibonacci | Update + Delete endpoints (full CRUD done) | Authentication concepts: sessions vs tokens |
| 9 | Recursion — subsets, permutations (intro to backtracking) | Migrate raw SQL → Prisma ORM | JWT deep dive: structure, signing, verification |
| 10 | Stacks — valid parentheses, balanced brackets | Implement signup/login with hashed passwords (bcrypt) | Password security: hashing, salting, why never store plaintext |
| 11 | Stacks — min stack, evaluate expression | Protect routes with JWT middleware | Authorization vs authentication, role-based access |
| 12 | Queues — implement queue via array/linked structure, circular queue | Refresh token flow implemented | Session management, token expiry/rotation strategy |
| 13 (Sat) | Mock interview: 3 mixed problems from Week 1-2, timed | Bug bash on auth flow, fix edge cases | — |
| 14 (Sun) | Rest / read an engineering blog on auth security | — | — |

### Week 3 — Linked Lists, Binary Search | Polish + Deploy Project 1

| Day | DSA Pattern | Project Milestone | Backend Topic |
|---|---|---|---|
| 15 | Linked Lists — traversal, reverse a linked list | Add input validation (zod/joi) across all endpoints | API security basics: rate limiting, helmet, CORS |
| 16 | Linked Lists — detect cycle, merge two sorted lists | Write integration tests for auth + CRUD routes | Intro to testing: unit vs integration, Jest/Supertest setup |
| 17 | Binary Search — classic search, search in rotated array | Dockerize the app (Dockerfile + docker-compose for DB) | Docker fundamentals: images, containers, volumes |
| 18 | Binary Search — search for range, sqrt(x) | Deploy to a free host (Render/Railway) + connect prod DB | Environment configs, secrets management |
| 19 | Pattern review: mixed Two Pointers/Sliding Window/Binary Search | Final polish: README, demo recording, error states | Logging basics (structured logs) |
| 20 (Sat) | Full mock interview (45 min, 2 problems) | **Project 1 ships** — live link + clean repo | — |
| 21 (Sun) | Rest / read "What makes a good README" + study a real product's API docs | — | — |

**End of Phase 1 checkpoint:** You should be able to explain Two Pointers, Sliding Window, basic Recursion, Stacks/Queues, Linked Lists, and Binary Search from first principles, solve a fresh medium problem in each within 20-25 min, and have one deployed, tested, documented full-stack app with real auth.

---

## Phase 2: Core Patterns (Weeks 4–6) — Days 22–42

**Goal:** Trees/Graphs/BFS-DFS fluency. Ship Project 2 (multi-user app with real-time feature). Redis, advanced Prisma, real testing discipline.

### Week 4 — Trees | Project 2 Kickoff

| Day | DSA Pattern | Project Milestone | Backend Topic |
|---|---|---|---|
| 22 | Binary Trees — traversals (inorder/preorder/postorder) | Define Project 2 scope (e.g. booking/marketplace/chat app) | System design intro: client-server, load balancing concept |
| 23 | Binary Trees — max depth, balanced tree check | Schema design for multi-user relationships (1:N, N:N) | Prisma relations, migrations workflow |
| 24 | BST — insert/search/validate BST | User roles & permissions modeling | Database indexing strategy, query optimization basics |
| 25 | Tree problems — lowest common ancestor, diameter | Core feature #1 built (e.g. listings/posts) | N+1 query problem and how to avoid it |
| 26 | Tree review — mixed problems, explain each out loud | Core feature #2 built | API pagination, filtering, sorting patterns |
| 27 (Sat) | Mock interview: tree problem under time pressure | Refactor + write tests for Week 4 features | — |
| 28 (Sun) | Rest / read a system design primer chapter | — | — |

### Week 5 — Graphs, BFS/DFS | Real-time Feature

| Day | DSA Pattern | Project Milestone | Backend Topic |
|---|---|---|---|
| 29 | Graphs — representation (adjacency list/matrix), BFS | Real-time feature design (e.g. notifications/chat) | WebSockets vs polling vs SSE — when to use what |
| 30 | Graphs — DFS, connected components | Implement WebSocket server (Socket.io) | Redis intro: caching, pub/sub basics |
| 31 | Graph problems — number of islands, flood fill | Wire real-time feature end-to-end | Redis for session storage / pub-sub for scaling sockets |
| 32 | Topological sort (intro) — course schedule problem | Add caching layer for expensive queries | Cache invalidation strategies, TTL design |
| 33 | Graph review — mixed BFS/DFS problems | Edge case handling for real-time feature (disconnects, reconnects) | Idempotency keys, handling duplicate requests |
| 34 (Sat) | Mock interview: graph problem | Bug bash + refactor | — |
| 35 (Sun) | Rest / watch a conference talk on real-time systems | — | — |

### Week 6 — Heaps (intro) | Testing + Deploy Project 2

| Day | DSA Pattern | Project Milestone | Backend Topic |
|---|---|---|---|
| 36 | Heaps — min/max heap concept, kth largest element | Write comprehensive test suite (unit + integration) | Testing pyramid, mocking external services |
| 37 | Heap problems — top K frequent elements | CI pipeline setup (GitHub Actions) | CI/CD fundamentals: build → test → deploy |
| 38 | Mixed pattern day — pick 3 random patterns from W1-6 | Dockerize + docker-compose for full stack (app + DB + Redis) | Container orchestration basics |
| 39 | Mixed pattern day | Deploy Project 2 to production | Monitoring basics: health checks, error tracking (Sentry-style) |
| 40 | Full pattern review — explain all 9 patterns learned so far, no notes | Final polish: README, architecture diagram, demo video | API documentation (Swagger/OpenAPI intro) |
| 41 (Sat) | 2x mock interviews back to back | **Project 2 ships** | — |
| 42 (Sun) | Rest / resume deep review against Project 1 + 2 | — | — |

**End of Phase 2 checkpoint:** Two production-grade, deployed, tested projects live. You can reason about real-time systems, caching, and basic system design out loud. Recruiter outreach should be ramping up hard from this point.

---

## Phase 3: Advanced + System Design (Weeks 7–9) — Days 43–63

**Goal:** DP fundamentals, backtracking, advanced graphs. Ship Project 3 (scalable app with queues/webhook-like integration). System design fluency for interviews.

### Week 7 — Dynamic Programming Part 1 | Project 3 Kickoff

| Day | DSA Pattern | Project Milestone | Backend Topic |
|---|---|---|---|
| 43 | DP intro — what makes a problem "DP", memoization vs tabulation, Fibonacci revisited | Define Project 3 scope (e.g. payments-like flow, job queue system) | System design: scaling reads vs writes |
| 44 | DP — climbing stairs, house robber (1D DP) | Architecture diagram before coding (practice "why before how") | Message queues concept (BullMQ/RabbitMQ intro) |
| 45 | DP — coin change, min path sum | Set up background job processing | Webhook design: signatures, retries, idempotency |
| 46 | DP — longest common subsequence (2D DP intro) | Build core feature with async job (e.g. email/notification queue) | Eventual consistency, async processing tradeoffs |
| 47 | DP review — explain memoization tradeoffs | Error handling + retry logic for async jobs | Dead letter queues, failure handling patterns |
| 48 (Sat) | Mock interview: DP problem (expect to struggle — that's normal) | Refactor | — |
| 49 (Sun) | Rest / read a DP-focused engineering blog post | — | — |

### Week 8 — DP Part 2, Backtracking | Security + Performance

| Day | DSA Pattern | Project Milestone | Backend Topic |
|---|---|---|---|
| 50 | DP — knapsack pattern | Add a "payment-like" integration (use a sandbox API, e.g. Stripe test mode) | Security: OWASP Top 10 overview |
| 51 | Backtracking — subsets/permutations revisited with pruning | Webhook receiver endpoint + signature verification | SQL injection, XSS, CSRF — concrete prevention |
| 52 | Backtracking — N-Queens, Sudoku-style problems | Rate limiting on public endpoints | API performance: caching headers, compression |
| 53 | DP + Backtracking mixed review | Load testing basics (Artillery/k6 intro) | Performance profiling: finding bottlenecks |
| 54 | Pattern speed round — solve 5 easy problems across all patterns, timed | Final feature polish | Database query performance tuning |
| 55 (Sat) | Mock interview: backtracking problem | Bug bash + security review pass | — |
| 56 (Sun) | Rest / read OWASP top 10 in full | — | — |

### Week 9 — Tries, Advanced Graphs | Deploy Project 3 + System Design Practice

| Day | DSA Pattern | Project Milestone | Backend Topic |
|---|---|---|---|
| 57 | Tries — implement trie, word search | CI/CD hardening for Project 3 | System design: designing a URL shortener (practice problem) |
| 58 | Union-Find — connected components via union-find | Deploy Project 3 to production | System design: designing a rate limiter |
| 59 | Advanced graph — Dijkstra's (conceptual + implementation) | Write architecture doc for Project 3 (README-level system design write-up) | System design: designing a notification system |
| 60 | Mixed review — pick weakest 3 patterns, redo problems | Cross-project consistency pass (shared coding standards across all 3 repos) | System design: caching strategies at scale |
| 61 | Full pattern self-test — no hints, timed, all 12 patterns | **Project 3 ships** | System design mock: whiteboard a system end-to-end |
| 62 (Sat) | 2x mock interviews (1 DSA + 1 system design) | GitHub profile cleanup: pin best 3 repos, polish all READMEs | — |
| 63 (Sun) | Rest / mid-program reflection — what's working, what's not | — | — |

**End of Phase 3 checkpoint:** Three deployed, production-quality projects covering CRUD+Auth, real-time, and async/queue-based systems. You can solve fresh medium problems across ~12 patterns. You can whiteboard a basic system design problem.

---

## Phase 4: Interview Sprint (Weeks 10–12) — Days 64–90

**Goal:** Heavy mock interviews, portfolio polish, aggressive job applications, salary negotiation prep, weakness remediation.

### Week 10 — Mixed DSA Mastery | Portfolio Polish

| Day | Focus |
|---|---|
| 64 | Timed mixed-pattern set (3 problems, 60 min) + review wrong/slow answers |
| 65 | Revisit weakest pattern from self-assessment (likely DP or Graphs) |
| 66 | Mixed set #2 + Project 1 final polish (case study write-up) |
| 67 | Mixed set #3 + Project 2 final polish (case study write-up) |
| 68 | Mixed set #4 + Project 3 final polish (case study write-up) |
| 69 (Sat) | Full mock interview loop simulation (DSA + system design + behavioral) |
| 70 (Sun) | Rest / record a 2-min "tell me about yourself" + walk through one project, refine |

### Week 11 — Heavy Mock Interviews | Aggressive Outreach

| Day | Focus |
|---|---|
| 71 | Mock DSA interview #1 (with feedback) + 5 applications |
| 72 | Mock DSA interview #2 + behavioral question prep (STAR method) |
| 73 | Mock system design interview #1 + 5 applications |
| 74 | Mixed problem set + LinkedIn content post (share a project learning) |
| 75 | Mock DSA interview #3 + 5 applications |
| 76 (Sat) | Mock system design interview #2 + resume A/B test (two versions, track response rate) |
| 77 (Sun) | Rest / review all blockers logged across 11 weeks, identify patterns |

### Week 12 — Final Push | Negotiation Prep + Continued Applications

| Day | Focus |
|---|---|
| 78 | Mixed DSA review + 5 applications + follow up on Week 9-10 applications |
| 79 | Mock interview (full loop) + recruiter outreach (5 new contacts) |
| 80 | Weakest-area deep dive (whatever mocks revealed) + 5 applications |
| 81 | System design mock #3 + behavioral story bank finalized (5-6 stories ready) |
| 82 | Mixed DSA + salary negotiation research (market rates for your target roles) |
| 83 (Sat) | Full mock loop #2 + GitHub/LinkedIn/resume final audit |
| 84 (Sun) | Rest / plan final week priorities based on active interview pipeline |
| 85 | Mixed DSA + continued applications + interview prep for any live pipelines |
| 86 | Mock interview + applications |
| 87 | Mixed DSA + applications |
| 88 | Mock interview + applications |
| 89 (Sat) | Reflection: 90-day retrospective — what you'd do differently, document it publicly (blog post/LinkedIn) |
| 90 (Sun) | Rest. Plan next 30 days if still job-searching (this is normal — keep going) |

---

## Pattern Coverage Summary (for quick reference)

By Day 90 you will have covered: Two Pointers, Sliding Window, Hashing, Recursion, Stacks, Queues, Linked Lists, Binary Search, Trees/BST, Graphs (BFS/DFS), Heaps, Dynamic Programming, Backtracking, Tries, Union-Find, and basic Dijkstra's — roughly 90%+ of what shows up in product company interviews at SDE-1/2 level.

## Project Portfolio Summary

1. **Project 1** — Auth-based CRUD app (Express + PostgreSQL + Prisma, JWT auth, tested, Dockerized, deployed)
2. **Project 2** — Multi-user app with real-time feature (WebSockets, Redis, caching, CI/CD)
3. **Project 3** — Async/queue-based system with webhook-like integration (job queues, security hardening, system design write-up)

## Notes

- This roadmap is a living document — we will adjust pacing based on how Day 1-15 actually goes. If a pattern needs more time, we take it; the dates are a guide, not a cage.
- "Project Milestone" entries assume ~2.5 hrs/day focused work — some days will run over, that's normal in real engineering too.
- Saturday mock interviews start light (Week 1) and increase in intensity/frequency through Week 12.