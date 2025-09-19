
import { useState, useRef, useCallback, useEffect } from 'react';
import { TimerStatus, Lap } from '../types';

export const useTimer = () => {
  const [status, setStatus] = useState<TimerStatus>(() => {
    try {
      const saved = localStorage.getItem('timerStatus');
      return saved ? (JSON.parse(saved) as TimerStatus) : TimerStatus.STOPPED;
    } catch {
      return TimerStatus.STOPPED;
    }
  });

  const [elapsedTime, setElapsedTime] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('timerElapsedTime');
      return saved ? parseFloat(saved) : 0;
    } catch {
      return 0;
    }
  });

  const [laps, setLaps] = useState<Lap[]>(() => {
    try {
      const saved = localStorage.getItem('timerLaps');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  
  const [displayTime, setDisplayTime] = useState<number>(elapsedTime); 

  const requestRef = useRef<number>();
  const startTimeRef = useRef<number>(0);
  const lastLapTimeRef = useRef<number>(laps.length > 0 ? laps[0].totalTime : 0);
  
  useEffect(() => {
    try {
      localStorage.setItem('timerStatus', JSON.stringify(status));
      localStorage.setItem('timerElapsedTime', elapsedTime.toString());
      localStorage.setItem('timerLaps', JSON.stringify(laps));
    } catch (error) {
        console.error("Could not save to localStorage", error);
    }
  }, [status, elapsedTime, laps]);

  useEffect(() => {
    if (status === TimerStatus.RUNNING) {
      startTimeRef.current = Date.now();
      const animate = () => {
        setDisplayTime(elapsedTime + (Date.now() - startTimeRef.current));
        requestRef.current = requestAnimationFrame(animate);
      };
      requestRef.current = requestAnimationFrame(animate);
    } else {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
      setDisplayTime(elapsedTime);
    }
    
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, elapsedTime]);


  const handleStart = useCallback(() => {
    if (status !== TimerStatus.RUNNING) {
      setStatus(TimerStatus.RUNNING);
    }
  }, [status]);

  const handlePause = useCallback(() => {
    if (status === TimerStatus.RUNNING) {
      setElapsedTime(prev => prev + (Date.now() - startTimeRef.current));
      setStatus(TimerStatus.PAUSED);
    }
  }, [status]);

  const handleReset = useCallback(() => {
    setStatus(TimerStatus.STOPPED);
    setElapsedTime(0);
    setLaps([]);
    lastLapTimeRef.current = 0;
  }, []);

  const handleLap = useCallback(() => {
    if (status === TimerStatus.RUNNING) {
      const currentTotalTime = elapsedTime + (Date.now() - startTimeRef.current);
      const lapTime = currentTotalTime - lastLapTimeRef.current;
      
      const newLap: Lap = {
        lapNumber: laps.length + 1,
        lapTime: lapTime,
        totalTime: currentTotalTime,
      };
      
      setLaps(prevLaps => [newLap, ...prevLaps]);
      lastLapTimeRef.current = currentTotalTime;
    }
  }, [status, elapsedTime, laps.length]);

  return {
    status,
    displayTime,
    laps,
    handleStart,
    handlePause,
    handleReset,
    handleLap,
  };
};
