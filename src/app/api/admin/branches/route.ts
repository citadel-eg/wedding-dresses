import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { extractCoordsFromGoogleMapsUrl } from "@/lib/google-maps";
import { getAdminBranches, getSupabaseAdminClient } from "@/lib/supabase-admin";

function slugifyBranch(input: string): string {
  const ascii = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return ascii || `branch-${Date.now().toString().slice(-6)}`;
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }
  const branches = await getAdminBranches();
  return NextResponse.json({ branches });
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
          "يرجى إضافة بيانات Supabase (NEXT_PUBLIC_SUPABASE_URL و SUPABASE_SERVICE_ROLE_KEY) في ملف .env لحفظ الفروع.",
      },
      { status: 503 },
    );
  }

  try {
    const body = await request.json();
    const {
      slug,
      name,
      short_name,
      city,
      category,
      address,
      phone,
      whatsapp,
      hours,
      google_maps_url,
      lat,
      lng,
      is_active,
    } = body;

    if (!name || !city || !category || !address || !phone) {
      return NextResponse.json(
        {
          error:
            "يرجى إكمال الحقول المطلوبة (اسم الفرع، المدينة، القسم، العنوان، رقم الهاتف).",
        },
        { status: 400 },
      );
    }

    const cleanWhatsapp = String(whatsapp || phone).replace(/[^\d]/g, "");
    const normalizedWhatsapp = cleanWhatsapp.startsWith("0")
      ? `2${cleanWhatsapp}`
      : cleanWhatsapp;

    const finalSlug = slug
      ? slugifyBranch(String(slug))
      : `${category}-${slugifyBranch(String(name))}-${Date.now().toString().slice(-4)}`;

    const mapsUrl = String(google_maps_url || "").trim();
    let finalLat =
      lat !== undefined && lat !== "" && lat !== null ? Number(lat) : null;
    let finalLng =
      lng !== undefined && lng !== "" && lng !== null ? Number(lng) : null;

    if ((finalLat === null || finalLng === null) && mapsUrl) {
      const extracted = await extractCoordsFromGoogleMapsUrl(mapsUrl);
      if (extracted) {
        finalLat = extracted.lat;
        finalLng = extracted.lng;
      }
    }

    const { data, error } = await supabase
      .from("branches")
      .insert({
        slug: finalSlug,
        name: String(name).trim(),
        short_name: String(short_name || `${name}، ${city}`).trim(),
        city: String(city).trim(),
        category,
        address: String(address).trim(),
        phone: String(phone).trim(),
        whatsapp: normalizedWhatsapp,
        hours: String(hours || "يومياً من 1م حتى 10 م").trim(),
        google_maps_url: mapsUrl,
        lat: finalLat,
        lng: finalLng,
        is_active: is_active !== false,
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ branch: data }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "حدث خطأ أثناء إضافة الفرع." },
      { status: 500 },
    );
  }
}
