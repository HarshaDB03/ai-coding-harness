
class ToolsRegistry {
    private tools: { [key: string]: Function } = {};

    registerTool(name: string, toolFunction: Function) {
        this.tools[name] = toolFunction;
    }

    getTool(name: string): Function | undefined {
        return this.tools[name];
    }
}

export default ToolsRegistry;