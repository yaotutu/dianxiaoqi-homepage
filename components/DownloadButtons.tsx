import Link from "next/link";
import { Archive, Download, FileText } from "lucide-react";
import { downloads } from "@/config/downloads";
import { Button } from "@/components/ui/button";

interface DownloadButtonsProps {
  showDocs?: boolean;
}

export function DownloadButtons({ showDocs = true }: DownloadButtonsProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Button asChild size="lg">
        <a href={downloads.updaterDownloadUrl}>
          <Download />
          下载店小七更新器
        </a>
      </Button>
      <Button asChild variant="secondary" size="lg">
        <a href={downloads.zipDownloadUrl}>
          <Archive />
          下载 ZIP 安装包
        </a>
      </Button>
      {showDocs ? (
        <Button asChild variant="ghost" size="lg">
          <Link href="/docs/install">
            <FileText />
            查看安装教程
          </Link>
        </Button>
      ) : null}
    </div>
  );
}
