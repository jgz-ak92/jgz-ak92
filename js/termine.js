
const termine = [
  {
    monat: "Januar 2027",
    items: [
      {
        datum: "02.01.2027",
        titel: "Neujahrstour",
        ort: "unbekannt"
      },
      {
        datum: "Auch noch im Januar",
        titel: "Jahreshauptversammlung",
        ort: "Weitere Informationen werden rechtzeitig bekanntgegeben."
      }
    ]
  }
];

const termineContainer = document.getElementById("termine-container");

termine.forEach(monatsgruppe => {
  const eventBox = document.createElement("div");
  eventBox.className = "event event-month-group";

  eventBox.innerHTML = `
    <div class="event-month">${monatsgruppe.monat}</div>
  `;

  monatsgruppe.items.forEach(termin => {
    const item = document.createElement("div");
    item.className = "event-item";

    item.innerHTML = `
      ${termin.datum ? `<div class="event-title">${termin.datum}</div>` : ""}
      <p><strong>${termin.titel}</strong></p>
      ${termin.ort ? `<p style="color: gray;">${termin.ort}</p>` : ""}
    `;

    eventBox.appendChild(item);
  });

  termineContainer.appendChild(eventBox);
});
