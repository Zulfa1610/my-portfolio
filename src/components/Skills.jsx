import { motion } from "framer-motion";

/* SNAP ANIMATION SYSTEM */
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const card = {
  hidden: { y: 60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 420,
      damping: 26,
    },
  },
};

const badge = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 500,
      damping: 22,
    },
  },
};

export default function Skills() {
  return (
    <section id ="skills">
    <section className="min-h-screen bg-linear-to-r from-yellow-500 via-white to-yellow-300 py-24">
      <div className="max-w-7xl mx-auto px-12 md:px-20">

        {/* HEADER */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-20 text-center"
        >
          <motion.p
            variants={card}
            className="text-sm uppercase tracking-widest text-slate-700 mb-3"
          >
            Technical Skills
          </motion.p>

          <motion.h2
            variants={card}
            className="font-['Averia_Gruesa_Libre'] text-4xl md:text-5xl font-extrabold text-slate-900"
          >
            MY TOOLKIT
          </motion.h2>

          <motion.p
            variants={card}
            className="mt-4 text-xl text-slate-700 max-w-3xl mx-auto"
          >
            A focused set of skills covering data science, machine learning,
            and modern full-stack development.
          </motion.p>
        </motion.div>

        {/* SKILLS GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid lg:grid-cols-2 gap-14"
        >
          {/* DATA SCIENCE */}
          <motion.div
            variants={card}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="p-10 rounded-3xl bg-white border-2 border-black
                      ring-4 ring-yellow-800
                      ring-offset-6 ring-offset-white
                      shadow-[0_0_40px_rgba(250,204,21,1)]
                      cursor-pointer"
          >

            <h3 className="text-2xl font-semibold text-slate-900 mb-6">
              Data Science
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Machine Learning",
                "python",
                "Deep Learning",
                "NLP",
                "Data Analysis",
                "Data Visualization",
                "Data Cleaning",
                "power BI",
                "Excel",
                "SQL"
              ].map((skill) => (
                <motion.span
                  key={skill}
                  variants={badge}
                  whileHover={{ scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="px-4 py-2 rounded-full bg-yellow-100 text-black text-sm font-medium
                             ring-0
                             hover:ring-4 hover:ring-yellow-400 
                             shadow-[0_0_25px_rgba(250,204,21,0.9)]
                             cursor-pointer"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* FULL STACK */}
          <motion.div
            variants={card}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="p-10 rounded-3xl bg-white border-2 border-black 
                      ring-4 ring-yellow-800
                      ring-offset-6 ring-offset-white
                      shadow-[0_0_40px_rgba(250,204,21,1)]
                      cursor-pointer" 
          >

            <h3 className="text-2xl font-semibold text-slate-900 mb-6">
              Full-Stack Development
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "HTML & CSS",
                "JavaScript",
                "React",
                "Node.js",
                "PostgreSQL",
                "Git & GitHub",
                "Web3",
                "DApps"
              ].map((skill) => (
                <motion.span
                  key={skill}
                  variants={badge}
                  whileHover={{ scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="px-4 py-2 rounded-full bg-yellow-100 text-black text-sm font-medium
                             ring-0 hover:ring-4 hover:ring-yellow-500 hover:ring-offset-2
                             shadow-[0_0_25px_rgba(250,204,21,0.9)]
                             cursor-pointer"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
    </section>
  );
}
