import crypto from "crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function main() {
  console.log("Seeding PostgreSQL database for CLB Sách & Hành Động HVKTQS (BAM)...");

  // 1. Default Admin & Demo Member (safe idempotent upsert)
  const admin = await prisma.user.upsert({
    where: { email: "admin@bnamta.edu.vn" },
    update: {},
    create: {
      email: "admin@bnamta.edu.vn",
      passwordHash: hashPassword("Admin@123"),
      fullName: "Ban Chủ Nhiệm BAM HVKTQS",
      studentCode: "BCN-001",
      unit: "Ban Chủ nhiệm CLB Sách & Hành động HVKTQS",
      phone: "0862711223",
      role: "ADMIN",
    },
  });

  const member = await prisma.user.upsert({
    where: { email: "hv.nguyenminh@mta.edu.vn" },
    update: {},
    create: {
      email: "hv.nguyenminh@mta.edu.vn",
      passwordHash: hashPassword("Member@123"),
      fullName: "Nguyễn Quang Minh",
      studentCode: "22150148",
      unit: "CNTT1 - Đại đội 257 - Tiểu đoàn 2",
      phone: "0987654321",
      role: "MEMBER",
    },
  });

  // 2. Books (only seed if empty so admin edits on production are never overwritten)
  const existingBooks = await prisma.book.count();
  const seededBooks: Record<string, string> = {};

  if (existingBooks === 0) {
    const booksData = [
      {
        code: "BNA-001",
        title: "Nhà Giả Kim",
        author: "Paulo Coelho",
        category: "Văn học",
        publisher: "NXB Hội Nhà Văn",
        publishYear: 2020,
        pages: 227,
        description:
          "Hành trình theo đuổi vận mệnh và lắng nghe trái tim của chàng chăn cừu Santiago. Tác phẩm kinh điển truyền cảm hứng hành động cho hàng triệu bạn trẻ trên thế giới.",
        accentColor: "#008F39",
        totalCopies: 5,
        availableCopies: 4,
        shelfLocation: "Tủ A1 - Phòng 412, Tầng 4, S9 mới",
        featured: true,
      },
      {
        code: "BNA-002",
        title: "Thói Quen Nguyên Tử (Atomic Habits)",
        author: "James Clear",
        category: "Kỹ năng sống",
        publisher: "NXB Thế Giới",
        publishYear: 2022,
        pages: 384,
        description:
          "Phương pháp khoa học giúp xây dựng thói quen tốt và loại bỏ thói quen xấu thông qua những cải thiện nhỏ 1% mỗi ngày — cực kỳ phù hợp với nhịp sống kỷ luật của học viên kỹ thuật.",
        accentColor: "#0B3B22",
        totalCopies: 6,
        availableCopies: 4,
        shelfLocation: "Tủ B1 - Phòng 412, Tầng 4, S9 mới",
        featured: true,
      },
      {
        code: "BNA-003",
        title: "Điện Biên Phủ - Điểm Hẹn Lịch Sử",
        author: "Đại tướng Võ Nguyên Giáp",
        category: "Lịch sử - Quân sự",
        publisher: "NXB Quân đội Nhân dân",
        publishYear: 2021,
        pages: 412,
        description:
          "Tập hồi ức lịch sử sâu sắc tái hiện nghệ thuật chỉ đạo chiến lược và tinh thần quyết chiến quyết thắng của quân dân ta trong chiến dịch lịch sử Điện Biên Phủ.",
        accentColor: "#991B1B",
        totalCopies: 4,
        availableCopies: 4,
        shelfLocation: "Tủ C1 - Phòng 412, Tầng 4, S9 mới",
        featured: true,
      },
      {
        code: "BNA-004",
        title: "Sapiens: Lược Sử Loài Người",
        author: "Yuval Noah Harari",
        category: "Khoa học - Công nghệ",
        publisher: "NXB Tri Thức",
        publishYear: 2021,
        pages: 554,
        description:
          "Góc nhìn toàn cảnh đầy lôi cuốn về hành trình tiến hóa của loài người từ Cách mạng Nhận thức, Nông nghiệp đến Khoa học Công nghệ hiện đại.",
        accentColor: "#14532D",
        totalCopies: 4,
        availableCopies: 3,
        shelfLocation: "Tủ D1 - Phòng 412, Tầng 4, S9 mới",
        featured: true,
      },
      {
        code: "BNA-005",
        title: "Tư Duy Nhanh Và Chậm",
        author: "Daniel Kahneman",
        category: "Tâm lý học",
        publisher: "NXB Thế Giới",
        publishYear: 2021,
        pages: 610,
        description:
          "Công trình đoạt giải Nobel khám phá hai hệ thống tư duy chi phối mọi quyết định của con người và cách vượt qua các thiên kiến nhận thức.",
        accentColor: "#1E3A5F",
        totalCopies: 3,
        availableCopies: 2,
        shelfLocation: "Tủ B2 - Phòng 412, Tầng 4, S9 mới",
        featured: true,
      },
      {
        code: "BNA-006",
        title: "Đắc Nhân Tâm",
        author: "Dale Carnegie",
        category: "Kỹ năng sống",
        publisher: "NXB Tổng Hợp TP.HCM",
        publishYear: 2022,
        pages: 320,
        description:
          "Nghệ thuật giao tiếp, lắng nghe và ứng xử khéo léo để xây dựng niềm tin, làm việc nhóm hiệu quả và lan tỏa giá trị tích cực.",
        accentColor: "#B45309",
        totalCopies: 5,
        availableCopies: 5,
        shelfLocation: "Tủ B1 - Phòng 412, Tầng 4, S9 mới",
        featured: false,
      },
      {
        code: "BNA-007",
        title: "Clean Code - Mã Sạch",
        author: "Robert C. Martin",
        category: "Khoa học - Công nghệ",
        publisher: "NXB Thông tin & Truyền thông",
        publishYear: 2023,
        pages: 464,
        description:
          "Cuốn sách gối đầu giường của sinh viên kỹ thuật phần mềm và CNTT HVKTQS về tư duy viết mã rõ ràng, dễ bảo trì và chuẩn mực kỹ nghệ.",
        accentColor: "#047857",
        totalCopies: 4,
        availableCopies: 3,
        shelfLocation: "Tủ D2 - Phòng 412, Tầng 4, S9 mới",
        featured: true,
      },
      {
        code: "BNA-008",
        title: "Tuổi Trẻ Đáng Giá Bao Nhiêu",
        author: "Rosie Nguyễn",
        category: "Kỹ năng sống",
        publisher: "NXB Hội Nhà Văn",
        publishYear: 2020,
        pages: 285,
        description:
          "Những chia sẻ gần gũi về việc học, đọc sách, đi và trải nghiệm dành cho người trẻ Việt Nam đang tìm kiếm định hướng cho bản thân.",
        accentColor: "#065F46",
        totalCopies: 4,
        availableCopies: 4,
        shelfLocation: "Tủ B1 - Phòng 412, Tầng 4, S9 mới",
        featured: false,
      },
      {
        code: "BNA-009",
        title: "Binh Pháp Tôn Tử",
        author: "Tôn Vũ",
        category: "Lịch sử - Quân sự",
        publisher: "NXB Hồng Đức",
        publishYear: 2020,
        pages: 256,
        description:
          "Bộ sách quân sự cổ điển tinh hoa về chiến lược, tổ chức, nắm bắt thời cơ và tư duy quản trị không chỉ trong quân sự mà cả đời sống hiện đại.",
        accentColor: "#7C2D12",
        totalCopies: 3,
        availableCopies: 3,
        shelfLocation: "Tủ C1 - Phòng 412, Tầng 4, S9 mới",
        featured: false,
      },
      {
        code: "BNA-010",
        title: "Cây Cam Ngọt Của Tôi",
        author: "José Mauro de Vasconcelos",
        category: "Văn học",
        publisher: "NXB Hội Nhà Văn",
        publishYear: 2021,
        pages: 244,
        description:
          "Câu chuyện cảm động về cậu bé Zezé thông minh, nhạy cảm và tình bạn diệu kỳ với cây cam ngọt trong khu vườn tuổi thơ.",
        accentColor: "#CA8A04",
        totalCopies: 4,
        availableCopies: 4,
        shelfLocation: "Tủ A1 - Phòng 412, Tầng 4, S9 mới",
        featured: false,
      },
      {
        code: "BNA-011",
        title: "Tâm Lý Học Về Tiền",
        author: "Morgan Housel",
        category: "Tư duy - Kinh tế",
        publisher: "NXB Dân Trí",
        publishYear: 2022,
        pages: 342,
        description:
          "19 câu chuyện ngắn gọn nhưng sâu sắc về cách con người suy nghĩ về tiền bạc, tiết kiệm và đưa ra quyết định tài chính khôn ngoan từ thời sinh viên.",
        accentColor: "#115E59",
        totalCopies: 3,
        availableCopies: 3,
        shelfLocation: "Tủ B3 - Phòng 412, Tầng 4, S9 mới",
        featured: false,
      },
      {
        code: "BNA-012",
        title: "Làm Ra Làm, Chơi Ra Chơi (Deep Work)",
        author: "Cal Newport",
        category: "Tư duy - Kinh tế",
        publisher: "NXB Công Thương",
        publishYear: 2022,
        pages: 336,
        description:
          "Nghệ thuật rèn luyện sự tập trung sâu trong thế giới đầy xao nhãng để học tập hiệu quả và tạo ra những thành quả vượt trội.",
        accentColor: "#0F3D2E",
        totalCopies: 3,
        availableCopies: 3,
        shelfLocation: "Tủ B2 - Phòng 412, Tầng 4, S9 mới",
        featured: false,
      },
    ];

    for (const b of booksData) {
      const book = await prisma.book.create({ data: b });
      seededBooks[b.code] = book.id;
    }
  }

  // 3. Real BAM HVKTQS Events (only seed if empty)
  const existingEvents = await prisma.event.count();
  let firstEventId: string | null = null;

  if (existingEvents === 0) {
    const eventsData = [
      {
        slug: "phat-hanh-bo-moc-khoa-hvktqs-ban-dac-biet-ky-niem-60-nam",
        title: "Phát Hành Bộ Móc Khóa HVKTQS — Bản Đặc Biệt Kỷ Niệm 60 Năm (1966–2026)",
        category: "Gây quỹ CLB",
        summary:
          "Bộ sưu tập móc khóa lưu niệm kỷ niệm 60 năm Ngày truyền thống Học viện Kỹ thuật Quân sự do chính CLB Sách & Hành Động HVKTQS (BAM) thiết kế và phát hành gây quỹ tủ sách.",
        content: `Chào mừng kỷ niệm 60 năm Ngày truyền thống Học viện Kỹ thuật Quân sự (28/10/1966 – 28/10/2026), CLB Sách & Hành Động HVKTQS (BAM) chính thức phát hành bộ móc khóa phiên bản đặc biệt mang đậm dấu ấn biểu tượng Học viện.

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
        content: `Mỗi dịp cuối tuần Thứ 7 và Chủ Nhật, Phòng sinh hoạt của CLB Sách & Hành Động Học viện Kỹ thuật Quân sự (BAM) lại mở cửa đón các bạn học viên, sinh viên ghé đọc sách, giao lưu và mượn sách hoàn toàn miễn phí.`,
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
        content: `Tối ngày 14/11/2026 tại Hội trường S5 — Học viện Kỹ thuật Quân sự, Đêm kỷ niệm 10 năm thành lập CLB Sách & Hành Động HVKTQS với chủ đề "Lưu Dấu Thanh Xuân" đã diễn ra trong không khí trang trọng, ấm áp và tràn đầy cảm xúc.`,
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
        content: `Hướng tới kỷ niệm 60 năm Ngày truyền thống Học viện Kỹ thuật Quân sự (28/10/1966 – 28/10/2026), các thành viên CLB Sách & Hành Động HVKTQS (BAM) trong sắc áo đồng phục CLB đã trực tiếp dựng trại, tổ chức gian hàng văn hóa đọc và các trò chơi giao lưu sôi nổi.`,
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
        content: `Ngày 08/11/2025, đại gia đình BAM đã cùng nhau thổi nến mừng sinh nhật lần thứ 9 với chủ đề đầy thơ mộng "Message in a Bottle".`,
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
        content: `Từ 17h00 – 21h00 ngày 12/04/2025 tại Sảnh H3 — Học viện Kỹ thuật Quân sự, CLB Sách & Hành Động HVKTQS (BAM) đã phối hợp cùng CLB Sách và Hành Động Đại học Sư phạm (BAP) đồng tổ chức thành công Đêm Sách với chủ đề "Khi Gió Thay Màu".`,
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
        content: `Khép lại ngày hội trại đầy năng lượng là Đêm hội giao lưu văn nghệ và màn pháo hoa rực rỡ chào mừng 60 năm xây dựng và trưởng thành của Học viện Kỹ thuật Quân sự.`,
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
        content: `Tháng 11/2024, đêm sinh nhật lần thứ 8 của CLB Sách & Hành Động Học viện Kỹ thuật Quân sự (BAM) đã diễn ra thành công rực rỡ trong hội trường ấm cúng.`,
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

    for (const ev of eventsData) {
      const created = await prisma.event.create({ data: ev });
      if (!firstEventId) firstEventId = created.id;
    }
  }

  // 4. Fundraiser Shop Products (only seed if empty)
  const existingProducts = await prisma.product.count();
  const seededProducts: Record<string, { id: string; name: string; price: number }> = {};

  if (existingProducts === 0) {
    const productsData = [
      {
        slug: "moc-khoa-mica-bieu-trung-bna-hvktqs",
        name: "Móc Khóa HVKTQS — Bản Đặc Biệt Kỷ Niệm 60 Năm (BAM)",
        category: "KEYCHAIN",
        price: 25000,
        originalPrice: 30000,
        description:
          "Phiên bản móc khóa đặc biệt kỷ niệm 60 năm Học viện Kỹ thuật Quân sự (1966–2026) do chính CLB BAM thiết kế và phát hành gây quỹ tủ sách miễn phí.",
        image: "/images/events/moc-khoa-60-nam-hvktqs.jpg",
        stock: 48,
        badge: "Bản 60 năm MTA",
        featured: true,
      },
      {
        slug: "moc-khoa-go-khac-laser-sach-va-la-ban",
        name: "Móc Khóa Gỗ Óc Chó Khắc Laser — Sách & La Bàn",
        category: "KEYCHAIN",
        price: 35000,
        originalPrice: 45000,
        description:
          "Chế tác thủ công từ gỗ óc chó tự nhiên phủ dầu bảo vệ, khắc laser tinh xảo hình cuốn sách cổ điển kèm charm la bàn định hướng tri thức. Món quà ý nghĩa cho bạn bè, đồng đội.",
        image: "/images/product-keychain-wood.jpg",
        stock: 30,
        badge: "Độc quyền MTA",
        featured: true,
      },
      {
        slug: "bo-5-bao-li-xi-xuan-tri-thuc-do-vang",
        name: 'Bộ 5 Bao Lì Xì "Xuân Tri Thức" (Đỏ Son Ép Kim)',
        category: "LIXI",
        price: 20000,
        originalPrice: 25000,
        description:
          "Bộ gồm 5 phong bao lì xì kích thước chuẩn (8x16cm, đựng thẳng tờ 500k), giấy mỹ thuật dày 180gsm, họa tiết hoa mai, chim hạc và trang sách mở ép kim vàng sang trọng.",
        image: "/images/product-lixi-classic.jpg",
        stock: 120,
        badge: "Phiên bản Tết",
        featured: true,
      },
      {
        slug: "bo-5-bao-li-xi-hanh-dong-vuon-xa-hien-dai",
        name: 'Bộ 5 Bao Lì Xì "Hành Động Vươn Xa" (Thiết Kế BAM)',
        category: "LIXI",
        price: 20000,
        originalPrice: 25000,
        description:
          "Thiết kế trẻ trung kết hợp đèn lồng và sách mở, in sắc nét trên giấy couche mờ cao cấp, kèm lời chúc đọc sách hay mỗi năm mới.",
        image: "/images/product-lixi-modern.jpg",
        stock: 95,
        badge: "Mẫu mới",
        featured: true,
      },
      {
        slug: "combo-xuan-yeu-sach-10-li-xi-va-1-moc-khoa-mica",
        name: "Combo Xuân Yêu Sách (10 Bao Lì Xì + 1 Móc Khóa Mica)",
        category: "COMBO",
        price: 55000,
        originalPrice: 65000,
        description:
          "Tiết kiệm ngay 10.000đ và đóng góp trực tiếp vào Quỹ Tủ Sách Học Viện! Gồm 1 bộ 5 lì xì Xuân Tri Thức, 1 bộ 5 lì xì Hành Động Vươn Xa và 1 móc khóa Mica BAM HVKTQS.",
        image: "/images/product-lixi-modern.jpg",
        stock: 40,
        badge: "Tiết kiệm",
        featured: true,
      },
      {
        slug: "combo-qua-tang-ban-doc-mta-cao-cap",
        name: "Combo Quà Tặng Bạn Đọc MTA (2 Móc Khóa + 10 Bao Lì Xì)",
        category: "COMBO",
        price: 85000,
        originalPrice: 100000,
        description:
          "Bộ quà tặng đầy đủ gồm cả móc khóa Mica + móc khóa Gỗ khắc laser và 10 bao lì xì 2 phiên bản, tặng kèm 2 bookmark in trích dẫn hay của CLB.",
        image: "/images/product-keychain-wood.jpg",
        stock: 25,
        badge: "Quà tặng",
        featured: false,
      },
    ];

    for (const p of productsData) {
      const prod = await prisma.product.create({ data: p });
      seededProducts[p.slug] = { id: prod.id, name: prod.name, price: prod.price };
    }
  }

  // 5. Sample Borrow Records (only if empty and books were just seeded)
  const existingBorrows = await prisma.borrowRecord.count();
  if (existingBorrows === 0 && seededBooks["BNA-002"]) {
    const now = new Date();
    const daysAgo = (n: number) => new Date(now.getTime() - n * 86400000);
    const daysAhead = (n: number) => new Date(now.getTime() + n * 86400000);

    await prisma.borrowRecord.createMany({
      data: [
        {
          code: "MS-26001",
          userId: member.id,
          bookId: seededBooks["BNA-002"],
          status: "BORROWED",
          durationDays: 14,
          pickupDate: daysAgo(5),
          borrowDate: daysAgo(5),
          dueDate: daysAhead(9),
          memberNote: "Mình ghé nhận sách vào Thứ 7 tại Phòng 412, Tầng 4, Tòa S9 mới ạ.",
          adminNote: "Đã bàn giao sách tình trạng mới 100%.",
        },
        {
          code: "MS-26002",
          userId: member.id,
          bookId: seededBooks["BNA-001"],
          status: "PENDING",
          durationDays: 14,
          pickupDate: daysAhead(2),
          memberNote: "Đăng ký mượn đọc cuối tuần này.",
          adminNote: "",
        },
        {
          code: "MS-26003",
          userId: member.id,
          bookId: seededBooks["BNA-007"],
          status: "RETURN_REQUESTED",
          durationDays: 14,
          pickupDate: daysAgo(12),
          borrowDate: daysAgo(12),
          dueDate: daysAhead(2),
          returnRequestedAt: daysAgo(0),
          memberNote: "Mình đã đọc xong, hẹn trả vào Chủ Nhật tại Phòng 412, Tầng 4, Tòa S9 mới.",
          adminNote: "",
        },
        {
          code: "MS-26004",
          userId: member.id,
          bookId: seededBooks["BNA-004"],
          status: "RETURNED",
          durationDays: 14,
          pickupDate: daysAgo(30),
          borrowDate: daysAgo(30),
          dueDate: daysAgo(16),
          returnedAt: daysAgo(18),
          memberNote: "Sách rất hay!",
          adminNote: "Đã nhận lại sách đúng hạn, nguyên vẹn.",
        },
      ],
    });
  }

  // 6. Sample Event Registration
  const existingRegs = await prisma.eventRegistration.count();
  if (existingRegs === 0 && firstEventId) {
    await prisma.eventRegistration.create({
      data: {
        eventId: firstEventId,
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

  // 7. Sample Shop Order
  const existingOrders = await prisma.order.count();
  if (existingOrders === 0) {
    const p1 = seededProducts["moc-khoa-mica-bieu-trung-bna-hvktqs"];
    const p2 = seededProducts["bo-5-bao-li-xi-xuan-tri-thuc-do-vang"];
    if (p1 && p2) {
      await prisma.order.create({
        data: {
          orderCode: "BNA2601",
          userId: member.id,
          customerName: member.fullName,
          studentCode: member.studentCode,
          unit: member.unit,
          phone: member.phone,
          deliveryMethod: "PICKUP_CLUB",
          deliveryAddress:
            "Phòng 412, Tầng 4, Tòa S9 mới — HVKTQS (Hoạt động Thứ 7 & Chủ Nhật)",
          paymentMethod: "VIETQR",
          paymentStatus: "PAID",
          orderStatus: "READY",
          totalAmount: p1.price + p2.price * 2,
          note: "Lấy cùng lúc qua trả sách cuối tuần tại Phòng 412 S9 mới nhé CLB!",
          items: {
            create: [
              {
                productId: p1.id,
                productName: p1.name,
                unitPrice: p1.price,
                quantity: 1,
              },
              {
                productId: p2.id,
                productName: p2.name,
                unitPrice: p2.price,
                quantity: 2,
              },
            ],
          },
        },
      });
    }
  }

  console.log("Seed complete! Admin: admin@bnamta.edu.vn / Admin@123");
  void admin;
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
