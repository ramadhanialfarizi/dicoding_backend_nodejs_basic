// TODO 1: Import Event Emitter
import EventEmitter from "events";


const birthdayEventListener = (name) => {
    console.log(`Happy birthday ${name}!`);
}

// TODO 2 : Buat instance EventEmitter
const myEmitter = new EventEmitter();


// TODO 3 : Daftarkan event listener
myEmitter.on("birthday", birthdayEventListener)

// TODO 4 : Emit event
myEmitter.emit("birthday", "Ramadhani")