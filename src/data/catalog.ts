// Каталог LIGNAVEO (демо): вироби написані під фото з public/img. Ціни — орієнтовні, вигадані для портфоліо.
import { GROUPS } from "./site";
import { BODIES, FACADES, HANDLES, TOPS, finishById } from "./finishes";

export type Style = "minimal" | "warm" | "dark" | "light";
export const STYLES: { id: Style; label: string }[] = [
  { id: "minimal", label: "Мінімалізм" },
  { id: "warm", label: "Теплий модерн" },
  { id: "dark", label: "Графіт і темні тони" },
  { id: "light", label: "Світлий сканді" },
];

export type MatKey = "dsp" | "mdf" | "masyv" | "shpon" | "hpl" | "sklo" | "metal" | "akryl-kamin" | "kvarts";

/** Креслення в конструкторі виробу */
export type ConfigKind = "kitchen" | "island" | "wardrobe" | "low" | "shelf" | "table" | "bed";

export type Product = {
  slug: string;
  title: string;
  group: string;
  sub: string;
  photo: string;
  details: string[]; // фото деталей у галереї
  lead: string;
  text: string;
  style: Style;
  materials: MatKey[];
  price: number; // «від», ₴, за базовий розмір
  per?: { price: number; unit: string };
  size: { w: number; h: number; d: number }; // базовий розмір, мм
  kind: ConfigKind;
  finish: { facade: string; body: string; top?: string; handle: string };
  specs: [string, string][];
  options: string[];
  term: string;
};

const K_OPT = ["Підсвітка робочої зони", "Організація шухляд", "Вбудована техніка під ключ", "Фартух зі стільниці"];
const W_OPT = ["LED-підсвітка полиць", "Висувні кошики й штанга-пантограф", "Дзеркальний фасад", "Шухляди з доводчиками"];
const R_OPT = ["Підсвітка ніш", "Приховані ручки-профілі", "Вбудовані розетки й кабель-канали", "Індивідуальний колір фасадів"];

const P: Product[] = [
  // ─── Кухні ─────────────────────────────────────────────────────────
  {
    slug: "kukhnia-grafit-line", title: "Графіт Лайн", group: "kukhni", sub: "pryami", photo: "k-line-graphite",
    details: ["x-drawer-3", "x-drawer-2"],
    lead: "Пряма кухня до стелі з підсвіткою та прихованими ручками.",
    text: "Суцільна графітова площина від підлоги до стелі: шафи-пенали для техніки, верхній ряд без зазору під стелю і тонка LED-лінія над робочою зоною. Фасади без ручок відкриваються профілем, тож стіна виглядає як один предмет.",
    style: "dark", materials: ["mdf", "dsp", "kvarts"], price: 118000, per: { price: 29500, unit: "м.п." },
    size: { w: 4000, h: 2600, d: 600 }, kind: "kitchen", finish: { facade: "graphite", body: "graphite", top: "quartz-black", handle: "gola" },
    specs: [["Фасади", "МДФ 19 мм, фарбування мат"], ["Корпус", "ДСП 18 мм, графіт"], ["Стільниця", "Кварц 12 мм"], ["Відкривання", "Профіль Gola, доводчики"]],
    options: K_OPT, term: "5–6 тижнів",
  },
  {
    slug: "kukhnia-gorikh-line", title: "Горіх Лайн", group: "kukhni", sub: "pryami", photo: "k-line-walnut",
    details: ["x-drawer-4", "x-handle-dark"],
    lead: "Пряма кухня з відкритими полицями та шпоном горіха.",
    text: "Поєднання графітових фасадів і горіхового шпону: відкриті ніші з підсвіткою для посуду, колона під холодильник і острівець-барна стійка. Темна стільниця з кварцу витримує гаряче й не боїться плям.",
    style: "warm", materials: ["shpon", "mdf", "kvarts"], price: 146000, per: { price: 34000, unit: "м.п." },
    size: { w: 4200, h: 2600, d: 600 }, kind: "kitchen", finish: { facade: "walnut", body: "graphite", top: "quartz-black", handle: "black" },
    specs: [["Фасади", "Шпон горіха + МДФ графіт"], ["Корпус", "ДСП 18 мм"], ["Стільниця", "Кварц 20 мм"], ["Підсвітка", "LED у нішах, 3000 K"]],
    options: K_OPT, term: "6–7 тижнів",
  },
  {
    slug: "kukhnia-kompakt-bila", title: "Біла Тиша", group: "kukhni", sub: "kompaktni", photo: "k-compact-white",
    details: ["x-drawer-1"],
    lead: "Компактна біла кухня без ручок для невеликої квартири.",
    text: "Три метри, в які вміщується все потрібне: шухляди на повний виліт, вузький пенал і верхні шафи з підйомними фасадами. Світлий мат розширює простір, а прихована підсвітка працює як нічник.",
    style: "light", materials: ["mdf", "dsp", "hpl"], price: 69000, per: { price: 23000, unit: "м.п." },
    size: { w: 3000, h: 2400, d: 600 }, kind: "kitchen", finish: { facade: "milk", body: "white", top: "hpl-stone", handle: "gola" },
    specs: [["Фасади", "МДФ 19 мм, молочний мат"], ["Корпус", "ДСП 16 мм, білий"], ["Стільниця", "HPL 38 мм"], ["Верхні шафи", "Підйомні механізми"]],
    options: K_OPT, term: "4–5 тижнів",
  },
  {
    slug: "kukhnia-kompakt-grafit", title: "Мала Графіт", group: "kukhni", sub: "kompaktni", photo: "k-compact-graphite",
    details: ["x-handle-black"],
    lead: "Кутова міні-кухня біля вікна з графітовими фасадами.",
    text: "Кухня для студії або квартири-новобудови: шафа-колона з духовкою, нижній ряд під вікном і мийка з видом надвір. Без верхнього ряду кімната лишається світлою, а зберігання переїжджає в глибокі шухляди.",
    style: "dark", materials: ["mdf", "dsp", "hpl"], price: 74000, per: { price: 24500, unit: "м.п." },
    size: { w: 3000, h: 2200, d: 600 }, kind: "kitchen", finish: { facade: "graphite", body: "graphite", top: "hpl-stone", handle: "black" },
    specs: [["Фасади", "МДФ 19 мм, графіт мат"], ["Корпус", "ДСП 18 мм"], ["Стільниця", "HPL 28 мм"], ["Шухляди", "Повний виліт, доводчики"]],
    options: K_OPT, term: "4–5 тижнів",
  },
  {
    slug: "kukhnia-kutova-chorna", title: "Нуар", group: "kukhni", sub: "kutovi", photo: "k-corner-black",
    details: ["x-drawer-5"],
    lead: "Кутова кухня в чорному маті з білою стільницею.",
    text: "Контрастна кутова кухня: чорні фасади з антивідбитковим покриттям, біла кварцова стільниця з торцем «водоспадом» і похила витяжка в одній лінії з верхніми шафами. Кут використано повністю завдяки поворотним полицям.",
    style: "dark", materials: ["mdf", "dsp", "kvarts"], price: 112000, per: { price: 28000, unit: "м.п." },
    size: { w: 4000, h: 2400, d: 600 }, kind: "kitchen", finish: { facade: "graphite", body: "graphite", top: "quartz-white", handle: "gola" },
    specs: [["Фасади", "МДФ, антивідбитковий мат"], ["Стільниця", "Кварц 20 мм, торець-водоспад"], ["Кут", "Поворотні полиці"], ["Корпус", "ДСП 18 мм"]],
    options: K_OPT, term: "5–6 тижнів",
  },
  {
    slug: "kukhnia-kutova-dub", title: "Дубовий Кут", group: "kukhni", sub: "kutovi", photo: "k-corner-oak",
    details: ["x-drawer-2"],
    lead: "Кутова кухня: світлий дуб унизу, білі фасади вгорі.",
    text: "Тепла кутова кухня з контрастом матеріалів: нижній ряд у декорі дуба, верхні шафи білі глянцеві, а над ними — дубові антресолі до стелі. Висока колона з духовкою стоїть окремо, щоб не перегрівалися сусідні шафи.",
    style: "light", materials: ["dsp", "mdf", "hpl"], price: 88000, per: { price: 22000, unit: "м.п." },
    size: { w: 4000, h: 2700, d: 600 }, kind: "kitchen", finish: { facade: "oak-light", body: "white", top: "hpl-stone", handle: "steel" },
    specs: [["Нижні фасади", "ДСП, декор дуба"], ["Верхні фасади", "МДФ, білий глянець"], ["Стільниця", "HPL 38 мм"], ["Антресолі", "До стелі, 2700 мм"]],
    options: K_OPT, term: "4–5 тижнів",
  },
  {
    slug: "kukhnia-p-grafit", title: "Галерея", group: "kukhni", sub: "p-podibni", photo: "k-u-graphite",
    details: ["x-drawer-3"],
    lead: "П-подібна кухня-коридор з глянцевими графітовими фасадами.",
    text: "Довга кухня, де всі три стіни працюють: з одного боку колони з технікою, з іншого — мийка й варильна поверхня, в торці — вікно. Глянцеві фасади відбивають світло, тож вузьке приміщення не виглядає темним.",
    style: "dark", materials: ["mdf", "dsp", "kvarts"], price: 168000, per: { price: 28000, unit: "м.п." },
    size: { w: 6000, h: 2600, d: 600 }, kind: "kitchen", finish: { facade: "graphite", body: "graphite", top: "quartz-grey", handle: "gola" },
    specs: [["Планування", "П-подібне, 6 м.п."], ["Фасади", "МДФ, графіт глянець"], ["Стільниця", "Кварц 20 мм"], ["Підсвітка", "Лінійна, під верхніми шафами"]],
    options: K_OPT, term: "6–7 тижнів",
  },
  {
    slug: "kukhnia-p-marmur", title: "Мармурова П", group: "kukhni", sub: "p-podibni", photo: "k-u-marble",
    details: ["x-drawer-1"],
    lead: "П-подібна кухня з мармуровим фартухом і сірими фасадами.",
    text: "Сіра кухня для тих, хто багато готує: три робочі зони, вбудована техніка в колонах і фартух із того ж каменю, що й стільниця. Відкриті торцеві полиці зменшують відчуття «закритої коробки».",
    style: "minimal", materials: ["mdf", "dsp", "kvarts"], price: 154000, per: { price: 27000, unit: "м.п." },
    size: { w: 5600, h: 2400, d: 600 }, kind: "kitchen", finish: { facade: "milk", body: "white", top: "quartz-white", handle: "steel" },
    specs: [["Фасади", "МДФ, сірий шовковий мат"], ["Стільниця і фартух", "Кварц з прожилками"], ["Колони", "Духовка, мікрохвильова, холодильник"], ["Корпус", "ДСП 18 мм"]],
    options: K_OPT, term: "6–7 тижнів",
  },
  {
    slug: "kukhnia-ostriv-gorikh", title: "Острів Горіх", group: "kukhni", sub: "z-ostrovom", photo: "k-island-walnut",
    details: ["x-drawer-4"],
    lead: "Кухня з островом і стіною-шафою з горіхового шпону.",
    text: "Уся техніка і зберігання сховані в горіховій стіні, а острів з білою стільницею стає місцем для сніданків на чотирьох. Шпон підібрано «книжкою», тож малюнок деревини продовжується з фасаду на фасад.",
    style: "warm", materials: ["shpon", "akryl-kamin", "dsp"], price: 214000, per: { price: 36000, unit: "м.п." },
    size: { w: 4800, h: 2700, d: 600 }, kind: "island", finish: { facade: "walnut", body: "white", top: "acryl-cream", handle: "gola" },
    specs: [["Фасади", "Шпон горіха, підбір «книжкою»"], ["Острів", "2400 × 1000 мм"], ["Стільниця", "Акриловий камінь, безшовна"], ["Корпус", "ДСП 18 мм"]],
    options: K_OPT, term: "7–8 тижнів",
  },
  {
    slug: "kukhnia-ostriv-beton", title: "Бетон і Дуб", group: "kukhni", sub: "z-ostrovom", photo: "k-island-concrete",
    details: ["x-drawer-2"],
    lead: "Кухня-лофт з островом у дубі під бетонною стелею.",
    text: "Сірі фасади до стелі і довгий дубовий острів, що переходить в обідню зону. Матеріали навмисно прості й тактильні: шпон дуба з відкритою порою, мармурова стільниця і мінімум декору.",
    style: "minimal", materials: ["shpon", "mdf", "kvarts"], price: 198000, per: { price: 33000, unit: "м.п." },
    size: { w: 5000, h: 2700, d: 600 }, kind: "island", finish: { facade: "milk", body: "white", top: "quartz-grey", handle: "gola" },
    specs: [["Фасади", "МДФ, сірий мат"], ["Острів", "Шпон дуба, 2800 × 900 мм"], ["Стільниця", "Кварц, сірий мармур"], ["Висота", "До стелі"]],
    options: K_OPT, term: "7–8 тижнів",
  },
  {
    slug: "kukhnia-ostriv-dub", title: "Світлий Острів", group: "kukhni", sub: "z-ostrovom", photo: "k-island-oak",
    details: ["x-drawer-5"],
    lead: "Світла кухня з островом і підсвіткою цоколя.",
    text: "Дубові фасади, сіра кварцова стільниця і цоколь, що світиться вночі, — кухня здається легкою, ніби зависає над підлогою. В острові — мийка, посудомийка і шухляди для посуду з боку обідньої зони.",
    style: "light", materials: ["shpon", "dsp", "kvarts"], price: 186000, per: { price: 31000, unit: "м.п." },
    size: { w: 4600, h: 2500, d: 600 }, kind: "island", finish: { facade: "oak-light", body: "white", top: "quartz-grey", handle: "steel" },
    specs: [["Фасади", "Шпон дуба, лак мат"], ["Острів", "Мийка + посудомийка"], ["Підсвітка", "Цоколь і робоча зона"], ["Стільниця", "Кварц 20 мм"]],
    options: K_OPT, term: "6–7 тижнів",
  },
  // ─── Шафи й гардеробні ─────────────────────────────────────────────
  {
    slug: "shafa-kupe-dzerkalo", title: "Купе з туалетним столиком", group: "shafy", sub: "kupe", photo: "w-kupe-mirror",
    details: ["x-handle-bar"],
    lead: "Шафа-купе з відкритими секціями та вбудованим столиком.",
    text: "Центральні двері-купе ховають довгий одяг, а бічні скляні секції з підсвіткою — сумки й взуття. Між ними — туалетний столик із круглим дзеркалом, тож шафа замінює ще один предмет меблів.",
    style: "light", materials: ["dsp", "mdf", "sklo"], price: 84000, per: { price: 14500, unit: "м² фасаду" },
    size: { w: 3200, h: 2600, d: 600 }, kind: "wardrobe", finish: { facade: "clay", body: "oak", handle: "steel" },
    specs: [["Двері", "Купе, тихий хід"], ["Бічні секції", "Скло в алюмінієвій рамі"], ["Підсвітка", "LED-профіль у полицях"], ["Корпус", "ДСП 18 мм"]],
    options: W_OPT, term: "4–5 тижнів",
  },
  {
    slug: "shafa-kupe-chorna", title: "Купе Чорне Скло", group: "shafy", sub: "kupe", photo: "w-kupe-black",
    details: ["x-handle-black"],
    lead: "Шафа-купе з тонованим склом у чорному профілі.",
    text: "Двері з тонованого скла в тонкому чорному профілі: одяг ледь видно, але шафа не «важчає» в кімнаті. Всередині — штанги на двох рівнях, полиці для складеного одягу та вузька секція для взуття.",
    style: "dark", materials: ["sklo", "metal", "dsp"], price: 72000, per: { price: 16000, unit: "м² фасаду" },
    size: { w: 2000, h: 2600, d: 650 }, kind: "wardrobe", finish: { facade: "graphite", body: "graphite", handle: "black" },
    specs: [["Двері", "Тоноване скло 4 мм"], ["Профіль", "Алюміній, чорний мат"], ["Наповнення", "2 штанги, полиці, взуттєва секція"], ["Корпус", "ДСП 18 мм, графіт"]],
    options: W_OPT, term: "4 тижні",
  },
  {
    slug: "shafa-rozpashna-gorikh", title: "Горіхова Стіна", group: "shafy", sub: "rozpashni", photo: "w-swing-walnut",
    details: ["x-handle-dark"],
    lead: "Розпашна шафа до стелі з фасадами з горіха.",
    text: "Шість дверей від підлоги до стелі з однаковим малюнком горіха. Приховані петлі з доводчиками і довгі вузькі ручки роблять шафу схожою на дерев'яну панель, а не на «меблі».",
    style: "warm", materials: ["shpon", "dsp"], price: 96000, per: { price: 18500, unit: "м² фасаду" },
    size: { w: 2400, h: 2700, d: 600 }, kind: "wardrobe", finish: { facade: "walnut", body: "white", handle: "black" },
    specs: [["Фасади", "Шпон горіха, 22 мм"], ["Петлі", "Приховані, з доводчиком"], ["Висота", "До стелі, 2700 мм"], ["Ручки", "Вертикальні, 800 мм"]],
    options: W_OPT, term: "5–6 тижнів",
  },
  {
    slug: "shafa-rozpashna-dub", title: "Дуб Мінімал", group: "shafy", sub: "rozpashni", photo: "w-swing-oak",
    details: ["x-handle-black"],
    lead: "Світла розпашна шафа з чорними вертикальними ручками.",
    text: "Простий і спокійний об'єм у світлому дубі на всю стіну. Внутрішнє наповнення збираємо під ваш гардероб: скільки штанг, полиць і шухляд — вирішуємо на замірі.",
    style: "light", materials: ["dsp", "mdf"], price: 64000, per: { price: 12500, unit: "м² фасаду" },
    size: { w: 2800, h: 2500, d: 600 }, kind: "wardrobe", finish: { facade: "oak-light", body: "white", handle: "black" },
    specs: [["Фасади", "ДСП, декор дуба з порою"], ["Ручки", "Вертикальні, чорний метал"], ["Наповнення", "Під ваш гардероб"], ["Корпус", "ДСП 18 мм"]],
    options: W_OPT, term: "3–4 тижні",
  },
  {
    slug: "shafa-vbudovana-dub", title: "Тиха Ніша", group: "shafy", sub: "vbudovani", photo: "w-built-oak",
    details: ["x-knob"],
    lead: "Вбудована шафа в нішу без видимих ручок.",
    text: "Фасади з дубового шпону врізані в нішу врівень зі стіною. Двері відкриваються натисканням, тож площина лишається чистою — шафа стає частиною архітектури кімнати.",
    style: "warm", materials: ["shpon", "dsp"], price: 78000, per: { price: 17500, unit: "м² фасаду" },
    size: { w: 2000, h: 2700, d: 600 }, kind: "wardrobe", finish: { facade: "oak-light", body: "white", handle: "gola" },
    specs: [["Монтаж", "У нішу, врівень зі стіною"], ["Відкривання", "Натискання (push-to-open)"], ["Фасади", "Шпон дуба"], ["Висота", "До стелі"]],
    options: W_OPT, term: "5 тижнів",
  },
  {
    slug: "shafa-vbudovana-lava", title: "Шафа з лавою", group: "shafy", sub: "vbudovani", photo: "w-built-niche",
    details: ["x-handle-green"],
    lead: "Вбудована шафа для передпокою з нішею-лавою.",
    text: "Світлі фасади до стелі і відкрита ніша з м'якою лавою та підсвіткою — тут зручно взуватися і лишати сумку. Рейкова панель у ніші продовжує тему дерева.",
    style: "light", materials: ["mdf", "dsp", "masyv"], price: 82000, per: { price: 15500, unit: "м² фасаду" },
    size: { w: 2600, h: 2700, d: 450 }, kind: "wardrobe", finish: { facade: "milk", body: "white", handle: "black" },
    specs: [["Фасади", "МДФ, молочний мат"], ["Ніша", "Лава з подушкою, рейки з масиву"], ["Підсвітка", "Над лавою"], ["Глибина", "450 мм"]],
    options: W_OPT, term: "4–5 тижнів",
  },
  {
    slug: "shafa-vbudovana-dzerkalo", title: "Стіна з дзеркалами", group: "shafy", sub: "vbudovani", photo: "w-built-mirror",
    details: ["x-drawer-1"],
    lead: "Вбудована шафа на всю стіну з дзеркальними вставками.",
    text: "Шафа від стіни до стіни з двома дзеркальними фасадами посередині і шухлядами внизу. Антресолі над дверима забирають сезонні речі, а дзеркала роблять кімнату ширшою.",
    style: "warm", materials: ["dsp", "sklo"], price: 92000, per: { price: 13500, unit: "м² фасаду" },
    size: { w: 3600, h: 2700, d: 600 }, kind: "wardrobe", finish: { facade: "oak-light", body: "oak", handle: "steel" },
    specs: [["Фасади", "ДСП дуб + дзеркало"], ["Шухляди", "4 шт., повний виліт"], ["Антресолі", "Окремі дверцята"], ["Ширина", "Від стіни до стіни"]],
    options: W_OPT, term: "4–5 тижнів",
  },
  {
    slug: "harderobna-pidsvitka", title: "Гардеробна з підсвіткою", group: "shafy", sub: "harderobni", photo: "w-walk-lit",
    details: ["x-drawer-4"],
    lead: "П-подібна гардеробна в темному дереві з LED у кожній полиці.",
    text: "Гардеробна кімната як у бутику: темне дерево, вбудовані профілі світла в кожній полиці та штанзі, острів-комод з шухлядами для аксесуарів. Світло вмикається датчиком при відкритті дверей.",
    style: "dark", materials: ["shpon", "dsp", "metal"], price: 238000, per: { price: 21000, unit: "м.п." },
    size: { w: 3200, h: 2700, d: 600 }, kind: "wardrobe", finish: { facade: "oak-smoked", body: "graphite", handle: "black" },
    specs: [["Каркас", "ДСП 18 мм, декор копченого дуба"], ["Підсвітка", "LED у полицях і штангах"], ["Острів", "Комод з 8 шухлядами"], ["Датчик", "Вмикання при відкритті"]],
    options: W_OPT, term: "6–7 тижнів",
  },
  {
    slug: "harderobna-dub", title: "Гардеробна Дуб", group: "shafy", sub: "harderobni", photo: "w-walk-oak",
    details: ["x-drawer-2"],
    lead: "Гардеробна-коридор у світлому дубі з лавою посередині.",
    text: "Дві стіни зберігання одна навпроти одної і лава між ними: штанги на двох рівнях, полиці для взуття під кутом і верхня підсвітка вздовж усієї кімнати.",
    style: "warm", materials: ["dsp", "masyv"], price: 156000, per: { price: 17500, unit: "м.п." },
    size: { w: 3000, h: 2600, d: 550 }, kind: "wardrobe", finish: { facade: "oak-light", body: "oak", handle: "brass" },
    specs: [["Каркас", "ДСП, дуб натуральний"], ["Лава", "Масив дуба"], ["Взуттєві полиці", "Похилі, з бортиком"], ["Підсвітка", "Лінійна, під стелею"]],
    options: W_OPT, term: "5–6 тижнів",
  },
  {
    slug: "harderobna-chorna", title: "Гардеробна Графіт", group: "shafy", sub: "harderobni", photo: "w-walk-black",
    details: ["x-handle-black"],
    lead: "Відкрита гардеробна система в графіті з шухлядами.",
    text: "Відкриті секції без дверей у глибокому графіті: одяг висить на виду, тому шафа працює як вітрина. Внизу — блок широких шухляд для складеного одягу.",
    style: "dark", materials: ["dsp", "metal"], price: 118000, per: { price: 15000, unit: "м.п." },
    size: { w: 2800, h: 2600, d: 550 }, kind: "wardrobe", finish: { facade: "graphite", body: "graphite", handle: "black" },
    specs: [["Каркас", "ДСП 18 мм, графіт"], ["Штанги", "Метал, чорний мат"], ["Шухляди", "Блок з 6 шт."], ["Двері", "Без дверей"]],
    options: W_OPT, term: "4–5 тижнів",
  },
  // ─── Меблі по кімнатах ─────────────────────────────────────────────
  {
    slug: "spalnia-gorikh", title: "Спальня з панеллю горіха", group: "kimnaty", sub: "spalnia", photo: "r-bed-walnut",
    details: ["x-knob"],
    lead: "Стінова панель з горіха за ліжком, тумби та приховане світло.",
    text: "Панель з горіхового шпону на всю стіну за ліжком з тонкою щілиною підсвітки. Тумби підвішені до панелі, тож прибирати під ними легко, а кабелі від ламп сховані всередині.",
    style: "warm", materials: ["shpon", "mdf"], price: 86000, per: { price: 11500, unit: "м² панелі" },
    size: { w: 3200, h: 2700, d: 60 }, kind: "low", finish: { facade: "walnut", body: "graphite", handle: "gola" },
    specs: [["Панель", "Шпон горіха на МДФ"], ["Тумби", "Підвісні, 2 шт."], ["Підсвітка", "Щілина по периметру"], ["Кабелі", "Сховані в панелі"]],
    options: R_OPT, term: "4–5 тижнів",
  },
  {
    slug: "spalnia-svitla", title: "Світла спальня", group: "kimnaty", sub: "spalnia", photo: "r-bed-light",
    details: ["x-drawer-1"],
    lead: "Спальня з полицями-підсвіткою і м'яким узголів'ям.",
    text: "Сіра стінова панель з м'яким узголів'ям, відкриті дубові полиці з підсвіткою збоку і вбудований туалетний столик. Усе в одному ритмі, тож кімната виглядає зібраною.",
    style: "minimal", materials: ["mdf", "dsp"], price: 72000,
    size: { w: 3600, h: 2700, d: 350 }, kind: "shelf", finish: { facade: "milk", body: "oak", handle: "steel" },
    specs: [["Узголів'я", "М'які панелі, тканина"], ["Полиці", "Дуб, LED 3000 K"], ["Столик", "Вбудований, з шухлядою"], ["Корпус", "ДСП 18 мм"]],
    options: R_OPT, term: "4 тижні",
  },
  {
    slug: "vitalnia-reiky", title: "ТВ-стіна з рейками", group: "kimnaty", sub: "vitalnia", photo: "r-living-slats",
    details: ["x-handle-bar"],
    lead: "Рейкова стіна під телевізор з підвісною тумбою.",
    text: "Вертикальні рейки з дубового шпону приглушують відлуння в кімнаті й ховають кабелі. Тумба висить на стіні, тож робот-пилосос проїжджає під нею без перешкод.",
    style: "light", materials: ["shpon", "mdf"], price: 58000, per: { price: 9800, unit: "м² панелі" },
    size: { w: 3000, h: 2700, d: 400 }, kind: "low", finish: { facade: "oak-light", body: "white", handle: "gola" },
    specs: [["Рейки", "МДФ, шпон дуба, крок 40 мм"], ["Тумба", "Підвісна, 2400 мм"], ["Кабелі", "Канал за панеллю"], ["Кріплення ТВ", "Закладна в панелі"]],
    options: R_OPT, term: "3–4 тижні",
  },
  {
    slug: "vitalnia-media", title: "Медіастіна Графіт", group: "kimnaty", sub: "vitalnia", photo: "r-living-media",
    details: ["x-drawer-3"],
    lead: "Темна медіастіна з нішами, підсвіткою та колоною для книг.",
    text: "Графітова стіна з нішею під великий екран, закритими шафами для техніки та скляною вітриною з підсвіткою. Вентиляційні щілини в цоколі не дають приставкам перегріватися.",
    style: "dark", materials: ["mdf", "sklo", "dsp"], price: 124000,
    size: { w: 4200, h: 2700, d: 450 }, kind: "low", finish: { facade: "graphite", body: "graphite", handle: "gola" },
    specs: [["Фасади", "МДФ, графіт мат"], ["Вітрина", "Скло, LED-профіль"], ["Вентиляція", "Щілини в цоколі"], ["Ширина", "4200 мм"]],
    options: R_OPT, term: "5–6 тижнів",
  },
  {
    slug: "vanna-gorikh", title: "Тумба Горіх", group: "kimnaty", sub: "vanna", photo: "r-bath-walnut",
    details: ["x-drawer-4"],
    lead: "Підвісна тумба під накладну раковину з фасадами під горіх.",
    text: "Широка тумба з двома шухлядами і кам'яною стільницею під накладну раковину. Вологостійкий корпус і крайки на поліуретановому клеї витримують пару й бризки.",
    style: "warm", materials: ["hpl", "dsp", "akryl-kamin"], price: 34000,
    size: { w: 1400, h: 500, d: 500 }, kind: "low", finish: { facade: "walnut", body: "white", top: "acryl-cream", handle: "gola" },
    specs: [["Корпус", "Вологостійке ДСП"], ["Фасади", "HPL, декор горіха"], ["Стільниця", "Акриловий камінь"], ["Монтаж", "Підвісний"]],
    options: ["Пенал до стелі", "Дзеркальна шафа з підсвіткою", "Сушарка для рушників у ніші"], term: "3–4 тижні",
  },
  {
    slug: "vanna-dzerkala", title: "Подвійна з дзеркалами", group: "kimnaty", sub: "vanna", photo: "r-bath-mirrors",
    details: ["x-handle-dark"],
    lead: "Тумба на дві раковини з круглими дзеркалами з підсвіткою.",
    text: "Для сімейної ванної: дві раковини, по шухляді кожному і круглі дзеркала з контурним світлом. Дерев'яні фасади рифлені, тож сліди від мокрих рук на них непомітні.",
    style: "warm", materials: ["shpon", "kvarts", "dsp"], price: 58000,
    size: { w: 1800, h: 550, d: 520 }, kind: "low", finish: { facade: "oak-smoked", body: "graphite", top: "quartz-grey", handle: "gola" },
    specs: [["Ширина", "1800 мм, 2 раковини"], ["Фасади", "Рифлений шпон, захисний лак"], ["Стільниця", "Кварц"], ["Дзеркала", "Ø 700 мм, LED"]],
    options: ["Пенал до стелі", "Дзеркальна шафа з підсвіткою", "Сушарка для рушників у ніші"], term: "4–5 тижнів",
  },
  {
    slug: "vanna-pidvisna", title: "Полиця-тумба Дуб", group: "kimnaty", sub: "vanna", photo: "r-bath-float",
    details: ["x-drawer-5"],
    lead: "Відкрита підвісна тумба з шухлядою і полицею для рушників.",
    text: "Легка тумба з декором дуба: шухляда під косметику і відкрита полиця під складені рушники. Підходить для невеликих ванних, де закриті шафи забирають простір.",
    style: "light", materials: ["hpl", "dsp"], price: 22000,
    size: { w: 1200, h: 450, d: 480 }, kind: "low", finish: { facade: "oak-light", body: "oak", top: "hpl-stone", handle: "gola" },
    specs: [["Корпус", "Вологостійке ДСП"], ["Шухляда", "1 шт., з доводчиком"], ["Полиця", "Відкрита, для рушників"], ["Монтаж", "Підвісний"]],
    options: ["Пенал до стелі", "Дзеркальна шафа з підсвіткою"], term: "3 тижні",
  },
  {
    slug: "peredpokii-konsol", title: "Консоль і дзеркало", group: "kimnaty", sub: "peredpokii", photo: "r-hall-console",
    details: ["x-knob"],
    lead: "Підвісна консоль з шухлядою для ключів і кругле дзеркало.",
    text: "Мінімальний передпокій: тонка дубова консоль, у шухляді якої живуть ключі й рукавички, і дзеркало з латунним бра. Під консоллю вистачає місця для пари взуття.",
    style: "light", materials: ["masyv", "sklo"], price: 18000,
    size: { w: 1100, h: 800, d: 350 }, kind: "low", finish: { facade: "oak-light", body: "oak", handle: "brass" },
    specs: [["Консоль", "Масив дуба, олія"], ["Шухляда", "1 шт."], ["Дзеркало", "Ø 700 мм"], ["Монтаж", "На стіну"]],
    options: ["Вішалка з гачками", "Лава для взуття", "Підсвітка під консоллю"], term: "3 тижні",
  },
  {
    slug: "peredpokii-reiky", title: "Коридор з рейками", group: "kimnaty", sub: "peredpokii", photo: "r-hall-slats",
    details: ["x-handle-dark"],
    lead: "Стіна з рейок, за якою сховано шафу для верхнього одягу.",
    text: "Теракотові рейки на всю висоту коридору, а частина з них — двері до шафи на прихованих петлях. Гості бачать декоративну стіну, а не шафу з куртками.",
    style: "warm", materials: ["mdf", "dsp"], price: 64000, per: { price: 10500, unit: "м² панелі" },
    size: { w: 2600, h: 2700, d: 450 }, kind: "wardrobe", finish: { facade: "clay", body: "white", handle: "gola" },
    specs: [["Рейки", "МДФ, фарбування в колір"], ["Двері", "Приховані, у площині рейок"], ["Шафа", "Штанга, полиці, взуття"], ["Глибина", "450 мм"]],
    options: ["Вішалка з гачками", "Лава для взуття", "Підсвітка"], term: "4 тижні",
  },
  {
    slug: "dytiacha-budynochok", title: "Ліжко-будиночок", group: "kimnaty", sub: "dytiacha", photo: "r-kids-house",
    details: ["x-drawer-2"],
    lead: "Двоярусне ліжко-будиночок з драбиною і віконцями.",
    text: "Ліжко, в якому хочеться гратися: дах-будиночок, віконця з віконницями і безпечна драбина з поручнем. Нижній ярус може стати диваном для читання, коли друге ліжко не потрібне.",
    style: "light", materials: ["masyv", "mdf"], price: 46000,
    size: { w: 2100, h: 2200, d: 1000 }, kind: "bed", finish: { facade: "milk", body: "white", handle: "steel" },
    specs: [["Каркас", "Масив сосни, фарбування водним лаком"], ["Спальні місця", "2 × 900 × 2000 мм"], ["Борти", "Висота 300 мм"], ["Драбина", "З поручнем"]],
    options: ["Шухляди під ліжком", "Текстильна шторка", "Нічник у будиночку"], term: "4 тижні",
  },
  {
    slug: "dytiacha-reiky", title: "Дитяча з рейками", group: "kimnaty", sub: "dytiacha", photo: "r-kids-slats",
    details: ["x-handle-green"],
    lead: "Ліжко з м'яким узголів'ям-хмаркою і рейковою стіною.",
    text: "Шавлієві рейки на стіні, м'яке узголів'я у формі хмарок і підсвітка за ним — спокійна дитяча, яка «виросте» разом з дитиною: декор легко змінити, а меблі лишаться.",
    style: "light", materials: ["mdf", "masyv"], price: 52000,
    size: { w: 2000, h: 2700, d: 900 }, kind: "bed", finish: { facade: "sage", body: "white", handle: "steel" },
    specs: [["Рейки", "МДФ, фарбування шавлія"], ["Узголів'я", "М'які панелі"], ["Підсвітка", "Тепла, з димером"], ["Ліжко", "900 × 2000 мм"]],
    options: ["Шухляди під ліжком", "Письмовий стіл у комплект", "Полиці для книг"], term: "4 тижні",
  },
  {
    slug: "kabinet-temnyi", title: "Кабінет Темний Дуб", group: "kimnaty", sub: "kabinet", photo: "r-study-dark",
    details: ["x-drawer-3"],
    lead: "Робоче місце на двох у темному дереві з рейковою стіною.",
    text: "Довга стільниця на два робочі місця, рейкова стіна, яка глушить звук відеодзвінків, і закриті тумби для паперів. Кабелі проходять у прихованому каналі під стільницею.",
    style: "dark", materials: ["shpon", "dsp"], price: 68000,
    size: { w: 2800, h: 750, d: 650 }, kind: "table", finish: { facade: "oak-smoked", body: "graphite", handle: "gola" },
    specs: [["Стільниця", "Шпон копченого дуба"], ["Місця", "2 робочі місця"], ["Кабель-канал", "Під стільницею"], ["Рейки", "Акустичні, на стіні"]],
    options: R_OPT, term: "4–5 тижнів",
  },
  {
    slug: "kabinet-dub", title: "Кабінет біля вікна", group: "kimnaty", sub: "kabinet", photo: "r-study-oak",
    details: ["x-drawer-1"],
    lead: "Вбудований стіл уздовж вікна і стелаж-ніші над ним.",
    text: "Стіл тягнеться вздовж вікна, а над ним — дубові ніші для книг і документів з підсвіткою. Ідеально для вузької кімнати: максимум місця для роботи, мінімум окремих предметів.",
    style: "light", materials: ["shpon", "mdf"], price: 54000,
    size: { w: 3000, h: 2400, d: 600 }, kind: "shelf", finish: { facade: "oak-light", body: "white", handle: "gola" },
    specs: [["Стільниця", "Шпон дуба, 38 мм"], ["Ніші", "Підсвітка LED"], ["Довжина", "3000 мм"], ["Тумба", "Висувна, на колесах"]],
    options: R_OPT, term: "4 тижні",
  },
  {
    slug: "ofis-recepcia", title: "Рецепція з рейками", group: "kimnaty", sub: "ofis", photo: "r-office-reception",
    details: ["x-handle-bar"],
    lead: "Стійка рецепції з каменю і стіна з горіхових рейок.",
    text: "Перше, що бачить гість офісу: монолітна стійка з кам'яними панелями і тепла рейкова стіна з логотипом. Всередині стійки — робоче місце з тумбами й кабель-каналами.",
    style: "warm", materials: ["shpon", "akryl-kamin", "dsp"], price: 168000,
    size: { w: 3600, h: 1100, d: 800 }, kind: "low", finish: { facade: "walnut", body: "white", top: "acryl-cream", handle: "gola" },
    specs: [["Стійка", "Акриловий камінь, підсвітка цоколя"], ["Стіна", "Рейки, шпон горіха"], ["Робоче місце", "2 особи"], ["Монтаж", "У вихідні, без зупинки роботи"]],
    options: ["Логотип на рейках", "Шафа для верхнього одягу", "Зона очікування"], term: "6–7 тижнів",
  },
  {
    slug: "ofis-perehovorna", title: "Стіл для переговорної", group: "kimnaty", sub: "ofis", photo: "r-office-meeting",
    details: ["x-drawer-4"],
    lead: "Великий стіл з масиву на 10 осіб з прихованими розетками.",
    text: "Стіл з масиву з живим краєм на металевих опорах: за ним вільно сідає десять людей. Посередині — кришка, під якою сховані розетки, USB і HDMI.",
    style: "warm", materials: ["masyv", "metal"], price: 92000,
    size: { w: 3600, h: 750, d: 1200 }, kind: "table", finish: { facade: "oak-light", body: "graphite", handle: "black" },
    specs: [["Стільниця", "Масив дуба, 40 мм"], ["Опори", "Сталь, порошкове фарбування"], ["Місця", "До 10 осіб"], ["Електрика", "Прихований блок розеток"]],
    options: ["Тумба для техніки", "Стіна для презентацій", "Акустичні панелі"], term: "5–6 тижнів",
  },
  {
    slug: "komertsiia-polytsi", title: "Стелажі для шоуруму", group: "kimnaty", sub: "komertsiia", photo: "r-shop-shelves",
    details: ["x-handle-bar"],
    lead: "Легкі настінні полиці з підсвіткою для магазину або студії.",
    text: "Модульні полиці на прихованих кронштейнах: товар здається таким, що «висить у повітрі». Висоту кожної полиці можна змінити без інструментів, коли змінюється викладка.",
    style: "minimal", materials: ["mdf", "metal"], price: 48000, per: { price: 3800, unit: "полиця" },
    size: { w: 3200, h: 2000, d: 300 }, kind: "shelf", finish: { facade: "milk", body: "white", handle: "steel" },
    specs: [["Полиці", "МДФ, фарбування"], ["Кронштейни", "Приховані, регульовані"], ["Підсвітка", "Трекові світильники"], ["Навантаження", "До 25 кг на полицю"]],
    options: ["Касова стійка", "Примірочна", "Вітрина зі склом"], term: "3–4 тижні",
  },
  {
    slug: "komertsiia-bar", title: "Барна стійка для кав'ярні", group: "kimnaty", sub: "komertsiia", photo: "r-cafe-bar",
    details: ["x-drawer-3"],
    lead: "Довга барна стійка з дубовою стільницею і стелажами за нею.",
    text: "Стійка на дванадцять гостей з масивною дубовою стільницею і стелажі для товару та посуду на задній стіні. Покриття стільниці витримує каву, вино та щоденне миття.",
    style: "warm", materials: ["masyv", "metal", "dsp"], price: 186000,
    size: { w: 6000, h: 1100, d: 600 }, kind: "low", finish: { facade: "oak-light", body: "graphite", top: "oak-solid", handle: "black" },
    specs: [["Стільниця", "Масив дуба, двокомпонентний лак"], ["Довжина", "6000 мм"], ["Стелажі", "Метал + дуб"], ["Монтаж", "Нічний, за потреби"]],
    options: ["Вітрина для десертів", "Підсвітка стелажів", "Підставка для ніг"], term: "6–7 тижнів",
  },
  // ─── Окремі вироби ─────────────────────────────────────────────────
  {
    slug: "komod-reiky", title: "Комод Рейка", group: "vyroby", sub: "komody", photo: "v-sideboard-slats",
    details: ["x-handle-dark"],
    lead: "Комод з горіховими рейками на тонких металевих ніжках.",
    text: "Фасади з вертикальних горіхових рейок і чорні ніжки: комод виглядає легким, хоча вміщує чимало. Двері відкриваються натисканням — жодної ручки на фасаді.",
    style: "warm", materials: ["masyv", "shpon", "metal"], price: 38000,
    size: { w: 1600, h: 780, d: 450 }, kind: "low", finish: { facade: "walnut", body: "graphite", handle: "gola" },
    specs: [["Фасади", "Рейки з горіха"], ["Ніжки", "Сталь, чорний мат"], ["Відкривання", "Натискання"], ["Розмір", "1600 × 780 × 450 мм"]],
    options: ["Інша довжина", "Внутрішні шухляди", "Підсвітка всередині"], term: "3–4 тижні",
  },
  {
    slug: "komod-dub-rifl", title: "Комод Риф", group: "vyroby", sub: "komody", photo: "v-sideboard-oak",
    details: ["x-knob"],
    lead: "Низький комод з рифленими фасадами зі світлого дуба.",
    text: "Рифлені фасади створюють гру світла і тіні впродовж дня. Комод підходить для вітальні під телевізор або для спальні замість звичайної тумби.",
    style: "light", materials: ["shpon", "mdf"], price: 34000,
    size: { w: 1800, h: 700, d: 450 }, kind: "low", finish: { facade: "oak-light", body: "oak", handle: "gola" },
    specs: [["Фасади", "Рифлений МДФ, шпон дуба"], ["Двері", "4 шт., натискання"], ["Полиці", "Регульовані"], ["Розмір", "1800 × 700 × 450 мм"]],
    options: ["Інша довжина", "Шухляди замість полиць", "Кам'яна стільниця"], term: "3–4 тижні",
  },
  {
    slug: "komod-duet", title: "Комод Дует", group: "vyroby", sub: "komody", photo: "v-dresser-duo",
    details: ["x-handle-brass"],
    lead: "Комод з шістьма шухлядами: білий корпус і дубові фасади.",
    text: "Шість глибоких шухляд у двох кольорах — білі й дубові навперемінно. Латунні ручки і ніжки на конус додають ретро-настрою без втрати практичності.",
    style: "light", materials: ["dsp", "mdf", "masyv"], price: 26000,
    size: { w: 1400, h: 800, d: 450 }, kind: "low", finish: { facade: "oak-light", body: "white", handle: "brass" },
    specs: [["Шухляди", "6 шт., доводчики"], ["Фасади", "МДФ білий + шпон дуба"], ["Ніжки", "Масив, конусні"], ["Розмір", "1400 × 800 × 450 мм"]],
    options: ["Інший колір фасадів", "Сповивальна дошка", "Розділювачі в шухляди"], term: "3 тижні",
  },
  {
    slug: "stil-dub", title: "Стіл Обідній Дуб", group: "vyroby", sub: "stoly", photo: "v-table-oak",
    details: ["x-drawer-5"],
    lead: "Обідній стіл з масиву дуба на шість осіб.",
    text: "Класичний обідній стіл з масиву: товста стільниця, стійкі ніжки і оліє-віск, який легко оновити самостійно. Розмір підганяємо під вашу кухню — від двох до десяти місць.",
    style: "warm", materials: ["masyv"], price: 32000,
    size: { w: 1800, h: 760, d: 900 }, kind: "table", finish: { facade: "oak-light", body: "oak", handle: "steel" },
    specs: [["Матеріал", "Масив дуба, 40 мм"], ["Покриття", "Оліє-віск"], ["Місця", "6 осіб"], ["Розмір", "1800 × 900 мм"]],
    options: ["Розсувна стільниця", "Лава в комплект", "Інший тон олії"], term: "3–4 тижні",
  },
  {
    slug: "stil-temnyi", title: "Стіл Графіт", group: "vyroby", sub: "stoly", photo: "v-table-dark",
    details: ["x-handle-black"],
    lead: "Обідній стіл з темною стільницею та скульптурними ніжками.",
    text: "Темна стільниця з кварцу на опорах із масиву: стіл добре виглядає під великою люстрою і не боїться гарячого посуду. Підходить для темних інтер'єрів і контрастних кухонь.",
    style: "dark", materials: ["kvarts", "masyv"], price: 48000,
    size: { w: 2000, h: 760, d: 950 }, kind: "table", finish: { facade: "oak-smoked", body: "graphite", top: "quartz-black", handle: "black" },
    specs: [["Стільниця", "Кварц 20 мм"], ["Опори", "Масив, тонування"], ["Місця", "6–8 осіб"], ["Розмір", "2000 × 950 мм"]],
    options: ["Інший камінь", "Овальна форма", "Лава в комплект"], term: "4 тижні",
  },
  {
    slug: "stelazh-nishi", title: "Ніші у стіні", group: "vyroby", sub: "stelazhi", photo: "v-shelves-niche",
    details: ["x-drawer-1"],
    lead: "Три вбудовані дубові ніші з полицями.",
    text: "Вузькі ніші в стіні, обрамлені дубом: для книг, кераміки чи колекції платівок. Монтуються врівень зі стіною й не забирають простору кімнати.",
    style: "warm", materials: ["shpon", "mdf"], price: 28000,
    size: { w: 1500, h: 2000, d: 250 }, kind: "shelf", finish: { facade: "oak-light", body: "oak", handle: "gola" },
    specs: [["Каркас", "МДФ, шпон дуба"], ["Ніші", "3 шт."], ["Полиці", "Регульовані"], ["Глибина", "250 мм"]],
    options: ["Підсвітка", "Скляні дверцята", "Інша кількість ніш"], term: "3 тижні",
  },
  {
    slug: "stelazh-stina", title: "Стелаж на всю стіну", group: "vyroby", sub: "stelazhi", photo: "v-shelves-wall",
    details: ["x-drawer-2"],
    lead: "Відкритий стелаж з місцем для ТВ і тумбою внизу.",
    text: "Стелаж зі світлої фанери на всю стіну: полиці різної висоти під книги й рослини, ніша для телевізора і довга тумба з дверцятами. Торці фанери лишаємо відкритими — це частина характеру.",
    style: "light", materials: ["masyv", "dsp"], price: 56000,
    size: { w: 3400, h: 2600, d: 350 }, kind: "shelf", finish: { facade: "elm", body: "oak", handle: "gola" },
    specs: [["Матеріал", "Березова фанера 18 мм"], ["Тумба", "Дверцята з доводчиками"], ["Ніша ТВ", "До 65 дюймів"], ["Покриття", "Лак мат"]],
    options: ["Драбина для верхніх полиць", "Підсвітка", "Дверцята на частину полиць"], term: "4 тижні",
  },
  {
    slug: "stelazh-perehorodka", title: "Стелаж-перегородка", group: "vyroby", sub: "stelazhi", photo: "v-shelves-corner",
    details: ["x-handle-bar"],
    lead: "Наскрізний стелаж, що ділить кімнату на зони.",
    text: "Відкритий з обох боків стелаж зі світлого дерева: розділяє вітальню й робочу зону, але пропускає світло. Кріпиться до підлоги й стелі, тому стоїть стійко навіть із повним навантаженням.",
    style: "light", materials: ["masyv", "metal"], price: 62000,
    size: { w: 2400, h: 2700, d: 350 }, kind: "shelf", finish: { facade: "oak-light", body: "oak", handle: "steel" },
    specs: [["Каркас", "Масив ясена"], ["Кріплення", "Підлога — стеля"], ["Доступ", "З двох боків"], ["Висота", "До стелі"]],
    options: ["Скляні вставки", "Шухляди внизу", "Підсвітка"], term: "4–5 тижнів",
  },
  {
    slug: "tv-dub", title: "ТВ-тумба Дуб", group: "vyroby", sub: "tv-zony", photo: "v-tv-oak",
    details: ["x-drawer-4"],
    lead: "Довга низька тумба з дубовими полицями над нею.",
    text: "Низька широка тумба й асиметричні дубові полиці над нею: телевізор не домінує в кімнаті, а стає частиною композиції. Бокова частина відкрита — під акустику та платівки.",
    style: "light", materials: ["shpon", "mdf"], price: 36000,
    size: { w: 2800, h: 450, d: 450 }, kind: "low", finish: { facade: "oak-light", body: "oak", handle: "gola" },
    specs: [["Тумба", "Шпон дуба, 2800 мм"], ["Полиці", "3 шт., асиметрично"], ["Кабелі", "Отвори в задній стінці"], ["Ніжки", "Цоколь 60 мм"]],
    options: ["Підсвітка полиць", "Шухляди замість дверцят", "Інша довжина"], term: "3–4 тижні",
  },
  {
    slug: "tv-fanera", title: "ТВ-зона з фанери", group: "vyroby", sub: "tv-zony", photo: "v-tv-ply",
    details: ["x-drawer-2"],
    lead: "Тумба і стінова панель з фанери для теплої вітальні.",
    text: "Фанерна панель за телевізором і тумба з того ж листа: видно шари деревини на торцях. Простий, чесний матеріал, який добре старіє і легко ремонтується.",
    style: "warm", materials: ["masyv", "dsp"], price: 42000,
    size: { w: 2400, h: 2600, d: 450 }, kind: "low", finish: { facade: "elm", body: "oak", handle: "gola" },
    specs: [["Матеріал", "Фанера 18 мм, лак мат"], ["Панель", "До стелі"], ["Тумба", "2 відділення, дверцята"], ["Кабелі", "Приховані в панелі"]],
    options: ["Полиці на панелі", "Підсвітка", "Інший тон лаку"], term: "3–4 тижні",
  },
  {
    slug: "lizhko-dub", title: "Ліжко з бортами", group: "vyroby", sub: "lizhka", photo: "v-bed-oak",
    details: ["x-drawer-5"],
    lead: "Ліжко з масиву і широкими бортами-полицями.",
    text: "Каркас з масиву на низьких ніжках: широкі борти працюють як полиці для книжки та склянки води. Ламелі з бука під матрац і підйомна основа для зберігання — за бажанням.",
    style: "warm", materials: ["masyv"], price: 42000,
    size: { w: 1800, h: 900, d: 2100 }, kind: "bed", finish: { facade: "oak-light", body: "oak", handle: "steel" },
    specs: [["Каркас", "Масив дуба"], ["Спальне місце", "1600 × 2000 мм"], ["Основа", "Ламелі з бука"], ["Опція", "Підйомний механізм"]],
    options: ["Підйомна основа", "М'яке узголів'я", "Тумби в комплект"], term: "4 тижні",
  },
  {
    slug: "lizhko-podium", title: "Ліжко-подіум", group: "vyroby", sub: "lizhka", photo: "v-bed-platform",
    details: ["x-drawer-4"],
    lead: "Низьке ліжко-подіум з дубовою рамою та підсвіткою.",
    text: "Широкий подіум з рамою, що виступає за матрац, і м'яким світлом у цоколі: ліжко ніби ширяє над підлогою. По периметру — місце для лампи, книжки й ранкової кави.",
    style: "minimal", materials: ["shpon", "dsp"], price: 58000,
    size: { w: 2400, h: 400, d: 2400 }, kind: "bed", finish: { facade: "oak-light", body: "oak", handle: "steel" },
    specs: [["Рама", "Шпон дуба"], ["Спальне місце", "1800 × 2000 мм"], ["Підсвітка", "Цоколь, датчик руху"], ["Висота", "400 мм"]],
    options: ["Шухляди в подіумі", "М'яке узголів'я", "Інший розмір"], term: "4–5 тижнів",
  },
];

export const PRODUCTS = P;

export const productBySlug = (slug: string) => P.find((p) => p.slug === slug);
export const productsIn = (group: string, sub?: string) => P.filter((p) => p.group === group && (!sub || p.sub === sub));
export const groupOf = (slug: string) => GROUPS.find((g) => g.slug === slug);
export const subOf = (group: string, sub: string) => groupOf(group)?.subs.find((s) => s.slug === sub);
export const productHref = (p: Product) => `/catalog/${p.group}/${p.sub}/${p.slug}/`;

/** Схожі: та сама підкатегорія, потім та сама група, потім той самий стиль. */
export function similar(p: Product, n = 4) {
  const rest = P.filter((x) => x.slug !== p.slug);
  const score = (x: Product) => (x.sub === p.sub ? 3 : 0) + (x.group === p.group ? 2 : 0) + (x.style === p.style ? 1 : 0);
  return [...rest].sort((a, b) => score(b) - score(a)).slice(0, n);
}

export const PRICE_BANDS = [
  { id: "50", label: "до 50 000 ₴", min: 0, max: 50000 },
  { id: "100", label: "50–100 тис. ₴", min: 50000, max: 100000 },
  { id: "200", label: "100–200 тис. ₴", min: 100000, max: 200000 },
  { id: "200+", label: "від 200 тис. ₴", min: 200000, max: Infinity },
];

export const formatUAH = (n: number) => `${Math.round(n).toLocaleString("uk-UA").replace(/ |,/g, " ")} ₴`;

// ─── Конструктор виробу: межі розмірів і ціна конфігурації ─────────────────

export const SIZE_LIMITS: Record<ConfigKind, { w: [number, number]; h: [number, number]; d: [number, number] }> = {
  kitchen: { w: [1800, 7000], h: [2100, 3000], d: [500, 700] },
  island: { w: [3000, 7000], h: [2200, 3000], d: [550, 700] },
  wardrobe: { w: [900, 4500], h: [2000, 3000], d: [400, 700] },
  low: { w: [600, 6000], h: [300, 2800], d: [40, 900] },
  shelf: { w: [800, 4200], h: [1500, 3000], d: [250, 600] },
  table: { w: [1000, 4000], h: [700, 1100], d: [600, 1300] },
  bed: { w: [1400, 2600], h: [300, 2200], d: [1000, 2500] },
};

export type Config = { w: number; h: number; d: number; facade: string; body: string; top: string; handle: string; options: string[] };

export const defaultConfig = (p: Product): Config => ({
  ...p.size,
  facade: p.finish.facade,
  body: p.finish.body,
  top: p.finish.top ?? "",
  handle: p.finish.handle,
  options: [],
});

/** Орієнтовна ціна конфігурації: розмір, оздоблення, ручки й опції відносно базової «від». */
export function configPrice(p: Product, c: Config) {
  const b = p.size;
  const area = p.kind === "table" || p.kind === "bed";
  const size = area
    ? Math.pow((c.w * c.d) / (b.w * b.d), 0.8)
    : (c.w / b.w) * Math.pow(c.h / b.h, 0.55) * Math.pow(c.d / b.d, 0.2);
  const f0 = finishById(FACADES, p.finish.facade).k;
  const f = finishById(FACADES, c.facade).k;
  const body = finishById(BODIES, c.body).k / finishById(BODIES, p.finish.body).k;
  let k = 0.55 * (f / f0) + 0.33 * body + 0.12;
  if (p.finish.top && c.top) k += 0.12 * (finishById(TOPS, c.top).k / finishById(TOPS, p.finish.top).k - 1);
  const doors = Math.max(1, Math.round(c.w / 500));
  const handles = (finishById(HANDLES, c.handle).k - finishById(HANDLES, p.finish.handle).k) * doors;
  const opts = 1 + 0.06 * c.options.length;
  return Math.max(Math.round(p.price * 0.35 / 100) * 100, Math.round((p.price * size * k * opts + handles) / 100) * 100);
}
