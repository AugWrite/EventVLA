# Website content and media sources

## Manuscript

The method description, model comparison, task images, and event-audit numbers follow the current EventVLA manuscript, *EventVLA: Where Actions Meet the World*.

The website reports the primary evaluation separately from the independent re-evaluation of the same checkpoint:

| Model | Macro task score | Binary success rate |
| --- | ---: | ---: |
| Base (π₀.₅) | 29.44 | 22.52% |
| Fixed–TCP (t+50) | 29.99 | 22.01% |
| EventVLA (G–next–mask) | 31.73 | 23.47% |
| EventVLA, independent re-evaluation | 32.34 | 23.77% |

The nine per-task scores match the manuscript's performance figure. EventVLA exceeds Base in seven categories and Fixed–TCP in seven categories; it exceeds both in five categories.

## Demonstration footage

`assets/hang-mugs-demonstration.mp4` presents synchronized head and left-wrist camera recordings of the same HangMugs demonstration used in the onset-versus-settling event analysis. The recording is 25 Hz. Camera views are placed side by side and encoded for web playback. The page's “Watch release” control seeks near the release at frames 493–505.

This footage illustrates a recorded demonstration, not an evaluation rollout or evidence of a learned policy's success rate. The video retains the original observations; no scene content was generated.

## Historical materials

The research backup contains implementation notes for fixed-future TCP prediction, event selection, horizon and tail handling, and onset ablations, as well as a research retrospective. These materials informed the explanatory organization of the page. Earlier experiment summaries are historical and are not substituted for the current manuscript's reported results.

The research notes, internal logs, infrastructure details, and unreleased implementation are not included in this website release.

## Nine-task rollout library

The film wall and task library use nine historical Fixed–TCP policy rollouts from the 60k checkpoint, recovered from the research backup's offline evaluation archive. These recordings are **not** rollouts of the EventVLA G–next–mask main checkpoint. The source archive's acceptance metadata identifies the policy as `Pi_05_ZD_FutureAuxiliary` with fixed-future TCP supervision.

The full videos preserve their original timing; the looping previews are excerpts, with reduced resolution and frame rate for web delivery. The player shows each recording's original success/failure outcome, including unsuccessful examples. Individual clips do not determine the aggregate results reported in the paper.

`site/assets/motion/manifest.json` records each clip's duration, excerpt range, recorded outcome, score, and source-file SHA-256 hash. Internal filesystem locations and infrastructure details are excluded from the public repository.

The opening uses six simultaneous, muted looping excerpts. Each opens a full-length controlled player. The library covers all nine categories and supports category filters. Reduced-motion preferences disable automatic playback; offscreen previews pause.
