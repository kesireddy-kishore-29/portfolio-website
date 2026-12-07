// ─────────────────────────────────────────────────────────────
//  How I build with agentic AI: the AI Workflows page and the
//  index on the home page both read from this file.
// ─────────────────────────────────────────────────────────────

// The seven pillars of an agentic automation system, one card each
export const SYSTEMS = [
  {
    id: 'multi-agent-systems',
    name: 'Multi-agent systems',
    description: 'Specialized agents with defined roles and responsibilities.',
  },
  {
    id: 'context-engineering',
    name: 'Context engineering',
    description: 'Providing AI with the right project knowledge, instructions and context.',
  },
  {
    id: 'reusable-skills',
    name: 'Reusable AI skills',
    description: 'Encoding framework conventions and engineering practices into reusable skills.',
  },
  {
    id: 'mcp-integrations',
    name: 'MCP integrations',
    description: 'Connecting AI agents with external tools and engineering workflows.',
  },
  {
    id: 'hooks',
    name: 'Hooks',
    description: "Running automatic checks at set points in an agent's work to enforce the rules.",
  },
  {
    id: 'self-healing',
    name: 'Self-healing automation',
    description: 'Analysing failures and applying controlled recovery strategies.',
  },
  {
    id: 'human-in-the-loop',
    name: 'Human-in-the-loop',
    description: 'Validating AI-generated changes with evidence and approval.',
  },
];

// Prompting an assistant vs engineering an agentic workflow
export const COMPARISON = [
  {
    aspect: 'Context',
    prompting: 'Whatever fits in the chat window',
    engineering: 'Skills and acceptance criteria the agents load every time',
  },
  {
    aspect: 'Roles',
    prompting: 'One assistant does everything',
    engineering: 'Specialized agents, one job each, with explicit limits',
  },
  {
    aspect: 'Tools',
    prompting: 'Copy and paste between chat and IDE',
    engineering: 'Real systems connected through MCP',
  },
  { aspect: 'Process', prompting: 'Ask, accept, hope', engineering: 'Plan → execute → verify' },
  {
    aspect: 'Failures',
    prompting: 'Retry until it goes green',
    engineering: 'Classify the cause, fix within three attempts, escalate the rest',
  },
  {
    aspect: 'Done means',
    prompting: 'The assistant says it is done',
    engineering: 'A passing run, a report and a human approval',
  },
];
