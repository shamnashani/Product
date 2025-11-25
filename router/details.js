const express = require('express');
const router = express.Router();
const product = require('../model/product');
const multer = require('multer');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'media'); 
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + ".jpg"); 
    }
});
const upload = multer({ storage: storage });

router.post('/addp', upload.single('photo'), async (req, res) => {
    try {
        const { name, price, category, description } = req.body;
        const photo = req.file.filename;
        const items = {
            name: name,
            price: price,
            category: category,
            description: description,
            photo: photo
        };
        const pro = new product(items);
        await pro.save();
        res.json({ status: "addProduct", product: pro });
    } catch (err) {
        console.error("Error:", err);
        res.status(500).json({ error: "Server error" });
    }
});
router.get('/view', async (req, res) => {
    try {
        const data = await product.find();
        res.json(data);
    } catch (err) {
        console.error("Error fetching products:", err);
        res.json({error:"Server error"});
    }
});

module.exports = router;
