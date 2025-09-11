const pianoKeys = document.querySelectorAll(".piano-keys-hp .keyhp");
const volumeSlider = document.querySelector(".volume-slider input")
const keysCheck = document.querySelector(".keys-check input");


let mapedKeys = [];

let audio = new Audio("src/tunes/harryPotterTheme/a.mp3");

const playTune = (keyhp) => {
  audio.src = `src/tunes/harryPotterTheme/${keyhp}.mp3`;
  audio.play();

  const clickedKey = document.querySelector(`[data-key="${keyhp}"]`);
  clickedKey.classList.add("active");
  setTimeout(() => {
    clickedKey.classList.remove("active");
  }, 150);
};

pianoKeys.forEach((keyhp) => {
  keyhp.addEventListener("click", () => playTune(keyhp.dataset.keyhp));
  mapedKeys.push(keyhp.dataset.keyhp);
});

document.addEventListener("keydown", (e) => {
  if (mapedKeys.includes(e.keyhp)) {
    playTune(e.keyhp);
  }
});

// evento para o volumeSlider
const handleVolume = (e)=>{
    audio.volume= e.target.value;
}

const showHideKeys = () =>{
    pianoKeys.forEach(keyhp => keyhp.classList.toggle("hide"))
}

volumeSlider.addEventListener("input", handleVolume)

keysCheck.addEventListener("click", showHideKeys)

const themeSequence = [
  "E", "G", "F", "E", "B", "D", "C", "A",
  "E", "G", "F", "E", "B", "D", "C", "B",
  "E", "G", "F", "E", "B", "D", "C", "A"
];

const playHarryPotterTheme = () => {
  let index = 0;

  const interval = setInterval(() => {
    if (index < themeSequence.length) {
      playTune(themeSequence[index]);
      index++;
    } else {
      clearInterval(interval);
    }
  }, 800); // tempo entre notas (em ms)
};

document.getElementById("play-theme").addEventListener("click", playHarryPotterTheme);