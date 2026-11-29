"use client";
import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Image from "next/image";
import DynamicField from "./DynamicField";
import { formFields, schema, FormValues, FieldConfig } from "@/config/fields";

type Theme = {
  primaryColor?: string;
  background?: string;
  backgroundImage?: string; // ✅ Background image support
  logo?: string;
  title?: string;
  description?: string;
};

export default function AnimatedForm({
  theme,
  fields,
}: {
  theme?: Theme;
  fields?: FieldConfig[];
}) {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [submittingMessage, setSubmittingMessage] = useState("Submitting...");
  const [resetting, setResetting] = useState(false);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);
  const [showSuccessScreen, setShowSuccessScreen] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const [statusType, setStatusType] = useState<"success" | "error" | null>(
    null,
  );

  const { handleSubmit, control, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      studentId: "",
      collegeEmail: "",
      collegePassword: "",
      dob: "",
      phoneNumber: "",
      bmtxAccount: "no",
      bmtxEmail: "",
      bmtxPassword: "",
      oldCollegeEmail: "",
      oldCollegePassword: "",
    },
  });

  useEffect(() => {
    if (theme?.primaryColor)
      document.documentElement.style.setProperty(
        "--brand-primary",
        theme.primaryColor,
      );
    if (theme?.background)
      document.documentElement.style.setProperty(
        "--brand-bg",
        theme.background,
      );
  }, [theme?.primaryColor, theme?.background]);

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    setMessage(null);
    setStatusType(null);
    setProgress(0);
    setSubmittingMessage("Starting submission...");

    // Start progress simulation
    progressInterval.current = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 90) {
          return oldProgress; // Cap at 90% until real response
        }
        // Increase randomly between 1-5%
        const diff = Math.floor(Math.random() * 5) + 1;
        return Math.min(oldProgress + diff, 90);
      });
    }, 200);

    try {
      // // Console.log("start");
      const body = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        if (
          typeof File !== "undefined" &&
          typeof value === "object" &&
          "name" in value &&
          "type" in value
        ) {
          body.append(key, value);
        } else if (typeof value === "boolean") {
          body.append(key, value ? "true" : "false");
        } else if (value !== undefined && value !== null) {
          body.append(key, String(value));
        }
      });

      setSubmittingMessage("Uploading data...");

      const res = await fetch("/api/submit", { method: "POST", body });
      const json = await res.json();

      if (!res.ok) throw new Error(json.error || "Failed");

      // On success set progress to 100%
      setProgress(100);
      setSubmittingMessage("Finalizing...");

      // Small delay so user sees 100%
      await new Promise((res) => setTimeout(res, 500));

      setMessage("Submitted successfully!");
      setStatusType("success");
      reset({
        fullName: "",
        studentId: "",
        collegeEmail: "",
        collegePassword: "",
        dob: "",
        phoneNumber: "",
        bmtxAccount: "no",
        bmtxEmail: "",
        bmtxPassword: "",
        oldCollegeEmail: "",
        oldCollegePassword: "",
      });

      setShowSuccessScreen(true);

      // 🔁 Auto-close after 3 seconds (optional)
      // setTimeout(() => {
      //   setShowSuccessScreen(false);
      // }, 3000); // You can adjust the delay as needed
    } catch (e: any) {
      setMessage("Something went wrong");
      setStatusType("error");
    } finally {
      setSubmitting(false);
      setSubmittingMessage("Submitting...");
      setProgress(0);
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
        progressInterval.current = null;
      }
    }
  };

  const list = fields ?? formFields;

  return (
    <div
      className="min-h-screen max-w-screen flex items-center justify-center py-[-10] relative"
      style={{
        marginTop: "30px",
        backgroundImage: theme?.backgroundImage
          ? `url(${theme.backgroundImage})`
          : undefined,

        backgroundSize: "cover", // fits image without stretching
        backgroundRepeat: "no-repeat", // prevents tiling
        backgroundPosition: "center", // centers the image
      }}
    >
      {/* <AnimatePresence>
        {submitting && (
          <motion.div
            key="submitting-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm"
          >
            <div className="w-64">
              <CircularProgress
                variant="determinate"
                value={progress}
                size={60}
                color="success"
              />
              <div className="mt-6 h-3 w-full rounded-full bg-gray-300 overflow-hidden">
                <motion.div
                  className="h-full bg-[#002857]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.2 }}
                />
              </div>
              <div className="mt-4 text-center text-lg font-medium text-gray-700">
                {submittingMessage} {progress}%
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence> */}

      {/* ✅ Animated Status Popup */}
      {/* <AnimatePresence>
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
      </AnimatePresence> */}

      {/* <AnimatePresence>
        {showSuccessScreen && (
          <motion.div
            key="success-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-green-50 text-[#002857]"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center px-6"
            >
              <svg
                className="mx-auto mb-6 w-20 h-20 text-[#002857]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <h2 className="text-2xl font-bold mb-2">Success!</h2>
              <p className="text-sm">Your form was submitted successfully.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence> */}

      {/* {showSuccessScreen ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="w-full max-w-2xl text-center bg-white rounded-xl shadow-md p-10"
        >
          <div className="flex flex-col items-center">
            <svg
              className="w-20 h-20 text-[#002857] mb-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Thanks for submitting!
            </h2>
            <p className="text-gray-600 mb-6">
              We've received your response. Our team will review it shortly.
            </p>


            <Button
              variant="outlined"
              disabled={resetting}
              onClick={async () => {
                setResetting(true);

                // Optional delay for visual feedback
                await new Promise((res) => setTimeout(res, 500));

                reset({
                  fullName: "",
                  studentId: "",
                  collegeEmail: "",
                  collegePassword: "",
                  dob: "",
                  phoneNumber: "",
                  bmtxAccount: "no",
                  bmtxEmail: "",
                  bmtxPassword: "",
                  oldCollegeEmail: "",
                  oldCollegePassword: "",
                });

                setShowSuccessScreen(false);
                setFormKey((k) => k + 1);
                setResetting(false);
              }}
            >
              {resetting ? (
                <CircularProgress size={20} />
              ) : (
                "Submit another response"
              )}
            </Button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key={formKey}
          onSubmit={handleSubmit(onSubmit)}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-4xl w-full bg-white/80 backdrop-blur rounded-2xl shadow p-6 md:p-10 items-center"
        >
       
          <div className="flex flex-col  md:items-center mx-auto gap-3 mb-6">
            {theme?.logo && (
              <Image
                src={theme.logo}
                alt="Logo"
                width={200}
                height={48}
                className="rounded-md object-contain mx-auto"
              />
            )}
            <div className="text-center">
              <h1 className="text-xl md:text-3xl font-bold uppercase text-gray-900 p-4">
                {theme?.title || "Verification Form"}
              </h1>
              {theme?.description && (
                <p className="text-sm text-gray-700">{theme.description}</p>
              )}
            </div>
          </div>

  
          {list.map((field, idx) => (
            <motion.div
              key={field.name}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.06 }}
            >
              <DynamicField field={field} control={control} />
            </motion.div>
          ))}

          <div className="mt-6 flex w-full items-center gap-4">
            <Button
              type="submit"
              variant="contained"
              disabled={submitting}
              style={{
                color: "#3bb34a",
                border: "2px solid #3bb34a",
                backgroundColor: "#ffffff",
                margin: "auto",
                fontWeight: "bold",
                padding: "10px 24px",
                fontSize: "0.9rem",
              }}
            >
              {submitting ? <CircularProgress size={20} /> : "Submit"}
            </Button>
          </div>
        </motion.form>
      )} */}
    </div>
  );
}
