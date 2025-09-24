const mongoose = require('mongoose');
const mongoUrl = 'mongodb+srv://anshikaa22:anshika22@cluster0.puyw8f3.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
mongoose.connect(mongoUrl)
    .then(() => {
        console.log('DB connected');
    })
    .catch((err) => {
        console.log(err);
    });