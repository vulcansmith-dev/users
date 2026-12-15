

const express = require('express'); 
const authRoutes = require('./routes/authRoutes'); 
const app = express(); 
app.use(express.json()); 
app.use('/', authRoutes); 
app.listen(3000, () => { 
console.log('Server running on port 3000'); 
}); 
module.exports = app; 

const express = require('express'); 
const jwt = require('jsonwebtoken'); 
const bcrypt = require('bcrypt'); 
const router = express.Router(); 
const SECRET_KEY = 'mySecretKeyVVCE'; 

let users = []; 

router.post('/register', async (req, res) => { 
const { username, password } = req.body; 
const hashedPassword = await bcrypt.hash(password, 10); 
users.push({ 
username, 
password: hashedPassword 
    }); 

res.json({ message: 'User registered successfully' }); 
}); 

router.post('/login', async (req, res) => { 
const { username, password } = req.body; 
const user = users.find(u => u.username === username); 

if (!user) { 
return res.status(401).json({ 
message: 'Invalid username or password' 
        }); 
    } 
const validPassword = await bcrypt.compare( 
password, 
user.password 
    ); 
if (!validPassword) { 
return res.status(401).json({ 
message: 'Invalid username or password' 
        }); 
    } 

const token = jwt.sign( 
{ username: user.username }, 
SECRET_KEY, 
{ expiresIn: '1h' } 
    ); 
res.json({ 
message: 'Login successful', 
token: token 
    }); 
}); 

const authMiddleware = require('../middleware/authMiddleware'); 
router.get('/profile', authMiddleware, (req, res) => { 
res.json({ 
message: 'Access granted', 
user: req.user 
    }); 
}); 
module.exports = router; 

const jwt = require('jsonwebtoken'); 
const SECRET_KEY = 'mySecretKeyVVCE'; 
function authMiddleware(req, res, next) { 
const authHeader = req.headers['authorization']; 

const token = authHeader && authHeader.split(' ')[1]; 

if (!token) { 
return res.status(401).json({ 
message: 'Access denied. Token missing.' 
        }); 
    } 
try { 
const decoded = jwt.verify(token, SECRET_KEY); 
 
req.user = decoded; 

req.user 
next(); 
    } 
    } 
} 
catch (error) { 
res.status(403).json({ 
message: 'Invalid or expired token' 
        }); 
module.exports = authMiddleware; 