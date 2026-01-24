// Glavna logika za "Za moju ljubav"
const HER_NAME = "Ljubavi";
const YOUR_NAME = "Duska";
const lines = [
  "Samo da ti kazem: volim te vise nego juce, a manje nego sjutra.",
  "Hvala ti za svaki osmijeh i svaki zagrljaj.",
  "Ako si slobodna sledeci vikend, vodim te na veceru. Hoces?",
];

const openBtn = document.getElementById("openBtn"),
  intro = document.getElementById("card-intro"),
  main = document.getElementById("card-main"),
  l1 = document.getElementById("line1"),
  l2 = document.getElementById("line2"),
  l3 = document.getElementById("line3"),
  choices = document.getElementById("choices"),
  yesBtn = document.getElementById("yesBtn"),
  noBtn = document.getElementById("noBtn"),
  footerNote = document.getElementById("footerNote"),
  herName = document.getElementById("herName"),
  myName = document.getElementById("myName");

herName.textContent = HER_NAME;
myName.textContent = YOUR_NAME;

function typeLine(el, text, spd = 30) {
  return new Promise((res) => {
    el.textContent = "";
    let i = 0;
    (function t() {
      el.textContent += text.charAt(i);
      i++;
      i < text.length ? setTimeout(t, spd) : res();
    })();
  });
}

openBtn.onclick = async () => {
  intro.classList.add("hidden");
  main.classList.remove("hidden");
  await typeLine(l1, lines[0]);
  await typeLine(l2, lines[1]);
  await typeLine(l3, lines[2]);
  choices.classList.remove("hidden");
};

yesBtn.onclick = () => {
  choices.classList.add("hidden");
  footerNote.classList.remove("hidden");
};

noBtn.onmouseenter = () => {
  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * 80 + "%";
  noBtn.style.top = Math.random() * 60 + "%";
};
