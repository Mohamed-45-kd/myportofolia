/**
 * The cursor-following character in the home-page hero.
 *
 * Put nine images of the same cartoon character in public/character/, each
 * looking a different way, with these exact names:
 *
 *   up-left.png     up.png      up-right.png
 *   left.png        center.png  right.png
 *   down-left.png   down.png    down-right.png
 *
 * Same size, same framing, transparent or plain background. Then set
 * `enabled` to true. While it is false the hero shows the real portrait,
 * which tilts toward the cursor instead.
 */
export const character = {
  enabled: false,
  folder: "/character",
  extension: "png",
  alt: "Illustrated Mohamed Weli Jama, turning to follow your cursor",
} as const;

export const directions = [
  "up-left", "up", "up-right",
  "left", "center", "right",
  "down-left", "down", "down-right",
] as const;

export type Direction = (typeof directions)[number];
