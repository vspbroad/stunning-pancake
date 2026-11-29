"use client";

import { Controller, Control } from "react-hook-form";
import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import MenuItem from "@mui/material/MenuItem";
import { FieldConfig, FormValues } from "@/config/fields";

export default function DynamicField({
  field,
  control,
}: {
  field: FieldConfig;
  control: Control<FormValues>;
}) {
  return (
    <Controller
      name={field.name as keyof FormValues}
      control={control}
      defaultValue=""
      render={({ field: rhf, fieldState }) => {
        const error = !!fieldState.error;
        const helperText = fieldState.error?.message;

        const renderLabel = () => (
          <label className="block text-sm font-medium mb-1">
            {field.label}
          </label>
        );

        switch (field.type) {
          case "file":
            return (
              <div className="flex flex-col gap-2 my-2">
                {/* <label className="text-sm font-medium">{field.label}</label>
                 */}
                {renderLabel()}
                <input
                  type="file"
                  onChange={(e) => rhf.onChange(e.target.files?.[0] ?? null)}
                  className="block"
                />
              </div>
            );

          case "color":
            return (
              <div className="flex items-center gap-3 my-2">
                {/* <label className="text-sm font-medium">{field.label}</label> */}
                {renderLabel()}
                <input
                  type="color"
                  value={rhf.value}
                  onChange={(e) => rhf.onChange(e.target.value)}
                />
              </div>
            );

          case "select":
            return (
              <>
                {renderLabel()}
                <TextField
                  select
                  fullWidth
                  label={field.label}
                  value={rhf.value ?? ""}
                  onChange={rhf.onChange}
                  margin="normal"
                  error={error}
                  helperText={helperText}
                >
                  {(field.options ?? []).map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </MenuItem>
                  ))}
                </TextField>
              </>
            );

          case "textarea":
            return (
              <>
                {renderLabel()}
                <TextField
                  label={field.label}
                  fullWidth
                  multiline
                  minRows={4}
                  margin="normal"
                  error={error}
                  helperText={helperText}
                  placeholder={field.placeholder}
                  {...rhf}
                />
              </>
            );

          case "checkbox":
            return (
              <>
                {renderLabel()}
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={!!rhf.value}
                      onChange={(e) => rhf.onChange(e.target.checked)}
                    />
                  }
                  label={field.label}
                />
              </>
            );

          // For text-like inputs (text, email, password, date, tel)
          case "text":
          case "email":
          case "password":
          case "date":
          case "tel":
            return (
              <>
                {renderLabel()}
                <TextField
                  type={field.type}
                  // label={field.label}
                  fullWidth
                  margin="normal"
                  error={error}
                  helperText={helperText}
                  placeholder={field.placeholder}
                  {...rhf}
                />
              </>
            );

          default:
            return (
              <>
                {renderLabel()}
                <TextField
                  label={field.label}
                  fullWidth
                  margin="normal"
                  error={error}
                  helperText={helperText}
                  placeholder={field.placeholder}
                  type="text"
                  {...rhf}
                />
              </>
            );
        }
      }}
    />
  );
}
