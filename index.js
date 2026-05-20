import { cowsay } from "cowsayjs";

const parametriDaLineaDiCmd = process.argv;

const stringArray = [
    'fatti mandare dalla mamma.. a prendere il latte!',
    'se crasha il server, non piangere... inutile piangere sul latte versato',
    'Ci sono 10 tipi di mucche al mondo: quelle che capiscono il binario e quelle che fanno Muuu',
    "Il mio codice non ha bug, ha solo 'funzionalità bovine non documentate'"
];

for ( let i = 0; i < parametriDaLineaDiCmd.length; i++ ) {
    const current = process.argv[i];
    console.log(current);

}; // test per stampare argomenti con ciclo for

console.log(cowsay(stringArray[2]));