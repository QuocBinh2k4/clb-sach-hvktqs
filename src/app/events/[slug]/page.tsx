import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  Users,
  ExternalLink,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { EventRegisterForm } from "@/components/EventRegisterForm";
import { EVENT_STATUS_LABELS, formatDateTime } from "@/lib/format";

export const revalidate = 60;

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await prisma.event.findFirst({
    where: { OR: [{ slug }, { id: slug }] },
    include: { _count: { select: { registrations: true } } },
  });

  if (!event) notFound();

  const isFull = Boolean(
    event.maxParticipants && event._count.registrations >= event.maxParticipants
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/events"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#425A4B] hover:text-[#008F39] mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại danh sách Sự kiện CLB
      </Link>

      <div className="grid gap-10 lg:grid-cols-12 items-start">
        <article className="lg:col-span-8 space-y-6">
          <div className="overflow-hidden rounded-3xl border border-[#D7E5DC] bg-white shadow-sm">
            <img
              src={event.coverImage}
              alt={event.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                  event.status === "UPCOMING" || event.status === "ONGOING"
                    ? "bg-[#008F39] text-white"
                    : "bg-[#0B3B22] text-[#FACC15]"
                }`}
              >
                {EVENT_STATUS_LABELS[event.status] || event.status}
              </span>
              <span className="rounded-full bg-[#E8F6ED] px-3 py-1 text-xs font-bold text-[#006E2C]">
                {event.category}
              </span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0B3B22] leading-tight">
              {event.title}
            </h1>
            <p className="text-base font-medium text-[#425A4B] leading-relaxed">
              {event.summary}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 rounded-2xl border border-[#D7E5DC] bg-white p-5 text-sm">
            <div className="flex items-start gap-2.5">
              <CalendarDays className="h-5 w-5 text-[#008F39] shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-bold uppercase text-slate-400">
                  Thời gian
                </p>
                <p className="font-semibold text-[#0B3B22]">
                  {formatDateTime(event.eventDate)}
                  {event.endTime ? ` – ${event.endTime}` : ""}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="h-5 w-5 text-[#008F39] shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-bold uppercase text-slate-400">
                  Địa điểm
                </p>
                <p className="font-semibold text-[#0B3B22]">{event.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Users className="h-5 w-5 text-[#008F39] shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-bold uppercase text-slate-400">
                  Lượt đăng ký
                </p>
                <p className="font-semibold text-[#0B3B22]">
                  {event._count.registrations}
                  {event.maxParticipants ? ` / ${event.maxParticipants} chỗ` : " người"}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#D7E5DC] bg-white p-6 sm:p-8 space-y-4">
            <h2 className="font-editorial text-xl font-bold text-[#0B3B22]">
              Chi tiết chương trình
            </h2>
            <div className="text-sm sm:text-base leading-relaxed text-[#334155] whitespace-pre-line">
              {event.content}
            </div>

            {event.facebookPostUrl && (
              <div className="pt-4 border-t border-[#EAF3ED]">
                <a
                  href={event.facebookPostUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B3B22] px-4 py-2.5 text-sm font-bold text-[#FACC15] hover:bg-[#14532D]"
                >
                  Xem bài viết gốc trên Fanpage CLB BAM
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </article>

        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <EventRegisterForm
            eventId={event.id}
            eventStatus={event.status}
            isFull={isFull}
          />
          <div className="rounded-2xl border border-[#D7E5DC] bg-[#F6FAF7] p-5 text-xs text-[#425A4B] space-y-2">
            <p className="font-bold text-[#0B3B22] inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#008F39]" />
              Lưu ý dành cho người tham dự
            </p>
            <p>
              Phòng sinh hoạt CLB Sách &amp; Hành Động HVKTQS (BAM) đặt tại Phòng 412, Tầng 4, Tòa S9 mới (hoạt động Thứ 7 &amp; Chủ Nhật hàng tuần).
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
