"use strict";
const zaznamy = [];
function vypocitejDobu(velikost, rychlost, rychlostDisku) {
    const dobaStahovani = (velikost * 1024 * 8) / rychlost;
    const dobaZapisu = (velikost * 1024) / rychlostDisku;
    return Math.max(dobaStahovani, dobaZapisu) / 3600;
}
const formular = document.querySelector("#bmi-form");
const jmenoInput = document.querySelector("#nazev_souboru");
const velikostInput = document.querySelector("#velikost");
const rychlostInput = document.querySelector("#rychlost");
const rychlostDiskuInput = document.querySelector("#rychlostDisku");
const razeniInput = document.querySelector("#razeni");
const radky = document.querySelector("#radky");
const tabulka = document.querySelector("#tabulka");
const prazdne = document.querySelector("#prazdne");
const pocet = document.querySelector("#pocet");
const stav = document.querySelector("#stav");
const vymazat = document.querySelector("#vymazat");
function seradZaznamy() {
    const razeni = razeniInput.value;
    if (razeni === "Delka stahovani vzestupne") {
        zaznamy.sort((a, b) => a.doba - b.doba);
    }
    if (razeni === "Delka stahovani sestupne") {
        zaznamy.sort((a, b) => b.doba - a.doba);
    }
    if (razeni === "jmeno") {
        zaznamy.sort((a, b) => a.nazev.localeCompare(b.nazev, "cs"));
    }
}
function vykresliTabulku() {
    seradZaznamy();
    radky.replaceChildren();
    zaznamy.forEach((zaznam, index) => {
        const tr = document.createElement("tr");
        const hodnoty = [
            String(index + 1),
            zaznam.nazev,
            zaznam.velikost + " GB",
            zaznam.rychlost + " Mb/s",
            zaznam.rychlostDisku + " MB/s",
            zaznam.doba.toFixed(2) + " hodin"
        ];
        hodnoty.forEach(hodnota => {
            const td = document.createElement("td");
            td.textContent = hodnota;
            tr.appendChild(td);
        });
        radky.appendChild(tr);
    });
    const n = zaznamy.length;
    pocet.textContent = n + " záznamů";
    tabulka.hidden = n === 0;
    prazdne.hidden = n !== 0;
}
formular.addEventListener("submit", (udalost) => {
    udalost.preventDefault();
    const nazev = jmenoInput.value.trim();
    const velikost = velikostInput.valueAsNumber;
    const rychlost = rychlostInput.valueAsNumber;
    const rychlostDisku = rychlostDiskuInput.valueAsNumber;
    const doba = vypocitejDobu(velikost, rychlost, rychlostDisku);
    const zaznam = { nazev, velikost, rychlost, rychlostDisku, doba };
    zaznamy.push(zaznam);
    vykresliTabulku();
    stav.textContent = "Soubor byl úspěšně přidán.";
    formular.reset();
});
razeniInput.addEventListener("change", () => {
    vykresliTabulku();
});
vymazat.addEventListener("click", () => {
    zaznamy.length = 0;
    vykresliTabulku();
    stav.textContent = "Všechny záznamy byly vymazány.";
});
vykresliTabulku();
