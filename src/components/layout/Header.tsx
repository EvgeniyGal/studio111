import { KanbanSquare } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-card border-b p-4 shadow-sm">
      <div className="container mx-auto flex items-center gap-4">
        <KanbanSquare className="w-8 h-8 text-primary" />
        <h1 className="text-2xl font-bold text-foreground">BizBoard</h1>
      </div>
    </header>
  );
}
