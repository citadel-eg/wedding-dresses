import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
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
      "code",
      "name",
      "category",
      "description",
      "weight_min",
      "weight_max",
      "price",
      "stand",
      "hanger",
      "branch_id",
      "images",
      "is_active",
    ];

    for (const field of allowedFields) {
      if (field in body) {
        updatePayload[field] = body[field];
      }
    }

    const { data, error } = await supabase
      .from("dresses")
      .update(updatePayload)
      .eq("id", id)
      .select("*, branch:branches(*)")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ dress: data });
  } catch {
    return NextResponse.json(
      { error: "حدث خطأ أثناء تحديث الفستان." },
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
          "يرجى إضافة بيانات Supabase (NEXT_PUBLIC_SUPABASE_URL و SUPABASE_SERVICE_ROLE_KEY) في ملف .env لحذف الفستان.",
      },
      { status: 503 },
    );
  }

  try {
    const { id } = await context.params;
    const { error } = await supabase.from("dresses").delete().eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "حدث خطأ أثناء حذف الفستان." },
      { status: 500 },
    );
  }
}
