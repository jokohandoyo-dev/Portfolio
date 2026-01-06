// src/components/Projects.jsx
import { motion } from "framer-motion";
import { Github, Image as ImageIcon, X, Figma } from "lucide-react";
import { useState } from "react";

// === Import Gambar ===
import img1 from "../assets/aka1.png";
import img2 from "../assets/aka2.png";
import img3 from "../assets/aka3.png";
import img4 from "../assets/aka4.png";
import img5 from "../assets/aka5.png";
import img6 from "../assets/aka6.png";

// === Gambar untuk proyek UMKM ===
import umkm1 from "../assets/1Banner.png";
import umkm2 from "../assets/2Banner.png";
import umkm3 from "../assets/3Banner.png";

const Projects = () => {
  const [selectedImages, setSelectedImages] = useState(null);

  const projects = [
    {
      title: "Sistem Prediksi Raport Siswa (KNN)",
      description:
        "Aplikasi web yang memprediksi nilai raport siswa menggunakan algoritma K-Nearest Neighbor (KNN). Dilengkapi fitur input data, training dataset, dan hasil prediksi.",
      tech: ["Laravel", "MySQL", "KNN Algorithm"],
      images: [img1, img2, img3, img4, img5, img6],
      github: "https://github.com/jokohandoyo-dev/AkademikApp-Laravel",
    },
    {
      title: "Desain Figma Mobile Online Learning App",
      description:
        "Desain aplikasi mobile untuk platform pembelajaran online. Menyediakan tampilan antarmuka modern dan ramah pengguna dengan fokus pada navigasi yang intuitif, daftar kursus, dan profil pengguna.",
      tech: ["Figma", "UI/UX Design"],
      figma:
        "https://www.figma.com/design/i76C1BCQMG6Gol3QviN9tB/ProjectRuangKarya?node-id=3-174&p=f&t=Hu659fwCG5k8Ci3O-0",
    },
    {
      title: "Desain untuk UMKM",
      description:
        "Kumpulan desain kreatif untuk pelaku UMKM, meliputi pembuatan logo, pamflet, dan banner promosi. Desain dibuat menggunakan Canva dengan fokus pada visual yang menarik dan profesional.",
      tech: ["Canva", "Desain Grafis", "Branding"],
      images: [umkm1, umkm2, umkm3],
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-gradient-to-b from-slate-800 to-slate-900 text-white px-8 md:px-16 lg:px-24 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto text-center space-y-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-indigo-400">
          Proyek Saya
        </h2>

        <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
          Beberapa proyek yang telah saya kerjakan sebagai pengembang dan
          desainer web, mencakup pengelolaan data, prediksi berbasis algoritma,
          serta desain antarmuka modern dan interaktif.
        </p>

        {/* === Project Cards === */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6 text-left shadow-lg hover:shadow-cyan-500/10 transition-all"
            >
              <h3 className="text-xl font-semibold text-indigo-300 mb-2">
                {project.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-slate-700/50 text-cyan-300 text-xs font-medium px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Carousel hanya jika ada gambar */}
              {project.images && (
                <Carousel
                  images={project.images}
                  onOpenModal={() => setSelectedImages(project.images)}
                />
              )}

              {/* Tombol GitHub atau Figma */}
              <div className="flex gap-4 mt-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
                  >
                    <Github size={16} /> Code
                  </a>
                )}

                {project.figma && (
                  <a
                    href={project.figma}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
                  >
                    <Figma size={16} /> Figma
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Modal Gambar */}
      {selectedImages && (
        <ImageModal
          images={selectedImages}
          onClose={() => setSelectedImages(null)}
        />
      )}
    </section>
  );
};

// ===== Carousel kecil di kartu =====
const Carousel = ({ images, onOpenModal }) => {
  const [current, setCurrent] = useState(0);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="relative w-full h-40 overflow-hidden rounded-xl mb-2">
      <motion.img
        key={current}
        src={images[current]}
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -80 }}
        transition={{ duration: 0.4 }}
        className="absolute w-full h-full object-cover rounded-xl border border-slate-700"
      />

      {/* Tombol navigasi kiri/kanan */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-3 -translate-y-1/2 bg-slate-700/60 p-1.5 rounded-full hover:bg-slate-600 transition"
      >
        ‹
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-3 -translate-y-1/2 bg-slate-700/60 p-1.5 rounded-full hover:bg-slate-600 transition"
      >
        ›
      </button>

      {/* Tombol “Lihat Gambar” */}
      <div className="absolute bottom-2 left-0 right-0 flex justify-center">
        <button
          onClick={onOpenModal}
          className="flex items-center gap-2 text-xs bg-slate-900/70 px-3 py-1 rounded-full text-gray-300 hover:text-white hover:bg-slate-700/70 transition"
        >
          <ImageIcon size={14} /> Lihat Gambar
        </button>
      </div>
    </div>
  );
};

// ===== Modal Gambar =====
const ImageModal = ({ images, onClose }) => {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((prev) => (prev + 1) % images.length);
  const prev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="fixed inset-0 bg-black/80 flex flex-col items-center justify-center z-50">
      <button
        onClick={onClose}
        className="absolute top-5 right-5 text-gray-300 hover:text-white"
      >
        <X size={28} />
      </button>

      <motion.img
        key={index}
        src={images[index]}
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -80 }}
        transition={{ duration: 0.4 }}
        className="max-w-4xl w-[90%] max-h-[80vh] object-contain rounded-xl border border-slate-700"
      />

      <div className="flex justify-between w-full max-w-4xl px-8 mt-4">
        <button
          onClick={prev}
          className="bg-slate-700/60 px-4 py-2 rounded-full hover:bg-slate-600"
        >
          ‹ Sebelumnya
        </button>
        <button
          onClick={next}
          className="bg-slate-700/60 px-4 py-2 rounded-full hover:bg-slate-600"
        >
          Selanjutnya ›
        </button>
      </div>
    </div>
  );
};

export default Projects;
