const productsInfo = [
    {
        id: "rooh",
        name: "RooH",
        tagline: "Minimal elegance for bridesmaids & wedding guests",
        price: "₹14,999",
        description: "You kept asking how it looks when worn... So here is ROOH. Minimal elegance tailored perfectly for bridesmaids and wedding guests who love keeping it classy. Crafted meticulously to elevate your grace with a design that whispers sophistication.",
        images: [
            "https://ringtonehub9.com/wp-content/uploads/2026/03/You-kept-asking-how-it-looks-when-worn_.-__So-here-is-ROOH✨_Minimal-elegance-for-bridesmaids-_-wedding-guests-who-love-keeping-it-classy-__Color-customis_3.jpg",
            "https://ringtonehub9.com/wp-content/uploads/2026/03/You-kept-asking-how-it-looks-when-worn_.-__So-here-is-ROOH✨_Minimal-elegance-for-bridesmaids-_-wedding-guests-who-love-keeping-it-classy-__Color-customis_2.jpg",
            "https://ringtonehub9.com/wp-content/uploads/2026/03/You-kept-asking-how-it-looks-when-worn_.-__So-here-is-ROOH✨_Minimal-elegance-for-bridesmaids-_-wedding-guests-who-love-keeping-it-classy-__Color-customis_1.jpg",
            "https://ringtonehub9.com/wp-content/uploads/2026/03/You-kept-asking-how-it-looks-when-worn_.-__So-here-is-ROOH✨_Minimal-elegance-for-bridesmaids-_-wedding-guests-who-love-keeping-it-classy-__Color-customis_4.jpg"
        ]
    },
    {
        id: "noor",
        name: "Noor",
        tagline: "A creation that doesn't demand attention, it simply glows.",
        price: "₹29,999",
        description: "Introducing NOOR. A beautifully flowing masterpiece. Thoughtfully crafted with delicate, intricate detailing. Noor is designed for the moments that truly deserve to be luminous.",
        images: [
            "https://ringtonehub9.com/wp-content/uploads/2026/03/Introducing-NOOR-✨__A-creation-that-doesn_t-demand-attention-_it-simply-glows._Thoughtfully-crafted_-delicately-detailed__Noor-is-for-moments-that-deserv.jpg",
            "https://ringtonehub9.com/wp-content/uploads/2026/03/Introducing-NOOR-✨__A-creation-that-doesn_t-demand-attention-_it-simply-glows._Thoughtfully-crafted_-delicately-detailed__Noor-is-for-moments-that-deser_3.jpg",
            "https://ringtonehub9.com/wp-content/uploads/2026/03/Introducing-NOOR-✨__A-creation-that-doesn_t-demand-attention-_it-simply-glows._Thoughtfully-crafted_-delicately-detailed__Noor-is-for-moments-that-deser_2.jpg",
            "https://ringtonehub9.com/wp-content/uploads/2026/03/Introducing-NOOR-✨__A-creation-that-doesn_t-demand-attention-_it-simply-glows._Thoughtfully-crafted_-delicately-detailed__Noor-is-for-moments-that-deser_1.jpg"
        ]
    }
];

// Helper to get product by ID
function getProductById(id) {
    return productsInfo.find(p => p.id === id);
}
