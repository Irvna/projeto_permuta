import Permuta from "./../models/permutas.js";

const criarPermuta = async (req, res) => {
    try {
        const servidor1 = req.usuario.id;
        const { servidor2, cidadeTroca, justificativa, observacoes } = req.body;

        const novaPermuta = new Permuta({
            servidor1,
            servidor2,
            cidadeTroca,
            justificativa,
            observacoes
        });

        await novaPermuta.save();
        
        res.status(201).json(
            {
                "erro": false,
                "mensagem": "Permuta criada com sucesso!"
            }
        );
    } catch (error) {
        res.status(500).json(
                {
                    "erro": true,
                    "mensagem": "Erro ao criar permuta."
                }
        );
    }
};

const buscarTodasPermutas = async (req, res) => {
    try {
        const permutas = await Permuta.find({
            servidor1: { $ne: req.usuario.id },
            $or: [
                { status: "solicitada", servidor2: null },
                { servidor2: req.usuario.id }
            ]
        }).populate("servidor1", "nome cargo cidadeAtual");

        res.status(200).json(permutas);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao buscar permutas." });
    }
};

const buscarPermutasUsuario = async (req, res) => {
    try {
        const usuario = req.usuario.id;
        const permutas = await Permuta.find({ servidor1: usuario });

        res.status(200).json(permutas);
    } catch (error) {
        res.status(500).json({
            "erro": true,
            "mensagem": "Erro ao buscar permutas."
        });
    }
};

const buscarPermutaID = async (req, res) => {
    try {
        const { id } = req.params;
        const permuta = await Permuta.findById(id);

        if (!permuta) {
            return res.status(404).json("Permuta não encontrada.");
        }

        res.status(200).json(permuta);
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar permuta." });
    }
};

const alterarPermuta = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario = req.usuario.id;
        const permuta = await Permuta.findById(id);

        if (!permuta) {
            return res.status(404).json({ error: "Permuta não encontrada." });
        }

        const dono = permuta.servidor1.toString() === usuario;
        const interessado = permuta.servidor2?.toString() === usuario;
        const querSolicitar = !permuta.servidor2 && req.body.servidor2 === usuario;

        if (!dono && !interessado && !querSolicitar){
            return res.status(403).json({ erro: true, mensagem: "Sem permissão." });
        }

        const campos = {};
        if (req.body.status !== undefined) campos.status = req.body.status;
        if (req.body.servidor2 !== undefined) campos.servidor2 = req.body.servidor2;

        const permutaAtualizada = await Permuta.findByIdAndUpdate(id, campos, { returnDocument: 'after', runValidators: true });

        res.status(200).json(permutaAtualizada);
    } catch (error) {
        res.status(500).json({ error: "Erro ao atualizar permuta." });
    }
};

const excluirPermuta = async (req, res) => {
    try {
        const { id } = req.params;
        const permutaDeletada = await Permuta.findById(id);

        if (!permutaDeletada) {
            return res.status(404).json({ error: "Permuta não encontrada." });
        } else if (permutaDeletada.servidor1.toString() !== req.usuario.id) {
            return res.status(403).json({ erro: true, mensagem: "Só o dono pode apagar." });
        }

        await permutaDeletada.deleteOne();

        res.status(200).json({ message: "Permuta deletada com sucesso!" });
    } catch (error) {
        res.status(500).json({ error: "Erro ao deletar permuta." });
    }
};

export { criarPermuta, buscarTodasPermutas, buscarPermutasUsuario, buscarPermutaID, alterarPermuta, excluirPermuta };