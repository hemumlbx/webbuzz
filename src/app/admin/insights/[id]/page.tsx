"use client";

import { useQuery } from "convex/react";
import { useParams } from "next/navigation";
import { api } from "../../../../../convex/_generated/api";
import { InsightEditor } from "@/components/admin/InsightEditor";
import { Spinner } from "@/components/admin/ui";

export default function EditInsightPage() {
  const { id } = useParams<{ id: string }>();
  const doc = useQuery(api.insights.adminGet, { id });
  if (doc === undefined) return <Spinner />;
  if (doc === null) return <p className="text-ink-600">This article no longer exists.</p>;
  return <InsightEditor key={doc._id} doc={doc} />;
}
