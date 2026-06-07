import { Badge } from "@/components/ui/badge";

const rows = [
  ["复制商品", "淘宝链接已采集", "草稿已生成"],
  ["商品提审", "今日剩余配额", "规则已启用"],
  ["订单管理", "待发货订单", "淘宝采购单已关联"],
];

export function ProductPreview() {
  return (
    <div className="rounded-xl border border-border bg-card p-3 shadow-2xl shadow-blue-950/10">
      <div className="mb-3 flex items-center justify-between rounded-lg border border-border bg-secondary px-3 py-2">
        <div>
          <p className="text-sm font-semibold text-foreground">店小七工作台</p>
          <p className="text-xs text-muted-foreground">多店铺运营视图</p>
        </div>
        <Badge>本地可控</Badge>
      </div>
      <div className="grid gap-2">
        {rows.map(([module, primary, secondary]) => (
          <div key={module} className="grid grid-cols-[92px_1fr] gap-3 rounded-lg border border-border bg-background/70 p-3">
            <div className="text-sm font-medium text-foreground">{module}</div>
            <div>
              <div className="mb-2 h-2.5 w-full rounded-full bg-muted">
                <div className="h-2.5 w-2/3 rounded-full bg-primary/70" />
              </div>
              <p className="text-xs text-muted-foreground">
                {primary} · {secondary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
