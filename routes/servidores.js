import { Router } from "express";
import { criarServidor, loginServidor, buscarTodosServidores, buscarServidorID, alterarServidor, excluirServidor } from "./../controllers/servidores.js";
import verificarToken from "../middleware/verificarToken.js";

const router = Router();

router.post('/servidores', criarServidor);

router.post('/servidores/login', loginServidor);

router.get('/servidores', verificarToken, buscarTodosServidores);

router.get('/servidores/:id', verificarToken, buscarServidorID);

router.put('/servidores/:id', verificarToken, alterarServidor);

router.delete('/servidores/:id', verificarToken, excluirServidor);

export default router;