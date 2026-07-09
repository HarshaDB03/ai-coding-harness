import { WriteTool, WriteToolSchema } from "./write";
import { ReadTool, ReadToolSchema } from "./read";

const tools = {
    Write: { func: WriteTool, schema: WriteToolSchema },
    Read: { func: ReadTool, schema: ReadToolSchema },
};

export default tools;