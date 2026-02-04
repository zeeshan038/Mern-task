import mongoose from 'mongoose';

const boardSchema = new mongoose.Schema({
   listId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "List"
   },
   title:{
    type : string,
    required : true
   },
   description:{
    type : string,
    default : ""
   },
   labels:{
    type : [String],
    default : []
   },
   dueDate:{
    type : Date,
    default : null
   },
   order:{
    type : Number,
    required : true
   },
   createdBy:{
    type : mongoose.Schema.Types.ObjectId,
    ref : "User"
   }
})


const Board = mongoose.model("Board", boardSchema);