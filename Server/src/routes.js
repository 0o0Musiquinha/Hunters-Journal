import { Router } from "express";
const router = Router();
import Journal from "./app/controllers/hunters_journal-controller.js";
import upload from "./app/controllers/upload-controller.js";




router.get('/', (req, res) => {
    console.log("Rodando...");
    return res.send("Rodando...");
})

//Adicionar uma nova entrada no diario
router.post('/addEntry', upload.single('img'), Journal.addEntry);
router.post('/addEntry2', upload.single('img'), Journal.addEntry2);

//Listar todas as entradas do diario
router.get('/listEntrys', Journal.listEntrys);

//Listar uma entrada unica do diario
router.get('/findUniqueEntry/:id', Journal.findUniqueEntry);

router.put('/editEntry/:id', upload.single('img'), Journal.editEntry);

router.delete('/deleteEntry/:id', Journal.deleteEntry);

export default router;