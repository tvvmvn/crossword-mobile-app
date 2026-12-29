// public
export function getToday() {
  // 2026-09-25
  return new Intl.DateTimeFormat('en-CA')
      .format(new Date());
}

// public
export function todayDisplayDate(): string {
  const now = new Date();

  const formattedDate = new Intl.DateTimeFormat('ko-KR', {
    month: 'long',  // "10월"
    day: 'numeric', // "6일"
    weekday: 'long' // "화요일"
  }).format(now);

  // 출력 결과: "10월 6일 화요일"
  return formattedDate;
}