import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { extractCoordsFromGoogleMapsUrl } from "@/lib/google-maps";
import { getSupabaseAdminClient } from "@/lib/supabase-admin";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "يرجى إضافة بيانات Supabase (NEXT_PUBLIC_SUPABASE_URL و SUPABASE_SERVICE_ROLE_KEY) في ملف .env لحفظ التعديلات.",
      },
      { status: 503 },
    );
  }

  try {
    const { id } = await context.params;
    const body = await request.json();

    const updatePayload: Record<string, unknown> = {};
    const allowedFields = [
      "slug",
      "name",
      "short_name",
      "city",
      "category",
      "address",
      "phone",
      "whatsapp",
      "hours",
      "google_maps_url",
      "lat",
      "lng",
      "is_active",
    ];

    for (const field of allowedFields) {
      if (field in body) {
        updatePayload[field] = body[field];
      }
    }

    if (typeof updatePayload.whatsapp === "string") {
      const clean = updatePayload.whatsapp.replace(/[^\d]/g, "");
      updatePayload.whatsapp = clean.startsWith("0") ? `2${clean}` : clean;
    }

    if (
      typeof updatePayload.google_maps_url === "string" &&
      updatePayload.google_maps_url.trim()
    ) {
      const extracted = await extractCoordsFromGoogleMapsUrl(
        updatePayload.google_maps_url,
      );
      if (extracted) {
        updatePayload.lat = extracted.lat;
        updatePayload.lng = extracted.lng;
      }
    }

    const { data, error } = await supabase
      .from("branches")
      .update(updatePayload)
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ branch: data });
  } catch {
    return NextResponse.json(
      { error: "حدث خطأ أثناء تحديث بيانات الفرع." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "يرجى إضافة بيانات Supabase (NEXT_PUBLIC_SUPABASE_URL و SUPABASE_SERVICE_ROLE_KEY) في ملف .env لحذف الفرع.",
      },
      { status: 503 },
    );
  }

  try {
    const { id } = await context.params;
    const { error } = await supabase.from("branches").delete().eq("id", id);

    if (error) {
      if (error.code === "23503") {
        return NextResponse.json(
          {
            error:
              "لا يمكن حذف هذا الفرع لأنه يحتوي على فساتين مرتبطة به. يمكنك إيقافه مؤقتًا أو نقل الفساتين أولًا.",
          },
          { status: 409 },
        );
      }
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "حدث خطأ أثناء حذف الفرع." },
      { status: 500 },
    );
  }
}
