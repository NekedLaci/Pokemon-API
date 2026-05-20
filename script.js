function startGame() {
  document.getElementById("menu").style.display = "none";
  document.getElementById("game").style.display = "flex";
}

let pokemons = [];
let selected1 = null;
let selected2 = null;

let hp1 = 100;
let hp2 = 100;

async function startGame() {

  document.getElementById("menu").style.display = "none";
  document.getElementById("game").style.display = "flex";

  document.getElementById("p1Name").innerText =
    document.getElementById("player1Name").value || "Player 1";

  document.getElementById("p2Name").innerText =
    document.getElementById("player2Name").value || "Player 2";

  loadPokemons();
}

async function loadPokemons() {

  const container = document.getElementById("pokemonCards");

  for(let i = 1; i <= 6; i++) {

    const randomId = Math.floor(Math.random() * 151) + 1;

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
    const data = await response.json();

    pokemons.push(data);

    const card = document.createElement("div");
    card.classList.add("pokemon-card");

    card.innerHTML = `
      <img src="${data.sprites.front_default}">
      <h3>${data.name}</h3>
    `;

    card.onclick = () => selectPokemon(data);

    container.appendChild(card);
  }
}

function selectPokemon(pokemon) {

  if(selected1 === null) {

    selected1 = pokemon;

    document.getElementById("p1Pokemon").innerText = pokemon.name;
    document.getElementById("p1Image").src = pokemon.sprites.front_default;

    hp1 = pokemon.stats[0].base_stat;

    document.getElementById("p1HP").innerText = "HP: " + hp1;
    document.getElementById("p1Attack").innerText =
      "Attack: " + pokemon.stats[1].base_stat;

    updateHealthBar("p1HealthBar", hp1);

  } else if(selected2 === null && pokemon.name !== selected1.name) {

    selected2 = pokemon;

    document.getElementById("p2Pokemon").innerText = pokemon.name;
    document.getElementById("p2Image").src = pokemon.sprites.front_default;

    hp2 = pokemon.stats[0].base_stat;

    document.getElementById("p2HP").innerText = "HP: " + hp2;
    document.getElementById("p2Attack").innerText =
      "Attack: " + pokemon.stats[1].base_stat;

    updateHealthBar("p2HealthBar", hp2);
  }
}

function attack() {

  if(!selected1 || !selected2) {
    alert("Mindkét játékos válasszon Pokémont!");
    return;
  }

  let attack1 = selected1.stats[1].base_stat;
  let attack2 = selected2.stats[1].base_stat;

  hp2 -= Math.floor(Math.random() * attack1);
  hp1 -= Math.floor(Math.random() * attack2);

  if(hp1 < 0) hp1 = 0;
  if(hp2 < 0) hp2 = 0;

  document.getElementById("p1HP").innerText = "HP: " + hp1;
  document.getElementById("p2HP").innerText = "HP: " + hp2;

  updateHealthBar("p1HealthBar", hp1);
  updateHealthBar("p2HealthBar", hp2);

  if(hp1 <= 0 || hp2 <= 0) {

    let winner = hp1 > hp2
      ? document.getElementById("p1Name").innerText
      : document.getElementById("p2Name").innerText;

    document.getElementById("winner").innerText =
      "🏆 Győztes: " + winner;
  }
}

function updateHealthBar(id, hp) {

  let bar = document.getElementById(id);

  let percent = hp;

  if(percent > 100) percent = 100;

  bar.style.width = percent + "%";

  if(percent > 60) {
    bar.style.background = "limegreen";
  }
  else if(percent > 30) {
    bar.style.background = "orange";
  }
  else {
    bar.style.background = "red";
  }
}