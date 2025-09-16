const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post(`/soma/`, (req,res)=>{

try {
    const { numeros } = req.body;
        const numerosValidos = numeros.filter(letras => !isNaN(Number(letras)));

       const soma = numerosValidos.reduce((valorAcumulado, atual ) => valorAcumulado + Number(atual), 0);


       res.status(200).json({resultado:(`A soma dos numeros são ${soma}`)})
} catch (error) {
    console.error(`Erro` , error)
    res.status(500).json({errorMassage: `error`});
}
//As variaveis const {numeros} vai requirir numeros para o body, a variavel const numerosValidos vai filtrar para que a soma ignore as letras e a variavel const soma vai somar os numeros dentro do body.


});

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em localhost:${PORT}`);
})