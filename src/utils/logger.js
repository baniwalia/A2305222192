export const logEvent = (eventType, details) => {
  const log = {
    eventType,
    details,
    timestamp: new Date().toISOString(),
  };

  const logs = JSON.parse(localStorage.getItem('logs')) || [];
  logs.push(log);
  localStorage.setItem('logs', JSON.stringify(logs));
};
