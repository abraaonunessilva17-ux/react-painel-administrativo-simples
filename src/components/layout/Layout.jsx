import React from 'react'; 
import {Outlet} from 'react-router-dom'; //Importamos o componente Outlet do React Router, ele funciona como um espaço dinâmico dentro do Layout, onde serão renderizadas as páginas conforme a rota atual. Ex: Ao acessar "/products", o componente 'Products' será exibido no lugar de <Outlet />.
import Header from './Header'; //Importei o componente Header.jsx pois ele será organizado aqui em Layout.
import './Layout.css'; //Importamos o css do componente Layout.jsx.
import Footer from './Footer'; //Importei o componente Footer.jsx pois ele será organizado aqui em Layout.
import Nav from './Nav'; //Importei o componente Nav.jsx pois ele será organizado aqui em Layout.

export default function Layout() {
    return(
        <>
        <div className="layout"> {/*Essa div serve pra que no CSS eu ajuste as posições do header, main e footer.*/}
          <div className="topo">
            <Header className="header" />
            <Nav className="nav" />
          </div>

          <main>
            <Outlet className="outlet"/>
          </main>

          <Footer className="footer"/>
        </div>
        </>
    )
}