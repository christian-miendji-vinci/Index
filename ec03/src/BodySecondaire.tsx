import "./BodySecondaire.css" ;
import Autor from "./Autor";
import NewLetter from "./NewLetter";

const BodySecondaire = () => {
    return(
       <div>
          <aside className="sidebar">
            <Autor />
            <NewLetter />
          </aside>
       </div>
    )
} ;

export default BodySecondaire ;

