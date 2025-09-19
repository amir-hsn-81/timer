
import React from 'react';
import { Lap } from '../types';
import { formatTime } from '../utils/time';

interface LapListProps {
  laps: Lap[];
}

const LapList: React.FC<LapListProps> = ({ laps }) => {
  if (laps.length === 0) {
    return <div className="h-64 mt-8"></div>; // Placeholder to maintain layout
  }

  const findLapPace = () => {
    if (laps.length < 2) return { fastest: -1, slowest: -1 };
    const lapTimes = laps.map(l => l.lapTime);
    const fastest = Math.min(...lapTimes);
    const slowest = Math.max(...lapTimes);
    return { fastest, slowest };
  };

  const { fastest, slowest } = findLapPace();

  return (
    <div className="w-full max-w-md mx-auto mt-8 self-stretch">
      <div className="max-h-64 overflow-y-auto px-2 rounded-lg bg-gray-800/50 border border-gray-700/50 backdrop-blur-sm">
        <ul className="divide-y divide-gray-700">
          {laps.map((lap) => {
            let textColor = 'text-gray-100';
            if (laps.length >= 2) {
              if (lap.lapTime === fastest) textColor = 'text-green-400';
              if (lap.lapTime === slowest) textColor = 'text-red-400';
            }

            return (
              <li key={lap.lapNumber} className="flex justify-between items-center py-3 px-2 text-lg">
                <span className="text-gray-400">دور {lap.lapNumber}</span>
                <span className={`font-mono ${textColor}`}>{formatTime(lap.lapTime)}</span>
                <span className="font-mono text-gray-300">{formatTime(lap.totalTime)}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default LapList;
