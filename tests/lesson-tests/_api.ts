import { expectObject, expectStatus, expectString, requestJson, uniqueEmail } from "./_helpers";

export const TEST_PASSWORD = "TestPass123!";

export async function signup(email = uniqueEmail("lesson-test"), password = TEST_PASSWORD) {
    const result = await requestJson("/auth/signup", {
        method: "POST",
        body: JSON.stringify({
            email,
            password,
        }),
    });

    return { ...result, email, password };
}

export async function login(email: string, password = TEST_PASSWORD) {
    return requestJson("/auth/login", {
        method: "POST",
        body: JSON.stringify({
            email,
            password,
        }),
    });
}

export async function signupAndLogin(prefix: string) {
    const email = uniqueEmail(prefix);

    const signupResult = await signup(email);
    expectStatus("signup test user", signupResult.response.status, 201);

    const loginResult = await login(email);
    expectStatus("login test user", loginResult.response.status, 200);

    const loginBody = expectObject(loginResult.body, "login response");
    const token = expectString(loginBody.token, "login token");

    return { email, token };
}
