'use client';

interface WorkspaceProps {
  children: React.ReactNode;
}

export default function Workspace({ children }: WorkspaceProps) {
  return (
    <div className="flex-1 p-6 overflow-auto">
      <div className="max-w-4xl mx-auto">
        {children}
      </div>
    </div>
  );
}