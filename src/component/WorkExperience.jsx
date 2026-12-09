import React, { useState } from "react";
import { ChevronDown, ExternalLink, MapPin } from "lucide-react";

const EXPERIENCES = [
  {
    id: "tester-intern",
    company: "Công Ty Cây Xanh Công Minh",
    position: "Thực Tập Sinh Tester",
    period: "06/2023 - 09/2023",
    location: "223/8 Đặng Thuỳ Trâm, Bình Thạnh, TP.HCM",
    workLocation: "223/8 Đặng Thuỳ Trâm, Phường 13, Quận Bình Thạnh, TP.HCM",
    type: "Tester",
    description: "Thực tập tại công ty phần mềm, tham gia kiểm thử hệ thống ERP tích hợp đa chức năng: kế toán, hành chính, tài chính và báo cáo.",
    fullDescription: "Thực tập tại Công Ty Cây Xanh Công Minh - công ty phát triển phần mềm ERP chuyên về quản lý cây xanh đô thị. Sản phẩm là hệ thống ERP tích hợp với các module: Kế toán tài chính, Hành chính nhân sự, Quản lý tài sản, Báo cáo tổng hợp. Hệ thống hỗ trợ cả web và mobile, phục vụ các đô thị lớn trên toàn quốc.",
    responsibilities: [
      "Kiểm thử manual các tính năng kế toán: quản lý thu chi, công nợ, báo cáo tài chính",
      "Test các module hành chính: chấm công, tính lương, quản lý hợp đồng",
      "Kiểm thử tính năng báo cáo tổng hợp và dashboard thống kê",
      "Viết và thực thi test case cho giao diện web và mobile",
      "Báo cáo bug trên hệ thống Trello, theo dõi quy trình fix bug",
      "Tham gia review requirements và đóng góp ý kiến từ góc độ QA"
    ],
    achievements: [
      "Hoàn thành test 120+ test cases cho 5 module chính của hệ thống",
      "Phát hiện 60+ bug (trong đó có 15 bug critical/major)",
      "Được đánh giá cao về chất lượng test cases và khả năng tìm edge cases",
      "Góp phần cải thiện độ ổn định của phiên bản release"
    ],
    skills: [
      "Manual Testing",
      "Test Case Design",
      "Bug Reporting",
      "Trello",
      "Agile Methodology",
      "ERP System Testing"
    ],
    projects: [
      {
        name: "Hệ Thống ERP Quản Lý Cây Xanh Đô Thị",
        description: "ERP tích hợp kế toán, hành chính, tài chính, báo cáo - hỗ trợ web & mobile",
        role: "Tester thực tập"
      }
    ],
    images: [
      {
        url: "/cxcm/1.png",
        title: "Văn phòng công ty Cây Xanh Công Minh",
        description: "Môi trường làm việc chuyên nghiệp và hiện đại"
      },
      {
        url: "/cxcm/3.png",
        title: "Phòng họp và thảo luận dự án",
        description: "Không gian làm việc tập trung và sáng tạo"
      },
      {
        url: "/cxcm/2.png",
        title: "Phòng họp và thảo luận dự án",
        description: "Nơi diễn ra các buổi review requirements và test plan"
      }
    ]
  },
  {
    id: "maxim-operations",
    company: "Maxim Saigon",
    position: "Nhân viên tổng hợp vận hành",
    period: "2025 - Hiện tại",
    location: "Quận 1, TP.HCM",
    workLocation: "Maxim Saigon - 13-15-17 Đồng Khởi, Bến Nghé, Quận 1, TP.HCM",
    type: "Operations & Digital",
    description: "Phụ trách các công việc vận hành tổng hợp, quản trị website và triển khai SEO; hỗ trợ IT, báo giá và các phần mềm quản lý nội bộ.",
    fullDescription: "Tham gia công việc tổng hợp vận hành tại Maxim Saigon, trực tiếp xây dựng và quản trị website https://www.maximsaigon.vn/, triển khai các hạng mục SEO và theo dõi tình trạng hiển thị trên công cụ tìm kiếm. Bên cạnh đó, phụ trách hỗ trợ báo giá, xử lý các yêu cầu IT cơ bản và hỗ trợ sử dụng phần mềm phục vụ quản lý doanh thu, công nợ và hồ sơ nhân sự.",
    website: "https://www.maximsaigon.vn/",
    responsibilities: [
      "Trực tiếp xây dựng, cập nhật nội dung và quản trị website https://www.maximsaigon.vn/",
      "Triển khai SEO On-page: tối ưu nội dung, tiêu đề, mô tả, liên kết và cấu trúc trang",
      "Thiết lập và kiểm tra sitemap, canonical, structured data (Schema) và hỗ trợ lập chỉ mục trên Google",
      "Chuẩn bị, tổng hợp và theo dõi các hạng mục báo giá, thông tin sản phẩm và nhà cung cấp",
      "Hỗ trợ IT nội bộ: xử lý sự cố máy tính, phần mềm, thiết bị văn phòng và các vấn đề kỹ thuật thường gặp",
      "Sử dụng và hỗ trợ phần mềm quản lý, tổng hợp dữ liệu doanh thu và báo cáo vận hành",
      "Theo dõi dữ liệu công nợ, hồ sơ nhân sự và cập nhật thông tin trên hệ thống quản lý",
      "Phối hợp với các bộ phận để xử lý công việc phát sinh và cải thiện quy trình vận hành"
    ],
    achievements: [
      "Trực tiếp xây dựng và đưa website Maxim Saigon vào hoạt động",
      "Triển khai các cấu hình SEO kỹ thuật và SEO On-page cho website",
      "Hỗ trợ chuẩn hóa, tổng hợp thông tin báo giá và dữ liệu vận hành",
      "Hỗ trợ các bộ phận xử lý những vấn đề IT và phần mềm trong quá trình làm việc"
    ],
    skills: [
      "Website Management",
      "SEO On-page",
      "Technical SEO",
      "IT Support",
      "Quotation & Procurement Support",
      "Revenue & Debt Tracking",
      "HR Records Management",
      "Business Operations"
    ],
    projects: [
      {
        name: "Website & SEO - Maxim Saigon",
        description: "Xây dựng, quản trị website và triển khai các hạng mục SEO cho website doanh nghiệp",
        role: "Website & SEO"
      },
      {
        name: "Hỗ trợ hệ thống vận hành nội bộ",
        description: "Hỗ trợ báo giá, IT và dữ liệu trên các phần mềm quản lý doanh thu, công nợ, hồ sơ nhân sự",
        role: "Operations Support"
      }
    ],
    images: [
      {
        url: "/fugu/4.png",
        title: "Không gian nhà hàng",
        description: "Hình ảnh môi trường hoạt động thuộc hệ thống nhà hàng"
      },
      {
        url: "/fugu/1.png",
        title: "Giao diện phần mềm quản lý",
        description: "Minh họa công việc sử dụng phần mềm trong vận hành"
      }
    ]
  }
];
// Mới nhất lên trước
const TIMELINE = [...EXPERIENCES].reverse();

const ExperienceItem = ({ experience, isOpen, onToggle }) => {
  const panelId = `exp-${experience.id}`;
  const isCurrent = experience.period.includes("Hiện tại");

  return (
    <li className="relative pl-7 md:pl-0 md:grid md:grid-cols-[11rem_1fr] md:gap-x-10">
      {/* Mốc thời gian */}
      <span
        className={`absolute left-0 top-1.5 md:left-[11rem] md:-translate-x-[calc(50%-0.5px)] md:ml-5 w-3 h-3 rounded-full ring-4 ring-background ${
          isCurrent ? "bg-primary" : "bg-foreground/35"
        }`}
        aria-hidden="true"
      />
      <div className="text-sm md:text-right md:pt-0.5">
        <p className={`font-semibold tabular-nums ${isCurrent ? "text-primary" : "text-foreground/70"}`}>
          {experience.period}
        </p>
        <p className="hidden md:flex md:justify-end items-start gap-1 mt-1 text-xs text-foreground/55">
          <MapPin className="w-3.5 h-3.5 mt-px shrink-0" />
          <span>{experience.location}</span>
        </p>
      </div>

      <div className="mt-1 md:mt-0 pb-10">
        <h3 className="text-lg sm:text-xl font-semibold leading-snug text-foreground">{experience.position}</h3>
        <p className="mt-0.5 text-sm text-foreground/70">
          {experience.company}
          <span className="text-foreground/35"> · </span>
          <span className="text-primary">{experience.type}</span>
        </p>
        <p className="md:hidden mt-1 flex items-start gap-1 text-xs text-foreground/55">
          <MapPin className="w-3.5 h-3.5 mt-px shrink-0" />
          <span>{experience.location}</span>
        </p>

        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-foreground/75">{experience.description}</p>
        <p className="mt-2 text-[13px] leading-relaxed text-primary">{experience.skills.join(" · ")}</p>

        <button
          type="button"
          onClick={() => onToggle(experience.id)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
        >
          {isOpen ? "Thu gọn" : "Xem chi tiết"}
          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
        </button>

        {/* Phần mở rộng, trượt mượt bằng grid-rows */}
        <div
          id={panelId}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden" inert={!isOpen}>
            <div className="mt-4 pt-4 border-t border-foreground/15 space-y-5 text-sm">
              <div className="grid md:grid-cols-2 gap-5 md:gap-8">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground/55 mb-2">
                    Công việc chính
                  </h4>
                  <ul className="space-y-1.5 text-foreground/80 leading-relaxed">
                    {experience.responsibilities.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 w-1 h-1 rounded-full bg-primary shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground/55 mb-2">
                    Kết quả
                  </h4>
                  <ul className="space-y-1.5 text-foreground/80 leading-relaxed">
                    {experience.achievements.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 w-1 h-1 rounded-full bg-primary shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {experience.images?.length > 0 && (
                <div className="flex gap-2.5 overflow-x-auto pb-1 [scrollbar-width:thin]">
                  {experience.images.map((img) => (
                    <figure key={img.url} className="shrink-0 w-48 sm:w-56">
                      <img
                        src={img.url}
                        alt={img.title}
                        loading="lazy"
                        className="w-full aspect-video object-cover rounded-md border border-foreground/10"
                      />
                      <figcaption className="mt-1 text-xs text-foreground/55 line-clamp-1">{img.title}</figcaption>
                    </figure>
                  ))}
                </div>
              )}

              {experience.website && (
                <a
                  href={experience.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {experience.website.replace(/^https?:\/\/(www\.)?|\/$/g, "")}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

export const WorkExperience = () => {
  const [openId, setOpenId] = useState(null);
  const toggle = (id) => setOpenId((current) => (current === id ? null : id));

  return (
    <section id="Work-experience" className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-16 md:py-24 scroll-mt-20 text-left">
      <header className="mb-10 md:mb-14 text-center">
        <p className="text-[11px] sm:text-xs font-medium tracking-[0.32em] uppercase text-primary">
          Kiểm thử · Vận hành · Website
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-5xl font-medium text-foreground">Kinh Nghiệm Làm Việc</h2>
      </header>

      <ol className="relative">
        {/* Trục timeline */}
        <span
          className="absolute left-[5.5px] md:left-[calc(11rem+1.25rem)] top-2 bottom-10 w-px bg-foreground/15"
          aria-hidden="true"
        />
        {TIMELINE.map((experience) => (
          <ExperienceItem
            key={experience.id}
            experience={experience}
            isOpen={openId === experience.id}
            onToggle={toggle}
          />
        ))}
      </ol>
    </section>
  );
};

export default WorkExperience;
