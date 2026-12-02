import { EventType, Gift, GiftPlace, GiftPhoto, ThemePreset, ToolsConfig } from "@/types/database";

export interface OccasionTemplate {
  eventType: Exclude<EventType, "custom">;
  demoSlug: string;
  label: string;
  emoji: string;
  title: string;
  recipientName: string;
  senderName: string;
  loveStartDate: string;
  teaserHeadline: string;
  teaserNote: string;
  letterContent: string;
  reasonsList: string[];
  ourStory: string[];
  places: GiftPlace[];
  ourDreams: string[];
  themePreset: ThemePreset;
  toolsConfig: ToolsConfig;
  momentLabels: {
    letter: string;
    reasons: string;
    story: string;
    date: string;
    dreams: string;
  };
  photos: GiftPhoto[];
}

const SHARED_PHOTOS: GiftPhoto[] = [
  {
    id: "p1",
    url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&auto=format&fit=crop&q=80",
    caption: "အတူတူ စတွေ့ခဲ့တဲ့ နေ့ရက်လေး 🥰",
    date: "မေ ၁၈၊ ၂၀၂၂",
  },
  {
    id: "p2",
    url: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800&auto=format&fit=crop&q=80",
    caption: "ပျော်ရွှင်ဖွယ် အပြုံးလေးတွေ 😊",
    date: "ဖေဖော်ဝါရီ ၁၄၊ ၂၀၂၃",
  },
  {
    id: "p3",
    url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80",
    caption: "အမှတ်တရ နေ့ရက်တိုင်းမှာ အမြဲတူတူ 🌸",
    date: "ဩဂုတ် ၀၈၊ ၂၀၂၄",
  },
  {
    id: "p4",
    url: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=800&auto=format&fit=crop&q=80",
    caption: "တစ်သက်လုံး မမေ့နိုင်မယ့် အခိုက်အတန့် 🌿",
    date: "နိုဝင်ဘာ ၂၃၊ ၂၀၂၆",
  },
];

export const OCCASION_TEMPLATES: Record<Exclude<EventType, "custom">, OccasionTemplate> = {
  "love-letter": {
    eventType: "love-letter",
    demoSlug: "demo-love",
    label: "💌 အချစ်မေတ္တာစာလွှာ",
    emoji: "💌",
    title: "နှလုံးသားထဲက မေတ္တာစာလွှာ ✨",
    recipientName: "မေ",
    senderName: "ခန့်",
    loveStartDate: "2022-05-18",
    teaserHeadline: "နှလုံးသားထဲက စကားလုံးတွေကို စာလွှာလေးထဲ ထည့်ပေးထားတယ် 💌",
    teaserNote: "ဖယောင်းတံဆိပ်လေးကို နှိပ်ပြီး ချစ်စကားလေးတွေ ဖွင့်ဖတ်ကြည့်ပါ ✨",
    letterContent:
      "ချစ်ရတဲ့ မေ...\n\nနေ့ရက်တိုင်းမှာ နှုတ်ကနေ အမြဲတမ်း ထုတ်မပြောဖြစ်ပေမယ့် ရင်ထဲမှာ အမြဲတမ်း သိမ်းထားတဲ့ ခံစားချက်လေးတွေကို ဒီစာလွှာလေးထဲမှာ ရေးချလိုက်ပါတယ်။\n\nမေ့ရဲ့ အပြုံးတစ်ချက်ဟာ ကိုယ့်ရဲ့ ပင်ပန်းသမျှတွေအားလုံးကို ပျောက်ကွယ်သွားစေနိုင်တဲ့ ဆေးတစ်ခွက်ပါပဲ။ အမြဲတမ်း အနားမှာ ရှိနေပေးလို့ ကျေးဇူးတင်ပါတယ် 🤍",
    reasonsList: [
      "စိတ်ညစ်နေတဲ့အချိန်တိုင်း ဘေးနားကနေ နွေးနွေးထွေးထွေး အားပေးတတ်လို့ 🌹",
      "သေးငယ်တဲ့ အမှတ်တရလေးတွေကအစ အမြဲတန်ဖိုးထားပေးတတ်လို့ ✨",
      "မေ့ရဲ့ အသံလေးကြားရရုံနဲ့ စိတ်ထဲမှာ အေးချမ်းသွားစေလို့ 😊",
    ],
    ourStory: [
      "အစကတော့ သာမန်စကားစမြည် ပြောဖြစ်ရာကနေ တစ်ယောက်နဲ့တစ်ယောက် နားလည်မှုတွေ တိုးလာခဲ့ကြတယ်။",
      "အခုချိန်မှာတော့ ဘဝရဲ့ အရေးကြီးဆုံး အစိတ်အပိုင်းလေး ဖြစ်လာခဲ့ပါပြီ 🤍",
    ],
    places: [
      { id: "pl-1", name: "ပထမဆုံး ဆုံတွေ့ခဲ့တဲ့ ကော်ဖီဆိုင်", date: "မေ ၁၈၊ ၂၀၂၂", note: "စကားတွေ အကြာကြီး ပြောဖြစ်ခဲ့ကြတဲ့ နေရာလေး ☕", x: 30, y: 40 },
      { id: "pl-2", name: "အင်းလျားကန်ဘောင် ညနေခင်း", date: "အောက်တိုဘာ ၁၂၊ ၂၀၂၃", note: "နေဝင်ချိန်ကို အတူကြည့်ခဲ့ကြတဲ့ နေရာ 🌅", x: 64, y: 55 },
    ],
    ourDreams: [
      "အေးချမ်းတဲ့ နေ့ရက်တိုင်းကို အတူတူ ဖြတ်သန်းသွားမယ် 🤍",
      "နှစ်ယောက်အတူ ခရီးတွေ အများကြီး ထွက်ကြမယ် ✈️",
    ],
    themePreset: "classic-bloom",
    toolsConfig: { letter: true, reasons: true, ourStory: true, memories: true, loveCounter: true, ourPlaces: true, ourDreams: true, ourSong: true, video: false },
    momentLabels: {
      letter: "မေတ္တာစာလွှာ",
      reasons: "ချစ်ရတဲ့အကြောင်း",
      story: "တို့နှစ်ယောက်ပုံပြင်",
      date: "အမှတ်တရနေ့ရက်",
      dreams: "အနာဂတ်အိပ်မက်",
    },
    photos: SHARED_PHOTOS,
  },

  birthday: {
    eventType: "birthday",
    demoSlug: "demo-birthday",
    label: "🎂 မွေးနေ့အမှတ်တရ",
    emoji: "🎂",
    title: "ပျော်ရွှင်ဖွယ် မွေးနေ့လေး ဖြစ်ပါစေ 🎂",
    recipientName: "သော်တာ",
    senderName: "မင်းခန့်",
    loveStartDate: "2002-12-02",
    teaserHeadline: "ဒီနေ့လို ထူးခြားတဲ့ မွေးနေ့လေးအတွက် အထူးလက်ဆောင် 🎁",
    teaserNote: "ဖယောင်းတံဆိပ်လေးကို နှိပ်ပြီး မွေးနေ့ဆုတောင်း စာလွှာကို ဖွင့်ကြည့်ပါ 🎂",
    letterContent:
      "ပျော်ရွှင်ဖွယ် မွေးနေ့ပါ သော်တာ...\n\nဒီနေ့ကတော့ လောကကြီးထဲကို သော်တာ စတင်ရောက်ရှိလာခဲ့တဲ့ အလှပဆုံး နေ့ရက်လေးပါပဲ။\n\nမွေးနေ့မှစပြီး နောင်နှစ်ပေါင်းများစွာတိုင်အောင် စိတ်ချမ်းသာခြင်း၊ ကျန်းမာခြင်းတွေနဲ့အတူ မျှော်လင့်ထားတဲ့ အိပ်မက်တွေ အားလုံး ပြည့်ဝပါစေလို့ ဆုမွန်ကောင်း တောင်းပေးလိုက်ပါတယ် 🎂✨",
    reasonsList: [
      "အမြဲတမ်း ပျော်ပျော်ရွှင်ရွှင်နဲ့ ဘေးနားကလူတွေကိုပါ အပျော်ကူးစက်စေတတ်လို့ 🎂",
      "ဘယ်လိုအခက်အခဲမျိုးကိုမဆို သတ္တိရှိရှိ ဖြတ်ကျော်နိုင်သူ ဖြစ်လို့ ✨",
      "နှစ်သစ်တိုင်းမှာ ပိုပြီး တောက်ပထူးချွန်လာတဲ့သူ ဖြစ်နေလို့ 🌟",
    ],
    ourStory: [
      "မွေးနေ့တိုင်းမှာ အမှတ်တရတွေ အသစ်တိုးလာသလို ဒီနှစ်မွေးနေ့လေးကလည်း အမြဲအမှတ်ရနေမယ့် နေ့တစ်နေ့ ဖြစ်စေချင်ပါတယ်။",
      "အသက်တစ်နှစ် ပိုကြီးလာတာနဲ့အမျှ ပျော်ရွှင်မှုတွေလည်း အဆပေါင်းများစွာ တိုးပွားပါစေ 🎁",
    ],
    places: [
      { id: "pl-1", name: "မွေးနေ့ကိတ် အတူခွဲခဲ့တဲ့ ဆိုင်လေး", date: "ဒီဇင်ဘာ ၂", note: "ဖယောင်းတိုင်မီးမှုတ်ပြီး ဆုတောင်းခဲ့ကြတဲ့ ညနေခင်း 🎂", x: 35, y: 42 },
      { id: "pl-2", name: "ပျော်ရွှင်စွာ ဓာတ်ပုံရိုက်ခဲ့တဲ့ ပန်းခြံ", date: "မွေးနေ့အမှတ်တရ", note: "ရယ်မောသံတွေ ပြည့်နှက်နေခဲ့တဲ့ နေရာ 🌸", x: 68, y: 52 },
    ],
    ourDreams: [
      "ဒီနှစ် မွေးနေ့မှစပြီး ကျန်းမာပျော်ရွှင်ပါစေ 🌿",
      "စိတ်ကူးထားတဲ့ ခရီးစဉ်တွေ အကုန်သွားနိုင်ပါစေ ✈️",
      "အလုပ်အကိုင်နဲ့ ဘဝလမ်းကြောင်းတိုင်း အောင်မြင်ပါစေ 🌟",
    ],
    themePreset: "classic-bloom",
    toolsConfig: { letter: true, reasons: true, ourStory: true, memories: true, loveCounter: true, ourPlaces: true, ourDreams: true, ourSong: true, video: false },
    momentLabels: {
      letter: "မွေးနေ့စာလွှာ",
      reasons: "မွေးနေ့ဂုဏ်ပြုချက်",
      story: "မွေးနေ့အမှတ်တရ",
      date: "မွေးဖွားသည့်နေ့ရက်",
      dreams: "မွေးနေ့ဆုတောင်း",
    },
    photos: SHARED_PHOTOS,
  },

  anniversary: {
    eventType: "anniversary",
    demoSlug: "demo-anniversary",
    label: "💍 ချစ်သူသက်တမ်းပြည့်",
    emoji: "💍",
    title: "ချစ်သူသက်တမ်းပြည့် အမှတ်တရ ✨",
    recipientName: "မေ",
    senderName: "ခန့်",
    loveStartDate: "2021-05-18",
    teaserHeadline: "တို့နှစ်ယောက်ရဲ့ အမှတ်တရ Anniversary စာလွှာ 💍",
    teaserNote: "ဖယောင်းတံဆိပ်လေးကို နှိပ်ပြီး အတူဖြတ်သန်းခဲ့တဲ့ နေ့ရက်တွေကို ကြည့်ပါ ✨",
    letterContent:
      "ချစ်ရတဲ့ မေ...\n\nအတူတူ လက်တွဲလာခဲ့ကြတာ ဒီနေ့ဆိုရင် နှစ်ပတ်လည်နေ့လေးကို ထပ်မံရောက်ရှိလာခဲ့ပြန်ပြီနော်။\n\nအချိန်တွေ ဘယ်လောက်ပဲ ကုန်ဆုံးသွားပါစေ မေ့အပေါ်ထားတဲ့ ချစ်ခြင်းမေတ္တာတွေကတော့ ပထမဆုံးနေ့ကထက်တောင် ပိုခိုင်မြဲနေဆဲပါပဲ 💍🤍",
    reasonsList: [
      "နှစ်တွေ ကြာလာတာနဲ့အမျှ နားလည်မှုတွေ ပိုတိုးလာလို့ 💍",
      "အခက်အခဲတိုင်းမှာ လက်တွဲမဖြုတ်ဘဲ အတူရင်ဆိုင်ပေးလို့ 🌹",
      "အမြဲတမ်း ကိုယ့်ရဲ့ အိမ်လေးလို နွေးထွေးမှု ပေးစွမ်းနိုင်လို့ 🏡",
    ],
    ourStory: [
      "ပထမဆုံး စတွေ့ခဲ့တဲ့ နေ့ကနေ ဒီနေ့ Anniversary အထိ ဖြတ်သန်းခဲ့တဲ့ အခိုက်အတန့်တိုင်းက တန်ဖိုးမဖြတ်နိုင်ပါဘူး။",
      "နောင်နှစ်ပေါင်း ၅၀၊ ၆၀ တိုင်အောင် ဒီလို Anniversary စာလွှာလေးတွေ အတူဖတ်သွားချင်ပါသေးတယ် 🤍",
    ],
    places: [
      { id: "pl-1", name: "ပထမဆုံး ချိန်းတွေ့ခဲ့တဲ့ နေရာ", date: "မေ ၁၈၊ ၂၀၂၁", note: "စတင်လက်တွဲခဲ့ကြတဲ့ အမှတ်တရ ☕", x: 28, y: 38 },
      { id: "pl-2", name: "ပုဂံ ရှေးဟောင်းမြေ", date: "ဒီဇင်ဘာ ၂၄၊ ၂၀၂၄", note: "နှစ်ယောက်အတူ ခရီးထွက်ခဲ့တဲ့ နေရာ ✨", x: 74, y: 32 },
    ],
    ourDreams: [
      "နောင်နှစ်ပေါင်းများစွာတိုင်အောင် အတူရှိသွားမယ် 💍",
      "နွေးထွေးပျော်ရွှင်ရတဲ့ ကိုယ်ပိုင်မိသားစုလေး တည်ဆောက်မယ် 🏡",
    ],
    themePreset: "classic-bloom",
    toolsConfig: { letter: true, reasons: true, ourStory: true, memories: true, loveCounter: true, ourPlaces: true, ourDreams: true, ourSong: true, video: false },
    momentLabels: {
      letter: "နှစ်ပတ်လည်စာလွှာ",
      reasons: "ချစ်ရတဲ့အကြောင်း",
      story: "တို့နှစ်ယောက်ပုံပြင်",
      date: "အတူရှိခဲ့သောရက်",
      dreams: "အနာဂတ်အိပ်မက်",
    },
    photos: SHARED_PHOTOS,
  },

  valentine: {
    eventType: "valentine",
    demoSlug: "demo-valentine",
    label: "💖 ဗယ်လင်တိုင်းဒေး",
    emoji: "💖",
    title: "Happy Valentine's Day 💖",
    recipientName: "မြတ်နိုး",
    senderName: "ဇွဲ",
    loveStartDate: "2023-02-14",
    teaserHeadline: "ချစ်သူများနေ့အတွက် အထူးနှင်းဆီပန်းစည်းနှင့် စာလွှာ 💖",
    teaserNote: "ဖယောင်းတံဆိပ်လေးကို နှိပ်ပြီး ချစ်သူများနေ့ လက်ဆောင်ကို ဖွင့်ကြည့်ပါ 🌹",
    letterContent:
      "ချစ်ရတဲ့ မြတ်နိုး...\n\nHappy Valentine's Day ပါနော်! ချောကလက်နဲ့ ပန်းစည်းတွေထက် ပိုပြီး အမြဲအမှတ်တရ ဖြစ်နေစေချင်လို့ ဒီစာလွှာလေးကို ဖန်တီးပေးလိုက်တာပါ။\n\nနေ့ရက်တိုင်းဟာ မြတ်နိုးနဲ့အတူ ရှိနေရင် ချစ်သူများနေ့ပါပဲ 💖",
    reasonsList: [
      "နှင်းဆီပန်းတွေထက်တောင် ပိုလှတဲ့ အပြုံးလေးကို ပိုင်ဆိုင်ထားလို့ 🌹",
      "ချစ်စရာကောင်းတဲ့ ဂရုစိုက်မှုလေးတွေ အမြဲပေးတတ်လို့ 💖",
      "ဘဝရဲ့ အချိုမြိန်ဆုံး လူသားလေး ဖြစ်နေလို့ 🍫",
    ],
    ourStory: [
      "ချစ်သူများနေ့မှာ စတင်ခဲ့တဲ့ အမှတ်တရတွေကနေ အခုချိန်ထိ အချစ်တွေ တိုးပွားနေဆဲပါ။",
      "အမြဲတမ်း ဒီလိုပဲ ချစ်သွားမယ်နော် 💖",
    ],
    places: [
      { id: "pl-1", name: "Valentine ညစာ အတူစားခဲ့တဲ့ ဆိုင်", date: "ဖေဖော်ဝါရီ ၁၄", note: "ဖယောင်းတိုင်မီးအလင်းရောင်အောက်က ညစာ 🕯️", x: 45, y: 45 },
    ],
    ourDreams: [
      "Valentine နေ့တိုင်းကို အတူတူ ဖြတ်သန်းမယ် 💖",
      "အမြဲတမ်း လက်တွဲမဖြုတ်ဘဲ ချစ်သွားမယ် 🌹",
    ],
    themePreset: "classic-bloom",
    toolsConfig: { letter: true, reasons: true, ourStory: true, memories: true, loveCounter: true, ourPlaces: true, ourDreams: true, ourSong: true, video: false },
    momentLabels: {
      letter: "ချစ်သူများနေ့စာလွှာ",
      reasons: "ချစ်ရတဲ့နှင်းဆီများ",
      story: "တို့နှစ်ယောက်ပုံပြင်",
      date: "ချစ်သူများနေ့ရက်",
      dreams: "ချစ်ခြင်းဆုတောင်း",
    },
    photos: SHARED_PHOTOS,
  },

  proposal: {
    eventType: "proposal",
    demoSlug: "demo-proposal",
    label: "💐 လက်ထပ်ခွင့်တောင်းခြင်း",
    emoji: "💐",
    title: "တစ်သက်လုံး လက်တွဲသွားချင်ပါတယ် 💐",
    recipientName: "ရတနာ",
    senderName: "သီဟ",
    loveStartDate: "2020-09-10",
    teaserHeadline: "ဘဝတစ်ခုလုံးအတွက် အရေးကြီးဆုံး မေးခွန်းလေးတစ်ခု 💍",
    teaserNote: "ဖယောင်းတံဆိပ်လေးကို နှိပ်ပြီး စာလွှာအဆုံးအထိ ဖတ်ကြည့်ပေးပါ 💐",
    letterContent:
      "ချစ်ရတဲ့ ရတနာ...\n\nဒီနေ့အထိ အတူတူ ဖြတ်သန်းလာခဲ့ကြတဲ့ အချိန်တွေအတွင်းမှာ ရတနာဟာ ကိုယ့်ဘဝရဲ့ တစ်ဦးတည်းသော လက်တွဲဖော် ဖြစ်တယ်ဆိုတာ အကြွင်းမဲ့ သေချာသွားခဲ့ပါပြီ။\n\nမနက်တိုင်း အတူနိုးထပြီး ဘဝရဲ့ ကျန်ရှိနေတဲ့ နေ့ရက်အားလုံးကို အတူတူ လျှောက်လှမ်းချင်ပါတယ်။ ကိုယ့်ကို လက်ထပ်ခွင့်ပြုနိုင်မလား ရတနာ 💍💐",
    reasonsList: [
      "ဘဝရဲ့ အနိမ့်အမြင့်တိုင်းမှာ အတူတူ ရပ်တည်ပေးခဲ့သူ ဖြစ်လို့ 💍",
      "အိမ်လေးတစ်လုံးလို နွေးထွေးလုံခြုံမှု အပြည့်ပေးနိုင်သူ ဖြစ်လို့ 🏡",
      "တစ်သက်လုံး အတူအိုမင်းသွားချင်တဲ့ တစ်ဦးတည်းသောသူ ဖြစ်နေလို့ 💐",
    ],
    ourStory: [
      "ချစ်သူစဖြစ်ခဲ့တဲ့ နေ့ကနေ ဒီနေ့ လက်ထပ်ခွင့်တောင်းတဲ့ နေ့အထိ အမှတ်တရတိုင်းဟာ ဘဝရဲ့ အလှပဆုံး စာမျက်နှာတွေပါပဲ။",
      "ဒီစာလွှာလေး ဖတ်ပြီးရင် လက်စွပ်လေး ဝတ်ပေးခွင့် ပြုပါနော် 💍✨",
    ],
    places: [
      { id: "pl-1", name: "ပထမဆုံး ဆုံခဲ့တဲ့ နေရာ", date: "စက်တင်ဘာ ၁၀၊ ၂၀၂၀", note: "အချစ်ပုံပြင် စတင်ခဲ့ရာ ✨", x: 30, y: 40 },
      { id: "pl-2", name: "လက်ထပ်ခွင့်တောင်းမယ့် နေရာလေး", date: "ဒီနေ့", note: "တစ်သက်လုံးအတွက် ကတိသစ္စာပြုမယ့် နေရာ 💍", x: 68, y: 44 },
    ],
    ourDreams: [
      "တစ်သက်လုံး မခွဲမခွာ အတူနေထိုင်သွားမယ် 💍",
      "ကိုယ်ပိုင် အိမ်လေးတစ်လုံးမှာ ပျော်ရွှင်စွာ နေထိုင်မယ် 🏡",
    ],
    themePreset: "golden-luxury",
    toolsConfig: { letter: true, reasons: true, ourStory: true, memories: true, loveCounter: true, ourPlaces: true, ourDreams: true, ourSong: true, video: false },
    momentLabels: {
      letter: "လက်ထပ်ခွင့်စာလွှာ",
      reasons: "လက်တွဲလိုရတဲ့အကြောင်း",
      story: "တို့နှစ်ယောက်ခရီး",
      date: "အတူရှိခဲ့သောရက်",
      dreams: "တစ်သက်တာအိပ်မက်",
    },
    photos: SHARED_PHOTOS,
  },

  apology: {
    eventType: "apology",
    demoSlug: "demo-apology",
    label: "🥺 တောင်းပန်စာ",
    emoji: "🥺",
    title: "စိတ်မဆိုးပါနဲ့တော့နော် 🥺",
    recipientName: "ချယ်ရီ",
    senderName: "ကောင်းထက်",
    loveStartDate: "2023-03-15",
    teaserHeadline: "ရင်ထဲကနေ လေးလေးနက်နက် တောင်းပန်ချင်တဲ့ စာလွှာလေး 🥺",
    teaserNote: "ဖယောင်းတံဆိပ်လေးကို နှိပ်ပြီး ခွင့်လွှတ်ပေးဖို့ ဖတ်ကြည့်ပေးပါနော် 🤍",
    letterContent:
      "ချစ်ရတဲ့ ချယ်ရီ...\n\nပြီးခဲ့တဲ့ အမှားလေးအတွက် ကိုယ့်ဘက်က တကယ်ကို စိတ်မကောင်း ဖြစ်ရပါတယ်။ ချယ်ရီ ဝမ်းနည်းစိတ်ညစ်သွားရတာကို မြင်ရတာ ကိုယ့်အတွက် အခက်ခဲဆုံးပါပဲ။\n\nနောက်တစ်ခါ ဒီလိုမျိုး ထပ်မဖြစ်စေရပါဘူးလို့ ကတိပေးပါတယ်။ စိတ်ဆိုးပြေပြီး ပြန်ပြုံးပြပါတော့နော် 🥺🤍",
    reasonsList: [
      "ချယ်ရီ စိတ်ဆိုးနေရင် တစ်နေ့တာလုံး ဘာမှ လုပ်ချင်ကိုင်ချင်စိတ် မရှိတော့လို့ 🥺",
      "ကိုယ့်ဘဝမှာ ချယ်ရီက အရေးအကြီးဆုံးနဲ့ တန်ဖိုးအထားရဆုံးသူ ဖြစ်လို့ 🤍",
      "ချယ်ရီ့ရဲ့ အပြုံးလေးကိုပဲ အမြဲတမ်း မြင်ချင်မိလို့ 🌹",
    ],
    ourStory: [
      "တစ်ခါတလေ နားလည်မှုလွဲတာလေးတွေ ရှိတတ်ပေမယ့် အချစ်တွေကတော့ ဘယ်တော့မှ မလျော့သွားပါဘူး။",
      "နောက်ဆိုရင် ပိုပြီး ဂရုစိုက်နားလည်ပေးပါ့မယ်နော်... ခွင့်လွှတ်ပေးပါ 🤍",
    ],
    places: [
      { id: "pl-1", name: "အတူပြန်ချော့ခဲ့ကြဖူးတဲ့ မုန့်ဆိုင်လေး", date: "အမှတ်တရ", note: "စိတ်ဆိုးပြေပြီး ရယ်မောခဲ့ကြတဲ့ နေရာလေး 🍰", x: 50, y: 48 },
    ],
    ourDreams: [
      "နားလည်မှုအပြည့်နဲ့ အမြဲတမ်း အတူရှိသွားမယ် 🤍",
      "စိတ်ညစ်စရာတွေအစား အပြုံးတွေပဲ ဖန်တီးပေးမယ် 😊",
    ],
    themePreset: "classic-bloom",
    toolsConfig: { letter: true, reasons: true, ourStory: true, memories: true, loveCounter: false, ourPlaces: false, ourDreams: true, ourSong: true, video: false },
    momentLabels: {
      letter: "တောင်းပန်စာလွှာ",
      reasons: "တန်ဖိုးထားရတဲ့အကြောင်း",
      story: "ပြန်လည်သင့်မြတ်ခြင်း",
      date: "အမှတ်တရနေ့",
      dreams: "ကတိသစ္စာများ",
    },
    photos: SHARED_PHOTOS,
  },

  graduation: {
    eventType: "graduation",
    demoSlug: "demo-graduation",
    label: "🎓 ဘွဲ့နှင်းသဘင်ဂုဏ်ပြု",
    emoji: "🎓",
    title: "ဘွဲ့ရရှိခြင်းအတွက် ဂုဏ်ယူပါတယ် 🎓",
    recipientName: "စုမြတ်",
    senderName: "ညီမလေး ယွန်း",
    loveStartDate: "2026-11-20",
    teaserHeadline: "ကြိုးစားမှုတွေ အောင်မြင်ခဲ့ပြီ! ဘွဲ့နှင်းသဘင် ဂုဏ်ပြုစာလွှာ 🎓✨",
    teaserNote: "ဖယောင်းတံဆိပ်လေးကို နှိပ်ပြီး ဂုဏ်ပြုစာလွှာနဲ့ အမှတ်တရများကို ဖွင့်ကြည့်ပါ 💐",
    letterContent:
      "ဂုဏ်ယူပါတယ် မမစုမြတ်...\n\nနှစ်ပေါင်းများစွာ မနေမနား ကြိုးစားအားထုတ်ခဲ့သမျှတွေ ဒီနေ့မှာ လှပတဲ့ အသီးအပွင့်အဖြစ် ဘွဲ့ဝတ်စုံလေးနဲ့ မြင်တွေ့ရလို့ အရမ်းကို ဝမ်းသာဂုဏ်ယူမိပါတယ်။\n\nရှေ့ဆက်ရမယ့် အသက်မွေးဝမ်းကျောင်း လမ်းကြောင်းတိုင်းမှာလည်း အောင်မြင်မှုတွေ အမြဲဆွတ်ခူးနိုင်ပါစေ 🎓✨",
    reasonsList: [
      "အခက်အခဲတွေ ကြုံတိုင်း ဇွဲမလျှော့ဘဲ ကြိုးစားနိုင်ခဲ့လို့ 🎓",
      "အမြဲတမ်း အကောင်းဆုံး စံနမူနာပြ ဖြစ်ခဲ့လို့ 🌟",
      "ကိုယ့်အိပ်မက်တွေကို ကိုယ်တိုင် အကောင်အထည်ဖော်နိုင်သူ ဖြစ်လို့ 💐",
    ],
    ourStory: [
      "ကျောင်းတက်ခဲ့ရတဲ့ နှစ်တွေအတွင်း ညဉ့်နက်တဲ့အထိ စာကျက်ခဲ့ရတဲ့ ညတွေ၊ စာမေးပွဲဖြေခဲ့ရတဲ့ နေ့ရက်တွေအားလုံး အခုတော့ အမှတ်တရကောင်းတွေ ဖြစ်သွားပါပြီ။",
      "ဒီအောင်မြင်မှုဟာ အနာဂတ် အောင်မြင်မှုကြီးတွေရဲ့ အစပဲ ဖြစ်ပါစေ 🎓✨",
    ],
    places: [
      { id: "pl-1", name: "တက္ကသိုလ် ဘွဲ့နှင်းသဘင်ခန်းမ", date: "နိုဝင်ဘာ ၂၀၊ ၂၀၂၆", note: "ဘွဲ့ဝတ်စုံနဲ့ အမှတ်တရ ဓာတ်ပုံရိုက်ခဲ့တဲ့ နေရာ 🎓", x: 48, y: 42 },
    ],
    ourDreams: [
      "အိပ်မက်ထဲက အလုပ်အကိုင်ကောင်း ရရှိပါစေ 💼",
      "အောင်မြင်ကျော်ကြားပြီး ပျော်ရွှင်ရပါစေ ✨",
    ],
    themePreset: "golden-luxury",
    toolsConfig: { letter: true, reasons: true, ourStory: true, memories: true, loveCounter: false, ourPlaces: true, ourDreams: true, ourSong: true, video: false },
    momentLabels: {
      letter: "ဂုဏ်ပြုစာလွှာ",
      reasons: "ဂုဏ်ယူရတဲ့အကြောင်း",
      story: "ကြိုးစားခဲ့ပုံများ",
      date: "ဘွဲ့ယူသည့်နေ့",
      dreams: "အနာဂတ်အောင်မြင်မှု",
    },
    photos: SHARED_PHOTOS,
  },

  friendship: {
    eventType: "friendship",
    demoSlug: "demo-friendship",
    label: "🤝 သူငယ်ချင်းအမှတ်တရ",
    emoji: "🤝",
    title: "အချစ်ဆုံး သူငယ်ချင်းကြီးအတွက် 🤝",
    recipientName: "သဲသဲ",
    senderName: "ဖြိုး",
    loveStartDate: "2018-06-05",
    teaserHeadline: "နှစ်တွေဘယ်လောက်ကြာကြာ မပြောင်းလဲတဲ့ Bestie အတွက် လက်ဆောင် 🤝✨",
    teaserNote: "ဖယောင်းတံဆိပ်လေးကို နှိပ်ပြီး တို့နှစ်ယောက်ရဲ့ အမှတ်တရတွေကို ဖွင့်ကြည့်ပါ 💖",
    letterContent:
      "အချစ်ဆုံး Bestie သဲသဲရေ...\n\nငယ်ငယ်လေးကတည်းကနေ အခုချိန်အထိ ပျော်စရာတွေ၊ ဝမ်းနည်းစရာတွေ အကုန်လုံးကို အတူတူ မျှဝေခံစားပေးလာတဲ့အတွက် ကျေးဇူးအများကြီး တင်ပါတယ်။\n\nဘယ်နေရာပဲ ရောက်နေပါစေ နင်က ငါ့အတွက် အမြဲတမ်း အကောင်းဆုံး သူငယ်ချင်း ဖြစ်နေမှာပါ 🤝💛",
    reasonsList: [
      "ဘယ်အချိန်ပဲ ဖုန်းဆက်ဆက် အမြဲတမ်း နားထောင်ပေးတတ်လို့ 📞",
      "တစ်ယောက်တည်း စိတ်ဓာတ်ကျနေတိုင်း ဟာသတွေပြောပြီး ရယ်မောစေတတ်လို့ 😂",
      "ဘဝတစ်လျှောက်လုံး ဘေးနားမှာ ရှိနေပေးတဲ့ တစ်ဦးတည်းသော Bestie ဖြစ်လို့ 🤝",
    ],
    ourStory: [
      "ကျောင်းသားဘဝတုန်းက မုန့်တူတူစားခဲ့ကြတာတွေ၊ လျှောက်လည်ခဲ့ကြတာတွေ ပြန်တွေးမိတိုင်း အမြဲပြုံးမိပါတယ်။",
      "အသက်ကြီးတဲ့အထိ ဒီလိုပဲ မုန့်အတူစား၊ ခရီးအတူသွားကြမယ်နော် Bestie 💛",
    ],
    places: [
      { id: "pl-1", name: "အမြဲထိုင်နေကျ မုန့်ဟင်းခါးဆိုင်", date: "ကျောင်းသားဘဝ", note: "အတူမုန့်စားရင်း စကားတွေဖောင်ဖွဲ့ခဲ့ရာ 🍜", x: 34, y: 50 },
      { id: "pl-2", name: "ကမ်းခြေ အမှတ်တရ ခရီး", date: "နွေရာသီ", note: "သူငယ်ချင်းတွေ စုပြီး ပျော်ခဲ့ကြတဲ့ ခရီးစဉ် 🏖️", x: 68, y: 38 },
    ],
    ourDreams: [
      "နှစ်ယောက်အတူ ခရီးတွေ ထပ်ထွက်ကြမယ် ✈️",
      "အသက်ကြီးတဲ့အထိ Bestie တွေအဖြစ် အမြဲရှိနေမယ် 🤝",
    ],
    themePreset: "classic-bloom",
    toolsConfig: { letter: true, reasons: true, ourStory: true, memories: true, loveCounter: true, ourPlaces: true, ourDreams: true, ourSong: true, video: false },
    momentLabels: {
      letter: "သူငယ်ချင်းစာလွှာ",
      reasons: "Bestie ဖြစ်ရတဲ့အကြောင်း",
      story: "တို့နှစ်ယောက်အမှတ်တရ",
      date: "ခင်မင်ခဲ့သောရက်",
      dreams: "အတူလုပ်ချင်တာများ",
    },
    photos: SHARED_PHOTOS,
  },
};

export const OCCASION_LIST = Object.values(OCCASION_TEMPLATES);

export function buildDemoGiftFromTemplate(tpl: OccasionTemplate): Gift {
  return {
    id: `demo-${tpl.eventType}`,
    slug: tpl.demoSlug,
    title: tpl.title,
    recipient_name: tpl.recipientName,
    sender_name: tpl.senderName,
    event_type: tpl.eventType,
    passcode: "2024",
    teaser_enabled: true,
    teaser_headline: tpl.teaserHeadline,
    teaser_note: tpl.teaserNote,
    love_start_date: new Date(tpl.loveStartDate).toISOString(),
    letter_content: tpl.letterContent,
    reasons_list: tpl.reasonsList,
    our_story: tpl.ourStory,
    places: tpl.places,
    our_dreams: tpl.ourDreams,
    background_music_url: "https://assets.mixkit.co/music/preview/mixkit-romantic-moment-114.mp3",
    video_url: "",
    photos: tpl.photos,
    tools_config: tpl.toolsConfig,
    theme_config: {
      preset: tpl.themePreset,
      flowerType: "roses",
    },
    is_active: true,
    views_count: 18,
    expires_at: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date().toISOString(),
    created_by: "yoon",
  };
}

export function getDemoGiftBySlug(slug: string): Gift | null {
  const s = slug.toLowerCase().trim();
  const matched = OCCASION_LIST.find((t) => t.demoSlug === s);
  if (matched) {
    return buildDemoGiftFromTemplate(matched);
  }
  if (s === "may" || s === "demo" || s === "koko") {
    return buildDemoGiftFromTemplate(OCCASION_TEMPLATES.anniversary);
  }
  return null;
}
