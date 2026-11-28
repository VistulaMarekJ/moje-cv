document.addEventListener("DOMContentLoaded", () => {
  const statusEl = document.querySelector("#status-danych");
  const cvDaneEl = document.querySelector("#cv-dane");

  const kontenerDoswiadczenie = document.querySelector("#lista-doswiadczenie");
  const kontenerWyksztalcenie = document.querySelector("#lista-wyksztalcenie");
  const listaKontakt = document.querySelector("#lista-kontakt");
  const listaUmiejetnosci = document.querySelector("#lista-umiejetnosci");
  const opisZainteresowania = document.querySelector("#opis-zainteresowania");

  const przyciskZainteresowania = document.querySelector("#przelacz-zainteresowania");
  const trescZainteresowania = document.querySelector("#tresc-zainteresowania");

  if (przyciskZainteresowania && trescZainteresowania) {
    przyciskZainteresowania.addEventListener("click", () => {
      const jestUkryte = trescZainteresowania.classList.toggle("ukryte");
      przyciskZainteresowania.setAttribute("aria-expanded", String(!jestUkryte));
      przyciskZainteresowania.textContent = jestUkryte ? "Pokaż" : "Ukryj";
    });
  }

  function ustawBlad(komunikat) {
    if (!statusEl) return;
    statusEl.textContent = komunikat;
    statusEl.classList.remove("ukryte");
    statusEl.classList.add("status-blad");
    if (cvDaneEl) {
      cvDaneEl.classList.add("ukryte");
    }
  }

  function renderujPozycje(kontener, elementy) {
    if (!kontener || !Array.isArray(elementy)) return;
    kontener.textContent = "";

    elementy.forEach((wpis) => {
      const article = document.createElement("article");
      article.classList.add("pozycja");

      const dataDiv = document.createElement("div");
      dataDiv.classList.add("data-pozycji");
      dataDiv.textContent = wpis.okres || "";

      const opisDiv = document.createElement("div");
      opisDiv.classList.add("opis-pozycji");

      const h3 = document.createElement("h3");
      h3.textContent = wpis.tytul || "";

      const miejsceP = document.createElement("p");
      miejsceP.classList.add("miejsce");
      miejsceP.textContent = wpis.miejsce || "";

      opisDiv.appendChild(h3);
      opisDiv.appendChild(miejsceP);

      if (Array.isArray(wpis.punkty) && wpis.punkty.length > 0) {
        if (wpis.etykietaListy) {
          const kwestiaP = document.createElement("p");
          kwestiaP.classList.add("kwestia");
          kwestiaP.textContent = wpis.etykietaListy;
          opisDiv.appendChild(kwestiaP);
        }

        const ul = document.createElement("ul");
        wpis.punkty.forEach((punkt) => {
          const li = document.createElement("li");
          li.textContent = punkt;
          ul.appendChild(li);
        });
        opisDiv.appendChild(ul);
      }

      article.appendChild(dataDiv);
      article.appendChild(opisDiv);
      kontener.appendChild(article);
    });
  }

  function renderujKontakt(elementy) {
    if (!listaKontakt || !Array.isArray(elementy)) return;
    listaKontakt.textContent = "";

    elementy.forEach((item) => {
      const li = document.createElement("li");
      li.appendChild(document.createTextNode(item.tekstPrzed || ""));

      if (item.linkUrl) {
        const link = document.createElement("a");
        link.href = item.linkUrl;
        link.textContent = item.linkTekst || item.linkUrl;
        li.appendChild(link);
      }

      listaKontakt.appendChild(li);
    });
  }

  function podlaczFiltryUmiejetnosci() {
    const przyciskiFiltrow = document.querySelectorAll(".przycisk-filtr");
    const elementyUmiejetnosci = document.querySelectorAll("#lista-umiejetnosci li");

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
  }

  function renderujUmiejetnosci(elementy) {
    if (!listaUmiejetnosci || !Array.isArray(elementy)) return;
    listaUmiejetnosci.textContent = "";

    elementy.forEach((um) => {
      const li = document.createElement("li");
      li.dataset.kategoria = um.kategoria || "techniczne";
      li.textContent = um.nazwa || "";
      listaUmiejetnosci.appendChild(li);
    });

    podlaczFiltryUmiejetnosci();
  }

  fetch("./cv.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Błąd HTTP: ${response.status}`);
      }
      return response.json();
    })
    .then((dane) => {
      renderujPozycje(kontenerDoswiadczenie, dane.doswiadczenie);
      renderujPozycje(kontenerWyksztalcenie, dane.wyksztalcenie);
      renderujKontakt(dane.kontakt);
      renderujUmiejetnosci(dane.umiejetnosci);

      if (opisZainteresowania && typeof dane.zainteresowania === "string") {
        opisZainteresowania.textContent = dane.zainteresowania;
      }

      if (statusEl) {
        statusEl.classList.add("ukryte");
      }
      if (cvDaneEl) {
        cvDaneEl.classList.remove("ukryte");
      }
    })
    .catch(() => {
      ustawBlad("Nie udało się pobrać danych z pliku cv.json. Sprawdź, czy strona działa przez serwer HTTP (np. Live Server) i czy plik cv.json jest poprawny.");
    });
});