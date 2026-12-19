import { openApi } from "../client/open-api.ts";
import type { History } from "../chatbot.ts";
import { withRetry } from "./retry-exponencial.ts";

export async function streamProcess(history: History[], systemRole: string = "Você é um assistente de IA que responde perguntas de forma concisa e objetiva."): Promise<string> {
        return await withRetry(async () => {
            const response = await openApi.chat.completions.create({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: systemRole },
                    ...history
                ]
                ,
                stream: true,
            });
        
            let answer = "";
        
            for await (const chunk of response) {
                process.stdout.write(chunk.choices[0]?.delta?.content || "");
                answer += chunk.choices[0]?.delta?.content || "";
            }
        
            return answer;
        });
}