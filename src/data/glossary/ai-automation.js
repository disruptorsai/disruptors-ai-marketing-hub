// Glossary — AI automation & agents. TERMS: terms added 3 Dec 2026. PAGES: page content for
// every term in the group (see src/data/glossary.js).

export const TERMS = [
  {
    slug: 'large-language-model',
    term: 'Large language model (LLM)',
    definition:
      'A large language model (LLM) is an AI model trained on very large amounts of text to predict and generate language. LLMs such as the models behind ChatGPT, Claude and Gemini can answer questions, write, summarize, classify and follow instructions, and they power most AI chatbots and agents.',
    links: [],
  },
  {
    slug: 'generative-ai',
    term: 'Generative AI',
    definition:
      'Generative AI is AI that creates new content, such as text, images, audio, video or code, in response to a prompt, rather than only analyzing or classifying existing data. Large language models and image generators are the best-known examples.',
    links: [],
  },
  {
    slug: 'prompt-engineering',
    term: 'Prompt engineering',
    seoTitle: 'Prompt Engineering: How to Get Better Output From AI',
    seoDescription: 'Get more useful, consistent output from AI by giving it a clear task, context and format. See what a good prompt includes. Book a free strategy call.',
    definition:
      'Prompt engineering is writing and refining the instructions given to an AI model so it produces reliable, useful output: stating the task, context, format, examples and limits clearly. In business systems, prompts are tested and versioned like any other part of the software.',
    links: [],
  },
  {
    slug: 'ai-hallucination',
    term: 'AI hallucination',
    definition:
      'An AI hallucination is when an AI model states something false or made up as if it were fact, such as an invented statistic, a wrong price or a policy that doesn\'t exist. It happens because language models generate plausible text rather than looking facts up, unless they are connected to real sources.',
    links: [],
  },
  {
    slug: 'ai-chatbot',
    term: 'AI chatbot',
    definition:
      'An AI chatbot is a chat assistant, usually on a website, in messaging apps or in SMS, that uses a language model to understand questions and reply in natural language, instead of following a fixed script of buttons and canned answers.',
    links: [{ label: 'AI agents', to: '/solutions-ai-agents' }],
  },
  {
    slug: 'conversational-ai',
    term: 'Conversational AI',
    definition:
      'Conversational AI is the umbrella term for technology that lets people talk or text with software in natural language: chatbots, voice assistants, AI receptionists and voice agents. It combines language understanding, a model that decides the response, and, for voice, speech recognition and speech synthesis.',
    links: [],
  },
  {
    slug: 'ai-voice-agent',
    term: 'AI voice agent',
    definition:
      'An AI voice agent is an AI system that holds phone conversations: it listens, understands, responds in a natural-sounding voice, and takes actions such as booking an appointment or updating the CRM. Voice agents can answer inbound calls or make outbound calls such as follow-ups and reminders.',
    links: [{ label: 'AI agents', to: '/solutions-ai-agents' }],
  },
  {
    slug: 'multi-agent-system',
    term: 'Multi-agent system',
    definition:
      'A multi-agent system is a setup where several AI agents, each with its own role and tools, work together on a larger task, for example one agent researching, one drafting and one checking, or a coordinator agent handing work to specialists.',
    links: [],
  },
  {
    slug: 'human-in-the-loop',
    term: 'Human in the loop',
    definition:
      'Human in the loop means designing an AI or automation system so a person reviews, approves or corrects its work at key points, such as before a quote is sent or a refund is issued, rather than letting it act fully on its own.',
    links: [],
  },
  {
    slug: 'ai-employee',
    term: 'AI employee',
    definition:
      'An "AI employee" is a marketing term for an AI agent or automation set up to handle a defined role in a business, such as answering inquiries, following up with leads or scheduling, working inside the company\'s own tools like a staff member would.',
    links: [{ label: 'AI agents', to: '/solutions-ai-agents' }],
  },
  {
    slug: 'no-code-automation',
    term: 'No-code automation',
    definition:
      'No-code automation is building automated workflows with visual tools instead of writing software: you pick a trigger, add steps and connect apps through a drag-and-drop interface. Zapier, Make, n8n and the workflow builders inside CRMs like GoHighLevel and HubSpot are common examples.',
    links: [{ label: 'AI automation', to: '/solutions-ai-automation' }],
  },
  {
    slug: 'api',
    term: 'API',
    definition:
      'An API (application programming interface) is a defined way for one piece of software to talk to another: to request data or trigger an action. Automations and AI agents use APIs to read and update CRMs, calendars, payment systems and other tools.',
    links: [],
  },
  {
    slug: 'webhook',
    term: 'Webhook',
    definition:
      'A webhook is an automatic message one app sends to another the moment something happens, such as a form submitted, a payment received or an appointment booked, so the receiving system can react instantly instead of checking for changes on a schedule.',
    links: [],
  },
  {
    slug: 'robotic-process-automation',
    term: 'Robotic process automation (RPA)',
    definition:
      'Robotic process automation (RPA) is software that mimics the clicks and keystrokes a person makes in applications to complete repetitive, rule-based tasks, often in older systems that have no API. Unlike AI agents, classic RPA follows fixed rules and breaks when screens change.',
    links: [],
  },
  {
    slug: 'fine-tuning',
    term: 'Fine-tuning',
    definition:
      'Fine-tuning is further training an existing AI model on a smaller set of examples so it adopts a particular style, format or specialty. For most business uses, good prompts and retrieval of company information (RAG) are simpler and cheaper than fine-tuning.',
    links: [],
  },
  {
    slug: 'context-window',
    term: 'Context window',
    definition:
      'A context window is the amount of text, measured in tokens, that an AI model can take into account at once: the instructions, the conversation so far, and any documents provided. Anything outside the window is invisible to the model for that response.',
    links: [],
  },
  {
    slug: 'vector-database',
    term: 'Vector database',
    definition:
      'A vector database stores text and other content as embeddings, numerical representations of meaning, so software can find information by similarity of meaning rather than exact keywords. It is the usual storage behind retrieval-augmented generation (RAG).',
    links: [],
  },
  {
    slug: 'ai-lead-qualification',
    term: 'AI lead qualification',
    definition:
      'AI lead qualification is using an AI agent or chatbot to ask new leads the screening questions a salesperson would, such as service needed, location, timeline and budget, and then route, score or book them automatically based on the answers.',
    links: [{ label: 'AI agents', to: '/solutions-ai-agents' }],
  },
  {
    slug: 'ai-appointment-setter',
    term: 'AI appointment setter',
    definition:
      'An AI appointment setter is an AI agent that converses with leads by text, chat, email or phone and books them into a calendar, handling questions, offering available times and sending confirmations and reminders without a person scheduling by hand.',
    links: [{ label: 'AI agents', to: '/solutions-ai-agents' }],
  },
];

const G = (slug) => `/glossary/${slug}`;

export const PAGES = {
  'ai-agent': {
    sections: [
      ['How an AI agent works', `An agent combines a [large language model](${G('large-language-model')}) with instructions, tools and memory. Given a goal ("follow up with this lead and book an estimate"), it decides what to do, calls a tool (reading the CRM record, checking the calendar, sending a text), looks at the result and decides the next step until the goal is met or it hands off to a person.`],
      ['What agents do well in a service business', `- Answering inquiries and qualifying leads (see [AI lead qualification](${G('ai-lead-qualification')})).
- Booking and rescheduling appointments.
- Following up on quotes and reactivating old leads.
- Summarizing calls and updating records.
- Drafting replies for a person to approve.`],
      ['Keeping agents reliable', `Give them narrow, well-defined jobs, connect them to real data so they don't guess (see [AI hallucination](${G('ai-hallucination')})), limit the actions they're allowed to take, and keep a [human in the loop](${G('human-in-the-loop')}) for anything costly or sensitive. Review transcripts regularly, especially early on.`],
    ],
    related: ['agentic-ai', 'ai-agent-vs-chatbot', 'ai-agents-vs-automation', 'ai-voice-agent', 'mcp'],
  },
  'agentic-ai': {
    sections: [
      ['In simple terms', `Most AI tools wait for a prompt and give one response. Agentic AI is given a goal and works through the steps on its own: planning, using software tools, checking results and trying again if something fails. The more autonomy and tool access a system has, the more "agentic" it is.`],
      ['Examples', `- An inbox agent that reads incoming requests, looks up the customer and drafts or sends the right reply.
- A research agent that searches, reads sources and compiles a summary with citations.
- A scheduling agent that negotiates a time by text and books it.
- A coding agent that edits files, runs tests and fixes errors.`],
      ['What to watch', `Autonomy brings risk: an agent can take a wrong action as confidently as a right one. Businesses adopting agentic AI should start with contained tasks, log everything, and keep approval steps for actions that spend money or reach customers.`],
    ],
    related: ['ai-agent', 'agentic-ai-vs-generative-ai', 'multi-agent-system', 'human-in-the-loop'],
  },
  'agentic-ai-vs-generative-ai': {
    h1: 'Agentic AI vs. generative AI: what\'s the difference?',
    sections: [
      ['Side by side', `- Generative AI: produces content when asked. A person reviews the output and decides what to do with it.
- Agentic AI: pursues a goal, takes actions in other systems and decides its next step, often using a generative model as its "brain."`],
      ['How they relate', `Agentic AI isn't a different kind of model; it's a different way of using one. An agent wraps a [generative AI](${G('generative-ai')}) model with tools (APIs, a browser, a CRM), memory and a loop that lets it act, observe and continue.`],
      ['Which one a business needs', `Generative AI is enough for drafting content, summarizing and answering questions with a person in charge. Agentic AI makes sense when the value lies in completing work end to end: following up with every lead, booking appointments, processing routine requests. Many businesses start with generative tools and add agents for specific workflows.`],
    ],
    related: ['agentic-ai', 'generative-ai', 'ai-agent', 'ai-agents-vs-automation'],
  },
  'ai-agent-vs-chatbot': {
    h1: 'AI agent vs. chatbot: what\'s the difference?',
    sections: [
      ['The practical difference', `- A chatbot talks. It answers questions in a chat window, from a script or a language model, and when the conversation ends, nothing else has happened.
- An agent acts. It's connected to your systems, so the same conversation can end with a booked appointment, an updated CRM record, a quote sent and a follow-up scheduled.`],
      ['Example', `A homeowner asks about a furnace tune-up at 9 p.m. A chatbot explains the service and suggests calling tomorrow. An agent checks the schedule, offers two open slots, books one, texts a confirmation, creates the job in the CRM and sets a reminder.`],
      ['Choosing between them', `If you mostly need answers to common questions, a well-built [AI chatbot](${G('ai-chatbot')}) may be enough. If leads are going cold because nobody acts on them quickly, you need agent capabilities, with clear limits and a [human in the loop](${G('human-in-the-loop')}) for exceptions.`],
    ],
    related: ['ai-agent', 'ai-chatbot', 'ai-appointment-setter', 'speed-to-lead'],
  },
  'ai-automation': {
    sections: [
      ['What it looks like in practice', `- New web lead → instant personalized text and email, CRM record created, owner notified.
- Missed call → [text back](${G('missed-call-text-back')}) within seconds.
- Completed job → review request and invoice reminder.
- Incoming emails → read, categorized and routed, with drafts ready.
- Weekly report → compiled from ad, CRM and call data automatically.`],
      ['Rules plus AI', `Traditional automation follows fixed if-this-then-that rules. AI adds steps that need reading or writing: understanding what a message is asking, extracting details from a form or call, writing a personalized reply, deciding which pipeline a lead belongs in. The best systems use plain rules wherever possible and AI only where judgment is needed.`],
      ['Where to start', `List the tasks your team repeats every day and the moments where leads wait. Automate the highest-volume, most predictable one first, measure the time saved or response time improved, then expand.`],
    ],
    related: ['workflow-automation', 'ai-agents-vs-automation', 'crm-automation', 'business-process-automation'],
  },
  'ai-agents-vs-automation': {
    h1: 'AI agents vs. automation: which do you need?',
    sections: [
      ['How they differ', `- Automation: the same trigger, the same steps, every time. Fast, cheap, predictable and easy to audit. Breaks on anything it wasn't built for.
- AI agents: decide the next step based on the situation. Handle variety and conversation. Cost more per task, need monitoring and can make mistakes.`],
      ['A simple test', `If you can draw the process as a flowchart with no "it depends" boxes, automate it. If the work means reading messages, answering open-ended questions or choosing between many paths, that's agent territory.`],
      ['Using both', `Most effective systems combine them: [workflow automation](${G('workflow-automation')}) handles the backbone (capturing leads, creating records, sending reminders) and an agent handles the conversation in the middle (qualifying, answering questions, booking). Starting with automation also cleans up the data an agent will later depend on.`],
    ],
    related: ['ai-automation', 'ai-agent', 'workflow-automation', 'robotic-process-automation'],
  },
  'workflow-automation': {
    sections: [
      ['The building blocks', `- Trigger: the event that starts it, such as a form submission, a new booking, a [webhook](${G('webhook')}) or a set time.
- Actions: the steps, such as create a contact, send a message, update a field or notify someone.
- Conditions: branches based on data, for example service type, location or lead score.
- Delays: waits between steps, such as following up after two days.`],
      ['Example', `A quote request comes in: the workflow creates the contact, tags the service, texts the lead within a minute, assigns an estimator by ZIP code, and if the quote isn't accepted in three days, starts a follow-up sequence.`],
      ['Tips', `Map the process on paper first, name things consistently, and add error alerts. A workflow that fails silently is worse than none. Keep a list of what's automated so the team knows what happens without them.`],
    ],
    related: ['ai-automation', 'no-code-automation', 'crm-automation', 'webhook'],
  },
  'business-process-automation': {
    sections: [
      ['Typical BPA projects', `- Client onboarding: contracts, payment, intake forms and kickoff scheduling triggered from one signed deal.
- Quote-to-invoice: estimates, approvals, job scheduling and invoicing connected.
- Reporting: data pulled from several systems into one dashboard automatically.
- Internal requests: approvals and hand-offs routed to the right person with deadlines.`],
      ['Start with the process, not the tool', `Map how the work actually happens today, including the workarounds, and remove steps that shouldn't exist before automating. Automating a messy process just makes the mess faster.`],
      ['BPA vs. RPA vs. AI automation', `BPA is the goal (an automated process), while [RPA](${G('robotic-process-automation')}), [workflow automation](${G('workflow-automation')}) and [AI automation](${G('ai-automation')}) are ways of getting there. Most small-business BPA today is built with CRM workflows and no-code tools rather than RPA bots.`],
    ],
    related: ['workflow-automation', 'robotic-process-automation', 'ai-automation', 'no-code-automation'],
  },
  'ai-receptionist': {
    sections: [
      ['What an AI receptionist handles', `- Answering every call and chat, including after hours and during busy periods.
- Answering common questions: services, areas served, hours, pricing ranges.
- Capturing name, number, address and the reason for the call.
- Booking, rescheduling or cancelling appointments in your calendar.
- Transferring urgent calls to a person and sending a summary.`],
      ['What to look for in one', `Natural-sounding voice and fast response, a direct connection to your calendar and CRM (not just a voicemail transcript), easy hand-off to a human, call recordings and transcripts, and control over what it can promise, so it never quotes a price or policy you don't offer.`],
      ['The best AI receptionist for a business', `It's the one that fits your call types and tools. Test with real scenarios: an emergency call, a price shopper, a reschedule, an angry customer. Judge it on booked appointments and correct hand-offs, not just on how human it sounds. See also [AI voice agent](${G('ai-voice-agent')}).`],
    ],
    related: ['ai-voice-agent', 'missed-call-text-back', 'ai-appointment-setter', 'speed-to-lead'],
  },
  mcp: {
    sections: [
      ['What problem MCP solves', `Before MCP, every AI app needed its own custom integration for every tool. MCP standardizes the connection: a tool or data source exposes an "MCP server" once, and any AI application that supports the protocol (an "MCP client") can use it, much like USB standardized how devices plug into computers.`],
      ['How it\'s used', `MCP servers exist for CRMs, email, calendars, file storage, databases, project-management tools and many more. An AI assistant connected through MCP can, with permission, look up a customer, read a document or create a task inside those systems.`],
      ['What it means for businesses', `MCP makes it faster to give AI agents access to the tools a business already runs on. It also raises the stakes on permissions: an agent can do whatever its connections allow, so access should be limited to what each job needs.`],
    ],
    related: ['ai-agent', 'api', 'rag', 'agentic-ai'],
  },
  rag: {
    sections: [
      ['How RAG works', `- Your documents (service guides, policies, price lists, past answers) are split into chunks and stored, usually in a [vector database](${G('vector-database')}).
- When a question comes in, the system searches for the most relevant chunks.
- Those chunks are given to the language model along with the question.
- The model answers using that material, ideally citing it.`],
      ['Why businesses use it', `A model on its own doesn't know your prices, service area or policies, and may invent them (see [AI hallucination](${G('ai-hallucination')})). RAG lets a chatbot or agent answer from your actual information, and updating the documents updates the answers, with no retraining.`],
      ['RAG vs. fine-tuning', `RAG adds knowledge at question time; [fine-tuning](${G('fine-tuning')}) changes the model's behavior through training. For facts that change, RAG is almost always the better fit.`],
    ],
    related: ['vector-database', 'ai-hallucination', 'fine-tuning', 'large-language-model'],
  },
  'large-language-model': {
    sections: [
      ['How an LLM works, briefly', `During training, the model reads huge amounts of text and learns to predict the next piece of text (a "token"). That simple objective, at enormous scale, produces models that can follow instructions, reason through problems and write in many styles. At use time, it generates a response one token at a time based on the prompt and its [context window](${G('context-window')}).`],
      ['What LLMs are good and bad at', `- Good at: drafting and editing, summarizing, extracting details, classifying, answering from provided material, conversation.
- Weak at: exact facts they weren't given, current events without web access, precise math without tools, and knowing when they're wrong (see [AI hallucination](${G('ai-hallucination')})).`],
      ['LLMs in business systems', `On their own, LLMs produce text. Connected to company data ([RAG](${G('rag')})) and tools ([APIs](${G('api')}), [MCP](${G('mcp')})), they become the engine behind chatbots, agents and automations.`],
    ],
    related: ['generative-ai', 'context-window', 'prompt-engineering', 'llm-seo'],
  },
  'generative-ai': {
    sections: [
      ['Types of generative AI', `- Text: [large language models](${G('large-language-model')}) for writing, summarizing and conversation.
- Images: image generators for graphics, mockups and ad creative.
- Audio: voice synthesis, music and transcription.
- Video: text-to-video and AI video editing.
- Code: assistants that write and review software.`],
      ['Uses in marketing', `Drafting content and ad variations, repurposing long videos into short clips, generating images for testing, personalizing emails at scale, and summarizing research. The output is a draft: it still needs a person to check facts, brand fit and quality (see [AI content](${G('ai-content')})).`],
      ['Generative vs. agentic', `Generative AI makes things; agentic AI does things. See [agentic AI vs. generative AI](${G('agentic-ai-vs-generative-ai')}).`],
    ],
    related: ['large-language-model', 'agentic-ai-vs-generative-ai', 'ai-content', 'prompt-engineering'],
  },
  'prompt-engineering': {
    sections: [
      ['What a good prompt includes', `- Role and goal: what the model is doing and for whom.
- Context: the facts it needs, such as business details, the customer record or the source document.
- Instructions and limits: what to do, what never to do, when to hand off.
- Format: length, structure and tone of the output.
- Examples: one or two samples of a good result.`],
      ['Prompts in production systems', `For a chatbot or agent, the prompt is effectively its job description. It should be tested against real scenarios, including edge cases and adversarial ones, kept under version control, and changed deliberately, since a small wording change can shift behavior across thousands of conversations.`],
      ['Prompts aren\'t everything', `Most reliability problems are solved by giving the model the right information ([RAG](${G('rag')})), the right tools and narrower tasks, not by ever-longer prompts.`],
    ],
    related: ['large-language-model', 'ai-hallucination', 'context-window', 'ai-agent'],
  },
  'ai-hallucination': {
    sections: [
      ['Why it happens', `Language models generate the most plausible continuation of text. When they don't have the needed fact in their prompt or training, plausible and true can diverge. The model has no built-in sense of certainty, so the made-up answer sounds as confident as a correct one.`],
      ['How to reduce it', `- Ground answers in real sources with [RAG](${G('rag')}) and instruct the model to answer only from them.
- Let it say "I don't know" and hand off to a person.
- Use tools for facts: look up the actual price, availability or record via an [API](${G('api')}) instead of recalling it.
- Keep tasks narrow and test with tricky questions.
- Review outputs that reach customers, at least at first.`],
      ['In AI search', `Hallucinations also affect what AI tools say about your business: wrong hours, services you don't offer, outdated prices. Consistent, clearly published facts across the web (see [entity SEO](${G('entity-seo')})) give the tools less room to guess.`],
    ],
    related: ['rag', 'large-language-model', 'human-in-the-loop', 'prompt-engineering'],
  },
  'ai-chatbot': {
    sections: [
      ['AI chatbots vs. rule-based bots', `Rule-based bots follow decision trees ("click 1 for billing") and fail when the customer types something unexpected. AI chatbots understand free-form questions, handle follow-ups and can answer from your own documents (see [RAG](${G('rag')})). They still need guardrails to stay on topic and accurate.`],
      ['What a useful website chatbot does', `- Answers common questions instantly, day and night.
- Collects contact details and the details of the request.
- Books appointments or routes the lead to the right person.
- Hands off to a human gracefully when it can't help.`],
      ['From chatbot to agent', `A chatbot becomes an [AI agent](${G('ai-agent')}) when it's connected to your systems and allowed to act: booking, updating records, following up. See [AI agent vs. chatbot](${G('ai-agent-vs-chatbot')}).`],
    ],
    related: ['ai-agent-vs-chatbot', 'conversational-ai', 'ai-receptionist', 'ai-lead-qualification'],
  },
  'conversational-ai': {
    sections: [
      ['The components', `- Understanding: interpreting what the person means, including typos, slang and context from earlier in the conversation.
- Decision: choosing the response or action, today usually with a [large language model](${G('large-language-model')}).
- Voice layer (for phone): speech-to-text to hear, text-to-speech to talk, plus handling interruptions and pauses.
- Integrations: connections to calendars, CRMs and knowledge bases so the conversation can do something.`],
      ['Business uses', `Website and SMS chat, [AI receptionists](${G('ai-receptionist')}), [voice agents](${G('ai-voice-agent')}) for follow-up calls, internal help desks and appointment booking.`],
      ['What makes it work', `Fast responses, accurate answers from real business data, a clear path to a human, and an honest disclosure that the customer is talking to AI where required or expected.`],
    ],
    related: ['ai-chatbot', 'ai-voice-agent', 'ai-receptionist', 'large-language-model'],
  },
  'ai-voice-agent': {
    sections: [
      ['Inbound and outbound uses', `- Inbound: answering calls, qualifying callers, booking jobs, handling after-hours and overflow (see [AI receptionist](${G('ai-receptionist')})).
- Outbound: calling new web leads within minutes, confirming appointments, following up on quotes and reactivating past customers.`],
      ['Rules to know', `Outbound AI calls are regulated. In the U.S., the FCC ruled in 2024 that AI-generated voices count as "artificial" voices under the Telephone Consumer Protection Act, so calls generally need the recipient's prior consent. Check current federal and state rules before running outbound campaigns.`],
      ['Measuring a voice agent', `Track answer rate, booked appointments, correct transfers, call length and the share of calls needing human follow-up, and listen to a sample of recordings every week. Customer experience problems show up in recordings long before they show in the numbers.`],
    ],
    related: ['ai-receptionist', 'conversational-ai', 'ai-appointment-setter', 'speed-to-lead'],
  },
  'multi-agent-system': {
    sections: [
      ['Why split work across agents', `One agent with a giant prompt and dozens of tools gets confused. Several focused agents, each with a narrow job and only the tools it needs, are easier to test, cheaper to run and easier to fix when one step goes wrong.`],
      ['Example', `A lead-handling system might use an intake agent that qualifies new inquiries, a scheduling agent that books the appointment, and a follow-up agent that chases unanswered quotes, with a coordinator routing each lead to the right one and logging every step to the CRM.`],
      ['Watch-outs', `More agents mean more hand-offs, and each hand-off is a place where context gets lost. Start with one agent; split only when a clear boundary appears. Log what each agent did so problems can be traced.`],
    ],
    related: ['ai-agent', 'agentic-ai', 'human-in-the-loop', 'mcp'],
  },
  'human-in-the-loop': {
    h1: "What does \"human in the loop\" mean?",
    sections: [
      ['Where to put a human', `- Before anything irreversible or expensive: refunds, discounts, large quotes, cancellations.
- Before outbound messages in sensitive situations: complaints, legal or medical topics.
- When the AI is unsure, through an "escalate if confidence is low" rule.
- In regular review of samples, even when everything is automated.`],
      ['How it works in practice', `The system drafts, a person approves with one click. Or the AI handles routine cases and flags exceptions to a queue. Over time, as accuracy is proven, approval steps can be removed for low-risk actions and kept for high-risk ones.`],
      ['Why it matters', `It catches [hallucinations](${G('ai-hallucination')}) and edge cases before customers see them, keeps accountability with people, and builds the track record needed to trust more automation later.`],
    ],
    related: ['ai-agent', 'ai-hallucination', 'agentic-ai', 'ai-governance'],
  },
  'ai-employee': {
    sections: [
      ['What it usually means', `The phrase describes an AI system scoped like a job: an "AI receptionist", "AI follow-up specialist" or "AI scheduler". Underneath, it's an [AI agent](${G('ai-agent')}) or a set of automations with instructions, access to the business's tools and a defined responsibility.`],
      ['How it differs from a real employee', `It works around the clock and doesn't forget a follow-up, but it only knows what it's given, handles only what it was built for and needs supervision. Treat it like a new hire on a narrow role: clear instructions, limited permissions, regular review.`],
      ['A sensible first AI employee', `For most service businesses: the role that answers and follows up on new leads, because slow response is common, the work is repetitive, and results (booked appointments) are easy to measure. See [speed to lead](${G('speed-to-lead')}).`],
    ],
    related: ['ai-agent', 'ai-receptionist', 'ai-appointment-setter', 'human-in-the-loop'],
  },
  'no-code-automation': {
    sections: [
      ['Popular tools', `- Zapier: the widest library of app connections, easy to start.
- Make: visual scenarios with more complex logic.
- n8n: open-source and self-hostable, popular for AI workflows.
- CRM builders: GoHighLevel, HubSpot and others have workflows built in.`],
      ['When no-code is the right choice', `For connecting common business apps, standard lead and customer workflows, and prototypes. It's fast to build and easy for a non-developer to adjust. When volume, complex logic or unusual systems push past what the tools handle well, custom code or an API integration takes over.`],
      ['Keep it maintainable', `Document what each workflow does, use clear names, set up failure notifications, and keep automations in the business's own accounts so they don't disappear if a contractor leaves.`],
    ],
    related: ['workflow-automation', 'webhook', 'api', 'ai-automation'],
  },
  api: {
    sections: [
      ['How an API works', `One system sends a request to another's API ("give me this contact" or "create this appointment") with credentials proving it's allowed. The other system responds with data or a confirmation. The rules for those requests are published in the API's documentation.`],
      ['Why it matters for automation and AI', `APIs are how automations and [AI agents](${G('ai-agent')}) do real work: reading a CRM, checking calendar availability, sending texts, logging calls. When a tool has a good API, almost anything in it can be automated; when it doesn't, workarounds like [RPA](${G('robotic-process-automation')}) are needed.`],
      ['Keys and safety', `API keys are like passwords: store them securely, give each integration only the access it needs, and keep them in the business's own accounts. Rotating a leaked key is far easier than undoing what someone did with it.`],
    ],
    related: ['webhook', 'mcp', 'workflow-automation', 'no-code-automation'],
  },
  webhook: {
    sections: [
      ['Webhook vs. API call', `With an API, your system asks another system for information. With a webhook, the other system tells yours the moment something happens. Webhooks are what make automations feel instant, for example a text going out seconds after a form is submitted.`],
      ['Common uses', `- A website form sends the lead to the CRM.
- A booking tool notifies the CRM of a new appointment.
- A payment processor confirms a payment.
- A call system posts call details and recordings when a call ends.`],
      ['Things to get right', `Verify that incoming webhooks are genuine (most providers sign them), handle duplicates and retries, and log failures, because a broken webhook silently stops leads from arriving.`],
    ],
    related: ['api', 'workflow-automation', 'no-code-automation', 'crm-automation'],
  },
  'robotic-process-automation': {
    sections: [
      ['Where RPA fits', `RPA shines when work happens in systems with no [API](${G('api')}): legacy desktop software, insurance portals, government sites. A bot logs in, navigates screens and copies data the way a person would. Large enterprises use it heavily in finance and operations.`],
      ['RPA vs. AI agents', `- RPA: follows exact recorded steps and is reliable on stable screens. It breaks when a button moves.
- AI agents: interpret the situation and adapt. They handle variety but are less predictable.
Newer tools blend the two, using AI to make RPA bots more resilient.`],
      ['For small businesses', `Most small-business processes run on modern cloud tools with APIs, so [workflow automation](${G('workflow-automation')}) is usually simpler and cheaper than RPA.`],
    ],
    related: ['business-process-automation', 'workflow-automation', 'ai-agents-vs-automation', 'api'],
  },
  'fine-tuning': {
    sections: [
      ['What fine-tuning changes', `Fine-tuning adjusts a model's behavior: tone, format, how it handles a narrow task, using hundreds or thousands of example inputs and ideal outputs. It's good at teaching style and structure, and poor at teaching facts that change, which are better supplied at question time.`],
      ['When it\'s worth it', `When a high-volume task needs a very consistent format, when prompts with examples get too long or costly, or when a smaller, cheaper model needs to match a bigger model's quality on one specific job.`],
      ['Try these first', `Better [prompts](${G('prompt-engineering')}), a few examples in the prompt, and [RAG](${G('rag')}) for company knowledge solve most business needs faster and stay easier to update.`],
    ],
    related: ['rag', 'prompt-engineering', 'large-language-model', 'context-window'],
  },
  'context-window': {
    sections: [
      ['What counts against it', `Everything the model sees for a response: the system instructions, the full conversation history, retrieved documents, tool results and its own answer. A token is roughly three-quarters of an English word on average.`],
      ['Why it matters', `Long conversations or big documents can exceed the window, so the earliest parts get dropped or summarized and the model "forgets" them. Even within the window, models can pay less attention to material buried in the middle of very long inputs.`],
      ['Working with it', `Give the model only what's relevant to the task (retrieve the right passages with [RAG](${G('rag')}) instead of pasting whole manuals), summarize long histories, and put the most important instructions where they won't get lost.`],
    ],
    related: ['large-language-model', 'rag', 'prompt-engineering', 'vector-database'],
  },
  'vector-database': {
    sections: [
      ['How it works', `Each chunk of content is converted by an embedding model into a long list of numbers that captures its meaning. Similar meanings produce similar numbers. A question is converted the same way, and the database returns the chunks whose numbers are closest, so "Do you fix tankless heaters?" can find a passage about "on-demand water heater repair."`],
      ['Where it\'s used', `[RAG](${G('rag')}) for chatbots and agents, semantic search on websites and help centers, finding duplicate or related records, and recommendations.`],
      ['Do you need one?', `For small knowledge bases, many AI platforms handle embeddings and storage behind the scenes. Dedicated vector databases matter more as the volume of documents and queries grows.`],
    ],
    related: ['rag', 'large-language-model', 'context-window', 'ai-chatbot'],
  },
  'ai-lead-qualification': {
    sections: [
      ['How it works', `When a lead comes in by form, chat, text or call, the AI starts a conversation within seconds, asks the qualifying questions in a natural way, handles side questions, and then acts on the answers: booking good-fit leads, routing them to the right person, nurturing not-yet-ready ones, and politely closing out poor fits.`],
      ['What to qualify on', `- Fit: right service, in your service area, the type of customer you serve.
- Need and urgency: what's wrong and how soon it has to be fixed.
- Authority: whether they make the decision, or who else does.
- Budget expectations, where relevant.
Answers are written to the CRM so the team sees them before calling.`],
      ['Why it pays off', `Fast response raises the odds of reaching a lead (see [speed to lead](${G('speed-to-lead')})), and sorting leads up front means the team spends its time on the ones most likely to buy. It also feeds [lead scoring](${G('lead-scoring')}).`],
    ],
    related: ['lead-scoring', 'speed-to-lead', 'ai-appointment-setter', 'mql-vs-sql'],
  },
  'ai-appointment-setter': {
    sections: [
      ['What it does', `- Responds to new leads immediately and starts the conversation.
- Answers common questions using approved information.
- Offers real open times from the calendar and books the slot.
- Sends confirmations and [reminders](${G('appointment-reminders')}), and handles reschedules.
- Re-engages leads who went quiet.`],
      ['Where it works best', `Businesses where the next step is a booked appointment: estimates, consultations, inspections, demos. It's especially effective on old leads in the CRM (see [database reactivation](${G('database-reactivation')})) and on after-hours inquiries.`],
      ['Setting it up well', `Connect it to the real calendar and CRM, give it clear rules about which appointments to offer and to whom, keep a human hand-off for unusual requests, and track show rates, not just bookings.`],
    ],
    related: ['appointment-setting', 'ai-lead-qualification', 'ai-agent', 'appointment-reminders'],
  },
};
