import { StickyNote, Search } from 'lucide-react';

interface EmptyStateProps {
  hasNotes: boolean;
  searchQuery: string;
  selectedTag: string | null;
}

export const EmptyState = ({ hasNotes, searchQuery, selectedTag }: EmptyStateProps) => {
  if (!hasNotes && !searchQuery && !selectedTag) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
        <div className="mb-6 rounded-full bg-muted p-6">
          <StickyNote className="h-12 w-12 text-muted-foreground" />
        </div>
        <h3 className="mb-2 text-xl font-semibold text-foreground">No notes yet</h3>
        <p className="max-w-sm text-muted-foreground">
          Create your first note to get started. Click the "New Note" button above to add one.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
      <div className="mb-6 rounded-full bg-muted p-6">
        <Search className="h-12 w-12 text-muted-foreground" />
      </div>
      <h3 className="mb-2 text-xl font-semibold text-foreground">No matches found</h3>
      <p className="max-w-sm text-muted-foreground">
        {searchQuery
          ? `No notes match "${searchQuery}"`
          : `No notes with tag "${selectedTag}"`}
        . Try adjusting your search or filter.
      </p>
    </div>
  );
};
