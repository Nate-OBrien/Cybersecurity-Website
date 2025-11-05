type ComplexityLevel =
  | "Numbers Only"
  | "Lowercase Letters"
  | "Upper and Lowercase Letters"
  | "Numbers, Upper and Lowercase Letters"
  | "Numbers, Upper and Lowercase Letters, Symbols";

interface CrackTimeTable {
  [length: number]: {
    [key in ComplexityLevel]: string;
  };
}

const crackTimes: CrackTimeTable = {
  4: {
    "Numbers Only": "Instantly",
    "Lowercase Letters": "Instantly",
    "Upper and Lowercase Letters": "Instantly",
    "Numbers, Upper and Lowercase Letters": "Instantly",
    "Numbers, Upper and Lowercase Letters, Symbols": "Instantly",
  },
  5: {
    "Numbers Only": "Instantly",
    "Lowercase Letters": "Instantly",
    "Upper and Lowercase Letters": "Instantly",
    "Numbers, Upper and Lowercase Letters": "Instantly",
    "Numbers, Upper and Lowercase Letters, Symbols": "Instantly",
  },
  6: {
    "Numbers Only": "Instantly",
    "Lowercase Letters": "Instantly",
    "Upper and Lowercase Letters": "Instantly",
    "Numbers, Upper and Lowercase Letters": "1 sec",
    "Numbers, Upper and Lowercase Letters, Symbols": "5 sec",
  },
  7: {
    "Numbers Only": "Instantly",
    "Lowercase Letters": "Instantly",
    "Upper and Lowercase Letters": "25 sec",
    "Numbers, Upper and Lowercase Letters": "1 min",
    "Numbers, Upper and Lowercase Letters, Symbols": "6 mins",
  },
  8: {
    "Numbers Only": "Instantly",
    "Lowercase Letters": "5 secs",
    "Upper and Lowercase Letters": "22 mins",
    "Numbers, Upper and Lowercase Letters": "1 hour",
    "Numbers, Upper and Lowercase Letters, Symbols": "8 hours",
  },
  9: {
    "Numbers Only": "Instantly",
    "Lowercase Letters": "2 mins",
    "Upper and Lowercase Letters": "19 hours",
    "Numbers, Upper and Lowercase Letters": "3 days",
    "Numbers, Upper and Lowercase Letters, Symbols": "3 weeks",
  },
  10: {
    "Numbers Only": "Instantly",
    "Lowercase Letters": "58 mins",
    "Upper and Lowercase Letters": "1 month",
    "Numbers, Upper and Lowercase Letters": "7 months",
    "Numbers, Upper and Lowercase Letters, Symbols": "5 years",
  },
  11: {
    "Numbers Only": "2 secs",
    "Lowercase Letters": "1 day",
    "Upper and Lowercase Letters": "5 years",
    "Numbers, Upper and Lowercase Letters": "41 years",
    "Numbers, Upper and Lowercase Letters, Symbols": "400 years",
  },
  12: {
    "Numbers Only": "25 secs",
    "Lowercase Letters": "3 weeks",
    "Upper and Lowercase Letters": "300 years",
    "Numbers, Upper and Lowercase Letters": "2k years",
    "Numbers, Upper and Lowercase Letters, Symbols": "34k years",
  },
  13: {
    "Numbers Only": "4 mins",
    "Lowercase Letters": "1 year",
    "Upper and Lowercase Letters": "16k years",
    "Numbers, Upper and Lowercase Letters": "100k years",
    "Numbers, Upper and Lowercase Letters, Symbols": "2m years",
  },
  14: {
    "Numbers Only": "41 mins",
    "Lowercase Letters": "51 years",
    "Upper and Lowercase Letters": "800k years",
    "Numbers, Upper and Lowercase Letters": "9m years",
    "Numbers, Upper and Lowercase Letters, Symbols": "200m years",
  },
  15: {
    "Numbers Only": "6 hours",
    "Lowercase Letters": "1k years",
    "Upper and Lowercase Letters": "43m years",
    "Numbers, Upper and Lowercase Letters": "600m years",
    "Numbers, Upper and Lowercase Letters, Symbols": "15bn years",
  },
  16: {
    "Numbers Only": "2 days",
    "Lowercase Letters": "34k years",
    "Upper and Lowercase Letters": "2bn years",
    "Numbers, Upper and Lowercase Letters": "37bn years",
    "Numbers, Upper and Lowercase Letters, Symbols": "1tn years",
  },
  17: {
    "Numbers Only": "4 weeks",
    "Lowercase Letters": "800k years",
    "Upper and Lowercase Letters": "100bn years",
    "Numbers, Upper and Lowercase Letters": "2tn years",
    "Numbers, Upper and Lowercase Letters, Symbols": "93tn years",
  },
  18: {
    "Numbers Only": "9 months",
    "Lowercase Letters": "23m years",
    "Upper and Lowercase Letters": "6tn years",
    "Numbers, Upper and Lowercase Letters": "100tn years",
    "Numbers, Upper and Lowercase Letters, Symbols": "7qd years",
  },
};

function getComplexityLevel(password: string): ComplexityLevel {
  const hasNumbers = /\d/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasSymbols = /[^a-zA-Z0-9]/.test(password);

  if (hasNumbers && hasLower && hasUpper && hasSymbols)
    return "Numbers, Upper and Lowercase Letters, Symbols";
  if (hasNumbers && hasLower && hasUpper)
    return "Numbers, Upper and Lowercase Letters";
  if (hasUpper && hasLower) return "Upper and Lowercase Letters";
  if (hasLower) return "Lowercase Letters";
  return "Numbers Only";
}

// Main function
export function estimateCrackTime(password: string): string {
  const length = Math.min(Math.max(password.length, 4), 18);
  const level = getComplexityLevel(password);
  return crackTimes[length][level];
}
