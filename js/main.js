// Progressive enhancement and Croatian / English website language switch.
document.getElementById("year").textContent = new Date().getFullYear();

const translations = {
  hr: {
    navFeatures:"Mogućnosti",navHow:"Kako radi",navQuality:"Kontrola kvalitete",navAbout:"O projektu",inDevelopment:"Projekt u razvoju",
    eyebrow:"VIŠEJEZIČNI VIDEO · U RAZVOJU",heroTitle:"Svaki jezik.<br><span>Svaki video.</span>",heroCopy:"Razvijamo alat koji video pretvara u razumljiv i prirodan sadržaj na odabranom jeziku — uz prijevod govora, različite glasove govornika, obradu teksta u slici i sinkronizaciju.",
    explore:"Istražite mogućnosti",howItWorks:"Kako funkcionira",heroNote:"Od bilo kojeg izvornog jezika prema odabranom ciljnom jeziku.",languagePair:"JEZIČNA KONVERZIJA",sourceLanguage:"IZVORNI JEZIK",targetLanguage:"CILJNI JEZIK",pairNote:"Odaberi kombinaciju jezika",languageNote:"Prikazni primjeri jezika. Stvarna podrška ovisit će o dostupnosti kvalitetnih modela za svaki jezik.",
    chipTranslate:"Prijevod",chipTranslateSub:"Smisao i kontekst",chipVoices:"Glasovi",chipVoicesSub:"Više govornika",chipSync:"Sinkronizacija",chipSyncSub:"Govor i slika",heroBottom:"JEZIK · GLAS · SLIKA · KVALITETA",
    featuresEyebrow:"JEDAN ALAT · VIŠE JEZIKA",featuresTitle:"Video bez jezičnih granica.",featuresIntro:"Cilj je omogućiti prijevod između različitih izvornih i ciljnih jezika, uz očuvanje značenja, govornika i vizualnog konteksta.",
    f1Title:"Prijevod između jezika",f1Text:"Odabir izvornog i ciljnog jezika za prijevod u željenom smjeru.",f2Title:"Više govornika",f2Text:"Prepoznavanje sudionika razgovora i dodjela odgovarajućih glasova.",f3Title:"Prirodni glasovi",f3Text:"Generiranje govora na ciljnom jeziku uz nastojanje da se očuva karakter izvornog govora.",f4Title:"Tekst unutar slike",f4Text:"Prepoznavanje i zamjena ugrađenih natpisa u kadru, odvojeno od običnih titlova.",f5Title:"Sinkronizacija i lip-sync",f5Text:"Usklađivanje trajanja govora, slike i pokreta usana gdje je to moguće.",f6Title:"Izvorni zvuk u pozadini",f6Text:"Nastojanje da se sačuvaju glazba, ambijent i ostali zvukovi iz izvornog videa.",
    workflowEyebrow:"JASAN TIJEK RADA",workflowTitle:"Od izvornog videa do nove jezične verzije.",workflowIntro:"Proces je podijeljen u korake kako bi se svaki dio mogao provjeriti i doraditi prije izrade završne snimke.",step1:"ANALIZIRAJ",step1Text:"Govor, jezici, govornici i kadar",step2:"PREVEDI",step2Text:"Prijevod na odabrani jezik",step3:"IZGOVORI",step3Text:"Glasovi i vremensko usklađivanje",step4:"GOTOV VIDEO",step4Text:"Nova jezična verzija videozapisa",
    qualityEyebrow:"PROVJERA KVALITETE",qualityTitle:"Kvaliteta se mora moći provjeriti.",qualityIntro:"Automatske provjere trebale bi otkriti moguće pogreške čak i kada korisnik ne poznaje izvorni jezik.",q1Title:"Značenje prijevoda",q1Text:"Usporedba izvornog sadržaja i prijevoda radi otkrivanja izostavljenih ili promijenjenih značenja.",q2Title:"Točnost govora",q2Text:"Ponovno prepoznavanje generiranog govora i usporedba s odobrenim tekstom.",q3Title:"Vrijeme i sinkronizacija",q3Text:"Provjera trajanja, pauza, početka i završetka govora te usklađenosti sa slikom.",q4Title:"Izvještaj razumljiv korisniku",q4Text:"Rezultati provjera prikazuju se jasno, s objašnjenjima i upozorenjima na hrvatskom.",qualityDisclaimer:"Automatske provjere pomažu u otkrivanju problema, ali ne jamče savršen prijevod ili sinkronizaciju. Konačna kvaliteta ovisi o jeziku, snimci i uvjetima obrade.",
    aboutEyebrow:"NEOVISAN PROJEKT U RAZVOJU",aboutTitle:"Razumjeti video. Na jeziku koji odabereš.",aboutText1:"Video Prevoditelj razvija se kao višejezični alat za obradu videozapisa. Hrvatski je početna razvojna točka, a dugoročni cilj je podrška različitim kombinacijama izvornih i ciljnih jezika.",aboutText2:"Mogućnosti se razvijaju i provjeravaju postupno. Prikazane funkcije predstavljaju smjer razvoja, a ne obećanje da je svaka već dostupna.",status:"Razvoj je u tijeku",footerLine:"Svaki jezik. Svaki video.",footerStatus:"Projekt u razvoju"
  },
  en: {
    navFeatures:"Features",navHow:"How it works",navQuality:"Quality checks",navAbout:"About",inDevelopment:"In development",
    eyebrow:"MULTILINGUAL VIDEO · IN DEVELOPMENT",heroTitle:"Every language.<br><span>Every video.</span>",heroCopy:"We are building a tool that makes video understandable and natural in the language you choose — with speech translation, distinct speaker voices, on-screen text translation and synchronization.",
    explore:"Explore features",howItWorks:"How it works",heroNote:"From any source language to your chosen target language.",languagePair:"LANGUAGE CONVERSION",sourceLanguage:"SOURCE LANGUAGE",targetLanguage:"TARGET LANGUAGE",pairNote:"Choose a language pair",languageNote:"Illustrative language examples. Actual support will depend on the availability of high-quality models for each language.",
    chipTranslate:"Translation",chipTranslateSub:"Meaning and context",chipVoices:"Voices",chipVoicesSub:"Multiple speakers",chipSync:"Synchronization",chipSyncSub:"Speech and picture",heroBottom:"LANGUAGE · VOICE · IMAGE · QUALITY",
    featuresEyebrow:"ONE TOOL · MANY LANGUAGES",featuresTitle:"Video without language barriers.",featuresIntro:"The goal is to translate between different source and target languages while preserving meaning, speakers and visual context.",
    f1Title:"Language-to-language translation",f1Text:"Choose a source and target language and translate in the direction you need.",f2Title:"Multiple speakers",f2Text:"Identify conversation participants and assign suitable voices to them.",f3Title:"Natural-sounding voices",f3Text:"Generate speech in the target language while aiming to preserve the character of the original delivery.",f4Title:"Text inside the image",f4Text:"Recognize and replace text embedded in the video frame, separately from ordinary subtitles.",f5Title:"Synchronization and lip-sync",f5Text:"Align speech duration, picture and lip movement where possible.",f6Title:"Original background audio",f6Text:"Aim to preserve music, ambience and other sounds from the original video.",
    workflowEyebrow:"A CLEAR WORKFLOW",workflowTitle:"From the source video to a new language version.",workflowIntro:"The process is divided into steps so each part can be checked and refined before the final video is created.",step1:"ANALYZE",step1Text:"Speech, languages, speakers and frames",step2:"TRANSLATE",step2Text:"Translation into the chosen language",step3:"SPEAK",step3Text:"Voices and timing alignment",step4:"FINISHED VIDEO",step4Text:"A new language version of the video",
    qualityEyebrow:"QUALITY ASSURANCE",qualityTitle:"Quality should be verifiable.",qualityIntro:"Automated checks should help detect possible errors, even when the user does not understand the source language.",q1Title:"Translation meaning",q1Text:"Compare source content and translation to identify omitted or altered meaning.",q2Title:"Speech accuracy",q2Text:"Recognize the generated speech again and compare it with the approved text.",q3Title:"Timing and synchronization",q3Text:"Check duration, pauses, speech start and end, and alignment with the picture.",q4Title:"A report people can understand",q4Text:"Present check results clearly, with explanations and warnings in the user's language.",qualityDisclaimer:"Automated checks help identify problems, but cannot guarantee perfect translation or synchronization. Final quality depends on the language, recording and processing conditions.",
    aboutEyebrow:"INDEPENDENT PROJECT IN DEVELOPMENT",aboutTitle:"Understand the video. In the language you choose.",aboutText1:"Video Prevoditelj is being developed as a multilingual video-processing tool. Croatian is the initial development focus; the long-term goal is to support different source and target language combinations.",aboutText2:"Features are being developed and tested step by step. The capabilities shown describe the development direction and are not a claim that every feature is already available.",status:"Development in progress",footerLine:"Every language. Every video.",footerStatus:"In development"
  }
};

const languageButton = document.getElementById("site-language");
function setSiteLanguage(language) {
  const dictionary = translations[language] || translations.hr;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.innerHTML = dictionary[key];
  });
  languageButton.textContent = language === "hr" ? "EN" : "HR";
  languageButton.setAttribute("aria-label", language === "hr" ? "Promijeni jezik stranice na engleski" : "Switch website language to Croatian");
  document.getElementById("swap-languages").setAttribute("aria-label", language === "hr" ? "Zamijeni izvorni i ciljni jezik" : "Swap source and target languages");
  document.title = language === "hr"
    ? "Video Prevoditelj — Svaki jezik. Svaki video."
    : "Video Prevoditelj — Every language. Every video.";
}
languageButton.addEventListener("click", () => {
  setSiteLanguage(document.documentElement.lang === "hr" ? "en" : "hr");
});

const swapButton = document.getElementById("swap-languages");
swapButton.addEventListener("click", () => {
  const source = document.getElementById("source-language");
  const target = document.getElementById("target-language");
  const previousSource = source.value;
  source.value = target.value;
  target.value = previousSource;
});
