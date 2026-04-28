import { motion } from 'framer-motion';

export const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-2 border-rm-gold/20" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-rm-gold animate-spin" />
        <div className="absolute inset-2 rounded-full bg-rm-gold/10 flex items-center justify-center">
          <span className="font-display text-rm-gold text-lg">R</span>
        </div>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-white/40 text-sm tracking-widest uppercase"
      >
        Loading...
      </motion.p>
    </div>
  </div>
);

export const SectionLoader = () => (
  <div className="flex justify-center py-20">
    <div className="w-8 h-8 rounded-full border-2 border-transparent border-t-rm-gold animate-spin" />
  </div>
);
