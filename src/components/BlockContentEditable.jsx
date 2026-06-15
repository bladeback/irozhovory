import React, { useEffect, useRef } from 'react';

export default function BlockContentEditable({ value, onChange, placeholder, className, style, blockId }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== value) {
      ref.current.innerHTML = value || '';
    }
  }, [value]);

  const handleInput = () => {
    if (ref.current) {
      onChange(ref.current.innerHTML);
    }
  };

  return (
    <div
      ref={ref}
      contentEditable={true}
      className={className}
      style={{
        outline: 'none',
        minHeight: '40px',
        padding: '10px 12px',
        borderRadius: '6px',
        border: '1px solid var(--border-color)',
        background: 'var(--bg-tertiary)',
        color: 'var(--text-primary)',
        fontFamily: 'inherit',
        fontSize: 'inherit',
        lineHeight: '1.6',
        ...style
      }}
      onInput={handleInput}
      placeholder={placeholder}
      dangerouslySetInnerHTML={{ __html: value || '' }}
    />
  );
}
