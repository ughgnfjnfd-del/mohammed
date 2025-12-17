import {
    Home,
    Briefcase,
    BookOpen,
    Library,
    Code2,
    Mail
} from 'lucide-react';

const NavBar = () => {
    const navItems = [
        { title: 'الرئيسية', icon: <Home size={15} />, href: '#' },
        { title: 'مشاريعي', icon: <Briefcase size={15} />, href: '#projects' },
        { title: 'بحوث علمية', icon: <BookOpen size={15} />, href: '#research' },
        { title: 'عن المكتبة', icon: <Library size={15} />, href: '#library' },
        { title: 'المهارات', icon: <Code2 size={15} />, href: '#skills' },
        { title: 'تواصل معنا', icon: <Mail size={15} />, href: '#contact' },
    ];

    return (
        <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-fit max-w-[95%]">
            <div className="
        relative
        flex items-center justify-between
        px-3 py-2
        rounded-2xl
        backdrop-blur-md
        bg-white/5
        border border-white/10
        shadow-[0_4px_16px_0_rgba(31,38,135,0.2)]
        overflow-hidden
        transition-all duration-300
        hover:bg-white/10
        hover:border-white/20
        group
      ">
                {/* Shine effect */}
                <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 pointer-events-none" />

                {/* Logo or Brand (Optional, keeping it simple as per request for sections) */}
                {/* We can put the sections directly or have a logo. Given request asked for 6 specific sections, I'll focus on them. 
            However, typically a navbar has a brand. I'll make the items fill the space. 
        */}

                <ul className="flex flex-row-reverse items-center justify-center list-none m-0 p-0 gap-1 sm:gap-2">
                    {navItems.map((item, index) => (
                        <li key={index} className="flex-shrink-0">
                            <a
                                href={item.href}
                                className="
                  flex items-center gap-1.5
                  px-3 py-1.5
                  rounded-lg
                  text-white/70
                  text-sm
                  font-medium
                  border border-transparent
                  transition-all duration-300
                  hover:bg-white/5
                  hover:text-white
                  hover:border-white/10
                  hover:shadow-[0_0_10px_rgba(255,255,255,0.05)]
                  active:scale-95
                  focus:outline-none focus:ring-1 focus:ring-white/20
                "
                            >
                                <span dir="rtl">{item.title}</span>
                                <span className="opacity-70 group-hover/link:opacity-100 transition-opacity">
                                    {item.icon}
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default NavBar;
