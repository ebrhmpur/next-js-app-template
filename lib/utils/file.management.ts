import {
  writeFile,
  readFile,
  mkdir,
  readdir,
  rename,
  rm,
} from "node:fs/promises";
import { resolve, join, parse } from "node:path";
import sharp from "sharp";

const baseDir = resolve("/Users", "", "", "", "");

const isFileExist = async (folderName: string, fileName: string) => {
  const dir = join(baseDir, folderName);

  return (await readdir(dir)).includes(fileName);
};

const fileCreate = async (folderName: string, fileName: string, file: File) => {
  if (!(file instanceof File)) throw new Error("file type is not valid");

  const dir = join(baseDir, folderName);

  await mkdir(dir, { recursive: true });

  const fileBuffer = Buffer.from(await file.arrayBuffer());

  const fileProcessBuffer = await sharp(fileBuffer)
    .resize({
      width: 800,
      height: 600,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 80 })
    .toBuffer();

  const filePath = join(dir, `${fileName}.webp`);

  await writeFile(filePath, fileProcessBuffer);
};

const fileRead = async (folderName: string, fileName: string) => {
  const dir = join(baseDir, folderName, fileName);

  const fileBuffer = await readFile(dir);

  return fileBuffer;
};

const fileRenameOrMove = async (oldPath: string[], newPath: string[]) => {
  const oldFullPath = join(baseDir, ...oldPath);
  const newFullPath = join(baseDir, ...newPath);
  await mkdir(parse(newFullPath).dir, { recursive: true });
  await rename(oldFullPath, newFullPath);
};

const fileDeleteFromProducts = async (folderName: string, fileName: string) => {
  const dir = join(baseDir, folderName, fileName);
  await rm(dir);
};

export {
  isFileExist,
  fileCreate,
  fileRead,
  fileRenameOrMove,
  fileDeleteFromProducts,
};
