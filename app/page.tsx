"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Calendar, Gamepad2, Star, Shield, Play } from "lucide-react";

export default function DawnwalkerPage() {
  const [mounted, setMounted] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);

    // Trigger winner burst animation on load
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const galleryImages = [
    "/dawnwalker_gameplay_1_1780313852802.png",
    "/dawnwalker_gameplay_2_1780314032097.png",
    "/dawnwalker_gameplay_3_1780314164708.png",
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-black text-slate-200 selection:bg-red-900 selection:text-white font-sans overflow-x-hidden">
      {/* Background Ambient Glow */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-red-900/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-orange-900/10 rounded-full blur-[150px]" />
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-950/50 border border-red-900/50 text-red-400 mb-6 font-medium text-sm tracking-wide"
          >
            <Star className="w-4 h-4 fill-red-400" />
            RPG le plus attendu
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 bg-gradient-to-br from-white via-slate-300 to-slate-500 text-transparent bg-clip-text drop-shadow-sm">
            THE BLOOD OF <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-red-600 via-red-500 to-orange-600 text-transparent bg-clip-text">DAWNWALLER</span>
          </h1>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="mb-8 px-6 py-4 border border-red-900/50 bg-red-950/30 rounded-2xl backdrop-blur-sm shadow-[0_0_20px_rgba(220,38,38,0.15)] flex flex-col items-center"
          >
            <p className="text-xs md:text-sm text-slate-400 uppercase tracking-[0.2em] font-semibold mb-1">
              A Special Gift For
            </p>
            <p className="text-xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-500 drop-shadow-md mb-2 text-center">
              ASSIMPAH ROZALES, aka Comrade Roza
            </p>
            <div className="w-3/4 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent my-3" />
            <p className="text-xl md:text-2xl font-bold text-white mb-1 text-center">
              joyeux anniversaire ROZALES 🎉
            </p>
            <p className="text-sm md:text-base text-slate-300 text-center font-medium italic">
            Toute la team a pensé à toi et espère que ce jeu te fera plaisir.
            </p>
          </motion.div>
          <p className="max-w-2xl text-lg md:text-xl text-slate-400 font-light">
            Un voyage épique de dark fantasy où chaque choix imprègne le tissu du monde.
            Embrassez les ténèbres ou forgez une nouvelle aube.
          </p>
        </motion.div>

        {/* Coming Soon Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="w-full max-w-4xl mx-auto mb-16 p-[1px] rounded-2xl bg-gradient-to-r from-transparent via-red-800/50 to-transparent"
        >
          <div className="bg-black/60 backdrop-blur-md rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-white/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-red-950/50 flex items-center justify-center border border-red-900/50 flex-shrink-0">
                <Calendar className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Sortie Prévue le 3 Septembre 2026</h3>
                <p className="text-slate-400 text-sm">Le jeu est déjà commandé pour toi ! Il arrivera le jour de sa sortie.</p>
              </div>
            </div>
            <button className="px-8 py-4 bg-red-600 text-white font-bold rounded-full flex items-center justify-center gap-2 group w-full sm:w-auto flex-shrink-0 cursor-default shadow-[0_0_15px_rgba(220,38,38,0.5)]">
              <Gamepad2 className="w-5 h-5" />
              Commande Confirmée
            </button>
          </div>
        </motion.div>

        {/* Media Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-24">
          {/* Main Cover Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="lg:col-span-8 relative group cursor-pointer rounded-3xl overflow-hidden aspect-[4/3] md:aspect-video"
            onClick={() => setSelectedImage("/dawnwalker_cover_1780313268181.png")}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
            <Image
              src="/dawnwalker_cover_1780313268181.png"
              alt="The Blood of Dawnwalker Cover"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-20 h-20 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
            </div>
            <div className="absolute bottom-6 left-6 right-6 z-20">
              <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full uppercase tracking-wider mb-3 inline-block">Bande-Annonce Officielle</span>
              <h2 className="text-2xl font-bold text-white drop-shadow-lg">Éveillez l'Ancienne Lignée</h2>
            </div>
          </motion.div>

          {/* Gallery Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-6"
          >
            {galleryImages.map((src, idx) => (
              <div
                key={idx}
                className="relative aspect-video lg:aspect-auto lg:h-full rounded-2xl overflow-hidden cursor-pointer group border border-white/5"
                onClick={() => setSelectedImage(src)}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10 duration-300" />
                <Image
                  src={src}
                  alt={`Capture d'écran du gameplay ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Detailed Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-4 mb-8">
            <Shield className="w-8 h-8 text-red-500" />
            <h2 className="text-3xl font-bold text-white">À Propos du Jeu</h2>
          </div>

          <div className="space-y-6 text-slate-300 text-lg leading-relaxed font-light">
            <p>
              Dans <strong className="text-white font-medium">The Blood of Dawnwalker</strong>, vous êtes plongé dans un monde mourant, affamé de soleil, où les restes de l'humanité s'accrochent aux ruines d'une ère oubliée. En tant que dernier des Dawnwalkers — une ancienne lignée maudite de capacités vampiriques mais bénie par le pouvoir de manier la magie de l'aube — vous devez naviguer dans un paysage traître rempli d'horreurs gothiques et d'intrigues politiques.
            </p>
            <p>
              Maîtrisez un système de combat viscéral et rapide qui mélange des frappes de mêlée brutales avec une magie du sang dévastatrice. Traversez des environnements vastes et interconnectés, des flèches en ruine de la Cathédrale des Épines aux rues noyées de brouillard d'Oakhaven.
            </p>
            <p>
              Chaque décision façonne votre destin et le sort du monde. Succomberez-vous à la soif insatiable de votre malédiction pour obtenir un pouvoir sans précédent, ou marcherez-vous sur le fil du rasoir pour protéger ceux qui vous craignent ? Le choix vous appartient, mais n'oubliez pas : <em className="text-red-400 not-italic font-medium">le sang exige toujours un prix.</em>
            </p>
          </div>
        </motion.div>
      </main>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative w-full max-w-6xl aspect-video rounded-2xl overflow-hidden border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="Vue agrandie"
                fill
                className="object-contain bg-black"
                quality={100}
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors border border-white/20 z-50"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
