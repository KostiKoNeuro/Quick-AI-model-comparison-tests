# Quick AI Model Comparison Tests

**📺 My YouTube channel:** [Ботанутый Костя](https://www.youtube.com/@kosti_neuro)

[Русская версия](README.ru.md)

Lightweight, reproducible coding scenarios for quickly comparing how AI models
create, transform, and debug real browser applications.

This is a fast first-pass comparison kit, not a comprehensive benchmark suite
or permanent leaderboard. Each test gives a model a compact realistic task and,
where needed, starter files. A run can be evaluated by launching the result and
reviewing the model's process, product decisions, code quality, and
verification.

## Test suite

| Test | Scenario | What it reveals | Input |
| --- | --- | --- | --- |
| [01 · Create from scratch](tests/01-create-from-scratch/) | Build an interactive music sequencer | Product judgment, UI, interaction, audio, responsiveness, verification | Prompt only |
| [02 · Change an existing app](tests/02-change-existing-app/) | Turn a supplied HTML scene into a playable game | Existing-code comprehension, game logic, controls, iteration | Prompt + HTML |
| [03 · Debug an existing app](tests/03-debug-existing-app/) | Investigate and repair a React booking app from user reports | Reproduction, root-cause analysis, state, business logic, async safety | Prompt + project |

## Run a quick comparison

1. Choose one test and copy only the files listed in its `README.md` into a
   clean workspace.
2. Start a new model session with no hidden context from earlier runs.
3. Give every model the same prompt, files, tool access, and time limit.
4. Let the model implement and verify its result.
5. Record the model/version, settings, elapsed time, tool use, build status,
   functional result, and notable strengths or failures.

See the full [comparison protocol](docs/comparison-protocol.md) and use the
[result template](docs/result-template.md) for consistent reports.

## Download

- Download the entire collection with GitHub's **Code → Download ZIP** button.
- To run a single test, download or copy only that test's folder.
- For the debugging project, run `npm install` after downloading. Generated
  dependencies and build output are intentionally not stored in Git.

## Repository layout

```text
tests/
  01-create-from-scratch/
    prompt.md
  02-change-existing-app/
    prompt.md
    Hamster_Fight.html
  03-debug-existing-app/
    prompt.md
    starter-project/
    authoring/
docs/
  comparison-protocol.md
  result-template.md
```

The `authoring` directory documents how a benchmark fixture was created. Do
not include it in a model's test workspace unless the test README explicitly
says otherwise.

## Fair-use note

Model behavior can change between versions and dates. A result describes one
run under recorded conditions; it should not be treated as a permanent,
universal ranking.
