const LIBRARY = "https://cdn.jsdelivr.net/gh/openherd-lab/ascii-sheep@v1.0.2/sheep.js";

const meadow = document.getElementById("meadow");
const controls = document.getElementById("controls");
const copy = document.getElementById("copy");

// The address keeps the sheep, after the #, so a link opens the same one.
function readAddress() {
  const kept = new URLSearchParams(location.hash.slice(1));
  controls.reset();
  const { say, wool, right, asleep } = controls.elements;
  if (kept.has("say")) say.value = kept.get("say").slice(0, say.maxLength);
  if (kept.has("wool")) wool.value = kept.get("wool");
  right.checked = kept.has("right");
  asleep.checked = kept.has("asleep");
}

function writeAddress() {
  const { say, wool, right, asleep } = controls.elements;
  const kept = new URLSearchParams({ say: say.value, wool: wool.value });
  if (right.checked) kept.set("right", "1");
  if (asleep.checked) kept.set("asleep", "1");
  history.replaceState(null, "", `#${kept}`);
}

try {
  const { sheep } = await import(LIBRARY);
  // Browsers limit how often a page may change its address, so wait for a pause.
  let pause;
  const saveSoon = () => { clearTimeout(pause); pause = setTimeout(writeAddress, 300); };
  const draw = () => {
    const { say, wool, right, asleep } = controls.elements;
    meadow.textContent = sheep({
      say: say.value,
      wool: wool.value,
      facing: right.checked ? "right" : "left",
      asleep: asleep.checked,
    });
  };
  controls.addEventListener("input", () => { draw(); saveSoon(); });
  addEventListener("hashchange", () => { readAddress(); draw(); });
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
  readAddress();
  draw();
} catch {
  meadow.textContent = "The sheep didn't come: its library couldn't be loaded. Try again later.";
}
