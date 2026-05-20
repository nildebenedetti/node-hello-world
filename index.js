'use strict'

console.log('Ciao Mamma, sono su Node, incredibile!');

const parametriDaLineaDiCmd = process.argv;

for ( let i = 0; i < parametriDaLineaDiCmd.length; i++ ) {
    const current = process.argv[i];
    console.log(current);

}; // test per stampare argomenti con ciclo for