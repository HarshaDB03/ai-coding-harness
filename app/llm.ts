import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources";


export default class LLM {
    private client: OpenAI;

    constructor(apiKey: string, baseURL: string) {
        this.client = new OpenAI({
            apiKey: apiKey,
            baseURL: baseURL,
        });
    }

    async chatCompletion(modelName: string, messages: ChatCompletionMessageParam[]) {
        const response = await this.client.chat.completions.create({
            model: modelName,
            messages: messages,
            tools: [{
                "type": "function",
                "function": {
                    "name": "Read",
                    "description": "Read and return the contents of a file",
                    "parameters": {
                        "type": "object",
                        "properties": {
                            "file_path": {
                                "type": "string",
                                "description": "The path to the file to read"
                            }
                        },
                        "required": ["file_path"]
                    }
                }
            }]
        });

        return response;
    }

}
