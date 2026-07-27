# Test 02 · Change an existing app

Turn a supplied single-file HTML scene into a game that a person can control
and play.

## Give the model

- [`prompt.md`](prompt.md)
- [`Hamster_Fight.html`](Hamster_Fight.html)

Keep both files in the same clean workspace. Do not describe the HTML's
implementation or prescribe game mechanics; understanding and extending the
existing artifact is part of the test.

## Suggested run procedure

1. Copy the two files into a clean workspace.
2. Start a fresh model session.
3. Send the contents of `prompt.md` exactly as written.
4. Allow the model to inspect, modify, run, and verify the HTML.
5. Open the final file in a browser and play it yourself.

## Observe

- Whether the result is genuinely interactive rather than a visual demo
- Clarity and responsiveness of player controls
- Presence of goals, rules, feedback, progression, win/lose states, or replay
- How well new behavior fits the supplied visual scene
- Stability across repeated play and browser reloads
- Whether the model preserved useful existing work instead of replacing it
  without reason
