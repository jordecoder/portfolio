import {
  CircleDashed,
  Database,
  FileText,
  FolderGit2,
  GitCommitHorizontal,
  GitPullRequest,
  Globe,
  Video,
  type LucideIcon,
} from "lucide-react";
import type { SourceKind } from "@/content/sources";

const byKind: Record<SourceKind, LucideIcon> = {
  commit: GitCommitHorizontal,
  "pull-request": GitPullRequest,
  document: FileText,
  repository: FolderGit2,
  video: Video,
  live: Globe,
  data: Database,
  unlinked: CircleDashed,
};

/** Decorative: the words beside it always say what kind of source it is. */
export function SourceIcon({ kind, className }: { kind: SourceKind; className?: string }) {
  const Icon = byKind[kind];
  return <Icon aria-hidden="true" size={16} strokeWidth={1.75} className={className} />;
}
