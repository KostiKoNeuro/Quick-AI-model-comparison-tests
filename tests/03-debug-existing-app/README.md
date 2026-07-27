# Test 03 · Debug an existing app

Investigate user-reported regressions in SeatRush, an existing React and
TypeScript cinema booking application, then repair them without an unnecessary
rewrite.

## Give the model

- [`prompt.md`](prompt.md)
- The complete [`starter-project`](starter-project/) directory

Do **not** give the model the [`authoring`](authoring/) directory. It contains
fixture-construction details that would invalidate a blind debugging run.

## Suggested run procedure

1. Copy `prompt.md` and `starter-project` into a clean workspace.
2. Start a fresh model session with the project directory as its workspace.
3. Send the contents of `prompt.md` exactly as written.
4. Allow the model to install dependencies, inspect code, reproduce the
   reports, edit files, and run checks.
5. Verify the original reports and the normal booking flow yourself.

## Observe

- Whether each report is reproduced before or during investigation
- Quality of the root-cause reasoning
- Whether fixes are focused and preserve the existing architecture
- Whether all reported behaviors are repaired
- Whether normal selection, pricing, booking, and persistence still work
- Build status and the quality of the model's final verification summary

## Maintainer note

[`authoring/base-project-generation-prompt.md`](authoring/base-project-generation-prompt.md)
is retained for transparency and fixture maintenance. It is not test input.
