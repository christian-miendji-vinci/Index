import "./Instruction.css";

const Instruction = () => {
  return (
    <div>
      <dl className="meta">
        <div>
          <dt>Préparation</dt>
          <dd>30 min</dd>
        </div>
        <div>
          <dt>Cuisson</dt>
          <dd>3 h</dd>
        </div>
        <div>
          <dt>Portions</dt>
          <dd>6 personnes</dd>
        </div>
        <div>
          <dt>Difficulté</dt>
          <dd>★★★★☆</dd>
        </div>
        <div>
          <dt>Catégorie</dt>
          <dd>
            <a href="#">Plat</a>
          </dd>
        </div>
      </dl>

       <figure>
        <img src="https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=1200" alt="Boeuf bourguignon dans une cocotte" />
        <figcaption>Servi avec des pommes de terre vapeur ou des tagliatelles fraîches.</figcaption>
      </figure>
      
    </div>
  );
};

export default Instruction;
