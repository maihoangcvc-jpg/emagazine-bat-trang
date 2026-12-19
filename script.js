document.addEventListener("DOMContentLoaded", () => {
  // 1. Tạo thanh tiến độ đọc ở mép trên
  const progressBar = document.createElement("div");
  progressBar.className = "progress-bar";
  document.body.appendChild(progressBar);

  // 2. Lấy tất cả 7 trang (thẻ <section>) và tạo 7 chấm điều hướng
  const sections = document.querySelectorAll("section");
  const dotsNav = document.createElement("div");
  dotsNav.className = "page-dots";

  const dots = [];
  sections.forEach((section, index) => {
    const dot = document.createElement("button");
    dot.className = "page-dot";
    dot.title = `Trang ${index + 1}`;
    dot.addEventListener("click", () => {
      section.scrollIntoView({ behavior: "smooth" });
    });
    dotsNav.appendChild(dot);
    dots.push(dot);
  });
  document.body.appendChild(dotsNav);

  // 3. Gắn hiệu ứng hiện dần cho chữ & ảnh trên cả 7 trang
  const revealSelectors = [
    ".cover-content",
    ".page-2-text",
    ".page-2-media",
    ".page-3-title",
    ".page-3-gallery img",
    ".page-3-caption",
    ".page-3-desc",
    ".page-4-quote-box",
    ".page-4-media",
    ".page-4-desc",
    ".page-5-header",
    ".page-5-text",
    ".page-5-media",
    ".page-6-title",
    ".page-6-media",
    ".page-6-text",
    ".page-7-title",
    ".page-7-content",
    ".page-7-credits",
  ];

  const revealElements = document.querySelectorAll(revealSelectors.join(", "));
  revealElements.forEach((el) => {
    el.classList.add("reveal");
  });

  // Cho 4 ảnh trang 3 hiện lần lượt nối tiếp nhau
  document.querySelectorAll(".page-3-gallery img").forEach((img, i) => {
    img.style.transitionDelay = `${i * 0.12}s`;
  });

  // Kích hoạt hiện dần khi cuộn tới từng phần tử
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Cập nhật thanh tiến độ & chấm tròn đang active khi cuộn
  const updateProgressAndDots = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;

    let activeIndex = 0;
    sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.45) {
        activeIndex = index;
      }
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === activeIndex);
    });
  };

  window.addEventListener("scroll", updateProgressAndDots);
  updateProgressAndDots();
});
document.addEventListener("DOMContentLoaded", () => {
  // 1. Tạo thanh tiến độ đọc ở mép trên
  const progressBar = document.createElement("div");
  progressBar.className = "progress-bar";
  document.body.appendChild(progressBar);

  // 2. Tạo 7 chấm điều hướng bên mép phải
  const sections = document.querySelectorAll("section");
  const dotsNav = document.createElement("div");
  dotsNav.className = "page-dots";

  const dots = [];
  sections.forEach((section, index) => {
    const dot = document.createElement("button");
    dot.className = "page-dot";
    dot.title = `Trang ${index + 1}`;
    dot.addEventListener("click", () => {
      section.scrollIntoView({ behavior: "smooth" });
    });
    dotsNav.appendChild(dot);
    dots.push(dot);
  });
  document.body.appendChild(dotsNav);

  // 3. Tạo nút tròn Lên đầu trang
  const backToTopBtn = document.createElement("button");
  backToTopBtn.className = "back-to-top";
  backToTopBtn.title = "Lên đầu trang";
  backToTopBtn.innerHTML = "↑";
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.body.appendChild(backToTopBtn);

  // 4. Gắn hiệu ứng hiện từ dưới lên
  const fadeUpSelectors = [
    ".page-3-title",
    ".page-3-gallery img",
    ".page-3-caption",
    ".page-3-desc",
    ".page-4-desc",
    ".page-5-header",
    ".page-6-title",
    ".page-7-title",
    ".page-7-media",
    ".page-7-credits",
  ];

  // Gắn hiệu ứng trượt nhẹ từ trái vào
  const slideLeftSelectors = [
    ".cover-content",
    ".page-2-text",
    ".page-4-quote-box",
    ".page-5-text",
    ".page-6-media",
    ".page-7-content .page-7-side:first-child",
  ];

  // Gắn hiệu ứng trượt nhẹ từ phải vào
  const slideRightSelectors = [
    ".page-2-media",
    ".page-4-media",
    ".page-5-media",
    ".page-6-text",
    ".page-7-content .page-7-side:last-child",
  ];

  const allAnimated = [];

  document.querySelectorAll(fadeUpSelectors.join(", ")).forEach((el) => {
    el.classList.add("reveal");
    allAnimated.push(el);
  });
  document.querySelectorAll(slideLeftSelectors.join(", ")).forEach((el) => {
    el.classList.add("reveal-left");
    allAnimated.push(el);
  });
  document.querySelectorAll(slideRightSelectors.join(", ")).forEach((el) => {
    el.classList.add("reveal-right");
    allAnimated.push(el);
  });

  // Cho 4 ảnh trang 3 xuất hiện nối tiếp nhau
  document.querySelectorAll(".page-3-gallery img").forEach((img, i) => {
    img.style.transitionDelay = `${i * 0.14}s`;
  });

  // Cho đoạn chữ sau ảnh hiện trễ hơn một nhịp cho mượt
  document
    .querySelectorAll(".page-3-caption, .page-3-desc, .page-4-desc, .page-7-credits")
    .forEach((el) => {
      el.style.transitionDelay = "0.2s";
    });

  // Cứ cuộn tới là hiện mượt, cuộn đi là ẩn lại để lần sau lướt lại vẫn có hiệu ứng
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        } else {
          entry.target.classList.remove("active");
        }
      });
    },
    { threshold: 0.15 }
  );

  allAnimated.forEach((el) => revealObserver.observe(el));

  // Cập nhật thanh tiến độ, chấm tròn & nút Lên đầu trang
  const updateUI = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;

    // Hiện nút Lên đầu trang khi đã cuộn qua khỏi trang bìa
    if (scrollTop > 400) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }

    let activeIndex = 0;
    sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.45) {
        activeIndex = index;
      }
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === activeIndex);
    });
  };

  window.addEventListener("scroll", updateUI);
  updateUI();
});