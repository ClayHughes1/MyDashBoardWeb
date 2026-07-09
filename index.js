// index.js — cleaned up
require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session'); 
const authRoutes = require('./routes/authRoutes');
const personRoutes = require("./routes/personRoutes");
const createProfileRoute = require("./routes/createProfileRoute");

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

app.use(express.json());
// app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.JWT_SECRET,
    resave: false,
    saveUninitialized: false
}));


app.use('/', authRoutes);
app.use('/', personRoutes);
app.use('/createProfile', createProfileRoute);

// Static files BEFORE routes so assets resolve correctly
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'views')));

app.set("views", path.join(__dirname, "views"));
app.set("public", path.join(__dirname, "public"));

// Page routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/profilesearch',(req,res) => {
  res.sendFile(path.join(__dirname, 'views', 'profilesearch.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'about.html'));
});

app.get('/profileinfo', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'profileinfo.html'));
});

app.get('/createprofile', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'createprofile.html'));
});

app.get('/test', (req, res) => {
    res.send('Server is working');
});

app.get("/api/current-user", (req, res) => {
console.log("Checing if session user already exists");
    if (!req.session.user) {
        return res.status(401).json({
            error: "Not authenticated"
        });
    }

    res.json(req.session.user);
});

app.post("/logout",(req,res) => {
    try{
        console.log("logging out");
        delete req.session.user;
        req.session.user = "";
        res.json({ success: true });
    }catch(e)
    {
        console.log(e);
    }
});

//http://localhost:3000/debug
app.get("/debug", (req, res) => {
    res.json({
        dirname: __dirname,
        publicPath: path.join(__dirname, "public")
    });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});