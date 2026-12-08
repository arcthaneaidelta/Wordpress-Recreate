export interface ReviewItem {
  name: string;
  avatar: string;
  stars: number;
  text: string;
}

export interface DestinationItem {
  slug: string;
  title: string;
  image: string;
  description: string;
  tourSlugs: string[];
}

export interface FaqItem {
  question: string;
  answerHtml: string;
}

export interface GalleryPhoto {
  category: "all" | "our-boats" | "sights";
  fullSrc: string;
  thumbSrc: string;
  title: string;
  alt: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  dateShort: string;
  dateFull: string;
  category: string;
  author: string;
  featuredImage: string;
  featuredAlt: string;
  excerpt: string;
  readingTime: string;
  contentHtml: string;
}

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    name: "Fraser Longden",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocKkKMunP0DlEUygGuwRtIKBAD3sHFsRHtXc7Y_sJZ58X1uklg=w80-h80-c-rp-mo-br100",
    stars: 5,
    text: "From our initial inquiry over WhatsApp, the team couldn't have been more attentive. Communication was effortless, professional, and thorough, making the whole booking process completely seamless.\n\nThe tour itself was brilliant fun. Our guide, Natalie, brought the canals to life with boundless energy and enthusiasm—and thoughtfully took and shared plenty of photos of our group throughout the morning.\n\nIf you're looking for the ideal way to shake off jet lag on your first morning in Bangkok, I couldn't recommend this more."
  },
  {
    name: "Skye Tredrea",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocL1ye5MDcdN7o1rnbVwqSSAlxQyd_p9PzTdiqxq9lSYaEBBLg=w80-h80-c-rp-mo-br100",
    stars: 5,
    text: "amazing experience! our tour guide Natalie was the best! she is very kind, funny and knowledgeable- she made the trip so much fun and made sure we always felt comfortable. highly recommended! 🙏🏽🥰"
  },
  {
    name: "Jean pierre",
    avatar: "https://lh3.googleusercontent.com/a-/ALV-UjWmk5NUkTtLOtttQc9D9hgDG9_zbb26klBuQk43UcoB3FO9-hM=w80-h80-c-rp-mo-ba12-br100",
    stars: 5,
    text: "⭐⭐⭐⭐⭐\n\nAn exceptional experience in Bangkok! The river boat tour is a wonderful way to discover the city from a different perspective. Beautiful views, a relaxing atmosphere and a great opportunity to admire Bangkok's riverside scenery. Spending 2–3 hours on the river is definitely worth it. I highly recommend this experience to anyone visiting Bangkok. Make sure to book in advance!"
  },
  {
    name: "Sergi Tortosa Casanovas",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocIbe8NorxS4O2V--g4Mnsx2BjLKjDTtwYW4qHflidHNx-KovQ=w80-h80-c-rp-mo-br100",
    stars: 5,
    text: "Absolutely amazing experience\nNatalie is a wonderful guide, I couldn't recommend this more!"
  },
  {
    name: "Jennifer Burke",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocLJz6eWw9OvjhFqnfq1H5ARpAYEPe3ZwNHcyCvQekWllKP_jQ=w80-h80-c-rp-mo-br100",
    stars: 5,
    text: "I can’t recommend this real, authentic Bangkok life on the canals tour enough!!My son and I loved Jaoh- so engaging , smart and from the canals area (her family home is on the canal) is a real savvy business owner who went above and beyond. We got off the boat to have tea, homemade goodies from local canal families and Jaoh even went over our allotted time ! This tour is a WOW - we left for home in the US after the tour and so thankful we did not miss this! Was the highlight of our trip!"
  },
  {
    name: "Eleonora Ieva",
    avatar: "https://lh3.googleusercontent.com/a-/ALV-UjU3AU2YTEtw1wdS945P9sUMOZY3-n1XLISs6BYcBMIfXS1MsMNz=w80-h80-c-rp-mo-ba12-br100",
    stars: 5,
    text: "I couldn’t recommend them enough. I reached out to them very late the day before to see if they had any availability and they kindly booked myself and my family in straight away for the morning after. We had a 2 Hours of the Bangkok canals and it’s been a wonderful experience, definitely one of the highlights of my time in Thailand. My little one was provided with a life jacket and we all felt safe all the time. Thank you so so much!"
  },
  {
    name: "Ha Pham",
    avatar: "https://lh3.googleusercontent.com/a-/ALV-UjVz7fZOuUyW2BOIakVS9E815ecpu8d4OHB0i-rqC7y-TkeR7AJgrQ=w80-h80-c-rp-mo-br100",
    stars: 5,
    text: "We had such a wonderful time on the boat tour! Everyone in our group thoroughly enjoyed the experience, and a huge part of that was thanks to our fantastic guide, Natalie.\n\nShe was incredibly friendly, knowledgeable and passionate about her home country. We loved hearing all the stories and learning more about Thailand through her. She was also absolutely lovely with our little boy which made the experience even more special and enjoyable for our family!\n\nHighly recommend this tour, especially for families. Thank you, Natalie, for making this such a memorable experience for all of us!"
  },
  {
    name: "Wilfred van der Donk",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocJmVxVfm24w81XeE2vZLDl7Ry9fYBJMUyou_0alAVRP66Tt2Q=w80-h80-c-rp-mo-br100",
    stars: 5,
    text: "Had a wonderful tour with Natalie through the Thonburi canals. Chose this tour because no waiting time at locks from the Chao Phraya river and because it is customizable. Finding the office was easy (detailed instructions sent by WhatsApp; we took MRT). We elected for a private longtail boat tour such that we could decide where to go and how long to stay. We first toured the canals seeing amazing scenery ranging from beautiful green orchards and tropical forest to 150-year old river houses. Natalie then took us to a small community on the canals near the scenic Maeklong railway crossing where people were selling food from their living quarters. We were the only visitors and enjoyed green tea, outstanding shumai (dumplings), and zhongzi made by a 90-year old grandma. Then the train came by and Natalie turned photographer, director, and film maker capturing us next to the train crossing the canal. We next went to a quiet temple that houses the ashes of king Rama III (Wat Ratchaorasaram Ratchaworawihan). Beautiful and very tranquil hearing the birds sing and with essentially nobody there. The tour ended by Natalie dropping us off at the Artist House. This tour was the highlight of our 4 day visit to Bangkok (Nov 2026). Natalie was amazing! And to remind us off our wonderful time, in the evening she sent us 55 pictures and movies from our trip by WhatsApp."
  },
  {
    name: "Julianna Bramwell",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocK8Ei5d_NQRrYTULNsl1khKnlkxj9_bruzkqtA-VHksDZyHGA=w80-h80-c-rp-mo-br100",
    stars: 5,
    text: "If you want a tour that shows you the real Bangkok from a true Bangkok local look no further. Joah was amazing, personable and taught us about a whole new side of Bangkok we wouldn’t have even known was there otherwise. We loved learning more about the city/her neighborhood!"
  },
  {
    name: "Ginger Edmiston",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocIc6eTcklZyJTinzHh2e5HY2JxjVU_t07e8HpDvdhBwxt5W0A=w80-h80-c-rp-mo-br100",
    stars: 5,
    text: "Our Bangkok by the River Long Tail boats tour was a highlight of our Thailand trip. Our tour guide, Natalie was absolutely amazing. She went above and beyond and the customer service was exceptional. She is very knowledgeable about the area and she shares the history of the area with such passion. This was one of the best tours hat I have done. I highly recommend!"
  }
];

export const HOME_HIGHLIGHTS_GALLERY = [
  { thumb: "/images/uploads/2016/11/6-1-300x158.jpg", full: "/images/uploads/2016/11/6-1.jpg", alt: "wat paknam phasi charoen from canal tour", title: "1 hour tour non stop" },
  { thumb: "/images/uploads/2016/11/7-300x158.jpg", full: "/images/uploads/2016/11/7.jpg", alt: "Canal boat ride in Thonburi", title: "7" },
  { thumb: "/images/uploads/2016/11/10-1-300x158.jpg", full: "/images/uploads/2016/11/10-1.jpg", alt: "big buddha from canal", title: "big buddha" },
  { thumb: "/images/uploads/2016/11/11-300x158.jpg", full: "/images/uploads/2016/11/11.jpg", alt: "thonburi old town from canal", title: "thonburi old town" },
  { thumb: "/images/uploads/2016/11/16-300x158.jpg", full: "/images/uploads/2016/11/16.jpg", alt: "Bangkok canal view", title: "16" },
  { thumb: "/images/uploads/2016/11/Gallery-Website-1-300x158.jpg", full: "/images/uploads/2016/11/Gallery-Website-1.jpg", alt: "floating market bangkok tour", title: "Gallery Website (1)" },
  { thumb: "/images/uploads/2016/11/29-300x158.jpg", full: "/images/uploads/2016/11/29.jpg", alt: "big long tail boat thonburi canals", title: "29" },
  { thumb: "/images/uploads/2016/11/19-1-300x158.jpg", full: "/images/uploads/2016/11/19-1.jpg", alt: "Traditional canal neighborhood Bangkok", title: "19" }
];

export const DESTINATIONS: DestinationItem[] = [
  {
    slug: "bang-luang-canal",
    title: "Bang Luang Canal",
    image: "/images/uploads/2024/08/1.png",
    description: "Formerly part of the original Chao Phraya River, is a historic waterway in Bangkok rich in cultural and historical landmarks.",
    tourSlugs: ["two-hour-boat-tour-bangkok", "three-hour-boat-tour-bangkok", "four-hour-boat-tour-bangkok"]
  },
  {
    slug: "cancun",
    title: "Artist House",
    image: "/images/uploads/2024/08/3.png",
    description: "A unique cultural space in Bangkok, offering traditional puppet shows, art exhibitions, and a glimpse into local artistic heritage.",
    tourSlugs: ["two-hour-boat-tour-bangkok", "three-hour-boat-tour-bangkok", "four-hour-boat-tour-bangkok"]
  },
  {
    slug: "wat-paknam-phasi-charoen",
    title: "Wat Paknam Phasi Charoen",
    image: "/images/uploads/2024/08/2.png",
    description: "Discover one of the largest in Bangkok, symbolizing peace and enlightenment.",
    tourSlugs: ["two-hour-boat-tour-bangkok", "private-canal-temple-tour-bangkok", "three-hour-boat-tour-bangkok"]
  },
  {
    slug: "canal-vendors",
    title: "Canal vendors",
    image: "/images/uploads/2024/09/photoes-for-place-to-visit.jpg",
    description: "Sometimes you can shop for snacks, drinks, and souvenirs from the canal vendors.",
    tourSlugs: ["three-hour-canal-boat-tour-weekends", "three-hour-boat-tour-bangkok", "four-hour-boat-tour-bangkok"]
  },
  {
    slug: "wat-mai-yai-nui",
    title: "Wat Mai Yai Nui",
    image: "/images/uploads/2024/08/4.png",
    description: "Discover the Wat Mai Yai Nui with our special tours",
    tourSlugs: ["private-canal-temple-tour-bangkok", "four-hour-boat-tour-bangkok"]
  },
  {
    slug: "wat-ko",
    title: "Wat Ko",
    image: "/images/uploads/2024/09/photoes-for-place-to-visit-1.jpg",
    description: "a temple located between three canals, with no road access for cars.",
    tourSlugs: ["private-canal-temple-tour-bangkok", "four-hour-boat-tour-bangkok"]
  }
];

export const HOME_SEO_HTML = "<p>Before Bangkok developed into the city we know today, its canals played an important role in everyday life. Families built their homes along the canals, and merchants transported goods by boat. Temples became gathering places for the surrounding neighborhoods. These canals, known locally as khlongs (คลอง), earned Bangkok its nickname, the “Venice of the East.” Over the years, many canals have been filled in to make room for roads and buildings. However, a large network of canals still exists in Thonburi. This former capital of Thailand lies on the western side of the Chao Phraya River.</p><p>With Bangkok by the River Tours, we want to introduce visitors to this part of Bangkok. Our private boat tours take you through canals that are still part of everyday life for many Bangkok residents. Along the way, you will see traditional wooden houses built on stilts and small businesses operating close to the water. You might also come across residents feeding fish or vendors selling food from their boats. What you see often depends on the time of day. The canals are also home to a surprising amount of wildlife. Keep an eye out for Asian water monitor lizards swimming in the water or resting along the canal banks.</p><p>We believe that spending time in different parts of Bangkok helps visitors better understand the city. Many people are familiar with its famous temples, shopping centers and street food markets. However, Bangkok is also made up of smaller neighborhoods, each with its own character. Thonburi is an interesting example of how older parts of the city have developed over time. Some families still live in traditional wooden houses, while others have built modern homes beside the canals. Seeing these changes from the boat gives you an interesting perspective on how Bangkok continues to develop.</p><p>As a locally operated tour company, we are closely involved in organizing every trip. We regularly explore the canals ourselves and visit the places we include in our itineraries. We also take the time to listen to feedback from our guests. Their suggestions help us understand what people enjoy and where we can improve. For us, a good canal tour should never feel like a rushed sightseeing trip. We want our guests to have enough time to appreciate their surroundings and enjoy the places they visit.</p><h3>Exploring the canals of Thonburi</h3><p>Thonburi became the capital of Thailand in 1767, following the fall of Ayutthaya. King Taksin established his capital here before it was moved across the river in 1782. Its location made it an important area for transportation, agriculture and trade. Many canals were used to connect settlements and transport agricultural products to other parts of the city. The influence of this history can still be seen throughout Thonburi today. Temples, old houses and historic communities remain scattered across the area, often connected by narrow canals.</p><p>One thing we particularly enjoy about exploring Thonburi by boat is how much the surroundings change during a single trip. Some canals are surrounded by densely built residential neighborhoods. Others have more open spaces with tropical plants, gardens and trees growing close to the water. You may also notice small bridges connecting neighborhoods and narrow walkways running behind the houses. These paths provide access to homes that were originally built with the canal as their main entrance. Looking closely at the buildings reveals how residents have adapted their homes to living beside the water.</p><p>Our Thonburi canal tours focus on these smaller canals rather than the Chao Phraya River. This allows us to spend our time exploring the residential areas and attractions within Thonburi. The routes vary depending on the tour you choose. Water levels and local canal conditions can also influence which canals we travel through on a particular day.</p><h3>What can you expect during our private boat tours in Bangkok?</h3><p>The canals of Thonburi connect many historic neighborhoods and religious sites. This makes it possible to visit several interesting attractions without spending much time traveling by road. One of the best-known landmarks along our routes is Wat Paknam Phasi Charoen. The temple has a long history dating back to the Ayutthaya period. Today, it is particularly famous for its 69-meter-tall golden Buddha statue. You can see the statue rising above the surrounding neighborhood from several parts of Thonburi. The temple is also home to a large white pagoda. Inside, visitors can admire an emerald-colored glass stupa beneath a beautifully decorated ceiling. While the Buddha is impressive from the water, we recommend exploring the temple grounds if you have enough time.</p><p>Another place we enjoy taking our guests is the Khlong Bang Luang Community. This historic neighborhood developed around the canal and has retained much of its traditional character. Its narrow pathways lead past small cafés, independent shops and wooden houses overlooking the water. One of the main attractions here is The Artist’s House Bangkok, also known as Baan Silapin. This traditional wooden building now serves as a space for art and cultural activities. Inside, you can browse local artwork, photographs and handmade products. Creative activities are also available at certain times. If you prefer to relax, you can order a drink from a nearby café. It is a pleasant place to sit beside the canal and watch the boats pass by.</p><p>If you are interested in Thai food, we recommend visiting one of Thonburi's floating markets during the weekend. These markets are popular with Bangkok residents who come to shop and enjoy lunch with their families. You will find freshly prepared Thai dishes, traditional desserts and seasonal fruits. Some vendors prepare food directly from their boats, while others operate from stalls along the canal. Besides the markets, Thonburi is home to several smaller temples that receive relatively few international visitors. These temples offer an interesting look at Buddhist architecture and religious practices in Thailand. The places you can visit depend on your interests, the tour duration and the day of your visit. On our page with <a href=\"/boat-tours\">all our canal boat tours in Bangkok</a>, you can find more information about the individual routes and sightseeing options.</p><h3>Traditional Thai flat boats and long-tail boats</h3><p>When booking a canal boat tour in Bangkok with us, you can choose between two different types of boats. The long-tail boat is probably the most recognizable traditional boat in Thailand. Its raised bow and distinctive engine make it a familiar sight on Bangkok's canals. The name comes from the long shaft connecting the engine to the propeller. This design allows the captain to navigate through shallow canals and make turns in relatively narrow spaces. For many visitors, traveling on a traditional long-tail boat is something they have wanted to experience during their holiday in Thailand.</p><p>We also operate traditional Thai flat boats, which have a different design. The front of the boat is lower, providing an open view of the canals ahead. This makes it particularly enjoyable for guests who like taking photographs during their trip. Boarding takes place from the front of the boat, which can also be more convenient for some passengers. We often recommend this boat to families with young children and older travelers. However, the most suitable option depends on the size of your group and your individual needs. Both boat types are suitable for exploring the smaller canals of Thonburi. If you are unsure which one to choose, we are happy to explain the differences before you book.</p><h3>Exploring Bangkok's canals with a local tour guide</h3><p>Not everything you see during a canal tour is immediately easy to understand. You may pass a small shrine outside someone's home or notice residents making offerings at a temple. There are often interesting explanations behind these customs. Having a local guide with you provides an opportunity to learn about things you might otherwise overlook. Our Licensed English-Speaking Guides can explain the meaning behind Buddhist traditions and introduce you to the history of the places you visit. They are also happy to answer questions about Thailand that are unrelated to the tour itself.</p><p>A guide can be especially helpful when visiting temples or exploring a floating market. Many signs and food menus in these areas are written in Thai. Your guide can explain what different dishes contain and help you communicate with local vendors. At temples, they can explain the significance of religious buildings, Buddha images and traditional artwork. You can also book a private boat tour without a guide if you prefer to explore independently. Some of our guests simply enjoy sitting on the boat and observing their surroundings. We offer both options because everyone has a different way of experiencing a new destination.</p><h3>Choosing the right private canal boat tour in Bangkok</h3><p>Everyone visits Bangkok with a different schedule and different interests. Some of our guests have only a few days in the city and want to visit several attractions. Others prefer to dedicate an entire morning or afternoon to exploring Thonburi. For this reason, we offer private boat tours ranging from one to four hours. Choosing a longer tour does not necessarily mean spending more time sitting on the boat. It also gives you more opportunities to visit attractions and explore the surrounding neighborhoods on foot. Think about the places you would like to visit before deciding how much time to spend on the canals.</p><p>During the low season, we offer a one-hour private canal cruise for visitors with limited time. This is a continuous boat ride without stops at attractions. It is a suitable option if you mainly want to experience traveling through Bangkok's canals. Our two-hour private canal boat tour gives you time to get off the boat and visit an attraction. You could spend this time exploring a temple or walking through a canal-side neighborhood. We also offer a sunset boat tour for guests who prefer to visit Thonburi in the late afternoon. Temperatures are often more comfortable at this time of day. The softer sunlight also provides interesting opportunities for photography along the canals.</p><p>A three-hour Bangkok canal tour allows you to combine several places within the same trip. For example, you could visit Wat Paknam and The Artist’s House or explore some of Thonburi's other temples. On Saturdays and Sundays, you can also include a floating market in your itinerary. Our four-hour private boat tour offers the greatest flexibility. Having an additional hour gives you more time at the places that interest you. You could stop for something to eat or visit locations further along the canal network. This is a good option for visitors who want to spend half a day exploring Thonburi without rushing between attractions.</p><p>When you book a private Bangkok boat tour with us, the boat is reserved exclusively for your group. You will not have to share it with other travelers. This is particularly convenient for families with young children or guests who prefer a more flexible itinerary. Some visitors are interested in photography and want to spend more time taking pictures. Others enjoy learning about Thai history or trying food at a local market. You are welcome to discuss these interests with us before your visit. We can recommend suitable routes and explain which attractions are possible within your chosen tour duration.</p><h3>The best time to take a canal boat tour in Bangkok</h3><p>You can explore Bangkok's canals throughout the year, but different departure times offer different experiences. Morning tours are a good option if you prefer cooler temperatures. Residents are often busy with their morning routines, and some local vendors are already preparing food. Starting early also gives you the rest of the day to visit other parts of Bangkok. Around midday, temperatures can become quite high, particularly between March and May. Spending time on the boat can still be enjoyable, although we recommend bringing sunscreen and wearing comfortable clothing.</p><p>The late afternoon is another pleasant time to explore the canals. The sunlight becomes softer, and temperatures often begin to drop. This is a particularly nice time for photography, as the light changes the appearance of the houses and temples. However, departure times should also take the opening hours of attractions into account. If you want to visit a floating market, we recommend starting earlier in the day during the weekend. During Bangkok's rainy season, short tropical showers are also possible. We provide rain ponchos for our guests and monitor local weather conditions before departure.</p><h3>Planning your visit to the Bangkok canals</h3><p>You do not need to dedicate an entire day to visiting Thonburi. Our meeting point is conveniently located near MRT Bang Phai (BL33), making it easy to reach us using Bangkok's public transportation system. From the meeting point, it is only a short walk to the boat pier. Taking the MRT can be particularly convenient during busy traffic hours. It also makes it possible to combine your canal boat tour with other sightseeing activities elsewhere in Bangkok. Depending on your plans, you could spend the morning with us before visiting the historic city center or Chinatown later in the day.</p><p>We recommend wearing lightweight clothing and comfortable shoes, especially if your tour includes stops at attractions. When visiting Buddhist temples, please remember to dress respectfully by covering your shoulders and knees. A small bag with sunscreen, sunglasses and your camera is usually enough for the trip. We provide drinking water, life jackets and rain ponchos on our boats. If you are traveling with young children or someone with limited mobility, please let us know in advance. We can discuss boarding arrangements, suitable boats and the accessibility of the places you would like to visit.</p><h3>Have questions about our canal boat tours?</h3><p>If you are unsure which boat tour to choose, please feel free to get in touch. Each tour page provides detailed information about the itinerary, prices, available boat types and what is included. We are also happy to answer questions about traveling with children, accessibility or departure times. If you have any special requests, we recommend discussing them with us before making a reservation. You can contact us directly by email, phone, WhatsApp, LINE, Instagram or Facebook. Our team will be happy to help you plan your visit to Bangkok.</p>";

export const HOME_FAQS: FaqItem[] = [
  {
    "question": "What do I need to bring with me on the tour?",
    "answerHtml": "<p>Feel free to bring along extra snacks and drinks to enjoy on the boat, though we will provide drinking water. We also have raincoats available just in case. We recommend bringing a hat and sunblock especially for those prone to sunburn.</p>"
  },
  {
    "question": "Where do we have to meet for the tour?",
    "answerHtml": "<p>Take the metro MRT Blue Line to Bang Phai (BL33) → Exit 1 → use the elevator → Meeting point is the building right in front of the elevator. When you come out of the elevator, you will see our building immediately.</p><p>And if you’re traveling by Grab Taxi, you can click this link, and it will direct you to the meeting point. : https://app.grab.com/s/ZnA7fmqm</p><p>Please arrive at the meeting point 15 minutes before the tour starts. This will give us time to briefly explain the tour route and allow you to use the restroom before the trip. 🚶🏻‍♂️‍➡️From the meeting point, we will also walk about 200 meters to the pier. </p>"
  },
  {
    "question": "Do we need to make a reservation, or can we simply show up?",
    "answerHtml": "<p>A reservation, either online or by phone, is required for all boat rides. This allows us to arrange the appropriate boat size and ensures we can contact you in case of any emergency. We will not be at the meeting point without an appointment.</p>"
  },
  {
    "question": "Are the tours suitable for children?",
    "answerHtml": "<p>Yes, our tours are child-friendly and designed to accommodate families with young children. We also provide life vests for children.</p>"
  },
  {
    "question": "Are the routes described for each private tour flexible?",
    "answerHtml": "<p>Yes, since our tours are private, we offer the flexibility to tailor the experience to your specific interests and preferences. You are welcome to share any particular sights you'd like to see, activities you're interested in, or even any special requests you might have, and we’ll customize the route accordingly.</p>"
  },
  {
    "question": "Will the tours go ahead in bad weather?",
    "answerHtml": "<p>Yes, our boat operates in the rain and various weather conditions that nature may present. We have rain ponchos available on board. However, if the weather is deemed unsafe, the trip may be postponed. In such cases, you will be notified by phone and/or email.</p>"
  },
  {
    "question": "Can I pay for the boat tour on the spot?",
    "answerHtml": "<p>No, at this time, we only accept online payments, and it is not possible to pay on location. This policy is in place to ensure a smooth and secure transaction process for all our guests. By handling payments online, we can better manage reservations, reduce the risk of errors, and provide you with immediate confirmation of your booking.</p>"
  },
  {
    "question": "What types of payments do you accept?",
    "answerHtml": "<p>Payments are processed through our secure online platform, ensuring that your transaction is both safe and straightforward. Our platform accepts most major credit cards, providing you with a range of options to complete your payment with ease. Additionally, if you prefer using PayPal, this option is also available, allowing you to use the method that best suits your needs. For those who would rather make a direct bank transfer, we offer the flexibility to arrange a transfer to a Thai bank upon request.</p>"
  },
  {
    "question": "What is included in the price?",
    "answerHtml": "<p>For all our tours, we make sure to provide essential items to enhance your comfort and safety throughout the experience. Each tour includes complimentary bottled water to keep you hydrated, raincoats to protect you from unexpected weather, and insurance coverage for peace of mind. </p>"
  },
  {
    "question": "Are we covered by insurance during the boat tour?",
    "answerHtml": "<p>Yes, all tours include insurance. The coverage is up to 1,000,000 Baht for loss of life, dismemberment, loss of sight or permanent disability and 500,000 Baht for medical expenses per accident.</p>"
  },
  {
    "question": "Do I need to print a receipt to show the driver?",
    "answerHtml": "<p>No, there’s no need to worry about bringing any physical documentation or printed copies with you. To make things as convenient as possible, all you need to do is provide your name and booking information when you arrive at the meeting point</p>"
  },
  {
    "question": "What is your refund and cancellation policy?",
    "answerHtml": "To receive a full refund, please call or email us at least 48 hours before your scheduled boat ride. Cancellations within 48 hours will incur a 50% termination fee. No refunds will be given for cancellations made within 24 hours of the ride or for no-shows."
  }
];

export const FAQ_PAGE_ITEMS: FaqItem[] = [
  {
    "question": "Where do we have to meet for the tour?",
    "answerHtml": "<p>Take the metro MRT Blue Line to Bang Phai (BL33) → Exit 1 → use the elevator → Meeting point is the building right in front of the elevator. When you come out of the elevator, you will see our building immediately.<br /><br /><br />And if you&#8217;re traveling by Grab Taxi, you can click this link, and it will direct you to the meeting point. : https://app.grab.com/s/ZnA7fmqm<br /><br /><br />Please arrive at the meeting point 15 minutes before the tour starts. This will give us time to briefly explain the tour route and allow you to use the restroom before the trip.</p><p>🚶🏻‍♂️‍➡️From the meeting point, we will also walk about 200 meters to the pier.</p>"
  },
  {
    "question": "What do I need to bring with me on the tour?",
    "answerHtml": "<p>Feel free to bring along extra snacks and drinks to enjoy on the boat, though we will provide drinking water. We also have raincoats available just in case. We recommend bringing a hat and sunblock especially for those prone to sunburn.</p>"
  },
  {
    "question": "Will the tours go ahead in bad weather?",
    "answerHtml": "<p>Yes, our boat operates in the rain and various weather conditions that nature may present. We have rain ponchos available on board. However, if the weather is deemed unsafe, the trip may be postponed. In such cases, you will be notified by phone and/or email.</p>"
  },
  {
    "question": "Do we need to make a reservation, or can we simply show up?",
    "answerHtml": "<p>A reservation, either online or by phone, is required for all boat rides. This allows us to arrange the appropriate boat size and ensures we can contact you in case of any emergency. We will not be at the meeting point without an appointment.</p>"
  },
  {
    "question": "Are the tours suitable for children?",
    "answerHtml": "<p>Yes, our tours are child-friendly and designed to accommodate families with young children. We also provide life vest for kids.</p>"
  },
  {
    "question": "What happens if I am late for the tour?",
    "answerHtml": "<p>If possible, please call or email us. We will wait for you at the meeting point for up to 60 minutes, even if we don’t hear from you. The tour may finish later than scheduled, but our guide reserves the right to end the tour on time, especially if they have another appointment.</p>"
  },
  {
    "question": "Are the routes described for each private tour flexible?",
    "answerHtml": "<p>Yes,  since our tours are private, we offer the flexibility to tailor the experience to your specific interests and preferences. You are welcome to share any particular sights you&#8217;d like to see, activities you&#8217;re interested in, or even any special requests you might have, and we’ll customize the route accordingly.</p>"
  },
  {
    "question": "Can I pay for the boat tour on the spot?",
    "answerHtml": "<p>No, at this time, we only accept online payments, and it is not possible to pay on location. This policy is in place to ensure a smooth and secure transaction process for all our guests. By handling payments online, we can better manage reservations, reduce the risk of errors, and provide you with immediate confirmation of your booking.</p>"
  },
  {
    "question": "What types of payments do you accept?",
    "answerHtml": "<p>Payments are processed through our secure online platform, ensuring that your transaction is both safe and straightforward. Our platform accepts most major credit cards, providing you with a range of options to complete your payment with ease. Additionally, if you prefer using PayPal, this option is also available, allowing you to use the method that best suits your needs. For those who would rather make a direct bank transfer, we offer the flexibility to arrange a transfer to a Thai bank upon request.</p>"
  },
  {
    "question": "What is included in the price?",
    "answerHtml": "<p>For all our tours, we make sure to provide essential items to enhance your comfort and safety throughout the experience. Each tour includes complimentary bottled water to keep you hydrated, raincoats to protect you from unexpected weather, and insurance coverage for peace of mind. </p>"
  },
  {
    "question": "Are drinks included in the price of the tour?",
    "answerHtml": "<p>Yes, we provide complimentary bottled water during all our tours to ensure you stay refreshed and hydrated throughout your journey. We understand that exploring can be thirsty work, so we make sure that water is readily available for all our guests. However, please note that any additional beverages you choose to purchase during the tour, such as at a floating market, café, or any other stop along the way, are not included in the tour price.</p>"
  },
  {
    "question": "Will I need to pay any additional fees beyond the listed price?",
    "answerHtml": "<p>On our website, we strive to make the booking process as straightforward and transparent as possible. You have the option to customize your experience by choosing to book a knowledgeable guide, or you may opt for a larger boat if you&#8217;re traveling with a bigger group or simply prefer more space and comfort during your journey. Aside from these optional upgrades, we want to assure you that there are no hidden or additional fees.</p>"
  },
  {
    "question": "Are we covered by insurance during the boat tour?",
    "answerHtml": "<p>Yes, all tours include insurance. The coverage is up to 1,000,000 Baht for loss of life, dismemberment, loss of sight or permanent disability and 500,000 Baht for medical expenses each accident. For this we&#8217;ll need your full name and date of birth.</p>"
  },
  {
    "question": "Do I need to print a receipt to show the driver?",
    "answerHtml": "<p>No, there’s no need to worry about bringing any physical documentation or printed copies with you. To make things as convenient as possible, all you need to do is provide your name and booking information when you arrive at the meeting point</p>"
  },
  {
    "question": "What is your refund and cancellation policy?",
    "answerHtml": "To receive a full refund, please call or email us at least 48 hours before your scheduled boat ride. Cancellations within 48 hours will incur a 50% termination fee. No refunds will be given for cancellations made within 24 hours of the ride or for no-shows."
  }
];

export const BOAT_TOURS_FAQS: FaqItem[] = [
  {
    "question": "Where do we have to meet for the tour?",
    "answerHtml": "<p>We will meet for the tour at our new meeting point, conveniently located directly beneath MRT Bang Phai Station (BL33), Exit 1. The location is easy to reach by public transportation, making it a smooth and hassle-free starting point for your tour.</p>\n<p>If you're travelling by MRT, simply take the elevator to Exit 1. Our meeting point is located directly outside the station, so you won't need to walk far. The address is:</p>\n<p>MRT Bang Phai (BL33), Exit 1 (Elevator)<br />Phetkasem 19/1, Phasi Charoen, Bangkok</p>"
  },
  {
    "question": "What do I need to bring with me on the tour?",
    "answerHtml": "<p>Feel free to bring along extra snacks and drinks to enjoy on the boat, though we will provide drinking water. We also have raincoats available just in case. We recommend bringing a hat and sunblock especially for those prone to sunburn.</p>"
  },
  {
    "question": "Will the tours go ahead in bad weather?",
    "answerHtml": "<p>Yes, our boat operates in the rain and various weather conditions that nature may present. We have rain ponchos available on board. However, if the weather is deemed unsafe, the trip may be postponed. In such cases, you will be notified by phone and/or email.</p>"
  },
  {
    "question": "Do we need to make a reservation, or can we simply show up?",
    "answerHtml": "<p>A reservation, either online or by phone, is required for all boat rides. This allows us to arrange the appropriate boat size and ensures we can contact you in case of any emergency. We will not be at the meeting point without an appointment.</p>"
  },
  {
    "question": "Are the tours suitable for children?",
    "answerHtml": "<p>Yes, our tours are child-friendly and designed to accommodate families with young children. We also provide life vest for kids.</p>"
  },
  {
    "question": "What happens if I am late for the tour?",
    "answerHtml": "<p>If possible, please call or email us. We will wait for you at the meeting point for up to 60 minutes, even if we don’t hear from you. The tour may finish later than scheduled, but our guide reserves the right to end the tour on time, especially if they have another appointment.</p>"
  },
  {
    "question": "Are the routes described for each private tour flexible?",
    "answerHtml": "<p>Yes, since our tours are private, we offer the flexibility to tailor the experience to your specific interests and preferences. You are welcome to share any particular sights you'd like to see, activities you're interested in, or even any special requests you might have, and we’ll customize the route accordingly.</p>"
  }
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/IMG_2556.jpg",
    "thumbSrc": "/images/uploads/2016/11/IMG_2556-300x158.jpg",
    "title": "IMG_2556",
    "alt": "Long tail boat tour near temple"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/Gallery-Website-1.jpg",
    "thumbSrc": "/images/uploads/2016/11/Gallery-Website-1-300x158.jpg",
    "title": "Gallery Website (1)",
    "alt": "floating market bangkok tour"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/45.jpg",
    "thumbSrc": "/images/uploads/2016/11/45-300x158.jpg",
    "title": "45",
    "alt": "Sellers from boat bangkok canal"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/44.jpg",
    "thumbSrc": "/images/uploads/2016/11/44-300x158.jpg",
    "title": "44",
    "alt": "restaurant at canal bangkok"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/43.jpg",
    "thumbSrc": "/images/uploads/2016/11/43-300x158.jpg",
    "title": "43",
    "alt": "long tail boat tour bangkok"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/40.jpg",
    "thumbSrc": "/images/uploads/2016/11/40-300x158.jpg",
    "title": "40",
    "alt": "long tail boat buy street food"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/39.jpg",
    "thumbSrc": "/images/uploads/2016/11/39-300x158.jpg",
    "title": "39",
    "alt": "long tail boat near artist house"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/36.jpg",
    "thumbSrc": "/images/uploads/2016/11/36-300x158.jpg",
    "title": "36",
    "alt": "old wooden house canal bangkok"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/35.jpg",
    "thumbSrc": "/images/uploads/2016/11/35-300x158.jpg",
    "title": "35",
    "alt": "ice cream seller bangkok canal"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/34.jpg",
    "thumbSrc": "/images/uploads/2016/11/34-300x158.jpg",
    "title": "34",
    "alt": "plants bangkok canal"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/33.jpg",
    "thumbSrc": "/images/uploads/2016/11/33-300x158.jpg",
    "title": "33",
    "alt": "wooden house from bangkok canal"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/31.jpg",
    "thumbSrc": "/images/uploads/2016/11/31-300x158.jpg",
    "title": "31",
    "alt": "temple thonburi canal"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/30.jpg",
    "thumbSrc": "/images/uploads/2016/11/30-300x158.jpg",
    "title": "30",
    "alt": "women sell chicken from boat bangkok"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/29.jpg",
    "thumbSrc": "/images/uploads/2016/11/29-300x158.jpg",
    "title": "29",
    "alt": "big long tail boat thonburi canals"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/28.jpg",
    "thumbSrc": "/images/uploads/2016/11/28-300x158.jpg",
    "title": "28",
    "alt": "red temple bangkok canal"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/27.jpg",
    "thumbSrc": "/images/uploads/2016/11/27-300x158.jpg",
    "title": "27",
    "alt": "taling chan floating market bangkok"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/26.jpg",
    "thumbSrc": "/images/uploads/2016/11/26-300x158.jpg",
    "title": "khlong lat mayom floating market",
    "alt": "khlong lat mayom floating market bangkok"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/25.jpg",
    "thumbSrc": "/images/uploads/2016/11/25-300x158.jpg",
    "title": "Khlong lat mayon floating market",
    "alt": "Khlong lat mayon floating market food"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/24.jpg",
    "thumbSrc": "/images/uploads/2016/11/24-300x158.jpg",
    "title": "Hklong lat mayom floating market seller",
    "alt": "Hklong lat mayom floating market seller food"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/23.jpg",
    "thumbSrc": "/images/uploads/2016/11/23-300x158.jpg",
    "title": "Khlong lat mayom floating market fruit seller",
    "alt": "Khlong lat mayom floating market seller fruit seller"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/22.jpg",
    "thumbSrc": "/images/uploads/2016/11/22-300x158.jpg",
    "title": "Khlong lat mayom floating market fruit boat",
    "alt": "Khlong lat mayom floating market fruit boat"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/21.jpg",
    "thumbSrc": "/images/uploads/2016/11/21-300x158.jpg",
    "title": "Khlong lat mayom floating market thai snacks",
    "alt": "Khlong lat mayom floating market thai snacks"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/20.jpg",
    "thumbSrc": "/images/uploads/2016/11/20-300x158.jpg",
    "title": "The artist house",
    "alt": "The artist house bangkok"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/19-1.jpg",
    "thumbSrc": "/images/uploads/2016/11/19-1-300x158.jpg",
    "title": "19",
    "alt": "19"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/17.jpg",
    "thumbSrc": "/images/uploads/2016/11/17-300x158.jpg",
    "title": "long tail boat artist house",
    "alt": "long tail boat artist house"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/16.jpg",
    "thumbSrc": "/images/uploads/2016/11/16-300x158.jpg",
    "title": "16",
    "alt": "16"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/14.jpg",
    "thumbSrc": "/images/uploads/2016/11/14-300x158.jpg",
    "title": "14",
    "alt": "14"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/13.jpg",
    "thumbSrc": "/images/uploads/2016/11/13-300x158.jpg",
    "title": "13",
    "alt": "13"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/12.jpg",
    "thumbSrc": "/images/uploads/2016/11/12-300x158.jpg",
    "title": "feeding fish long tail boat",
    "alt": "feeding fish long tail boat"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/11.jpg",
    "thumbSrc": "/images/uploads/2016/11/11-300x158.jpg",
    "title": "thonburi old town",
    "alt": "thonburi old town from canal"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/10-1.jpg",
    "thumbSrc": "/images/uploads/2016/11/10-1-300x158.jpg",
    "title": "big buddha",
    "alt": "big buddha from canal"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/9-1.jpg",
    "thumbSrc": "/images/uploads/2016/11/9-1-300x158.jpg",
    "title": "wat paknam phasi charoen",
    "alt": "wat paknam phasi charoen from sky"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/8.jpg",
    "thumbSrc": "/images/uploads/2016/11/8-300x158.jpg",
    "title": "wat paknam phasi charoen",
    "alt": "wat paknam phasi charoen temple"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/7.jpg",
    "thumbSrc": "/images/uploads/2016/11/7-300x158.jpg",
    "title": "7",
    "alt": "7"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/6-1.jpg",
    "thumbSrc": "/images/uploads/2016/11/6-1-300x158.jpg",
    "title": "1 hour tour non stop",
    "alt": "wat paknam phasi charoen from canal tour"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/5.jpg",
    "thumbSrc": "/images/uploads/2016/11/5-300x158.jpg",
    "title": "5",
    "alt": "5"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2016/11/4-1.jpg",
    "thumbSrc": "/images/uploads/2016/11/4-1-300x158.jpg",
    "title": "thai flat boat bangkok by the river",
    "alt": "thai flat boat bangkok by the river"
  },
  {
    "category": "our-boats",
    "fullSrc": "/images/uploads/2024/08/Canal-of-Bangkok.jpg",
    "thumbSrc": "/images/uploads/2024/08/Canal-of-Bangkok-300x158.jpg",
    "title": "Canal of Bangkok",
    "alt": "Canal of Bangkok"
  },
  {
    "category": "our-boats",
    "fullSrc": "/images/uploads/2024/08/Boat-tour-bangkok.jpg",
    "thumbSrc": "/images/uploads/2024/08/Boat-tour-bangkok-300x158.jpg",
    "title": "Boat tour bangkok",
    "alt": "Boat tour bangkok"
  },
  {
    "category": "sights",
    "fullSrc": "/images/uploads/2024/08/Seller-on-the-Bangkok-canal.jpg",
    "thumbSrc": "/images/uploads/2024/08/Seller-on-the-Bangkok-canal-300x158.jpg",
    "title": "Seller on the Bangkok canal",
    "alt": "Seller on the Bangkok canal"
  },
  {
    "category": "all",
    "fullSrc": "/images/uploads/2024/08/Seller-Bangkok-canal.jpg",
    "thumbSrc": "/images/uploads/2024/08/Seller-Bangkok-canal-300x158.jpg",
    "title": "Seller Bangkok canal",
    "alt": "Seller Bangkok canal"
  },
  {
    "category": "sights",
    "fullSrc": "/images/uploads/2024/08/Boat-Vendors.jpg",
    "thumbSrc": "/images/uploads/2024/08/Boat-Vendors-300x158.jpg",
    "title": "Boat Vendors",
    "alt": "Boat Vendors"
  },
  {
    "category": "sights",
    "fullSrc": "/images/uploads/2024/08/Wat-Nuannoradit.jpg",
    "thumbSrc": "/images/uploads/2024/08/Wat-Nuannoradit-300x158.jpg",
    "title": "Wat Nuannoradit",
    "alt": "Wat Nuannoradit"
  },
  {
    "category": "our-boats",
    "fullSrc": "/images/uploads/2024/08/Wat-Kampaeng-Pier.jpg",
    "thumbSrc": "/images/uploads/2024/08/Wat-Kampaeng-Pier-300x158.jpg",
    "title": "Wat Kampaeng Pier",
    "alt": "Wat Kampaeng Pier"
  },
  {
    "category": "sights",
    "fullSrc": "/images/uploads/2024/08/Artist-house.jpg",
    "thumbSrc": "/images/uploads/2024/08/Artist-house-300x158.jpg",
    "title": "Artist house",
    "alt": "Artist house"
  },
  {
    "category": "sights",
    "fullSrc": "/images/uploads/2024/08/Artist-house-2.jpg",
    "thumbSrc": "/images/uploads/2024/08/Artist-house-2-300x158.jpg",
    "title": "Artist house 2",
    "alt": "Artist house 2"
  },
  {
    "category": "sights",
    "fullSrc": "/images/uploads/2024/08/Angry-bird-house-bangkok.jpg",
    "thumbSrc": "/images/uploads/2024/08/Angry-bird-house-bangkok-300x158.jpg",
    "title": "Angry bird house bangkok",
    "alt": "Angry bird house bangkok"
  },
  {
    "category": "sights",
    "fullSrc": "/images/uploads/2024/08/Wooden-canal-house-bangkok.jpg",
    "thumbSrc": "/images/uploads/2024/08/Wooden-canal-house-bangkok-300x158.jpg",
    "title": "Wooden canal house bangkok",
    "alt": "Wooden canal house bangkok"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "long-tail-boat-tour-bangkok",
    title: "Long tail boat tour Bangkok: what you can expect",
    metaTitle: "Long tail boat tour Bangkok: what you can expect",
    metaDesc: "A long tail boat tour in Bangkok with Bangkok by the River Tours is a great way to see the city from the water. Read everything you should know before booking.",
    dateShort: "22 Aug, 2025",
    dateFull: "August 22, 2025",
    category: "bangkok",
    author: "Bangkokbytheriver.com",
    featuredImage: "/images/uploads/2016/11/42.jpg",
    featuredAlt: "two long tail boat canals bangkok",
    excerpt: "A long tail boat tour in Bangkok with Bangkok by the River Tours is a great way to...",
    readingTime: "6 mins read",
    contentHtml: "<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">A long tail boat tour in Bangkok with Bangkok by the River Tours is a great way to see the city from the water. It’s peaceful, relaxing and full of local charm. You’ll leave the busy roads behind and glide through quiet canals lined with wooden houses, temples, and greenery.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">This kind of boat ride lets you see a different side of Bangkok. It’s not just about the famous sights. It’s about small moments, kids playing by the water, locals waving as you pass, monks walking by temples. It feels more personal and more real.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Whether you have one hour or a full day, there’s a tour that fits your time and interest. It’s a special way to explore the city. In this article you read everything you should know before booking a long tail boat tour in Bangkok with Bangkok by the River Tours.</span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">What are long tail boats</span></h2>\n\n\n\n<figure class=\"wp-block-image size-large\"><img fetchpriority=\"high\" fetchpriority=\"high\" decoding=\"async\" width=\"1024\" height=\"800\" src=\"/images/uploads/2024/08/Wat-Kampaeng-Pier-1024x800.jpg\" alt=\"\" class=\"wp-image-9485\"/></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Long tail boats are a common type of boat in Thailand. They are long, narrow, and made of wood. A motor with a long propeller is attached to the back, which is why they are called “long tail” boats.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">These boats are often used by locals for fishing or travel. In Bangkok, they are perfect for exploring small canals. They can move quickly and easily through narrow waterways.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">The boat has a simple design but is very practical. You sit on benches inside the boat, often covered by a roof to protect you from the sun or rain. Most long tail boats are colorful and decorated, giving them a unique look.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Taking a canal tour in a long tail boat is a fun way to see a different side of Bangkok. You feel close to the water and get a better view of daily life along the canals.</span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">The price of a long tail boat tour with us</span></h2>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">We at Bangkok by the River Tours offer eight different private long tail boat tours in Bangkok. Prices start at 2000 baht and all tours are private, so it’s just you and your group on the boat.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">The price includes the boat, boat driver, insurance, water, and bread for feeding the fish. During some tours, snacks and/or food are also included. If your group has more than five people, we ask for a small extra fee. This helps cover the cost of insurance, drinking water, and other important needs during the tour.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">If you want to learn more during your trip, you can hire a professional English-speaking guide. This is optional. The guide fee is between 1800 and 2400 baht, depending on how long your tour is. A guide can tell you more about the places you visit and the local life along the canals.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">We keep our prices fair and clear, so you’ll know exactly what to expect before the tour begins. For more information about the different tours and prices, we suggest you check out our long tail boat tours in Bangkok page.</span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">Our private long tail boat tours</span></h2>\n\n\n\n<figure class=\"wp-block-gallery has-nested-images columns-default is-cropped wp-block-gallery-3 is-layout-flex wp-block-gallery-is-layout-flex\">\n<figure class=\"wp-block-image size-full\"><img decoding=\"async\" width=\"938\" height=\"938\" data-id=\"9981\" src=\"/images/uploads/2024/09/IMG_8781.jpg\" alt=\"founder bangkok by the river tours\" class=\"wp-image-9981\" /></figure>\n</figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">We offer private long tail boat tours that let you explore Bangkok in a fun and relaxed way. Every tour is just for you and your group, so you can enjoy the canals at your own pace.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">If you want a quick taste of local life, our 1-hour tour is a great start. For those with more time, the 2-hour tour includes stops where you can get off the boat and look around. We also offer a beautiful 2-hour sunset tour, perfect for late afternoon.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Our 3-hour temple tour takes you to historic spots, while the weekend floating market tour includes a local guide to help you discover hidden gems. The 4-hour tour gives you more time on the water and includes both quiet canals and wider waterways.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">If you&#8217;re looking for a full day out, our full day tour includes lunch and a guide. It’s a great way to see more and enjoy a full experience without rushing. For something truly special, we also offer a personalized tour. You tell us what you’d like to see, and we help create a route just for you.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Each long tail boat tour in Bangkok will give you a new view of Bangkok. Whether you have one hour or a full day, there’s a trip that fits your plans. Below we will discuss each tour further.</span></p>\n\n\n\n<h3 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">1-Hour private authentic local boat tour&nbsp;&nbsp;</span></h3>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">One of the tours we offer by long tail boat is the 1-Hour Private Authentic Local Boat Tour. This short trip is perfect for visitors who want to see a calmer, more traditional side of Bangkok without spending a full day on the water. It’s ideal if you’re short on time but still want an authentic local experience.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">You’ll travel by long-tail or traditional flat boat through the quiet canals of Thonburi, an area away from the city’s busy tourist spots. Along the way, you’ll pass wooden houses, small temples, green riverbanks, and peaceful neighborhoods.&nbsp;</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Find out more about our <a href=\"/tours/one-hour-boat-tour-bangkok\" target=\"_blank\" rel=\"noreferrer noopener\">1-Hour private authentic local boat tour </a></span></p>\n\n\n\n<h3 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">2-Hour long tail boat tour with multiple stops&nbsp;</span></h3>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Another long tail boat tour you can take with us is our 2-Hour Long Tail Boat Tour with Multiple Stops. This option is ideal if you want more than just a boat ride and prefer to explore some of the sights along the way.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Along the route, we’ll stop at a few interesting spots, such as a local temple, or a floating market. It’s a great way to enjoy the scenery, discover local culture, and capture memorable photos while experiencing a side of Bangkok many visitors miss.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Find out more about our <a href=\"/tours/two-hour-boat-tour-bangkok\" target=\"_blank\" rel=\"noreferrer noopener\">2-Hour long tail boat tour with multiple stops </a></span></p>\n\n\n\n<h3 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">2-Hour Sunset Boat Tour in Bangkok</span></h3>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Another fun long tail boat tour in Bangkok you can take is the 2-Hour Sunset Boat Tour in Bangkok. This is a great choice if you want to see the canals at their most beautiful, when the light is soft and the day is winding down.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">The long tail boat will take you through the canals of Thonburi. As the sun sets, the colors reflect on the water and everything feels calm and quiet. It’s a relaxed, unhurried way to end the day in Bangkok and a perfect chance to take in the atmosphere, enjoy the view, and capture some amazing photos. One of the best spots during the tour is to take a photo during sunset is the big buddha.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Find out more about our 2-Hour sunset Boat Tour in Bangkok by long tail boat</span></p>\n\n\n\n<h3 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">3-Hour private temple tour by long tail boat&nbsp;&nbsp;</span></h3>\n\n\n\n<figure class=\"wp-block-image size-large\"><img decoding=\"async\" width=\"1024\" height=\"800\" src=\"/images/uploads/2016/11/8-1024x800.jpg\" alt=\"wat paknam phasi charoen temple\" class=\"wp-image-9993\"/></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">If you want to combine a scenic boat ride with exploring some of Bangkok’s beautiful temples, our 3-Hour Private Temple Tour by long tail boat is a perfect choice.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">You’ll travel through the canals at a relaxed pace, stopping at several temples along the way. Each one has its own unique style and atmosphere, from small neighborhood temples to larger, more elaborate ones. This tour is a great way to learn more about local culture, enjoy peaceful moments by the water. With three hours on the water and time to walk around at each stop, it’s both a cultural and relaxing experience.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Find out more about our 3-Hour private temple tour by long tail boat&nbsp;&nbsp;</span></p>\n\n\n\n<h3 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">3-Hour long tail boat weekend floating market tour&nbsp;</span></h3>\n\n\n\n<figure class=\"wp-block-image size-large\"><img loading=\"lazy\" loading=\"lazy\" decoding=\"async\" width=\"1024\" height=\"800\" src=\"/images/uploads/2016/11/25-1024x800.jpg\" alt=\"Khlong lat mayon floating market food\" class=\"wp-image-10010\"/></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">For a true taste of local life, our 3-Hour Long Tail Boat Weekend Floating Market Tour is hard to beat.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Only open on weekends, this market comes alive with boats selling fresh fruit, snacks, and handmade goods right on the water. We’ll take you there through the canals, so you can enjoy the journey as much as the destination. Once at the market, you’ll have time to explore, try local food, and soak up the lively atmosphere. It’s a fun, colorful, and authentic Bangkok experience that blends a scenic boat ride with one of the city’s most charming weekend traditions.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Find out more about our 3-Hour long tail boat weekend floating market tour&nbsp;</span></p>\n\n\n\n<h3 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">4-Hour private canal boat tour by long tail boat&nbsp;&nbsp;</span></h3>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">If you want to spend more time exploring Bangkok’s canals, our 4-Hour Private Canal Boat Tour by long tail boat is the way to go.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">With extra time on the water, you’ll see a wide variety of sights, from quiet neighborhoods and wooden houses to local temples and lively canalside scenes. The longer route means we can take you further into areas that most visitors never reach. There’s no rush. Just plenty of time to enjoy the scenery, take photos, and experience the slower pace of Bangkok away from the busy streets.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Find out more about our 4-Hour private canal boat tour by long tail boat&nbsp;&nbsp;</span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">Why take a long tail boat tour through the Thonburi klongs</span></h2>\n\n\n\n<figure class=\"wp-block-image size-large\"><img loading=\"lazy\" loading=\"lazy\" decoding=\"async\" width=\"1024\" height=\"800\" src=\"/images/uploads/2016/11/44-1024x800.jpg\" alt=\"restaurant at canal bangkok\" class=\"wp-image-10029\"/></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Taking a long tail boat tour through the Thonburi klongs with Bangkok by the River Tours is a special way to see a side of Bangkok that many visitors miss.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">The Thonburi area is one of the oldest parts of the city. It feels different from the busy streets and modern buildings. Life here moves slowly. You will see people’s daily life by the canal, feeding fish, or just sitting on their porch. It’s a chance to experience everyday life in a calm and beautiful setting.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">It’s relaxing and refreshing, especially on a hot day. You can also stop at small temples, local markets, or quiet neighborhoods that are only reachable by boat.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">This kind of tour gives you a break from the noise and traffic. It shows you a more local and more personal side of Bangkok.&nbsp; Showing this to tourists has been our goal since the start of our tour company.</span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">What to bring during a long tail boat tour</span></h2>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">You don’t need to bring much for a long tail boat tour with Bangkok by the River Tours. We already prepare drinking water for you, along with some bread to feed the fish. We also include insurance and life jackets for everyone on board, so you can relax and enjoy the ride. For some of the tours the food and/or snacks are also included.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">However, it’s a good idea to wear light, comfortable clothes. The weather can be warm, and you might get a little splash of water during the ride. A hat, sunglasses, and sunscreen can help protect you from the sun.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">If you plan to stop at a temple, it’s best to bring something to cover your shoulders and knees. You don’t need to wear anything fancy, just something respectful. A small scarf or extra shirt is often enough. But don’t worry, if you forget or don’t have one, we have scarves on the boat that you can borrow.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Don’t forget your camera or phone if you want to take pictures. The canals are full of interesting views, and you’ll want to capture the moment. </span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">That’s all you really need. We take care of the rest so you can enjoy your time on the water without worry.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\">&nbsp;</p>"
  },
  {
    slug: "sunset-in-bangkok",
    title: "Where to experience the perfect sunset in Bangkok",
    metaTitle: "Where to experience the perfect sunset in Bangkok",
    metaDesc: "Bangkok is a lively city full of tall buildings, busy markets and exciting street life. Discover the top 14 sunset spots in Bangkok.",
    dateShort: "25 Feb, 2025",
    dateFull: "February 25, 2025",
    category: "bangkok",
    author: "Bangkokbytheriver.com",
    featuredImage: "/images/uploads/2025/02/bangkok-sunset.jpg",
    featuredAlt: "bangkok sunset",
    excerpt: "Bangkok is a lively city full of tall buildings, busy markets and exciting street life. But when the...",
    readingTime: "8 mins read",
    contentHtml: "<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Bangkok is a lively city full of tall buildings, busy markets and exciting street life. But when the sun starts to set, everything slows down, and the city turns into a beautiful scene of golden colors and glowing lights. Whether you want a romantic evening, a quiet place to relax, or a great spot for photos, Bangkok has many amazing places to watch the sunset.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">You can enjoy the view from one of the many rooftop bars, find a peaceful spot by the river. There are so many places to experience this special moment. Watching the sun slowly disappear while the city lights begin to shine is a magical sight. In this article, we’ll tell you the best places in Bangkok to see a stunning sunset</span>. This way<span style=\"font-weight: 400;\"> you can find the perfect spot to enjoy it.&nbsp;</span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">Top 14 sunset spots in Bangkok</span></h2>\n\n\n\n<figure class=\"wp-block-image size-full\"><img fetchpriority=\"high\" fetchpriority=\"high\" decoding=\"async\" width=\"1000\" height=\"674\" src=\"/images/uploads/2025/02/spots-bangkok-sunset.jpg\" alt=\"spots bangkok sunset\" class=\"wp-image-10138\" /></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">When you’re in Bangkok, one of the things you should do is watch the sunset.&nbsp;</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">&nbsp;From high-rise rooftop bars to quiet riverside locations, each place has its own unique charm. Watching the sun dip below the skyline while the city slowly lights up is an unforgettable experience. Below, we’ll take you through our top 14 sunset spots in Bangkok</span>. This list will<span style=\"font-weight: 400;\"> h</span>elp<span style=\"font-weight: 400;\"> you find the perfect place to enjoy this breathtaking moment. Of each spot we will describe what you can expect and why we think it&#8217;s one of the best spots.</span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">Lumphini park</span></h2>\n\n\n\n<figure class=\"wp-block-image size-full\"><img decoding=\"async\" width=\"1000\" height=\"498\" src=\"/images/uploads/2025/02/lumphini-park-1.jpg\" alt=\"\" class=\"wp-image-10143\" /></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">One of our favorite spots to watch the sunset in Bangkok is Lumphini Park. Lumphini Park is a peaceful green space in the heart of Bangkok and is one of the best spots in Bangkok to watch the sunset. Covering a large area, it provides a quiet escape from the city’s fast-paced life. Named after the birthplace of Buddha, the park is filled with trees, plants, and wildlife. This makes Lumphini park a refreshing spot to relax.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Lumphini Park offers a stunning view of the city skyline. As the sun sets, the sky lights up in warm colors, and the reflection on the park’s large lake creates a beautiful scene. Tall trees add to the charm, making it a perfect place to sit back and enjoy nature. Best of all, it’s free to visit and nearby many of the popular tourist areas. If you love peaceful walks, fresh air, and scenic views, Lumphini Park is a great spot to experience a breathtaking sunset in the city.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Price: Free to entry</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\"><em>Adres: Lumphini, Pathum Wan, Bangkok 10330</em></span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">The Mahanakhon Building</span></h2>\n\n\n\n<figure class=\"wp-block-image size-full\"><img decoding=\"async\" width=\"1000\" height=\"505\" src=\"/images/uploads/2025/02/The-Mahanakhon-Building.jpg\" alt=\"\" class=\"wp-image-10144\" /></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">The Mahanakhon Building is the tallest skyscraper in Bangkok and a great place to watch the sunset. From the 74th and 75th floor, you get a breathtaking view of the city in every direction. As the sun goes down, the sky fills with beautiful shades of pink and orange, making it a perfect spot for an unforgettable evening.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">If you’re feeling adventurous, you can walk on a glass floor that lets you look straight down at the streets below. This is a thrilling experience for those who love heights! To avoid long waits, it’s a good idea to book your Mahanakhon Skywalk ticket in advance, especially during busy times and in the high season. For more information we recommend you to visit the official website of The Mahanakhon Building.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Price: Starts at 880 THB</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\"><em>Adres: 114 Naradhiwas Rajanagarindra Rd, Si Lom, Bang Rak, Bangkok 10500</em></span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">IconSiam shopping mall</span></h2>\n\n\n\n<figure class=\"wp-block-image size-full\"><img loading=\"lazy\" loading=\"lazy\" decoding=\"async\" width=\"1000\" height=\"509\" src=\"/images/uploads/2025/02/iconsiam-sunset.jpg\" alt=\"\" class=\"wp-image-10145\" /></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Another great place to visit to see the sunset in Bangkok is IconSiam. IconSiam is more than just a high-end shopping mall. It&#8217;s also one of the best places to enjoy a sunset in Bangkok. Sitting right next to the river, it offers a stunning view of the water and the city skyline. As the sun goes down, the sky turns into a mix of warm colors, creating a truly beautiful sight.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">The outdoor terrace is free to access, making it a great spot to relax and admire the view. If you want to sit and unwind, there are several coffee shops and restaurants where you can enjoy a drink or a nice dinner while watching the sunset. In the evening, the area becomes even more exciting with a musical water show near the pier. Whether you’re looking for a peaceful moment or a lively atmosphere, Iconsiam is a perfect place to experience a breathtaking sunset.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Price: Free to entry&nbsp;</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\"><em>Adres: 299 Charoen Nakhon Rd, Khlong Ton Sai, Khlong San, Bangkok 10600</em></span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">Wat Arun Temple: (Temple of The Dawn)</span></h2>\n\n\n\n<figure class=\"wp-block-image size-full\"><img loading=\"lazy\" loading=\"lazy\" decoding=\"async\" width=\"1000\" height=\"561\" src=\"/images/uploads/2025/02/Wat-Arun-Temple-sunset.jpg\" alt=\"\" class=\"wp-image-10146\" /></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Wat Arun is sitting along the west bank of the Chao Phraya River and is one of the best places in Bangkok to watch the sunset. As the sun goes down, the temple glows beautifully, creating a breathtaking sight. Seeing this is definitely a must for everyone who visits Bangkok.&nbsp;</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">There are three ways to enjoy the sunset here. If you don’t mind a bit of a climb, you can walk up the temple’s steep steps for an incredible view of the river and city. If you prefer to relax, a small riverside garden between two piers offers a peaceful spot to sit and take in the scenery. There are also a couple of restaurants at the opposite of the river where you can go to watch it.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">The experience doesn’t stop at sunset. Staying after dark gives you the chance to visit Wat Arun, Wat Pho, and the Grand Palace under the evening lights. As the crowds disappear, you’ll see a quieter and more magical side of Bangkok, making your visit even more special. This makes it for us one of the best places in Bangkok to go to see the sunset.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Price: Free options available&nbsp;&nbsp;</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\"><em>Adres: 158 Thanon Wang Doem, Wat Arun, Bangkok Yai, Bangkok 10600</em></span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">Baiyoke Sky Observation Deck</span></h2>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">At the top of Baiyoke Tower, one of the tallest buildings in Bangkok, you’ll find an incredible observation deck that gives you a stunning view of the entire city. What makes this spot special is its revolving floor, allowing visitors to enjoy a full 360-degree view without having to move during the sunset.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">In addition to the spectacular views, the Baiyoke Sky Observation Deck offers access to a bar where guests can relax with a complimentary drink of their choice. Whether you prefer a cocktail, a cold beer, or a refreshing juice, you can sip your drink while taking in the incredible sights below.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Another advantage of visiting Baiyoke Tower is its convenient location. It’s a 15 minute walk from Central World, one of Bangkok’s largest shopping malls. Whether you’re looking for a romantic setting, a perfect photo opportunity, or just a unique way to experience Bangkok from above, Baiyoke Sky Observation Deck is a must-visit spot in Bangkok for sunset lovers.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Price: Start at 430 THB per person</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\"><em>Adres: Baiyoke Tower 2, 222 Ratchaprarop Rd, Thanon Phaya Thai, Ratchathewi, Bangkok 10400</em></span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">Chao Phraya boat cruise at sunset</span></h2>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">A sunset river cruise along the Chao Phraya River is one of the most relaxing ways to enjoy Bangkok as the sun goes down. Departing from Asiatique the Riverfront or Iconsiam, this cruise takes you on a peaceful journey along the river while the sky transforms into shades of orange, pink, and purple.&nbsp;</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">One of the highlights of the cruise is the breathtaking view of Wat Arun, also known as the Temple of Dawn. As the sun sets, the temple is beautifully illuminated, creating a magical reflection on the water. You’ll also pass by other famous landmarks, such as the Grand Palace and Wat Pho, giving you a unique perspective on Bangkok’s mix of old and new architecture.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Many cruises offer dinner on board, so you can enjoy delicious Thai food or international food while taking in the views. Some even have live music, creating a romantic and laid-back atmosphere.&nbsp;</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Price: Start at 700 THB per person</span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">The Golden Mount Temple</span></h2>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">The next spot in Bangkok we can recommend to see the sunset is The Golden Mount Temple. Sitting on top of a man-made hill, The Golden Mount Temple offers a spectacular panoramic view of the city, making it a perfect spot to watch the sunset.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Reaching the top isn’t the easiest task. It takes 344 steps to climb to the summit. But don’t worry, the path winds around the hill gently, with plenty of places to catch your breath and admire the surroundings. Along the way, you’ll pass beautiful golden bells, statues, and lush greenery, creating a peaceful and meditative atmosphere. The peaceful ambiance makes this a great place to take in the beauty of Bangkok away from the busy streets below.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">The Golden Mount Temple is open daily from 7:00 AM to 7:00 PM, so make sure to arrive in time to find a good spot before sunset. So for anyone looking for stunning views, a bit of adventure and a quiet moment of reflection, this temple is an unforgettable place to experience the sunset in Bangkok.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Price: Free or 100 Baht (to the top)</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\"><em>Adres: 344 Chakkraphatdi Phong Rd, Ban Bat, Pom Prap Sattru Phai, Bangkok 10100</em></span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">Asiatique the Riverfront</span></h2>\n\n\n\n<figure class=\"wp-block-image size-full\"><img loading=\"lazy\" loading=\"lazy\" decoding=\"async\" width=\"1000\" height=\"563\" src=\"/images/uploads/2025/02/Asiatique-the-Riverfront.jpg\" alt=\"Asiatique the Riverfront\" class=\"wp-image-10147\" /></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Asiatique the Riverfront is one of the best places in Bangkok to watch the sunset. This lively outdoor market sits right next to the Chao Phraya River, offering a breathtaking view as the sun sets over the water.&nbsp;</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">One of the highlights here is the giant Ferris wheel, which lights up as night falls, adding to the magical atmosphere. The market lights and the soft glow of the river make it a stunning place to experience the beauty of Bangkok at sunset.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">To get the most out of your visit, arrive a little early and grab a table at one of the many riverside restaurants. Enjoy delicious Thai food or a refreshing drink while watching the sun disappear behind the skyline. A visit here is a great way to end the day.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Even after sunset, Asiatique stays buzzing with excitement. You can browse through the market stalls, catch a street performance, or even take a ride on the Ferris wheel for an even better view of the city lights. Whether you’re looking for a romantic evening, a great place for photos, or just a fun night out, Asiatique the Riverfront is a must-visit spot when you’re in Bangkok.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Price: Free to entry</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\"><em>Adres: 2194 Wat Phraya Krai, Bang Kho Laem, Bangkok 10120</em></span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">The Lebua State Tower</span></h2>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">The Lebua State Tower is one of the most famous places to watch the sunset in Bangkok. It became even more popular after appearing in The Hangover Part 2. The Sky Bar, located at the top, is open to everyone with no entry fee, but drinks can be quite expensive. This makes it one of the most expensive spots in Bangkok to see the sunset from our list.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Despite the high prices, the view is absolutely amazing. From here, you can see the Bangkok skyline and the Chao Phraya River, creating a stunning backdrop as the sun sets.&nbsp; For the best experience, we recommend you to arrive early to get a good spot. The Sky Bar opens daily at 5 PM, making it the perfect time to visit for a stunning sunset view.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\"><em>Adres: 64th Floor, State Tower Bangkok, 1055 Si Lom Rd, Si Lom, Bang Rak, Bangkok 10500</em></span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">King Rama VIII Bridge</span></h2>\n\n\n\n<figure class=\"wp-block-image size-full\"><img loading=\"lazy\" loading=\"lazy\" decoding=\"async\" width=\"1000\" height=\"600\" src=\"/images/uploads/2025/02/King-Rama-VIII-Bridge.jpg\" alt=\"King Rama VIII Bridge sunset\" class=\"wp-image-10148\" /></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Another great place to see the sunset in Bangkok is at The King Rama VIII Bridge. The King Rama VIII Bridge is a beautiful landmark and a great spot to watch the sunset in Bangkok. Stretching across the Chao Phraya River, this impressive bridge offers a wide, open view of the city. In the evening, the sky turns shades of orange, pink, and purple, creating a breathtaking sight.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Unlike crowded rooftop bars, the bridge is free to visit and has plenty of space to enjoy the view. As the sun goes down, the river reflects the colorful sky, making the scene even more magical. The peaceful atmosphere here makes it a perfect place to take in the beauty of Bangkok as day turns into night.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">The bridge is open 24 hours a day, so you can visit anytime, but the best moment to go is just before sunset.&nbsp;</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Price: free&nbsp;</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\"><em>Adres: Arun Amarin 55 Alley, Bang Yi Khan, Bang Phlat, Bangkok 10700</em></span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">Benjakiti Park</span></h2>\n\n\n\n<figure class=\"wp-block-image size-full\"><img loading=\"lazy\" loading=\"lazy\" decoding=\"async\" width=\"1000\" height=\"500\" src=\"/images/uploads/2025/02/Benjakiti-Park-bangkok.jpg\" alt=\"Benjakiti Park bangkok\" class=\"wp-image-10149\" /></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Benjakiti Park is a peaceful escape in the middle of Bangkok, perfect for anyone looking to relax and enjoy nature. Open daily from 5 AM to 9 PM, this beautiful park is free to enter and offers plenty of space to walk, bike, or simply sit and take in the surroundings.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">The highlight of the park is its large lake, which looks even more stunning at sunset. As the sun goes down, the sky fills with warm colors, and the water reflects the golden light, creating a picture-perfect scene. Whether you’re walking along the paths, cycling, or just unwinding on a bench, this park is an ideal spot to enjoy the evening.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Benjakiti Park has a modern, clean design, with paved walkways and a nice view of Bangkok’s skyline in the background. It’s the perfect mix of city and nature, making it a favorite for both locals and visitors.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">An extra tip is to pack some snacks, bring a blanket, and invite some friends for a laid-back picnic by the lake. As the sun sets, you can relax, chat, and soak in the peaceful atmosphere at this park.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Price: free</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\"><em>Adres: Ratchadaphisek Rd, Khlong Toei, Bangkok 10110</em></span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">Suanluang Rama IX</span></h2>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Suanluang Rama IX Park is also known as Rama IX Park. The park is one of the largest and most peaceful parks in Bangkok and is open from 5 AM to 7 PM. It&#8217;s a great place to escape the city’s noise and enjoy nature. There is a small entrance fee of 20 THB, but if you visit after 5 PM, you can enter for free.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">As the sun sets, the park comes to life with people enjoying the fresh air and open space. Some choose to walk or jog along the pathways, while others relax by the lake. The park’s beautiful gardens, fountains, and pavilions create a calm and scenic setting, making it a great place for a picnic or quiet evening while enjoying the sunset in Bangkok.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Price: 20 THB (free after 5pm)</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\"><em>Adres: Chaloem Phrakiat Ratchakan Thi 9 Rd, Prawet, Bangkok 10250</em></span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">Grand Palace</span></h2>\n\n\n\n<figure class=\"wp-block-image size-full\"><img loading=\"lazy\" loading=\"lazy\" decoding=\"async\" width=\"1000\" height=\"533\" src=\"/images/uploads/2025/02/Grand-Palace.jpg\" alt=\"Grand Palace sunset\" class=\"wp-image-10150\" /></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Watching the sunset near the Grand Palace is something you don’t want to miss when visiting Bangkok. This famous landmark, with its golden rooftops and detailed architecture, looks even more stunning as the sun goes down. While the Grand Palace closes at 3:30 PM, you can still admire its beauty from outside the walls during the sunset.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">There are several great spots nearby where you can watch the sunset. One of our favorites is Sanam Luang. This is a large open field right in front of the palace, where you can sit and take in the view.&nbsp;</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\"><em>Adres: Phra Borom Maha Ratchawang, Phra Nakhon, Bangkok 10200</em></span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">Wat Paknam Phasi Charoen</span></h2>\n\n\n\n<figure class=\"wp-block-image size-full\"><img loading=\"lazy\" loading=\"lazy\" decoding=\"async\" width=\"1000\" height=\"597\" src=\"/images/uploads/2025/02/Wat-Paknam-Phasi-Charoen.jpg\" alt=\"\" class=\"wp-image-10151\" /></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Wat Paknam Phasi Charoen is a beautiful and peaceful temple in Bangkok and is perfect for watching the sunset. Located in the Phasi Charoen district, this temple isn’t as crowded as other temples but is still impressive. It is best known for its huge white stupa and its gigantic golden Buddha statue, which stands 69 meters tall and can be seen from far away.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">As the sun goes down, the golden Buddha shines beautifully against the evening sky, creating a breathtaking view. The temple is calm and quiet, making it a great place to escape the city noise and enjoy the moment. The sunlight reflecting off the white and gold temple buildings makes everything look even more magical</span>. This<span style=\"font-weight: 400;\"> </span>makes<span style=\"font-weight: 400;\"> it a perfect spot for taking pictures or just relaxing in a peaceful setting.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">For the best view of the sunset, head near the main stupa, where you can take in the temple’s beauty and see the surrounding area. Unlike many busy tourist attractions, Wat Paknam Phasi Charoen offers a calm and spiritual atmosphere. This makes it a special place to watch the sunset in Bangkok. Another great way to admire this Big Buddha is by joining one of our private boat tours.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\"><em>Adres: 300, Ratchamongkhon Prasat Alley, Pak Khlong Phasi Charoen, Phasi Charoen, Bangkok 10160</em></span></p>\n\n\n\n<h2 class=\"wp-block-heading\"><span style=\"font-weight: 400;\">Take a boat tour during sunset with Bangkok by the River Tours</span></h2>\n\n\n\n<figure class=\"wp-block-image size-large\"><img loading=\"lazy\" loading=\"lazy\" decoding=\"async\" width=\"1024\" height=\"800\" src=\"/images/uploads/2016/11/14-1024x800.jpg\" alt=\"sunset private boat tour \" class=\"wp-image-9999\"/></figure>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">A sunset boat tour in Thonburi is a great way to see Bangkok from the water. With Bangkok by the River Tours, you’ll sail through peaceful canals, far from the city’s traffic and noise. Along the way, you’ll get an up-close view of the massive Big Buddha at Wat Paknam Phasi Charoen and other impressive sights in the old part of Bangkok.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">The boat ride takes you through quiet canals lined with traditional wooden houses and small temples</span>. It will also<span style=\"font-weight: 400;\"> gives you a glimpse of local life that many tourists don’t get to see.</span></p>\n\n\n\n<p class=\"wp-block-paragraph\"><span style=\"font-weight: 400;\">Whether you want to take amazing photos or enjoy a peaceful boat ride, this sunset tour near the Big Buddha is an experience you won’t forget. If you’d like to <a href=\"/boat-tours\">take a private long tail boat tour at sunset</a>, you can check out our website to learn more about the different tours we offer.</span></p>"
  }
];

export const PRIVACY_POLICY_HTML = "<h4 class=\"wp-block-heading\">Bangkok by the River Tours (&#8220;we,&#8221; &#8220;our,&#8221; or &#8220;us&#8221;) is dedicated to safeguarding your privacy. This Privacy Policy outlines how we collect, use, and disclose your personal information.</h4>\n\n\n\n<p class=\"wp-block-paragraph\">This Privacy Policy applies to our website and associated subdomains (collectively, our &#8220;Service&#8221;), as well as our Bangkok by the River Tours application. By accessing or using our Service, you confirm that you have read, understood, and agree to the collection, storage, use, and disclosure of your personal information as described in this Privacy Policy and our Terms of Service. This Privacy Policy was created with Termify.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Definitions and Key Terms</h3>\n\n\n\n<p class=\"wp-block-paragraph\">To clarify terms used in this Privacy Policy, the following definitions apply:</p>\n\n\n\n<ul class=\"wp-block-list\">\n<li><strong>Cookie:</strong> A small amount of data generated by a website and saved by your web browser, used to identify your browser, provide analytics, and remember information about you, such as your language preference or login details.</li>\n\n\n\n<li><strong>Country:</strong> Refers to Thailand, where we are based.</li>\n\n\n\n<li><strong>Customer:</strong> The company, organization, or person that signs up to use the Bangkok by the River Tours Service to manage relationships with consumers or service users.</li>\n\n\n\n<li><strong>Device:</strong> Any internet-connected device such as a phone, tablet, computer, or any other device that can be used to visit Bangkok by the River Tours and use the services.</li>\n\n\n\n<li><strong>IP Address:</strong> A number assigned to each device connected to the Internet, typically assigned in geographic blocks, which can often identify the location from which a device is connecting to the Internet.</li>\n\n\n\n<li><strong>Personnel:</strong> Individuals employed by Bangkok by the River Tours or contracted to perform services on behalf of one of the parties.</li>\n\n\n\n<li><strong>Personal Data:</strong> Any information that, alone or in connection with other information, allows for the identification of a natural person.</li>\n\n\n\n<li><strong>Service:</strong> Refers to the service provided by Bangkok by the River Tours as described in the relevant terms (if available) and on this platform.</li>\n\n\n\n<li><strong>Third-Party Service:</strong> Refers to advertisers, contest sponsors, promotional and marketing partners, and others who provide our content or whose products or services we think may interest you.</li>\n\n\n\n<li><strong>Website:</strong> Bangkok by the River Tours&#8217;s site, accessible via the URL: bangkokbytheriver.com.</li>\n\n\n\n<li><strong>You:</strong> A person or entity that is registered with Bangkok by the River Tours to use the Services.</li>\n</ul>\n\n\n\n<h3 class=\"wp-block-heading\">What Information Do We Collect?</h3>\n\n\n\n<p class=\"wp-block-paragraph\">We collect information when you visit our website, register, place an order, subscribe to our newsletter, respond to a survey, or fill out a form. This may include:</p>\n\n\n\n<ul class=\"wp-block-list\">\n<li>Name / Username</li>\n\n\n\n<li>Phone Numbers</li>\n\n\n\n<li>Email Addresses</li>\n\n\n\n<li>Mailing Addresses</li>\n</ul>\n\n\n\n<h3 class=\"wp-block-heading\">How Do We Use the Information We Collect?</h3>\n\n\n\n<p class=\"wp-block-paragraph\">The information we collect from you may be used in the following ways:</p>\n\n\n\n<ul class=\"wp-block-list\">\n<li>To personalize your experience</li>\n\n\n\n<li>To improve our website based on feedback</li>\n\n\n\n<li>To enhance customer service</li>\n\n\n\n<li>To process transactions</li>\n\n\n\n<li>To administer contests, promotions, surveys, or other site features</li>\n\n\n\n<li>To send periodic emails</li>\n</ul>\n\n\n\n<h3 class=\"wp-block-heading\">When Does Bangkok by the River Tours Use End User Information from Third Parties?</h3>\n\n\n\n<p class=\"wp-block-paragraph\">Bangkok by the River Tours collects End User Data necessary to provide services to our customers. End users may voluntarily provide us with information available on social media websites. If provided, we may collect publicly available information from these platforms. You can control how much of your information is made public by adjusting your privacy settings on these websites.</p>\n\n\n\n<h3 class=\"wp-block-heading\">When Does Bangkok by the River Tours Use Customer Information from Third Parties?</h3>\n\n\n\n<p class=\"wp-block-paragraph\">We may receive information from third parties when you contact us, such as automated fraud detection services or publicly available information on social media websites. You can manage how much of your information is shared by adjusting your privacy settings on these platforms.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Do We Share the Information We Collect with Third Parties?</h3>\n\n\n\n<p class=\"wp-block-paragraph\">We may share personal and non-personal information with third parties such as advertisers, contest sponsors, and promotional partners, as well as with our affiliated companies and business partners. In the event of a merger, asset sale, or other business reorganization, we may transfer your personal and non-personal information to our successors-in-interest.</p>\n\n\n\n<p class=\"wp-block-paragraph\">We may also engage trusted third-party service providers to perform functions such as hosting and maintaining our servers and website, database storage, email management, marketing, credit card processing, customer service, and order fulfillment. These third parties may access your personal and non-personal information to perform these services.</p>\n\n\n\n<p class=\"wp-block-paragraph\">We may share log file data, including IP addresses, for analytics purposes with third parties such as web analytics partners, application developers, and ad networks. If your IP address is shared, it may be used to estimate your general location and other technographics, such as connection speed and device type. We may also disclose personal and non-personal information to government or law enforcement officials or private parties as we deem necessary to respond to claims, legal processes, protect our rights, or prevent illegal activities.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Where and When Is Information Collected from Customers and End Users?</h3>\n\n\n\n<p class=\"wp-block-paragraph\">Bangkok by the River Tours collects personal information you submit to us and may receive personal information from third parties as described above.</p>\n\n\n\n<h3 class=\"wp-block-heading\">How Do We Use Your Email Address?</h3>\n\n\n\n<p class=\"wp-block-paragraph\">By submitting your email address on our website, you agree to receive emails from us. You can opt-out of these emails at any time by clicking on the unsubscribe link in the email. We only send emails to people who have authorized us to contact them. By providing your email, you also agree to allow us to use your email for customer audience targeting on platforms like Facebook. If you only provide your email through the order processing page, it will be used solely to send you updates related to your order.</p>\n\n\n\n<h3 class=\"wp-block-heading\">How Long Do We Keep Your Information?</h3>\n\n\n\n<p class=\"wp-block-paragraph\">We retain your information as long as necessary to provide Bangkok by the River Tours services to you and fulfill the purposes described in this policy. When we no longer need your information, we will either delete it or anonymize it.</p>\n\n\n\n<h3 class=\"wp-block-heading\">How Do We Protect Your Information?</h3>\n\n\n\n<p class=\"wp-block-paragraph\">We implement security measures to protect your personal information, including SSL technology and encryption. However, we cannot guarantee the absolute security of your information, as no system is completely foolproof.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Could My Information Be Transferred to Other Countries?</h3>\n\n\n\n<p class=\"wp-block-paragraph\">Bangkok by the River Tours is based in Thailand, but information collected through our website or services may be transferred to and hosted in other countries. By using our services, you consent to the transfer and hosting of your information internationally.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Is the Information Collected Through the Bangkok by the River Tours Service Secure?</h3>\n\n\n\n<p class=\"wp-block-paragraph\">We take precautions to protect the security of your information, but we cannot guarantee its absolute security. If applicable law imposes a duty to protect your personal information, we will comply with that duty to the best of our ability.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Can I Update or Correct My Information?</h3>\n\n\n\n<p class=\"wp-block-paragraph\">You have the right to request updates or corrections to the information Bangkok by the River Tours collects about you, depending on your relationship with us. Customers can update or correct their information, change communication preferences, or delete their account by contacting us. However, we may retain copies of your information in our backup systems.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Personnel</h3>\n\n\n\n<p class=\"wp-block-paragraph\">If you are an employee or applicant of Bangkok by the River Tours, we collect information you voluntarily provide for Human Resources purposes, such as administering benefits and screening applicants. You may request updates or corrections to your information, but these changes will not affect information previously shared with third parties in accordance with this Privacy Policy.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Sale of Business</h3>\n\n\n\n<p class=\"wp-block-paragraph\">We reserve the right to transfer information to a third party in the event of a sale, merger, or other transfer of Bangkok by the River Tours&#8217;s assets or business. The third party will be required to adhere to the terms of this Privacy Policy.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Affiliates</h3>\n\n\n\n<p class=\"wp-block-paragraph\">We may share your information with our Corporate Affiliates, who will treat your information according to this Privacy Policy.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Governing Law</h3>\n\n\n\n<p class=\"wp-block-paragraph\">This Privacy Policy is governed by the laws of Thailand. By using Bangkok by the River Tours or contacting us directly, you agree to this Privacy Policy. Continued use of our services after changes to this policy indicates your acceptance of those changes.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Your Consent</h3>\n\n\n\n<p class=\"wp-block-paragraph\">By using our website, registering an account, or making a purchase, you consent to this Privacy Policy and agree to its terms.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Links to Other Websites</h3>\n\n\n\n<p class=\"wp-block-paragraph\">This Privacy Policy applies only to our Services. Our Services may contain links to other websites not operated by Bangkok by the River Tours. We are not responsible for the content or privacy practices of these websites.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Cookies</h3>\n\n\n\n<p class=\"wp-block-paragraph\">Bangkok by the River Tours uses cookies to identify areas of our website that you have visited and to enhance the performance and functionality of our website. Most browsers allow you to disable cookies, but doing so may affect the functionality of our website.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Blocking and Disabling Cookies and Similar Technologies</h3>\n\n\n\n<p class=\"wp-block-paragraph\">You may set your browser to block cookies, but this may prevent our website from functioning properly. Disabling cookies does not delete them; you must do this within your browser settings.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Kids&#8217; Privacy</h3>\n\n\n\n<p class=\"wp-block-paragraph\">We do not knowingly collect personal information from children under the age of 13. If we become aware that we have collected such information, we will take steps to remove it from our servers.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Changes to Our Privacy Policy</h3>\n\n\n\n<p class=\"wp-block-paragraph\">We may update this Privacy Policy to reflect changes in our Service or policies. We will notify you of significant changes, and your continued use of our Service after such changes will constitute your acceptance of the updated Privacy Policy.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Third-Party Services</h3>\n\n\n\n<p class=\"wp-block-paragraph\">We may provide links to third-party services, but Bangkok by the River Tours is not responsible for the content or privacy practices of these services.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Information about General Data Protection Regulation (GDPR)</h3>\n\n\n\n<p class=\"wp-block-paragraph\">We may collect and use information from you if you are located in the European Economic Area (EEA). This section explains how we collect, use, and protect your data under GDPR.</p>\n\n\n\n<ul class=\"wp-block-list\">\n<li><strong>What is GDPR?</strong> GDPR is an EU-wide law that regulates how companies protect EU residents&#8217; data. It is relevant to any company that operates globally.</li>\n\n\n\n<li><strong>What is Personal Data?</strong> Personal data includes any information that can identify an individual, such as financial information, political opinions, and IP addresses.</li>\n\n\n\n<li><strong>Data Protection Principles:</strong> Personal data must be processed fairly, used for a specific purpose, and held no longer than necessary.</li>\n</ul>\n\n\n\n<h3 class=\"wp-block-heading\">Individual Data Subject&#8217;s Rights &#8211; Data Access, Portability, and Deletion</h3>\n\n\n\n<p class=\"wp-block-paragraph\">Bangkok by the River Tours is committed to helping our customers comply with the data subject rights requirements of GDPR. As a Bangkok by the River Tours customer, you have the right to:</p>\n\n\n\n<ul class=\"wp-block-list\">\n<li><strong>Access Your Data:</strong> You can request a copy of the personal data we hold about you.</li>\n\n\n\n<li><strong>Data Portability:</strong> You can request that your personal data be transferred to another organization in a structured, commonly used, and machine-readable format.</li>\n\n\n\n<li><strong>Data Deletion:</strong> You can request that we delete your personal data from our systems. We will honor this request unless there is a legal obligation or legitimate interest that requires us to retain the data.</li>\n</ul>\n\n\n\n<p class=\"wp-block-paragraph\">We process and store all personal data in fully vetted, DPA-compliant vendors. We retain all conversations and personal data for up to six years unless you delete your account. If you request deletion, we will remove your data from our active databases within 60 days.</p>\n\n\n\n<h3 class=\"wp-block-heading\">California Residents</h3>\n\n\n\n<p class=\"wp-block-paragraph\">The California Consumer Privacy Act (CCPA) grants California residents specific rights regarding their personal information. If you are a California resident, you have the right to:</p>\n\n\n\n<ul class=\"wp-block-list\">\n<li><strong>Know and Access:</strong> Request information about the categories of personal information we collect, use, or share; the purposes for which it is collected; the categories of sources; and the specific pieces of personal information we have collected about you.</li>\n\n\n\n<li><strong>Equal Service:</strong> We will not discriminate against you if you exercise your privacy rights.</li>\n\n\n\n<li><strong>Delete:</strong> Request that we delete the personal information we have collected about you.</li>\n\n\n\n<li><strong>Opt-Out:</strong> Request that we do not sell your personal information.</li>\n</ul>\n\n\n\n<p class=\"wp-block-paragraph\">If you wish to exercise any of these rights, please contact us. We do not sell the personal information of our users.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Your Consent</h3>\n\n\n\n<p class=\"wp-block-paragraph\">By continuing to use our website, register an account, or make a purchase, you consent to this Privacy Policy and agree to its terms. You also agree to allow us to use your email address for customer audience targeting on platforms like Facebook, where we may display custom advertising to users who have opted in to receive communications from us.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Changes to Our Privacy Policy</h3>\n\n\n\n<p class=\"wp-block-paragraph\">We may update our Privacy Policy from time to time to reflect changes in our practices, legal requirements, or the services we provide. When we make changes to this policy, we will notify you by updating the &#8220;Last Updated&#8221; date at the top of this page. If the changes are significant, we will provide more prominent notice (including email notification of changes to our Privacy Policy for certain services). Your continued use of our services following the effective date of the updated Privacy Policy constitutes your acceptance of the revised policy.</p>\n\n\n\n<h3 class=\"wp-block-heading\">Contact Information</h3>\n\n\n\n<p class=\"wp-block-paragraph\">If you have any questions or concerns about this Privacy Policy, or if you would like to exercise your rights as described above, please contact us at hello@bangkokbytheriver.com</p>";

export const TERMS_OF_SERVICE_HTML = "<p class=\"wp-block-paragraph\"><strong>Terms of Service</strong></p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>General Terms</strong> When you access or place an order with Bangkok by the River Tours, you agree to comply with and be bound by the terms and conditions outlined below. These terms govern your use of our website and any form of communication between you and Bangkok by the River Tours, whether via email or other channels.</p>\n\n\n\n<p class=\"wp-block-paragraph\">Bangkok by the River Tours is not responsible for any direct, indirect, special, incidental, or consequential damages, including loss of data or profits, arising from the use or inability to use materials on our website. This applies even if Bangkok by the River Tours or an authorized representative has been informed of the possibility of such damages. Should your use of the website require repair, servicing, or correction of equipment or data, you will be responsible for any associated costs.</p>\n\n\n\n<p class=\"wp-block-paragraph\">Bangkok by the River Tours does not assume responsibility for any outcomes resulting from your use of our resources. We reserve the right to change prices and revise the resource usage policy at any time.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>License</strong> Bangkok by the River Tours grants you a limited, non-exclusive, non-transferable, and revocable license to download, install, and use the website according to the terms of this Agreement.</p>\n\n\n\n<p class=\"wp-block-paragraph\">These Terms &amp; Conditions represent a binding agreement between you and Bangkok by the River Tours (referred to as &#8220;Bangkok by the River Tours,&#8221; &#8220;we,&#8221; &#8220;us,&#8221; or &#8220;our&#8221;). By using our website and services, you agree to these terms. If you do not agree, please refrain from using the Bangkok by the River Tours service. The term &#8220;you&#8221; refers to both the individual user and the entity you represent. If you breach any of these terms, we reserve the right to terminate your account or restrict access without notice.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Definitions and Key Terms</strong> To ensure clarity, the following terms are defined as used in this Agreement:</p>\n\n\n\n<ul class=\"wp-block-list\">\n<li><strong>Cookie:</strong> A small file generated by a website and stored by your web browser to help identify your browser, provide analytics, and remember your preferences or login details.</li>\n\n\n\n<li><strong>Country:</strong> Refers to the country where Bangkok by the River Tours or its owners are based.</li>\n\n\n\n<li><strong>Device:</strong> Any internet-connected device such as a smartphone, tablet, or computer that can access Bangkok by the River Tours and its services.</li>\n\n\n\n<li><strong>Service:</strong> The service provided by Bangkok by the River Tours, as described on our website and in these terms.</li>\n\n\n\n<li><strong>Third-party service:</strong> Any advertisers, contest sponsors, or partners who may offer content, products, or services that we believe might interest you.</li>\n\n\n\n<li><strong>Website:</strong> The Bangkok by the River Tours website, accessible via bangkokbytherivertours.com.</li>\n\n\n\n<li><strong>You:</strong> Any person or entity registered with Bangkok by the River Tours to use our services.</li>\n</ul>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Restrictions</strong> You agree not to, and will not permit others to:</p>\n\n\n\n<ul class=\"wp-block-list\">\n<li>Sell, lease, license, distribute, or otherwise exploit the website or its platform commercially to any third party.</li>\n\n\n\n<li>Modify, disassemble, reverse engineer, or create derivative works from any part of the website.</li>\n\n\n\n<li>Remove or alter any proprietary notices, including copyright or trademark notices, associated with the website or its content.</li>\n</ul>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Return and Refund Policy</strong> We appreciate your business at Bangkok by the River Tours and want to ensure you have a positive experience. By placing an order with us, you agree to our terms, including our Privacy Policy.</p>\n\n\n\n<p class=\"wp-block-paragraph\">If for any reason you are not completely satisfied with a service, please reach out to us, and we will address your concerns.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Your Suggestions</strong> Any feedback, comments, or suggestions you provide regarding the Bangkok by the River Tours website are considered non-confidential and will remain the exclusive property of Bangkok by the River Tours. We may use, modify, or distribute these suggestions without credit or compensation to you.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Your Consent</strong> We’ve updated our Terms &amp; Conditions to ensure full transparency. By using our website, creating an account, or making a purchase, you consent to these terms.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Links to Other Websites</strong> These Terms &amp; Conditions apply solely to the Bangkok by the River Tours Services. Our Services may contain links to third-party websites, which are not governed by Bangkok by the River Tours. We are not responsible for the content or accuracy of these external sites. When you navigate away from our site, our terms no longer apply; instead, you are subject to the terms and policies of the third-party site.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Cookies</strong> Bangkok by the River Tours uses Cookies to improve your experience on our website. These small data files help us remember your preferences and enhance website performance. Disabling Cookies may affect your ability to use certain features of our site.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Changes to Our Terms &amp; Conditions</strong> Bangkok by the River Tours reserves the right to modify, suspend, or discontinue any part of our website or services at our discretion, with or without notice, and without liability to you. Changes to our Terms &amp; Conditions will be posted on this page, and the date of modification will be updated.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Modifications to Our Website</strong> Bangkok by the River Tours may update, modify, or discontinue our website or any related services without prior notice.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Updates to Our Website</strong> From time to time, Bangkok by the River Tours may provide updates or enhancements to the website, which could include patches, bug fixes, or other changes. These updates may alter or remove certain features.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Third-Party Services</strong> Bangkok by the River Tours may include third-party content or links to other websites. We are not responsible for third-party services, and your use of them is at your own risk.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Term and Termination</strong> This Agreement remains effective until terminated by either you or Bangkok by the River Tours. We may suspend or terminate your access to our services at any time, for any reason, with or without notice.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Copyright Infringement Notice</strong> If you believe that any content on our website infringes on your copyright, please contact us with the necessary information.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Indemnification</strong> You agree to indemnify and hold Bangkok by the River Tours harmless from any claims arising out of your use of the website or your breach of this Agreement.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>No Warranties</strong> The Bangkok by the River Tours website is provided &#8220;as is&#8221; and &#8220;as available,&#8221; with no warranties of any kind. We disclaim all warranties, including those of merchantability, fitness for a particular purpose, and non-infringement.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Limitation of Liability</strong> Bangkok by the River Tours&#8217; liability for any damages is limited to the amount you paid for the use of our services. We are not liable for any special, indirect, or consequential damages resulting from your use of our website.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Severability</strong> If any part of this Agreement is found to be unenforceable, the remaining provisions will remain in full effect.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Waiver</strong> Failure to enforce any provision of this Agreement does not constitute a waiver of that provision or any other rights.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Amendments to this Agreement</strong> Bangkok by the River Tours may update or change this Agreement at any time. Continued use of our website after any changes signifies your acceptance of the updated terms.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Entire Agreement</strong> This Agreement represents the complete understanding between you and Bangkok by the River Tours regarding your use of the website, superseding all prior agreements.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Updates to Our Terms</strong> We may revise these Terms as needed. By continuing to use our Services after any changes, you agree to the updated Terms.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Intellectual Property</strong> All content on the website, including text, images, and software, is owned by Bangkok by the River Tours or its licensors and is protected by intellectual property laws. Unauthorized use of this content is prohibited.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Agreement to Arbitrate</strong> Any disputes arising from this Agreement will be resolved through binding arbitration, except for issues related to intellectual property rights.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Submissions and Privacy</strong> Any submissions you make to Bangkok by the River Tours will be treated as non-confidential and will become the property of Bangkok by the River Tours.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Promotions</strong> Bangkok by the River Tours may offer promotions from time to time. Participation is subject to specific rules, which you must agree to before participating.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Typographical Errors</strong> In case of a pricing error or incorrect product information, Bangkok by the River Tours reserves the right to cancel orders placed under those conditions.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Miscellaneous</strong> If any part of these Terms &amp; Conditions is deemed unenforceable, the remaining terms will remain effective. These Terms represent the entire agreement between you and Bangkok by the River Tours. Any waiver of a term must be in writing and signed by an authorized representative of Bangkok by the River Tours.</p>\n\n\n\n<p class=\"wp-block-paragraph\"><strong>Disclaimer</strong> Bangkok by the River Tours does not guarantee the accuracy or completeness of the content on our website. We are not liable for any errors or omissions, and the website is provided &#8220;as is&#8221; without any warranties.</p>";
