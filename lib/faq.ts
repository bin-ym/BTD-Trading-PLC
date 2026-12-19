export interface FaqItem {
  id: string;
  questionEn: string;
  answerEn: string;
  questionAm: string;
  answerAm: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "services-offered",
    questionEn: "What cleaning services does BTD Trading PLC offer in Addis Ababa?",
    answerEn:
      "BTD Trading PLC provides office cleaning, building cleanup and maintenance with high-shine floor polishing, commercial facility cleaning for shopping malls, retail stores, and warehouses, and medical-grade hospital and clinic sanitation in Addis Ababa and across Ethiopia.",
    questionAm: "ቢቲዲ ትሬዲንግ በአዲስ አበባ ምን ዓይነት የጽዳት አገልግሎቶችን ይሰጣል?",
    answerAm:
      "ቢቲዲ ትሬዲንግ የቢሮ ጽዳት፣ የህንጻ ጽዳት እና የወለል ማንጸባረቅ፣ የንግድ ተቋማትና የገበያ ማዕከላት ጽዳት፣ እንዲሁም የሆስፒታልና የክሊኒክ የህክምና ደረጃ ጽዳትና ፀረ-ተህዋሲያን አገልግሎቶችን በአዲስ አበባ እና በመላው ኢትዮጵያ ይሰጣል።",
  },
  {
    id: "location-coverage",
    questionEn: "Where is BTD Trading PLC located and which areas do you serve?",
    answerEn:
      "Our office is located in Megenagna, Amecha, Addis Ababa, Ethiopia. We serve organizations across Addis Ababa and provide cleaning and facility support services throughout Ethiopia.",
    questionAm: "የቢቲዲ ትሬዲንግ ቢሮ የት ይገኛል? የትኞቹን አካባቢዎችስ ያገለግላል?",
    answerAm:
      "ዋና ቢሯችን በአዲስ አበባ መገናኛ አሜጫ ይገኛል። በአዲስ አበባ ዙሪያ እና በመላው ኢትዮጵያ ለሚገኙ ተቋማት የጽዳትና የተቋማት ድጋፍ አገልግሎቶችን እንሰጣለን።",
  },
  {
    id: "office-hours-shifts",
    questionEn: "What are your office hours and cleaning shift schedules?",
    answerEn:
      "Our office is open Monday through Saturday from 08:00 to 18:00 (closed on Sunday). For client sites, we provide flexible morning, evening, and 24/7 gala or event cleaning shifts tailored to your schedule.",
    questionAm: "የቢሮ ሰዓትዎ እና የጽዳት ፈረቃ መርሃ ግብርዎ ምንድን ነው?",
    answerAm:
      "ቢሯችን ከሰኞ እስከ ቅዳሜ ከጠዋቱ 2:00 እስከ ምሽቱ 12:00 (08:00–18:00) ክፍት ነው፤ እሁድ ዝግ ነው። ለደንበኛ ተቋማት ግን በጠዋት፣ በማታ እና በ24/7 የዝግጅት ፈረቃዎች ተለዋዋጭ አገልግሎት እንሰጣለን።",
  },
  {
    id: "staff-experience",
    questionEn: "How many cleaning staff and supervisors do you deploy?",
    answerEn:
      "We deploy 40+ trained and dedicated cleaning staff members guided by on-site shift leaders with 2 years of practical commercial field experience to maintain consistent hygiene and quality standards.",
    questionAm: "ምን ያህል የጽዳት ባለሙያዎችና ተቆጣጣሪዎች አሏችሁ?",
    answerAm:
      "2 ዓመት የተግባር ልምድ ባላቸው በቦታው የሚገኙ የፈረቃ መሪዎች የሚመሩ ከ40 በላይ የሰለጠኑ እና ቁርጠኛ የጽዳት ባለሙያዎች አሉን።",
  },
  {
    id: "contracts-clients",
    questionEn: "Do you offer short-term and long-term cleaning contracts?",
    answerEn:
      "Yes. BTD Trading PLC provides flexible short-term, one-time, and long-term cleaning contracts for Government institutions, Non-Government Organizations (NGOs), corporate offices, commercial complexes, and healthcare facilities.",
    questionAm: "የአጭር ጊዜ እና የረጅም ጊዜ የጽዳት ውሎችን ትሰጣላችሁ?",
    answerAm:
      "አዎ። ለመንግስት ተቋማት፣ መንግስታዊ ላልሆኑ ድርጅቶች (NGOs)፣ የግል ቢሮዎች፣ የንግድ ህንጻዎች እና የጤና ተቋማት ተለዋዋጭ የአጭር እና የረጅም ጊዜ የጽዳት ውሎችን እንሰጣለን።",
  },
  {
    id: "equipment",
    questionEn: "What professional cleaning equipment do you use?",
    answerEn:
      "We use commercial-grade equipment including rotary floor scrubbing and buffing machines, high-shine floor polishing tools, professional squeegees, and specialized sanitation supplies for offices, buildings, and clinics.",
    questionAm: "ምን ዓይነት የጽዳት መሳሪያዎችን ትጠቀማላችሁ?",
    answerAm:
      "ለቢሮዎች፣ ለህንጻዎች እና ለጤና ተቋማት የሚያገለግሉ ዘመናዊ የወለል ማጠቢያና ማንጸባረቂያ ማሽኖችን፣ የመስታወትና የወለል መጥረጊያዎችን እንዲሁም ደረጃውን የጠበቀ የጽዳት ቁሳቁስ እንጠቀማለን።",
  },
  {
    id: "free-quote",
    questionEn: "How can I request a free cleaning quote in Addis Ababa?",
    answerEn:
      "You can request a free quote by calling +251 928-57-12-96, +251 939-00-87-72, or +251 904-35-17-31, emailing info@btdtradingplc.com, or submitting your details through our Contact page.",
    questionAm: "በአዲስ አበባ ነፃ የዋጋ ግምት እንዴት መጠየቅ እችላለሁ?",
    answerAm:
      "በስልክ ቁጥሮች +251 928-57-12-96፣ +251 939-00-87-72 ወይም +251 904-35-17-31 በመደወል፣ በ info@btdtradingplc.com ኢሜይል በመላክ ወይም በድረ-ገጹ የመገኛ ገጽ ላይ ቅጹን በመሙላት ነፃ የዋጋ ግምት መጠየቅ ይችላሉ።",
  },
];
