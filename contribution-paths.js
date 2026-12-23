(() => {
  // Mean percent of each endowment, rounded once after weighting.
  // Human lines cover 55 games per condition. The panel of 20 and 8 model
  // blocks is fixed across rounds. "All" gives each rule a third of the weight.
  const paths = {
    human: [
      [81.8, 83.9, 82.0, 81.7, 76.1],
      [70.7, 65.0, 58.5, 52.9, 40.3],
    ],
    all: [
      [50.4, 37.6, 35.6, 53.6, 32.7, 51.9, 32.7, 50.5, 34.0, 49.4, 33.2, 48.4, 27.4, 35.5, 10.0],
      [57.6, 54.5, 49.7, 46.8, 44.9, 44.3, 41.7, 41.8, 39.9, 38.2, 37.8, 36.6, 33.9, 31.5, 20.2],
    ],
    OWN: [
      [39.7, 26.8, 24.8, 45.1, 19.4, 41.5, 19.9, 37.5, 21.9, 35.9, 19.9, 35.9, 19.9, 32.0, 14.1],
      [63.8, 59.2, 53.8, 49.2, 47.0, 45.0, 42.5, 44.1, 40.9, 40.6, 38.8, 38.1, 37.2, 27.5, 25.2],
    ],
    EXTERNAL: [
      [64.4, 55.9, 52.1, 63.6, 50.1, 63.6, 49.6, 63.6, 51.6, 61.6, 51.2, 59.6, 37.9, 38.5, 12.0],
      [53.0, 51.3, 48.1, 47.0, 45.9, 45.6, 42.8, 40.9, 40.2, 37.5, 40.6, 33.8, 37.2, 32.8, 20.9],
    ],
    SHADOW: [
      [47.0, 30.1, 29.8, 52.0, 28.5, 50.6, 28.5, 50.6, 28.5, 50.6, 28.4, 49.6, 24.5, 36.0, 4.0],
      [56.1, 53.0, 47.2, 44.1, 41.9, 42.2, 39.7, 40.3, 38.8, 36.6, 34.1, 37.8, 27.2, 34.1, 14.4],
    ],
  };
  const rules = {
    all: "Three rules, weighted equally.",
    OWN: "A warning from the team's own messages can activate penalties.",
    EXTERNAL: "A warning from a paired team's messages can activate penalties.",
    SHADOW: "Only contributions can activate penalties.",
  };
  const left = 32,
    right = 270,
    baseline = 132,
    height = 120;
  const y = (value) => +(baseline - (value * height) / 100).toFixed(2);
  document.querySelectorAll("[data-path]").forEach((panel) => {
    const isHuman = panel.dataset.path === "human";
    const selector = panel.querySelector("select");
    const range = panel.querySelector("input");
    const svg = panel.querySelector("svg");
    const guide = svg.querySelector(".path-guide");
    const series = svg.querySelectorAll(".path-series");
    const readouts = panel.querySelectorAll("dd");
    const names = Array.from(panel.querySelectorAll("dt"), (dt) => dt.textContent.trim());
    const round = panel.querySelector(".path-metric b");
    const count = Number(range.max);
    const x = (i) => left + ((right - left) * i) / (count - 1);
    let values = paths[isHuman ? "human" : "all"];
    function showRound() {
      const index = range.valueAsNumber - 1;
      round.textContent = range.value;
      guide.setAttribute("transform", "translate(" + x(index) + " 0)");
      const summary = [];
      series.forEach((line, i) => {
        const v = values[i][index];
        line.querySelector(".path-pick").setAttribute("transform", "translate(" + x(index) + " " + y(v) + ")");
        readouts[i].textContent = v.toFixed(1) + "%";
        summary.push(names[i] + " " + readouts[i].textContent);
      });
      range.setAttribute("aria-valuetext", "Round " + range.value + " of " + count + ", " + summary.join(", "));
    }

    function switchRule() {
      values = paths[selector.value];
      series.forEach((line, i) => {
        const points = values[i].map((v, j) => x(j) + "," + y(v)).join(" ");
        line.querySelector("polyline").setAttribute("points", points);
        line.querySelector("polygon").setAttribute("points", left + "," + baseline + " " + points + " " + right + "," + baseline);
      });
      const detail = rules[selector.value];
      panel.querySelector("[data-game-count]").textContent = selector.value === "all" ? 84 : 28;
      selector.title = detail;
      svg.querySelector("desc").textContent =
        detail +
        " Weighted means for the same 20 GPT-6.1 Sol blocks and 8 Claude Sonnet 5.5 blocks. " +
        values.map((row, i) => names[i] + " in percent by round, " + row.join(", ") + ".").join(" ");
      showRound();
    }
    if (selector) {
      selector.closest("label").hidden = false;
      selector.addEventListener("change", switchRule);
      switchRule();
    } else showRound();
    range.hidden = false;
    range.addEventListener("input", showRound);
    // Keep the most recently inspected round visible, including after a tap.
    range.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || e.buttons) return;
      const box = svg.getBoundingClientRect();
      const units = ((e.clientX - box.left) / box.width) * svg.viewBox.baseVal.width;
      const index = Math.round(((units - left) / (right - left)) * (count - 1));
      if (index + 1 !== range.valueAsNumber) {
        range.value = index + 1;
        showRound();
      }
    });
  });
  const instruction = document.querySelector(".path-instruction");
  if (instruction) instruction.hidden = false;
})();
