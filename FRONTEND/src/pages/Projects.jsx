import { useState } from "react";
import { ExternalLink, Github, Globe, ChevronDown, ChevronUp, Info } from "lucide-react";

const ProjectCard = ({ title, tech, shortInfo, longInfo, links }) => {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="bg-white/5 backdrop-blur-md border border-yellow-500/10 rounded-2xl p-6 shadow-2xl hover:shadow-yellow-500/30 transition duration-300 text-white w-full">
      <h2 className="text-2xl font-bold text-yellow-300 mb-1 transition duration-300 transform hover:scale-105 hover:text-yellow-400">
        {title}
      </h2>
      <p className="text-sm text-gray-400 font-medium mb-3">{tech}</p>
      <p className="text-gray-300 mb-2">{shortInfo}</p>

      {showMore && (
        <div className="text-gray-400 text-sm whitespace-pre-wrap mt-2 space-y-2">
          {longInfo.split("\n").map((point, i) => (
            <div key={i} className="flex items-start gap-2">
              <Info className="w-4 h-4 text-yellow-400 mt-1" />
              <span>{point.replace(/^•\s*/, "")}</span>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-3 mt-5">
        {links?.demo && (
          <a
            href={links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white text-sm font-medium px-4 py-1.5 rounded-full transition"
          >
            <Globe className="w-4 h-4" /> Live Demo
          </a>
        )}
        {links?.github && (
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white text-sm font-medium px-4 py-1.5 rounded-full transition"
          >
            <Github className="w-4 h-4" /> GitHub Repo
          </a>
        )}
      </div>

      <button
        onClick={() => setShowMore(!showMore)}
        className="flex items-center gap-1 mt-4 text-yellow-400 hover:text-yellow-300 text-sm font-semibold underline transition"
      >
        {showMore ? (
          <>
            Show Less <ChevronUp size={14} />
          </>
        ) : (
          <>
            More Info <ChevronDown size={14} />
          </>
        )}
      </button>
    </div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Wanderlust: Full-Stack Web Application",
      tech: "Express.js, EJS, MongoDB, Bootstrap, Hopscotch, Render",
      shortInfo:
        "Airbnb-inspired rental platform with CRUD, authentication, and guided onboarding.",
      longInfo: `• Launched a property rental platform supporting CRUD listings and bookings.
• Built reusable EJS templates with Bootstrap to create a mobile-first UI.
• Secure RESTful APIs handling 500+ DB transactions/week with data integrity.
• Onboarding via Hopscotch.js guided tours, Joi-based validations, robust error handling.
• Deployed with CI on Render (99.5% uptime).`,
      links: {
        github: "https://github.com/Hemlata-patel/Major_project",
        demo: "https://wanderlust-wejn.onrender.com/listings"
      }
    },
    {
      title: "Hospital Managament System",
      tech: "React, CSS, Node.js, Express, MongoDB, Redux Toolkit, JWT",
      shortInfo:
        "Built during internship to manage doctors and patients record ",
      longInfo: `• Developed solo at GNCIPL during internship
Login page for patient appointment to available doctor.
Admin login to add the doctors and show the list of appointments by patient.`
,
      links: {
        github: "https://github.com/Hemlata-patel/Hospital-Management_System",
      }
    },
    {
  title: "School Attendance Manager",
  tech: "React, Node.js, Express, MongoDB, JWT, CSS",
  shortInfo:
    "MERN-based attendance tracking system with secure admin authentication and student record management.",
  longInfo: `• Admins can log in securely using JWT authentication.
• Add, edit, and manage student details.
• Mark attendance for students on a dedicated form page.
• View attendance history in a stylish, sortable table.
• Backend deployed on Render with API endpoints for CRUD operations.`,
  links: {
    github: "https://github.com/Hemlata-patel/SchoolAttendanceManager",
     demo: "https://schoolattendancemanager-frontend.onrender.com/"
  }
}
,
   {
  title: "Employee Management System",
  tech: "React, Node.js, Express, MongoDB, JWT, CSS",
  shortInfo:
    "MERN-based employee management application with secure admin authentication, salary tracking, and CRUD operations.",
  longInfo: `• Secure admin login and logout using JWT authentication.
• Add, edit, and delete employee records with ease.
• Track employee salaries with detailed salary history.
• Toggleable table view to display salary history.
• Stylish, card-based UI with edit and delete action buttons.
• Backend powered by Express and MongoDB Atlas for fast, reliable data storage.`,
  links: {
    github: "https://github.com/Hemlata-patel/employee-management-system",
    demo:"https://employee-management-system-frontend2.onrender.com/"
  }
}
,
    {
  title: "Health Tracker App",
  tech: "React, Node.js, Express, MongoDB, Chart.js, JWT, CSS",
  shortInfo:
    "Full-stack MERN health tracking application with secure authentication, activity logging, and data visualization.",
  longInfo: `• Secure signup, login, and logout using JWT authentication.
• Track daily health metrics such as calories, workouts, and water intake.
• Interactive charts powered by Chart.js for progress visualization.
• Add, edit, and delete health records with a simple, responsive UI.
• Backend API built with Express and MongoDB for efficient data management.
• Clean and modern design for an intuitive user experience.`,
  links: {
    github: "https://github.com/Hemlata-patel/health-tracker-vite"
  }
}

  ];

  return (
    <section className="min-h-screen pt-24 px-4 pb-20 bg-gradient-to-br from-gray-950 to-black text-white font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent text-center mb-14 drop-shadow-md">
          Projects Showcase
        </h1>

        <div className="flex flex-col gap-10">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} {...project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/Hemlata-patel"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-6 py-2 rounded-full shadow-lg transition duration-300 transform hover:-translate-y-1"
          >
            See More Projects →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
