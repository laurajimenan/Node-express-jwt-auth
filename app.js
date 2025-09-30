const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');
const cookieParser = require('cookie-parser');
const { requireAuth, checkUser } = require('./middleware/authMiddleware');

// Load environment variables (Added by me Laura)
require('dotenv').config();

const app = express();

// middleware
app.use(express.static('public'));
app.use(express.json());
app.use(cookieParser());

// view engine
app.set('view engine', 'ejs');

// // database connection
// const dbURI = process.env.MONGODB_URI || 'mongodb+srv://laurasb:lauras123@cluster0.004v4xt.mongodb.net/node-auth?retryWrites=true&w=majority';
// mongoose.connect(dbURI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true
// })

//   .then((result) => app.listen(3000))
//   .catch((err) => console.log(err));


// Add this line to suppress the deprecation warning
// mongoose.set('useCreateIndex', true);

// database connection (updated by laura)
const dbURI = process.env.MONGODB_URI || 'mongodb+srv://laurasb:lauras123@cluster0.004v4xt.mongodb.net/node-auth?retryWrites=true&w=majority';
mongoose.connect(dbURI)
  .then((result) => app.listen(3000))
  .catch((err) => console.log(err));

// routes
app.get('*', checkUser);
app.get('/', (req, res) => res.render('home'));
app.get('/smoothies', requireAuth, (req, res) => res.render('smoothies'));
app.use(authRoutes);

