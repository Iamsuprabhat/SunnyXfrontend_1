import { Note, NoteColor } from '@/types/note';
import { Badge } from '@/components/ui/badge';
import { Pencil, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (note: Note) => void;
  style?: React.CSSProperties;
}

const colorClasses: Record<NoteColor, string> = {
  coral: 'bg-note-coral',
  mint: 'bg-note-mint',
  lavender: 'bg-note-lavender',
  sky: 'bg-note-sky',
  butter: 'bg-note-butter',
  peach: 'bg-note-peach',
};

export const NoteCard = ({ note, onEdit, onDelete, style }: NoteCardProps) => {
  return (
    <div
      style={style}
      className={cn(
        'masonry-item group relative rounded-xl p-5 shadow-sm transition-all duration-300',
        'hover:shadow-lg hover:-translate-y-1 hover:scale-[1.02]',
        'animate-fade-in cursor-pointer',
        colorClasses[note.color]
      )}
    >
      {/* Action buttons */}
      <div className="absolute right-3 top-3 flex gap-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit(note);
          }}
          className="rounded-lg bg-card/80 p-2 shadow-sm transition-all hover:bg-card hover:shadow-md"
          aria-label="Edit note"
        >
          <Pencil className="h-4 w-4 text-foreground" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(note);
          }}
          className="rounded-lg bg-card/80 p-2 shadow-sm transition-all hover:bg-destructive hover:text-destructive-foreground hover:shadow-md"
          aria-label="Delete note"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Note content */}
      <h3 className="mb-2 pr-16 text-lg font-semibold text-foreground line-clamp-2">
        {note.title}
      </h3>
      <p className="mb-4 text-sm leading-relaxed text-foreground/80 line-clamp-6">
        {note.description}
      </p>

      {/* Tags */}
      {note.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {note.tags.map(tag => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-card/60 text-xs font-medium text-foreground/70 hover:bg-card/80"
            >
              #{tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
};
