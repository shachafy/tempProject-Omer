import express from "express";

try {
    const PORT = 3000;
    app = express();
    app.use(express.json());
    app.set("view engine", "ejs");
    app.listen(PORT, () => {
        console.log(`midterm-server running at http://localhost:${PORT}`);
    });
} catch (e) {
    console.error(e);
}
