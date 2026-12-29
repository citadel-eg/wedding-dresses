import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { FALLBACK_BRANCHES, FALLBACK_DRESSES } from "@/lib/catalog";
import type { CatalogBranch, Dress } from "@/types/catalog";

let cachedAdminClient: SupabaseClient | null = null;

export function getSupabaseAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;

  if (!cachedAdminClient) {
    cachedAdminClient = createClient(url, serviceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return cachedAdminClient;
}

const STAND_HANGER_FALLBACK: Record<string, { stand: string; hanger: string }> =
  {
    "WD-1042": { stand: "A-03", hanger: "12" },
    "WD-1043": { stand: "A-01", hanger: "05" },
    "WD-1044": { stand: "B-02", hanger: "08" },
    "WD-1045": { stand: "C-01", hanger: "04" },
    "WD-2001": { stand: "W-01", hanger: "01" },
    "WD-2002": { stand: "W-02", hanger: "03" },
    "WD-2003": { stand: "W-03", hanger: "06" },
    "WD-2004": { stand: "W-04", hanger: "09" },
    "WD-1046": { stand: "A-02", hanger: "07" },
    "WD-1047": { stand: "A-04", hanger: "14" },
    "WD-1048": { stand: "A-03", hanger: "15" },
    "WD-1049": { stand: "B-01", hanger: "11" },
  };

export function getFallbackAdminDresses(): Dress[] {
  return FALLBACK_DRESSES.map((d) => ({
    ...d,
    stand: STAND_HANGER_FALLBACK[d.code]?.stand ?? "A-01",
    hanger: STAND_HANGER_FALLBACK[d.code]?.hanger ?? "01",
  }));
}

export async function getAdminDresses(): Promise<Dress[]> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return getFallbackAdminDresses();

  const { data, error } = await supabase
    .from("dresses")
    .select("*, branch:branches(*)")
    .order("created_at", { ascending: false });

  if (error || !data) return getFallbackAdminDresses();
  return (data as unknown as Dress[]).filter((d) => Boolean(d.branch));
}

export async function getAdminDressById(id: string): Promise<Dress | null> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return (
      getFallbackAdminDresses().find(
        (d) => d.id === id || d.code.toLowerCase() === id.toLowerCase(),
      ) ?? null
    );
  }

  const { data, error } = await supabase
    .from("dresses")
    .select("*, branch:branches(*)")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) return null;
  return data as unknown as Dress;
}

export async function getAdminBranches(): Promise<CatalogBranch[]> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return FALLBACK_BRANCHES;

  const { data, error } = await supabase
    .from("branches")
    .select("*")
    .order("created_at", { ascending: true });

  if (error || !data) return FALLBACK_BRANCHES;
  return data as CatalogBranch[];
}

export async function getAdminBranchById(
  id: string,
): Promise<CatalogBranch | null> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return FALLBACK_BRANCHES.find((b) => b.id === id || b.slug === id) ?? null;
  }

  const { data, error } = await supabase
    .from("branches")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) return null;
  return data as CatalogBranch;
}
