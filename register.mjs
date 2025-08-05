 // No need for require or import fetch

async function register() {
  const response = await fetch('http://20.244.56.144/evaluation-service/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: "bani.walia@s.amity.edu",
      name: "Bani Kaur Walia",
      mobileNo: "8470866992",
      githubUsername: "baniwalia",
      rollNo: "A2305222192",
      accessCode: "yvhdda"
    })
  });

  const data = await response.json();
  console.log('Registration Result:', data);
}

register();
