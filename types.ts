
export enum TimerStatus {
  STOPPED = 'STOPPED',
  RUNNING = 'RUNNING',
  PAUSED = 'PAUSED',
}

export interface Lap {
  lapNumber: number;
  lapTime: number;
  totalTime: number;
}
