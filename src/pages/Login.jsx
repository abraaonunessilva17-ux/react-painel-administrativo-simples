import React from 'react'; 
import { useNavigate } from "react-router-dom"; //Importa o hook 'useNavigate' do React Router, ele serve pra mudar de rota via código (sem clicar em link).
import './Login.css'; //Importamos o css do componente Login.jsx. 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
; //Importamos os ícones do Fontawesome aqui, pois é aonde usaremos mais, mas você pode importá-los nas páginas que precisar.
import { faRightToBracket } from '@fortawesome/free-solid-svg-icons'; //Importamos somente os ícones que vamos usar, para economizar memória, se você quiser um ícone novo, deve procurar o nome dele e o inserir aqui.

export default function Login() {
    const navigate = useNavigate(); //Essa const executa o hook 'useNavigate'. Com isso 'navigate' é usada para redirecionar o usuário.

    function handleLogin() { //Cria uma função que será executada quando o usuário clicar no botão.
        localStorage.setItem("logado", "true"); //Isso tudo salva no navegador. Note "logado e true" isso corresponde a {chave: valor}, mas aqui significa: "O usuário está logado".
        navigate("/products"); //Redireciona o usuário para "/products"
    }

    return(
        <div className="loginTopo">
          <h1>Login
            <FontAwesomeIcon icon={faRightToBracket} style={{color: "rgb(30, 207, 124)"}}/> {/*Usamos o FontAwesomeIcon para inserir um íconde de login.*/}
          </h1>
          <hr />
          <p>Para ter acesso à página Products, faça o login abaixo.</p>

          <button className="button" onClick={handleLogin}>Entrar</button> {/*Esse é o botão que quando clicado vai ativar a função que salva no "localStorage" e que depois redireciona para "/products".*/}
        </div>
    )
}

//Ou seja o fluxo é: Usuário clica no botão --> ativa função que salva o usuário logado no localStorage e depois o redireciona para 'products'.