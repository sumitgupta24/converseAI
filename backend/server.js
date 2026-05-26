import express from'express';
import dotenv from 'dotenv';
dotenv.config()


const app = express();

const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
    res.json("Helloe from Server")
})

app.listen(PORT, () => {
    console.log(`Server started at ${PORT}`)
}) 