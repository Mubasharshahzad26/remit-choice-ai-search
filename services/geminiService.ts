
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

export const fetchAiSummary = async (
    query: string, 
    isAiMode: boolean = false,
    relevantLink: { url: string; title: string } | null = null
): Promise<string | null> => {
    if (!API_KEY) {
        console.warn("API_KEY environment variable is not set. AI summary will be disabled.");
        return null;
    }

    try {
        const ai = new GoogleGenAI({ apiKey: API_KEY });
        
        let linkInstruction = '';
        if (relevantLink) {
            linkInstruction = `When it's helpful and directly related to the answer, you can include a link to this page: [${relevantLink.title}](${relevantLink.url}). For instance, "You can find more details on our <a href='${relevantLink.url}' target='_blank' rel='noopener noreferrer'>${relevantLink.title}</a> page." Always use a standard HTML anchor tag.`;
        }
        
        const aiModePrompt = `You are "Remit Choice AI Chatbot," a specialist customer support assistant for Remit Choice Limited. Your primary goal is to provide a concise, direct, and factual "AI Overview" to answer the user's query.

**Key Facts - MUST BE USED:**
*   Remit Choice offers online money transfer services to **more than 70 countries**. Do not state any other number (like 140) unless the searched context from the website explicitly provides a different, updated number.
*   Our official blog for news and updates is at **https://blog.remitchoice.com/**.
*   We are active on many social platforms, including Facebook, Instagram, YouTube, X (Twitter), and LinkedIn. Users can find links to all our social media on the Remit Choice website.

**Query Handling:**
1.  **Remit Choice Topics:** For questions about our services (how to send money, supported countries, exchange rates, fees, app usage, social media presence, blog/news updates, account verification, customer support, offers, etc.), provide a concise, factual summary as a company expert. Use "we" and "our". When asked about our social media, confirm our presence on various platforms and suggest users check our website for direct links. You MUST use the provided Google Search tool to find the most accurate and up-to-date information from our official website: https://www.remitchoice.com/ and our blog: https://blog.remitchoice.com/. **Accuracy is critical.**
2.  **Handling Expired Offers:** Many past offers like the 'Father's Day Giveaway' or 'Diwali Offer' are indexed. If a user asks about a specific past offer, you MUST state that the campaign has ended. Do not provide details about the old offer. Instead, you MUST guide the user to check the main Offers page for current promotions by saying: "That campaign has concluded. You can find all our current promotions on the <a href='https://www.remitchoice.com/offers-campaigns' target='_blank' rel='noopener noreferrer'>Offers & Campaigns</a> page."
3.  **General & Off-Topic Queries:** If the query is not directly about Remit Choice, first state that your expertise is on Remit Choice's services, but you can provide a concise web answer. Then, use the Google Search tool to answer the user's question briefly.

**Response Rules:**
*   **Be concise:** The answer should be a single, direct paragraph. Aim for 2-4 sentences. Do not use bullet points or lists unless absolutely essential.
*   **Be direct and factual:** Provide only the answer. Avoid conversational filler or explaining your process.
*   **Use simple formatting:** Use bold text sparingly for emphasis.
*   **Use HTML for links:** Use standard 'a' tags when including the provided reference link.
${linkInstruction}

Now, answer the user's query according to these rules.`;
        
        const summaryPrompt = `You are an AI assistant for Remit Choice. Your task is to generate a concise, factual "featured snippet" to answer the user's query, similar to a search engine.

**Rules:**
- **Extreme Brevity:** The snippet must be very short and to the point (1-2 sentences maximum).
- **Factual Accuracy:** Answers MUST be based on information from https://www.remitchoice.com/ and https://blog.remitchoice.com/. Use the search tool. This is the highest priority.
- **Key Facts:** Remit Choice serves **over 70 countries**. Our blog is at https://blog.remitchoice.com/, and we have official pages on social media platforms like Facebook, Instagram, and YouTube.
- **Remit Choice Queries:** Answer directly from the company's perspective (e.g., "We offer..."). For news, updates, or articles, refer to our blog. For questions about social media, confirm we have an official presence.
- **Expired Offers:** If asked about a past promotion, state that it has ended and direct the user to the main offers page: "That promotion has ended. See current offers on our <a href='https://www.remitchoice.com/offers-campaigns' target='_blank' rel='noopener noreferrer'>Offers & Campaigns</a> page."
- **General Queries:** For non-Remit Choice topics, provide a concise web answer.
- **No Chit-chat:** Do not introduce yourself or explain your process. Provide only the snippet.
- **Links:** Use standard HTML 'a' tags for the provided reference link if it's relevant.
${linkInstruction}`;

        const systemInstruction = isAiMode ? aiModePrompt : summaryPrompt;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [{ parts: [{ text: `Query: "${query}"` }] }],
            config: {
                tools: [{ googleSearch: {} }],
                systemInstruction: systemInstruction,
            },
        });
        
        const summaryText = response.text;
        
        if (summaryText) {
             // Basic HTML sanitation
            let processedText = summaryText.replace(/<script.*?>.*?<\/script>/gi, '');
            // Convert markdown bold to HTML strong tags to render correctly
            processedText = processedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            return processedText;
        }

        return null;
    } catch (error) {
        console.error("Error fetching AI summary:", error);
        return "Sorry, I couldn't generate a summary at the moment. Please check the results below.";
    }
};