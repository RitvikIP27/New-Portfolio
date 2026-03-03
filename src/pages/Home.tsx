import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ExternalLink, Github } from "lucide-react";
import { Grid3DBackground } from "../components/Grid3D";
import { HERO_CONTENT, SKILLS } from "../data/portfolio";
import { useState, useEffect } from "react";

export const Home = () => {
  /* ================= ROTATING TERMINAL TEXT ================= */

  const roles = [
    "DevOps & Cloud Engineer",
    "Infrastructure Specialist",
    "AWS Certified Architect",
    "Cloud Native Engineer",
    "Kubernetes Operator",
  ];

  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, 1200);
      return () => clearTimeout(pauseTimer);
    }

    const speed = isDeleting ? 40 : 70;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const next = currentRole.slice(0, displayText.length + 1);
        setDisplayText(next);

        if (next === currentRole) {
          setIsPaused(true);
        }
      } else {
        const next = currentRole.slice(0, displayText.length - 1);
        setDisplayText(next);

        if (next === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, isPaused]);

  const featuredSkills = SKILLS.slice(0, 6);

  /* ================= RETURN ================= */

  return (
    <div className="min-h-screen bg-bg-page relative overflow-hidden">
      <Grid3DBackground />

      {/* ================= HERO ================= */}
      <section className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 items-center gap-16">
          
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 text-center md:text-left"
          >
            <div className="font-mono text-2xl md:text-3xl font-bold tracking-wide">
              <span className="text-accent-500 mr-3">$</span>
              <span className="text-primary-500">whoami</span>
            </div>

            <div className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-primary-500 leading-tight">
              {displayText}
              <span className="terminal-cursor ml-2" />
            </div>

            <p className="text-lg md:text-xl text-neutral-300 max-w-xl leading-relaxed">
              {HERO_CONTENT}
            </p>
          </motion.div>

          {/* RIGHT */}
          <div className="flex justify-center md:justify-end mt-12 md:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-80 h-96 rounded-3xl 
              bg-bg-elevated/80 backdrop-blur-sm
              border border-primary-500/20
              overflow-hidden
              shadow-[0_0_60px_rgba(0,255,136,0.12)]"
            >
              <div className="absolute inset-0 pointer-events-none animate-glitch" />

              <img
                src="../src/assets/Ritvik.png"
                alt="Ritvik Kant"
                className="w-full h-full object-cover opacity-90"
              />

              <div className="absolute inset-0 bg-gradient-to-b 
                from-transparent via-primary-500/10 to-transparent
                animate-scan"
              />
            </motion.div>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-20 flex flex-wrap justify-center gap-8"
        >
          <Link
            to="/projects"
            className="px-10 py-3 border border-green-500 text-green-400 rounded-md font-mono 
            shadow-[0_0_20px_rgba(34,197,94,0.25)]
            hover:bg-green-500 hover:text-black transition-all"
          >
            $ view-projects
          </Link>

          <Link
            to="/about"
            className="px-10 py-3 border border-yellow-500 text-yellow-400 rounded-md font-mono
            shadow-[0_0_20px_rgba(234,179,8,0.25)]
            hover:bg-yellow-500 hover:text-black transition-all"
          >
            $ inspect-me
          </Link>

          <Link
            to="/skills"
            className="px-10 py-3 border border-cyan-500 text-cyan-400 rounded-md font-mono
            shadow-[0_0_20px_rgba(6,182,212,0.25)]
            hover:bg-cyan-500 hover:text-black transition-all"
          >
            $ inspect-skills
          </Link>
        </motion.div>
      </section>

      {/* ================= FEATURED SKILLS ================= */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-primary-500 mb-12">
            Featured Technologies
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredSkills.map((skill) => (
              <div
                key={skill.name}
                className="bg-bg-elevated border border-neutral-700 p-4 rounded-lg text-center 
                hover:border-primary-500/50 transition-all duration-300"
              >
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="w-8 h-8 mx-auto mb-3 opacity-80"
                />
                <div className="font-mono text-sm text-neutral-200">
                  {skill.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="py-24 bg-gradient-to-b from-transparent to-bg-elevated/30 text-center">
        <h2 className="font-mono text-3xl md:text-4xl font-bold text-primary-500 mb-6">
          Ready to Deploy Your Vision?
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
          <Link
            to="/contact"
            className="px-8 py-4 bg-primary-500 text-black font-semibold rounded-lg"
          >
            Start a Project
          </Link>

          <a
            href="https://github.com/neerajnakka"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border border-neutral-600 text-neutral-200 rounded-lg"
          >
            <Github className="inline mr-2" size={18} />
            View Code
          </a>
        </div>
      </section>
    </div>
  );
};