"use client";
import { useState } from "react";
import { submitQuestion } from "../../src/lib/firebase";

export default function AskPage() {
  const [name, setName] = useState("");
  const [question, setQuestion] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !question.trim()) {
      setResult("???? ????? ????? ???????.");
      return;
    }
    setLoading(true);
    setResult(null);
    const res = await submitQuestion({ name: name.trim(), question: question.trim(), file });
    setLoading(false);
    if (res.ok) {
      setName("");
      setQuestion("");
      setFile(null);
      setResult("?? ????? ????? ?????. ????? ????????.");
    } else {
      setResult(res.error || "???? ???????? ???? ??????.");
    }
  };

  return (
    <div className="card p-6">
      <h1 className="mb-4 text-xl font-extrabold text-primary-700">????? ???? ????</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-semibold">?????</label>
          <input value={name} onChange={(e)=>setName(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="???? ????..." />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold">??????</label>
          <textarea value={question} onChange={(e)=>setQuestion(e.target.value)} rows={6} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="???? ????? ?????..."></textarea>
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold">???? (???? ?? ???) - ???????</label>
          <input type="file" accept="image/*,.pdf,.doc,.docx" onChange={(e)=>setFile(e.target.files?.[0] || null)} className="text-sm" />
          {file && <p className="mt-1 text-xs text-gray-500">?? ??????: {file.name}</p>}
        </div>
        <div className="flex items-center gap-2">
          <button disabled={loading} className="btn btn-primary px-6">{loading ? "???? ???????..." : "?????"}</button>
        </div>
        {result && <p className="text-sm text-gray-700">{result}</p>}
      </form>
    </div>
  );
}

