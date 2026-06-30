import { getAllAdSlots } from "@/lib/data";
import { saveAdAction, deleteAdAction } from "../actions";
import { Field, TextInput, Textarea, Select, Checkbox } from "@/components/admin/fields";
import { Button } from "@/components/ui/button";
import { AD_PLACEMENT_LABELS, type AdPlacement } from "@/lib/types";

const PLACEMENTS = Object.entries(AD_PLACEMENT_LABELS) as [AdPlacement, string][];

export default async function AdminAdsPage() {
  const ads = await getAllAdSlots();
  return (
    <div>
      <h1 className="text-2xl font-extrabold">广告位管理</h1>
      <p className="mt-1 text-sm text-muted">
        每条广告优先级：自定义 HTML（如 AdSense 代码）→ 图片+链接 → 招租占位。启用后对应位置全站生效。
      </p>

      {/* 新增 */}
      <form action={saveAdAction} className="mt-6 space-y-4 rounded-xl border border-border bg-surface p-4">
        <h2 className="font-bold">新增广告位</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="位置">
            <Select name="placement" defaultValue="header">
              {PLACEMENTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </Select>
          </Field>
          <Field label="标题/备注"><TextInput name="title" placeholder="如：顶部 banner - XX 品牌" /></Field>
          <Field label="图片 URL"><TextInput name="imageUrl" placeholder="https://…/banner.png" /></Field>
          <Field label="跳转链接"><TextInput name="linkUrl" placeholder="https://…" /></Field>
        </div>
        <Field label="自定义 HTML（可选，优先级最高）" hint="贴 AdSense 等广告代码">
          <Textarea name="html" className="font-mono text-xs" placeholder="<ins class='adsbygoogle' …></ins>" />
        </Field>
        <div className="flex items-center justify-between">
          <Checkbox name="enabled" label="启用" defaultChecked />
          <Button type="submit">添加广告位</Button>
        </div>
      </form>

      {/* 列表（每条可编辑） */}
      <div className="mt-8 space-y-4">
        {ads.map((ad) => (
          <form key={ad.id} action={saveAdAction} className="rounded-xl border border-border bg-surface p-4">
            <input type="hidden" name="id" value={ad.id} />
            <div className="mb-3 flex items-center justify-between">
              <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-medium text-gold-strong">
                {AD_PLACEMENT_LABELS[ad.placement]}
              </span>
              <span className={`text-xs ${ad.enabled ? "text-green-600" : "text-muted"}`}>
                {ad.enabled ? "● 启用中" : "○ 已停用"}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="位置">
                <Select name="placement" defaultValue={ad.placement}>
                  {PLACEMENTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </Select>
              </Field>
              <Field label="标题/备注"><TextInput name="title" defaultValue={ad.title} /></Field>
              <Field label="图片 URL"><TextInput name="imageUrl" defaultValue={ad.imageUrl ?? ""} /></Field>
              <Field label="跳转链接"><TextInput name="linkUrl" defaultValue={ad.linkUrl ?? ""} /></Field>
            </div>
            <Field label="自定义 HTML" className="mt-4">
              <Textarea name="html" defaultValue={ad.html ?? ""} className="font-mono text-xs" />
            </Field>
            <div className="mt-3 flex items-center justify-between">
              <Checkbox name="enabled" label="启用" defaultChecked={ad.enabled} />
              <div className="flex gap-3">
                <Button type="submit" variant="outline" size="sm">保存</Button>
              </div>
            </div>
            {/* 删除（独立表单，避免嵌套） */}
          </form>
        ))}
        {ads.length === 0 && (
          <p className="rounded-xl border border-dashed border-border p-10 text-center text-muted">还没有广告位。</p>
        )}
      </div>

      {/* 删除按钮区（与编辑表单分离，HTML 不允许嵌套 form） */}
      {ads.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {ads.map((ad) => (
            <form key={ad.id} action={deleteAdAction}>
              <input type="hidden" name="id" value={ad.id} />
              <button className="rounded-lg border border-red-200 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50">
                删除「{AD_PLACEMENT_LABELS[ad.placement]}{ad.title ? ` · ${ad.title}` : ""}」
              </button>
            </form>
          ))}
        </div>
      )}
    </div>
  );
}
