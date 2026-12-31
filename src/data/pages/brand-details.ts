/**
 * Brand page content for the brands that had no hand-written detail yet — taken from the original
 * https://ritzautocare.ae/brands/<slug>/ pages (heading, intro, models and FAQs as written there).
 * The car image on each page is the original site's image, saved as public/images/pages/brands/<slug>/hero.webp.
 */
import type { BrandDetail } from "./brands";

export const BRAND_DETAILS: Record<string, BrandDetail> = {
  "aston-martin": {
    "fullName": "Aston Martin",
    "heading": "Premium Aston Martin Service Specialists in Dubai",
    "intro": "Your Aston Martin represents the perfect balance of luxury, performance, and craftsmanship. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Aston Martin model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Aston Martin continues to deliver the refined driving experience it was built for.",
    "heroImage": "/images/pages/brands/aston-martin/hero.webp",
    "models": [
      "1",
      "2",
      "3",
      "4"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Aston Martin?",
        "a": "Ritz Auto Care combines Aston Martin-certified expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Aston Martin maintenance and repair with precision, performance, and competitive value."
      },
      {
        "q": "Do You Provide a Warranty on Aston Martin Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Aston Martin repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Aston Martin Service Take?",
        "a": "A routine Aston Martin service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Aston Martin receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Aston Martin Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Aston Martin’s specific maintenance or repair requirements."
      },
      {
        "q": "What Aston Martin Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Aston Martin services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Aston Martin service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for 1, 2, 3, 4 and more."
  },
  "bentley": {
    "fullName": "Bentley",
    "heading": "Premium Bentley Service Specialists in Dubai",
    "intro": "Your Bentley represents the perfect balance of luxury, performance, and British craftsmanship. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Bentley model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Bentley continues to deliver the refined driving experience it was built for.",
    "heroImage": "/images/pages/brands/bentley/hero.webp",
    "models": [
      "Bentley Bentayga",
      "Bentley Continental GT",
      "Bentley Flying Spur",
      "Bentley Mulsanne"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Bentley?",
        "a": "Ritz Auto Care combines Bentley-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Bentley maintenance and repair with precision, performance, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Bentley Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Bentley repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Bentley Service Take?",
        "a": "A routine Bentley service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Bentley receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Bentley Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Bentley’s specific maintenance or repair requirements."
      },
      {
        "q": "What Bentley Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Bentley services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Bentley service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Bentley Bentayga, Bentley Continental GT, Bentley Flying Spur, Bentley Mulsanne and more."
  },
  "cadillac": {
    "fullName": "Cadillac",
    "heading": "Premium Cadillac Service Specialists in Dubai",
    "intro": "Your Cadillac represents the perfect balance of luxury, performance, and craftsmanship. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Cadillac model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Cadillac continues to deliver the refined driving experience it was built for.",
    "heroImage": "/images/pages/brands/cadillac/hero.webp",
    "models": [
      "Cadillac Escalade",
      "Cadillac CT6",
      "Cadillac CT5",
      "Cadillac XT6",
      "Cadillac XT5",
      "Cadillac XT4"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Cadillac?",
        "a": "Ritz Auto Care combines Cadillac-certified expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Cadillac maintenance and repair with precision, performance, and competitive value."
      },
      {
        "q": "Do You Provide a Warranty on Cadillac Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Cadillac repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Cadillac Service Take?",
        "a": "A routine Cadillac service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Cadillac receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Cadillac Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Cadillac’s specific maintenance or repair requirements."
      },
      {
        "q": "What Cadillac Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Cadillac services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Cadillac service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Cadillac Escalade, Cadillac CT6, Cadillac CT5, Cadillac XT6 and more."
  },
  "changan": {
    "fullName": "Changan",
    "heading": "Premium Changan Service Specialists in Dubai",
    "intro": "Your Changan represents the perfect balance of innovation, reliability, and modern engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Changan model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, engine diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Changan continues to deliver a smooth, safe, and dependable driving experience.",
    "heroImage": "/images/pages/brands/changan/hero.webp",
    "models": [
      "Changan CS35 Plus",
      "Changan CS55 Plus",
      "Changan CS75 Plus",
      "Changan Alsvin",
      "Changan Hunter"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Changan?",
        "a": "Ritz Auto Care combines Aston Martin-certified expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Aston Martin maintenance and repair with precision, performance, and competitive value."
      },
      {
        "q": "Do You Provide a Warranty on Changan Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Changan repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Changan Service Take?",
        "a": "A routine Changan service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Changan receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Changan Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Changan’s specific maintenance or repair requirements."
      },
      {
        "q": "What Changan Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Changan services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Changan service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Changan CS35 Plus, Changan CS55 Plus, Changan CS75 Plus, Changan Alsvin and more."
  },
  "chevrolet": {
    "fullName": "Chevrolet",
    "heading": "Premium Chevrolet Service Specialists in Dubai",
    "intro": "Your Chevrolet represents the perfect balance of performance, reliability, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Chevrolet model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Chevrolet continues to deliver the dependable driving experience it was built for.",
    "heroImage": "/images/pages/brands/chevrolet/hero.webp",
    "models": [
      "Chevrolet Tahoe",
      "Chevrolet Suburban",
      "Chevrolet Silverado",
      "Chevrolet Equinox",
      "Chevrolet Traverse",
      "Chevrolet Blazer",
      "Chevrolet Colorado",
      "Chevrolet Malibu"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Chevrolet?",
        "a": "Ritz Auto Care combines Chevrolet-certified expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Chevrolet maintenance and repair with precision, performance, and competitive value."
      },
      {
        "q": "Do You Provide a Warranty on Chevrolet Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Chevrolet repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Chevrolet Service Take?",
        "a": "A routine Chevrolet service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Chevrolet receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Chevrolet Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Chevrolet’s specific maintenance or repair requirements."
      },
      {
        "q": "What Chevrolet Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Chevrolet services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Chevrolet service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Chevrolet Tahoe, Chevrolet Suburban, Chevrolet Silverado, Chevrolet Equinox and more."
  },
  "chrysler": {
    "fullName": "Chrysler",
    "heading": "Premium Chrysler Service Specialists in Dubai",
    "intro": "Your Chrysler represents the perfect balance of comfort, performance, and modern engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Chrysler model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, engine diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Chrysler continues to deliver a smooth and reliable driving experience it was built for.",
    "heroImage": "/images/pages/brands/chrysler/hero.webp",
    "models": [
      "Chrysler 300",
      "Chrysler Pacifica",
      "Chrysler Voyager"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Chrysler?",
        "a": "Ritz Auto Care combines Chrysler-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Chrysler maintenance and repair with precision, reliability, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Chrysler Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Chrysler repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Chrysler Service Take?",
        "a": "A routine Chrysler service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Chrysler receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Chrysler Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Chrysler’s specific maintenance or repair requirements."
      },
      {
        "q": "What Chrysler Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Chrysler services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Chrysler service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Chrysler 300, Chrysler Pacifica, Chrysler Voyager and more."
  },
  "dodge": {
    "fullName": "Dodge",
    "heading": "Premium Dodge Service Specialists in Dubai",
    "intro": "Your Dodge is built for powerful performance, bold styling, and dependable engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Dodge model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Dodge continues to deliver the performance and driving experience it was built for.",
    "heroImage": "/images/pages/brands/dodge/hero.webp",
    "models": [
      "Dodge Charger",
      "Dodge Challenger",
      "Dodge Durango",
      "Dodge Journey",
      "Dodge Grand Caravan"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Dodge?",
        "a": "Ritz Auto Care combines Dodge-certified expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Dodge maintenance and repair with precision, performance, and competitive value."
      },
      {
        "q": "Do You Provide a Warranty on Dodge Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Dodge repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Dodge Service Take?",
        "a": "A routine Dodge service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Dodge receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Dodge Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Dodge’s specific maintenance or repair requirements."
      },
      {
        "q": "What Dodge Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Dodge services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Dodge service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Dodge Charger, Dodge Challenger, Dodge Durango, Dodge Journey and more."
  },
  "ferrari": {
    "fullName": "Ferrari",
    "heading": "Premium Ferrari Service Specialists in Dubai",
    "intro": "Your Ferrari represents the perfect balance of luxury, performance, and Italian craftsmanship. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Ferrari model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Ferrari continues to deliver the exhilarating driving experience it was built for.",
    "heroImage": "/images/pages/brands/ferrari/hero.webp",
    "models": [
      "Ferrari Roma",
      "Ferrari Portofino",
      "Ferrari SF90",
      "Ferrari F8",
      "Ferrari 812"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Ferrari?",
        "a": "Ritz Auto Care combines Ferrari-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Ferrari maintenance and repair with precision, performance, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Ferrari Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Ferrari repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Ferrari Service Take?",
        "a": "A routine Ferrari service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Ferrari receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Ferrari Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Ferrari’s specific maintenance or repair requirements."
      },
      {
        "q": "What Ferrari Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Ferrari services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Ferrari service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Ferrari Roma, Ferrari Portofino, Ferrari SF90, Ferrari F8 and more."
  },
  "fiat": {
    "fullName": "Fiat",
    "heading": "Premium Fiat Service Specialists in Dubai",
    "intro": "Your Fiat represents the perfect balance of practicality, reliability, and Italian engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Fiat model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, engine diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Fiat continues to deliver a smooth, efficient, and enjoyable driving experience.",
    "heroImage": "/images/pages/brands/fiat/hero.webp",
    "models": [
      "Fiat 500",
      "Fiat Panda",
      "Fiat Tipo",
      "Fiat Ducato",
      "Fiat Doblo"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Fiat?",
        "a": "Ritz Auto Care combines Fiat-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Fiat maintenance and repair with precision, reliability, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Fiat Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Fiat repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Fiat Service Take?",
        "a": "A routine Fiat service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Fiat receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Fiat Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Fiat’s specific maintenance or repair requirements."
      },
      {
        "q": "What Fiat Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Fiat services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Fiat service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Fiat 500, Fiat Panda, Fiat Tipo, Fiat Ducato and more."
  },
  "ford": {
    "fullName": "Ford",
    "heading": "Premium Ford Service Specialists in Dubai",
    "intro": "Your Ford represents the perfect balance of durability, performance, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Ford model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, engine diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Ford continues to deliver a reliable and confident driving experience.",
    "heroImage": "/images/pages/brands/ford/hero.webp",
    "models": [
      "Ford F-150",
      "Ford Explorer",
      "Ford Expedition",
      "Ford Edge",
      "Ford Escape",
      "Ford Mustang",
      "Ford Bronco",
      "Ford Ranger",
      "Ford Transit"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Ford?",
        "a": "Ritz Auto Care combines Ford-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Ford maintenance and repair with precision, reliability, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Ford Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Ford repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Ford Service Take?",
        "a": "A routine Ford service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Ford receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Ford Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Ford’s specific maintenance or repair requirements."
      },
      {
        "q": "What Ford Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Ford services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Ford service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Ford F-150, Ford Explorer, Ford Expedition, Ford Edge and more."
  },
  "genesis": {
    "fullName": "Genesis",
    "heading": "Premium Genesis Service Specialists in Dubai",
    "intro": "Your Genesis represents the perfect balance of luxury, innovation, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Genesis model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Genesis continues to deliver the refined driving experience it was built for.",
    "heroImage": "/images/pages/brands/genesis/hero.webp",
    "models": [
      "Genesis GV80",
      "Genesis GV70",
      "Genesis G80",
      "Genesis G70",
      "Genesis GV60"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Genesis?",
        "a": "Ritz Auto Care combines Genesis-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Genesis maintenance and repair with precision, luxury, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Genesis Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Genesis repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Genesis Service Take?",
        "a": "A routine Genesis service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Genesis receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Genesis Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Genesis’s specific maintenance or repair requirements."
      },
      {
        "q": "What Genesis Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Genesis services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Genesis service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Genesis GV80, Genesis GV70, Genesis G80, Genesis G70 and more."
  },
  "gmc": {
    "fullName": "GMC",
    "heading": "Premium GMC Service Specialists in Dubai",
    "intro": "Your GMC represents the perfect balance of strength, performance, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every GMC model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, engine diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your GMC continues to deliver a powerful, reliable, and confident driving experience.",
    "heroImage": "/images/pages/brands/gmc/hero.webp",
    "models": [
      "GMC Sierra",
      "GMC Yukon",
      "GMC Acadia",
      "GMC Terrain",
      "GMC Canyon"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your GMC?",
        "a": "Ritz Auto Care combines GMC-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality GMC maintenance and repair with precision, performance, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on GMC Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our GMC repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine GMC Service Take?",
        "a": "A routine GMC service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your GMC receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My GMC Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your GMC’s specific maintenance or repair requirements."
      },
      {
        "q": "What GMC Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of GMC services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "GMC service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for GMC Sierra, GMC Yukon, GMC Acadia, GMC Terrain and more."
  },
  "honda": {
    "fullName": "Honda",
    "heading": "Premium Honda Service Specialists in Dubai",
    "intro": "Your Honda represents the perfect balance of reliability, innovation, and engineering excellence. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Honda model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, engine diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Honda continues to deliver a smooth, efficient, and dependable driving experience.",
    "heroImage": "/images/pages/brands/honda/hero.webp",
    "models": [
      "Honda Accord",
      "Honda Civic",
      "Honda CR-V",
      "Honda Pilot",
      "Honda HR-V",
      "Honda Odyssey",
      "Honda Passport",
      "Honda Jazz",
      "Honda City"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Honda?",
        "a": "Ritz Auto Care combines Honda-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Honda maintenance and repair with precision, reliability, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Honda Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Honda repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Honda Service Take?",
        "a": "A routine Honda service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Honda receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Honda Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Honda’s specific maintenance or repair requirements."
      },
      {
        "q": "What Honda Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Honda services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Honda service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Honda Accord, Honda Civic, Honda CR-V, Honda Pilot and more."
  },
  "hummer": {
    "fullName": "Hummer",
    "heading": "Premium Hummer Service Specialists in Dubai",
    "intro": "Your Hummer represents the perfect balance of rugged performance, durability, and engineering excellence. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Hummer model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Hummer continues to deliver the powerful driving experience it was built for.",
    "heroImage": "/images/pages/brands/hummer/hero.webp",
    "models": [
      "1",
      "2",
      "3",
      "4"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Hummer?",
        "a": "Ritz Auto Care combines Hummer-certified expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Hummer maintenance and repair with precision, performance, and competitive value."
      },
      {
        "q": "Do You Provide a Warranty on Hummer Repairs?",
        "a": "es. At Ritz Auto Care, we stand behind the quality of our Hummer repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Hummer Service Take?",
        "a": "A routine Hummer service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Hummer receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Hummer Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Hummer’s specific maintenance or repair requirements."
      },
      {
        "q": "What Hummer Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Hummer services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Hummer service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for 1, 2, 3, 4 and more."
  },
  "hyundai": {
    "fullName": "Hyundai",
    "heading": "Premium Hyundai Service Specialists in Dubai",
    "intro": "Your Hyundai represents the perfect balance of reliability, performance, and modern engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Hyundai model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Hyundai continues to deliver the smooth and dependable driving experience it was built for.",
    "heroImage": "/images/pages/brands/hyundai/hero.webp",
    "models": [
      "Hyundai Tucson",
      "Hyundai Santa Fe",
      "Hyundai Elantra",
      "Hyundai Sonata",
      "Hyundai Creta",
      "Hyundai Palisade",
      "Hyundai Kona",
      "Hyundai i10",
      "Hyundai i20"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Hyundai?",
        "a": "Ritz Auto Care combines Hyundai-certified expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Hyundai maintenance and repair with precision, performance, and competitive value."
      },
      {
        "q": "Do You Provide a Warranty on Hyundai Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Hyundai repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Hyundai Service Take?",
        "a": "A routine Hyundai service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Hyundai receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Hyundai Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Hyundai’s specific maintenance or repair requirements."
      },
      {
        "q": "What Hyundai Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Hyundai services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Hyundai service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Hyundai Tucson, Hyundai Santa Fe, Hyundai Elantra, Hyundai Sonata and more."
  },
  "infiniti": {
    "fullName": "Infiniti",
    "heading": "Premium Infiniti Service Specialists in Dubai",
    "intro": "Your Infiniti represents the perfect balance of luxury, performance, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Infiniti model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Infiniti continues to deliver the refined driving experience it was built for.",
    "heroImage": "/images/pages/brands/infiniti/hero.webp",
    "models": [
      "Infiniti QX80",
      "Infiniti QX60",
      "Infiniti QX50",
      "Infiniti Q50",
      "Infiniti Q70",
      "Infiniti FX35"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Infiniti?",
        "a": "Ritz Auto Care combines Infiniti-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Infiniti maintenance and repair with precision, luxury, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Infiniti Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Infiniti repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Infiniti Service Take?",
        "a": "A routine Infiniti service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Infiniti receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Infiniti Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Infiniti’s specific maintenance or repair requirements."
      },
      {
        "q": "What Infiniti Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Infiniti services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Infiniti service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Infiniti QX80, Infiniti QX60, Infiniti QX50, Infiniti Q50 and more."
  },
  "jaguar": {
    "fullName": "Jaguar",
    "heading": "Premium Jaguar Service Specialists in Dubai",
    "intro": "Your Jaguar represents the perfect balance of luxury, performance, and British craftsmanship. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Jaguar model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Jaguar continues to deliver the refined driving experience it was built for.",
    "heroImage": "/images/pages/brands/jaguar/hero.webp",
    "models": [
      "Jaguar F-PACE",
      "Jaguar E-PACE",
      "Jaguar XF",
      "Jaguar XE",
      "Jaguar XJ",
      "Jaguar F-TYPE"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Jaguar?",
        "a": "Ritz Auto Care combines Jaguar-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Jaguar maintenance and repair with precision, performance, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Jaguar Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Jaguar repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Jaguar Service Take?",
        "a": "A routine Jaguar service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Jaguar receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Jaguar Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Jaguar’s specific maintenance or repair requirements."
      },
      {
        "q": "What Jaguar Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Jaguar services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Jaguar service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Jaguar F-PACE, Jaguar E-PACE, Jaguar XF, Jaguar XE and more."
  },
  "jeep": {
    "fullName": "Jeep",
    "heading": "Premium JEEP Service Specialists in Dubai",
    "intro": "Your Jeep represents the perfect balance of rugged performance, versatility, and craftsmanship. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Jeep model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Jeep continues to deliver the capable driving experience it was built for.",
    "heroImage": "/images/pages/brands/jeep/hero.webp",
    "models": [
      "Jeep Grand Cherokee",
      "Jeep Wrangler",
      "Jeep Compass",
      "Jeep Cherokee",
      "Jeep Renegade",
      "Jeep Gladiator"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your JEEP?",
        "a": "Ritz Auto Care combines JEEP-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality JEEP maintenance and repair with precision, performance, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on JEEP Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our JEEP repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine JEEP Service Take?",
        "a": "A routine JEEP service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your JEEP receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My JEEP Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your JEEP’s specific maintenance or repair requirements."
      },
      {
        "q": "What JEEP Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of JEEP services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Jeep service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Jeep Grand Cherokee, Jeep Wrangler, Jeep Compass, Jeep Cherokee and more."
  },
  "kia": {
    "fullName": "Kia",
    "heading": "Premium Kia Service Specialists in Dubai",
    "intro": "Your Kia represents the perfect balance of reliability, performance, and modern engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Kia model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Kia continues to deliver the smooth and dependable driving experience it was built for.",
    "heroImage": "/images/pages/brands/kia/hero.webp",
    "models": [
      "Kia Sportage",
      "Kia Sorento",
      "Kia Carnival",
      "Kia Cerato",
      "Kia Stinger",
      "Kia Telluride",
      "Kia Picanto",
      "Kia Rio",
      "Kia K5"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Kia?",
        "a": "Ritz Auto Care combines Kia-certified expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Kia maintenance and repair with precision, performance, and competitive value."
      },
      {
        "q": "Do You Provide a Warranty on Kia Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Kia repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Kia Service Take?",
        "a": "A routine Kia service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Kia receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Kia Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Kia’s specific maintenance or repair requirements."
      },
      {
        "q": "What Kia Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Kia services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Kia service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Kia Sportage, Kia Sorento, Kia Carnival, Kia Cerato and more."
  },
  "lamborghini": {
    "fullName": "Lamborghini",
    "heading": "Premium Lamborghini Service Specialists in Dubai",
    "intro": "Your Lamborghini represents the perfect balance of luxury, performance, and Italian craftsmanship. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Lamborghini model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Lamborghini continues to deliver the thrilling driving experience it was built for.",
    "heroImage": "/images/pages/brands/lamborghini/hero.webp",
    "models": [
      "Lamborghini Urus",
      "Lamborghini Huracan",
      "Lamborghini Aventador"
    ],
    "gallery": [],
    "faqs": [],
    "metaDescription": "Lamborghini service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Lamborghini Urus, Lamborghini Huracan, Lamborghini Aventador and more."
  },
  "land-rover": {
    "fullName": "Land Rover",
    "heading": "Premium Land Rover Service Specialists in Dubai",
    "intro": "Your Land Rover represents the perfect balance of luxury, capability, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Land Rover model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Land Rover continues to deliver the exceptional driving experience it was built for.",
    "heroImage": "/images/pages/brands/land-rover/hero.webp",
    "models": [
      "Land Rover Defender",
      "Land Rover Discovery",
      "Land Rover Range Rover",
      "Land Rover Range Rover Sport",
      "Land Rover Range Rover Evoque",
      "Land Rover Freelander"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Land Rover?",
        "a": "Ritz Auto Care combines Land Rover-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Land Rover maintenance and repair with precision, capability, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Land Rover Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Land Rover repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Land Rover Service Take?",
        "a": "A routine Land Rover service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Land Rover receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Land Rover Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Land Rover’s specific maintenance or repair requirements."
      },
      {
        "q": "What Land Rover Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Land Rover services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Land Rover service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Land Rover Defender, Land Rover Discovery, Land Rover Range Rover, Land Rover Range Rover Sport and more."
  },
  "lexus": {
    "fullName": "Lexus",
    "heading": "Premium Lexus Service Specialists in Dubai",
    "intro": "Your Lexus represents the perfect balance of luxury, performance, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Lexus model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Lexus continues to deliver the refined and comfortable driving experience it was built for.",
    "heroImage": "/images/pages/brands/lexus/hero.webp",
    "models": [
      "Lexus LX 570",
      "Lexus GX 460",
      "Lexus RX 350",
      "Lexus ES 350",
      "Lexus IS 300",
      "Lexus NX 300",
      "Lexus LS 500",
      "Lexus UX 200",
      "Lexus LC 500"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Lexus?",
        "a": "Ritz Auto Care combines Lexus-certified expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Lexus maintenance and repair with precision, performance, and competitive value."
      },
      {
        "q": "Do You Provide a Warranty on Lexus Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Lexus repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Lexus Service Take?",
        "a": "A routine Lexus service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Lexus receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Lexus Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Lexus’s specific maintenance or repair requirements."
      },
      {
        "q": "What Lexus Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Lexus services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Lexus service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Lexus LX 570, Lexus GX 460, Lexus RX 350, Lexus ES 350 and more."
  },
  "lincoln": {
    "fullName": "Lincoln",
    "heading": "Premium Lincoln Service Specialists in Dubai",
    "intro": "Your Lincoln represents the perfect balance of luxury, comfort, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Lincoln model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Lincoln continues to deliver the premium driving experience it was built for.",
    "heroImage": "/images/pages/brands/lincoln/hero.webp",
    "models": [
      "Lincoln Navigator",
      "Lincoln Aviator",
      "Lincoln Corsair",
      "Lincoln Nautilus",
      "Lincoln Continental"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Lincoln?",
        "a": "Ritz Auto Care combines Lincoln-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Lincoln maintenance and repair with precision, comfort, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Lincoln Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Lincoln repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Lincoln Service Take?",
        "a": "A routine Lincoln service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Lincoln receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Lincoln Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Lincoln’s specific maintenance or repair requirements."
      },
      {
        "q": "What Lincoln Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Lincoln services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Lincoln service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Lincoln Navigator, Lincoln Aviator, Lincoln Corsair, Lincoln Nautilus and more."
  },
  "lotus": {
    "fullName": "Lotus",
    "heading": "Premium Lotus Service Specialists in Dubai",
    "intro": "Your Lotus represents the perfect balance of lightweight performance, precision engineering, and driving excellence. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Lotus model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Lotus continues to deliver the thrilling driving experience it was built for.",
    "heroImage": "/images/pages/brands/lotus/hero.webp",
    "models": [
      "1",
      "2",
      "3",
      "4"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Lotus?",
        "a": "Ritz Auto Care combines Lotus-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Lotus maintenance and repair with precision, performance, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Lotus Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Lotus repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Lotus Service Take?",
        "a": "A routine Lotus service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Lotus receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Lotus Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Lotus’s specific maintenance or repair requirements."
      },
      {
        "q": "What Lotus Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Lotus services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Lotus service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for 1, 2, 3, 4 and more."
  },
  "maserati": {
    "fullName": "Maserati",
    "heading": "Premium Maserati Service Specialists in Dubai",
    "intro": "Your Maserati represents the perfect balance of luxury, performance, and Italian craftsmanship. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Maserati model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Maserati continues to deliver the exhilarating driving experience it was built for.",
    "heroImage": "/images/pages/brands/maserati/hero.webp",
    "models": [
      "Maserati Ghibli",
      "Maserati Levante",
      "Maserati Quattroporte",
      "Maserati GranTurismo"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Maserati?",
        "a": "Ritz Auto Care combines Maserati-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Maserati maintenance and repair with precision, performance, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Maserati Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Maserati repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Maserati Service Take?",
        "a": "A routine Maserati service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Maserati receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Maserati Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Maserati’s specific maintenance or repair requirements."
      },
      {
        "q": "What Maserati Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Maserati services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Maserati service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Maserati Ghibli, Maserati Levante, Maserati Quattroporte, Maserati GranTurismo and more."
  },
  "maybach": {
    "fullName": "Maybach",
    "heading": "Premium Maybach Service Specialists in Dubai",
    "intro": "Your Maybach represents the ultimate expression of luxury, prestige, and engineering excellence. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Maybach model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Maybach continues to deliver the exceptional comfort, refinement, and driving experience it was built for.",
    "heroImage": "/images/pages/brands/maybach/hero.webp",
    "models": [
      "1",
      "2",
      "3",
      "4"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Maybach?",
        "a": "Ritz Auto Care combines Maybach-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Maybach maintenance and repair with precision, luxury, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Maybach Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Maybach repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Maybach Service Take?",
        "a": "A routine Maybach service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Maybach receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Maybach Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Maybach’s specific maintenance or repair requirements."
      },
      {
        "q": "What Maybach Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Maybach services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Maybach service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for 1, 2, 3, 4 and more."
  },
  "mazda": {
    "fullName": "Mazda",
    "heading": "Premium Mazda Service Specialists in Dubai",
    "intro": "Your Mazda represents the perfect balance of performance, efficiency, and innovative engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Mazda model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Mazda continues to deliver the responsive and enjoyable driving experience it was built for.",
    "heroImage": "/images/pages/brands/mazda/hero.webp",
    "models": [
      "Mazda CX-5",
      "Mazda CX-9",
      "Mazda CX-3",
      "Mazda Mazda3",
      "Mazda Mazda6",
      "Mazda MX-5"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Mazda?",
        "a": "Ritz Auto Care combines Mazda-certified expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Mazda maintenance and repair with precision, performance, and competitive value."
      },
      {
        "q": "Do You Provide a Warranty on Mazda Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Mazda repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Mazda Service Take?",
        "a": "A routine Mazda service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Mazda receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Mazda Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Mazda’s specific maintenance or repair requirements."
      },
      {
        "q": "What Mazda Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Mazda services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Mazda service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Mazda CX-5, Mazda CX-9, Mazda CX-3, Mazda Mazda3 and more."
  },
  "mclaren": {
    "fullName": "McLaren",
    "heading": "Premium McLaren Service Specialists in Dubai",
    "intro": "Your McLaren represents the perfect balance of innovation, performance, and craftsmanship. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every McLaren model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your McLaren continues to deliver the exhilarating driving experience it was built for.",
    "heroImage": "/images/pages/brands/mclaren/hero.webp",
    "models": [
      "1",
      "2",
      "3",
      "4"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your McLaren?",
        "a": "Ritz Auto Care combines McLaren-certified expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality McLaren maintenance and repair with precision, performance, and competitive value."
      },
      {
        "q": "Do You Provide a Warranty on McLaren Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our McLaren repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine McLaren Service Take?",
        "a": "A routine McLaren service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your McLaren receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My McLaren Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your McLaren’s specific maintenance or repair requirements."
      },
      {
        "q": "What McLaren Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of McLaren services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "McLaren service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for 1, 2, 3, 4 and more."
  },
  "mercury": {
    "fullName": "Mercury",
    "heading": "Premium Mercury Service Specialists in Dubai",
    "intro": "Your Mercury represents a blend of comfort, performance, and dependable engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Mercury model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, engine diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Mercury continues to deliver the smooth, reliable driving experience it was built for.",
    "heroImage": "/images/pages/brands/mercury/hero.webp",
    "models": [
      "1",
      "2",
      "3",
      "4"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Mercury?",
        "a": "Ritz Auto Care combines Mercury-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Mercury maintenance and repair with precision, reliability, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Mercury Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Mercury repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Mercury Service Take?",
        "a": "A routine Mercury service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Mercury receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Mercury Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Mercury’s specific maintenance or repair requirements."
      },
      {
        "q": "What Mercury Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Mercury services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Mercury service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for 1, 2, 3, 4 and more."
  },
  "mg": {
    "fullName": "MG",
    "heading": "Premium MG Service Specialists in Dubai",
    "intro": "Your MG represents the perfect combination of style, performance, and reliability. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the engineering of every MG model. Equipped with advanced diagnostic technology and supported by experienced technicians, every service is carried out with precision and attention to detail. Whether it’s routine maintenance, engine diagnostics, brake servicing, suspension repairs, or complex mechanical work, we ensure your MG continues to deliver a smooth, safe, and enjoyable driving experience.",
    "heroImage": "/images/pages/brands/mg/hero.webp",
    "models": [
      "MG MG5",
      "MG MG6",
      "MG MG ZS",
      "MG MG RX5",
      "MG MG HS",
      "MG MG Gloster",
      "MG MG One"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your MG?",
        "a": "Ritz Auto Care combines MG-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality MG maintenance and repair with precision, reliability, and outstanding value."
      },
      {
        "q": "Do You Provide a Warranty on MG Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our MG repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine MG Service Take?",
        "a": "A routine MG service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your MG receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My MG Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your MG’s specific maintenance or repair requirements."
      },
      {
        "q": "What MG Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of MG services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "MG service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for MG MG5, MG MG6, MG MG ZS, MG MG RX5 and more."
  },
  "mini": {
    "fullName": "Mini",
    "heading": "Premium MINI Service Specialists in Dubai",
    "intro": "Your MINI represents the perfect blend of iconic design, agile performance, and innovative engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every MINI model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your MINI continues to deliver the fun, responsive, and enjoyable driving experience it was built for.",
    "heroImage": "/images/pages/brands/mini/hero.webp",
    "models": [
      "1",
      "2",
      "3",
      "4"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your MINI?",
        "a": "Ritz Auto Care combines MINI-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality MINI maintenance and repair with precision, performance, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on MINI Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our MINI repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine MINI Service Take?",
        "a": "A routine MINI service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your MINI receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My MINI Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your MINI’s specific maintenance or repair requirements."
      },
      {
        "q": "What MINI Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of MINI services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Mini service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for 1, 2, 3, 4 and more."
  },
  "mitsubishi": {
    "fullName": "Mitsubishi",
    "heading": "Premium Mitsubishi Service Specialists in Dubai",
    "intro": "Your Mitsubishi represents a perfect balance of reliability, innovation, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Mitsubishi model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Mitsubishi continues to deliver the dependable driving experience it was built for.",
    "heroImage": "/images/pages/brands/mitsubishi/hero.webp",
    "models": [
      "Mitsubishi Pajero",
      "Mitsubishi Outlander",
      "Mitsubishi ASX",
      "Mitsubishi Eclipse Cross",
      "Mitsubishi L200",
      "Mitsubishi Galant",
      "Mitsubishi Lancer"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Mitsubishi?",
        "a": "Ritz Auto Care combines Mitsubishi-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Mitsubishi maintenance and repair with precision, reliability, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Mitsubishi Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Mitsubishi repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Mitsubishi Service Take?",
        "a": "A routine Mitsubishi service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Mitsubishi receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Mitsubishi Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Mitsubishi’s specific maintenance or repair requirements."
      },
      {
        "q": "What Mitsubishi Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Mitsubishi services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Mitsubishi service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Mitsubishi Pajero, Mitsubishi Outlander, Mitsubishi ASX, Mitsubishi Eclipse Cross and more."
  },
  "nissan": {
    "fullName": "Nissan",
    "heading": "Premium Nissan Service Specialists in Dubai",
    "intro": "Your Nissan represents the perfect balance of reliability, performance, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Nissan model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Nissan continues to deliver the dependable driving experience it was built for.",
    "heroImage": "/images/pages/brands/nissan/hero.webp",
    "models": [
      "Nissan Patrol",
      "Nissan Navara",
      "Nissan X-Trail",
      "Nissan Altima",
      "Nissan Sunny",
      "Nissan Pathfinder",
      "Nissan Murano",
      "Nissan Kicks",
      "Nissan Maxima",
      "Nissan Urvan"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Nissan?",
        "a": "Ritz Auto Care combines Nissan-certified expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Nissan maintenance and repair with precision, performance, and competitive value."
      },
      {
        "q": "Do You Provide a Warranty on Nissan Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Nissan repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Nissan Service Take?",
        "a": "A routine Nissan service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Nissan receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Nissan Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Nissan’s specific maintenance or repair requirements."
      },
      {
        "q": "What Nissan Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Nissan services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Nissan service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Nissan Patrol, Nissan Navara, Nissan X-Trail, Nissan Altima and more."
  },
  "peugeot": {
    "fullName": "Peugeot",
    "heading": "Premium Peugeot Service Specialists in Dubai",
    "intro": "Your Peugeot represents a blend of innovative design, driving comfort, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Peugeot model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Peugeot continues to deliver a smooth, reliable, and enjoyable driving experience.",
    "heroImage": "/images/pages/brands/peugeot/hero.webp",
    "models": [
      "Peugeot 3008",
      "Peugeot 5008",
      "Peugeot 2008",
      "Peugeot 508",
      "Peugeot 308",
      "Peugeot 208"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Peugeot?",
        "a": "Ritz Auto Care combines Peugeot-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Peugeot maintenance and repair with precision, reliability, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Peugeot Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Peugeot repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Peugeot Service Take?",
        "a": "A routine Peugeot service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Peugeot receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Peugeot Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Peugeot’s specific maintenance or repair requirements."
      },
      {
        "q": "What Peugeot Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Peugeot services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Peugeot service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Peugeot 3008, Peugeot 5008, Peugeot 2008, Peugeot 508 and more."
  },
  "renault": {
    "fullName": "Renault",
    "heading": "Premium Renault Service Specialists in Dubai",
    "intro": "Your Renault represents a combination of innovative design, practicality, and reliable engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Renault model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, engine diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Renault continues to deliver a comfortable, efficient, and dependable driving experience.",
    "heroImage": "/images/pages/brands/renault/hero.webp",
    "models": [
      "Renault Duster",
      "Renault Koleos",
      "Renault Kadjar",
      "Renault Megane",
      "Renault Clio",
      "Renault Logan"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Renault?",
        "a": "Ritz Auto Care combines Renault-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Renault maintenance and repair with precision, reliability, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Renault Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Renault repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Renault Service Take?",
        "a": "A routine Renault service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Renault receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Renault Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Renault’s specific maintenance or repair requirements."
      },
      {
        "q": "What Renault Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Renault services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Renault service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Renault Duster, Renault Koleos, Renault Kadjar, Renault Megane and more."
  },
  "rolls-royce": {
    "fullName": "Rolls-Royce",
    "heading": "Premium Rolls Royce Service Specialists in Dubai",
    "intro": "Your Rolls Royce represents the ultimate expression of luxury, craftsmanship, and engineering excellence. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Rolls Royce model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Rolls Royce continues to deliver the exceptional comfort, refinement, and driving experience it was built for.",
    "heroImage": "/images/pages/brands/rolls-royce/hero.webp",
    "models": [
      "Rolls-Royce Phantom",
      "Rolls-Royce Ghost",
      "Rolls-Royce Wraith",
      "Rolls-Royce Dawn",
      "Rolls-Royce Cullinan"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Rolls Royce?",
        "a": "Ritz Auto Care combines Rolls Royce-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Rolls Royce maintenance and repair with precision, luxury, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Rolls Royce Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Rolls Royce repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Rolls Royce Service Take?",
        "a": "A routine Rolls Royce service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Rolls Royce receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Rolls Royce Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Rolls Royce’s specific maintenance or repair requirements."
      },
      {
        "q": "What Rolls Royce Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Rolls Royce services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Rolls-Royce service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Rolls-Royce Phantom, Rolls-Royce Ghost, Rolls-Royce Wraith, Rolls-Royce Dawn and more."
  },
  "subaru": {
    "fullName": "Subaru",
    "heading": "Premium Subaru Service Specialists in Dubai",
    "intro": "Your Subaru represents a perfect balance of reliability, performance, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Subaru model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, engine diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Subaru continues to deliver a safe, capable, and enjoyable driving experience.",
    "heroImage": "/images/pages/brands/subaru/hero.webp",
    "models": [
      "Subaru Outback",
      "Subaru Forester",
      "Subaru Impreza",
      "Subaru Legacy",
      "Subaru WRX",
      "Subaru Crosstrek"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Subaru?",
        "a": "Ritz Auto Care combines Subaru-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Subaru maintenance and repair with precision, reliability, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Subaru Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Subaru repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Subaru Service Take?",
        "a": "A routine Subaru service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Subaru receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Subaru Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Subaru’s specific maintenance or repair requirements."
      },
      {
        "q": "What Subaru Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Subaru services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Subaru service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Subaru Outback, Subaru Forester, Subaru Impreza, Subaru Legacy and more."
  },
  "suzuki": {
    "fullName": "Suzuki",
    "heading": "Premium Suzuki Service Specialists in Dubai",
    "intro": "Your Suzuki represents the perfect balance of reliability, efficiency, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Suzuki model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Suzuki continues to deliver the smooth and dependable driving experience it was built for.",
    "heroImage": "/images/pages/brands/suzuki/hero.webp",
    "models": [
      "Suzuki Swift",
      "Suzuki Vitara",
      "Suzuki Jimny",
      "Suzuki Ertiga",
      "Suzuki Baleno",
      "Suzuki Grand Vitara",
      "Suzuki Ciaz"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Suzuki?",
        "a": "Ritz Auto Care combines Suzuki-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Suzuki maintenance and repair with precision, reliability, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Suzuki Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Suzuki repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Suzuki Service Take?",
        "a": "A routine Suzuki service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Suzuki receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Suzuki Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Suzuki’s specific maintenance or repair requirements."
      },
      {
        "q": "What Suzuki Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Suzuki services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Suzuki service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Suzuki Swift, Suzuki Vitara, Suzuki Jimny, Suzuki Ertiga and more."
  },
  "toyota": {
    "fullName": "Toyota",
    "heading": "Premium Toyota Service Specialists in Dubai",
    "intro": "Your Toyota represents the perfect balance of reliability, performance, and engineering excellence. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Toyota model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Toyota continues to deliver the dependable driving experience it was built for.",
    "heroImage": "/images/pages/brands/toyota/hero.webp",
    "models": [
      "Toyota Camry",
      "Toyota Corolla",
      "Toyota Land Cruiser",
      "Toyota Prado",
      "Toyota Hilux",
      "Toyota Fortuner",
      "Toyota RAV4",
      "Toyota Yaris",
      "Toyota Avalon",
      "Toyota Rush"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Toyota?",
        "a": "Ritz Auto Care combines Toyota-certified expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Toyota maintenance and repair with precision, performance, and competitive value."
      },
      {
        "q": "Do You Provide a Warranty on Toyota Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Toyota repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Toyota Service Take?",
        "a": "A routine Toyota service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Toyota receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Toyota Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Toyota’s specific maintenance or repair requirements."
      },
      {
        "q": "What Toyota Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Toyota services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Toyota service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Toyota Camry, Toyota Corolla, Toyota Land Cruiser, Toyota Prado and more."
  },
  "volkswagen": {
    "fullName": "Volkswagen",
    "heading": "Premium Volkswagen Service Specialists in Dubai",
    "intro": "Your Volkswagen represents the perfect balance of performance, reliability, and German engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique engineering of every Volkswagen model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Volkswagen continues to deliver the refined and enjoyable driving experience it was built for.",
    "heroImage": "/images/pages/brands/volkswagen/hero.webp",
    "models": [
      "Volkswagen Tiguan",
      "Volkswagen Touareg",
      "Volkswagen Passat",
      "Volkswagen Golf",
      "Volkswagen Polo",
      "Volkswagen Jetta",
      "Volkswagen Arteon",
      "Volkswagen T-Roc",
      "Volkswagen Atlas"
    ],
    "gallery": [],
    "faqs": [],
    "metaDescription": "Volkswagen service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Volkswagen Tiguan, Volkswagen Touareg, Volkswagen Passat, Volkswagen Golf and more."
  },
  "volvo": {
    "fullName": "Volvo",
    "heading": "Premium Volvo Service Specialists in Dubai",
    "intro": "Your Volvo represents a perfect balance of safety, innovation, luxury, and advanced engineering. At Ritz Auto Care, we provide specialized maintenance and repair solutions tailored to the unique requirements of every Volvo model. Equipped with cutting-edge diagnostic technology and handled by experienced technicians, every service is performed with precision and attention to detail. Whether it’s scheduled maintenance, performance diagnostics, brake servicing, suspension repairs, or advanced mechanical work, we ensure your Volvo continues to deliver the refined, comfortable, and reliable driving experience it was built for.",
    "heroImage": "/images/pages/brands/volvo/hero.webp",
    "models": [
      "Volvo XC90",
      "Volvo XC60",
      "Volvo XC40",
      "Volvo S90",
      "Volvo S60",
      "Volvo V90"
    ],
    "gallery": [],
    "faqs": [
      {
        "q": "Why Choose Ritz Auto Care for Your Volvo?",
        "a": "Ritz Auto Care combines Volvo-focused expertise, advanced diagnostic equipment, genuine parts, and exceptional customer service to deliver dealership-quality Volvo maintenance and repair with precision, reliability, and exceptional value."
      },
      {
        "q": "Do You Provide a Warranty on Volvo Repairs?",
        "a": "Yes. At Ritz Auto Care, we stand behind the quality of our Volvo repair and maintenance services. We offer a warranty on eligible repairs and genuine parts, giving you confidence that your vehicle is serviced to the highest standards by our experienced technicians."
      },
      {
        "q": "How Long Does a Routine Volvo Service Take?",
        "a": "A routine Volvo service typically takes a few hours, depending on the model and the maintenance required. Our technicians work efficiently while following manufacturer standards to ensure your Volvo receives the highest level of care and is returned to you as quickly as possible."
      },
      {
        "q": "Can I Service My Volvo Without an Appointment?",
        "a": "Yes, walk-in visits are welcome based on workshop availability. However, we recommend booking an appointment in advance to ensure prompt service, minimize waiting time, and allow our technicians to prepare for your Volvo’s specific maintenance or repair requirements."
      },
      {
        "q": "What Volvo Services Does Ritz Auto Care Offer?",
        "a": "Ritz Auto Care offers a complete range of Volvo services, including routine maintenance, engine diagnostics, brake repairs, suspension servicing, transmission repairs, air conditioning service, electrical diagnostics, wheel alignment, detailing, and comprehensive mechanical repairs performed by experienced technicians."
      }
    ],
    "metaDescription": "Volvo service and repair in Dubai at Ritz Auto Care — maintenance, diagnostics, brakes, suspension, AC and repairs for Volvo XC90, Volvo XC60, Volvo XC40, Volvo S90 and more."
  }
};
