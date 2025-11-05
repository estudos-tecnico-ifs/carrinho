import { Produto } from "../entities/Produto.js";
import { carrinho } from "../utils/carrinho.js";

export class ProdutoRepository 
{
    
    //uma função para listar todos os produtos do carrinho
    listar(): Produto[] 
    {
        return carrinho;
    }

    //uma função para inserir um produto no carrinho
    inserir(produto: Produto): void 
    {
        carrinho.push(produto);
    }

    //deletar um produto do carrinho pelo id
    deletar(id: number): void 
    {
        const index = carrinho.findIndex(produto => Number(produto.id) === id);
        if (index !== -1) 
        {
            carrinho.splice(index, 1);
        }
    }

    //atualizar a quantidade de um produto no carrinho pelo id
    atualizarQuantidade(id: number, qty: number): void 
    {
        console.log("Atualizando quantidade no repositório...");
        const produto = carrinho.find(produto => Number(produto.id) === id);//encontrando o produto pelo id
        if (produto) //se o produto existir
        {
            produto.qty = qty;//atualizando a quantidade
        }
    }

}
