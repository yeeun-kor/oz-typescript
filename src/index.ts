//! 상수 단언
const book = {
  title: "typescript",
  pages: 300,
} as const;

//? 네트워크 요청
const config = {
  server: "http://localhost:8080",
  port: 8080,
  timeout: 60_000,
} as const;

export const statusCodeMap = {
  101: "Continue",
  200: "OK",
  404: "Not Found",
  500: "Internal Server Error",
} as const;

export type StatusCode = keyof typeof statusCodeMap;

function handleStatusCode(code: StatusCode) {
  const message = statusCodeMap[code];
  console.log(message);
}

handleStatusCode(200); //Ok
