import { promises as fs } from "fs";
import type { ChatCompletionTool } from "openai/resources";

type ReadParams = {
    file_path: string;
}

export async function ReadTool(args: ReadParams): Promise<string> {
    return await fs.readFile(args.file_path, "utf-8");
}

export const ReadToolSchema: ChatCompletionTool = {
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
}