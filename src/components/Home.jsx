import { Download, Send } from "lucide-react";
import { motion } from "framer-motion";
import profileImg from "../assets/hero.jpg";

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-start md:justify-center
                 bg-gradient-to-b from-slate-900 to-slate-800 text-white
                 px-6 md:px-20 pt-[100px] md:pt-[120px] pb-20 md:pb-32"
    >
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-12 px-2">

        {/* === Kiri: Teks === */}
        <motion.div
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-2xl sm:text-3xl md:text-3xl font-bold mb-4 leading-snug">
            Hi, <span className="text-cyan-400">Joko Handoyo Iman Putro</span>
          </h1>
          <p className="text-sm sm:text-base md:text-sm text-gray-300">
            Saya seorang Software Developer yang juga memiliki keahlian dalam UI/UX Design 
            dan Product Design. Saya berfokus pada pengembangan aplikasi web modern, responsif, 
            dan berorientasi pada pengalaman pengguna yang optimal.
          </p>

          {/* === Tombol Aksi === */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <a
              href="/CV_JokoHandoyo_SoftwareDeveloper.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 
                         text-white rounded-full font-medium hover:scale-105 transition-transform"
            >
              <Download size={20} /> Download CV
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 border border-cyan-400 text-cyan-400 
                         rounded-full font-medium hover:bg-cyan-400 hover:text-slate-900 transition-all"
            >
              <Send size={20} /> Hire Me
            </a>
          </div>
        </motion.div>

        {/* === Kanan: Foto Profil === */}
        <motion.div
          className="flex-1 flex justify-center md:justify-end mt-8 md:mt-0 md:pr-10 lg:pr-20"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        >
          {/* Animasi Floating */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="relative rounded-full p-[3px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 
             transform md:translate-x-15"
          >
            {/* Efek Glow di Belakang */}
            <div className="absolute -inset-4 bg-cyan-400/20 blur-3xl rounded-full"></div>

            {/* Foto Profil */}
            <img
              src={profileImg}
              className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 
                         rounded-full object-cover border-4 border-slate-900 
                         shadow-[0_0_30px_rgba(0,255,255,0.2)]"
              alt="Foto Joko Handoyo Iman Putra"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Home;
