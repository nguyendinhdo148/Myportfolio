import React from "react";

// Các mảng chuyên môn và nghiệp vụ đã thực hiện
const SKILL_AREAS = [
  {
    title: "Phát Triển & Quản Trị Website",
    description: "Xây dựng, cập nhật và quản trị website doanh nghiệp; triển khai SEO để cải thiện khả năng hiển thị trên công cụ tìm kiếm.",
    techniques: ["React / Website", "SEO On-page", "Sitemap", "Canonical", "Schema Markup", "Google Indexing"]
  },
  {
    title: "IT Helpdesk & Hỗ Trợ Kỹ Thuật",
    description: "Tiếp nhận và xử lý các vấn đề IT thường ngày, hỗ trợ người dùng, thiết bị văn phòng, phần mềm và hệ thống làm việc.",
    techniques: ["User Support", "Troubleshooting", "Cài đặt phần mềm", "Máy tính & máy in", "Hỗ trợ thiết bị", "Xử lý sự cố"]
  },
  {
    title: "Báo Giá & Quản Lý Đề Xuất",
    description: "Tổng hợp thông tin hàng hóa, dịch vụ và yêu cầu từ các bộ phận; lập, cập nhật và theo dõi báo giá phục vụ hoạt động kinh doanh.",
    techniques: ["Quotation", "Tổng hợp chi phí", "Đối chiếu sản phẩm", "Theo dõi báo giá"]
  },
  {
    title: "Doanh Thu & Hóa Đơn",
    description: "Theo dõi doanh thu, tổng hợp báo cáo, kiểm tra số liệu và hỗ trợ quản lý hóa đơn điện tử.",
    techniques: ["Doanh thu", "Báo cáo", "Hóa đơn điện tử", "Đối soát dữ liệu"]
  },
  {
    title: "Quản Lý Công Nợ",
    description: "Theo dõi các khoản phải thu, phải trả; cập nhật tình trạng thanh toán, đối chiếu dữ liệu và tổng hợp thông tin công nợ.",
    techniques: ["Accounts Receivable", "Accounts Payable", "Đối chiếu công nợ", "Theo dõi thanh toán"]
  },
  {
    title: "Hồ Sơ Nhân Sự & Phần Mềm",
    description: "Hỗ trợ cập nhật, sắp xếp và quản lý hồ sơ nhân sự; phối hợp sử dụng, hướng dẫn và hỗ trợ các phần mềm phục vụ vận hành.",
    techniques: ["Employee Records", "Quản lý dữ liệu", "Cập nhật hồ sơ", "User Training", "Software Support"]
  },
  {
    title: "Thiết Bị Văn Phòng & Máy In",
    description: "Tư vấn, cung cấp và hỗ trợ thiết bị văn phòng, máy in hóa đơn, máy in/quét mã vạch, máy chấm công và thiết bị POS.",
    techniques: ["Máy chấm công", "Máy quét mã vạch", "Máy in mã vạch", "Máy in bill", "Thiết bị POS"]
  },
  {
    title: "Bảo Trì & Xử Lý Thiết Bị",
    description: "Hỗ trợ kiểm tra, vệ sinh, bảo dưỡng và xử lý các sự cố thiết bị văn phòng; phối hợp thay thế linh kiện khi cần.",
    techniques: ["Bảo trì định kỳ", "Vệ sinh máy", "Xử lý kẹt giấy", "Kiểm tra phần cứng", "Thay thế linh kiện"]
  },
];

export const Skills = () => (
  <section id="skills" className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 text-left">
    <header className="mb-8 md:mb-12 text-center">
      <p className="text-[11px] sm:text-xs font-medium tracking-[0.32em] uppercase text-primary">
        {String(SKILL_AREAS.length).padStart(2, "0")} mảng công việc
      </p>
      <h2 className="mt-3 font-display text-3xl sm:text-5xl font-medium text-foreground">Kỹ Năng & Chuyên Môn</h2>
    </header>

    {/* Mobile: 2 cột dạng ô nhỏ · Desktop: danh sách 2 cột */}
    <ol className="grid grid-cols-2 gap-2.5 md:gap-x-12 md:gap-y-0 md:border-t md:border-foreground/15">
      {SKILL_AREAS.map((skill, index) => (
        <li
          key={skill.title}
          className="group flex flex-col gap-1.5 p-3 rounded-xl border border-foreground/12 bg-foreground/[0.04] md:grid md:grid-cols-[2.25rem_1fr] md:gap-x-3 md:gap-y-0 md:p-0 md:py-5 md:rounded-none md:border-0 md:border-b md:border-foreground/15 md:bg-transparent"
        >
          <span className="text-xs md:text-sm md:pt-0.5 font-medium tabular-nums text-primary md:text-foreground/45 transition-colors md:group-hover:text-primary">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0 flex flex-col flex-1">
            <h3 className="text-[13px] md:text-lg font-semibold leading-snug text-foreground">{skill.title}</h3>
            <p className="mt-1 text-xs md:text-sm leading-snug md:leading-relaxed text-foreground/65 line-clamp-3 md:line-clamp-none">
              {skill.description}
            </p>
            <p className="mt-auto md:mt-0 pt-2 text-[11px] md:text-[13px] leading-snug md:leading-relaxed text-primary">
              <span className="md:hidden">{skill.techniques.slice(0, 2).join(" · ")}</span>
              <span className="hidden md:inline">{skill.techniques.join(" · ")}</span>
            </p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default Skills;
