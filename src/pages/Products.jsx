import {useState, useEffect} from 'react';
import Form from '../components/product/Form'; //Importamos o componente Form.jsx que será um filho de 'Products'.
import Lista from '../components/product/Lista'; //Importamos o componente Lista.jsx que será um filho de 'Products'. 

function CriarProduto () {
const [lista, setLista] = useState([]); //Estado que guarda a lista.
  const [digitado, setDigitado] = useState(""); //Estado que guarda o que é digitado no input.
  const [erro, setErro] = useState(""); //Estado que mostrará erro se tentar enviar input sem texto.
  const [editandoId, setEditandoId] = useState(null); //Estado que guarda o ítem que será editado.

  function mostrarDigitoNoInput(event) {
    setDigitado(event.target.value); //Usamos setDigitado para alterar o estado 'digitado', e ele aqui recebe o que digitamos no campo input que é o 'event.target.value'.
 }

 function enviarTextoDigitadoParaLista() {
    if(digitado === "") {
       setErro("Insira um produto!");
       return //Encerra o código aqui.
    }

    //SE ESTIVER EDITANDO
    if (editandoId !== null) { //Se 'editandoId' for diferente de 'null', ou seja, quando clicar em 'editar'.
      fetch(`http://localhost:3000/produtos/${editandoId}`, { /*no fetch() estamos dizendo, quero mexer nesse produto específico.*/
         method: "PUT", /*Passamos o método PUT pra editar/atualizar.*/
         headers: {
            "Content-Type": "application/json"
            /*O headers informa: Estou enviando dados em formato JSON. Sem isso a API pode n entender os dados e ignorar o 'body'.*/
         },
         body: JSON.stringify({ /*No body usamos 'stringify' porque o fetch só entende "string".*/
            id: editandoId,
            nome: digitado /*id e nome são o conteúdo da atualização. E a API pegará esse objeto inteiro e substituirá o antigo pelo novo que foi editado.*/
         })
      })
      .then(() => {
        const novaLista = lista.map((item) => { //Criamos uma nova lista onde fazemos o 'map'.
            if (item.id === editandoId) { //Se o item.id for o mesmo que estamos editando..
              return {
                ...item, //Copia todas as propriedades do objeto.
                nome: digitado //Agora sobrescrevemos o nome antigo pelo novo.
              };
            }
            return item; //Isso quer dizer, diferente de acima quando o ítem.id era o mesmo que seria editado e por isso trocávamos seu valor, isso aqui apenas devolve o ítem de volta igualzinho antes se não for o ítem correto.
          });
    
          setLista(novaLista); //Se tivermos alterado o ítem atualizamos a lista com a nova.
          setEditandoId(null); //Voltamos setEditando para (null) indicando que não estamos mais em modo edição.
          setDigitado(""); //Limpa o campo input na tela.
          setErro(""); //Limpamos o erro.
          return;
      })
    }

    const produtos = { //Criamos esse 'produto' para organizar o ítem que é digitado no input de forma que ele tenha um 'id' que será usado para 'deletar' o mesmo.
      nome: digitado
    }
    fetch("http://localhost:3000/produtos", {  /*no fetch() estamos dizendo, quero mandar  o produto que digitei para esse enedereço de back.*/
        method: "POST", /*Metodo POST para inserirmos o produto no back.*/
        headers: {
            "Content-Type": "application/json"  /*O headers informa: Estou enviando dados em formato JSON. Sem isso a API pode n entender os dados e ignorar o 'body'.*/
        },
        body: JSON.stringify(produtos) /*No body usamos 'stringify' porque o fetch só entende "string".*/
    })
    .then(res => res.json()) //Pega a resposta da API 'res' e transforma em JSON de verdade.
    .then(data => { //Pega os dados já convertidos (data) para atualizar no estado 'lista'.
        setLista([...lista, data]); //Usamos a função 'setLista' para inserir o que foi digitado no input e que foi mandando pra API e voltou como 'data', para isso fizemos a cópia da lista, e passamos 'data' aqui.
        setDigitado(""); //Para limpar o campo de digitação.
        setErro(""); //Limpa o aviso assim que um produto é adicionado.
    })
  }

  function removerProdutoDaLista(id) { //Usamos o id para representar o ítem que será apagado.
    fetch(`http://localhost:3000/produtos/${id}`, {
        method: "DELETE"
        /*No 'fetch()' passamos o endereço do backend onde estão os produtos, e o ${id} é o id do produto que quero remover. O "DELETE" indica o tipo de request.*/
    })
    .then(() => { //then() e o que está nela só roda depois que a API respondeu.
        const novaLista = lista.filter((item) => item.id !== id); //Fizemos uma cópia da lista, e usamos filter para deixar nela somente os ítens que não possuem o 'id' do ítem que será apagado.
        setLista(novaLista); //Usamos a 'novaLista' já com os ítens que sobraram para atualizar a lista antiga.
    })
 }

 function editarProdutoDaLista(item) { //Quando clicamos no botão 'editar' ativamos essa função.
    setEditandoId(item.id); //Dizemos qual botão está sendo editado pelo (item.id), e usamos 'setEditandoId' para isso.
    setDigitado(item.nome); //Com isso estamos fazendo o texto do ítem ou (item.nome) mostrar esse nome no input, e usamos 'setDigitado' para isso.
  }

  useEffect(() => { //Usamos useEffect para que ele carregue um código assim que a tela iniciar junto com os componentes.
    fetch("http://localhost:3000/produtos") //Endereço do back da onde pegaremos os produtos usando GET.
    .then(res => res.json()) //Pega a resposta da API 'res' e transforma em JSON de verdade.
    .then(data => setLista(data)) //Pega os dados já convertidos (data) e os joga no estado 'lista'.
  }, []) //Usando [] dizemos que essa requisição será feita apenas uma vez ao carregar a página.


  return (
    <div>
       <h1>Products</h1>
       <hr />
       <p>Abaixo temos o CRUD de produtos.</p>
       <br />
       <Form digitado={digitado} setDigitado={setDigitado} enviar={enviarTextoDigitadoParaLista} erro={erro} editandoId={editandoId} mostrar={mostrarDigitoNoInput}/> {/*Essas são todas as 'props' que estamos mandando para o componente Form.jsx, pois ele precisará puxar para ele esses dados. */}

       <Lista lista={lista} remover={removerProdutoDaLista} editar={editarProdutoDaLista}/> {/*Essas são todas as 'props' que estamos mandando para o componente Lista.jsx, pois ele precisará puxar para ele esses dados.*/}
     </div>
  )
}

export default CriarProduto;