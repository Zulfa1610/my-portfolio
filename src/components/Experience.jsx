import { motion } from "framer-motion";
import { Briefcase, AlertCircle, Zap, CheckCircle } from "lucide-react";

/* FAST, SNAPPY ANIMATIONS */
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

const slideUp = {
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

export default function Experience() {
  return (
    <section id = "experience">
    <section className="min-h-screen bg-linear-to-r from-yellow-500 via-white to-yellow-300 py-28">
      <div className="max-w-6xl mx-auto px-8">

        {/* HEADER */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.p
            variants={slideUp}
            className="text-sm uppercase tracking-widest text-slate-700 mb-3"
          >
            Experience
          </motion.p>

          <motion.h2
            variants={slideUp}
            className="font-['Averia_Gruesa_Libre'] text-4xl md:text-5xl font-extrabold text-slate-900"
          >
            Professional Journey
          </motion.h2>

          <motion.p
            variants={slideUp}
            className="mt-4 text-slate-700 max-w-2xl mx-auto"
          >
            Applying data-driven thinking to solve real-world problems through
            analytics, visualization, and intelligent systems.
          </motion.p>
        </motion.div>

        {/* EXPERIENCE CARD */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true,amount:0.3 }}
          className="bg-white rounded-3xl border-2 border-black p-10
                     ring-4 ring-yellow-400 ring-offset-8 ring-offset-white
                     shadow-[0_0_50px_rgba(250,204,21,0.9)]"
        >
          {/* CARD HEADER */}
          <motion.div
            variants={slideUp}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-12"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-yellow-300 border-2 border-black">
                <Briefcase className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-slate-900">
                  Data Analytics Intern
                </h3>
                <p className="text-slate-600">
                  CodTech IT Solutions
                </p>
              </div>
            </div>

            <span className="px-5 py-2 rounded-full text-sm font-semibold
                             bg-yellow-300 border-2 border-black w-fit">
               Internship
            </span>
          </motion.div>

          {/* PROBLEM → ACTION → OUTCOME */}
          <motion.div
            variants={container}
            className="grid md:grid-cols-3 gap-8 mb-12"
          >
            {/* PROBLEM */}
            <motion.div variants={slideUp} className="space-y-3">
              <AlertCircle className="w-7 h-7 text-yellow-500" />
              <h4 className="font-semibold text-slate-900 text-4xl">Problem</h4>
              <p className="text-slate-700 text-lg">
                Business data lacked clarity and meaningful visualization,
                making it difficult to extract actionable insights.
              </p>
            </motion.div>

            {/* ACTION */}
            <motion.div variants={slideUp} className="space-y-3">
              <Zap className="w-7 h-7 text-yellow-500" />
              <h4 className="font-semibold text-slate-900 text-4xl">Action</h4>
              <p className="text-slate-700 text-lg">
                Designed interactive Power BI dashboards with KPI tracking,
                data cleaning, and structured analytics workflows.
              </p>
            </motion.div>

            {/* OUTCOME */}
            <motion.div variants={slideUp} className="space-y-3">
              <CheckCircle className="w-7 h-7 text-yellow-500" />
              <h4 className="font-semibold text-slate-900 text-4xl">Outcome</h4>
              <p className="text-slate-700 text-lg">
                Delivered data-driven insights that improved decision-making
                efficiency and visibility into key business metrics.
              </p>
            </motion.div>
          </motion.div>

          {/* BADGES */}
          <motion.div
            variants={container}
            className="flex flex-wrap gap-3"
          >
            {[
              "Power BI Dashboards",
              "KPI Visualization",
              "Data Analysis",
              "Business Intelligence",
              "Real-time Reporting",
            ].map((skill, i) => (
              <motion.span
                key={i}
                variants={slideUp}
                className="px-4 py-2 rounded-full text-sm font-semibold
                           bg-white border-2 border-black
                           ring-2 ring-yellow-400
                           shadow-[0_0_20px_rgba(250,204,21,0.8)]"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
    </section>
  );
}
