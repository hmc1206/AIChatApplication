const response = [
    "안녕하세요!",
    "무엇을 도와드릴까요?",
    "좋은 질문입니다",
    "조금 더 자세히 섦명해주세요",
    "React는 정말 좋은 라이브러리입니다.",
];

export const getMockAIResponse = () => {
    const random = Math.floor(Math.random() * response.length);

    return response[random];
}