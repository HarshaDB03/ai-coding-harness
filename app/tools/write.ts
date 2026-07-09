import { promises as fs } from "fs";
import type { ChatCompletionTool } from "openai/resources";
import path from "path";

interface WriteArgs {
    file_path: string;
    content: string;
}

/**
 * Write content to a file.
 */
export async function WriteTool({
    file_path,
    content,
}: WriteArgs): Promise<{ success: boolean }> {
    // Ensure the parent directory exists
    await fs.mkdir(path.dirname(file_path), { recursive: true });

    // Write the file (overwrites if it already exists)
    await fs.writeFile(file_path, content, "utf-8");

    return {
        success: true,
    };
}

export const WriteToolSchema: ChatCompletionTool = {
    type: "function",
    function: {
        name: "Write",
        description: "Write content to a file",
        parameters: {
            type: "object",
            required: ["file_path", "content"],
            properties: {
                file_path: {
                    type: "string",
                    description: "The path of the file to write to",
                },
                content: {
                    type: "string",
                    description: "The content to write to the file",
                },
            },
        },
    },
};