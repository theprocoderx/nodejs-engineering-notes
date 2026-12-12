const response = await fetch("https://api.ipify.org?format=json");

if (!response.ok) {
  throw new Error(`HTTP error: ${response.status}`);
}

const data = await response.json();

console.log("Your public IP:", data.ip);
