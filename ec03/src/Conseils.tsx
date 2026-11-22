import "./Conseils.css";

const Conseils = () => {
  return (
    <div>
      <aside className="tip">
        <h3>Le conseil du chef</h3>
        <blockquote>
          Préparez-le la veille : le bourguignon est encore meilleur réchauffé,
          les saveurs ont le temps de se mélanger.
        </blockquote>
        <p>
          — <cite>Alice Dupont</cite>
        </p>
      </aside>

      <section>
        <h3>Valeurs nutritionnelles</h3>
        <table>
          <thead>
            <tr>
              <th>Par portion</th>
              <th>Quantité</th>
              <th>
                <abbr title="Apports journaliers recommandés">AJR</abbr>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Énergie</td>
              <td>520 kcal</td>
              <td>26 %</td>
            </tr>
            <tr>
              <td>Protéines</td>
              <td>45 g</td>
              <td>90 %</td>
            </tr>
            <tr>
              <td>Lipides</td>
              <td>28 g</td>
              <td>40 %</td>
            </tr>
            <tr>
              <td>Glucides</td>
              <td>12 g</td>
              <td>5 %</td>
            </tr>
          </tbody>
        </table>
      </section>

      <hr />

      <section>
        <h3>Questions fréquentes</h3>
        <details>
          <summary>Peut-on le congeler ?</summary>
          <p>
            Oui, sans problème, jusqu'à 3 mois. Décongelez-le au réfrigérateur
            la veille et réchauffez-le doucement à la casserole.
          </p>
        </details>
        <details>
          <summary>Quel vin choisir ?</summary>
          <p>
            Un rouge de Bourgogne reste la référence, mais n'importe quel rouge
            sec et fruité fera l'affaire. Inutile d'y mettre une grande
            bouteille.
          </p>
        </details>
      </section>

      <hr />
      <p style={{ color: "#777", fontSize: "0.9rem" }}>
        Publiée le <time dateTime="2026-09-01">1er septembre 2026</time> ·
        Dernière modification le{" "}
        <time dateTime="2026-09-12">12 septembre 2026</time>
      </p>
    </div>
  );
};

export default Conseils;
