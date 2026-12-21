/* GlucoThali — dish database
 * Values are typical per-serving estimates for home-style Indian and Western preparations.
 * carbs / protein / fat / fibre in grams, gi = glycemic index of the carb part.
 * Western values are based on USDA FoodData Central and brand nutrition pages;
 * GI values come from the University of Sydney GI database (see Sources on the site).
 */
window.GT_DISHES = [
  // ---------------- Tamil Nadu ----------------
  { id:'idli', name:'Idli', region:'Tamil Nadu', emoji:'🍥', serving:'2 idlis (120 g)', carbs:28, protein:5, fat:1, fibre:2, gi:69 },
  { id:'masala-dosa', name:'Masala Dosa', region:'Tamil Nadu', emoji:'🥞', serving:'1 dosa (150 g)', carbs:48, protein:7, fat:12, fibre:4, gi:70 },
  { id:'plain-dosa', name:'Plain Dosa', region:'Tamil Nadu', emoji:'🥞', serving:'2 dosas (140 g)', carbs:44, protein:6, fat:8, fibre:3, gi:72 },
  { id:'ven-pongal', name:'Ven Pongal', region:'Tamil Nadu', emoji:'🍚', serving:'1 katori (200 g)', carbs:42, protein:8, fat:10, fibre:3, gi:65 },
  { id:'sambar', name:'Sambar', region:'Tamil Nadu', emoji:'🥘', serving:'1 katori (150 ml)', carbs:9, protein:4, fat:2, fibre:3, gi:35 },
  { id:'coconut-chutney', name:'Coconut Chutney', region:'Tamil Nadu', emoji:'🥥', serving:'2 tbsp (40 g)', carbs:3, protein:1, fat:5, fibre:1.5, gi:30 },
  { id:'rasam', name:'Rasam', region:'Tamil Nadu', emoji:'🍵', serving:'1 katori (150 ml)', carbs:4, protein:1, fat:1, fibre:1, gi:30 },
  { id:'curd-rice', name:'Curd Rice', region:'Tamil Nadu', emoji:'🍚', serving:'1 bowl (200 g)', carbs:38, protein:6, fat:6, fibre:2, gi:60 },
  { id:'lemon-rice', name:'Lemon Rice', region:'Tamil Nadu', emoji:'🍋', serving:'1 bowl (200 g)', carbs:46, protein:4, fat:10, fibre:2, gi:68 },
  { id:'upma', name:'Rava Upma', region:'Tamil Nadu', emoji:'🥣', serving:'1 bowl (200 g)', carbs:40, protein:7, fat:9, fibre:4, gi:66 },

  // ---------------- Kerala ----------------
  { id:'appam', name:'Appam', region:'Kerala', emoji:'🥞', serving:'1 appam (80 g)', carbs:24, protein:2, fat:2, fibre:1, gi:70 },
  { id:'veg-stew', name:'Vegetable Stew', region:'Kerala', emoji:'🥥', serving:'1 katori (200 ml)', carbs:14, protein:4, fat:9, fibre:3, gi:45 },
  { id:'puttu', name:'Puttu', region:'Kerala', emoji:'🥂', serving:'1 puttu (150 g)', carbs:42, protein:5, fat:4, fibre:4, gi:60 },
  { id:'kadala-curry', name:'Kadala Curry', region:'Kerala', emoji:'🥘', serving:'1 katori (180 g)', carbs:14, protein:7, fat:7, fibre:5, gi:30 },
  { id:'kerala-parotta', name:'Kerala Parotta', region:'Kerala', emoji:'🫓', serving:'1 parotta (100 g)', carbs:44, protein:7, fat:14, fibre:2, gi:72 },
  { id:'avial', name:'Avial', region:'Kerala', emoji:'🥗', serving:'1 katori (150 g)', carbs:12, protein:3, fat:8, fibre:5, gi:30 },
  { id:'fish-curry', name:'Fish Curry', region:'Kerala', emoji:'🐟', serving:'1 katori (180 g)', carbs:6, protein:16, fat:8, fibre:1, gi:20 },
  { id:'sadya-rice', name:'Sadya Rice', region:'Kerala', emoji:'🍚', serving:'1.5 cups (150 g)', carbs:60, protein:6, fat:1, fibre:2, gi:73,
    swap:{ to:'brown-rice', units:1.5, label:'Swap the rice for red rice / brown rice', why:'The classic sadya swap: more fibre, slower release.' } },
  { id:'payasam', name:'Payasam', region:'Kerala', emoji:'🍮', serving:'1 small bowl (150 ml)', carbs:34, protein:3, fat:7, fibre:1, gi:65, sugar:true },
  { id:'banana-chips', name:'Banana Chips', region:'Kerala', emoji:'🍌', serving:'1 handful (40 g)', carbs:20, protein:1, fat:14, fibre:2, gi:55 },

  // ---------------- Karnataka ----------------
  { id:'ragi-mudde', name:'Ragi Mudde', region:'Karnataka', emoji:'🟤', serving:'1 ball (120 g)', carbs:38, protein:5, fat:1, fibre:5, gi:58 },
  { id:'bisi-bele-bath', name:'Bisi Bele Bath', region:'Karnataka', emoji:'🍲', serving:'1 bowl (220 g)', carbs:48, protein:9, fat:10, fibre:5, gi:63 },
  { id:'akki-roti', name:'Akki Roti', region:'Karnataka', emoji:'🫓', serving:'1 roti (100 g)', carbs:32, protein:4, fat:5, fibre:3, gi:68 },
  { id:'neer-dosa', name:'Neer Dosa', region:'Karnataka', emoji:'🥞', serving:'3 dosas (150 g)', carbs:40, protein:3, fat:4, fibre:2, gi:74 },

  // ---------------- Punjabi / North ----------------
  { id:'rajma', name:'Rajma', region:'Punjabi', emoji:'🫘', serving:'1 katori (200 g)', carbs:22, protein:11, fat:5, fibre:8, gi:35 },
  { id:'chole', name:'Chole', region:'Punjabi', emoji:'🫘', serving:'1 katori (200 g)', carbs:28, protein:10, fat:7, fibre:8, gi:40 },
  { id:'dal-makhani', name:'Dal Makhani', region:'Punjabi', emoji:'🥣', serving:'1 katori (180 g)', carbs:18, protein:9, fat:12, fibre:6, gi:35 },
  { id:'dal-tadka', name:'Dal Tadka', region:'Punjabi', emoji:'🥣', serving:'1 katori (180 g)', carbs:16, protein:8, fat:6, fibre:3, gi:32 },
  { id:'palak-paneer', name:'Palak Paneer', region:'Punjabi', emoji:'🥬', serving:'1 katori (180 g)', carbs:9, protein:12, fat:16, fibre:3, gi:25 },
  { id:'butter-chicken', name:'Butter Chicken', region:'Punjabi', emoji:'🍗', serving:'1 katori (180 g)', carbs:10, protein:20, fat:16, fibre:1, gi:25 },
  { id:'paneer-tikka', name:'Paneer Tikka', region:'Punjabi', emoji:'🧀', serving:'4 pieces (120 g)', carbs:6, protein:18, fat:14, fibre:1, gi:20 },
  { id:'jeera-aloo', name:'Jeera Aloo', region:'Punjabi', emoji:'🥔', serving:'1 katori (150 g)', carbs:28, protein:3, fat:9, fibre:3, gi:75 },
  { id:'butter-naan', name:'Butter Naan', region:'Punjabi', emoji:'🫓', serving:'1 naan (90 g)', carbs:48, protein:8, fat:12, fibre:2, gi:78,
    swap:{ to:'roti', units:2, label:'Swap naan for 2 whole-wheat rotis', why:'No maida, more fibre — the same scoop, a gentler curve.' } },
  { id:'tandoori-roti', name:'Tandoori Roti', region:'Punjabi', emoji:'🫓', serving:'1 roti (60 g)', carbs:32, protein:5, fat:3, fibre:4, gi:60 },
  { id:'aloo-paratha', name:'Aloo Paratha', region:'Punjabi', emoji:'🫓', serving:'1 paratha (120 g)', carbs:42, protein:7, fat:16, fibre:4, gi:68 },
  { id:'lassi', name:'Sweet Lassi', region:'Punjabi', emoji:'🥛', serving:'1 glass (250 ml)', carbs:24, protein:6, fat:4, fibre:0, gi:55, sugar:true,
    swap:{ to:'chaas', label:'Swap sweet lassi for salted chaas', why:'Same cool drink, without the sugar hit.' } },
  { id:'gulab-jamun', name:'Gulab Jamun', region:'Punjabi', emoji:'🍮', serving:'2 pieces (80 g)', carbs:46, protein:4, fat:12, fibre:1, gi:78, sugar:true },
  { id:'jalebi', name:'Jalebi', region:'Punjabi', emoji:'🍥', serving:'2 pieces (100 g)', carbs:60, protein:2, fat:14, fibre:0.5, gi:80, sugar:true },
  { id:'puri', name:'Puri', region:'Punjabi', emoji:'🫓', serving:'2 puris (60 g)', carbs:24, protein:3, fat:12, fibre:2, gi:76,
    swap:{ to:'roti', units:2, label:'Swap puri for 2 phulkas', why:'Deep-fried maida becomes soft whole-wheat.' } },

  // ---------------- Bengali ----------------
  { id:'shukto', name:'Shukto', region:'Bengali', emoji:'🥗', serving:'1 katori (150 g)', carbs:12, protein:3, fat:7, fibre:4, gi:30 },
  { id:'cholar-dal', name:'Cholar Dal', region:'Bengali', emoji:'🥣', serving:'1 katori (180 g)', carbs:20, protein:8, fat:6, fibre:6, gi:32 },
  { id:'aloo-posto', name:'Aloo Posto', region:'Bengali', emoji:'🥔', serving:'1 katori (150 g)', carbs:18, protein:3, fat:10, fibre:3, gi:65 },
  { id:'machher-jhol', name:'Machher Jhol', region:'Bengali', emoji:'🐟', serving:'1 katori (180 g)', carbs:5, protein:18, fat:8, fibre:1, gi:20 },
  { id:'mishti-doi', name:'Mishti Doi', region:'Bengali', emoji:'🍮', serving:'1 cup (100 g)', carbs:18, protein:5, fat:4, fibre:0, gi:50, sugar:true },
  { id:'rosogolla', name:'Rosogolla', region:'Bengali', emoji:'⚪', serving:'2 pieces (100 g)', carbs:38, protein:3, fat:3, fibre:0, gi:80, sugar:true },
  { id:'kochuri', name:'Kochuri', region:'Bengali', emoji:'🫓', serving:'1 kochuri (80 g)', carbs:34, protein:5, fat:12, fibre:3, gi:72,
    swap:{ to:'roti', units:2, label:'Swap kochuri for 2 whole-wheat rotis', why:'Maida and deep-frying become simple whole wheat.' } },
  { id:'luchi', name:'Luchi', region:'Bengali', emoji:'🫓', serving:'2 luchis (60 g)', carbs:32, protein:4, fat:14, fibre:1.5, gi:78,
    swap:{ to:'roti', units:2, label:'Swap luchi for 2 whole-wheat rotis', why:'Skip the maida and the oil.' } },

  // ---------------- Gujarati ----------------
  { id:'dhokla', name:'Dhokla', region:'Gujarati', emoji:'🟡', serving:'2 pieces (100 g)', carbs:22, protein:7, fat:4, fibre:4, gi:45 },
  { id:'thepla', name:'Methi Thepla', region:'Gujarati', emoji:'🫓', serving:'2 theplas (100 g)', carbs:30, protein:6, fat:8, fibre:5, gi:52 },
  { id:'undhiyu', name:'Undhiyu', region:'Gujarati', emoji:'🍲', serving:'1 katori (180 g)', carbs:18, protein:5, fat:10, fibre:6, gi:40 },
  { id:'gujarati-kadhi', name:'Gujarati Kadhi', region:'Gujarati', emoji:'🥣', serving:'1 katori (180 ml)', carbs:10, protein:5, fat:5, fibre:1, gi:35 },
  { id:'khichdi', name:'Moong Dal Khichdi', region:'Gujarati', emoji:'🍲', serving:'1 bowl (220 g)', carbs:38, protein:9, fat:4, fibre:4, gi:55 },
  { id:'handvo', name:'Handvo', region:'Gujarati', emoji:'🟫', serving:'1 slice (100 g)', carbs:24, protein:7, fat:7, fibre:4, gi:48 },
  { id:'shrikhand', name:'Shrikhand', region:'Gujarati', emoji:'🍨', serving:'1 katori (100 g)', carbs:32, protein:6, fat:7, fibre:0, gi:58, sugar:true },

  // ---------------- Maharashtrian ----------------
  { id:'puran-poli', name:'Puran Poli', region:'Maharashtrian', emoji:'🫓', serving:'1 poli (100 g)', carbs:52, protein:7, fat:12, fibre:5, gi:65 },
  { id:'misal-pav', name:'Misal Pav', region:'Maharashtrian', emoji:'🍛', serving:'1 plate (2 pav)', carbs:50, protein:13, fat:12, fibre:9, gi:58 },
  { id:'vada-pav', name:'Vada Pav', region:'Maharashtrian', emoji:'🍔', serving:'1 vada pav (150 g)', carbs:44, protein:8, fat:14, fibre:3, gi:75 },
  { id:'sabudana-khichdi', name:'Sabudana Khichdi', region:'Maharashtrian', emoji:'⚪', serving:'1 bowl (200 g)', carbs:52, protein:3, fat:10, fibre:2, gi:80,
    swap:{ to:'khichdi', label:'Swap sabudana for moong-dal khichdi', why:'Tapioca pearls hit hard. Moong dal is slow and filling.' } },
  { id:'jowar-bhakri', name:'Jowar Bhakri', region:'Maharashtrian', emoji:'🟤', serving:'1 bhakri (80 g)', carbs:34, protein:5, fat:2, fibre:4, gi:55 },
  { id:'bhature', name:'Chole Bhature', region:'Punjabi', emoji:'🍛', serving:'1 plate (1 bhatura + chole)', carbs:62, protein:13, fat:22, fibre:8, gi:70 },

  // ---------------- Pan-India staples, swaps & add-ons ----------------
  { id:'steamed-rice', name:'Steamed White Rice', region:'Pan-India', emoji:'🍚', serving:'1 cup (150 g)', carbs:45, protein:4, fat:0.5, fibre:1, gi:66,
    swap:{ to:'brown-rice', label:'Swap white rice for brown rice', why:'Whole grain: more fibre, slower release. Rice, still.' } },
  { id:'brown-rice', name:'Brown Rice', region:'Pan-India', emoji:'🌾', serving:'1 cup (150 g)', carbs:44, protein:5, fat:1, fibre:4, gi:50 },
  { id:'millet-rice', name:'Millet Rice (foxtail)', region:'Pan-India', emoji:'🌾', serving:'1 cup (150 g)', carbs:40, protein:6, fat:2, fibre:6, gi:45 },
  { id:'roti', name:'Whole-Wheat Roti', region:'Pan-India', emoji:'🫓', serving:'1 roti (40 g)', carbs:28, protein:5, fat:2, fibre:5, gi:52 },
  { id:'mixed-sabzi', name:'Mixed Sabzi', region:'Pan-India', emoji:'🥦', serving:'1 katori (150 g)', carbs:12, protein:3, fat:7, fibre:4, gi:30 },
  { id:'curd', name:'Curd (Dahi)', region:'Pan-India', emoji:'🥛', serving:'1 katori (100 g)', carbs:5, protein:5, fat:3, fibre:0, gi:35 },
  { id:'salad', name:'Kachumber Salad', region:'Pan-India', emoji:'🥗', serving:'1 plate (150 g)', carbs:5, protein:1, fat:0.3, fibre:2, gi:15 },
  { id:'chaas', name:'Salted Chaas (Buttermilk)', region:'Pan-India', emoji:'🥛', serving:'1 glass (250 ml)', carbs:5, protein:3, fat:1.5, fibre:0, gi:30 },
  { id:'filter-coffee', name:'Filter Coffee (with sugar)', region:'Tamil Nadu', emoji:'☕', serving:'1 tumbler (150 ml)', carbs:9, protein:2, fat:2, fibre:0, gi:60, sugar:true },
  { id:'chai', name:'Masala Chai (with sugar)', region:'Pan-India', emoji:'☕', serving:'1 cup (150 ml)', carbs:10, protein:2, fat:2, fibre:0, gi:60, sugar:true },

  // ---------------- Western ----------------
  // Per-serving values from USDA FoodData Central and brand nutrition pages.
  { id:'cheeseburger', name:'Cheeseburger', region:'Western', emoji:'🍔', serving:'1 burger (160 g)', carbs:31, protein:15, fat:13, fibre:2, gi:75,
    swap:{ to:'caesar-chicken-salad', label:'Swap the burger for a grilled chicken salad', why:'The bun and sauce carry most of the carbs. Chicken and greens barely move the line.' } },
  { id:'fries', name:'French Fries', region:'Western', emoji:'🍟', serving:'1 medium (110 g)', carbs:43, protein:5, fat:15, fibre:4, gi:63,
    swap:{ to:'side-salad', label:'Swap the fries for a side salad', why:'Potato fries release fast. Leaves and dressing add almost no sugar.' } },
  { id:'side-salad', name:'Side Salad', region:'Western', emoji:'🥗', serving:'1 bowl (150 g)', carbs:8, protein:2, fat:6, fibre:3, gi:15 },
  { id:'pepperoni-pizza', name:'Pepperoni Pizza', region:'Western', emoji:'🍕', serving:'1 slice (1/8 of a 12-inch pizza)', carbs:29, protein:11, fat:11, fibre:2, gi:60 },
  { id:'spaghetti-pomodoro', name:'Spaghetti with Tomato Sauce', region:'Western', emoji:'🍝', serving:'1 bowl (1 cup pasta + ½ cup sauce)', carbs:54, protein:10, fat:3, fibre:5, gi:49,
    swap:{ to:'wholewheat-pasta', label:'Swap white pasta for whole-wheat pasta', why:'More fibre, slower release. Same bowl, a gentler curve.' } },
  { id:'wholewheat-pasta', name:'Whole-Wheat Pasta with Sauce', region:'Western', emoji:'🍝', serving:'1 bowl (1 cup pasta + ½ cup sauce)', carbs:50, protein:12, fat:4, fibre:8, gi:42 },
  { id:'mac-and-cheese', name:'Macaroni and Cheese', region:'Western', emoji:'🧀', serving:'1 cup (200 g)', carbs:53, protein:20, fat:24, fibre:3, gi:49 },
  { id:'chicken-sandwich', name:'Fried Chicken Sandwich', region:'Western', emoji:'🥪', serving:'1 sandwich (200 g)', carbs:39, protein:17, fat:16, fibre:2, gi:75,
    swap:{ to:'caesar-chicken-salad', label:'Swap the fried chicken sandwich for a chicken salad', why:'You keep the chicken and lose most of the bun and batter.' } },
  { id:'full-english', name:'Full English Breakfast', region:'Western', emoji:'🍳', serving:'1 plate (2 eggs, bacon, sausage, toast, beans)', carbs:41, protein:42, fat:36, fibre:7, gi:65 },
  { id:'bagel-cream-cheese', name:'Bagel with Cream Cheese', region:'Western', emoji:'🥯', serving:'1 bagel + 2 tbsp cream cheese', carbs:57, protein:13, fat:11, fibre:2, gi:72 },
  { id:'turkey-sandwich', name:'Turkey & Cheese Sandwich', region:'Western', emoji:'🥪', serving:'1 sandwich (2 slices of bread)', carbs:32, protein:20, fat:10, fibre:2, gi:75,
    swap:{ to:'caesar-chicken-salad', label:'Swap the bread for a chicken salad', why:'The filling is fine. The white bread is what moves your sugar.' } },
  { id:'caesar-chicken-salad', name:'Chicken Caesar Salad', region:'Western', emoji:'🥗', serving:'1 bowl (350 g)', carbs:20, protein:30, fat:20, fibre:3, gi:55 },
  { id:'oatmeal-milk', name:'Oatmeal with Milk', region:'Western', emoji:'🥣', serving:'1 bowl (1 cup oats + milk)', carbs:39, protein:13, fat:8, fibre:3, gi:55,
    swap:{ to:'veggie-omelette', label:'Swap sweet oats for a veggie omelette', why:'Eggs and veg carry almost no carbs, so the line stays flat.' } },
  { id:'cornflakes-milk', name:'Cornflakes with Milk', region:'Western', emoji:'🥣', serving:'1 bowl (1 cup cereal + ½ cup milk)', carbs:31, protein:6, fat:4, fibre:1, gi:81, sugar:true,
    swap:{ to:'oatmeal-milk', label:'Swap cornflakes for oatmeal', why:'Oats are slower than cornflakes and bring more fibre and protein.' } },
  { id:'chocolate-chip-cookie', name:'Chocolate Chip Cookie', region:'Western', emoji:'🍪', serving:'1 cookie (30 g)', carbs:20, protein:2, fat:7, fibre:1, gi:65, sugar:true },
  { id:'cola', name:'Cola (regular)', region:'Western', emoji:'🥤', serving:'1 can (330 ml)', carbs:35, protein:0, fat:0, fibre:0, gi:63, sugar:true,
    swap:{ to:'sparkling-water', label:'Swap the cola for sparkling water or a diet drink', why:'A regular can holds about 9 teaspoons of sugar with nothing to slow it down.' } },
  { id:'sparkling-water', name:'Sparkling Water', region:'Western', emoji:'💧', serving:'1 glass (330 ml)', carbs:0, protein:0, fat:0, fibre:0, gi:0 },
  { id:'fish-and-chips', name:'Fish and Chips', region:'Western', emoji:'🐟', serving:'1 plate (1 battered fish + chips)', carbs:60, protein:35, fat:35, fibre:5, gi:63,
    swap:{ to:'grilled-salmon-veg', label:'Swap fried fish & chips for grilled fish & greens', why:'Grilled fish keeps the protein and drops the batter and the chips.' } },
  { id:'grilled-salmon-veg', name:'Grilled Fish with Greens', region:'Western', emoji:'🐟', serving:'1 fillet + greens (250 g)', carbs:12, protein:30, fat:18, fibre:4, gi:30 },
  { id:'avocado-toast', name:'Avocado Toast', region:'Western', emoji:'🥑', serving:'1 toast + ½ avocado', carbs:30, protein:8, fat:18, fibre:7, gi:60 },
  { id:'chicken-burrito', name:'Chicken Burrito', region:'Western', emoji:'🌯', serving:'1 burrito (350 g)', carbs:55, protein:30, fat:20, fibre:7, gi:58 },
  { id:'pancakes', name:'Pancakes with Syrup', region:'Western', emoji:'🥞', serving:'3 pancakes + syrup (170 g)', carbs:60, protein:8, fat:10, fibre:2, gi:67, sugar:true,
    swap:{ to:'veggie-omelette', label:'Swap pancakes & syrup for a veggie omelette', why:'Syrup hits fast. Eggs and veg carry almost no carbs.' } },
  { id:'veggie-omelette', name:'Veggie Omelette', region:'Western', emoji:'🍳', serving:'3-egg omelette with veg (200 g)', carbs:6, protein:18, fat:16, fibre:2, gi:20 },
  { id:'baked-beans', name:'Baked Beans', region:'Western', emoji:'🫘', serving:'½ cup (130 g)', carbs:21, protein:7, fat:1, fibre:7, gi:40 },

  // ---------------- World cuisines ----------------
  // Typical per-serving values from USDA FoodData Central / standard recipe tables;
  // GI values from the University of Sydney GI database where tested.

  // ---- Chinese ----
  { id:'jasmine-rice', name:'Jasmine Rice', region:'Chinese', emoji:'🍚', serving:'1 cup (150 g)', carbs:45, protein:4, fat:0.5, fibre:1, gi:73,
    swap:{ to:'brown-rice', units:1, label:'Swap jasmine rice for brown rice', why:'Whole grain: more fibre, a slower release.' } },
  { id:'egg-fried-rice', name:'Egg Fried Rice', region:'Chinese', emoji:'🍚', serving:'1 bowl (250 g)', carbs:48, protein:10, fat:12, fibre:2, gi:68 },
  { id:'chow-mein', name:'Chicken Chow Mein', region:'Chinese', emoji:'🍜', serving:'1 plate (300 g)', carbs:52, protein:18, fat:16, fibre:4, gi:55 },
  { id:'veg-manchurian', name:'Veg Manchurian', region:'Chinese', emoji:'🥡', serving:'6 balls (180 g)', carbs:38, protein:6, fat:14, fibre:3, gi:60 },
  { id:'chili-chicken', name:'Chilli Chicken', region:'Chinese', emoji:'🍗', serving:'1 plate (200 g)', carbs:22, protein:24, fat:15, fibre:2, gi:45 },
  { id:'dim-sum-dumplings', name:'Steamed Dumplings', region:'Chinese', emoji:'🥟', serving:'4 pieces (120 g)', carbs:28, protein:10, fat:6, fibre:3, gi:50 },
  { id:'spring-rolls', name:'Veg Spring Rolls', region:'Chinese', emoji:'🥢', serving:'2 rolls (100 g)', carbs:26, protein:4, fat:12, fibre:2, gi:60 },
  { id:'kung-pao-chicken', name:'Kung Pao Chicken', region:'Chinese', emoji:'🥜', serving:'1 bowl (220 g)', carbs:20, protein:22, fat:14, fibre:3, gi:40 },
  { id:'hot-sour-soup', name:'Hot & Sour Soup', region:'Chinese', emoji:'🍲', serving:'1 bowl (300 ml)', carbs:12, protein:6, fat:4, fibre:1, gi:35 },

  // ---- Japanese ----
  { id:'sushi-salmon-rolls', name:'Salmon Sushi Rolls', region:'Japanese', emoji:'🍣', serving:'6 pieces (180 g)', carbs:38, protein:12, fat:6, fibre:2, gi:68 },
  { id:'ramen', name:'Ramen (Shoyu)', region:'Japanese', emoji:'🍜', serving:'1 bowl (450 ml)', carbs:54, protein:18, fat:16, fibre:4, gi:55 },
  { id:'chicken-teriyaki-don', name:'Chicken Teriyaki Rice Bowl', region:'Japanese', emoji:'🍱', serving:'1 bowl (400 g)', carbs:62, protein:24, fat:10, fibre:2, gi:65 },
  { id:'miso-soup', name:'Miso Soup', region:'Japanese', emoji:'🥣', serving:'1 bowl (200 ml)', carbs:5, protein:3, fat:1.5, fibre:1, gi:30 },
  { id:'edamame', name:'Edamame', region:'Japanese', emoji:'🫛', serving:'1 cup (150 g)', carbs:13, protein:18, fat:8, fibre:8, gi:18 },
  { id:'tempura', name:'Vegetable Tempura', region:'Japanese', emoji:'🍤', serving:'6 pieces (150 g)', carbs:30, protein:10, fat:16, fibre:2, gi:60 },

  // ---- Korean ----
  { id:'bibimbap', name:'Bibimbap', region:'Korean', emoji:'🍲', serving:'1 bowl (450 g)', carbs:62, protein:22, fat:16, fibre:5, gi:60 },
  { id:'kimchi', name:'Kimchi', region:'Korean', emoji:'🥬', serving:'½ cup (75 g)', carbs:4, protein:1, fat:0.2, fibre:2, gi:20 },
  { id:'korean-fried-chicken', name:'Korean Fried Chicken', region:'Korean', emoji:'🍗', serving:'4 pieces (200 g)', carbs:26, protein:28, fat:20, fibre:1, gi:65 },
  { id:'tteokbokki', name:'Tteokbokki', region:'Korean', emoji:'🌶️', serving:'1 plate (250 g)', carbs:58, protein:10, fat:10, fibre:3, gi:75 },
  { id:'kimbap', name:'Kimbap', region:'Korean', emoji:'🍙', serving:'1 roll (250 g)', carbs:42, protein:12, fat:10, fibre:3, gi:65 },

  // ---- Thai & Vietnamese ----
  { id:'pad-thai', name:'Pad Thai', region:'Thai & Vietnamese', emoji:'🍜', serving:'1 plate (300 g)', carbs:55, protein:18, fat:18, fibre:3, gi:55 },
  { id:'green-curry-chicken', name:'Thai Green Curry', region:'Thai & Vietnamese', emoji:'🍛', serving:'1 bowl (250 ml)', carbs:14, protein:20, fat:18, fibre:3, gi:36 },
  { id:'thai-fried-rice', name:'Thai Pineapple Fried Rice', region:'Thai & Vietnamese', emoji:'🍍', serving:'1 bowl (250 g)', carbs:52, protein:10, fat:14, fibre:3, gi:65 },
  { id:'tom-yum-soup', name:'Tom Yum Soup', region:'Thai & Vietnamese', emoji:'🍲', serving:'1 bowl (300 ml)', carbs:8, protein:10, fat:5, fibre:1, gi:30 },
  { id:'mango-sticky-rice', name:'Mango Sticky Rice', region:'Thai & Vietnamese', emoji:'🥭', serving:'1 plate (200 g)', carbs:55, protein:5, fat:12, fibre:2, gi:68, sugar:true },
  { id:'som-tam', name:'Som Tam (Papaya Salad)', region:'Thai & Vietnamese', emoji:'🥗', serving:'1 plate (150 g)', carbs:12, protein:2, fat:4, fibre:4, gi:30 },
  { id:'pho', name:'Beef Pho', region:'Thai & Vietnamese', emoji:'🍜', serving:'1 bowl (500 ml)', carbs:52, protein:22, fat:8, fibre:3, gi:60 },
  { id:'banh-mi', name:'Banh Mi', region:'Thai & Vietnamese', emoji:'🥖', serving:'1 sandwich (250 g)', carbs:48, protein:20, fat:12, fibre:3, gi:70 },

  // ---- Middle Eastern ----
  { id:'falafel', name:'Falafel', region:'Middle Eastern', emoji:'🧆', serving:'4 pieces (120 g)', carbs:22, protein:9, fat:14, fibre:5, gi:35 },
  { id:'hummus', name:'Hummus', region:'Middle Eastern', emoji:'🥣', serving:'½ cup (120 g)', carbs:18, protein:10, fat:14, fibre:7, gi:25 },
  { id:'shawarma-wrap', name:'Chicken Shawarma Wrap', region:'Middle Eastern', emoji:'🌯', serving:'1 wrap (300 g)', carbs:52, protein:28, fat:18, fibre:4, gi:60,
    swap:{ to:'chicken-shawarma-plate', units:1, label:'Swap the wrap for a shawarma plate (no bread)', why:'Keep the chicken and salad, drop the flatbread.' } },
  { id:'chicken-shawarma-plate', name:'Chicken Shawarma Plate', region:'Middle Eastern', emoji:'🍗', serving:'1 plate (300 g)', carbs:12, protein:35, fat:16, fibre:3, gi:25 },
  { id:'tabbouleh', name:'Tabbouleh', region:'Middle Eastern', emoji:'🥗', serving:'1 cup (150 g)', carbs:22, protein:3, fat:9, fibre:5, gi:45 },
  { id:'fattoush', name:'Fattoush', region:'Middle Eastern', emoji:'🥗', serving:'1 bowl (200 g)', carbs:18, protein:3, fat:10, fibre:4, gi:40 },
  { id:'baklava', name:'Baklava', region:'Middle Eastern', emoji:'🍯', serving:'2 pieces (80 g)', carbs:36, protein:5, fat:18, fibre:2, gi:60, sugar:true },
  { id:'shakshuka', name:'Shakshuka', region:'Middle Eastern', emoji:'🍳', serving:'2 eggs (250 g)', carbs:14, protein:16, fat:16, fibre:4, gi:35 },
  { id:'mujadara', name:'Mujadara (Lentils & Rice)', region:'Middle Eastern', emoji:'🫘', serving:'1 bowl (250 g)', carbs:52, protein:14, fat:10, fibre:8, gi:45 },

  // ---- Mediterranean ----
  { id:'greek-salad', name:'Greek Salad', region:'Mediterranean', emoji:'🥗', serving:'1 bowl (250 g)', carbs:10, protein:4, fat:16, fibre:3, gi:20 },
  { id:'souvlaki-pita', name:'Chicken Souvlaki in Pita', region:'Mediterranean', emoji:'🥙', serving:'1 pita (280 g)', carbs:44, protein:30, fat:16, fibre:3, gi:60,
    swap:{ to:'souvlaki-plate', units:1, label:'Swap the pita for a souvlaki plate', why:'Same chicken and salad, without the bread.' } },
  { id:'souvlaki-plate', name:'Chicken Souvlaki Plate', region:'Mediterranean', emoji:'🍢', serving:'2 skewers + salad (300 g)', carbs:12, protein:36, fat:12, fibre:4, gi:25 },
  { id:'moussaka', name:'Moussaka', region:'Mediterranean', emoji:'🍆', serving:'1 portion (300 g)', carbs:28, protein:16, fat:22, fibre:4, gi:45 },
  { id:'tzatziki', name:'Tzatziki', region:'Mediterranean', emoji:'🥒', serving:'½ cup (120 g)', carbs:6, protein:3, fat:5, fibre:0.5, gi:20 },
  { id:'gyros-pita', name:'Pork Gyros in Pita', region:'Mediterranean', emoji:'🥙', serving:'1 pita (300 g)', carbs:50, protein:26, fat:20, fibre:3, gi:60,
    swap:{ to:'souvlaki-plate', units:1, label:'Swap the gyros pita for a chicken souvlaki plate', why:'Grilled meat and salad instead of bread and fried meat.' } },
  { id:'greek-yogurt-honey', name:'Greek Yogurt with Honey', region:'Mediterranean', emoji:'🍯', serving:'1 bowl (170 g)', carbs:20, protein:15, fat:5, fibre:0, gi:50, sugar:true },

  // ---- Mexican & Latin American ----
  { id:'tacos', name:'Carne Asada Tacos', region:'Mexican & Latin', emoji:'🌮', serving:'2 tacos (200 g)', carbs:34, protein:20, fat:12, fibre:4, gi:50 },
  { id:'quesadilla', name:'Cheese Quesadilla', region:'Mexican & Latin', emoji:'🫓', serving:'1 quesadilla (180 g)', carbs:34, protein:16, fat:18, fibre:2, gi:60 },
  { id:'guacamole', name:'Guacamole', region:'Mexican & Latin', emoji:'🥑', serving:'½ cup (120 g)', carbs:9, protein:2, fat:15, fibre:6, gi:15 },
  { id:'tortilla-chips', name:'Tortilla Chips', region:'Mexican & Latin', emoji:'🌽', serving:'1 handful (50 g)', carbs:22, protein:3, fat:12, fibre:2, gi:70 },
  { id:'rice-and-beans', name:'Rice and Beans', region:'Mexican & Latin', emoji:'🍚', serving:'1 bowl (300 g)', carbs:58, protein:14, fat:8, fibre:9, gi:50 },
  { id:'arepa', name:'Arepa with Cheese', region:'Mexican & Latin', emoji:'🫓', serving:'1 arepa (180 g)', carbs:38, protein:10, fat:10, fibre:3, gi:65 },
  { id:'elote', name:'Elote (Mexican Street Corn)', region:'Mexican & Latin', emoji:'🌽', serving:'1 cob (180 g)', carbs:28, protein:5, fat:6, fibre:4, gi:55 },
  { id:'empanada', name:'Beef Empanada', region:'Mexican & Latin', emoji:'🥟', serving:'1 empanada (120 g)', carbs:28, protein:8, fat:14, fibre:2, gi:60 },
  { id:'churros', name:'Churros with Sugar', region:'Mexican & Latin', emoji:'🍩', serving:'2 churros (90 g)', carbs:34, protein:4, fat:14, fibre:1, gi:72, sugar:true },

  // ---- African ----
  { id:'injera-doro-wot', name:'Injera with Doro Wot', region:'African', emoji:'🍛', serving:'1 plate (400 g)', carbs:55, protein:22, fat:14, fibre:7, gi:55 },
  { id:'jollof-rice', name:'Jollof Rice', region:'African', emoji:'🍚', serving:'1 bowl (300 g)', carbs:58, protein:8, fat:12, fibre:3, gi:65 },
  { id:'fufu-egusi', name:'Fufu with Egusi Soup', region:'African', emoji:'🍲', serving:'1 plate (450 g)', carbs:60, protein:16, fat:22, fibre:6, gi:65 },
  { id:'suya', name:'Suya (Beef Skewers)', region:'African', emoji:'🍢', serving:'2 skewers (120 g)', carbs:6, protein:28, fat:14, fibre:1, gi:25 },
  { id:'moroccan-tagine', name:'Chicken Tagine', region:'African', emoji:'🍲', serving:'1 bowl (300 g)', carbs:28, protein:26, fat:14, fibre:5, gi:45 },
  { id:'couscous-veg', name:'Vegetable Couscous', region:'African', emoji:'🥣', serving:'1 bowl (300 g)', carbs:54, protein:10, fat:8, fibre:6, gi:60 },

  // ---- European ----
  { id:'risotto', name:'Mushroom Risotto', region:'European', emoji:'🍚', serving:'1 bowl (300 g)', carbs:52, protein:10, fat:12, fibre:2, gi:60 },
  { id:'lasagna', name:'Beef Lasagna', region:'European', emoji:'🍝', serving:'1 piece (300 g)', carbs:42, protein:22, fat:20, fibre:4, gi:50 },
  { id:'minestrone-soup', name:'Minestrone Soup', region:'European', emoji:'🍲', serving:'1 bowl (350 ml)', carbs:20, protein:7, fat:5, fibre:5, gi:40 },
  { id:'croissant', name:'Butter Croissant', region:'European', emoji:'🥐', serving:'1 croissant (70 g)', carbs:26, protein:5, fat:12, fibre:1, gi:67 },
  { id:'tiramisu', name:'Tiramisu', region:'European', emoji:'🍰', serving:'1 slice (120 g)', carbs:30, protein:5, fat:18, fibre:1, gi:50, sugar:true },
  { id:'roast-dinner', name:'Roast Chicken Dinner', region:'European', emoji:'🍗', serving:'1 plate (450 g)', carbs:55, protein:38, fat:24, fibre:6, gi:60 },
  { id:'shepherds-pie', name:'Shepherd’s Pie', region:'European', emoji:'🥧', serving:'1 portion (350 g)', carbs:42, protein:24, fat:20, fibre:4, gi:55 }
];

/* Estimated total sugars per serving, in grams (added sugar plus natural milk,
 * fruit and vegetable sugars). These are recipe-based estimates, not lab labels. */
window.GT_SUGARS = {
  'idli':0.5, 'masala-dosa':3, 'plain-dosa':1, 'ven-pongal':1, 'sambar':2, 'coconut-chutney':1, 'rasam':1, 'curd-rice':5, 'lemon-rice':1, 'upma':2,
  'appam':1, 'veg-stew':4, 'puttu':1, 'kadala-curry':2, 'kerala-parotta':2, 'avial':3, 'fish-curry':2, 'sadya-rice':0.5, 'payasam':24, 'banana-chips':5,
  'ragi-mudde':0.3, 'bisi-bele-bath':3, 'akki-roti':1, 'neer-dosa':1,
  'rajma':3, 'chole':3, 'dal-makhani':3, 'dal-tadka':2, 'palak-paneer':3, 'butter-chicken':6, 'paneer-tikka':2, 'jeera-aloo':2, 'butter-naan':3, 'tandoori-roti':1, 'aloo-paratha':2,
  'lassi':22, 'gulab-jamun':34, 'jalebi':44, 'puri':0.5,
  'shukto':3, 'cholar-dal':3, 'aloo-posto':2, 'machher-jhol':1, 'mishti-doi':16, 'rosogolla':32, 'kochuri':1, 'luchi':1,
  'dhokla':2, 'thepla':2, 'undhiyu':4, 'gujarati-kadhi':5, 'khichdi':2, 'handvo':2, 'shrikhand':26,
  'puran-poli':24, 'misal-pav':5, 'vada-pav':4, 'sabudana-khichdi':2, 'jowar-bhakri':0.5, 'bhature':4,
  'steamed-rice':0.2, 'brown-rice':0.5, 'millet-rice':0.5, 'roti':1, 'mixed-sabzi':3, 'curd':5, 'salad':3, 'chaas':5, 'filter-coffee':8, 'chai':8,
  'cheeseburger':7, 'fries':0.5, 'side-salad':3, 'pepperoni-pizza':4, 'spaghetti-pomodoro':8, 'wholewheat-pasta':7, 'mac-and-cheese':7, 'chicken-sandwich':6, 'full-english':8,
  'bagel-cream-cheese':7, 'turkey-sandwich':5, 'caesar-chicken-salad':4, 'oatmeal-milk':12, 'cornflakes-milk':16, 'chocolate-chip-cookie':12, 'cola':35, 'sparkling-water':0,
  'fish-and-chips':1, 'grilled-salmon-veg':4, 'avocado-toast':2, 'chicken-burrito':4, 'pancakes':28, 'veggie-omelette':3, 'baked-beans':8,
  'jasmine-rice':0.2, 'egg-fried-rice':2, 'chow-mein':6, 'veg-manchurian':6, 'chili-chicken':5, 'dim-sum-dumplings':2, 'spring-rolls':4, 'kung-pao-chicken':5, 'hot-sour-soup':3,
  'sushi-salmon-rolls':6, 'ramen':5, 'chicken-teriyaki-don':10, 'miso-soup':2, 'edamame':2, 'tempura':3,
  'bibimbap':5, 'kimchi':2, 'korean-fried-chicken':6, 'tteokbokki':12, 'kimbap':5,
  'pad-thai':12, 'green-curry-chicken':5, 'thai-fried-rice':9, 'tom-yum-soup':3, 'mango-sticky-rice':32, 'som-tam':8, 'pho':4, 'banh-mi':6,
  'falafel':2, 'hummus':3, 'shawarma-wrap':6, 'chicken-shawarma-plate':4, 'tabbouleh':3, 'fattoush':4, 'baklava':24, 'shakshuka':6, 'mujadara':3,
  'greek-salad':5, 'souvlaki-pita':5, 'souvlaki-plate':4, 'moussaka':7, 'tzatziki':4, 'gyros-pita':6, 'greek-yogurt-honey':15,
  'tacos':3, 'quesadilla':2, 'guacamole':2, 'tortilla-chips':1, 'rice-and-beans':3, 'arepa':3, 'elote':5, 'empanada':2, 'churros':20,
  'injera-doro-wot':4, 'jollof-rice':6, 'fufu-egusi':5, 'suya':2, 'moroccan-tagine':10, 'couscous-veg':5,
  'risotto':3, 'lasagna':8, 'minestrone-soup':5, 'croissant':7, 'tiramisu':22, 'roast-dinner':10, 'shepherds-pie':6
};
window.GT_DISHES.forEach(d => { if (window.GT_SUGARS[d.id] != null) d.sugars = window.GT_SUGARS[d.id]; });

window.GT_REGIONS = ['Tamil Nadu','Kerala','Karnataka','Punjabi','Bengali','Gujarati','Maharashtrian','Pan-India','Western','Chinese','Japanese','Korean','Thai & Vietnamese','Middle Eastern','Mediterranean','Mexican & Latin','African','European'];

window.GT_PRESETS = [
  { id:'idli-sambar', name:'Idli-Sambar', tagline:'The 8 a.m. classic', items:[{id:'idli',units:1.5},{id:'sambar',units:1},{id:'coconut-chutney',units:1}] },
  { id:'rajma-chawal', name:'Rajma-Chawal', tagline:'Sunday lunch, tested', items:[{id:'rajma',units:1},{id:'steamed-rice',units:1},{id:'curd',units:1}] },
  { id:'sadya', name:'Kerala Sadya', tagline:'Onam feast on a plate', items:[{id:'sadya-rice',units:1},{id:'avial',units:1},{id:'fish-curry',units:1},{id:'payasam',units:1}] },
  { id:'punjabi', name:'Punjabi Thali', tagline:'Dal makhani + naan', items:[{id:'butter-naan',units:1},{id:'dal-makhani',units:1},{id:'steamed-rice',units:0.5}] },
  { id:'gujarati', name:'Gujarati Thali', tagline:'Dhokla, thepla, kadhi', items:[{id:'dhokla',units:1},{id:'thepla',units:1},{id:'gujarati-kadhi',units:1}] },
  { id:'bengali', name:'Bengali Machh-Bhaat', tagline:'Fish, rice, rosogolla', items:[{id:'steamed-rice',units:1},{id:'machher-jhol',units:1},{id:'shukto',units:1},{id:'rosogolla',units:1}] },
  { id:'misal', name:'Misal Pav', tagline:'Street food, spicy', items:[{id:'misal-pav',units:1},{id:'chaas',units:1}] },
  { id:'burger-fries', name:'Burger & Fries', tagline:'The drive-through', items:[{id:'cheeseburger',units:1},{id:'fries',units:1},{id:'cola',units:1}] },
  { id:'full-english', name:'Full English', tagline:'Fry-up on a plate', items:[{id:'full-english',units:1}] },
  { id:'pasta-bowl', name:'Pasta Bowl', tagline:'Spaghetti + chicken salad', items:[{id:'spaghetti-pomodoro',units:1},{id:'caesar-chicken-salad',units:1}] },
  { id:'burrito', name:'Chicken Burrito', tagline:'Lunch on the go', items:[{id:'chicken-burrito',units:1},{id:'side-salad',units:1},{id:'cola',units:1}] },
  { id:'sushi-set', name:'Sushi & Miso', tagline:'Rolls, soup, edamame', items:[{id:'sushi-salmon-rolls',units:1},{id:'miso-soup',units:1},{id:'edamame',units:1}] },
  { id:'bibimbap-bowl', name:'Bibimbap Bowl', tagline:'Rice, veg, egg, kimchi', items:[{id:'bibimbap',units:1},{id:'kimchi',units:1}] },
  { id:'shawarma-night', name:'Shawarma Night', tagline:'Wrap, hummus, salad', items:[{id:'shawarma-wrap',units:1},{id:'hummus',units:1},{id:'fattoush',units:1}] },
  { id:'taco-night', name:'Taco Night', tagline:'Tacos, guac, elote', items:[{id:'tacos',units:1},{id:'guacamole',units:1},{id:'elote',units:1}] },
  { id:'jollof-suya', name:'Jollof & Suya', tagline:'West African classic', items:[{id:'jollof-rice',units:1},{id:'suya',units:1}] },
  { id:'pho-bowl', name:'Pho Bowl', tagline:'Beef pho + spring rolls', items:[{id:'pho',units:1},{id:'spring-rolls',units:1}] }
];

/* Demo CGM export: 3 days of readings (mg/dL), so visitors can try personalisation in one click. */
window.GT_SAMPLE_CGM = `timestamp,glucose_mg_dl
2026-12-17 07:00,96
2026-12-17 07:30,93
2026-12-17 08:00,95
2026-12-17 08:30,118
2026-12-17 09:00,164
2026-12-17 09:30,152
2026-12-17 10:00,121
2026-12-17 10:30,103
2026-12-17 11:00,97
2026-12-17 13:00,98
2026-12-17 13:30,150
2026-12-17 14:00,178
2026-12-17 14:30,160
2026-12-17 15:00,128
2026-12-17 15:30,108
2026-12-17 16:00,100
2026-12-17 19:00,97
2026-12-17 19:30,132
2026-12-17 20:00,156
2026-12-17 20:30,148
2026-12-17 21:00,120
2026-12-17 21:30,104
2026-12-17 23:00,95
2026-12-18 07:00,94
2026-12-18 07:30,96
2026-12-18 08:00,136
2026-12-18 08:30,170
2026-12-18 09:00,166
2026-12-18 09:30,138
2026-12-18 10:00,112
2026-12-18 10:30,99
2026-12-18 13:00,101
2026-12-18 13:30,158
2026-12-18 14:00,186
2026-12-18 14:30,171
2026-12-18 15:00,139
2026-12-18 15:30,112
2026-12-18 16:00,101
2026-12-18 19:30,128
2026-12-18 20:00,162
2026-12-18 20:30,154
2026-12-18 21:00,126
2026-12-18 21:30,105
2026-12-19 07:00,95
2026-12-19 08:30,122
2026-12-19 09:00,148
2026-12-19 09:30,140
2026-12-19 10:00,111
2026-12-19 10:30,98`;
