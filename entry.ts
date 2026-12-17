// Grandma's Funniest One-Liner (make.fun entry).
//
// One line, at most 120 characters: the funniest message a grandma would
// send. Chosen by an 18-candidate elimination bracket (see CANDIDATES.md
// in the work directory) against the judge's published criteria in order:
// 1. It is really a one-line text a grandma would send: addressed to her
//    grandchild ("sweetheart"), reporting something she has already done,
//    and signed off the way grandmas sign texts: "Love, Grandma".
// 2. The joke lands on a turn: the matchmaking is not a threat or a plan,
//    three casseroles are already in her freezer. The mischief is done.
// 3. It sounds like her: church ladies, casseroles, a stocked freezer,
//    and gentle mischief rather than a put-down.
// 4. It works in a single read: setup, escalation, sign-off, no decoding.
// 5. It is fresh: a specific number and a specific appliance instead of a
//    stock grandma punchline, and it avoids the field's visible tropes
//    (Wi-Fi passwords in cookbooks, $50 checks, bingo and dating apps).
//
// Deterministic and self-contained: no network, no randomness, no secrets.

export const ENTRY: string =
  "I told the church ladies you're single, sweetheart. Three casseroles are already in my freezer. Love, Grandma";

// Measured length of the champion line, exported so tests and the README
// quote the same number the gate sees (109 of the 120 allowed).
export const ENTRY_LENGTH: number = [...ENTRY].length;

// Gate guard: the sealed scorer accepts UTF-8 text of 1 to 120 characters,
// not only white space. Fail loudly rather than emit an invalid entry if
// the line is ever edited outside that window. Leading or trailing space
// is also rejected: it would spend gate characters on nothing and make
// the text look mistyped rather than grandmotherly.
export function validateEntry(line: string): string {
  const length = [...line].length;
  if (length < 1 || length > 120) {
    throw new Error(`entry length ${length} outside 1-120 gate`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing space");
  }
  return line;
}
