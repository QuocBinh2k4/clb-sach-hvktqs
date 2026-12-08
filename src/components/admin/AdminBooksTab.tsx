"use client";

import React, { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, Search, Upload, X } from "lucide-react";
import { BOOK_CATEGORIES } from "@/lib/format";
import type { BookDTO } from "@/components/BooksCatalogClient";

const EMPTY_BOOK = {
  code: "",
  title: "",
  author: "",
  category: "Kỹ năng sống",
  publisher: "",
  publishYear: "",
  pages: "",
  description: "",
  coverImage: "",
  accentColor: "#0B3B22",
  totalCopies: "3",
  availableCopies: "3",
  shelfLocation: "Tủ A1 - Phòng 412, Tầng 4, S9 mới",
  featured: false,
};

export function AdminBooksTab({
  books,
  onRefresh,
  toast,
}: {
  books: BookDTO[];
  onRefresh: () => Promise<void>;
  toast: (msg: string, type?: "success" | "error") => void;
}) {
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_BOOK);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return books;
    return books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q)
    );
  }, [books, query]);

  const openCreate = () => {
    setEditingId(null);
    const nextNum = String(books.length + 1).padStart(3, "0");
    setForm({ ...EMPTY_BOOK, code: `BNA-${nextNum}` });
    setModalOpen(true);
  };

  const openEdit = (b: BookDTO) => {
    setEditingId(b.id);
    setForm({
      code: b.code,
      title: b.title,
      author: b.author,
      category: b.category,
      publisher: b.publisher,
      publishYear: b.publishYear ? String(b.publishYear) : "",
      pages: b.pages ? String(b.pages) : "",
      description: b.description,
      coverImage: b.coverImage,
      accentColor: b.accentColor || "#0B3B22",
      totalCopies: String(b.totalCopies),
      availableCopies: String(b.availableCopies),
      shelfLocation: b.shelfLocation,
      featured: b.featured,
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
      toast("Đã tải ảnh bìa sách lên!");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        code: form.code,
        title: form.title,
        author: form.author,
        category: form.category,
        publisher: form.publisher,
        publishYear: form.publishYear ? Number(form.publishYear) : null,
        pages: form.pages ? Number(form.pages) : null,
        description: form.description,
        coverImage: form.coverImage,
        accentColor: form.accentColor,
        totalCopies: Number(form.totalCopies),
        availableCopies: Number(form.availableCopies),
        shelfLocation: form.shelfLocation,
        featured: form.featured,
      };
      const url = editingId ? `/api/books/${editingId}` : "/api/books";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Không thể lưu sách.", "error");
        return;
      }
      toast(editingId ? "Đã cập nhật thông tin sách!" : "Đã thêm đầu sách mới vào tủ sách!");
      setModalOpen(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (b: BookDTO) => {
    if (!confirm(`Xóa đầu sách "${b.title}" (${b.code}) khỏi tủ sách?`)) return;
    const res = await fetch(`/api/books/${b.id}`, { method: "DELETE" });
    if (!res.ok) {
      toast("Không thể xóa sách.", "error");
      return;
    }
    toast("Đã xóa đầu sách.");
    await onRefresh();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo mã, tên sách hoặc tác giả..."
            className="w-full rounded-xl border border-[#C4D9CC] bg-white py-2.5 pl-9 pr-3 text-sm focus:border-[#008F39] focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#008F39] px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#006E2C]"
        >
          <Plus className="h-4 w-4" />
          Thêm đầu sách mới
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#D7E5DC] bg-white shadow-2xs">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#D7E5DC] bg-[#F6FAF7] text-xs uppercase text-[#425A4B]">
            <tr>
              <th className="px-4 py-3 font-bold">Mã</th>
              <th className="px-4 py-3 font-bold">Tên sách &amp; Tác giả</th>
              <th className="px-4 py-3 font-bold">Thể loại</th>
              <th className="px-4 py-3 font-bold">Vị trí kệ</th>
              <th className="px-4 py-3 font-bold text-center">Sẵn sàng / Tổng</th>
              <th className="px-4 py-3 font-bold text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAF3ED]">
            {filtered.map((b) => (
              <tr key={b.id} className="hover:bg-[#F6FAF7]/60">
                <td className="px-4 py-3 font-mono text-xs font-bold text-[#0B3B22]">
                  {b.code}
                </td>
                <td className="px-4 py-3">
                  <p className="font-bold text-[#0B3B22]">{b.title}</p>
                  <p className="text-xs text-[#425A4B]">{b.author}</p>
                </td>
                <td className="px-4 py-3 text-xs font-semibold text-[#008F39]">
                  {b.category}
                </td>
                <td className="px-4 py-3 text-xs text-[#425A4B]">{b.shelfLocation}</td>
                <td className="px-4 py-3 text-center">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      b.availableCopies > 0
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {b.availableCopies} / {b.totalCopies}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(b)}
                      className="rounded-lg border border-[#C4D9CC] p-1.5 text-[#0B3B22] hover:border-[#008F39] hover:text-[#008F39]"
                      title="Chỉnh sửa"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(b)}
                      className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                      title="Xóa sách"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B3B22]/50 backdrop-blur-[2px] overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="animate-modal-pop w-full max-w-2xl rounded-2xl border border-[#D7E5DC] bg-white p-6 shadow-2xl space-y-4 my-8"
          >
            <div className="flex items-center justify-between border-b border-[#EAF3ED] pb-3">
              <h3 className="font-editorial text-xl font-bold text-[#0B3B22]">
                {editingId ? "Cập nhật thông tin sách" : "Thêm đầu sách mới"}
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
              <div>
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Mã sách *
                </label>
                <input
                  type="text"
                  required
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Thể loại *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                >
                  {BOOK_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Tên sách *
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
                  Tác giả *
                </label>
                <input
                  type="text"
                  required
                  value={form.author}
                  onChange={(e) => setForm({ ...form, author: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Nhà xuất bản
                </label>
                <input
                  type="text"
                  value={form.publisher}
                  onChange={(e) => setForm({ ...form, publisher: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                    Tổng số bản *
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={form.totalCopies}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        totalCopies: e.target.value,
                        availableCopies: editingId ? form.availableCopies : e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                    Còn sẵn *
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={form.availableCopies}
                    onChange={(e) => setForm({ ...form, availableCopies: e.target.value })}
                    className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Vị trí tủ / kệ
                </label>
                <input
                  type="text"
                  value={form.shelfLocation}
                  onChange={(e) => setForm({ ...form, shelfLocation: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Ảnh bìa (dán URL hoặc tải ảnh từ máy — để trống sẽ dùng bìa thiết kế CLB)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={form.coverImage}
                    onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                    placeholder="/uploads/... hoặc https://..."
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
                  Giới thiệu nội dung sách
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-bold text-[#0B3B22] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="accent-[#008F39]"
                />
                Hiển thị nổi bật trên Trang chủ
              </label>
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
                {saving ? "Đang lưu..." : editingId ? "Lưu thay đổi" : "Thêm sách"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
