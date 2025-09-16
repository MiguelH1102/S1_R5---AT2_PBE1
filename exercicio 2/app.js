const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post(`/numero/media`, (req,res)=>{

try {
    const {nome, notas}= req.body;
    const soma = notas.reduce((acc, nota) => acc + nota);
    const media = soma / notas.length;
    if(nome == "" || !isNaN(nome) || notas == ""){
        res.status(404).json({error:("Nome ou notas invalidas")})
    }else
    if(media < 6){
         res.status(201).json({menssagem:(`O aluno ${nome} está reprovado a media dele é de ${media}`)})
    }else{
        res.status(201).json({menssagem:(`O aluno ${nome} esta Aprovado a media dele foi de ${media}`)})
    }
    
    //As variaveis const {nome, notas}, const soma e const media a primeira variavel vai requirir o body, a segunda vai somar os numeros e a terceira vai dividir os numeros pelo a quantidade que eles tem.
    //Os if vão verificar se os alunos estão dentro da media ou fora da media, e tem um if que vai ferificar se esta escrito errado 
    

} catch (error) {
    console.error(`Erro` , error)
    res.status(500).json({errorMassage: `error`});
}



});

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em localhost:${PORT}`);
})