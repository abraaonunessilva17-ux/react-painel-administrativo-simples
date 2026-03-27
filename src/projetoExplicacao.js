//Nesse arquivo teremos as explicações dos passos que usamos na criação desse projeto. 

//O que fizemos no projeto, veja abaixo:
/*
● Login fake
● Dashboard
● CRUD de produtos
● Navegação
● API fake
● Layout padrão
● Ícones do FontAwesome
● Bootstrap ou CSS próprio
*/

//MAS PARA EVITAR DORES DE CABEÇA, adotamos uma metodologia lógica que foi da seguinte forma.

//Como tínhamos muita coisa a fazer como: O crud, a estrutura de páginas, o css com bootstrap, o fontawesome, router etc, então começamos com o PRINCIPAL que foi o CRUD.

//Fizemos assim: 1°) A lógica 'principal' do projeto no App.jsx, pois a regra é: Fazer funcionar, depois organizar. O que fizemos em App.jsx foi o CRUD, ou seja, criamos o input para digitar os produtos, um botão para salvar, a render da lista, e toda a lógica disso com 'useState', funções e etc.

//2°) Começamos o processo de COMPONENTIZAÇÃO! Depois de tudo funcionando, começamos a 'mover' essas coisas de App.jsx para seus respectivos componentes. A lógica principal do CRUD ficou no componente Products.jsx, pois ele seria o componente Pai que passaria as props para os 'filhos'. OBS: Ficava no Pai todas as 'funções' e os 'estados' do projeto. Os componentes filhos (Form.jsx e Lista.jsx) receberam do Pai as 'props' necessárias, props essas que mandavam 'estados' e 'funções' para que os filhos recebessem esses dados.

//3°) Depois começamos o uso da API fake! Pois apesar de já ter um CRUD funcional, o projeto precisava de API. Então com os componentes todos em posições: Products.jsx sendo o Pai, e Form.jsx e Lista.jxs sendo filhos, no Pai 'Products.jsx' fizemos as 'requisições' para o back/API fake. Fizemos um GET para que ao iniciar a página buscássemos do back os produtos, fizemos um DELETE para remover do back os produtos, fizemos um PUT para editar no back os produtos e fizemos um POST para criarmos novos produtos no back. OBS: Essas requests foram feitas nas mesmas funções que já tínhamos no CRUD! 

//OBS: Como não tínhamos um backend, tivemos que instalar localmente via TERMINAL um "json server" que foi o arquivo 'db.json' para ser o back/API do projeto. 

//4°) Criamos o componente Router.jsx que é o responsável pelas rotas! Nele ajustamos as rotas das páginas Home, Products e Login.

//5°) Depois criamos o componente Nav, pois ele será usado no Layout.jsx através do Router para ajustar a navegação das páginas. 

//6°) Criamos o componente Layout.jsx. Ele é o responsável por definir a estrutura fixa da aplicação: Header, Nav, Footer e um Outlet --> Espaço dinâmico para o conteúdo/páginas. E é justamente nele que aninhamos esses componentes, observe abaixo:

/*
Layout.jsx.

export default function Layout() {
  return (
    <>
      <header>Header</header>
      <Nav />
      <main>
        <Outlet /> OUTLET REPRESENTA AS PÁGINAS DINÂMICAS QUE SERÃO MOSTRADAS.
      </main>
      <footer>Footer</footer>
    </>
  );
}
  OBS: Os <> </> são o 'Fragment' que agrupam vários componentes sem precisar de <div>.

  OBS: O <main> usado aí não é um 'componente' é apenas uma tag que usamos pra incluir o <outlet>, você não precisa mais criar um componente inteiro só pra isso!
*/

//7°) Depois de criar o componente Layout, tivemos que adicionar o mesmo nas rotas do Router.jsx, pois sem isso é impossível termos o funcionamento correto, por isso importamos ele em Layout, e o inserimos no <Route ><Route /> de forma que as rotas das páginas de layout, ou seja as 'Home e Products' ficassem dentro dele.

//8°) Ajustamos/criamos os componentes Home, Login, Header, Footer que ainda faltavam. E após isso, o projeto já funcionava totalmente, faltava somente a estilização com CSS Bootstrap, FontAwesome e Login fake.

//9°) Ajustamos o componente Login usando {useNavigate}. Esse foi o processo que fizemos para que assim que estivéssemos na página de Login e clicássemos no botão, esse clique salvaria o usuário (ou seja, um login fake) e o redirecionaria para a página 'products'.

//10°) Criamos um componente chamado PrivateRoute que serve para "barrar" o usuário de acessar a página "Products" sem ter feito um (login fake). E depois disso tivemos que ir no compoente Routes.jsx, importar o PrivateRoute lá e depois "envolver" o <Products /> dentro do <PrivateRooute>.

//11°) Daí tivemos que criar no componente Nav.jsx que já tínhamos, o botão de "Sair". Para que não estivéssemos mais logados, por isso tivemos que usar lá também o {useNavigate}. Fizemos de tal forma que quando clicamos no botão somos deslogados e automaticamente redirecionados para "home".

//12°) Depois fizemos o css do projeto.

//13°) Importamos o fontAwesome e usamos ele nas páginas onde iríamos precisar, ou seja a maior parte em Lista.jsx. OBS: Quando for importar os ícones que vai usar no componente, você precisa antes descobrir o nome do ícone (geralmente 'faAlgumacoisa') e inserir no import junto com os outros que vai usar.


