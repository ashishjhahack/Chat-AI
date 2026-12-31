// This file is used to create a graph of the agents and their states. The graph is used to manage the flow of the agents and their states. The graph is created using the StateGraph class from the @langchain/langgraph package. The graph is compiled and exported as a module. The graph is used in the agent service to manage the flow of the agents and their states.
import { StateGraph } from "@langchain/langgraph";
import { agentState } from "./state.js";
import { router } from "./router.js";
import { chatAgent } from "../agents/chat.agent.js";
import { searchAgent } from "../agents/search.agent.js";
import { codingAgent } from "../agents/coding.agent.js";
import { pdfAgent } from "../agents/pdf.agent.js";
import { pptAgent } from "../agents/ppt.agent.js";
import { visionAgent } from "../agents/vision.agent.js";
import { pdfRag } from "../agents/pdfRag.agent.js";
import { imageAnalyzer } from "../agents/imageAnalyzer.agent.js";

const workflow=new StateGraph(agentState)  // It is used to create a new instance of the StateGraph class and pass the agentState as a parameter to it. The agentState is an object that contains the initial state of the agents and their states. The StateGraph class is used to create a graph of the agents and their states.

// create a node for each agent
// start and end nodes are automatically created by the StateGraph class.
workflow.addNode("router",router)
workflow.addNode("chat",chatAgent)
workflow.addNode("search",searchAgent)
workflow.addNode("coding",codingAgent)
workflow.addNode("pdf",pdfAgent)
workflow.addNode("ppt",pptAgent)
workflow.addNode("vision",visionAgent)
workflow.addNode("pdfRag",pdfRag)
workflow.addNode("imageAnalyzer",imageAnalyzer)

// create edges between the nodes
workflow.addEdge("__start__","router")
workflow.addConditionalEdges("router",(state)=>{     // create conditional edges b/w agents and it is decided by router agent("router")
   switch (state.agent) {
    case "chat":
     return "chat";
    case "search":
     return "search";
    case "coding":
     return "coding";
    case "pdf":
     return "pdf";
    case "ppt":
     return "ppt";
    case "vision":
     return "vision";
    case "pdfRag":
     return "pdfRag";
     case "imageAnalyzer":
     return "imageAnalyzer";  
    default:      // return chat agent as a default agent
     return "chat"
   }
},{    // here we are defining the mapping of the agent names to the node names in the graph. The keys are the agent names and the values are the node names in the graph. This mapping is used by the StateGraph class to determine which node to execute next based on the agent name returned by the router agent.
   chat:"chat",
   search:"search",
   coding:"coding",
   pdf:"pdf" ,
   ppt:"ppt" ,
   vision:"vision",
   pdfRag:"pdfRag",
   imageAnalyzer :"imageAnalyzer"
})

// create edges from each agent to the end node
workflow.addEdge("search","chat")
workflow.addEdge("chat","__end__")
workflow.addEdge("coding","__end__")
workflow.addEdge("pdf","__end__")
workflow.addEdge("ppt","__end__")
workflow.addEdge("vision","__end__")
workflow.addEdge("pdfRag","__end__")
workflow.addEdge("imageAnalyzer","__end__")

// compile the graph and export it as a module
export const graph=workflow.compile()  