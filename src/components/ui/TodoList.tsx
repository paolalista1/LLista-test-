
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';
import TodoItem from './TodoItem';
import { TodoItem as TodoItemType } from '@/hooks/useTodos';

interface TodoListProps {
  todos: TodoItemType[];
  isEditing: boolean;
  onToggle: (id: string) => void;
  onAdd: (text: string) => boolean;
  onEdit: (id: string, newText: string) => boolean;
  onDelete: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({
  todos,
  isEditing,
  onToggle,
  onAdd,
  onEdit,
  onDelete
}) => {
  const [newTodoText, setNewTodoText] = useState('');

  const handleAddTodo = () => {
    if (onAdd(newTodoText)) {
      setNewTodoText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddTodo();
    }
  };

  return (
    <div className="space-y-3">
      {/* Todo Items */}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          id={todo.id}
          text={todo.text}
          completed={todo.completed}
          isEditing={isEditing}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}

      {/* Add New Todo */}
      {isEditing && (
        <div className="flex gap-2 pt-2 border-t">
          <Textarea
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            placeholder="Add a new task..."
            className="min-h-[60px] text-sm"
            onKeyPress={handleKeyPress}
          />
          <Button
            size="sm"
            onClick={handleAddTodo}
            disabled={!newTodoText.trim()}
            className="h-8 px-2"
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default TodoList;
