import List from "../models/List.js";


//create list
const createList = async (req, res) => {
    try {
        const { name,boardId,order } = req.body;
        const list = await List.create({ name,boardId,order });
        res.status(201).json(list);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//update list
const updateList = async (req, res) => {
    try {
        const { name } = req.body;
        const list = await List.findByIdAndUpdate(req.params.id, { name }, { new: true });
        res.status(200).json(list);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//delete list
const deleteList = async (req, res) => {
    try {
        const list = await List.findByIdAndDelete(req.params.id);
        res.status(200).json(list);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//get list
const getList = async (req, res) => {
    try {
        const list = await List.findById(req.params.id);
        res.status(200).json(list);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//get all lists
const getAllLists = async (req, res) => {
    try {
        const lists = await List.find();
        res.status(200).json(lists);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export { createList, updateList, deleteList, getList, getAllLists };