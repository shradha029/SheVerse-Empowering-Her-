import { useCallback, useRef, useState } from "react";

import { transcribeConcern } from "@/lib/live-data.functions";

function encodeWav(chunks: Float32Array[], sampleRate: number): Blob {
  const targetRate = 16000;
  const flat = new Float32Array(chunks.reduce((total, chunk) => total + chunk.length, 0));
  let offset = 0;
  for (const chunk of chunks) {
    flat.set(chunk, offset);
    offset += chunk.length;
  }

  const ratio = sampleRate / targetRate;
  const outLength = Math.floor(flat.length / ratio);
  const samples = new Int16Array(outLength);
  for (let i = 0; i < outLength; i += 1) {
    const value = flat[Math.floor(i * ratio)] ?? 0;
    const clamped = Math.max(-1, Math.min(1, value));
    samples[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }

  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const writeString = (position: number, text: string) => {
    for (let i = 0; i < text.length; i += 1) view.setUint8(position + i, text.charCodeAt(i));
  };
  writeString(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, targetRate, true);
  view.setUint32(28, targetRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, "data");
  view.setUint32(40, samples.length * 2, true);
  new Int16Array(buffer, 44).set(samples);

  return new Blob([buffer], { type: "audio/wav" });
}

async function blobToBase64(blob: Blob): Promise<string> {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = "";
  for (let i = 0; i < bytes.length; i += 8192) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  }
  return btoa(binary);
}

type Props = {
  onTranscript: (text: string) => void;
  label?: string;
};

export function VoiceInput({ onTranscript, label = "Speak your concern" }: Props) {
  const [state, setState] = useState<"idle" | "recording" | "working">("idle");
  const [error, setError] = useState<string | null>(null);
  const refs = useRef<{
    stream?: MediaStream;
    context?: AudioContext;
    node?: ScriptProcessorNode;
    source?: MediaStreamAudioSourceNode;
    chunks: Float32Array[];
  }>({ chunks: [] });

  const start = useCallback(async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const context = new AudioContext();
      const source = context.createMediaStreamSource(stream);
      const node = context.createScriptProcessor(4096, 1, 1);
      refs.current = { stream, context, node, source, chunks: [] };
      node.onaudioprocess = (event) => {
        refs.current.chunks.push(new Float32Array(event.inputBuffer.getChannelData(0)));
      };
      source.connect(node);
      node.connect(context.destination);
      setState("recording");
    } catch {
      setError("Microphone access is needed to record. You can type instead.");
    }
  }, []);

  const stop = useCallback(async () => {
    const { stream, context, node, source, chunks } = refs.current;
    stream?.getTracks().forEach((track) => track.stop());
    node?.disconnect();
    source?.disconnect();
    const sampleRate = context?.sampleRate ?? 48000;
    await context?.close();
    refs.current = { chunks: [] };

    const blob = encodeWav(chunks, sampleRate);
    if (blob.size < 4096) {
      setState("idle");
      setError("That recording was too short — hold the button and speak, then release.");
      return;
    }

    setState("working");
    try {
      const audioBase64 = await blobToBase64(blob);
      const result = await transcribeConcern({ data: { audioBase64, mimeType: "audio/wav" } });
      if (!result.text) {
        setError("Nothing was picked up. Please record again in a quieter spot.");
      } else {
        onTranscript(result.text);
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not transcribe that recording.");
    } finally {
      setState("idle");
    }
  }, [onTranscript]);

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={state === "recording" ? stop : start}
        disabled={state === "working"}
        className={`flex w-full items-center justify-center gap-3 rounded-2xl border px-6 py-4 text-sm font-semibold transition-all disabled:opacity-60 ${
          state === "recording"
            ? "border-transparent bg-emergency text-on-emergency shadow-lift"
            : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
        }`}
      >
        <span
          className={`inline-block h-3 w-3 rounded-full ${
            state === "recording" ? "animate-pulse bg-on-emergency" : "bg-primary"
          }`}
        />
        {state === "recording"
          ? "Recording — tap to stop"
          : state === "working"
            ? "Transcribing…"
            : label}
      </button>
      {error ? <p className="text-sm text-emergency">{error}</p> : null}
      <p className="text-xs text-muted-foreground">
        Audio is transcribed and then discarded — only the text you approve is submitted.
      </p>
    </div>
  );
}
