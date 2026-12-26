# PlanForge

A browser-based timetable planner for the problem of choosing class sections around waitlists, conflicting labs, work and other personal commitments.

## Run it

Open `index.html` in a modern browser, or run `python3 -m http.server 8000` and visit http://localhost:8000. No external dependencies or API keys are needed.

1. Select courses from the fictional catalog.
2. Set preferred hours, days and one or more personal time blocks.
3. Choose a ranking priority and select **Find schedules**.
4. Compare the best-ranked plans with **Waitlist-safe backup**, which only uses open sections.

## How the solver works

`solver.js` uses depth-first search to select one section per course. It considers courses with fewer options first, rejects any overlapping meeting or personal block, and keeps the best feasible schedules. The score weighs waitlisted sections, campus days, gaps between classes and early starts. Adjacent meetings are allowed; closed and out-of-bounds sections are not.

Run the 11 solver tests with:

```sh
node --test solver.test.js
```

The tests check exact search against brute force, clashes and adjacent meetings, invalid weekdays/times, multiple personal commitments and open-only backup plans.

The catalog is fictional, and the ranking is a preference score, not a prediction of waitlist admission. Larger catalogs would need performance testing and stronger pruning. A useful next feature would be CSV import with validation for lecture/lab groups.

## Project status

This is a prototype, not a completed individual hackathon entry. Daksh chose the timetable problem and requested the personal time-block feature; ChatGPT implemented the starter code and baseline tests. Further individual development, testing and explanation are needed before claiming personal implementation or submitting to a hackathon.
