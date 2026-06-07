import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{
            duration: 1.2,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 w-full h-screen bg-[#ff2a2a] z-[100000] flex items-center justify-center"
        >
          <motion.div
            exit={{
              opacity: 0,
              scale: 0.95,
              y: -20,
            }}
            transition={{
              duration: 0.4,
              ease: "easeOut",
            }}
            className="relative text-5xl md:text-7xl font-black tracking-tighter"
          >
            {/* Background Text */}
            <div className="text-red-900/30">
              Harsh Raj
            </div>

            {/* Water Fill Animation */}
            <motion.div
              className="absolute top-0 left-0 text-white overflow-hidden whitespace-nowrap"
              initial={{
                clipPath: "inset(100% 0 0 0)",
              }}
              animate={{
                clipPath: "inset(0% 0 0 0)",
              }}
              transition={{
                duration: 1.6,
                ease: "easeInOut",
                delay: 0.2,
              }}
            >
              Harsh <span className="text-black">Raj</span>
            </motion.div>

            {/* Small Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 1.2,
                duration: 0.5,
              }}
              className="absolute left-1/2 -translate-x-1/2 mt-4 text-xs md:text-sm tracking-[0.3em] uppercase text-white whitespace-nowrap"
            >
              AI • Data • Research
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;