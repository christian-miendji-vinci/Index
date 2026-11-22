import "./Autor.css" ;

const Autor = () => {
  return (
    <div>
      <section className="author">
        <img src="https://i.pravatar.cc/128?img=47" alt="Photo de l'auteur" />
        <div>
          <h3>Alice Dupont</h3>
          <p>
            Passionnée de cuisine française traditionnelle.
            <br />
            12 recettes publiées.
          </p>
          <a href="#">Voir ses recettes</a>
        </div>
      </section>
    </div>
  );
};

export default Autor;
