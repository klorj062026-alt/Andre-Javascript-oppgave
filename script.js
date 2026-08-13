/******************************************************************************
Funksjoner og metoder oppgave

Les oppgaveteksten NØYE. Vis noen eksempler i koden din som tester
funksjonene og metodene dine. Bruk en variasjon av pilfunksjoner (arrow functions)
og funksjoner laget med nøkkelordet `function`.

Legg til kommentarer i koden din som kort forklarer hva den gjør.

******************************************************************************/

/******************************************************************************
1.

Lag følgende funksjon:

Funksjonen skal ta inn et tall som parameter og returnere
"Oddetall" hvis tallet er et oddetall og "Partall" hvis tallet er et partall.
(PS: Funksjonen skal bruke return, du skal ikke bruke console log inni
funksjonen)

******************************************************************************/

// Skriv koden for oppgave 1 her

// Arrow funksjon som tar imot ett tall-parametere(erPartall(parameter)), bruker en modulo-operator(%) og returnerer en ternary-operator (?- er dette sant?). Hvis den er sann, er det ett partall, hvis ikke er det et oddetall.

let erPartall = (tall) => (tall % 2 === 0 ? "Partall" : "Oddetall");
console.log(erPartall(2));
/******************************************************************************
2.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter og returnere stringen
i STORE BOKSTAVER med et utropstegn på slutten.

Eksempel: "Dette er kult" skal returnere "DETTE ER KULT!"

******************************************************************************/

// Arrow funksjon som tar imot en string-parameter: (storeBkstv2("string")) og returnerer en method (.toUpperCase(også kalt dot notation)) + "!" Som gjør at det blir store bokstaver.

let storeBkstv2 = (tekst) => tekst.toUpperCase() + "!";

console.log(storeBkstv2("Dette er kult"));

/******************************************************************************
3.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere:

 - Et navn (string)
 - En time på døgnet (nummer)

Funksjonen skal returnere:
"Ugyldig tid" hvis timeverdien er mindre enn 0.
"God natt (mottatt navn)" hvis timeverdien er mellom 0 og 5.
"God morgen (mottatt navn)" hvis timeverdien er mellom 6 og 11.
"God dag (mottatt navn)" hvis timeverdien er mellom 12 og 17.
"God kveld (mottatt navn)" hvis timeverdien er mellom 18 og 23.
"Ugyldig tid" hvis timeverdien er større enn 23.

Hvis ingen timeverdi mottas, skal funksjonen returnere en feilmelding.

******************************************************************************/

// Skriv koden for oppgave 3 her

// En funksjon som tar imot to variabler/parameter (tid + navn). Derettet blir den sjekket i fi/else if statements som sjekker om den er true, når en er true, returnerer den en melding, hvis ikke fortsetter den til den treffer noe. Hvis tid variabelen ikke er ett tall, er over 23 eller under 0 så returnerer den feilmelding.

let tid = 23;
const navn = "Nils";

function hilsen(navn, tid) {
  if (typeof tid !== "number") {
    return `Feilmelding`;
  } else if (tid < 0) {
    return `Ugyldig tid`;
  } else if (tid > 23) {
    return `Ugyldig tid`;
  } else if (tid >= 18) {
    return `God kveld ` + navn;
  } else if (tid >= 12) {
    return `God dag ` + navn;
  } else if (tid >= 6) {
    return `God morgen ` + navn;
  } else {
    return `God natt ` + navn;
  }
}

console.log(hilsen(navn, tid));

/******************************************************************************
4.

Lag følgende funksjon:

Funksjonen skal ta inn en array som parameter og returnere arrayen
med første og siste indeks fjernet.

Eksempel 1: ["Rød", "Grønn", "Blå", "Gul"] skal returnere ["Grønn", "Blå"].

Eksempel 2: ["En", "To", "Tre", "Fire", "Fem", "Seks"] skal returnere
["To", "Tre", "Fire", "Fem"].

******************************************************************************/

// Eksempel 1

// En funksjon som bruker .shift() og .pop(). To metoder som brukes på arrays for å fjerne det første og det siste  elementet i arrayen.

function reduceArr(arrayExample) {
  arrayExample.shift();
  arrayExample.pop();

  return arrayExample;
}

const arr1 = ["Rød", "Grønn", "Blå", "Gul"];
const arr2 = ["En", "To", "Tre", "Fire", "Fem", "Seks"];

console.log(reduceArr(arr1));
console.log(reduceArr(arr2));

/******************************************************************************
5.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter.

Bruk stringmetoder på stringen for å gjøre følgende:
 - Erstatt ordet "vanskelig" med "gøy".
 - Fjern mellomrom fra starten og slutten av stringen.

Returner deretter den oppdaterte stringen.

Eksempel 1: "  Javascript er vanskelig   " skal returnere "Javascript er gøy".
Eksempel 2: " Det er vanskelig å bruke metoder " skal returnere "Det er gøy å bruke metoder".
Eksempel 3: "   vanskelig        " skal returnere "gøy".

******************************************************************************/

// Skriv koden for oppgave 5 her

// Funksjon med to metoder .trim og .replace. .trim fjerner mellomrom(whitespace) i en string, mens .replace bytter ut en del av stringen.
// Ps de returnerer en ny string (immutable), som betyr at de ikke endrer originalen.

function fixEx(tekstfix) {
  tekstfix = tekstfix.trim();
  tekstfix = tekstfix.replace("vanskelig", "gøy");

  return tekstfix;
}
const ex1 = "  Javascript er vanskelig   ";
const ex2 = " Det er vanskelig å bruke metoder ";
const ex3 = "   vanskelig        ";

console.log(fixEx(ex1));
console.log(fixEx(ex2));
console.log(fixEx(ex3));

/******************************************************************************
6.

Fullfør følgende steg for å manipulere "items"-arrayet. Hvert steg skal
fullføres ved å bruke passende array-metoder.

*******************************************************************************/

const items = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];

/*******************************************************************************
Steg 1: Fjern det første elementet ("Bok") fra arrayen ved hjelp av riktig metode.

Steg 2: Finn og erstatt "Viskelær" med "Linjal" i arrayen.

Steg 3: Bruk splice-metoden til å fjerne både "Penn" og "Notatbok", og legg til "Markeringspenn" i deres plass.

Steg 4: Kombiner alle elementene i arrayen til en enkelt string ved å bruke " | " som separator.

Ekstra utfordring: Lag et nytt array som kun inkluderer elementer som inneholder bokstaven "e".

******************************************************************************/

// Skriv koden for oppgave 6 her

// Bruker metodene .shift() og .splice() for å fjerne element i array og legge til nye elementer. .Splice(2,3 og 0, 2) Fjerner elementene mens .splice("Linjal" og "Markeringspenn") legger til i hver sin metode.

// const alterArr = items.join(" | "); legger sammen elementene til EN string

// Steg 1

items.shift();

console.log(items);

// Steg 2

items.splice(2, 1, "Linjal");

console.log(items);

// Steg 3

items.splice(0, 2, "Markeringspenn");
console.log(items);

// Steg 4
const alterArr = items.join(" | ");

/******************************************************************************
7.

EKSTRA UTFORDRING #1:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere, en array og en string.

Sjekk om arrayen inneholder stringen. Hvis den gjør det, fjern elementet
fra arrayet og returner den oppdaterte arrayen.

Hvis arrayet ikke inneholder stringen, legg stringen til på slutten
av arrayet og returner det oppdaterte arrayet.

Eksempel 1: (["Rød", "Grønn"], "Blå") --> ["Rød", "Grønn", "Blå"]
Eksempel 2: (["Rød", "Grønn", "Blå"], "Grønn") --> ["Rød", "Blå"]
Eksempel 3: (["En", "To", "Tre"], "Fire") --> ["En", "To", "Tre", "Fire"]
Eksempel 4: (["En", "To", "Tre"], "To") --> ["En", "Tre"]

******************************************************************************/

// Skriv koden for oppgave 7 her

/******************************************************************************
8.

EKSTRA UTFORDRING #2:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn ett parameter.

Hvis parameteret er en string:
Returner stringen med "😎" lagt til i starten og slutten.

Hvis parameteret er et tall:
Doble verdien, konverter den til en string, og returner den med "😎" lagt til i
starten og slutten.

Hvis parameteret er en boolean:
Returner "😎Ja😎" hvis parameteret er true, eller "😎Slapp av😎" hvis parameteret er false.

Hvis parameteret er en annen datatype:
Returner "😎Kun primitive verdier😎".

******************************************************************************/

// Skriv koden for oppgave 8 her
