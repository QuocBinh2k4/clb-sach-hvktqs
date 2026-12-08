"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2, Upload, X, CheckCircle2, Package } from "lucide-react";
import {
  ORDER_STATUS_META,
  PRODUCT_CATEGORY_LABELS,
  formatDateTime,
  formatVND,
} from "@/lib/format";

export type AdminProductDTO = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number | null;
  description: string;
  image: string;
  stock: number;
  badge: string;
  featured: boolean;
  active: boolean;
};

export type AdminOrderDTO = {
  id: string;
  orderCode: string;
  customerName: string;
  studentCode: string;
  unit: string;
  phone: string;
  deliveryMethod: string;
  deliveryAddress: string;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  totalAmount: number;
  note: string;
  createdAt: string;
  items: {
    id: string;
    productName: string;
    unitPrice: number;
    quantity: number;
  }[];
};

const EMPTY_PRODUCT = {
  name: "",
  category: "KEYCHAIN",
  price: "25000",
  originalPrice: "",
  description: "",
  image: "/images/product-keychain-acrylic.jpg",
  stock: "30",
  badge: "Mới",
  featured: true,
  active: true,
};

export function AdminShopTab({
  products,
  orders,
  onRefresh,
  toast,
}: {
  products: AdminProductDTO[];
  orders: AdminOrderDTO[];
  onRefresh: () => Promise<void>;
  toast: (msg: string, type?: "success" | "error") => void;
}) {
  const [subTab, setSubTab] = useState<"orders" | "products">("orders");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [busyOrderId, setBusyOrderId] = useState<string | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_PRODUCT);
    setModalOpen(true);
  };

  const openEdit = (p: AdminProductDTO) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      category: p.category,
      price: String(p.price),
      originalPrice: p.originalPrice ? String(p.originalPrice) : "",
      description: p.description,
      image: p.image,
      stock: String(p.stock),
      badge: p.badge,
      featured: p.featured,
      active: p.active,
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
      setForm((prev) => ({ ...prev, image: data.url }));
      toast("Đã tải ảnh sản phẩm lên!");
    } finally {
      setUploading(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        category: form.category,
        price: Number(form.price),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : null,
        description: form.description,
        image: form.image,
        stock: Number(form.stock),
        badge: form.badge,
        featured: form.featured,
        active: form.active,
      };
      const url = editingId ? `/api/products/${editingId}` : "/api/products";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Không thể lưu sản phẩm.", "error");
        return;
      }
      toast(editingId ? "Đã cập nhật sản phẩm!" : "Đã thêm sản phẩm vào Cửa hàng!");
      setModalOpen(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (p: AdminProductDTO) => {
    if (!confirm(`Xóa / ẩn sản phẩm "${p.name}" khỏi cửa hàng?`)) return;
    const res = await fetch(`/api/products/${p.id}`, { method: "DELETE" });
    if (!res.ok) {
      toast("Không thể xóa sản phẩm.", "error");
      return;
    }
    toast("Đã cập nhật danh mục sản phẩm.");
    await onRefresh();
  };

  const updateOrder = async (
    orderId: string,
    payload: { paymentStatus?: string; orderStatus?: string }
  ) => {
    setBusyOrderId(orderId);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        toast("Không thể cập nhật đơn hàng.", "error");
        return;
      }
      toast("Đã cập nhật trạng thái đơn hàng!");
      await onRefresh();
    } finally {
      setBusyOrderId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSubTab("orders")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              subTab === "orders"
                ? "bg-[#0B3B22] text-white"
                : "bg-white border border-[#D7E5DC] text-[#0B3B22]"
            }`}
          >
            Đơn hàng Gây quỹ ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab("products")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              subTab === "products"
                ? "bg-[#0B3B22] text-white"
                : "bg-white border border-[#D7E5DC] text-[#0B3B22]"
            }`}
          >
            Kho Móc khóa &amp; Lì xì ({products.length})
          </button>
        </div>

        {subTab === "products" && (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-[#008F39] px-4 py-2 text-xs font-bold text-white hover:bg-[#006E2C]"
          >
            <Plus className="h-4 w-4" />
            Thêm sản phẩm mới
          </button>
        )}
      </div>

      {/* Orders View */}
      {subTab === "orders" ? (
        orders.length === 0 ? (
          <div className="rounded-2xl border border-[#D7E5DC] bg-white p-12 text-center text-sm text-[#425A4B]">
            Chưa có đơn hàng nào từ cửa hàng.
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((ord) => {
              const meta = ORDER_STATUS_META[ord.orderStatus] || ORDER_STATUS_META.PENDING;
              const isBusy = busyOrderId === ord.id;
              return (
                <div
                  key={ord.id}
                  className="rounded-2xl border border-[#D7E5DC] bg-white p-5 shadow-2xs space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAF3ED] pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold text-[#0B3B22]">
                        #{ord.orderCode}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${meta.bg} ${meta.color} ${meta.border}`}
                      >
                        {meta.label}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          ord.paymentStatus === "PAID"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-800"
                        }`}
                      >
                        {ord.paymentMethod} •{" "}
                        {ord.paymentStatus === "PAID"
                          ? "Đã thanh toán"
                          : "Chưa thanh toán"}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">
                      {formatDateTime(ord.createdAt)}
                    </span>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="text-xs text-[#425A4B] space-y-1">
                      <p className="text-sm font-bold text-[#0B3B22]">
                        {ord.customerName}{" "}
                        {ord.studentCode ? `(${ord.studentCode})` : ""}
                      </p>
                      <p>
                        SĐT: <strong>{ord.phone}</strong>{" "}
                        {ord.unit ? `• ${ord.unit}` : ""}
                      </p>
                      <p>Nhận hàng: {ord.deliveryAddress}</p>
                      {ord.note && (
                        <p className="italic text-[#0B3B22]">Ghi chú: {ord.note}</p>
                      )}
                    </div>

                    <div className="space-y-1.5 text-xs bg-[#F6FAF7] rounded-xl p-3">
                      {ord.items.map((item) => (
                        <div key={item.id} className="flex justify-between gap-2">
                          <span className="text-[#0B3B22]">
                            {item.productName} × {item.quantity}
                          </span>
                          <span className="font-bold text-[#0B3B22]">
                            {formatVND(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                      <div className="border-t border-[#C4D9CC] pt-1.5 flex justify-between font-bold text-sm text-[#008F39]">
                        <span>Tổng cộng</span>
                        <span>{formatVND(ord.totalAmount)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Admin Order Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EAF3ED]">
                    <div className="flex flex-wrap items-center gap-2">
                      {ord.paymentStatus !== "PAID" &&
                        ord.orderStatus !== "CANCELLED" && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              updateOrder(ord.id, { paymentStatus: "PAID" })
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Xác nhận đã nhận tiền
                          </button>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#425A4B]">Trạng thái đơn:</span>
                      <select
                        disabled={isBusy}
                        value={ord.orderStatus}
                        onChange={(e) =>
                          updateOrder(ord.id, { orderStatus: e.target.value })
                        }
                        className="rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-1.5 text-xs font-bold text-[#0B3B22]"
                      >
                        <option value="PENDING">Chờ xác nhận</option>
                        <option value="CONFIRMED">Đã xác nhận</option>
                        <option value="READY">Sẵn sàng nhận/giao</option>
                        <option value="COMPLETED">Hoàn thành</option>
                        <option value="CANCELLED">Hủy đơn</option>
                      </select>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        /* Products View */
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <div
              key={p.id}
              className={`rounded-2xl border border-[#D7E5DC] bg-white p-4 shadow-2xs flex flex-col gap-3 ${
                !p.active ? "opacity-60" : ""
              }`}
            >
              <div className="flex gap-3">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-20 w-20 rounded-xl object-cover shrink-0 bg-[#E4F0E8]"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-bold uppercase text-[#008F39]">
                    {PRODUCT_CATEGORY_LABELS[p.category] || p.category}
                  </span>
                  <h4 className="font-editorial text-sm font-bold text-[#0B3B22] line-clamp-2">
                    {p.name}
                  </h4>
                  <p className="mt-1 text-sm font-extrabold text-[#008F39]">
                    {formatVND(p.price)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#EAF3ED] pt-3 text-xs">
                <span className="inline-flex items-center gap-1 text-[#425A4B]">
                  <Package className="h-3.5 w-3.5" />
                  Tồn kho: <strong className="text-[#0B3B22]">{p.stock}</strong>
                  {!p.active && " (Đang ẩn)"}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(p)}
                    className="rounded-lg border border-[#C4D9CC] p-1.5 text-[#0B3B22] hover:text-[#008F39]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(p)}
                    className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B3B22]/50 backdrop-blur-[2px] overflow-y-auto">
          <form
            onSubmit={handleSaveProduct}
            className="animate-modal-pop w-full max-w-xl rounded-2xl border border-[#D7E5DC] bg-white p-6 shadow-2xl space-y-4 my-8"
          >
            <div className="flex items-center justify-between border-b border-[#EAF3ED] pb-3">
              <h3 className="font-editorial text-xl font-bold text-[#0B3B22]">
                {editingId ? "Cập nhật sản phẩm" : "Thêm Móc khóa / Bao lì xì mới"}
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
                  Tên sản phẩm *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Danh mục *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                >
                  <option value="KEYCHAIN">Móc khóa CLB</option>
                  <option value="LIXI">Bao lì xì Tết</option>
                  <option value="COMBO">Combo gây quỹ</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Nhãn nổi bật (Badge)
                </label>
                <input
                  type="text"
                  value={form.badge}
                  onChange={(e) => setForm({ ...form, badge: e.target.value })}
                  placeholder="VD: Bán chạy, Phiên bản Tết..."
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Giá bán (VNĐ) *
                </label>
                <input
                  type="number"
                  min={1000}
                  step={1000}
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Số lượng tồn kho *
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  className="w-full rounded-xl border border-[#C4D9CC] bg-[#F6FAF7] px-3 py-2 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B3B22] mb-1">
                  Hình ảnh sản phẩm *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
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
                  Mô tả sản phẩm *
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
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
                {saving ? "Đang lưu..." : editingId ? "Lưu thay đổi" : "Thêm sản phẩm"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
