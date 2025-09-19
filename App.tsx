
import React from 'react';
import { useTimer } from './hooks/useTimer';
import { TimerStatus } from './types';
import TimerDisplay from './components/TimerDisplay';
import ControlButton from './components/ControlButton';
import LapList from './components/LapList';

const App: React.FC = () => {
  const {
    status,
    displayTime,
    laps,
    handleStart,
    handlePause,
    handleReset,
    handleLap,
  } = useTimer();

  const isRunning = status === TimerStatus.RUNNING;
  const isStopped = status === TimerStatus.STOPPED;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-gray-100 flex flex-col items-center justify-between p-4 selection:bg-teal-500/30">
      <main className="flex flex-col items-center justify-center w-full flex-grow">
        
        <div className="w-full max-w-md mx-auto p-6 bg-gray-800/30 rounded-2xl shadow-2xl border border-gray-700/50 backdrop-blur-sm">
            <TimerDisplay time={displayTime} />

            <div className="flex justify-between items-center gap-x-6 w-full max-w-xs mx-auto mt-8">
              <ControlButton
                onClick={isRunning ? handleLap : handleReset}
                className="bg-gray-700 border-gray-600 text-gray-200 focus:ring-gray-500"
                disabled={isStopped && displayTime === 0}
              >
                {isRunning ? 'دور' : 'ریست'}
              </ControlButton>
              
              <ControlButton
                onClick={isRunning ? handlePause : handleStart}
                className={
                  isRunning
                    ? 'bg-red-700/80 border-red-600 text-red-100 focus:ring-red-500'
                    : 'bg-green-600/80 border-green-500 text-green-100 focus:ring-green-400'
                }
              >
                {isRunning ? 'توقف' : 'شروع'}
              </ControlButton>
            </div>
        </div>

        <LapList laps={laps} />
      </main>
      <footer className="py-4 text-center text-gray-600 text-sm">
        ساخته شده با ❤️ برای شما
      </footer>
    </div>
  );
};

export default App;
