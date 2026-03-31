// Task 1: Decode the reversed messages

let message1 = "yako eb ll'uoy dna ,gniog peek !sgnittes fo yteirav a ni slliks gnidoc esuola nac uoY !ti teg ll'uoy ,tsirf ta drah mees yam gnidoc";
let message2 = "!ecitcarp htiw retteb teg ll'uoy ,emit ekaT .tsrif ta drah leef lliw gnitriv edoc tuB";
let message3 = "llepoep eht rehtegot nerreffid on era uoy ,elbuort evah uoy fi lanoisseforp a ekil leef ot evah t'nod uoY";
let message4 = ".rettam llits yehT ,smargorp llams etirw ylno nac uoy fi .tnemom tcefrep eht rof tiaw t'nod ,trats tsuJ";

// Decode each message
let decoded1 = message1.split("").reverse().join("");
let decoded2 = message2.split("").reverse().join("");
let decoded3 = message3.split("").reverse().join("");
let decoded4 = message4.split("").reverse().join("");

// Log decoded messages
console.log("Decoded Message 1:", decoded1);
console.log("Decoded Message 2:", decoded2);
console.log("Decoded Message 3:", decoded3);
console.log("Decoded Message 4:", decoded4);


// Task 2: Write and reverse your own messages

let myMessage1 = "Keep going even when it feels difficult.";
let myMessage2 = "Small progress still counts.";
let myMessage3 = "Practice makes coding feel more natural.";

// Reverse your own messages
let reversed1 = myMessage1.split("").reverse().join("");
let reversed2 = myMessage2.split("").reverse().join("");
let reversed3 = myMessage3.split("").reverse().join("");

// Log reversed messages
console.log("Reversed Message 1:", reversed1);
console.log("Reversed Message 2:", reversed2);
console.log("Reversed Message 3:", reversed3);
