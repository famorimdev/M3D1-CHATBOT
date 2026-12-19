import * as readline from "readline/promises";
import { streamProcess } from "./utils/stream-process.ts";
import { generateContractAnalytics } from "./utils/analise-clausulas-prompt.ts";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

export type History = {
    role: "user" | "system" | "assistant";
    content: string;
};

const history: History[] = [];

const systemRole = process.argv[2];

while (true) {
    const question = await rl.question("Disponivilize o contrato a ser analisado (ou exit para sair): ");
    if (question.toLowerCase() === "exit") {
        break;
    }

    history.push({ role: "user", content: generateContractAnalytics({ contract: question, levelOfDetail: "high", situacao: "PF" }) });

    process.stdout.write("AI: Analisando a sua pergunta...\n\n");

    const answer = await streamProcess(history, systemRole);

    history.push({ role: "assistant", content: answer });

    process.stdout.write("\n");

}

rl.close();