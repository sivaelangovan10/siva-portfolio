import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCpu,
  FiFolder,
  FiHome,
  FiMail,
  FiUser,
} from "react-icons/fi";

export const sections = [
  { id: "home", label: "Home", Icon: FiHome },
  { id: "about", label: "About", Icon: FiUser },
  { id: "skills", label: "Skills", Icon: FiCpu },
 // { id: "experience", label: "Experience", Icon: FiBriefcase },//
  { id: "projects", label: "Projects", Icon: FiFolder },
  { id: "education", label: "Education", Icon: FiBookOpen },
 // { id: "certifications", label: "Certifications", Icon: FiAward },//
  { id: "contact", label: "Contact", Icon: FiMail },
];

export const sectionIds = sections.map((s) => s.id);
