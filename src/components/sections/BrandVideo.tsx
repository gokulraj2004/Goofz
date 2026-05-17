"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function BrandVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const handlePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
      setHasStarted(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(!isMuted);
  };

  return (
    <section className="w-full py-16 md:py-24 px-6 md:px-12 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="max-w-7xl mx-auto"
      >
        {/* Section Heading */}
        <motion.div
          className="flex items-end justify-between mb-8 md:mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div>
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-black/40 font-light mb-3">
              The Film
            </p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-thin tracking-tight text-black">
              The Making of Goofz
            </h2>
          </div>
        </motion.div>

        {/* Cinematic Video Container with Letterbox */}
        <div className="relative w-full overflow-hidden rounded-2xl bg-black shadow-[0_25px_80px_-20px_rgba(0,0,0,0.3)]">
          {/* Top cinema bar */}
          <motion.div
            className="w-full bg-black"
            animate={{ height: hasStarted ? "1rem" : "3rem" }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />

          {/* Video */}
          <div className="relative w-full aspect-video bg-black overflow-hidden group">
            <video
              ref={videoRef}
              src="/video/brand-video.mp4"
              className="w-full h-full object-cover"
              loop
              muted={isMuted}
              playsInline
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />

            {/* Play overlay - shown before video starts */}
            <AnimatePresence>
              {!hasStarted && (
                <motion.div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-8 bg-gradient-to-b from-black/30 via-black/10 to-black/40 cursor-pointer"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  onClick={handlePlay}
                >
                  {/* Play button */}
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-[0_0_60px_rgba(255,255,255,0.4)] hover:bg-white transition-colors"
                    aria-label="Play video"
                  >
                    <svg viewBox="0 0 24 24" fill="black" className="w-7 h-7 md:w-9 md:h-9 ml-1">
                      <polygon points="5,3 19,12 5,21" />
                    </svg>
                  </motion.button>

                  <motion.p
                    className="text-xs md:text-sm uppercase tracking-[0.3em] text-white/90 font-light"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    Watch Our Story
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mini controls - shown on hover when playing */}
            <AnimatePresence>
              {hasStarted && (
                <motion.div
                  className="absolute bottom-4 right-4 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Mute toggle */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleMute}
                    className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/25 transition-colors"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <line x1="23" y1="9" x2="17" y2="15" />
                        <line x1="17" y1="9" x2="23" y2="15" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                      </svg>
                    )}
                  </motion.button>

                  {/* Pause/Play toggle */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handlePlay}
                    className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/25 transition-colors"
                    aria-label={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? (
                      <svg viewBox="0 0 24 24" fill="white" className="w-3.5 h-3.5">
                        <rect x="6" y="4" width="4" height="16" />
                        <rect x="14" y="4" width="4" height="16" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="white" className="w-3.5 h-3.5 ml-0.5">
                        <polygon points="5,3 19,12 5,21" />
                      </svg>
                    )}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom cinema bar */}
          <motion.div
            className="w-full bg-black"
            animate={{ height: hasStarted ? "1rem" : "3rem" }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
        </div>

        {/* Subtle caption below video */}
        <motion.p
          className="text-center mt-8 text-sm font-light tracking-[0.2em] uppercase text-black/40"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Goofz — Spring / Summer 2026
        </motion.p>
      </motion.div>
    </section>
  );
}
