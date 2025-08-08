
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageSquare, Edit3 } from 'lucide-react';
import TodoList from '@/components/ui/TodoList';
import { useTodos } from '@/hooks/useTodos';

const QuickNotes = () => {
  const [isEditing, setIsEditing] = useState(false);
  
  const {
    todos,
    toggleTodo,
    addTodo,
    deleteTodo,
    editTodo
  } = useTodos('quickNotes-todos');

  return (
    <Card className="mt-6">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Quick To-Do List</CardTitle>
        <div className="flex items-center gap-1">
          <MessageSquare className="h-4 w-4 text-muted-foreground" />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
            className="h-6 w-6 p-0"
          >
            <Edit3 className="h-3 w-3" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <TodoList
          todos={todos}
          isEditing={isEditing}
          onToggle={toggleTodo}
          onAdd={addTodo}
          onEdit={editTodo}
          onDelete={deleteTodo}
        />
      </CardContent>
    </Card>
  );
};

export default QuickNotes;
