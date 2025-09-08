const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhYWRyaWthLndvcmtzLjExQGdtYWlsLmNvbSIsImV4cCI6MTc1NzMyMDE5MCwiaWF0IjoxNzU3MzE5MjkwLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiOGNkNGViMDYtYjEwMy00NDhlLWJkNGUtNDU5ZDY3YTY4ZTcyIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYWFkcmlrYSBwYW5kZXkiLCJzdWIiOiI1N2EyMmYyYi1hZTQ4LTQ1MjAtYmUwZi03ZmI1YzRiMTVjNTIifSwiZW1haWwiOiJhYWRyaWthLndvcmtzLjExQGdtYWlsLmNvbSIsIm5hbWUiOiJhYWRyaWthIHBhbmRleSIsInJvbGxObyI6IjIyMDE2NDE2NDAwMDEiLCJhY2Nlc3NDb2RlIjoic0FXVHVSIiwiY2xpZW50SUQiOiI1N2EyMmYyYi1hZTQ4LTQ1MjAtYmUwZi03ZmI1YzRiMTVjNTIiLCJjbGllbnRTZWNyZXQiOiJESlRiU2NleGFCeERBWWpGIn0.mOwDHEbXv6Q5Xi6KyjD2wUR2Qluay_tNbdke72MMq-g";
const LOGS_API_URL = "http://20.244.56.144/evaluation-service/logs";

const logToServer = async (stack, level, package, message) => {
  try {
    const response = await fetch(LOGS_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": Bearer ${ACCESS_TOKEN}
      },
      body: JSON.stringify({
        stack,
        level,
        package,
        message
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Failed to send log to server:", errorData.message);
      return;
    }

    const result = await response.json();
    console.log("Log sent successfully:", result.logID);

  } catch (error) {
        console.error("Network error while sending log:", error);
  }
};

export default logToServer;