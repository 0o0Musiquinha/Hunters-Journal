import app from './app/app.js';
import conexao from './app/database/conexao.js';
import 'dotenv/config';
import cors from 'cors'

//dotenv.config()
const port = process.env.PORT


//Escutar a porta da aplicação
app.listen(port, () => {
    console.log(`Servidor rodando na porta: http://localhost:${port}`)
})
