function loadRotatingBanner() {

  fetch("./js/banner.json")
    .then(response => {
      if (!response.ok) throw new Error("Banner konnten nicht geladen werden.");
      return response.json();
    })
    .then(messages => {

      if (!messages.length) return;

      let index = 0;

      const banner = document.createElement("div");
      banner.className = "banner";

      const textSpan = document.createElement("span");
      textSpan.className = "banner-slide-text";

      banner.appendChild(textSpan);
      document.body.prepend(banner);

      function showMessage() {

        textSpan.classList.remove("slide-in");
        textSpan.classList.add("slide-out");

        setTimeout(() => {

          textSpan.innerHTML = `
            ${messages[index].text}<br>
            ${messages[index].zusatz || ""}
          `;

          textSpan.classList.remove("slide-out");

          void textSpan.offsetWidth;

          textSpan.classList.add("slide-in");

          index = (index + 1) % messages.length;

        }, 300);
      }

      // Erste Meldung direkt anzeigen
      textSpan.innerHTML = `
        ${messages[index].text}<br>
        ${messages[index].zusatz || ""}
      `;

      textSpan.classList.add("slide-in");

      index = (index + 1) % messages.length;

      setInterval(showMessage, 5000);

    })
    .catch(error => console.error(error));
}

document.addEventListener("DOMContentLoaded", loadRotatingBanner);

