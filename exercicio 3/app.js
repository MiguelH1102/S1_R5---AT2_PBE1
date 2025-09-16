const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post(`/soma/`, (req,res)=>{

try {
    const { numeros } = req.body;
        const resultado = numeros.reduce((acc, numero) => acc + numero);
        if(numeros.some(num => isNaN(Number(num)))){
            
        return res.status(400).json({ error: "Você não digitou números, tente denovo!" });
        }
        res.status(200).json({ menssagem: (`Os numeros são ${numeros}! O resultado da soma é: ${resultado}`)})
        //As variaveis const {numeros} vai requirir os numeros no body e a variavel const resultado vai somar esses numeros.
        //O if vai ver se os numeros são letras ou não e se forem letras a soma não vai ocorrer.
    
} catch (error) {
    console.error(`Erro` , error)
    res.status(500).json({errorMassage: `error`});
}



});

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em localhost:${PORT}`);
})