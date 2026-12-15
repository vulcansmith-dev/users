const express = require('express'); 
const session = require('express-session'); 
const app = express(); 
// Middleware to read form data 
app.use(express.urlencoded({ extended: true })); 
// Session configuration 
app.use(session({ 
secret: 'mySecretKey', 
resave: false, 
saveUninitialized: false, 
cookie: { 
maxAge: 60000, // 1 minute 
httpOnly: true 
    } 
})); 
// Login page 
app.get('/', (req, res) => { 
res.send(` 
<h2>User Login</h2> 
<form method="POST" action="/login"> 
Username: <input type="text" name="username" required> 
<br><br> 
Password: <input type="password" name="password" required> 
<br><br> 
<button type="submit">Login</button> 
</form> 
`); 
}); 
// Login route 
app.post('/login', (req, res) => { const { username, password } = req.body; 
    // Demo authentication 
if (username === 'admin' && password === '1234')  
{ 
        // 
Create a new session ID after authentication 
req.session.regenerate((err) => { 
if (err) return res.send('Session error'); 
req.session.username = username; 
req.session.visits = 0; 
res.redirect('/dashboard'); 
        }); 
    } else { 
res.send('Invalid username or password'); 
    } 
}); 
// Dashboard route 
app.get('/dashboard', (req, res) => { 
if (req.session.username) { 
req.session.visits++; 
res.send(` 
<h2>Welcome ${req.session.username}</h2> 
<p>You are successfully logged in.</p> 
<p>Number of visits: ${req.session.visits}</p> 
<a href="/dashboard">Refresh Dashboard</a> 
<br><br> 
<a href="/logout">Logout</a> 
`); 
    } else { 
res.send('Please login first. <a href="/">Login</a>'); 
    } 
}); 
// Logout route 
app.get('/logout', (req, res) => { 
req.session.destroy((err) => { 
if (err) { 
return res.send('Unable to logout'); 
        } 
res.clearCookie('connect.sid'); 
res.send('Logged out successfully! <a href="/">Login Again</a>'); 
    }); 
}); 
// Start server 
app.listen(3000, () => { 
console.log('Server running at http://localhost:3000'); 
}); 
module.exports = app;