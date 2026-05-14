/* Mock data shared across admin + customer app.
 * Tenant: Saffron House — a fictional Indian casual-dining chain.
 */

export const tenant = {
  name: "Saffron House",
  tagline: "Every meal, a story.",
  primaryColor: "#C1440E",
  accentColor: "#F5A623",
  cream: "#FFF6E8",
  logoMark: "SH",
  outlets: 18,
  founded: 2014,
};

export const kpis = {
  activeMembers: 184230,
  activeMembersDelta: 12.4,
  visitsThisMonth: 96480,
  visitsDelta: 8.2,
  revenueLift: 23.6,
  campaignROI: 4.3,
  wallet: { totalLoaded: 28400000, outstanding: 11200000 },
  vipCount: 8420,
  avgRating: 4.6,
  repeatRate: 62,
};

export const visitsTrend = [
  { m: "Nov", visits: 72000, revenue: 28_400_000 },
  { m: "Dec", visits: 84100, revenue: 32_900_000 },
  { m: "Jan", visits: 79400, revenue: 31_100_000 },
  { m: "Feb", visits: 88200, revenue: 34_600_000 },
  { m: "Mar", visits: 92800, revenue: 36_400_000 },
  { m: "Apr", visits: 96480, revenue: 39_800_000 },
];

export const channelsMix = [
  { channel: "In-app", value: 42 },
  { channel: "WhatsApp", value: 28 },
  { channel: "Instagram", value: 12 },
  { channel: "SMS", value: 11 },
  { channel: "Email", value: 7 },
];

export const personas = [
  { id: "champions", name: "Champions", count: 12840, rfm: "5,5,5", spend: 9800, color: "bg-emerald-500", description: "Frequent, recent, high-spend loyalists. Your brand evangelists." },
  { id: "loyal", name: "Loyal Regulars", count: 28410, rfm: "4,5,4", spend: 5200, color: "bg-lime-500", description: "Consistent visits, good spend. Keep them engaged with VIP perks." },
  { id: "promising", name: "Promising", count: 21690, rfm: "3,3,4", spend: 3100, color: "bg-amber-500", description: "Active but still forming habit. Prime for streak journeys." },
  { id: "newbies", name: "New Guests", count: 15320, rfm: "1,1,3", spend: 1400, color: "bg-sky-500", description: "Visited once recently. Second-visit incentive critical." },
  { id: "atrisk", name: "At Risk", count: 18940, rfm: "2,4,3", spend: 4300, color: "bg-orange-500", description: "Were active, now slipping. Win-back campaign needed now." },
  { id: "hibernating", name: "Hibernating", count: 11080, rfm: "1,2,2", spend: 2100, color: "bg-slate-400", description: "Haven't visited in 90+ days. Aggressive reactivation only." },
];

export const campaigns = [
  {
    id: "c1",
    name: "Weekend Biryani Boost",
    status: "live",
    channel: ["App", "WhatsApp"],
    persona: "Loyal Regulars",
    sent: 28410,
    opened: 19640,
    redeemed: 6240,
    revenue: 1_820_000,
    roi: 5.2,
    startDate: "Apr 12, 2026",
  },
  {
    id: "c2",
    name: "We Miss You — ₹200 off",
    status: "live",
    channel: ["WhatsApp", "SMS"],
    persona: "At Risk",
    sent: 18940,
    opened: 11120,
    redeemed: 2180,
    revenue: 940_000,
    roi: 3.8,
    startDate: "Apr 18, 2026",
  },
  {
    id: "c3",
    name: "Second Visit Streak — unlock a free mango lassi",
    status: "scheduled",
    channel: ["App", "Email"],
    persona: "New Guests",
    sent: 0,
    opened: 0,
    redeemed: 0,
    revenue: 0,
    roi: 0,
    startDate: "May 01, 2026",
  },
  {
    id: "c4",
    name: "VIP Tasting Menu — invite only",
    status: "draft",
    channel: ["App", "Email", "WhatsApp"],
    persona: "Champions",
    sent: 0,
    opened: 0,
    redeemed: 0,
    revenue: 0,
    roi: 0,
    startDate: "—",
  },
  {
    id: "c5",
    name: "Monsoon Menu Preview",
    status: "ended",
    channel: ["Instagram", "App"],
    persona: "All members",
    sent: 142800,
    opened: 98200,
    redeemed: 18640,
    revenue: 4_900_000,
    roi: 6.1,
    startDate: "Jun 15, 2025",
  },
];

export const feedbackStream = [
  { id: "f1", who: "Priya M.", outlet: "Koramangala", score: 5, tag: "Food quality", text: "The lamb galouti was phenomenal. Will be back!", time: "2m ago", flagged: false },
  { id: "f2", who: "Rahul S.", outlet: "Indiranagar", score: 2, tag: "Wait time", text: "Waited 25 mins for a table with a reservation. Not happy.", time: "14m ago", flagged: true },
  { id: "f3", who: "Ananya K.", outlet: "HSR", score: 4, tag: "Service", text: "Server was lovely but took a while to get the bill.", time: "38m ago", flagged: false },
  { id: "f4", who: "Vikram T.", outlet: "Whitefield", score: 5, tag: "Ambience", text: "Loved the new outdoor seating.", time: "1h ago", flagged: false },
  { id: "f5", who: "Meera J.", outlet: "Koramangala", score: 1, tag: "Hygiene", text: "Found a hair in my curry. Disappointing.", time: "2h ago", flagged: true },
  { id: "f6", who: "Arjun D.", outlet: "Electronic City", score: 4, tag: "Value", text: "Portions could be slightly bigger for the price.", time: "3h ago", flagged: false },
  { id: "f7", who: "Ishita R.", outlet: "Indiranagar", score: 5, tag: "Food quality", text: "Best butter chicken in Bangalore, hands down.", time: "5h ago", flagged: false },
  { id: "f8", who: "Karthik N.", outlet: "HSR", score: 3, tag: "Service", text: "Food was great, service just okay.", time: "6h ago", flagged: false },
];

export const feedbackTrends = [
  { tag: "Food quality", positive: 82, negative: 18 },
  { tag: "Service", positive: 68, negative: 32 },
  { tag: "Wait time", positive: 45, negative: 55 },
  { tag: "Ambience", positive: 88, negative: 12 },
  { tag: "Value", positive: 71, negative: 29 },
  { tag: "Hygiene", positive: 91, negative: 9 },
];

export const outlets = [
  { id: "o1", name: "Saffron House Koramangala", city: "Bengaluru", pos: "Petpooja", kds: "Connected", members: 28400, rating: 4.7 },
  { id: "o2", name: "Saffron House Indiranagar", city: "Bengaluru", pos: "Petpooja", kds: "Connected", members: 24100, rating: 4.6 },
  { id: "o3", name: "Saffron House HSR", city: "Bengaluru", pos: "Posist", kds: "Connected", members: 19800, rating: 4.5 },
  { id: "o4", name: "Saffron House Whitefield", city: "Bengaluru", pos: "Petpooja", kds: "Connected", members: 17300, rating: 4.6 },
  { id: "o5", name: "Saffron House Electronic City", city: "Bengaluru", pos: "Posist", kds: "Syncing", members: 14600, rating: 4.4 },
  { id: "o6", name: "Saffron House Bandra", city: "Mumbai", pos: "Posist", kds: "Connected", members: 22100, rating: 4.7 },
  { id: "o7", name: "Saffron House Powai", city: "Mumbai", pos: "Petpooja", kds: "Connected", members: 15200, rating: 4.5 },
  { id: "o8", name: "Saffron House Juhu", city: "Mumbai", pos: "Petpooja", kds: "Connected", members: 19400, rating: 4.6 },
  { id: "o9", name: "Saffron House Cyber Hub", city: "Gurugram", pos: "Posist", kds: "Connected", members: 16900, rating: 4.6 },
  { id: "o10", name: "Saffron House Connaught Place", city: "Delhi", pos: "Petpooja", kds: "Pending", members: 6430, rating: 4.3 },
];

export const customers = [
  { id: "u1", name: "Priya Menon", phone: "+91 98••• 42310", tier: "Gold", points: 4280, walletBalance: 1240, totalSpend: 68_400, visits: 42, lastVisit: "2 days ago", channels: ["App","WhatsApp","Instagram"], favItem: "Lamb Galouti", persona: "Champions" },
  { id: "u2", name: "Rahul Sharma", phone: "+91 99••• 11204", tier: "Silver", points: 1820, walletBalance: 320, totalSpend: 24_100, visits: 18, lastVisit: "6 days ago", channels: ["App","WhatsApp"], favItem: "Butter Chicken", persona: "Loyal Regulars" },
  { id: "u3", name: "Ananya Krishnan", phone: "+91 97••• 88432", tier: "Gold", points: 3140, walletBalance: 900, totalSpend: 51_200, visits: 28, lastVisit: "1 day ago", channels: ["App","Instagram"], favItem: "Paneer Tikka", persona: "Champions" },
  { id: "u4", name: "Vikram Thakur", phone: "+91 98••• 19002", tier: "Platinum VIP", points: 9820, walletBalance: 3200, totalSpend: 1_48_400, visits: 72, lastVisit: "Today", channels: ["App","WhatsApp","Email"], favItem: "Dum Biryani", persona: "Champions" },
  { id: "u5", name: "Meera Joshi", phone: "+91 96••• 72919", tier: "Silver", points: 640, walletBalance: 0, totalSpend: 9_800, visits: 6, lastVisit: "34 days ago", channels: ["App"], favItem: "Mango Lassi", persona: "At Risk" },
  { id: "u6", name: "Arjun Das", phone: "+91 98••• 30921", tier: "Bronze", points: 220, walletBalance: 0, totalSpend: 3_200, visits: 2, lastVisit: "3 days ago", channels: ["App"], favItem: "Chicken Tikka", persona: "New Guests" },
  { id: "u7", name: "Ishita Rao", phone: "+91 97••• 45108", tier: "Gold", points: 2940, walletBalance: 560, totalSpend: 44_900, visits: 24, lastVisit: "4 days ago", channels: ["App","WhatsApp"], favItem: "Butter Chicken", persona: "Loyal Regulars" },
  { id: "u8", name: "Karthik Narayan", phone: "+91 98••• 77612", tier: "Silver", points: 1240, walletBalance: 200, totalSpend: 16_700, visits: 12, lastVisit: "11 days ago", channels: ["App"], favItem: "Rogan Josh", persona: "Promising" },
];

export const menu = [
  { id: "m1", name: "Dum Biryani", category: "Biryani", price: 420, desc: "Slow-cooked basmati, saffron, and your choice of protein.", veg: false, tag: "Bestseller", image: "biryani" },
  { id: "m2", name: "Butter Chicken", category: "Mains", price: 480, desc: "Tandoori chicken in a velvety tomato-butter gravy.", veg: false, tag: "Bestseller", image: "butter-chicken" },
  { id: "m3", name: "Lamb Galouti", category: "Kebabs", price: 560, desc: "Melt-in-mouth minced lamb kebabs, Lucknowi-style.", veg: false, tag: "Chef's pick", image: "galouti" },
  { id: "m4", name: "Paneer Tikka", category: "Starters", price: 340, desc: "Charred paneer, mint chutney, pickled onions.", veg: true, tag: "", image: "paneer" },
  { id: "m5", name: "Rogan Josh", category: "Mains", price: 460, desc: "Kashmiri lamb curry, fragrant with cardamom & fennel.", veg: false, tag: "", image: "rogan" },
  { id: "m6", name: "Dal Makhani", category: "Mains", price: 320, desc: "24-hour simmered black lentils, fresh cream, ghee.", veg: true, tag: "Chef's pick", image: "dal" },
  { id: "m7", name: "Mango Lassi", category: "Drinks", price: 140, desc: "Alphonso mango, yogurt, a hint of cardamom.", veg: true, tag: "", image: "lassi" },
  { id: "m8", name: "Gulab Jamun", category: "Desserts", price: 160, desc: "Warm, saffron-soaked, with vanilla kulfi.", veg: true, tag: "", image: "gulab" },
];

export const offersForCustomer = [
  { id: "of1", title: "Free Mango Lassi with any biryani", sub: "This weekend only", tag: "Weekend", accent: true },
  { id: "of2", title: "Earn 2× points on dine-in tonight", sub: "6 PM – 10 PM • all outlets", tag: "Tonight", accent: false },
  { id: "of3", title: "We miss you! ₹200 off your next order", sub: "Valid for 7 days", tag: "Just for you", accent: true },
  { id: "of4", title: "VIP preview: Monsoon Menu", sub: "Gold & Platinum only", tag: "VIP", accent: false },
];

export const customerStreakJourney = {
  title: "Monsoon Regulars Streak",
  subtitle: "Visit us 4 times this month to unlock a chef's tasting platter",
  steps: [
    { n: 1, label: "Visit 1", reward: "₹100 off", done: true },
    { n: 2, label: "Visit 2", reward: "Free mango lassi", done: true },
    { n: 3, label: "Visit 3", reward: "Free dessert", done: false, current: true },
    { n: 4, label: "Visit 4", reward: "Chef's tasting platter", done: false },
  ],
};

export const customerRecentOrders = [
  { id: "or1", when: "Today, 1:12 PM", outlet: "Koramangala", items: "Dum Biryani • Paneer Tikka • Mango Lassi", total: 900, earned: 45 },
  { id: "or2", when: "Apr 20, 8:30 PM", outlet: "HSR", items: "Butter Chicken • Dal Makhani • Naan (2)", total: 1040, earned: 52 },
  { id: "or3", when: "Apr 14, 9:02 PM", outlet: "Koramangala", items: "Lamb Galouti • Rogan Josh • Gulab Jamun", total: 1180, earned: 59 },
];

export const rewardRules = [
  { id: "r1", name: "5× points on Tuesdays", trigger: "Visit on Tuesday", reward: "5× loyalty points", active: true, fires: 840 },
  { id: "r2", name: "Free lassi on 3rd visit", trigger: "3rd visit in a month", reward: "1× mango lassi", active: true, fires: 2100 },
  { id: "r3", name: "Birthday dessert on us", trigger: "Customer birthday ±3 days", reward: "1× dessert", active: true, fires: 310 },
  { id: "r4", name: "Platinum tier upgrade", trigger: "Spend ≥ ₹50,000 in 90 days", reward: "Upgrade to Platinum VIP", active: true, fires: 84 },
  { id: "r5", name: "First-order welcome", trigger: "New sign-up", reward: "₹100 wallet credit", active: true, fires: 4620 },
  { id: "r6", name: "We miss you win-back", trigger: "No visit in 30 days", reward: "₹200 off coupon", active: false, fires: 0 },
];

export const storeItems = [
  // Coffee beans
  { id: "sb1", category: "Coffee", name: "House Blend — Whole Beans 250g", price: 450, desc: "Our signature Arabica from Chikmagalur. Dark roast, notes of cocoa and jaggery.", tag: "Bestseller", image: "beans" },
  { id: "sb2", category: "Coffee", name: "Monsoon Malabar — Whole Beans 250g", price: 520, desc: "Aged coffee from the western coast. Earthy, low acid, unmistakable.", tag: "", image: "beans" },
  { id: "sb3", category: "Coffee", name: "Single Estate Coorg — Ground 250g", price: 490, desc: "Light-medium roast, floral and bright. Best for filter brew.", tag: "New", image: "beans" },
  { id: "sb4", category: "Coffee", name: "Cold Brew Concentrate 500ml", price: 380, desc: "Slow-steeped 18 hours. Pour over ice, add milk if you must.", tag: "", image: "coldbrew" },
  // Coffee mugs
  { id: "sm1", category: "Mugs", name: "Classic Saffron Mug", price: 380, desc: "Hand-glazed ceramic, 350ml, our crest on the front.", tag: "", image: "mug" },
  { id: "sm2", category: "Mugs", name: "Paprika Travel Tumbler", price: 890, desc: "Double-wall insulated, keeps coffee hot for 6 hours.", tag: "Bestseller", image: "tumbler" },
  { id: "sm3", category: "Mugs", name: "The Tasting Cup (set of 2)", price: 620, desc: "Small porcelain cup for filter coffee. Perfect for two.", tag: "", image: "cup" },
  // Merchandise
  { id: "sr1", category: "Merch", name: "Saffron House Apron", price: 1200, desc: "Heavyweight canvas, adjustable straps. Cream or charcoal.", tag: "", image: "apron" },
  { id: "sr2", category: "Merch", name: "Chef's T-Shirt", price: 990, desc: "100% cotton, front logo, back tagline \"Every meal, a story.\"", tag: "New", image: "tshirt" },
  { id: "sr3", category: "Merch", name: "Recipe Book — 60 Saffron House Classics", price: 1490, desc: "Hardcover, 240 pages, photographed in-house.", tag: "Chef's pick", image: "book" },
  { id: "sr4", category: "Merch", name: "Spice Kit — 6 essentials", price: 850, desc: "Freshly-ground saffron, cardamom, and 4 others. Airtight tins.", tag: "", image: "spice" },
  { id: "sr5", category: "Merch", name: "Tote Bag", price: 590, desc: "Heavy canvas, block-printed. Just the right size for farmers-market runs.", tag: "", image: "tote" },
];

export const menuCategories = [
  { id: "cat1", name: "Starters", slug: "starters", items: 14, active: true, order: 1, icon: "🥗", desc: "Small plates and pre-meal bites" },
  { id: "cat2", name: "Kebabs", slug: "kebabs", items: 9, active: true, order: 2, icon: "🍢", desc: "Tandoor and skewer specialities" },
  { id: "cat3", name: "Biryani", slug: "biryani", items: 7, active: true, order: 3, icon: "🍚", desc: "Slow-cooked rice classics" },
  { id: "cat4", name: "Mains", slug: "mains", items: 22, active: true, order: 4, icon: "🍛", desc: "Curries, gravies, and dry preparations" },
  { id: "cat5", name: "Breads", slug: "breads", items: 11, active: true, order: 5, icon: "🫓", desc: "Naan, roti, kulcha and parathas" },
  { id: "cat6", name: "Drinks", slug: "drinks", items: 18, active: true, order: 6, icon: "🥤", desc: "Lassi, mocktails, and chai" },
  { id: "cat7", name: "Desserts", slug: "desserts", items: 8, active: true, order: 7, icon: "🍮", desc: "Sweet endings" },
  { id: "cat8", name: "Monsoon Specials", slug: "monsoon", items: 5, active: false, order: 8, icon: "🌧️", desc: "Seasonal — switches on Jun 1" },
];

export const kotTickets = [
  {
    id: "K-1042",
    table: "T-12",
    outlet: "Koramangala",
    server: "Anand",
    placedAt: "1:14 PM",
    elapsedMin: 4,
    status: "new" as const,
    items: [
      { name: "Dum Biryani", qty: 2, station: "Tandoor", note: "Less spicy" },
      { name: "Paneer Tikka", qty: 1, station: "Tandoor", note: "" },
      { name: "Mango Lassi", qty: 2, station: "Bar", note: "" },
    ],
  },
  {
    id: "K-1041",
    table: "T-04",
    outlet: "Koramangala",
    server: "Riya",
    placedAt: "1:11 PM",
    elapsedMin: 7,
    status: "preparing" as const,
    items: [
      { name: "Butter Chicken", qty: 1, station: "Curry", note: "Extra gravy" },
      { name: "Dal Makhani", qty: 1, station: "Curry", note: "" },
      { name: "Garlic Naan", qty: 4, station: "Tandoor", note: "" },
    ],
  },
  {
    id: "K-1040",
    table: "T-09",
    outlet: "Koramangala",
    server: "Anand",
    placedAt: "1:08 PM",
    elapsedMin: 10,
    status: "preparing" as const,
    items: [
      { name: "Lamb Galouti", qty: 2, station: "Tandoor", note: "" },
      { name: "Rogan Josh", qty: 1, station: "Curry", note: "" },
      { name: "Roomali Roti", qty: 3, station: "Tandoor", note: "" },
    ],
  },
  {
    id: "K-1039",
    table: "T-15",
    outlet: "Koramangala",
    server: "Suresh",
    placedAt: "1:02 PM",
    elapsedMin: 16,
    status: "ready" as const,
    items: [
      { name: "Chicken Tikka", qty: 2, station: "Tandoor", note: "" },
      { name: "Gulab Jamun", qty: 4, station: "Dessert", note: "Warmed" },
    ],
  },
  {
    id: "K-1038",
    table: "T-02",
    outlet: "Koramangala",
    server: "Riya",
    placedAt: "12:54 PM",
    elapsedMin: 24,
    status: "served" as const,
    items: [
      { name: "Dum Biryani", qty: 1, station: "Tandoor", note: "" },
      { name: "Mango Lassi", qty: 1, station: "Bar", note: "" },
    ],
  },
  {
    id: "K-1037",
    table: "Online · Swiggy",
    outlet: "Koramangala",
    server: "—",
    placedAt: "12:48 PM",
    elapsedMin: 30,
    status: "served" as const,
    items: [
      { name: "Butter Chicken", qty: 1, station: "Curry", note: "Pack separately" },
      { name: "Garlic Naan", qty: 2, station: "Tandoor", note: "" },
      { name: "Gulab Jamun", qty: 2, station: "Dessert", note: "" },
    ],
  },
];

export const kitchenStations = [
  { id: "tandoor", name: "Tandoor", active: 3, color: "bg-rose-500" },
  { id: "curry", name: "Curry", active: 2, color: "bg-amber-500" },
  { id: "bar", name: "Bar / Drinks", active: 1, color: "bg-sky-500" },
  { id: "dessert", name: "Dessert", active: 1, color: "bg-violet-500" },
];

export const orders = [
  { id: "ORD-58420", channel: "Dine-in", outlet: "Koramangala", table: "T-12", customer: "Walk-in", items: 5, amount: 1840, status: "Live", placedAt: "1:14 PM", elapsedMin: 4, payment: "Pending" },
  { id: "ORD-58419", channel: "Swiggy", outlet: "Koramangala", table: "—", customer: "Priya M.", items: 3, amount: 940, status: "Preparing", placedAt: "1:11 PM", elapsedMin: 7, payment: "Prepaid" },
  { id: "ORD-58418", channel: "App", outlet: "Indiranagar", table: "—", customer: "Vikram T.", items: 4, amount: 1240, status: "Out for delivery", placedAt: "1:08 PM", elapsedMin: 10, payment: "Wallet" },
  { id: "ORD-58417", channel: "Dine-in", outlet: "Koramangala", table: "T-04", customer: "Walk-in", items: 6, amount: 2480, status: "Live", placedAt: "1:11 PM", elapsedMin: 7, payment: "Pending" },
  { id: "ORD-58416", channel: "Zomato", outlet: "HSR", table: "—", customer: "Ananya K.", items: 2, amount: 720, status: "Ready", placedAt: "1:02 PM", elapsedMin: 16, payment: "Prepaid" },
  { id: "ORD-58415", channel: "WhatsApp", outlet: "Bandra", table: "—", customer: "Rahul S.", items: 4, amount: 1380, status: "Confirmed", placedAt: "12:58 PM", elapsedMin: 20, payment: "Cash on delivery" },
  { id: "ORD-58414", channel: "Dine-in", outlet: "Koramangala", table: "T-09", customer: "Walk-in", items: 5, amount: 2100, status: "Preparing", placedAt: "1:08 PM", elapsedMin: 10, payment: "Pending" },
  { id: "ORD-58413", channel: "Swiggy", outlet: "Whitefield", table: "—", customer: "Karthik N.", items: 2, amount: 580, status: "Cancelled", placedAt: "12:54 PM", elapsedMin: 24, payment: "Refunded" },
  { id: "ORD-58412", channel: "App", outlet: "Cyber Hub", table: "—", customer: "Ishita R.", items: 3, amount: 1100, status: "Delivered", placedAt: "12:48 PM", elapsedMin: 30, payment: "UPI" },
  { id: "ORD-58411", channel: "Zomato", outlet: "Powai", table: "—", customer: "Meera J.", items: 5, amount: 1640, status: "Delivered", placedAt: "12:42 PM", elapsedMin: 36, payment: "Prepaid" },
  { id: "ORD-58410", channel: "Dine-in", outlet: "Indiranagar", table: "T-15", customer: "Walk-in", items: 8, amount: 3640, status: "Closed", placedAt: "12:38 PM", elapsedMin: 40, payment: "Card" },
  { id: "ORD-58409", channel: "WhatsApp", outlet: "Juhu", table: "—", customer: "Arjun D.", items: 2, amount: 540, status: "Closed", placedAt: "12:30 PM", elapsedMin: 48, payment: "UPI" },
];

export const aggregatorOutlets = [
  {
    id: "o1", outlet: "Koramangala", city: "Bengaluru",
    swiggy: { online: true, rating: 4.5, missing: 2, hoursOk: true, priceVar: 8, lastSync: "2m ago", commission: 24 },
    zomato: { online: true, rating: 4.4, missing: 5, hoursOk: true, priceVar: 12, lastSync: "4m ago", commission: 22 },
  },
  {
    id: "o2", outlet: "Indiranagar", city: "Bengaluru",
    swiggy: { online: true, rating: 4.3, missing: 0, hoursOk: true, priceVar: 5, lastSync: "1m ago", commission: 24 },
    zomato: { online: false, rating: 4.2, missing: 8, hoursOk: false, priceVar: 18, lastSync: "1h ago", commission: 23 },
  },
  {
    id: "o3", outlet: "HSR", city: "Bengaluru",
    swiggy: { online: true, rating: 4.6, missing: 1, hoursOk: true, priceVar: 4, lastSync: "3m ago", commission: 22 },
    zomato: { online: true, rating: 4.5, missing: 3, hoursOk: true, priceVar: 9, lastSync: "5m ago", commission: 24 },
  },
  {
    id: "o4", outlet: "Whitefield", city: "Bengaluru",
    swiggy: { online: false, rating: 4.1, missing: 12, hoursOk: false, priceVar: 22, lastSync: "2h ago", commission: 25 },
    zomato: { online: true, rating: 4.2, missing: 4, hoursOk: true, priceVar: 14, lastSync: "8m ago", commission: 23 },
  },
  {
    id: "o5", outlet: "Bandra", city: "Mumbai",
    swiggy: { online: true, rating: 4.7, missing: 0, hoursOk: true, priceVar: 3, lastSync: "1m ago", commission: 23 },
    zomato: { online: true, rating: 4.6, missing: 2, hoursOk: true, priceVar: 7, lastSync: "2m ago", commission: 22 },
  },
  {
    id: "o6", outlet: "Powai", city: "Mumbai",
    swiggy: { online: true, rating: 4.3, missing: 6, hoursOk: true, priceVar: 16, lastSync: "12m ago", commission: 24 },
    zomato: { online: true, rating: 4.4, missing: 1, hoursOk: false, priceVar: 6, lastSync: "30m ago", commission: 23 },
  },
  {
    id: "o7", outlet: "Juhu", city: "Mumbai",
    swiggy: { online: true, rating: 4.5, missing: 0, hoursOk: true, priceVar: 5, lastSync: "1m ago", commission: 24 },
    zomato: { online: true, rating: 4.3, missing: 7, hoursOk: true, priceVar: 11, lastSync: "6m ago", commission: 24 },
  },
  {
    id: "o8", outlet: "Cyber Hub", city: "Gurugram",
    swiggy: { online: true, rating: 4.4, missing: 3, hoursOk: true, priceVar: 9, lastSync: "4m ago", commission: 23 },
    zomato: { online: false, rating: 4.0, missing: 14, hoursOk: false, priceVar: 25, lastSync: "3h ago", commission: 25 },
  },
];

export const aggregatorIssues = [
  { id: "iss1", severity: "high", platform: "Swiggy", outlet: "Whitefield", title: "Outlet offline since 11:42 AM", impact: "₹12K/hr lost GMV", since: "2h ago" },
  { id: "iss2", severity: "high", platform: "Zomato", outlet: "Cyber Hub", title: "14 items missing — Mains & Biryani", impact: "Top sellers unavailable", since: "3h ago" },
  { id: "iss3", severity: "high", platform: "Zomato", outlet: "Indiranagar", title: "Outlet offline — hours mismatch", impact: "₹8K/hr lost GMV", since: "1h ago" },
  { id: "iss4", severity: "med", platform: "Swiggy", outlet: "Whitefield", title: "Price variance >20% on 4 items", impact: "Margin leak ₹2.4K/day", since: "Today" },
  { id: "iss5", severity: "med", platform: "Zomato", outlet: "Cyber Hub", title: "Rate card not synced — 12 items", impact: "Stale prices since Apr 28", since: "6 days" },
  { id: "iss6", severity: "low", platform: "Swiggy", outlet: "Powai", title: "6 items have no images", impact: "↓ click-through rate", since: "Today" },
  { id: "iss7", severity: "low", platform: "Zomato", outlet: "Juhu", title: "Outlet hours don't match POS hours", impact: "Closes 30m late on Sat", since: "Today" },
];

export const modifierGroups = [
  {
    id: "mg1", name: "Spice level", required: true, multi: false, applies: 18,
    options: [
      { id: "o1", name: "Mild", delta: 0 },
      { id: "o2", name: "Medium", delta: 0, default: true },
      { id: "o3", name: "Spicy", delta: 0 },
      { id: "o4", name: "Extra spicy", delta: 0 },
    ],
  },
  {
    id: "mg2", name: "Quantity", required: true, multi: false, applies: 12,
    options: [
      { id: "o1", name: "Half", delta: -120 },
      { id: "o2", name: "Full", delta: 0, default: true },
      { id: "o3", name: "Family", delta: 280 },
    ],
  },
  {
    id: "mg3", name: "Add-ons", required: false, multi: true, applies: 22,
    options: [
      { id: "o1", name: "Extra cheese", delta: 60 },
      { id: "o2", name: "Extra gravy", delta: 40 },
      { id: "o3", name: "Boiled egg", delta: 30 },
      { id: "o4", name: "Raita", delta: 50 },
    ],
  },
  {
    id: "mg4", name: "Sides", required: false, multi: true, applies: 9,
    options: [
      { id: "o1", name: "Garlic naan", delta: 80 },
      { id: "o2", name: "Butter roti", delta: 40 },
      { id: "o3", name: "Jeera rice", delta: 120 },
    ],
  },
  {
    id: "mg5", name: "Bread choice", required: false, multi: false, applies: 7,
    options: [
      { id: "o1", name: "Naan", delta: 0 },
      { id: "o2", name: "Roomali roti", delta: 20 },
      { id: "o3", name: "Lachha paratha", delta: 30 },
    ],
  },
];

export const combos = [
  { id: "cb1", name: "Biryani Lover's Combo", desc: "Dum Biryani + Mango Lassi + Gulab Jamun", items: 3, price: 640, discountPct: 12, active: true, sold: 1280 },
  { id: "cb2", name: "Family Feast (Serves 4)", desc: "2 Mains + 4 Breads + Dal + 2 Lassi + Dessert", items: 10, price: 1840, discountPct: 18, active: true, sold: 420 },
  { id: "cb3", name: "Quick Lunch — Veg", desc: "Dal Makhani + Paneer Tikka + Naan + Lassi", items: 4, price: 540, discountPct: 10, active: true, sold: 980 },
  { id: "cb4", name: "Quick Lunch — Non-veg", desc: "Butter Chicken + Naan (2) + Mango Lassi", items: 4, price: 620, discountPct: 8, active: true, sold: 1640 },
  { id: "cb5", name: "Date Night for Two", desc: "Galouti + Rogan Josh + 2 Naan + 2 Lassi + 2 Gulab Jamun", items: 8, price: 1480, discountPct: 15, active: false, sold: 184 },
  { id: "cb6", name: "Monsoon Special", desc: "Pakora platter + Masala chai (2) + Hot gulab jamun (2)", items: 5, price: 480, discountPct: 0, active: false, sold: 0 },
];

export const reportItemVelocity = [
  { item: "Dum Biryani", category: "Biryani", sold: 4280, revenue: 17_97_600, trend: 12.4, rank: 1 },
  { item: "Butter Chicken", category: "Mains", sold: 3940, revenue: 18_91_200, trend: 8.2, rank: 2 },
  { item: "Garlic Naan", category: "Breads", sold: 8120, revenue: 6_49_600, trend: 4.1, rank: 3 },
  { item: "Mango Lassi", category: "Drinks", sold: 5640, revenue: 7_89_600, trend: 18.6, rank: 4 },
  { item: "Paneer Tikka", category: "Starters", sold: 2890, revenue: 9_82_600, trend: -2.4, rank: 5 },
  { item: "Lamb Galouti", category: "Kebabs", sold: 1620, revenue: 9_07_200, trend: 6.8, rank: 6 },
  { item: "Dal Makhani", category: "Mains", sold: 3210, revenue: 10_27_200, trend: 1.2, rank: 7 },
  { item: "Gulab Jamun", category: "Desserts", sold: 2480, revenue: 3_96_800, trend: -5.6, rank: 8 },
  { item: "Rogan Josh", category: "Mains", sold: 1280, revenue: 5_88_800, trend: 0.4, rank: 9 },
];

export const stationPrepTimes = [
  { station: "Tandoor", avg: 8.4, p90: 14, target: 10, tickets: 1840 },
  { station: "Curry", avg: 11.2, p90: 18, target: 12, tickets: 1620 },
  { station: "Bar / Drinks", avg: 3.1, p90: 6, target: 4, tickets: 2480 },
  { station: "Dessert", avg: 4.8, p90: 8, target: 6, tickets: 920 },
];

export const reports = [
  { id: "rp1", name: "Daily Z-report", desc: "End-of-day cash, card, UPI, wallet, and online totals per outlet.", icon: "receipt", lastRun: "Today, 11:30 PM", format: "PDF + CSV", scheduled: "Daily • 11:30 PM" },
  { id: "rp2", name: "Item velocity (last 30 days)", desc: "Top sellers, slow movers, and category mix across all outlets.", icon: "trending", lastRun: "Today, 9:00 AM", format: "CSV", scheduled: "Weekly • Mon 9 AM" },
  { id: "rp3", name: "Station prep times", desc: "Avg & p90 prep time per station, ticket-level outlier flags.", icon: "timer", lastRun: "Today, 9:00 AM", format: "PDF", scheduled: "Daily • 9 AM" },
  { id: "rp4", name: "Loyalty liability ledger", desc: "Outstanding wallet, points, and free-item credits — what you owe customers.", icon: "wallet", lastRun: "Today, 12:00 AM", format: "CSV + XLSX", scheduled: "Daily • midnight" },
  { id: "rp5", name: "GST GSTR-1 export", desc: "Outward supplies, B2C aggregates, HSN summary in GSTN-ready format.", icon: "file", lastRun: "Apr 30, 2026", format: "JSON + CSV", scheduled: "Monthly • 1st" },
  { id: "rp6", name: "Aggregator commission reconciliation", desc: "Swiggy & Zomato payouts vs POS totals, mismatches flagged.", icon: "shuffle", lastRun: "Yesterday, 4:00 PM", format: "XLSX", scheduled: "Weekly • Fri" },
  { id: "rp7", name: "Campaign ROI summary", desc: "Spend, redemptions, attributed revenue by campaign and persona.", icon: "send", lastRun: "Today, 9:00 AM", format: "PDF", scheduled: "Weekly • Mon" },
  { id: "rp8", name: "Customer cohort & retention", desc: "Repeat rate, RFM movement, churn risk by acquisition month.", icon: "users", lastRun: "Apr 28, 2026", format: "CSV", scheduled: "Monthly • 1st" },
];

/* ---------- Floor plan ---------- */
export type TableStatus = "blank" | "running" | "kot-pending" | "kot-printed" | "paid";

export const floorSections = [
  {
    id: "ac",
    name: "A/C",
    tables: [
      { num: 1, status: "blank" as TableStatus, capacity: 2 },
      { num: 2, status: "running" as TableStatus, capacity: 4, customer: "Priya Menon", tier: "Gold", dwellMin: 18, amount: 1240, fav: "Lamb Galouti" },
      { num: 3, status: "blank" as TableStatus, capacity: 4 },
      { num: 4, status: "kot-printed" as TableStatus, capacity: 4, customer: "Walk-in", dwellMin: 24, amount: 2480 },
      { num: 5, status: "running" as TableStatus, capacity: 6, customer: "Vikram Thakur", tier: "Platinum VIP", dwellMin: 38, amount: 4280, fav: "Dum Biryani", vip: true },
      { num: 6, status: "blank" as TableStatus, capacity: 2 },
      { num: 7, status: "kot-pending" as TableStatus, capacity: 4, customer: "Walk-in", dwellMin: 6, amount: 0 },
      { num: 8, status: "running" as TableStatus, capacity: 4, customer: "Ananya Krishnan", tier: "Gold", dwellMin: 12, amount: 920, fav: "Paneer Tikka" },
      { num: 9, status: "paid" as TableStatus, capacity: 6, customer: "Ishita Rao", tier: "Gold", dwellMin: 64, amount: 3120 },
      { num: 10, status: "blank" as TableStatus, capacity: 2 },
      { num: 11, status: "running" as TableStatus, capacity: 4, customer: "Walk-in", dwellMin: 22, amount: 1640 },
      { num: 12, status: "kot-printed" as TableStatus, capacity: 8, customer: "Mehta party", dwellMin: 42, amount: 6840 },
    ],
  },
  {
    id: "non-ac",
    name: "Non A/C",
    tables: [
      { num: 13, status: "blank" as TableStatus, capacity: 4 },
      { num: 14, status: "running" as TableStatus, capacity: 4, customer: "Rahul Sharma", tier: "Silver", dwellMin: 14, amount: 720 },
      { num: 15, status: "kot-pending" as TableStatus, capacity: 2, customer: "Walk-in", dwellMin: 4, amount: 0 },
      { num: 16, status: "blank" as TableStatus, capacity: 4 },
      { num: 17, status: "paid" as TableStatus, capacity: 4, customer: "Walk-in", dwellMin: 58, amount: 1840 },
      { num: 18, status: "running" as TableStatus, capacity: 6, customer: "Karthik Narayan", tier: "Silver", dwellMin: 26, amount: 1480 },
      { num: 19, status: "blank" as TableStatus, capacity: 2 },
      { num: 20, status: "kot-printed" as TableStatus, capacity: 4, customer: "Walk-in", dwellMin: 32, amount: 2240 },
    ],
  },
  {
    id: "outdoor",
    name: "Outdoor",
    tables: [
      { num: 21, status: "running" as TableStatus, capacity: 4, customer: "Arjun Das", tier: "Bronze", dwellMin: 8, amount: 540 },
      { num: 22, status: "blank" as TableStatus, capacity: 4 },
      { num: 23, status: "blank" as TableStatus, capacity: 6 },
      { num: 24, status: "kot-printed" as TableStatus, capacity: 4, customer: "Meera Joshi", tier: "Silver", dwellMin: 28, amount: 1380, returning: true },
    ],
  },
];

export const reservations = [
  { id: "rs1", name: "Mehta family", phone: "+91 98••• 42310", guests: 6, time: "1:30 PM", table: "T-12", status: "Seated", note: "Anniversary — chef's note sent", tier: "Gold" },
  { id: "rs2", name: "Ravi Kapoor", phone: "+91 99••• 11204", guests: 2, time: "2:00 PM", table: "T-05", status: "Confirmed", note: "Window seat preferred", tier: "Platinum VIP" },
  { id: "rs3", name: "Sneha Patel", phone: "+91 97••• 88432", guests: 4, time: "2:15 PM", table: "—", status: "Confirmed", note: "Birthday — surprise dessert", tier: "Gold" },
  { id: "rs4", name: "Aakash & co.", phone: "+91 96••• 72919", guests: 8, time: "2:30 PM", table: "—", status: "Waitlist", note: "Walk-in, no reservation", tier: null },
  { id: "rs5", name: "Sharma corporate lunch", phone: "+91 98••• 30921", guests: 12, time: "3:00 PM", table: "—", status: "Confirmed", note: "Pre-fixed menu", tier: null },
];

export const customerTiers = [
  { name: "Bronze", min: 0, color: "bg-amber-700", perks: ["5% points on every visit", "Birthday dessert"] },
  { name: "Silver", min: 1000, color: "bg-zinc-400", perks: ["8% points", "Priority seating", "Birthday dessert"] },
  { name: "Gold", min: 3500, color: "bg-amber-400", perks: ["10% points", "Priority seating", "Free dessert monthly", "Early menu access"] },
  { name: "Platinum VIP", min: 8000, color: "bg-violet-500", perks: ["12% points", "Reserved table any outlet", "Tasting menu invites", "Dedicated concierge"] },
];
