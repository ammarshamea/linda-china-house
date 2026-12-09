"use client";

import { useRef, useState, type ReactNode } from "react";
import Pagination, { paginate } from "@/components/Pagination";

type Props = {
  /** Server-rendered items, one per list entry. */
  items: { key: string; node: ReactNode }[];
  perPage: number;
  label: string;
  listClassName?: string;
};

/** Client-side paging over items rendered on the server. Scrolls back to the list top on page change. */
export default function PaginatedList({ items, perPage, label, listClassName = "" }: Props) {
  const [requested, setRequested] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const { page, pageCount, shown } = paginate(items, requested, perPage);

  const goTo = (n: number) => {
    setRequested(n);
    top.current?.scrollIntoView({ block: "start" });
  };

  return (
    <div ref={top} className="scroll-mt-24 md:scroll-mt-28">
      <ul aria-label={label} className={listClassName}>
        {shown.map((item) => (
          <li key={item.key} className="flex">
            {item.node}
          </li>
        ))}
      </ul>
      <Pagination page={page} pageCount={pageCount} onChange={goTo} className="mt-8 md:mt-12" />
    </div>
  );
}
