import React from 'react';
import './Nav.css'; //Importamos o css do componente Nav.jsx.
import {Link, useNavigate} from 'react-router-dom'; //Importamos { Link }, ele vem da biblioteca React Router. Quando instalamos o 'router' no nosso projeto ele cria vários componentes, um deles e o Link. E o que ele faz é substituir os links <a> que tinhamos logo abaixo dentro de <nav> pelos <Link> e <Link to> que são mais vantajosos, pois renderizam a tela sem 'recarregar' a página. Já o "useNavigate" importa o hook 'useNavigate' do React Router, ele serve pra mudar de rota via código (sem clicar em link), aqui usamos ele para criar o botão de "deslogar".
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
; //Importamos os ícones do Fontawesome aqui, pois é aonde usaremos mais, mas você pode importá-los nas páginas que precisar.
import { faRightFromBracket } from '@fortawesome/free-solid-svg-icons'; //Importamos somente os ícones que vamos usar, para economizar memória, se você quiser um ícone novo, deve procurar o nome dele e o inserir aqui.

export default props => {
    const navigate = useNavigate(); //Essa const executa o hook 'useNavigate'. Com isso 'navigate' é usada para redirecionar o usuário.

    function handleLogout() { //Cria uma função que será executada quando o usuário clicar no botão.
        localStorage.removeItem("logado"); //Isso tudo salva no navegador. Note removeItem "logado" isso significa: "O usuário está deslogado".
        navigate("/home"); //Redireciona o usuário para "/home".
    }
    return(
    <aside>
        <nav className="navegation">
            <div className="links">
            <Link to="/" >
            Home
            </Link>
            <Link to="/products" >
            Products
            </Link>
            </div>

            <button onClick={handleLogout}>Sair
                <FontAwesomeIcon icon={faRightFromBracket } />
                </button> {/*Esse é o botão que quando clicado vai ativar a função que deloga no "localStorage" e que depois redireciona para "/home".*/}
        </nav>
    </aside>
)
}