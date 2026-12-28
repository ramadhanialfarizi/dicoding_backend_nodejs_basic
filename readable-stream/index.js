import fs from 'fs';
import path from 'path';


const filePath = path.resolve(import.meta.dirname, 'article.txt');
const readableStream = fs.createReadStream(filePath, {
    highWaterMark: 10
});

readableStream.on('readable', () => {
    try {
        process.stdout.write(`[${readableStream.read()}]`);
    } catch (error) {
        console.log(`error: ${error.message}`)
    }
});

readableStream.on('end', () => {
    console.log('Done');
});
