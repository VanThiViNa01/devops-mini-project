require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "MyDevOpsApp";

mongoose.connect(process.env.DB_URL)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const ItemSchema = new mongoose.Schema({ name: String });
const Item = mongoose.model('Item', ItemSchema);

app.get('/health', (req, res) => {
    res.json({ status: "ok" });
});

app.get('/api/items', async (req, res) => {
    const items = await Item.find();
    res.json({ app: APP_NAME, data: items });
});

app.post('/api/items', async (req, res) => {
    const newItem = new Item({ name: req.body.name });
    await newItem.save();
    res.json({ message: "Created successfully", data: newItem });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});