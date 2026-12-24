# PlanForge — AI-assisted prototype

A university timetable optimizer for students balancing required classes, conflicting sections, inconvenient hours and waitlists. The included catalog is **fictional**. Nothing on this site represents real seats, published schedules or enrollment eligibility.

## Run

Open `index.html` in a modern browser or run `python3 -m http.server 8000` from this directory and open `http://localhost:8000`. There are no dependencies or API keys. Select courses and constraints, choose a ranking priority, and click **Find schedules**. Switch to **Waitlist-safe backup** for open sections only. Each alternative can be viewed on a weekly calendar.

## How it works

- A section contains one or more meetings (day, start, end). All meetings have to be compatible with the time and day restrictions.
- A depth-first constraint search assigns one section per course, tackling courses with fewer viable options first. Any interval clash rejects that partial assignment before further exploration.
- The score combines waitlisted sections, days on campus, total time between meetings, and early start times. Lower scores are better. Scores are preference weights, **not predicted waitlist probabilities**.
- An independent search using only open sections creates a fallback schedule. If no full plan exists, the tool reports the infeasibility rather than inventing a schedule.
- The search is exact for this small demonstration catalog; larger catalogs deserve benchmarking and more pruning or a constraint-programming solver.

## Tests

`node --test solver.test.js`

## Daksh's development task before any hackathon submission

This is an AI-generated starter, not a completed personal hackathon entry. To make it your own project, implement at least one substantial extension (recommended: import a user-entered CSV of course sections and validate overlapping class/lab groups), verify with accurate publicly available data or a clearly labeled original sample, add regression tests for invalid rows and edge cases, compare the optimizer against a manually constructed plan, and record your own explanation. Work through the code and be able to explain the pruning and scoring; ask for help reviewing your implementation. No claims about personal contributions, real course availability, or results should be made until verified.

A great demo: show a normal recommended plan, simulate a selected waitlisted section disappearing, show a valid all-open backup, then explain the time/risk trade-off. Show how the new data-import feature empowers another student to use their own schedule.

## AI use

The initial UI, example catalog, solver and tests were drafted with AI assistance. Update this disclosure to describe exactly what was AI-assisted and exactly what you implemented and validated before submitting. Cosmo Hacks allows AI tools but requires participant understanding and explanation. The final work must be your own and must meet the event rules, including a public GitHub repository and a 2–3 minute demo video beginning with your College/University division.
