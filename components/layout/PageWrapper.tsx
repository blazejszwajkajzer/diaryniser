import { ReactNode } from "react";

export function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-d-bg text-d-text-primary flex flex-col">
      {children}
    </div>
  );
}
