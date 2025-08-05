 
export async function logEvent(stack, level, pkg, message, token) {
  const validStacks = ["backend", "frontend"];
  const validLevels = ["debug", "info", "warn", "error", "fatal"];
  const validPackages = {
    backend: [
      "cache", "controller", "cron_job", "db", "domain",
      "handler", "repository", "route", "service"
    ],
    frontend: ["api", "component", "hook", "page", "state", "style"],
    both: ["auth", "config", "middleware", "utils"]
  };

  const allValidPackages = [
    ...validPackages.backend,
    ...validPackages.frontend,
    ...validPackages.both
  ];

  if (
    !validStacks.includes(stack) ||
    !validLevels.includes(level) ||
    !allValidPackages.includes(pkg)
  ) {
    console.error("Invalid log data");
    return;
  }

  try {
    const response = await fetch('http://20.244.56.144/evaluation-service/1logs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`, // Make sure to pass the token
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message,
      }),
    });

    const result = await response.json();
    console.log('✅ Log sent:', result);
  } catch (error) {
    console.error('❌ Error sending log:', error);
  }
}
