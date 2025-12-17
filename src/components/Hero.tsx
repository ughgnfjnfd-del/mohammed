import RotatingText from './RotatingText';
import { motion } from 'motion/react';

const Hero = () => {
    return (
        <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 p-4">
                {/* Separation Gradient */}
                <div className="absolute inset-0 bg-radial-gradient from-black/80 to-transparent z-0 scale-150 opacity-60" />

                <div className="text-center flex flex-col items-center justify-center gap-4 relative z-10" dir="rtl">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="text-6xl sm:text-7xl md:text-[8rem] leading-tight font-black select-none text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10 drop-shadow-2xl pb-4"
                        style={{ fontFamily: 'Inter, sans-serif' }} // Keep English font for name
                    >
                        Eng.Mohammed
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="flex flex-col md:flex-row items-center gap-3 text-xl md:text-3xl font-bold text-white/90"
                    >
                        <span className="font-normal">أقوم ببناء</span>
                        <RotatingText
                            texts={['تجارب رقمية', 'مواقع إبداعية', 'واجهات تفاعلية', 'تطبيقات حديثة']}
                            mainClassName="px-4 sm:px-6 py-2 sm:py-3 md:px-8 bg-cyan-500/10 border border-cyan-500/20 backdrop-blur-md text-cyan-200/90 overflow-hidden justify-center rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.1)] min-w-[280px]"
                            staggerFrom={"last"}
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "-120%" }}
                            staggerDuration={0.025}
                            splitLevelClassName="overflow-hidden pb-2"
                            elementLevelClassName="pb-2 inline-block relative pl-2" // Added pl-2 for spacing between words
                            transition={{ type: "spring", damping: 30, stiffness: 400 }}
                            rotationInterval={3000}
                            splitBy="words"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
