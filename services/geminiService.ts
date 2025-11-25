import { GoogleGenAI } from "@google/genai";
import { Alert } from "../types";

export const generateStrategicIntel = async (alerts: Alert[]): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key not configured. Unable to generate AI insights.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const criticalCount = alerts.filter(a => a.level === "CRITICAL").length;
  const warningCount = alerts.filter(a => a.level === "WARNING").length;
  
  // Format alerts for the prompt
  const alertSummary = alerts.slice(0, 10).map(a => 
    `- [${a.level}] ${a.msg} at ${a.timestamp.toLocaleTimeString()}`
  ).join("\n");

  const prompt = `
    You are the BioShield AI Strategic Advisor for a wildlife reserve.
    Current Situation:
    - ${criticalCount} Critical Threats
    - ${warningCount} Warnings
    
    Recent Alerts:
    ${alertSummary}
    
    Based on these alerts (specifically looking for patterns like Geofence breaches or Panic behavior indicating poachers), 
    provide a concise, tactical 3-bullet point executive summary for the Head Ranger. 
    Focus on resource allocation and immediate interventions.
    Keep it professional, urgent, and military-style.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    return response.text || "No insights generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating AI strategic insights. Please check connectivity.";
  }
};
