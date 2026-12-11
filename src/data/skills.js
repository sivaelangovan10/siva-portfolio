
import { FaCss3Alt, FaHtml5, FaNodeJs, FaReact } from "react-icons/fa";
import {
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiVscodium,
  SiGit,
  SiGithub,
  SiVercel,
  SiRender,
} from "react-icons/si";

/** No proficiency ratings by design. Only confirmed skills are listed. */
export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Development",
    items: [
      { name: "React.js", Icon: FaReact },
      { name: "HTML", Icon: FaHtml5 },
      { name: "CSS", Icon: FaCss3Alt },
      { name: "JavaScript", Icon: SiJavascript },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    items: [
      { name: "Node.js", Icon: FaNodeJs },
      { name: "Express.js", Icon: SiExpress },
    ],
  },
  {
    id: "database",
    title: "Database Management",
    items: [
      { name: "MongoDB Atlas", Icon: SiMongodb },
    ],
  },
  {
    id: "tools",
    title: "Development Tools & Platforms",
    items: [
      { name: "VS Code", Icon: SiVscodium},
      { name: "Git", Icon: SiGit },
      { name: "GitHub", Icon: SiGithub },
      { name: "Vercel", Icon: SiVercel },
      { name: "Render", Icon: SiRender },
    ],
  },
];
