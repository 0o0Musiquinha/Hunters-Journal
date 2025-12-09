import mongoose from 'mongoose';
import 'dotenv/config';

// Conectar no MongoDB Atlas
const conexao = mongoose.connect(process.env.MONGODB_URI, {dbName: process.env.DBNAME})
    .then(() => console.log('Conectado ao MongoDB'))
    .catch(err => console.error('Erro na conexão: ', err.message));

export default conexao;