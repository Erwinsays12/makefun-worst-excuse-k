import { mkdirSync, writeFileSync } from "node:fs";

// Champion of a 12-candidate internal tournament, judged by the
// competition rubric (on-subject, funnier, specific, vivid, punchline):
// the autocorrect twist quotes the lost empathetic sentence and lands
// on "I respect its honesty" as the final beat.
const EXCUSE =
  "I typed a whole apology, but my phone autocorrected 'I understand completely' to k and I respect its honesty.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
