import { Briefcase, Calendar, Building2 } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";

interface ExperienceItem {
  title: string;
  subtitle: string;
  dates?: string;
  client?: string;
  overview?: string;
  contributions?: string[];
  techTags?: string[];
  accentGradient: string;
}

const experiences: ExperienceItem[] = [
  {
    title: "Quality Assurance Intern",
    subtitle: "Flex Unit, BOC Head Office",
    dates: "Nov 2026 – May 2027 · Colombo, Sri Lanka",
    accentGradient: "from-blue-400 via-cyan-400 to-purple-400",
  },
  {
    title: "Freelance Java Backend Developer",
    subtitle: "Biometric Attendance Integration | Al Moammar Information Systems (MIS)",
    client: "Al Moammar Information Systems (MIS)",
    overview:
      "Designed and delivered a production-grade REST API bridging a Suprema BioStar biometric attendance system with Microsoft SharePoint Online, enabling automated, real-time attendance data flow into a corporate collaboration platform.",
    contributions: [
      "Built a Java Servlet REST API deployed on Apache Tomcat as middleware between BioStar and SharePoint Online",
      "Resolved a multi-layer OAuth 2.0 / Azure AD authentication chain for secure token-based communication between all three systems",
      "Integrated Microsoft Graph API to read and write attendance records in SharePoint Online lists",
      "Implemented paginated and sortable attendance endpoints for easy consumption by front-end and reporting tools",
      "Debugged and extended the integration, handling edge cases in biometric data formats and API responses",
    ],
    techTags: [
      "Java",
      "Java Servlets",
      "Apache Tomcat",
      "OAuth 2.0",
      "Azure AD",
      "Microsoft Graph API",
      "SharePoint Online",
      "REST API",
    ],
    accentGradient: "from-purple-400 via-blue-400 to-cyan-400",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-12 left-0 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-12 right-0 w-96 h-96 bg-cyan-500/20 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-purple-500/80 to-cyan-500/80 backdrop-blur-md border border-white/25 p-2.5 rounded-xl shadow-lg shadow-purple-500/20">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent">
              Experience
            </h2>
          </div>
          <div className="h-1 w-24 bg-gradient-to-r from-purple-400 to-cyan-400 mb-12 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="h-full"
            >
              <Card className="p-6 md:p-8 bg-transparent glass-panel glass-panel-hover text-white rounded-2xl group relative overflow-hidden flex flex-col h-full">
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${exp.accentGradient} opacity-80`}></div>
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10 flex flex-col flex-1">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-white mb-1.5">
                      {exp.title}
                    </h3>
                    <p className="text-base text-cyan-300 font-medium">
                      {exp.subtitle}
                    </p>
                  </div>

                  {(exp.dates || exp.client) && (
                    <div className="flex flex-wrap gap-2 mb-5">
                      {exp.dates && (
                        <Badge
                          variant="outline"
                          className="glass-badge text-slate-200 text-xs px-3 py-1 flex items-center gap-1.5"
                        >
                          <Calendar className="h-3.5 w-3.5 text-cyan-300" />
                          {exp.dates}
                        </Badge>
                      )}
                      {exp.client && (
                        <Badge
                          variant="outline"
                          className="glass-badge text-blue-200 text-xs px-3 py-1 flex items-center gap-1.5"
                        >
                          <Building2 className="h-3.5 w-3.5 text-blue-300" />
                          Client: {exp.client}
                        </Badge>
                      )}
                    </div>
                  )}

                  {exp.overview && (
                    <p className="text-slate-200/90 text-sm leading-relaxed mb-5">
                      {exp.overview}
                    </p>
                  )}

                  {exp.contributions && exp.contributions.length > 0 && (
                    <div className="mb-6 flex-1">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
                        Key Contributions
                      </p>
                      <ul className="space-y-2.5">
                        {exp.contributions.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 mt-2 shrink-0"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.techTags && exp.techTags.length > 0 && (
                    <div className="mt-auto pt-4 border-t border-white/10">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2.5">
                        Technologies
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.techTags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="glass-badge text-cyan-200 text-xs hover:bg-cyan-500/20 hover:border-cyan-400/40 transition-colors"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
