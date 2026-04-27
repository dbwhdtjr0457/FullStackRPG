import "dotenv/config";
import express, { type Request, type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";
import { randomBytes, scryptSync } from "node:crypto";
import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const app = express();
const PORT = 3001;

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!
})
const prisma = new PrismaClient({
    adapter
})

// ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// functions

function hashPassword(password: string) {
    const salt = randomBytes(16).toString("hex");
    const hash = scryptSync(password, salt, 64).toString("hex");
    return `${salt}:${hash}`
}

function verifyPassword(password: string, storedPasswordHash: string) {
    const [salt, storedHash] = storedPasswordHash.split(':');
    const hash = scryptSync(password, salt, 64).toString("hex");
    return hash === storedHash;
}

// ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// middlewares

function requireAuth(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "인증 토큰 없음!" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!);
        res.locals.auth = decoded;
        next();
    } catch {
        return res.status(401).json({ message: "유효하지 않음 토큰!" })
    }
}

// ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// server logics

app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", process.env.WEB_ORIGIN ?? "*");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

app.use(express.json());

app.post("/auth/signup", async (req, res) => {
    const { email, password } = req.body;

    // 이메일, 비밀번호 존재 확인
    if (!email || !password) {
        return res.status(400).json({ status: 400, message: "잘못된 요청!" });
    }

    // 중복 체크
    const existingUser = await prisma.user.findUnique({
        where: {
            email,
        },
    })

    if (existingUser) {
        return res.status(409).json({
            message: "이미 가입된 이메일!",
        })
    }

    // 정상체크완료, 생성 시작.
    const passwordHash = hashPassword(password);

    const user = await prisma.user.create({
        data: {
            email,
            passwordHash,
        }
    })

    return res.status(201).json({
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
    });
})

app.get("/", (req, res) => {
    res.json({ message: "서버 작동 중!" });
})

app.get("/health", (req, res) => {
    res.json({ ok: true });
})

app.post("/auth/login", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "로그인: 이메일이나 비밀번호 없음!"
        });
    }

    const user = await prisma.user.findUnique({
        where: { email }
    })

    if (!user || !verifyPassword(password, user.passwordHash)) {
        return res.status(401).json({
            message: "로그인: 유저가 없거나 비밀번호 틀림!"
        });
    }

    const token = jwt.sign(
        { sub: user.id, email: user.email },
        process.env.JWT_SECRET!,
        { expiresIn: "1h" }
    )

    return res.status(200).json({
        message: "로그인: 성공!",
        token,
        user: {
            id: user.id,
            email: user.email,
            createdAt: user.createdAt,
        }
    })
})

app.get("/me", requireAuth, (req, res) => {
    return res.status(200).json({
        message: "인증 성공!",
        auth: res.locals.auth,
    });
})

app.get("/me/character", requireAuth, async (req, res) => {
    const userId = Number(res.locals.auth.sub);

    const character = await prisma.character.findUnique({
        where: { userId }
    })

    if (!character) {
        return res.status(404).json({ message: "캐릭터가 없어요!" });
    }

    return res.json(character)
})

app.post("/me/character", requireAuth, async (req, res) => {
    const userId = Number(res.locals.auth.sub);
    const { name } = req.body;

    if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({
            message: "name이 유효하지 않네요!"
        })
    }

    const character = await prisma.character.findUnique({
        where: { userId }
    })

    if (character) {
        return res.status(409).json({
            message: "이미 캐릭터가 있네요~"
        });
    }

    const newCharacter = await prisma.character.create({
        data: {
            name: name.trim(),
            user: {
                connect: {
                    id: userId
                }
            }
        },
    });

    return res.json({
        message: "캐릭터 생성 완료~",
        newCharacter
    })
})

app.listen(PORT, () => {
    console.log(`서버가 http://localhost:${PORT}에서 듣는 중`);
})
