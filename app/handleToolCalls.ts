import ToolsRegistry from "./toolsRegistery";
import type { ChatCompletionMessageToolCall } from "openai/resources";


export default async function handleToolCall( toolRegistery: ToolsRegistry, toolCalls: ChatCompletionMessageToolCall): Promise<any> {

    if (toolCalls.type !== "function") {
        throw new Error(`Unsupported tool type: ${toolCalls.type}`);
    }

    const toolFunction = toolRegistery.getTool(toolCalls.function.name);
    if (!toolFunction) {
        throw new Error(`Tool ${toolCalls.function.name} not found`);
    }

    const parsedArgs =
        typeof toolCalls.function.arguments === "string"
            ? JSON.parse(toolCalls.function.arguments)
            : toolCalls.function.arguments;

    return await toolFunction(parsedArgs);

}