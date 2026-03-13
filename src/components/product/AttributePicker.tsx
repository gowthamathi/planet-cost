"use client";

import type { AttributeDefinition, UserAttributes } from "@/lib/types";

interface AttributePickerProps {
  attributes: AttributeDefinition[];
  values: UserAttributes;
  onChange: (values: UserAttributes) => void;
}

export function AttributePicker({
  attributes,
  values,
  onChange,
}: AttributePickerProps) {
  const handleChange = (id: string, value: string | number | boolean) => {
    onChange({ ...values, [id]: value });
  };

  return (
    <div className="space-y-4">
      {attributes.map((attr) => (
        <div key={attr.id}>
          <label className="block text-sm font-medium text-text-primary mb-1.5">
            {attr.label}
          </label>
          {attr.type === "select" && attr.options && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {attr.options.map((opt) => {
                const isSelected = values[attr.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => handleChange(attr.id, opt.value)}
                    className={`text-left px-3 py-2.5 rounded-xl border text-sm transition-all ${
                      isSelected
                        ? "border-planet-500 bg-planet-50 text-planet-900 ring-1 ring-planet-500"
                        : "border-border-subtle bg-white text-text-secondary hover:border-gray-300"
                    }`}
                  >
                    <span className={isSelected ? "font-medium" : ""}>
                      {opt.label}
                    </span>
                    {opt.description && (
                      <span className="block text-xs opacity-60 mt-0.5">
                        {opt.description}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
          {attr.type === "toggle" && (
            <button
              onClick={() => handleChange(attr.id, !values[attr.id])}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                values[attr.id] ? "bg-planet-500" : "bg-gray-200"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  values[attr.id] ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
