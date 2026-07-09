import { exec } from "child_process";
import { promisify } from "util";
import type { ChatCompletionTool } from "openai/resources";

const execAsync = promisify(exec);

interface BashArgs {
    command: string;
}

/**
 * Execute a shell command.
 */
export async function BashTool({
    command,
}: BashArgs): Promise<{
    stdout: string;
    stderr: string;
    exitCode: number;
}> {
    try {
        const { stdout, stderr } = await execAsync(command);

        return {
            stdout,
            stderr,
            exitCode: 0,
        };
    } catch (error: any) {
        return {
            stdout: error.stdout ?? "",
            stderr: error.stderr ?? error.message,
            exitCode: error.code ?? 1,
        };
    }
}

export const BashToolSchema: ChatCompletionTool = {
    "type": "function",
    "function": {
        "name": "Bash",
        "description": "Execute a shell command",
        "parameters": {
            "type": "object",
            "required": ["command"],
            "properties": {
                "command": {
                    "type": "string",
                    "description": "The command to execute"
                }
            }
        }
    }
}