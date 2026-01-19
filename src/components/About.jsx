import { motion } from "framer-motion";

/* SNAP / JUMP-OUT ANIMATIONS */
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.02,
    },
  },
};

const slideLeft = {
  hidden: { x: -120, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 420,
      damping: 26,
    },
  },
};

const slideUp = {
  hidden: { y: 80, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 420,
      damping: 28,
    },
  },
};

const pop = {
  hidden: { scale: 0.85, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 520,
      damping: 22,
    },
  },
};

export default function About() {
  return (
    <section id ="about">
    <section className="bg-linear-to-r from-yellow-500 via-white to-yellow-300 py-24">
      <div className="max-w-7xl mx-auto px-12 md:px-20 grid md:grid-cols-2 gap-16 items-start">

        {/* LEFT: ABOUT TEXT */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p
            variants={slideLeft}
            className="text-sm uppercase tracking-widest text-slate-500 mb-4"
          >
            About
          </motion.p>

          <motion.h2
            variants={slideLeft}
            className="font-['Averia_Gruesa_Libre'] text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight"
          >
            ABOUT ME
          </motion.h2>

          <motion.p
            variants={slideUp}
            className="mt-6 text-lg text-slate-700 max-w-xl"
          >
            I am an ambitious Data Science fresher with a strong foundation in
            Mathematics and Data Science, currently expanding my skills in
            full-stack web development.
          </motion.p>

          <motion.p
            variants={slideUp}
            className="mt-4 text-slate-700 max-w-xl"
          >
            I analyze data, build machine learning and deep learning models, and
            create meaningful visualizations using Python, R, SQL, Power BI, and
            modern web technologies. With strong analytical and problem-solving
            skills and hands-on experience working with real data, I am seeking
            opportunities to apply my skills to real-world problems and
            contribute to impactful projects.
          </motion.p>
        </motion.div>

        {/* RIGHT: EDUCATION BADGES */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h3
            variants={slideLeft}
            className="text-5xl font-semibold text-slate-900 mb-6"
          >
            Education
          </motion.h3>

          <div className="flex flex-wrap gap-4">
            <motion.span
                variants={pop}
                whileHover={{
                    scale: 1.08,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="px-6 py-3 rounded-full bg-yellow-100 text-black text-sm font-semibold
                            ring-0 hover:ring-4 hover:ring-yellow-400 
                            shadow-[0_0_25px_rgba(250,204,21,9)]
                            cursor-pointer"
                           
            >

              MSc Data Science<br />
              <span className="font-normal">
                Bishop Heber College · 2024–2026 · CGPA 8.58
              </span>
            </motion.span>

            <motion.span
                variants={pop}
                whileHover={{
                    scale: 1.08,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="px-6 py-3 rounded-full bg-yellow-100 text-black text-sm font-semibold
                            ring-0 hover:ring-4 hover:ring-yellow-400 
                            shadow-[0_0_25px_rgba(250,204,21,9)]
                            cursor-pointer"
            >

              BSc Mathematics<br />
              <span className="font-normal">
                Kalaingar Karunanidhi Govt Arts College · 2021–2024 · CGPA 9.24
              </span>
            </motion.span>

            <motion.span
                variants={pop}
                whileHover={{
                    scale: 1.08,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="px-6 py-3  rounded-full bg-yellow-100 text-black text-sm font-semibold
                            ring-0 hover:ring-4 hover:ring-yellow-400 
                            shadow-[0_0_25px_rgba(250,204,21,9)]
                            cursor-pointer"
            >

              HSC<br />
              <span className="font-normal">
                Sacred Heart Girls Hr Sec School · 2020–2021 · 94%
              </span>
            </motion.span>

            <motion.span
                variants={pop}
                whileHover={{
                    scale: 1.08,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="px-6 py-3 rounded-full bg-yellow-100 text-black text-sm font-semibold
                            ring-0 hover:ring-4 hover:ring-yellow-400 
                            shadow-[0_0_25px_rgba(250,204,21,9)]
                            cursor-pointer"
            >

              SSLC<br />
              <span className="font-normal">
                Sacred Heart Girls Hr Sec School · 2018–2019 · 95%
              </span>
            </motion.span>
          </div>
        </motion.div>

      </div>
    </section>
    </section>
  );
}
