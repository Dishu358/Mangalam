import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <motion.button
            onClick={toggleTheme}
            className="relative flex items-center justify-center w-14 h-14 rounded-full glass-strong overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle theme"
        >
            {/* Background glow effect */}
            <motion.div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                    background: theme === 'light'
                        ? 'radial-gradient(circle, hsl(var(--accent) / 0.2), transparent)'
                        : 'radial-gradient(circle, hsl(var(--primary) / 0.2), transparent)',
                }}
            />

            {/* Icon container */}
            <div className="relative w-6 h-6">
                {/* Sun icon */}
                <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={false}
                    animate={{
                        scale: theme === 'light' ? 1 : 0,
                        rotate: theme === 'light' ? 0 : 180,
                        opacity: theme === 'light' ? 1 : 0,
                    }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                    <Sun className="w-6 h-6 text-accent" />
                </motion.div>

                {/* Moon icon */}
                <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={false}
                    animate={{
                        scale: theme === 'dark' ? 1 : 0,
                        rotate: theme === 'dark' ? 0 : -180,
                        opacity: theme === 'dark' ? 1 : 0,
                    }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                    <Moon className="w-6 h-6 text-primary" />
                </motion.div>
            </div>

            {/* Ripple effect on click */}
            <motion.div
                className="absolute inset-0 rounded-full"
                initial={{ scale: 0, opacity: 0.5 }}
                animate={{ scale: 0, opacity: 0.5 }}
                whileTap={{ scale: 2, opacity: 0 }}
                transition={{ duration: 0.4 }}
                style={{
                    background: theme === 'light'
                        ? 'hsl(var(--accent) / 0.3)'
                        : 'hsl(var(--primary) / 0.3)',
                }}
            />
        </motion.button>
    );
};

export default ThemeToggle;
