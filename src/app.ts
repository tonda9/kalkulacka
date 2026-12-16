
type Razeni = "Delka stahovani vzestupne" | "Delka stahovani sestupne" | "jmeno";

interface ZaznamStahovani {
    nazev: string;
    velikost: number;
    rychlost: number;
    rychlostDisku: number;
    doba: number;
}

const zaznamy: ZaznamStahovani[] = [];

function vypocitejDobu(velikost: number, rychlost: number, rychlostDisku: number): number {
    const dobaStahovani = (velikost * 1024 * 8) / rychlost;
    const dobaZapisu = (velikost * 1024) / rychlostDisku;

    return Math.max(dobaStahovani, dobaZapisu) / 3600;
}

const formular = document.querySelector("#bmi-form") as HTMLFormElement;
const jmenoInput = document.querySelector("#nazev_souboru") as HTMLInputElement;
const velikostInput = document.querySelector("#velikost") as HTMLInputElement;
const rychlostInput = document.querySelector("#rychlost") as HTMLInputElement;
const rychlostDiskuInput = document.querySelector("#rychlostDisku") as HTMLInputElement;
const razeniInput = document.querySelector("#razeni") as HTMLSelectElement;
const radky = document.querySelector("#radky") as HTMLTableSectionElement;
const tabulka = document.querySelector("#tabulka") as HTMLTableElement;
const prazdne = document.querySelector("#prazdne") as HTMLParagraphElement;
const pocet = document.querySelector("#pocet") as HTMLParagraphElement;
const stav = document.querySelector("#stav") as HTMLParagraphElement;
const vymazat = document.querySelector("#vymazat") as HTMLButtonElement;

function seradZaznamy(): void {
    const razeni = razeniInput.value as Razeni;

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

function vykresliTabulku(): void {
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
    const zaznam: ZaznamStahovani = {nazev, velikost, rychlost, rychlostDisku, doba};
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
