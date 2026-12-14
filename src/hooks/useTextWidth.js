import { useLayoutEffect, useMemo, useState } from 'react';

// Read the actual SVG text style and refresh it when fonts or viewport change.
export default function useTextWidth(ref, selector, texts, width) {
  const [style, setStyle] = useState(null);
  useLayoutEffect(() => {
    let alive = true;
    const refresh = () => {
      const node = ref.current?.querySelector(selector);
      if (!alive || !node) return;
      const css = getComputedStyle(node);
      const font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
      const spacing = parseFloat(css.letterSpacing) || 0;
      setStyle(old => old?.font === font && old?.spacing === spacing ? old : { font, spacing });
    };
    const fontsChanged = () => {
      refresh();
      // Invalidate cached metrics even when the CSS font declaration is unchanged.
      if (alive) setStyle(old => old && { ...old });
    };
    refresh();
    document.fonts?.ready.then(fontsChanged);
    document.fonts?.addEventListener('loadingdone', fontsChanged);
    window.addEventListener('resize', refresh);
    return () => {
      alive = false;
      document.fonts?.removeEventListener('loadingdone', fontsChanged);
      window.removeEventListener('resize', refresh);
    };
  }, [ref, selector, width]);

  // Measure only when text or font metrics change, never on animation frames.
  return useMemo(() => {
    if (!style || typeof document === 'undefined') return null;
    const ctx = document.createElement('canvas').getContext('2d');
    if (!ctx) return null;
    ctx.font = style.font;
    return Math.ceil(Math.max(0, ...texts.map(text => {
      const str = String(text);
      const metrics = ctx.measureText(str);
      return Math.max(metrics.width, (metrics.actualBoundingBoxLeft || 0) + (metrics.actualBoundingBoxRight || 0))
        + Math.max(0, style.spacing) * str.length;
    })));
  }, [style, texts]);
}
