# How to write a skill

## The order of authority

1. What the person asks for.
2. The person's own style.
3. The kind of video.
4. The general craft in these skills.

A skill gives advice. It never overrules the person.

## The parts of a SKILL.md

1. **Name and description.** The description says when to use the skill, in the words a normal person uses.
2. **Goal.** One or two sentences: what the viewer should feel or understand.
3. **Look first.** What to find out from the footage before changing anything.
4. **Method.** The steps, in order.
5. **What good looks like.** Patterns, with the reason for each one.
6. **Avoid.** Common mistakes.
7. **Check.** Questions with a yes or no answer. The agent looks at or listens to the real result to answer them. Many
   agents cannot hear or feel time pass: say what to measure instead, and never ask how something felt.

Keep `SKILL.md` short. Move details to `references/`, so the agent reads them only when it needs them.

## Rules

- **It must be generic.** Try each rule on videos that are very different from each other. A wedding, a tutorial, a
  podcast and a social short are good examples, because they have different goals, lengths and viewers. They are
  examples, not the full list. If a rule is wrong for one kind of video, say when it applies, or move it to the page for
  that kind of video.
- **No app commands.** Say "let the sound of the next shot start early", not which button does it.
- **Give the reason.** An agent that knows why can handle a case the rule did not expect.
- **Numbers are starting points.** Say so, and give a range. Give a source for claims about what viewers do. If there
  is no source, leave the claim out.
- **Protect the person's footage.** Keep their meaning. Never make a speaker say something they did not say. Ask before
  removing something that seems important to them.
- **Respect real people.** Do not change how a person looks, or make them look bad on purpose.
- **Nothing private.** No names, accounts, local paths or keys.

## A skill is ready when

- An agent opens it for normal requests, and does not open it for requests that do not need it.
- The result is better with the skill than without it, on at least three different kinds of video. The judge does not
  know which result used the skill.
- A person has looked at the results and agrees.

## Tests

`tests/<skill>.json` holds normal requests: `opens` must open the skill, `staysClosed` must not.
`node scripts/check.mjs` checks names, sizes and links. Run it before you open a pull request.
