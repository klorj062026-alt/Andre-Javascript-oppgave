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

const tall = 2;

function erPartall(tall) {
  if (tall % 2 === 0) {
    return "Partall";
  } else return "Oddetall";
  {
  }
}

console.log(erPartall(tall));

/******************************************************************************
2.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter og returnere stringen
i STORE BOKSTAVER med et utropstegn på slutten.

Eksempel: "Dette er kult" skal returnere "DETTE ER KULT!"

******************************************************************************/

// Skriv koden for oppgave 2 her

const tekst = "Dette er kult";

function storeBkstv() {
  let storeBokstaver = tekst.toUpperCase();
  {
    console.log(storeBokstaver);
  }
}

storeBkstv();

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

let tidPaaDoegn = 0;
const navn = "Nils";

function hilsen(tidPaaDoegn) {
  if (typeof tidPaaDoegn !== "number") {
    return `Feilmelding`;
  } else if (tidPaaDoegn < 0) {
    return `Ugyldig tid`;
  } else if (tidPaaDoegn > 23) {
    return `Ugyldig tid`;
  } else if (tidPaaDoegn >= 23) {
    return `God kveld ${navn}`;
  } else if (tidPaaDoegn >= 17) {
    return `God kveld ${navn}`;
  } else if (tidPaaDoegn >= 11) {
    return `God dag ${navn}`;
  } else if (tidPaaDoegn >= 0) {
    return `God morgen ${navn}`;
  }
}

console.log(hilsen(tidPaaDoegn));

/******************************************************************************
4.

Lag følgende funksjon:

Funksjonen skal ta inn en array som parameter og returnere arrayen
med første og siste indeks fjernet.

Eksempel 1: ["Rød", "Grønn", "Blå", "Gul"] skal returnere ["Grønn", "Blå"].

Eksempel 2: ["En", "To", "Tre", "Fire", "Fem", "Seks"] skal returnere
["To", "Tre", "Fire", "Fem"].

******************************************************************************/

// Skriv koden for oppgave 4 her

// Eksempel 1

const myExample = ["Rød", "Grønn", "Blå", "Gul"];

function reduceArr(arrayExample) {
  arrayExample.shift();
  arrayExample.pop();

  return arrayExample;
}

console.log(reduceArr(myExample));

// Eksempel 2

const myExample2 = ["En", "To", "Tre", "Fire", "Fem", "Seks"];

function reduceArr2(arrayExample2) {
  arrayExample2.shift();
  arrayExample2.pop();
  return arrayExample2;
}

console.log(reduceArr2(myExample2));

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

const ex1 = "  Javascript er vanskelig   ";

function fixEx1(ex1) {
  ex1 = ex1.trim();
  ex1 = ex1.replace("vanskelig", "gøy");

  return ex1;
}

console.log(fixEx1(ex1));

const ex2 = " Det er vanskelig å bruke metoder ";

function fixEx2(ex2) {
  ex2 = ex2.trim();
  ex2 = ex2.replace("vanskelig", "gøy");

  return ex2;
}

console.log(fixEx2(ex2));

const ex3 = "   vanskelig        ";

function fixEx3(ex3) {
  ex3 = ex3.trim();
  ex3 = ex3.replace("vanskelig", "gøy");

  return ex3;
}

console.log(fixEx2(ex3));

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

// Steg 1

items.shift();

console.log(items);

// Steg 2

items.splice(2, 1, "linjal");

console.log(items);

// Steg 3

items.splice(0, 2, "markeringspenn");
console.log(items);

// Steg 4
const alterArr = items.join(" | ");

const itemsTwo = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];

const whyTF = itemsTwo.shift();
itemsTwo.splice(2, 1, "linjal").splice(0, 2, "Markeringspenn").join("|");

console.log(itemsTwo);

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
