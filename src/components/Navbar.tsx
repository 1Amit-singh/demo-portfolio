import { useState, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [position, setPosition] = useState<Position>({
        left: 0,
        width: 0,
        opacity: 0,
    });

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className="fixed top-6 left-0 right-0 z-50">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="flex items-center justify-center h-20">
                    {/* Desktop Menu - Animated */}
                    <div className="hidden md:block">
                        <ul
                            className="relative mx-auto flex w-fit rounded-full border border-white/10 bg-black/50 backdrop-blur-md p-1"
                            onMouseLeave={() => setPosition((pv) => ({ ...pv, opacity: 0 }))}
                        >
                            {navLinks.map((link) => (
                                <Tab key={link.name} setPosition={setPosition} href={link.href}>
                                    {link.name}
                                </Tab>
                            ))}
                            <Cursor position={position} />
                        </ul>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex md:hidden absolute right-6">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-gray-300 hover:text-white hover:bg-white/10 block px-3 py-4 rounded-md text-base font-medium border-l-2 border-transparent hover:border-indigo-500 transition-all"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

const Tab = ({
    children,
    setPosition,
    href,
}: {
    children: React.ReactNode;
    setPosition: React.Dispatch<React.SetStateAction<Position>>;
    href: string;
}) => {
    const ref = useRef<HTMLLIElement>(null);
    return (
        <li
            ref={ref}
            onMouseEnter={() => {
                if (!ref.current) return;

                const { width } = ref.current.getBoundingClientRect();
                setPosition({
                    width,
                    opacity: 1,
                    left: ref.current.offsetLeft,
                });
            }}
            className="relative z-10 block cursor-pointer"
        >
            <a
                href={href}
                className="block px-3 py-1.5 text-xs uppercase text-gray-300 md:px-5 md:py-3 md:text-sm font-medium transition-colors hover:text-white"
            >
                {children}
            </a>
        </li>
    );
};

const Cursor = ({ position }: { position: Position }) => {
    return (
        <motion.li
            animate={position}
            className="absolute z-0 h-7 rounded-full bg-indigo-600/50 md:h-11"
        />
    );
};

type Position = {
    left: number;
    width: number;
    opacity: number;
};

export default Navbar;
