import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdminClient } from "@/lib/supabase-admin";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "يرجى إضافة بيانات Supabase (NEXT_PUBLIC_SUPABASE_URL و SUPABASE_SERVICE_ROLE_KEY) في ملف .env لرفع الصور.",
      },
      { status: 503 },
    );
  }

  try {
    const formData = await request.formData();
    const files = formData.getAll("files").filter((f): f is File => f instanceof File);

    if (files.length === 0) {
      return NextResponse.json({ error: "لم يتم اختيار أي صور." }, { status: 400 });
    }

    const uploadedUrls: string[] = [];

    for (const file of files) {
      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${ext}`;
      const arrayBuffer = await file.arrayBuffer();

      const { error } = await supabase.storage
        .from("dresses")
        .upload(fileName, arrayBuffer, {
          contentType: file.type || "image/jpeg",
          upsert: false,
        });

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      const { data: publicUrlData } = supabase.storage
        .from("dresses")
        .getPublicUrl(fileName);

      uploadedUrls.push(publicUrlData.publicUrl);
    }

    return NextResponse.json({ urls: uploadedUrls });
  } catch {
    return NextResponse.json(
      { error: "حدث خطأ أثناء رفع الصور." },
      { status: 500 },
    );
  }
}
