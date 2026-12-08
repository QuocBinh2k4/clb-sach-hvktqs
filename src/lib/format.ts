export function formatVND(amount: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: Date | string | null | undefined): string {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(d);
}

export function formatDateTime(date: Date | string | null | undefined): string {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(d);
}

export const BORROW_STATUS_META: Record<
  string,
  { label: string; color: string; bg: string; border: string }
> = {
  PENDING: {
    label: "Chờ duyệt mượn",
    color: "text-amber-800",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  BORROWED: {
    label: "Đang mượn",
    color: "text-sky-800",
    bg: "bg-sky-50",
    border: "border-sky-200",
  },
  RETURN_REQUESTED: {
    label: "Đang hẹn trả",
    color: "text-orange-800",
    bg: "bg-[#E8F6ED]",
    border: "border-[#008F39]/30",
  },
  RETURNED: {
    label: "Đã trả sách",
    color: "text-emerald-800",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
  REJECTED: {
    label: "Đã từ chối",
    color: "text-rose-800",
    bg: "bg-rose-50",
    border: "border-rose-200",
  },
  CANCELLED: {
    label: "Đã hủy",
    color: "text-slate-600",
    bg: "bg-slate-100",
    border: "border-slate-200",
  },
};

export const ORDER_STATUS_META: Record<
  string,
  { label: string; color: string; bg: string; border: string }
> = {
  PENDING: {
    label: "Chờ xác nhận",
    color: "text-amber-800",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  CONFIRMED: {
    label: "Đã xác nhận",
    color: "text-sky-800",
    bg: "bg-sky-50",
    border: "border-sky-200",
  },
  READY: {
    label: "Sẵn sàng nhận/giao",
    color: "text-orange-800",
    bg: "bg-[#E8F6ED]",
    border: "border-[#008F39]/30",
  },
  COMPLETED: {
    label: "Hoàn thành",
    color: "text-emerald-800",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
  CANCELLED: {
    label: "Đã hủy",
    color: "text-rose-800",
    bg: "bg-rose-50",
    border: "border-rose-200",
  },
};

export const PRODUCT_CATEGORY_LABELS: Record<string, string> = {
  KEYCHAIN: "Móc khóa CLB",
  LIXI: "Bao lì xì Tết",
  COMBO: "Combo gây quỹ",
};

export const EVENT_STATUS_LABELS: Record<string, string> = {
  UPCOMING: "Sắp diễn ra",
  ONGOING: "Đang diễn ra",
  PAST: "Đã diễn ra",
};

export const BOOK_CATEGORIES = [
  "Kỹ năng sống",
  "Lịch sử - Quân sự",
  "Khoa học - Công nghệ",
  "Văn học",
  "Tư duy - Kinh tế",
  "Tâm lý học",
];

export const CLUB_INFO = {
  name: "CLB Sách & Hành Động - HVKTQS (BAM)",
  shortName: "BAM HVKTQS",
  motto: "Đọc sách — Tư duy để Hành động",
  founded: "10/10/2016",
  academy: "Học viện Kỹ thuật Quân sự (MTA)",
  address: "Số 236 Hoàng Quốc Việt, Bắc Từ Liêm, Hà Nội",
  deskLocation: "Phòng 412, Tầng 4, Tòa S9 mới — Học viện Kỹ thuật Quân sự",
  schedule: "Thứ 7 & Chủ Nhật (Cuối tuần)",
  facebookUrl:
    process.env.NEXT_PUBLIC_FACEBOOK_URL ||
    "https://www.facebook.com/sachvahanhdongHVKTQS",
  email: "clbsachvahanhdonghvktqs@gmail.com",
  hotline: "0862.711.223",
  vietqrBank: process.env.NEXT_PUBLIC_VIETQR_BANK || "MB",
  vietqrAccount: process.env.NEXT_PUBLIC_VIETQR_ACCOUNT || "0862711223",
  vietqrAccountName:
    process.env.NEXT_PUBLIC_VIETQR_ACCOUNT_NAME ||
    "CLB SACH VA HANH DONG HVKTQS",
};

export function buildVietQRUrl(amount: number, addInfo: string): string {
  const bank = encodeURIComponent(CLUB_INFO.vietqrBank);
  const acc = encodeURIComponent(CLUB_INFO.vietqrAccount);
  const name = encodeURIComponent(CLUB_INFO.vietqrAccountName);
  const info = encodeURIComponent(addInfo);
  return `https://img.vietqr.io/image/${bank}-${acc}-compact2.png?amount=${Math.max(
    0,
    Math.round(amount)
  )}&addInfo=${info}&accountName=${name}`;
}

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
