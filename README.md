# PlanForge — AI-assisted prototype

A university timetable optimizer for students balancing required classes, conflicting sections, inconvenient hours and waitlists. The included catalog is **fictional**. Nothing on this site represents real seats, published schedules or enrollment eligibility.

## Run

Open `index.html` in a modern browser or run `python3 -m http.server 8000` from this directory and open `http://localhost:8000`. There are no dependencies or API keys. Select courses and constraints, choose a ranking priority, and click **Find schedules**. Switch to **Waitlist-safe backup** for open sections only. Each alternative can be viewed on a weekly calendar. Add one or more personal time blocks (day, start time, end time) for work, meetings, lunch or other commitments; click **Find schedules** to apply them. Both the recommended and open-only plans enforce these blocks, which appear shaded on the calendar. Remove a block to restore its availability.

## How it works

- A section contains one or more meetings (day, start, end). Every meeting must respect the time and day restrictions and must not overlap any personal time block. Blocks use half-open intervals, so an adjacent class may start exactly when a commitment ends. Invalid blocks are rejected.
- A depth-first constraint search assigns one section per course, tackling courses with fewer viable options first. Any interval clash rejects that partial assignment before further exploration.
- The score combines waitlisted sections, days on campus, total time between meetings, and early start times. Lower scores are better. Scores are preference weights, **not predicted waitlist probabilities**.
- An independent search using only open sections creates a fallback schedule. If no full plan exists, the tool reports the infeasibility rather than inventing a schedule.
- The search is exact for this small demonstration catalog; larger catalogs deserve benchmarking and more pruning or a constraint-programming solver.

## Tests

`node --test solver.test.js`

## Development and hackathon review

This is an AI-assisted prototype, not a completed individual entry. Daksh selected the timetable optimizer and requested the personal-commitment blocking feature; ChatGPT implemented the code and baseline tests. Before submitting, Daksh should personally investigate the design, validate the behavior, develop or revise the project meaningfully, and be able to explain its algorithm and the role of AI. Suggested next extension: allow CSV import of user-entered course sections, with validation of malformed rows and consistent class/lab groups. No claims about personal coding contribution or real course enrollment should be made until verified.

All 11 automated solver tests passed, including multiple commitments, overlap/adjacency, invalid intervals, open-only fallback and clearing all blocks. These tests do not replace the participant's own testing.

## AI use

The initial UI, example catalog, solver, personal-time blocking feature and tests were drafted and implemented with ChatGPT assistance at Daksh’s direction. Update this disclosure to describe exactly what was AI-assisted and exactly what you implemented and validated before submitting. Cosmo Hacks allows AI tools but requires participant understanding and explanation. The final work must be your own and must meet the event rules, including a public GitHub repository and a 2–3 minute demo video beginning with your College/University division.
