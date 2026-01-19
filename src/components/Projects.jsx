import { motion } from "framer-motion";
import { Brain, ShieldCheck, MapPin } from "lucide-react";

/* Container for section header */
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

/* LEFT → RIGHT jump */
const slideLeftToRight = {
  hidden: { x: -140, opacity: 0 },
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

/* RIGHT → LEFT jump */
const slideRightToLeft = {
  hidden: { x: 140, opacity: 0 },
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

export default function Projects() {
  return (
    <section id ="projects">
    <section className="min-h-screen bg-linear-to-r from-yellow-500 via-white to-yellow-300 py-28">
      <div className="max-w-6xl mx-auto px-8">

        {/* HEADER */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="text-center mb-20"
        >
          <motion.p
            variants={slideLeftToRight}
            className="text-sm uppercase tracking-widest text-slate-700 mb-3"
          >
            Projects
          </motion.p>

          <motion.h2
            variants={slideLeftToRight}
            className="font-['Averia_Gruesa_Libre'] text-4xl md:text-5xl font-extrabold text-slate-900"
          >
            Featured Work
          </motion.h2>

          <motion.p
            variants={slideLeftToRight}
            className="mt-4 text-slate-700 max-w-2xl mx-auto"
          >
            Selected projects showcasing applied AI, data science, and intelligent
            system design.
          </motion.p>
        </motion.div>

        {/* PROJECTS */}
        <div className="space-y-20">

          {/* PROJECT 1 — LEFT → RIGHT */}
          <motion.div
            variants={slideLeftToRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="bg-white rounded-3xl border-2 border-black p-10
                       ring-4 ring-yellow-400 ring-offset-8 ring-offset-white
                       shadow-[0_0_45px_rgba(250,204,21,0.9)]"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-yellow-300 border-2 border-black">
                <Brain className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-900">
                HandMouse AI
              </h3>
            </div>

            <p className="text-slate-700 max-w-3xl mb-6">
              A deep learning–powered system that enables touch-free mouse control
              using real-time hand gesture recognition through webcam input.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-6 text-sm text-slate-700">
              <div><strong>Problem:</strong> Limited accessibility with traditional input devices.</div>
              <div><strong>Solution:</strong> Gesture-based mouse control using computer vision.</div>
              <div><strong>Impact:</strong> Hands-free, intuitive interaction.</div>
            </div>

            <div className="flex flex-wrap gap-3">
              {["Python", "OpenCV", "Deep Learning", "Computer Vision"].map((tech, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-full text-sm font-semibold
                             bg-white border-2 border-black
                             ring-2 ring-yellow-400
                             shadow-[0_0_18px_rgba(250,204,21,0.8)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* PROJECT 2 — RIGHT → LEFT */}
          <motion.div
            variants={slideRightToLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="bg-white rounded-3xl border-2 border-black p-10
                       ring-4 ring-yellow-400 ring-offset-8 ring-offset-white
                       shadow-[0_0_45px_rgba(250,204,21,0.9)]"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-yellow-300 border-2 border-black">
                <ShieldCheck className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-900">
                MediGuard AI
              </h3>
            </div>

            <p className="text-slate-700 max-w-3xl mb-6">
              An intelligent prescription digitization system that extracts
              handwritten medicine details, sets dosage reminders, and detects
              dangerous drug interactions.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-6 text-sm text-slate-700">
              <div><strong>Problem:</strong> Error-prone handwritten prescriptions.</div>
              <div><strong>Solution:</strong> OCR & NLP-based analysis.</div>
              <div><strong>Impact:</strong> Improved medication safety.</div>
            </div>

            <div className="flex flex-wrap gap-3">
              {["Python", "OCR", "NLP", "Machine Learning", "Healthcare AI"].map((tech, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-full text-sm font-semibold
                             bg-white border-2 border-black
                             ring-2 ring-yellow-400
                             shadow-[0_0_18px_rgba(250,204,21,0.8)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* PROJECT 3 — LEFT → RIGHT */}
          <motion.div
            variants={slideLeftToRight}
            initial="hidden"
            whileInView="visible"

         
            className="bg-white rounded-3xl border-2 border-black p-10
                       ring-4 ring-yellow-400 ring-offset-8 ring-offset-white
                       shadow-[0_0_45px_rgba(250,204,21,0.9)]"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-yellow-300 border-2 border-black">
                <MapPin className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-900">
                FoodLinkAI
              </h3>
            </div>

            <p className="text-slate-700 max-w-3xl mb-6">
              An AI-powered platform that reduces food waste by coordinating
              donors, volunteers, and NGOs through intelligent matching and live
              route tracking.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-6 text-sm text-slate-700">
              <div><strong>Problem:</strong> Inefficient food redistribution.</div>
              <div><strong>Solution:</strong> Location-based AI matching.</div>
              <div><strong>Impact:</strong> Reduced food waste.</div>
            </div>

            <div className="flex flex-wrap gap-3">
              {["AI Matching", "Location Intelligence", "Maps API", "Full-Stack Web"].map((tech, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-full text-sm font-semibold
                             bg-white border-2 border-black
                             ring-2 ring-yellow-400
                             shadow-[0_0_18px_rgba(250,204,21,0.8)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
    </section>
  );
}
