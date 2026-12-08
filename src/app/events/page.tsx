import React from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  Users,
  ExternalLink,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { CLUB_INFO, EVENT_STATUS_LABELS, formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const events = await prisma.event.findMany({
    include: { _count: { select: { registrations: true } } },
    orderBy: [{ eventDate: "desc" }],
  });

  const upcoming = events.filter((e) => e.status !== "PAST");
  const past = events.filter((e) => e.status === "PAST");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D7E5DC] pb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#008F39]">
            <CalendarDays className="h-4 w-4" />
            Tin tức &amp; Hoạt động CLB
          </div>
          <h1 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-bold text-[#0B3B22]">
            Sự kiện CLB Sách &amp; Hành động HVKTQS
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#425A4B]">
            Nơi cập nhật các ngày hội đổi sách, tọa đàm kỹ năng, sinh hoạt đọc sách định kỳ và chiến dịch gây quỹ lan tỏa văn hóa đọc tại Học viện Kỹ thuật Quân sự.
          </p>
        </div>
        <a
          href={CLUB_INFO.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0B3B22] px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#14532D] shrink-0"
        >
          Xem thêm trên Fanpage Facebook
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      {/* Upcoming Events */}
      <section className="space-y-6">
        <h2 className="font-editorial text-2xl font-bold text-[#0B3B22]">
          Sự kiện sắp &amp; đang diễn ra ({upcoming.length})
        </h2>

        {upcoming.length === 0 ? (
          <div className="rounded-2xl border border-[#D7E5DC] bg-white p-10 text-center text-sm text-[#425A4B]">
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
                className="group card-elevated flex flex-col overflow-hidden rounded-2xl border border-[#D7E5DC] bg-white shadow-2xs hover:border-[#008F39]/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E4F0E8]">
                  <img
                    src={ev.coverImage}
                    alt={ev.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#008F39] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                    {EVENT_STATUS_LABELS[ev.status] || ev.status}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#0B3B22]">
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
                      <span className="inline-flex items-center gap-1 text-[#425A4B]">
                        <Clock className="h-3.5 w-3.5" /> đến {ev.endTime}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-editorial text-xl font-bold text-[#0B3B22] group-hover:text-[#008F39] transition line-clamp-2">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#425A4B] line-clamp-3 flex-1">
                    {ev.summary}
                  </p>

                  <div className="mt-4 pt-3.5 border-t border-[#EAF3ED] space-y-2">
                    <p className="flex items-center gap-1.5 text-xs text-[#425A4B]">
                      <MapPin className="h-3.5 w-3.5 text-[#008F39] shrink-0" />
                      <span className="truncate">{ev.location}</span>
                    </p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0B3B22]">
                        <Users className="h-3.5 w-3.5 text-slate-400" />
                        {ev._count.registrations}
                        {ev.maxParticipants ? ` / ${ev.maxParticipants}` : ""} người đăng ký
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

      {/* Past Events */}
      {past.length > 0 && (
        <section className="space-y-6">
          <h2 className="font-editorial text-2xl font-bold text-[#0B3B22]">
            Dấu ấn hoạt động đã diễn ra
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {past.map((ev) => (
              <a
                key={ev.id}
                href={ev.facebookPostUrl || CLUB_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group card-elevated flex flex-col overflow-hidden rounded-2xl border border-[#D7E5DC] bg-white/90 shadow-2xs hover:bg-white hover:border-[#008F39]/40"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#E4F0E8]">
                  <img
                    src={ev.coverImage}
                    alt={ev.title}
                    className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0B3B22]/85 px-3 py-1 text-[11px] font-bold text-white">
                    Đã diễn ra
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs font-semibold text-[#425A4B]">
                    {formatDate(ev.eventDate)} • {ev.category}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-lg font-bold text-[#0B3B22] group-hover:text-[#008F39] line-clamp-2">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#425A4B] line-clamp-2 flex-1">
                    {ev.summary}
                  </p>
                  <div className="mt-3 pt-3 border-t border-[#EAF3ED] flex items-center justify-end">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#008F39]">
                      Xem bài viết Fanpage <ExternalLink className="h-3.5 w-3.5" />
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
