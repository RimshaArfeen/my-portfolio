const echo_journal = "/Images/echo_journal.png";
const ProdLandingPage = "/Images/ProdLandingPage.png";
const scholarshipApplicationSys = "/Images/scholarshipApplicationSys.png";
const SpicyBazaar = "/Images/SpicyBazaar.png";
const PMP = "/Images/PMP.png";
const ProjectPulse = "/Images/fyp-rimsha.png"; // Update with your FYP screenshot
const MultiTenantSaas = "/Images/Saas.png"; // Update with your Multi-Tenant SaaS screenshot

// Graphic Designing
const PP = "/Images/pp.jpeg";
const Calligraphy = "/Images/Calligraphy.jpeg";
const Kaaba = "/Images/Kaaba.jpeg";
const Illustration = "/Images/Illustration.jpeg";
const Ramadan = "/Images/Ramadan.jpg";
const Logo = "/Images/logo.jpg";
const Poster = "/Images/poster.jpg";

export const DATA = {
  portfolio: [
    {
      id: 1,
      title: "Project Pulse | Final Year Project (FYP)",
      category: "Web",
      imgUrl: ProjectPulse,
      img2: ProjectPulse,
      link: "https://github.com/RimshaArfeen/fyp-rimsha",
      description:
        "A full-stack, role-based project management web application developed as a Final Year Project for structured team collaboration and progress tracking.\n\nKey Features:\n- Role-based access control and authentication\n- Project, task, and milestone tracking\n- Team collaboration and status workflows\n- Structured relational/document data layer",
      tags: ["Next.js", "Prisma", "MongoDB", "NextAuth"]
    },
    {
      id: 2,
      title: "Multi-Tenant SaaS Platform",
      category: "Web",
      imgUrl: MultiTenantSaas,
      img2: MultiTenantSaas,
      link: "https://github.com/RimshaArfeen/MultiTenantSaas",
      description:
        "A multi-tenant software-as-a-service platform engineered with tenant isolation, authentication, and role-based permissions.\n\nKey Features:\n- Isolated tenant workspaces and data scoping\n- Authentication and role-based access control (RBAC)\n- Scalable full-stack architecture for multiple organizations",
      tags: ["Next.js", "Node.js", "Prisma", "MongoDB"]
    },
    {
      id: 3, // Ensure this matches your sequence
      title: "ProFlow | Project Management Portal",
      category: "Web",
      imgUrl: PMP,
      img2: PMP,
      link: "#", // Update with your actual deployment link
      description:
        "A sophisticated, role-based management system designed to bridge the gap between team leads, members, and supervisors.\n\nKey Features:\n- Role-based Dashboards (CEO, Project Manager, TeamLead, Developer)\n- Real-time Milestone Tracking & Approval Workflows\n- Automated Task Allocation & Progress Analytics\n- Secure File Versioning & Integrated Team Communication",
      tags: ["Next.js", "Prisma", "MongoDB", "Tailwind CSS"]
    },
    {
      id: 4,
      title: "Echo Journal | Full Stack Blog Website",
      category: "Web",
      imgUrl: echo_journal,
      img2: echo_journal,
      link: "https://blog-app-puce-eight.vercel.app/",
      description:
        "Echo Journal is a modern blogging platform focused on technology, career growth, and innovation.\n\nKey Features:\n- Dynamic blog pages\n- TipTap rich text editor\n- Categories & author profiles\n- Comments, views & dark mode",
      tags: ["Next.js", "MongoDB", "Prisma", "Vercel"]
    },
    {
      id: 5,
      title: "SpicyBazaar | E-Commerce Platform",
      category: "Web",
      imgUrl: SpicyBazaar,
      img2: SpicyBazaar,
      link: "https://ecommerce-website-black-mu.vercel.app/",
      description:
        "A modern food delivery e-commerce platform with real-time features.\n\nIncludes:\n- Auth & profiles\n- Cart & checkout\n- Order tracking\n- Admin & vendor dashboards",
      tags: ["Next.js", "Tailwind", "Prisma", "MongoDB"]
    },
    {
      id: 6   ,
      title: "Scholarship Management System",
      category: "Web",
      imgUrl: scholarshipApplicationSys,
      img2: scholarshipApplicationSys,
      link: "#",
      description:
        "A full-stack system for managing international IT scholarships.\n\nFeatures:\n- Student eligibility validation\n- University-first & faculty-first selection\n- Admin dashboard & JWT authentication",
      tags: ["React", "Node.js", "Express", "MongoDB"]
    }
   
  ],

  graphics: [
    { id: 101, title: "Palestine Poster", imgUrl: PP },
    { id: 102, title: "Arabic Calligraphy", imgUrl: Calligraphy },
    { id: 103, title: "Kaaba Illustration", imgUrl: Kaaba },
    { id: 104, title: "Ramadan Post", imgUrl: Ramadan },
    { id: 105, title: "Solidarity With Palestine", imgUrl: Poster },
    { id: 106, title: "Logo Design", imgUrl: Logo },
    { id: 107, title: "Image Tracing Illustration", imgUrl: Illustration }
  ]
};