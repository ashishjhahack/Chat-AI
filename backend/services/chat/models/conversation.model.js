import mongoose from "mongoose";

// This is the schema for the Conversation model. It defines the structure of a conversation document in the MongoDB database. Each conversation has a title and a userId, which is a string representing the ID of the user who owns the conversation.
const conversationSchema=new mongoose.Schema({
    title:{
        type:String,
        default:"New Chat"
    },
    userId:{
        type:String
    }
},{
    timestamps:true
})

const Conversation=mongoose.model("Conversation",conversationSchema)
export default Conversation