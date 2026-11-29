"use client";

import { useEffect, useRef, useState } from "react";
import { Image as ImageIcon, Upload, X } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

type Mode = "upload" | "url";

interface AppImagePreviewProps {
  urlValue?: string;
  file?: File;
  onUrlChange: (value: string) => void;
  onFileChange: (file: File | undefined) => void;
  label?: string;
  id?: string;
  alt?: string;
  error?: string;
  fit?: "cover" | "contain";
  accept?: string;
}

export default function AppImagePreview({
  urlValue = "",
  file,
  onUrlChange,
  onFileChange,
  label = "Image",
  id = "image-url",
  alt = "Preview",
  error,
  fit = "contain",
  accept = "image/jpeg,image/png,image/webp,image/svg+xml",
}: AppImagePreviewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<Mode>(urlValue ? "url" : "upload");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [urlFailed, setUrlFailed] = useState(false);

  // Syncs and frees the local preview URL when `file` changes or the component unmounts
  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  function openPicker() {
    fileInputRef.current?.click();
  }

  function pickFile(selected?: File) {
    if (!selected || !selected.type.startsWith("image/")) return;

    setUrlFailed(false);
    onUrlChange(""); // one source only: file replaces the URL
    onFileChange(selected);
  }

  function removeFile() {
    setPreviewUrl(null);
    onFileChange(undefined);
  }

  function removeImage() {
    setUrlFailed(false);
    if (file) removeFile();
    if (urlValue) onUrlChange("");
  }

  // One shared preview: the file wins, otherwise the URL
  const imageSrc = file ? previewUrl : urlValue && !urlFailed ? urlValue : null;

  return (
    <div className="space-y-3">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
      </Label>

      {/* Mode switch */}
      <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
        <Button
          type="button"
          variant={mode === "upload" ? "default" : "ghost"}
          onClick={() => setMode("upload")}
        >
          Upload
        </Button>
        <Button
          type="button"
          variant={mode === "url" ? "default" : "ghost"}
          onClick={() => setMode("url")}
        >
          URL
        </Button>
      </div>

      {/* URL input */}
      {mode === "url" && (
        <Input
          id={id}
          type="url"
          placeholder="https://example.com/image.jpg"
          value={urlValue}
          aria-invalid={!!error}
          onChange={(e) => {
            setUrlFailed(false);
            if (file) removeFile(); // one source only: URL replaces the file
            onUrlChange(e.target.value);
          }}
        />
      )}

      {/* Shared preview */}
      <div
        className="relative aspect-4/3 w-full overflow-hidden rounded-xl border border-dashed border-border bg-muted/50"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          pickFile(e.dataTransfer.files[0]);
        }}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={alt}
            onClick={file ? openPicker : undefined}
            onError={() => {
              if (!file) setUrlFailed(true);
            }}
            className={`h-full w-full ${
              fit === "cover" ? "object-cover" : "object-contain p-2"
            } ${file ? "cursor-pointer" : ""}`}
          />
        ) : mode === "upload" ? (
          <button
            type="button"
            onClick={openPicker}
            className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-muted-foreground"
          >
            <Upload className="size-8 opacity-50" />
            <span className="text-xs">Click or drop an image here</span>
          </button>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-1.5 text-muted-foreground">
            <ImageIcon className="size-8 opacity-50" />
            <span className="text-xs">
              {urlFailed ? "Couldn't load this image" : "No image provided"}
            </span>
          </div>
        )}

        {imageSrc && (
          <Button
            type="button"
            variant="outline"
            aria-label="Remove image"
            onClick={removeImage}
            className="absolute right-2 top-2 h-7 w-7 rounded-full p-0"
          >
            <X className="size-4" />
          </Button>
        )}
      </div>

      {error && <p className="text-xs text-destructive">{error}</p>}

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          pickFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </div>
  );
}