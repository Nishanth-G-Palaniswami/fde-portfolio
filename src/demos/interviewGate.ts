// The interview rules from InterVoiceAI's src/my_agent.py at c4601cd, ported as pure
// functions: each takes the call's state and returns the next one. The text the model reads
// back is left out, since the page never shows it.

export type Question = { id: string; text: string };

export type ScriptStep =
  | { kind: "agent" | "candidate"; text: string }
  | { kind: "tool"; fn: "claim_by_name" }
  | { kind: "tool"; fn: "record_answer"; questionId: string; qualityHint: string }
  | { kind: "tool"; fn: "finish_interview" };

export type Answer = { questionId: string; followUpRequested: boolean; recorded: boolean };

export type CallState = {
  answers: readonly Answer[];
  outcome: "completed" | "stopped" | null;
};

export type Frame = { step: ScriptStep; state: CallState; refused: boolean };

/** An answer is refused the first time, until the agent has asked one follow-up. */
function recordAnswer(state: CallState, questionId: string, qualityHint: string) {
  const answer = state.answers.find((a) => a.questionId === questionId);
  if (!answer) throw new Error(`Unknown question "${questionId}"`);
  const refused = !answer.followUpRequested && qualityHint !== "no_answer";
  const next: Answer = refused
    ? { ...answer, followUpRequested: true }
    : { ...answer, recorded: true };
  return {
    state: { ...state, answers: state.answers.map((a) => (a === answer ? next : a)) },
    refused,
  };
}

function applyStep(state: CallState, step: ScriptStep, plan: readonly Question[]) {
  if (step.kind !== "tool") return { state, refused: false };
  switch (step.fn) {
    case "claim_by_name":
      return {
        state: {
          ...state,
          answers: plan.map((q) => ({
            questionId: q.id,
            followUpRequested: false,
            recorded: false,
          })),
        },
        refused: false,
      };
    case "record_answer":
      return recordAnswer(state, step.questionId, step.qualityHint);
    case "finish_interview": {
      // Always saves; "completed" only when every answer is recorded.
      const done = state.answers.every((a) => a.recorded);
      const outcome: CallState["outcome"] = done ? "completed" : "stopped";
      return { state: { ...state, outcome }, refused: false };
    }
  }
}

/** Plays the whole script through the rules and keeps the state after every step. */
export function playScript(script: readonly ScriptStep[], plan: readonly Question[]): Frame[] {
  let state: CallState = { answers: [], outcome: null };
  return script.map((step) => {
    const out = applyStep(state, step, plan);
    state = out.state;
    return { step, ...out };
  });
}
