/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @next/next/no-img-element */
"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  FileSpreadsheet,
  FileText,
  ImageIcon,
  Pencil,
  Plus,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type DocumentAcceptPreset =
  | "all"
  | "image"
  | "document"
  | "spreadsheet"
  | "pdf"
  | "word"
  | "excel"
  | "csv"
  | "jpg"
  | "png"
  | "webp"
  | "svg";

const ACCEPT_PRESET_MAP: Record<
  DocumentAcceptPreset,
  { accept: string; label: string }
> = {
  all: {
    accept: "image/*,application/pdf,.doc,.docx,.xls,.xlsx,.csv",
    label: "Images, PDF, Word, Excel",
  },
  image: {
    accept: "image/*",
    label: "Images",
  },
  document: {
    accept: "application/pdf,.doc,.docx",
    label: "PDF & Word",
  },
  spreadsheet: {
    accept: ".xls,.xlsx,.csv",
    label: "Excel & CSV",
  },
  pdf: {
    accept: "application/pdf,.pdf",
    label: "PDF",
  },
  word: {
    accept:
      ".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    label: "Word",
  },
  excel: {
    accept:
      ".xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    label: "Excel",
  },
  csv: {
    accept: ".csv,text/csv",
    label: "CSV",
  },
  jpg: {
    accept: "image/jpeg,.jpg,.jpeg",
    label: "JPG",
  },
  png: {
    accept: "image/png,.png",
    label: "PNG",
  },
  webp: {
    accept: "image/webp,.webp",
    label: "WebP",
  },
  svg: {
    accept: "image/svg+xml,.svg",
    label: "SVG",
  },
};

interface FileMeta {
  value: string;
  name: string;
  size?: number;
  type: string;
}

interface DocumentInputProps {
  title?: string;
  multiple?: boolean;
  value?: string | string[] | null;
  onChange: (value: string | string[] | null) => void;
  accept?: DocumentAcceptPreset | DocumentAcceptPreset[];
  maxSizeMB?: number;
  hasError?: boolean;
  showInfo?: boolean;
}

function resolveAcceptConfig(
  accept: DocumentAcceptPreset | DocumentAcceptPreset[] = "all",
): { acceptAttr: string; labelText: string } {
  const presets = Array.isArray(accept) ? accept : [accept];
  const uniquePresets = Array.from(new Set(presets));

  const acceptAttr = uniquePresets
    .map((key) => ACCEPT_PRESET_MAP[key]?.accept)
    .filter(Boolean)
    .join(",");

  const labelText = uniquePresets
    .map((key) => ACCEPT_PRESET_MAP[key]?.label)
    .filter(Boolean)
    .join(", ");

  return {
    acceptAttr: acceptAttr || ACCEPT_PRESET_MAP.all.accept,
    labelText: labelText || ACCEPT_PRESET_MAP.all.label,
  };
}

function parseValueToMeta(val: string, prevMeta?: FileMeta): FileMeta {
  if (prevMeta && prevMeta.value === val) {
    return prevMeta;
  }

  if (val.startsWith("data:")) {
    const match = val.match(/^data:([^;]+);base64,/);
    const mime = match?.[1] || "application/octet-stream";
    const subType = mime.split("/")[1]?.split("+")[0]?.toUpperCase() || "FILE";
    const base64Part = val.split(",")[1] || "";
    const approxBytes = Math.round((base64Part.length * 3) / 4);

    const friendlyName = mime.startsWith("image/")
      ? `Uploaded Image (${subType})`
      : mime === "application/pdf"
        ? "Uploaded Document (PDF)"
        : `Uploaded File (${subType})`;

    return {
      value: val,
      name: friendlyName,
      size: approxBytes,
      type: mime,
    };
  }

  const cleanPath = val.split("?")[0] || val;
  const segments = cleanPath.split("/");
  const fileName = segments[segments.length - 1] || "document";
  const ext = fileName.includes(".")
    ? fileName.split(".").pop()?.toLowerCase() || ""
    : "";

  let type = "application/octet-stream";
  if (["jpg", "jpeg", "png", "gif", "webp", "svg", "avif"].includes(ext)) {
    type = `image/${ext === "jpg" ? "jpeg" : ext}`;
  } else if (ext === "pdf") {
    type = "application/pdf";
  } else if (["xlsx", "xls", "csv"].includes(ext)) {
    type = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  } else if (["doc", "docx"].includes(ext)) {
    type =
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  }

  return {
    value: val,
    name: fileName,
    type,
  };
}

export function DocumentInput({
  title,
  multiple = false,
  value,
  onChange,
  accept = "all",
  maxSizeMB = 5,
  hasError,
  showInfo = false,
}: DocumentInputProps) {
  const [items, setItems] = useState<FileMeta[]>([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const editInputRef = useRef<HTMLInputElement>(null);
  const editingIndexRef = useRef<number | null>(null);

  const { acceptAttr, labelText } = useMemo(
    () => resolveAcceptConfig(accept),
    [accept],
  );

  const convertFileToMeta = (file: File): Promise<FileMeta> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        resolve({
          value: reader.result as string,
          name: file.name,
          size: file.size,
          type: file.type || "application/octet-stream",
        });
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFiles = useCallback(
    async (acceptedFiles: File[], replaceIndex?: number) => {
      const validFiles = acceptedFiles.filter(
        (f) => f.size <= maxSizeMB * 1024 * 1024,
      );

      if (validFiles.length === 0) return;

      try {
        const converted = await Promise.all(
          validFiles.map((file) => convertFileToMeta(file)),
        );

        if (multiple) {
          const currentVals = Array.isArray(value) ? value : [];
          const currentItems = currentVals.map((currentValue) =>
            parseValueToMeta(
              currentValue,
              items.find((item) => item.value === currentValue),
            ),
          );
          const nextItems = [...currentItems];

          if (
            replaceIndex !== undefined &&
            replaceIndex >= 0 &&
            replaceIndex < nextItems.length
          ) {
            nextItems.splice(replaceIndex, 1, converted[0]);
          } else {
            nextItems.push(...converted);
          }

          const nextVals = nextItems.map((item) => item.value);
          setItems(nextItems);
          onChange(nextVals);
        } else {
          const target = converted[0] || null;
          setItems(target ? [target] : []);
          onChange(target ? target.value : null);
        }
      } catch (error) {
        console.error("Failed to convert files to base64", error);
      }
    },
    [multiple, value, items, onChange, maxSizeMB],
  );

  const openAddPicker = () => inputRef.current?.click();

  const openEditPicker = (index: number) => {
    editingIndexRef.current = index;
    if (editInputRef.current) {
      editInputRef.current.value = "";
      editInputRef.current.click();
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const onDragLeave = () => setIsDragActive(false);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length) handleFiles(droppedFiles);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length) handleFiles(selected);
    e.target.value = "";
  };

  const onEditInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    const editingIndex = editingIndexRef.current;
    editingIndexRef.current = null;
    if (selected.length && editingIndex !== null) {
      handleFiles(selected, editingIndex);
    }
    e.target.value = "";
  };

  useEffect(() => {
    if (!value || (Array.isArray(value) && value.length === 0)) {
      setItems([]);
      if (inputRef.current) inputRef.current.value = "";
    } else if (Array.isArray(value)) {
      setItems((prev) =>
        value.map((v) =>
          parseValueToMeta(
            v,
            prev.find((p) => p.value === v),
          ),
        ),
      );
    } else if (typeof value === "string") {
      setItems((prev) => [
        parseValueToMeta(
          value,
          prev.find((p) => p.value === value),
        ),
      ]);
    }
  }, [value]);

  const removeFile = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();

    if (multiple && Array.isArray(value)) {
      const nextVals = value.filter((_, i) => i !== index);
      const nextItems = items.filter((_, i) => i !== index);
      setItems(nextItems);
      onChange(nextVals.length > 0 ? nextVals : null);
    } else {
      setItems([]);
      onChange(null);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const clearAllFiles = (e: React.MouseEvent) => {
    e.stopPropagation();
    setItems([]);
    onChange(null);
    if (inputRef.current) inputRef.current.value = "";
    if (editInputRef.current) editInputRef.current.value = "";
  };

  const hasFiles = items.length > 0;
  const singleItem = !multiple && items[0];

  const isImageItem = (item: FileMeta) =>
    item.type.startsWith("image/") ||
    item.value.startsWith("data:image/") ||
    /\.(png|jpe?g|gif|webp|svg|avif)(\?|$)/i.test(item.value);

  const renderFileIcon = (type: string, name: string) => {
    if (type.startsWith("image/"))
      return <ImageIcon className="size-6 text-primary" />;
    if (
      type.includes("excel") ||
      type.includes("spreadsheet") ||
      name.endsWith(".xlsx") ||
      name.endsWith(".xls") ||
      name.endsWith(".csv")
    ) {
      return <FileSpreadsheet className="size-6 text-success" />;
    }
    if (
      type.includes("word") ||
      type.includes("document") ||
      name.endsWith(".docx") ||
      name.endsWith(".doc")
    ) {
      return <FileText className="size-6 text-info" />;
    }
    return <FileText className="size-6 text-primary" />;
  };

  return (
    <div className="min-w-0 space-y-2">
      {title && (
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </label>
      )}

      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => {
          if (!hasFiles) openAddPicker();
        }}
        className={cn(
          "relative w-full min-w-0 overflow-hidden rounded-3xl border-2 border-dashed transition-all duration-300",
          isDragActive
            ? "scale-[1.01] border-primary bg-primary/10"
            : hasFiles && multiple
              ? "cursor-default border-border bg-secondary/20"
              : "cursor-pointer border-border/80 shadow-xs hover:border-primary/50 hover:bg-muted/50",
          "group-data-[invalid=true]/field:border-destructive group-data-[invalid=true]/field:bg-destructive/5 group-data-[invalid=true]/field:hover:border-destructive",
          "aria-invalid:border-destructive aria-invalid:bg-destructive/5 aria-invalid:hover:border-destructive",
          hasError &&
            "border-destructive bg-destructive/5 hover:border-destructive",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          multiple={multiple}
          accept={acceptAttr}
          className="hidden"
          onChange={onInputChange}
        />
        <input
          ref={editInputRef}
          type="file"
          accept={acceptAttr}
          className="hidden"
          onChange={onEditInputChange}
        />

        {!hasFiles && (
          <div className="flex flex-col items-center justify-center p-6 text-center sm:p-8">
            <div
              className={cn(
                "mb-3 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-inner transition-transform hover:scale-105",
                "group-data-[invalid=true]/field:bg-destructive/10 group-data-[invalid=true]/field:text-destructive",
                hasError && "bg-destructive/10 text-destructive",
              )}
            >
              <UploadCloud className="size-7" />
            </div>
            <p className="text-sm font-semibold text-foreground">
              {isDragActive
                ? "Drop document here..."
                : "Drag & drop file or click"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Supports {labelText} (Max {maxSizeMB}MB)
            </p>
          </div>
        )}

        {!multiple && singleItem && (
          <div className="relative flex w-full min-w-0 max-w-full items-center gap-3 overflow-hidden rounded-3xl border border-border bg-card p-4 shadow-xs">
            <div className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted">
              {isImageItem(singleItem) ? (
                <img
                  src={singleItem.value}
                  alt="Preview"
                  className="size-full object-cover"
                />
              ) : (
                renderFileIcon(singleItem.type, singleItem.name)
              )}
            </div>

            <div className="min-w-0 flex-1 overflow-hidden pr-8">
              <p
                className="w-0 min-w-full truncate text-sm font-semibold text-foreground"
                title={singleItem.name}
              >
                {singleItem.name}
              </p>
              <p className="mt-0.5 w-0 min-w-full truncate font-mono text-xs text-muted-foreground">
                {typeof singleItem.size === "number"
                  ? `${(singleItem.size / 1024).toFixed(1)} KB — `
                  : ""}
                Click to change file
              </p>
            </div>

            <Button
              variant="outline-destructive"
              size="icon-xs"
              onClick={(e) => removeFile(0, e)}
              className="absolute top-3 right-3 z-10 shrink-0 rounded-full shadow-sm"
              title="Delete Document"
              aria-label="Delete Document"
            >
              <Trash2 />
            </Button>

            <div
              className="absolute inset-0 z-0 cursor-pointer"
              onClick={() => inputRef.current?.click()}
            />
          </div>
        )}

        {multiple && (
          <div className="min-w-0 p-2.5 sm:p-5">
            {hasFiles && (
              <div className="mb-2.5 flex items-center justify-between gap-2 px-1 sm:mb-4 sm:px-0">
                <span className="text-xs font-medium text-muted-foreground">
                  {items.length} file{items.length === 1 ? "" : "s"}
                </span>
                <Button
                  variant="ghost-destructive"
                  size="sm"
                  onClick={clearAllFiles}
                >
                  <Trash2 />
                  Delete All
                </Button>
              </div>
            )}

            <div className="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
              {items.map((item, idx) => {
                const isImage = isImageItem(item);

                return (
                  <div
                    key={`${item.value}-${idx}`}
                    className="group relative flex min-w-0 items-center overflow-hidden rounded-xl border border-border bg-card shadow-xs transition-all hover:border-primary/40 hover:shadow-md sm:flex-col sm:rounded-2xl"
                  >
                    <Button
                      variant="ghost"
                      onClick={() => openEditPicker(idx)}
                      className="group/item relative h-auto w-full min-w-0 flex-1 justify-start overflow-hidden rounded-none p-0 text-left font-normal whitespace-normal sm:flex-col sm:items-stretch"
                      aria-label={`Change ${item.name}`}
                      title="Click to change file"
                    >
                      <div className="group/preview relative m-2 flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted/40 sm:m-0 sm:aspect-video sm:size-auto sm:w-full sm:rounded-none">
                        {isImage ? (
                          <img
                            src={item.value}
                            alt=""
                            className="size-full object-cover transition-transform duration-300 sm:group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex flex-col items-center">
                            {renderFileIcon(item.type, item.name)}
                            <span className="mt-1 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                              {item.name.split(".").pop() || "FILE"}
                            </span>
                          </div>
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center bg-black/50 opacity-0 transition-opacity duration-200 sm:flex sm:group-hover/preview:opacity-100 sm:group-focus-visible/item:opacity-100"
                        >
                          <span className="inline-flex flex-col items-center gap-1 text-[11px] leading-tight font-medium text-white drop-shadow-sm">
                            <Pencil className="size-4" />
                            Click to change file
                          </span>
                        </div>
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col overflow-hidden p-2.5 text-xs sm:w-full sm:border-t sm:border-border">
                        <p
                          className="block w-full truncate font-medium text-foreground"
                          title={item.name}
                        >
                          {item.name}
                        </p>
                        {typeof item.size === "number" && (
                          <p className="mt-0.5 truncate font-mono text-[10px] text-muted-foreground">
                            {(item.size / 1024).toFixed(1)} KB
                          </p>
                        )}
                        <span className="mt-0.5 text-[10px] text-muted-foreground sm:hidden">
                          Click to change
                        </span>
                      </div>
                    </Button>

                    <Button
                      variant="outline-destructive"
                      size="icon-sm"
                      onClick={(e) => removeFile(idx, e)}
                      className="mr-2 shrink-0 rounded-full sm:absolute sm:top-2 sm:right-2 sm:z-20 sm:mr-0"
                      title="Delete File"
                      aria-label={`Delete ${item.name}`}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                );
              })}

              <Button
                variant="primary-secondary"
                onClick={(e) => {
                  e.stopPropagation();
                  openAddPicker();
                }}
                className="h-auto min-h-14 rounded-xl border-2 border-dashed sm:aspect-video sm:flex-col sm:rounded-2xl"
              >
                <Plus />
                <span>Add</span>
              </Button>
            </div>
          </div>
        )}
      </div>

      {showInfo && (
        <div className="flex min-w-0 items-center gap-1 text-xs text-muted-foreground">
          {multiple ? (
            <span className="truncate">
              Total files selected:{" "}
              <span className="font-medium text-foreground">
                {items.length} file{items.length === 1 ? "" : "s"}
              </span>
            </span>
          ) : (
            <>
              <span className="shrink-0">File selected:</span>
              <span
                className="min-w-0 flex-1 truncate font-medium text-foreground"
                title={singleItem ? singleItem.name : "No file selected"}
              >
                {singleItem ? singleItem.name : "No file selected"}
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
