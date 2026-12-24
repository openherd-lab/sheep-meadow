const LIBRARY = "https://cdn.jsdelivr.net/gh/openherd-lab/ascii-sheep@v1.0.1/sheep.js";

const meadow = document.getElementById("meadow");
const controls = document.getElementById("controls");
const copy = document.getElementById("copy");

try {
  const { sheep } = await import(LIBRARY);
  const draw = () => {
    const { say, wool, right, asleep } = controls.elements;
    meadow.textContent = sheep({
      say: say.value,
      wool: wool.value,
      facing: right.checked ? "right" : "left",
      asleep: asleep.checked,
    });
  };
  controls.addEventListener("input", draw);
  controls.addEventListener("submit", (event) => event.preventDefault());
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(meadow.textContent);
      copy.textContent = "Copied";
    } catch {
      copy.textContent = "Couldn't copy";
    }
    setTimeout(() => { copy.textContent = "Copy"; }, 1500);
  });
  draw();
} catch {
  meadow.textContent = "The sheep didn't come: its library couldn't be loaded. Try again later.";
}
