
import React from 'react';
import { formatTime } from '../utils/time';

interface TimerDisplayProps {
  time: number;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ time }) => {
  return (
    <div className="text-7xl md:text-8xl font-mono text-center my-4 tracking-tighter text-gray-100">
      {formatTime(time)}
    </div>
  );
};

export default TimerDisplay;
