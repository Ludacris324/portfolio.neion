document.addEventListener("DOMContentLoaded", function () {
  // 1. تحريك القوس اللي فيه صورتك (بتاعة الجاكيت الجينز)
  gsap.from(".visual-arch", {
    duration: 1.5,
    scale: 0.8, // يبدأ صغير ويكبر
    opacity: 0,
    ease: "power4.out",
  });

  // 2. العنوان اللي اشتغل معاك خلاص
  gsap.from("h1", {
    duration: 1.2,
    delay: 0.3,
    y: 30, // يطلع من تحت لفوق
    opacity: 0,
    ease: "back.out(1.7)",
  });

  // 3. النص الفرعي (نحن نصمم هويات رقمية...)
  gsap.from("p", {
    duration: 1,
    delay: 0.6,
    opacity: 0,
    x: -20, // يجي من الشمال لليمين
    ease: "power2.out",
  });

  // 4. الزرار الأخضر والنجوم
  gsap.from(".cta-button, .rating", {
    duration: 0.8,
    delay: 0.9,
    opacity: 0,
    y: 20,
    stagger: 0.2, // يظهروا ورا بعض
  });
});
// أنميشن السهم طالع نازل للأبد
gsap.to(".arrow span", {
  y: 10,
  opacity: 0,
  duration: 1.5,
  repeat: -1, // يفضل يعيد لنفسه
  stagger: 0.3, // يخلي الأسهم تتحرك ورا بعض
  ease: "power1.inOut",
});

// لما يضغط على السهم ينزله لسكشن المشاريع
document.querySelector(".scroll-down").addEventListener("click", () => {
  gsap.to(window, {
    duration: 1,
    scrollTo: ".projects-section",
    ease: "power2.inOut",
  });
});
