const mongoose = require('mongoose');
const connectDB = async () =>{
  try{
    await mongoose.connect('mongodb+srv://juanes1087_db_user:GYgQw98dAQcRhUov@cluster0.09l2bxe.mongodb.net/?appName=Cluster0');
    console.log('MongoDB conectado');
  }catch(error){
    console.error(error);
  }
};