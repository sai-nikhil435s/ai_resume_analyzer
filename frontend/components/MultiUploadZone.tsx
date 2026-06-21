"use client";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { FileText, UploadCloud, X } from "lucide-react";

export default function MultiUploadZone({
  files,
  onFiles,
  maxFiles = 8,
}: {
  files: File[];
  onFiles: (f: File[]) => void;
  maxFiles?: number;
}) {
  const onDrop = useCallback(
    (accepted: File[]) => {
      if (!accepted || accepted.length === 0) return;
      onFiles([...files, ...accepted].slice(0, maxFiles));
    },
    [files, onFiles, maxFiles]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
  });

  const removeFile = (idx: number) => {
    onFiles(files.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-2">
      {files.map((file, idx) => (
        <div
          key={`${file.name}-${file.size}-${idx}`}
          className="border border-line bg-bg-raised rounded-xl px-3.5 py-2.5 flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-lg bg-violet-soft flex items-center justify-center flex-shrink-0">
            <FileText size={14} className="text-violet" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12.5px] font-semibold text-ink truncate">{file.name}</p>
            <p className="text-[10px] text-ink-faint font-mono">{(file.size / 1024).toFixed(0)} KB</p>
          </div>
          <button
            type="button"
            onClick={() => removeFile(idx)}
            className="text-ink-faint hover:text-bad transition-colors p-1"
            aria-label="Remove file"
          >
            <X size={14} />
          </button>
        </div>
      ))}

      {files.length < maxFiles && (
        <div
          {...getRootProps()}
          className={`border border-dashed rounded-xl px-4 py-6 text-center cursor-pointer transition-all
            ${isDragActive ? "border-violet bg-violet-soft/40" : "border-line hover:border-violet/50 bg-bg-raised/40"}`}
        >
          <input {...getInputProps()} />
          <UploadCloud size={18} className="mx-auto text-ink-faint mb-2" strokeWidth={1.5} />
          <p className="text-[12.5px] text-ink-soft">
            {files.length === 0 ? (
              <>Drag & drop PDF files here, or <span className="text-violet font-semibold">browse</span></>
            ) : (
              <span className="text-violet font-semibold">Add another resume</span>
            )}
          </p>
          <p className="text-[10.5px] text-ink-faint mt-1 font-mono">
            Supports PDF · up to {maxFiles} files
          </p>
        </div>
      )}
    </div>
  );
}
