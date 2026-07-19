import { Loader2 } from "lucide-react";

interface LoadingProps {
  message?: string;
}

export default function Loading({ message = "Thinking..." }: LoadingProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className="relative">
        <div className="h-16 w-16 rounded-full border-2 border-slate-800" />
        <Loader2
          size={64}
          className="absolute inset-0 animate-spin text-blue-500"
          strokeWidth={1.5}
        />
      </div>
      <div className="flex flex-col items-center gap-1">
        <p className="text-base font-semibold text-gray-200">{message}</p>
        <p className="text-sm text-gray-500">
          This may take a minute with a local model…
        </p>
      </div>
    </div>
  );
}
