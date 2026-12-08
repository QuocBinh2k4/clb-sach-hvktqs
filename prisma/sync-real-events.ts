import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// 100% genuine events & activities organized or co-organized by CLB BAM HVKTQS (NO [HTTT] media-support posts)
const BAM_ONLY_EVENTS = [
  {
    slug: "phat-hanh-bo-moc-khoa-hvktqs-ban-dac-biet-ky-niem-60-nam",
    title: "Phát Hành Bộ Móc Khóa HVKTQS — Bản Đặc Biệt Kỷ Niệm 60 Năm (1966–2026)",
    category: "Gây quỹ CLB",
    summary:
      "Bộ sưu tập móc khóa lưu niệm kỷ niệm 60 năm Ngày truyền thống Học viện Kỹ thuật Quân sự do chính CLB Sách & Hành Động HVKTQS (BAM) thiết kế và phát hành gây quỹ tủ sách.",
    content: `Chào mừng kỷ niệm 60 năm Ngày truyền thống Học viện Kỹ thuật Quân sự (28/10/1966 – 28/10/2026), CLB Sách & Hành Động HVKTQS (BAM) chính thức phát hành bộ móc khóa phiên bản đặc biệt mang đậm dấu ấn biểu tượng Học viện.

Hoạt động gây quỹ do chính CLB BAM thực hiện nhằm:
- Lưu giữ niềm tự hào của học viên, sinh viên và cựu học viên Học viện Kỹ thuật Quân sự.
- Gây quỹ bổ sung đầu sách mới cho Tủ sách miễn phí đặt tại Phòng 412, Tầng 4, Tòa S9 mới.

Bạn có thể đặt mua trực tiếp tại mục Cửa hàng ngay trên website (hỗ trợ VietQR) hoặc ghé Phòng 412, Tầng 4, Tòa S9 mới vào Thứ 7 & Chủ Nhật hàng tuần để chọn mẫu trực tiếp!`,
    coverImage: "/images/events/moc-khoa-60-nam-hvktqs.jpg",
    eventDate: new Date("2026-10-24T08:00:00+07:00"),
    endTime: "18:00",
    location: "Phòng 412, Tầng 4, Tòa S9 mới (Thứ 7 & CN) & Cửa hàng trực tuyến",
    status: "ONGOING",
    maxParticipants: 300,
    featured: true,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS/posts/pfbid0tHtpCsZziywJ2UXNDrDpeP9Gnnzny2kTkFWiwJrEHM9ux8gdMM7UDDtDsj3Qkqkpl",
  },
  {
    slug: "sinh-hoat-doc-sach-va-mo-cua-tu-sach-bam-cuoi-tuan",
    title: "Sinh Hoạt Đọc Sách & Mở Cửa Tủ Sách Miễn Phí Cuối Tuần Tại Phòng 412 S9 Mới",
    category: "Sinh hoạt CLB",
    summary:
      "Lịch sinh hoạt và mở cửa phòng đọc, cho mượn – trả sách miễn phí định kỳ của CLB Sách & Hành Động HVKTQS (BAM) vào hai ngày cuối tuần Thứ 7 & Chủ Nhật.",
    content: `Mỗi dịp cuối tuần Thứ 7 và Chủ Nhật, Phòng sinh hoạt của CLB Sách & Hành Động Học viện Kỹ thuật Quân sự (BAM) lại mở cửa đón các bạn học viên, sinh viên ghé đọc sách, giao lưu và mượn sách hoàn toàn miễn phí.

Tại buổi sinh hoạt định kỳ:
- Tự do tham quan tủ sách BAM, nhận sách đã đăng ký mượn trên website và bàn giao trả sách đúng hạn.
- Cùng các thành viên BAM chia sẻ cảm nhận sách hay, phương pháp đọc sâu theo tinh thần "Đọc sách — Tư duy để Hành động".
- Đăng ký tham gia trực tiếp trên website để Ban Chủ nhiệm đón tiếp chu đáo nhất!`,
    coverImage: "/images/events/hoi-trai-60-nam-hvktqs-nhom.jpg",
    eventDate: new Date("2026-12-12T08:30:00+07:00"),
    endTime: "17:00",
    location: "Phòng 412, Tầng 4, Tòa S9 mới — Học viện Kỹ thuật Quân sự",
    status: "UPCOMING",
    maxParticipants: 100,
    featured: true,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS",
  },
  {
    slug: "dem-ky-niem-10-nam-tuoi-tre-bam-luu-dau-thanh-xuan",
    title: 'Đêm Kỷ Niệm 10 Năm Thành Lập BAM — "Lưu Dấu Thanh Xuân" (2016–2026)',
    category: "Kỷ niệm CLB",
    summary:
      "Đêm hội kỷ niệm 10 năm thành lập CLB Sách & Hành Động HVKTQS (10/10/2016 – 2026) diễn ra tối 14/11/2026 tại Hội trường S5 với sự tham dự của các cơ quan Học viện, BNA Việt Nam và các thế hệ BAM.",
    content: `Tối ngày 14/11/2026 tại Hội trường S5 — Học viện Kỹ thuật Quân sự, Đêm kỷ niệm 10 năm thành lập CLB Sách & Hành Động HVKTQS với chủ đề "Lưu Dấu Thanh Xuân" đã diễn ra trong không khí trang trọng, ấm áp và tràn đầy cảm xúc.

CLB xin trân trọng gửi lời cảm ơn sâu sắc tới:
- Thủ trưởng Học viện, các phòng ban, đơn vị đã luôn quan tâm, tạo điều kiện cho hoạt động văn hóa đọc của học viên, sinh viên.
- Đại diện Dự án Sách và Hành động Việt Nam cùng các CLB bạn đồng hành.
- Các thế hệ cựu thành viên, Ban Chủ nhiệm qua các thời kỳ và toàn thể thành viên BAM đã cùng nhau viết nên 10 năm rực rỡ với phương châm "Đọc sách — Tư duy để Hành động".`,
    coverImage: "/images/events/bam-10-nam-luu-dau-thanh-xuan.jpg",
    eventDate: new Date("2026-11-14T18:30:00+07:00"),
    endTime: "21:30",
    location: "Hội trường S5 — Học viện Kỹ thuật Quân sự (236 Hoàng Quốc Việt)",
    status: "PAST",
    maxParticipants: 250,
    featured: true,
    facebookPostUrl: "https://www.facebook.com/reel/1665176005163458/",
  },
  {
    slug: "hoi-trai-ky-niem-60-nam-hvktqs-gian-trai-bam-va-lien-clb",
    title: "Hội Trại Kỷ Niệm 60 Năm Ngày Truyền Thống HVKTQS & Ngày Hội Văn Hóa",
    category: "Hội trại & Giao lưu",
    summary:
      "Hoạt động gian hàng sách, trưng bày ấn phẩm và giao lưu của các thành viên CLB BAM trong khuôn khổ Hội trại Kỷ niệm 60 năm Ngày truyền thống Học viện (28/10/1966 – 28/10/2026).",
    content: `Hướng tới kỷ niệm 60 năm Ngày truyền thống Học viện Kỹ thuật Quân sự (28/10/1966 – 28/10/2026), các thành viên CLB Sách & Hành Động HVKTQS (BAM) trong sắc áo đồng phục CLB đã trực tiếp dựng trại, tổ chức gian hàng văn hóa đọc và các trò chơi giao lưu sôi nổi cùng Tiểu đoàn 3 và học viên toàn Học viện.`,
    coverImage: "/images/events/hoi-trai-60-nam-hvktqs-trai.jpg",
    eventDate: new Date("2026-10-06T08:00:00+07:00"),
    endTime: "17:30",
    location: "Khuôn viên Học viện Kỹ thuật Quân sự — 236 Hoàng Quốc Việt",
    status: "PAST",
    maxParticipants: 200,
    featured: true,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS/posts/pfbid02QUXqzscNL6jaHq1g2MM5WqFqnLNxtp3acTmToBX1FSMDzEgfyKrGQTTS71hXf7vsl",
  },
  {
    slug: "sinh-nhat-bam-lan-thu-9-message-in-a-bottle",
    title: 'Sinh Nhật BAM Lần Thứ 9 — "Message in a Bottle"',
    category: "Kỷ niệm CLB",
    summary:
      "Hồi ức đáng nhớ đêm sinh nhật tròn 9 tuổi của đại gia đình CLB Sách & Hành Động HVKTQS cùng những thông điệp gửi gắm cho chặng đường tuổi lên 10.",
    content: `Ngày 08/11/2025, đại gia đình BAM đã cùng nhau thổi nến mừng sinh nhật lần thứ 9 với chủ đề đầy thơ mộng "Message in a Bottle". Mỗi thành viên đã viết nên những bức thư tay và mục tiêu đọc sách gửi tới chính mình và CLB trong năm thứ 10.`,
    coverImage: "/images/events/sinh-nhat-bam-9-message-in-a-bottle.jpg",
    eventDate: new Date("2025-11-08T18:30:00+07:00"),
    endTime: "21:30",
    location: "Học viện Kỹ thuật Quân sự — 236 Hoàng Quốc Việt",
    status: "PAST",
    maxParticipants: 180,
    featured: true,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS/posts/1753108502303378",
  },
  {
    slug: "dem-sach-khi-gio-thay-mau-bam-hvktqs-x-su-pham",
    title: 'Đêm Sách "Khi Gió Thay Màu" — BAM HVKTQS × Sách & Hành Động Sư Phạm (BAP)',
    category: "Đêm Sách",
    summary:
      "Đêm Sách do CLB Sách & Hành Động HVKTQS (BAM) phối hợp cùng CLB Sách & Hành Động Sư Phạm (BAP) đồng tổ chức tại Sảnh H3 HVKTQS cùng các diễn giả khách mời đặc biệt.",
    content: `Từ 17h00 – 21h00 ngày 12/04/2025 tại Sảnh H3 — Học viện Kỹ thuật Quân sự, CLB Sách & Hành Động HVKTQS (BAM) đã phối hợp cùng CLB Sách và Hành Động Đại học Sư phạm (BAP) đồng tổ chức thành công Đêm Sách với chủ đề "Khi Gió Thay Màu".

Chương trình vinh dự đón tiếp các diễn giả: thầy Nguyễn Xuân Thấu, anh Đỗ Ngọc Dũng và anh Cao Thế Anh cùng đông đảo học viên, sinh viên yêu sách của hai trường.`,
    coverImage: "/images/events/dem-sach-khi-gio-thay-mau.jpg",
    eventDate: new Date("2025-04-12T17:00:00+07:00"),
    endTime: "21:00",
    location: "Sảnh H3 — Học viện Kỹ thuật Quân sự (236 Hoàng Quốc Việt)",
    status: "PAST",
    maxParticipants: 250,
    featured: true,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS/posts/pfbid0tzdSZESqAddPVNV1KmpvKUCKKYZ1wuB7iBE8QqZYE6YYS14gsK5rkZ5VRU6fn9fnl",
  },
  {
    slug: "dem-hoi-giao-luu-va-phao-hoa-ky-niem-60-nam-hvktqs",
    title: "Đêm Hội Giao Lưu & Pháo Hoa Kỷ Niệm 60 Năm Truyền Thống HVKTQS",
    category: "Hội trại & Giao lưu",
    summary:
      "Khoảnh khắc bùng nổ cảm xúc của các thành viên CLB BAM cùng hàng nghìn học viên, sinh viên Học viện trong đêm hội giao lưu văn nghệ và pháo hoa rực rỡ.",
    content: `Khép lại ngày hội trại đầy năng lượng là Đêm hội giao lưu văn nghệ và màn pháo hoa rực rỡ chào mừng 60 năm xây dựng và trưởng thành của Học viện Kỹ thuật Quân sự (28/10/1966 – 28/10/2026).`,
    coverImage: "/images/events/dem-hoi-60-nam-phao-hoa.jpg",
    eventDate: new Date("2026-10-06T19:00:00+07:00"),
    endTime: "22:00",
    location: "Sân vận động — Học viện Kỹ thuật Quân sự (236 Hoàng Quốc Việt)",
    status: "PAST",
    maxParticipants: 300,
    featured: false,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS/posts/pfbid02QUXqzscNL6jaHq1g2MM5WqFqnLNxtp3acTmToBX1FSMDzEgfyKrGQTTS71hXf7vsl",
  },
  {
    slug: "sinh-nhat-bam-lan-thu-8-ky-niem-thuc-te",
    title: "Recap Sinh Nhật BAM Lần Thứ 8 — Hành Trình Gắn Kết Tri Thức (2024)",
    category: "Kỷ niệm CLB",
    summary:
      "Nhìn lại khoảnh khắc đáng nhớ trên sân khấu đêm sinh nhật tròn 8 tuổi của đại gia đình CLB Sách & Hành Động HVKTQS cùng các thế hệ thành viên và khách mời.",
    content: `Tháng 11/2024, đêm sinh nhật lần thứ 8 của CLB Sách & Hành Động Học viện Kỹ thuật Quân sự (BAM) đã diễn ra thành công rực rỡ trong hội trường ấm cúng, quy tụ đông đảo thành viên, cựu thành viên và học viên Học viện cùng thổi nến mừng tuổi mới.`,
    coverImage: "/images/events/sinh-nhat-bam-8-thuc-te.jpg",
    eventDate: new Date("2024-11-13T18:30:00+07:00"),
    endTime: "21:30",
    location: "Học viện Kỹ thuật Quân sự — 236 Hoàng Quốc Việt",
    status: "PAST",
    maxParticipants: 180,
    featured: false,
    facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS/posts/1465427231071508",
  },
];

async function main() {
  // Remove ALL non-BAM / [HTTT] events (including "dem-sach-pho-thi-hoan-ca-bam-hvktqs")
  const keepSlugs = BAM_ONLY_EVENTS.map((e) => e.slug);
  const deleted = await prisma.event.deleteMany({
    where: { slug: { notIn: keepSlugs } },
  });
  console.log(`Removed ${deleted.count} outdated/HTTT event(s).`);

  for (const ev of BAM_ONLY_EVENTS) {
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

  // Register demo member for BAM's upcoming weekend reading session
  const member = await prisma.user.findUnique({
    where: { email: "hv.nguyenminh@mta.edu.vn" },
  });
  const weekendEv = await prisma.event.findUnique({
    where: { slug: "sinh-hoat-doc-sach-va-mo-cua-tu-sach-bam-cuoi-tuan" },
  });
  if (member && weekendEv) {
    const existingReg = await prisma.eventRegistration.findFirst({
      where: { eventId: weekendEv.id, phone: member.phone },
    });
    if (!existingReg) {
      await prisma.eventRegistration.create({
        data: {
          eventId: weekendEv.id,
          userId: member.id,
          fullName: member.fullName,
          studentCode: member.studentCode,
          unit: member.unit,
          phone: member.phone,
          email: member.email,
          note: "Cuối tuần mình ghé Phòng 412 S9 mới đọc sách và giao lưu cùng CLB nhé!",
        },
      });
    }
  }

  // Upgrade flagship keychain product to use BAM's REAL 60th-anniversary keychain photo from Fanpage!
  await prisma.product.updateMany({
    where: { slug: "moc-khoa-mica-bieu-trung-bna-hvktqs" },
    data: {
      name: "Móc Khóa HVKTQS — Bản Đặc Biệt Kỷ Niệm 60 Năm (BAM)",
      description:
        "Phiên bản móc khóa đặc biệt kỷ niệm 60 năm Học viện Kỹ thuật Quân sự (1966–2026) do chính CLB BAM thiết kế và phát hành gây quỹ tủ sách miễn phí.",
      image: "/images/events/moc-khoa-60-nam-hvktqs.jpg",
      badge: "Bản 60 năm MTA",
    },
  });

  console.log(
    "Synced 8 genuine BAM-organized events (zero [HTTT] posts) + real 60th-anniversary keychain photo to Neon PostgreSQL!"
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
