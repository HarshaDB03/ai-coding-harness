import type { ChatCompletionTool } from "openai/resources";

class ToolsRegistry {
    private tools: { [key: string]: Function } = {};
    private schemas: { [key: string]: ChatCompletionTool } = {};

    registerTool(name: string, toolFunction: Function, schema: ChatCompletionTool) {
        this.tools[name] = toolFunction;
        this.schemas[name] = schema;
    }

    getTool(name: string): Function | undefined {
        return this.tools[name];
    }

    getSchemaList(): ChatCompletionTool[] {
        return Object.values(this.schemas);
    }
}

export default ToolsRegistry;