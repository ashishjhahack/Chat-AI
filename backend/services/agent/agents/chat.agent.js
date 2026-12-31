import {
  AIMessage,
  HumanMessage,
  SystemMessage,
} from "@langchain/core/messages";
import { getModel } from "../config/llmModels.js";
import { getMemory } from "../config/memory.js";
import { deductCredits } from "../utils/deductCredits.js";
import { checkAgentLimit } from "../config/agentLimit.js";

export const chatAgent = async (state) => {
  try {
    await checkAgentLimit(state.userId, "chat");

    const llm = await getModel("chat");   // here it take groq model for chat

    const history = await getMemory(state.conversationId);

    // searchContext is a string that contains the search results from the previous search agent. If there are no search results, it will be an empty string. If there are search results, it will be a formatted string that includes the search results in JSON format. This context is used to provide additional information to the AI model when generating responses, allowing it to answer questions based on the user's previous searches.
    const searchContext = state.searchResults
      ? `
   Web Search Results:

${JSON.stringify(state.searchResults)}

Answer the user using only the above search results.
`
      : "";

    // Define the system prompt with search context and rules for formatting. System prompt is a set of instructions that are given to the AI model to guide its behavior and responses. It helps the model understand the context and constraints of the conversation, ensuring that it generates relevant and coherent outputs. In this case, the system prompt includes information about the AI's role, how to use search results if available, and specific formatting rules for responses.
    const systemPrompt = `
    You are CortexAI, an intelligent AI assistant.

 
    ${searchContext}

    If searchContext exists:

- Use search results to answer.
- Do not mention internal tools.


    Rules:

- For simple questions, greetings, and short queries, respond naturally in plain text.
- For technical, educational, coding, or detailed topics, use clean Markdown.


 Formatting:

- Use # for titles and ## for sections.
- Leave a blank line after headings.
- Use bullet points for lists.
- Use numbered lists for steps.
- Use fenced code blocks with language tags for code.
- Keep paragraphs short and readable.
- Never write headings and content on the same line.
- Never generate large walls of text.
`;
    const messages = [new SystemMessage(systemPrompt)];

    history.forEach((msg) => {
      if (msg.role == "user") {
        messages.push(new HumanMessage(msg.content));
      }
      if (msg.role == "assistant") {
        messages.push(new AIMessage(msg.content));
      }
    });

    messages.push(new HumanMessage(state.prompt));

    const response = await llm.invoke(messages);
    await deductCredits(state.userId, "chat");

    return {
      ...state,
      aiResponse: response.content,
    };
  } catch (error) {
    console.log(error);
    return {
      ...state,
      aiResponse: error?.data?.message || "failed to generate chat",
    };
  }
};
