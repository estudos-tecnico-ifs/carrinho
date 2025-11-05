//. Implemente um middleware que valide números negativos. Caso o valor 
//seja menor que 0 retorne um erro 400. 
import { Request, Response, NextFunction } from "express";

export const validarNegativos = (req: Request, res: Response, next: NextFunction) => 
{ // o nextFunction é uma função que chama o próximo middleware na cadeia
    //é obrigatório colocar o nextFunction para o express entender que é um middleware, se não ele pensa que é um controller

    //nota: middleware é uma função que fica entre a requisição e a resposta, para fazer validações, autenticações, etc.
    const { qty } = req.body;   

    // CENÁRIO 1: O ERRO (O Inspetor REJEITA o pacote)
    if (qty < 0) 
    {
        console.log("passou pelo middleware: Quantidade negativa detectada.");
        
        return res.status(400).json({ error: "Quantidade não pode ser negativa." });
    }

    console.log("passou pelo middleware: Quantidade válida.");
    // CENÁRIO 2: TUDO OK (O Inspetor APROVA o pacote)
    next();
};