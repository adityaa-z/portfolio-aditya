import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export function ScrollProgressRule() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 30,
        restDelta: 0.001,
    });

    return <motion.div className="st-scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

export function MaskReveal({ children, delay = 0, className = '' }) {
    return (
        <span className={`st-mask-wrap ${className}`}>
            <motion.span
                className="st-mask-inner"
                initial={{ y: '108%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
            >
                {children}
            </motion.span>
        </span>
    );
}

export function FadeUp({ children, delay = 0, y = 24, className = '' }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.72, delay, ease: EDITORIAL_EASE }}
        >
            {children}
        </motion.div>
    );
}

export function MagneticButton({ children, className = '', as = 'button', ...props }) {
    const ref = useRef(null);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const handleMouseMove = (event) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
        setOffset({ x, y });
    };

    const handleMouseLeave = () => {
        setOffset({ x: 0, y: 0 });
    };

    const MotionTag = as === 'a' ? motion.a : motion.button;

    return (
        <MotionTag
            ref={ref}
            className={className}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ x: offset.x, y: offset.y }}
            transition={{ type: 'spring', stiffness: 280, damping: 20, mass: 0.4 }}
            {...props}
        >
            {children}
        </MotionTag>
    );
}
