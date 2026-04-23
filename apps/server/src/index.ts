import express from "express";

const app = express();
const PORT = 3001;

app.use(express.json());

app.post("/auth/signup", (_req, res) => {
    const data = _req.body;

    const email = data.email;
    const password = data.password;

    if (!email || !password) {
        return res.status(400).json({ status: 400, message: "잘못된 요청!" });
    }

    return res.status(201).json({ status: 201, message: "생성 완료~" });
})

app.get("/", (_req, res) => {
    res.json({message: "서버 작동 중!"});
})

app.get("/health", (_req, res) => {
    res.json({ok: true});
})

app.listen(PORT, () => {
    console.log(`서버가 http://localhost:${PORT}에서 듣는 중`);
})