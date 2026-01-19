import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Mail, Linkedin, Github, Send } from "lucide-react";

/* ANIMATIONS */
const slideLeft = {
  hidden: { x: -120, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 420, damping: 26 },
  },
};

const slideRight = {
  hidden: { x: 120, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 420, damping: 26 },
  },
};

export default function Contact() {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setStatus("Message sent successfully ✔");
        setFormData({
          from_name: "",
          from_email: "",
          subject: "",
          message: "",
        });
      })
      .catch(() => {
        setStatus("Failed to send message. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center
      bg-linear-to-r from-yellow-500 via-white to-yellow-300"
    >
      <div className="max-w-350 mx-auto px-10 w-full grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT SIDE */}
        <motion.div
          variants={slideLeft}
          initial="hidden"
          animate="visible"
          
        >
          <h2 className="font-['Averia_Gruesa_Libre'] text-6xl font-extrabold text-slate-900">
            Contact <span className="bg-black text-yellow-500 px-3">me</span>
          </h2>

          <p className="mt-6 text-lg text-slate-800 max-w-lg">
            Let’s build intelligent, scalable digital solutions together.
            I’m always open to discussing new projects and opportunities.
          </p>

          <div className="mt-10 bg-white border-2 border-black rounded-2xl px-6 py-4 shadow-xl space-y-4 inline-block">
            <p className="flex items-center gap-4">
            <a
                href="mailto:zulfadatascience16@gmail.com"
                className="flex items-center gap-4 text-slate-900 font-medium hover:underline"
            >
              <Mail className="text-yellow-500 " />
              zulfadatascience16@gmail.com
            </a>
            </p>

            <a
              href="https://www.linkedin.com/in/zulfa-fathima-6a7597353"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 text-slate-900 font-medium hover:underline"
            >
              <Linkedin className="text-blue-600" />
              linkedin.com/in/zulfa-fathima-6a7597353
            </a>

            <a
              href="https://github.com/Zulfa1610"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 text-slate-900 font-medium hover:underline"
            >
              <Github />
              github.com/Zulfa1610
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE — FORM */}
        <motion.form
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          onSubmit={sendEmail}
          className="bg-white border-2 border-black rounded-[28px] shadow-2xl p-10"
        >
          <div className="grid md:grid-cols-2 gap-5">
            <input
              placeholder="Name"
              value={formData.from_name}
              onChange={(e) =>
                setFormData({ ...formData, from_name: e.target.value })
              }
              className="input-style"
              required
            />

            <input
              placeholder="Email"
              value={formData.from_email}
              onChange={(e) =>
                setFormData({ ...formData, from_email: e.target.value })
              }
              className="input-style"
              required
            />
          </div>

          <input
            placeholder="Subject"
            value={formData.subject}
            onChange={(e) =>
              setFormData({ ...formData, subject: e.target.value })
            }
            className="input-style mt-5"
          />

          <textarea
            rows="5"
            placeholder="Please write your message..."
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            className="input-style mt-5 resize-none"
            required
          />

          <button
            disabled={loading}
            className={`mt-6 inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold transition
              ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-black text-white hover:scale-105"
              }
            `}
          >
            <Send size={18} />
            {loading ? "Sending..." : "Send message"}
          </button>

          {status && (
            <p
              className={`mt-4 text-sm font-medium ${
                status.includes("success")
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {status}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
