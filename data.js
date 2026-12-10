// لإضافة ستايل جديد: انسخ كتلة وحدة من الكتل تحت وعدّل عليها. status: accepted | testing | backup | rejected
window.IMGFILES = ["img-toonflow.js", "img-motionkit-local.js", "img-motionkit-reel.js", "img-materialquest.js"];
window.STYLES = [
  {
    id: "materialquest",
    name: "Material Quest",
    status: "testing",
    note: "قيد التجربة، مو معتمد",
    desc: "ستايل لعبة قديمة برسوم بكسل، ومراحل بتتقدّم مع الشرح، والراوي بصندوق حوار.",
    tags: ["بكسل", "لعبة", "غامق", "قيد التجربة"],
    images: ["materialquest"],
    videos: [],
    links: []
  },
  {
    id: "motionkit",
    name: "MotionKit",
    status: "testing",
    note: "مرشح المستوى الجديد",
    desc: "ستايل غامق سينمائي: تايبوغرافي متحرك بمستوى استوديوهات، دعم عربي أصيل، ومفتوح المصدر. بيشتغل مباشرة على جهازنا، بدون شخصية راوي (نصوص ورسوم).",
    tags: ["غامق", "تايبوغرافي", "عربي", "مفتوح المصدر", "قيد التجربة"],
    images: ["motionkit-local", "motionkit-reel"],
    videos: [],
    links: [{ t: "المشروع على GitHub", u: "https://github.com/immousavi/motionkit" }]
  },
  {
    id: "toonflow",
    name: "Toonflow",
    status: "testing",
    note: "قيد التجربة، مو معتمد، السامبل قيد البناء بألوان غامقة",
    desc: "محرك أنيميشن كوميك ثنائي الأبعاد مفتوح المصدر (ToonFlow v1.0.0). شخصيات ستيك فيجر ملوّنة (أليكس ومايا)، لوحات معلومات وأرقام على الشاشة، وترجمة نصية سفلية. ملاحظة المالك على الإطارات الأولى: الخلفية فاتحة زيادة، فالسامبل الجاي بألوان غامقة.",
    tags: ["2D", "كوميك", "مفتوح المصدر", "قيد التجربة"],
    images: ["toonflow"],
    videos: [],
    links: [{ t: "المشروع على GitHub", u: "https://github.com/ZALPRO/toonflow" }]
  },
  {
    id: "kaomei",
    name: "Kaomei: stickman-video-director",
    status: "backup",
    note: "خيار احتياطي",
    desc: "أداة إخراج فيديو بشخصيات ستيك مان. محفوظة كخيار احتياطي لو احتجنا بديل عن Toonflow.",
    tags: ["ستيك مان", "احتياطي"],
    images: [],
    videos: [],
    links: [{ t: "المشروع على GitHub", u: "https://github.com/kaomei/stickman-video-director" }]
  },
  {
    id: "whiteboard",
    name: "ستايل السبورة البيضاء القديم",
    status: "rejected",
    note: "رفضه المالك: «بيض»",
    desc: "ستايل الشرح على خلفية بيضاء اللي استخدمناه قبل. انرفض لأنه أبيض زيادة والفكرة مستهلكة.",
    tags: ["سبورة", "مرفوض"],
    images: [],
    videos: [],
    links: []
  }
];
