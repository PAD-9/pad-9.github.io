(function () {
  "use strict";

  var tankVideos = document.querySelectorAll(".tank-video");
  Array.prototype.forEach.call(tankVideos, function (video) {
    video.addEventListener("play", function () {
      Array.prototype.forEach.call(tankVideos, function (other) {
        if (other !== video && !other.paused) other.pause();
      });
    });
  });

  var display = document.getElementById("timer-display");
  var toggle = document.getElementById("timer-toggle");
  var reset = document.getElementById("timer-reset");
  var note = document.getElementById("timer-note");
  if (!display || !toggle || !reset) return;

  var total = 120;
  var left = total;
  var timer = null;
  var running = false;
  var finished = false;

  function paint() {
    var m = Math.floor(left / 60);
    var s = left % 60;
    display.textContent = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function stop() {
    if (timer) window.clearInterval(timer);
    timer = null;
    running = false;
    toggle.textContent = left === 0 || left === total ? "Start the break" : "Keep going";
    toggle.setAttribute("aria-pressed", "false");
  }

  function tick() {
    if (left <= 0) {
      stop();
      finished = true;
      display.textContent = "00:00";
      toggle.textContent = "Go again";
      if (note) note.textContent = "That is it. Nothing happened. You are allowed to go back now.";
      return;
    }
    left -= 1;
    paint();
    if (left === 0) {
      window.clearInterval(timer);
      timer = null;
      running = false;
      finished = true;
      toggle.textContent = "Go again";
      toggle.setAttribute("aria-pressed", "false");
      if (note) note.textContent = "That is it. Nothing happened. You are allowed to go back now.";
    }
  }

  toggle.addEventListener("click", function () {
    if (running) {
      stop();
      toggle.textContent = "Keep going";
      if (note) note.textContent = "Paused. The water will wait.";
      return;
    }
    if (left === 0) left = total;
    finished = false;
    running = true;
    timer = window.setInterval(tick, 1000);
    toggle.textContent = "Pause";
    toggle.setAttribute("aria-pressed", "true");
    if (note) note.textContent = "For the next two minutes, you have nowhere else to be.";
  });

  reset.addEventListener("click", function () {
    if (timer) window.clearInterval(timer);
    timer = null;
    running = false;
    finished = false;
    left = total;
    paint();
    toggle.textContent = "Start the break";
    toggle.setAttribute("aria-pressed", "false");
    if (note) note.textContent = "For the next two minutes, you have nowhere else to be.";
  });

  paint();
  toggle.setAttribute("aria-pressed", "false");
})();
