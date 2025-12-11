const express = require("express");
const app = express();
const mysql = require("mysql2");
const cors = require("cors");
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "alonso_24122005_",
    database: "dinosaurios"
})

app.get("/dinosaurio", (req, res)=>{
    db.query("SELECT * FROM dinosauriofav", (err, result)=>{
        if(err){
            console.error(err);
            res.status(500).json({error: "Error en el servidor."});
        }else{
            res.send(result);
        }
    })
})

app.get("/dinosaurio/:num", (req, res)=>{
    const num = req.params.num;
    db.query("CALL buscarDinoxnumero(?)", [num], (err, result)=>{
        if(err){
            console.error(err);
            res.status(500).json({error: "Error en el servidor."});
        }else{
            res.send(result[0]);
        }
    })
})

const puerto = 3001;
app.listen(puerto, ()=>{
    console.log("Puerto activado :D")
})
