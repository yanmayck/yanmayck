<a id="top"></a>

<div align="center">

<img width="100%" src="./assets/profile-header.gif" alt="Yan Mayck — Backend &amp; Applied AI" />

**Software Developer · Backend · Applied AI**

[![Português](https://img.shields.io/badge/Ler_em-Português-38BDF8?style=for-the-badge)](./README.md)
[![ELLOAI](https://img.shields.io/badge/Explore-ELLOAI-A78BFA?style=for-the-badge)](https://elloai.com.br)
[![CEPI Conecta](https://img.shields.io/badge/Google_Play-CEPI_Conecta-34D399?style=for-the-badge&logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=com.cepiconecta.app)

</div>

<div align="center">
<p><a href="#projects">🚀 Products</a> &nbsp; / &nbsp; <a href="#toolbox">🧩 Technologies</a> &nbsp; / &nbsp; <a href="#code">⌨️ Public code</a></p>
</div>

[**My portfolio ↗**](https://yanmayck.github.io/yanmayck/)

I'm Yan, from Goiás, Brazil. Python is my main language, and I like backend development and working with AI agents. I'm in my final year of high school and plan to study Computer Science.

I built ELLOAI and CEPI Conecta, including deployment and maintenance. **Open to software development opportunities.**

<img width="100%" src="./assets/divider.svg" alt="" />

<a id="projects"></a>

## My projects

<div align="center">
<p>These are the projects I spend the most time on.</p>
</div>

<table>
<tr>
<td valign="top" width="50%" align="center">
<p><sub>● IN PRODUCTION &nbsp; / &nbsp; AI + WHATSAPP</sub></p>
<p><a href="https://elloai.com.br"><img src="./assets/elloai-logo.svg" width="180" height="180" alt="ELLOAI" /></a></p>
<h3>ELLOAI</h3>
<p><img width="100%" src="./assets/elloai-flow.gif" alt="WhatsApp, AI, CRM and human handoff" /></p>
<p><strong>An AI customer service assistant for WhatsApp.</strong></p>
<p>An AI assistant, CRM and business automations for WhatsApp. Learning Mode turns previous conversations into knowledge and service configuration.</p>
<p><sub>I built everything, from the backend to the logo. It is the project I'm most proud of.</sub></p>
<p><code>Next.js</code> <code>Python</code> <code>Gemini</code><br/><code>PostgreSQL</code> <code>Redis</code> <code>Inngest</code></p>
<p><a href="https://elloai.com.br"><img src="https://img.shields.io/badge/EXPLORE_ELLOAI-FBBA16?style=for-the-badge&amp;logoColor=0D1117" alt="Explore the product ↗" /></a></p>
</td>
<td valign="top" width="50%" align="center">
<p><sub>● GOOGLE PLAY &nbsp; / &nbsp; MOBILE + EDUCATION</sub></p>
<p><a href="https://play.google.com/store/apps/details?id=com.cepiconecta.app"><img src="./assets/cepi-conecta-astronautas.jpg" width="180" height="180" alt="Astronauts beneath the flag of Goiás" /></a></p>
<h3>CEPI Conecta</h3>
<p><img width="100%" src="./assets/cepi-flow.gif" alt="App, SQLite, synchronization and cloud" /></p>
<p><strong>The app I built for my school.</strong></p>
<p>Announcements, classes, calendars and family communication in an app I built for my school. Native offline support and a desktop administration panel.</p>
<p><sub>Published on Google Play. Full school adoption planned for 2027.</sub></p>
<p><code>Flutter</code> <code>Dart</code> <code>SQLite</code><br/><code>Supabase</code> <code>PostgreSQL</code></p>
<p><a href="https://play.google.com/store/apps/details?id=com.cepiconecta.app"><img src="https://img.shields.io/badge/GOOGLE_PLAY-34D399?style=for-the-badge&amp;logoColor=0D1117" alt="View on Google Play ↗" /></a></p>
</td>
</tr>
<tr>
<td valign="top" width="50%" align="center">
<h3>Vexim</h3>
<p><img width="100%" src="./assets/vexim-flow.gif" alt="Vexim source compiling to SystemVerilog through Rust" /></p>
<p><strong>The language I built to describe hardware.</strong></p>
<p>Vexim uses explicit types, and its Rust compiler generates synthesizable SystemVerilog.</p>
<p><code>Rust</code> <code>SystemVerilog</code> <code>Yosys</code></p>
<p><a href="https://github.com/yanmayck/vexim">Explore code ↗</a></p>
</td>
<td valign="top" width="50%" align="center">
<h3>RTL Forge</h3>
<p><img width="100%" src="./assets/rtl-forge-flow.gif" alt="A cursor moving through clk, valid and ready in an illustrative simulation" /></p>
<p><strong>Simulation, synthesis and formal verification for digital circuits.</strong></p>
<p>An AI agent uses simulation and synthesis diagnostics to revise RTL code.</p>
<p><code>Python</code> <code>Docker</code> <code>Verilator</code> <code>SymbiYosys</code></p>
<p><sub>Closed source</sub></p>
</td>
</tr>
<tr>
<td valign="top" colspan="2" align="center">
<h3>Sistema Fiscal</h3>
<p><img width="480" src="./assets/sistema-fiscal-flow.gif" alt="NF-e XML and DANFE PDF generation from the API" /></p>
<p><strong>A fiscal ERP for multiple companies.</strong></p>
<p>A FastAPI backend with business records, simulated Brazilian electronic invoicing (NF-e), and DANFE PDF generation.</p>
<p><code>Python</code> <code>FastAPI</code> <code>SQLAlchemy</code> <code>SQLite</code></p>
<p><sub>Closed source</sub></p>
</td>
</tr>
</table>

<details>
<summary><strong>ELLOAI · Technical details</strong></summary>

- **AI that takes action:** retrieves knowledge, collects information, records sales and moves opportunities, with human approval and handoff paths.
- **Hybrid search:** combines embeddings with fuzzy name matching using PostgreSQL, pgvector and `pg_trgm`.
- **Durable processing:** orchestrates TypeScript and Python tasks through Inngest, with recovery after failures and concurrency control.
- **Operations:** atomic credit deductions, AI traces, Sentry and automated TypeScript and Python tests.

</details>

<details>
<summary><strong>CEPI Conecta · Technical details</strong></summary>

- **School routines:** feed, announcements, classes, calendar, timetables and notifications.
- **Families and administration:** guardian–student links, absence documentation and an administration panel adapted for desktop use.
- **Offline support in the native app:** SQLite caching and a persistent queue that retries operations when connectivity returns.
- **Delivery:** logic and widget tests, automated Android and web builds, and pipelines for database migrations and server functions.

</details>

<img width="100%" src="./assets/divider.svg" alt="" />

<a id="toolbox"></a>

## What I use

<img width="100%" src="./assets/stack-motion.gif" alt="Python · Next.js · Agno · PostgreSQL · Docker · Cloud" />

<div align="center">

<p><sub><strong>BACKEND & AUTOMATION</strong></sub></p>

<img src="./assets/stack/python-1aad31606e82.svg" width="160" height="36" alt="Python" />
<img src="./assets/stack/fastapi-003e2160295e.svg" width="160" height="36" alt="FastAPI" />
<img src="./assets/stack/nextdotjs-c41aee5c8d12.svg" width="160" height="36" alt="Next.js" />
<img src="./assets/stack/selenium-c444f7eaa62e.svg" width="160" height="36" alt="Selenium" />

<p><sub><strong>AI & DATA</strong></sub></p>

<p>
<img src="./assets/stack/agno-4d6f567b9f0d.svg" width="160" height="36" alt="Agno" />
<img src="./assets/stack/gemini-5c6a226cc635.svg" width="160" height="36" alt="Gemini" />
<img src="./assets/stack/openai-9fce97eea367.svg" width="160" height="36" alt="OpenAI" />
<img src="./assets/stack/inngest-3fc177f21e8d.svg" width="160" height="36" alt="Inngest" />
</p>
<p>
<img src="./assets/stack/langchain-a60c5f448969.svg" width="160" height="36" alt="LangChain" />
<img src="./assets/stack/langgraph-dbf27c11d846.svg" width="160" height="36" alt="LangGraph" />
<img src="./assets/stack/crewai-20f5a8f62907.svg" width="160" height="36" alt="CrewAI" />
<img src="./assets/stack/pgvector-ef83f43dd2c4.svg" width="160" height="36" alt="pgvector" />
</p>

<p><sub>KNOWLEDGE &amp; AGENT WORKFLOWS</sub></p>
<p><code>Embeddings</code> · <code>RAG</code> · <code>Hybrid search</code> · <code>pg_trgm</code><br/><code>Tool calling</code> · <code>Conversation memory</code> · <code>Inngest</code></p>

<img src="./assets/stack/postgresql-cfee76d75f1c.svg" width="160" height="36" alt="PostgreSQL" />
<img src="./assets/stack/redis-919dc7178bab.svg" width="160" height="36" alt="Redis" />

<p><sub><strong>INFRA & DELIVERY</strong></sub></p>

<img src="./assets/stack/docker-f3a8232ca25d.svg" width="160" height="36" alt="Docker" />
<img src="./assets/stack/linux-2d11fcb913ad.svg" width="160" height="36" alt="Linux" />
<img src="./assets/stack/googlecloud-1baedde167b6.svg" width="160" height="36" alt="Google Cloud" />
<img src="./assets/stack/githubactions-ef8d667f2eb5.svg" width="160" height="36" alt="GitHub Actions" />

<p><sub>Also in my toolbox: TypeScript · React · Tailwind · shadcn/ui · Flutter / Provider<br/>Currently learning: C++</sub></p>

</div>

### More about the stack

<details>
<summary><strong>🐍 Backend & automation</strong> · Python APIs, web backends and task automation.</summary>

**Python:** FastAPI, FastAPI Users, Pydantic and SQLAlchemy; previous experience with Django and Flask.

**Next.js:** Route Handlers, Server Actions, authentication and webhooks.

**Automation:** Selenium and PyAutoGUI.

**In practice:** ELLOAI started with FastAPI before I moved its main application to Next.js.

</details>

<details>
<summary><strong>🧠 AI & agents</strong> · Agents, memory and tools.</summary>

**Frameworks:** Agno, LangChain, LangGraph, CrewAI and the OpenAI SDK.

**In practice:** Agno workflows, routing between specialized agents and PostgreSQL-backed memory in an earlier ELLOAI version.

**Current architecture:** Google GenAI SDK, hybrid RAG and durable Inngest orchestration.

**Knowledge:** embeddings and pgvector for semantic search, combined with `pg_trgm` for names and typos. Chunked indexing and history retrieval for conversation memory.

**Execution:** tool calling, agent routing, human handoff and durable Inngest steps.

</details>

<details>
<summary><strong>📱 Web & mobile</strong> · React and Flutter.</summary>

**Web:** React, Next.js, Tailwind CSS and shadcn/ui.

**Mobile:** Flutter, Dart and Provider.

**In practice:** CEPI Conecta combines native SQLite caching and a retry queue with a desktop administration panel.

My main focus is backend and AI; frontend and mobile experience comes from building these products.

</details>

<details>
<summary><strong>🐳 Infrastructure & delivery</strong> · Docker, Linux and deployment.</summary>

**Infrastructure:** Linux, Docker Compose and Nginx as a reverse proxy.

**Cloud:** Cloud Run, Compute Engine and Cloud Storage.

**Delivery:** GitHub Actions pipelines that build and deploy applications.

**Workflow:** Git, Bash, pnpm, uv, Nx, Postman and AI-assisted development.

</details>

<img width="100%" src="./assets/divider.svg" alt="" />

<a id="code"></a>

## Other repositories

<table>
<tr>
<td width="50%" valign="top">
<h3>🐾 Furry Friends</h3>
<p>Pet grooming management: clients, pets and appointments.</p>
<p><sub>React · NestJS · Prisma · PostgreSQL</sub></p>
<a href="https://github.com/yanmayck/aplicacacao-banho-tosa-fullstak">Explore code ↗</a>
</td>
<td width="50%" valign="top">
<h3>🎓 Meta Educação</h3>
<p>An educational platform for students and administrators.</p>
<p><sub>React · Node.js · TypeScript · PostgreSQL</sub></p>
<a href="https://github.com/yanmayck/meta-ensino-digital">Explore code ↗</a>
</td>
</tr>
</table>

ELLOAI and CEPI Conecta have private source code. The repositories above are available to explore.

<img width="100%" src="./assets/divider.svg" alt="" />

<div align="center">

<img width="100%" src="./assets/footer-en.gif" alt="Yan Mayck · Backend and AI" />

[Explore my repositories ↗](https://github.com/yanmayck?tab=repositories)

</div>

<div align="center">

[Back to top ↑](#top)

</div>
