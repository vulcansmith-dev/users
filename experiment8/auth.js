const express = require('express'); 
const router = express.Router(); 
const bcrypt = require('bcrypt'); 
const User = require('../models/User'); 

router.post('/register', async (req, res) => { 
try { 
const { username, password } = req.body; 
const existingUser = await User.findOne({ username }); 
if (existingUser) 
{ 
return res.status(400).json({ 
message: 'Username already exists' 
}); 
} 

const hashedPassword = await bcrypt.hash(password, 10); 
const newUser = new User({ 
username, 
password: hashedPassword 
}); 
await newUser.save(); 
res.status(201).json({ 
message: 'User registered successfully' 
}); 
} catch (error) { 
res.status(500).json({ 
message: 'Registration failed' 
}); 
} 
}); 

router.post('/login', async (req, res) => { 
try { 
const { username, password } = req.body; 
const user = await User.findOne({ username }); 
if (!user) { 
return res.status(401).json({ 
message: 'Invalid username or password' 
}); 
} 

const isMatch = await bcrypt.compare(password, user.password); 
if (!isMatch) 
{ 
return res.status(401).json({ 
message: 'Invalid username or password' 
}); 
} 
res.status(200).json({ 
message: 'Login successful' 
}); 
} catch (error) { 
res.status(500).json({ 
message: 'Login failed' 
}); 
} 
}); 
module.exports = router; 

application (app.js) 
const express = require('express'); 
const mongoose = require('mongoose'); 
const app = express(); 

app.use(express.json()); 

mongoose.connect('mongodb://127.0.0.1:27017/AuthDB') 
.then(() => console.log('MongoDB connected')) 
.catch(err => console.log(err)); 

const authRoutes = require('./routes/auth'); 
app.use('/auth', authRoutes); 

app.listen(3000, () => { console.log('Server running on port 3000'); }); 