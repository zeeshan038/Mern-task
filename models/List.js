import mongoose from 'mongoose';

const listSchema = new mongoose.Schema({
    boardId:{
        type : mongoose.Schema.Types.ObjectId,
        ref : "Board"
    },
    name : {
        type : String,
        required : true
    },  
    order : {
        type : Number,
        required : true
    }  
})


const List = mongoose.model("List", listSchema);