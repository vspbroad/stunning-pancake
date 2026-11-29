import Footer from "@/components/Footer";

const SuccessPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white py-20">
      <main className="flex-grow flex flex-col items-center justify-center px-4 text-center pb-12">
        <div className="max-w-fit mx-auto bg-green-50 border border-[#002857] rounded-lg shadow p-12">
          <div className="mb-4">
            <svg
              className="mx-auto h-16 w-16 text-[#002857]"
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
          </div>
          <h1 className="text-2xl font-bold text-[#002857]">
            Verification Successful
          </h1>
          <p className="mt-4 mx-auto text-[#002857]">
            You’ve been successfully verified.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SuccessPage;
