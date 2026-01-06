import { motion } from "framer-motion";
import { Linkedin, Github, Instagram, Send } from "lucide-react";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔒 Validasi sederhana
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Harap isi semua field ❗");
      return;
    }

    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        toast.success("Pesan berhasil dikirim! Terima kasih 🙌");
        setFormData({ name: "", email: "", message: "" });
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        toast.error("Gagal mengirim pesan. Silakan coba lagi.");
        setLoading(false);
      });
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-900 to-slate-800 text-white px-8 md:px-16 lg:px-24 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl w-full text-center space-y-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-indigo-400">
          Hubungi Saya
        </h2>

        <p className="text-gray-300 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
          Saya terbuka untuk peluang kerja, proyek freelance, maupun kolaborasi.
          Silakan kirim pesan melalui form di bawah ini atau hubungi saya lewat
          sosial media.
        </p>

        {/* === Form Kontak === */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-slate-800/60 border border-slate-700 rounded-2xl p-8 space-y-6 shadow-lg text-left"
        >
          <div>
            <label className="block text-gray-300 mb-2 text-sm font-medium">
              Nama Lengkap
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Masukkan nama lengkap Anda"
              className="w-full bg-slate-900/60 border border-slate-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2 text-sm font-medium">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Masukkan email Anda"
              className="w-full bg-slate-900/60 border border-slate-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2 text-sm font-medium">
              Pesan
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              placeholder="Tulis pesan Anda di sini..."
              className="w-full bg-slate-900/60 border border-slate-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
          </div>

          <motion.button
            whileHover={!loading ? { scale: 1.05 } : {}}
            whileTap={!loading ? { scale: 0.95 } : {}}
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full bg-indigo-500 hover:bg-indigo-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition"
          >
            <Send size={20} />
            {loading ? "Mengirim..." : "Kirim Pesan"}
          </motion.button>
        </motion.form>

        {/* === Sosial Media === */}
        <div className="flex justify-center gap-6 pt-8">
          <motion.a
            whileHover={{ scale: 1.1 }}
            href="https://github.com/jokohandoyo-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            <Github size={26} />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.1 }}
            href="https://www.linkedin.com/in/joko-handoyo-1b582838a"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            <Linkedin size={26} />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.1 }}
            href="https://www.instagram.com/kokohansputra/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            <Instagram size={26} />
          </motion.a>
        </div>

        {/* === Footer === */}
        <div className="pt-12 text-gray-500 text-sm">
          © {new Date().getFullYear()} Joko Handoyo Iman Putro | Built with React &
          Tailwind CSS
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
