//? 타입좁히기
//- 동일성 좁히기
type Option = "on" | "off";
//함수 생성
function power(option: Option) {
  if (option === "on") {
    console.log("power On");
  } else {
    console.log("power Off");
  }
}
power("on");
power("off");

//- in키워드
// ios타입/android 은 메서드 1개 보유
type Ios = {
  iMessage: () => void;
};
type Android = {
  message: () => void;
};

// 메시지를 호출하는 함수 만들기
function sendMessage(os: Ios | Android) {
  //iMessage 호출하는 타입 좁히기
  if ("iMessage" in os) {
    os.iMessage();
  } else {
    os.message();
  }
}

sendMessage({
  iMessage: () => {
    console.log("IOS 입니다.");
  },
}); //ios 메서드 생성
sendMessage({
  message: () => {
    console.log("Android 입니다.");
  },
}); //Android 메서드 생성

//- instanceof좁히기
// 응답클래스,에러클래스 생성
class ApiResponse {
  data: any;
}
class ErrorResponse {
  message!: string;
}

const apiResponse = new ApiResponse();
const errorResponse = new ErrorResponse();

async function handleApiResponse(response: any) {
  //타입좁히기 들어간다.
  if (response instanceof ApiResponse) {
    //데이터 처리
  } else if (response instanceof ErrorResponse) {
    //에러 처리
  }
}

handleApiResponse(apiResponse);
handleApiResponse(errorResponse);

//- 타입가드
function isErrorReponse(
  response: ApiResponse | ErrorResponse
): response is ErrorResponse {
  //매개변수인 reponse값이 에러객체라면? message접근이 가능하니 undefined 가 아니겠지요 ?
  return (response as ErrorResponse).message !== undefined;
}
//만약 에러가 맞다면?
const response = { message: "에러입니다." };
if (isErrorReponse(response)) {
  //에러케이스
  console.log(response.message);
}

//- 식별 가능한 유니언 타입
type SuccessResponseType = {
  type: "success";
  data: any;
};
type ErrorResponseType = {
  type: "error";
  message: string;
};

type ApiResponseType = SuccessResponseType | ErrorResponseType;

function handleResponse(response: ApiResponseType) {
  if (response.type === "success") {
    console.log("data:", response.data);
  } else {
    console.log("error : ", response.message);
  }
}

const success: SuccessResponseType = {
  type: "success",
  data: "hello",
};

handleResponse(success);
