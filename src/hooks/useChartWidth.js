import { useEffect, useRef, useState } from 'react';
// Responsive chart width
export default function useWidth() {
    const ref = useRef(null);
    const [width, setWidth] = useState(700);
    // Observe container and clean up
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const observer = new ResizeObserver(entries => setWidth(Math.max(1, Math.round(entries[0].contentRect.width))));
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return [ref, width];
}
