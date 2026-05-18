// ============================================================
//  BẾP VIỆT – app.js
//  Tất cả logic JavaScript: dữ liệu, DOM, tìm kiếm, yêu thích
// ============================================================

// -----------------------------------------------------------
// 1. DỮ LIỆU CÔNG THỨC (nguồn dữ liệu tĩnh)
// -----------------------------------------------------------
const RECIPES = [
  {
    id: 1,
    emoji: "",
    name: "Phở Bò Hà Nội",
    category: "Cơm",
    difficulty: "Khó",
    time: "3 tiếng",
    servings: 4,
    calories: 450,
    region: "Miền Bắc",
    desc: "Món phở bò truyền thống Hà Nội với nước dùng trong vắt, thơm ngậy từ xương bò và các loại gia vị đặc trưng.",
    ingredients: [
      "1 kg xương ống bò",
      "500g thịt bò tươi",
      "Bánh phở tươi 400g",
      "Hành tây 2 củ",
      "Gừng 1 nhánh",
      "Hoa hồi 5 cánh",
      "Quế 1 thanh",
      "Đinh hương 5 cái",
      "Nước mắm, muối, đường",
      "Hành lá, mùi tàu, giá đỗ",
    ],
    steps: [
      "Chần xương bò qua nước sôi, rửa sạch rồi hầm với 3 lít nước.",
      "Nướng hành tây và gừng trên bếp đến khi thơm, cho vào nồi.",
      "Bỏ túi gia vị (hoa hồi, quế, đinh hương) vào nồi, hầm 2-3 tiếng.",
      "Lọc lấy nước dùng, nêm nước mắm, muối, đường cho vừa khẩu vị.",
      "Thái thịt bò mỏng, trần bánh phở vào tô nóng, chan nước dùng sôi.",
      "Thêm hành lá, mùi tàu, giá đỗ, ớt tươi rồi thưởng thức.",
    ],
    tip: "Bí quyết nước phở trong là phải vớt bọt liên tục trong 30 phút đầu hầm xương và không đun lửa quá to.",
  },
  {
    id: 2,
    emoji: "",
    name: "Bún Bò Huế",
    category: "Cơm",
    difficulty: "Khó",
    time: "2.5 tiếng",
    servings: 4,
    calories: 520,
    region: "Miền Trung",
    desc: "Đặc sản xứ Huế với nước dùng đỏ sậm, cay nồng từ mắm ruốc và sả, ăn kèm giò heo và chả bò.",
    ingredients: [
      "1 kg bún tươi",
      "500g giò heo",
      "300g thịt bò",
      "Mắm ruốc Huế 3 muỗng",
      "Sả 5 cây",
      "Ớt bột, ớt tươi",
      "Hành tím, tỏi",
      "Chả bò, huyết",
      "Hành lá, ngò gai",
      "Chanh, mắm",
    ],
    steps: [
      "Hầm xương bò với 3 lít nước, cho sả đập dập vào.",
      "Phi thơm hành tỏi, ớt bột, xào mắm ruốc pha loãng.",
      "Cho hỗn hợp gia vị vào nồi nước dùng, đun 30 phút.",
      "Luộc giò heo riêng, thái khúc vừa ăn.",
      "Chan nước dùng sôi lên bún, xếp giò heo, chả bò, huyết.",
    ],
    tip: "Mắm ruốc là linh hồn của bún bò Huế – hãy dùng mắm ruốc Huế chính hiệu để đúng hương vị.",
  },
  {
    id: 3,
    emoji: "",
    name: "Canh Chua Cá Lóc",
    category: "Canh",
    difficulty: "Dễ",
    time: "30 phút",
    servings: 3,
    calories: 220,
    region: "Miền Nam",
    desc: "Canh chua dân dã miền Tây Nam Bộ với vị chua từ me, ngọt tự nhiên từ cà chua và thơm, không thể thiếu trong bữa cơm gia đình.",
    ingredients: [
      "1 con cá lóc 800g",
      "Me chua 100g",
      "Cà chua 3 quả",
      "Thơm (dứa) ½ trái",
      "Giá đỗ, bạc hà",
      "Cần tàu, ngò om",
      "Tỏi, ớt, hành phi",
      "Nước mắm, đường, muối",
    ],
    steps: [
      "Cá lóc làm sạch, cắt khúc, ướp nước mắm và tiêu 15 phút.",
      "Nấu me với nước sôi, lọc lấy nước chua.",
      "Cho nước me vào nồi, thêm cà chua, thơm, đun sôi.",
      "Bỏ cá vào nấu chín, nêm nước mắm, đường cho vừa.",
      "Cuối cùng thêm giá, bạc hà, ngò om. Rắc hành phi lên mặt.",
    ],
    tip: "Không nên đun quá lâu sau khi cho rau vào để giữ màu xanh đẹp và rau không bị nát.",
  },
  {
    id: 4,
    emoji: "",
    name: "Bò Lúc Lắc",
    category: "Xào",
    difficulty: "Dễ",
    time: "20 phút",
    servings: 2,
    calories: 380,
    region: "Miền Nam",
    desc: "Thịt bò phi lê mềm ngon xào với rau củ, ăn kèm cơm trắng hoặc bánh mì, là món ăn được yêu thích khắp cả nước.",
    ingredients: [
      "400g thịt bò phi lê",
      "Ớt chuông đỏ và xanh",
      "Hành tây 1 củ",
      "Tỏi, hành khô",
      "Nước tương, dầu hào",
      "Tiêu đen, muối, đường",
      "Dầu ăn, bơ",
      "Rau xà lách, cà chua",
    ],
    steps: [
      "Cắt thịt bò thành khối vuông 2cm, ướp nước tương, tiêu, tỏi bằm, dầu hào 15 phút.",
      "Làm nóng chảo với dầu ăn ở lửa to, cho bơ vào.",
      "Cho thịt bò vào xào lửa to, lắc đều liên tục đến khi chín vừa.",
      "Vớt thịt ra, cho hành tây và ớt chuông vào xào nhanh.",
      "Trộn lại với thịt, nêm vừa, dọn lên đĩa rau xà lách.",
    ],
    tip: "Chảo phải thật nóng trước khi cho thịt vào để thịt không bị ra nước. Xào lửa to và nhanh tay!",
  },
  {
    id: 5,
    emoji: "",
    name: "Cơm Tấm Sườn Bì",
    category: "Cơm",
    difficulty: "Trung bình",
    time: "1 tiếng",
    servings: 4,
    calories: 600,
    region: "Miền Nam",
    desc: "Cơm tấm đặc sản Sài Gòn với sườn nướng thơm lừng, bì heo giòn sần sật, chả trứng và nước mắm chua ngọt.",
    ingredients: [
      "Gạo tấm 400g",
      "Sườn non 600g",
      "Bì heo 200g",
      "Trứng 2 quả",
      "Thịt heo xay 200g",
      "Sả, tỏi, hành tím",
      "Nước mắm, đường, chanh",
      "Ớt, cà rốt, đu đủ",
    ],
    steps: [
      "Ướp sườn với sả, tỏi, mật ong, nước mắm 2 tiếng.",
      "Nướng sườn ở 180°C trong 25 phút, lật đều.",
      "Luộc bì heo, thái chỉ, trộn thính gạo rang.",
      "Hấp chả trứng (thịt xay + trứng) chín.",
      "Nấu cơm tấm, pha nước mắm chua ngọt.",
      "Bày cơm ra đĩa kèm các phần.",
    ],
    tip: "Gạo tấm cần vo nhẹ nhàng, đừng vo quá kỹ sẽ làm gãy hạt gạo, cơm sẽ không ngon.",
  },
  {
    id: 6,
    emoji: "",
    name: "Gỏi Cuốn Tôm Thịt",
    category: "Luộc",
    difficulty: "Dễ",
    time: "25 phút",
    servings: 4,
    calories: 180,
    region: "Miền Nam",
    desc: "Gỏi cuốn tươi mát, thanh đạm với bánh tráng mềm cuốn tôm, thịt, rau thơm và bún, chấm nước tương đậu phộng.",
    ingredients: [
      "Bánh tráng 20 tờ",
      "Tôm tươi 300g",
      "Thịt ba chỉ 200g",
      "Bún tươi 200g",
      "Xà lách, húng quế, rau thơm",
      "Cà rốt, dưa chuột",
      "Đậu phộng rang",
      "Nước tương, tương hoisin",
    ],
    steps: [
      "Luộc tôm, bóc vỏ, cắt đôi theo chiều dọc.",
      "Luộc thịt ba chỉ chín, thái mỏng.",
      "Rau sơ chế sạch, bún chần qua nước sôi.",
      "Nhúng bánh tráng qua nước, đặt lên thớt.",
      "Xếp rau, bún, thịt, tôm lên bánh rồi cuốn chặt.",
      "Pha nước tương hoisin với đậu phộng để chấm.",
    ],
    tip: "Nhúng bánh tráng khoảng 5 giây là đủ – nếu nhúng quá lâu bánh sẽ nát và khó cuốn.",
  },
  {
    id: 7,
    emoji: "",
    name: "Thịt Kho Trứng",
    category: "Xào",
    difficulty: "Dễ",
    time: "45 phút",
    servings: 4,
    calories: 520,
    region: "Miền Nam",
    desc: "Món thịt kho tàu truyền thống Nam Bộ với nước dừa ngọt, thịt mềm tan chảy và trứng vàng ươm, ăn cùng cơm trắng.",
    ingredients: [
      "Thịt ba chỉ 700g",
      "Trứng vịt 6 quả",
      "Nước dừa tươi 500ml",
      "Đường, nước mắm",
      "Tỏi, hành, tiêu",
      "Caramel (đường thắng)",
    ],
    steps: [
      "Thắng đường caramel vàng, cho thịt vào đảo đều.",
      "Ướp thịt với nước mắm, tỏi, tiêu 20 phút.",
      "Luộc trứng chín, bóc vỏ để nguyên.",
      "Đổ nước dừa vào nồi thịt, đun sôi rồi hạ lửa.",
      "Cho trứng vào, kho liu riu 30-40 phút.",
      "Nêm lại vừa miệng, tắt bếp.",
    ],
    tip: "Kho với nước dừa tươi thay vì nước lọc sẽ giúp thịt mềm hơn, nước kho ngọt thanh và thơm hơn rất nhiều.",
  },
  {
    id: 8,
    emoji: "",
    name: "Gà Nướng Mật Ong",
    category: "Nướng",
    difficulty: "Trung bình",
    time: "1.5 tiếng",
    servings: 4,
    calories: 480,
    region: "Khắp nơi",
    desc: "Gà ta nướng vàng giòn với lớp mật ong bóng láng, thịt mềm thơm gia vị, là món tiệc tùng và cuối tuần yêu thích.",
    ingredients: [
      "Gà ta 1 con (~1.2kg)",
      "Mật ong 3 muỗng",
      "Nước tương 2 muỗng",
      "Tỏi bằm, gừng bằm",
      "Sả bằm 2 cây",
      "Dầu hào, ngũ vị hương",
      "Tiêu, muối, dầu ăn",
    ],
    steps: [
      "Gà làm sạch, khứa vài đường ở thân để thấm gia vị.",
      "Trộn hỗn hợp ướp: mật ong, nước tương, tỏi, gừng, sả, dầu hào.",
      "Ướp gà trong hỗn hợp ít nhất 2 tiếng (qua đêm càng tốt).",
      "Làm nóng lò 200°C, nướng gà 40-45 phút.",
      "Phết thêm mật ong và nướng thêm 10 phút cho vàng bóng.",
    ],
    tip: "Cứ 15 phút nên phết thêm một lớp nước ướp lên gà để thịt không bị khô và màu đẹp hơn.",
  },
  {
    id: 9,
    emoji: "",
    name: "Chè Ba Màu",
    category: "Tráng miệng",
    difficulty: "Trung bình",
    time: "1 tiếng",
    servings: 6,
    calories: 280,
    region: "Miền Nam",
    desc: "Chè ba màu đặc trưng của miền Nam với đậu xanh vàng, đậu đỏ, thạch lá dứa, ăn kèm nước cốt dừa béo ngậy.",
    ingredients: [
      "Đậu xanh 200g",
      "Đậu đỏ 200g",
      "Bột năng 100g",
      "Lá dứa 5 lá",
      "Nước cốt dừa 400ml",
      "Đường, muối, đá bào",
    ],
    steps: [
      "Nấu đậu đỏ với đường đến khi chín mềm.",
      "Đậu xanh ngâm, hấp chín, tán nhuyễn.",
      "Pha bột năng với nước lá dứa, nấu thạch xanh.",
      "Nước cốt dừa nấu với muối và đường nhỏ.",
      "Xếp lần lượt: đậu đỏ → thạch lá dứa → đậu xanh vào ly.",
      "Chan nước cốt dừa, thêm đá bào.",
    ],
    tip: "Đun nước cốt dừa ở lửa nhỏ, không đun sôi kẻo dừa bị tách dầu và mất vị béo ngon.",
  },
  {
    id: 10,
    emoji: "",
    name: "Rau Muống Xào Tỏi",
    category: "Xào",
    difficulty: "Dễ",
    time: "10 phút",
    servings: 2,
    calories: 120,
    region: "Khắp nơi",
    desc: "Món rau xào đơn giản, nhanh chóng mà đậm đà hương vị, là món không thể thiếu trong bữa cơm ngày thường.",
    ingredients: [
      "Rau muống 500g",
      "Tỏi 5 tép",
      "Dầu ăn 2 muỗng",
      "Nước mắm, muối",
      "Ớt tươi (tùy thích)",
    ],
    steps: [
      "Rau muống nhặt lấy phần ngọn non, rửa sạch, để ráo.",
      "Đập dập và băm nhuyễn tỏi.",
      "Bắc chảo lên bếp, đun dầu thật nóng.",
      "Cho tỏi vào phi vàng thơm, rồi cho rau vào xào nhanh tay.",
      "Nêm nước mắm vừa ăn, xào thêm 1 phút rồi dọn ra đĩa.",
    ],
    tip: "Xào lửa thật to và nhanh tay là bí quyết để rau vẫn xanh, giòn ngon. Tránh đậy nắp khi xào.",
  },
  {
    id: 11,
    emoji: "",
    name: "Lẩu Thái Hải Sản",
    category: "Canh",
    difficulty: "Trung bình",
    time: "45 phút",
    servings: 4,
    calories: 340,
    region: "Khắp nơi",
    desc: "Lẩu Thái chua cay đặc trưng với hải sản tươi ngon, nấm thơm và nước dùng đậm đà, thích hợp cho bữa tiệc gia đình.",
    ingredients: [
      "Tôm, mực, nghêu 1kg tổng",
      "Nấm kim châm, nấm rơm",
      "Cà chua, sả, riềng",
      "Lá chanh, ớt tươi",
      "Gói gia vị lẩu Thái",
      "Rau ăn lẩu các loại",
      "Bún hoặc mì",
    ],
    steps: [
      "Phi thơm sả, riềng, ớt với dầu ăn.",
      "Đổ nước vào đun sôi, cho gói gia vị vào.",
      "Cho cà chua và lá chanh vào nấu 10 phút.",
      "Nêm thêm nước mắm, đường, nước cốt chanh cho vừa.",
      "Bày hải sản, nấm, rau ra đĩa để nhúng lẩu.",
    ],
    tip: "Lẩu Thái ngon nhất khi ăn ngay khi nồi đang sôi. Nhúng hải sản vừa chín tới là ăn ngay để giữ độ ngọt.",
  },
  {
    id: 12,
    emoji: "",
    name: "Bánh Xèo Miền Nam",
    category: "Xào",
    difficulty: "Trung bình",
    time: "40 phút",
    servings: 4,
    calories: 360,
    region: "Miền Nam",
    desc: "Bánh xèo vàng giòn với nhân tôm thịt, giá đỗ, ăn cuốn với rau sống và chấm nước mắm pha đặc trưng.",
    ingredients: [
      "Bột gạo 300g",
      "Nước cốt dừa 200ml",
      "Bột nghệ 1 muỗng",
      "Tôm 200g, thịt ba chỉ 200g",
      "Giá đỗ 200g, hành lá",
      "Nước mắm, đường, chanh, ớt",
      "Rau sống các loại",
      "Bánh tráng mỏng",
    ],
    steps: [
      "Pha bột: bột gạo + nước cốt dừa + bột nghệ + nước + muối.",
      "Để bột nghỉ 30 phút cho mịn.",
      "Xào riêng thịt và tôm với gia vị.",
      "Làm nóng chảo, cho dầu, đổ một vá bột mỏng.",
      "Xếp nhân lên một nửa bánh, gập lại, đậy nắp 2 phút.",
      "Pha nước chấm chua ngọt, dọn kèm rau.",
    ],
    tip: "Chảo phải thật nóng trước khi đổ bột, và lớp bột cần đổ thật mỏng để bánh giòn lâu.",
  },
];

// -----------------------------------------------------------
// 2. TRẠNG THÁI ỨNG DỤNG
// -----------------------------------------------------------
let filteredRecipes = [...RECIPES];
let sortAscending = true;
let currentSection = "home";

// -----------------------------------------------------------
// 3. LOCAL STORAGE – YÊU THÍCH
// -----------------------------------------------------------

/** Lấy danh sách id yêu thích từ localStorage */
function getFavorites() {
  const raw = localStorage.getItem("bepviet_favorites");
  return raw ? JSON.parse(raw) : [];
}

/** Lưu danh sách yêu thích vào localStorage */
function saveFavorites(favs) {
  localStorage.setItem("bepviet_favorites", JSON.stringify(favs));
}

/** Kiểm tra một công thức có đang được yêu thích không */
function isFavorite(id) {
  return getFavorites().includes(id);
}

/** Thêm / bỏ yêu thích một công thức */
function toggleFavorite(id, event) {
  if (event) event.stopPropagation();
  let favs = getFavorites();
  if (favs.includes(id)) {
    favs = favs.filter((f) => f !== id);
    showToast("Đã xoá khỏi danh sách yêu thích");
  } else {
    favs.push(id);
    showToast("❤️ Đã thêm vào yêu thích!");
  }
  saveFavorites(favs);
  renderRecipes(filteredRecipes);
  if (currentSection === "favorites") renderFavorites();
  updateStats();
}

// -----------------------------------------------------------
// 4. RENDER CÔNG THỨC
// -----------------------------------------------------------

/** Tạo HTML cho một thẻ công thức */
const THUMB_IMAGES = {
  1: "image/noodle.jpg",
  2: "image/soup.jpg",
  3: "image/soup.jpg",
  4: "image/meatball.jpg",
  5: "image/rice_bowl.png",
  6: "image/salad.jpg",
  7: "image/meatball.jpg",
  8: "image/cooking.jpg",
  9: "image/cooking.jpg",
  10: "image/salad.jpg",
  11: "image/soup.jpg",
  12: "image/rice_bowl.png",
};

function createRecipeCard(recipe) {
  const fav = isFavorite(recipe.id);
  const diffStars = { Dễ: "⭐", "Trung bình": "⭐⭐", Khó: "⭐⭐⭐" };

  const card = document.createElement("div");
  card.className = "recipe-card";
  card.setAttribute("data-id", recipe.id);
  card.onclick = () => openRecipeModal(recipe.id);

  // Màu nền thẻ theo danh mục
  const bgColors = {
    Canh: "linear-gradient(135deg,#e8f5e9,#c8e6c9)",
    Xào: "linear-gradient(135deg,#fff3e0,#ffe0b2)",
    Luộc: "linear-gradient(135deg,#e3f2fd,#bbdefb)",
    Nướng: "linear-gradient(135deg,#fce4ec,#f8bbd9)",
    "Tráng miệng": "linear-gradient(135deg,#f3e5f5,#e1bee7)",
    Cơm: "linear-gradient(135deg,#fffde7,#fff9c4)",
  };
  const bg =
    bgColors[recipe.category] || "linear-gradient(135deg,#f5f5f5,#eeeeee)";
  const thumbImage = THUMB_IMAGES[recipe.id];
  const thumbStyle = thumbImage
    ? `background-image: linear-gradient(180deg, rgba(0,0,0,0.08), rgba(0,0,0,0.18)), url('${thumbImage}'); background-size: cover; background-position: center;`
    : `background:${bg}`;

  card.innerHTML = `
    <div class="card-thumb" style="${thumbStyle}">
      ${recipe.emoji}
      <span class="card-badge">${recipe.region}</span>
      <button class="card-fav" onclick="toggleFavorite(${recipe.id}, event)" title="${fav ? "Bỏ yêu thích" : "Thêm yêu thích"}">
        ${fav ? "❤️" : "🤍"}
      </button>
    </div>
    <div class="card-body">
      <div class="card-category">${recipe.category}</div>
      <h3 class="card-title">${recipe.name}</h3>
      <p class="card-desc">${recipe.desc}</p>
      <div class="card-meta">
        <span>⏱️ ${recipe.time}</span>
        <span>${diffStars[recipe.difficulty]} ${recipe.difficulty}</span>
        <span>🍽️ ${recipe.servings} người</span>
      </div>
    </div>`;
  return card;
}

/** Render danh sách công thức vào lưới */
function renderRecipes(list) {
  const grid = document.getElementById("recipeGrid");
  const empty = document.getElementById("emptyState");
  const info = document.getElementById("resultInfo");

  grid.innerHTML = "";

  if (list.length === 0) {
    empty.style.display = "block";
    info.textContent = "";
  } else {
    empty.style.display = "none";
    info.textContent = `Hiển thị ${list.length} / ${RECIPES.length} công thức`;
    list.forEach((r, i) => {
      const card = createRecipeCard(r);
      card.style.animationDelay = `${i * 0.06}s`;
      grid.appendChild(card);
    });
  }
}

/** Render danh sách yêu thích */
function renderFavorites() {
  const favIds = getFavorites();
  const favRecipes = RECIPES.filter((r) => favIds.includes(r.id));
  const grid = document.getElementById("favGrid");
  const empty = document.getElementById("favEmpty");

  grid.innerHTML = "";
  if (favRecipes.length === 0) {
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
    favRecipes.forEach((r, i) => {
      const card = createRecipeCard(r);
      card.style.animationDelay = `${i * 0.06}s`;
      grid.appendChild(card);
    });
  }
}

// -----------------------------------------------------------
// 5. TÌM KIẾM & LỌC
// -----------------------------------------------------------

/** Tìm kiếm theo tên món ăn */
function searchRecipes() {
  const keyword = document
    .getElementById("searchInput")
    .value.trim()
    .toLowerCase();
  const clearBtn = document.getElementById("clearBtn");
  clearBtn.style.display = keyword ? "block" : "none";
  applyFilters();
}

/** Lọc theo danh mục và độ khó */
function filterByCategory() {
  applyFilters();
}

/** Áp dụng tất cả bộ lọc cùng lúc */
function applyFilters() {
  const keyword = document
    .getElementById("searchInput")
    .value.trim()
    .toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const difficulty = document.getElementById("difficultyFilter").value;

  filteredRecipes = RECIPES.filter((recipe) => {
    // Điều kiện tìm kiếm từ khoá
    const matchKeyword =
      keyword === "" || recipe.name.toLowerCase().includes(keyword);
    // Điều kiện lọc danh mục
    const matchCategory = category === "all" || recipe.category === category;
    // Điều kiện lọc độ khó
    const matchDifficulty =
      difficulty === "all" || recipe.difficulty === difficulty;

    // Kết hợp tất cả điều kiện bằng AND
    return matchKeyword && matchCategory && matchDifficulty;
  });

  renderRecipes(filteredRecipes);
}

/** Xoá bộ lọc và từ khoá tìm kiếm */
function clearSearch() {
  document.getElementById("searchInput").value = "";
  document.getElementById("categoryFilter").value = "all";
  document.getElementById("difficultyFilter").value = "all";
  document.getElementById("clearBtn").style.display = "none";
  filteredRecipes = [...RECIPES];
  renderRecipes(filteredRecipes);
}

/** Sắp xếp công thức theo tên A-Z / Z-A */
function sortRecipes() {
  sortAscending = !sortAscending;
  filteredRecipes.sort((a, b) => {
    if (sortAscending) return a.name.localeCompare(b.name, "vi");
    else return b.name.localeCompare(a.name, "vi");
  });
  renderRecipes(filteredRecipes);
  showToast(`Đã sắp xếp ${sortAscending ? "A → Z" : "Z → A"}`);
}

// -----------------------------------------------------------
// 6. MODAL CHI TIẾT CÔNG THỨC
// -----------------------------------------------------------

/** Mở modal hiển thị chi tiết công thức */
function openRecipeModal(id) {
  const recipe = RECIPES.find((r) => r.id === id);
  if (!recipe) return;

  const diffStars = { Dễ: "⭐", "Trung bình": "⭐⭐", Khó: "⭐⭐⭐" };
  const fav = isFavorite(id);

  // Tạo danh sách nguyên liệu
  let ingredientHTML = recipe.ingredients
    .map((ing) => `<li>${ing}</li>`)
    .join("");

  // Tạo danh sách các bước thực hiện bằng vòng lặp
  let stepsHTML = "";
  for (let i = 0; i < recipe.steps.length; i++) {
    stepsHTML += `
      <li class="step-item">
        <div class="step-num">${i + 1}</div>
        <div class="step-text">${recipe.steps[i]}</div>
      </li>`;
  }

  document.getElementById("modalBody").innerHTML = `
    <div class="modal-emoji">${recipe.emoji}</div>
    <div class="modal-category">${recipe.category} • ${recipe.region}</div>
    <h2 class="modal-title">${recipe.name}</h2>
    <p class="modal-desc">${recipe.desc}</p>
    <div class="modal-meta">
      <div class="meta-chip">⏱️ ${recipe.time}</div>
      <div class="meta-chip">${diffStars[recipe.difficulty]} ${recipe.difficulty}</div>
      <div class="meta-chip">🍽️ ${recipe.servings} người</div>
      <div class="meta-chip">🔥 ${recipe.calories} kcal</div>
      <div class="meta-chip" style="cursor:pointer" onclick="toggleFavorite(${id})">
        ${fav ? "❤️ Đã yêu thích" : "🤍 Thêm yêu thích"}
      </div>
    </div>
    <h3 class="modal-section-title">🧂 Nguyên liệu</h3>
    <ul class="ingredient-list">${ingredientHTML}</ul>
    <h3 class="modal-section-title">👨‍🍳 Cách thực hiện</h3>
    <ul class="step-list">${stepsHTML}</ul>
    <h3 class="modal-section-title">💡 Mẹo hay</h3>
    <div class="tip-box">💡 ${recipe.tip}</div>`;

  document.getElementById("modalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

/** Đóng modal */
function closeRecipeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

/** Đóng modal khi click vào vùng overlay */
function closeModal(event) {
  if (event.target === document.getElementById("modalOverlay")) {
    closeRecipeModal();
  }
}

// -----------------------------------------------------------
// 7. ĐIỀU HƯỚNG SECTIONS
// -----------------------------------------------------------

/** Chuyển section hiển thị */
function showSection(sectionId) {
  // Ẩn tất cả section
  const sections = ["home", "recipes", "favorites", "about"];
  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
  });

  // Hiển thị section được chọn
  const target = document.getElementById(sectionId);
  if (target) {
    target.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  currentSection = sectionId;

  // Nếu vào section yêu thích, render lại
  if (sectionId === "favorites") {
    renderFavorites();
  }

  // Đóng menu mobile nếu đang mở
  document.getElementById("nav").classList.remove("open");
}

/** Cuộn đến thanh tìm kiếm */
function scrollToSearch() {
  showSection("recipes");
  setTimeout(() => {
    document
      .getElementById("search-bar")
      .scrollIntoView({ behavior: "smooth" });
    document.getElementById("searchInput").focus();
  }, 100);
}

// -----------------------------------------------------------
// 8. HAMBURGER MENU MOBILE
// -----------------------------------------------------------
function toggleMenu() {
  const nav = document.getElementById("nav");
  nav.classList.toggle("open");
}

// -----------------------------------------------------------
// 9. TOAST NOTIFICATION
// -----------------------------------------------------------

/** Hiển thị thông báo ngắn */
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// -----------------------------------------------------------
// 10. CẬP NHẬT THỐNG KÊ HERO
// -----------------------------------------------------------

/** Cập nhật các số thống kê trên hero với hiệu ứng đếm số */
function updateStats() {
  const categories = [...new Set(RECIPES.map((r) => r.category))];
  const favCount = getFavorites().length;

  animateCount("stat-recipes", RECIPES.length);
  animateCount("stat-categories", categories.length);
  animateCount("stat-favorites", favCount);
}

/** Hiệu ứng đếm số tăng dần */
function animateCount(elementId, target) {
  const el = document.getElementById(elementId);
  if (!el) return;
  let current = 0;
  const step = Math.ceil(target / 30);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current;
  }, 40);
}

// -----------------------------------------------------------
// 11. PHÍM TẮT BÀN PHÍM
// -----------------------------------------------------------
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeRecipeModal();
});

// -----------------------------------------------------------
// 12. KHỞI ĐỘNG ỨNG DỤNG
// -----------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  // Render công thức ban đầu
  renderRecipes(RECIPES);

  // Hiển thị thống kê
  updateStats();

  // Header shadow khi cuộn
  window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    if (window.scrollY > 10) {
      header.style.boxShadow = "0 2px 20px rgba(92,61,46,0.12)";
    } else {
      header.style.boxShadow = "none";
    }
  });

  console.log("🍜 Bếp Việt khởi động thành công!");
  console.log(`📚 Tổng số công thức: ${RECIPES.length}`);
});
