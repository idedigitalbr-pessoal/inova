import { Loader2 } from "lucide-react";

interface LoadingStateProps {
  title?: string;
  description?: string;
}

export function LoadingState({ title = "Carregando dados...", description = "Por favor, aguarde um momento." }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center h-full">
      <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-4" />
      <h3 className="text-lg font-semibold text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-slate-500">{description}</p>
    </div>
  );
}
