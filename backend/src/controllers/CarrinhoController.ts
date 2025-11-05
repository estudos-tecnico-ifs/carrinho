import { Request, Response } from "express";
import { ProdutoRepository } from "../repository/ProdutoRepository.js";

let t=0;//usado apenas pra testes
export class CarrinhoController 
{

    private repo:ProdutoRepository;

    constructor() 
    {
        this.repo = new ProdutoRepository();
    }

//     1. Como primeira tarefa, crie uma função listar no CarrinhoController para 
// um endpoint com método GET e URL “/carrinho” que retorne todos os 
// itens contidos na array carrinho (utils/carrinho.ts).  

   
    //listar todos os itens do carrinho
    listar = (req: Request, res: Response) => 
    {
        console.log("Listando itens do carrinho...");

        const itensDoCarrinho = this.repo.listar();//chamando o método listar do repositório
        res.status(200).json(itensDoCarrinho);//codigo 200 - OK
    }

    //iserir um novo item no carrinho
    inserir = (req: Request, res: Response) => //é chamado  no front aperta o botao "adicionar item aleatorio"
    {
        console.log("Inserindo item no carrinho...");

        const novoItem = req.body;
        this.repo.inserir(novoItem);//chamando o método inserir do repositório
        res.status(201).json({ message: "Item inserido no carrinho com sucesso!" });//codigo 201 - Created
    }

    
    //deletando um item do carrinho
    deletar = (req: Request, res: Response) => 
    {
        console.log("Removendo item do carrinho..." +t++);

        const id = Number(req.params.id);
        this.repo.deletar(id);//chamando o método deletar do repositório
        res.status(200).json({ message: "Item removido do carrinho com sucesso!" });//codigo 200 - OK
    }

    //Para persistir a alteração da quantidade do carrinho, crie uma função 
    // atualizarQuantidade no CarrinhoController para um endpoint com 
    // método PUT e URL “/carrinho/:id”. Essa função irá receber por body o 
    // atributo qty. EX: const { qty } = req.body; 
    atualizarQuantidade = (req: Request, res: Response) => 
    {
        console.log("Atualizando quantidade do item no carrinho...");

        const id = Number(req.params.id);
        const { qty } = req.body;

        this.repo.atualizarQuantidade(id, qty);
        res.status(200).json({ message: "Quantidade do item atualizada com sucesso!" });
    }
}