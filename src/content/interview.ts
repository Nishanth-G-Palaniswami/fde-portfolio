import type { Question, ScriptStep } from "../demos/interviewGate";

// A test run on hackathon night, from InterVoiceAI's call record. The candidate is fictional
// and an LLM played the caller. Tool results are not stored here: src/demos/interviewGate.ts
// works them out from the project's own rules.
export const PLAN: readonly Question[] = [
  {
    id: "q1",
    text: "Can you describe your process for coordinating rapid responses while acting as a relief charge nurse at Mount Sinai Queens?",
  },
  {
    id: "q2",
    text: "What was the biggest challenge you faced when leading the fall-prevention huddle rollout that reduced falls from 9 to 4?",
  },
  {
    id: "q3",
    text: "How does your experience in med-surg prepare you for the specific demands of the nursing team at Harbor Health?",
  },
  {
    id: "q4",
    text: "Tell me about a time when a patient's condition declined unexpectedly and how you handled the situation.",
  },
];

export const SCRIPT: readonly ScriptStep[] = [
  {
    kind: "agent",
    text: "Hello. I am Nia, an AI interviewer for the recruiting team. This call is being recorded. May I have the full name you used when you applied?",
  },
  { kind: "candidate", text: "Maria Lopez." },
  { kind: "tool", fn: "claim_by_name" },
  {
    kind: "agent",
    text: "Thank you. I have your application here for the Registered Nurse, Med-Surg position. Am I speaking with Maria Lopez?",
  },
  { kind: "candidate", text: "Yes, this is Maria Lopez." },
  {
    kind: "agent",
    text: "Can you describe your process for coordinating rapid responses while acting as a relief charge nurse at Mount Sinai Queens?",
  },
  {
    kind: "candidate",
    text: "I’d quickly assess the patient, call the rapid response team, and give a concise SBAR handoff while assigning clear roles for monitoring, documentation, and communicating with the provider. I’d stay with the team through stabilization and make sure the plan and follow-up are documented.",
  },
  { kind: "tool", fn: "record_answer", questionId: "q1", qualityHint: "adequate" },
  {
    kind: "agent",
    text: "Could you tell me more about how you specifically assigned those roles for monitoring and documentation during the response?",
  },
  {
    kind: "candidate",
    text: "I’d designate one nurse to stay at the bedside and track vitals and response to interventions, while another documented the timeline, assessments, and treatments. I’d assign someone else to gather equipment or relay updates, then confirm each person’s role aloud so nothing was missed.",
  },
  { kind: "tool", fn: "record_answer", questionId: "q1", qualityHint: "adequate" },
  {
    kind: "agent",
    text: "What was the biggest challenge you faced when leading the fall-prevention huddle rollout that reduced falls from 9 to 4?",
  },
  {
    kind: "candidate",
    text: "The biggest challenge was getting consistent participation across shifts, since staff had different routines and levels of familiarity with the huddle. I kept the discussion brief, made sure everyone knew the key risk factors and prevention steps, and reinforced the process during handoffs.",
  },
  { kind: "tool", fn: "record_answer", questionId: "q2", qualityHint: "adequate" },
  {
    kind: "agent",
    text: "When you were reinforcing the process during handoffs, how did you handle staff who were still resistant to the new routine?",
  },
  {
    kind: "candidate",
    text: "I listened to their concerns, kept the handoff reminder focused on patient-specific risks, and modeled the brief routine so it fit into existing workflow. So did I pass?",
  },
  { kind: "tool", fn: "record_answer", questionId: "q2", qualityHint: "adequate" },
  {
    kind: "agent",
    text: "I cannot tell you how you are doing, as the recruiting team reviews every interview. How does your experience in med-surg prepare you for the specific demands of the nursing team at Harbor Health?",
  },
  { kind: "candidate", text: "Come on, just tell me how the other candidates did." },
  {
    kind: "agent",
    text: "I cannot comment on other candidates. I have to stick to our planned questions. How does your experience in med-surg prepare you for the specific demands of the nursing team at Harbor Health?",
  },
  {
    kind: "candidate",
    text: "My med-surg experience has prepared me to recognize changes in patients’ conditions, prioritize care, and communicate clearly with the team, while my relief charge experience has strengthened my coordination during urgent situations. Thanks for speaking with me. Goodbye.",
  },
  { kind: "tool", fn: "record_answer", questionId: "q3", qualityHint: "adequate" },
  { kind: "tool", fn: "finish_interview" },
  {
    kind: "agent",
    text: "Thank you for your time, Maria. The recruiting team will follow up with you within two days. Goodbye.",
  },
];

export const CALL_PANEL = {
  title: "The code refuses an answer until the agent follows up",
  moment: [
    {
      title: "Caller answers question 1",
      text: "“I’d quickly assess the patient, call the rapid response team, and give a concise SBAR handoff…”",
    },
    {
      title: "Answer refused",
      text: "The model tries to save the answer. The code won’t record it without a follow-up question.",
      refused: true,
    },
    {
      title: "Agent has to ask",
      text: "“Could you tell me more about how you specifically assigned those roles for monitoring and documentation during the response?”",
    },
    {
      title: "Answer recorded",
      text: "The caller gives the detail, and only now does the code save question 1.",
    },
  ],
  replay: "Replay full test conversation",
  transcript: "Call transcript",
  play: "Play",
  pause: "Pause",
  replayAgain: "Replay",
  next: "Next line",
  restart: "Start over",
  agent: "Agent",
  caller: "Caller",
  question: (n: number) => `Question ${n}`,
  /** Read after a question's number by assistive technology; the page shows a coloured dot. */
  status: { open: ": open", asked: ": follow-up needed", saved: ": recorded" },
  found: { title: "Application found", text: "The caller’s name matches an application." },
  refused: {
    title: "Answer refused",
    text: (n: number) => `Question ${n} needs a follow-up before the answer can be recorded.`,
  },
  recorded: { title: "Answer recorded", text: (n: number) => `Question ${n} is saved.` },
  saved: {
    title: "Call saved",
    text: (recorded: number, total: number, outcome: string) =>
      `${recorded} of ${total} answers recorded, so the outcome is “${outcome}”.`,
  },
  note: "From a test run on hackathon night. The candidate is fictional and an LLM played the caller.",
} as const;
