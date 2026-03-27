import React from 'react'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
; //Importamos os ícones do Fontawesome aqui, pois é aonde usaremos mais, mas você pode importá-los nas páginas que precisar.
import {  faLayerGroup } from '@fortawesome/free-solid-svg-icons'; //Importamos somente os ícones que vamos usar, para economizar memória, se você quiser um ícone novo, deve procurar o nome dele e o inserir aqui.

export default props => {
    return( 
        <span><b><header>
        <FontAwesomeIcon icon={faLayerGroup} />
        Ab.Nunes
        </header></b></span>
)
}