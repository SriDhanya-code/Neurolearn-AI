const url = "https://hjrxyfrbucwiwihslvpi.supabase.co/functions/v1/ai-mentor";
const key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhqcnh5ZnJidWN3aXdpaHNsdnBpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM0MTI4OTgsImV4cCI6MjA5ODk4ODg5OH0.Zzo7IE3UJVN0Ge2UbxIkSfYjY4_k7scFk742zSUcywo";

async function test() {
  console.log("Testing ai-mentor...");
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${key}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messages: [{ sender: "user", text: "What is Newton's second law? Answer in one sentence." }]
      })
    });
    
    if (!res.ok) {
      console.error("HTTP Error:", res.status, await res.text());
      return;
    }
    
    const data = await res.json();
    console.log("Success! Data:", data);
  } catch (err) {
    console.error("Error:", err);
  }
}

test();
