"use strict";
// 1. Vlastní typy a struktura jednoho záznamu
// 2. Pole objektů slouží jako paměť aplikace
// TODO: Vytvořte prázdné typované pole zaznamy.
const zaznamy = [];
// 3. Funkce pro výpočet BMI a určení kategorie
// TODO: Napište vypocitejBMI(hmotnost, vyskaCm): převeďte cm na m a použijte vzorec hmotnost / výška².
function vypocitejBMI(hmotnost, vyskaCm) {
    return hmotnost / (vyskaCm / 100) ** 2;
}
// TODO: Napište urciKategorii(bmi): vraťte kategorii podle hranic uvedených v HTML.
function urciKategorii(bmi) {
    if (bmi < 18.5)
        return "Podváha";
    if (bmi < 25)
        return "Běžné rozmezí";
    if (bmi < 30)
        return "Nadváha";
    return "Obezita";
}
let bmi = vypocitejBMI(165, 195);
console.log(urciKategorii(bmi));
// 4. Přístup k HTML prvkům (typování DOM)
const formular = document.querySelector("#bmi-form");
const jmenoInput = document.querySelector("#jmeno");
const hmotnostInput = document.querySelector("#hmotnost");
const vyskaInput = document.querySelector("#vyska");
const razeniInput = document.querySelector("#razeni");
const radky = document.querySelector("#radky");
const tabulka = document.querySelector("#tabulka");
const prazdne = document.querySelector("#prazdne");
const pocet = document.querySelector("#pocet");
const stav = document.querySelector("#stav");
const vymazat = document.querySelector("#vymazat");
if (!formular || !jmenoInput || !hmotnostInput || !vyskaInput ||
    !razeniInput || !radky || !tabulka || !prazdne ||
    !pocet || !stav || !vymazat) {
    throw new Error("V HTML chybí některý požadovaný prvek.");
}
// 5. Seřazení pole podle vybrané možnosti
// TODO: Napište seradZaznamy; seřaďte pole podle razeniInput.value (BMI vzestupně/sestupně nebo jméno A–Z).
function seradZaznamy() {
    const razeni = razeniInput.value;
}
// 6. Zobrazení celého pole v tabulce
function vykresliTabulku() {
    // seradZaznamy();
    radky.replaceChildren();
    zaznamy.forEach((zaznam, index) => {
        const tr = document.createElement("tr");
        const hodnoty = [
            String(index + 1),
            zaznam.jmeno,
            `${zaznam.hmotnost.toLocaleString("cs-CZ")} kg`,
            `${zaznam.vyska.toLocaleString("cs-CZ")} cm`,
            zaznam.bmi.toFixed(1).replace(".", ","),
            zaznam.kategorie
        ];
        hodnoty.forEach((hodnota) => {
            const td = document.createElement("td");
            td.textContent = hodnota;
            tr.appendChild(td);
        });
        radky.appendChild(tr);
    });
    const n = zaznamy.length;
    pocet.textContent = `${n} ${n === 1 ? "záznam" : n >= 2 && n <= 4 ? "záznamy" : "záznamů"}`;
    tabulka.hidden = n === 0;
    prazdne.hidden = n !== 0;
}
// 7. Odeslání formuláře – připravený posluchač
formular.addEventListener("submit", (udalost) => {
    udalost.preventDefault();
    // TODO: Přečtěte a ověřte vstupy, vypočítejte BMI, uložte záznam a aktualizujte stránku.
    const jmeno = jmenoInput.value.trim();
    const hmotnost = hmotnostInput.valueAsNumber;
    const vyskaCm = vyskaInput.valueAsNumber;
    if (jmeno.length === 0 || hmotnost <= 0 || vyskaCm <= 0) {
        stav.textContent = "Zkontrolujte jméno, hmotnost, výšku";
        return;
    }
    const bmi = vypocitejBMI(hmotnost, vyskaCm);
    const zaznam = {
        jmeno, hmotnost, vyska: vyskaCm, bmi,
        kategorie: urciKategorii(bmi)
    };
    zaznamy.push(zaznam);
    console.log(zaznamy);
    vykresliTabulku();
});
/*
// 8. Připravené posluchače pro změnu řazení a vymazání záznamů
razeniInput.addEventListener("change", (): void => {
  // TODO: Znovu vykreslete tabulku podle nového řazení.
});

vymazat.addEventListener("click", (): void => {
  // TODO: Vymažte všechny záznamy, překreslete tabulku a aktualizujte stavovou zprávu.
});
*/ 
