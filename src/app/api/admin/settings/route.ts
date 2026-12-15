import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError } from "@/server/http";
import { adminSettingsSchema } from "@/server/query";
import { getPool } from "@/server/db";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request);

    const pool = getPool();
    const [rows] = await pool.query("SELECT * FROM site_settings WHERE id = 1");

    if (!rows || (rows as any[]).length === 0) {
      return json({ id: 1 }, 200);
    }

    return json((rows as any[])[0]);
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}

export async function PUT(request: NextRequest) {
  try {
    await requireAdmin(request);

    const body = await request.json();
    const data = adminSettingsSchema.parse(body);

    const pool = getPool();

    // Check if settings row exists
    const [existing] = await pool.query("SELECT id FROM site_settings WHERE id = 1");
    
    if (!existing || (existing as any[]).length === 0) {
      // Create new settings row
      await pool.execute(
        `INSERT INTO site_settings (id, site_name, logo_url, hotline, email, address, open_hours, map_url, footer_text, shipping_policy, return_policy, facebook_url, instagram_url, tiktok_url, zalo_phone)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [1, data.site_name || null, data.logo_url || null, data.hotline || null, data.email || null, data.address || null, data.open_hours || null, data.map_url || null, data.footer_text || null, data.shipping_policy || null, data.return_policy || null, data.facebook_url || null, data.instagram_url || null, data.tiktok_url || null, data.zalo_phone || null]
      );
    } else {
      // Update existing
      const fields = [];
      const values = [];

      if (data.site_name !== undefined) { fields.push('site_name = ?'); values.push(data.site_name || null); }
      if (data.logo_url !== undefined) { fields.push('logo_url = ?'); values.push(data.logo_url || null); }
      if (data.hotline !== undefined) { fields.push('hotline = ?'); values.push(data.hotline || null); }
      if (data.email !== undefined) { fields.push('email = ?'); values.push(data.email || null); }
      if (data.address !== undefined) { fields.push('address = ?'); values.push(data.address || null); }
      if (data.open_hours !== undefined) { fields.push('open_hours = ?'); values.push(data.open_hours || null); }
      if (data.map_url !== undefined) { fields.push('map_url = ?'); values.push(data.map_url || null); }
      if (data.footer_text !== undefined) { fields.push('footer_text = ?'); values.push(data.footer_text || null); }
      if (data.shipping_policy !== undefined) { fields.push('shipping_policy = ?'); values.push(data.shipping_policy || null); }
      if (data.return_policy !== undefined) { fields.push('return_policy = ?'); values.push(data.return_policy || null); }
      if (data.facebook_url !== undefined) { fields.push('facebook_url = ?'); values.push(data.facebook_url || null); }
      if (data.instagram_url !== undefined) { fields.push('instagram_url = ?'); values.push(data.instagram_url || null); }
      if (data.tiktok_url !== undefined) { fields.push('tiktok_url = ?'); values.push(data.tiktok_url || null); }
      if (data.zalo_phone !== undefined) { fields.push('zalo_phone = ?'); values.push(data.zalo_phone || null); }

      if (fields.length > 0) {
        values.push(1);
        await pool.execute(
          `UPDATE site_settings SET ${fields.join(', ')} WHERE id = ?`,
          values
        );
      }
    }

    // Return updated settings
    const [updated] = await pool.query("SELECT * FROM site_settings WHERE id = 1");
    return json((updated as any[])[0]);
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
