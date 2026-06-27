const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();

app.use(cors());

/* 🔥 FIX FOR IMAGE SIZE */
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

/* 🔹 REGISTER */
app.post("/register", (req, res) => {
    const { name, email, password, role } = req.body;

    const sql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, password, role], (err, result) => {

        if (err) {
            console.log(err);

            if (err.code === "ER_DUP_ENTRY") {
                return res.json({ success: false, message: "User already exists" });
            }

            return res.status(500).json({ success: false, message: "DB error" });
        }

        res.json({ success: true, message: "User registered successfully" });
    });
});

/* 🔹 LOGIN */
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email=?";

    db.query(sql, [email], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                success: false,
                message: "Server error"
            });
        }

        if (result.length === 0) {
            return res.json({
                success: false,
                message: "Email not found"
            });
        }

        const user = result[0];

        if (user.password !== password) {
            return res.json({
                success: false,
                message: "Wrong password"
            });
        }

        res.json({
            success: true,
            user: user
        });
    });
});

/* 🔒 ADMIN */
app.get("/admin", (req, res) => {
    const role = req.query.role;

    if (role === "admin") {
        res.send("Welcome Admin Dashboard");
    } else {
        res.status(403).send("Access Denied");
    }
});

/* 🔒 STUDENT */
app.get("/student", (req, res) => {
    const role = req.query.role;

    if (role === "student") {
        res.send("Welcome Student Dashboard");
    } else {
        res.status(403).send("Access Denied");
    }
});

/* 📊 DASHBOARD */
app.get("/dashboard", (req, res) => {

    const query = `
        SELECT 
            (SELECT COUNT(*) FROM users WHERE role='student') AS totalStudents,
            (SELECT IFNULL(SUM(amount),0) FROM payments WHERE payment_status='paid') AS totalCollection,
            (SELECT COUNT(*) FROM dues WHERE due_status='unpaid') AS pendingDues,
            (
                SELECT IFNULL(
                    ROUND(
                        (SUM(
                            (breakfast=1) + (lunch=1) + (dinner=1)
                        ) / (COUNT(*) * 3)) * 100
                    ,2)
                ,0)
                FROM attendance
            ) AS attendanceRate
    `;

    db.query(query, (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Server Error");
        }
        res.json(result[0]);
    });
});

app.post("/payment", (req, res) => {

    const { email, amount } = req.body;

    // 🔍 Find user ID from email
    const findUser = "SELECT id FROM users WHERE email = ?";

    db.query(findUser, [email], (err, userResult) => {

        if(err || userResult.length === 0){
            console.error("User not found");
            return res.json({ success: false });
        }

        const student_id = userResult[0].id;

        // ✅ Insert into payments
        const insertPayment = `
            INSERT INTO payments 
            (student_id, amount, payment_date, payment_status, receipt_number)
            VALUES (?, ?, CURDATE(), 'paid', ?)
        `;

        const receipt = "RCPT" + Math.floor(Math.random() * 100000);

        db.query(insertPayment, [student_id, amount, receipt], (err, result) => {

            if(err){
                console.error("DB ERROR:", err);
                return res.json({ success: false });
            }

            res.json({ success: true });
        });
    });
});

app.post("/students", (req, res) => {
    const { name, email, password } = req.body;

    db.query(
        "INSERT INTO users (name,email,password,role) VALUES (?,?,?, 'student')",
        [name, email, password],
        (err) => res.send("added")
    );
});

/* DELETE STUDENT */
app.delete("/students/:id", (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM payments WHERE student_id=?", [id]);
    db.query("DELETE FROM attendance WHERE student_id=?", [id]);
    db.query("DELETE FROM dues WHERE student_id=?", [id]);

    db.query("DELETE FROM users WHERE id=?", [id], (err) => {
        if (err) {
            console.log(err);
            return res.status(500).send("Error deleting");
        }
        res.send("Deleted");
    });
});

/* 🔥 UPDATE PROFILE */
app.post("/updateProfile", async (req, res) => {

    const email = req.body.email.trim().toLowerCase();   // ✅ FIX
    const profilePic = req.body.profilePic;

    console.log("EMAIL RECEIVED:", email);
    console.log("IMAGE LENGTH:", profilePic?.length);

    try {
        const result = await db.query(
            "UPDATE users SET profilePic = ? WHERE email = ?",
            [profilePic, email]
        );

        console.log("Rows updated:", result[0].affectedRows);

        res.json({ success: true });

    } catch (err) {
        console.error(err);
        res.json({ success: false });
    }
});
/* 🔥 GET PROFILE IMAGE */
app.get("/getProfilePic", (req, res) => {

    const email = req.query.email.trim().toLowerCase();   // ✅ FIX

    console.log("FETCH EMAIL:", email);

    db.query(
        "SELECT profilePic FROM users WHERE email = ?",
        [email],
        (err, result) => {

            console.log("DB RESULT:", result);

            if (err) {
                console.log(err);
                return res.json({ success: false });
            }

            if (result.length > 0 && result[0].profilePic) {
                res.json({
                    success: true,
                    profilePic: result[0].profilePic
                });
            } else {
                res.json({ success: false });
            }
        }
    );
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});