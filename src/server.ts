import * as http from "http";                                                                       // Importando o modulo http
import { app } from "./app";

const server = http.createServer(app)                                                               // Criando servidor

const port = process.env.PORT;                                                                      // utilizando o arquivo .env para guardar chaves e portas

server.listen(port, ()=> {                                                                          // Definindo porta
    console.log(`Servidor iniciado na porta ${port}`)
})