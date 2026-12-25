import Chronometre from "./componnets/Chronometre";
import CompteARebours from "./componnets/CompteARebours";
import Clock from "./componnets/Horloge";
import MessageTemporaire from "./componnets/MessageTemporaire";


const App = () => {

  return (

    <>
        <Chronometre />
        <br />
        <Clock />

        <br/>
        <MessageTemporaire />

        <CompteARebours />
    </>
   
  )
}

export default App ;