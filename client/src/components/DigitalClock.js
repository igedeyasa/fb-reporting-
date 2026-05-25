import React, { useState, useEffect } from 'react';
import './DigitalClock.css';

function DigitalClock() {
  const [time, setTime] = useState(new Date());

  // List of timezones
  const timezones = [
    { name: 'Jakarta (WIB)', timezone: 'Asia/Jakarta', offset: '+7' },
    { name: 'Bangkok (ICT)', timezone: 'Asia/Bangkok', offset: '+7' },
    { name: 'Singapore (SGT)', timezone: 'Asia/Singapore', offset: '+8' },
    { name: 'Hong Kong (HKT)', timezone: 'Asia/Hong_Kong', offset: '+8' },
    { name: 'Tokyo (JST)', timezone: 'Asia/Tokyo', offset: '+9' },
    { name: 'Sydney (AEDT)', timezone: 'Australia/Sydney', offset: '+11' },
    { name: 'Dubai (GST)', timezone: 'Asia/Dubai', offset: '+4' },
    { name: 'London (GMT)', timezone: 'Europe/London', offset: '±0' },
    { name: 'Paris (CET)', timezone: 'Europe/Paris', offset: '+1' },
    { name: 'New York (EST)', timezone: 'America/New_York', offset: '-5' },
    { name: 'Los Angeles (PST)', timezone: 'America/Los_Angeles', offset: '-8' },
    { name: 'São Paulo (BRT)', timezone: 'America/Sao_Paulo', offset: '-3' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (date, timezone) => {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: timezone
      });
      return formatter.format(date);
    } catch (error) {
      return 'N/A';
    }
  };

  const formatDate = (date, timezone) => {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: timezone
      });
      return formatter.format(date);
    } catch (error) {
      return 'N/A';
    }
  };

  return (
    <div className="digital-clock-container">
      <div className="clock-header">
        <h1>🕐 World Clock</h1>
        <p className="clock-subtitle">Current time in different timezones</p>
      </div>

      <div className="clock-grid">
        {timezones.map((tz, index) => (
          <div key={index} className="clock-card">
            <div className="clock-card-header">
              <h3 className="timezone-name">{tz.name}</h3>
              <span className="timezone-offset">{tz.offset}</span>
            </div>
            <div className="clock-time">
              {formatTime(time, tz.timezone)}
            </div>
            <div className="clock-date">
              {formatDate(time, tz.timezone)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DigitalClock;