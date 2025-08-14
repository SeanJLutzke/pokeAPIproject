//get data
document.addEventListener("DOMContentLoaded", function () {
    let form = document.getElementById("pokeForm")
    const pokemonDataContainer = document.getElementById("pokemon-data") 
    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        console.log("prevented reload");
        let pokeInput = document.getElementById("pokeInput").value;
        console.log(pokeInput);
        let pokeUrl = "https://pokeapi.co/api/v2/pokemon/";
        pokeUrl += pokeInput.trim().toLowerCase();
        console.log(pokeUrl);
        let pokeResponse = await fetch(pokeUrl);
        
//error handling
        if (!pokeResponse.ok) {
            console.error("Error: Unable to fetch Pokemon data.");
            pokemonDataContainer.innerHTML = `<p>Error: ${pokeInput} data not found.</p>`;        
        }

//Parse and return data
        let pokeData = await pokeResponse.json();
        console.log(pokeData);
        pokemonDataContainer.innerHTML = `
        <h2>name: ${pokeData.name}</h2>
        <img src= "${pokeData.sprites.front_default}"/>
        <p>type: ${pokeData.types.map(type=>type.type.name).join(" ")}</p>
        `


    });
});


