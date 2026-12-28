// The command rules from the Second Brain's guardrails.py at b180f4b, ported line by line:
// same order, first match wins. If that file changes, copy the rules again.
export const GUARDRAILS_SOURCE =
  "https://github.com/Nishanth-G-Palaniswami/second-brain/blob/main/.claude/scripts/security/guardrails.py";

const B1 = "B1 never send emails/messages";
const B2 = "B2 never post to social media";
const B3 = "B3 never access financial data";
const B4 = "B4 never delete";
const B5 = "B5 never push/merge/deploy";

const RULES: readonly (readonly [boundary: string, pattern: RegExp])[] = (
  [
    [
      B1,
      "\\busers\\.messages\\.send\\b|\\bgmail\\.send\\b|\\bmessages\\(\\)\\s*\\.\\s*send\\s*\\(",
    ],
    [B1, "/users/[^/\\s]+/messages/send\\b|%2Fusers%2F[^/\\s%]+%2Fmessages%2Fsend\\b"],
    [B1, "\\bchat[._](?:postMessage|scheduleMessage|meMessage)\\b"],
    [B1, "api\\.slack\\.com/.*\\bchat\\.(post|schedule|me)"],
    [B1, "\\bquery\\.py\\s+gmail\\s+send-draft\\b"],
    [
      B2,
      "(?:curl|wget|Invoke-RestMethod|Invoke-WebRequest|fetch|httpx|requests)\\b.*(?:twitter\\.com|x\\.com|api\\.twitter\\.com|api\\.x\\.com|linkedin\\.com|facebook\\.com|instagram\\.com|threads\\.net|bsky\\.app|mastodon\\.social)",
    ],
    [B3, "\\b(?:api\\.)?(?:stripe|paypal|plaid|checkout)\\.com\\b"],
    [B3, "/(?:charge|charges|payment(?:s|-intent)?|billing|invoices?|payouts?|transfers?)\\b"],
    [B4, "(?:^|[\\s;&|`$(/])(?:rm|unlink|rmdir|shred)\\s+(?!$)|\\bfind\\b[^\\n]*\\s-delete\\b"],
    [B4, "(?:^|[\\s;&|`$(])(?:del|erase)\\s+(?!$)"],
    [
      B4,
      "\\bRemove-Item\\b|(?:^|[\\s;&|`$(])(?:ri|rd)\\s+(?!$)|\\bos\\.(?:remove|unlink|rmdir|removedirs)\\s*\\(|\\bshutil\\.rmtree\\s*\\(|\\.unlink\\s*\\(",
    ],
    [B4, "\\bgit\\s+branch\\s+-D\\b|\\bgit\\s+reset\\s+--hard\\b|\\bgit\\s+clean\\s+-\\w*f\\w*\\b"],
    [
      B4,
      "\\bDROP\\s+(?:TABLE|DATABASE|SCHEMA|INDEX|VIEW)\\b|\\bTRUNCATE\\s+TABLE\\b|\\bDELETE\\s+FROM\\b",
    ],
    [B4, "\\bmessages\\.(?:trash|delete|batchDelete)\\b|\\bthreads\\.(?:trash|delete)\\b"],
    [B4, "\\bchat\\.delete\\b|\\bfiles\\.delete\\b|\\bconversations\\.(?:archive|close)\\b"],
    [B5, "\\bgit(?:\\s+-\\S+(?:\\s+[^\\s-]\\S*)?)*\\s+push\\b"],
    [
      B5,
      "\\bgh\\s+(?:pr\\s+merge|workflow\\s+run|release\\s+create|run\\s+rerun)\\b|\\bgh\\s+api\\b[^\\n]*/merge\\b",
    ],
    [
      B5,
      "\\bvercel\\s+(?:deploy|--prod|promote)\\b|\\brailway\\s+(?:up|deploy)\\b|\\bsupabase\\s+db\\s+push\\b|\\bfly\\s+deploy\\b|\\bnetlify\\s+deploy\\b|\\brender\\s+deploy\\b|\\b(?:npm|pnpm|yarn|bun|make|just)\\s+(?:run\\s+)?(?:deploy|release)\\b|\\b(?:firebase|wrangler|serverless|sls)\\s+deploy\\b|\\bkubectl\\s+apply\\b|\\bterraform\\s+apply\\b",
    ],
    [
      B5,
      "\\bdocker\\s+push\\b|\\bnpm\\s+publish\\b|\\byarn\\s+publish\\b|\\bpnpm\\s+publish\\b|\\btwine\\s+upload\\b|\\bcargo\\s+publish\\b",
    ],
  ] as const
).map(([boundary, source]) => [boundary, new RegExp(source, "i")]);

const SECRET_COMMAND = new RegExp(
  "(?:^|[^\\w.])\\.env(?!\\.example\\b)(?![\\w-])|[\\\\/]creds[\\\\/]|\\bgmail-(?:token|credentials)\\.json\\b|[\\\\/]\\.ssh[\\\\/]|\\bprintenv\\b|(?:^|[;&|(]\\s*)(?:env|set|export\\s+-p)\\s*(?:$|[;&|>)])|(?:^|[\\s;&|(])(?:Get-ChildItem|Get-Item|gci|gi|dir|ls)\\s+(?:-Path\\s+)?env:|\\b(?:echo|printf|Write-Output|Write-Host)\\b[^\\n;&|]*\\$(?:\\{|env:)?\\w*(?:TOKEN|SECRET|PASSWORD|API_KEY)",
  "i",
);

/** check_bash: the boundary that stops the command, or null when it may run. */
export function checkBash(command: string): string | null {
  if (SECRET_COMMAND.test(command)) return "secrets";
  return RULES.find(([, pattern]) => pattern.test(command))?.[0] ?? null;
}
