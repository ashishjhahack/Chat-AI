// Create a custom state object to hold the state of the agent service. This state object will be used to store and manage the state of the agent service, such as the current status of the agent, the current task being performed by the agent, and any other relevant information about the agent's state.
import { Annotation } from "@langchain/langgraph";  


export const agentState = Annotation.Root({
    prompt:Annotation(),  
    aiResponse:Annotation(),
    agent:Annotation(),
    conversationId:Annotation(),
    searchResults:Annotation(),
    images:Annotation(),
    artifacts:Annotation(),
    userId:Annotation(),
    file:Annotation()
})  