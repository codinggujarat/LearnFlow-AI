import React, { useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import axios from 'axios';
import { FileCode, Play, Copy, Check, Sparkles, Wand2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { SEOHead } from '../../components/seo/SEOHead';
import { CodeBlock } from '../../components/ui/CodeBlock';

export const CodeDocs: React.FC = () => {
    const [code, setCode] = useState('');
    const [documentation, setDocumentation] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleGenerate = async () => {
        if (!code.trim() || isLoading) return;
        setIsLoading(true);
        try {
            const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
            const response = await axios.post(`${apiUrl}/api/v1/learn/documentation`, {
                code: code
            });
            setDocumentation(response.data.documentation);
        } catch (err) {
            console.error('Error generating documentation:', err);
            setDocumentation("Failed to generate documentation. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopyMain = () => {
        navigator.clipboard.writeText(documentation);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const softwareAppSchema = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "LearnFlow AI Documentation Generator",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "Web",
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
        }
    };

    return (
        <MainLayout>
            <SEOHead
                title="AI Documentation Generator"
                description="Instantly generate comprehensive code documentation with AI."
                keywords="code docs, ai documentation, technical writing, developer tools"
                structuredData={softwareAppSchema}
            />
            <div className="space-y-6">
                <div className="flex items-center gap-2 text-[var(--text-tertiary)]">
                    <FileCode className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Code Tools {' > '} AI Documentation Generator</span>
                </div>

                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-display font-black text-[var(--text-primary)] tracking-tight">AI Documentation Generator</h1>
                    <p className="text-[var(--text-secondary)] font-medium">Transform your raw code into comprehensive, readable documentation in seconds.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-auto lg:h-[calc(100vh-16rem)]">
                    {/* Input Area */}
                    <div className="flex flex-col gap-4 h-full">
                        <Card className="flex-1 flex flex-col p-0 overflow-hidden border-[var(--border-primary)] bg-[var(--bg-card)] rounded-2xl shadow-heavy">
                            <div className="px-5 py-3 border-b border-[var(--border-primary)] bg-[var(--bg-secondary)] flex items-center justify-between">
                                <span className="text-[10px] font-black text-[var(--text-tertiary)] uppercase tracking-[0.2em]">Paste your code</span>
                                <Wand2 className="w-4 h-4 text-[var(--text-primary)] opacity-50" />
                            </div>
                            <textarea
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                placeholder="// Paste your code here..."
                                className="flex-1 p-6 text-sm font-mono focus:outline-none resize-none bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[var(--text-primary)] selection:text-[var(--bg-primary)]"
                            />
                        </Card>
                        <Button
                            onClick={handleGenerate}
                            disabled={!code.trim() || isLoading}
                            isLoading={isLoading}
                            className="w-full h-14 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-2xl font-black uppercase tracking-[0.3em] shadow-heavy hover:scale-[1.01] transition-all"
                        >
                            <Play className="w-4 h-4 mr-2" />
                            Generate Documentation
                        </Button>
                    </div>

                    {/* Output Area */}
                    <div className="flex flex-col gap-4 h-full">
                        <Card className="flex-1 flex flex-col p-0 overflow-hidden border-[var(--border-primary)] bg-[var(--bg-card)] rounded-2xl shadow-heavy">
                            <div className="px-5 py-3 border-b border-[var(--border-primary)] bg-[var(--bg-secondary)] flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-[var(--text-primary)]" />
                                    <span className="text-[10px] font-black text-[var(--text-tertiary)] uppercase tracking-[0.2em]">Generated Documentation</span>
                                </div>
                                {documentation && (
                                    <button
                                        onClick={handleCopyMain}
                                        className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-all flex items-center gap-2 font-black uppercase tracking-widest text-[10px]"
                                    >
                                        {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                                        <span>{copied ? 'Copied' : 'Copy'}</span>
                                    </button>
                                )}
                            </div>
                            <div className="flex-1 p-6 overflow-y-auto">
                                {isLoading ? (
                                    <div className="h-full flex flex-col items-center justify-center space-y-6">
                                        <div className="flex gap-2">
                                            <span className="w-3 h-3 bg-[var(--text-primary)] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                            <span className="w-3 h-3 bg-[var(--text-primary)] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                            <span className="w-3 h-3 bg-[var(--text-primary)] rounded-full animate-bounce"></span>
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--text-tertiary)] animate-pulse">Analyzing Neural Patterns...</span>
                                    </div>
                                ) : documentation ? (
                                    <div className="text-sm leading-relaxed prose dark:prose-invert max-w-none 
                                    prose-headings:font-black prose-headings:tracking-tight prose-headings:text-[var(--text-primary)] prose-headings:uppercase prose-headings:mb-4
                                    prose-h1:text-xl prose-h1:border-b-2 prose-h1:border-[var(--text-primary)] prose-h1:pb-2 prose-h1:mt-0
                                    prose-h2:text-lg prose-h2:mt-6
                                    prose-h3:text-base prose-h3:mt-4
                                    prose-p:text-[var(--text-primary)] prose-p:font-medium prose-p:leading-relaxed prose-p:mb-4
                                    prose-strong:text-[var(--text-primary)] prose-strong:font-extrabold
                                    prose-code:bg-[var(--bg-tertiary)] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:text-[var(--text-primary)] prose-code:font-black prose-code:text-[10px] prose-code:before:content-none prose-code:after:content-none
                                    prose-pre:bg-transparent prose-pre:p-0 prose-pre:border-none prose-pre:shadow-none
                                    prose-ul:text-[var(--text-secondary)] prose-ul:my-4 prose-ul:list-disc prose-ul:pl-5
                                    prose-ol:text-[var(--text-secondary)] prose-ol:my-4 prose-ol:list-decimal prose-ol:pl-5
                                    prose-li:marker:text-[var(--text-primary)] prose-li:mb-2
                                ">
                                        <ReactMarkdown
                                            remarkPlugins={[remarkGfm]}
                                            components={{
                                                code({ node, inline, className, children, ...props }: any) {
                                                    const match = /language-(\w+)/.exec(className || '');
                                                    const content = String(children).replace(/\n$/, '');

                                                    if (!inline && match) {
                                                        return <CodeBlock language={match[1]} content={content} />;
                                                    }

                                                    if (!inline && content.includes('\n')) {
                                                        return <CodeBlock language="text" content={content} />;
                                                    }

                                                    return (
                                                        <code className={className} {...props}>
                                                            {children}
                                                        </code>
                                                    );
                                                }
                                            }}
                                        >
                                            {documentation}
                                        </ReactMarkdown>
                                    </div>
                                ) : (
                                    <div className="h-full flex flex-col items-center justify-center text-[var(--text-tertiary)] space-y-4">
                                        <FileCode className="w-12 h-12 opacity-10" />
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em]">Ready for Analysis</p>
                                    </div>
                                )}
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};
