// src/components/About.jsx
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center bg-gradient-to-b from-slate-800 to-slate-900 text-white px-8 md:px-16 lg:px-24 py-20 relative overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center space-y-8"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-indigo-400">
          Tentang Saya
        </h2>

        <p className="text-gray-300 leading-relaxed text-base md:text-lg">
          Halo! Saya Joko Handoyo Iman Putro adalah seorang{" "}
          <span className="text-indigo-400 font-semibold"> Software Developer dengan kemampuan Full Stack</span>{" "}
          yang berfokus pada pengembangan aplikasi web modern, interaktif, dan responsif.
          Saya berpengalaman menggunakan framework seperti{" "}
          <span className="text-indigo-400 font-semibold">Laravel</span> dan{" "}
          <span className="text-indigo-400 font-semibold">React</span>{" "}
          untuk membangun solusi digital yang efisien, skalabel, dan berorientasi pada pengguna.
        </p>

        <p className="text-gray-300 leading-relaxed text-base md:text-lg">
          Selain itu, saya juga seorang{" "}
          <span className="text-indigo-400 font-semibold">UI/UX dan Product Designer</span>{" "}
          yang menggunakan{" "}
          <span className="text-indigo-400 font-semibold">Figma</span> dan{" "}
          <span className="text-indigo-400 font-semibold">Canva</span>{" "}
          untuk menciptakan desain antarmuka yang estetis, fungsional, dan mendukung pengalaman pengguna yang optimal.
        </p>

        <p className="text-gray-300 leading-relaxed text-base md:text-lg">
          Sebagai{" "}
          <span className="text-indigo-400 font-semibold">fresh graduate</span>, saya antusias untuk terus mempelajari
          teknologi baru dan mengembangkan proyek nyata yang menggabungkan keahlian teknis serta desain untuk menciptakan
          produk digital yang berdampak.
        </p>

        <motion.a
          href="#projects"
          whileHover={{ scale: 1.05 }}
          className="inline-block bg-indigo-500 hover:bg-indigo-600 text-white font-medium py-3 px-6 rounded-full transition duration-300"
        >
          Lihat Proyek Saya
        </motion.a>
      </motion.div>

      {/* === Statistik Responsif === */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="
          flex flex-col md:flex-row items-center justify-center
          gap-6 md:gap-16
          bg-slate-700/30 backdrop-blur-sm
          px-6 py-4 rounded-2xl border border-slate-600
          mt-12 md:mt-0
          md:absolute md:bottom-10 md:right-10
        "
      >
        <div className="text-center">
          <h3 className="text-4xl font-bold text-indigo-400">10+</h3>
          <p className="text-gray-300 text-sm md:text-base">Proyek Selesai</p>
        </div>
        <div className="text-center">
          <h3 className="text-4xl font-bold text-indigo-400">5+</h3>
          <p className="text-gray-300 text-sm md:text-base">Sertifikat & Pelatihan</p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
