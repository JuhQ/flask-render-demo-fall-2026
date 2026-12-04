const pokeCallbackFunction = () => {
  alert("poke alert");
};

document.querySelector("button#poke-button").addEventListener("click", () => {
  document.querySelector("#poke-bg").classList.add("poke-appear");

  document
    .querySelector("#poke-bg")
    .addEventListener("click", pokeCallbackFunction);
});

document
  .querySelector("button#poke-button-disappear")
  .addEventListener("click", () => {
    document.querySelector("#poke-bg").classList.remove("poke-appear");

    document
      .querySelector("#poke-bg")
      .removeEventListener("click", pokeCallbackFunction);
  });
