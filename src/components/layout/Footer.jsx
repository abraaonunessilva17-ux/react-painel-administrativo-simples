import React from 'react';
import './Footer.css'; //Importamos o css do componente Footer.jsx.
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
; //Importamos os ícones do Fontawesome aqui, pois é aonde usaremos mais, mas você pode importá-los nas páginas que precisar.
import {  faBrain } from '@fortawesome/free-solid-svg-icons'; //Importamos somente os ícones que vamos usar, para economizar memória, se você quiser um ícone novo, deve procurar o nome dele e o inserir aqui.


export default props => {
    return(
        <footer>
            <p>Feito com <span>
                <FontAwesomeIcon icon={faBrain} />
            </span> por <span><b>Abraão Nunes</b></span>.</p>
        
        </footer>
)
}