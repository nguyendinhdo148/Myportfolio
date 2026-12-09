export const projectData = [
  {
    id: "bptech-ecommerce",
    title: "BPTech - Giải Pháp Công Nghệ",
    category: "Website Bán Hàng / E-commerce",
    status: "Đang hoạt động",
    year: "2026",
    description: "Nền tảng thương mại điện tử bán các sản phẩm công nghệ, máy in,máy chấm công, máy in mã vạch, phụ kiện với đầy đủ tính năng giỏ hàng, thanh toán và quản lý đơn hàng.",
    longDescription: "BPTech là website bán hàng chuyên cung cấp các sản phẩm công nghệ, máy in,máy chấm công, máy in mã vạch, linh kiện và phụ kiện. Hệ thống được xây dựng trên MERN Stack với đầy đủ tính năng: quản lý sản phẩm, giỏ hàng, thanh toán trực tuyến, quản lý đơn hàng, và bảng điều khiển cho admin. Giao diện hiện đại, thân thiện với người dùng, tối ưu trải nghiệm mua sắm trên mọi thiết bị.",
    imageUrl: "/ecom.png",
    videoDemo: "",
    liveUrl: "https://bptech-store.vercel.app",
    techStack: [
      { name: "React", icon: "⚛️", color: "bg-blue-100 dark:bg-blue-900/30" },
      { name: "Node.js", icon: "🟢", color: "bg-green-100 dark:bg-green-900/30" },
      { name: "MongoDB", icon: "🍃", color: "bg-emerald-100 dark:bg-emerald-900/30" },
      { name: "Express", icon: "🚂", color: "bg-gray-100 dark:bg-gray-800" },
      { name: "Tailwind CSS", icon: "🎨", color: "bg-cyan-100 dark:bg-cyan-900/30" },
      { name: "JWT", icon: "🔐", color: "bg-purple-100 dark:bg-purple-900/30" }
    ],
    features: [
      "Quản lý sản phẩm động",
      "Giỏ hàng thông minh",
      "Thanh toán trực tuyến",
      "Quản lý đơn hàng",
      "Dashboard Admin",
      "Xác thực JWT bảo mật"
    ],
    challenges: [
      "Xử lý thanh toán an toàn",
      "Quản lý tồn kho thời gian thực",
      "Tối ưu hiệu suất tải sản phẩm"
    ],
    platform: "Web"
  },
  {
    id: "job-portal-web",
    title: "Tuyển Dụng Đồng Nai",
    category: "Ứng dụng Web",
    status: "Đang hoạt động",
    year: "2024",
    description: "Ứng dụng web tìm kiếm việc làm với AI matching từ OpenAI/Gemini, thông báo thời gian thực và Cloudinary media hosting.",
    longDescription: "Job Portal là nền tảng tìm kiếm việc làm thế hệ mới sử dụng MERN stack với tích hợp AI từ OpenAI và Gemini. Hệ thống hỗ trợ thông báo thời gian thực, tìm kiếm nâng cao với bộ lọc đa chiều, Cloudinary cho tải lên media và hệ thống theo dõi ứng tuyển từ A đến Z.",
    imageUrl: "/posterViejob-web.jpg",
    videoDemo: "/WebsiteFindJob.mp4",
    liveUrl: "https://www.tuyendungdongnai.com/",
    techStack: [
      { name: "React", icon: "⚛️", color: "bg-blue-100 dark:bg-blue-900/30" },
      { name: "Node.js", icon: "🟢", color: "bg-green-100 dark:bg-green-900/30" },
      { name: "MongoDB", icon: "🍃", color: "bg-emerald-100 dark:bg-emerald-900/30" },
      { name: "Express.js", icon: "🚂", color: "bg-gray-100 dark:bg-gray-800" },
      { name: "Cloudinary", icon: "☁️", color: "bg-sky-100 dark:bg-sky-900/30" },
      { name: "OpenAI API", icon: "🧠", color: "bg-purple-100 dark:bg-purple-900/30" },
      { name: "Gemini AI", icon: "🌟", color: "bg-yellow-100 dark:bg-yellow-900/30" }
    ],
    features: [
      "Kết hợp việc làm bằng AI",
      "Thông báo thời gian thực",
      "Quản lý media với Cloudinary",
      "Công cụ tìm kiếm nâng cao",
      "Mô phỏng phỏng vấn",
      "Bảng điều khiển phân tích"
    ],
    challenges: [
      "Độ phức tạp tích hợp AI",
      "Khả năng mở rộng thời gian thực",
      "Hiệu suất xử lý media"
    ],
    platform: "Web"
  },
  {
    id: "job-portal-mobile",
    title: "VieJobs - Ứng dụng tìm kiếm việc làm",
    category: "Ứng dụng Di động",
    status: "Đang phát triển",
    year: "2024",
    description: "Ứng dụng di động tìm việc làm với Flutter, tích hợp AI recommendations, định vị và push notifications.",
    longDescription: "Ứng dụng di động xây dựng với Flutter và Dart, kết nối với MERN backend. Ứng dụng hỗ trợ tìm kiếm việc làm theo vị trí, push notifications, chế độ offline và AI chat assistant. Tích hợp OpenAI và Gemini AI cho job recommendations cá nhân hóa.",
    imageUrl: "/mobieHome.jpg",
    videoDemo: "/videos/job-portal-mobile-demo.mp4",
    liveUrl: "https://expo.dev/@yourusername/job-portal-mobile",
    techStack: [
      { name: "Flutter", icon: "📱", color: "bg-blue-100 dark:bg-blue-900/30" },
      { name: "Dart", icon: "🎯", color: "bg-cyan-100 dark:bg-cyan-900/30" },
      { name: "React", icon: "⚛️", color: "bg-indigo-100 dark:bg-indigo-900/30" },
      { name: "Node.js", icon: "🟢", color: "bg-green-100 dark:bg-green-900/30" },
      { name: "OpenAI API", icon: "🧠", color: "bg-purple-100 dark:bg-purple-900/30" },
      { name: "Gemini AI", icon: "🌟", color: "bg-yellow-100 dark:bg-yellow-900/30" },
    ],
    features: [
      "Tìm kiếm theo vị trí",
      "Trợ lý nghề nghiệp AI",
      "Thông báo đẩy",
      "Chế độ offline",
      "Tham quan công ty AR",
      "Tìm kiếm bằng giọng nói"
    ],
    challenges: [
      "Hiệu suất đa nền tảng",
      "Cập nhật vị trí thời gian thực",
      "Tối ưu hóa mô hình AI"
    ],
    platform: "Mobile"
  },
  {
    id: "hr-management-system",
    title: "Hệ Thống Quản Lý Nhân Sự",
    category: "Ứng dụng Web / HRM",
    status: "Đang hoạt động",
    year: "2026",
    description: "Phần mềm đồng bộ máy chấm công, tự động hóa tính lương, OT, thuế TNCN, BHXH và gửi phiếu lương tự động.",
    longDescription: "Hệ thống quản lý nhân sự toàn diện cho phép đẩy dữ liệu trực tiếp từ máy chấm công. Tự động hóa quá trình chấm công, tính OT (Overtime) và Clear OT. Hệ thống tự động tính toán bảo hiểm xã hội (BHXH), thuế thu nhập cá nhân (TNCN), đồng thời tự động gửi phiếu lương hàng tháng qua email và lưu trữ thông tin hồ sơ nhân viên an toàn.",
    imageUrl: "/hr-management-cover.png",
    videoDemo: "",
    liveUrl: "https://quan-ly-nhan-su-yzpf.onrender.com/",
    techStack: [
      { name: "React", icon: "⚛️", color: "bg-blue-100 dark:bg-blue-900/30" },
      { name: "Node.js", icon: "🟢", color: "bg-green-100 dark:bg-green-900/30" },
      { name: "MongoDB", icon: "🍃", color: "bg-emerald-100 dark:bg-emerald-900/30" },
      { name: "Express", icon: "🚂", color: "bg-gray-100 dark:bg-gray-800" },
      { name: "Nodemailer", icon: "📧", color: "bg-red-100 dark:bg-red-900/30" }
    ],
    features: [
      "Đồng bộ máy chấm công",
      "Tự động tính OT / Clear OT",
      "Gửi phiếu lương qua email",
      "Tính toán BHXH & TNCN",
      "Quản lý hồ sơ nhân sự",
      "Phân quyền bảo mật"
    ],
    challenges: [
      "Xử lý khối lượng lớn dữ liệu chấm công",
      "Logic tính lương và thuế phức tạp",
      "Đồng bộ dữ liệu thời gian thực"
    ],
    platform: "Web"
  },
  {
    id: "maxim-saigon",
    title: "Maxim Saigon",
    category: "Landing Page / Web",
    status: "Đang hoạt động",
    year: "2025",
    description: "Website giới thiệu nhà hàng cao cấp Maxim Saigon với giao diện sang trọng, tối ưu trải nghiệm.",
    longDescription: "Website giới thiệu thương hiệu nhà hàng cao cấp Maxim Saigon. Tập trung mạnh vào UI/UX sang trọng, thiết kế hình ảnh sắc nét, mượt mà nhằm thu hút thực khách và tối ưu hóa SEO trên các công cụ tìm kiếm.",
    imageUrl: "/fugu/fugu-cover.png",
    videoDemo: "",
    liveUrl: "https://www.maximsaigon.vn/",
    techStack: [
      { name: "React", icon: "⚛️", color: "bg-blue-100 dark:bg-blue-900/30" },
      { name: "Tailwind CSS", icon: "🎨", color: "bg-cyan-100 dark:bg-cyan-900/30" },
      { name: "Vercel", icon: "▲", color: "bg-gray-200 dark:bg-gray-700" }
    ],
    features: [
      "Thiết kế sang trọng, hiện đại",
      "Tối ưu UI/UX",
      "Hiệu ứng cuộn mượt mà",
      "Tương thích mọi thiết bị di động"
    ],
    challenges: [
      "Tối ưu hình ảnh dung lượng lớn",
      "Tăng tốc độ tải trang"
    ],
    platform: "Web"
  },
  {
    id: "eldoko-restaurant",
    title: "Eldoko Restaurant",
    category: "Landing Page / Web",
    status: "Đang hoạt động",
    year: "2025",
    description: "Website giới thiệu nhà hàng Eldoko, thể hiện thực đơn độc đáo và không gian đặc trưng của quán.",
    longDescription: "Trang web chính thức của nhà hàng Eldoko. Hiển thị thực đơn trực quan, phòng trưng bày không gian quán và cung cấp thông tin liên hệ, đặt bàn một cách dễ dàng và nhanh chóng nhất cho khách hàng.",
    imageUrl: "/eldoko-cover.png",
    videoDemo: "",
    liveUrl: "https://eldoko.vercel.app/",
    techStack: [
      { name: "React", icon: "⚛️", color: "bg-blue-100 dark:bg-blue-900/30" },
      { name: "Tailwind CSS", icon: "🎨", color: "bg-cyan-100 dark:bg-cyan-900/30" },
      { name: "Vercel", icon: "▲", color: "bg-gray-200 dark:bg-gray-700" }
    ],
    features: [
      "Trưng bày thực đơn đặc sắc",
      "Thư viện hình ảnh sắc nét",
      "Tích hợp bản đồ & liên hệ",
      "Responsive trên mọi màn hình"
    ],
    challenges: [
      "Thiết kế mang tính bản sắc thương hiệu",
      "SEO Onpage"
    ],
    platform: "Web"
  },
  {
    id: "finance-management",
    title: "Hệ Thống Báo Cáo Tài Chính",
    category: "Ứng dụng Web / Dashboard",
    status: "Đang hoạt động",
    year: "2026",
    description: "Phần mềm quản lý tài chính nội bộ, theo dõi dòng tiền, thu chi và xuất báo cáo tự động.",
    longDescription: "Hệ thống quản trị tài chính nội bộ dành riêng cho doanh nghiệp. Cho phép theo dõi sát sao dòng tiền vào ra, phân loại các khoản thu chi, và tự động tạo các báo cáo tài chính trực quan thông qua hệ thống biểu đồ chi tiết.",
    imageUrl: "/finance-cover.png",
    videoDemo: "",
    liveUrl: "https://pm-privatee.onrender.com/",
    techStack: [
      { name: "React", icon: "⚛️", color: "bg-blue-100 dark:bg-blue-900/30" },
      { name: "Node.js", icon: "🟢", color: "bg-green-100 dark:bg-green-900/30" },
      { name: "MongoDB", icon: "🍃", color: "bg-emerald-100 dark:bg-emerald-900/30" },
      { name: "Chart.js", icon: "📊", color: "bg-pink-100 dark:bg-pink-900/30" }
    ],
    features: [
      "Dashboard tổng quan tài chính",
      "Quản lý thu / chi chi tiết",
      "Tạo báo cáo tự động",
      "Biểu đồ phân tích dữ liệu",
      "Phân quyền nội bộ bảo mật"
    ],
    challenges: [
      "Bảo mật và toàn vẹn dữ liệu tài chính",
      "Hiển thị biểu đồ dữ liệu lớn mượt mà"
    ],
    platform: "Web"
  },
  {
    id: "vietour-booking",
    title: "Vietour - Nền tảng Đặt bàn Nhà hàng",
    category: "Ứng dụng Web",
    status: "Đang hoạt động",
    year: "2026",
    description: "Website chuyên cung cấp dịch vụ tìm kiếm, đánh giá và đặt bàn tại các hệ thống quán ăn, nhà hàng.",
    longDescription: "Vietour là nền tảng kết nối thực khách với các nhà hàng, quán ăn. Cung cấp các tính năng tìm kiếm theo khu vực, xem menu trực tuyến, đánh giá từ khách hàng và đặc biệt là hệ thống booking đặt chỗ trước vô cùng tiện lợi.",
    imageUrl: "/vietour-cover.png",
    videoDemo: "",
    liveUrl: "https://vietour-fe.onrender.com/",
    techStack: [
      { name: "React", icon: "⚛️", color: "bg-blue-100 dark:bg-blue-900/30" },
      { name: "Node.js", icon: "🟢", color: "bg-green-100 dark:bg-green-900/30" },
      { name: "Express", icon: "🚂", color: "bg-gray-100 dark:bg-gray-800" },
      { name: "MongoDB", icon: "🍃", color: "bg-emerald-100 dark:bg-emerald-900/30" }
    ],
    features: [
      "Tìm kiếm và lọc nhà hàng",
      "Hệ thống đặt bàn trực tuyến",
      "Chức năng review, đánh giá",
      "Quản lý trạng thái Booking cho chủ nhà hàng"
    ],
    challenges: [
      "Xử lý xung đột lịch đặt bàn",
      "Tối ưu trải nghiệm tìm kiếm"
    ],
    platform: "Web"
  },
  {
    id: "p2p-file-share",
    title: "VieCloud - Lưu trữ và chia sẻ file P2P",
    category: "Ứng dụng Web",
    status: "Tạm dừng",
    year: "2024",
    description: "Nền tảng chia sẻ file peer-to-peer với mã hóa end-to-end, Java Spring Boot backend và React frontend.",
    longDescription: "Nền tảng chia sẻ file sử dụng WebRTC cho kết nối P2P trực tiếp, với Spring Boot backend và React frontend. Hệ thống hỗ trợ mã hóa end-to-end và theo dõi chuyển dữ liệu thời gian thực.",
    imageUrl: "/dashViecloud.jpg",
    videoDemo: "/videos/p2p-file-share-demo.mp4",
    liveUrl: "https://p2p-fileshare-demo.vercel.app",
    techStack: [
      { name: "Java", icon: "☕", color: "bg-red-100 dark:bg-red-900/30" },
      { name: "Spring Boot", icon: "🌱", color: "bg-green-100 dark:bg-green-900/30" },
      { name: "React", icon: "⚛️", color: "bg-blue-100 dark:bg-blue-900/30" },
      { name: "Node.js", icon: "🟢", color: "bg-green-100 dark:bg-green-900/30" },
      { name: "WebRTC", icon: "📡", color: "bg-purple-100 dark:bg-purple-900/30" },
      { name: "MongoDB", icon: "🍃", color: "bg-emerald-100 dark:bg-emerald-900/30" }
    ],
    features: [
      "Mã hóa end-to-end",
      "Chuyển P2P trực tiếp",
      "Xác minh blockchain",
      "Theo dõi thời gian thực",
      "Không giới hạn kích thước",
      "Chữ ký số"
    ],
    challenges: [
      "Độ phức tạp NAT Traversal",
      "Độ tin cậy chuyển dữ liệu",
      "Triển khai bảo mật"
    ],
    platform: "Web"
  }
];
