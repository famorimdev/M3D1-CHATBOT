import OpenAI from "openai";

export async function withRetry<T>(
    fn: () => Promise<T>,
    maxRetries: number = 3,
    delayInSeconds: number = 1
): Promise<T> {

    for(let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            return await fn();
        } catch (error) {
            const isRetryable =  
            error instanceof OpenAI.RateLimitError ||
            error instanceof OpenAI.APIConnectionError || 
            error instanceof OpenAI.APIConnectionTimeoutError || 
            error instanceof OpenAI.APIError &&
                (error.status === 429 || (error.status !== undefined && error.status >= 500));

            if(!isRetryable || attempt === maxRetries) {
                throw error;
            }

            const exponentialDelay = Math.pow(2, attempt) * (delayInSeconds * 1000)

            await new Promise((resolve) => setTimeout(resolve,exponentialDelay))
        }
    }

    throw new Error("withRetry: maxRetries deve ser maior que 0");
}