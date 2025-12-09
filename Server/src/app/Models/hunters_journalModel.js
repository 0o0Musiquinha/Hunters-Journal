import mongoose from "mongoose";
import 'dotenv/config';

/**
 * Anotações sobre as configs do schema:
 * trim: "podar" a string. previne que espaços em branco sejam inseridos. Exemplo: " Hello    " será inserido como "Hello"
 * timestamps: adiciona duas propriedades do tipo data ao schema:
 *      - createdAt: quando o documento foi criado
 *      - updatedAt: ultima atualização do documento
 */

const huntersJournalSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    descricao1 : {type: String, required: true, trim: true, minlength: 2},
    descricao2 : {type: String, required: true, trim: true, minlength: 2},
    img: {type: String, required: true, trim: true, minlength: 2}
}, {collection: process.env.COLLECTION, timestamps: true});

const huntersJournal = mongoose.model('huntersJournal', huntersJournalSchema, 'hunters_journal');

export default huntersJournal

