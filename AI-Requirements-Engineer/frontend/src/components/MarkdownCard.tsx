import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CopyButton from "./CopyButton";

interface MarkdownCardProps {
  title: string;
  content: string;
  index: number;
}

export default function MarkdownCard({ title, content, index }: MarkdownCardProps) {
  return (
    <div
      className="animate-fade-in rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Card header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-100">{title}</h2>
        <CopyButton text={content} label="Copy Section" />
      </div>

      {/* Markdown body */}
      <div className="prose prose-invert prose-sm max-w-none prose-headings:text-gray-100 prose-p:text-gray-300 prose-li:text-gray-300 prose-strong:text-gray-100 prose-code:rounded prose-code:bg-slate-800 prose-code:px-1 prose-code:text-blue-300 prose-pre:bg-slate-800 prose-pre:border prose-pre:border-slate-700 prose-table:border-collapse prose-th:border prose-th:border-slate-700 prose-th:bg-slate-800 prose-th:p-2 prose-td:border prose-td:border-slate-700 prose-td:p-2 prose-blockquote:border-l-blue-500 prose-blockquote:text-gray-400 prose-a:text-blue-400">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
      </div>
    </div>
  );
}
