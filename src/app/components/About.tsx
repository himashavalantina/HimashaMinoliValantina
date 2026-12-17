import { User, Sparkles, Rocket, Code } from "lucide-react";
import { Card } from "./ui/card";
import { motion } from "motion/react";

export function About() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-blue-500/80 to-orange-500/80 backdrop-blur-md border border-white/25 p-2.5 rounded-xl shadow-lg shadow-blue-500/20">
              <User className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-orange-200 bg-clip-text text-transparent">
              About Me
            </h2>
          </div>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-400 to-orange-400 mb-12 rounded-full"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="p-8 md:p-10 bg-transparent glass-panel glass-panel-hover text-white rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-orange-400 to-orange-400 opacity-80"></div>
            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-gradient-to-br from-blue-500/20 to-orange-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative z-10">
              <p className="text-lg text-slate-200/95 leading-relaxed mb-6">
                I am a <span className="text-transparent bg-gradient-to-r from-blue-300 to-orange-300 bg-clip-text font-semibold">passionate and driven</span> undergraduate Computer Science student at SLIIT (Sri Lanka Institute of Information Technology), 
                with a strong foundation in software development, artificial intelligence, and machine learning. My technical journey spans 
                multiple programming languages and frameworks, including <strong className="text-blue-300">Java, Python, JavaScript, TypeScript, and React</strong>, 
                enabling me to build versatile and innovative solutions.
              </p>
              <p className="text-lg text-slate-200/95 leading-relaxed mb-6">
                I thrive on solving complex problems and transforming ideas into functional applications. From developing 
                <strong className="text-orange-300"> AI-powered travel guides</strong> to creating <strong className="text-orange-300">custom compilers and health management systems</strong>, 
                I continuously seek opportunities to learn, innovate, and contribute to real-world computing projects. My hands-on 
                experience with tools like <strong className="text-blue-300">Spring Boot, MongoDB, Node.js, and Figma</strong> has equipped me with the skills 
                to tackle full-stack development challenges.
              </p>
              <p className="text-lg text-slate-200/95 leading-relaxed">
                I am eager to apply my knowledge in professional settings, particularly in roles that allow me to work on 
                <strong className="text-blue-300"> cutting-edge technologies, AI/ML applications, and software innovation</strong>. I am actively seeking 
                internship opportunities where I can contribute meaningfully while continuing to grow as a software engineer.
              </p>

              {/* Key highlights */}
              <div className="grid md:grid-cols-3 gap-6 mt-10">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="flex items-start gap-3 p-5 rounded-2xl glass-subcard hover:bg-blue-500/15 hover:border-blue-400/35 transition-all duration-300"
                >
                  <Sparkles className="h-6 w-6 text-blue-300 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">Innovation First</h4>
                    <p className="text-sm text-slate-300">Constantly exploring new technologies and creative solutions</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="flex items-start gap-3 p-5 rounded-2xl glass-subcard hover:bg-orange-500/15 hover:border-orange-400/35 transition-all duration-300"
                >
                  <Rocket className="h-6 w-6 text-orange-300 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">Fast Learner</h4>
                    <p className="text-sm text-slate-300">Quick to adapt and master new frameworks and tools</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="flex items-start gap-3 p-5 rounded-2xl glass-subcard hover:bg-orange-500/15 hover:border-orange-400/35 transition-all duration-300"
                >
                  <Code className="h-6 w-6 text-orange-300 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">Clean Code</h4>
                    <p className="text-sm text-slate-300">Writing maintainable, scalable, and efficient code</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}