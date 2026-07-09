import { WriteTool, WriteToolSchema } from "./write";
import { ReadTool, ReadToolSchema } from "./read";
import { BashTool, BashToolSchema } from "./bash";

const tools = {
    Write: { func: WriteTool, schema: WriteToolSchema },
    Read: { func: ReadTool, schema: ReadToolSchema },
    Bash: { func: BashTool, schema: BashToolSchema }
};

export default tools;