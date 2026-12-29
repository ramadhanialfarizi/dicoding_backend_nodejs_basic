/**
 * TODO:
 * Buatlah program untuk membaca teks input.txt dan menuliskannya ulang pada berkas output.txt
 * menggunakan teknik readable stream dan writable stream.
 */

import fs from 'fs';
import path from 'path';

const inputPath = path.resolve(import.meta.dirname, 'input.txt');
const outputPath = path.resolve(import.meta.dirname, 'output.txt');

const readableStream = fs.createReadStream(inputPath, {
    highWaterMark: 10
});

// this code bellow will generate new output.txt file automatically
const writableStream = fs.createWriteStream(outputPath);

readableStream.on('readable', () => {
    try {
        process.stdout.write(`[${readableStream.read()}]`);
    } catch (error) {
        console.log(`error: ${error.message}`)
    }
});

writableStream.write('hallowww\n');
writableStream.write('world!\n');
writableStream.end();