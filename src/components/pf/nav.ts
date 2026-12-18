import type { IconName } from "./icons";

export const sections: { id: string; label: string; icon: IconName }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "user" },
  { id: "skills", label: "Skills", icon: "code" },
  { id: "projects", label: "Projects", icon: "folder" },
  { id: "services", label: "Services", icon: "sparkles" },
  { id: "experience", label: "Experience", icon: "briefcase" },
  { id: "gallery", label: "Gallery", icon: "image" },
  { id: "contact", label: "Contact", icon: "send" },
];
