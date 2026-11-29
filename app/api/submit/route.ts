import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { appendToSheet } from "@/lib/google";
import { sendToTelegram } from "@/lib/telegram";

export const runtime = "nodejs";
export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const data: Record<string, any> = {};
    for (const [key, value] of form.entries()) {
      if (value instanceof File) {
        const buffer = Buffer.from(await value.arrayBuffer());
        const filename = `${Date.now()}-${value.name}`;
        const { data: up, error: upErr } = await supabase.storage
          .from(process.env.SUPABASE_BUCKET!)
          .upload(filename, buffer, { contentType: value.type, upsert: false });
        if (upErr) throw upErr;
        const { data: url } = supabase.storage
          .from(process.env.SUPABASE_BUCKET!)
          .getPublicUrl(up.path);
        data[key] = url.publicUrl;
      } else {
        if (value === "true" || value === "false") data[key] = value === "true";
        else data[key] = value;
      }
    }
    const { error } = await supabase
      .from(process.env.SUPABASE_TABLE!)
      .insert([{ ...data }]);
    if (error) throw error;
    await appendToSheet(data);

    await sendToTelegram(data);
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error(e);
    return NextResponse.json(
      { error: e.message || "Submit failed" },
      { status: 500 },
    );
  }
}
