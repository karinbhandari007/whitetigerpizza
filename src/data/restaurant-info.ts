export const restaurantInfo = {
  name: "White Tiger Pizza & Curry",
  shortName: "White Tiger",
  tagline: "Bold Flavors. Timeless Hospitality. Unforgettable Dining.",
  description:
    "White Tiger Pizza & Curry brings together handcrafted pizzas, authentic curries, premium ingredients, and warm hospitality to create a dining experience that's both comforting and unforgettable.",
  address: {
    line1: "6826 Piedmont Center Plaza",
    line2: "Gainesville, VA 20155",
    full: "6826 Piedmont Center Plaza, Gainesville, VA 20155",
  },
  phone: "(703) 743-2941",
  phoneHref: "tel:+1703743291",
  // TODO: replace with the restaurant's real WhatsApp Business number.
  whatsappHref:
    "https://wa.me/1703743291?text=" +
    encodeURIComponent("Hi White Tiger, I'd like to ask about..."),
  email: "hello@whitetigerpizzacurry.com",
  hours: [{ days: "Tuesday – Sunday", time: "11:00 AM – 9:30 PM" }],
  mapEmbedSrc:
    "https://www.google.com/maps?q=482+King+Street+West+Toronto+ON&output=embed",
  mapDirectionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=482+King+Street+West+Toronto+ON",

  social: [
    {
      label: "Instagram",
      id: "instagram",
      href: "https://instagram.com/whitetigerdmv",
    },
    {
      label: "Facebook",
      id: "facebook",
      href: "https://facebook.com/whitetigerdmv",
    },
    { label: "TikTok", id: "tiktok", href: "https://tiktok.com/whitetigerdmv" },
  ],
  // TODO: replace with the restaurant's real POS/online-ordering link.
  orderOnlineHref:
    "https://white-tiger-pizza-curry-gainesville.cloveronline.com/",
  orderOnlineSliceHref:
    "https://slicelife.com/restaurants/va/gainesville/20155/white-tiger-pizza-curry/menu",
} as const;
