(() => {
  const button = document.querySelector("#music-toggle");
  const audio = document.querySelector("#portfolio-audio");
  const status = document.querySelector("#music-status");

  if (!button || !audio || !status) return;

  let isLoading = false;

  const showPlaying = () => {
    isLoading = false;
    button.disabled = false;
    button.textContent = "Pause music";
    status.textContent = "Background music is playing.";
  };

  const showPaused = () => {
    isLoading = false;
    button.disabled = false;
    button.textContent = "Play music";
    status.textContent = "Music is off.";
  };

  button.addEventListener("click", async () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }

    if (isLoading) return;
    isLoading = true;
    button.disabled = true;
    status.textContent = "Loading music…";

    try {
      await audio.play();
      showPlaying();
    } catch {
      isLoading = false;
      button.disabled = false;
      button.textContent = "Play music";
      status.textContent = "The music could not start. Please try again.";
    }
  });

  audio.addEventListener("pause", showPaused);
  audio.addEventListener("error", () => {
    isLoading = false;
    button.disabled = false;
    button.textContent = "Play music";
    status.textContent = "The soundtrack could not be loaded. Please try again later.";
  });
})();
