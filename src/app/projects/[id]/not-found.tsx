import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";

export default function ProjectNotFound() {
  return (
    <div className="pt-32 pb-24">
      <Container size="small">
        <Card hoverable={false} className="p-8 sm:p-12 text-center space-y-5">
          <p className="text-xs font-mono uppercase tracking-widest text-[#a9bed5]">
            404 — Project Not Found
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#f3f1ec]">
            Project record not found.
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-md mx-auto">
            The requested project ID is not part of the verified portfolio archive.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-white rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Projects</span>
            </Link>
          </div>
        </Card>
      </Container>
    </div>
  );
}
