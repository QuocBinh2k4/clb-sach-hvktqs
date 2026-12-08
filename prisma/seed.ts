import crypto from "crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function main() {
  console.log("Seeding database for CLB Sách và Hành động - HVKTQS...");

  // 1. Users (Admin + Demo Member)
  const admin = await prisma.user.upsert({
    where: { email: "admin@bnamta.edu.vn" },
    update: {},
    create: {
      email: "admin@bnamta.edu.vn",
      passwordHash: hashPassword("Admin@123"),
      fullName: "Ban Chủ Nhiệm BNA HVKTQS",
      studentCode: "BCN-001",
      unit: "Ban Chủ nhiệm CLB Sách & Hành động",
      phone: "0368236236",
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

  // 2. Books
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
      accentColor: "#C2410C",
      totalCopies: 5,
      availableCopies: 4,
      shelfLocation: "Tủ A1 - Ngăn Văn học",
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
      accentColor: "#0F2942",
      totalCopies: 6,
      availableCopies: 4,
      shelfLocation: "Tủ B1 - Ngăn Kỹ năng",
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
      shelfLocation: "Tủ C1 - Lịch sử & Quân sự",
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
      accentColor: "#1E3A5F",
      totalCopies: 4,
      availableCopies: 3,
      shelfLocation: "Tủ D1 - Khoa học & Tri thức",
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
      accentColor: "#334155",
      totalCopies: 3,
      availableCopies: 2,
      shelfLocation: "Tủ B2 - Tư duy & Tâm lý",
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
      shelfLocation: "Tủ B1 - Ngăn Kỹ năng",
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
      accentColor: "#0F766E",
      totalCopies: 4,
      availableCopies: 3,
      shelfLocation: "Tủ D2 - Công nghệ & Kỹ thuật",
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
      accentColor: "#EA580C",
      totalCopies: 4,
      availableCopies: 4,
      shelfLocation: "Tủ B1 - Ngăn Kỹ năng",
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
      shelfLocation: "Tủ C1 - Lịch sử & Quân sự",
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
      accentColor: "#D97706",
      totalCopies: 4,
      availableCopies: 4,
      shelfLocation: "Tủ A1 - Ngăn Văn học",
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
      accentColor: "#1D4ED8",
      totalCopies: 3,
      availableCopies: 3,
      shelfLocation: "Tủ B3 - Kinh tế & Quản trị",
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
      accentColor: "#1E293B",
      totalCopies: 3,
      availableCopies: 3,
      shelfLocation: "Tủ B2 - Tư duy & Tâm lý",
      featured: false,
    },
  ];

  const seededBooks: Record<string, string> = {};
  for (const b of booksData) {
    const book = await prisma.book.upsert({
      where: { code: b.code },
      update: {},
      create: b,
    });
    seededBooks[b.code] = book.id;
  }

  // 3. Events
  const eventsData = [
    {
      slug: "ngay-hoi-doi-sach-va-goc-doc-mta-2026",
      title: "Ngày Hội Đổi Sách & Góc Đọc Tri Thức MTA 2026",
      category: "Hội sách",
      summary:
        "Mang sách cũ đến đổi lấy sách mới, trải nghiệm không gian đọc sách ngoài trời và nhận bookmark miễn phí từ CLB Sách và Hành động HVKTQS.",
      content: `Ngày Hội Đổi Sách & Góc Đọc Tri Thức là sự kiện thường niên lớn nhất của CLB Sách và Hành động - Học viện Kỹ thuật Quân sự nhằm lan tỏa văn hóa đọc đến toàn thể học viên, sinh viên trong Học viện.

Tại sự kiện, bạn sẽ được trải nghiệm:
- Khu vực Đổi Sách Xanh: Mang những cuốn sách bạn đã đọc để quy đổi lấy phiếu nhận sách mới từ hơn 500 đầu sách tuyển chọn.
- Góc Đọc Thư Giãn: Không gian đọc sách ngoài trời kèm trà ấm miễn phí, check-in nhận bookmark thiết kế độc quyền BNA MTA.
- Minigame "Đoán tên sách - Rinh quà chất": Cơ hội nhận móc khóa CLB và bộ bao lì xì Tết gây quỹ hoàn toàn miễn phí.
- Góc đăng ký thẻ bạn đọc & mượn sách trực tiếp ngay trên website CLB.

Mọi nguồn quỹ thu được từ gian hàng móc khóa và lì xì tại sự kiện sẽ dùng để bổ sung thêm đầu sách mới cho tủ sách dùng chung của Học viện.`,
      coverImage: "/images/event-bookfair.jpg",
      eventDate: new Date("2026-12-20T08:00:00+07:00"),
      endTime: "17:00",
      location: "Sân nhà H1 - Học viện Kỹ thuật Quân sự (236 Hoàng Quốc Việt)",
      status: "UPCOMING",
      maxParticipants: 200,
      featured: true,
      facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS",
    },
    {
      slug: "toa-dam-doc-sach-thoi-ai-ky-su-tuong-lai",
      title: 'Tọa Đàm: "Đọc Sách Thời AI — Bản Lĩnh Kỹ Sư Tương Lai"',
      category: "Tọa đàm",
      summary:
        "Giao lưu cùng giảng viên, cựu học viên và diễn giả khách mời về phương pháp đọc sâu, ghi chép thông minh và tư duy phản biện trong kỷ nguyên AI.",
      content: `Trong thời đại trí tuệ nhân tạo có thể tóm tắt một cuốn sách trong 5 giây, vì sao chúng ta vẫn cần đọc sách thật sự?

CLB Sách và Hành động HVKTQS tổ chức buổi tọa đàm chuyên sâu với sự đồng hành của các giảng viên trẻ và cựu thành viên CLB hiện đang là kỹ sư tại các tập đoàn công nghệ lớn:
- Phần 1: Đọc sâu vs. Đọc lướt — cách rèn luyện tư duy phản biện mà công cụ tóm tắt không thể thay thế.
- Phần 2: Chia sẻ bộ phương pháp ghi chép Zettelkasten & biến kiến thức sách thành hành động thực tế.
- Phần 3: Hỏi đáp trực tiếp & tặng 10 đầu sách công nghệ, kỹ năng cho các bạn đặt câu hỏi ấn tượng nhất.

Đăng ký giữ chỗ ngay trên website để Ban Tổ chức chuẩn bị tài liệu và đồ uống chu đáo!`,
      coverImage: "/images/hero-banner.jpg",
      eventDate: new Date("2026-12-27T18:30:00+07:00"),
      endTime: "21:00",
      location: "Hội trường tầng 3 Nhà H9 - Học viện Kỹ thuật Quân sự",
      status: "UPCOMING",
      maxParticipants: 120,
      featured: true,
      facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS",
    },
    {
      slug: "chien-dich-gay-quy-li-xi-tet-va-moc-khoa-bna-hvktqs",
      title: "Chiến Dịch Gây Quỹ Mùa Xuân: Lì Xì Tri Thức & Móc Khóa MTA",
      category: "Gây quỹ CLB",
      summary:
        "Toàn bộ lợi nhuận từ bộ bao lì xì thiết kế độc quyền và móc khóa CLB sẽ được dùng để mua thêm sách mới cho tủ sách miễn phí và quỹ thiện nguyện.",
      content: `Mỗi dịp cuối năm, CLB Sách và Hành động Học viện Kỹ thuật Quân sự lại khởi động chiến dịch gây quỹ truyền thống với những ấn phẩm thiết kế riêng mang đậm dấu ấn sinh viên MTA.

Năm nay, CLB giới thiệu 2 bộ sưu tập chính thức:
1. Bộ Bao Lì Xì "Xuân Tri Thức" & "Hành Động Vươn Xa": Giấy mỹ thuật dày dặn, ép kim sắc nét, họa tiết kết hợp hoa xuân và hình ảnh cuốn sách mở.
2. Bộ Móc Khóa Biểu Trưng CLB (Mica cao cấp & Gỗ óc chó khắc laser): Món phụ kiện nhỏ gọn mang theo niềm tự hào Học viện và tinh thần yêu sách.

Các bạn có thể đặt hàng trực tiếp tại mục Cửa hàng ngay trên website, thanh toán VietQR nhanh chóng hoặc nhận trực tiếp tại bàn trực CLB Sảnh H1.`,
      coverImage: "/images/product-lixi-classic.jpg",
      eventDate: new Date("2027-01-05T08:00:00+07:00"),
      endTime: "18:00",
      location: "Bàn trực CLB Sảnh H1 & Đặt trực tuyến trên Website",
      status: "UPCOMING",
      maxParticipants: 300,
      featured: false,
      facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS",
    },
    {
      slug: "sinh-hoat-book-review-thang-11-thoi-quen-nho-thanh-cong-lon",
      title: 'Sinh Hoạt Định Kỳ: Review "Atomic Habits" & Chạy Bộ Hành Động',
      category: "Sinh hoạt CLB",
      summary:
        "Nhìn lại buổi sinh hoạt đầy năng lượng của hơn 60 thành viên CLB cùng nhau chia sẻ bài học từ sách và thử thách chạy bộ 5km quanh khuôn viên.",
      content: `Đúng với tinh thần "Sách và Hành động", buổi sinh hoạt định kỳ tháng 11 không chỉ dừng lại ở việc thảo luận những trang sách hay mà còn kết hợp hoạt động rèn luyện thể chất buổi sáng.

Các thành viên đã cùng nhau:
- Tổng kết thử thách "21 ngày đọc 20 trang sách mỗi tối".
- Chia nhóm thảo luận 4 quy luật hình thành thói quen từ cuốn Atomic Habits.
- Hoàn thành cung chạy đồng đội 5km tràn đầy năng lượng.

Cảm ơn tất cả các học viên và sinh viên đã tham gia nhiệt tình. Hẹn gặp lại mọi người ở các hoạt động tháng 12!`,
      coverImage: "/images/event-bookfair.jpg",
      eventDate: new Date("2026-11-22T06:30:00+07:00"),
      endTime: "10:30",
      location: "Sân vận động & Phòng sinh hoạt CLB - HVKTQS",
      status: "PAST",
      maxParticipants: 80,
      featured: false,
      facebookPostUrl: "https://www.facebook.com/sachvahanhdongHVKTQS",
    },
  ];

  const seededEvents: Record<string, string> = {};
  for (const ev of eventsData) {
    const event = await prisma.event.upsert({
      where: { slug: ev.slug },
      update: {},
      create: ev,
    });
    seededEvents[ev.slug] = event.id;
  }

  // 4. Fundraiser Shop Products (Keychains & Lì xì)
  const productsData = [
    {
      slug: "moc-khoa-mica-bieu-trung-bna-hvktqs",
      name: "Móc Khóa Mica Đôi Biểu Trưng BNA HVKTQS",
      category: "KEYCHAIN",
      price: 25000,
      originalPrice: 30000,
      description:
        "Móc khóa Mica 2 lớp in UV chống xước hình cuốn sách mở kết hợp ngôi sao vàng đặc trưng Học viện Kỹ thuật Quân sự. Kèm khoen kim loại chắc chắn, thích hợp treo balo, chìa khóa phòng.",
      image: "/images/product-keychain-acrylic.jpg",
      stock: 48,
      badge: "Bán chạy",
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
      name: 'Bộ 5 Bao Lì Xì "Hành Động Vươn Xa" (Cam & Xanh Navy)',
      category: "LIXI",
      price: 20000,
      originalPrice: 25000,
      description:
        "Thiết kế trẻ trung theo bộ nhận diện Sách và Hành động kết hợp đèn lồng và sách mở, in sắc nét trên giấy couche mờ cao cấp, kèm lời chúc đọc sách hay mỗi năm mới.",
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
        "Tiết kiệm ngay 10.000đ và đóng góp trực tiếp vào Quỹ Tủ Sách Học Viện! Gồm 1 bộ 5 lì xì Xuân Tri Thức, 1 bộ 5 lì xì Hành Động Vươn Xa và 1 móc khóa Mica BNA HVKTQS.",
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

  const seededProducts: Record<string, { id: string; name: string; price: number }> = {};
  for (const p of productsData) {
    const prod = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
    seededProducts[p.slug] = { id: prod.id, name: prod.name, price: prod.price };
  }

  // 5. Sample Borrow Records (only if empty)
  const existingBorrows = await prisma.borrowRecord.count();
  if (existingBorrows === 0) {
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
          memberNote: "Mình nhận sách lúc 17h tại bàn trực sảnh H1 ạ.",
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
          memberNote: "Mình đã đọc xong, hẹn trả chiều mai 16h30 ở sảnh H1.",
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
  if (existingRegs === 0 && seededEvents["ngay-hoi-doi-sach-va-goc-doc-mta-2026"]) {
    await prisma.eventRegistration.create({
      data: {
        eventId: seededEvents["ngay-hoi-doi-sach-va-goc-doc-mta-2026"],
        userId: member.id,
        fullName: member.fullName,
        studentCode: member.studentCode,
        unit: member.unit,
        phone: member.phone,
        email: member.email,
        note: "Mình sẽ mang 3 cuốn sách văn học đến đổi!",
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
          deliveryAddress: "Bàn trực CLB - Sảnh Nhà H1",
          paymentMethod: "VIETQR",
          paymentStatus: "PAID",
          orderStatus: "READY",
          totalAmount: p1.price + p2.price * 2,
          note: "Lấy cùng lúc qua trả sách chiều mai nhé CLB!",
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

  console.log("Seed complete!");
  console.log("Admin login: admin@bnamta.edu.vn / Admin@123");
  console.log("Member login: hv.nguyenminh@mta.edu.vn / Member@123");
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
