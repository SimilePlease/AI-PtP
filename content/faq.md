# Orbit FAQ — single source of truth for the chat assistant

This file feeds both halves of the chat system (`js/agent.js`):

1. **LLM path** — `FACT_BLOCKS`/`CORE_PROMPT` in `js/agent.js` quote or paraphrase these answers as "site facts", so the model answers from the same source.
2. **Deterministic path** (lite mode / no WebGPU) — the `ANSWERS` array in `js/agent.js` holds near-verbatim versions keyed by trigger words.

**Rules baked into every answer** (enforced by tests in `tests/`):
- No invented clients, results, prices, dates, or guarantees.
- No numbers except what's on the site (22+ years, five platforms, four geographies, 70 people scaled).
- British English.
- If an answer needs the visitor's context, answer generally, then point to **Book a meeting** / parag@kudtarkar.life.
- Orbit never claims to have booked, sent, or confirmed anything.

When you edit an answer here, mirror the change in `js/agent.js` (both `ANSWERS` and, where relevant, `FACT_BLOCKS`) and run `node tests/agent.test.js` + `node tests/prompts.stress.test.js`.

---

## Frequently Asked Questions

**Q1: What does an AI consultancy do?**
A: An AI consultancy helps organisations identify valuable AI opportunities, build the capability to deliver them, and put solutions into controlled production use.

**Q2: Do we need an AI strategy before starting projects?**
A: Yes. A clear strategy connects AI investment to business priorities, defines the operating model, and prevents disconnected pilots from consuming budget without creating value.

**Q3: Can you help us decide where AI will add value?**
A: Yes. The work starts with business goals, workflows, data readiness, cost pressures, risks and customer needs to identify and prioritise viable opportunities.

**Q4: Do all business problems require AI?**
A: No. Some problems are better addressed through process improvement, workflow redesign, data quality work or standard software. The right intervention matters more than applying AI everywhere.

**Q5: What is an AI Centre of Excellence?**
A: An AI Centre of Excellence is an enterprise capability that connects strategy, use-case prioritisation, people, data, platforms, governance and delivery so AI can move reliably into production.

**Q6: Do we need a centralised AI team?**
A: Not necessarily. Many organisations benefit from a federated model: shared specialist expertise and governance, combined with business-unit ownership of priorities, adoption and outcomes.

**Q7: Can you help establish an AI Centre of Excellence from scratch?**
A: Yes. This can include the mandate, sponsorship model, operating structure, roles, intake process, governance, skills framework, platform foundations and delivery roadmap.

**Q8: How do you prioritise AI use cases?**
A: Opportunities are assessed against business value, feasibility, data readiness, integration needs, regulatory exposure, delivery complexity, total cost of ownership and adoption potential.

**Q9: What is the difference between a pilot and production AI?**
A: A pilot tests whether an idea has potential. Production AI requires secure integration, defined ownership, monitoring, evaluation, governance, support processes and evidence of value over time.

**Q10: Can you help move existing pilots into production?**
A: Yes. The focus is on identifying what is missing: data and architecture foundations, security, model evaluation, workflow integration, governance, operating ownership or a sustainable funding model.

**Q11: How do you measure value from AI?**
A: Measures are defined before delivery and may include revenue, cost-to-serve, productivity, quality, speed, risk reduction, customer experience, clinical outcomes or employee adoption.

**Q12: What is responsible AI in practice?**
A: Responsible AI means putting governance, security, privacy, human oversight, evaluation, auditability and monitoring into the delivery lifecycle rather than treating them as a final compliance exercise.

**Q13: Can AI be used in regulated industries?**
A: Yes, provided the use case, data, controls, accountability and deployment model are appropriate for the regulatory environment and risk profile.

**Q14: Which governance frameworks are relevant?**
A: The appropriate framework depends on the organisation and jurisdiction. Relevant areas may include NIST AI RMF, ISO 42001, the EU AI Act, GDPR, PDPA, HIPAA, FDA SaMD and financial-services guidance such as MAS TRM and FEAT.

**Q15: How do you address data privacy and security?**
A: The approach covers data classification, access controls, model and prompt handling, secure integration, privacy-by-design, supplier due diligence, threat assessment and monitoring after release.

**Q16: What is agentic AI, and where is it useful?**
A: Agentic AI uses software agents to plan, retrieve information, use approved tools and complete multi-step tasks with defined controls. It can be valuable in knowledge-heavy, workflow-driven environments when accountability and oversight are designed in from the outset.

**Q17: Can you help with sovereign AI?**
A: Yes. Sovereign AI considerations include where data, models and workloads are hosted; who controls them; applicable jurisdictions; security requirements; and the level of independence required from external providers.

**Q18: Do we need to build our own AI platform?**
A: Usually not from the outset. The right decision depends on strategic needs, data sensitivity, integration requirements, capability maturity, commercial constraints and the platforms already in place.

**Q19: Can you work with our existing technology partners?**
A: Yes. Effective transformation often requires alignment across internal teams, specialist vendors, cloud providers, systems integrators and strategic partners.

**Q20: What industries do you work across?**
A: Experience includes healthcare and MedTech, financial services, telecommunications, maritime and shipping, as well as growth businesses evaluating practical AI and automation opportunities.

**Q21: Can you support clinical AI and medical-device innovation?**
A: Yes. Relevant work includes clinical AI, remote monitoring, computer vision, wearable and IoT solutions, regulated delivery and integration with clinical workflows.

**Q22: Can you support financial-services AI programmes?**
A: Yes. This includes AI strategy, operating-model design, AI portfolio planning, governance, knowledge and document intelligence, advisor support and controlled deployment in regulated environments.

**Q23: Can smaller businesses engage your practice?**
A: Yes. Smaller organisations can begin with a focused AI readiness review, workflow assessment or a well-scoped opportunity that establishes value before larger investment.

**Q24: What does a typical engagement look like?**
A: Engagements may range from an executive strategy workshop or AI readiness assessment to CoE design, portfolio prioritisation, governance design, product innovation or delivery leadership.

**Q25: How long does an AI strategy engagement take?**
A: The duration depends on organisational scale, stakeholder availability, existing capability and the number of opportunities under review. A focused assessment can begin quickly; enterprise operating-model work requires deeper engagement.

**Q26: Do you provide implementation support?**
A: Yes. Support can extend from strategy and architecture through to prototype design, supplier alignment, programme leadership, production delivery and outcome measurement.

**Q27: Do you replace internal teams?**
A: No. The aim is to strengthen internal capability, establish clear ownership and help teams make better decisions, deliver effectively and sustain outcomes after the engagement.

**Q28: Can you work across regions and time zones?**
A: Yes. Engagements run across APAC, Europe and North America, remotely and on site where it adds value.

**Q29: How do we begin?**
A: Start with a short discussion about your priorities, current capability, constraints and desired outcomes. From there, the right first engagement can be defined.

**Q30: What should we prepare before an initial conversation?**
A: A clear problem statement is useful, but not required. It helps to know the strategic objective, major workflow or customer challenge, relevant stakeholders, available data, constraints and decision timeline.

**Q31: Can you help get our data ready for AI?**
A: Yes. That means the pipeline end to end — source systems, ingestion, processing (bronze to gold), storage, semantic layer, and on to BI and AI consumption — with governance (access, lineage, cataloguing, certification) and operations (monitoring, incidents, cost, DR) applied across every layer. Tools change — Fabric, Databricks, Snowflake, AWS — the layers stay the same.

**Q32: Can we run open LLMs in-house instead of external APIs?**
A: Yes. That is in-house inference and training: GPU server selection and sizing, open LLM model selection, and serving open-weight models on your own infrastructure — vLLM, TensorRT-LLM or llm-d with KV caching, continuous batching and tensor and pipeline parallelism — plus fine-tuning, LoRA/QLoRA and continued pre-training when a general model is not enough. A private alternative to external APIs such as OpenAI or Claude, with evaluation, operations and cost modelling.

**Q33: Can you help us buy and size GPU hardware?**
A: Yes. That covers the hosting spectrum — external APIs, cloud-managed endpoints or purchased GPU hardware in your own tenancy — plus accelerator class, interconnect, memory and node count sized from measured workload rather than vendor claims. The same assessment weighs total cost of ownership, utilisation and cost-per-token against per-token API pricing over time.

**Q34: How do you serve models with low latency and controlled cost?**
A: With a serving stack rather than a single server: vLLM, TensorRT-LLM or llm-d as the inference engine, LeaderWorkerSet for multi-node deployments, and distributed GPU inference with prefill and decode separated, KV caching, continuous batching, and tensor and pipeline parallelism. Those are the levers that decide latency, throughput and cost-per-token, and they are tuned against measured targets.

**Q35: Can you fine-tune or train a model on our own data?**
A: Yes. The method is chosen to fit the target: prompting and retrieval first, then LoRA or QLoRA, full fine-tuning, continued pre-training or distillation — the cheapest method that meets the requirement. Training runs are treated as operations, with data curation, cluster scheduling, checkpointing, evaluation against the base model, a versioned registry and a defined retrain trigger.

**Q36: Do we need AI gateways and model orchestration?**
A: Usually, once more than one model or team is involved. An AI gateway handles routing, quotas, keys and policy; orchestration manages endpoints and versions; and reusable AI services let teams consume a capability instead of rebuilding a stack. It is the platform layer that keeps a portfolio coherent as it grows.

## Practice specifics (identity, contact, booking)

**Q: What services does Orbit offer?**
A: Orbit is an AI strategy and delivery practice. That covers finding the right AI use cases, designing and leading AI Centres of Excellence, planning AI portfolios across industries, product innovation, and taking systems to production — engineered and responsibly deployed.

**Q: Who is behind Orbit?**
A: The practice is led by Parag Kudtarkar, a senior technology and transformation executive with more than 22 years of experience. The About section has the full background and a photo carousel.

**Q: What experience does Parag have?**
A: More than 22 years translating business strategy into enterprise-scale digital, technology, data, cloud and AI transformation programmes across healthcare, telecommunications and regulated sectors throughout APAC. He led a multimillion-dollar enterprise transformation across four geographies through a multi-partner delivery model and delivered five production platforms.

**Q: What makes Orbit different from bigger consultancies?**
A: You work directly with the person who has done the work — built an AI CoE from greenfield, scaled an AI engineering organisation across four geographies, and taken five clinical AI platforms to regulatory-approved production. No partner hands it to a junior team afterwards.

**Q: Do you sell AI tools or software licences?**
A: No. The practice is advisory and delivery leadership — helping you choose, build, and govern the right systems. It never resells tools or takes commissions on software.

## More practice specifics

**Q: Which industries do you work with?**
A: Healthcare & MedTech, financial services & wealth management, telecommunications, maritime & shipping, and growth businesses/SMEs. The same practical treatment, scaled to fit.

**Q: Do you work with small businesses?**
A: Yes — SMEs get the same evidence-led approach, scaled to fit. The section "AI opportunities for growth businesses" covers realistic first steps.

**Q: Do you work outside Singapore?**
A: Yes. Delivery experience spans APAC, Europe and North America; engagements run remotely and on site where required, across time zones.

## Working together

**Q: How do we start working together?**
A: Book a 1-hour strategic discussion from the Contact section, or use the contact form (or email parag@kudtarkar.life). The first conversation is confidential and there's no obligation.

**Q: What happens in the first conversation?**
A: A 1-hour discussion of your goals, context and timelines — enough to see whether AI is the right lever and what a sensible first step would look like. No sales script, no obligation.

**Q: How long does an engagement last?**
A: It depends on the shape of the work. A strategy review can be a few weeks; a CoE build or a production programme runs longer. You'll get a scoped, specific answer after the first conversation.

**Q: How much does it cost?**
A: It depends on the shape of the work, so no number is quoted in chat. Book a meeting or email parag@kudtarkar.life and you'll get a scoped, specific answer.

**Q: Do you sign NDAs?**
A: Yes. Initial discussions are confidential by default, and NDAs are welcome before you share anything sensitive.

**Q: Do you work remotely or on site?**
A: Both. Engagements run across regions and time zones — remotely, and on site where it matters.

**Q: Can you build the AI solution, or only advise?**
A: Both modes exist. The practice can advise and design, or lead delivery hands-on — strategy, governance, vendor selection, and production build oversight. The right mode depends on your team and context.

**Q: Is Parag available for speaking or advisory roles?**
A: Yes — speaking, advisory and board-level AI guidance are options. You can use the Calendly to book his time.

## Capability

**Q: What is an AI Centre of Excellence?**
A: A central capability that lets AI actually ship: operating model, talent, platforms, governance, and MLOps/LLMOps. The featured section of this site covers how it's designed and led.

**Q: What is your delivery approach?**
A: Five steps: Discover, Prioritise, Organise, Design and build, Measure and improve. Evidence-led, no theatre.

**Q: What is responsible AI?**
A: Responsible AI rests on three pillars — security (protecting models, data and inputs), governance (ownership, policies, oversight, audit trails), and ethics (fairness, transparency, privacy by design). Governance here is designed for Board assurance, regulatory scrutiny and production accountability.

**Q: Which AI regulations and frameworks do you know?**
A: Framework familiarity includes NIST AI RMF, ISO 42001, the EU AI Act, GDPR, MAS TRM, MAS FEAT, FDA SaMD, HSA, HIPAA and PDPA — familiarity, not certifications.

**Q: Do you offer AI training for teams?**
A: AI literacy and team enablement are part of the CoE work — roles, skills frameworks and literacy programmes. For a focused team workshop, raise it in the first conversation.

## Technical

**Q: What is agentic AI?**
A: AI systems that plan and take multi-step actions toward a goal — calling tools, checking results, adapting — instead of answering one prompt at a time. Done well, it automates real workflows; the craft is choosing the right workflows and governing them.

**Q: Is my data safe when I contact you?**
A: Enquiries go to Parag directly and are used only to respond to you. No selling of data, no marketing lists. Details in the site's privacy approach; NDAs welcome before anything sensitive is shared.

**Q: Can Orbit book a meeting for me?**
A: Orbit can't hold or confirm slots itself — but the "Book a meeting" button opens the real calendar, and the guided flow in chat pre-fills your details so booking takes seconds.

**Q: Do you offer ongoing AI management — a retainer?**
A: Yes — for a fixed monthly fee, Parag can run your AI portfolio end to end: governance, security guardrails, vendor triage, hands-on delivery and a monthly KPI report, built for mid-size companies in the US and UK. Most clients start with a two-week AI Readiness Sprint, and the exact shape is set in a first 1-hour conversation.