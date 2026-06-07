import {
  Boxes,
  CalendarClock,
  ClipboardCheck,
  PackageSearch,
  ShieldCheck,
  ShoppingBag,
  Store,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DownloadButtons } from "@/components/DownloadButtons";
import { FeatureCard } from "@/components/FeatureCard";
import { ProductPreview } from "@/components/ProductPreview";
import { Reveal } from "@/components/Reveal";

const coreFeatures = [
  {
    icon: PackageSearch,
    title: "复制商品",
    description: "采集淘宝/天猫商品信息，生成微信小店草稿，减少手工搬运和字段遗漏。",
  },
  {
    icon: ClipboardCheck,
    title: "商品提审",
    description: "批量提交草稿审核，跟踪失败原因，并把处理规则沉淀到日常流程里。",
  },
  {
    icon: ShoppingBag,
    title: "订单管理",
    description: "同步多店铺订单，关联淘宝采购单，辅助处理发货和售后退款。",
  },
  {
    icon: ShieldCheck,
    title: "违规词检测",
    description: "扫描商品标题和描述中的风险词，帮助商家在上架前降低合规风险。",
  },
];

const baseFeatures = [
  {
    icon: Store,
    title: "多店铺管理",
    description: "一个工作台管理多个微信小店，账号数据隔离，适合团队持续运营。",
  },
  {
    icon: CalendarClock,
    title: "自动化调度",
    description: "支持定时同步、定时提审和任务运行记录，减少重复检查。",
  },
  {
    icon: Boxes,
    title: "本地可控",
    description: "以浏览器扩展运行，下载和更新方式面向国内使用环境设计。",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
          <Reveal>
            <div>
              <Badge className="mb-5">微信小店商家的浏览器工作台</Badge>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-normal text-foreground sm:text-5xl">
                把商品搬家、订单处理和店铺任务放进一个扩展里
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
                店小七面向微信小店商家，连接淘宝/天猫工作页和微信小店后台，帮助多店铺团队减少重复操作，把日常运营流程做得更稳定。
              </p>
              <div id="download" className="mt-8">
                <DownloadButtons />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ProductPreview />
          </Reveal>
        </section>

        <section id="features" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <Badge className="mb-4">核心工作流</Badge>
            <h2 className="text-3xl font-semibold tracking-normal text-foreground">围绕微信小店日常运营设计</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              从采集、提审到订单处理，把高频操作集中到同一个工作台，帮助商家更快发现风险并完成日常运营。
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {coreFeatures.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.05}>
                <FeatureCard {...feature} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
          <Separator className="mb-10" />
          <div className="mb-8 max-w-2xl">
            <Badge className="mb-4">运营基础</Badge>
            <h2 className="text-3xl font-semibold tracking-normal text-foreground">支撑团队长期稳定使用</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              多店铺隔离、任务调度和本地扩展运行能力，让日常流程更容易被团队持续执行。
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {baseFeatures.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.05}>
                <FeatureCard {...feature} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
          <Reveal>
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold tracking-normal text-foreground">准备开始使用店小七？</h2>
                  <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                    进入安装文档查看更新器安装、ZIP 手动安装和首次店铺配置步骤。
                  </p>
                </div>
                <DownloadButtons showDocs={false} />
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
