// Properti untuk membaca informasi tentang memori
const initialMemoryUsage = process.memoryUsage().heapUsed

// Property for contain value
const yourName = process.argv

// Read NODE ENV
const environment = process.env.NODE_ENV

for (let i = 0; i <= 10000; i++) {
    // Proses looping ini akan membuat penggunaan memori naik
}

// Read Memory usage after
const currentMemoryUsage = process.memoryUsage().heapUsed

console.log(`Hai, ${yourName}`);
console.log(`Mode environment: ${environment}`)
console.log(`Penggunaan memori dari ${initialMemoryUsage} naik ke ${currentMemoryUsage}`);
