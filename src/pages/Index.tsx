import { useState, useMemo } from 'react';
import { Note, NoteColor } from '@/types/note';
import { useNotes } from '@/hooks/useNotes';
import { NoteCard } from '@/components/notes/NoteCard';
import { NoteForm } from '@/components/notes/NoteForm';
import { SearchBar } from '@/components/notes/SearchBar';
import { TagFilter } from '@/components/notes/TagFilter';
import { DeleteConfirmDialog } from '@/components/notes/DeleteConfirmDialog';
import { EmptyState } from '@/components/notes/EmptyState';
import { Button } from '@/components/ui/button';
import { Plus, BookOpen } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const Index = () => {
  const { notes, isLoaded, addNote, updateNote, deleteNote, getAllTags } = useNotes();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  
  const [formOpen, setFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState<Note | null>(null);

  const allTags = useMemo(() => getAllTags(), [getAllTags]);

  const filteredNotes = useMemo(() => {
    return notes.filter(note => {
      const matchesSearch =
        searchQuery === '' ||
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesTag = selectedTag === null || note.tags.includes(selectedTag);
      
      return matchesSearch && matchesTag;
    });
  }, [notes, searchQuery, selectedTag]);

  const handleCreateNote = () => {
    setEditingNote(null);
    setFormOpen(true);
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setFormOpen(true);
  };

  const handleDeleteClick = (note: Note) => {
    setNoteToDelete(note);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (noteToDelete) {
      deleteNote(noteToDelete.id);
      toast({
        title: 'Note deleted',
        description: `"${noteToDelete.title}" has been removed.`,
      });
      setNoteToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  const handleFormSubmit = (data: {
    title: string;
    description: string;
    color: NoteColor;
    tags: string[];
  }) => {
    if (editingNote) {
      updateNote(editingNote.id, data);
      toast({
        title: 'Note updated',
        description: `"${data.title}" has been saved.`,
      });
    } else {
      addNote(data.title, data.description, data.color, data.tags);
      toast({
        title: 'Note created',
        description: `"${data.title}" has been added to your notes.`,
      });
    }
  };

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-sm">
                <BookOpen className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Student Notes</h1>
                <p className="text-xs text-muted-foreground">Organize your thoughts</p>
              </div>
            </div>

            {/* Search and Create */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="w-full sm:w-64">
                <SearchBar value={searchQuery} onChange={setSearchQuery} />
              </div>
              <Button onClick={handleCreateNote} className="gap-2 shadow-sm">
                <Plus className="h-4 w-4" />
                New Note
              </Button>
            </div>
          </div>

          {/* Tag Filter */}
          {allTags.length > 0 && (
            <div className="mt-4 overflow-x-auto pb-2">
              <TagFilter
                tags={allTags}
                selectedTag={selectedTag}
                onSelectTag={setSelectedTag}
              />
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {filteredNotes.length > 0 ? (
          <div className="masonry-grid">
            {filteredNotes.map((note, index) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleEditNote}
                onDelete={handleDeleteClick}
                style={{ animationDelay: `${index * 50}ms` }}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            hasNotes={notes.length > 0}
            searchQuery={searchQuery}
            selectedTag={selectedTag}
          />
        )}
      </main>

      {/* Note Form Modal */}
      <NoteForm
        open={formOpen}
        onOpenChange={setFormOpen}
        note={editingNote}
        onSubmit={handleFormSubmit}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        note={noteToDelete}
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default Index;
