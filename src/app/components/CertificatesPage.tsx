// src/app/components/CertificatesPage.tsx
import {
  ArrowLeft, Shield, Calendar, ExternalLink,
  Award, Sparkle, Trophy, Star, Users, Bot,
  Lightbulb, Code, Terminal
} from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { motion } from "motion/react";

// IMPORTANT: Updated paths to use "../../assets/cetificates/"
import uiux from "../../assets/cetificates/uiux.png";
import hackathon from "../../assets/cetificates/mora.png";
import aiml1 from "../../assets/cetificates/aiml1.png";
import aiml2 from "../../assets/cetificates/aiml2.png";
import codefest from "../../assets/cetificates/codefest.png";
import adaptic from "../../assets/cetificates/adaptic.png";
import vertex from "../../assets/cetificates/vertex.png";
import ballerina from "../../assets/cetificates/ballerina.png";
import prompt from "../../assets/cetificates/prompt.png";

interface Certificate {
  title: string;
  description: string;
  issuer: string;
  date: string;
  image: string;
  credentialId?: string;
  category: string;
  color: string;
  icon: React.ReactNode;
  achievements?: string[];
}

const allCertificates: Certificate[] = [
  {
    title: "AI/ML Engineer Certification - Stage 2",
    description: "Completed comprehensive AI/ML engineering program covering neural networks, deep learning, and practical applications of artificial intelligence. This advanced certification validates expertise in machine learning pipelines and AI system design.",
    issuer: "SLIIT Centre for Open and Distance Education",
    date: "Jan 2026",
    image: aiml2,
    credentialId: "rzcnlekbm",
    category: "Artificial Intelligence",
    color: "from-blue-600 to-orange-500",
    icon: <Sparkle className="h-5 w-5" />,
    achievements: [
      "Advanced Machine Learning Concepts",
      "Neural Network Architecture Design",
      "Production AI System Implementation",
      "Model Deployment & Optimization"
    ],
  },
  {
    title: "CODE FEST 2024 - Algothon Finalist",
    description: "Emerged as a Finalist in the Algothon competition under the Tertiary Category of CODE FEST 2024. Competed against top university teams in algorithm design and problem-solving challenges at Sri Lanka Institute of Information Technology.",
    issuer: "Faculty of Computing, Sri Lanka Institute of Information Technology",
    date: "Jan 2025",
    image: codefest,
    category: "Competitive Programming",
    color: "from-orange-600 to-amber-500",
    icon: <Trophy className="h-5 w-5" />,
    achievements: [
      "National Level Competition Finalist",
      "Advanced Algorithm Design",
      "Team-based Problem Solving",
      "Time-constrained Coding Challenges"
    ],
  },
  {
    title: "ADAPTIQ Challenge Finalist",
    description: "Recognized as a Finalist in ADAPTIQ, an intellectually stimulating challenge organized by the IEEE Women in Engineering Affinity Group of IIT. Demonstrated exceptional teamwork, analytical thinking, and problem-solving skills.",
    issuer: "IEEE Women in Engineering Affinity Group of IIT",
    date: "2025",
    image: adaptic,
    category: "Hackathon & Challenges",
    color: "from-blue-600 to-orange-500",
    icon: <Award className="h-5 w-5" />,
    achievements: [
      "Team Collaboration (Team Nybble)",
      "Analytical Thinking & Problem-solving",
      "Competitive Programming Skills",
      "IEEE WIE Organized Event"
    ],
  },
  {
    title: "The Art of Prompt Engineering",
    description: "Completed a specialized course on prompt engineering, focusing on crafting effective inputs for AI models. This certification validates foundational skills in guiding artificial intelligence behavior and optimizing AI-driven responses.",
    issuer: "Cognitive Class",
    date: "Apr 2026",
    image: prompt,
    credentialId: "GPXXOTGVEN",
    category: "Artificial Intelligence",
    color: "from-orange-600 to-blue-500",
    icon: <Terminal className="h-5 w-5" />,
    achievements: [
      "Effective Prompt Design Principles",
      "Context Construction & Role Prompting",
      "AI Response Optimization",
      "Interacting with Large Language Models"
    ],
  },
  {
    title: "AI/ML Engineer Certification - Stage 1",
    description: "Completed foundational AI/ML engineering program covering machine learning fundamentals, data preprocessing, and basic neural networks.",
    issuer: "SLIIT Centre for Open and Distance Education",
    date: "Jan 2026",
    image: aiml1,
    category: "Artificial Intelligence",
    color: "from-blue-500 to-orange-400",
    icon: <Sparkle className="h-5 w-5" />,
    achievements: [
      "Machine Learning Fundamentals",
      "Data Preprocessing Techniques",
      "Basic Neural Networks",
      "Supervised Learning Algorithms"
    ],
  },
  {
    title: "MoraXtreme 9.0 Hackathon",
    description: "Competed in 24-hour intensive hackathon organized by IEEE, collaborating in team 'Syntax Free' to develop innovative solutions for real-world problems.",
    issuer: "IEEE Computer Society, University of Moratuwa",
    date: "Oct 2024",
    image: hackathon,
    category: "Hackathon",
    color: "from-orange-600 to-amber-500",
    icon: <Users className="h-5 w-5" />,
    achievements: [
      "24-hour Time Constraint",
      "Team Collaboration & Leadership",
      "Rapid Prototyping & Development",
      "Problem-solving Under Pressure"
    ],
  },
  {
    title: "UI/UX Designathon",
    description: "Participated in national-level design competition demonstrating user-centered design principles, creative problem-solving, and innovative interface design.",
    issuer: "BCS Student Chapter of KDU",
    date: "2025",
    image: uiux,
    category: "Design Excellence",
    color: "from-blue-600 to-orange-500",
    icon: <Star className="h-5 w-5" />,
    achievements: [
      "User-Centered Design Methodology",
      "Creative Problem Solving",
      "Design Thinking Process",
      "Prototyping & Wireframing"
    ],
  },
  {
    title: "Vertex'25 Robotics Workshop",
    description: "Actively participated in a one-day hands-on robotics workshop organized by the IEEE Robotics and Automation Society (RAS) Student Branch Chapter of IIT. Gained foundational experience through activities involving Arduino, sensors, and team-based challenges.",
    issuer: "IEEE RAS Student Branch Chapter of IIT",
    date: "13 December 2025",
    image: vertex,
    category: "Workshop & Hands-on Training",
    color: "from-blue-600 to-orange-500",
    icon: <Bot className="h-5 w-5" />,
    achievements: [
      "Hands-on with Arduino & Sensors",
      "Team Challenges in Robotics",
      "Foundational Robotics Experience",
      "IEEE RAS Organized Workshop"
    ],
  },
  {
    title: "Innovate with Ballerina Coding Challenge",
    description: "Participated in the coding challenge organized by the IEEE Student Branch of the University of Moratuwa in collaboration with WSO2. Engaged in innovative problem-solving using the Ballerina programming language.",
    issuer: "IEEE Student Branch, University of Moratuwa (in collaboration with WSO2)",
    date: "19 May - 20 October, 2025",
    image: ballerina,
    category: "Hackathon & Challenges",
    color: "from-blue-600 to-orange-500",
    icon: <Code className="h-5 w-5" />,
    achievements: [
      "Coding & Problem-solving",
      "Ballerina Programming Language",
      "IEEE & WSO2 Collaboration",
      "Extended Coding Challenge"
    ],
  },
];

export function CertificatesPage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Group certificates by category
  const categories = Array.from(new Set(allCertificates.map(cert => cert.category)));

  // Stats calculations
  const totalCertificates = allCertificates.length;
  const totalCategories = categories.length;


  return (
    <div className="relative min-h-screen bg-slate-950 text-white selection:bg-orange-500/30 selection:text-orange-100">
      {/* Fixed ambient glassmorphism backdrop */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-32 -left-24 w-[32rem] h-[32rem] bg-blue-600/25 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/4 -right-24 w-[30rem] h-[30rem] bg-orange-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.2s" }} />
        <div className="absolute top-2/3 left-1/4 w-[28rem] h-[28rem] bg-orange-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2.4s" }} />
        <div className="absolute -bottom-32 right-1/4 w-[32rem] h-[32rem] bg-blue-600/25 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.8s" }} />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
      </div>

      {/* Navigation Header */}
      <div className="sticky top-0 z-50 bg-slate-950/45 backdrop-blur-xl border-b border-white/15 shadow-[0_8px_32px_rgba(2,6,23,0.4)]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Portfolio</span>
            </button>

            <div className="flex items-center gap-2.5">
              <div className="bg-gradient-to-r from-yellow-500/80 to-orange-500/80 backdrop-blur-md border border-white/25 p-2 rounded-xl shadow-lg shadow-orange-500/20">
                <Award className="h-5 w-5 text-white" />
              </div>
              <span className="font-semibold text-white">Certificates & Achievements</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-orange-200 bg-clip-text text-transparent mb-4">
              Professional Certifications & Achievements
            </h1>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-8">
              Verified credentials, competition achievements, and recognitions that demonstrate technical expertise,
              problem-solving abilities, and commitment to continuous learning in software development and AI/ML.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant="outline"
                  className="glass-badge px-4 py-1.5 text-sm text-orange-200 hover:bg-blue-500/20 hover:border-orange-400/50 transition-colors"
                >
                  {category}
                </Badge>
              ))}
            </div>

            <div className="h-1 w-32 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 mx-auto rounded-full"></div>
          </motion.div>


          {/* All Certificates Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mb-20">
            {allCertificates.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden bg-transparent glass-panel glass-panel-hover text-white rounded-2xl group h-full flex flex-col">
                  {/* Certificate Header */}
                  <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${cert.color} opacity-90 p-4 md:p-6 border-b border-white/15`}>
                    <div className="absolute inset-0 bg-slate-950/20"></div>
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white/20 backdrop-blur-md text-white border border-white/20">
                        {cert.category}
                      </Badge>
                    </div>

                    <div className="relative z-10 h-full flex flex-col justify-end">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md border border-white/25">
                          {cert.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white leading-tight">
                          {cert.title}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-white/80" />
                          <span className="text-sm text-white/90">{cert.date}</span>
                        </div>
                        <Shield className="h-6 w-6 text-white/60" />
                      </div>
                    </div>
                  </div>

                  {/* Certificate Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    {/* Issuer & Credential ID */}
                    <div className="mb-4">
                      <div className="text-xs text-slate-400 mb-1">Issued by</div>
                      <div className="text-sm font-medium text-slate-100 leading-relaxed">
                        {cert.issuer}
                      </div>
                      {cert.credentialId && (
                        <div className="mt-2">
                          <div className="text-xs text-slate-400 mb-1">Credential ID</div>
                          <div className="text-xs font-mono text-orange-200 glass-subcard px-2 py-1 rounded-md inline-block">
                            {cert.credentialId}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-300 leading-relaxed mb-6 flex-1">
                      {cert.description}
                    </p>

                    {/* Key Achievements */}
                    {cert.achievements && (
                      <div className="mb-6">
                        <div className="text-xs font-semibold text-slate-200 mb-3 flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400"></div>
                          Key Competencies:
                        </div>
                        <div className="space-y-2">
                          {cert.achievements.map((achievement, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <div className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 mt-1.5 shrink-0"></div>
                              <span className="text-xs text-slate-300">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="pt-4 border-t border-white/10">
                      <Button
                        onClick={() => window.open(cert.image, '_blank')}
                        className="w-full glass-subcard hover:bg-white/15 hover:border-orange-400/50 text-white transition-all group/btn"
                      >
                        <ExternalLink className="h-4 w-4 mr-2 text-orange-300 group-hover/btn:translate-x-1 transition-transform" />
                        View Certificate
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Summary Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-12"
          >
            <Card className="p-8 bg-transparent glass-panel glass-panel-hover text-white rounded-3xl">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="bg-gradient-to-r from-blue-500/80 to-orange-500/80 backdrop-blur-md border border-white/25 p-3 rounded-xl shadow-lg shrink-0">
                  <Lightbulb className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Professional Development Journey</h3>
                  <p className="text-slate-300 mb-4">
                    This collection of certifications and achievements represents a dedicated journey in technology
                    education and professional growth. From AI/ML engineering certifications to competitive programming
                    achievements and hackathon participation, each credential reflects commitment to mastering cutting-edge
                    technologies and applying them to solve real-world problems.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="glass-badge text-orange-200">
                      {totalCertificates} Achievements
                    </Badge>
                    <Badge className="glass-badge text-orange-200">
                      {totalCategories} Skill Domains
                    </Badge>
                    <Badge className="glass-badge text-blue-200">
                      Ongoing Learning
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>


          <Button
            onClick={() => navigate('/')}
            variant="outline"
            className="glass-subcard text-slate-200 hover:bg-white/15 hover:text-white hover:border-orange-400/50"
          >
            Back to Home
          </Button>
        </div>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-600/90 to-orange-600/90 backdrop-blur-md border border-white/25 text-white p-3 rounded-full shadow-lg hover:shadow-orange-500/30 transition-all hover:scale-110 z-50"
      >
        <ArrowLeft className="h-5 w-5 rotate-90" />
      </button>
    </div>
  );
}