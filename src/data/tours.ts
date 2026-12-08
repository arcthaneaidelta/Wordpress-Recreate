export interface TourVariationOption {
  id: string;
  label: string;
  price: number;
}

export interface TourVariation {
  label: string;
  type: "select" | "radio";
  setPrice: boolean;
  required: boolean;
  options: TourVariationOption[];
}

export interface TourData {
  slug: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  cardImg: string;
  cardAlt: string;
  shortDesc: string;
  maxPeople: string;
  featuredOnHome: boolean;
  hideFromMainArchive?: boolean;
  order: number;
  regularPrice: number | null;
  salePrice: number;
  baseTicketPrice: number;
  infoBar: string[];
  heroImages: { src: string; alt: string }[];
  gallery: string[];
  variations: TourVariation[];
  disabledDates: string[];
  overviewHtml: string;
  itineraryHtml: string;
}

export const TOURS: TourData[] = [
  {
    "slug": "two-hour-boat-tour-bangkok",
    "title": "2 Hour Private Canal Boat Tour with Multiple Stops",
    "metaTitle": "2 hour private canal boat tour in Bangkok - Bangkok by the River",
    "metaDesc": "Experience a two-hour private canal boat tour in Bangkok and discover the peaceful Thonburi canals by longtail boat or Thai flatboat.",
    "cardImg": "/images/uploads/2016/11/10-300x300.jpg",
    "cardAlt": "big buddha with boats",
    "shortDesc": "Experience a two-hour boat tour and discover the many canals in Bangkok",
    "maxPeople": "Max. 8 people",
    "featuredOnHome": true,
    "order": 1,
    "regularPrice": 4000,
    "salePrice": 3500,
    "baseTicketPrice": 3500,
    "infoBar": [
      "Duration: 2 hours",
      "Group size: Max. 8 people",
      "Language: English"
    ],
    "heroImages": [
      {
        "src": "/images/uploads/2016/11/10.jpg",
        "alt": "big buddha with boats"
      },
      {
        "src": "/images/uploads/2016/11/4.jpg",
        "alt": ""
      },
      {
        "src": "/images/uploads/2016/11/7-1.jpg",
        "alt": "Long Tail Boat tour"
      }
    ],
    "gallery": [
      "/images/uploads/2016/11/10.jpg",
      "/images/uploads/2016/11/4.jpg",
      "/images/uploads/2016/11/7-1.jpg",
      "/images/uploads/2016/11/6-1.jpg",
      "/images/uploads/2016/11/7.jpg",
      "/images/uploads/2016/11/8.jpg",
      "/images/uploads/2016/11/9-1.jpg",
      "/images/uploads/2016/11/11.jpg",
      "/images/uploads/2016/11/12.jpg",
      "/images/uploads/2016/11/14.jpg",
      "/images/uploads/2016/11/15.jpg",
      "/images/uploads/2016/11/19-1.jpg",
      "/images/uploads/2016/11/20.jpg",
      "/images/uploads/2016/11/29.jpg",
      "/images/uploads/2016/11/31.jpg",
      "/images/uploads/2016/11/39.jpg",
      "/images/uploads/2016/11/45.jpg",
      "/images/uploads/2016/11/44.jpg",
      "/images/uploads/2016/11/42.jpg",
      "/images/uploads/2016/11/35.jpg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.34.43.jpeg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.29.35.jpeg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.24.52.jpeg",
      "/images/uploads/2016/11/JPEG-image-47B4-A47E-99-0.jpeg",
      "/images/uploads/2016/11/JPEG-image-416B-867D-22-0.jpeg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.25.35.jpeg"
    ],
    "variations": [
      {
        "label": "time",
        "type": "select",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "1740215671562",
            "label": "08:00 - 10:00",
            "price": 0
          },
          {
            "id": "1724830012722",
            "label": "09:00 - 11:00",
            "price": 0
          },
          {
            "id": "1740215679078",
            "label": "10:00 - 12:00",
            "price": 0
          },
          {
            "id": "1740215687243",
            "label": "11:00 - 13:00",
            "price": 0
          },
          {
            "id": "1724830114805",
            "label": "12:00 - 14:00",
            "price": 0
          },
          {
            "id": "1755154441606",
            "label": "13.00 - 15.00",
            "price": 0
          },
          {
            "id": "1724830126904",
            "label": "14:00 - 16:00",
            "price": 0
          },
          {
            "id": "1740215695180",
            "label": "15.00 - 17.00",
            "price": 0
          },
          {
            "id": "1755154410889",
            "label": "16.00 - 18.00",
            "price": 0
          }
        ]
      },
      {
        "label": "Group size",
        "type": "radio",
        "setPrice": true,
        "required": true,
        "options": [
          {
            "id": "1755152889300",
            "label": "1-4 people",
            "price": 0
          },
          {
            "id": "1755153024417",
            "label": "5-8 people",
            "price": 400
          }
        ]
      },
      {
        "label": "Type of boat",
        "type": "radio",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "1725592326547",
            "label": "Thai flatboat (max 6 people)",
            "price": 0
          },
          {
            "id": "1725592367664",
            "label": "Longtail boat (max 8 people)",
            "price": 0
          }
        ]
      },
      {
        "label": "Certified guide",
        "type": "radio",
        "setPrice": true,
        "required": true,
        "options": [
          {
            "id": "1725592530962",
            "label": "Without guide",
            "price": 0
          },
          {
            "id": "1672197189067",
            "label": "English guide",
            "price": 2000
          }
        ]
      }
    ],
    "disabledDates": [
      "2022/12/28",
      "2022/12/29",
      "2022/12/30",
      "2022/12/31",
      "2025/08/24",
      "2025/08/25",
      "2026/08/27",
      "2026/08/28",
      "2026/08/30",
      "2026/08/14",
      "2026/09/10",
      "2026/09/11",
      "2026/11/14",
      "2026/11/26",
      "2026/12/20",
      "2026/12/21",
      "2026/12/22",
      "2026/12/24",
      "2026/12/27",
      "2026/12/30",
      "2026/12/05"
    ],
    "overviewHtml": "<p>Enjoy a 2 hour longtail boat ride in Bangkok and discover the city from a completely different perspective. During this private canal boat tour, you’ll cruise through quiet waterways while also having the flexibility to stop at one or two local highlights. For example, you might visit a temple, explore a floating market, or choose another hidden spot along the route. In addition, you can select your preferred boat type. Either a traditional longtail boat or a Thai flat boat, both offering a close-up view of life along Bangkok’s canals.</p>\n<p>As you continue your boat ride, you’ll pass wooden houses, temples and peaceful neighborhoods. Moreover, the route takes you through the canals of Thonburi. Thonburi is a calmer side of Bangkok Along the way, you’ll see locals going about their daily routines, children playing by the water, and monks walking between temples. This makes the experience feel authentic and personal.</p>\n<p>During this 2-hour private canal boat tour, you can also include one or two stops of around 30 minutes each. For instance, visit Wat Paknam Phasi Charoen, known for its impressive Big Buddha, or explore Baan Silapin (Artist House). This is a charming riverside art space. At the temple, you can even feed the fish, a traditional Thai activity believed to bring good luck. Meanwhile, if you prefer to stay on the water, you can skip the stops and enjoy a full two-hour cruise instead.</p>\n<p>Simply let us know your preference when booking your 2 hour flatboat or longtail boat ride in Bangkok, and we’ll arrange everything in advance with your boat driver.</p>\n<p>*Choose one stop for 30–45 minutes (Wat Paknam Phasi Charoen or Baan Silapin), giving you around 1.5 hours on the boat.<br />\nPrefer a non-stop experience? Just request a continuous boat ride when booking.</p>\n<p>If you’d like to spend more time at each stop or make more stops, we recommend our <a href=\"/tours/three-hour-boat-tour-bangkok\">3-hour private canal boat tour in Bangkok</a>. It’s similar to this one but gives you the chance to enjoy certain stops at a more relaxed pace.</p>\n<p><img fetchpriority=\"high\" fetchpriority=\"high\" decoding=\"async\" class=\"alignnone wp-image-10584 size-full\" src=\"/images/uploads/2016/11/Tour-Route-2026-Meeting-Point-MRT-Bang-Phai-1.jpg\" alt=\"\" width=\"2000\" height=\"1414\" /></p>\n<hr />\n<p>&nbsp;</p>\n<div class=\"tour-content-add-information\">\n<h4 id=\"whats-included\">What&#8217;s Included</h4>\n<ul style=\"column-count: 2;\">\n<li><span style=\"font-weight: 400;\">Boat ride with friendly driver</span></li>\n<li><span style=\"font-weight: 400;\">1 stops or you can request non-stop boat trip</span></li>\n<li><span style=\"font-weight: 400;\">Refreshing drinks</span></li>\n<li><span style=\"font-weight: 400;\">Raincoats </span></li>\n<li><span style=\"font-weight: 400;\">Life jackets </span></li>\n<li><span style=\"font-weight: 400;\">Insurance</span></li>\n</ul>\n<p>&nbsp;</p>\n</div>\n<hr />\n<div class=\"tour-content-add-information\">\n<h4></h4>\n<h4 id=\"additional-info\">Additional Information</h4>\n<ul style=\"column-count: 2;\">\n<li>Meeting Point at Metro MRT Bang Phai (BL33), Exit 1, Phetkasem 19/1, Phasi Charoen, Bangkok</li>\n<li>The boat tour lasts approximately 2 hours</li>\n<li>Multiple departures throughout the day</li>\n<li>A reservation is required for this boat tour</li>\n<li>Tour available in multiple languages upon request</li>\n<li>Maximum group size is 8 passengers per boat</li>\n<li>Recommend to wear comfortable clothing and bring sunscreen</li>\n</ul>\n</div>",
    "itineraryHtml": "<p><img decoding=\"async\" class=\"alignnone wp-image-10589 size-full\" src=\"/images/uploads/2025/08/2026-3.png\" alt=\"\" width=\"1414\" height=\"2000\" /></p>"
  },
  {
    "slug": "private-sunset-boat-tour-bangkok",
    "title": "2-Hour Private Sunset Boat Tour in Bangkok",
    "metaTitle": "2-Hour Private Sunset Boat Tour in Bangkok",
    "metaDesc": "Private 2-hour sunset boat tour through Bangkok’s peaceful Thonburi canals. See glowing temples, locals by the water, and daily life.",
    "cardImg": "/images/uploads/2025/08/2-hour-boat-tour-canal-300x300.jpg",
    "cardAlt": "2-Hour Private Sunset Boat Tour in Bangkok",
    "shortDesc": "Private 2-hour sunset boat tour through Bangkok’s peaceful Thonburi canals. See glowing temples, locals by the water, and daily life...",
    "maxPeople": "Max. 8 people",
    "featuredOnHome": true,
    "order": 2,
    "regularPrice": null,
    "salePrice": 3500,
    "baseTicketPrice": 3500,
    "infoBar": [
      "Duration: 2 hours",
      "Group size: Max. 8 people",
      "Language: English"
    ],
    "heroImages": [
      {
        "src": "/images/uploads/2025/08/2-hour-boat-tour-canal.jpg",
        "alt": ""
      },
      {
        "src": "/images/uploads/2016/11/6-2.jpg",
        "alt": "Traditional Flat Boat tour"
      },
      {
        "src": "/images/uploads/2016/11/7-1.jpg",
        "alt": "Long Tail Boat tour"
      }
    ],
    "gallery": [
      "/images/uploads/2025/08/2-hour-boat-tour-canal.jpg",
      "/images/uploads/2016/11/6-2.jpg",
      "/images/uploads/2016/11/7-1.jpg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.25.35.jpeg",
      "/images/uploads/2016/11/31.jpg",
      "/images/uploads/2016/11/19-1.jpg",
      "/images/uploads/2016/11/6-1.jpg",
      "/images/uploads/2016/11/7.jpg",
      "/images/uploads/2016/11/45.jpg",
      "/images/uploads/2016/11/16.jpg"
    ],
    "variations": [
      {
        "label": "time",
        "type": "select",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "1755221596507",
            "label": "16:00 - 18:00",
            "price": 0
          }
        ]
      },
      {
        "label": "Group size",
        "type": "radio",
        "setPrice": true,
        "required": true,
        "options": [
          {
            "id": "1755221666592",
            "label": "1-4 people",
            "price": 0
          },
          {
            "id": "1755221647708",
            "label": "5-8 people",
            "price": 400
          }
        ]
      },
      {
        "label": "Type of boat",
        "type": "radio",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "1755221793411",
            "label": "Thai flatboat (max 6 people)",
            "price": 0
          },
          {
            "id": "1755221687959",
            "label": "Longtail boat (max 8 people)",
            "price": 0
          }
        ]
      },
      {
        "label": "Certified guide",
        "type": "radio",
        "setPrice": true,
        "required": true,
        "options": [
          {
            "id": "1755221834444",
            "label": "Without guide",
            "price": 0
          },
          {
            "id": "1755221823344",
            "label": "English guide",
            "price": 2000
          }
        ]
      }
    ],
    "disabledDates": [
      "2026/08/27",
      "2026/08/28",
      "2026/08/30",
      "2026/08/14",
      "2026/09/10",
      "2026/09/11",
      "2026/11/14",
      "2026/11/26",
      "2026/12/20",
      "2026/12/21",
      "2026/12/22",
      "2026/12/24",
      "2026/12/27",
      "2026/12/30",
      "2026/12/05"
    ],
    "overviewHtml": "<p>End your day with a relaxing sunset boat tour Bangkok experience and see the city in a completely different light. As the sun slowly sets, the canals of Thonburi become quieter, softer, and more atmospheric. As a result, this sunset canal tour in Bangkok offers the perfect balance between sightseeing and unwinding after a busy day.</p>\n<p>First, you can choose between a long tail boat or a traditional Thai flat boat. Since you’ll have the boat privately for your group, you can fully enjoy the peaceful surroundings. For our sunset boat tour, we recommend the flat boat. This gives you a better front view and a more open perspective. On the photos above you can see the difference between a long tail boat and a flatboat. As you cruise through the smaller canals, you’ll notice how life slows down.</p>\n<p>Meanwhile, the changing light makes everything along the canals look even more beautiful. This is the ideal moment to take photos or simply enjoy the scenery. At the same time, you’ll see locals cooking by the water or sitting outside their homes. Because of this, the sunset canal tour in Bangkok gives you a genuine glimpse into daily life that many visitors never experience.</p>\n<p>Above all, this sunset boat tour Bangkok is about slowing down and enjoying the moment. You’ll spend most of the time cruising, but if you like, you can also add one or two short stops along the way. Whether you travel with friends, family, or your partner, this private experience offers a calm and memorable way to discover another side of Bangkok. For the best experience, we recommend starting the tour around 4:00 PM.</p>\n<p><span style=\"font-weight: 400;\">So, are you looking for a relaxing way to end your afternoon in Bangkok? Then our 2-hour private sunset boat tour in Bangkok is perfect for you. We also have another <a href=\"/tours/two-hour-boat-tour-bangkok\">2-hour long-tail boat tour in Bangkok</a> that you can do earlier during the day.<br />\n<img fetchpriority=\"high\" fetchpriority=\"high\" decoding=\"async\" class=\"alignnone wp-image-10584 size-full\" src=\"/images/uploads/2016/11/Tour-Route-2026-Meeting-Point-MRT-Bang-Phai-1.jpg\" alt=\"\" width=\"2000\" height=\"1414\" /><br />\n</span></p>\n<p>&nbsp;</p>\n<hr />\n<p>&nbsp;</p>\n<div class=\"tour-content-add-information\">\n<h4 id=\"whats-included\">What&#8217;s Included</h4>\n<ul style=\"column-count: 2;\">\n<li><span style=\"font-weight: 400;\">Boat ride with friendly driver</span></li>\n<li><span style=\"font-weight: 400;\">1 stops or you can request non-stop boat trip</span></li>\n<li><span style=\"font-weight: 400;\">Refreshing drinks</span></li>\n<li><span style=\"font-weight: 400;\">Raincoats </span></li>\n<li><span style=\"font-weight: 400;\">Life jackets </span></li>\n<li><span style=\"font-weight: 400;\">Insurance</span></li>\n</ul>\n<p>&nbsp;</p>\n</div>\n<hr />\n<div class=\"tour-content-add-information\">\n<h4></h4>\n<h4 id=\"additional-info\">Additional Information</h4>\n<ul style=\"column-count: 2;\">\n<li>Meeting Point at Metro MRT Bang Phai (BL33), Exit 1, Phetkasem 19/1, Phasi Charoen, Bangkok</li>\n<li>The boat tour lasts approximately 2 hours</li>\n<li>Multiple departures throughout the day</li>\n<li>A reservation is required for this boat tour</li>\n<li>Tour available in multiple languages upon request</li>\n<li>Maximum group size is 8 passengers</li>\n<li>Recommend to wear comfortable clothing and bring sunscreen</li>\n</ul>\n</div>",
    "itineraryHtml": "<p><img decoding=\"async\" class=\"alignnone wp-image-10589 size-full\" src=\"/images/uploads/2025/08/2026-3.png\" alt=\"\" width=\"1414\" height=\"2000\" /></p>"
  },
  {
    "slug": "three-hour-boat-tour-bangkok",
    "title": "3 Hour Private Canal Boat Tour in Bangkok (Multiple Stops)",
    "metaTitle": "3 hour private canal boat tour in Bangkok - Bangkok by the River",
    "metaDesc": "Combine a delightful 3-hour private boat tour with several stops along Bangkok's Thonburi canals.",
    "cardImg": "/images/uploads/2016/11/39-300x300.jpg",
    "cardAlt": "long tail boat near artist house",
    "shortDesc": "Combine a delightful boat tour with several stops along Bangkok's canals",
    "maxPeople": "Max. 8 people",
    "featuredOnHome": true,
    "order": 3,
    "regularPrice": 5500,
    "salePrice": 5000,
    "baseTicketPrice": 5000,
    "infoBar": [
      "Duration: 3 hours",
      "Group size: Max. 8 people",
      "Language: English"
    ],
    "heroImages": [
      {
        "src": "/images/uploads/2016/11/39.jpg",
        "alt": "long tail boat near artist house"
      },
      {
        "src": "/images/uploads/2016/11/4-1.jpg",
        "alt": "thai flat boat bangkok by the river"
      },
      {
        "src": "/images/uploads/2016/11/IMG_2556.jpg",
        "alt": "Long tail boat tour near temple"
      }
    ],
    "gallery": [
      "/images/uploads/2016/11/39.jpg",
      "/images/uploads/2016/11/4-1.jpg",
      "/images/uploads/2016/11/IMG_2556.jpg",
      "/images/uploads/2016/11/5.jpg",
      "/images/uploads/2016/11/6-1.jpg",
      "/images/uploads/2016/11/7.jpg",
      "/images/uploads/2016/11/8.jpg",
      "/images/uploads/2016/11/9-1.jpg",
      "/images/uploads/2016/11/10-1.jpg",
      "/images/uploads/2024/08/Canal-of-Bangkok.jpg",
      "/images/uploads/2016/11/20.jpg",
      "/images/uploads/2016/11/11.jpg",
      "/images/uploads/2016/11/12.jpg",
      "/images/uploads/2016/11/13.jpg",
      "/images/uploads/2016/11/15.jpg",
      "/images/uploads/2016/11/14.jpg",
      "/images/uploads/2016/11/19-1.jpg",
      "/images/uploads/2016/11/18-1.jpg",
      "/images/uploads/2016/11/17.jpg",
      "/images/uploads/2016/11/16.jpg",
      "/images/uploads/2016/11/29.jpg",
      "/images/uploads/2016/11/28.jpg",
      "/images/uploads/2024/08/Wat-Sai-temple.jpg",
      "/images/uploads/2024/08/Wooden-canal-house-bangkok.jpg",
      "/images/uploads/2016/11/34.jpg",
      "/images/uploads/2016/11/33.jpg",
      "/images/uploads/2016/11/32.jpg",
      "/images/uploads/2016/11/31.jpg",
      "/images/uploads/2016/11/30.jpg",
      "/images/uploads/2016/11/45.jpg",
      "/images/uploads/2016/11/44.jpg",
      "/images/uploads/2016/11/43.jpg",
      "/images/uploads/2016/11/42.jpg",
      "/images/uploads/2016/11/41.jpg",
      "/images/uploads/2016/11/40.jpg",
      "/images/uploads/2016/11/36.jpg",
      "/images/uploads/2016/11/35.jpg",
      "/images/uploads/2016/11/46.jpg"
    ],
    "variations": [
      {
        "label": "Time",
        "type": "select",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "1740216509326",
            "label": "08:00 - 11:00",
            "price": 0
          },
          {
            "id": "1724830020154",
            "label": "09:00 - 12:00",
            "price": 0
          },
          {
            "id": "1740216515825",
            "label": "10:00 - 13:00",
            "price": 0
          },
          {
            "id": "1724830240555",
            "label": "11:00 - 14:00",
            "price": 0
          },
          {
            "id": "1740216527457",
            "label": "12:00 - 15:00",
            "price": 0
          },
          {
            "id": "1724830240087",
            "label": "13:00 - 16:00",
            "price": 0
          },
          {
            "id": "1740216533557",
            "label": "15:00 - 18:00",
            "price": 0
          }
        ]
      },
      {
        "label": "Group size",
        "type": "radio",
        "setPrice": true,
        "required": true,
        "options": [
          {
            "id": "1755222326449",
            "label": "1-4 people",
            "price": 0
          },
          {
            "id": "1755222309832",
            "label": "5-8 people",
            "price": 500
          }
        ]
      },
      {
        "label": "Type of boat",
        "type": "radio",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "1725592403781",
            "label": "Thai flatboat (max 6 people)",
            "price": 0
          },
          {
            "id": "1725592333448",
            "label": "Longtail boat (max 8 people)",
            "price": 0
          }
        ]
      },
      {
        "label": "Certified guide",
        "type": "radio",
        "setPrice": true,
        "required": true,
        "options": [
          {
            "id": "1725592549712",
            "label": "Without guide",
            "price": 0
          },
          {
            "id": "1724725508662",
            "label": "English guide",
            "price": 2500
          }
        ]
      }
    ],
    "disabledDates": [
      "2025/08/24",
      "2025/08/25",
      "2026/08/27",
      "2026/08/28",
      "2026/08/30",
      "2026/08/14",
      "2026/09/10",
      "2026/09/11",
      "2026/11/14",
      "2026/11/26",
      "2026/12/20",
      "2026/12/21",
      "2026/12/22",
      "2026/12/24",
      "2026/12/27",
      "2026/12/30",
      "2026/12/05"
    ],
    "overviewHtml": "<p>Discover a different side of the city with a private long tail boat Bangkok experience that takes you deep into the canals of Thonburi. During this 3-hour tour (including two stops), you’ll explore the canals of Thonburi while enjoying a more personal and flexible trip. In addition, you can choose between a longtail boat or a traditional Thai flat boat. The photos above clearly show the differences. If you’re comparing the long tail boat Bangkok price, this tour offers great value with more time, more stops and a richer local experience.</p>\n<p>As you cruise deeper into the canals, you’ll quickly feel the contrast with the busy city center. Instead of traffic and crowds, the surroundings become calmer and more local. Along the way, you might spot small workshops, riverside gardens, and narrow walkways connecting homes. At the same time, daily life continues at a relaxed pace, with people chatting, repairing boats, or moving between canals.</p>\n<p>During the tour, you’ll also stop at two of the area’s highlights. Visit Wat Paknam Phasi Charoen, where you can feed the fish—a meaningful Thai tradition believed to bring good health and luck. After that, continue to Baan Silapin (Artist House), a unique riverside space filled with art, culture, and local charm. Along the way, you may also pass small markets, giving you a closer look at everyday life beyond the tourist areas.</p>\n<p>Overall, this long tail boat Bangkok tour is perfect if you want to slow down and truly connect with the city. You’ll have plenty of time to take photos, explore each stop, and enjoy the nice atmosphere. It doesn&#8217;t matter if you’re visiting Bangkok for the first time or returning again, this private boat tour offers a deeper and more memorable way to discover the canals.</p>\n<p>If temples or floating markets sound more like your style, you might enjoy our 3-hour <a href=\"/tours/three-hour-canal-boat-tour-weekends\">floating market boat tour</a> or our 3-hour <a href=\"/tours/private-canal-temple-tour-bangkok\">temple and canal tour in Bangkok</a>. The floating market tour is best experienced on weekends, when most markets are open and bustling with local life.</p>\n<div class=\"tour-content-what-included\">\n<p><img fetchpriority=\"high\" fetchpriority=\"high\" decoding=\"async\" class=\"alignnone wp-image-10584 size-full\" src=\"/images/uploads/2016/11/Tour-Route-2026-Meeting-Point-MRT-Bang-Phai-1.jpg\" alt=\"\" width=\"2000\" height=\"1414\" /></p>\n</div>\n<hr />\n<p>&nbsp;</p>\n<div class=\"tour-content-add-information\">\n<h4 id=\"whats-included\">What&#8217;s Included</h4>\n<ul style=\"column-count: 2;\">\n<li><span style=\"font-weight: 400;\">Boat ride with friendly driver</span></li>\n<li><span style=\"font-weight: 400;\">Multiple stops</span></li>\n<li><span style=\"font-weight: 400;\">Refreshing drinks</span></li>\n<li><span style=\"font-weight: 400;\">Local Thai snacks</span></li>\n<li><span style=\"font-weight: 400;\">Raincoats </span></li>\n<li><span style=\"font-weight: 400;\">Life jackets</span></li>\n<li><span style=\"font-weight: 400;\">Insurance</span></li>\n</ul>\n<p>&nbsp;</p>\n</div>\n<hr />\n<div class=\"tour-content-add-information\">\n<h4></h4>\n<h4 id=\"additional-info\">Additional Information</h4>\n<ul style=\"column-count: 2;\">\n<li>Metro MRT Bang Phai (BL33), Exit 1, Phetkasem 19/1, Phasi Charoen, Bangkok</li>\n<li>The boat tour lasts approximately 3 hours</li>\n<li>Multiple departures throughout the day</li>\n<li>A reservation is required for this boat tour</li>\n<li>Tours available in multiple languages upon request</li>\n<li>Maximum group size is 8 passengers per boat</li>\n<li>Recommend to wear comfortable clothing and bring sunscreen</li>\n</ul>\n</div>",
    "itineraryHtml": "<p><img decoding=\"async\" class=\"alignnone wp-image-10590 size-full\" src=\"/images/uploads/2016/11/2026-4.png\" alt=\"\" width=\"1414\" height=\"2000\" /></p>"
  },
  {
    "slug": "private-canal-temple-tour-bangkok",
    "title": "3-Hour Private Temple Tour by Long Tail or Traditional Flat Boat",
    "metaTitle": "3-Hour Private Temple Tour by Long Tail or Traditional Flat Boat",
    "metaDesc": "Private 3-hour temple boat tour through Bangkok’s peaceful Thonburi canals. Visit 2–3 unique temples and see local life along the water.",
    "cardImg": "/images/uploads/2016/11/6-1-300x300.jpg",
    "cardAlt": "wat paknam phasi charoen from canal tour",
    "shortDesc": "Private 3-hour temple boat tour through Bangkok’s peaceful Thonburi canals. Visit 2–3 unique temples, see local life along the water,...",
    "maxPeople": "Max. 8 people",
    "featuredOnHome": true,
    "order": 4,
    "regularPrice": null,
    "salePrice": 5000,
    "baseTicketPrice": 5000,
    "infoBar": [
      "Duration: 3 hours",
      "Group size: Max. 8 people",
      "Language: English"
    ],
    "heroImages": [
      {
        "src": "/images/uploads/2016/11/6-1.jpg",
        "alt": "wat paknam phasi charoen from canal tour"
      },
      {
        "src": "/images/uploads/2016/11/6-2.jpg",
        "alt": "Traditional Flat Boat tour"
      },
      {
        "src": "/images/uploads/2016/11/7-1.jpg",
        "alt": "Long Tail Boat tour"
      }
    ],
    "gallery": [
      "/images/uploads/2016/11/6-1.jpg",
      "/images/uploads/2016/11/6-2.jpg",
      "/images/uploads/2016/11/7-1.jpg",
      "/images/uploads/2024/08/2.png",
      "/images/uploads/2024/08/Wat-Nang-Ratchaworawihan.jpg",
      "/images/uploads/2024/08/Wat-Nuannoradit.jpg",
      "/images/uploads/2016/11/8.jpg",
      "/images/uploads/2016/11/14.jpg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.25.35.jpeg",
      "/images/uploads/2016/11/JPEG-image-416B-867D-22-0.jpeg"
    ],
    "variations": [
      {
        "label": "time",
        "type": "select",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "1755224429929",
            "label": "08:00 - 11:00",
            "price": 0
          },
          {
            "id": "1755224429714",
            "label": "09:00 - 12:00",
            "price": 0
          },
          {
            "id": "1755224429527",
            "label": "10:00 - 13:00",
            "price": 0
          },
          {
            "id": "1755224429297",
            "label": "11:00 - 14:00",
            "price": 0
          },
          {
            "id": "1755221596507",
            "label": "12:00 - 15:00",
            "price": 0
          },
          {
            "id": "1755221595905",
            "label": "13.00 - 16.00",
            "price": 0
          },
          {
            "id": "1755224488678",
            "label": "14.00 - 17:00",
            "price": 0
          }
        ]
      },
      {
        "label": "Group size",
        "type": "radio",
        "setPrice": true,
        "required": true,
        "options": [
          {
            "id": "1755221666592",
            "label": "1-4 people",
            "price": 0
          },
          {
            "id": "1755221647708",
            "label": "5-8 people",
            "price": 500
          }
        ]
      },
      {
        "label": "Type of boat",
        "type": "radio",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "1755221793411",
            "label": "Thai flatboat (max 6 people)",
            "price": 0
          },
          {
            "id": "1755221687959",
            "label": "Longtail boat (max 8 people)",
            "price": 0
          }
        ]
      },
      {
        "label": "Certified guide",
        "type": "radio",
        "setPrice": true,
        "required": true,
        "options": [
          {
            "id": "1755221834444",
            "label": "Without guide",
            "price": 0
          },
          {
            "id": "1755221823344",
            "label": "English guide",
            "price": 2500
          }
        ]
      }
    ],
    "disabledDates": [
      "2026/08/27",
      "2026/08/28",
      "2026/08/30",
      "2026/08/14",
      "2026/09/10",
      "2026/09/11",
      "2026/11/14",
      "2026/11/26",
      "2026/12/20",
      "2026/12/21",
      "2026/12/22",
      "2026/12/24",
      "2026/12/27",
      "2026/12/30",
      "2026/12/05"
    ],
    "overviewHtml": "<p>Experience a unique temple boat tour in Bangkok and explore the city from its peaceful canals. During this 3-hour Bangkok temple tour, you’ll travel through Thonburi by boat and visit temples that you can only easily reach from the water. To start, you can choose between a longtail boat or a traditional flat boat, depending on your comfort and preference. Both options offer great views, and the photos above help you compare the two.</p>\n<p>As the tour continues, you’ll not only visit temples but also see a more local side of Bangkok. Along the way, you’ll pass quiet neighborhoods, small canals, and everyday moments happening right by the water. Because of this, the experience feels calm and personal rather than busy or touristy. Step by step, you’ll discover how closely daily life and spirituality connect in this part of the city.</p>\n<p>During this Bangkok temple tour, you’ll stop at two or three different temples. Each one has its own atmosphere, style, and story. Some feel small and hidden, while others impress with detailed artwork and large Buddha statues. Even if you’re not religious, you’ll still enjoy the peaceful surroundings and cultural meaning behind each place.</p>\n<p>Most importantly, this temple boat tour in Bangkok gives you time to explore at your own pace. You won’t feel rushed, so you can walk around, take photos, and really take it all in. If you want a deeper understanding, you can also add a licensed English-speaking guide who shares insights along the way. Since every of our boats tour is private and flexible, you can easily adjust the route or stops. Just let us know before the tour starts.</p>\n<p>Is three hours not enough? Check out our 4-hour <a href=\"/tours/four-hour-boat-tour-bangkok\">private canal tour in Bangkok</a>. This extended tour gives you plenty of time to explore temples as well as other interesting attractions along the canals.</p>\n<p>&nbsp;</p>\n<hr />\n<p>&nbsp;</p>\n<div class=\"tour-content-add-information\">\n<h4 id=\"whats-included\">What&#8217;s Included</h4>\n<ul style=\"column-count: 2;\">\n<li><span style=\"font-weight: 400;\">Boat ride with friendly driver</span></li>\n<li>2-3 stops along the way</li>\n<li><span style=\"font-weight: 400;\">Refreshing drinks</span></li>\n<li><span style=\"font-weight: 400;\">Raincoats </span></li>\n<li><span style=\"font-weight: 400;\">Life jackets </span></li>\n<li><span style=\"font-weight: 400;\">Insurance</span></li>\n</ul>\n<p>&nbsp;</p>\n</div>\n<hr />\n<div class=\"tour-content-add-information\">\n<h4></h4>\n<h4 id=\"additional-info\">Additional Information</h4>\n<ul style=\"column-count: 2;\">\n<li>Metro MRT Bang Phai (BL33), Exit 1, Phetkasem 19/1, Phasi Charoen, Bangkok</li>\n<li>The boat tour lasts approximately 2 hours</li>\n<li>Multiple departures throughout the day</li>\n<li>A reservation is required for this boat tour</li>\n<li>Tour available in multiple languages upon request</li>\n<li>Maximum group size is 8 passengers per boat</li>\n<li>Recommend to wear comfortable clothing and bring sunscreen</li>\n</ul>\n</div>",
    "itineraryHtml": ""
  },
  {
    "slug": "three-hour-canal-boat-tour-weekends",
    "title": "3-Hour Private Weekend Floating Market Boat Tour with Local Guide",
    "metaTitle": "3-Hour Private Weekend Floating Market Boat Tour with Guide",
    "metaDesc": "Private 3-hour weekend floating market boat tour in Bangkok with licensed local English-speaking guide.",
    "cardImg": "/images/uploads/2016/11/40-300x300.jpg",
    "cardAlt": "long tail boat buy street food",
    "shortDesc": "Private 3-hour weekend floating market boat tour in Bangkok. Cruise peaceful Thonburi canals, explore a local market, taste Thai snacks,...",
    "maxPeople": "Max. 8 people",
    "featuredOnHome": false,
    "order": 5,
    "regularPrice": null,
    "salePrice": 7000,
    "baseTicketPrice": 7000,
    "infoBar": [
      "Duration: 3 hours",
      "Group size: Max. 8 people",
      "Language: English"
    ],
    "heroImages": [
      {
        "src": "/images/uploads/2016/11/40.jpg",
        "alt": "long tail boat buy street food"
      },
      {
        "src": "/images/uploads/2016/11/6-2.jpg",
        "alt": "Traditional Flat Boat tour"
      },
      {
        "src": "/images/uploads/2016/11/7-1.jpg",
        "alt": "Long Tail Boat tour"
      }
    ],
    "gallery": [
      "/images/uploads/2016/11/40.jpg",
      "/images/uploads/2016/11/6-2.jpg",
      "/images/uploads/2016/11/7-1.jpg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.34.43.jpeg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.29.35.jpeg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.24.52.jpeg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.25.35.jpeg",
      "/images/uploads/2016/11/JPEG-image-47B4-A47E-99-0.jpeg",
      "/images/uploads/2016/11/JPEG-image-416B-867D-22-0.jpeg",
      "/images/uploads/2016/11/IMG_2556.jpg",
      "/images/uploads/2016/11/Gallery-Website-1.jpg",
      "/images/uploads/2016/11/31.jpg",
      "/images/uploads/2016/11/38.jpg",
      "/images/uploads/2016/11/25.jpg",
      "/images/uploads/2016/11/23.jpg",
      "/images/uploads/2016/11/22.jpg",
      "/images/uploads/2016/11/21.jpg",
      "/images/uploads/2016/11/20.jpg",
      "/images/uploads/2016/11/11.jpg"
    ],
    "variations": [
      {
        "label": "time",
        "type": "select",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "1755224429929",
            "label": "08:00 - 11:00",
            "price": 0
          },
          {
            "id": "1755224429714",
            "label": "09:00 - 12:00",
            "price": 0
          },
          {
            "id": "1755224429527",
            "label": "10:00 - 13:00",
            "price": 0
          }
        ]
      },
      {
        "label": "Group size",
        "type": "radio",
        "setPrice": true,
        "required": true,
        "options": [
          {
            "id": "1755221666592",
            "label": "1-4 people",
            "price": 0
          },
          {
            "id": "1755221647708",
            "label": "5-8 people",
            "price": 500
          }
        ]
      },
      {
        "label": "Type of boat",
        "type": "radio",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "1755221793411",
            "label": "Thai flatboat (max 6 people)",
            "price": 0
          },
          {
            "id": "1755221687959",
            "label": "Longtail boat (max 8 people)",
            "price": 0
          }
        ]
      }
    ],
    "disabledDates": [
      "2026/05/18",
      "2026/05/19",
      "2026/05/20",
      "2026/05/21",
      "2026/05/22",
      "2026/05/29",
      "2026/05/28",
      "2026/05/27",
      "2026/05/26",
      "2026/05/25",
      "2026/06/01",
      "2026/06/05",
      "2026/06/04",
      "2026/06/03",
      "2026/06/02",
      "2026/06/08",
      "2026/06/09",
      "2026/06/10",
      "2026/06/11",
      "2026/06/12",
      "2026/06/19",
      "2026/06/18",
      "2026/06/17",
      "2026/06/16",
      "2026/06/15",
      "2026/06/22",
      "2026/06/23",
      "2026/06/24",
      "2026/06/25",
      "2026/06/26",
      "2026/06/30",
      "2026/06/29",
      "2026/07/01",
      "2026/07/02",
      "2026/07/03",
      "2026/07/10",
      "2026/07/09",
      "2026/07/08",
      "2026/07/07",
      "2026/07/06",
      "2026/07/13",
      "2026/07/14",
      "2026/07/15",
      "2026/07/16",
      "2026/07/17",
      "2026/07/24",
      "2026/07/23",
      "2026/07/22",
      "2026/07/21",
      "2026/07/20",
      "2026/07/27",
      "2026/07/28",
      "2026/07/29",
      "2026/07/30",
      "2026/07/31",
      "2026/08/03",
      "2026/08/10",
      "2026/08/17",
      "2026/08/24",
      "2026/08/25",
      "2026/08/18",
      "2026/08/11",
      "2026/08/04",
      "2026/08/05",
      "2026/08/12",
      "2026/08/19",
      "2026/08/26",
      "2026/08/27",
      "2026/08/20",
      "2026/08/13",
      "2026/08/06",
      "2026/08/07",
      "2026/08/14",
      "2026/08/21",
      "2026/08/28",
      "2026/08/30",
      "2026/08/31",
      "2026/09/11",
      "2026/09/01",
      "2026/09/07",
      "2026/09/14",
      "2026/09/21",
      "2026/09/28",
      "2026/09/29",
      "2026/09/22",
      "2026/09/15",
      "2026/09/08",
      "2026/09/02",
      "2026/09/09",
      "2026/09/16",
      "2026/09/23",
      "2026/09/30",
      "2026/09/24",
      "2026/09/17",
      "2026/09/10",
      "2026/09/03",
      "2026/09/04",
      "2026/09/18",
      "2026/09/25",
      "2026/11/14",
      "2026/11/26",
      "2026/12/20",
      "2026/12/21",
      "2026/12/22",
      "2026/12/24",
      "2026/12/27",
      "2026/12/30",
      "2026/12/05"
    ],
    "overviewHtml": "<p>Join our floating market boat tour in Bangkok and experience local life in a relaxed and authentic way. To start, this 3-hour private canal tour runs only on weekends, which makes it perfect for a Saturday or Sunday visit. First, you’ll cruise through quiet canals; then, you’ll arrive at a lively floating market where locals sell fresh food, snacks, and handmade goods. In addition, you can choose between a longtail boat or a traditional flat boat, depending on your preference. If you’re looking for a true floating market Bangkok by boat experience, this tour offers the right balance between culture and comfort.</p>\n<p>Along the way, a licensed English-speaking guide joins you on this floating market boat tour in Bangkok. Not only do they explain what you see, but they also help you interact with local vendors. As a result, the experience feels more personal and engaging. Instead of just observing, you actively connect with the market and the people.</p>\n<p>Once you arrive, you’ll have time to explore the floating market at your own pace. For example, you can walk around, taste fresh fruit, try Thai desserts, or enjoy simple street food. Meanwhile, the relaxed atmosphere allows you to take photos and enjoy every moment. Since we only offer private tours, there’s no pressure to hurry.</p>\n<p>After your visit, the floating market Bangkok by boat journey continues through the canals. This way, you can sit back and enjoy the peaceful surroundings. If you prefer, you can also add an extra stop, such as a temple or the Artist House, to make the experience even more complete.</p>\n<p>Overall, this floating market boat tour in Bangkok is ideal if you want to explore a real local market and see daily life along the canals of Thonburi. Finally, if you’d rather join the tour without a guide, you can contact us by email or WhatsApp. We’ll gladly offer you a discounted price.</p>\n<p>Do you prefer a private boat tour without a guide? Our <a href=\"/tours/private-canal-temple-tour-bangkok\">3-hour Bangkok boat tour</a> might be the perfect choice for you.</p>\n<p>&nbsp;</p>\n<hr />\n<p>&nbsp;</p>\n<div class=\"tour-content-add-information\">\n<h4 id=\"whats-included\">What&#8217;s Included</h4>\n<ul style=\"column-count: 2;\">\n<li><span style=\"font-weight: 400;\">Boat ride with friendly driver</span></li>\n<li>Local English speaking guide</li>\n<li><span style=\"font-weight: 400;\">1 stops at the weekend floating market</span></li>\n<li><span style=\"font-weight: 400;\">Refreshing drinks</span></li>\n<li><span style=\"font-weight: 400;\">Raincoats </span></li>\n<li><span style=\"font-weight: 400;\">Life jackets </span></li>\n<li><span style=\"font-weight: 400;\">Insurance</span></li>\n<li>Multiple stops</li>\n</ul>\n<p>&nbsp;</p>\n</div>\n<hr />\n<div class=\"tour-content-add-information\">\n<h4></h4>\n<h4 id=\"additional-info\">Additional Information</h4>\n<ul style=\"column-count: 2;\">\n<li>Meeting Point at Metro MRT Bang Phai (BL33), Exit 1, Phetkasem 19/1, Phasi Charoen, Bangkok</li>\n<li>The boat tour lasts approximately 2 hours</li>\n<li>Multiple departures throughout the day</li>\n<li>A reservation is required for this boat tour</li>\n<li>Tour available in multiple languages upon request</li>\n<li>Maximum group size is 8 passengers per boat</li>\n<li>Recommend to wear comfortable clothing and bring sunscreen</li>\n</ul>\n</div>",
    "itineraryHtml": "<p><img fetchpriority=\"high\" fetchpriority=\"high\" decoding=\"async\" class=\"alignnone wp-image-10624 size-full\" src=\"/images/uploads/2025/08/3-hours-to-floatong-market-1.jpg\" alt=\"\" width=\"944\" height=\"2000\" /></p>"
  },
  {
    "slug": "four-hour-boat-tour-bangkok",
    "title": "4-Hour Private Canal Boat Tour by Long Tail or Flat Boat",
    "metaTitle": "4-Hour Private Canal Boat Tour by Long Tail or Flat Boat",
    "metaDesc": "Private 4-hour Bangkok canal boat tour by long tail or flat boat through the peaceful Thonburi canals.",
    "cardImg": "/images/uploads/2016/11/11-300x300.jpg",
    "cardAlt": "thonburi old town from canal",
    "shortDesc": "Private 4-hour Bangkok canal boat tour by long tail or flat boat. Cruise peaceful Thonburi canals, visit temples, markets, and...",
    "maxPeople": "Max. 8 people",
    "featuredOnHome": false,
    "order": 6,
    "regularPrice": null,
    "salePrice": 6000,
    "baseTicketPrice": 6000,
    "infoBar": [
      "Duration: 4 hours",
      "Group size: Max. 8 people",
      "Language: English"
    ],
    "heroImages": [
      {
        "src": "/images/uploads/2016/11/11.jpg",
        "alt": "thonburi old town from canal"
      },
      {
        "src": "/images/uploads/2016/11/6-2.jpg",
        "alt": "Traditional Flat Boat tour"
      },
      {
        "src": "/images/uploads/2016/11/7-1.jpg",
        "alt": "Long Tail Boat tour"
      }
    ],
    "gallery": [
      "/images/uploads/2016/11/11.jpg",
      "/images/uploads/2016/11/6-2.jpg",
      "/images/uploads/2016/11/7-1.jpg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.34.43.jpeg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.29.35.jpeg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.24.52.jpeg",
      "/images/uploads/2016/11/WhatsApp-Image-2568-07-29-at-15.25.35.jpeg",
      "/images/uploads/2016/11/JPEG-image-47B4-A47E-99-0.jpeg",
      "/images/uploads/2016/11/JPEG-image-416B-867D-22-0.jpeg",
      "/images/uploads/2016/11/45.jpg",
      "/images/uploads/2016/11/44.jpg",
      "/images/uploads/2016/11/40.jpg",
      "/images/uploads/2016/11/32.jpg",
      "/images/uploads/2016/11/31.jpg",
      "/images/uploads/2016/11/15.jpg",
      "/images/uploads/2016/11/13.jpg",
      "/images/uploads/2016/11/19-1.jpg",
      "/images/uploads/2016/11/11.jpg",
      "/images/uploads/2016/11/14.jpg",
      "/images/uploads/2016/11/7.jpg",
      "/images/uploads/2016/11/10.jpg"
    ],
    "variations": [
      {
        "label": "time",
        "type": "select",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "1755225600449",
            "label": "08:00 - 12:00",
            "price": 0
          },
          {
            "id": "1755225599632",
            "label": "09:00 - 13:00",
            "price": 0
          },
          {
            "id": "1755225598948",
            "label": "10:00 - 14:00",
            "price": 0
          },
          {
            "id": "1755225598732",
            "label": "11:00 - 15:00",
            "price": 0
          },
          {
            "id": "1755225598565",
            "label": "12:00 - 16:00",
            "price": 0
          },
          {
            "id": "1755225597931",
            "label": "13:00 - 17:00",
            "price": 0
          },
          {
            "id": "1755221596507",
            "label": "14:00 - 18:00",
            "price": 0
          }
        ]
      },
      {
        "label": "Group size",
        "type": "radio",
        "setPrice": true,
        "required": true,
        "options": [
          {
            "id": "1755221666592",
            "label": "1-4 people",
            "price": 0
          },
          {
            "id": "1755221647708",
            "label": "5-8 people",
            "price": 600
          }
        ]
      },
      {
        "label": "Type of boat",
        "type": "radio",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "1755221793411",
            "label": "Thai flatboat (max 6 people)",
            "price": 0
          },
          {
            "id": "1755221687959",
            "label": "Longtail boat (max 8 people)",
            "price": 0
          }
        ]
      },
      {
        "label": "Certified guide",
        "type": "radio",
        "setPrice": true,
        "required": true,
        "options": [
          {
            "id": "1755221834444",
            "label": "Without guide",
            "price": 0
          },
          {
            "id": "1755221823344",
            "label": "English guide",
            "price": 2500
          }
        ]
      }
    ],
    "disabledDates": [
      "2026/08/27",
      "2026/08/28",
      "2026/08/30",
      "2026/08/14",
      "2026/09/10",
      "2026/09/11",
      "2026/11/14",
      "2026/11/26",
      "2026/12/20",
      "2026/12/21",
      "2026/12/22",
      "2026/12/24",
      "2026/12/27",
      "2026/12/30",
      "2026/12/05"
    ],
    "overviewHtml": "<p>Our 4-hour private Bangkok canal boat tour by long tail takes you deep into the quieter side of the city. From the moment you leave the main river, you’ll notice how the atmosphere changes. Instead of busy streets, you’ll enter a calm network of canals in Thonburi. Here, local life unfolds right along the water, which makes this Thonburi canal tour feel authentic and personal. At the same time, this Bangkok canal tour by Longtail boat or traditional Thai flatboat gives you plenty of time to explore, relax, and enjoy the surroundings.</p>\n<p>During the tour, you can make up to three stops, which adds more variety to your experience. First, you might stop to feed the fish, a Thai tradition believed to bring good luck. Then, if you join on the weekend, you’ll visit a floating market where you can try local snacks and explore small stalls. In addition, you can choose to stop at the Artist’s House, a peaceful place with traditional art and a nice view over the canal. Since this is a private tour, you can also adjust the stops to match your interests.</p>\n<p>As you continue your Bangkok canal tour by Longtail boat, you’ll pass a mix of everyday scenes and quiet corners. For example, you might see people sitting outside their homes, boats moving slowly through the canals, or small details that you would normally miss. Because the pace stays relaxed, you can really take in what’s happening around you. If you prefer, you can also choose a traditional flat boat, and the photos above help you compare both options.</p>\n<p>Finally, if you want to learn more during your Thonburi canal tour, you can add a licensed English-speaking guide. They will not only explain what you see, but also share stories about life along the canals. This way, your tour becomes more engaging and gives you a deeper understanding of this unique part of Bangkok.</p>\n<p>If a 4-hour boat tour feels too long, explore our other <a href=\"/boat-tours\">private canal tours in Bangkok</a>, available in different lengths and styles.</p>\n<p><img fetchpriority=\"high\" fetchpriority=\"high\" decoding=\"async\" class=\"alignnone wp-image-10584 size-full\" src=\"/images/uploads/2016/11/Tour-Route-2026-Meeting-Point-MRT-Bang-Phai-1.jpg\" alt=\"\" width=\"2000\" height=\"1414\" /></p>\n<p>&nbsp;</p>\n<hr />\n<p>&nbsp;</p>\n<div class=\"tour-content-add-information\">\n<h4 id=\"whats-included\">What&#8217;s Included</h4>\n<ul style=\"column-count: 2;\">\n<li><span style=\"font-weight: 400;\">Boat ride with friendly driver</span></li>\n<li>Customized with up to 3 stops along the canal</li>\n<li><span style=\"font-weight: 400;\">Refreshing drinks</span></li>\n<li><span style=\"font-weight: 400;\">Raincoats </span></li>\n<li><span style=\"font-weight: 400;\">Life jackets </span></li>\n<li><span style=\"font-weight: 400;\">Insurance</span></li>\n</ul>\n<p>&nbsp;</p>\n</div>\n<hr />\n<div class=\"tour-content-add-information\">\n<h4></h4>\n<h4 id=\"additional-info\">Additional Information</h4>\n<ul style=\"column-count: 2;\">\n<li>Meeting Point at Metro MRT Bang Phai (BL33), Exit 1, Phetkasem 19/1, Phasi Charoen, Bangkok</li>\n<li>The boat tour lasts approximately 2 hours</li>\n<li>Multiple departures throughout the day</li>\n<li>A reservation is required for this boat tour</li>\n<li>Tour available in multiple languages upon request</li>\n<li>Maximum group size is 8 passengers</li>\n<li>Recommend to wear comfortable clothing and bring sunscreen</li>\n</ul>\n</div>",
    "itineraryHtml": "<p><img decoding=\"async\" class=\"alignnone wp-image-10603 size-full\" src=\"/images/uploads/2025/08/4-hours-1.png\" alt=\"\" width=\"1062\" height=\"2250\" /></p>"
  },
  {
    "slug": "one-hour-boat-tour",
    "title": "1-Hour Private Authentic Local Boat Tour",
    "metaTitle": "1-Hour Private Authentic Local Boat Tour - Bangkok by the River",
    "metaDesc": "1-hour continuous private canal boat cruise through the peaceful canals of Thonburi by longtail boat or traditional Thai flatboat.",
    "cardImg": "/images/uploads/2016/11/6-1-300x300.jpg",
    "cardAlt": "1 hour tour non stop",
    "shortDesc": "A continuous 1-hour private canal cruise through the quiet waterways of Thonburi without stops at attractions.",
    "maxPeople": "Max. 8 people",
    "featuredOnHome": false,
    "hideFromMainArchive": true,
    "order": 7,
    "regularPrice": null,
    "salePrice": 2500,
    "baseTicketPrice": 2500,
    "infoBar": [
      "Duration: 1 hour",
      "Group size: Max. 8 people",
      "Language: English"
    ],
    "heroImages": [
      {
        "src": "/images/uploads/2016/11/6-1.jpg",
        "alt": "wat paknam phasi charoen from canal tour"
      },
      {
        "src": "/images/uploads/2016/11/6-2.jpg",
        "alt": "Traditional Flat Boat tour"
      },
      {
        "src": "/images/uploads/2016/11/7-1.jpg",
        "alt": "Long Tail Boat tour"
      }
    ],
    "gallery": [
      "/images/uploads/2016/11/6-1.jpg",
      "/images/uploads/2016/11/6-2.jpg",
      "/images/uploads/2016/11/7-1.jpg",
      "/images/uploads/2016/11/10-1.jpg",
      "/images/uploads/2016/11/11.jpg",
      "/images/uploads/2016/11/29.jpg"
    ],
    "variations": [
      {
        "label": "time",
        "type": "select",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "t1",
            "label": "09:00 - 10:00",
            "price": 0
          },
          {
            "id": "t2",
            "label": "10:30 - 11:30",
            "price": 0
          },
          {
            "id": "t3",
            "label": "13:00 - 14:00",
            "price": 0
          },
          {
            "id": "t4",
            "label": "15:00 - 16:00",
            "price": 0
          }
        ]
      },
      {
        "label": "Group size",
        "type": "radio",
        "setPrice": true,
        "required": true,
        "options": [
          {
            "id": "g1",
            "label": "1-4 people",
            "price": 0
          },
          {
            "id": "g2",
            "label": "5-8 people",
            "price": 400
          }
        ]
      },
      {
        "label": "Type of boat",
        "type": "radio",
        "setPrice": false,
        "required": true,
        "options": [
          {
            "id": "b1",
            "label": "Thai flatboat (max 6 people)",
            "price": 0
          },
          {
            "id": "b2",
            "label": "Longtail boat (max 8 people)",
            "price": 0
          }
        ]
      },
      {
        "label": "Certified guide",
        "type": "radio",
        "setPrice": true,
        "required": true,
        "options": [
          {
            "id": "c1",
            "label": "Without guide",
            "price": 0
          },
          {
            "id": "c2",
            "label": "English guide",
            "price": 1800
          }
        ]
      }
    ],
    "disabledDates": [],
    "overviewHtml": "<p>One of the tours we offer during the low season is the 1-Hour Private Authentic Local Boat Tour. This continuous private canal cruise without stops at attractions is ideal for visitors with limited time who still want an authentic local experience on Bangkok’s waterways.</p>\n<p>You’ll travel by long-tail or traditional Thai flat boat through the quiet canals of Thonburi, away from the city’s busy tourist spots. Along the way, you’ll pass traditional wooden houses built on stilts, neighborhood temples, green riverbanks, and everyday canal life, including views of the 69-meter-tall golden Buddha at Wat Paknam Phasi Charoen from the water.</p>\n<p>If you would like time to step off the boat and explore temples or Baan Silapin (Artist House), we recommend our <a href=\"/tours/two-hour-boat-tour-bangkok\">2-hour private canal boat tour with multiple stops</a>.</p>\n<hr />\n<div class=\"tour-content-add-information\">\n<h4 id=\"whats-included\">What’s Included</h4>\n<ul style=\"column-count: 2;\">\n<li>Boat ride with friendly driver</li>\n<li>Non-stop continuous canal cruise</li>\n<li>Refreshing drinks</li>\n<li>Raincoats</li>\n<li>Life jackets</li>\n<li>Insurance</li>\n</ul>\n</div>\n<hr />\n<div class=\"tour-content-add-information\">\n<h4 id=\"additional-info\">Additional Information</h4>\n<ul style=\"column-count: 2;\">\n<li>Meeting Point at Metro MRT Bang Phai (BL33), Exit 1, Phetkasem 19/1, Phasi Charoen, Bangkok</li>\n<li>The boat tour lasts approximately 1 hour</li>\n<li>Available during low season / upon request</li>\n<li>A reservation is required for this boat tour</li>\n<li>Maximum group size is 8 passengers per boat</li>\n<li>Recommend to wear comfortable clothing and bring sunscreen</li>\n</ul>\n</div>",
    "itineraryHtml": ""
  }
];

export function getTourBySlug(slug: string): TourData | undefined {
  return TOURS.find((t) => t.slug === slug);
}

export function getHomepageTours(): TourData[] {
  return TOURS.filter((t) => t.featuredOnHome).sort((a, b) => a.order - b.order);
}

export function getArchiveTours(): TourData[] {
  return TOURS.filter((t) => !t.hideFromMainArchive).sort((a, b) => a.order - b.order);
}
