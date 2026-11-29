"use client";

import React, { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import "../css/ng-styles/main.css";
import "../css/activation.css";
import "../css/activateNew.css";
import "../css/animate.css";

export default function Page() {
  const router = useRouter();

  // ─── State ──────────────────────────────────────────────────────────────
  const [showOverlayMenu, setShowOverlayMenu] = useState(false);
  const [schoolName, setSchoolName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [schoolEmail, setSchoolEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [schoolError, setSchoolError] = useState(false);

  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "submitting" | "waiting_approval" | "success" | "error"
  >("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const [requestId, setRequestId] = useState<string | null>(null);

  // Polling interval reference
  const pollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // ─── Refs for scrolling ────────────────────────────────────────────────
  const codeEntryRef = useRef<HTMLDivElement>(null);
  const whatIsRefundRef = useRef<HTMLDivElement>(null);
  const partnerSchoolsRef = useRef<HTMLDivElement>(null);
  const aboutUsRef = useRef<HTMLDivElement>(null);

  // ─── Cleanup polling on unmount ──────────────────────────────────────
  useEffect(() => {
    return () => {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
        pollIntervalRef.current = null;
      }
    };
  }, []);

  // ─── Handlers ──────────────────────────────────────────────────────────
  const toggleShowOverlayMenu = () => setShowOverlayMenu((v) => !v);

  const scrollToSection = (section: string) => {
    setShowOverlayMenu(false);
    const refMap: Record<string, React.RefObject<HTMLDivElement | null>> = {
      codeEntry: codeEntryRef,
      "what-is-a-refund": whatIsRefundRef,
      "partner-schools": partnerSchoolsRef,
      "about-us": aboutUsRef,
    };
    const target = refMap[section];
    if (target?.current) {
      target.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const goToLogin = () => {
    router.push("/");
  };

  // ── Poll for decision ──────────────────────────────────────────────────
  const pollStatus = async (id: string) => {
    try {
      const res = await fetch(`/api/verify/status?requestId=${id}`);
      const data = await res.json();
      if (data.status === "approved") {
        // Stop polling, show success
        if (pollIntervalRef.current) {
          clearInterval(pollIntervalRef.current);
          pollIntervalRef.current = null;
        }
        sessionStorage.setItem(
          "verifyData",
          JSON.stringify({
            schoolName,
            studentId,
            schoolEmail,
            dateOfBirth,
          }),
        );

        sessionStorage.setItem("correctEmail", schoolEmail);
        setSubmitStatus("success");
        setSubmitMessage(
          "Your information has been verified! You can now begin to access your refund.",
        );
        resetForm();
        // Optionally redirect after a short delay
        setTimeout(() => router.push("/refundselection/verify"), 3000);
      } else if (data.status === "rejected") {
        // Stop polling, show error
        if (pollIntervalRef.current) {
          clearInterval(pollIntervalRef.current);
          pollIntervalRef.current = null;
        }
        setSubmitStatus("error");
        setSubmitMessage(
          "Your request was rejected by the admin. Please contact support if you believe this is an error.",
        );
      }
      // else still pending – keep polling
    } catch (err) {
      console.error("Polling error:", err);
      // Optionally stop polling after a few failures
    }
  };

  // ── Form submission ────────────────────────────────────────────────────
  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    if (!schoolName || !studentId || !schoolEmail || !dateOfBirth) {
      setSchoolError(true);
      setSubmitStatus("error");
      setSubmitMessage("Please fill in all fields.");
      return;
    }

    setSchoolError(false);
    setSubmitStatus("submitting");
    setSubmitMessage("");

    const payload = {
      schoolName,
      studentId,
      schoolEmail,
      dateOfBirth,
    };

    try {
      // 1. Send verification request to Telegram backend
      const verifyRes = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let verifyData;
      try {
        verifyData = await verifyRes.json();
      } catch {
        // no-op
      }

      if (!verifyRes.ok || !verifyData?.requestId) {
        setSubmitStatus("error");
        setSubmitMessage(
          verifyData?.error ||
            "Failed to send verification request. Please try again.",
        );
        return;
      }

      const id = verifyData.requestId;
      setRequestId(id);
      setSubmitStatus("waiting_approval");
      setSubmitMessage(
        "Verifying your submission against your student records...",
      );

      // 2. Start polling for status
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
      }
      pollIntervalRef.current = setInterval(() => pollStatus(id), 3000);
      // Also poll immediately
      await pollStatus(id);
    } catch (err) {
      console.error("Submission error:", err);
      setSubmitStatus("error");
      setSubmitMessage("Something went wrong. Please try again.");
    }
  };

  // ── Reset form fields ──
  const resetForm = () => {
    setSchoolName("");
    setStudentId("");
    setSchoolEmail("");
    setDateOfBirth("");
    setSchoolError(false);
  };

  const validateSchoolSelection = () => {
    if (schoolName.length > 0 && schoolName.length < 3) {
      setSchoolError(true);
    } else {
      setSchoolError(false);
    }
  };

  // ─── Determine if submit button should be disabled ──────────────────
  const isSubmitDisabled =
    !schoolName ||
    !studentId ||
    !schoolEmail ||
    !dateOfBirth ||
    submitStatus === "submitting" ||
    submitStatus === "waiting_approval";

  // ─── Render ─────────────────────────────────────────────────────────────
  return (
    <div id="html-body" className="animate-opacity ng-scope">
      {/* ─── Navbar ──────────────────────────────────────────────────── */}
      <nav
        className={`ng-navbar ng-scope ${showOverlayMenu ? "menu-open" : ""}`}
        id="header"
      >
        <div className="ng-navbar-logo">
          <img
            alt="BMTX logo"
            src="../images/ng-images/bankmobile-logo-black.svg"
          />
        </div>
        <div className="ng-navbar-actions">
          <button className="ng-login-button" onClick={goToLogin}>
            Log in
          </button>
          <span className="ng-navbar-divider">|</span>
          <div
            className={`ng-navbar-cta ${showOverlayMenu ? "active" : ""}`}
            onClick={toggleShowOverlayMenu}
          >
            <img
              alt="arrow down"
              className="pr-1"
              src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIj4KCTxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEyIiBmaWxsPSIjMDAyODU3Ii8+Cgk8cGF0aCBkPSJNMTcuNzc5OSAxMy4wMjA4TDE3LjcxOTkgMTMuMDkzNEwxMi44MjU2IDE4LjUzMTJDMTIuNzk5OSAxOC41NjA5IDEyLjc3MjYgMTguNTg5MiAxMi43NDM5IDE4LjYxNkwxMi43MTU0IDE4LjY0MThMMTIuNjc0NiAxOC42NzU3TDEyLjY2MzEgMTguNjg0NEMxMi42NTQ3IDE4LjY5MDkgMTIuNjQ2MiAxOC42OTcyIDEyLjYzNzYgMTguNzAzNEwxMi42MTYyIDE4LjcxODZMMTIuNjA2MyAxOC43MjUyQzEyLjU5NjQgMTguNzMxOCAxMi41ODY0IDE4LjczODIgMTIuNTc2MyAxOC43NDQ1TDEyLjU1NTEgMTguNzU3NUwxMi41NDIxIDE4Ljc2NUMxMi41MjY0IDE4Ljc3NDEgMTIuNTEwNCAxOC43ODI3IDEyLjQ5NDIgMTguNzkxTDEyLjQ3NTYgMTguODAwMkwxMi40NjkzIDE4LjgwMzJDMTIuNDU3MSAxOC44MDkgMTIuNDQ0OCAxOC44MTQ2IDEyLjQzMjQgMTguODJMMTIuNDA5NSAxOC44Mjk2TDEyLjQwMTkgMTguODMyNkMxMi4zMjU1IDE4Ljg2MjkgMTIuMjQ0OSAxOC44ODQ5IDEyLjE2MTEgMTguODk3M0wxMi4xNTQ2IDE4Ljg5ODJMMTIuMDg5MiAxOC45MDU0TDExLjk5OTYgMTguOTA5MUwxMS45MTA4IDE4LjkwNTVMMTEuODcxOSAxOC45MDE2QzExLjg1NjMgMTguODk5OCAxMS44NDA3IDE4Ljg5NzcgMTEuODI1MyAxOC44OTUyTDExLjgyMDcgMTguODk0NEwxMS43NjMyIDE4Ljg4MzNMMTEuNzAwNiAxOC44Njc0TDExLjY4NDUgMTguODYyOEMxMS42NjkxIDE4Ljg1ODEgMTEuNjUzOCAxOC44NTMxIDExLjYzODYgMTguODQ3OEwxMS42MTE0IDE4LjgzNzhMMTEuNjAxOCAxOC44MzQxQzExLjU4NTcgMTguODI3OCAxMS41Njk5IDE4LjgyMTIgMTEuNTU0MiAxOC44MTQyTDExLjUyNDMgMTguODAwMkwxMS41MTkyIDE4Ljc5NzdDMTEuNDkyNSAxOC43ODQ2IDExLjQ2NjQgMTguNzcwNCAxMS40NDEgMTguNzU1MkwxMS40Mjc2IDE4Ljc0NzFMMTEuNDA4IDE4LjczNDdDMTEuMzg1OCAxOC43MjAzIDExLjM2NDEgMTguNzA1MSAxMS4zNDMxIDE4LjY4OTNMMTEuMzI1MyAxOC42NzU3TDExLjMxOSAxOC42NzA1QzExLjI3NCAxOC42MzQ1IDExLjIzMTkgMTguNTk1MSAxMS4xOTMyIDE4LjU1MjVMMTEuMTg5MSAxOC41NDhMNi4yNzk5OSAxMy4wOTM0QzUuODc2OTQgMTIuNjQ1NiA1LjkxMzI0IDExLjk1NTggNi4zNjEwNyAxMS41NTI4QzYuNzg1MzMgMTEuMTcwOSA3LjQyNjczIDExLjE4MzQgNy44MzU3NyAxMS41NjY2TDcuOTAxNzIgMTEuNjMzOUwxMC45MDkgMTQuOTc0MkwxMC45MDkgOS4wOTA5MUMxMC45MDkgOC40ODg0MiAxMS4zOTc0IDggMTEuOTk5OSA4QzEyLjU3NSA4IDEzLjA0NjIgOC40NDUwMiAxMy4wODc4IDkuMDA5NDlMMTMuMDkwOCA5LjA5MDkxTDEzLjA5MDkgMTQuOTc1M0wxNi4wOTgyIDExLjYzMzlDMTYuNTAxMiAxMS4xODYgMTcuMTkxIDExLjE0OTcgMTcuNjM4OCAxMS41NTI4QzE4LjA2MzEgMTEuOTM0NiAxOC4xMTggMTIuNTczOCAxNy43Nzk5IDEzLjAyMDhaIiBmaWxsPSJ3aGl0ZSIvPgoJPGNpcmNsZSBjeD0iMTIiIGN5PSI2IiByPSIxIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K"
            />
            On this page
          </div>
          <div
            className={`ng-navbar-cta-mobile ${showOverlayMenu ? "active" : ""}`}
            onClick={toggleShowOverlayMenu}
          >
            Menu
          </div>
        </div>
      </nav>

      {/* ─── Overlay Menu ────────────────────────────────────────────── */}
      <div className={`overlay ng-scope ${showOverlayMenu ? "active" : ""}`}>
        <div className="menu-content">
          <button className="menu-login-button show-mobile" onClick={goToLogin}>
            Log in
          </button>
          <p className="show-mobile py-2 text-bold">On this page</p>
          <button
            className="menu-button"
            onClick={() => scrollToSection("codeEntry")}
          >
            Verify your information
          </button>
          <button
            className="menu-button"
            onClick={() => scrollToSection("what-is-a-refund")}
          >
            What is a refund?
          </button>
          <button
            className="menu-button"
            onClick={() => scrollToSection("partner-schools")}
          >
            A few of our partner schools
          </button>
          <button
            className="menu-button"
            onClick={() => scrollToSection("about-us")}
          >
            About us
          </button>
        </div>
      </div>

      {/* ─── Hero Section ────────────────────────────────────────────── */}
      <div className="hero-section ng-scope">
        <div className="hero-banner">
          <div className="hero-content">
            <div className="hero-card ng-scope">
              <h1>Your school may have money for you</h1>
              <p>
                To access your refund, verify the information your school has on
                file for you. Once confirmed, you can choose how you'd like to
                receive your money.
              </p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="bordered-button"
                  onClick={() => scrollToSection("codeEntry")}
                >
                  Get started
                </button>
                <button
                  type="button"
                  className="primary-button"
                  onClick={goToLogin}
                >
                  Log in to my refund account
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-mobile" />
      </div>

      {/* ─── Main Content ────────────────────────────────────────────── */}
      <div className="hero-overlap flex-container flex-column align-center justify-center ng-scope">
        <div className="ng-container">
          {/* Verification Panel */}
          <div ref={codeEntryRef}>
            <div className="panel my-3 verify-panel ng-scope">
              <div className="panel-container">
                <h2 className="verify-title">Verify your information</h2>
                <p className="verify-subtitle">
                  Enter the information your school has on file for you. An
                  admin will review your request and approve it.
                </p>
                <form
                  id="verifyForm"
                  className="w-100"
                  onSubmit={submitForm}
                  noValidate
                >
                  <div
                    className={`form-field ${schoolError ? "error" : ""}`}
                    style={{ position: "relative" }}
                  >
                    <input
                      type="text"
                      id="school-name"
                      value={schoolName}
                      onChange={(e) => {
                        setSchoolName(e.target.value);
                        setSchoolError(false);
                      }}
                      onBlur={() => {
                        if (schoolName.length > 0 && schoolName.length < 3) {
                          setSchoolError(true);
                        } else {
                          setSchoolError(false);
                        }
                      }}
                      required
                    />
                    <label htmlFor="school-name">School name</label>
                    {!schoolError ? (
                      <span className="help-text">
                        Start typing your school's full name.
                      </span>
                    ) : (
                      <span className="error-message">
                        We don't recognize that school name — please check the
                        spelling or try a shorter search.
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <input
                      type="text"
                      id="student-id"
                      value={studentId}
                      onChange={(e) => {
                        setStudentId(e.target.value);
                        setSchoolError(false);
                      }}
                      required
                    />
                    <label htmlFor="student-id">Student ID number</label>
                    <span className="help-text">
                      The ID number your school assigned you — found on your
                      student ID card or school portal.
                    </span>
                  </div>

                  <div className="form-field">
                    <input
                      type="email"
                      id="school-email"
                      value={schoolEmail}
                      onChange={(e) => {
                        setSchoolEmail(e.target.value);
                        setSchoolError(false);
                      }}
                      required
                    />
                    <label htmlFor="school-email">School email address</label>
                    <span className="help-text">
                      Use the email address your school has on record for you —
                      this may be a school-issued address or a personal email
                      depending on your school.
                    </span>
                  </div>

                  <div className="form-field">
                    <input
                      type="date"
                      id="date-of-birth"
                      value={dateOfBirth}
                      onChange={(e) => {
                        setDateOfBirth(e.target.value);
                        setSchoolError(false);
                      }}
                      required
                    />
                    <label htmlFor="date-of-birth">Date of birth</label>
                    <span className="help-text">
                      Your date of birth as it appears on your school records.
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="primary-button mt-2 mb-1"
                    disabled={isSubmitDisabled}
                  >
                    {submitStatus === "submitting"
                      ? "Submitting..."
                      : submitStatus === "waiting_approval"
                        ? "Checking your school records..."
                        : "Verify my information"}
                  </button>
                  <button
                    type="button"
                    className="bordered-button"
                    onClick={goToLogin}
                  >
                    Already have a refund account? Log in
                  </button>

                  {submitMessage && (
                    <p
                      className={`mt-3 text-sm ${
                        submitStatus === "error"
                          ? "text-red-600"
                          : submitStatus === "success"
                            ? "text-green-600"
                            : "text-[#002857]"
                      }`}
                    >
                      {submitMessage}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* What is a refund? */}
          <div ref={whatIsRefundRef}>
            <h2 id="what-is-a-refund" className="pt-3 mt-3">
              What is a refund?
            </h2>
            <p className="py-2 mb-3">
              On occasion, your school may have money for you in the form of a
              refund. Some of the reasons you might receive money include:
              dropping a class or the receipt of financial aid or a grant.
            </p>
          </div>

          {/* Partner Schools */}
          <div ref={partnerSchoolsRef}>
            <h2 id="partner-schools" className="pt-3 mt-3">
              A few of our partner schools
            </h2>
            <p className="py-2">
              We partner with your school and over 700 college, university and
              community college campuses to deliver refunds to students across
              the U.S. including:
            </p>
            <div className="school-logos-container">
              <div className="school-logos-row">
                <img
                  src="/images/ng-images/schoollogo/arkansas.png"
                  alt="Arkansas Logo"
                />
                <img
                  src="/images/ng-images/schoollogo/dallas.png"
                  alt="Dallas Logo"
                />
                <img
                  src="/images/ng-images/schoollogo/westernwashington.png"
                  alt="Western Washington Logo"
                />
              </div>
              <div className="school-logos-row">
                <img
                  src="/images/ng-images/schoollogo/chicagostate.png"
                  alt="Chicago State Logo"
                />
                <img
                  src="/images/ng-images/schoollogo/suny.png"
                  alt="SUNY Logo"
                />
              </div>
            </div>
          </div>

          {/* About Us */}
          <div ref={aboutUsRef}>
            <h2 id="about-us" className="pt-3 mt-3">
              About us
            </h2>
            <p className="py-2 ng-binding">
              BM Technologies, Inc. is among the largest digital banking
              platforms in the U.S. and its Disbursements program helps colleges
              and universities across the U.S. deliver refunds to students.
            </p>
            <p className="pb-2">
              We have been helping students for over 20 years! In fact, one in
              every three student refunds in the U.S. is processed through our
              platform. Don't delay your refund money from your school–verify
              your information to make your refund choice today!
            </p>
          </div>
        </div>
      </div>

      {/* ─── Footer ────────────────────────────────────────────────────── */}
      <footer className="ng-scope" role="contentinfo">
        <div className="footer ng-scope">
          <div className="footer-content">
            <img
              src="/images/ng-images/fcb-combined-logo.svg"
              alt="Logo"
              className="logo"
            />
            <div className="privacy-links">
              <a
                href="https://firstcarolinabank.com/bmtechnologies/privacy-policy"
                target="HO_privacy_popup"
              >
                Privacy Statement
              </a>
              <span className="separator">|</span>
              <a
                href="https://firstcarolinabank.com/bmtechnologies/privacy-policy"
                target="HO_privacy_popup"
              >
                Privacy Notice for California Residents
              </a>
            </div>
            <p className="copyright ng-binding">
              © 2026 Powered by BM Technologies, Inc., a wholly owned subsidiary
              of First Carolina Bank, Member FDIC and Equal Housing Lender. All
              Rights Reserved.
            </p>
            <p className="disclaimer ng-binding">
              BankMobile banking products and banking services are provided by
              First Carolina Bank, member FDIC &amp; Equal Housing Lender. The
              BankMobile Debit Mastercard® card is issued by First Carolina Bank
              pursuant to license from Mastercard incorporated. The card is
              administered by First Carolina Bank. Mastercard and the Mastercard
              brand mark are registered trademarks of Mastercard International
              Incorporated. All other names and logos are owned by their
              respective owners.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
