const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const connectDB = require('./dbconnection/dbcon');
const Train = require('./model/Train_details.js');
const User = require('./model/User.js');
const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
    res.send("<h1>🚀 Railway Express Backend Engine is running!</h1>");
});

app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        let userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ msg: 'User already exists' });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });
        res.status(201).json({
            success: true,
            message: "user registeration completed",
            user:{
                id:newUser._id,
                name:newUser.name,
                email:newUser.email
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid Credentials' });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '24h' });
        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});


app.post('/api/trains', async (req, res) => {
    try {
        const newTrain = await Train.create(req.body);
        res.status(201).json({ success: true, train: newTrain });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/trains/search', async (req, res) => {
    try {
        const { from, to } = req.query;
        const trains = await Train.find({
            source: { $regex: from, $options: "i" },
            destination: { $regex: to, $options: "i" },

        });
        res.status(200).json({ success: true, trains });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/auth/users', async (req, res) => {
    try {
        const users = await User.find({}, '-password'); 
        res.status(200).json({ success: true, users });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

const PORT = 8000;
app.listen(PORT, () => console.log(`railway engine is streaming live on port ${PORT}`));

// const express = require('express');
// const cors = require('cors');
// const connectDB = require('./dbconnection/dbcon');
// const Train = require('./model/Train_details');

// const app = express();
// connectDB();

// app.use(cors());
// app.use(express.json());

// // 1. Base test route
// app.get('/', (req, res) => {
//     res.send("Backend server is working!");
// });

// // 2. Train POST route
// app.post('/api/trains', async (req, res) => {
//     try {
//         const newTrain = await Train.create(req.body);
//         res.status(201).json({ success: true, train: newTrain });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// });

// const PORT = 6000;
// app.listen(PORT, () => console.log(`🚀 Test server listening on port ${PORT}`));