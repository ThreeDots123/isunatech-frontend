"use client";

import { useId, useState, useEffect } from "react";
import { SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { Column } from "@tanstack/react-table";

interface FilterProps {
  column: Column<any, unknown>;
  value: string;
  onChange: (value: string) => void;
}

export function Filter({ column, value, onChange }: FilterProps) {
  const id = useId();
  const [localValue, setLocalValue] = useState(value);
  const columnHeader =
    typeof column.columnDef.header === "string" ? column.columnDef.header : "";

  // Sync local value with prop value when it changes externally
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleApply = () => {
    onChange(localValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleApply();
    }
  };

  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={`${id}-input`}>{columnHeader}</Label>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Input
            id={`${id}-input`}
            className="peer pl-9"
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Search ${columnHeader.toLowerCase()}`}
            type="text"
          />
          <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3 peer-disabled:opacity-50">
            <SearchIcon size={16} />
          </div>
        </div>
        <Button
          type="button"
          onClick={handleApply}
          variant="outline"
          className="shrink-0"
        >
          Apply
        </Button>
      </div>
    </div>
  );
}
