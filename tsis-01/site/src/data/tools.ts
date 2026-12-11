/**
 * Tools shown in the "Tools" section, in the order of the Figma design.
 * Names are product names and are not translated. Icons and their sizes come from the design.
 */
export type Tool = { name: string; icon: string; width: number; height: number };

export const tools: Tool[] = [
  { name: "React", icon: "/img/tools/react.png", width: 50, height: 50 },
  { name: "Figma", icon: "/img/tools/figma.png", width: 34, height: 50 },
  { name: "PostgreSql", icon: "/img/tools/postgres.png", width: 49, height: 51 },
  { name: "Tailwind css", icon: "/img/tools/tailwind.png", width: 53, height: 53 },
  { name: "Supabase", icon: "/img/tools/supabase.png", width: 53, height: 53 },
  { name: "Neon", icon: "/img/tools/neon.svg", width: 52, height: 52 },
  { name: "FastAPI", icon: "/img/tools/fastapi.png", width: 53, height: 53 },
];
