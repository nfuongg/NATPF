/// <reference types="vite/client" />
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { assignments as assignmentData } from "@/data/assignments";

const assignments = assignmentData;

/** @param {string} fileName */
const assetPath = (fileName) =>
  `${import.meta.env.BASE_URL}${fileName.replace(/^\//, "")}`;

const images = {
  hero: assetPath("kh4.jpg"),
  aboutFeature: assetPath("nat36.jpg"),
  aboutPortrait: assetPath("nat37.jpg"),
  setupMain: assetPath("td4.jpg"),
  setupLaptop: assetPath("td6.jpg"),
  setupCreative: assetPath("td5.jpg"),
  setupWorkspace: assetPath("kh13.jpg"),
};

const skillIconByName = {
  "HTML 5": assetPath("./Skill-Icon-ri-html5-fill.svg"),
  "CSS 3": assetPath("./Skill-Icon-uiw-css3.svg"),
  Github: assetPath("./Skill-Icon-mdi-github.svg"),
  JQuery: assetPath("./Skill-Icon-akar-icons-jquery-fill@2x.png"),
  "VS Code": assetPath("./Skill-Icon-akar-icons-vscode-fill@2x.png"),
  Git: assetPath("./Skill-Icon-bi-git.svg"),
  MongoDB: assetPath("./Skill-Icon-bxl-mongodb.svg"),
  "RESTFull APIs": assetPath("./Skill-Icon-mdi-api.svg"),
  Boostrap: assetPath("./Skill-Icon-mdi-bootstrap.svg"),
  FIREBASE: assetPath("./Skill-Icon-mdi-firebase.svg"),
  ReactJS: assetPath("./Skill-Icon-mdi-react.svg"),
  Figma: assetPath("./Skill-Icon-solar-figma-bold.svg"),
  Javascript: assetPath("./Skill-Icon-teenyicons-nodejs-solid.svg"),
};

const blogPosts = [
  {
    title: "Tuần 1: Khám phá thế giới phần cứng máy tính",
    date: "Tháng 3, 2025",
    excerpt:
      "Lần đầu tiên tôi thực sự hiểu được bên trong một chiếc máy tính có những gì. Bài học về phần cứng mở ra cho tôi một góc nhìn hoàn toàn mới...",
    tags: ["Phần cứng", "Tuần 1"],
  },
  {
    title: "Tuần 2: Nghệ thuật tìm kiếm thông tin trên mạng",
    date: "Tháng 3, 2025",
    excerpt:
      "Tôi nhận ra mình đã tìm kiếm trên Google không hiệu quả suốt bao nhiêu năm. Các kỹ thuật Boolean và tìm kiếm nâng cao thực sự thay đổi cách tôi học...",
    tags: ["Thông tin số", "Tuần 2"],
  },
  {
    title: "Tuần 3: AI không còn xa lạ nữa",
    date: "Tháng 4, 2025",
    excerpt:
      "ChatGPT, Gemini, hay các mô hình học máy — giờ tôi đã hiểu chúng hoạt động như thế nào và tại sao AI lại đang thay đổi mọi thứ xung quanh chúng ta...",
    tags: ["AI", "Tuần 3"],
  },
];

export default function Portfolio() {
  const [expandedAssignment, setExpandedAssignment] = useState(null);

  const skills = [
    { name: "HTML 5", src: skillIconByName["HTML 5"] },
    { name: "CSS 3", src: skillIconByName["CSS 3"] },
    { name: "Github", src: skillIconByName.Github },
    { name: "JQuery", src: skillIconByName.JQuery },
    { name: "VS Code", src: skillIconByName["VS Code"] },
    { name: "Git", src: skillIconByName.Git },

    { name: "Boostrap", src: skillIconByName.Boostrap },
    { name: "FIREBASE", src: skillIconByName.FIREBASE },
    { name: "ReactJS", src: skillIconByName.ReactJS },
    { name: "Figma", src: skillIconByName.Figma },
    { name: "Javascript", src: skillIconByName.Javascript },
  ];

  return (
    <main className="max-w-[1920px] w-full mx-auto relative bg-background overflow-clip font-heading text-[#B34A6B]">
      {/* Background Grid Lines */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.03] flex justify-between w-full h-full">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="w-1 h-full bg-[#B34A6B]" />
        ))}
      </div>

      {/* Navigation */}
      <nav className="sticky top-6 z-50 mx-4 md:mx-[clamp(16px,2vw,38px)] flex flex-row justify-between items-center p-[15px] rounded-[16px] shadow-[inset_0_0_0_1px_#B34A6B] bg-background/80 backdrop-blur-md">
        <div className="flex flex-row items-center gap-[18px]">
          <p className="text-[clamp(20px,2.4vw,46px)] font-extrabold leading-none">
            PORTFOLIO
          </p>
          <div className="bg-secondary w-5 h-5 rounded-full" />
        </div>
        <div className="hidden lg:flex flex-row items-center gap-[clamp(16px,1.7vw,33px)]">
          {[
            { label: "Giới thiệu", href: "#about" },
            { label: "Kỹ năng", href: "#services" },
            { label: "Dự án", href: "#project" },
            { label: "Nhật ký", href: "#blog" },
            { label: "Tổng kết", href: "#reflection" },
            { label: "Liên hệ", href: "#contact" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[clamp(14px,1.3vw,22px)] font-medium hover:text-secondary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="flex flex-row items-center gap-2 p-2.5 bg-secondary rounded-[57px] hover:scale-105 transition-transform"
        >
          <span className="text-[clamp(14px,1.25vw,22px)] font-bold text-primary px-3">
            Liên hệ
          </span>
        </a>
      </nav>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mt-[clamp(25px,5.2vw,100px)] mx-4 md:mx-10 relative rounded-[20px] overflow-clip aspect-[16/9] md:aspect-[1843/906] z-10"
      >
        <img
          className="w-full h-full object-cover shadow-[inset_0_0_0_1px_#B34A6B]"
          src={images.hero}
          alt="Không gian công nghệ"
        />
        <div className="absolute inset-0 bg-figma-subtle opacity-[0.42]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-[clamp(14px,1.5vw,24px)] font-medium text-[#FFF5F7]/80 mb-2 tracking-widest uppercase"
          >
            Nhập môn Công nghệ số và Ứng dụng Trí tuệ Nhân tạo
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-[clamp(36px,6vw,120px)] font-extrabold text-[#FFF5F7] leading-none"
          >
            Nguyễn Ánh Tuyết
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-[clamp(14px,1.5vw,26px)] font-light text-[#FFF5F7] mt-4"
          >
            Sinh viên Ngôn ngữ Anh · ULIS-VNU
          </motion.p>
        </div>
      </motion.section>

      {/* About Me Section */}
      <section
        id="about"
        className="mt-[clamp(38px,7.8vw,150px)] mx-4 md:mx-10 flex flex-col gap-10 z-10 relative"
      >
        <div className="flex justify-center items-center gap-[20px] md:gap-[clamp(16px,2.8vw,53px)]">
          <div className="bg-secondary w-[20px] md:w-[33px] min-h-[20px] md:h-[33px] rounded-full" />
          <h2 className="text-[clamp(32px,5.0vw,96px)] font-extrabold leading-none tracking-[-0.01em] text-secondary uppercase">
            Giới Thiệu
          </h2>
          <div className="bg-secondary w-[20px] md:w-[33px] min-h-[20px] md:h-[33px] rounded-full" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
          {/* Left Column */}
          <div className="flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-secondary rounded-[20px] p-8 md:p-[clamp(16px,2.1vw,40px)] flex flex-col gap-6"
            >
              <p className="text-[clamp(28px,3.5vw,60px)] font-extrabold leading-none text-primary">
                Xin chào! 👋
              </p>
              <p className="text-[clamp(16px,1.3vw,22px)] font-normal leading-[1.7] text-primary">
                Tôi là <strong>Nguyễn Ánh Tuyết</strong>, sinh viên ngành{" "}
                <strong>Ngôn ngữ Anh</strong>, ULIS-VNU. Tôi yêu thích tiếng Anh và văn hóa các nước nói tiếng Anh, đồng thời luôn mong muốn học hỏi những kiến thức mới để hoàn thiện bản thân và phát triển kỹ năng trong môi trường hội nhập.
              </p>
              <p className="text-[clamp(16px,1.3vw,22px)] font-normal leading-[1.7] text-primary">
                Sở thích của tôi bao gồm: đọc sách, đặc biệt về phát triển bản thân và văn hóa. Tìm hiểu văn hóa Anh và các quốc gia phương Tây. Trải nghiệm ẩm thực, du lịch và khám phá những vùng đất mới. Nghe nhạc và học tiếng Anh qua phim, podcast.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-[20px] p-8 shadow-[inset_0_0_0_1px_#B34A6B] flex flex-col gap-4"
            >
              <p className="text-[clamp(20px,2vw,36px)] font-extrabold text-secondary">
                🎯 Mục tiêu học tập
              </p>
              <div className="flex flex-col gap-3">
                {[
                  "Nâng cao năng lực sử dụng tiếng Anh trong học tập và giao tiếp.",
                  "Phát triển tư duy phản biện, kỹ năng giải quyết vấn đề và sự tự tin. ",
                  "Rèn luyện kỹ năng làm việc nhóm, giao tiếp và thích nghi với môi trường quốc tế.",
                  " Ứng dụng tiếng Anh và công nghệ số để phục vụ học tập, nghiên cứu và công việc trong tương lai.",
                ].map((goal, i) => (
                  <div key={i} className="flex flex-row items-start gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 shrink-0" />
                    <p className="text-[clamp(14px,1.2vw,20px)] font-light leading-[1.6]">
                      {goal}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-[20px] w-full h-[350px] xl:h-[400px]"
            >
              <img
                className="absolute inset-0 w-full h-full object-cover rounded-[20px] z-[1]"
                src={images.aboutFeature}
                alt="Không gian sáng tạo nội dung"
              />
              <div className="absolute inset-0 bg-background opacity-[0.3] rounded-[20px] z-[2]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="rounded-[20px] p-8 bg-[#B34A6B]/10 shadow-[inset_0_0_0_1px_#B34A6B] flex flex-col gap-4"
            >
              <p className="text-[clamp(20px,2vw,36px)] font-extrabold text-secondary">
                📌 Mục đích Portfolio
              </p>
              <p className="text-[clamp(14px,1.2vw,20px)] font-light leading-[1.6]">
                  Portfolio này được xây dựng nhằm ghi lại quá trình học tập và rèn luyện của tôi trong học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo. Đây là nơi lưu trữ các bài tập, sản phẩm học tập và những minh chứng thể hiện việc vận dụng công nghệ số cũng như AI vào quá trình học tập một cách hiệu quả.
                </p>
              <p className="text-[clamp(14px,1.2vw,20px)] font-light leading-[1.6]">
                  Thông qua Portfolio, tôi mong muốn phản ánh sự tiến bộ của bản thân về kiến thức, kỹ năng và tư duy số sau từng chủ đề học tập. Đồng thời, đây cũng là cơ sở để tôi tự đánh giá quá trình phát triển của mình, không ngừng hoàn thiện năng lực và xây dựng một hồ sơ học tập (Digital Portfolio) chuyên nghiệp, phục vụ cho việc học tập lâu dài cũng như định hướng nghề nghiệp sau này.
                </p>
              
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Marquee */}
      <section className="mt-[clamp(38px,7.8vw,150px)] bg-secondary py-[20px] overflow-clip flex relative z-10">
        <motion.div
          className="flex flex-row items-center gap-12 px-6 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
        >
          {[...skills, ...skills].map((skill, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-1.5 w-20 shrink-0"
            >
              <div className="h-20 w-20 relative flex items-center justify-center">
                <img
                  src={skill.src}
                  className="max-w-full max-h-full object-contain"
                  alt={skill.name}
                />
              </div>
              <p className="text-[clamp(14px,1.3vw,25px)] font-bold text-accent">
                {skill.name}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="mt-[clamp(50px,10.4vw,200px)] mx-4 md:mx-[clamp(16px,3.5vw,68px)] relative z-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[clamp(60px,11.77vw,226px)] font-extrabold leading-[1.1] md:leading-[1.3] max-w-[1819px]"
        >
          Các <span className="text-secondary">kỹ năng</span> tôi đã phát triển
        </motion.p>

        <div className="mt-[clamp(25px,5.2vw,100px)] relative flex flex-col xl:flex-row items-start justify-between">
          <div className="relative w-full max-w-[1030px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-accent rounded-[40px] md:rounded-[72px] shadow-[inset_0_0_0_1px_#ffffff] p-6 md:p-[clamp(16px,3.4vw,66px)] flex flex-col gap-10 relative z-10"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <div className="relative">
                    <img
                      src={images.aboutPortrait}
                      className="w-[100px] md:w-[141px] h-[100px] md:h-[141px] rounded-full object-cover shadow-[inset_0_0_0_1px_#ffffff] z-[3] relative"
                      alt="Ảnh chân dung"
                    />
                    <div className="absolute bottom-0 right-0 w-6 h-6 bg-secondary rounded-full shadow-[inset_0_0_0_2px_#ffffff] z-[4]" />
                  </div>
                  <div className="flex flex-col gap-2 md:gap-4 text-center md:text-left">
                    <p className="text-[clamp(22px,2.08vw,40px)] font-bold text-primary">
                      Nguyễn Ánh Tuyết
                    </p>
                    <div className="flex flex-row items-center justify-center md:justify-start gap-2">
                      <p className="text-[14px] md:text-[18px] font-medium text-primary">
                        📍 Hà Nội, Việt Nam
                      </p>
                    </div>
                    <p className="text-[14px] md:text-[18px] font-bold text-primary">
                      Sinh viên Ngôn ngữ Anh · Năm 1 · ULIS-VNU
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-[clamp(20px,2.08vw,36px)] font-extrabold leading-[1.2] text-primary">
                  Nhập môn Công nghệ số & Ứng dụng Trí tuệ nhân tạo
                </p>
                <p className="text-[clamp(16px,1.5vw,26px)] font-normal leading-[1.6] text-primary">
                  Qua môn học, tôi đã phát triển khả năng sử dụng máy tính thành
                  thạo, khai thác thông tin hiệu quả trên môi trường số, hiểu về
                  AI và các công nghệ mới nổi, biết cách giao tiếp và hợp tác
                  trực tuyến, sáng tạo nội dung số và đặc biệt là có ý thức về
                  an toàn thông tin và liêm chính học thuật.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Project Section */}
      <section
        id="project"
        className="mt-[clamp(38px,7.8vw,150px)] mx-4 md:mx-[clamp(16px,3vw,60px)] flex flex-col gap-[clamp(20px,5.2vw,80px)] z-10 relative"
      >
        <div className="flex justify-center items-center gap-[20px] md:gap-[clamp(16px,2.8vw,53px)]">
          <div className="bg-secondary w-[20px] md:w-[33px] min-h-[20px] md:h-[33px] rounded-full" />
          <h2 className="text-[clamp(32px,5.0vw,96px)] font-extrabold leading-none tracking-[-0.01em] text-secondary uppercase">
            Dự Án
          </h2>
          <div className="bg-secondary w-[20px] md:w-[33px] min-h-[20px] md:h-[33px] rounded-full" />
        </div>

        <p className="text-center text-[clamp(16px,1.5vw,26px)] font-light text-[#B34A6B]/70 -mt-4">
          6 bài tập thuộc môn Nhập môn Công nghệ số và Ứng dụng Trí tuệ Nhân tạo
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
          {assignments.map((assignment, i) => (
            <motion.div
              key={assignment.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              className="flex flex-col rounded-[20px] overflow-hidden shadow-[inset_0_0_0_1px_#B34A6B] bg-[#B34A6B]/5 hover:bg-[#B34A6B]/10 transition-all duration-300 group"
            >
              {/* Card Header */}
              <div className="bg-secondary p-6 flex flex-col gap-2">
                <div className="flex flex-row items-center justify-between">
                  <span className="text-[13px] font-bold text-primary/70 uppercase tracking-widest">
                    {assignment.baiTap}
                  </span>
                  <span className="text-3xl">{assignment.icon}</span>
                </div>
                <p className="text-[clamp(16px,1.5vw,22px)] font-extrabold text-primary leading-[1.3]">
                  {assignment.title}
                </p>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col gap-4 flex-1">
                <div>
                  <p className="text-[13px] font-bold text-secondary uppercase tracking-widest mb-2">
                    🎯 Mục tiêu
                  </p>
                  <p className="text-[clamp(14px,1.1vw,18px)] font-light leading-[1.6] text-[#B34A6B]/80">
                    {assignment.goal}
                  </p>
                </div>

                <div>
                  <p className="text-[13px] font-bold text-secondary uppercase tracking-widest mb-2">
                    📋 Tóm tắt
                  </p>
                  <p className="text-[clamp(14px,1.1vw,18px)] font-light leading-[1.6] text-[#B34A6B]/80">
                    {assignment.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {assignment.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="py-1 px-3 rounded-full shadow-[inset_0_0_0_1px_#FFB6C1] text-[12px] font-bold text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0">
                <Link
                  to={`/assignments/${assignment.id}`}
                  className="flex flex-row items-center justify-center gap-2 w-full py-3 px-6 bg-secondary rounded-[12px] hover:scale-[1.02] transition-transform text-primary font-bold text-[clamp(14px,1.2vw,18px)]"
                >
                  <span>📄</span>
                  <span>Bài học chi tiết</span>
                  <span className="ml-1">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Set-Up Section */}
      <section
        id="set-up"
        className="mt-[clamp(38px,7.8vw,150px)] mx-4 md:mx-[clamp(16px,2.8vw,53px)] grid grid-cols-1 xl:grid-cols-[832fr_910fr] gap-[clamp(20px,5.2vw,100px)] z-10 relative"
      >
        {/* Left Column */}
        <div className="flex flex-col gap-[clamp(16px,3.2vw,62px)]">
          <div className="flex flex-col gap-4">
            <div className="flex flex-row items-center gap-[20px] md:gap-[clamp(16px,2.8vw,53px)]">
              <div className="bg-secondary w-[20px] md:w-[33px] min-h-[20px] md:h-[33px] rounded-full" />
              <h2 className="text-[clamp(32px,5.0vw,96px)] font-extrabold leading-none tracking-[-0.01em] text-secondary uppercase">
                Set - Up
              </h2>
              <div className="bg-secondary w-[20px] md:w-[33px] min-h-[20px] md:h-[33px] rounded-full" />
            </div>
            <p className="text-[clamp(25px,2.34vw,45px)] font-extrabold leading-[1.26] text-foreground">
              CÔNG CỤ VÀ THIẾT BỊ CỦA TÔI
            </p>
            <p className="text-[clamp(16px,1.5vw,24px)] font-normal leading-[1.6] text-foreground/70">
              Những công cụ tôi sử dụng hàng ngày trong học tập và làm việc
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {[
              {
                i1: images.setupLaptop,
                title: "Máy tính / Laptop",
                sub: "Thiết bị học tập chính",
                inset: true,
              },
              {
                i1: images.setupCreative,
                title: "Google Scholar",
                sub: "Công cụ nghiên cứu & học thuật",
                inset: false,
              },
              {
                i1: images.setupWorkspace,
                title: "Google Workspace",
                sub: "Làm việc và cộng tác nhóm",
                inset: true,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-5 bg-accent rounded-[20px] w-full shadow-[inset_0_0_0_1px_hsl(var(--border))]"
              >
                <div className="w-full sm:w-[226px] h-[150px] shrink-0 rounded-[20px] bg-accent flex items-center justify-center overflow-hidden">
                  <img
                    src={item.i1}
                    className={`object-cover rounded-[14px] ${item.inset ? "w-[88%] h-[88%]" : "w-full h-full"}`}
                    alt="Setup Item"
                  />
                </div>
                <div className="flex flex-col gap-3 items-start w-full">
                  <p className="text-[clamp(19px,1.82vw,30px)] font-extrabold text-primary">
                    {item.title}
                  </p>
                  <p className="text-[16px] md:text-[18px] font-normal text-primary/80">
                    {item.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-8 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-full aspect-[16/9] md:aspect-[910/591]"
          >
            <img
              src={images.setupMain}
              className="w-full h-full object-cover rounded-[20px] shadow-[inset_0_0_0_8px_hsl(var(--border))] md:shadow-[inset_0_0_0_18px_hsl(var(--border))]"
              alt="Không gian làm việc"
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              images.setupLaptop,
              images.setupCreative,
              images.setupWorkspace,
            ].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col gap-4 p-2.5 bg-accent rounded-[15px] w-full"
              >
                <img
                  src={src}
                  className="w-full aspect-[270/164] object-cover rounded-[20px] shadow-[inset_0_0_0_4px_hsl(var(--border))]"
                  alt="Chi tiết thiết lập"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog / Nhật ký Section */}
      <section
        id="blog"
        className="mt-[clamp(38px,7.8vw,150px)] mx-4 md:mx-16 flex flex-col gap-[clamp(20px,5.2vw,80px)] z-10 relative"
      >
        <div className="flex justify-center items-center gap-[20px] md:gap-[clamp(16px,2.8vw,53px)]">
          <div className="bg-secondary w-[20px] md:w-[33px] min-h-[20px] md:h-[33px] rounded-full" />
          <h2 className="text-[clamp(32px,5.0vw,96px)] font-extrabold leading-none tracking-[-0.01em] text-secondary uppercase">
            Nhật Ký Học Tập
          </h2>
          <div className="bg-secondary w-[20px] md:w-[33px] min-h-[20px] md:h-[33px] rounded-full" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-[clamp(20px,5.2vw,100px)]">
          {/* Left sticky */}
          <div className="flex flex-col gap-6 xl:sticky top-32 h-fit">
            <p className="text-[clamp(32px,3.91vw,65px)] font-extrabold leading-[1.3] tracking-[-0.01em]">
              Hành trình <span className="text-secondary">học hỏi</span> từng
              ngày
            </p>
            <p className="text-[clamp(16px,1.5vw,24px)] font-light leading-[1.7] text-[#B34A6B]/70">
              Đây là nơi tôi ghi lại những suy nghĩ, khám phá và bài học từ mỗi
              tuần học. Nhật ký giúp tôi nhìn lại hành trình và tiếp tục tiến
              bộ.
            </p>
          </div>

          {/* Right blog posts */}
          <div className="flex flex-col gap-8">
            {blogPosts.map((post, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col gap-4 pt-6 border-t-[2px] border-[#B34A6B]/20 group cursor-pointer"
              >
                <div className="flex flex-row flex-wrap gap-2">
                  {post.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="py-1 px-3 rounded-full shadow-[inset_0_0_0_1px_#FFB6C1] text-[12px] font-bold text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="text-[13px] text-[#B34A6B]/50 font-light self-center ml-2">
                    {post.date}
                  </span>
                </div>
                <p className="text-[clamp(18px,1.5vw,26px)] font-extrabold group-hover:text-secondary transition-colors">
                  {post.title}
                </p>
                <p className="text-[clamp(14px,1.2vw,20px)] font-light leading-[1.7] text-[#B34A6B]/70">
                  {post.excerpt}
                </p>
                <p className="text-secondary font-bold text-[14px] group-hover:underline">
                  Đọc thêm →
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reflection / Tổng kết Section */}
      <section
        id="reflection"
        className="mt-[clamp(38px,7.8vw,150px)] mx-4 md:mx-[clamp(16px,3.5vw,68px)] flex flex-col gap-[clamp(20px,5.2vw,80px)] z-10 relative"
      >
        <div className="flex justify-center items-center gap-[20px] md:gap-[clamp(16px,2.8vw,53px)]">
          <div className="bg-secondary w-[20px] md:w-[33px] min-h-[20px] md:h-[33px] rounded-full" />
          <h2 className="text-[clamp(28px,4.5vw,86px)] font-extrabold leading-none tracking-[-0.01em] text-secondary uppercase">
            Tổng Kết
          </h2>
          <div className="bg-secondary w-[20px] md:w-[33px] min-h-[20px] md:h-[33px] rounded-full" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Cảm nhận */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="xl:col-span-3 bg-secondary rounded-[20px] p-8 md:p-12"
          >
            <p className="text-[clamp(24px,2.5vw,46px)] font-extrabold text-primary mb-6">
              💭 Trải nghiệm & cảm nhận
            </p>
            <p className="text-[clamp(16px,1.4vw,24px)] font-normal leading-[1.8] text-primary/90">
              Quá trình xây dựng Portfolio đã giúp tôi nhìn lại những kiến thức và kỹ năng mình tích lũy được trong học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo. Tôi không chỉ hiểu rõ hơn về công nghệ số, trí tuệ nhân tạo hay môi trường học tập hiện đại mà còn hình thành tư duy chủ động trong việc học tập, biết khai thác thông tin hiệu quả và sử dụng công nghệ một cách hợp lý. Đây là hành trang quý giá giúp tôi tự tin hơn trong học tập cũng như sẵn sàng thích nghi với sự phát triển không ngừng của thời đại số.
            </p>
          </motion.div>

          {/* Kiến thức & Kỹ năng */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="rounded-[20px] p-8 shadow-[inset_0_0_0_1px_#B34A6B] flex flex-col gap-4"
          >
            <p className="text-[clamp(20px,1.8vw,32px)] font-extrabold text-secondary">
              📚 Kiến thức đã học
            </p>
            <p className="text-[14px] md:text-[16px] font-light leading-[1.6]">
              Thông qua học phần, tôi đã được tiếp cận với những kiến thức nền tảng về công nghệ số, trí tuệ nhân tạo, kỹ năng tìm kiếm và đánh giá thông tin, an toàn thông tin, liêm chính học thuật và sáng tạo nội dung số. Bên cạnh đó, tôi cũng biết cách ứng dụng các công cụ số và AI để hỗ trợ học tập, nâng cao hiệu quả làm việc và phát triển các kỹ năng cần thiết trong môi trường học tập hiện đại.
            </p>
            
          </motion.div>

          {/* Điểm tâm đắc */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="rounded-[20px] p-8 shadow-[inset_0_0_0_1px_#B34A6B] flex flex-col gap-4"
          >
            <p className="text-[clamp(20px,1.8vw,32px)] font-extrabold text-secondary">
              ⭐ Điểm tâm đắc nhất
            </p>
            <div className="flex flex-col gap-4">
              {[
                {
                  emoji: "🤖",
                  text: "Điều tôi ấn tượng nhất là chủ đề về trí tuệ nhân tạo (AI). Qua học phần, tôi nhận thấy AI không chỉ giúp tiết kiệm thời gian mà còn hỗ trợ học tập, nghiên cứu và sáng tạo nội dung một cách hiệu quả nếu được sử dụng đúng cách.",
                },
                {
                  emoji: "🛡️",
                  text: "Bên cạnh đó, nội dung về an toàn thông tin và liêm chính học thuật giúp tôi nâng cao ý thức trong việc bảo vệ dữ liệu cá nhân, tôn trọng bản quyền và sử dụng thông tin một cách có trách nhiệm.",
                },
                {
                  emoji: "🎨",
                  text: "Ngoài ra, các hoạt động sáng tạo nội dung số đã giúp tôi phát triển khả năng thiết kế, trình bày ý tưởng và truyền tải thông tin một cách trực quan, góp phần nâng cao kỹ năng làm việc và giao tiếp trong môi trường số.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex flex-row items-start gap-3 p-4 bg-[#B34A6B]/10 rounded-[12px]"
                >
                  <span className="text-2xl shrink-0">{item.emoji}</span>
                  <p className="text-[14px] md:text-[16px] font-light leading-[1.6]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Thách thức */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="rounded-[20px] p-8 shadow-[inset_0_0_0_1px_#B34A6B] flex flex-col gap-4"
          >
            <p className="text-[clamp(20px,1.8vw,32px)] font-extrabold text-secondary">
              💪 Thách thức đã vượt qua
            </p>
            <div className="flex flex-col gap-4">
              {[
                {
                  emoji: "⏰",
                  text: "Quản lý thời gian để hoàn thành đầy đủ 6 bài tập trong thời hạn đề ra.",
                },
                {
                  emoji: "🌐",
                  text: "Xây dựng một website portfolio từ đầu — điều tôi chưa từng làm trước đây.",
                },
                {
                  emoji: "📖",
                  text: "Tổng hợp và trình bày kiến thức từ nhiều chủ đề khác nhau một cách mạch lạc và logic.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex flex-row items-start gap-3 p-4 bg-[#B34A6B]/10 rounded-[12px]"
                >
                  <span className="text-2xl shrink-0">{item.emoji}</span>
                  <p className="text-[14px] md:text-[16px] font-light leading-[1.6]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="mt-[clamp(38px,7.8vw,150px)] mx-4 md:mx-10 flex flex-col gap-[clamp(20px,5.2vw,100px)] z-10 relative"
      >
        <div className="flex justify-center items-center gap-[20px] md:gap-[clamp(16px,2.8vw,53px)]">
          <div className="bg-secondary w-[20px] md:w-[33px] min-h-[20px] md:h-[33px] rounded-full" />
          <h2 className="text-[clamp(32px,5.0vw,96px)] font-extrabold leading-none tracking-[-0.01em] text-secondary uppercase">
            Liên Hệ
          </h2>
          <div className="bg-secondary w-[20px] md:w-[33px] min-h-[20px] md:h-[33px] rounded-full" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1220fr_582fr] gap-[clamp(16px,2.6vw,50px)] xl:gap-[clamp(20px,5.2vw,100px)]">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-[clamp(16px,2.1vw,40px)] md:gap-[clamp(16px,3.1vw,60px)]"
          >
            <p className="text-[clamp(32px,3.54vw,68px)] font-extrabold leading-[1.1]">
              Có câu hỏi hoặc muốn kết nối? Hãy liên hệ với tôi!
            </p>
            <p className="text-[clamp(18px,1.93vw,37px)] font-light leading-[1.4]">
              Tôi luôn sẵn sàng lắng nghe và trao đổi. Đừng ngần ngại gửi tin
              nhắn cho tôi nhé.
            </p>

            <form
              className="flex flex-col gap-[23px] w-full"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="flex flex-col md:flex-row gap-[23px] w-full">
                <input
                  type="email"
                  placeholder="Email"
                  className="flex-1 p-2.5 border-b-[2px] border-secondary bg-transparent text-[#B34A6B] text-[clamp(16px,1.56vw,30px)] font-light outline-none placeholder:text-[#B34A6B]/50 focus:border-[#B34A6B] transition-colors"
                />

                <input
                  type="text"
                  placeholder="Tên của bạn"
                  className="flex-1 p-2.5 border-b-[2px] border-secondary bg-transparent text-[#B34A6B] text-[clamp(16px,1.56vw,30px)] font-light outline-none placeholder:text-[#B34A6B]/50 focus:border-[#B34A6B] transition-colors"
                />
              </div>
              <textarea
                placeholder="Lời nhắn"
                className="w-full h-[150px] md:h-[263px] p-2.5 border-b-[2px] border-secondary bg-transparent text-[#B34A6B] text-[clamp(16px,1.56vw,30px)] font-light outline-none resize-none placeholder:text-[#B34A6B]/50 focus:border-[#B34A6B] transition-colors"
              />

              <button
                type="submit"
                className="flex flex-row items-center gap-[11px] p-4 md:p-5 bg-secondary rounded-[58px] w-fit hover:scale-105 transition-transform mt-4"
              >
                <img
                  src={assetPath("./formkit-submit@2x.png")}
                  className="w-5 h-4"
                  alt="Gửi"
                />
                <span className="text-[16px] md:text-[20px] font-semibold text-accent">
                  Gửi tin nhắn
                </span>
              </button>
            </form>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between gap-[clamp(16px,3.1vw,60px)] md:gap-[clamp(20px,5.2vw,100px)]"
          >
            <div className="flex flex-col gap-[21px]">
              <p className="text-[clamp(22px,2.08vw,40px)] font-extrabold">
                Thông tin liên hệ
              </p>
              <a
                href="mailto:nanhtuyet546@gmail.com"
                className="text-[clamp(16px,1.8vw,32px)] font-normal hover:text-secondary transition-colors break-all"
              >
                nanhtuyet546@gmail.com
              </a>
              <p className="text-[clamp(14px,1.5vw,24px)] font-normal text-[#B34A6B]/80">
                0918348238
              </p>
            </div>

            <div className="flex flex-col gap-[21px]">
              <p className="text-[clamp(22px,2.08vw,40px)] font-extrabold">
                Mạng xã hội
              </p>
              <div className="flex flex-col gap-4">
                {[
                  {
                    name: "Facebook",
                    icon: assetPath("./ant-design-facebook-filled.svg"),
                  },
                  {
                    name: "Instagram",
                    icon: assetPath("./ri-instagram-fill.svg"),
                  },
                  {
                    name: "Tiktok",
                    icon: assetPath("./ic-baseline-tiktok.svg"),
                  },
                  { name: "Youtube", icon: assetPath("./mdi-youtube.svg") },
                ].map((social, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex flex-row items-center gap-[15px] group w-fit"
                  >
                    <div className="w-[42px] min-h-[42px] relative flex items-center justify-center">
                      <img
                        src={social.icon}
                        className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform"
                        alt={social.name}
                      />
                    </div>
                    <p className="text-[clamp(19px,1.82vw,35px)] font-normal group-hover:text-secondary transition-colors">
                      {social.name}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-[21px]">
              <p className="text-[clamp(22px,2.08vw,40px)] font-extrabold">
                Địa điểm
              </p>
              <p className="text-[clamp(18px,1.8vw,32px)] font-normal leading-[1.4]">
                Hà Nội, Việt Nam
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-[clamp(38px,7.8vw,150px)] mx-4 md:mx-12 mb-12 flex flex-col lg:flex-row justify-between items-center gap-10 z-10 relative border-t border-[#B34A6B]/20 pt-10">
        <div className="flex flex-row items-center gap-[clamp(16px,2.1vw,40px)] md:gap-[clamp(19px,4.9vw,95px)]">
          <p className="text-[clamp(20px,2.34vw,45px)] font-extralight">©</p>
          <p className="text-[clamp(20px,2.34vw,45px)] font-light">2026</p>
          <p className="text-[clamp(20px,2.34vw,45px)] font-extrabold">
            Ánh Tuyết
          </p>
        </div>
        <p className="text-[clamp(16px,2.34vw,45px)] font-normal text-center">
          Nhập môn Công nghệ số & TTNT{" "}
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex flex-row items-center gap-2.5 hover:text-secondary transition-colors group"
        >
          <p className="text-[clamp(18px,2.34vw,45px)] font-extrabold">
            LÊN ĐẦU TRANG
          </p>
        </button>
      </footer>
    </main>
  );
}
