# CPU Scheduling Simulator

An interactive Operating Systems final project built with React, TypeScript, and Vite. It will simulate FCFS, non-preemptive SJF, and Round Robin CPU scheduling.

## Commands

```powershell
npm install
npm run dev
npm run build
npm run lint
npm test
```

## Project Phases

1. Foundation and navigable wireframes.
2. Test-driven FCFS, SJF, and Round Robin scheduling engine.
3. Manual process entry and validation.
4. Connect inputs and algorithms.
5. Gantt chart and performance metrics.
6. Accessibility, responsive polish, and defense preparation.

## Scheduling Assumptions

- FCFS selects by arrival time; equal arrivals preserve original input order.
- SJF selects the shortest arrived job when the CPU is available. Ties resolve by arrival time, then original input order.
- Round Robin enqueues by arrival time. At a quantum boundary, newly arrived processes enter the ready queue before the unfinished process is re-enqueued.
- CPU idle periods will appear explicitly in the execution timeline.

## Metrics

- Turnaround time = completion time - arrival time
- Waiting time = turnaround time - burst time
- Each average = sum of the per-process values / number of processes
- CPU utilization = busy time / total elapsed time * 100

After running a simulation, expand **How are these metrics calculated?** beneath
the summary cards to see per-process equations, average substitutions, and busy,
idle, and elapsed time totals for that run. Elapsed time starts at time 0 and
includes initial idle periods. The model uses one CPU burst per process, with
no I/O-blocking periods or simulated context-switch time cost.

## Verification and Input Limits

The GUI accepts up to 100 processes, arrival and burst values up to 1,000,000,
and a combined CPU burst time up to 1,000,000 time units. Values must be safe
integers; arrivals can be zero, while bursts and the Round Robin quantum must
be positive. A Round Robin run is limited to 10,000 CPU slices; increase the
quantum if this limit is exceeded. Enter processes directly in the input table;
validation runs before scheduling begins.

See [VERIFICATION.md](VERIFICATION.md) for automated coverage, hand-calculated
expected results, and the browser walkthrough for the progress-report screenshot.
