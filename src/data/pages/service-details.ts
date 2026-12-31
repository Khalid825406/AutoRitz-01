/**
 * Service page content for every service except battery replacement — taken from the original
 * https://ritzautocare.ae/service/<slug>/ pages (headings, texts, steps, features and FAQs as written there).
 * Photos are Ritz Auto Care's own workshop photos already on the site, picked to match each service.
 */
import type { ServiceDetail } from "./services";

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "jump-start": {
    "metaDescription": "Jump Start in Dubai by Ritz Auto Care — our experienced technicians provide safe, fast, and reliable jump-start assistance to get your vehicle running again without damaging its electrical system or battery.",
    "process": {
      "title": "Professional Car Jump Start Service",
      "intro": "Our experienced technicians provide safe, fast, and reliable jump-start assistance to get your vehicle running again without damaging its electrical system or battery.",
      "image": "/images/services/workshop/battery-services.webp",
      "steps": [
        {
          "title": "Battery & Electrical Assessment",
          "text": "We inspect the battery, terminals, and charging system to determine why your vehicle won't start before performing a professional jump start."
        },
        {
          "title": "Safe Jump Start Assistance",
          "text": "Using professional-grade jump-start equipment, we safely restart your vehicle while protecting sensitive electrical components and onboard electronics."
        },
        {
          "title": "Charging System Verification",
          "text": "Once your engine is running, we verify the alternator output and battery charging performance to ensure your vehicle is ready for the road."
        }
      ]
    },
    "features": {
      "title": "Professional Jump Start Assistance",
      "intro": "Our expert technicians provide safe, fast, and reliable jump-start solutions using professional equipment. From battery diagnostics to electrical system checks, we ensure your vehicle is back on the road with confidence.",
      "image": "/images/services/workshop/roadside-assistance.webp",
      "items": [
        {
          "title": "Jump Start Assistance",
          "text": "Fast and reliable jump start service to restore your vehicle’s power and help you get back on the road quickly."
        },
        {
          "title": "Emergency Vehicle Start Support",
          "text": "Professional assistance for vehicles with dead or weak batteries, ensuring a safe and efficient start."
        },
        {
          "title": "Electrical System Check",
          "text": "We inspect battery connections and the charging system to identify potential starting issues"
        },
        {
          "title": "Safe Power Restoration",
          "text": "Expert handling of your vehicle’s electrical components using proper equipment and safe jump start procedures."
        }
      ]
    },
    "faqs": [
      {
        "q": "When should I request a jump start instead of replacing my battery?",
        "a": "If your vehicle won’t start due to a drained battery but the battery is still in good condition, a professional jump start is usually all that’s needed. Our technicians will test the battery and advise whether it requires charging or replacement."
      },
      {
        "q": "Is a jump start safe for modern vehicles?",
        "a": "Yes. At Ritz Auto Care, we use professional jump-start equipment and follow manufacturer-recommended procedures to safely restart modern vehicles without damaging sensitive electrical systems."
      },
      {
        "q": "How quickly can your team reach me in Dubai?",
        "a": "Our mobile roadside assistance team is available throughout Dubai and aims to reach your location as quickly as possible, depending on traffic and your location."
      },
      {
        "q": "Will you check my battery after the jump start?",
        "a": "Absolutely. Every jump-start service includes a battery and charging system inspection to determine whether the battery, alternator, or another electrical component is causing the issue."
      },
      {
        "q": "What if my vehicle doesn't start after a jump start?",
        "a": "If your vehicle still doesn’t start, our technicians will perform further diagnostics to identify the problem. If necessary, we can recommend battery replacement, towing, or additional repair services to get you back on the road safely."
      }
    ],
    "appointmentService": "Battery Replacement"
  },
  "flat-tyre-change": {
    "metaDescription": "Flat Tyre Change in Dubai by Ritz Auto Care — our experienced technicians provide fast, safe, and reliable tyre replacement wherever you are. From punctured tyres to complete wheel replacement, we ensure your vehicle is back on the road quickly and safely.",
    "process": {
      "title": "Professional Flat Tyre Change Service",
      "intro": "Our experienced technicians provide fast, safe, and reliable tyre replacement wherever you are. From punctured tyres to complete wheel replacement, we ensure your vehicle is back on the road quickly and safely.",
      "image": "/images/services/workshop/tyre-wheel-care.webp",
      "steps": [
        {
          "title": "Tyre Condition Inspection",
          "text": "We carefully inspect the damaged tyre, wheel, and surrounding components to determine whether a repair or replacement is the safest solution."
        },
        {
          "title": "Professional Tyre Replacement",
          "text": "Using professional tools and proper lifting equipment, our technicians replace your flat tyre safely while protecting your vehicle and wheel assembly."
        },
        {
          "title": "Safety & Pressure Check",
          "text": "Before you continue your journey, we tighten every wheel to the correct torque and check tyre pressure to ensure maximum safety and driving performance."
        }
      ]
    },
    "features": {
      "title": "Professional Flat Tyre Assistance",
      "intro": "Our expert technicians provide fast, safe, and reliable flat tyre replacement using professional equipment. From tyre inspection to wheel installation and final safety checks, we ensure you’re back on the road with confidence.",
      "image": "/images/roadside/hero.webp",
      "items": [
        {
          "title": "Tyre Damage Inspection",
          "text": "We carefully inspect the damaged tyre, wheel, and surrounding components to determine the safest repair or replacement solution."
        },
        {
          "title": "Professional Tyre Replacement",
          "text": "Using professional lifting equipment and precision tools, our technicians replace your flat tyre quickly and securely."
        },
        {
          "title": "Wheel Alignment Check",
          "text": "After installation, we inspect wheel positioning and tyre fitment to ensure smooth handling and maximum driving stability."
        },
        {
          "title": "Tyre Pressure & Safety Test",
          "text": "We verify tyre pressure, tighten all wheel nuts to the correct torque, and perform a final safety inspection before you continue your journey."
        }
      ]
    },
    "faqs": [
      {
        "q": "How do I know if my flat tyre can be repaired or needs to be replaced?",
        "a": "Our technicians carefully inspect the tyre for punctures, sidewall damage, tread condition, and overall safety. If the tyre cannot be repaired safely, we will recommend a suitable replacement."
      },
      {
        "q": "Do you provide mobile flat tyre replacement anywhere in Dubai?",
        "a": "Yes. Ritz Auto Care offers fast mobile flat tyre replacement and roadside assistance throughout Dubai. Our team will come to your location and replace your damaged tyre quickly and safely."
      },
      {
        "q": "How long does a flat tyre replacement take?",
        "a": "Most flat tyre replacements are completed within 20–30 minutes, depending on your vehicle type and the condition of the wheel. Our goal is to get you back on the road as quickly as possible."
      },
      {
        "q": "Will you check the tyre pressure and wheel safety after installation?",
        "a": "Absolutely. Every tyre replacement includes tyre pressure adjustment, wheel nut torque verification, and a final safety inspection to ensure your vehicle is safe and ready to drive."
      },
      {
        "q": "Can you replace tyres for all vehicle makes and models?",
        "a": "Yes. Our experienced technicians work on a wide range of passenger cars, SUVs, luxury vehicles, and commercial vehicles. We use professional equipment to ensure every tyre is installed correctly and safely."
      }
    ],
    "appointmentService": "Tyre Replacement"
  },
  "fuel-delivery-service": {
    "metaDescription": "Fuel Delivery Service in Dubai by Ritz Auto Care — running out of fuel can happen anytime. Our mobile fuel delivery service provides fast, safe, and reliable roadside assistance, ensuring you receive the right fuel and get back on the road without unnecessary delays.",
    "process": {
      "title": "Fast & Reliable Fuel Delivery Service",
      "intro": "Running out of fuel can happen anytime. Our mobile fuel delivery service provides fast, safe, and reliable roadside assistance, ensuring you receive the right fuel and get back on the road without unnecessary delays.",
      "image": "/images/services/workshop/roadside-assistance.webp",
      "steps": [
        {
          "title": "Right Fuel Identification",
          "text": "Before refueling, our technicians verify your vehicle's fuel type to ensure the correct petrol or diesel is delivered safely."
        },
        {
          "title": "Safe On-Site Fuel Delivery",
          "text": "Our mobile roadside team arrives with approved fuel containers and safely refuels your vehicle wherever you are in Dubai."
        },
        {
          "title": "Vehicle Start & Safety Check",
          "text": "After refueling, we help restart your vehicle and perform a quick safety inspection to ensure everything is operating properly before you continue your journey."
        }
      ]
    },
    "features": {
      "title": "Complete Mobile Fuel Delivery Service",
      "intro": "Our professional roadside team delivers the correct fuel directly to your location and performs essential safety checks before getting you back on the road. Every service is completed with care, accuracy, and a commitment to your safety.",
      "image": "/images/roadside/hero.webp",
      "items": [
        {
          "title": "Fuel Type Verification",
          "text": "Before refueling, our technicians confirm your vehicle's fuel type to prevent incorrect fueling and ensure safe operation."
        },
        {
          "title": "Safe Fuel Refilling",
          "text": "Using approved containers and professional equipment, we refill your vehicle with the required amount of fuel while following strict safety procedures."
        },
        {
          "title": "Engine Start Assistance",
          "text": "Once your vehicle is refueled, our technician helps restart the engine and confirms that it is operating smoothly before leaving."
        },
        {
          "title": "Final Safety Inspection",
          "text": "Before you continue your journey, we inspect for leaks, secure the fuel cap, and perform a quick visual safety check for complete peace of mind."
        }
      ]
    },
    "faqs": [
      {
        "q": "How does your emergency fuel delivery service work?",
        "a": "Simply contact Ritz Auto Care with your location and vehicle details. Our mobile roadside team will deliver the correct fuel directly to your location so you can continue your journey without delay."
      },
      {
        "q": "Do you deliver both petrol and diesel?",
        "a": "Yes. We provide both petrol and diesel fuel delivery services. Our technicians always verify your vehicle’s fuel type before refueling to ensure safe and accurate service."
      },
      {
        "q": "How quickly can you reach my location in Dubai?",
        "a": "Our mobile fuel delivery team serves customers across Dubai and aims to arrive as quickly as possible, depending on your location and current traffic conditions."
      },
      {
        "q": "What happens after my vehicle is refueled?",
        "a": "After safely refueling your vehicle, our technician will help restart the engine, check for proper operation, ensure the fuel cap is securely fitted, and perform a quick safety inspection before you continue driving."
      },
      {
        "q": "Is your fuel delivery service available 24/7?",
        "a": "Yes. Ritz Auto Care offers reliable roadside fuel delivery services to assist drivers whenever they unexpectedly run out of fuel, helping them get back on the road safely and efficiently."
      }
    ],
    "appointmentService": "Other Service"
  },
  "car-oil-change": {
    "metaDescription": "Car Oil Change in Dubai by Ritz Auto Care — protect your engine with premium oil change services performed by experienced technicians. We use high-quality engine oils and filters to improve engine performance, maximize fuel efficiency, and extend the life of your vehicle",
    "process": {
      "title": "Professional Engine Oil Change Service",
      "intro": "Protect your engine with premium oil change services performed by experienced technicians. We use high-quality engine oils and filters to improve engine performance, maximize fuel efficiency, and extend the life of your vehicle",
      "image": "/images/services/home/oil-filter-change-cayenne.webp",
      "steps": [
        {
          "title": "Premium Engine Oil",
          "text": "We use manufacturer-recommended synthetic and semi-synthetic engine oils to ensure maximum engine protection, smooth performance, and long-lasting reliability."
        },
        {
          "title": "Oil Filter Replacement",
          "text": "Every oil change includes replacing the oil filter to remove contaminants, maintain clean oil circulation, and keep your engine operating efficiently."
        },
        {
          "title": "Fluid Level Inspection",
          "text": "Our technicians inspect essential vehicle fluids, including coolant, brake fluid, windshield washer fluid, and power steering fluid to help prevent future issues."
        }
      ]
    },
    "features": {
      "title": "Professional Car Oil Change Service",
      "intro": "Every oil change at Ritz Auto Care includes more than just replacing the engine oil. Our technicians perform a complete maintenance inspection to keep your engine protected, improve performance, and ensure your vehicle is ready for every journey.",
      "image": "/images/services/workshop/periodic-maintenance-oil.webp",
      "items": [
        {
          "title": "Premium Engine Oil",
          "text": "We replace old engine oil with premium manufacturer-recommended oil for superior lubrication, smoother engine performance, and long-lasting protection."
        },
        {
          "title": "Oil Filter Replacement",
          "text": "A new high-quality oil filter is installed during every service to remove contaminants and keep clean oil circulating throughout your engine."
        },
        {
          "title": "Essential Fluid Inspection",
          "text": "We inspect coolant, brake fluid, power steering fluid, transmission fluid, and windshield washer fluid to ensure your vehicle remains in excellent condition."
        },
        {
          "title": "Engine Performance Check",
          "text": "Before delivery, we verify the oil level, inspect for leaks, reset the service indicator where applicable, and ensure your engine is running smoothly and efficiently."
        }
      ]
    },
    "faqs": [
      {
        "q": "How often should I change my engine oil?",
        "a": "The recommended oil change interval depends on your vehicle and the type of oil used. Most vehicles require an oil change every 5,000–10,000 km or according to the manufacturer’s maintenance schedule. Our technicians can advise you on the best interval for your car."
      },
      {
        "q": "Do you use genuine or manufacturer-approved engine oil?",
        "a": "Yes. We use high-quality, manufacturer-approved engine oils and premium oil filters that meet your vehicle’s specifications to ensure optimal engine performance and long-term protection."
      },
      {
        "q": "Is the oil filter replaced during every oil change?",
        "a": "Absolutely. Every oil change service includes replacing the oil filter to remove contaminants, maintain clean oil circulation, and help extend your engine’s lifespan."
      },
      {
        "q": "Do you inspect other fluids during the oil change service?",
        "a": "Yes. Along with changing the engine oil, we inspect essential vehicle fluids such as coolant, brake fluid, power steering fluid, transmission fluid, and windshield washer fluid to help identify potential maintenance needs."
      },
      {
        "q": "How long does a professional oil change take?",
        "a": "Most oil change services are completed within 30 to 45 minutes, depending on your vehicle model and any additional inspections or maintenance required. Our goal is to provide efficient service while ensuring every step is completed to the highest standard."
      }
    ],
    "appointmentService": "Oil Change"
  },
  "car-ac-repair-service": {
    "metaDescription": "Car AC Repair Service in Dubai by Ritz Auto Care — stay cool and comfortable with our expert car AC repair solutions. Our certified technicians diagnose, repair, and optimize your vehicle’s air conditioning system to deliver powerful cooling and reliable performance in Dubai’s demanding climate.",
    "process": {
      "title": "Professional Car AC Repair Service",
      "intro": "Stay cool and comfortable with our expert car AC repair solutions. Our certified technicians diagnose, repair, and optimize your vehicle’s air conditioning system to deliver powerful cooling and reliable performance in Dubai’s demanding climate.",
      "image": "/images/services/home/ac-service-range-rover-tech.webp",
      "steps": [
        {
          "title": "AC System Diagnosis",
          "text": "We perform a complete inspection of your vehicle's air conditioning system, identifying refrigerant leaks, compressor issues, electrical faults, and airflow problems with advanced diagnostic equipment."
        },
        {
          "title": "Expert AC Repair",
          "text": "Our experienced technicians repair compressors, condensers, evaporators, cooling fans, hoses, and other AC components using professional tools and quality replacement parts."
        },
        {
          "title": "Cooling Performance Test",
          "text": "After every repair, we test cooling efficiency, airflow, vent temperature, refrigerant pressure, and overall AC performance to ensure your system delivers maximum comfort."
        }
      ]
    },
    "features": {
      "title": "Complete Car AC Care",
      "intro": "Our certified technicians provide comprehensive air conditioning diagnostics, repairs, and performance testing to ensure your vehicle delivers powerful cooling, clean airflow, and reliable comfort in every season.",
      "image": "/images/services/workshop/car-ac-services-machine.webp",
      "items": [
        {
          "title": "AC System Diagnosis",
          "text": "We perform a complete inspection of your air conditioning system to identify refrigerant leaks, compressor faults, electrical issues, and airflow restrictions using advanced diagnostic equipment."
        },
        {
          "title": "Professional AC Repair",
          "text": "Our technicians repair or replace faulty AC components including compressors, condensers, evaporators, cooling fans, hoses, and electrical connections using premium-quality parts."
        },
        {
          "title": "Air Flow",
          "text": "We inspect the cabin air filter and ventilation system to ensure unrestricted airflow, improved air quality, and consistent cooling throughout your vehicle."
        },
        {
          "title": "Cooling Performance Test",
          "text": "After repairs are completed, we test vent temperature, refrigerant pressure, cooling efficiency, and overall AC performance to ensure maximum comfort and reliable operation."
        }
      ]
    },
    "faqs": [
      {
        "q": "What are the signs that my car's AC needs repair?",
        "a": "Common signs include weak airflow, warm air instead of cold, unusual noises, unpleasant odors from the vents, water leaks inside the cabin, or the AC taking longer than usual to cool the vehicle. Our technicians can diagnose the issue and recommend the right repair."
      },
      {
        "q": "Do you repair all types of car air conditioning systems?",
        "a": "Yes. We repair and service AC systems for all major vehicle makes and models, including sedans, SUVs, luxury cars, and commercial vehicles. Our technicians are equipped to handle everything from minor faults to complete AC system repairs."
      },
      {
        "q": "How long does a car AC repair usually take?",
        "a": "Repair time depends on the issue. Minor repairs and diagnostics can often be completed within 1–2 hours, while more extensive repairs, such as compressor or evaporator replacement, may require additional time. We always provide an estimate before beginning any work."
      },
      {
        "q": "Will you inspect the entire AC system before repairing it?",
        "a": "Absolutely. We perform a complete AC system inspection, including the compressor, condenser, evaporator, refrigerant lines, electrical components, cabin air filter, and refrigerant pressure to accurately identify the root cause of the problem."
      },
      {
        "q": "How can I keep my car's AC system working efficiently?",
        "a": "Regular servicing, replacing the cabin air filter when needed, checking refrigerant levels, and repairing small issues early can significantly improve cooling performance and extend the lifespan of your air conditioning system. We recommend having your AC inspected at least once a year, especially before the summer season."
      }
    ],
    "appointmentService": "AC Repair"
  },
  "car-ac-gas-refilling": {
    "metaDescription": "Car AC Gas Refilling in Dubai by Ritz Auto Care — restore your vehicle’s cooling performance with our professional AC gas refilling service. Using advanced equipment and manufacturer-approved refrigerants, our technicians ensure your air conditioning system delivers powerful cooling, improved efficiency, and long-lasting performance.",
    "process": {
      "title": "Professional AC Gas Refilling Service",
      "intro": "Restore your vehicle’s cooling performance with our professional AC gas refilling service. Using advanced equipment and manufacturer-approved refrigerants, our technicians ensure your air conditioning system delivers powerful cooling, improved efficiency, and long-lasting performance.",
      "image": "/images/services/workshop/car-ac-services-dato.webp",
      "steps": [
        {
          "title": "AC Gas Level Inspection",
          "text": "We inspect your vehicle's refrigerant level, pressure, and overall AC system performance to determine whether a gas refill is required for optimal cooling."
        },
        {
          "title": "Precision Refrigerant Refilling",
          "text": "Our technicians refill your air conditioning system with the correct type and quantity of refrigerant using professional charging equipment for maximum cooling efficiency."
        },
        {
          "title": "Cooling Performance Verification",
          "text": "After refilling the refrigerant, we test vent temperature, refrigerant pressure, and airflow to ensure your AC system is delivering consistent, ice-cold performance."
        }
      ]
    },
    "features": {
      "title": "Complete AC Refrigerant Service",
      "intro": "Our technicians use professional AC charging equipment to inspect refrigerant levels, refill your air conditioning system with the correct gas, and verify cooling performance for reliable comfort in Dubai’s hot climate.",
      "image": "/images/services/home/ac-service-dato-camaro.webp",
      "items": [
        {
          "title": "AC Pressure Inspection",
          "text": "We inspect refrigerant pressure, cooling efficiency, and the overall condition of your AC system before recommending a gas refill."
        },
        {
          "title": "Professional Refrigerant Charging",
          "text": "Using advanced charging equipment, we refill your AC system with the correct refrigerant type and precise quantity recommended by the manufacturer."
        },
        {
          "title": "Cooling Efficiency Test",
          "text": "After refilling the refrigerant, we test vent temperature, airflow, and cooling performance to ensure your AC delivers maximum comfort."
        },
        {
          "title": "Leak & System Verification",
          "text": "We perform a final inspection for refrigerant leaks, verify system pressure, and ensure every AC component is operating safely and efficiently before your vehicle leaves our workshop."
        }
      ]
    },
    "faqs": [
      {
        "q": "How do I know if my car needs an AC gas refill?",
        "a": "If your air conditioner is blowing warm air, taking longer to cool the cabin, or the cooling performance has noticeably decreased, your AC system may have low refrigerant and require a professional gas refill."
      },
      {
        "q": "Do you check for refrigerant leaks before refilling the AC gas?",
        "a": "Yes. Our technicians inspect the AC system for refrigerant leaks, check operating pressure, and evaluate the overall condition of the system before refilling the gas to ensure safe and effective performance."
      },
      {
        "q": "Do you use the correct refrigerant for my vehicle?",
        "a": "Absolutely. We use manufacturer-recommended refrigerants and professional charging equipment to refill your AC system with the correct type and precise amount required for your specific vehicle."
      },
      {
        "q": "How long does an AC gas refilling service take?",
        "a": "A standard AC gas refill typically takes 30 to 60 minutes, including system inspection, pressure testing, refrigerant charging, and a final cooling performance check."
      },
      {
        "q": "How often should I refill my car's AC gas?",
        "a": "A properly sealed AC system should not require frequent refilling. If your refrigerant level drops regularly, it usually indicates a leak that should be repaired. We recommend having your air conditioning system inspected annually to maintain peak cooling performance."
      }
    ],
    "appointmentService": "AC Gas Refill"
  },
  "engine-rebuild": {
    "metaDescription": "Engine Rebuild in Dubai by Ritz Auto Care — restore your engine’s power, reliability, and efficiency with our professional engine rebuild service. Our experienced technicians completely disassemble, inspect, repair, and rebuild your engine using precision tools and premium-quality components to ensure long-lasting performance.",
    "process": {
      "title": "Professional Engine Rebuild Service",
      "intro": "Restore your engine’s power, reliability, and efficiency with our professional engine rebuild service. Our experienced technicians completely disassemble, inspect, repair, and rebuild your engine using precision tools and premium-quality components to ensure long-lasting performance.",
      "image": "/images/services/home/engine-overhaul-lift.webp",
      "steps": [
        {
          "title": "Complete Engine Inspection",
          "text": "Our technicians carefully dismantle the engine and inspect every major component, including the cylinder head, pistons, crankshaft, valves, bearings, and timing system to accurately identify wear and damage."
        },
        {
          "title": "Precision Engine Rebuild",
          "text": "Damaged or worn engine components are repaired or replaced with high-quality parts before the engine is carefully reassembled to manufacturer specifications for maximum reliability."
        },
        {
          "title": "Performance & Quality Testing",
          "text": "After rebuilding, the engine undergoes comprehensive testing for compression, oil pressure, cooling efficiency, and overall performance to ensure smooth, reliable operation."
        }
      ]
    },
    "features": {
      "title": "Complete Engine Rebuild Process",
      "intro": "Our engine rebuild service follows a precise process, from detailed diagnostics and complete disassembly to expert reassembly and final performance testing. Every component is inspected, repaired, or replaced to restore factory-level reliability, power, and efficiency.",
      "image": "/images/services/home/engine-repair-overhauling.webp",
      "items": [
        {
          "title": "Engine Diagnostics & Disassembly",
          "text": "We thoroughly inspect and dismantle the engine to identify worn or damaged internal components."
        },
        {
          "title": "Precision Component Restoration",
          "text": "Damaged engine parts are repaired or replaced using premium-quality components for lasting performance."
        },
        {
          "title": "Professional Engine Reassembly",
          "text": "The engine is reassembled with precision following manufacturer specifications for maximum reliability."
        },
        {
          "title": "Performance Testing & Quality Assurance",
          "text": "We perform complete testing to verify power, efficiency, oil pressure, and smooth engine operation."
        }
      ]
    },
    "faqs": [
      {
        "q": "What is an engine rebuild?",
        "a": "An engine rebuild involves completely disassembling your engine, inspecting every internal component, replacing worn or damaged parts, and reassembling it to restore performance, reliability, and efficiency."
      },
      {
        "q": "How do I know if my engine needs a rebuild?",
        "a": "Common signs include excessive oil consumption, persistent engine knocking, low compression, overheating, loss of power, blue or white exhaust smoke, and unusually high mileage. Our technicians can perform a complete inspection to determine if an engine rebuild is the best solution."
      },
      {
        "q": "Do you rebuild engines for all vehicle brands?",
        "a": "Yes. We provide professional engine rebuild services for most major vehicle manufacturers, including Japanese, Korean, European, American, and luxury brands using high-quality replacement components."
      },
      {
        "q": "How long does an engine rebuild take?",
        "a": "The time required depends on the engine type and the extent of repairs. Most engine rebuild projects are completed within 3 to 7 working days, following detailed inspection, machining (if required), assembly, and performance testing."
      },
      {
        "q": "Do you test the engine after rebuilding it?",
        "a": "Absolutely. Every rebuilt engine undergoes comprehensive quality checks, including compression testing, oil pressure verification, leak inspection, cooling system checks, and performance testing to ensure it operates smoothly and reliably before delivery."
      }
    ],
    "appointmentService": "Engine Repair"
  },
  "brake-pad-change": {
    "metaDescription": "Brake Pad Change in Dubai by Ritz Auto Care — ensure safe and confident driving with our professional brake pad replacement service. Our certified technicians inspect your complete braking system and install premium-quality brake pads to deliver reliable stopping power, reduced noise, and enhanced driving safety.",
    "process": {
      "title": "Professional Brake Pad Replacement",
      "intro": "Ensure safe and confident driving with our professional brake pad replacement service. Our certified technicians inspect your complete braking system and install premium-quality brake pads to deliver reliable stopping power, reduced noise, and enhanced driving safety.",
      "image": "/images/services/home/brake-repair-audi-lift.webp",
      "steps": [
        {
          "title": "Brake System Inspection",
          "text": "We thoroughly inspect your brake pads, rotors, calipers, and braking components to accurately assess wear and ensure your braking system is operating safely."
        },
        {
          "title": "Premium Brake Pad Replacement",
          "text": "Our technicians replace worn brake pads with high-quality, manufacturer-approved components that provide dependable braking performance and extended service life."
        },
        {
          "title": "Brake Performance Testing",
          "text": "After installation, we test braking performance, pedal response, and stopping efficiency to ensure your vehicle delivers safe and smooth braking in all driving conditions."
        }
      ]
    },
    "features": {
      "title": "Complete Brake Care Service",
      "intro": "Our brake specialists inspect, replace, and test your braking system using premium-quality components and professional equipment to ensure maximum safety, smooth stopping, and reliable performance.",
      "image": "/images/services/home/brake-disc-caliper.webp",
      "items": [
        {
          "title": "Brake System Inspection",
          "text": "We inspect brake pads, rotors, calipers, and fluid for signs of wear and damage."
        },
        {
          "title": "Premium Brake Pad Replacement",
          "text": "Worn brake pads are replaced with premium-quality parts for dependable braking."
        },
        {
          "title": "Brake Rotor & Caliper Check",
          "text": "We inspect brake rotors and calipers to ensure smooth and even braking performance."
        },
        {
          "title": "Final Safety & Road Test",
          "text": "Every vehicle is tested to ensure responsive, safe, and quiet braking before delivery."
        }
      ]
    },
    "faqs": [
      {
        "q": "How do I know if my brake pads need replacing?",
        "a": "Common signs include squeaking or grinding noises, reduced braking performance, vibrations while braking, a soft brake pedal, or the brake warning light appearing on your dashboard. If you notice any of these symptoms, it’s time for a professional inspection."
      },
      {
        "q": "How long does a brake pad replacement service take?",
        "a": "In most cases, brake pad replacement can be completed within 30 to 90 minutes, depending on your vehicle model and the condition of the braking system."
      },
      {
        "q": "Do you inspect the brake discs and calipers during the service?",
        "a": "Yes. Every brake pad replacement includes a complete inspection of the brake discs (rotors), calipers, brake fluid, and other braking components to ensure your entire braking system is operating safely."
      },
      {
        "q": "Do you use high-quality brake pads?",
        "a": "Absolutely. We install premium-quality, manufacturer-recommended brake pads that provide reliable stopping power, quieter braking, reduced dust, and long-lasting performance."
      },
      {
        "q": "Can I continue driving with worn brake pads?",
        "a": "Driving with worn brake pads is not recommended. It can reduce braking efficiency, damage the brake rotors, increase repair costs, and compromise your safety. Replacing worn brake pads promptly helps maintain optimal braking performance and protects other brake components."
      }
    ],
    "appointmentService": "Brake Pad Replacement"
  },
  "gear-oil-change": {
    "metaDescription": "Gear Oil Change in Dubai by Ritz Auto Care — keep your transmission running smoothly with our professional gear oil change service. We use premium-quality gear oil and advanced service procedures to reduce wear, improve shifting performance, and extend the life of your gearbox.",
    "process": {
      "title": "Professional Gear Oil Change Service",
      "intro": "Keep your transmission running smoothly with our professional gear oil change service. We use premium-quality gear oil and advanced service procedures to reduce wear, improve shifting performance, and extend the life of your gearbox.",
      "image": "/images/services/home/gearbox-transmission-work.webp",
      "steps": [
        {
          "title": "Gear Oil Inspection",
          "text": "We inspect the condition, level, and quality of your existing gear oil to identify contamination, wear, or fluid degradation."
        },
        {
          "title": "Premium Gear Oil Replacement",
          "text": "Old gear oil is completely drained and replaced with high-quality lubricant that meets your vehicle manufacturer's specifications."
        },
        {
          "title": "Gearbox Performance Check",
          "text": "After the oil change, we test the transmission for smooth shifting, proper lubrication, and reliable gearbox performance."
        }
      ]
    },
    "features": {
      "title": "Complete Gearbox Protection Service",
      "intro": "Our technicians inspect, replace, and test your gearbox lubrication system using premium gear oil and professional equipment to ensure smoother shifting, reduced wear, and long-lasting transmission performance.",
      "image": "/images/services/workshop/periodic-maintenance-drain.webp",
      "items": [
        {
          "title": "Gear Oil Condition Check",
          "text": "We inspect the gear oil for contamination, wear, and proper fluid level."
        },
        {
          "title": "Gear Oil Replacement",
          "text": "Old gear oil is drained and replaced with premium-quality lubricant."
        },
        {
          "title": "Gearbox Component Inspection",
          "text": "We inspect the gearbox for leaks, wear, and damaged components."
        },
        {
          "title": "Final Performance Test",
          "text": "We test gear shifting and gearbox performance for smooth operation."
        }
      ]
    },
    "faqs": [
      {
        "q": "Why is gear oil important for my vehicle?",
        "a": "Gear oil lubricates the transmission and differential components, reducing friction, preventing excessive wear, and ensuring smooth gear shifting. Regular replacement helps extend the lifespan of your gearbox."
      },
      {
        "q": "How often should I change my gear oil?",
        "a": "The recommended interval depends on your vehicle manufacturer and driving conditions. Most vehicles require a gear oil change every 40,000 to 80,000 km, but frequent towing, heavy loads, or harsh driving may require more frequent servicing."
      },
      {
        "q": "What are the signs that my gear oil needs changing?",
        "a": "Common signs include difficulty shifting gears, grinding or whining noises, delayed gear engagement, transmission vibration, or dark and contaminated gear oil during inspection."
      },
      {
        "q": "Do you use manufacturer-approved gear oil?",
        "a": "Yes. We use premium-quality, manufacturer-recommended gear oils that meet the specifications of your vehicle to ensure optimal gearbox performance and long-term protection."
      },
      {
        "q": "What does your gear oil change service include?",
        "a": "Our service includes inspecting the gearbox, draining the old gear oil, refilling it with the correct premium lubricant, checking for leaks, and performing a final gearbox performance test to ensure smooth and reliable operation."
      }
    ],
    "appointmentService": "Transmission Service"
  },
  "car-polishing-detailing": {
    "metaDescription": "Car Polishing and Detailing in Dubai by Ritz Auto Care — restore your vehicle’s shine and protect its finish with our premium car polishing and detailing service. We use professional-grade products and advanced techniques to enhance your car’s appearance inside and out.",
    "process": {
      "title": "Professional Car Polishing & Detailing",
      "intro": "Restore your vehicle’s shine and protect its finish with our premium car polishing and detailing service. We use professional-grade products and advanced techniques to enhance your car’s appearance inside and out.",
      "image": "/images/services/home/detailing-polishing-gle.webp",
      "steps": [
        {
          "title": "Exterior Paint Correction",
          "text": "We remove light scratches, swirl marks, oxidation, and dullness to restore a smooth, glossy finish."
        },
        {
          "title": "Deep Interior Detailing",
          "text": "Our experts thoroughly clean seats, carpets, dashboard, door panels, and every interior surface for a fresh look."
        },
        {
          "title": "Protective Gloss Finish",
          "text": "A premium protective coating is applied to enhance shine and help protect your vehicle's paint from daily wear and environmental elements."
        }
      ]
    },
    "features": {
      "title": "Complete Car Detailing Process",
      "intro": "Our professional detailing service restores your vehicle’s appearance inside and out using advanced polishing techniques, premium detailing products, and expert craftsmanship for a showroom-quality finish.",
      "image": "/images/services/workshop/car-detailing-foam.webp",
      "items": [
        {
          "title": "Exterior Wash & Paint Preparation",
          "text": "We thoroughly wash and prepare the vehicle to remove dirt and surface contaminants."
        },
        {
          "title": "Paint Polishing & Scratch Removal",
          "text": "We remove light scratches, swirl marks, and oxidation for a deep gloss finish."
        },
        {
          "title": "Interior Deep Cleaning",
          "text": "Seats, carpets, dashboard, and trims are professionally cleaned and refreshed."
        },
        {
          "title": "Protective Finish & Final Inspection",
          "text": "A protective finish is applied before the vehicle undergoes a final quality inspection."
        }
      ]
    },
    "faqs": [
      {
        "q": "What does your car polishing and detailing service include?",
        "a": "Our service includes exterior washing, paint polishing, scratch and swirl mark removal, interior deep cleaning, dashboard and trim detailing, tire dressing, and a final protective finish for a showroom-quality appearance."
      },
      {
        "q": "How long does a full car detailing service take?",
        "a": "The duration depends on your vehicle’s size and condition. Most complete polishing and detailing services are completed within 3 to 6 hours."
      },
      {
        "q": "Can polishing remove scratches from my car?",
        "a": "Polishing can effectively remove light scratches, swirl marks, oxidation, and paint imperfections. However, deep scratches that have penetrated the paint may require additional paint correction or bodywork."
      },
      {
        "q": "How often should I get my car professionally detailed?",
        "a": "For the best appearance and long-term paint protection, we recommend professional detailing every 4 to 6 months, depending on your driving habits and environmental conditions."
      },
      {
        "q": "Will detailing help protect my vehicle's paint?",
        "a": "Yes. Our detailing process includes a protective wax or paint sealant that enhances gloss while helping protect your vehicle’s paint from UV rays, dirt, water spots, and everyday environmental contaminants."
      }
    ],
    "appointmentService": "Other Service"
  },
  "car-electric-repair": {
    "metaDescription": "Car Electric Repair in Dubai by Ritz Auto Care — keep your vehicle’s electrical system performing at its best with our professional car electrical repair service. Our experienced technicians diagnose and repair electrical faults using advanced diagnostic equipment to ensure reliable performance, safety, and peace of mind.",
    "process": {
      "title": "Professional Car Electrical Repair",
      "intro": "Keep your vehicle’s electrical system performing at its best with our professional car electrical repair service. Our experienced technicians diagnose and repair electrical faults using advanced diagnostic equipment to ensure reliable performance, safety, and peace of mind.",
      "image": "/images/services/home/electrical-repair-work.webp",
      "steps": [
        {
          "title": "Electrical System Diagnostics",
          "text": "We perform advanced diagnostics to accurately identify faults in your vehicle's electrical and electronic systems."
        },
        {
          "title": "Wiring & Component Repair",
          "text": "Our technicians repair damaged wiring, connectors, fuses, relays, and electrical components using professional repair methods."
        },
        {
          "title": "System Testing & Performance Check",
          "text": "After repairs, we thoroughly test the complete electrical system to ensure everything operates safely and reliably."
        }
      ]
    },
    "features": {
      "title": "Complete Electrical System Care",
      "intro": "Our certified technicians diagnose, repair, and test every part of your vehicle’s electrical system using advanced diagnostic tools to ensure reliable performance and long-lasting results.",
      "image": "/images/services/home/computer-diagnostics-autel-amg.webp",
      "items": [
        {
          "title": "Electronic Diagnostics",
          "text": "Advanced scanning identifies electrical faults quickly and accurately."
        },
        {
          "title": "Wiring & Circuit Repair",
          "text": "We repair damaged wiring, connectors, fuses, and electrical circuits."
        },
        {
          "title": "Battery & Charging System Check",
          "text": "Battery and charging components are tested for reliable performance."
        },
        {
          "title": "Final System Testing",
          "text": "Every repair is tested to ensure safe and dependable operation."
        }
      ]
    },
    "faqs": [
      {
        "q": "What electrical problems can you repair?",
        "a": "We repair a wide range of electrical issues, including battery problems, alternator faults, starter motor failures, wiring damage, blown fuses, faulty relays, lighting issues, power windows, central locking, sensors, and other electronic system faults."
      },
      {
        "q": "How do you diagnose electrical faults?",
        "a": "Our technicians use advanced diagnostic scanners, multimeters, and specialized testing equipment to accurately locate electrical faults without unnecessary repairs or part replacements."
      },
      {
        "q": "What are the signs of an electrical problem in my car?",
        "a": "Common signs include difficulty starting the vehicle, dim or flickering lights, battery warning lights, malfunctioning power windows, faulty locks, dashboard warning lights, blown fuses, or electronic accessories that stop working."
      },
      {
        "q": "Can you repair wiring and electrical connections?",
        "a": "Yes. We professionally repair damaged wiring, connectors, electrical circuits, fuses, and relays using high-quality replacement components to restore reliable system performance."
      },
      {
        "q": "Do you test the electrical system after the repair?",
        "a": "Absolutely. Every repair includes a complete system inspection and performance test to ensure all electrical components are functioning correctly and your vehicle is safe to drive."
      }
    ],
    "appointmentService": "Electrical Repair"
  },
  "new-tyres-change": {
    "metaDescription": "New Tyres Change in Dubai by Ritz Auto Care — drive with confidence using our professional new tyre installation service. We supply and install high-quality tyres, ensuring maximum safety, improved handling, and long-lasting performance for every journey.",
    "process": {
      "title": "Professional New Tyre Installation",
      "intro": "Drive with confidence using our professional new tyre installation service. We supply and install high-quality tyres, ensuring maximum safety, improved handling, and long-lasting performance for every journey.",
      "image": "/images/services/workshop/tyre-wheel-care.webp",
      "steps": [
        {
          "title": "Premium Tyre Selection",
          "text": "We help you choose the right tyres based on your vehicle, driving style, and manufacturer recommendations."
        },
        {
          "title": "Precision Tyre Installation",
          "text": "Our technicians professionally install new tyres using advanced equipment for a secure and accurate fit."
        },
        {
          "title": "Wheel Balancing & Safety Check",
          "text": "Every tyre installation includes wheel balancing and a final safety inspection for smooth driving and optimal performance."
        }
      ]
    },
    "features": {
      "title": "Why Choose Our New Tyre Change Service?",
      "intro": "We provide premium tyre replacement services using quality products, modern equipment, and experienced technicians to ensure your vehicle delivers maximum safety, comfort, and performance on every journey.",
      "image": "/images/services/home/service-maintenance-golf-lift.webp",
      "items": [
        {
          "title": "Premium Quality Tyres",
          "text": "We install trusted tyre brands designed for durability, safety, and excellent road performance."
        },
        {
          "title": "Precision Wheel Balancing",
          "text": "Every new tyre is professionally balanced for smoother rides and reduced tyre wear."
        },
        {
          "title": "Expert Installation",
          "text": "Our certified technicians install every tyre with precision using modern equipment."
        },
        {
          "title": "Complete Safety Inspection",
          "text": "We inspect tyre pressure, wheel condition, and fitment before your vehicle leaves our workshop."
        }
      ]
    },
    "faqs": [
      {
        "q": "How do I know when my tyres need to be replaced?",
        "a": "Signs that you need new tyres include worn tread, visible cracks, uneven wear, frequent punctures, vibrations while driving, or tyres that are more than a few years old. Our technicians can inspect your tyres and recommend the best replacement time."
      },
      {
        "q": "Do you provide tyres for all vehicle brands?",
        "a": "Yes. We supply and install high-quality tyres for most passenger cars, SUVs, luxury vehicles, and commercial vehicles from trusted international tyre brands."
      },
      {
        "q": "Is wheel balancing included with a new tyre change?",
        "a": "Absolutely. Every new tyre installation includes professional wheel balancing to improve driving comfort, reduce vibrations, and extend the lifespan of your tyres."
      },
      {
        "q": "How long does a new tyre replacement take?",
        "a": "A standard tyre replacement usually takes 30 to 60 minutes, depending on the number of tyres being replaced and whether additional services such as balancing or wheel alignment are required."
      },
      {
        "q": "Why should I choose professional tyre installation?",
        "a": "Professional installation ensures your tyres are fitted correctly, balanced accurately, and inspected for safety. This improves handling, braking performance, fuel efficiency, and overall driving safety while maximizing tyre life."
      }
    ],
    "appointmentService": "Tyre Replacement"
  },
  "suspension-repair": {
    "metaDescription": "Suspension Repair in Dubai by Ritz Auto Care — restore your vehicle’s comfort, stability, and handling with our expert suspension repair services. Our experienced technicians diagnose and repair suspension issues using high-quality parts and precision equipment for a safer, smoother drive.",
    "process": {
      "title": "Professional Suspension Repair Services",
      "intro": "Restore your vehicle’s comfort, stability, and handling with our expert suspension repair services. Our experienced technicians diagnose and repair suspension issues using high-quality parts and precision equipment for a safer, smoother drive.",
      "image": "/images/services/home/suspension-steering-repair.webp",
      "steps": [
        {
          "title": "Suspension System Inspection",
          "text": "We perform a detailed inspection of shocks, struts, springs, control arms, and suspension components to accurately identify worn or damaged parts."
        },
        {
          "title": "Suspension Component Repair",
          "text": "Our technicians repair or replace faulty suspension components to improve ride comfort, vehicle stability, and overall driving performance."
        },
        {
          "title": "Ride Quality & Safety Testing",
          "text": "Every suspension repair is followed by a complete road test and safety inspection to ensure smooth handling, proper alignment, and maximum driving confidence."
        }
      ]
    },
    "features": {
      "title": "Why Choose Our Suspension Repair Service?",
      "intro": "Our suspension specialists use advanced diagnostic equipment and premium-quality parts to restore ride comfort, improve vehicle stability, and ensure maximum safety on every journey.",
      "image": "/images/services/home/inspection-360-tiguan-lift.webp",
      "items": [
        {
          "title": "Advanced Suspension Diagnosis",
          "text": "We accurately identify suspension issues before recommending the right repair."
        },
        {
          "title": "Premium Quality Parts",
          "text": "We use durable, high-quality replacement parts for long-lasting performance."
        },
        {
          "title": "Skilled Suspension Technicians",
          "text": "Our experienced technicians repair every suspension system with precision and care."
        },
        {
          "title": "Smooth Ride & Safety Testing",
          "text": "Every repair is tested to ensure smooth handling, comfort, and driving safety."
        }
      ]
    },
    "faqs": [
      {
        "q": "What are the signs that my vehicle needs suspension repair?",
        "a": "Common signs include a rough or bumpy ride, excessive bouncing, uneven tyre wear, steering instability, knocking noises, or your vehicle pulling to one side while driving. If you notice any of these issues, it’s best to have your suspension inspected."
      },
      {
        "q": "What suspension components do you repair or replace?",
        "a": "We repair and replace shock absorbers, struts, coil springs, control arms, ball joints, bushings, sway bar links, and other suspension components to restore your vehicle’s performance and safety."
      },
      {
        "q": "How long does a suspension repair take?",
        "a": "The repair time depends on the condition of your suspension system and the parts that need replacement. Most suspension repairs can be completed within a few hours, while more extensive repairs may take longer."
      },
      {
        "q": "Will suspension repair improve my vehicle's handling?",
        "a": "Yes. A properly repaired suspension system improves ride comfort, steering response, braking stability, cornering performance, and overall vehicle control, making your driving experience safer and smoother."
      },
      {
        "q": "Do you inspect the suspension system before starting repairs?",
        "a": "Absolutely. Our technicians perform a comprehensive suspension inspection using advanced diagnostic techniques to identify worn or damaged components before recommending the most effective repair solution."
      }
    ],
    "appointmentService": "Suspension Repair"
  },
  "steering-box-repair": {
    "metaDescription": "Steering Box Repair in Dubai by Ritz Auto Care — ensure precise steering control and a safer driving experience with our expert steering box repair services. We diagnose and repair steering system issues using advanced equipment and high-quality components to restore smooth, responsive handling.",
    "process": {
      "title": "Professional Steering Box Repair Services",
      "intro": "Ensure precise steering control and a safer driving experience with our expert steering box repair services. We diagnose and repair steering system issues using advanced equipment and high-quality components to restore smooth, responsive handling.",
      "image": "/images/services/home/suspension-steering-repair.webp",
      "steps": [
        {
          "title": "Complete Steering System Inspection",
          "text": "We thoroughly inspect the steering box, steering linkage, seals, and related components to accurately identify the root cause of steering problems."
        },
        {
          "title": "Steering Box Repair & Replacement",
          "text": "Our technicians repair or replace damaged steering box components to eliminate excessive play, leaks, and hard steering while restoring smooth operation."
        },
        {
          "title": "Steering Performance Testing",
          "text": "After every repair, we perform comprehensive steering and road testing to ensure accurate control, stability, and safe vehicle handling."
        }
      ]
    },
    "features": {
      "title": "Why Choose Our Steering Box Repair Service?",
      "intro": "Our experienced technicians use advanced diagnostic equipment and precision repair techniques to restore accurate steering response, improve vehicle control, and ensure a safe, comfortable driving experience.",
      "image": "/images/services/workshop/expert-car-repairs.webp",
      "items": [
        {
          "title": "Accurate Steering Diagnosis",
          "text": "We accurately detect steering box faults before repairs begin."
        },
        {
          "title": "Precision Steering Repairs",
          "text": "We repair steering components for smooth and reliable operation."
        },
        {
          "title": "Premium Replacement Parts",
          "text": "Only high-quality components are used for lasting performance."
        },
        {
          "title": "Safety & Road Testing",
          "text": "Every repair is tested to ensure precise steering and driving safety."
        }
      ]
    },
    "faqs": [
      {
        "q": "What are the signs of a faulty steering box?",
        "a": "Common signs include loose steering, difficulty turning the steering wheel, unusual noises while steering, steering fluid leaks, excessive play in the wheel, or the vehicle drifting while driving."
      },
      {
        "q": "Can a damaged steering box be repaired, or does it need replacement?",
        "a": "It depends on the condition of the steering box. Minor issues such as worn seals or internal components can often be repaired, while severely damaged steering boxes may require a complete replacement. Our technicians will recommend the most cost-effective solution."
      },
      {
        "q": "How long does a steering box repair take?",
        "a": "Most steering box repairs can be completed within a few hours. However, the repair time may vary depending on the extent of the damage and whether replacement parts are required."
      },
      {
        "q": "Will repairing the steering box improve vehicle handling?",
        "a": "Yes. A properly repaired steering box restores precise steering response, improves vehicle stability, reduces steering play, and provides a safer and more comfortable driving experience."
      },
      {
        "q": "Do you test the steering system after completing the repair?",
        "a": "Absolutely. Every steering box repair is followed by a complete steering system inspection and road test to ensure smooth steering performance, accurate wheel response, and maximum driving safety."
      }
    ],
    "appointmentService": "Steering Repair"
  },
  "fuel-system-repair": {
    "metaDescription": "Fuel System Repair in Dubai by Ritz Auto Care — keep your engine running at peak performance with our professional fuel system repair services. We diagnose and repair fuel system issues to restore engine efficiency, improve fuel economy, and ensure reliable vehicle performance.",
    "process": {
      "title": "Professional Fuel System Repair Services",
      "intro": "Keep your engine running at peak performance with our professional fuel system repair services. We diagnose and repair fuel system issues to restore engine efficiency, improve fuel economy, and ensure reliable vehicle performance.",
      "image": "/images/services/workshop/expert-car-repairs.webp",
      "steps": [
        {
          "title": "Complete Fuel System Inspection",
          "text": "We inspect the fuel pump, fuel injectors, fuel lines, fuel filter, and related components to accurately identify system faults."
        },
        {
          "title": "Fuel System Repair & Cleaning",
          "text": "Our technicians repair damaged components and clean the fuel system to restore proper fuel flow and improve engine performance."
        },
        {
          "title": "Performance Testing & Optimization",
          "text": "After repairs, we perform comprehensive testing to ensure efficient fuel delivery, smooth engine operation, and maximum driving reliability."
        }
      ]
    },
    "features": {
      "title": "Why Choose Our Fuel System Repair Service?",
      "intro": "Our fuel system specialists use advanced diagnostic equipment and premium-quality components to restore fuel efficiency, improve engine performance, and ensure dependable vehicle operation.",
      "image": "/images/services/home/engine-repair-work-blur-face.webp",
      "items": [
        {
          "title": "Advanced Fuel System Diagnostics",
          "text": "We quickly identify fuel system faults with accurate diagnostics."
        },
        {
          "title": "Injector & Fuel Line Service",
          "text": "We repair and clean fuel components for optimal fuel delivery."
        },
        {
          "title": "Premium Replacement Parts",
          "text": "We install high-quality parts for reliable, long-lasting performance."
        },
        {
          "title": "Performance & Safety Testing",
          "text": "Every repair is tested to ensure smooth engine performance and efficiency."
        }
      ]
    },
    "faqs": [
      {
        "q": "What are the signs that my vehicle needs fuel system repair?",
        "a": "Common signs include poor fuel economy, engine misfires, difficulty starting, loss of power, rough idling, hesitation during acceleration, or the check engine light turning on. These symptoms may indicate a problem within the fuel system."
      },
      {
        "q": "What components are included in a fuel system repair?",
        "a": "Our fuel system service includes inspection and repair of the fuel pump, fuel injectors, fuel filter, fuel lines, pressure regulator, and other related components to ensure proper fuel delivery."
      },
      {
        "q": "Can cleaning the fuel system improve engine performance?",
        "a": "Yes. Cleaning the fuel injectors and fuel system removes carbon deposits and contaminants, helping restore fuel efficiency, improve engine responsiveness, reduce emissions, and provide smoother acceleration."
      },
      {
        "q": "How long does a fuel system repair take?",
        "a": "The repair time depends on the issue and the components involved. Most fuel system inspections and repairs can be completed within a few hours, while major repairs may require additional time."
      },
      {
        "q": "Do you test the fuel system after completing the repair?",
        "a": "Absolutely. After every repair, we perform comprehensive fuel pressure and performance testing to verify proper fuel flow, engine efficiency, and reliable vehicle performance before returning your vehicle."
      }
    ],
    "appointmentService": "Other Service"
  },
  "wheel-alignment-wheel-balancing": {
    "metaDescription": "Wheel Alignment & Wheel Balancing in Dubai by Ritz Auto Care — ensure a smoother, safer, and more comfortable driving experience with our professional wheel alignment and wheel balancing services. Our experts use advanced computerized equipment to correct wheel angles, eliminate vibrations, extend tyre life, and improve overall vehicle handling.",
    "process": {
      "title": "Professional Wheel Alignment & Wheel Balancing Services",
      "intro": "Ensure a smoother, safer, and more comfortable driving experience with our professional wheel alignment and wheel balancing services. Our experts use advanced computerized equipment to correct wheel angles, eliminate vibrations, extend tyre life, and improve overall vehicle handling.",
      "image": "/images/services/workshop/tyre-wheel-care.webp",
      "steps": [
        {
          "title": "Computerized Wheel Alignment",
          "text": "We accurately adjust your vehicle's wheel angles to manufacturer specifications, improving steering control, tyre wear, and driving stability."
        },
        {
          "title": "Precision Wheel Balancing",
          "text": "Using advanced balancing machines, we eliminate wheel vibrations by evenly distributing tyre weight for a smoother and more comfortable ride."
        },
        {
          "title": "Tyre & Suspension Inspection",
          "text": "Our technicians inspect tyres and suspension components during the service to identify uneven wear, alignment issues, and potential safety concerns before they become costly repairs."
        }
      ]
    },
    "features": {
      "title": "Why Choose Our Wheel Alignment & Wheel Balancing Service?",
      "intro": "Our experienced technicians use advanced computerized alignment and balancing equipment to improve driving comfort, maximize tyre life, and ensure your vehicle delivers safe, smooth, and precise performance on every journey.",
      "image": "/images/services/home/service-maintenance-golf-lift.webp",
      "items": [
        {
          "title": "Computerized Alignment Technology",
          "text": "Accurate wheel alignment using advanced computerized equipment."
        },
        {
          "title": "Precision Wheel Balancing",
          "text": "Balanced wheels for a smoother, vibration-free drive."
        },
        {
          "title": "Tyre & Suspension Inspection",
          "text": "We inspect tyres and suspension for maximum safety."
        },
        {
          "title": "Improved Safety & Tyre Life",
          "text": "Proper alignment reduces tyre wear and improves control."
        }
      ]
    },
    "faqs": [
      {
        "q": "What is the difference between wheel alignment and wheel balancing?",
        "a": "Wheel alignment adjusts your vehicle’s wheel angles to the manufacturer’s specifications, while wheel balancing ensures the weight of each wheel and tyre is evenly distributed. Both services improve driving comfort, tyre life, and vehicle performance."
      },
      {
        "q": "How do I know if my vehicle needs wheel alignment or balancing?",
        "a": "Common signs include uneven tyre wear, steering pulling to one side, vibrations in the steering wheel, an off-center steering wheel, or an uncomfortable driving experience. A professional inspection can determine the required service."
      },
      {
        "q": "How often should wheel alignment and balancing be performed?",
        "a": "We recommend checking your wheel alignment every 10,000 km or whenever you replace tyres, hit a pothole, or notice handling issues. Wheel balancing should also be performed whenever new tyres are installed or if vibrations occur while driving."
      },
      {
        "q": "Does wheel alignment improve fuel efficiency?",
        "a": "Yes. Proper wheel alignment reduces rolling resistance, allowing your tyres to move more efficiently. This helps improve fuel economy while reducing unnecessary tyre wear."
      },
      {
        "q": "How long does a wheel alignment and balancing service take?",
        "a": "Most wheel alignment and wheel balancing services are completed within 45 to 90 minutes, depending on your vehicle type and whether any suspension or steering issues require additional attention."
      }
    ],
    "appointmentService": "Wheel Alignment"
  },
  "car-electronic-equipment-programing": {
    "metaDescription": "Car Electronic Equipment & Programing in Dubai by Ritz Auto Care — modern vehicles rely on advanced electronic systems for safety, comfort, and performance. Our certified technicians use professional diagnostic and programming tools to accurately diagnose, repair, update, and program your vehicle’s electronic control modules, ensuring reliable operation and peak performance.",
    "process": {
      "title": "Professional Car Electronic Equipment & Programming",
      "intro": "Modern vehicles rely on advanced electronic systems for safety, comfort, and performance. Our certified technicians use professional diagnostic and programming tools to accurately diagnose, repair, update, and program your vehicle’s electronic control modules, ensuring reliable operation and peak performance.",
      "image": "/images/services/home/computer-diagnostics-autel-amg.webp",
      "steps": [
        {
          "title": "Advanced Electronic Diagnostics",
          "text": "We perform comprehensive diagnostics to identify faults in your vehicle's electronic systems, sensors, and control modules using the latest computerized diagnostic equipment."
        },
        {
          "title": "ECU & Module Programming",
          "text": "Our specialists program, update, and configure ECUs, transmission modules, body control modules, and other electronic components to manufacturer specifications for optimal performance."
        },
        {
          "title": "Electronic System Repair & Calibration",
          "text": "We repair and calibrate essential electronic systems, including ADAS features, parking sensors, infotainment systems, key programming, and dashboard electronics to restore full functionality."
        }
      ]
    },
    "features": {
      "title": "Why Choose Our Car Electronic Equipment & Programming Service?",
      "intro": "Our expert technicians use advanced diagnostic and programming equipment to accurately repair, configure, and optimize your vehicle’s electronic systems. We ensure reliable performance, enhanced safety, and seamless integration of all electronic components.",
      "image": "/images/services/workshop/vehicle-inspection.webp",
      "items": [
        {
          "title": "Advanced Diagnostic Equipment",
          "text": "Latest diagnostic tools for accurate fault detection."
        },
        {
          "title": "Expert ECU Programming",
          "text": "Professional ECU coding and software programming services."
        },
        {
          "title": "Electronic System Calibration",
          "text": "Precise calibration for reliable electronic performance."
        },
        {
          "title": "Certified Automotive Technicians",
          "text": "Experienced specialists ensuring quality electronic repairs."
        }
      ]
    },
    "faqs": [
      {
        "q": "What is car electronic equipment and programming?",
        "a": "Car electronic equipment and programming involve diagnosing, repairing, updating, and configuring your vehicle’s electronic control modules (ECUs), sensors, infotainment systems, key programming, and other advanced electronic components to ensure they operate correctly."
      },
      {
        "q": "What are the signs that my vehicle needs electronic diagnostics?",
        "a": "Common signs include warning lights on the dashboard, engine performance issues, starting problems, malfunctioning sensors, infotainment errors, key recognition issues, or electronic features not working properly."
      },
      {
        "q": "Can you program or update my vehicle's ECU?",
        "a": "Yes. Our technicians use professional diagnostic and programming equipment to perform ECU coding, software updates, module configuration, and programming according to manufacturer specifications for a wide range of vehicle makes and models."
      },
      {
        "q": "How long does electronic diagnostics and programming take?",
        "a": "Most diagnostic and programming services are completed within 1 to 3 hours, depending on the complexity of the issue, the number of modules involved, and whether software updates or additional repairs are required."
      },
      {
        "q": "Why should I choose professional electronic programming instead of generic repair?",
        "a": "Professional programming ensures your vehicle’s electronic systems are correctly configured using specialized equipment and manufacturer-approved procedures. This improves reliability, prevents compatibility issues, and helps maintain your vehicle’s safety and performance."
      }
    ],
    "appointmentService": "Computer Diagnostics"
  },
  "transporting-towing-vehicles": {
    "metaDescription": "Transporting & Towing Vehicles in Dubai by Ritz Auto Care — whether your vehicle has broken down, been involved in an accident, or needs safe transportation, our professional towing specialists provide fast, secure, and reliable vehicle transport services. Using modern flatbed tow trucks and experienced operators, we ensure your vehicle reaches its destination safely and damage-free.",
    "process": {
      "title": "Professional Vehicle Transport & Towing Services",
      "intro": "Whether your vehicle has broken down, been involved in an accident, or needs safe transportation, our professional towing specialists provide fast, secure, and reliable vehicle transport services. Using modern flatbed tow trucks and experienced operators, we ensure your vehicle reaches its destination safely and damage-free.",
      "image": "/images/roadside/hero.webp",
      "steps": [
        {
          "title": "24/7 Emergency Vehicle Towing",
          "text": "Our rapid-response towing team is available around the clock to safely recover and transport stranded or disabled vehicles whenever you need assistance."
        },
        {
          "title": "Flatbed Vehicle Transportation",
          "text": "We use modern flatbed tow trucks to transport luxury, sports, electric, and standard vehicles safely while minimizing the risk of damage during transit."
        },
        {
          "title": "Accident Recovery & Safe Transport",
          "text": "Our trained operators carefully recover accident-damaged vehicles and transport them securely to your preferred garage, dealership, or destination with complete professionalism."
        }
      ]
    },
    "features": {
      "title": "Why Choose Our Vehicle Transport & Towing?",
      "intro": "Our professional towing team provides safe, efficient, and reliable vehicle transportation using modern flatbed tow trucks and industry-approved recovery equipment. Whether it’s an emergency breakdown or planned vehicle transport, we ensure your vehicle reaches its destination securely and on time.",
      "image": "/images/roadside/pickup-flatbed-dubai.webp",
      "items": [
        {
          "title": "24/7 Emergency Assistance",
          "text": "Fast towing support whenever and wherever you need it."
        },
        {
          "title": "Safe Flatbed Transportation",
          "text": "Secure transport with modern flatbed tow trucks."
        },
        {
          "title": "Professional Recovery Team",
          "text": "Experienced operators handle every vehicle with care."
        },
        {
          "title": "Damage-Free Vehicle Handling",
          "text": "Safe loading and transport to protect your vehicle."
        }
      ]
    },
    "faqs": [
      {
        "q": "What types of vehicles do you tow and transport?",
        "a": "We tow and transport a wide range of vehicles, including sedans, SUVs, luxury cars, sports cars, electric vehicles, vans, and light commercial vehicles using professional flatbed tow trucks."
      },
      {
        "q": "Do you provide 24/7 emergency towing services?",
        "a": "Yes. Our emergency towing team is available 24/7 to assist with vehicle breakdowns, accidents, roadside emergencies, and urgent transportation needs."
      },
      {
        "q": "Is my vehicle safe during transportation?",
        "a": "Absolutely. We use modern flatbed tow trucks, secure tie-down equipment, and trained operators to ensure your vehicle is transported safely and without unnecessary damage."
      },
      {
        "q": "Can you transport accident-damaged vehicles?",
        "a": "Yes. We specialize in safely recovering and transporting accident-damaged vehicles to your preferred repair workshop, dealership, insurance yard, or any requested destination."
      },
      {
        "q": "How long will it take for a tow truck to arrive?",
        "a": "Arrival time depends on your location and traffic conditions, but our team always dispatches the nearest available tow truck to provide fast and efficient roadside assistance."
      }
    ],
    "appointmentService": "Other Service"
  },
  "car-denting-painting": {
    "metaDescription": "Car Denting and Painting in Dubai by Ritz Auto Care — restore your vehicle’s original appearance with our expert car denting and painting services. From minor dents and scratches to complete body repairs and premium paint finishes, our skilled technicians use advanced repair techniques and high-quality automotive paints to deliver flawless, factory-quality results.",
    "process": {
      "title": "Professional Car Denting & Painting Services",
      "intro": "Restore your vehicle’s original appearance with our expert car denting and painting services. From minor dents and scratches to complete body repairs and premium paint finishes, our skilled technicians use advanced repair techniques and high-quality automotive paints to deliver flawless, factory-quality results.",
      "image": "/images/services/home/denting-painting-spray-booth.webp",
      "steps": [
        {
          "title": "Precision Dent Repair",
          "text": "Our experienced technicians remove dents, dings, and body damage using professional repair techniques, restoring your vehicle's original shape without compromising its structural integrity."
        },
        {
          "title": "Premium Car Painting",
          "text": "We use high-quality automotive paints, computerized color matching, and professional spray booths to achieve a smooth, durable, factory-quality finish that perfectly matches your vehicle."
        },
        {
          "title": "Scratch & Collision Restoration",
          "text": "From minor scratches to accident-related body damage, we provide complete body restoration services that bring your vehicle back to its original condition with exceptional attention to detail."
        }
      ]
    },
    "features": {
      "title": "Why Choose Our Car Denting & Painting Service?",
      "intro": "Our experienced body repair specialists use advanced dent repair techniques, computerized color matching, and premium automotive paints to restore your vehicle’s appearance with a flawless, factory-quality finish.",
      "image": "/images/services/home/denting-painting-booth-masked.webp",
      "items": [
        {
          "title": "Expert Dent Repair",
          "text": "Professional dent removal with precision repair techniques."
        },
        {
          "title": "Factory Color Matching",
          "text": "Accurate color matching for a seamless finish."
        },
        {
          "title": "Premium Paint Finish",
          "text": "High-quality paints for lasting shine and protection."
        },
        {
          "title": "Skilled Body Repair Technicians",
          "text": "Experienced experts delivering flawless body restoration."
        }
      ]
    },
    "faqs": [
      {
        "q": "What types of dents can you repair?",
        "a": "We repair a wide range of dents, including minor dings, parking lot dents, hail damage, and accident-related body damage. Our technicians use professional repair techniques to restore your vehicle’s original shape and appearance."
      },
      {
        "q": "Can you match my car's original paint color?",
        "a": "Yes. We use computerized color-matching technology and premium automotive paints to accurately match your vehicle’s original factory color for a seamless and consistent finish."
      },
      {
        "q": "How long does a denting and painting service take?",
        "a": "The repair time depends on the extent of the damage. Minor dent and paint repairs may take one to two days, while major body restoration or full-panel painting can take several days."
      },
      {
        "q": "Will the repaired area look like new?",
        "a": "Absolutely. Our experienced technicians use advanced body repair techniques and professional spray booths to achieve a smooth, factory-quality finish that blends perfectly with the rest of your vehicle."
      },
      {
        "q": "Do you provide complete accident body repair services?",
        "a": "Yes. We offer complete body repair services, including dent removal, panel repair, scratch removal, repainting, and collision restoration to return your vehicle to its original condition."
      }
    ],
    "appointmentService": "Other Service"
  },
  "car-upholstery": {
    "metaDescription": "Car Upholstery in Dubai by Ritz Auto Care — enhance your driving experience with our premium car upholstery services. From leather seat restoration and custom upholstery to roof lining repairs and interior refinishing, our skilled craftsmen use high-quality materials to restore comfort, style, and durability to your vehicle’s interior.",
    "process": {
      "title": "Professional Car Upholstery Services",
      "intro": "Enhance your driving experience with our premium car upholstery services. From leather seat restoration and custom upholstery to roof lining repairs and interior refinishing, our skilled craftsmen use high-quality materials to restore comfort, style, and durability to your vehicle’s interior.",
      "image": "/images/pages/our-work-gallery/work-113.webp",
      "steps": [
        {
          "title": "Leather Seat Repair & Replacement",
          "text": "We repair worn, cracked, or damaged leather seats and provide premium leather replacement services to restore your vehicle's luxurious appearance and comfort."
        },
        {
          "title": "Custom Interior Upholstery",
          "text": "Upgrade your vehicle with custom upholstery solutions, including premium leather, fabric, and stitched interior finishes tailored to your style and preferences."
        },
        {
          "title": "Roof Lining & Interior Restoration",
          "text": "Our specialists restore sagging roof liners, damaged door panels, armrests, carpets, and other interior components to give your vehicle a fresh, factory-quality look."
        }
      ]
    },
    "features": {
      "title": "Why Choose Our Car Upholstery Service?",
      "intro": "Our upholstery specialists combine premium materials, skilled craftsmanship, and precision finishing to restore and upgrade your vehicle’s interior for exceptional comfort, durability, and style.",
      "image": "/images/pages/our-work-gallery/work-147.webp",
      "items": [
        {
          "title": "Premium Upholstery Materials",
          "text": "High-quality leather and fabric for lasting comfort."
        },
        {
          "title": "Custom Interior Design",
          "text": "Customized upholstery to match your personal style."
        },
        {
          "title": "Precision Craftsmanship",
          "text": "Expert stitching with flawless finishing."
        },
        {
          "title": "Complete Interior Restoration",
          "text": "Restore seats, roof lining, doors, and carpets like new."
        }
      ]
    },
    "faqs": [
      {
        "q": "What car upholstery services do you provide?",
        "a": "We offer complete upholstery solutions, including leather seat repair and replacement, custom seat covers, roof lining repair, door panel restoration, dashboard trimming, carpet replacement, and full interior refurbishment."
      },
      {
        "q": "Can you repair damaged leather seats instead of replacing them?",
        "a": "Yes. Our technicians can repair cracks, tears, faded surfaces, and worn leather seats whenever possible. If the damage is beyond repair, we also provide premium leather replacement services."
      },
      {
        "q": "Do you offer custom upholstery designs?",
        "a": "Absolutely. We provide custom upholstery in a variety of leather, synthetic leather, and fabric materials, along with personalized stitching patterns, colors, and finishes to match your preferences."
      },
      {
        "q": "How long does a car upholstery service take?",
        "a": "The service time depends on the scope of the work. Minor seat repairs may be completed within a few hours, while complete interior upholstery or restoration projects typically require several days."
      },
      {
        "q": "Why should I choose professional car upholstery services?",
        "a": "Professional upholstery enhances your vehicle’s comfort, appearance, and resale value. Using high-quality materials and expert craftsmanship ensures a durable, factory-quality finish that lasts for years."
      }
    ],
    "appointmentService": "Other Service"
  },
  "auto-glass": {
    "metaDescription": "Auto Glass in Dubai by Ritz Auto Care — keep your vehicle safe and your visibility crystal clear with our professional auto glass services. From windshield replacement and chip repair to side and rear window installation, our technicians use premium automotive glass and precision fitting techniques for a secure, factory-quality finish.",
    "process": {
      "title": "Professional Auto Glass Services",
      "intro": "Keep your vehicle safe and your visibility crystal clear with our professional auto glass services. From windshield replacement and chip repair to side and rear window installation, our technicians use premium automotive glass and precision fitting techniques for a secure, factory-quality finish.",
      "image": "/images/services/workshop/expert-car-repairs.webp",
      "steps": [
        {
          "title": "Windshield Repair & Replacement",
          "text": "We repair minor chips and cracks or replace damaged windshields using high-quality automotive glass to restore structural strength and driving visibility."
        },
        {
          "title": "Side & Rear Window Replacement",
          "text": "Our experts replace broken or damaged side and rear windows with precision-fitted automotive glass, ensuring a perfect seal and long-lasting durability."
        },
        {
          "title": "Professional Glass Installation",
          "text": "Using industry-approved tools and premium adhesives, we install automotive glass with exceptional accuracy to ensure safety, weather protection, and factory-quality performance."
        }
      ]
    },
    "features": {
      "title": "Why Choose Our Auto Glass Service?",
      "intro": "Our certified technicians use premium automotive glass, advanced installation techniques, and industry-approved adhesives to ensure maximum safety, perfect fitment, and long-lasting durability for every vehicle.",
      "image": "/images/services/home/accident-body-bmw-bumper.webp",
      "items": [
        {
          "title": "Premium Automotive Glass",
          "text": "High-quality glass for safety and durability."
        },
        {
          "title": "Precision Installation",
          "text": "Accurate fitting with professional tools."
        },
        {
          "title": "Fast & Reliable Service",
          "text": "Quick repairs to get you back on the road."
        },
        {
          "title": "Safe & Leak-Free Finish",
          "text": "Secure sealing for lasting protection."
        }
      ]
    },
    "faqs": [
      {
        "q": "Do you repair cracked windshields or replace them?",
        "a": "Yes. We repair small chips and minor cracks whenever possible. If the damage affects the structural integrity or driver’s visibility, we recommend a complete windshield replacement."
      },
      {
        "q": "What types of auto glass do you replace?",
        "a": "We replace all types of automotive glass, including windshields, side windows, rear windows, quarter glass, and other vehicle glass using premium-quality materials."
      },
      {
        "q": "How long does an auto glass replacement take?",
        "a": "Most windshield and window replacements are completed within 1–2 hours. Adhesive curing times may vary, and our technicians will advise you when your vehicle is safe to drive."
      },
      {
        "q": "Do you use high-quality automotive glass?",
        "a": "Absolutely. We use premium automotive glass and industry-approved adhesives to ensure a precise fit, maximum safety, durability, and long-lasting performance."
      },
      {
        "q": "Why should I repair a damaged windshield quickly?",
        "a": "Even a small chip or crack can spread due to temperature changes, road vibrations, or impacts. Prompt repair helps maintain your vehicle’s structural strength, improves visibility, and prevents more expensive replacements."
      }
    ],
    "appointmentService": "Other Service"
  }
};
