const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3001";

type AuthInput = {
    email: string;
    password: string;
};

export type AuthUser = {
    id: number;
    email: string;
    createdAt: string;
};

export type SignupResponse = AuthUser;

export type LoginResponse = {
    message: string;
    token: string;
    user: AuthUser;
};

function getErrorMessage(body: unknown) {
    if (body && typeof body === "object" && "message" in body) {
        const message = body.message;

        if (typeof message === "string") {
            return message;
        }
    }

    return "인증 요청 실패";
}

async function postAuth<ResponseBody>(path: string, data: AuthInput) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    const body = await response.json().catch(() => null) as unknown;

    if (!response.ok) {
        throw new Error(getErrorMessage(body));
    }

    return body as ResponseBody;
}

export async function signup(email: string, password: string) {
    return postAuth<SignupResponse>("/auth/signup", { email, password });
}

export async function login(email: string, password: string) {
    return postAuth<LoginResponse>("/auth/login", { email, password });
}
