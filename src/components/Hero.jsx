import { motion } from "framer-motion";

/* Animation Variants (MATCHES YOUR EXAMPLES) */
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.3,
    },
  },
};

const itemUp = {
  hidden: { y: 80, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const itemLeft = {
  hidden: { x: -120, opacity: 0, scale: 0.9 },
  visible: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.85, ease: "easeOut" },
  },
};

export default function Hero() {
  return (
    <section id="home">
        <section className="min-h-screen bg-linear-to-r from-yellow-500 via-white to-yellow-300">
        

        {/* FULL HEIGHT CONTENT */}
        <div className="min-h-screen w-full px-12 md:px-20 grid md:grid-cols-2 gap-10 items-center">

            {/* LEFT CONTENT */}
            <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            
            >
            {/* ROLE BADGES */}
            <motion.div variants={itemUp} className="flex flex-wrap gap-3 mb-6">
                <span className="px-5 py-1.5 rounded-full bg-yellow-300 text-black text-sm font-semibold border-2 border-black">
                Data Science Enthusiast
                </span>
                <span className="px-5 py-1.5 rounded-full bg-white text-black text-sm font-semibold border-2 border-black">
                Full Stack Web Developer
                </span>
            </motion.div>

            {/* TITLE */}
            <motion.h1
                variants={itemLeft}
                className="font-['Averia_Gruesa_Libre'] text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight"
            >
                HI I&apos;M ZULFA <br />
                <span className="relative inline-block">
                FATHIMA
                <span className="absolute left-0 -bottom-2 w-full h-2 bg-black"></span>
                </span>
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
                variants={itemUp}
                className="mt-6 text-lg text-slate-800 max-w-xl"
            >
                Transforming data into intelligent insights using Machine Learning,
                Deep Learning, and Data Visualization while building clean, scalable
                web applications.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
                variants={itemUp}
                className="mt-8 flex gap-4"
            >
                <motion.button
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-xl bg-black text-white"
                >
                View Portfolio
                </motion.button>

                <motion.button
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-xl border-2 border-black bg-transparent"
                >
                Contact Me
                </motion.button>
            </motion.div>
            </motion.div>

            {/* RIGHT IMAGE */}
            <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
                opacity: 1,
                scale: 1,
                y: [0, -25, 0],
            }}
            transition={{
                opacity: { duration: 0.6 },
                scale: { duration: 0.6 },
                y: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                },
            }}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative flex justify-center"
            >
            {/* ROTATING ACCENT (STRONG, VISIBLE) */}
            <motion.div
                className="absolute w-96 h-96 border-[6px] border-yellow-400"
                animate={{ rotate: 360 }}
                transition={{
                duration: 14,
                repeat: Infinity,
                ease: "linear",
                }}
            />

            {/* IMAGE FRAME */}
            <motion.div
                whileHover={{ scale: 1.1, rotate: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="relative w-72 h-96 bg-white border-4 border-black overflow-hidden"
            >
                <img
                src="/profile.jpg"
                alt="Z. Zulfa Fathima"
                className="w-full h-full object-cover"
                />
            </motion.div>
            </motion.div>

        </div>
        </section>
    </section>
  );
}
