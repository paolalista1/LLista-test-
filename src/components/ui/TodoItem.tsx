
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Edit3, Save, X } from 'lucide-react';

interface TodoItemProps {
  id: string;
  text: string;
  completed: boolean;
  isEditing: boolean;
  onToggle: (id: string) => void;
  onEdit: (id: string, newText: string) => boolean;
  onDelete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  id,
  text,
  completed,
  isEditing,
  onToggle,
  onEdit,
  onDelete
}) => {
  const [isEditingText, setIsEditingText] = useState(false);
  const [editText, setEditText] = useState(text);

  const handleSave = () => {
    if (onEdit(id, editText)) {
      setIsEditingText(false);
    }
  };

  const handleCancel = () => {
    setEditText(text);
    setIsEditingText(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    }
  };

  return (
    <div className="flex items-start gap-2 group">
      <Checkbox
        checked={completed}
        onCheckedChange={() => onToggle(id)}
        className="mt-1"
      />
      
      <div className="flex-1 min-w-0">
        {isEditingText ? (
          <div className="space-y-2">
            <Textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="min-h-[60px] text-sm"
              onKeyPress={handleKeyPress}
              autoFocus
            />
            <div className="flex gap-1">
              <Button size="sm" onClick={handleSave} className="h-6 px-2">
                <Save className="h-3 w-3" />
              </Button>
              <Button size="sm" variant="outline" onClick={handleCancel} className="h-6 px-2">
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        ) : (
          <span
            className={`text-sm cursor-pointer ${
              completed
                ? 'line-through text-muted-foreground'
                : 'text-foreground'
            }`}
            onClick={() => isEditing && setIsEditingText(true)}
          >
            {text}
          </span>
        )}
      </div>

      {isEditing && !isEditingText && (
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditingText(true)}
            className="h-6 w-6 p-0"
          >
            <Edit3 className="h-3 w-3" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(id)}
            className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
