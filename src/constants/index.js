import {
    javascript,
    typescript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    mysql,
    git,
    cpp,
    kpit,
    tech_m,
    persistent,
    threejs,
    python,
    moviemaze,
    shoplist,
    tictactoe,
    votechain,
    paintpad,
  } from "../assets";
  
  export const navLinks = [
    {
      id: "about",
      title: "About",
    },
    {
      id: "experience",
      title: "Experience",
    },
    {
      id: "skills",
      title: "Skills",
    },
    {
      id: "projects",
      title: "Projects",
    },
    {
      id: "contact",
      title: "Contact",
    },
  ];
  
  const services = [
    {
      title: "Web Developer",
      icon: javascript,
    },
    {
      title: "React Developer",
      icon: reactjs,
    },
    {
      title: "Backend Developer",
      icon: nodejs,
    },
    {
      title: "C++ Developer",
      icon: cpp,
    },
  ];
  
  const technologies = [
    {
      name: "C++",
      icon: cpp,
    },
    {
      name: "HTML 5",
      icon: html,
    },
    {
      name: "CSS 3",
      icon: css,
    },
    {
      name: "JavaScript",
      icon: javascript,
    },
    {
      name: "TypeScript",
      icon: typescript,
    },
    {
      name: "React",
      icon: reactjs,
    },
    {
      name: "Redux",
      icon: redux,
    },
    {
      name: "Tailwind CSS",
      icon: tailwind,
    },
    {
      name: "Node JS",
      icon: nodejs,
    },
    {
      name: "MongoDB",
      icon: mongodb,
    },
    {
      name: "Three JS",
      icon: threejs,
    },
    {
      name: "Python",
      icon: python,
    },
    {
      name: "MySQL ",
      icon: mysql,
    },
    
  ];
  
  const experiences = [
    {
      title: "Software Engineer",
      company_name: "Tech Mahindra",
      icon: tech_m,
      iconBg: "#383E56",
      date: "December 2024 - Present",
      points: [
        `Completed 12 weeks of training covering Agile, Scrum, Java, SQL, Cloud Computing, and Software Testing.`,
         `Built 4+ mini projects and gained practical experience in front-end development using JavaScript and React.`,
        `Executed SAP system upgrades using Maintenance Planner and SUM, including upgrade planning, Stack XML generation, SUM execution, monitoring, troubleshooting, and post-upgrade validation.`,
        `Performed SAP Basis administration across multiple systems, covering system monitoring, STMS transport management, background jobs, RFC configuration, user administration, system health checks, and start/stop activities.`,
      ],
    },
    {
      title: "Internship Trainee",
      company_name: "KPIT Technologies",
      icon: kpit,
      iconBg: "#383E56",
      date: "December 2023 - May 2024",
      points: [
        `Acquired in-depth knowledge of Object-Oriented Programming principles and Modern C++ practices, 
        including C++11, C++14, and C++17, with a focus on enhancing code efficiency and maintainability.`,
        `Developed proficiency in programming languages including C and C++, 
        gaining practical experience in software development.`,
        `Condensed and redefined code base, resulting in a 5 to 7 percentage improvement in code.`,
      ],
    },
    {
      title: "Martian Summer Intern",
      company_name: "Persistent Systems",
      icon: persistent,
      iconBg: "#383E56",
      date: " June 2023- August 2023",
      points: [
        `Acquired industry-relevant knowledge to meet the internship requirements of academic programs.`,
        `Completed Python, DBMS, Linux and Data Structures and Algorithms (DSA) learning modules to
         enhance technical skills.`,
         `Actively participated in over 10+ quizzes across various modules, consistently achieving a score of 80% or higher
          in each.`
        
      ],
    },
    // {
    //   title: "Web Developer",
    //   company_name: "Shopify",
    //   icon: shopify,
    //   iconBg: "#383E56",
    //   date: "Jan 2022 - Jan 2023",
    //   points: [
    //     "Developing and maintaining web applications using React.js and other related technologies.",
    //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
    //     "Implementing responsive design and ensuring cross-browser compatibility.",
    //     "Participating in code reviews and providing constructive feedback to other developers.",
    //   ],
    // },
    // {
    //   title: "Full stack Developer",
    //   company_name: "Meta",
    //   icon: meta,
    //   iconBg: "#E6DEDD",
    //   date: "Jan 2023 - Present",
    //   points: [
    //     "Developing and maintaining web applications using React.js and other related technologies.",
    //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
    //     "Implementing responsive design and ensuring cross-browser compatibility.",
    //     "Participating in code reviews and providing constructive feedback to other developers.",
    //   ],
    // },
  ];
  
  const testimonials = [
    {
      testimonial:
        "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
      name: "Sara Lee",
      designation: "CFO",
      company: "Acme Co",
      image: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
      testimonial:
        "I've never met a web developer who truly cares about their clients' success like Rick does.",
      name: "Chris Brown",
      designation: "COO",
      company: "DEF Corp",
      image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
      testimonial:
        "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
      name: "Lisa Wang",
      designation: "CTO",
      company: "456 Enterprises",
      image: "https://randomuser.me/api/portraits/women/6.jpg",
    },
  ];
  
  const projects = [
    {
      name: "MovieMaze",
      description:
        "Welcome to MovieMaze! This app allows you to easily search for your favorite movies and TV shows, view detailed information about them, and enjoy a sleek, responsive interface with both light and dark modes.",
      tags: [
        {
          name: "react",
          color: "blue-text-gradient",
        },
        {
          name: "omdb-api",
          color: "green-text-gradient",
        },
        {
          name: "tailwind",
          color: "pink-text-gradient",
        },
      ],
      image: moviemaze,
      source_code_link: "https://github.com/JAYESH-555/Movie-Maze",
      live_url_link: "https://movie-maze-jayesh-555s-projects.vercel.app/",
    },
    {
      name: "Vote-Chain",
      description:
        "VoteChain aims to modernize voting through blockchain technology, bringing secure, transparent, and accessible elections to all. With Ethereum, smart contracts, and a React-based interface, VoteChain ensures an efficient and trustworthy voting experience.",
      tags: [
        {
          name: "blockchain",
          color: "blue-text-gradient",
        },
        {
          name: "smart-contracts",
          color: "green-text-gradient",
        },
        {
          name: "web3",
          color: "pink-text-gradient",
        },
      ],
      image: votechain,
      source_code_link: "https://github.com/JAYESH-555/Vote-Chain",
      live_url_link: "https://github.com/JAYESH-555/Vote-Chain?tab=readme-ov-file#-screenshots",
    },
    {
      name: "Quick ShopList",
      description: `A simple yet interactive shopping list app where users can: Add items to the shopping list, Adjust item quantities (increase/decrease), Remove items from the list when quantity is 0.`,
      tags: [
        {
          name: "react",
          color: "blue-text-gradient",
        },
        {
          name: "react-hook-form",
          color: "green-text-gradient",
        },
        {
          name: "css",
          color: "pink-text-gradient",
        },
      ],
      image: shoplist,
      source_code_link: "https://github.com/JAYESH-555/Quick-Shop-List-App",
      live_url_link: "https://shopping-list-app-jayesh-555s-projects.vercel.app/",
    },
    {
      name: "Tic-Tac-Toe Game",
      description:
        `Tic-Tac-Toe game built with React.js. The game allows two players to take turns, playing as "X" and "O". The game dynamically updates the board, detects winners or draws. The game features a reset option and more!`,
      tags: [
        {
          name: "react",
          color: "blue-text-gradient",
        },
        {
          name: "react-toastify",
          color: "green-text-gradient",
        },
        {
          name: "css",
          color: "pink-text-gradient",
        },
      ],
      image: tictactoe,
      source_code_link: "https://github.com/JAYESH-555/Tic-Tac-Toe-Game",
      live_url_link: "https://tic-tac-toe-game-jayesh-555s-projects.vercel.app/",
    },
    {
      name: "PaintPad",
      description:
        `A fun and interactive drawing board where users can sketch, erase, and manage their drawings effortlessly! Built with HTML, CSS, and JavaScript.`,
      tags: [
        {
          name: "javascript",
          color: "blue-text-gradient",
        },
        {
          name: "html",
          color: "green-text-gradient",
        },
        {
          name: "css",
          color: "pink-text-gradient",
        },
      ],
      image: paintpad,
      source_code_link: "https://github.com/JAYESH-555/PaintPad",
      live_url_link: "https://jayesh-555.github.io/PaintPad/",
    },
  ];
  
  export { services, technologies, experiences, testimonials, projects };