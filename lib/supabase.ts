import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Lazily instantiate the clients. Merely importing this module (e.g. during
// Next.js "collecting page data" at build time, when env vars are absent)
// must not construct a client, otherwise createClient throws
// "supabaseUrl is required". Clients are created on first use at request time,
// when Cloudflare provides the runtime env vars.
function createLazyClient(factory: () => SupabaseClient): SupabaseClient {
  let client: SupabaseClient | null = null;
  return new Proxy({} as SupabaseClient, {
    get(_target, prop) {
      if (!client) client = factory();
      const value = (client as unknown as Record<string | symbol, unknown>)[prop];
      return typeof value === "function" ? (value as Function).bind(client) : value;
    },
  });
}

// Server-side client with service role (for admin operations)
export const supabaseAdmin = createLazyClient(() =>
  createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  )
);

// Client-side client with anon key (for user operations)
export const supabase = createLazyClient(() =>
  createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    }
  )
);
