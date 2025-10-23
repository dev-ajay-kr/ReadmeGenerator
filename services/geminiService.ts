import { GoogleGenAI } from "@google/genai";

export const getAiSummary = async (tagline, skills, widgets) => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

        const skillList = skills.join(', ');
        const widgetList = widgets.join(', ');
        const prompt = `
            Based on the following information, write a short, professional, and engaging summary for a GitHub profile README.
            The summary should be written in the first person and reflect the persona of a developer with these characteristics.
            Keep it under 80 words and return only the text for the summary, nothing else.

            **Professional Tagline:** "${tagline}"
            **Key Skills:** ${skillList}
            **Profile Highlights (Widgets Enabled):** ${widgetList}

            Craft a summary that sounds like it was written by a developer who is proud of these skills and the stats they are showing off on their profile.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        return response.text.trim();

    } catch (error) {
        console.error("Error generating summary with Gemini:", error);
        if (error instanceof Error) {
            return `Error: ${error.message}`;
        }
        return "An unknown error occurred while generating the summary.";
    }
};