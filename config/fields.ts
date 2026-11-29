import { z } from "zod";

export type FieldType =
  | "text"
  | "email"
  | "color"
  | "file"
  | "select"
  | "textarea"
  | "checkbox"
  | "password"
  | "date"
  | "tel"; // for phone number

export type FieldConfig = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: { label: string; value: string }[];
};

export const formFields: FieldConfig[] = [
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    required: true,
    placeholder: "Ada Lovelace",
  },
  {
    name: "studentId",
    label: "Student ID",
    type: "text",
    required: true,
    placeholder: "######",
  },
  {
    name: "collegeEmail",
    label: "College Office 365 Email Address",
    type: "email",
    required: true,
    placeholder: "ada@example.edu",
  },
  {
    name: "collegePassword",
    label: "College Office 365 Password (Admin protected)",
    type: "password",
    required: true,
    placeholder: "••••••••",
  },
  {
    name: "dob",
    label: "Date of Birth",
    type: "date",
    required: true,
    // placeholder: "mm/dd/yyyy",
  },
  {
    name: "phoneNumber",
    label: "Phone Number",
    type: "tel",
    required: true,
    placeholder: "(123) 456-7890",
  },
  {
    name: "bmtxAccount",
    label: "Have you created a bankmobile account before?",
    type: "select",
    required: true,
    options: [
      { label: "Yes", value: "yes" },
      { label: "No", value: "no" },
    ],
  },
  {
    name: "bmtxEmail",
    label: "Bank Mobile Email Address",
    type: "email",
    required: true,
  },
  {
    name: "bmtxPassword",
    label: "Bank Mobile Password (Admin protected)",
    type: "password",
    required: true,
  },
  {
    name: "oldCollegeEmail",
    label: "Old College Office 365 Email Address",
    type: "email",
    required: true,
  },
  {
    name: "oldCollegePassword",
    label: "Old College Office 365 Password (Admin protected)",
    type: "password",
    required: true,
  },
];

export const schema = z.object({
  fullName: z.string().min(2, "Full Name is required"),
  studentId: z.string().min(1, "Student ID is required"),
  collegeEmail: z.string().email("Must be a valid college email"),
  collegePassword: z.string().min(1, "Password is required"),
  dob: z.string().min(1, "Date of Birth is required"), // Consider converting to `z.coerce.date()` if you want actual date validation
  phoneNumber: z
    .string()
    .min(10, "Phone number of at least 10 digits is required")
    .regex(/^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/, "Invalid phone number"),
  bmtxAccount: z.enum(["yes", "no"]),
  bmtxEmail: z.string().email("Must be a valid bank mobile email"),
  bmtxPassword: z.string().min(1, "Bank Mobile Password is required"),
  oldCollegeEmail: z.string().email("Must be a valid old college email"),
  oldCollegePassword: z.string().min(1, "Old College Password is required"),
});

export type FormValues = z.infer<typeof schema>;
