 import React, { useEffect } from 'react';
import '../styles/theme.css';
import { logEvent } from '../utils/log';  

const StatisticsPage = () => {
  useEffect(() => {
    logEvent('frontend', 'info', 'page', 'Statistics page loaded');
  }, []);

  const stats = [
    {
      shortUrl: 'http://localhost:3000/xyz123',
      originalUrl: 'https://example.com',
      createdAt: '2025-08-05T10:00:00Z',
      expiresAt: '2025-08-05T10:30:00Z',
      clickCount: 5,
      clickDetails: [
        { time: '2025-08-05T10:05:00Z', source: 'browser', location: 'India' },
        { time: '2025-08-05T10:10:00Z', source: 'email', location: 'India' }
      ]
    }
  ];

  return (
    <div className="container">
      <div className="card">
        <h1 className="heading">📊 Statistics</h1>
        {stats.map((stat, index) => (
          <div key={index} className="stat-block">
            <p><strong>Short URL:</strong> <a className="link" href={stat.shortUrl} target="_blank" rel="noopener noreferrer">{stat.shortUrl}</a></p>
            <p><strong>Original URL:</strong> <span className="dimmed">{stat.originalUrl}</span></p>
            <p><strong>Created At:</strong> {new Date(stat.createdAt).toLocaleString()}</p>
            <p><strong>Expires At:</strong> {new Date(stat.expiresAt).toLocaleString()}</p>
            <p><strong>Click Count:</strong> {stat.clickCount}</p>
            <h4>Click Details:</h4>
            <ul className="click-list">
              {stat.clickDetails.map((detail, i) => (
                <li key={i}>
                  <span className="click-time">{new Date(detail.time).toLocaleString()}</span> —
                  <span className="click-source"> {detail.source}</span> —
                  <span className="click-location"> {detail.location}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatisticsPage;
