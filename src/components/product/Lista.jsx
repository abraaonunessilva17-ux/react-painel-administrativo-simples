import React from 'react';
import './Lista.css'; //Importamos o css do componente Lista.jsx.
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
; //Importamos os ícones do Fontawesome aqui, pois é aonde usaremos mais, mas você pode importá-los nas páginas que precisar.
import { faTrash, faPen } from '@fortawesome/free-solid-svg-icons'; //Importamos somente os ícones que vamos usar, para economizar memória, se você quiser um ícone novo, deve procurar o nome dele e o inserir aqui.

export default props => {
    return (
        <ul classList="lista">
        <h4>Produtos</h4>
        {props.lista.map((item) => {
          return <li key={item.id}>{item.nome}

          <button className="remover" onClick={() => props.remover(item.id)}>
            <FontAwesomeIcon icon={faTrash} />
            Remover</button> {/*Invocamos no onClick a função {removerProdutoDaLista} que veio via {props.remover}, isso porque foi passada do Pai 'Products.jsx' para cá.*/}

          <button className="editar" onClick={() => props.editar(item)}>
          <FontAwesomeIcon icon={faPen} />
          Editar
          </button>
          {/*Invocamos no onClick a função {editarProdutoDaLista} que veio via {props.editar}, isso porque foi passada do Pai 'Products.jsx' para cá.*/}
          </li>
        })}
      </ul>
    )
}

/*
<Lista lista={lista} remover={removerProdutoDaLista} editar={editarProdutoDaLista}/>
*/