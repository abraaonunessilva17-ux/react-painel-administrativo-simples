import React from 'react'; 

export default props => {
    return (
        <div>
          <input placeholder="Digite um produto" type="text" value={props.digitado} onChange={props.mostrar} /> {/*Note que usamos {props.digitado} no value e {props.mostrar} no onChange, isso é pq estamos recebendo esses valores do Pai 'Products.jsx'.*/}

          <button className="add" type="submit" onClick={props.enviar}> {props.editandoId !== null ? "Atualizar" : "Adicionar"}
          </button> {/*Usamos o ternário que diz: se o estado 'editandoId' for clicado, então mostrar "Atualizar", se não mostrar "Adicionar". OBS: Note que usamos {props.editando} isso pq recebemos esse estado do Pai 'Products.jsx'.*/}

          <p>{props.erro}</p> {/*Essa tag p mostra o erro assim que adicionamos sem ter adicionado texto. OBS: Note que usamos {props.erro} isso pq recebemos esse estado do Pai 'Products.jsx'. */}

          <p>Produto: <span><strong>{props.digitado}</strong></span></p> {/*Note que temos {props.digitado}, isso porque estamos recebendo esse estado do pai 'Products.jsx'.*/}
          <br/>
        </div> 
    )

}


/*<Form digitado={digitado} setDigitado={setDigitado} enviar={enviarTextoDigitadoParaLista} erro={erro} editandoId={editandoId} mostrar={mostrarDigitoNoInput}/>*/
