export function getFlareColor(classType: string): string {
  const letter = classType.charAt(0).toUpperCase();
  switch (letter) {
    case "X":
      return "bg-red-500";
    case "M":
      return "bg-orange-500";
    case "C":
      return "bg-yellow-500";
    case "B":
    case "A":
      return "bg-green-500";
    default:
      return "bg-gray-500";
  }
}

export function getFlareTextColor(classType: string): string {
  const letter = classType.charAt(0).toUpperCase();
  switch (letter) {
    case "X":
      return "text-red-400";
    case "M":
      return "text-orange-400";
    case "C":
      return "text-yellow-400";
    case "B":
    case "A":
      return "text-green-400";
    default:
      return "text-gray-400";
  }
}

export function getKpColor(kp: number): string {
  if (kp >= 8) return "bg-red-600";
  if (kp >= 7) return "bg-red-500";
  if (kp >= 6) return "bg-orange-500";
  if (kp >= 5) return "bg-yellow-500";
  if (kp >= 4) return "bg-yellow-400";
  if (kp >= 3) return "bg-green-400";
  return "bg-green-500";
}

export function getKpLabel(kp: number): string {
  if (kp >= 8) return "Extreme";
  if (kp >= 7) return "Severe";
  if (kp >= 6) return "Strong";
  if (kp >= 5) return "Moderate";
  if (kp >= 4) return "Minor";
  return "Quiet";
}

export function formatDateTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  });
}
