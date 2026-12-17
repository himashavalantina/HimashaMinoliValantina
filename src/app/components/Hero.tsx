import { Github, Linkedin, Mail, Download } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";
import profileImage from "../../assets/9e1e53fcd359b64c302256e1c1e038bc4c7cbd44.png";
import cvFile from "../../assets/Valantina M M H M.pdf";


export function Hero() {
  return (
    <section className="relative text-white py-24 md:py-32 px-6 overflow-hidden">
      {/* Local Hero Accent Orbs */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-16 left-10 w-80 h-80 bg-blue-500/40 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-16 right-10 w-80 h-80 bg-orange-500/40 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-orange-500/30 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="glass-panel rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex justify-center md:justify-end order-1 md:order-2"
            >
              <div className="relative group p-2.5 rounded-full glass-panel">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-orange-500 to-orange-500 rounded-full blur-2xl opacity-45 group-hover:opacity-70 transition-opacity duration-500"></div>
                <img
                  src={profileImage}
                  alt="Himasha Valantina"
                  className="relative w-72 h-72 md:w-96 md:h-96 rounded-full object-cover border-2 border-white/25 shadow-2xl transform group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-2 md:order-1 text-center md:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <span className="glass-badge inline-block px-4 py-1.5 rounded-full text-orange-200 mb-5 text-sm tracking-wider uppercase">
                  Welcome to my portfolio
                </span>
                <h1 className="text-5xl md:text-7xl mb-4 bg-gradient-to-r from-white via-blue-100 to-orange-200 bg-clip-text text-transparent font-bold leading-tight">
                  Himasha Valantina
                </h1>
                <div className="flex items-center gap-3 justify-center md:justify-start mb-6">
                  <div className="h-1 w-12 bg-gradient-to-r from-blue-400 to-orange-400 rounded-full"></div>
                  <p className="text-xl md:text-2xl text-blue-200">
                    Computer Science Student
                  </p>
                </div>
                <p className="text-lg text-slate-200/90 mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
                  Undergraduate at <span className="text-blue-300 font-semibold">SLIIT</span> | Passionate about
                  <span className="text-orange-300 font-semibold"> AI/ML Engineering</span>,
                  <span className="text-orange-300 font-semibold"> FullStack Software Development</span> &
                  <span className="text-blue-300 font-semibold"> Innovation</span>
                </p>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex gap-4 justify-center md:justify-start mb-8"
              >
                <a
                  href="https://github.com/himashavalantina"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Button variant="outline" size="icon" className="glass-subcard text-white hover:bg-white/20 hover:border-orange-400/60 transition-all duration-300 hover:scale-110">
                    <Github className="h-5 w-5 group-hover:text-orange-300 transition-colors" />
                  </Button>
                </a>
                <a
                  href="https://linkedin.com/in/himasha-valantina-798a9833b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Button variant="outline" size="icon" className="glass-subcard text-white hover:bg-white/20 hover:border-orange-400/60 transition-all duration-300 hover:scale-110">
                    <Linkedin className="h-5 w-5 group-hover:text-orange-300 transition-colors" />
                  </Button>
                </a>
                <a
                  href="mailto:himashavalantina55@gmail.com"
                  className="group"
                >
                  <Button variant="outline" size="icon" className="glass-subcard text-white hover:bg-white/20 hover:border-orange-400/60 transition-all duration-300 hover:scale-110">
                    <Mail className="h-5 w-5 group-hover:text-orange-300 transition-colors" />
                  </Button>
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <a href={cvFile} download="Valantina M M H M.pdf">
                  <Button className="bg-gradient-to-r from-blue-600/90 via-blue-500/90 to-orange-500/90 hover:from-blue-500 hover:via-blue-400 hover:to-orange-400 text-white px-8 py-6 text-lg border border-white/25 backdrop-blur-md shadow-[0_8px_30px_rgba(59,130,246,0.35),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-300 hover:scale-105">
                    <Download className="mr-2 h-5 w-5" />
                    Download Resume
                  </Button>
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </motion.div>
      </motion.div>
    </section>
  );
}