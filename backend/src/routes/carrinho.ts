import { Router } from "express";
import { CarrinhoController } from "../controllers/CarrinhoController.js";

// 1. Importando o middleware validarNegativos
import { validarNegativos } from "../middleware/validarNegativos.js";

export const carrinhorouter = Router();
const carrinhoController = new CarrinhoController();

carrinhorouter.get('/carrinho', carrinhoController.listar);
carrinhorouter.post('/carrinho', carrinhoController.inserir);
carrinhorouter.delete('/carrinho/:id', carrinhoController.deletar);


// 2. ADICIONando O "validarNegativos" ANTES DO CONTROLLER:
//caso a quantidade seja negativa, o middleware retorna o erro 400 e o controller não é executado, porem se a quantidade for válida, o middleware chama o next() e o controller é executado, essa é a nova forma de chamar o controller com middleware
carrinhorouter.put('/carrinho/:id', validarNegativos, carrinhoController.atualizarQuantidade);
