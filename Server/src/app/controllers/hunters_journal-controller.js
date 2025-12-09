import mongoose from "mongoose";
import huntersJournal from "../Models/hunters_journalModel.js";
import * as fs from 'node:fs';


class Journal {

    //Função para adicionar uma nova entrada no diario
    async addEntry(req, res) {
        console.log(req.body)
        console.log(req.file)

        try {
            const entry = await huntersJournal.create({
                name: req.body.name,
                descricao1: req.body.descricao1,
                descricao2: req.body.descricao2,
                img: req.file.filename
                //img: req.body.img
            });
            res.status(201).json(entry);
        } catch (error) {
            console.log('Erro ao adicionar uma nova entrada ao diario.', error);
        }
    }

    //Função de entrada usada para testar com requisição do insominia. ps: fazer requisição de file e json junto por la foi um certo sofrimento
    async addEntry2(req, res) {
        try {
            const dados = JSON.parse(req.body);
            const entry = await huntersJournal.create({
                name: dados.name,
                descricao1: dados.descricao1,
                descricao2: dados.descricao2,
                img: req.file.filename
                //img: req.body.img
            });
            res.status(201).json(entry);
        } catch (error) {
            console.log('Erro ao adicionar uma nova entrada ao diario.', error);
        }
    }

    //Função para listar as entradas do diario
    async listEntrys(req, res) {
        try {
            const entry = await huntersJournal.find();
            res.json(entry);
        } catch (error) {
            console.log('Erro ao listar as entradas do diario.', error);
        }
    }

    //Função para listar informações de uma entrada do diario em especifico
    async findUniqueEntry(req, res) {
        try {
            if (!mongoose.isValidObjectId(req.params.id)) {
                return res.status(400).json({ error: 'ID inválido' })
            }
            const entry = await huntersJournal.findById(req.params.id);

            if (!entry) return res.status(404).json({ error: 'Registro não encontrado' });
            res.json(entry);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    //Função para editar uma entrada do diario
    async editEntry(req, res) {
        try {
            let dados = {};
            if (req.file) {
                dados = {
                    name: req.body.name,
                    descricao1: req.body.descricao1,
                    descricao2: req.body.descricao2,
                    img: req.file.filename
                }
                console.log(dados);
            } else {
                dados = {
                    name: req.body.name,
                    descricao1: req.body.descricao1,
                    descricao2: req.body.descricao2
                }
                console.log(dados);
            }

            if (!mongoose.isValidObjectId(req.params.id)) {
                return res.status(400).json({ error: 'ID inválido' })
            }

            const entry = await huntersJournal.findByIdAndUpdate(
                req.params.id,
                dados,
                { new: true, runValidators: true, overwrite: true }
            );
            if (!entry) return res.status(404).json({ error: 'Registro não encontrado' });

            if (req.file) {
                const pathToFile = "./public/img/" + req.body.imgantiga
                try {
                    fs.unlinkSync(pathToFile)
                    console.log("Successfully deleted the file.")
                } catch (err) {
                    throw err
                }
            }
            res.json(entry);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    //Função para deletar uma entrada do diario
    async deleteEntry(req, res) {
        try {
            if (!mongoose.isValidObjectId(req.params.id)) {
                return res.status(400).json({ error: 'ID inválido' })
            }

            //Tentativa te conseguir o nome do arquivo para deletar a imagem da pasta
            /* const teste = huntersJournal.findById(req.params.id);
            if (!teste) return res.status(404).json({ error: 'Registro não encontrado na busca previa' }); */

            const entry = await huntersJournal.findByIdAndDelete(req.params.id);
            if (!entry) return res.status(404).json({ error: 'Registro não encontrado' });

            /* const pathToFile = "./public/img/" + dados.img
            try {
                fs.unlinkSync(pathToFile)
                console.log("Successfully deleted the file.")
            } catch (err) {
                throw err
            } */
            res.json({ ok: true });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

export default new Journal();