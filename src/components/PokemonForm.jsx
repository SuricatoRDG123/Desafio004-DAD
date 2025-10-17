import React, { useState } from "react";

export default function PokemonForm({ onAddPokemon }) {
  const [nome, setNome] = useState("");
  const [tipo, setTipo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [poder, setPoder] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nome || !tipo || !descricao || !poder) {
      setErro("🚨 Todos os campos são obrigatórios!");
      setMensagem("");
      return;
    }

    const novoPokemon = { nome, tipo, descricao, poder };

    onAddPokemon(novoPokemon);
    setMensagem("✅ Pokémon cadastrado com sucesso!");
    setErro("");

    setNome("");
    setTipo("");
    setDescricao("");
    setPoder("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="input-group">
        <label>Nome do Pokémon</label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Ex: Pikachu"
        />
        <small>Digite o nome completo do Pokémon.</small>
      </div>

      <div className="input-group">
        <label>Tipo</label>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="">Selecione o tipo</option>
          <option>🔥 Fogo</option>
          <option>💧 Água</option>
          <option>🌱 Grama</option>
          <option>⚡ Elétrico</option>
          <option>🧠 Psíquico</option>
          <option>🪨 Pedra</option>
        </select>
        <small>Escolha o tipo principal do Pokémon.</small>
      </div>

      <div className="input-group">
        <label>Descrição</label>
        <textarea
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Ex: Um Pokémon elétrico cheio de energia!"
        />
        <small>Adicione uma breve descrição do Pokémon.</small>
      </div>

      <div className="input-group">
        <label>Poder</label>
        <input
          type="number"
          value={poder}
          onChange={(e) => setPoder(e.target.value)}
          min="0"
          max="100"
          placeholder="0 a 100"
        />
        <small>Defina o nível de poder entre 0 e 100.</small>
      </div>

      <button type="submit" className="btn">
        Cadastrar Pokémon
      </button>

      {mensagem && <p className="toast success">{mensagem}</p>}
      {erro && <p className="toast error">{erro}</p>}
    </form>
  );
}
