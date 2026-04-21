import express from "express";

const app = express();
const PORT = 3001;

app.get("/", (_req, res) => {
    res.json({message: "서버 작동 중!"});
})

app.listen(PORT, () => {
    console.log(`서버가 http://localhost:${PORT}에서 듣는 중`);
})