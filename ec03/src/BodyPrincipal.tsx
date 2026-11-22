import './BodyPrincipal.css' ;
import Title from './Title';
import Preparation from './Preparation';
import Ingredients from './Ingredients';
import Instruction from './Instruction';
import Conseils from './Conseils';



const BodyPrincipal = () => {

    return(
        <div className="layout">
          <article className="recipe">
             <Title />
             <Instruction />
             <Ingredients />
             <Preparation />
             <Conseils />
          </article>
        </div>
    )
} ;

export default BodyPrincipal ;