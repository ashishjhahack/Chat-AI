import mongoose from "mongoose";

// Define a schema for the file subdocument. Each file has a name and content, both of which are strings. The _id option is set to false to prevent Mongoose from creating an automatic _id field for this subdocument.
const fileSchema=new mongoose.Schema({
    name:String,
    content:String
},{
    _id:false
})

// Define a schema for the artifact subdocument. Each artifact has an id, type, title, and an array of files. The _id option is set to false to prevent Mongoose from creating an automatic _id field for this subdocument.
const artifactSchema=new mongoose.Schema({
    id:Number,
    type:String,
    title:String,
    files:[fileSchema],

},{
    _id:false
})

// This is the main schema for the Message model. It includes a reference to a Conversation, a role (either "user" or "assistant"), content, images, and artifacts.
const messageSchema=new mongoose.Schema({
    conversationId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Conversation"
    },
    role:{
        type:String,
        enum:["user","assistant"]  // The role can only be either "user" or "assistant". This is enforced by the enum validator.
    },
    content:String,
    images:[String],
    artifacts:[artifactSchema]

},{
    timestamps:true   // This option adds createdAt and updatedAt fields to the schema, which will automatically be managed by Mongoose.
})

const Message=mongoose.model("Message",messageSchema)
export default Message