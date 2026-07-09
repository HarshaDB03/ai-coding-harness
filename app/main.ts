import OpenAI from "openai";
import handleToolCall from "./handleToolCalls";
import type { ChatCompletionMessageParam } from "openai/resources";
import LLM from "./llm";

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


  const llm = new LLM(apiKey, baseURL);
  let messages: ChatCompletionMessageParam[] = [{ role: "user", content: prompt }]

  for (let i = 0; i < 5; i++) {

    const response = await llm.chatCompletion(modelName, messages);

    if (!response.choices || response.choices.length === 0) {
      throw new Error("no choices in response");
    }

    messages.push(response.choices[0].message);


    const toolCalls = response.choices[0].message.tool_calls;
    if (!toolCalls || toolCalls.length === 0) {
      const content = response.choices[0].message.content;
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
      const result = await handleToolCall(toolCall);
      messages.push({ role: "tool", tool_call_id: toolCall.id, content: result });
    }

  }

}

main();
