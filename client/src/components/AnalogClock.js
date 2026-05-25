import React, { useState, useEffect } from 'react';
import './AnalogClock.css';

function AnalogClock({ timezone = 'Asia/Jakarta' }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getTimeInTimezone = (date, timezone) => {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: timezone
      });
      const parts = formatter.formatToParts(date);
      const hour = parseInt(parts.find(p => p.type === 'hour').value);
      const minute = parseInt(parts.find(p => p.type === 'minute').value);
      const second = parseInt(parts.find(p => p.type === 'second').value);
      return { hour, minute, second };
    } catch (error) {
      return { hour: 0, minute: 0, second: 0 };
    }
  };

  const { hour, minute, second } = getTimeInTimezone(time, timezone);

  // Calculate angles for clock hands
  const secondAngle = (second / 60) * 360;
  const minuteAngle = (minute / 60) * 360 + (second / 60) * 6;
  const hourAngle = ((hour % 12) / 12) * 360 + (minute / 60) * 30;

  return (
    <div className="analog-clock">
      <div className="clock-face">
        {/* Hour markers */}
        {[...Array(12)].map((_, i) => {
          const angle = (i * 30 - 90) * (Math.PI / 180);
          const x = 50 + 40 * Math.cos(angle);
          const y = 50 + 40 * Math.sin(angle);
          return (
            <div
              key={i}
              className="hour-marker"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              {i === 0 ? 12 : i}
            </div>
          );
        })}

        {/* Clock hands */}
        {/* Hour hand */}
        <div
          className="hand hour-hand"
          style={{ transform: `rotate(${hourAngle}deg)` }}
        />

        {/* Minute hand */}
        <div
          className="hand minute-hand"
          style={{ transform: `rotate(${minuteAngle}deg)` }}
        />

        {/* Second hand */}
        <div
          className="hand second-hand"
          style={{ transform: `rotate(${secondAngle}deg)` }}
        />

        {/* Center dot */}
        <div className="clock-center" />
      </div>
    </div>
  );
}

export default AnalogClock;