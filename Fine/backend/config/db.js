const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://fineaccessguinea:abdoulgadro@cluster0.hablkee.mongodb.net/fineaccess');
    console.log('MongoDB connecté');
  } catch (err) {
    console.error('Erreur de connexion MongoDB', err);
    process.exit(1);
  }
};

module.exports = connectDB;
