import createNextJsObfuscator from "nextjs-obfuscator";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

// Apply code obfuscation dynamically only for production deployments
export default process.env.NODE_ENV === "production"
  ? createNextJsObfuscator({
      compact: true,
      controlFlowFlattening: false, // Keeps edge compilation and execution speeds fast
      deadCodeInjection: false,
      stringArray: true,
      stringArrayThreshold: 0.75,
    })(nextConfig)
  : nextConfig;
