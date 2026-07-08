import ToolsRegistry from "./toolsRegistery";
import { Read } from "./tools";
import type { ChatCompletionMessageToolCall } from "openai/resources";

const toolRegistry = new ToolsRegistry();
toolRegistry.registerTool("Read", Read);


export default async function handleToolCall(tools: ChatCompletionMessageToolCall): Promise<any> {

    if (tools.type !== "function") {
        throw new Error(`Unsupported tool type: ${tools.type}`);
    }

    const toolFunction = toolRegistry.getTool(tools.function.name);
    if (!toolFunction) {
        throw new Error(`Tool ${tools.function.name} not found`);
    }

    const parsedArgs =
        typeof tools.function.arguments === "string"
            ? JSON.parse(tools.function.arguments)
            : tools.function.arguments;

    return await toolFunction(parsedArgs);

}