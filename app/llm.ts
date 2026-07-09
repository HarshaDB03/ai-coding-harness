import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources";
import ToolsRegistry from "./toolsRegistery";


export default class LLM {
    private client: OpenAI;
    private toolRegistry: ToolsRegistry;

    constructor(apiKey: string, baseURL: string, toolRegistry: ToolsRegistry) {
        this.client = new OpenAI({
            apiKey: apiKey,
            baseURL: baseURL,
        });
        this.toolRegistry = toolRegistry;
    }

    async chatCompletion(modelName: string, messages: ChatCompletionMessageParam[]) {
        const response = await this.client.chat.completions.create({
            model: modelName,
            messages: messages,
            tools: this.toolRegistry.getSchemaList(),
        });

        return response;
    }

}
