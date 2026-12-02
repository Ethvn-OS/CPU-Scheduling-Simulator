import { formatNumber } from '../results/formatNumber'
import type { ScheduleSummary } from '../results/summary'
import type { ProcessInput, ScheduleResult } from '../types/scheduling'

type MetricCalculationsProps = {
  result: ScheduleResult
  processes: ProcessInput[]
  summary: ScheduleSummary
}

function displayedAnswer(value: number): string {
  const formatted = formatNumber(value)
  return `${Number(formatted) === value ? '=' : '≈'} ${formatted}`
}

export function MetricCalculations({ result, processes, summary }: MetricCalculationsProps) {
  const processById = new Map(processes.map((process) => [process.id, process]))
  const turnaroundTerms = result.metrics.map((metric) => metric.turnaroundTime).join(' + ')
  const waitingTerms = result.metrics.map((metric) => metric.waitingTime).join(' + ')

  return (
    <details className="metric-calculations">
      <summary>How are these metrics calculated?</summary>
      <div className="metric-calculations__content">
        <p className="metric-calculations__note">
          Each process has one CPU burst and no I/O-blocking time. Completion time is the end of
          its final CPU interval, including the final slice in Round Robin.
        </p>

        <div className="calculation-table-wrap">
          <table className="calculation-table">
            <caption>Per-process calculations</caption>
            <thead>
              <tr>
                <th>Process</th>
                <th>Turnaround = Completion − Arrival</th>
                <th>Waiting = Turnaround − Burst</th>
              </tr>
            </thead>
            <tbody>
              {result.metrics.map((metric) => {
                const process = processById.get(metric.processId)
                return (
                  <tr key={metric.processId}>
                    <th scope="row">{metric.processId}</th>
                    <td>{metric.completionTime} − {process?.arrivalTime ?? '—'} = {metric.turnaroundTime}</td>
                    <td>{metric.turnaroundTime} − {process?.burstTime ?? '—'} = {metric.waitingTime}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <section className="calculation-step" aria-label="Average turnaround calculation">
          <h3>Average turnaround time</h3>
          <p>Average turnaround = Sum of turnaround times ÷ Number of processes</p>
          {summary.processCount > 0 ? (
            <p className="calculation-equation">
              ({turnaroundTerms}) ÷ {summary.processCount} = {summary.totalTurnaroundTime} ÷ {summary.processCount}{' '}
              {displayedAnswer(summary.averageTurnaroundTime)} time units
            </p>
          ) : <p>No completed processes to average.</p>}
        </section>

        <section className="calculation-step" aria-label="Average waiting calculation">
          <h3>Average waiting time</h3>
          <p>Average waiting = Sum of waiting times ÷ Number of processes</p>
          {summary.processCount > 0 ? (
            <p className="calculation-equation">
              ({waitingTerms}) ÷ {summary.processCount} = {summary.totalWaitingTime} ÷ {summary.processCount}{' '}
              {displayedAnswer(summary.averageWaitingTime)} time units
            </p>
          ) : <p>No completed processes to average.</p>}
          <p className="metric-calculations__note">
            Processes with zero waiting time are included in the count. Answers are rounded for
            display only; calculations use the full values.
          </p>
        </section>

        <section className="calculation-step" aria-label="CPU utilization calculation">
          <h3>CPU utilization</h3>
          <p>CPU utilization = (Busy time ÷ Total elapsed time) × 100</p>
          <dl className="calculation-times">
            <div><dt>Busy time</dt><dd>{summary.busyTime} time units</dd></div>
            <div><dt>Idle time</dt><dd>{summary.idleTime} time units</dd></div>
            <div><dt>Total elapsed time</dt><dd>{summary.totalElapsedTime} time units</dd></div>
          </dl>
          {summary.totalElapsedTime > 0 ? (
            <p className="calculation-equation">
              ({summary.busyTime} ÷ {summary.totalElapsedTime}) × 100 {displayedAnswer(summary.cpuUtilization)}%
            </p>
          ) : <p>No elapsed time available for utilization.</p>}
          <p className="metric-calculations__note">
            Busy time is the sum of non-idle CPU intervals. Elapsed time runs from time 0 to final
            completion, including initial and intermediate idle periods. Context-switch time cost
            is not simulated.
          </p>
        </section>
      </div>
    </details>
  )
}
