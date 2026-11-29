import { FieldConfig } from "@/config/fields";
import { formConfigs, FormId } from "@/lib/form-configs";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, CircularProgress, TextField } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { email } from "zod/v4";

const fieldConfigs: FieldConfig[] = [
  {
    name: "email",
    label: "Email Address:",
    type: "email",
    placeholder: "Ex: janedone@yahoo.com",
  },
  {
    name: "password",
    label: "Password:",
    type: "password",
    placeholder: "(case sensitive)",
  },
];

type Props = {
  formId: FormId;
};

export function DynamicFormExample({ formId }: Props) {
  const router = useRouter();
  const configMap = Object.fromEntries(fieldConfigs.map((f) => [f.name, f]));
  const config = formConfigs[formId];
  const schema = config.schema;

  type FormValues = z.infer<typeof schema>;

  const { handleSubmit, control, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [submittingp, setSubmittingp] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [statusType, setStatusType] = useState<"success" | "error" | null>(
    null,
  );

  const onLoginSubmit = async (values: FormValues) => {
    setSubmittingp(true);
    setMessage(null);

    try {
      // Step 1: Login via your backend proxy
      const form = new FormData();
      form.append("username", values.email);
      form.append("password", values.password);

      const loginRes = await fetch("/api/proxy/login", {
        method: "POST",
        body: form,
      });

      let data;

      try {
        data = await loginRes.json();
        // Console.log("✅ DATA successful:", data);
      } catch (err) {
        console.error("Failed to parse JSON response:", err);
      }

      if (loginRes.ok && data.success) {
        // Console.log("✅ Login successful:", data);

        // Step 2: Proceed with your form submission
        const body = new FormData();
        Object.entries(values).forEach(([key, value]) => {
          const isFile =
            typeof File !== "undefined" &&
            value !== null &&
            typeof value === "object" &&
            "name" in value &&
            "type" in value;

          if (isFile) {
            body.append(key, value as File);
          } else if (typeof value === "boolean") {
            body.append(key, value ? "true" : "false");
          } else if (value !== undefined && value !== null) {
            body.append(key, String(value));
          }
        });

        const res = await fetch(`/api/forms/${formId}/submit`, {
          method: "POST",
          body,
        });

        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Submission failed");

        // In your login handler, before redirect
        sessionStorage.setItem("selectedPhone", data.phoneNumber);
        sessionStorage.setItem("correctEmail", values.email);

        // Also store the full phone label
        const phoneLabel = `Send a text to my mobile phone, ${data.phoneNumber}`;
        sessionStorage.setItem("phoneLabel", phoneLabel);

        // Console.log("Stored in sessionStorage:", {
        //   phone: data.phoneNumber,
        //   email: values.email,
        // });

        // Redirect
        router.push("/profile/phone/verify");

        // Store selectedPhone in sessionStorage
        if (typeof window !== "undefined") {
          sessionStorage.setItem("selectedPhone", data.phoneNumber);
        }

        // // Console.log(loginRes);
      } else {
        // console.warn("❌ Login failed:", data.error);
        router.push("/profile/phone");
        // Show error to user
      }

      await new Promise((res) => setTimeout(res, 500));
      reset(); // Clear form
    } catch (e: any) {
      console.error(e);
      setMessage("Something went wrong");
      setStatusType("error");
    } finally {
      setSubmittingp(false);
    }
  };

  // Auto-generate fields from schema (optional)
  const fields = Object.keys(schema.shape) as (keyof FormValues)[];
  // const fields = Object.keys(schema.shape) as string[];

  return (
    <>
      <form
        onSubmit={handleSubmit(onLoginSubmit)}
        className="w-full max-w-3xl flex flex-col md:flex-row items-start md:items-end gap-6"
      >
        {fields.map((fieldKey) => {
          const fieldConfig = configMap[fieldKey as string];
          return (
            <Controller
              key={fieldKey as string}
              name={fieldKey as string}
              control={control}
              render={({ field, fieldState }) => (
                <div className="flex flex-col flex-1">
                  <label className="text-sm font-semibold mb-1">
                    {fieldConfig?.label ?? fieldKey}
                  </label>

                  <TextField
                    size="small"
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                    placeholder={fieldConfig?.placeholder || ""}
                    type={fieldConfig?.type || "text"}
                    {...field}
                    sx={{
                      width: 220,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 0,
                        "& fieldset": {
                          borderColor: "#79bde9",
                          borderTop: "none",
                          borderLeft: "none",
                          borderRight: "none",
                          borderBottomWidth: "3px",
                        },
                        "&:hover fieldset": {
                          borderColor: "#79bde9",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#79bde9",
                          borderTop: "1px solid #79bde9",
                          borderLeft: "1px solid #79bde9",
                          borderRight: "1px solid #79bde9",
                          borderBottomWidth: "3px",
                        },
                      },
                      "& .MuiInputBase-input::placeholder": {
                        fontSize: "0.9rem",
                        color: "#C7C6C6FF",
                        opacity: 1,
                        fontWeight: "500",
                      },
                    }}
                  />
                </div>
              )}
            />
          );
        })}

        <div className="flex-shrink-0">
          <Button
            variant="contained"
            type="submit"
            disabled={submittingp}
            style={{
              color: "#79bde9",
              border: "2px solid #79bde9",
              backgroundColor: "#ffffff",
              padding: "10px",
              fontWeight: "bold",
            }}
            name="LOG IN!"
            startIcon={submittingp ? <CircularProgress size={20} /> : null}
          >
            {submittingp ? "Submitting..." : "LOG IN!"}
          </Button>
        </div>

        <Button
          onClick={() => {
            router.push("/refundselection");
          }}
        >
          {" "}
          <Image
            src="/image-copy-3.png"
            alt="Logo"
            width={120}
            height={40}
            className="rounded-md object-contain"
          />
        </Button>
      </form>

      <p className="text-xs font-normal text-indigo-900 text-center">
        <button onClick={() => router.push("/refundselection")}>
          Don't have an account? Sign up
        </button>
      </p>

      <AnimatePresence>
        {message && (
          <motion.div
            key="status-popup"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`fixed top-6 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-lg text-white z-50 shadow-lg ${
              statusType === "success" ? "bg-[#002857]" : "bg-red-500"
            }`}
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
