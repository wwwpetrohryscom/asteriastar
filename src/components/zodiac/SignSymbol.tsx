// Use one line style across platforms, including devices that render zodiac text as emoji.
const paths: Record<string, string> = {
  aries: "M12 24C1 13 12 3 19 12Q24 18 24 40Q24 18 29 12C36 3 47 13 36 24",
  taurus: "M8 7Q24 28 40 7M24 17a12 12 0 1 0 .01 0",
  gemini: "M9 7Q24 14 39 7M9 41Q24 34 39 41M16 10V38M32 10V38",
  cancer: "M40 14C28 4 7 9 7 19a6 6 0 1 0 12 0a6 6 0 1 0-12 0M8 34C20 44 41 39 41 29a6 6 0 1 0-12 0a6 6 0 1 0 12 0",
  leo: "M17 25a6 6 0 1 1-1 0C3 0 41 0 33 21L29 32C26 42 38 44 41 35",
  virgo: "M5 10Q10 10 10 17V33M10 17C10 7 19 7 19 16V33M19 17C19 7 28 7 28 16V27Q28 36 39 40M28 22C36 7 52 24 23 40",
  libra: "M6 37H42M6 29H18A11 11 0 1 1 30 29H42",
  scorpio: "M5 10Q10 10 10 17V34M10 17C10 7 19 7 19 16V34M19 17C19 7 28 7 28 16V30Q28 39 42 34M36 31L42 34L39 40",
  sagittarius: "M8 40L39 9M21 9H39V27M8 22L26 40",
  capricorn: "M5 10Q12 5 13 17L15 33L21 13Q26 3 28 15L30 29C32 40 46 32 40 25C33 17 26 38 18 41",
  aquarius: "M5 21L15 14L18 21L29 14L32 21L43 14M5 34L15 27L18 34L29 27L32 34L43 27",
  pisces: "M9 7Q25 24 9 41M39 7Q23 24 39 41M7 24H41",
};

export function SignSymbol({ slug }: { slug: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 80" className="size-16 shrink-0 sm:size-20" fill="none" stroke="currentColor">
      <circle cx="40" cy="40" r="36" opacity=".22" />
      <circle cx="40" cy="40" r="32" opacity=".5" strokeDasharray="1 4.027" />
      <path d="M40 1v6m0 66v6M1 40h6m66 0h6" opacity=".7" />
      <path d={paths[slug]} transform="translate(16 16)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
