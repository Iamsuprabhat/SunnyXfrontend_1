import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface TagFilterProps {
  tags: string[];
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
}

export const TagFilter = ({ tags, selectedTag, onSelectTag }: TagFilterProps) => {
  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      <Badge
        variant={selectedTag === null ? 'default' : 'outline'}
        className={cn(
          'cursor-pointer transition-all duration-200 px-3 py-1.5',
          selectedTag === null
            ? 'bg-primary text-primary-foreground hover:bg-primary/90'
            : 'hover:bg-accent'
        )}
        onClick={() => onSelectTag(null)}
      >
        All
      </Badge>
      {tags.map((tag) => (
        <Badge
          key={tag}
          variant={selectedTag === tag ? 'default' : 'outline'}
          className={cn(
            'cursor-pointer transition-all duration-200 px-3 py-1.5',
            selectedTag === tag
              ? 'bg-primary text-primary-foreground hover:bg-primary/90'
              : 'hover:bg-accent'
          )}
          onClick={() => onSelectTag(selectedTag === tag ? null : tag)}
        >
          #{tag}
        </Badge>
      ))}
    </div>
  );
};
