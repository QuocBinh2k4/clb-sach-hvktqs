import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const REAL_BAM_EVENTS = [
  {
    slug: "dem-sach-pho-thi-hoan-ca-bam-hvktqs",
    title: 'Đêm Sách "Phố Thị Hoan Ca" — Không Gian Đọc & Chia Sẻ Tri Thức BAM',
    category: "Đêm Sách",
    summary:
      "Chương trình Đêm Sách truyền thống của CLB Sách & Hành Động HVKTQS (BAM) mang đến không gian thưởng sách, giao lưu diễn giả, acoustic và kết nối bạn đọc Học viện.",
    content: `Đêm Sách là hoạt động thương hiệu đậm bản sắc của CLB Sách & Hành Động Học viện Kỹ thuật Quân sự (BAM), nơi những người trẻ yêu tri thức cùng tạm gác nhịp sống vội vã để lắng nghe những trang sách hay và câu chuyện truyền cảm hứng.

Đến với Đêm Sách "Phố Thị Hoan Ca", các bạn học viên và sinh viên sẽ được trải nghiệm:
- Không gian trưng bày & mượn sách miễn phí từ Tủ sách BAM HVKTQS.
- Phần giao lưu, chia sẻ góc nhìn đọc sâu cùng khách mời và các thế hệ thành viên BAM.
- Mini-concert acoustic ấm cúng kết hợp các trò chơi đố vui văn học nhận quà tặng độc quyền của CLB.
- Góc gây quỹ móc khóa & bao lì xì BAM nhằm bổ sung thêm nhiều đầu sách mới cho tủ sách Học viện.

Đăng ký giữ chỗ ngay trên website để Ban Tổ chức chuẩn bị chỗ ngồi và quà check-in chu đáo nhất!`,
    coverImage: "/images/events/dem-sach-khi-gio-thay-mau.jpg",
    eventDate: new Date("2026-12-20T18:30:00+07:00"),
    endTime: "21:30",
    location: "Sảnh Nhà H3 — Học viện Kỹ thuật Quân sự (236 Hoàng Quốc Việt)",
    status: "UPCOMING",
    maxParticipants: 200,
    featured: true,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS",
  },
  {
    slug: "chien-dich-gay-quy-xuan-moc-khoa-va-li-xi-bam-hvktqs",
    title: "Chiến Dịch Gây Quỹ Mùa Xuân BAM: Móc Khóa & Bao Lì Xì Tri Thức",
    category: "Gây quỹ CLB",
    summary:
      "Đồng hành cùng CLB Sách & Hành Động HVKTQS lan tỏa văn hóa đọc: toàn bộ lợi nhuận từ móc khóa và bao lì xì sẽ bổ sung sách mới cho tủ sách miễn phí của Học viện.",
    content: `Tiếp nối truyền thống 10 năm xây dựng văn hóa đọc tại Học viện Kỹ thuật Quân sự (10/10/2016 – 2026), CLB Sách & Hành Động HVKTQS (BAM) chính thức mở bán chiến dịch gây quỹ mùa Xuân với các ấn phẩm thiết kế mang đậm dấu ấn BAM & MTA.

Các sản phẩm gây quỹ chính thức:
1. Móc khóa biểu trưng CLB BAM (Mica cao cấp & Gỗ óc chó khắc laser tinh xảo).
2. Bộ Bao Lì Xì Tết "Xuân Tri Thức" và "Hành Động Vươn Xa" ép kim sang trọng.
3. Các gói Combo Tiết Kiệm tặng kèm Bookmark thiết kế riêng của CLB.

Bạn có thể đặt hàng trực tiếp tại mục Cửa hàng ngay trên website, quét mã VietQR tiện lợi hoặc nhận trực tiếp tại Phòng CLB (Phòng 412, Tầng 4, Tòa S9 mới) vào Thứ 7 & Chủ Nhật!`,
    coverImage: "/images/events/hoi-trai-60-nam-hvktqs-nhom.jpg",
    eventDate: new Date("2027-01-05T08:00:00+07:00"),
    endTime: "18:00",
    location: "Phòng 412, Tầng 4, Tòa S9 mới (T7 & CN) & Cửa hàng trực tuyến",
    status: "UPCOMING",
    maxParticipants: 300,
    featured: true,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS",
  },
  {
    slug: "dem-ky-niem-10-nam-tuoi-tre-bam-luu-dau-thanh-xuan",
    title: 'Đêm Kỷ Niệm 10 Năm Tuổi Trẻ BAM — "Lưu Dấu Thanh Xuân" (2016–2026)',
    category: "Kỷ niệm CLB",
    summary:
      "Cột mốc đáng nhớ đánh dấu hành trình 10 năm (10/10/2016 – 2026) của CLB Sách & Hành Động HVKTQS cùng các thế hệ thành viên, cựu thành viên, BNA Việt Nam và CLB bạn.",
    content: `Ngày 14/11 vừa qua, Đêm kỷ niệm 10 năm thành lập CLB Sách & Hành Động Học viện Kỹ thuật Quân sự với chủ đề "Lưu Dấu Thanh Xuân" đã diễn ra trong không khí trang trọng, ấm áp và tràn đầy cảm xúc.

CLB xin trân trọng gửi lời cảm ơn sâu sắc tới:
- Thủ trưởng Học viện, các phòng ban, đơn vị đã luôn quan tâm, tạo điều kiện cho các hoạt động văn hóa đọc của học viên, sinh viên.
- Đại diện Hệ thống Sách và Hành động Việt Nam cùng các CLB bạn đồng hành.
- Các thế hệ cựu thành viên, Ban Chủ nhiệm qua các thời kỳ và toàn thể thành viên BAM đã cùng nhau viết nên 10 năm rực rỡ với phương châm "Đọc sách — Tư duy để Hành động".

Hành trình mới đã mở ra — hẹn gặp tất cả mọi người trong thật nhiều dự án sách và sự kiện ý nghĩa sắp tới!`,
    coverImage: "/images/events/bam-10-nam-luu-dau-thanh-xuan.jpg",
    eventDate: new Date("2026-11-14T18:30:00+07:00"),
    endTime: "21:30",
    location: "Học viện Kỹ thuật Quân sự — 236 Hoàng Quốc Việt",
    status: "PAST",
    maxParticipants: 250,
    featured: true,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS",
  },
  {
    slug: "hoi-trai-ky-niem-60-nam-hvktqs-gian-trai-bam-va-lien-clb",
    title: "Hội Trại Kỷ Niệm 60 Năm HVKTQS (1966–2026) — Gian Trại BAM & Tiểu Đoàn 3",
    category: "Hội trại & Giao lưu",
    summary:
      "CLB Sách & Hành Động HVKTQS hòa mình vào không khí rộn ràng của Hội trại chào mừng 60 năm Ngày truyền thống Học viện Kỹ thuật Quân sự (28/10/1966 – 28/10/2026).",
    content: `Hướng tới kỷ niệm 60 năm Ngày truyền thống Học viện Kỹ thuật Quân sự (28/10/1966 – 28/10/2026), các thành viên BAM đã đồng hành cùng Tiểu đoàn 3 và Liên CLB Học viện dựng trại, tổ chức góc sách giao lưu và các hoạt động tập thể sôi nổi.

Gian trại mang đậm màu xanh tuổi trẻ và tinh thần đoàn kết học viên – sinh viên MTA, thu hút đông đảo bạn đọc ghé thăm chụp ảnh, chia sẻ cuốn sách yêu thích và tìm hiểu về các hoạt động định kỳ của BAM.`,
    coverImage: "/images/events/hoi-trai-60-nam-hvktqs-trai.jpg",
    eventDate: new Date("2026-10-06T08:00:00+07:00"),
    endTime: "17:30",
    location: "Khuôn viên Học viện Kỹ thuật Quân sự — 236 Hoàng Quốc Việt",
    status: "PAST",
    maxParticipants: 200,
    featured: true,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS",
  },
  {
    slug: "dem-hoi-giao-luu-va-phao-hoa-ky-niem-60-nam-hvktqs",
    title: "Đêm Hội Giao Lưu & Pháo Hoa Chào Mừng 60 Năm Truyền Thống HVKTQS",
    category: "Hội trại & Giao lưu",
    summary:
      "Khoảnh khắc bùng nổ cảm xúc của các thành viên CLB BAM cùng hàng nghìn học viên, sinh viên Học viện trong đêm hội giao lưu văn nghệ và pháo hoa rực rỡ.",
    content: `Khép lại ngày hội trại đầy năng lượng là Đêm hội giao lưu văn nghệ và màn pháo hoa rực rỡ chào mừng 60 năm xây dựng và trưởng thành của Học viện Kỹ thuật Quân sự.

Đây là dịp để các thế hệ thành viên BAM gắn kết thêm bền chặt, nạp đầy nhiệt huyết cho các dự án đọc sách, chạy bộ và hoạt động cộng đồng trong năm học mới.`,
    coverImage: "/images/events/dem-hoi-60-nam-phao-hoa.jpg",
    eventDate: new Date("2026-10-06T19:00:00+07:00"),
    endTime: "22:00",
    location: "Sân vận động — Học viện Kỹ thuật Quân sự",
    status: "PAST",
    maxParticipants: 300,
    featured: true,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS",
  },
  {
    slug: "dem-sach-khi-gio-thay-mau-bam-hvktqs-x-su-pham",
    title: 'Đêm Sách "Khi Gió Thay Màu" — BAM HVKTQS × Sách & Hành Động Sư Phạm',
    category: "Đêm Sách",
    summary:
      "Sự kiện giao lưu đọc sách liên trường đầy ấn tượng tại Sảnh H3 HVKTQS cùng sự góp mặt của các diễn giả: thầy Nguyễn Xuân Thấu, anh Đỗ Ngọc Dũng và anh Cao Thế Anh.",
    content: `Ngày 12/04/2025 tại Sảnh H3 — Học viện Kỹ thuật Quân sự, CLB Sách & Hành Động HVKTQS (BAM) đã phối hợp cùng CLB Sách và Hành Động Đại học Sư phạm tổ chức thành công Đêm Sách với chủ đề "Khi Gió Thay Màu".

Chương trình vinh dự đón tiếp các diễn giả khách mời đặc biệt:
- Thầy Nguyễn Xuân Thấu
- Anh Đỗ Ngọc Dũng
- Anh Cao Thế Anh

Cùng hàng trăm học viên, sinh viên từ cả hai trường đến lắng nghe chia sẻ về hành trình trưởng thành qua từng trang sách, tư duy phản biện và dũng khí hành động của người trẻ.`,
    coverImage: "/images/events/dem-sach-khi-gio-thay-mau.jpg",
    eventDate: new Date("2025-04-12T18:30:00+07:00"),
    endTime: "21:30",
    location: "Sảnh H3 — Học viện Kỹ thuật Quân sự (236 Hoàng Quốc Việt)",
    status: "PAST",
    maxParticipants: 250,
    featured: true,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS",
  },
  {
    slug: "sinh-nhat-bam-lan-thu-9-message-in-a-bottle",
    title: 'Sinh Nhật BAM Lần Thứ 9 — "Message in a Bottle"',
    category: "Kỷ niệm CLB",
    summary:
      "Hồi ức đáng nhớ đêm sinh nhật tròn 9 tuổi của đại gia đình CLB Sách & Hành Động HVKTQS cùng những thông điệp gửi gắm cho chặng đường tuổi lên 10.",
    content: `Ngày 08/11/2025, đại gia đình BAM đã cùng nhau thổi nến mừng sinh nhật lần thứ 9 với chủ đề đầy thơ mộng "Message in a Bottle".

Mỗi thành viên đã viết nên những bức thư tay, những lời chúc và mục tiêu đọc sách gửi tới chính mình và CLB trong năm thứ 10 — để rồi tất cả tiếp tục tỏa sáng trong dấu mốc 10 năm thành lập BAM HVKTQS.`,
    coverImage: "/images/events/sinh-nhat-bam-9-message-in-a-bottle.jpg",
    eventDate: new Date("2025-11-08T18:30:00+07:00"),
    endTime: "21:30",
    location: "Học viện Kỹ thuật Quân sự — 236 Hoàng Quốc Việt",
    status: "PAST",
    maxParticipants: 180,
    featured: false,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS",
  },
];

async function main() {
  // Remove old placeholder events that are not in REAL_BAM_EVENTS
  const keepSlugs = REAL_BAM_EVENTS.map((e) => e.slug);
  await prisma.event.deleteMany({
    where: { slug: { notIn: keepSlugs } },
  });

  for (const ev of REAL_BAM_EVENTS) {
    await prisma.event.upsert({
      where: { slug: ev.slug },
      update: {
        title: ev.title,
        category: ev.category,
        summary: ev.summary,
        content: ev.content,
        coverImage: ev.coverImage,
        eventDate: ev.eventDate,
        endTime: ev.endTime,
        location: ev.location,
        status: ev.status,
        maxParticipants: ev.maxParticipants,
        featured: ev.featured,
        facebookPostUrl: ev.facebookPostUrl,
      },
      create: ev,
    });
  }

  // Ensure demo member is registered for the upcoming "Đêm Sách Phố Thị Hoan Ca"
  const member = await prisma.user.findUnique({
    where: { email: "hv.nguyenminh@mta.edu.vn" },
  });
  const upcomingEv = await prisma.event.findUnique({
    where: { slug: "dem-sach-pho-thi-hoan-ca-bam-hvktqs" },
  });
  if (member && upcomingEv) {
    const existingReg = await prisma.eventRegistration.findFirst({
      where: { eventId: upcomingEv.id, phone: member.phone },
    });
    if (!existingReg) {
      await prisma.eventRegistration.create({
        data: {
          eventId: upcomingEv.id,
          userId: member.id,
          fullName: member.fullName,
          studentCode: member.studentCode,
          unit: member.unit,
          phone: member.phone,
          email: member.email,
          note: "Hẹn gặp mọi người tại Đêm Sách BAM nhé!",
        },
      });
    }
  }

  // Also refresh book accent colors to harmonize with green/gold/military-academic palette
  const colorUpdates: Record<string, string> = {
    "BNA-001": "#008F39",
    "BNA-002": "#0B3B22",
    "BNA-003": "#991B1B",
    "BNA-004": "#14532D",
    "BNA-005": "#1E3A5F",
    "BNA-006": "#B45309",
    "BNA-007": "#047857",
    "BNA-008": "#065F46",
    "BNA-009": "#7C2D12",
    "BNA-010": "#CA8A04",
    "BNA-011": "#115E59",
    "BNA-012": "#0F3D2E",
  };
  for (const [code, accentColor] of Object.entries(colorUpdates)) {
    await prisma.book.updateMany({
      where: { code },
      data: { accentColor },
    });
  }

  await prisma.order.updateMany({
    where: { deliveryMethod: "PICKUP_CLUB" },
    data: {
      deliveryAddress:
        "Phòng 412, Tầng 4, Tòa S9 mới — HVKTQS (Hoạt động Thứ 7 & Chủ Nhật)",
    },
  });
  await prisma.borrowRecord.updateMany({
    where: { code: "MS-26001" },
    data: {
      memberNote:
        "Mình ghé nhận sách vào Thứ 7 tại Phòng 412, Tầng 4, Tòa S9 mới ạ.",
    },
  });
  await prisma.borrowRecord.updateMany({
    where: { code: "MS-26003" },
    data: {
      memberNote:
        "Mình đã đọc xong, hẹn trả vào Chủ Nhật tại Phòng 412, Tầng 4, Tòa S9 mới.",
    },
  });

  console.log("Synced 7 real BAM HVKTQS events, club room 412 S9 mới & T7-CN schedule!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
