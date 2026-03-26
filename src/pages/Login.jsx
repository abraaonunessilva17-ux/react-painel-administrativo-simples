import React from 'react'; 
import { useNavigate } from "react-router-dom"; //Importa o hook 'useNavigate' do React Router, ele serve pra mudar de rota via código (sem clicar em link).

export default function Login() {
    const navigate = useNavigate(); //Essa const executa o hook 'useNavigate'. Com isso 'navigate' é usada para redirecionar o usuário.

    function handleLogin() { //Cria uma função que será executada quando o usuário clicar no botão.
        localStorage.setItem("logado", "true"); //Isso tudo salva no navegador. Note "logado e true" isso corresponde a {chave: valor}, mas aqui significa: "O usuário está logado".
        navigate("/products"); //Redireciona o usuário para "/products"
    }

    return(
        <div>
        <h1>Login</h1>

        <button onClick={handleLogin}>Entrar</button> {/*Esse é o botão que quando clicado vai ativar a função que salva no "localStorage" e que depois redireciona para "/products".*/}
        </div>
    )
}

//Ou seja o fluxo é: Usuário clica no botão --> ativa função que salva o usuário logado no localStorage e depois o redireciona para 'products'.