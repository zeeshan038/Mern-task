import Board from "../models/board.js";


//create board
const createBoard = async (req, res) => {
    try {
        const { name } = req.body;
        const board = await Board.create({ name });
        res.status(201).json(board);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//update board
const updateBoard = async (req, res) => {
    try {
        const { name } = req.body;
        const board = await Board.findByIdAndUpdate(req.params.id, { name }, { new: true });
        res.status(200).json(board);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//delete board
const deleteBoard = async (req, res) => {
    try {
        const board = await Board.findByIdAndDelete(req.params.id);
        res.status(200).json(board);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//get board
const getBoard = async (req, res) => {
    try {
        const board = await Board.findById(req.params.id);
        res.status(200).json(board);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//get all boards
const getAllBoards = async (req, res) => {
    try {
        const boards = await Board.find();
        res.status(200).json(boards);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//  Invite member to board (email as string is ok)
const InviteMember = async (req, res) => {
    try {
        const { boardId, email } = req.body;
        const board = await Board.findById(boardId);
        if (!board) {
            return res.status(404).json({ message: "Board not found" });
        }
        board.members.push(email);
        await board.save();
        res.status(200).json(board);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
export { createBoard, updateBoard, deleteBoard, getBoard, getAllBoards,InviteMember };