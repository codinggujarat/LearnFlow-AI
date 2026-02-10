import React, { useState, useMemo } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { Search, MessageSquare, BookOpen, Mail, ChevronDown, ChevronUp, FileText, Zap, Shield, HelpCircle } from 'lucide-react';
import { Card } from '../../components/ui/Card';

// --- Data Structure ---

interface HelpItem {
    id: string;
    question: string;
    answer: React.ReactNode;
}

interface HelpCategory {
    id: string;
    title: string;
    icon: any;
    items: HelpItem[];
}

const HELP_CATEGORIES: HelpCategory[] = [
    {
        id: 'getting-started',
        title: 'Getting Started',
        icon: Zap,
        items: [
            {
                id: 'gs-1',
                question: 'What is LearnFlow AI?',
                answer: 'LearnFlow AI is an all-in-one platform for developers to learn, code, and track their progress. We combine AI-powered assistance with structured learning paths and gamification.'
            },
            {
                id: 'gs-2',
                question: 'Is LearnFlow free to use?',
                answer: 'Yes! We offer a generous free tier that includes access to the Learning Assistant, Knowledge Base, and basic analytics. Premium features are coming soon.'
            },
            {
                id: 'gs-3',
                question: 'How do I create an account?',
                answer: 'Simply click the "Sign Up" button on the homepage. You can register with your email address. We currently support standard email/password authentication.'
            }
        ]
    },
    {
        id: 'learning',
        title: 'Learning Assistant',
        icon: MessageSquare,
        items: [
            {
                id: 'la-1',
                question: 'How does the AI Chat work?',
                answer: 'Our AI Chat uses advanced language models (Gemini) to understand your technical questions. You can ask for code explanations, debugging help, or concept breakdowns.'
            },
            {
                id: 'la-2',
                question: 'Can the AI generate code for me?',
                answer: 'Absolutely. You can ask the AI to "Write a Python script for web scraping" or "Create a React component for a navbar". It will provide clean, commented code snippets.'
            },
            {
                id: 'la-3',
                question: 'Are there limits to AI usage?',
                answer: 'To ensure fair usage for everyone, there are rate limits on the number of requests you can make per minute. If you hit a limit, simply wait a few moments and try again.'
            }
        ]
    },
    {
        id: 'knowledge',
        title: 'Knowledge Base',
        icon: BookOpen,
        items: [
            {
                id: 'kb-1',
                question: 'How do I save snippets?',
                answer: 'Navigate to the "Knowledge Base" tab. Click "New Collection" to organize your notes, then add entries. You can paste code or write markdown notes.'
            },
            {
                id: 'kb-2',
                question: 'Does the Knowledge Base support Markdown?',
                answer: 'Yes, full Markdown support is included! You can use headers, lists, code blocks, and bold/italic text formatting in your notes.'
            },
            {
                id: 'kb-3',
                question: 'Is my data private?',
                answer: 'Your Knowledge Base is private to your account. We do not share your personal notes or code snippets with other users or third parties.'
            }
        ]
    },
    {
        id: 'account',
        title: 'Account & Security',
        icon: Shield,
        items: [
            {
                id: 'ac-1',
                question: 'How do I change my password?',
                answer: 'Go to Settings > Security. Click on "Change Password". You will need to enter your current password to verify the change.'
            },
            {
                id: 'ac-2',
                question: 'Can I delete my account?',
                answer: 'Yes. In Settings > Security, there is a "Delete Account" option. This is a permanent action and will remove all your data, including progress and notes.'
            },
            {
                id: 'ac-3',
                question: 'I forgot my password. What do I do?',
                answer: 'Currently, please contact support for password recovery assistance. We are working on an automated reset flow.'
            }
        ]
    },
    {
        id: 'troubleshooting',
        title: 'Troubleshooting',
        icon: HelpCircle,
        items: [
            {
                id: 'tr-1',
                question: 'The AI is not responding.',
                answer: 'Check your internet connection first. If the issue persists, our AI provider might be experiencing high load. Try again in a few minutes.'
            },
            {
                id: 'tr-2',
                question: 'I found a bug. Where can I report it?',
                answer: 'We appreciate bug reports! Please email support@learnflow.ai with details about the issue, including screenshots if possible.'
            }
        ]
    }
];

// --- Components ---

export const HelpCenter: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState<string>('all');
    const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

    // Filter logic
    const filteredCategories = useMemo(() => {
        let cats = HELP_CATEGORIES;

        if (activeCategory !== 'all') {
            cats = cats.filter(c => c.id === activeCategory);
        }

        if (!searchQuery.trim()) return cats;

        const query = searchQuery.toLowerCase();
        return cats.map(cat => ({
            ...cat,
            items: cat.items.filter(item =>
                item.question.toLowerCase().includes(query) ||
                (typeof item.answer === 'string' && item.answer.toLowerCase().includes(query))
            )
        })).filter(cat => cat.items.length > 0);
    }, [searchQuery, activeCategory]);

    const toggleItem = (id: string) => {
        const newExpanded = new Set(expandedItems);
        if (newExpanded.has(id)) {
            newExpanded.delete(id);
        } else {
            newExpanded.add(id);
        }
        setExpandedItems(newExpanded);
    };

    return (
        <MainLayout>
            <div className="max-w-4xl mx-auto space-y-12 py-8 animate-in fade-in duration-500">
                {/* Header & Search */}
                <div className="text-center space-y-6">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-display font-black text-[var(--text-primary)] uppercase tracking-tight">Help Center</h1>
                        <p className="text-[var(--text-secondary)] font-medium">Find answers, documentation, and support.</p>
                    </div>

                    <div className="relative max-w-2xl mx-auto group">
                        <div className="absolute inset-0 bg-brand-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-tertiary)] group-focus-within:text-brand-primary transition-colors" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search explicitly..."
                                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-[var(--border-primary)] bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm focus:outline-none focus:border-[var(--text-primary)] focus:ring-0 transition-all placeholder:text-[var(--text-tertiary)] font-medium"
                            />
                        </div>
                    </div>
                </div>

                {/* Category Tabs */}
                {searchQuery === '' && (
                    <div className="flex flex-wrap justify-center gap-3">
                        <button
                            onClick={() => setActiveCategory('all')}
                            className={`px-4 py-2 rounded-xl text-sm font-black uppercase tracking-wider transition-all border-2 ${activeCategory === 'all'
                                ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-[var(--text-primary)]'
                                : 'bg-transparent text-[var(--text-secondary)] border-transparent hover:bg-[var(--bg-tertiary)]'
                                }`}
                        >
                            All
                        </button>
                        {HELP_CATEGORIES.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-4 py-2 rounded-xl text-sm font-black uppercase tracking-wider transition-all border-2 flex items-center gap-2 ${activeCategory === cat.id
                                    ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-[var(--text-primary)]'
                                    : 'bg-transparent text-[var(--text-secondary)] border-transparent hover:bg-[var(--bg-tertiary)]'
                                    }`}
                            >
                                <cat.icon className="w-4 h-4" />
                                {cat.title}
                            </button>
                        ))}
                    </div>
                )}

                {/* Content Area */}
                <div className="space-y-8">
                    {filteredCategories.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-[var(--bg-tertiary)] rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search className="w-8 h-8 text-[var(--text-tertiary)]" />
                            </div>
                            <h3 className="text-lg font-bold text-[var(--text-primary)]">No results found</h3>
                            <p className="text-[var(--text-secondary)]">Try adjusting your search terms.</p>
                        </div>
                    ) : (
                        filteredCategories.map(category => (
                            <div key={category.id} className="space-y-4">
                                {activeCategory === 'all' && (
                                    <div className="flex items-center gap-2 mb-4 border-b border-[var(--border-secondary)] pb-2">
                                        <category.icon className="w-5 h-5 text-[var(--text-primary)]" />
                                        <h2 className="text-xl font-black text-[var(--text-primary)] uppercase tracking-tight">{category.title}</h2>
                                    </div>
                                )}
                                <div className="grid gap-3">
                                    {category.items.map(item => (
                                        <Card
                                            key={item.id}
                                            className={`transition-all duration-300 border-2 ${expandedItems.has(item.id) ? 'border-[var(--text-primary)]' : 'border-[var(--border-primary)] hover:border-[var(--border-secondary)]'}`}
                                        >
                                            <button
                                                onClick={() => toggleItem(item.id)}
                                                className="w-full text-left p-4 flex items-center justify-between gap-4"
                                            >
                                                <span className="font-bold text-[var(--text-primary)]">{item.question}</span>
                                                {expandedItems.has(item.id) ? (
                                                    <ChevronUp className="w-5 h-5 text-[var(--text-primary)] shrink-0" />
                                                ) : (
                                                    <ChevronDown className="w-5 h-5 text-[var(--text-tertiary)] shrink-0" />
                                                )}
                                            </button>
                                            <div
                                                className={`grid transition-all duration-300 ease-in-out ${expandedItems.has(item.id) ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                                    }`}
                                            >
                                                <div className="overflow-hidden">
                                                    <div className="p-4 pt-0 text-[var(--text-secondary)] text-sm leading-relaxed border-t border-[var(--border-secondary)] mt-0">
                                                        <div className="pt-4">{item.answer}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer / Contact */}
                <div className="mt-12 p-8 rounded-2xl bg-[var(--bg-tertiary)] border border-[var(--border-primary)] text-center space-y-4">
                    <h3 className="text-xl font-black text-[var(--text-primary)]">Still need help?</h3>
                    <p className="text-[var(--text-secondary)] max-w-md mx-auto">
                        Can't find what you're looking for? Our support team is here to help you get back on track.
                    </p>
                    <div className="flex justify-center gap-4 pt-4">
                        <button className="px-6 py-3 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-xl text-sm font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-heavy flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            Contact Support
                        </button>
                        <button className="px-6 py-3 bg-[var(--bg-primary)] text-[var(--text-primary)] border-2 border-[var(--border-primary)] rounded-xl text-sm font-black uppercase tracking-widest hover:bg-[var(--bg-secondary)] transition-all flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            View Documentation
                        </button>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};
