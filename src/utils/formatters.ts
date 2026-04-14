export function formatNumber(num: number): string {
  return num.toLocaleString();
}

export function abbreviateNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "k";
  return num.toString();
}

export function getLanguageColor(language: string): string {
  const colors: Record<string, string> = {
    TypeScript: "#3178C6",
    JavaScript: "#F7DF1E",
    Python: "#3776AB",
    Rust: "#CE422B",
    Go: "#00ADD8",
    Java: "#007396",
    Ruby: "#701516",
    PHP: "#4F5D95",
    C: "#555555",
    "C++": "#f34b7d",
    Swift: "#ffac45",
    Kotlin: "#F18E33",
  };
  return colors[language] || "#6ee7b7";
}
