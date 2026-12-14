import { useEffect, useRef } from 'react';
import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from 'motion/react';
import { dataTween } from '../../config/motion-config';
import { formatNumber, formatPercent } from '../../design-system/eprs-format';

// Update only the visual text on each frame; assistive technology receives the final value.
export default function AnimatedNumber({ value, percent = false }) {
    const valid = Number.isFinite(value);
    const format = percent ? formatPercent : formatNumber;
    const reduced = useReducedMotion();
    const current = useMotionValue(valid ? value : 0);
    const visual = useRef(null);
    const previousValid = useRef(valid);
    useMotionValueEvent(current, 'change', v => {
        if (visual.current && valid) visual.current.textContent = format(v);
    });
    useEffect(() => {
        const wasValid = previousValid.current;
        previousValid.current = valid;
        if (!valid) return;
        if (reduced || !wasValid) {
            current.set(value);
            if (visual.current) visual.current.textContent = format(value);
            return;
        }
        const animation = animate(current, value, dataTween);
        return () => animation.stop();
    }, [value, valid, reduced, current, format]);
    return <><span className="animated-number" aria-hidden="true" ref={visual}>{valid ? format(current.get()) : 'N/A'}</span><span className="sr-only">{valid ? format(value) : 'N/A'}</span></>;
}
