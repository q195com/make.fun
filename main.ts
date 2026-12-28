const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "latin1");
const swapped = text.replace(/[a-z]/gi, (c) => String.fromCharCode(c.charCodeAt(0) ^ 32));
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), swapped, "latin1");
