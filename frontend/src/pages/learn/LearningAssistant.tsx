import React, { useState, useEffect, useRef } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { Button } from '../../components/ui/Button';
import axios from 'axios';
import { CodeBlock } from '../../components/ui/CodeBlock';
import { SEOHead } from '../../components/seo/SEOHead';
import { Send, Book, Sparkles, Trash2, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useAuth } from '../../store/AuthContext';

export const LearningAssistant: React.FC = () => {
    const { user } = useAuth();
    // ... existing ...
    const [messages, setMessages] = useState<any[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    // Load chat history when user changes
    useEffect(() => {
        if (user) {
            const saved = localStorage.getItem(`learnflow_chat_history_${user.id}`);
            if (saved) {
                setMessages(JSON.parse(saved));
            } else {
                setMessages([
                    { role: 'ai', content: "Hello! I'm your LearnFlow AI assistant. What would you like to learn today? I can explain technical concepts, generate code examples, or help you understand complex documentation." }
                ]);
            }
        }
    }, [user]);

    // Save chat history when messages change
    useEffect(() => {
        if (user && messages.length > 0) {
            localStorage.setItem(`learnflow_chat_history_${user.id}`, JSON.stringify(messages));
        }
        scrollToBottom();
    }, [messages, user]);

    useEffect(() => {
        if (isLoading) {
            scrollToBottom();
        }
    }, [isLoading]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = { role: 'user', content: input };
        setMessages((prev: any[]) => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
            const response = await axios.post(`${apiUrl}/api/v1/learn/explain`, {
                text: input,
                context: ""
            });

            setMessages((prev: any[]) => [...prev, {
                role: 'ai',
                content: response.data.explanation
            }]);
        } catch (err: any) {
            console.error(err);
            setMessages((prev: any[]) => [...prev, {
                role: 'ai',
                content: err.response?.data?.detail || "I'm sorry, I'm having trouble connecting to the brain right now. Please try again in a moment."
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const clearChat = () => {
        if (window.confirm('Are you sure you want to clear the conversation history?')) {
            const initialMessage = [
                { role: 'ai', content: "Hello! I'm your LearnFlow AI assistant. What would you like to learn today? I can explain technical concepts, generate code examples, or help you understand complex documentation." }
            ];
            setMessages(initialMessage);
            if (user) {
                localStorage.setItem(`learnflow_chat_history_${user.id}`, JSON.stringify(initialMessage));
            }
        }
    };

    return (
        <MainLayout>
            <SEOHead
                title="AI Learning Assistant"
                description="Get instant answers, code explanations, and personalized guidance from your AI tutor."
                keywords="ai tutor, coding help, learn programming, developer assistant"
            />
            <div className="flex flex-col h-[calc(100vh-8rem)]">
                <div className="flex-1 overflow-y-auto space-y-6 pb-6 pr-4 transition-all duration-300">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2 text-[var(--text-tertiary)]">
                            <Book className="w-4 h-4" />
                            <span className="text-sm">Learn {' > '} Intelligent Learning Assistant</span>
                        </div>
                        <button
                            onClick={clearChat}
                            className="flex items-center gap-2 text-xs font-bold text-[var(--text-tertiary)] hover:text-red-400 transition-colors uppercase tracking-wider"
                        >
                            <Trash2 className="w-3.5 h-3.5" />
                            Clear History
                        </button>
                    </div>

                    {messages.map((msg: any, i: number) => (
                        <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate -in fade -in slide -in -from - bottom - 2 duration - 300`}>
                            <div className={`max - w - [85 %] sm: max - w - [75 %] rounded - 2xl p - 6 transition - all shadow - soft ${msg.role === 'user'
                                ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                                : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-primary)]'
                                } `}>
                                <div className="flex items-center gap-2 mb-4">
                                    {msg.role === 'ai' ? (
                                        <div className="w-6 h-6 rounded-md bg-[var(--text-primary)] text-[var(--bg-primary)] flex items-center justify-center">
                                            <Sparkles className="w-4 h-4" />
                                        </div>
                                    ) : (
                                        <div className="w-6 h-6 rounded-md bg-[var(--bg-primary)] text-[var(--text-primary)] border border-[var(--border-primary)] flex items-center justify-center">
                                            <User className="w-4 h-4" />
                                        </div>
                                    )}
                                    <span className="text-[10px] font-black uppercase tracking-widest opacity-50">
                                        {msg.role === 'ai' ? 'LearnFlow AI' : 'You'}
                                    </span>
                                </div>
                                <div className="text-sm leading-relaxed prose dark:prose-invert max-w-none 
                                    prose-headings:font-black prose-headings:tracking-tight prose-headings:text-[var(--text-primary)] prose-headings:uppercase prose-headings:mb-4
                                    prose-h1:text-xl prose-h1:border-b-2 prose-h1:border-[var(--text-primary)] prose-h1:pb-2 prose-h1:mt-8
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
                                    {msg.role === 'ai' ? (
                                        <ReactMarkdown
                                            remarkPlugins={[remarkGfm]}
                                            components={{
                                                code({ node, inline, className, children, ...props }: any) {
                                                    const match = /language-(\w+)/.exec(className || '');
                                                    const content = String(children).replace(/\n$/, '');

                                                    if (!inline && match) {
                                                        return <CodeBlock language={match[1]} content={content} />;
                                                    }

                                                    // Fallback for multi-line but no language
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
                                            {msg.content}
                                        </ReactMarkdown>
                                    ) : (
                                        <p className="whitespace-pre-wrap">{msg.content}</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-2xl p-4 shadow-soft max-w-[80%]">
                                <div className="flex items-center gap-2 mb-2 text-brand-primary">
                                    <Sparkles className="w-4 h-4 animate-pulse" />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Brain Activity...</span>
                                </div>
                                <div className="flex gap-1.5 justify-start">
                                    <span className="w-1.5 h-1.5 bg-brand-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="w-1.5 h-1.5 bg-brand-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="w-1.5 h-1.5 bg-brand-primary/40 rounded-full animate-bounce"></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="mt-4 bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-2xl p-2 shadow-medium flex gap-2 transition-all">
                    <input
                        type="text"
                        placeholder="Ask anything about coding or technology..."
                        className="flex-1 bg-transparent border-none outline-none px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <Button onClick={handleSend} className="h-10 w-10 p-0 rounded-xl" isLoading={isLoading}>
                        <Send className="w-4 h-4" />
                    </Button>
                </div>

                <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                    <QuickQuestion text="Explain React Hooks" onClick={() => setInput("Explain React Hooks")} />
                    <QuickQuestion text="How does JWT work?" onClick={() => setInput("How does JWT work?")} />
                    <QuickQuestion text="Python Decorators examples" onClick={() => setInput("Python Decorators examples")} />
                    <QuickQuestion text="What is a Closure?" onClick={() => setInput("What is a Closure?")} />
                </div>
            </div>
        </MainLayout>
    );
};


const QuickQuestion = ({ text, onClick }: { text: string, onClick: () => void }) => (
    <button
        onClick={onClick}
        className="px-4 py-1.5 rounded-full border border-[var(--border-primary)] bg-[var(--bg-card)] text-xs font-bold text-[var(--text-secondary)] hover:border-brand-primary hover:text-brand-primary transition-all whitespace-nowrap shadow-soft"
    >
        {text}
    </button>
);
