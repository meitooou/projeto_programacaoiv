import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import acompanhantesRoutes from './routes/acompanhantesRoutes.js';
import pool from './database/conexao.js';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(acompanhantesRoutes);

async function testarConexao() {
    try {
        const conexao = await pool.getConnection();
        console.log('Banco MySQL conectado.');
        conexao.release();
    } catch (erro) {
        console.error('Erro ao conectar no MySQL:', erro.message);
    }
}

testarConexao();

const porta = process.env.PORT || 3000;

app.listen(porta, () => {
 console.log(`Servidor rodando em http://localhost:${porta}`);
});