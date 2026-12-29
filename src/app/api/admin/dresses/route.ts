import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminDresses, getSupabaseAdminClient } from "@/lib/supabase-admin";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }
  const dresses = await getAdminDresses();
  return NextResponse.json({ dresses });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "يرجى إضافة بيانات Supabase (NEXT_PUBLIC_SUPABASE_URL و SUPABASE_SERVICE_ROLE_KEY) في ملف .env لحفظ الفساتين في قاعدة البيانات.",
      },
      { status: 503 },
    );
  }

  try {
    const body = await request.json();
    const {
      code,
      name,
      category,
      description,
      weight_min,
      weight_max,
      price,
      stand,
      hanger,
      branch_id,
      images,
      is_active,
    } = body;

    if (!name || !code || !category || !branch_id) {
      return NextResponse.json(
        { error: "يرجى إكمال الحقول المطلوبة (الاسم، الكود، المجموعة، الفرع)." },
        { status: 400 },
      );
    }

    const { data, error } = await supabase
      .from("dresses")
      .insert({
        code: String(code).trim(),
        name: String(name).trim(),
        category,
        description: String(description || "").trim(),
        weight_min: Number(weight_min) || 50,
        weight_max: Number(weight_max) || 65,
        price: Number(price) || 0,
        stand: String(stand || "").trim(),
        hanger: String(hanger || "").trim(),
        branch_id,
        images: Array.isArray(images) ? images : [],
        is_active: is_active !== false,
      })
      .select("*, branch:branches(*)")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ dress: data }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "حدث خطأ أثناء إضافة الفستان." },
      { status: 500 },
    );
  }
}
