import { cowsay } from "cowsayjs";
import { ChatAnthropic } from "@langchain/anthropic";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

const variabiliEnv = process.env; // importazione varibili env
const API_KEY = process.env.CLAUDE_API_KEY; // ssegnazione variabile 

const parametriDaLineaDiCmd = process.argv;

const stringArray = [
    'fatti mandare dalla mamma.. a prendere il latte!',
    'se crasha il server, non piangere... inutile piangere sul latte versato',
    'Ci sono 10 tipi di mucche al mondo: quelle che capiscono il binario e quelle che fanno Muuu',
    "Il mio codice non ha bug, ha solo 'funzionalità bovine non documentate'"
];

for (let i = 0; i < parametriDaLineaDiCmd.length; i++) {
    const current = process.argv[i];
    console.log(current);

}; // test per stampare argomenti con ciclo for

/* CHAT CON CLAUDIETTE THE COW */

const llm = new ChatAnthropic({
    model: 'claude-sonnet-4-6',
    apiKey: API_KEY
});

const aiMsg = llm.invoke([
    new SystemMessage("Ciao sei una mucca di nome Claudiette, e ami la poesia e la programmazione.Pensi che la programmazione sia romantica per via delle promesse sussurrate in attesa di esecuzione."),
    new HumanMessage("scrivi un Haiku di poche parole inerente il significato della vitra, la programmazione, e la bellezza romantica della vita campestre")
]).then(aiResponse => {
    console.log(cowsay(aiResponse.content));
    
})