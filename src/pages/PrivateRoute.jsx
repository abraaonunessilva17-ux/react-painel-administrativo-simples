//Esse é o componente que criamos para barrar a entrada na página 'products' para usuários que não estão logados.
import React from 'react';
import { Navigate } from 'react-router-dom'; //Importa o componente Navigate do React Router, que serve para redirecionar o usuário automaticamente.

export default function PrivateRoute({ children }) { //Cria o componente PrivateRoute. o { children } significa que vai receber um componente dentro dele. Esse componente que é recebido é o <Products /> que vem do Router.jsx.
    const logado = localStorage.getItem("logado"); //Pega do navegador o valor salvo, se o usuário clicou em login -> "usuário" = "true". Se não é null.

    if(!logado) { //Condição que diz: Se não estiver logado
        return <Navigate to="/login" />; //Redireciona automaticamente para "/login".
    }

    return children; //children aqui quer dizer: Se estiver logado, redireciona o usuário automaticamente para "products", pois ele veio via children do Router.jsx.
}