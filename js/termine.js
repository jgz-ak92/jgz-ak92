console.log("TERMINE.JS WURDE GELADEN")
document.addEventListener("DOMContentLoaded", () => {

  const termineContainer = document.getElementById("termine-container");

  if (!termineContainer) {
    console.error("Element termine-container nicht gefunden!");
    return;
  }

  fetch("./js/termine.json")
    .then(response => {
      if (!response.ok) {
        throw new Error("termine.json konnte nicht geladen werden: " + response.status);
      }

      return response.json();
    })

    .then(termine => {

      console.log("Geladene Termine:", termine);

      // Heutiges Datum ermitteln (lokale Zeitzone)
      const heute = new Date();
      heute.setHours(0, 0, 0, 0);

      // Vergangene Termine ausblenden
      termine = termine.filter(termin => {
        const datum = new Date(termin.datum + "T00:00:00");
        return datum >= heute;
      });

      // Chronologisch sortieren
      termine.sort((a, b) => a.datum.localeCompare(b.datum));

      // Nach Monaten gruppieren
      const gruppen = {};

      termine.forEach(termin => {

        const datum = new Date(termin.datum + "T12:00:00");

        const monat = datum.toLocaleDateString("de-DE", {
          month: "long",
          year: "numeric"
        });

        const monatTitel = monat.charAt(0).toUpperCase() + monat.slice(1);

        if (!gruppen[monatTitel]) {
          gruppen[monatTitel] = [];
        }

        gruppen[monatTitel].push(termin);
      });

      // Ausgabe
      termineContainer.innerHTML = "";

      Object.entries(gruppen).forEach(([monat, items]) => {

        const eventBox = document.createElement("div");
        eventBox.className = "event event-month-group";

        eventBox.innerHTML = `
          <div class="event-month">${monat}</div>
        `;

        items.forEach(termin => {

          const item = document.createElement("div");
          item.className = "event-item";

          const datum = new Date(termin.datum + "T12:00:00");

          const datumText = datum.toLocaleDateString("de-DE", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric"
          });

          item.innerHTML = `
            <div class="event-title">${termin.anzeige || datumText}</div>
            <p><strong>${termin.titel}</strong></p>
            ${termin.ort ? `<p style="color: gray;">${termin.ort}</p>` : ""}
          `;

          eventBox.appendChild(item);
        });

        termineContainer.appendChild(eventBox);

      });

      // Hinweis, wenn keine Termine vorhanden sind
      if (termine.length === 0) {
        termineContainer.innerHTML = "<p>Zurzeit sind keine kommenden Termine eingetragen.</p>";
      }

    })

    .catch(error => {
      console.error("Fehler beim Laden der Termine:", error);
      termineContainer.innerHTML = "<p>Termine konnten nicht geladen werden.</p>";
    });

});
