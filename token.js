 const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

async function getToken() {
  const response = await fetch('http://20.244.56.144/evaluation-service/auth', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: "bani.walia@s.amity.edu",
      name: "Bani Kaur Walia",
      rollNo: "A2305222192",
      accessCode: "yvhdda",
      clientID: "a23133e3-f819-4035-b716-dbfb3ac5b28d",
      clientSecret: "JbKjtdYugEtDuKEg"
    })
  });

  const text = await response.text(); // Read raw response first

  try {
    const data = JSON.parse(text);
    console.log("✅ Access Token Response:", data);
  } catch (err) {
    console.error("❌ Response not JSON. Raw response:", text);
  }
}

getToken();
