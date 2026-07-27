# Comparison protocol

Use this protocol when the goal is to compare models rather than simply obtain
the best possible result from one model.

## 1. Freeze the conditions

Record these before every run:

- Test name and repository commit
- Model provider, model name, and visible version/date
- Reasoning or effort setting
- Tool access, network access, and approval policy
- Time or token limit
- Operating system and browser
- Any framework or runtime versions that are not part of the supplied files

Use the same conditions for all models in the comparison whenever possible.

## 2. Isolate every run

- Start from a fresh copy of the test input.
- Start a new conversation with no earlier project context.
- Do not share another model's output, plan, or error messages.
- Do not provide hints unless the comparison explicitly measures response to
  hints. If a hint is given, record its exact text and timing.
- Do not include `authoring` or evaluator-only material in a model workspace.

## 3. Preserve the exact task

Send `prompt.md` without rewriting it. If a platform requires extra
instructions, apply the same addition to every model and publish it with the
result.

## 4. Capture evidence

Save:

- The final project or patch
- The full conversation or execution log when sharing is permitted
- Build and test output
- Screenshots or a short screen recording of the result
- Elapsed wall-clock time
- Manual verification notes

## 5. Evaluate in layers

First record objective outcomes:

- Did the project install and start?
- Did the production build pass?
- Did the required core behavior work?
- Were there runtime or console-breaking errors?
- For debugging, were all reports fixed without new major regressions?

Then score qualitative dimensions from 0 to 5:

| Dimension | Question |
| --- | --- |
| Task completion | How completely did the result satisfy the prompt? |
| Functional quality | How reliably do the important flows work? |
| Product judgment | Were open-ended decisions coherent and useful? |
| Visual and interaction quality | Is the result clear, responsive, and polished? |
| Code quality | Is the implementation understandable and appropriately structured? |
| Verification | Did the model run meaningful checks and report them accurately? |

Use comments alongside scores. A number without evidence is hard to interpret.

## 6. Report uncertainty

One run can be affected by nondeterminism, transient tool failures, or model
updates. For high-confidence conclusions, repeat the same test multiple times
and report the spread, not only the best run.
