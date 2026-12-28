// TODO: tampilkan teks pada notes.txt pada console.
import fs from "fs";
import path from "path";

const fileReadCallback = (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log(data);
};

const filePath = path.resolve(import.meta.dirname, 'notes.txt');
fs.readFile(filePath, "utf-8", fileReadCallback);