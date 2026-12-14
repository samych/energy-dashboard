import { useEffect, useId, useRef, useState } from 'react';
import './Dropdown.css';

// Reusable select-only combobox. Focus stays on the trigger.
export default function Dropdown({ label, options, value, onChange }) {
  const id = useId();
  const root = useRef(null);
  const list = useRef(null);
  const trigger = useRef(null);
  const search = useRef({ text: '', time: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const selected = options.indexOf(value);
  const close = () => setOpen(false);
  const show = () => { setActive(Math.max(0, selected)); setOpen(true); };
  const choose = index => {
    if (index >= 0 && index < options.length) onChange(options[index]);
    close();
    trigger.current?.focus();
  };

  // Dismiss when focus or pointer moves outside the control.
  useEffect(() => {
    if (!open) return;
    const outside = event => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  // Keep the active option visible without scrolling the page.
  useEffect(() => {
    const menu = list.current;
    const item = menu?.children[active];
    if (!open || !item) return;
    if (item.offsetTop < menu.scrollTop) menu.scrollTop = item.offsetTop;
    else if (item.offsetTop + item.offsetHeight > menu.scrollTop + menu.clientHeight)
      menu.scrollTop = item.offsetTop + item.offsetHeight - menu.clientHeight;
  }, [open, active]);

  // Keyboard navigation and incremental typeahead.
  function handleKey(event) {
    if (!options.length) return;
    const key = event.key;
    if (key === 'Tab') { close(); return; }
    if (key === 'Escape' && open) { event.preventDefault(); event.stopPropagation(); close(); return; }
    if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      if (open) choose(active); else show();
      return;
    }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) {
      event.preventDefault();
      const start = open ? active : Math.max(0, selected);
      setActive(key === 'Home' ? 0 : key === 'End' ? options.length - 1 :
        Math.max(0, Math.min(options.length - 1, start + (key === 'ArrowDown' ? 1 : -1))));
      setOpen(true);
      return;
    }
    if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const now = Date.now();
      const text = (now - search.current.time < 700 ? search.current.text : '') + key.toLowerCase();
      search.current = { text, time: now };
      const match = options.findIndex(option => String(option).toLowerCase().startsWith(text));
      if (match >= 0) { event.preventDefault(); setActive(match); setOpen(true); }
    }
  }

  return (
    <div className="eprs-dropdown" ref={root}>
      <span className="eprs-dropdown-label" id={`${id}-label`}>{label}</span>
      <button ref={trigger} type="button" role="combobox"
        className="eprs-dropdown-trigger" aria-labelledby={`${id}-label`}
        aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`}
        aria-activedescendant={open && options[active] !== undefined ? `${id}-option-${active}` : undefined}
        disabled={!options.length} onKeyDown={handleKey}
        onClick={() => open ? close() : show()}>
        <span>{value ?? 'N/A'}</span>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d={open ? 'M3 10 L8 5 L13 10' : 'M3 6 L8 11 L13 6'} fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <ul ref={list} id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`}
        className="eprs-dropdown-list" hidden={!open}>
        {options.map((option, index) => (
          <li key={option} id={`${id}-option-${index}`} role="option"
            aria-selected={option === value} data-active={index === active}
            onPointerMove={() => setActive(index)} onMouseDown={event => event.preventDefault()}
            onClick={() => choose(index)}>
            <span>{option}</span>
                {option === value && (
                <span className="eprs-dropdown-selected" aria-hidden="true" />
                )}
          </li>
        ))}
      </ul>
    </div>
  );
}
