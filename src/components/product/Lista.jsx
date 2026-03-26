import React from 'react';

export default props => {
    return (
        <ul>
        {props.lista.map((item) => {
          return <li key={item.id}>Nome: {item.nome}

          <button onClick={() => props.remover(item.id)}>Remover</button> {/*Invocamos no onClick a função {removerProdutoDaLista} que veio via {props.remover}, isso porque foi passada do Pai 'Products.jsx' para cá.*/}

          <button onClick={() => props.editar(item)}>
            Editar
          </button> {/*Invocamos no onClick a função {editarProdutoDaLista} que veio via {props.editar}, isso porque foi passada do Pai 'Products.jsx' para cá.*/}
          </li>
        })}
      </ul>
    )
}

/*
<Lista lista={lista} remover={removerProdutoDaLista} editar={editarProdutoDaLista}/>
*/