import type { PoolConnection, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { getPool } from "./db";
import { effectivePrice, effectivePriceSql } from "./pricing";
import type { CampaignInput } from "./query";

type Target = CampaignInput["targets"][number];
const tables = { product: "products", brand: "brands", category: "categories" } as const;
const dateValue = (value: string) => value.slice(0, 19).replace("T", " ");

function targetClause(targets: Target[]) {
  const clauses: string[] = [];
  const args: number[][] = [];
  for (const type of ["product", "brand", "category"] as const) {
    const ids = targets.filter(t => t.target_type === type).map(t => t.target_id);
    if (!ids.length) continue;
    clauses.push(type === "product" ? "p.id IN (?)" : type === "brand" ? "p.brand_id IN (?)" :
      "(p.category_id IN (?) OR EXISTS (SELECT 1 FROM product_categories pc WHERE pc.product_id = p.id AND pc.category_id IN (?)))");
    args.push(ids);
    if (type === "category") args.push(ids);
  }
  return { sql: clauses.join(" OR "), args };
}

async function validateTargets(connection: PoolConnection, targets: Target[]) {
  for (const type of ["product", "brand", "category"] as const) {
    const ids = targets.filter(t => t.target_type === type).map(t => t.target_id);
    if (!ids.length) continue;
    const [rows] = await connection.query<RowDataPacket[]>(`SELECT COUNT(*) AS count FROM ${tables[type]} WHERE id IN (?)${type === "product" ? " AND deleted_at IS NULL" : ""}`, [ids]);
    if (Number(rows[0].count) !== ids.length) throw new Error("INVALID_CAMPAIGN_TARGET");
  }
}

async function writeTargets(connection: PoolConnection, id: number, targets: Target[]) {
  for (const target of targets) await connection.execute("INSERT INTO sale_campaign_targets (campaign_id, target_type, target_id) VALUES (?, ?, ?)", [id, target.target_type, target.target_id]);
}

export const campaignRepository = {
  async list() {
    const [rows] = await getPool().query<RowDataPacket[]>("SELECT * FROM sale_campaigns ORDER BY created_at DESC, id DESC");
    return rows;
  },
  async find(id: number) {
    const [rows] = await getPool().execute<RowDataPacket[]>("SELECT * FROM sale_campaigns WHERE id = ?", [id]);
    if (!rows.length) return null;
    const [targets] = await getPool().execute<RowDataPacket[]>("SELECT target_type, target_id FROM sale_campaign_targets WHERE campaign_id = ? ORDER BY id", [id]);
    return { ...rows[0], targets };
  },
  async save(data: CampaignInput, id?: number) {
    const connection = await getPool().getConnection();
    try {
      await connection.beginTransaction();
      await validateTargets(connection, data.targets);
      const values = [data.name, data.discount_type, data.discount_value, dateValue(data.start_at), dateValue(data.end_at), data.is_active ? 1 : 0];
      let campaignId = id;
      if (campaignId) {
        const [result] = await connection.execute<ResultSetHeader>("UPDATE sale_campaigns SET name=?, discount_type=?, discount_value=?, start_at=?, end_at=?, is_active=? WHERE id=?", [...values, campaignId]);
        if (!result.affectedRows) throw new Error("CAMPAIGN_NOT_FOUND");
        await connection.execute("DELETE FROM sale_campaign_targets WHERE campaign_id = ?", [campaignId]);
      } else {
        const [result] = await connection.execute<ResultSetHeader>("INSERT INTO sale_campaigns (name, discount_type, discount_value, start_at, end_at, is_active) VALUES (?, ?, ?, ?, ?, ?)", values);
        campaignId = result.insertId;
      }
      await writeTargets(connection, campaignId, data.targets);
      await connection.commit();
      return campaignId;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally { connection.release(); }
  },
  async remove(id: number) {
    const [result] = await getPool().execute<ResultSetHeader>("DELETE FROM sale_campaigns WHERE id = ?", [id]);
    return result.affectedRows > 0;
  },
  async preview(data: CampaignInput, excludedCampaignId?: number) {
    const connection = await getPool().getConnection();
    try { await validateTargets(connection, data.targets); } finally { connection.release(); }
    const clause = targetClause(data.targets);
    const [rows] = await getPool().query<RowDataPacket[]>(`SELECT p.id, p.name, p.price, ${effectivePriceSql("p.price", excludedCampaignId)} AS current_price FROM products p WHERE p.deleted_at IS NULL AND (${clause.sql}) ORDER BY p.name, p.id`, clause.args);
    return rows.map(p => ({ id: p.id, name: p.name, price: p.price, current_price: Number(p.current_price), campaign_price: effectivePrice(Number(p.price), { price: Number(p.current_price), start: null, end: null }, [{ type: data.discount_type, value: data.discount_value, start: null, end: null, active: true }]) }));
  },
};
