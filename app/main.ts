import OpenAI from "openai";
import handleToolCall from "./handleToolCalls";
import type { ChatCompletionMessageParam } from "openai/resources";
import tools from "./tools";
import LLM from "./llm";
import ToolsRegistry from "./toolsRegistery";

const toolRegistry = new ToolsRegistry();
toolRegistry.registerTool("Read", tools.Read.func, tools.Read.schema);
toolRegistry.registerTool("Write", tools.Write.func, tools.Write.schema);
toolRegistry.registerTool("Bash", tools.Bash.func, tools.Bash.schema);

async function main() {
  const [, , flag, prompt] = process.argv;
  const apiKey = process.env.OPENROUTER_API_KEY;
  const baseURL =
    process.env.OPENROUTER_BASE_URL ?? "https://openrouter.ai/api/v1";

  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not set");
  }
  if (flag !== "-p" || !prompt) {
    throw new Error("error: -p flag is required");
  }


  let modelName = process.env.MODEL_NAME
  if (!modelName) {
    modelName = "anthropic/claude-haiku-4.5"
  }


  const llm = new LLM(apiKey, baseURL, toolRegistry);
  let messages: ChatCompletionMessageParam[] = [{ role: "user", content: prompt }]

  for (let i = 0; i < 20; i++) {

    const response = await llm.chatCompletion(modelName, messages);

    if (!response.choices || response.choices.length === 0) {
      throw new Error("no choices in response");
    }

    const message = response.choices[0].message;

    messages.push(message);


    const toolCalls = message.tool_calls;
    if (!toolCalls || toolCalls.length === 0) {
      const content = message.content;
      if (content) {
        // save message to a json file for debugging
        require('fs').writeFileSync('debug.json', JSON.stringify(messages));
        console.log(content);
        return;
      }
      throw new Error("no tool calls in response");
    }

    for (const toolCall of toolCalls) {
      // console.log("Tool call:", toolCall);
      const result = await handleToolCall(toolRegistry, toolCall);
      messages.push({ role: "tool", tool_call_id: toolCall.id, content: JSON.stringify(result) });
    }

  }

}

main();
