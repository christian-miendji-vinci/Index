import { useState } from "react";
import { Button, Container, Typography } from "@mui/material";

const ChangeTheme = () => {
  // false = thème clair, true = thème sombre
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(prev => !prev);

  // Styles du conteneur thématisé
  const containerSx = {
    backgroundColor: isDark ? "#121212" : "#ffffff",
    color: isDark ? "#ffffff" : "#121212",
    border: "1px solid",
    borderColor: isDark ? "#333333" : "#dddddd",
  };

  return (
    <>
      {/* Le bouton : texte seul (pas de Container ni de Typography dedans) */}
      <Button
        type="button"
        variant="contained"
        size="small"
        onClick={toggleTheme}
        aria-label={isDark ? "Basculer vers le thème clair" : "Basculer vers le thème sombre"}
      >
        {isDark ? "Passer  clair" : "Passer en sombre"}
      </Button>

      {/* Le conteneur thématisé : c'est LUI qui change de couleur */}
      <Container  sx={containerSx}>
        <Typography variant="h6" gutterBottom>
          {isDark ? "Thème sombre actif 🌙" : "Thème clair actif ☀️"}
        </Typography>
        <Typography variant="body1">
          Ceci est le contenu du conteneur. Le fond et le texte changent quand vous
          cliquez sur le bouton ci-dessus.
        </Typography>
      </Container>
    </>
  );
};

export default ChangeTheme;