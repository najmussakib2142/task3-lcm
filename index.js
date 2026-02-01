const express = require("express");
const app = express();

function isNatural(n) {
    return /^[1-9][0-9]*$/.test(n);
}

function gcd(a, b) {
    while (b !== 0) {
        const t = b;
        b = a % b;
        a = t;
    }
    return a;
}

function lcm(a, b) {
    return (a * b) / gcd(a, b);
}

// এখানে তোমার ইমেইল underscore ফরমে ব্যবহার করা হয়েছে
app.get("/najmussakib2142_gmail_com", (req, res) => {
    const x = req.query.x;
    const y = req.query.y;

    if (!isNatural(x) || !isNatural(y)) {
        return res.send("NaN");
    }

    const result = lcm(Number(x), Number(y));
    res.send(String(result));
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Server running on port", port));
