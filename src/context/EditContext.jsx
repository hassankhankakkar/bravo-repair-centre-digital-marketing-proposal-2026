import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

const EditContext = createContext(null);

export function EditProvider({ children }) {
  const [editing, setEditing] = useState(false);
  const [edits, setEdits] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bravo-report-edits") || "{}");
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("bravo-report-edits", JSON.stringify(edits));
    } catch {}
  }, [edits]);

  const get = useCallback((key, defaultValue) => {
    return edits[key] ?? defaultValue;
  }, [edits]);

  const set = useCallback((key, value) => {
    setEdits(prev => (prev[key] === value ? prev : { ...prev, [key]: value }));
  }, []);

  const reset = useCallback(() => {
    setEdits({});
    try {
      localStorage.removeItem("bravo-report-edits");
    } catch {}
  }, []);

  const toggle = useCallback(() => {
    setEditing(prev => !prev);
  }, []);

  return (
    <EditContext.Provider value={{ editing, toggle, get, set, reset, hasEdits: Object.keys(edits).length > 0 }}>
      {children}
    </EditContext.Provider>
  );
}

export function useEdit() {
  const context = useContext(EditContext);
  if (!context) {
    throw new Error("useEdit must be used within an EditProvider");
  }
  return context;
}

export function EditableText({ id, children, className }) {
  const editContext = useEdit();
  const value = editContext ? editContext.get(id, children) : children;

  if (editContext?.editing) {
    return (
      <span
        contentEditable
        suppressContentEditableWarning
        spellCheck={false}
        onBlur={e => editContext.set(id, e.currentTarget.textContent ?? children)}
        className={`cursor-text rounded-[3px] px-0.5 outline-dashed outline-2 outline-amber-400/70 transition-colors hover:bg-amber-50/30 focus:bg-amber-50/50 focus:outline-amber-500 ${className || ''}`}
      >
        {value}
      </span>
    );
  }
  return <span className={className}>{value}</span>;
}

export function EditableNumber({
  value,
  suffix = "",
  prefix = "",
  decimals = false,
  duration = 1600,
  className,
  editId
}) {
  const ref = useRef(null);
  const [currentVal, setCurrentVal] = useState(0);
  const animatedRef = useRef(false);
  const editContext = useEdit();

  // If in edit mode, get the edit value as a string (default is target value)
  const displayValStr = editId && editContext
    ? editContext.get(`${editId}:num`, String(value))
    : String(value);

  // Parse the edit value back to a number for calculation
  const parsedVal = (() => {
    if (!editId || !editContext) return value;
    const raw = editContext.get(`${editId}:num`, String(value));
    const parsed = parseFloat(raw.replace(/[^0-9.\-]/g, ""));
    return Number.isFinite(parsed) ? parsed : value;
  })();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    
    // Set up an intersection observer to trigger the counting animation
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animatedRef.current) {
        animatedRef.current = true;
        const startTime = performance.now();
        
        const tick = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          // Cubic ease-out
          const easeProgress = 1 - Math.pow(1 - progress, 3);
          setCurrentVal(parsedVal * easeProgress);
          
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setCurrentVal(parsedVal);
          }
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    
    observer.observe(el);
    return () => observer.disconnect();
  }, [parsedVal, duration]);

  // If editing, render a contentEditable span
  if (editId && editContext?.editing) {
    return (
      <span className={className}>
        {prefix}
        <span
          contentEditable
          suppressContentEditableWarning
          spellCheck={false}
          onBlur={e => editContext.set(`${editId}:num`, e.currentTarget.textContent ?? String(value))}
          className="cursor-text rounded-[3px] px-0.5 outline-dashed outline-2 outline-amber-400/70 focus:bg-amber-50/50 focus:outline-amber-500"
        >
          {displayValStr}
        </span>
        {suffix}
      </span>
    );
  }

  const isDecimal = decimals || displayValStr.includes(".");

  const formattedVal = (() => {
    if (currentVal === parsedVal) {
      if (isDecimal) {
        // preserve the exact decimals the user typed or default to 2
        const fractionDigits = displayValStr.includes(".") 
          ? displayValStr.split(".")[1].length 
          : 2;
        return parsedVal.toLocaleString("en-AU", { 
          minimumFractionDigits: Math.min(fractionDigits, 2), 
          maximumFractionDigits: 10 
        });
      }
      return Math.round(parsedVal).toLocaleString("en-AU");
    }
    // During animation
    return isDecimal
      ? currentVal.toFixed(2)
      : Math.round(currentVal).toLocaleString("en-AU");
  })();

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formattedVal}
      {suffix}
    </span>
  );
}
