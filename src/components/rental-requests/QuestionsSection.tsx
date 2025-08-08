
import React from 'react';
import { MessageSquare } from 'lucide-react';
import { DressRequestWithDress } from '@/types/rentalRequests';

interface QuestionsSectionProps {
  request: DressRequestWithDress;
}

const QuestionsSection: React.FC<QuestionsSectionProps> = ({ request }) => {
  if (!request.questions_concerns) return null;

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <MessageSquare className="h-4 w-4 text-slate-500" />
        <span className="text-sm font-medium">Questions/Concerns</span>
      </div>
      <div className="text-sm text-slate-600 bg-slate-50 p-3 rounded">
        {request.questions_concerns}
      </div>
    </div>
  );
};

export default QuestionsSection;
