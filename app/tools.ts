import { promises as fs } from "fs";

type ReadParams = {
    file_path: string;
}

export async function Read(args: ReadParams): Promise<string> {
    return await fs.readFile(args.file_path, "utf-8");
}

// console.log(await Read({ file_path: "app/main.ts" }));