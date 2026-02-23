// index.js
import callAgent from "./src/chat/main.js";

async function main() {
  const prompt = "who is mohammed rayaan pasha?";
    
  // ✅ FIX: Pass 'groq:model-name' instead of just 'groq'
  // Use 'llama-3.3-70b-versatile' for high-quality reasoning
  console.log("--- Calling Groq ---");
  const groqResponse = await callAgent('groq:llama-3.3-70b-versatile', prompt);
  
  console.log("Groq Response:", groqResponse);
  
}

main();