import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
    language: string;
    content: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ language, content }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative group my-6 rounded-xl overflow-hidden border border-[var(--border-primary)] shadow-heavy animate-in fade-in duration-300">
            <div className="flex items-center justify-between px-4 py-2 bg-[var(--bg-tertiary)] border-b border-[var(--border-primary)]">
                <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-tertiary)] opacity-80">
                    {language || 'Code'}
                </span>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-all"
                >
                    {copied ? (
                        <>
                            <Check className="w-3 h-3 text-green-500" />
                            <span className="text-green-500 font-black">Copied!</span>
                        </>
                    ) : (
                        <>
                            <Copy className="w-3 h-3" />
                            Copy
                        </>
                    )}
                </button>
            </div>
            <pre className="p-4 bg-[var(--bg-primary)] overflow-x-auto selection:bg-[var(--text-primary)] selection:text-[var(--bg-primary)]">
                <code className="text-sm font-mono font-medium text-[var(--text-primary)] leading-relaxed whitespace-pre">
                    {content}
                </code>
            </pre>
        </div>
    );
};
