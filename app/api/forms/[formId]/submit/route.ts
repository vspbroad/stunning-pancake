import { supabase } from "@/lib/supabase";
import { appendToSheet } from "@/lib/google";
import { formConfigs } from "@/lib/form-configs";
import { sendToTelegram } from "@/lib/telegram";

export const runtime = "nodejs";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ formId: string }> },
) {
  try {
    const { formId } = await params;
    const config = formConfigs[formId];

    if (!config) {
      return new Response(JSON.stringify({ error: "Invalid form ID" }), {
        status: 400,
      });
    }

    const form = await request.formData();
    const data: Record<string, unknown> = {};

    for (const [key, value] of form.entries()) {
      if (value instanceof File && config.bucket) {
        const arrayBuffer = await value.arrayBuffer();
        const buffer = new Uint8Array(arrayBuffer);

        const filename = `${Date.now()}-${value.name}`;

        const { data: up, error: upErr } = await supabase.storage
          .from(config.bucket)
          .upload(filename, buffer, {
            contentType: value.type,
            upsert: false,
          });

        if (upErr) throw upErr;

        const { data: url } = supabase.storage
          .from(config.bucket)
          .getPublicUrl(up.path);

        data[key] = url.publicUrl;
      } else {
        const val = value;

        if (val === "true" || val === "false") {
          data[key] = val === "true";
        } else {
          data[key] = val;
        }
      }
    }

    const { error } = await supabase.from(config.table).insert([{ ...data }]);

    if (error) throw error;

    await appendToSheet(data, config.sheetName);

    await sendToTelegram(data);

    return new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (e) {
    return new Response(
      JSON.stringify({
        error: e instanceof Error ? e.message : "Submit failed",
      }),
      { status: 500 },
    );
  }
}
