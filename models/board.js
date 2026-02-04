import mongoose from 'mongoose';

const boardSchema = new mongoose.Schema({
    ownerId:{
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    name : {
        type : String,
        required : true
    },    
})


const Board = mongoose.model("Board", boardSchema);