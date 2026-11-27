// Video picker on project pages: each button in .video-tabs swaps the YouTube video below it.
// Buttons carry data-video (the YouTube ID) and optionally data-tall for vertical videos (Shorts).

document.querySelectorAll(".video-picker").forEach(picker => {
  const frame = picker.querySelector(".video");
  const iframe = frame.querySelector("iframe");
  const tabs = [...picker.querySelectorAll(".video-tabs button")];

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      if (tab.getAttribute("aria-selected") === "true") return;
      tabs.forEach(t => t.setAttribute("aria-selected", t === tab));
      frame.classList.toggle("tall", tab.hasAttribute("data-tall"));
      // The visitor chose this video, so start playing it straight away
      iframe.src = `https://www.youtube-nocookie.com/embed/${tab.dataset.video}?rel=0&autoplay=1`;
      iframe.title = tab.textContent;
    });
  });
});
