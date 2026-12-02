import { describe, expect, it } from 'vitest'
import { calculateSummary } from './summary'

describe('calculateSummary', () => {
  it('calculates averages and system metrics from a completed schedule', () => {
    expect(calculateSummary({
      timeline: [
        { processId: null, startTime: 0, endTime: 2, reason: 'idle' },
        { processId: 'P1', startTime: 2, endTime: 5, reason: 'completed' },
        { processId: 'P2', startTime: 5, endTime: 7, reason: 'completed' },
      ],
      metrics: [
        { processId: 'P1', completionTime: 5, turnaroundTime: 3, waitingTime: 0 },
        { processId: 'P2', completionTime: 7, turnaroundTime: 6, waitingTime: 4 },
      ],
    })).toEqual({
      processCount: 2,
      totalTurnaroundTime: 9,
      totalWaitingTime: 4,
      totalElapsedTime: 7,
      busyTime: 5,
      idleTime: 2,
      averageTurnaroundTime: 4.5,
      averageWaitingTime: 2,
      cpuUtilization: expect.closeTo(71.42857142857143),
      throughput: expect.closeTo(0.2857142857142857),
      contextSwitches: 1,
    })
  })

  it('returns zero totals for an empty schedule', () => {
    expect(calculateSummary({ timeline: [], metrics: [] })).toEqual({
      processCount: 0,
      totalTurnaroundTime: 0,
      totalWaitingTime: 0,
      totalElapsedTime: 0,
      busyTime: 0,
      idleTime: 0,
      averageTurnaroundTime: 0,
      averageWaitingTime: 0,
      cpuUtilization: 0,
      throughput: 0,
      contextSwitches: 0,
    })
  })

  it('includes initial and intermediate idle time and counts repeated CPU slices as busy time', () => {
    expect(calculateSummary({
      timeline: [
        { processId: null, startTime: 0, endTime: 2, reason: 'idle' },
        { processId: 'A', startTime: 2, endTime: 4, reason: 'quantum-expired' },
        { processId: 'B', startTime: 4, endTime: 5, reason: 'completed' },
        { processId: 'A', startTime: 5, endTime: 6, reason: 'completed' },
        { processId: null, startTime: 6, endTime: 8, reason: 'idle' },
        { processId: 'C', startTime: 8, endTime: 10, reason: 'completed' },
      ],
      metrics: [
        { processId: 'A', completionTime: 6, turnaroundTime: 4, waitingTime: 1 },
        { processId: 'B', completionTime: 5, turnaroundTime: 2, waitingTime: 1 },
        { processId: 'C', completionTime: 10, turnaroundTime: 2, waitingTime: 0 },
      ],
    })).toMatchObject({
      processCount: 3,
      totalTurnaroundTime: 8,
      totalWaitingTime: 2,
      busyTime: 6,
      idleTime: 4,
      totalElapsedTime: 10,
      averageTurnaroundTime: expect.closeTo(8 / 3),
      averageWaitingTime: expect.closeTo(2 / 3),
      cpuUtilization: 60,
    })
  })
})
