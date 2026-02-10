import React, { useEffect, useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { Library, Folder, Book, Plus, Loader2, Pencil, Trash2, X, Check } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import axios from 'axios';

export const KnowledgeBase: React.FC = () => {
    const [collections, setCollections] = useState<any[]>([]);
    const [notes, setNotes] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isProcessing, setIsProcessing] = useState(false);

    // Create Mode
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [newTitle, setNewTitle] = useState('');

    // Filtering
    const [selectedCollectionId, setSelectedCollectionId] = useState<number | null>(null);

    // Note Management
    const [showNoteForm, setShowNoteForm] = useState(false);
    const [noteTitle, setNoteTitle] = useState('');
    const [noteContent, setNoteContent] = useState('');
    const [editingNoteId, setEditingNoteId] = useState<number | null>(null);

    // Edit Mode
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editTitle, setEditTitle] = useState('');

    // Create Mode

    const fetchKnowledge = async () => {
        try {
            const token = localStorage.getItem('token');
            const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

            const [colsRes, notesRes] = await Promise.all([
                axios.get(`${apiUrl}/api/v1/knowledge/collections`, {
                    headers: { Authorization: `Bearer ${token}` }
                }),
                axios.get(`${apiUrl}/api/v1/knowledge/notes`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
            ]);

            setCollections(colsRes.data);
            setNotes(notesRes.data);
        } catch (err) {
            console.error('Error fetching knowledge:', err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchKnowledge();
    }, []);

    const handleCreateCollection = async () => {
        if (!newTitle.trim()) return;

        setIsProcessing(true);
        try {
            const token = localStorage.getItem('token');
            const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
            await axios.post(`${apiUrl}/api/v1/knowledge/collections`,
                { title: newTitle, description: 'Personal technical collection' },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setNewTitle('');
            setShowCreateForm(false);
            await fetchKnowledge();
        } catch (err) {
            console.error('Error creating collection:', err);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleUpdateCollection = async (id: number) => {
        if (!editTitle.trim()) return;
        setIsProcessing(true);
        try {
            const token = localStorage.getItem('token');
            const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
            await axios.put(`${apiUrl}/api/v1/knowledge/collections/${id}`,
                { title: editTitle, description: 'Updated collection' },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setEditingId(null);
            await fetchKnowledge();
        } catch (err) {
            console.error('Error updating collection:', err);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleDeleteCollection = async (id: number) => {
        if (!confirm('Are you sure? This will delete all notes in this collection.')) return;
        setIsProcessing(true);
        try {
            const token = localStorage.getItem('token');
            const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
            await axios.delete(`${apiUrl}/api/v1/knowledge/collections/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            await fetchKnowledge();
        } catch (err) {
            console.error('Error deleting collection:', err);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleCreateNote = async () => {
        if (!noteTitle.trim() || !noteContent.trim() || !selectedCollectionId) return;
        setIsProcessing(true);
        try {
            const token = localStorage.getItem('token');
            const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
            await axios.post(`${apiUrl}/api/v1/knowledge/notes`,
                { title: noteTitle, content: noteContent, collection_id: selectedCollectionId },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setNoteTitle('');
            setNoteContent('');
            setShowNoteForm(false);
            await fetchKnowledge();
        } catch (err) {
            console.error('Error creating note:', err);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleUpdateNote = async (id: number) => {
        if (!noteTitle.trim() || !noteContent.trim()) return;
        setIsProcessing(true);
        try {
            const token = localStorage.getItem('token');
            const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
            await axios.put(`${apiUrl}/api/v1/knowledge/notes/${id}`,
                { title: noteTitle, content: noteContent, collection_id: selectedCollectionId },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setEditingNoteId(null);
            setNoteTitle('');
            setNoteContent('');
            await fetchKnowledge();
        } catch (err) {
            console.error('Error updating note:', err);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleDeleteNote = async (id: number) => {
        if (!confirm('Are you sure you want to delete this note?')) return;
        setIsProcessing(true);
        try {
            const token = localStorage.getItem('token');
            const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
            await axios.delete(`${apiUrl}/api/v1/knowledge/notes/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            await fetchKnowledge();
        } catch (err) {
            console.error('Error deleting note:', err);
        } finally {
            setIsProcessing(false);
        }
    };

    if (isLoading) {
        return (
            <MainLayout>
                <div className="h-[calc(100vh-12rem)] flex items-center justify-center">
                    <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="space-y-6 transition-all duration-300">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[var(--text-tertiary)]">
                            <Library className="w-4 h-4" />
                            <span className="text-sm">Knowledge Base</span>
                        </div>
                        <h1 className="text-2xl font-display font-bold text-[var(--text-primary)]">Your Knowledge Library</h1>
                    </div>
                    <div className="flex items-center gap-3">
                        {selectedCollectionId && (
                            <>
                                <Button
                                    onClick={() => setSelectedCollectionId(null)}
                                    variant="secondary"
                                    className="rounded-xl border-2 border-[var(--text-primary)] text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)] transition-all font-black uppercase text-xs px-6"
                                >
                                    <X className="w-4 h-4 mr-2" />
                                    Back
                                </Button>
                                <Button
                                    onClick={() => {
                                        setEditingNoteId(null);
                                        setNoteTitle('');
                                        setNoteContent('');
                                        setShowNoteForm(true);
                                    }}
                                    className="rounded-xl shadow-heavy bg-[var(--text-primary)] text-[var(--bg-primary)]"
                                >
                                    <Plus className="w-4 h-4 mr-2" />
                                    Add Note
                                </Button>
                            </>
                        )}
                        {!selectedCollectionId && !showCreateForm && (
                            <Button onClick={() => setShowCreateForm(true)} className="rounded-xl shadow-heavy bg-[var(--text-primary)] text-[var(--bg-primary)]"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                New Collection
                            </Button>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {!selectedCollectionId && showCreateForm && (
                        <Card className="p-6 border-2 border-[var(--text-primary)] bg-[var(--bg-secondary)] animate-in zoom-in-95 duration-200">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-xl shadow-heavy">
                                    <Folder className="w-6 h-6" />
                                </div>
                                <button onClick={() => setShowCreateForm(false)} className="text-[var(--text-tertiary)] hover:text-red-500 transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <input
                                autoFocus
                                type="text"
                                value={newTitle}
                                onChange={(e) => setNewTitle(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleCreateCollection()}
                                placeholder="Collection Name..."
                                className="w-full bg-transparent border-b-2 border-[var(--text-primary)]/20 py-2 text-lg font-bold text-[var(--text-primary)] focus:border-[var(--text-primary)] outline-none transition-all placeholder:text-[var(--text-tertiary)]"
                            />
                            <div className="mt-6 flex gap-2">
                                <Button onClick={handleCreateCollection} disabled={isProcessing} className="flex-1 rounded-xl">
                                    {isProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Folder'}
                                </Button>
                                <Button onClick={() => setShowCreateForm(false)} variant="secondary" className="px-3 rounded-xl">
                                    Cancel
                                </Button>
                            </div>
                        </Card>
                    )}

                    {collections
                        .filter(col => !selectedCollectionId || col.id === selectedCollectionId)
                        .map((col) => (
                            <CollectionCard
                                key={col.id}
                                title={col.title}
                                items={col.notes?.length || 0}
                                lastEdited={new Date(col.created_at).toLocaleDateString()}
                                isEditing={editingId === col.id}
                                editValue={editTitle}
                                onEditChange={setEditTitle}
                                onOpen={() => setSelectedCollectionId(col.id)}
                                onEdit={() => {
                                    setEditingId(col.id);
                                    setEditTitle(col.title);
                                }}
                                onCancel={() => setEditingId(null)}
                                onSave={() => handleUpdateCollection(col.id)}
                                onDelete={() => handleDeleteCollection(col.id)}
                                isProcessing={isProcessing}
                            />
                        ))}

                    {collections.length === 0 && !showCreateForm && (
                        <div className="p-12 md:col-span-3 border-2 border-dashed border-[var(--border-primary)] bg-[var(--bg-secondary)] rounded-2xl flex flex-col items-center justify-center text-center">
                            <Folder className="w-12 h-12 text-[var(--text-tertiary)]/20 mb-4" />
                            <p className="text-[var(--text-tertiary)] font-bold">No collections yet. Create one to stay organized!</p>
                        </div>
                    )}
                </div>

                {(showNoteForm || editingNoteId) && (
                    <Card className="p-8 border-2 border-[var(--text-primary)] bg-[var(--bg-secondary)] shadow-heavy animate-in slide-in-from-top-4 duration-300 mb-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-black text-[var(--text-primary)] uppercase tracking-tight">
                                {editingNoteId ? 'Update Note' : 'Create New Note'}
                            </h2>
                            <button onClick={() => { setShowNoteForm(false); setEditingNoteId(null); }} className="text-[var(--text-tertiary)] hover:text-red-500">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="space-y-4">
                            <input
                                autoFocus
                                type="text"
                                placeholder="Note Title..."
                                value={noteTitle}
                                onChange={(e) => setNoteTitle(e.target.value)}
                                className="w-full bg-transparent border-b-2 border-[var(--text-primary)]/20 py-3 text-lg font-bold text-[var(--text-primary)] focus:border-[var(--text-primary)] outline-none transition-all"
                            />
                            <textarea
                                placeholder="Write your technical snippet or blog content here..."
                                value={noteContent}
                                onChange={(e) => setNoteContent(e.target.value)}
                                rows={6}
                                className="w-full bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl p-4 text-sm font-medium text-[var(--text-primary)] focus:ring-2 focus:ring-[var(--text-primary)]/10 outline-none resize-none"
                            />
                            <div className="flex gap-3 pt-2">
                                <Button
                                    onClick={editingNoteId ? () => handleUpdateNote(editingNoteId as number) : handleCreateNote}
                                    disabled={isProcessing}
                                    className="flex-1 py-4 rounded-xl"
                                >
                                    {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : editingNoteId ? 'Save Changes' : 'Publish Note'}
                                </Button>
                                <Button
                                    onClick={() => { setShowNoteForm(false); setEditingNoteId(null); }}
                                    variant="secondary"
                                    className="px-8 rounded-xl"
                                >
                                    Cancel
                                </Button>
                            </div>
                        </div>
                    </Card>
                )}

                <div className="flex flex-col gap-4 mt-8">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-[var(--text-primary)]">
                            {selectedCollectionId
                                ? `Notes in ${collections.find(c => c.id === selectedCollectionId)?.title}`
                                : 'Recent Activity'}
                        </h3>
                    </div>
                    {notes.filter(note => !selectedCollectionId || note.collection_id === selectedCollectionId).length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {notes
                                .filter(note => !selectedCollectionId || note.collection_id === selectedCollectionId)
                                .map((note) => (
                                    <NoteCard
                                        key={note.id}
                                        note={note}
                                        onEdit={() => {
                                            setEditingNoteId(note.id);
                                            setNoteTitle(note.title);
                                            setNoteContent(note.content);
                                            setShowNoteForm(true); // Show the form for editing
                                        }}
                                        onDelete={() => handleDeleteNote(note.id)}
                                    />
                                ))}
                        </div>
                    ) : (
                        <div className="p-16 flex flex-col items-center justify-center border-2 border-dashed border-[var(--border-primary)] bg-[var(--bg-secondary)] rounded-2xl">
                            <Book className="w-12 h-12 text-[var(--text-tertiary)]/20 mb-4" />
                            <p className="text-[var(--text-tertiary)] font-bold">No notes yet. Start by asking the AI something!</p>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
};

const CollectionCard = ({
    title, items, lastEdited, isEditing, editValue, onEditChange, onEdit, onCancel, onSave, onDelete, onOpen, isProcessing
}: any) => {
    const [confirmDelete, setConfirmDelete] = useState(false);

    return (
        <Card className={`p-6 transition-all group rounded-2xl relative overflow-hidden ${isEditing ? 'border-[var(--text-primary)] ring-4 ring-[var(--text-primary)]/10' : confirmDelete ? 'border-zinc-900 bg-zinc-50 dark:bg-zinc-900/50' : 'hover:border-[var(--text-primary)] hover:shadow-heavy'}`}>
            {confirmDelete && (
                <div className="absolute inset-0 z-10 bg-white/90 dark:bg-zinc-900/90 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-200">
                    <Trash2 className="w-8 h-8 text-red-500 mb-2" />
                    <p className="text-sm font-bold text-[var(--text-primary)]">Delete entire collection?</p>
                    <p className="text-xs text-[var(--text-tertiary)] mt-1">This will also erase all associated notes.</p>
                    <div className="flex gap-2 mt-4 w-full">
                        <button
                            disabled={isProcessing}
                            onClick={onDelete}
                            className="flex-1 bg-red-500 text-white text-xs font-bold py-2 rounded-lg hover:bg-red-600 transition-all disabled:opacity-50"
                        >
                            {isProcessing ? 'Deleting...' : 'Yes, Delete'}
                        </button>
                        <button
                            onClick={() => setConfirmDelete(false)}
                            className="flex-1 bg-[var(--bg-tertiary)] text-[var(--text-primary)] text-xs font-bold py-2 rounded-lg hover:brightness-110 transition-all"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {!isEditing && !confirmDelete && (
                <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                    <button onClick={onEdit} className="p-2 text-[var(--text-tertiary)] hover:text-brand-primary hover:bg-brand-primary/10 rounded-lg transition-all">
                        <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => setConfirmDelete(true)} className="p-2 text-[var(--text-tertiary)] hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all">
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            )}

            <div className={`p-3 rounded-xl w-fit mb-4 transition-all ${isEditing ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-heavy' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] group-hover:bg-[var(--text-primary)]/10 group-hover:text-[var(--text-primary)]'}`}>
                <Folder className="w-6 h-6" />
            </div>

            {isEditing ? (
                <div className="space-y-4 animate-in fade-in duration-200">
                    <input
                        autoFocus
                        type="text"
                        value={editValue}
                        onChange={(e) => onEditChange(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && onSave()}
                        className="w-full bg-zinc-100 dark:bg-zinc-800 border-none rounded-lg px-3 py-2 text-sm font-bold text-[var(--text-primary)] focus:ring-2 focus:ring-brand-primary outline-none"
                    />
                    <div className="flex gap-2">
                        <button onClick={onSave} disabled={isProcessing} className="flex-1 bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-black uppercase tracking-widest py-2.5 rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-1">
                            <Check className="w-3 h-3" /> Save
                        </button>
                        <button onClick={onCancel} className="flex-1 bg-[var(--bg-tertiary)] text-[var(--text-primary)] text-xs font-bold py-2 rounded-lg hover:brightness-110 transition-all">
                            Cancel
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <h4 className="font-bold text-[var(--text-primary)] text-lg">{title}</h4>
                    <p className="text-sm text-[var(--text-secondary)] mt-1 font-medium">{items} technical snippets</p>
                    <div className="mt-6 pt-4 border-t border-[var(--border-secondary)] text-[10px] text-[var(--text-tertiary)] font-black uppercase tracking-widest font-sans flex justify-between items-center">
                        <span>{lastEdited}</span>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onOpen();
                            }}
                            className="text-[var(--text-primary)] hover:underline font-black"
                        >
                            Open Library
                        </button>
                    </div>
                </>
            )}
        </Card>
    );
};

const NoteCard = ({ note, onEdit, onDelete }: any) => {
    return (
        <Card className="p-6 hover:shadow-lg hover:-translate-y-1 transition-all group relative border-[var(--border-primary)] bg-[var(--bg-card)] rounded-2xl">
            <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                <button onClick={onEdit} className="p-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] rounded-lg transition-all">
                    <Pencil className="w-4 h-4" />
                </button>
                <button onClick={onDelete} className="p-2 text-[var(--text-tertiary)] hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all">
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
            <div className="space-y-3">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-[var(--text-primary)]" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-tertiary)]">
                        Technical Snippet
                    </span>
                </div>
                <h4 className="font-display font-black text-xl text-[var(--text-primary)] leading-tight">{note.title}</h4>
                <p className="text-sm text-[var(--text-secondary)] font-medium line-clamp-3 leading-relaxed">
                    {note.content}
                </p>
                <div className="pt-4 flex items-center justify-between border-t border-[var(--border-secondary)]">
                    <span className="text-[10px] text-[var(--text-tertiary)] font-bold uppercase tracking-widest italic">
                        {new Date(note.created_at).toLocaleDateString()}
                    </span>
                    <button onClick={onEdit} className="text-[10px] font-black text-[var(--text-primary)] uppercase tracking-widest hover:underline">
                        Read full blog
                    </button>
                </div>
            </div>
        </Card>
    );
};
