import React from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  Users,
  ExternalLink,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { OrnateDivider, OrnatePageBanner } from "@/components/ClubOrnaments";
import { CLUB_INFO, EVENT_STATUS_LABELS, formatDate } from "@/lib/format";

export const revalidate = 60;

export default async function EventsPage() {
  const events = await prisma.event.findMany({
    include: { _count: { select: { registrations: true } } },
    orderBy: [{ eventDate: "desc" }],
  });

  const upcoming = events.filter((e) => e.status !== "PAST");
  const past = events.filter((e) => e.status === "PAST");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      <OrnatePageBanner
        eyebrow="Tin tức & Dấu ấn CLB BAM HVKTQS"
        title="Sự kiện & Hoạt động Chính chủ"
        subtitle="Nơi tổng hợp các chương trình Đêm Sách, kỷ niệm thành lập, hội trại truyền thống và chiến dịch gây quỹ do chính CLB Sách & Hành Động Học viện Kỹ thuật Quân sự tổ chức."
        rightSlot={
          <a
            href={CLUB_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-5 py-3 text-sm font-extrabold text-[#072917] shadow-lg hover:bg-[#FDE047] transition"
          >
            Fanpage Facebook BAM
            <ExternalLink className="h-4 w-4" />
          </a>
        }
      />

      {/* Upcoming & Ongoing Events */}
      <section className="space-y-6">
        <div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#082D1A]">
            Hoạt động đang &amp; sắp diễn ra ({upcoming.length})
          </h2>
          <div className="mt-3">
            <OrnateDivider />
          </div>
        </div>

        {upcoming.length === 0 ? (
          <div className="rounded-2xl border border-[#D2E2D8] bg-white p-10 text-center text-sm text-[#3F5849]">
            Hiện chưa có sự kiện sắp diễn ra mới. Hãy theo dõi Fanpage CLB để cập nhật lịch sớm nhất nhé!
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((ev) => (
              <a
                key={ev.id}
                href={ev.facebookPostUrl || CLUB_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group card-elevated flex flex-col overflow-hidden rounded-2xl border border-[#D2E2D8] bg-white shadow-sm hover:border-[#D4A017]/75"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E4F0E8]">
                  <img
                    src={ev.coverImage}
                    alt={ev.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-108"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#008F39] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white ring-1 ring-[#FACC15]/80 shadow-md">
                    {EVENT_STATUS_LABELS[ev.status] || ev.status}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-[#072917]/90 px-2.5 py-1 text-[11px] font-bold text-[#FACC15] border border-[#FACC15]/30">
                    {ev.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-3 text-xs font-semibold text-[#008F39]">
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {formatDate(ev.eventDate)}
                    </span>
                    {ev.endTime && (
                      <span className="inline-flex items-center gap-1 text-[#3F5849]">
                        <Clock className="h-3.5 w-3.5" /> đến {ev.endTime}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-editorial text-xl font-bold text-[#082D1A] group-hover:text-[#008F39] transition line-clamp-2">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#3F5849] line-clamp-3 flex-1">
                    {ev.summary}
                  </p>

                  <div className="mt-4 pt-3.5 border-t border-[#EAF3ED] space-y-2">
                    <p className="flex items-center gap-1.5 text-xs text-[#3F5849]">
                      <MapPin className="h-3.5 w-3.5 text-[#008F39] shrink-0" />
                      <span className="truncate">{ev.location}</span>
                    </p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#082D1A]">
                        <Users className="h-3.5 w-3.5 text-slate-400" />
                        {ev._count.registrations}
                        {ev.maxParticipants ? ` / ${ev.maxParticipants}` : ""} quan tâm
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#008F39]">
                        Xem bài viết Fanpage <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Past Events Recap */}
      {past.length > 0 && (
        <section className="space-y-6">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#082D1A]">
              Recap &amp; Dấu ấn sự kiện đã diễn ra ({past.length})
            </h2>
            <div className="mt-3">
              <OrnateDivider />
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {past.map((ev) => (
              <a
                key={ev.id}
                href={ev.facebookPostUrl || CLUB_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group card-elevated flex flex-col overflow-hidden rounded-2xl border border-[#D2E2D8] bg-white shadow-sm hover:border-[#D4A017]/75"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E4F0E8]">
                  <img
                    src={ev.coverImage}
                    alt={ev.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-108"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#072917]/90 px-3 py-1 text-[11px] font-bold text-[#FACC15] border border-[#FACC15]/35">
                    Recap Sự kiện
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#082D1A]">
                    {ev.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs font-semibold text-[#008F39] inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {formatDate(ev.eventDate)}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-lg font-bold text-[#082D1A] group-hover:text-[#008F39] line-clamp-2">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#3F5849] line-clamp-2 flex-1">
                    {ev.summary}
                  </p>
                  <div className="mt-3 pt-3 border-t border-[#EAF3ED] flex items-center justify-between text-xs">
                    <span className="truncate text-[#3F5849] max-w-[55%]">
                      {ev.location}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#008F39] shrink-0">
                      Xem bài viết <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
