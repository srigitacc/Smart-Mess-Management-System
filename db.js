const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "mess_user",
    password: "2006",
    database: "mess_db"
});

db.connect(err => {
    if (err) {
        console.error("DB Error:", err.message);
        return;
    }
    console.log("MySQL Connected...");
});

module.exports = db;