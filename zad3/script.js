document.addEventListener("DOMContentLoaded", () => {
  const przyciskZainteresowania = document.querySelector("#przelacz-zainteresowania");
  const trescZainteresowania = document.querySelector("#tresc-zainteresowania");

  if (przyciskZainteresowania && trescZainteresowania) {
    przyciskZainteresowania.addEventListener("click", () => {
      const jestUkryte = trescZainteresowania.classList.toggle("ukryte");
      przyciskZainteresowania.setAttribute("aria-expanded", String(!jestUkryte));
      przyciskZainteresowania.textContent = jestUkryte ? "Pokaż" : "Ukryj";
    });
  }

  const przyciskiFiltrow = document.querySelectorAll(".przycisk-filtr");
  const elementyUmiejetnosci = document.querySelectorAll(".lista-umiejetnosci li");

  przyciskiFiltrow.forEach((przycisk) => {
    przycisk.addEventListener("click", () => {
      const wybranyFiltr = przycisk.dataset.filtr;

      przyciskiFiltrow.forEach((btn) => {
        btn.classList.toggle("aktywny", btn === przycisk);
      });

      elementyUmiejetnosci.forEach((element) => {
        const kategoria = element.dataset.kategoria;
        const widoczny = wybranyFiltr === "wszystkie" || kategoria === wybranyFiltr;
        element.classList.toggle("ukryte", !widoczny);
      });
    });
  });
});