'use client';

import React from 'react';
import Link from 'next/link';
import { Code, Copy, ChevronLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ApiDocsPage() {
    const copyCode = (code: string) => {
        navigator.clipboard.writeText(code);
        toast.success('Copied to clipboard');
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <Link href="/account/api" className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-white font-bold uppercase tracking-widest">
                <ChevronLeft size={12} /> Back to API
            </Link>

            <header>
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400">
                        <Code size={20} />
                    </div>
                    <h1 className="text-3xl font-black">API Quickstart</h1>
                </div>
                <p className="text-zinc-400 text-sm">Integrate the DreamBees AI engine into your backend.</p>
            </header>

            <section className="p-6 rounded-3xl border border-amber-500/25 bg-amber-500/5">
                <h2 className="text-sm font-black mb-2">Architect exclusive</h2>
                <p className="text-xs text-amber-200">
                    API access is included with the <strong>Architect</strong> plan. API requests bypass daily interactive limits.
                    Generations consume Zaps at a <strong>60% flat discount</strong> (0.1 Zaps for standard/fast, 0.4 for premium, 0.8 for ultra).
                </p>
            </section>

            <DocBlock
                title="Endpoint"
                lang="text"
                code="POST https://us-central1-dreambees-alchemist.cloudfunctions.net/api"
            />
            <DocBlock
                title="Headers"
                lang="http"
                code={`Content-Type: application/json
X-API-Key: sk_live_your_generated_secret_key`}
            />
            <DocBlock
                title="Payload — Generate image"
                lang="json"
                code={`{
  "action": "createGenerationRequest",
  "prompt": "futuristic neon bee pollinating cybernetic flowers",
  "modelId": "z-image-turbo-a100",
  "aspectRatio": "16:9"
}`}
            />
            <DocBlock
                title="cURL example"
                lang="bash"
                code={`curl -X POST \\
  https://us-central1-dreambees-alchemist.cloudfunctions.net/api \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: sk_live_your_key_here" \\
  -d '{
    "action": "createGenerationRequest",
    "prompt": "neon bee in tokyo at night",
    "modelId": "z-image-turbo-a100",
    "aspectRatio": "16:9"
  }'`}
            />
            <DocBlock
                title="Response"
                lang="json"
                code={`{
  "success": true,
  "jobId": "img_abc123",
  "statusUrl": "https://dreambeesai.com/generation/img_abc123"
}`}
            />

            <section className="p-6 rounded-3xl border border-white/10 bg-white/5">
                <h2 className="text-base font-black mb-2">Rate limits</h2>
                <ul className="text-xs text-zinc-300 space-y-1.5">
                    <li>• <strong>Architect</strong>: 1,000 requests / hour, 10,000 / day</li>
                    <li>• Generations consume Zaps at a 60% discount (B2B rate)</li>
                    <li>• Polling for completion: <code className="text-purple-300">/api?action=getGenerationStatus&jobId=...</code></li>
                </ul>
            </section>
        </div>
    );
}

function DocBlock({ title, lang, code }: { title: string; lang: string; code: string }) {
    return (
        <section className="p-5 rounded-2xl border border-white/10 bg-white/5">
            <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-black">{title}</h2>
                <span className="text-[9px] font-black uppercase text-zinc-500">{lang}</span>
            </div>
            <div className="relative">
                <pre className="bg-black/40 border border-white/5 rounded-xl p-4 font-mono text-[11px] text-zinc-300 overflow-x-auto whitespace-pre-wrap">
                    {code}
                </pre>
                <button
                    onClick={() => {
                        navigator.clipboard.writeText(code);
                        toast.success('Copied');
                    }}
                    className="absolute top-2 right-2 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-zinc-300"
                    title="Copy"
                >
                    <Copy size={12} />
                </button>
            </div>
        </section>
    );
}
