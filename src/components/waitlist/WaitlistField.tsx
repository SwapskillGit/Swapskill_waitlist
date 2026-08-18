import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { FieldConfig, FieldValue } from "@/lib/waitlist-config";

interface Props {
  field: FieldConfig;
  value: FieldValue | undefined;
  error?: string;
  /** value of the field this one depends on (e.g. selected state for city) */
  dependencyValue?: FieldValue | undefined;
  onChange: (value: FieldValue) => void;
}

export function WaitlistField({ field, value, error, dependencyValue, onChange }: Props) {
  const id = `wl-${field.name}`;
  const describedBy = error ? `${id}-error` : undefined;

  const dependencyKey = typeof dependencyValue === "string" ? dependencyValue : "";
  const options = field.optionsBy ? (field.optionsBy[dependencyKey] ?? []) : (field.options ?? []);
  const locked = !!field.dependsOn && !dependencyKey && field.type === "select";

  const [custom, setCustom] = useState("");
  const selectedValues = Array.isArray(value) ? value : [];
  const allOptions: string[] = [...options, ...selectedValues.filter((v) => !options.includes(v))];
  const addCustom = () => {
    const next = custom.trim();
    if (!next || selectedValues.includes(next)) {
      setCustom("");
      return;
    }
    onChange([...selectedValues, next]);
    setCustom("");
  };

  return (
    <div className={cn("space-y-2", field.full && "sm:col-span-2")}>
      <Label htmlFor={id} className="text-sm font-medium">
        {field.label}
        {field.required ? <span className="text-destructive"> *</span> : null}
      </Label>
      {field.help ? <p className="text-xs text-muted-foreground">{field.help}</p> : null}

      {field.type === "textarea" ? (
        <Textarea
          id={id}
          value={typeof value === "string" ? value : ""}
          placeholder={field.placeholder}
          rows={4}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className="rounded-xl"
          onChange={(e) => onChange(e.target.value)}
        />
      ) : field.type === "select" ? (
        <Select
          value={typeof value === "string" ? value : ""}
          disabled={locked}
          onValueChange={onChange}
        >
          <SelectTrigger
            id={id}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            className="h-11 rounded-xl"
          >
            <SelectValue
              placeholder={
                locked
                  ? `Select ${field.dependsOn} first`
                  : `Select ${field.label.replace(/ \(optional\)$/, "").toLowerCase()}`
              }
            />
          </SelectTrigger>
          <SelectContent className="max-h-72">
            {options.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : field.type === "combobox" ? (
        <>
          <Input
            id={id}
            list={`${id}-options`}
            value={typeof value === "string" ? value : ""}
            placeholder={field.placeholder}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            className="h-11 rounded-xl"
            onChange={(e) => onChange(e.target.value)}
          />
          <datalist id={`${id}-options`}>
            {options.map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
        </>
      ) : field.type === "multiselect" ? (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2" id={id} aria-describedby={describedBy}>
            {allOptions.map((option) => {
              const selected = Array.isArray(value) && value.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    const current = Array.isArray(value) ? value : [];
                    onChange(selected ? current.filter((v) => v !== option) : [...current, option]);
                  }}
                  className={cn(
                    "rounded-full border px-3.5 py-2 text-sm transition-colors",
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/50",
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {field.allowCustom ? (
            <div className="flex gap-2">
              <Input
                value={custom}
                placeholder="Add your own..."
                className="h-10 rounded-xl"
                onChange={(e) => setCustom(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustom();
                  }
                }}
              />
              <Button
                type="button"
                variant="outline"
                className="h-10 rounded-xl"
                onClick={addCustom}
              >
                Add
              </Button>
            </div>
          ) : null}
        </div>
      ) : (
        <Input
          id={id}
          type={field.type === "number" ? "text" : field.type}
          inputMode={field.type === "number" ? "numeric" : undefined}
          value={typeof value === "string" ? value : ""}
          placeholder={field.placeholder}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className="h-11 rounded-xl"
          onChange={(e) => onChange(e.target.value)}
        />
      )}

      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
