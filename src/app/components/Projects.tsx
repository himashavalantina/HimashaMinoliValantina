import { FolderGit2, ArrowRight } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import distributedImg from "../../assets/distributd.png";
import healthVaultImg from "../../assets/ballerina.png";
import serangoImg from "../../assets/serango.jpeg";
import vibeWriteImg from "../../assets/vibewrite.png";
import Optimatch from "../../assets/optimatch.png";
import insightErpImg from "../../assets/insightErpImg.png";
import ecoSyncImg from "../../assets/datastorm.mp4";
import maze_chase from "../../assets/Group1_MazeChaze.mp4"


// Use placeholder images for missing files
const testLangImg = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubLink: string;
  image: string;
}

const projects: Project[] = [
  {
    title: "VibeWrite",
    description: "AI-assisted writing tool that helps generate creative content based on mood and writing style analysis using Python ML libraries.",
    technologies: ["NLP Libraries", "java", "Tailwindcss", "MongoDB", "SpringBoot"],
    githubLink: "https://github.com/Thejandeera/SE-Group4-VibeWrite.git",
    image: vibeWriteImg,
  },
  {
    title: "Maze Chase",
    description: "An interactive 3D game featuring autonomous AI agents navigating a dynamic maze using the A* Search Algorithm, optimized with custom low-poly 3D modeling and advanced PBR texturing workflows.",
    technologies: ["Unity 6", "Blender", "C#", "A* Algorithm", "PBR Texturing"],
    githubLink: "https://github.com/san-rat/maze_chase.git",
    image: maze_chase,
  },
  {
    title: "Health Vault",
    description: "A secure health record management system using Ballerina language with REST APIs for medical data storage and retrieval.",
    technologies: ["Ballerina", "REST API"],
    githubLink: "https://www.linkedin.com/posts/himasha-valantina-798a9833b_innovatewithballerina2025-wso2-ieee-activity-7431898532728692739-F9rS?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFVpe2QBgy_GPEovx2EnDt5jtAfCV_KpK4E",
    image: healthVaultImg,
  },
  {
    title: "EcoSync",
    description: "An advanced AIoT energy-saving smart plug and full-stack analytical platform engineered to calculate unconstrained consumer demand potential and optimize regional trade marketing spend allocations using linear programming solvers.",
    technologies: ["React", "FastAPI", "Python", "PuLP Solver"],
    githubLink: "https://github.com/himashavalantina/datastorm_Nybble",
    image: ecoSyncImg,
  },
  {
    title: "SeranGo",
    description: "AI-powered serendipity discovery platform using machine learning algorithms to find unexpected connections and insights.",
    technologies: ["JavaScript", "springboot", "gemini api", "MongoDB"],
    githubLink: "https://github.com/himashavalantina/Serango-the-foreign-guide-.git",
    image: serangoImg,
  },
  {
    title: "TestLang++",
    description: "A custom programming language compiler designed and implemented from scratch using C and Java for educational purposes.",
    technologies: ["Compiler Design", "Java", "typescript", "tailwindcss", "Node.js"],
    githubLink: "https://github.com/himashavalantina/testlang-plus-compiler.git",
    image: testLangImg, // Using placeholder URL
  },
  {
    title: "Distributed File Storage System",
    description: "A distributed file storage system built with Go, React, TypeScript, and Raft consensus algorithm for high availability and fault tolerance.",
    technologies: ["Go", "React", "TypeScript", "Raft"],
    githubLink: "https://www.linkedin.com/posts/himasha-valantina-798a9833b_im-happy-to-share-our-distributed-file-storage-activity-7409159843254706176-ue53?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFVpe2QBgy_GPEovx2EnDt5jtAfCV_KpK4E",
    image: distributedImg,
  },
  {
    title: "OptiMatch AI",
    description: "An AI-driven career companion that uses NLP to match CVs with live global job openings and online courses, featuring a premium Glassmorphism interface.",
    technologies: ["Scikit-Learn", "Python (Flask)", "Pandas", "Jooble API", "Vanilla CSS3"],
    githubLink: "https://github.com/himashavalantina/OptiMatch.git",
    image: Optimatch,
  },
  {
    title: "InsightERP",
    description: "A cloud-native, role-based Enterprise Resource Planning platform built on a .NET microservices architecture with an Ocelot API Gateway. Features real-time inventory alerts, AI-driven demand forecasting & sales prediction, customer analytics, and multi-role dashboards (Admin, Employee, Manager) — deployed on Azure Container Apps with a fully automated GitHub Actions CI/CD pipeline.",
    technologies: [
      ".NET 9 (ASP.NET Core)",
      "React + Vite",
      "Ocelot API Gateway",
      "Azure Container Apps",
      "Azure SQL Server",
      "Docker",
      "GitHub Actions CI/CD",
      "JWT Auth",
    ],
    githubLink: "https://github.com/san-rat/ERP_backend.git",
    image: insightErpImg,
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/20 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-blue-500/80 to-orange-500/80 backdrop-blur-md border border-white/25 p-2.5 rounded-xl shadow-lg shadow-blue-500/20">
              <FolderGit2 className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-orange-200 bg-clip-text text-transparent">
              Featured Projects
            </h2>
          </div>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-400 to-orange-400 mb-12 rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden bg-transparent glass-panel glass-panel-hover text-white rounded-2xl group h-full flex flex-col">
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden bg-slate-900/70 border-b border-white/10">
                  {typeof project.image === 'string' && (project.image.endsWith('.mp4') || project.image.includes('.mp4')) ? (
                    <video
                      src={project.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      fallbackSrc="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>

                  {/* Project Title Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-slate-200/90 text-sm leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="glass-badge text-orange-200 text-xs hover:bg-orange-500/20 hover:border-orange-400/40 transition-colors"
                        >
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge
                          variant="secondary"
                          className="glass-badge text-slate-300 text-xs"
                        >
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* View Project Link */}
                  <motion.a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-orange-300 hover:text-orange-200 font-semibold text-sm hover:gap-3 transition-all group/link"
                    whileHover={{ x: 5 }}
                  >
                    View Project
                    <ArrowRight className="h-4 w-4" />
                  </motion.a>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}