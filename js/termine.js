
fetch("./js/termine.json")
  .then(response => {
    if (!response.ok) throw new Error("Termine konnten nicht geladen werden.");
    return response.json();
  })
  .then(termine => {

    const termineContainer = document.getElementById("termine-container");
    termineContainer.innerHTML = "";

    // Chronologisch sortieren
    termine.sort((a, b) => new Date(a.datum) - new Date(b.datum));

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
        const datumText = datum.toLocaleDateString("de-DE");

        item.innerHTML = `
          <div class="event-title">${termin.anzeige || datumText}</div>
          <p><strong>${termin.titel}</strong></p>
          ${termin.ort ? `<p style="color: gray;">${termin.ort}</p>` : ""}
        `;

        eventBox.appendChild(item);
      });

      termineContainer.appendChild(eventBox);
    });

  })
  .catch(error => console.error(error));
