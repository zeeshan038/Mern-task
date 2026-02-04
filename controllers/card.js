import Card from '../models/card.js'

//create card
const createCard = async (req, res) => {
    const { title, listId, order } = req.body;
    try {
        const card = await Card.create({ title, listId, order });
        res.status(201).json(card);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//update card
const updateCard = async (req, res) => {
    try {
        const { title } = req.body;
        const card = await Card.findByIdAndUpdate(req.params.id, { title }, { new: true });
        res.status(200).json(card);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//delete card
const deleteCard = async (req, res) => {
    try {
        const card = await Card.findByIdAndDelete(req.params.id);
        res.status(200).json(card);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//get card
const getCard = async (req, res) => {
    try {
        const card = await Card.findById(req.params.id);
        res.status(200).json(card);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//get all cards
// Filter cards by label and due date range
const getAllCards = async (req, res) => {
    const { label, dueDate } = req.query;
    try {
        let query = {};
        
       if(label){   
        query.labels = label;
       }
       if(dueDate){
        query.dueDate = {
            $gte : new Date(dueDate),
            $lte : new Date(dueDate)
        };
       }
        const cards = await Card.find(query);
        res.status(200).json(cards);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export { createCard, updateCard, deleteCard, getCard, getAllCards };
