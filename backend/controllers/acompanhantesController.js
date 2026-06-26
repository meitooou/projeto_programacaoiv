import AcompanhanteService from '../services/acompanhanteService.js';

const service = new AcompanhanteService();

function validarAcompanhante(nome, email, telefone) {
    if (!nome || nome.trim() === '') {
    return 'O nome é obrigatório.';
    }
    if (!email || email.trim() === '') {
    return 'O email é obrigatório.';
    }
    if (!email.includes('@')) {
    return 'Informe um email válido.';
    }
    if (!telefone || telefone.trim() === '') {
    return 'O telefone é obrigatório.';
    }
    return null;
}

class AcompanhanteController {
    async listar(req, res) {
        try {
            const acompanhantes = await service.listar();
            res.json(acompanhantes);
        } catch (erro) {
            res.status(500).json({ erro: 'Erro ao listar acompanhantes.' });
        }
    }

    async criar(req, res) {
        try {
            const { nome, email, telefone } = req.body;
            const erroValidacao = validarAcompanhante(nome, email, telefone);
            if (erroValidacao) {
                return res.status(400).json({ erro: erroValidacao });
            }
            const novoAcompanhante = await service.criar(
                nome.trim(),
                email.trim(),
                telefone.trim()
            );
            res.status(201).json(novoAcompanhante);
        } catch (erro) {
            res.status(500).json({ erro: 'Erro ao cadastrar acompanhante.' });
        }
    }

    async editar(req, res) {
        try {
            const { id } = req.params;
            const { nome, email, telefone } = req.body;
            const erroValidacao = validarAcompanhante(nome, email, telefone);
            if (erroValidacao) {
                return res.status(400).json({ erro: erroValidacao });
            }
            const atualizado = await service.editar(
                id,
                nome.trim(),
                email.trim(),
                telefone.trim()
            );
            if (!atualizado) {
                return res.status(404).json({ erro: 'Acompanhante não encontrado.' });
            }
            res.json({ mensagem: 'Acompanhante atualizado com sucesso.' });
            } catch (erro) {
                res.status(500).json({ erro: 'Erro ao editar acompanhante.' });
            }
        }
    
    async excluir(req, res) {
        try {
            const { id } = req.params;
            const excluido = await service.excluir(id);
            if (!excluido) {
                return res.status(404).json({ erro: 'Acompanhante não encontrado.' });
            }
            res.json({ mensagem: 'Acompanhante excluído com sucesso.' });
        } catch (erro) {
            res.status(500).json({ erro: 'Erro ao excluir acompanhante.' });
        }
    }
}

export default AcompanhanteController;