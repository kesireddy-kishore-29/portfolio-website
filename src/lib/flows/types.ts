/**
 * The shape of an interactive flow on the AI Workflows page (component: src/components/flow/FlowExplorer.tsx).
 * A flow is a map of figures (robots for agents, objects for the rest) joined by lines, and scenarios played step by step: in each step messages travel
 * between blocks, counters change and evidence is written.
 */

// Colour of a message: a task, an approval or pass, a rejection or failure, a question to a person
export type Tone = 'task' | 'pass' | 'fail' | 'ask';

// What stands on the map: a robot for an agent, an object for everything else
export type Figure = 'robot' | 'laptop' | 'file' | 'clock' | 'server' | 'database' | 'mail';

export type IconName =
  | 'user'
  | 'workflow'
  | 'sliders'
  | 'search'
  | 'code'
  | 'shield'
  | 'terminal'
  | 'stethoscope'
  | 'clock'
  | 'play'
  | 'database'
  | 'bot'
  | 'mail';

// Top, left and right faces, light to dark; a dark robot gets an orange icon
export type Palette = { top: string; left: string; right: string; dark?: boolean };

export type FlowNode = {
  name: string;
  role: string;
  icon: IconName; // on a robot's chest
  figure: Figure;
  palette: Palette;
  // Position in percent of the map, on wide maps and on phones
  wide: [number, number];
  phone: [number, number];
};

// One message. Several blocks on one side send or receive at the same time; from === to means working alone
export type Hop = {
  from: string | string[];
  to: string | string[];
  label: string;
  tone?: Tone;
  route?: string; // how the panel names the senders and receivers, when there are several
};

export type Step = {
  phase: string;
  tone?: Tone;
  title: string;
  body: string;
  rule: string; // the guardrail this step shows
  hops: Hop[];
  files?: string[]; // evidence written
  metrics?: Record<string, string>; // counters that change, by label
};

export type Scenario = {
  id: string;
  tab: string;
  group: string; // the folder it sits in, in the runs sidebar
  outcome: { label: string; tone: Tone };
  feature: string;
  steps: Step[];
};

export type Flow = {
  id: string;
  folder: string; // its folder in the sidebar
  title: string; // the heading above the map
  note: string; // what is real and what is an example
  label: string; // names the map for screen readers
  nodes: Record<string, FlowNode>;
  edges: [string, string][];
  // Map height in percent of its width
  aspect: { wide: number; phone: number };
  featureLabel: string;
  metrics: string[];
  filesLabel: string;
  scenarios: Scenario[];
};
