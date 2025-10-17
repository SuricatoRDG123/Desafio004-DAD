import React, { useState } from "react";
import PokemonForm from "./components/PokemonForm";
import "./App.css";

function App() {
  const [pokemons, setPokemons] = useState([]);

  const handleAddPokemon = (pokemon) => {
    setPokemons([...pokemons, pokemon]);
  };

  return (
    <div className="container">
      <h1 className="title">📘 Cadastro de Pokémons</h1>
      <p className="subtitle">Crie e registre seus próprios Pokémons!</p>
      <PokemonForm onAddPokemon={handleAddPokemon} />

      {pokemons.length > 0 && (
        <div className="list-container">
          <h2>📋 Pokémons Cadastrados</h2>
          <div className="pokemon-grid">
            {pokemons.map((p, index) => (
              <div key={index} className="card">
                <h3>{p.nome}</h3>
                <span className="type">{p.tipo}</span>
                <p className="power">💪 Poder: {p.poder}</p>
                <p className="desc">{p.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
