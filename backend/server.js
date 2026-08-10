const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.send("Note App Backend Running");
});

// CREATE
app.post("/api/notes", (req, res) => {
    const { title, description, category } = req.body;

    const sql = `
        INSERT INTO notes (title, description, category)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [title, description, category], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: err.message });
        }

        res.json({
            message: "Note Added Successfully",
            id: result.insertId
        });
    });
});

// READ
app.get("/api/notes", (req, res) => {
    const sql = "SELECT * FROM notes";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(result);
    });
});

// UPDATE
app.put("/api/notes/:id", (req, res) => {
    const { id } = req.params;
    const { title, description, category } = req.body;

    const sql = `
        UPDATE notes
        SET title = ?, description = ?, category = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [title, description, category, id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.json({
                message: "Note Updated Successfully"
            });
        }
    );
});

// DELETE
app.delete("/api/notes/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM notes WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({
            message: "Note Deleted Successfully"
        });
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});