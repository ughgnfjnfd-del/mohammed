import DotGrid from '../components/DotGrid';
import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Research from '../components/Research';
import AboutLibrary from '../components/AboutLibrary';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import { LogIn } from 'lucide-react';

const Home = () => {
    return (
        <div className="relative w-full min-h-screen bg-black overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
            <NavBar />

            {/* Login Button - Top Left */}
            <a
                href="/admin/login"
                className="fixed top-4 left-4 z-50 flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-white/70 text-sm font-medium transition-all duration-300 hover:bg-cyan-500/20 hover:text-cyan-300 hover:border-cyan-500/30"
            >
                <LogIn size={16} />
                <span className="hidden sm:inline">دخول</span>
            </a>

            {/* Background Layer */}
            <div className="fixed inset-0 z-0">
                <DotGrid
                    dotSize={2}
                    gap={20}
                    baseColor="#2c2c2c"
                    activeColor="#22d3ee"
                    proximity={200}
                    shockRadius={300}
                    shockStrength={10}
                    resistance={750}
                    returnDuration={1.5}
                />
            </div>

            {/* Content Layer (Scrollable) */}
            <div className="relative z-10 flex flex-col gap-20">
                <Hero />
                <Projects />
                <Research />
                <AboutLibrary />
                <Skills />
                <Contact />
            </div>
        </div>
    );
};

export default Home;
