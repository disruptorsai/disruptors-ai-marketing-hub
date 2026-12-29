import React from 'react';
import { motion } from 'framer-motion';

/**
 * ResourceCard: App store style card for individual tools/resources.
 * Uses a plain img so prerendered HTML keeps the real image URL, alt text,
 * and dimensions even when the build step skips image downloads.
 */
export default function ResourceCard({
  title,
  image,
  icon: Icon,
  isLive = false,
  onClick
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group cursor-pointer relative"
      onClick={onClick}
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative w-40 h-40 md:w-48 md:h-48 flex items-center justify-center">
          {image ? (
            <div
              className="w-full h-full opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
              style={{ filter: 'drop-shadow(0 8px 24px rgba(0, 0, 0, 0.5))' }}
            >
              <img
                src={image}
                alt={`${title} icon`}
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-3xl object-cover"
              />
            </div>
          ) : (
            <div
              className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl flex items-center justify-center opacity-60 group-hover:opacity-85 group-hover:scale-110 transition-all duration-300"
              style={{ filter: 'drop-shadow(0 8px 24px rgba(0, 0, 0, 0.5))' }}
            >
              {Icon && <Icon className="w-20 h-20 md:w-24 md:h-24 text-[#FFD700]/50" strokeWidth={1.5} />}
            </div>
          )}

          {isLive && (
            <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg z-10">
              LIVE
            </div>
          )}
        </div>

        <h3 className="mt-4 max-w-[12rem] text-sm font-semibold leading-snug text-white md:text-base">
          {title}
        </h3>
      </div>
    </motion.div>
  );
}
