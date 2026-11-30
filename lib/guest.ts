export type Prefix = "mr" | "mrs" | "miss" | "mrmrs" | "family" | "dear";

export const prefixOptions: { value: Prefix; label: string }[] = [
  { value: "mr", label: "Mr." },
  { value: "mrs", label: "Mrs." },
  { value: "miss", label: "Miss" },
  { value: "mrmrs", label: "Mr. & Mrs." },
  { value: "family", label: "Family" },
  { value: "dear", label: "Dear" },
];

// "Dear" is only a greeting style: the message already starts with "Dear",
// so the display name is just the guest name.
export function displayName(prefix: Prefix, name: string): string {
  switch (prefix) {
    case "mr": return `Mr. ${name}`;
    case "mrs": return `Mrs. ${name}`;
    case "miss": return `Miss ${name}`;
    case "mrmrs": return `Mr. & Mrs. ${name}`;
    case "family": return `${name} and Family`;
    case "dear": return name;
  }
}

export function cleanName(raw: string): string {
  return raw.replace(/\s+/g, " ").trim().slice(0, 60);
}

// Guest links are {site}/{encoded display name}, e.g. /Mr.%20Sanjaya
export function guestFromParam(param: string): string {
  let name = param;
  try { name = decodeURIComponent(param); } catch { /* already decoded */ }
  return cleanName(name);
}

// WhatsApp message sent with each guest link. `name` is the display name, which never
// contains "Dear": the greeting adds it, so choosing the Dear prefix can't give "Dear Dear".
// `couple` is signed groom first, e.g. "Roshen & Dilshi".
export function invitationMessage(name: string, link: string, couple: string): string {
  return [
    `Dear ${name} ❤️`,
    "With joyful hearts, we warmly invite you to our homecoming celebration as we begin our new journey together as husband and wife.",
    "Please view our homecoming invitation and all the event details through the link below 🌐:",
    link,
    "Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.",
    `With love,\n❤️ ${couple}`,
  ].join("\n\n");
}
