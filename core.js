/**
 * MedTrack Pro — Shared Core Engine (v8 — All-India Network, Dynamic Floors/Rooms, One-Click Empty & Fake Account Blocker)
 * Used by both:
 *  - index.html    (Patient / Family Mobile App & PWA/APK)
 *  - hospital.html (Hospital Staff Admin Website at /hospital)
 */

window.HOSPITALS = [
  // KARNATAKA (Davanagere + Bengaluru + Mysuru + Hubballi)
  {
    id: "bapuji",
    name: "Bapuji Hospital",
    city: "Davanagere",
    state: "Karnataka",
    address: "Bapuji Hospital Road, MCC 'B' Block, Davanagere, Karnataka 577004",
    phone: "+91 8192-231212",
    type: "Teaching & Multi-Specialty",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Bapuji+Hospital+MCC+B+Block+Davanagere+Karnataka",
    rates: { general: 800, personal: 3200, icu: 5500 }
  },
  {
    id: "ssims",
    name: "SSIMS–SPARSH Hospital",
    city: "Davanagere",
    state: "Karnataka",
    address: "NH 48, SOG Colony, Shri Ramanagara, Davanagere, Karnataka 577003",
    phone: "+91 8192-266300",
    type: "Super Specialty & Trauma",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=SSIMS+SPARSH+Hospital+Davanagere+Karnataka",
    rates: { general: 1200, personal: 4500, icu: 7500 }
  },
  {
    id: "narayana_dvg",
    name: "SS Narayana Health Super Specialty",
    city: "Davanagere",
    state: "Karnataka",
    address: "NH 4 Bypass Road, Jnanashankara, Davanagere, Karnataka 577005",
    phone: "+91 8192-266055",
    type: "Cardiac & Super Specialty",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=SS+Narayana+Heart+Centre+Davanagere+Karnataka",
    rates: { general: 1400, personal: 5000, icu: 8500 }
  },
  {
    id: "chigateri",
    name: "Chigateri District Hospital",
    city: "Davanagere",
    state: "Karnataka",
    address: "Chigateri General Hospital Rd, MCC B Block, Davanagere, Karnataka 577004",
    phone: "+91 8192-259050",
    type: "Government District Hospital",
    defaultFloors: 2,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Chigateri+District+Hospital+Davanagere+Karnataka",
    rates: { general: 250, personal: 1200, icu: 2000 }
  },
  {
    id: "vishwas",
    name: "Vishwas Super Speciality Hospital",
    city: "Davanagere",
    state: "Karnataka",
    address: "Vidyanagar, Davanagere, Karnataka 577005",
    phone: "+91 8192-244555",
    type: "Multi-Specialty Hospital",
    defaultFloors: 2,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Vishwas+Super+Speciality+Hospital+Vidyanagar+Davanagere",
    rates: { general: 1000, personal: 3800, icu: 6200 }
  },
  {
    id: "citycentral",
    name: "City Central Hospital",
    city: "Davanagere",
    state: "Karnataka",
    address: "No. 17, Akkamahadevi Road, PJ Extension, Davanagere, Karnataka 577002",
    phone: "+91 8192-253717",
    type: "General & Emergency Care",
    defaultFloors: 2,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=City+Central+Hospital+PJ+Extension+Davanagere",
    rates: { general: 900, personal: 3500, icu: 5800 }
  },
  {
    id: "manipal_blr",
    name: "Manipal Hospital Old Airport Road",
    city: "Bengaluru",
    state: "Karnataka",
    address: "98, HAL Old Airport Rd, Kodihalli, Bengaluru, Karnataka 560017",
    phone: "+91 80-25024444",
    type: "Quaternary Multi-Specialty",
    defaultFloors: 4,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Manipal+Hospital+Old+Airport+Road+Bengaluru",
    rates: { general: 2200, personal: 7500, icu: 12000 }
  },
  {
    id: "narayana_blr",
    name: "Narayana Health City",
    city: "Bengaluru",
    state: "Karnataka",
    address: "258/A, Bommasandra Industrial Area, Hosur Rd, Bengaluru, Karnataka 560099",
    phone: "+91 80-71222222",
    type: "Cardiac & Multi-Specialty",
    defaultFloors: 4,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Narayana+Health+City+Bommasandra+Bengaluru",
    rates: { general: 1800, personal: 6200, icu: 10500 }
  },
  {
    id: "jss_mysuru",
    name: "JSS Hospital",
    city: "Mysuru",
    state: "Karnataka",
    address: "Mahatma Gandhi Rd, Agrahara, Mysuru, Karnataka 570004",
    phone: "+91 821-2335555",
    type: "Teaching & Multi-Specialty",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=JSS+Hospital+MG+Road+Mysuru+Karnataka",
    rates: { general: 700, personal: 2800, icu: 5000 }
  },
  {
    id: "kims_hubballi",
    name: "KIMS Medical College Hospital",
    city: "Hubballi",
    state: "Karnataka",
    address: "PB Road, Vidyanagar, Hubballi, Karnataka 580022",
    phone: "+91 836-2370057",
    type: "Government Teaching Hospital",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=KIMS+Hospital+Vidyanagar+Hubballi+Karnataka",
    rates: { general: 300, personal: 1400, icu: 2400 }
  },

  // DELHI NCR
  {
    id: "aiims_delhi",
    name: "AIIMS New Delhi",
    city: "New Delhi",
    state: "Delhi",
    address: "Sri Aurobindo Marg, Ansari Nagar, New Delhi 110029",
    phone: "+91 11-26588500",
    type: "Central Government Apex Institute",
    defaultFloors: 4,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=AIIMS+New+Delhi+Ansari+Nagar",
    rates: { general: 200, personal: 1500, icu: 2500 }
  },
  {
    id: "safdarjung_delhi",
    name: "Safdarjung Hospital",
    city: "New Delhi",
    state: "Delhi",
    address: "Ansari Nagar West, Ring Road, New Delhi 110029",
    phone: "+91 11-26730000",
    type: "Central Government Hospital",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Safdarjung+Hospital+New+Delhi",
    rates: { general: 200, personal: 1200, icu: 2000 }
  },
  {
    id: "medanta_ggn",
    name: "Medanta – The Medicity",
    city: "Gurugram",
    state: "Haryana",
    address: "CH Baktawar Singh Rd, Sector 38, Gurugram, Haryana 122001",
    phone: "+91 124-4141414",
    type: "Super Specialty & Robotic Care",
    defaultFloors: 4,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Medanta+The+Medicity+Sector+38+Gurugram",
    rates: { general: 2500, personal: 8500, icu: 14000 }
  },

  // MAHARASHTRA
  {
    id: "kokilaben_bom",
    name: "Kokilaben Dhirubhai Ambani Hospital",
    city: "Mumbai",
    state: "Maharashtra",
    address: "Rao Saheb Achutrao Patwardhan Marg, Four Bungalows, Andheri West, Mumbai 400053",
    phone: "+91 22-42696969",
    type: "Quaternary Multi-Specialty",
    defaultFloors: 4,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kokilaben+Dhirubhai+Ambani+Hospital+Mumbai",
    rates: { general: 2600, personal: 9000, icu: 14500 }
  },
  {
    id: "lilavati_bom",
    name: "Lilavati Hospital & Research Centre",
    city: "Mumbai",
    state: "Maharashtra",
    address: "A-791, Bandra Reclamation, Bandra West, Mumbai, Maharashtra 400050",
    phone: "+91 22-26751000",
    type: "Multi-Specialty Trust Hospital",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Lilavati+Hospital+Bandra+West+Mumbai",
    rates: { general: 2200, personal: 7800, icu: 12500 }
  },
  {
    id: "rubyhall_pune",
    name: "Ruby Hall Clinic",
    city: "Pune",
    state: "Maharashtra",
    address: "40, Sassoon Road, Sangamvadi, Pune, Maharashtra 411001",
    phone: "+91 20-66455100",
    type: "Multi-Specialty & Trauma",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Ruby+Hall+Clinic+Sassoon+Road+Pune",
    rates: { general: 1600, personal: 5500, icu: 9500 }
  },

  // TAMIL NADU
  {
    id: "apollo_chn",
    name: "Apollo Hospitals Greams Road",
    city: "Chennai",
    state: "Tamil Nadu",
    address: "21, Greams Lane, Off Greams Road, Chennai, Tamil Nadu 600006",
    phone: "+91 44-28293333",
    type: "Super Specialty Flagship",
    defaultFloors: 4,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Apollo+Hospitals+Greams+Road+Chennai",
    rates: { general: 2000, personal: 7200, icu: 11500 }
  },
  {
    id: "cmc_vellore",
    name: "Christian Medical College (CMC) Hospital",
    city: "Vellore",
    state: "Tamil Nadu",
    address: "Ida Scudder Road, Vellore, Tamil Nadu 632004",
    phone: "+91 416-2281000",
    type: "Teaching & Research Hospital",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=CMC+Hospital+Vellore+Tamil+Nadu",
    rates: { general: 500, personal: 2600, icu: 4800 }
  },
  {
    id: "psg_cbe",
    name: "PSG Hospitals",
    city: "Coimbatore",
    state: "Tamil Nadu",
    address: "Avinashi Road, Peelamedu, Coimbatore, Tamil Nadu 641004",
    phone: "+91 422-2570170",
    type: "Teaching & Multi-Specialty",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=PSG+Hospitals+Peelamedu+Coimbatore",
    rates: { general: 900, personal: 3400, icu: 6000 }
  },

  // TELANGANA & ANDHRA PRADESH
  {
    id: "yashoda_hyd",
    name: "Yashoda Hospitals Somajiguda",
    city: "Hyderabad",
    state: "Telangana",
    address: "Raj Bhavan Rd, Somajiguda, Hyderabad, Telangana 500082",
    phone: "+91 40-45674567",
    type: "Super Specialty Hospital",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Yashoda+Hospitals+Somajiguda+Hyderabad",
    rates: { general: 1600, personal: 5800, icu: 9800 }
  },
  {
    id: "kims_hyd",
    name: "KIMS Hospitals Secunderabad",
    city: "Hyderabad",
    state: "Telangana",
    address: "1-8-31/1, Minister Rd, Secunderabad, Telangana 500003",
    phone: "+91 40-44885000",
    type: "Multi-Specialty & Transplant",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=KIMS+Hospitals+Secunderabad+Hyderabad",
    rates: { general: 1500, personal: 5200, icu: 9000 }
  },
  {
    id: "apollo_vizag",
    name: "Apollo Hospitals Health City",
    city: "Visakhapatnam",
    state: "Andhra Pradesh",
    address: "Arilova, Chinagadili, Visakhapatnam, Andhra Pradesh 530040",
    phone: "+91 891-2727272",
    type: "Multi-Specialty Hospital",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Apollo+Hospitals+Health+City+Visakhapatnam",
    rates: { general: 1200, personal: 4200, icu: 7500 }
  },

  // WEST BENGAL
  {
    id: "apollo_kol",
    name: "Apollo Multispeciality Hospitals",
    city: "Kolkata",
    state: "West Bengal",
    address: "58, Canal Circular Road, Kadapara, Kolkata, West Bengal 700054",
    phone: "+91 33-23203040",
    type: "Super Specialty Hospital",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Apollo+Multispeciality+Hospitals+Kolkata",
    rates: { general: 1700, personal: 6000, icu: 9500 }
  },

  // GUJARAT
  {
    id: "zydus_amd",
    name: "Zydus Hospitals",
    city: "Ahmedabad",
    state: "Gujarat",
    address: "Zydus Hospitals Road, S.G. Highway, Thaltej, Ahmedabad, Gujarat 380054",
    phone: "+91 79-66190201",
    type: "Super Specialty Hospital",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Zydus+Hospitals+SG+Highway+Ahmedabad",
    rates: { general: 1500, personal: 5200, icu: 8800 }
  },

  // RAJASTHAN
  {
    id: "sms_jaipur",
    name: "SMS Medical College & Hospital",
    city: "Jaipur",
    state: "Rajasthan",
    address: "JLN Marg, Ashok Nagar, Jaipur, Rajasthan 302004",
    phone: "+91 141-2518380",
    type: "Government Teaching Hospital",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=SMS+Hospital+JLN+Marg+Jaipur",
    rates: { general: 250, personal: 1300, icu: 2200 }
  },

  // UTTAR PRADESH
  {
    id: "sgpgi_lko",
    name: "SGPGI Super Specialty Hospital",
    city: "Lucknow",
    state: "Uttar Pradesh",
    address: "Raebareli Road, Lucknow, Uttar Pradesh 226014",
    phone: "+91 522-2494000",
    type: "Government Super Specialty",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=SGPGI+Hospital+Raebareli+Road+Lucknow",
    rates: { general: 400, personal: 1800, icu: 3200 }
  },

  // KERALA
  {
    id: "amrita_kochi",
    name: "Amrita Hospital",
    city: "Kochi",
    state: "Kerala",
    address: "Ponekkara, AIMS P.O., Kochi, Kerala 682041",
    phone: "+91 484-2851234",
    type: "Quaternary Teaching Hospital",
    defaultFloors: 4,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Amrita+Hospital+Ponekkara+Kochi",
    rates: { general: 1100, personal: 4200, icu: 7200 }
  },

  // CHANDIGARH / PUNJAB
  {
    id: "pgimer_chd",
    name: "PGIMER Chandigarh",
    city: "Chandigarh",
    state: "Chandigarh",
    address: "Madhya Marg, Sector 12, Chandigarh 160012",
    phone: "+91 172-2747585",
    type: "Central Government Apex Hospital",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=PGIMER+Sector+12+Chandigarh",
    rates: { general: 250, personal: 1400, icu: 2500 }
  },

  // MADHYA PRADESH
  {
    id: "bombay_indore",
    name: "Bombay Hospital Indore",
    city: "Indore",
    state: "Madhya Pradesh",
    address: "Eastern Ring Road, Vijay Nagar, Indore, Madhya Pradesh 452010",
    phone: "+91 731-2558866",
    type: "Multi-Specialty Trust Hospital",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Bombay+Hospital+Vijay+Nagar+Indore",
    rates: { general: 1100, personal: 4000, icu: 6800 }
  },

  // BIHAR
  {
    id: "aiims_patna",
    name: "AIIMS Patna",
    city: "Patna",
    state: "Bihar",
    address: "Phulwari Sharif, Patna, Bihar 801507",
    phone: "+91 612-2451070",
    type: "Central Government Hospital",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=AIIMS+Patna+Phulwari+Sharif",
    rates: { general: 200, personal: 1200, icu: 2200 }
  },

  // ODISHA
  {
    id: "aiims_bbsr",
    name: "AIIMS Bhubaneswar",
    city: "Bhubaneswar",
    state: "Odisha",
    address: "Sijua, Patrapada, Bhubaneswar, Odisha 751019",
    phone: "+91 674-2476789",
    type: "Central Government Hospital",
    defaultFloors: 3,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=AIIMS+Bhubaneswar+Odisha",
    rates: { general: 200, personal: 1200, icu: 2200 }
  },

  // ASSAM
  {
    id: "gmch_guwahati",
    name: "Gauhati Medical College & Hospital",
    city: "Guwahati",
    state: "Assam",
    address: "Bhangagarh, Guwahati, Assam 781032",
    phone: "+91 361-2529457",
    type: "Government Teaching Hospital",
    defaultFloors: 2,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Gauhati+Medical+College+Hospital+Guwahati",
    rates: { general: 250, personal: 1200, icu: 2000 }
  }
];

window.AMENITIES = {
  general: ["Shared Ward", "24/7 Nursing Station", "Central Oxygen Point", "Visitor Chair"],
  personal: ["Private AC Room", "Attached Washroom", "Attendant Sofa Bed", "TV & Wi-Fi", "Dedicated Nurse Call"],
  icu: ["Multipara Monitor", "Ventilator Ready", "Central Oxygen & Suction", "1:2 ICU Nursing", "24/7 Intensivist"]
};

const SAMPLE_PATIENTS = ["Aarav Sharma", "Lakshmi Devi", "Mohammed Irfan", "Sunita Patil", "Basavaraj Naik", "Priya Deshpande", "Raghavendra M.", "Meenakshi Kulkarni", "Syed Salman", "Deepa Hegde", "Naveen Kumar", "Anitha Shetty"];
const SAMPLE_CONDITIONS = ["Viral Fever", "Post-Op Recovery", "Orthopedic Care", "Respiratory Observation", "Cardiac Monitoring", "Dengue Recovery"];

window.STORAGE_KEY = "medtrack_pro_india_v8";
window.ACCOUNTS_KEY = "medtrack_pro_accounts_v8";
window.FB_CFG_KEY = "medtrack_pro_firebase_cfg";

window.appData = {};
window.accountsData = { staff: [], patients: [], blockedPhones: [] };
window.syncChannel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("medtrack_pro_sync") : null;
window.fsDb = null;
window.fsMods = null;
window.fbAuth = null;
window.fbAuthMods = null;
window.recaptchaVerifier = null;
window.cloudEnabled = false;

window.getHosp = function(id) {
  return window.HOSPITALS.find(h => h.id === id) || window.HOSPITALS[0];
};

window.getAllStates = function() {
  return Array.from(new Set(window.HOSPITALS.map(h => h.state))).sort();
};

window.buildDefaultLayout = function(h) {
  const floorCount = h.defaultFloors || 3;
  const floors = [];
  for (let floor = 1; floor <= floorCount; floor++) {
    const rooms = [];
    for (let r = 1; r <= 10; r++) {
      const roomNumber = `${floor}${String(r).padStart(2, "0")}`;
      const roomType = r <= 6 ? "general" : (r <= 9 ? "personal" : "icu");
      const wardName = roomType === "general"
        ? `Floor ${floor} General Ward`
        : (roomType === "personal" ? `Floor ${floor} Personal Private` : `Floor ${floor} Semi-Private / ICU`);
      const bedCount = roomType === "general" ? 10 : (roomType === "personal" ? 1 : 5);
      rooms.push({
        roomNumber,
        roomType,
        wardName,
        bedCount,
        dailyRate: h.rates[roomType]
      });
    }
    floors.push({ floor, rooms });
  }
  return { floors };
};

window.generateHospital = function(h) {
  const layout = window.buildDefaultLayout(h);
  const beds = [];
  let seed = h.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const rand = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };

  layout.floors.forEach(fl => {
    fl.rooms.forEach(rm => {
      for (let b = 1; b <= rm.bedCount; b++) {
        const bedCode = `R${rm.roomNumber}-B${b}`;
        const p = rand();
        let status = "available", patient = null;
        if (p < 0.30) {
          status = "occupied";
          const days = Math.floor(rand() * 4) + 1;
          const extra = Math.floor(rand() * 3) * 400;
          patient = {
            name: SAMPLE_PATIENTS[Math.floor(rand() * SAMPLE_PATIENTS.length)],
            age: Math.floor(rand() * 55) + 18,
            phone: "98" + String(Math.floor(10000000 + rand() * 89999999)),
            condition: SAMPLE_CONDITIONS[Math.floor(rand() * SAMPLE_CONDITIONS.length)],
            days,
            extraCharges: extra ? [{ desc: "Labs & Medicines", amount: extra }] : [],
            paidAmount: Math.round(rm.dailyRate * days * 0.5)
          };
        } else if (p < 0.34) {
          status = "cleaning";
        }
        beds.push({
          id: `${h.id}_${bedCode}`,
          hospitalId: h.id,
          floor: fl.floor,
          roomNumber: rm.roomNumber,
          roomType: rm.roomType,
          wardName: rm.wardName,
          bedNumber: `B${b}`,
          bedCode,
          dailyRate: rm.dailyRate,
          status,
          patient
        });
      }
    });
  });

  return {
    hospitalId: h.id,
    layout,
    beds,
    bookings: [],
    invoices: [],
    logs: [
      {
        time: new Date().toLocaleString(),
        staff: "SYSTEM",
        role: "System",
        action: `Initialized ${layout.floors.length} floors (${beds.length} beds) for ${h.name}`
      }
    ]
  };
};

window.getHospitalFloors = function(hId) {
  const data = window.appData[hId];
  if (data && data.layout && Array.isArray(data.layout.floors) && data.layout.floors.length) {
    return data.layout.floors.map(f => f.floor).sort((a, b) => a - b);
  }
  const set = new Set((data?.beds || []).map(b => b.floor));
  return Array.from(set).sort((a, b) => a - b);
};

window.syncBedsFromLayout = function(hId) {
  const data = window.appData[hId];
  if (!data || !data.layout || !Array.isArray(data.layout.floors)) return;
  const oldMap = {};
  (data.beds || []).forEach(b => { oldMap[b.id] = b; });

  const newBeds = [];
  data.layout.floors.sort((a, b) => a.floor - b.floor).forEach(fl => {
    fl.rooms.forEach(rm => {
      const count = Math.max(1, Math.min(30, Number(rm.bedCount || 1)));
      rm.bedCount = count;
      for (let b = 1; b <= count; b++) {
        const bedCode = `R${rm.roomNumber}-B${b}`;
        const id = `${hId}_${bedCode}`;
        const existing = oldMap[id];
        if (existing) {
          existing.floor = fl.floor;
          existing.roomNumber = rm.roomNumber;
          existing.roomType = rm.roomType;
          existing.wardName = rm.wardName;
          existing.dailyRate = Number(rm.dailyRate);
          newBeds.push(existing);
        } else {
          newBeds.push({
            id,
            hospitalId: hId,
            floor: fl.floor,
            roomNumber: rm.roomNumber,
            roomType: rm.roomType,
            wardName: rm.wardName,
            bedNumber: `B${b}`,
            bedCode,
            dailyRate: Number(rm.dailyRate),
            status: "available",
            patient: null
          });
        }
      }
    });
  });

  data.beds = newBeds;
};

window.loadData = function() {
  try { window.appData = JSON.parse(localStorage.getItem(window.STORAGE_KEY) || "{}"); } catch { window.appData = {}; }
  let changed = false;
  window.HOSPITALS.forEach(h => {
    if (!window.appData[h.id] || !Array.isArray(window.appData[h.id].beds) || !window.appData[h.id].layout) {
      window.appData[h.id] = window.generateHospital(h);
      changed = true;
    }
    if (!Array.isArray(window.appData[h.id].bookings)) { window.appData[h.id].bookings = []; changed = true; }
    if (!Array.isArray(window.appData[h.id].invoices)) { window.appData[h.id].invoices = []; changed = true; }
    if (!Array.isArray(window.appData[h.id].logs)) { window.appData[h.id].logs = []; changed = true; }
  });
  if (changed) localStorage.setItem(window.STORAGE_KEY, JSON.stringify(window.appData));

  try {
    const parsedAcc = JSON.parse(localStorage.getItem(window.ACCOUNTS_KEY) || "null");
    if (parsedAcc && Array.isArray(parsedAcc.staff) && Array.isArray(parsedAcc.patients)) {
      if (!Array.isArray(parsedAcc.blockedPhones)) parsedAcc.blockedPhones = [];
      window.accountsData = parsedAcc;
    } else {
      // Migrate older v3 accounts if present
      const legacy = JSON.parse(localStorage.getItem("medtrack_pro_accounts_v3") || "null");
      if (legacy && Array.isArray(legacy.staff) && Array.isArray(legacy.patients)) {
        window.accountsData = { staff: legacy.staff, patients: legacy.patients, blockedPhones: [] };
        localStorage.setItem(window.ACCOUNTS_KEY, JSON.stringify(window.accountsData));
      } else {
        window.accountsData = { staff: [], patients: [], blockedPhones: [] };
      }
    }
  } catch {
    window.accountsData = { staff: [], patients: [], blockedPhones: [] };
  }
};

window.saveHospital = async function(hId) {
  localStorage.setItem(window.STORAGE_KEY, JSON.stringify(window.appData));
  if (window.syncChannel) window.syncChannel.postMessage({ type: "SYNC", hospitalId: hId });
  if (window.cloudEnabled && window.fsDb && window.fsMods) {
    try { await window.fsMods.setDoc(window.fsMods.doc(window.fsDb, "hospitals", hId), window.appData[hId]); } catch (e) { console.warn(e); }
  }
};

window.saveAccounts = async function() {
  localStorage.setItem(window.ACCOUNTS_KEY, JSON.stringify(window.accountsData));
  if (window.syncChannel) window.syncChannel.postMessage({ type: "SYNC" });
  if (window.cloudEnabled && window.fsDb && window.fsMods) {
    try { await window.fsMods.setDoc(window.fsMods.doc(window.fsDb, "system", "accounts"), window.accountsData); } catch (e) { console.warn(e); }
  }
};

// ==================== DIRECT FAKE ACCOUNT BLOCK SYSTEM ====================
window.isPhoneBlocked = function(phone) {
  const clean = window.normalizePhone(phone);
  if (!clean) return false;
  if ((window.accountsData.blockedPhones || []).some(b => window.normalizePhone(b.phone) === clean)) return true;
  if ((window.accountsData.patients || []).some(p => window.normalizePhone(p.phone) === clean && p.blocked)) return true;
  return false;
};

window.getPhoneBlockReason = function(phone) {
  const clean = window.normalizePhone(phone);
  const bl = (window.accountsData.blockedPhones || []).find(b => window.normalizePhone(b.phone) === clean);
  if (bl) return bl.reason || "Blocked by Hospital Admin (Fake/Spam Account)";
  const p = (window.accountsData.patients || []).find(x => window.normalizePhone(x.phone) === clean && x.blocked);
  if (p) return p.blockReason || "Blocked by Hospital Admin (Fake/Spam Account)";
  return "";
};

window.isStaffBlocked = function(acc) {
  if (!acc) return false;
  if (acc.blocked) return true;
  return (window.accountsData.blockedPhones || []).some(b => window.normalizePhone(b.phone) === window.normalizePhone(acc.phone));
};

window.hashPassword = async function(plain, salt) {
  const text = `${salt}::${plain}::medtrack_pro_v5`;
  if (window.crypto && window.crypto.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
  }
  return "fb_" + (h >>> 0).toString(16);
};

window.initFirebaseIfConfigured = async function(onUpdate) {
  let cfg = null;
  try { cfg = JSON.parse(localStorage.getItem(window.FB_CFG_KEY) || "null"); } catch {}
  if (!cfg || !cfg.apiKey || !cfg.projectId) return;
  try {
    const appMod = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
    const fsMod = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");
    const authMod = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js");
    const fbApp = appMod.getApps().length ? appMod.getApps()[0] : appMod.initializeApp(cfg);
    window.fsDb = fsMod.getFirestore(fbApp);
    window.fsMods = fsMod;
    window.fbAuth = authMod.getAuth(fbApp);
    window.fbAuth.useDeviceLanguage();
    window.fbAuthMods = authMod;
    window.cloudEnabled = true;

    const lbl = document.getElementById("sync-label");
    const dot = document.getElementById("sync-dot");
    if (lbl) lbl.textContent = "Firebase Live + Real SMS";
    if (dot) dot.className = "w-2 h-2 rounded-full bg-sky-400 animate-pulse";

    window.HOSPITALS.forEach(h => {
      const ref = fsMod.doc(window.fsDb, "hospitals", h.id);
      fsMod.onSnapshot(ref, snap => {
        if (snap.exists()) {
          const d = snap.data();
          if (d && Array.isArray(d.beds) && d.layout) {
            window.appData[h.id] = d;
            if (!Array.isArray(window.appData[h.id].bookings)) window.appData[h.id].bookings = [];
            localStorage.setItem(window.STORAGE_KEY, JSON.stringify(window.appData));
            if (typeof onUpdate === "function") onUpdate();
          }
        } else {
          fsMod.setDoc(ref, window.appData[h.id]).catch(() => {});
        }
      });
    });

    const accRef = fsMod.doc(window.fsDb, "system", "accounts");
    fsMod.onSnapshot(accRef, snap => {
      if (snap.exists()) {
        const d = snap.data();
        if (d && Array.isArray(d.staff) && Array.isArray(d.patients)) {
          if (!Array.isArray(d.blockedPhones)) d.blockedPhones = [];
          window.accountsData = d;
          localStorage.setItem(window.ACCOUNTS_KEY, JSON.stringify(window.accountsData));
          if (typeof onUpdate === "function") onUpdate();
        }
      } else {
        fsMod.setDoc(accRef, window.accountsData).catch(() => {});
      }
    });
  } catch (e) {
    console.warn("Firebase fallback to Local Sync:", e);
  }
};

window.togglePass = function(inputId, btn) {
  const el = document.getElementById(inputId);
  if (!el) return;
  const isPass = el.type === "password";
  el.type = isPass ? "text" : "password";
  btn.innerHTML = isPass ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
};

window.showModal = function(title, html) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = html;
  document.getElementById("app-modal").classList.remove("hidden");
};

window.closeModal = function() {
  document.getElementById("app-modal").classList.add("hidden");
};

let _tTimer = null;
window.toast = function(msg) {
  const el = document.getElementById("app-toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(_tTimer);
  _tTimer = setTimeout(() => el.classList.add("hidden"), 3400);
};

window.openCloudModal = function(onConnected) {
  const existing = localStorage.getItem(window.FB_CFG_KEY) || "";
  window.showModal("24/7 Cloud Sync & Real SMS OTP (Firebase)", `
    <div class="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-900 mb-3 space-y-1">
      <div class="font-bold"><i class="fa-solid fa-comment-sms mr-1"></i>Enable Genuine SMS OTP in Firebase Console:</div>
      <div>1. Go to <strong>Authentication → Sign-in method → Phone</strong> and turn it <strong>ON</strong>.</div>
      <div>2. Go to <strong>Authentication → Settings → Authorized domains</strong> and add your Vercel domain.</div>
      <div>3. Paste your Firebase Web App config JSON below and click <strong>Save &amp; Connect</strong>.</div>
    </div>
    <textarea id="fb-json" rows="6" class="w-full p-3 text-xs font-mono border border-slate-300 rounded-xl" placeholder='{"apiKey":"...","authDomain":"...","projectId":"...","appId":"..."}'>${existing}</textarea>
    <div class="flex justify-end gap-2 mt-3">
      <button onclick="localStorage.removeItem(window.FB_CFG_KEY);location.reload();" class="border px-3 py-2 text-xs font-bold rounded-xl">Reset to Local</button>
      <button onclick="saveCloudCfg()" class="bg-teal-700 text-white px-4 py-2 text-xs font-bold rounded-xl">Save & Connect</button>
    </div>
  `);
  window._onCloudConnected = onConnected;
};

window.saveCloudCfg = function() {
  try {
    const parsed = JSON.parse(document.getElementById("fb-json").value.trim());
    if (!parsed.apiKey || !parsed.projectId) throw new Error();
    localStorage.setItem(window.FB_CFG_KEY, JSON.stringify(parsed, null, 2));
    window.closeModal();
    window.toast("Connecting to Firebase...");
    window.initFirebaseIfConfigured(window._onCloudConnected);
  } catch {
    window.toast("Invalid Firebase JSON config.");
  }
};

// ==================== AUTOMATIC 3-TIER REAL-TIME SMS OTP ENGINE ====================
window.generateLocalOTP = function() {
  if (window.crypto && window.crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return String(100000 + (arr[0] % 900000));
  }
  return String(Math.floor(100000 + Math.random() * 900000));
};

window.formatFirebaseOtpError = function(err) {
  const code = (err && err.code) || "";
  if (code === "auth/invalid-verification-code") {
    return "Incorrect 6-digit OTP code. Please check your SMS and try again.";
  }
  if (code === "auth/code-expired") {
    return "This OTP has expired. Please click Resend OTP.";
  }
  if (code === "auth/too-many-requests") {
    return "Too many OTP requests to this number. Please wait a few minutes.";
  }
  return (err && err.message) ? err.message : "OTP verification failed. Please try again.";
};

window.sendAutoOTP = async function(phone10, containerId) {
  const clean10 = window.normalizePhone(phone10);
  if (clean10.length !== 10) {
    throw new Error("Please enter a valid 10-digit Indian mobile number.");
  }

  // 1. Firebase Phone Auth (Real SMS)
  if (window.fbAuth && window.fbAuthMods) {
    try {
      const e164 = "+91" + clean10;
      if (window.recaptchaVerifier) {
        try { window.recaptchaVerifier.clear(); } catch {}
        window.recaptchaVerifier = null;
      }
      const container = document.getElementById(containerId);
      if (container) container.innerHTML = "";

      window.recaptchaVerifier = new window.fbAuthMods.RecaptchaVerifier(
        window.fbAuth,
        containerId,
        { size: "invisible" }
      );
      const confirmationResult = await window.fbAuthMods.signInWithPhoneNumber(
        window.fbAuth,
        e164,
        window.recaptchaVerifier
      );
      return {
        engine: "firebase",
        mode: "live_sms",
        provider: "Firebase SMS",
        phone: clean10,
        confirmationResult,
        expiresAt: Date.now() + 180000
      };
    } catch (fbErr) {
      console.warn("Firebase SMS unavailable, auto-switching to Vercel API:", fbErr.code || fbErr.message);
    }
  }

  // 2. Vercel Serverless API (/api/send-otp)
  if (location.protocol === "http:" || location.protocol === "https:") {
    try {
      const res = await fetch("/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: clean10 })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.success) {
          return {
            engine: "vercel_api",
            mode: data.mode || "live_sms",
            provider: data.provider || "SMS API",
            phone: clean10,
            token: data.token,
            demoOtp: data.demoOtp || null,
            expiresAt: data.expiresAt || (Date.now() + 180000)
          };
        }
      }
    } catch (apiErr) {
      console.warn("Vercel API unavailable, falling back to local OTP:", apiErr.message);
    }
  }

  // 3. Offline / Local Fallback
  const localOtp = window.generateLocalOTP();
  return {
    engine: "local",
    mode: "local_demo",
    provider: "Local Auto-OTP",
    phone: clean10,
    demoOtp: localOtp,
    expiresAt: Date.now() + 180000
  };
};

window.verifyAutoOTP = async function(otpSession, code6) {
  const code = String(code6 || "").trim();
  if (!otpSession) throw new Error("Please click 'Send OTP' first.");
  if (Date.now() > otpSession.expiresAt) throw new Error("OTP has expired. Please click Resend OTP.");
  if (!/^[0-9]{6}$/.test(code)) throw new Error("Please enter a valid 6-digit OTP.");

  if (otpSession.engine === "firebase") {
    await otpSession.confirmationResult.confirm(code);
    return true;
  }

  if (otpSession.engine === "vercel_api") {
    const res = await fetch("/api/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: otpSession.phone, otp: code, token: otpSession.token })
    });
    const data = await res.json();
    if (!res.ok || !data.valid) {
      throw new Error(data.error || "Incorrect 6-digit OTP code.");
    }
    return true;
  }

  if (code !== otpSession.demoOtp) {
    throw new Error("Incorrect 6-digit OTP code. Please check and try again.");
  }
  return true;
};

window.maskPhone = function(phone) {
  if (!phone || phone.length < 4) return phone || "";
  return "XXXXXX" + phone.slice(-4);
};

window.normalizePhone = function(val) {
  const digits = String(val || "").replace(/\D/g, "");
  return digits.length > 10 ? digits.slice(-10) : digits;
};
