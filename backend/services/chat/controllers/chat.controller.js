import Conversation from "../models/conversation.model.js"
import Message from "../models/message.model.js"

export const createConversation=async (req,res) => {
  try {
    const userId=req.headers["x-user-id"]   // we get the userId from the header which we set in the proxyWithHeader.js file where we add the userId to the header if the user is authenticated.
    console.log("userId",userId)
    const conversation=await Conversation.create({     // create a new conversation with the userId
        userId:userId
    })

    return res.status(200).json(conversation)
  } catch (error) {
     return res.status(500).json({message:`create conversation error ${error}`})
  }
}

export const getConversations=async (req,res) => {
  try {
    const userId=req.headers["x-user-id"]
    console.log("userId",userId)
    const conversations=await Conversation.find({   // find all conversations of current user with the userId
        userId:userId
    }).sort({updatedAt:-1})   // sort the conversations by updatedAt in descending order so that the latest conversation comes first

    return res.status(200).json(conversations)
  } catch (error) {
     return res.status(500).json({message:`get conversation error ${error}`})
  }
}
 // This function updates an existing conversation with a new title.
export const updateConversation=async (req,res) => {
  try {
    const {id,title}=req.body
    const conversation=await Conversation.findByIdAndUpdate(id,{
        title
    })

    return res.status(200).json(conversation)
  } catch (error) {
     return res.status(500).json({message:`update conversation error ${error}`})
  }
}

export const saveMessage=async (req,res) => {
    try {
        const {conversationId,role,content,images,artifacts}=req.body   // we get the conversationId, role, content, images and artifacts from the request body and have to save it in the database. The role can be either "user" or "assistant". The content is the text message. The images is an array of image URLs. The artifacts is an array of artifacts which can be anything like code, pdf, ppt, etc.
        const message=await Message.create({
            conversationId,
            content,
            role,
            images,
            artifacts
        })
        return res.status(200).json(message)
    } catch (error) {
        return res.status(500).json({message:`save message error ${error}`})
    }
}

export const getMessages=async (req,res) => {
    try {
        
        const messages=await Message.find({
            conversationId:req.params.conversationId   // we get the conversationId from the request params and find all the messages of that conversationId in the database and return it to the client. 
        })
        return res.status(200).json(messages)
    } catch (error) {
        return res.status(500).json({message:`get messages error ${error}`})
    }
}