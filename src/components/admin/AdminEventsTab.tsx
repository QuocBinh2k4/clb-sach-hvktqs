"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2, Users, Upload, X, CalendarDays } from "lucide-react";
import { EVENT_STATUS_LABELS, formatDate } from "@/lib/format";

export type AdminEventDTO = {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  coverImage: string;
  eventDate: string;
  endTime: string;
  location: string;
  status: string;
  maxParticipants: number | null;
  featured: boolean;
  facebookPostUrl: string;
  _count: { registrations: number };
};

type EventAttendee = {
  id: string;
  fullName: string;
  studentCode: string;
  unit: string;
  phone: string;
  email: string;
  note: string;
  createdAt: string;
};

const EMPTY_EVENT = {
  title: "",
  category: "Hội sách",
  summary: "",
  content: "",
  coverImage: "/images/events/dem-sach-khi-gio-thay-mau.jpg",
  eventDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 16),
  endTime: "17:00",
  location: "Phòng 412, Tầng 4, Tòa S9 mới — Học viện Kỹ thuật Quân sự",
  status: "UPCOMING",
  maxParticipants: "150",
  featured: true,
  facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS",
};

export function AdminEventsTab({
  events,
  onRefresh,
  toast,
}: {
  events: AdminEventDTO[];
  onRefresh: () => Promise<void>;
  toast: (msg: string, type?: "success" | "error") => void;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_EVENT);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [attendeesModal, setAttendeesModal] = useState<{
    title: string;
    list: EventAttendee[];
  } | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_EVENT);
    setModalOpen(true);
  };

  const openEdit = (ev: AdminEventDTO) => {
    setEditingId(ev.id);
    setForm({
      title: ev.title,
      category: ev.category,
      summary: ev.summary,
      content: ev.content,
      coverImage: ev.coverImage,
      eventDate: new Date(ev.eventDate).toISOString().slice(0, 16),
      endTime: ev.endTime,
      location: ev.location,
      status: ev.status,
      maxParticipants: ev.maxParticipants ? String(ev.maxParticipants) : "",
      featured: ev.featured,
      facebookPostUrl: ev.facebookPostUrl,
    });
    setModalOpen(true);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Tải ảnh thất bại.", "error");
        return;
      }
      setForm((prev) => ({ ...prev, coverImage: data.url }));
      toast("Đã tải ảnh sự kiện lên!");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        maxParticipants: form.maxParticipants ? Number(form.maxParticipants) : null,
      };
      const url = editingId ? `/api/events/${editingId}` : "/api/events";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Không thể lưu sự kiện.", "error");
        return;
      }
      toast(editingId ? "Đã cập nhật sự kiện!" : "Đã đăng sự kiện mới lên website!");
      setModalOpen(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (ev: AdminEventDTO) => {
    if (!confirm(`Xóa sự kiện "${ev.title}"?`)) return;
    const res = await fetch(`/api/events/${ev.id}`, { method: "DELETE" });
    if (!res.ok) {
      toast("Không thể xóa sự kiện.", "error");
      return;
    }
    toast("Đã xóa sự kiện.");
    await onRefresh();
  };

  const openAttendees = async (ev: AdminEventDTO) => {
    const res = await fetch(`/api/events/${ev.id}`, { cache: "no-store" });
    if (!res.ok) {
      toast("Không tải được danh sách đăng ký.", "error");
      return;
    }
    const data = await res.json();
    setAttendeesModal({
      title: ev.title,
      list: data.event?.registrations || [],
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-[#425A4B]">
          Tổng cộng <strong className="text-[#0B3B22]">{events.length}</strong> bài sự kiện &amp; hoạt động CLB
        </p>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-[#008F39] px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#006E2C]"
        >
          <Plus className="h-4 w-4" />
          Đăng sự kiện mới
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {events.map((ev) => (
          <div
            key={ev.id}
            className="rounded-2xl border border-[#D7E5DC] bg-white p-4 shadow-2xs flex gap-4"
          >
            <img
              src={ev.coverImage}
              alt={ev.title}
              className="h-28 w-28 sm:w-36 rounded-xl object-cover shrink-0 bg-[#E4F0E8]"
            />
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#E8F6ED] px-2 py-0.5 text-[11px] font-bold text-[#006E2C]">
                    {ev.category}
                  </span>
                  <span className="rounded-full bg-[#F6FAF7] border border-[#D7E5DC] px-2 py-0.5 text-[11px] font-semibold text-[#0B3B22]">
                    {EVENT_STATUS_LABELS[ev.status] || ev.status}
                  </span>
                </div>
                <h3 className="mt-1 font-editorial text-base font-bold text-[#0B3B22] line-clamp-2">
                  {ev.title}
                </h3>
                <p className="mt-1 text-xs text-[#425A4B] flex items-center gap-1">
                  <CalendarDays className="h-3.5 w-3.5 text-[#008F39]" />
                  {formatDate(ev.eventDate)} • {ev.location}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#EAF3ED] flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => openAttendees(ev)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F6FAF7] border border-[#C4D9CC] px-2.5 py-1 text-xs font-bold text-[#0B3B22] hover:border-[#008F39]"
                >
                  <Users className="h-3.5 w-3.5 text-[#008F39]" />
                  {ev._count.registrations} người đăng ký
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(ev)}
                    className="rounded-lg border border-[#C4D9CC] p-1.5 text-[#0B3B22] hover:text-[#008F39]"
                    title="Sửa sự kiện"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(ev)}
                    className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                    title="Xóa sự kiện"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B3B22]/50 backdrop-blur-[2px] overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="animate-modal-pop w-full max-w-2xl rounded-2xl border border-[#D7E5DC] bg-white p-6 shadow-2xl space-y-4 my-8"
          >
            <div className="flex items-center justify-between border-b border-[#EAF3ED] pb-3">
              <h3 className="font-editorial text-xl font-bold text-[#0B3B22]">
                {editingId ? "Cập nhật sự kiện CLB" : "Đăng sự kiện / hoạt động mới"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-[#0B3B22]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Tên sự kiện *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Danh mục
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                >
                  <option value="Hội sách">Hội sách</option>
                  <option value="Tọa đàm">Tọa đàm</option>
                  <option value="Sinh hoạt CLB">Sinh hoạt CLB</option>
                  <option value="Gây quỹ CLB">Gây quỹ CLB</option>
                  <option value="Tuyển thành viên">Tuyển thành viên</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Trạng thái
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                >
                  <option value="UPCOMING">Sắp diễn ra</option>
                  <option value="ONGOING">Đang diễn ra</option>
                  <option value="PAST">Đã diễn ra</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Thời gian bắt đầu *
                </label>
                <input
                  type="datetime-local"
                  required
                  value={form.eventDate}
                  onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                    Giờ kết thúc
                  </label>
                  <input
                    type="text"
                    value={form.endTime}
                    onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                    placeholder="17:00"
                    className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                    Giới hạn chỗ
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.maxParticipants}
                    onChange={(e) =>
                      setForm({ ...form, maxParticipants: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Địa điểm *
                </label>
                <input
                  type="text"
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Link bài viết sự kiện trên Fanpage Facebook *
                </label>
                <input
                  type="url"
                  required
                  value={form.facebookPostUrl}
                  onChange={(e) =>
                    setForm({ ...form, facebookPostUrl: e.target.value })
                  }
                  placeholder="https://www.facebook.com/photo/?fbid=... hoặc link bài viết Fanpage"
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Ảnh bìa sự kiện
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={form.coverImage}
                    onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                    className="flex-1 rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                  />
                  <label className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B3B22] px-3 py-2 text-xs font-bold text-[#0B3B22] cursor-pointer hover:bg-[#F6FAF7]">
                    <Upload className="h-3.5 w-3.5" />
                    {uploading ? "Đang tải..." : "Tải ảnh"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Mô tả ngắn (hiển thị trên thẻ sự kiện) *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Nội dung bài viết chi tiết *
                </label>
                <textarea
                  rows={5}
                  required
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-[#EAF3ED] pt-4">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-[#C4D9CC] px-4 py-2 text-sm font-semibold text-[#425A4B]"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#008F39] px-5 py-2 text-sm font-bold text-white hover:bg-[#006E2C] disabled:opacity-60"
              >
                {saving ? "Đang lưu..." : editingId ? "Lưu thay đổi" : "Đăng sự kiện"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Attendees Modal */}
      {attendeesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B3B22]/50 backdrop-blur-[2px]">
          <div className="animate-modal-pop w-full max-w-2xl rounded-2xl border border-[#D7E5DC] bg-white p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#EAF3ED] pb-3">
              <div>
                <h3 className="font-editorial text-lg font-bold text-[#0B3B22]">
                  Danh sách đăng ký tham gia ({attendeesModal.list.length})
                </h3>
                <p className="text-xs text-[#425A4B] line-clamp-1">
                  {attendeesModal.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAttendeesModal(null)}
                className="rounded-lg p-1 text-slate-400 hover:text-[#0B3B22]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {attendeesModal.list.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#425A4B]">
                  Chưa có người đăng ký tham gia sự kiện này.
                </p>
              ) : (
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F6FAF7] text-[#425A4B]">
                    <tr>
                      <th className="px-3 py-2">Họ tên</th>
                      <th className="px-3 py-2">Mã HV/SV &amp; Đơn vị</th>
                      <th className="px-3 py-2">Liên hệ</th>
                      <th className="px-3 py-2">Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAF3ED]">
                    {attendeesModal.list.map((a) => (
                      <tr key={a.id}>
                        <td className="px-3 py-2.5 font-bold text-[#0B3B22]">
                          {a.fullName}
                        </td>
                        <td className="px-3 py-2.5 text-[#425A4B]">
                          {a.studentCode} {a.unit ? `• ${a.unit}` : ""}
                        </td>
                        <td className="px-3 py-2.5 text-[#0B3B22]">
                          {a.phone}
                          {a.email && (
                            <span className="block text-[11px] text-slate-400">
                              {a.email}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-2.5 text-[#425A4B]">{a.note || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
