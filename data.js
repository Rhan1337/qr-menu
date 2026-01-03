// data.js

export const restaurant = {
    name: "Maison Noir",
    tagline: "Günün her saati keyif dolu!",
    tagline_en: "Joyful moments, any time of the day!",
    address: "Aydos Cad. No:17/D İstanbul",
    phone: "+90 505 900 91 82",
    hours: "10:00 - 00:00",

    // ✅ Only TR + EN
    languages: [
        { code: "tr", label: "Türkçe" },
        { code: "en", label: "English" }
    ],

    groups: [
        {
            title: "Yiyecekler",
            title_en: "Food",
            categories: [
                {
                    slug: "gune-baslarken",
                    title: "Güne Başlarken",
                    title_en: "Breakfast",
                    badge: "",
                    badge_en: "",
                    image:
                        "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1400&q=80"
                },
                {
                    slug: "yumurtali-lezzetler",
                    title: "Yumurtalı Lezzetler",
                    title_en: "Egg Specials",
                    badge: "",
                    badge_en: "",
                    image:
                        "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1400&q=80"
                },
                {
                    slug: "atistirmaliklar",
                    title: "Atıştırmalıklar",
                    title_en: "Starters",
                    badge: "",
                    badge_en: "",
                    image:
                        "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1400&q=80"
                },
                {
                    slug: "salatalar",
                    title: "Salatalar",
                    title_en: "Salads",
                    badge: "Yeni!",
                    badge_en: "New!",
                    image:
                        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=80"
                },
                {
                    slug: "pizzalar",
                    title: "Pizzalar",
                    title_en: "Pizzas",
                    badge: "En Çok Tercih Edilen!",
                    badge_en: "Most Popular!",
                    image:
                        "https://images.unsplash.com/photo-1601924582975-7b6b6f5b9b4b?auto=format&fit=crop&w=1400&q=80"
                },
                {
                    slug: "hamburgerler",
                    title: "Hamburgerler",
                    title_en: "Burgers",
                    badge: "",
                    badge_en: "",
                    image:
                        "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1400&q=80"
                },
                {
                    slug: "tatlilar",
                    title: "Pasta & Tatlılar",
                    title_en: "Cakes & Desserts",
                    badge: "",
                    badge_en: "",
                    image:
                        "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&w=1400&q=80"
                }
            ]
        },
        {
            title: "İçecekler",
            title_en: "Drinks",
            categories: [
                {
                    slug: "sicak-icecekler",
                    title: "Sıcak İçecekler",
                    title_en: "Hot Drinks",
                    badge: "",
                    badge_en: "",
                    image:
                        "https://images.unsplash.com/photo-1517578239113-b03992dcdd25?auto=format&fit=crop&w=1400&q=80"
                },
                {
                    slug: "kahveler",
                    title: "Kahveler",
                    title_en: "Coffee",
                    badge: "",
                    badge_en: "",
                    image:
                        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80"
                },
                {
                    slug: "limonatalar",
                    title: "Limonatalar",
                    title_en: "Lemonades",
                    badge: "",
                    badge_en: "",
                    image:
                        "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?auto=format&fit=crop&w=1400&q=80"
                },
                {
                    slug: "soguk-kahveler",
                    title: "Soğuk Kahveler",
                    title_en: "Iced Coffee",
                    badge: "",
                    badge_en: "",
                    image:
                        "https://images.unsplash.com/photo-1523942839745-7848d1c5f77f?auto=format&fit=crop&w=1400&q=80"
                }
            ]
        }
    ]
};

export const allergens = {
    gluten: { label: "Gluten", label_en: "Gluten", icon: "🌾" },
    milk: { label: "Süt", label_en: "Milk", icon: "🥛" },
    egg: { label: "Yumurta", label_en: "Egg", icon: "🥚" },
    nuts: { label: "Kuruyemiş", label_en: "Nuts", icon: "🥜" },
    fish: { label: "Balık", label_en: "Fish", icon: "🐟" }
};

export const products = [
    {
        id: "p-101",
        category: "gune-baslarken",
        name: "Serpme Kahvaltı - 2 Kişilik",
        name_en: "Turkish Breakfast Platter (for 2)",
        price: 330,
        currency: "₺",
        prepMin: 20,
        desc:
            "Peynir seçkisi, zeytin, bal-kaymak, tereyağ, reçel, domates-salatalık, sıcak ekmek ve sıcak eşlikçiler.",
        desc_en:
            "Cheese selection, olives, honey & clotted cream, butter, jam, tomato & cucumber, warm bread and hot sides.",
        allergens: ["gluten", "milk", "egg", "nuts"],
        images: [
            "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Önerilen"],
        tags_en: ["Recommended"]
    },
    {
        id: "p-102",
        category: "gune-baslarken",
        name: "Kahvaltı Tabağı",
        name_en: "Breakfast Plate",
        price: 160,
        currency: "₺",
        prepMin: 12,
        desc:
            "Ezine peynir, kaşar, siyah-yeşil zeytin, domates-salatalık, bal & tereyağ, taze ekmek.",
        desc_en:
            "Ezine cheese, kashar, black & green olives, tomato & cucumber, honey & butter, fresh bread.",
        allergens: ["gluten", "milk"],
        images: [
            "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: [],
        tags_en: []
    },
    {
        id: "p-103",
        category: "gune-baslarken",
        name: "Granola & Yoğurt Kasesi",
        name_en: "Granola & Yogurt Bowl",
        price: 140,
        currency: "₺",
        prepMin: 8,
        desc: "Süzme yoğurt, ev yapımı granola, mevsim meyveleri, bal dokunuşu.",
        desc_en: "Strained yogurt, homemade granola, seasonal fruits, a touch of honey.",
        allergens: ["milk", "nuts"],
        images: [
            "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Fit"],
        tags_en: ["Fit"]
    },

    {
        id: "p-201",
        category: "yumurtali-lezzetler",
        name: "Avokadolu Poşe Yumurta",
        name_en: "Poached Egg with Avocado",
        price: 210,
        currency: "₺",
        prepMin: 12,
        desc: "Ekşi mayalı ekmek üzerinde avokado ezmesi, poşe yumurta, mikro yeşillikler.",
        desc_en: "Sourdough toast, avocado spread, poached egg, micro greens.",
        allergens: ["gluten", "egg"],
        images: [
            "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["En Çok Tercih"],
        tags_en: ["Most Popular"]
    },
    {
        id: "p-202",
        category: "yumurtali-lezzetler",
        name: "Menemen (Sade)",
        name_en: "Menemen (Classic)",
        price: 170,
        currency: "₺",
        prepMin: 15,
        desc: "Domates, biber, yumurta. Taze ekmek ile servis edilir.",
        desc_en: "Tomatoes, peppers, eggs. Served with fresh bread.",
        allergens: ["egg"],
        images: [
            "https://images.unsplash.com/photo-1604908554027-3b7a7f179bd0?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: [],
        tags_en: []
    },
    {
        id: "p-203",
        category: "yumurtali-lezzetler",
        name: "Sucuklu Yumurta",
        name_en: "Eggs with Turkish Sausage",
        price: 190,
        currency: "₺",
        prepMin: 12,
        desc: "Tavada sucuk, yumurta, baharat dokunuşu.",
        desc_en: "Pan-fried sucuk with eggs, finished with spices.",
        allergens: ["egg"],
        images: [
            "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Klasik"],
        tags_en: ["Classic"]
    },

    {
        id: "p-301",
        category: "atistirmaliklar",
        name: "Trüflü Patates",
        name_en: "Truffle Fries",
        price: 220,
        currency: "₺",
        prepMin: 14,
        desc: "Çıtır patates, trüf yağı, parmesan rendesi, özel sos.",
        desc_en: "Crispy fries, truffle oil, parmesan, house dip.",
        allergens: ["milk"],
        images: [
            "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1598514982841-93b4f2ae7f38?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Signature"],
        tags_en: ["Signature"]
    },
    {
        id: "p-302",
        category: "atistirmaliklar",
        name: "Soğan Halkası",
        name_en: "Onion Rings",
        price: 180,
        currency: "₺",
        prepMin: 12,
        desc: "Çıtır kaplama soğan halkası, dip sos eşliğinde.",
        desc_en: "Crispy onion rings served with dip sauce.",
        allergens: ["gluten"],
        images: [
            "https://images.unsplash.com/photo-1598514982841-93b4f2ae7f38?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: [],
        tags_en: []
    },
    {
        id: "p-303",
        category: "atistirmaliklar",
        name: "Çıtır Tavuk Parçaları",
        name_en: "Crispy Chicken Bites",
        price: 260,
        currency: "₺",
        prepMin: 15,
        desc: "Baharatlı çıtır tavuk, ballı hardal ve acı sos ile.",
        desc_en: "Spiced crispy chicken, served with honey mustard and hot sauce.",
        allergens: ["gluten", "egg"],
        images: [
            "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Paylaşmalık"],
        tags_en: ["For Sharing"]
    },

    {
        id: "p-401",
        category: "salatalar",
        name: "Sezar Salata",
        name_en: "Caesar Salad",
        price: 290,
        currency: "₺",
        prepMin: 10,
        desc: "Romaine marul, kruton, parmesan, sezar sos.",
        desc_en: "Romaine, croutons, parmesan, Caesar dressing.",
        allergens: ["gluten", "milk", "egg"],
        images: [
            "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Yeni!"],
        tags_en: ["New!"]
    },
    {
        id: "p-402",
        category: "salatalar",
        name: "Akdeniz Salata",
        name_en: "Mediterranean Salad",
        price: 260,
        currency: "₺",
        prepMin: 9,
        desc: "Mevsim yeşillikleri, zeytin, domates, salatalık, beyaz peynir, zeytinyağı-limon.",
        desc_en: "Seasonal greens, olives, tomato, cucumber, feta, olive oil & lemon.",
        allergens: ["milk"],
        images: [
            "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Fit"],
        tags_en: ["Fit"]
    },
    {
        id: "p-403",
        category: "salatalar",
        name: "Ton Balıklı Salata",
        name_en: "Tuna Salad",
        price: 320,
        currency: "₺",
        prepMin: 10,
        desc: "Ton balığı, mevsim yeşillikleri, mısır, kapari, özel sos.",
        desc_en: "Tuna, seasonal greens, corn, capers, house dressing.",
        allergens: ["fish"],
        images: [
            "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: [],
        tags_en: []
    },

    {
        id: "p-501",
        category: "pizzalar",
        name: "Margherita",
        name_en: "Margherita",
        price: 340,
        currency: "₺",
        prepMin: 16,
        desc: "Domates sos, mozzarella, fesleğen.",
        desc_en: "Tomato sauce, mozzarella, basil.",
        allergens: ["gluten", "milk"],
        images: [
            "https://images.unsplash.com/photo-1601924582975-7b6b6f5b9b4b?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1548365328-8b849e6f0b4c?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Klasik"],
        tags_en: ["Classic"]
    },
    {
        id: "p-502",
        category: "pizzalar",
        name: "Trüflü Mantarlı Pizza",
        name_en: "Truffle Mushroom Pizza",
        price: 420,
        currency: "₺",
        prepMin: 18,
        desc: "Mozzarella, mantar, trüf yağı, roka dokunuşu.",
        desc_en: "Mozzarella, mushrooms, truffle oil, a touch of arugula.",
        allergens: ["gluten", "milk"],
        images: [
            "https://images.unsplash.com/photo-1548365328-8b849e6f0b4c?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1601924582975-7b6b6f5b9b4b?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["En Çok Tercih"],
        tags_en: ["Most Popular"]
    },
    {
        id: "p-503",
        category: "pizzalar",
        name: "Pepperoni",
        name_en: "Pepperoni",
        price: 410,
        currency: "₺",
        prepMin: 18,
        desc: "Domates sos, mozzarella, pepperoni, baharat dokunuşu.",
        desc_en: "Tomato sauce, mozzarella, pepperoni, spice finish.",
        allergens: ["gluten", "milk"],
        images: [
            "https://images.unsplash.com/photo-1548365328-8b849e6f0b4c?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1601924582975-7b6b6f5b9b4b?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: [],
        tags_en: []
    },

    {
        id: "p-601",
        category: "hamburgerler",
        name: "Maison Burger",
        name_en: "Maison Burger",
        price: 420,
        currency: "₺",
        prepMin: 16,
        desc: "Dana köfte, cheddar, karamelize soğan, özel sos, patates eşliğinde.",
        desc_en: "Beef patty, cheddar, caramelized onion, house sauce, served with fries.",
        allergens: ["gluten", "milk", "egg"],
        images: [
            "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Signature"],
        tags_en: ["Signature"]
    },
    {
        id: "p-602",
        category: "hamburgerler",
        name: "Trüflü Burger",
        name_en: "Truffle Burger",
        price: 490,
        currency: "₺",
        prepMin: 18,
        desc: "Dana köfte, trüf mayonez, mantar, cheddar, patates ile.",
        desc_en: "Beef patty, truffle mayo, mushrooms, cheddar, served with fries.",
        allergens: ["gluten", "milk", "egg"],
        images: [
            "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["En Çok Tercih"],
        tags_en: ["Most Popular"]
    },
    {
        id: "p-603",
        category: "hamburgerler",
        name: "Çıtır Tavuk Burger",
        name_en: "Crispy Chicken Burger",
        price: 390,
        currency: "₺",
        prepMin: 15,
        desc: "Çıtır tavuk, marul, turşu, özel sos, patates ile.",
        desc_en: "Crispy chicken, lettuce, pickles, house sauce, served with fries.",
        allergens: ["gluten", "egg"],
        images: [
            "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: [],
        tags_en: []
    },

    {
        id: "p-701",
        category: "tatlilar",
        name: "Çikolatalı Fondant",
        name_en: "Chocolate Fondant",
        price: 260,
        currency: "₺",
        prepMin: 10,
        desc: "Akışkan bitter çikolata, vanilya dondurma.",
        desc_en: "Molten dark chocolate with vanilla ice cream.",
        allergens: ["milk", "egg", "gluten"],
        images: [
            "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1518131678677-0b1e0c4b2d4e?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Favori"],
        tags_en: ["Favorite"]
    },
    {
        id: "p-702",
        category: "tatlilar",
        name: "San Sebastian Cheesecake",
        name_en: "San Sebastian Cheesecake",
        price: 280,
        currency: "₺",
        prepMin: 8,
        desc: "Karamelize üst katman, kremamsı iç doku.",
        desc_en: "Caramelized top, creamy center.",
        allergens: ["milk", "egg"],
        images: [
            "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["En Çok Tercih"],
        tags_en: ["Most Popular"]
    },
    {
        id: "p-703",
        category: "tatlilar",
        name: "Tiramisu",
        name_en: "Tiramisu",
        price: 270,
        currency: "₺",
        prepMin: 8,
        desc: "Kahve aroması, mascarpone kreması.",
        desc_en: "Coffee aroma with mascarpone cream.",
        allergens: ["milk", "egg", "gluten"],
        images: [
            "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: [],
        tags_en: []
    },

    {
        id: "p-801",
        category: "sicak-icecekler",
        name: "Çay",
        name_en: "Tea",
        price: 45,
        currency: "₺",
        prepMin: 5,
        desc: "Demleme çay.",
        desc_en: "Brewed tea.",
        allergens: [],
        images: [
            "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1517578239113-b03992dcdd25?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: [],
        tags_en: []
    },
    {
        id: "p-802",
        category: "sicak-icecekler",
        name: "Sıcak Çikolata",
        name_en: "Hot Chocolate",
        price: 140,
        currency: "₺",
        prepMin: 7,
        desc: "Bitter çikolata ve süt ile.",
        desc_en: "Made with dark chocolate and milk.",
        allergens: ["milk"],
        images: [
            "https://images.unsplash.com/photo-1517578239113-b03992dcdd25?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: [],
        tags_en: []
    },
    {
        id: "p-803",
        category: "sicak-icecekler",
        name: "Bitki Çayı (Nane-Limon)",
        name_en: "Herbal Tea (Mint & Lemon)",
        price: 95,
        currency: "₺",
        prepMin: 6,
        desc: "Rahatlatıcı bitki çayı.",
        desc_en: "A soothing herbal tea.",
        allergens: [],
        images: [
            "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1517578239113-b03992dcdd25?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Alkolsüz"],
        tags_en: ["Non-alcoholic"]
    },

    {
        id: "p-901",
        category: "kahveler",
        name: "Americano",
        name_en: "Americano",
        price: 120,
        currency: "₺",
        prepMin: 5,
        desc: "Yoğun espresso, sıcak su ile.",
        desc_en: "Bold espresso topped with hot water.",
        allergens: [],
        images: [
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: [],
        tags_en: []
    },
    {
        id: "p-902",
        category: "kahveler",
        name: "Latte",
        name_en: "Latte",
        price: 150,
        currency: "₺",
        prepMin: 6,
        desc: "Espresso ve ipeksi süt köpüğü.",
        desc_en: "Espresso with silky steamed milk.",
        allergens: ["milk"],
        images: [
            "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Sütlü"],
        tags_en: ["With milk"]
    },
    {
        id: "p-903",
        category: "kahveler",
        name: "Flat White",
        name_en: "Flat White",
        price: 150,
        currency: "₺",
        prepMin: 6,
        desc: "Yoğun espresso ve ipeksi süt köpüğü.",
        desc_en: "Strong espresso with silky milk foam.",
        allergens: ["milk"],
        images: [
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1523942839745-7848d1c5f77f?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: [],
        tags_en: []
    },

    {
        id: "p-1001",
        category: "limonatalar",
        name: "Klasik Limonata",
        name_en: "Classic Lemonade",
        price: 140,
        currency: "₺",
        prepMin: 5,
        desc: "Taze limon, hafif şeker dengesi, buz.",
        desc_en: "Fresh lemon, balanced sweetness, ice.",
        allergens: [],
        images: [
            "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1464306208223-e0b4495a5553?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Alkolsüz"],
        tags_en: ["Non-alcoholic"]
    },
    {
        id: "p-1002",
        category: "limonatalar",
        name: "Çilekli Limonata",
        name_en: "Strawberry Lemonade",
        price: 160,
        currency: "₺",
        prepMin: 6,
        desc: "Çilek püresi, taze limon, buz.",
        desc_en: "Strawberry puree, fresh lemon, ice.",
        allergens: [],
        images: [
            "https://images.unsplash.com/photo-1464306208223-e0b4495a5553?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Yeni!"],
        tags_en: ["New!"]
    },
    {
        id: "p-1003",
        category: "limonatalar",
        name: "Naneli Limonata",
        name_en: "Mint Lemonade",
        price: 160,
        currency: "₺",
        prepMin: 6,
        desc: "Taze nane, limon, buz.",
        desc_en: "Fresh mint, lemon, ice.",
        allergens: [],
        images: [
            "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1464306208223-e0b4495a5553?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Ferah"],
        tags_en: ["Refreshing"]
    },

    {
        id: "p-1101",
        category: "soguk-kahveler",
        name: "Iced Americano",
        name_en: "Iced Americano",
        price: 140,
        currency: "₺",
        prepMin: 5,
        desc: "Buz üzerinde americano.",
        desc_en: "Americano served over ice.",
        allergens: [],
        images: [
            "https://images.unsplash.com/photo-1523942839745-7848d1c5f77f?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: [],
        tags_en: []
    },
    {
        id: "p-1102",
        category: "soguk-kahveler",
        name: "Iced Latte",
        name_en: "Iced Latte",
        price: 170,
        currency: "₺",
        prepMin: 6,
        desc: "Espresso, süt, buz.",
        desc_en: "Espresso, milk, ice.",
        allergens: ["milk"],
        images: [
            "https://images.unsplash.com/photo-1523942839745-7848d1c5f77f?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Sütlü"],
        tags_en: ["With milk"]
    },
    {
        id: "p-1103",
        category: "soguk-kahveler",
        name: "Cold Brew",
        name_en: "Cold Brew",
        price: 180,
        currency: "₺",
        prepMin: 5,
        desc: "Soğuk demleme kahve, buz.",
        desc_en: "Cold brew coffee over ice.",
        allergens: [],
        images: [
            "https://images.unsplash.com/photo-1523942839745-7848d1c5f77f?auto=format&fit=crop&w=1400&q=80",
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80"
        ],
        tags: ["Özel Demleme"],
        tags_en: ["Special Brew"]
    }
];
