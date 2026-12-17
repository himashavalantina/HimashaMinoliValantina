import { GraduationCap, Award, Briefcase, BookOpen, Sparkle, TrendingUp, Users, Lightbulb, ExternalLink, ChevronRight, Calendar, Shield, Star, Trophy } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { motion } from "motion/react";
import uiux from "../../assets/cetificates/uiux.png";
import hackathon from "../../assets/cetificates/mora.png";
import aiml1 from "../../assets/cetificates/aiml1.png";
import { useNavigate } from "react-router-dom";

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
  delay: number;
}

const certificates: Certificate[] = [
  {
    title: "AI/ML Engineer Certification",
    description: "Completed comprehensive AI/ML engineering program covering neural networks, deep learning, and practical applications of artificial intelligence.",
    issuer: "SLIIT Centre for Open and Distance Education",
    date: "Jan 2026",
    image: aiml1,
    category: "Artificial Intelligence",
    color: "from-blue-600 to-orange-500",
    icon: <Sparkle className="h-5 w-5" />,
    achievements: [
      "Machine Learning Fundamentals",
      "Neural Network Architecture",
      "Real-world AI Applications"
    ],
    delay: 0,
  },
  {
    title: "MoraXtreme 9.0 Hackathon",
    description: "Competed in 24-hour intensive hackathon organized by IEEE, collaborating in team 'Syntax Free' to develop innovative solutions.",
    issuer: "IEEE Computer Society, University of Moratuwa",
    date: "Oct 2024",
    image: hackathon,
    category: "Competitive Programming",
    color: "from-orange-600 to-amber-500",
    icon: <Trophy className="h-5 w-5" />,
    achievements: [
      "24-hour Time Constraint",
      "Team Collaboration",
      "Rapid Prototyping"
    ],
    delay: 0.1,
  },
  {
    title: "UI/UX Designathon",
    description: "Participated in national-level design competition demonstrating user-centered design principles and creative problem-solving.",
    issuer: "BCS Student Chapter of KDU",
    date: "2025",
    image: uiux,
    category: "Design Excellence",
    color: "from-blue-600 to-orange-500",
    icon: <Star className="h-5 w-5" />,
    achievements: [
      "User-Centered Design",
      "Creative Problem Solving",
      "Design Thinking"
    ],
    delay: 0.2,
  },
];

export function EducationAndMore() {
  const navigate = useNavigate();

  const handleViewAllCertificates = () => {
    navigate('/certificates');
  };

  return (
    <section id="education" className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden w-full">
      {/* Background decoration */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-blue-500/20 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-orange-500/20 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Education Section - Fixed alignment and centered on mobile */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
              <div className="bg-gradient-to-r from-blue-500/80 to-orange-500/80 backdrop-blur-md border border-white/25 p-2.5 rounded-xl shadow-lg shadow-blue-500/20">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-orange-200 bg-clip-text text-transparent">
                Education
              </h2>
            </div>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-400 to-orange-400 mb-12 rounded-full mx-auto md:mx-0"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-6 md:p-10 bg-transparent glass-panel glass-panel-hover text-white rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-orange-400 to-orange-400 opacity-80"></div>
              <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-gradient-to-br from-blue-500/20 to-orange-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="glass-subcard p-4 rounded-2xl shadow-lg"
                >
                  <GraduationCap className="h-10 w-10 text-orange-300" />
                </motion.div>
                <div className="flex-1 w-full">
                  <h3 className="text-xl md:text-3xl font-semibold mb-2 bg-gradient-to-r from-white via-blue-200 to-orange-200 bg-clip-text text-transparent text-center md:text-left">
                    Bachelor of Science in Computer Science
                  </h3>
                  <p className="text-base md:text-xl text-orange-300 mb-3 text-center md:text-left">
                    Sri Lanka Institute of Information Technology (SLIIT)
                  </p>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-6">
                    <Badge className="bg-orange-500/25 text-orange-200 border border-orange-400/40 backdrop-blur-sm">
                      Currently Pursuing
                    </Badge>
                    <Badge variant="outline" className="glass-badge text-blue-200">
                      Undergraduate Student
                    </Badge>
                  </div>

                  <div className="mt-6">
                    <h4 className="text-sm font-semibold text-slate-200 mb-4 flex items-center justify-center md:justify-start gap-2">
                      <Sparkle className="h-4 w-4 text-orange-300" />
                      Relevant Coursework
                    </h4>
                    <div className="flex flex-wrap justify-center md:justify-start gap-2">
                      {[
                        "Data Structures & Algorithms",
                        "Database Management Systems",
                        "Object-Oriented Programming",
                        "Web Technologies",
                        "Software Engineering",
                        "Artificial Intelligence",
                        "Machine Learning",
                        "Compiler Design",
                        "Computer Networks"
                      ].map((course) => (
                        <motion.div
                          key={course}
                          whileHover={{ scale: 1.05 }}
                        >
                          <Badge variant="outline" className="glass-badge text-slate-100 hover:bg-blue-500/20 hover:border-orange-400/50 transition-all">
                            {course}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Enhanced Certifications & Achievements Section */}
        <div id="certifications" className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
                <div className="bg-gradient-to-r from-yellow-500/80 to-orange-500/80 backdrop-blur-md border border-white/25 p-2.5 rounded-xl shadow-lg shadow-orange-500/20">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-orange-200 bg-clip-text text-transparent text-center">
                  Certifications & Achievements
                </h2>
              </div>
              <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">
                Validated credentials and notable accomplishments demonstrating expertise and commitment to professional growth
              </p>
              <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto mb-12 rounded-full"></div>
            </div>
          </motion.div>

          {/* Featured Certificates Grid - Made cards smaller and improved mobile layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12">
            {certificates.map((cert) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: cert.delay }}
                className="h-full"
              >
                <Card className="overflow-hidden bg-transparent glass-panel glass-panel-hover text-white rounded-2xl group h-full flex flex-col">
                  {/* Certificate Header - Reduced height */}
                  <div className={`relative h-32 overflow-hidden bg-gradient-to-br ${cert.color} opacity-90 p-5 border-b border-white/15`}>
                    <div className="absolute inset-0 bg-slate-950/20"></div>
                    <div className="relative z-10 flex items-start justify-between">
                      <div className="flex items-center gap-3 max-w-[80%]">
                        <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md border border-white/25 shrink-0">
                          {cert.icon}
                        </div>
                        <div className="overflow-hidden">
                          <Badge className="bg-white/20 backdrop-blur-md text-white border border-white/20 text-xs mb-1">
                            {cert.category}
                          </Badge>
                          <h3 className="text-lg font-bold text-white truncate">{cert.title}</h3>
                        </div>
                      </div>
                      <Shield className="h-6 w-6 text-white/40 shrink-0" />
                    </div>
                  </div>

                  {/* Certificate Content - Reduced padding */}
                  <div className="p-4 md:p-5 flex-1 flex flex-col">
                    {/* Issuer and Date */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 gap-2">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full glass-subcard flex items-center justify-center shrink-0">
                          <Calendar className="h-3.5 w-3.5 text-orange-300" />
                        </div>
                        <div>
                          <div className="text-xs text-slate-400">Issued</div>
                          <div className="text-sm font-semibold text-slate-100">{cert.date}</div>
                        </div>
                      </div>
                      <Badge variant="outline" className="glass-badge text-slate-200 text-xs self-start sm:self-center">
                        {cert.issuer.split(',')[0]}
                      </Badge>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-300 leading-relaxed mb-4 flex-1 line-clamp-3">
                      {cert.description}
                    </p>

                    {/* Key Achievements */}
                    {cert.achievements && (
                      <div className="mb-4">
                        <div className="text-xs font-semibold text-slate-200 mb-1">Key Achievements:</div>
                        <div className="space-y-1">
                          {cert.achievements.map((achievement, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <div className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 shrink-0"></div>
                              <span className="text-xs text-slate-300 truncate">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(cert.image, '_blank')}
                        className="text-orange-300 hover:text-white hover:bg-white/10 w-full sm:w-auto text-xs px-2"
                      >
                        <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                        View Certificate
                      </Button>
                      <Badge className={`bg-gradient-to-r ${cert.color} text-white border border-white/20 self-start sm:self-center text-xs`}>
                        Verified
                      </Badge>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Professional Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="p-6 md:p-8 bg-transparent glass-panel glass-panel-hover text-white rounded-3xl">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-r from-yellow-500/85 to-orange-500/85 backdrop-blur-md border border-white/25 p-3 rounded-xl shadow-lg shrink-0">
                    <Award className="h-6 w-6 md:h-8 md:w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                      Continuous Professional Development
                    </h3>
                    <p className="text-sm md:text-base text-slate-300">
                      These certifications represent ongoing commitment to learning and skill development in
                      cutting-edge technologies, preparing for advanced roles in software engineering and AI development.
                    </p>
                  </div>
                </div>
                <Button
                  onClick={handleViewAllCertificates}
                  className="bg-gradient-to-r from-yellow-500/90 to-orange-500/90 hover:from-yellow-400 hover:to-orange-400 text-white border border-white/25 backdrop-blur-md shadow-lg hover:shadow-orange-500/30 transition-all whitespace-nowrap mt-4 md:mt-0"
                >
                  View All Credentials
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Portfolio Extras */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
              <div className="bg-gradient-to-r from-orange-500/80 to-blue-500/80 backdrop-blur-md border border-white/25 p-2.5 rounded-xl shadow-lg shadow-orange-500/20">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-orange-200 bg-clip-text text-transparent">
                Additional Activities
              </h2>
            </div>
            <div className="h-1 w-24 bg-gradient-to-r from-orange-400 to-blue-400 mb-12 rounded-full mx-auto md:mx-0"></div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Open Source Contributions",
                description: "Actively contributing to open-source projects on GitHub, collaborating with developers worldwide, and sharing code solutions with the developer community.",
                icon: Github,
                color: "from-slate-500 to-slate-700",
                delay: 0,
              },
              {
                title: "Technical Writing",
                description: "Writing technical blogs and articles on software development topics, AI/ML concepts, and programming tutorials to share knowledge with fellow developers.",
                icon: BookOpen,
                color: "from-blue-500 to-orange-500",
                delay: 0.1,
              },
              {
                title: "Workshops & Seminars",
                description: "Regular participant in tech workshops and seminars covering topics like cloud computing, DevOps practices, emerging frameworks, and industry best practices.",
                icon: Users,
                color: "from-orange-500 to-amber-500",
                delay: 0.2,
              },
              {
                title: "Project Management",
                description: "Experienced in using Jira for project management, task tracking, and agile development practices. Comfortable working in collaborative team environments with version control systems.",
                icon: TrendingUp,
                color: "from-blue-500 to-orange-500",
                delay: 0.3,
              },
              {
                title: "Community Engagement",
                description: "Volunteer in tech community events, helping organize coding workshops and mentoring junior students in programming fundamentals and software development.",
                icon: Users,
                color: "from-orange-500 to-amber-500",
                delay: 0.4,
              },
              {
                title: "Continuous Learning",
                description: "Committed to staying updated with the latest technology trends through online courses, documentation reading, and hands-on experimentation with new frameworks and tools.",
                icon: Lightbulb,
                color: "from-yellow-500 to-orange-500",
                delay: 0.5,
              },
            ].map((activity) => (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: activity.delay }}
              >
                <Card className="p-6 h-full bg-transparent glass-panel glass-panel-hover text-white rounded-2xl group relative overflow-hidden">
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${activity.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-orange-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative z-10">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`bg-gradient-to-r ${activity.color} p-3 rounded-xl mb-4 inline-block shadow-lg border border-white/20`}
                    >
                      <activity.icon className="h-6 w-6 text-white" />
                    </motion.div>
                    <h3 className="text-lg mb-3 text-white font-semibold">
                      {activity.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {activity.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// GitHub icon component
function Github({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}