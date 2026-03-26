import React from 'react';
import { BrowserRouter } from 'react-router-dom'; //Importamos o router aqui pois é mais comum.
import AppRoutes from './router'; //Importei o componente de rotas que me permite usar o Router.
/*import Products from './pages/Products'; //Importamos o componente 'Products.jsx' que é o 'Pai' desse projeto.*/

function App() {
  return (
    <BrowserRouter>
      <div>
        <AppRoutes />
      </div>
    </BrowserRouter>
  )
}

export default App
//DICA ESMERALDA: Sempre que for começar um projeto mais complexo como esse, primeiro de tudo faça a lógica 'principal' do projeto no App.jsx, assim como começamos a fazer nesse projeto, pois te poupa muita 'dor de cabeça' desnecessária! A regra é: Fazer funcionar, depois organizar. Por isso começamos aqui e depois iremos mover cada componente filho para o seu devido lugar.

