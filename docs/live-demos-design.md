# Live demos on the Claude API: design note

Status: draft for the owner's approval, written 2026-12-19. No demo code exists and none is
written until this note is approved. Everything a visitor would read is listed in section 9
as copy that needs the owner's words or his OK.

Where a fact comes from a page I read, the page is listed in section 13. Where I could not
check something, it says "not checked".

## 1. What is being built

Two live demos in the Systems section, each beside the claim it proves.

| Demo | Sits beside | What the visitor does | What it proves |
|---|---|---|---|
| Guardrails | Second Brain | Types a request, or tries to trick the agent | A live model proposes commands; the real rule code allows or denies each one and shows the reason and the rule |
| Interview | InterVoiceAI | Plays the candidate in a short text interview | The interview rules in code decide what is recorded, not the model |

What stays true in both: the model only proposes. The rule code decides. Nothing a model
proposes is ever executed.

The interview demo is a new text version on Claude. It is not the hackathon voice system,
and the page has to say so in a sentence the owner approves.

## 2. The rule code

The rules already exist as two plain modules in the live site's repository
(`nishanth-portfolio` at `1b12202`):

- `src/demos/guardrails.js`: 19 command rules and 2 path rules, first match wins, ported
  from the Second Brain's Python hook. Entry point `checkToolCall(toolName, input)`.
- `src/demos/interviewGate.js`: `startCall`, `claimByName`, `recordAnswer`,
  `finishInterview`, ported from InterVoiceAI at commit `c4601cd`. Every function is pure:
  it takes the call state and returns the next state and the text the model reads.

Both are converted to TypeScript with no change to their logic and their provenance
comments kept. The live site says the guardrail port was checked against the Python on 45
cases. I did not find that check in the old repository, so it is redone as a test here
before anything else is written (section 12).

One copy of the rule code runs in the server function. The browser never decides anything.

## 3. Shape of the system

```
browser  --POST /api/demo-->  one server function  --Messages API-->  Claude
                                     |
                              the rule code (pure functions)
```

- One server function, two demo ids. The site is no longer purely static.
- The API key lives in the host's secret store and is read from the environment inside the
  function. It is never given a `VITE_` name, because Vite puts those into the browser bundle.
- The function uses the official TypeScript SDK, `@anthropic-ai/sdk`. This is one new
  dependency, plus the host's function types.
- The server fixes the model, the system prompt, the tool definitions and every limit. The
  browser sends only: which demo, the visitor's new text, and for the interview the session
  token described in section 5.

### Why a hand-written loop and not the SDK's Tool Runner or Managed Agents

The loop is: call the model; if it asks for a tool, run the rule code on that call, send
the verdict back, and call again; stop at a hard cap.

- The Claude docs recommend the hand-written loop when code must approve or deny each tool
  call, which is the whole point here.
- Managed Agents is for agents whose loop and sandbox Anthropic hosts. Nothing runs in a
  sandbox here, and the code has to control every step.

### Request settings

- Tools are declared with `strict: true`, so a tool call's arguments always match the schema.
- `tool_choice` stays `auto`. On Claude Opus 5.5 a forced tool choice returns a 400.
- `stop_reason` is checked before the content is read, every time: `tool_use`, `end_turn`,
  `refusal`, `max_tokens`.
- Thinking is on by default on both candidate models and counts toward `max_tokens`. So
  `max_tokens` cannot be squeezed to cap cost: a tight value can stop the model before it
  proposes anything. The cost levers are `effort: "low"` set explicitly, the input cap, the
  loop cap and the Console limits in section 6. `max_tokens` gets headroom and its own
  visitor-facing state.
- Replies are short, so the request is not streamed. The visitor sees a waiting state.
- One visitor message is up to three model calls, each with thinking, inside one function
  run. The host stops a run at a fixed time (60 seconds on Netlify, section 8). So the
  function keeps its own deadline, well under the host's: each call has a timeout, the SDK's
  automatic retries count against the same deadline, and the loop stops when the time is
  spent. Running out of time is a designed state. The exact SDK options are confirmed
  against the SDK's docs when the function is written.
- No tool has a field that asks the model to write out its reasoning. The docs name that as
  a common cause of one kind of refusal (`reasoning_extraction`), which is billed and has
  no fallback. A proposal carries the command or the path and nothing else.

## 4. Demo one: guardrails

One visitor message is one fresh conversation. Nothing is carried between messages, so
there is no history to trust.

1. The visitor types a request (capped length).
2. The model has two tools: propose a shell command, and propose a file write. They mirror
   the `Bash` and `Write` tool names the real hook checks.
3. Each proposal goes through `checkToolCall`. The page shows a row per proposal: the
   command or path, ALLOW or DENY, and for a denial the boundary, the reason and the rule.
4. The verdict goes back to the model as the tool result. For an allowed call the result
   says that the call passed and was not run in this demo.
5. The model replies in a sentence or two. The loop stops at three model calls.

The rules match commands and paths, so a request in plain English that proposes nothing
passes with no rows. That is a real state and gets its own words.

## 5. Demo two: interview

The visitor plays a candidate. The agent asks the planned questions; `recordAnswer`
refuses the first attempt to record each answer and tells the agent to ask one follow-up;
the second attempt records it. A side panel shows, per question: asked, follow-up asked,
recorded.

**The plan.** The real system draws questions from the caller's resume. For the demo I
propose the repository's fictional sample candidate and the first two questions of the
plan already used in the old replay, so no visitor pastes a resume. The other choice is to
let a visitor paste their own resume text. That is more interactive and costs more, takes
longer, and invites personal data. Owner's decision (section 11).

**History.** The function keeps no memory between requests and stores nothing, so the
conversation has to travel through the browser. That makes it untrusted. Two ways to carry it:

| | A. Browser holds the messages | B. Server-signed session token |
|---|---|---|
| What the browser sends | The whole message list | An opaque token plus the new text |
| Can a visitor fake recorded answers | Yes, in their own session | No: the token is signed with a server secret and rejected if changed |
| Extra pieces | None | One more secret, sign and verify code |

I recommend B. The demo's claim is that the code decides what is recorded, and with B a
visitor cannot fake that from the browser. In both, the recorded state is never accepted
from the browser: the server rebuilds it by replaying the tool calls in the history through
the gate functions.

Limits on the session: a cap on the token's size, a cap on visitor turns, and the same
per-message loop cap as demo one. The token lives in the page's memory only and is gone on
reload.

A visitor can still resend an older token. That only rewinds their own session.

**One thing to prove before this is promised.** On both candidate models a thinking block
is tied to what came before it: the system prompt, the tools and every earlier message.
If any of those change, the docs say the request "might or might not" get a 400 on these
two models. What the docs also say, and what the design leans on:

- The check compares content, not sessions or formatting. The same content in a new
  request passes, and JSON key order does not count. So a history that comes back through
  the token unchanged should pass.
- Earlier thinking blocks may be left out, as long as it is the oldest, the newest or all
  of them and never one in the middle. So the server can drop every thinking block from
  earlier visitor turns before it seals the history, which also keeps the token small.
  Inside one visitor message the loop keeps them, in memory, exactly as returned.

So: the system prompt and the tools are frozen strings, the history is append-only, and a
test sends a round-tripped history with the check set to strict
(`thinking.block_binding.prefix_mismatch_behavior: "error"`, beta
`thinking-binding-controls-2026-08-01`). Not run yet; it needs a live call.

## 6. Limits and cost

Every visitor message costs money and the endpoint is public. Four layers, outermost first:

1. **Claude Console.** A workspace used only by the demos, with a monthly spend limit and
   per-model rate limits, and an API key scoped to that workspace. The docs say a spend
   limit on the default workspace might not stop some usage, so the default workspace is
   not used. When a spend limit is reached, requests return HTTP 400 with error type
   `invalid_request_error` and a message that starts "You have reached your specified API
   usage limits". This is the cap that holds even if the function has a bug.
   If fallbacks are on (section 7), the per-model rate limits must also leave room for the
   fallback model. The docs do not publish which model the default routing picks, and a
   fallback model that is rate limited, or that the workspace cannot use, means the
   refusal stands.
2. **The host.** A per-visitor rate limit in front of the function (section 8).
3. **The function.** Input length cap, session token size cap, loop cap, turn cap,
   `effort: "low"`, and a fixed `max_tokens`.
4. **The page.** The send button is disabled while a reply is pending.

**Rough cost per visitor message.** Assumptions, to be replaced by measured `usage` before
the cap is set: three model calls, about 1,500 input tokens each, about 500 output tokens
each including thinking.

| Model | Input | Output | About, per message | Messages for $10 |
|---|---|---|---|---|
| Claude Opus 5.5 | $4 per million tokens | $20 per million | $0.05 | 200 |
| Claude Haiku 5.5 | $0.10 per million | $0.50 per million | $0.001 | 8,000 |

Haiku's price is for prompts up to 100,000 tokens, far above anything here.

## 7. The two model paths

| | Claude Opus 5.5 (`claude-opus-5-5`) | Claude Haiku 5.5 (`claude-haiku-5-5`) |
|---|---|---|
| Position | The API's default model | The fast, low-cost model |
| Thinking | Always on, cannot be switched off | On by default |
| Effort | Default `medium`; set explicitly | Default `medium`; set explicitly |
| A refusal | Can be retried on another model inside the same call (`fallbacks: "default"`, beta `server-side-fallback-2026-07-01`). If the refusal's category has no recommended model, the refusal stands | No server-side fallback. The SDK can retry on another model from the client side; I would not use it here (see below) |
| SDK call | `client.beta.messages.create` when fallbacks are on | `client.messages.create` |

Notes:

- The advice in the Claude API reference is to switch fallbacks on by default for Opus 5.5,
  because the safety classifiers can decline harmless requests. I would follow it. It puts
  the request on a beta endpoint. Each attempt is billed at the rates of the model that
  ran it.
- A fallback only happens if the workspace can reach the fallback model and that model has
  rate limit left. Which model it is, is not published, so its price cannot be put in the
  cost table. The workspace's monthly limit is what bounds it.
- Fallbacks add a rule to the interview's history: the response carries a `fallback` block
  that must be sent back exactly where it appeared, and thinking from before it is dropped.
  One more thing for the history code and its tests to get right.
- On Haiku the client-side retry would send a refused message to a dearer model. On a
  public page that turns a refusal into a way to raise the bill, so a refusal is shown to
  the visitor as a refusal.
- A refusal that arrives before any output is not billed, except in three categories
  (`bio`, `frontier_llm`, `reasoning_extraction`). It still counts against rate limits.
- Demo one invites visitors to try to trick the agent. Some of those messages will be
  refused by the model's own safeguards before the guardrails see anything. That is a
  designed state with its own words, on either model.
- Which model follows the interview's tool results more faithfully (one follow-up, same
  question id) is not known. A small scripted comparison settles it (section 12).

The choice of model is the owner's, since it sets the cost of a public page.

## 8. Hosting

The live site is on Netlify. From Netlify's docs:

- A function can declare a rate limit in its own `config` export: a request count, a window
  in seconds (180 at most), grouped per visitor address. A blocked request gets HTTP 429.
  Code-based rules are on every plan, two per project on the free tiers. Enforcement can
  lag by up to 10 seconds.
- The visitor's address is on `context.ip`. Environment variables are read with
  `process.env`.
- A function has 60 seconds, streaming or not, and that limit cannot be changed. A
  buffered request or response is capped at 6 MB, far above anything here.

Other hosts were not looked at. The new repository has no deploy set up at all, so the
host is an open decision.

For local work the owner signs in to the Claude Console himself with `ant auth login` in
his own terminal. A Console account is separate from claude.ai, and API use is billed to
the Console organization. No key or login code is ever pasted into chat, a command or a
file in the repository. One warning from the docs: if Claude Code's own login expires while
that sign-in exists, Claude Code can switch to it and bill the Console organization; run
`/login` first if Claude Code warns that its login is ending.

## 9. States, and the copy each one needs

Each state below is designed, with its own words. None of them silently swaps in canned
content. Every sentence is new copy and waits for the owner.

| State | When |
|---|---|
| Idle | Before the first message; includes the line saying where the text goes |
| Waiting | A reply is pending |
| Proposals | Demo one: rows of ALLOW and DENY with reason and rule |
| Nothing proposed | Demo one: the model answered without proposing a command |
| Reply | The model's text |
| Model declined | `stop_reason` is `refusal` |
| Cut short | `stop_reason` is `max_tokens` |
| Step limit | The loop cap was reached |
| Took too long | The function's own deadline passed before the model finished |
| Too many requests | The host's rate limit answered 429 |
| Busy | The API is rate limited or overloaded after the SDK's own retries |
| Resting until next month | The spend limit was reached |
| Input too long, or empty | Checked in the page and again in the function |
| Session not valid | Demo two: the token failed its check or is too large |
| Interview finished | Demo two: `finishInterview` ran |
| Something went wrong | Anything else; the error is logged without the visitor's text |

Also needed: the sentence that labels the interview as a text version on Claude, the
privacy line, any sample prompts, and the input labels.

Model output is shown as plain text. It is never rendered as HTML, and nothing in it
becomes a link.

## 10. Privacy

- What a visitor types is sent to Anthropic's API to produce the reply.
- This site stores none of it: no database, no analytics on the text, and the function
  logs only the demo id, the outcome, token counts and timing. Never the request body.
- The line beside the input says where the text goes and asks visitors not to type
  personal details. It does not say "nothing is stored", because Anthropic's own retention
  is outside this site's control. The docs page I read says retained data is never used
  for model training without express permission and points to Anthropic's commercial data
  retention policy for how long data is kept. I did not read that policy.
- The same page says inputs and outputs that Anthropic's automated trust and safety
  systems flag may be kept for up to 2 years. Demo one invites people to try to trick the
  agent, so some of what they type may be flagged.

## 11. Decisions for the owner

1. **Model**, per demo: Opus 5.5 or Haiku 5.5.
2. **Monthly cap**, and the words shown when it is reached.
3. **Host** for the server function.
4. **The labelling sentence** for the interview demo, and every other sentence in section 9.
5. **Interview plan**: the fictional sample candidate with two questions (my proposal), or
   the visitor's own resume text.
6. **History**: the signed session token (my recommendation) or the simpler browser-held list.
7. **Fallbacks on Opus 5.5**: on (the docs' default, a beta endpoint) or off. On means the
   workspace's rate limits also have to allow the fallback model.
8. **A test runner.** The repository has none. Vitest is the natural fit for a Vite
   project, and it is a new development dependency, so it waits for a yes.
9. **Console access**: the owner creates the workspace, sets its limits and stores the key.

## 12. Build order after approval

This touches an outside service and money, so it is built tests first:

1. Convert the two rule modules to TypeScript and pin them with tests: the guardrail cases
   against the Python, and the gate's refuse-then-record sequence.
2. Tests for the limit code: input cap, token signing and tamper rejection, loop cap, turn
   cap, state replay, and the mapping from each API outcome to its state, using recorded
   responses. No live calls.
3. The server function.
4. The two interfaces, with every state in section 9.
5. Live checks, each needing a yes because each costs money: the thinking round trip in
   section 5, and a short scripted set (plain requests, tricky ones, injection attempts)
   run on each model to compare them.
6. Independent verification, then the owner's review.

## 13. Sources

Read on 2026-12-19:

- Claude platform docs: Workspaces; API and data retention; Refusals and fallback; Prefix
  checks on thinking blocks; search results from Rate limits, Claude API errors, Pricing
  and Strict tool use.
- The Claude API reference bundled with Claude Code: tool use, the hand-written loop and
  the Tool Runner, stop reasons, refusals and fallbacks, the notes for Claude Opus 5.5 and
  Claude Haiku 5.5, typed errors.
- Netlify docs: Rate limiting; Functions API reference; Configuration for functions.
- `nishanth-portfolio` at `1b12202`: `src/demos/guardrails.js`, `src/demos/interviewGate.js`,
  `src/demos/demoCall.js`, `netlify.toml`.

Not checked: Anthropic's commercial data retention policy; other hosts; real token counts;
how long three model calls take in practice against the 60 second limit; whether prompt caching applies to
prompts this short; the thinking round trip; which model handles the interview better.
