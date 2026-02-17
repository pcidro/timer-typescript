const btnIniciar = document.getElementById("iniciar") as HTMLButtonElement;
const btnPausar = document.getElementById("pausar") as HTMLButtonElement;
const btnReiniciar = document.getElementById("resetar") as HTMLButtonElement;
const minutes = document.getElementById("minutes") as HTMLElement;
const seconds = document.getElementById("seconds") as HTMLElement;
let time: number | null = null;
let i = 0;

btnIniciar.addEventListener("click", iniciateTimer);

function formatTime(totalSeconds: number): [string, string] {
  const min = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const sec = String(totalSeconds % 60).padStart(2, "0");
  return [min, sec];
}

function iniciateTimer(): void {
  time = setInterval(() => {
    const [min, sec] = formatTime(i);
    minutes.innerText = min;
    seconds.innerText = sec;
    i++;
  }, 1000);
  btnIniciar.disabled = true;
}

btnPausar.addEventListener("click", () => {
  if (time !== null) {
    clearInterval(time);
    btnIniciar.disabled = false;
  }
});

btnReiniciar.addEventListener("click", () => {
  if (time !== null) {
    clearInterval(time);
    minutes.innerText = "00";
    seconds.innerText = "00";
    i = 0;
    btnIniciar.disabled = false;
  }
});
