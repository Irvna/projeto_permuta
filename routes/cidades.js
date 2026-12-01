import { Router } from "express";
import { criarCidade, buscarTodasCidades, buscarCidadeID, alterarCidade, excluirCidade } from "./../controllers/cidades.js";
import verificarToken from "../middleware/verificarToken.js";

const router = Router();

router.post('/cidades', criarCidade);

router.get('/cidades', buscarTodasCidades);

router.get('/cidades/:id', verificarToken, buscarCidadeID);

router.put('/cidades/:id', verificarToken, alterarCidade);

router.delete('/cidades/:id', verificarToken, excluirCidade);

export default router;