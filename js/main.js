// Extensible website language system: Croatian, English, German and future locales.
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
    aboutEyebrow:"NEOVISAN PROJEKT U RAZVOJU",aboutTitle:"Razumjeti video. Na jeziku koji odabereš.",aboutText1:"Video Prevoditelj razvija se kao višejezični alat za obradu videozapisa. Hrvatski je početna razvojna točka, a dugoročni cilj je podrška različitim kombinacijama izvornih i ciljnih jezika.",aboutText2:"Mogućnosti se razvijaju i provjeravaju postupno. Prikazane funkcije predstavljaju smjer razvoja, a ne obećanje da je svaka već dostupna.",status:"Razvoj je u tijeku",footerLine:"Svaki jezik. Svaki video.",footerStatus:"Projekt u razvoju",navLabel:"Glavna navigacija",menuOpenLabel:"Otvori navigaciju",menuCloseLabel:"Zatvori navigaciju",brandLabel:"Video Prevoditelj — početna",siteLanguageLabel:"Jezik stranice",visualLabel:"Odabir izvornog i ciljnog jezika",swapLabel:"Zamijeni jezike",metaDescription:"Video Prevoditelj — višejezični prijevod, glasovna sinkronizacija i prilagodba videozapisa uz podršku za više govornika."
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
    aboutEyebrow:"INDEPENDENT PROJECT IN DEVELOPMENT",aboutTitle:"Understand the video. In the language you choose.",aboutText1:"Video Prevoditelj is being developed as a multilingual video-processing tool. Croatian is the initial development focus; the long-term goal is to support different source and target language combinations.",aboutText2:"Features are being developed and tested step by step. The capabilities shown describe the development direction and are not a claim that every feature is already available.",status:"Development in progress",footerLine:"Every language. Every video.",footerStatus:"In development",navLabel:"Main navigation",menuOpenLabel:"Open navigation",menuCloseLabel:"Close navigation",brandLabel:"Video Prevoditelj — home",siteLanguageLabel:"Website language",visualLabel:"Choose source and target languages",swapLabel:"Swap source and target languages",metaDescription:"Video Prevoditelj — multilingual translation, voice synchronization and video processing with support for multiple speakers."
  },

  de: {
    navFeatures:"Funktionen",navHow:"So funktioniert es",navQuality:"Qualitätsprüfung",navAbout:"Über das Projekt",inDevelopment:"In Entwicklung",
    eyebrow:"MEHRSPRACHIGES VIDEO · IN ENTWICKLUNG",heroTitle:"Jede Sprache.<br><span>Jedes Video.</span>",heroCopy:"Wir entwickeln ein Werkzeug, mit dem Videos in der von Ihnen gewählten Sprache verständlich werden – durch die Übersetzung gesprochener Inhalte, separate Stimmen für verschiedene Sprecher, die Übersetzung von Text im Videobild und die Synchronisierung.",
    explore:"Funktionen entdecken",howItWorks:"So funktioniert es",heroNote:"Von jeder Ausgangssprache zur gewünschten Zielsprache.",languagePair:"VIDEOÜBERSETZUNG",sourceLanguage:"AUSGANGSSPRACHE",targetLanguage:"ZIELSPRACHE",pairNote:"Sprachkombination auswählen",languageNote:"Beispielhafte Sprachauswahl. Die tatsächliche Unterstützung hängt von der Verfügbarkeit hochwertiger Modelle für die jeweilige Sprache ab.",
    chipTranslate:"Übersetzung",chipTranslateSub:"Bedeutung und Kontext",chipVoices:"Stimmen",chipVoicesSub:"Mehrere Sprecher",chipSync:"Synchronisierung",chipSyncSub:"Sprache und Bild",heroBottom:"SPRACHE · STIMME · BILD · QUALITÄT",
    featuresEyebrow:"EIN WERKZEUG · VIELE SPRACHEN",featuresTitle:"Videos ohne Sprachbarrieren.",featuresIntro:"Ziel ist es, Videos zwischen verschiedenen Ausgangs- und Zielsprachen zu übersetzen und dabei Bedeutung, Sprecher und visuellen Kontext zu erhalten.",
    f1Title:"Übersetzung zwischen Sprachen",f1Text:"Ausgangs- und Zielsprache auswählen und in die gewünschte Richtung übersetzen.",f2Title:"Mehrere Sprecher",f2Text:"Die Sprecher eines Gesprächs erkennen und jeder Person eine passende Stimme zuordnen.",f3Title:"Natürlich klingende Stimmen",f3Text:"Sprachausgabe in der Zielsprache erzeugen und dabei möglichst den Charakter der ursprünglichen Sprechweise bewahren.",f4Title:"Text im Bild",f4Text:"Im Videobild eingeblendete Texte erkennen und ersetzen – getrennt von normalen Untertiteln.",f5Title:"Synchronisierung von Sprache und Lippenbewegungen",f5Text:"Sprechdauer, Bild und Lippenbewegungen soweit möglich aufeinander abstimmen.",f6Title:"Originalton und Hintergrundgeräusche",f6Text:"Musik, Atmosphäre und andere Hintergrundgeräusche des Originalvideos möglichst erhalten.",
    workflowEyebrow:"EIN KLARER ABLAUF",workflowTitle:"Vom Originalvideo zu einer neuen Sprachfassung.",workflowIntro:"Der Prozess ist in Schritte unterteilt, damit jeder Teil vor der Erstellung des fertigen Videos geprüft und verbessert werden kann.",step1:"ANALYSIEREN",step1Text:"Gesprochene Inhalte, Sprachen, Sprecher und Videobilder",step2:"ÜBERSETZEN",step2Text:"Übersetzung in die gewählte Sprache",step3:"VERTONEN",step3Text:"Stimmen und zeitliche Abstimmung",step4:"FERTIGES VIDEO",step4Text:"Eine neue Sprachversion des Videos",
    qualityEyebrow:"QUALITÄTSPRÜFUNG",qualityTitle:"Qualität muss überprüfbar sein.",qualityIntro:"Automatische Prüfungen sollen mögliche Fehler erkennen helfen – auch wenn Nutzer die Ausgangssprache nicht verstehen.",q1Title:"Bedeutung der Übersetzung",q1Text:"Ausgangsinhalt und Übersetzung vergleichen, um ausgelassene oder veränderte Bedeutungen zu erkennen.",q2Title:"Genauigkeit der Sprachausgabe",q2Text:"Die erzeugte Sprache erneut erkennen und mit dem freigegebenen Text vergleichen.",q3Title:"Zeitliche Abstimmung und Synchronisierung",q3Text:"Dauer, Pausen, Beginn und Ende der Sprachausgabe sowie ihre Abstimmung mit dem Bild prüfen.",q4Title:"Ein klar verständlicher Prüfbericht",q4Text:"Prüfergebnisse klar darstellen – mit Erläuterungen und Hinweisen in der Sprache des Nutzers.",qualityDisclaimer:"Automatische Prüfungen helfen, Probleme zu erkennen, garantieren jedoch keine perfekte Übersetzung oder Synchronisierung. Die endgültige Qualität hängt von der Sprache, der Aufnahme und den Verarbeitungsbedingungen ab.",
    aboutEyebrow:"UNABHÄNGIGES PROJEKT IN ENTWICKLUNG",aboutTitle:"Verstehen Sie das Video. In der Sprache Ihrer Wahl.",aboutText1:"Video Prevoditelj wird als mehrsprachiges Werkzeug zur Videobearbeitung entwickelt. Kroatisch ist der Ausgangspunkt der Entwicklung; langfristig sollen verschiedene Kombinationen aus Ausgangs- und Zielsprachen unterstützt werden.",aboutText2:"Die Funktionen werden schrittweise entwickelt und geprüft. Die dargestellten Möglichkeiten zeigen die Entwicklungsrichtung und bedeuten nicht, dass bereits jede Funktion verfügbar ist.",status:"Entwicklung läuft",footerLine:"Jede Sprache. Jedes Video.",footerStatus:"Projekt in Entwicklung",
    navLabel:"Hauptnavigation",menuOpenLabel:"Navigation öffnen",menuCloseLabel:"Navigation schließen",brandLabel:"Video Prevoditelj – Startseite",siteLanguageLabel:"Sprache der Website",visualLabel:"Ausgangs- und Zielsprache auswählen",swapLabel:"Ausgangs- und Zielsprache tauschen",
    metaDescription:"Video Prevoditelj – mehrsprachige Übersetzung, Sprachsynchronisierung und Videobearbeitung mit Unterstützung für mehrere Sprecher."
  }
};

// Merge the additional website locales before browser-language detection.
Object.assign(translations, window.videoPrevoditeljExtraTranslations || {});
Object.assign(translations, window.videoPrevoditeljEuropeanTranslations || {});

const languageButton = document.getElementById("site-language");
const supportedSiteLanguages = Object.keys(translations);
const fallbackSiteLanguage = "en";

// Searchable website-language picker. The native select remains the source of truth.
const languagePicker = document.createElement("div");
languagePicker.className = "site-language-picker";
languagePicker.id = "site-language-picker";
languageButton.parentElement.parentElement.insertBefore(languagePicker, languageButton.parentElement);
languagePicker.appendChild(languageButton.parentElement);

const languageTrigger = document.createElement("button");
languageTrigger.type = "button";
languageTrigger.className = "language-picker-trigger";
languageTrigger.setAttribute("aria-haspopup", "listbox");
languageTrigger.setAttribute("aria-controls", "language-picker-options");
languageTrigger.setAttribute("aria-expanded", "false");
languageTrigger.setAttribute("aria-label", "Choose website language");
languageTrigger.innerHTML = '<span class="language-picker-code"></span><span class="language-picker-name"></span><span class="language-picker-chevron" aria-hidden="true">⌄</span>';

const languageMenu = document.createElement("div");
languageMenu.className = "language-picker-menu";
languageMenu.hidden = true;
const languageSearch = document.createElement("input");
languageSearch.type = "search";
languageSearch.className = "language-picker-search";
languageSearch.autocomplete = "off";
languageSearch.spellcheck = false;
languageSearch.setAttribute("aria-controls", "language-picker-options");
languageSearch.setAttribute("aria-expanded", "false");
const languageOptionsList = document.createElement("div");
languageOptionsList.className = "language-picker-options";
languageOptionsList.id = "language-picker-options";
languageOptionsList.setAttribute("role", "listbox");
const languageNoResults = document.createElement("p");
languageNoResults.className = "language-picker-empty";
languageNoResults.hidden = true;
languageMenu.append(languageSearch, languageOptionsList, languageNoResults);
languagePicker.insertBefore(languageTrigger, languageButton.parentElement);
languagePicker.appendChild(languageMenu);
languageButton.classList.add("native-language-select");

const languagePickerLabels = {
  hr:["Traži jezik…","Nema rezultata."],en:["Search languages…","No languages found."],
  de:["Sprache suchen…","Keine Sprache gefunden."],sq:["Kërko gjuhën…","Nuk u gjet asnjë gjuhë."],
  be:["Шукаць мову…","Мову не знойдзена."],bs:["Traži jezik…","Nije pronađen nijedan jezik."],
  bg:["Търсене на език…","Няма намерени езици."],cnr:["Traži jezik…","Nije pronađen nijedan jezik."],
  cs:["Hledat jazyk…","Nebyl nalezen žádný jazyk."],da:["Søg efter sprog…","Ingen sprog fundet."],
  et:["Otsi keelt…","Ühtegi keelt ei leitud."],fi:["Hae kieltä…","Kieliä ei löytynyt."],
  fr:["Rechercher une langue…","Aucune langue trouvée."],el:["Αναζήτηση γλώσσας…","Δεν βρέθηκε γλώσσα."],
  ga:["Cuardaigh teanga…","Níor aimsíodh aon teanga."],it:["Cerca una lingua…","Nessuna lingua trovata."],
  lv:["Meklēt valodu…","Valoda nav atrasta."],lt:["Ieškoti kalbos…","Kalbų nerasta."],
  hu:["Nyelv keresése…","Nem található nyelv."],mk:["Пребарај јазик…","Не е пронајден јазик."],
  mt:["Fittex lingwa…","Ma nstabet ebda lingwa."],nl:["Zoek een taal…","Geen talen gevonden."],
  no:["Søk etter språk…","Ingen språk funnet."],pl:["Szukaj języka…","Nie znaleziono języków."],
  pt:["Pesquisar idioma…","Nenhum idioma encontrado."],ro:["Caută o limbă…","Nu a fost găsită nicio limbă."],
  ru:["Поиск языка…","Языки не найдены."],sk:["Hľadať jazyk…","Nenašiel sa žiadny jazyk."],
  sl:["Išči jezik…","Ni najdenega jezika."],sr:["Претражи језик…","Није пронађен ниједан језик."],
  "sr-Cyrl":["Претражи језик…","Није пронађен ниједан језик."],
  es:["Buscar idioma…","No se encontraron idiomas."],sv:["Sök språk…","Inga språk hittades."],
  tr:["Dil ara…","Dil bulunamadı."],uk:["Шукати мову…","Мов не знайдено."]
};

function normalizeLanguageSearch(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
}

function languageOptionName(option) {
  return option.textContent.trim().replace(/^\p{Regional_Indicator}{2}\s*/u, "");
}

function refreshLanguagePicker() {
  const locale = languageButton.value || fallbackSiteLanguage;
  const labels = languagePickerLabels[locale] || languagePickerLabels.en;
  languageSearch.placeholder = labels[0];
  languageSearch.setAttribute("aria-label", labels[0].replace(/[.…]+$/u, ""));
  languageOptionsList.setAttribute("aria-label", (translations[locale] || translations.en).siteLanguageLabel || "Website languages");
  languageNoResults.textContent = labels[1];
  const selected = languageButton.selectedOptions[0];
  if (selected) {
    languageTrigger.querySelector(".language-picker-code").textContent = selected.value.toUpperCase();
    languageTrigger.querySelector(".language-picker-name").textContent = languageOptionName(selected);
    languageTrigger.setAttribute("aria-label", languageOptionName(selected) + " (" + selected.value.toUpperCase() + ")");
  }
  const englishNames = new Intl.DisplayNames(["en"], { type: "language" });
  const query = normalizeLanguageSearch(languageSearch.value);
  languageOptionsList.replaceChildren();
  let visibleCount = 0;
  Array.from(languageButton.options).forEach((option) => {
    const name = languageOptionName(option);
    let englishName = "";
    try { englishName = englishNames.of(option.value) || ""; } catch (error) {}
    const originalName = (option.dataset.nativeLabel || "").replace(/^\p{Regional_Indicator}{2}\s*/u, "");
    const clarificationAliases = option.dataset.searchClarifications || "";
    const searchText = normalizeLanguageSearch([name, option.value, englishName, originalName, clarificationAliases].join(" "));
    if (query && !searchText.includes(query)) return;
    const item = document.createElement("button");
    item.type = "button";
    item.className = "language-picker-option";
    item.setAttribute("role", "option");
    item.id = "language-option-" + option.value.replace(/[^a-z0-9-]/gi, "-");
    item.setAttribute("aria-selected", String(option.value === languageButton.value));
    item.innerHTML = '<span class="language-picker-code"></span><span class="language-picker-option-name"></span>';
    item.querySelector(".language-picker-code").textContent = option.value.toUpperCase();
    item.querySelector(".language-picker-option-name").textContent = name;
    item.addEventListener("click", () => {
      languageButton.value = option.value;
      languageButton.dispatchEvent(new Event("change", { bubbles: true }));
      closeLanguagePicker(true);
    });
    languageOptionsList.appendChild(item);
    visibleCount++;
  });
  languageNoResults.hidden = visibleCount !== 0;
}

function openLanguagePicker() {
  languageMenu.hidden = false;
  languageTrigger.setAttribute("aria-expanded", "true");
  languageSearch.value = "";
  refreshLanguagePicker();
  languageSearch.focus();
}

function closeLanguagePicker(returnFocus = false) {
  languageMenu.hidden = true;
  languageTrigger.setAttribute("aria-expanded", "false");
  if (returnFocus) languageTrigger.focus();
}

languageTrigger.addEventListener("click", () => {
  if (languageMenu.hidden) openLanguagePicker();
  else closeLanguagePicker();
});
languageSearch.addEventListener("input", refreshLanguagePicker);
languageSearch.addEventListener("keydown", (event) => {
  const items = Array.from(languageOptionsList.querySelectorAll(".language-picker-option"));
  if (event.key === "Escape") {
    event.preventDefault();
    closeLanguagePicker(true);
  } else if (event.key === "ArrowDown" && items.length) {
    event.preventDefault();
    items[0].focus();
  } else if (event.key === "Enter" && items.length) {
    event.preventDefault();
    items[0].click();
  }
});
function focusLanguageOption(index) {
  const items = Array.from(languageOptionsList.querySelectorAll(".language-picker-option"));
  if (!items.length) return;
  const targetIndex = Math.max(0, Math.min(index, items.length - 1));
  items[targetIndex].focus();
  items[targetIndex].scrollIntoView({ block: "nearest" });
}

languageOptionsList.addEventListener("keydown", (event) => {
  const items = Array.from(languageOptionsList.querySelectorAll(".language-picker-option"));
  const currentIndex = items.indexOf(event.target);
  if (currentIndex < 0) return;
  if (event.key === "ArrowDown") {
    event.preventDefault();
    focusLanguageOption(currentIndex + 1);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    if (currentIndex === 0) languageSearch.focus();
    else focusLanguageOption(currentIndex - 1);
  } else if (event.key === "Home") {
    event.preventDefault();
    focusLanguageOption(0);
  } else if (event.key === "End") {
    event.preventDefault();
    focusLanguageOption(items.length - 1);
  } else if (event.key === "Escape") {
    event.preventDefault();
    closeLanguagePicker(true);
  }
});
languagePicker.addEventListener("focusout", (event) => {
  if (!languagePicker.contains(event.relatedTarget)) closeLanguagePicker();
});
document.addEventListener("pointerdown", (event) => {
  if (!languagePicker.contains(event.target) && !languageMenu.hidden) closeLanguagePicker();
});


function detectBrowserLanguage() {
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || ""];
  for (const candidate of candidates) {
    const fullCode = String(candidate).replace("_", "-");
    if (fullCode.toLowerCase().startsWith("sr-cyrl")) return "sr-Cyrl";
    if (supportedSiteLanguages.includes(fullCode)) return fullCode;
    const code = fullCode.toLowerCase().split("-")[0];
    if (supportedSiteLanguages.includes(code)) return code;
  }
  return fallbackSiteLanguage;
}

function localizeLanguageOptions(locale) {
  // Serbian Latin pages must keep every language name in Latin script too.
  const displayNamesLocale = locale === "sr" ? "sr-Latn" : locale;
  let displayNames = null;
  try {
    if (Intl.DisplayNames.supportedLocalesOf([displayNamesLocale]).length) {
      displayNames = new Intl.DisplayNames([displayNamesLocale], { type: "language" });
    }
  } catch (error) {}

  document.querySelectorAll("#site-language, #source-language, #target-language").forEach((select) => {
    Array.from(select.options).forEach((option) => {
      if (!option.dataset.nativeLabel) option.dataset.nativeLabel = option.textContent.trim();
      const nativeLabel = option.dataset.nativeLabel;
      const match = nativeLabel.match(/^(\p{Regional_Indicator}{2})\s+(.+)$/u);
      const flag = match ? match[1] + " " : "";
      const fullNativeName = match ? match[2] : nativeLabel;
      // Keep native-language clarifications such as "(ook Vlaams)" and
      // "(România și Moldova)" even when the main language name is localized.
      const clarificationMatch = fullNativeName.match(/^(.*?)\s*(\([^()]*\))$/u);
      const nativeName = clarificationMatch ? clarificationMatch[1].trim() : fullNativeName;
      const localizedClarifications = {
        cs: {
          nl: "(včetně vlámštiny)",
          ro: "(Rumunsko a Moldavsko)",
          "sr-Cyrl": "(cyrilice)",
          sr: "(latinka)"
        },
        sk: {
          nl: "(vrátane flámčiny)",
          ro: "(Rumunsko a Moldavsko)",
          "sr-Cyrl": "(cyrilika)",
          sr: "(latinka)"
        },
        cnr: {
          nl: "(uključujući flamanski)",
          ro: "(Rumunija i Moldavija)",
          "sr-Cyrl": "(ćirilica)",
          sr: "(latinica)"
        },
        bs: {
          nl: "(uključujući flamanski)",
          ro: "(Rumunija i Moldavija)",
          "sr-Cyrl": "(ćirilica)",
          sr: "(latinica)"
        },
        sl: {
          nl: "(vključno s flamščino)",
          ro: "(Romunija in Moldavija)",
          "sr-Cyrl": "(cirilica)",
          sr: "(latinica)"
        },
        mk: {
          nl: "(вклучувајќи фламански)",
          ro: "(Романија и Молдавија)",
          "sr-Cyrl": "(кирилица)",
          sr: "(латиница)"
        },
        bg: {
          nl: "(включително фламандски)",
          ro: "(Румъния и Молдова)",
          "sr-Cyrl": "(кирилица)",
          sr: "(латиница)"
        },
        ro: {
          nl: "(inclusiv flamanda)",
          ro: "(România și Moldova)",
          "sr-Cyrl": "(chirilică)",
          sr: "(latină)"
        },
        el: {
          nl: "(συμπεριλαμβανομένων των φλαμανδικών)",
          ro: "(Ρουμανία και Μολδαβία)",
          "sr-Cyrl": "(κυριλλική γραφή)",
          sr: "(λατινική γραφή)"
        },
        et: {
          nl: "(sh flaami keel)",
          ro: "(Rumeenia ja Moldova)",
          "sr-Cyrl": "(kirillitsa)",
          sr: "(ladina kiri)"
        },
        fi: {
          nl: "(mukaan lukien flaami)",
          ro: "(Romania ja Moldova)",
          "sr-Cyrl": "(kyrillinen kirjoitusasu)",
          sr: "(latinalainen kirjoitusasu)"
        },
        fr: {
          nl: "(y compris le flamand)",
          ro: "(Roumanie et Moldavie)",
          "sr-Cyrl": "(écriture cyrillique)",
          sr: "(écriture latine)"
        },
        sq: {
          nl: "(përfshirë gjuhën flamande)",
          ro: "(Rumania dhe Moldavia)",
          "sr-Cyrl": "(shkrimi cirilik)",
          sr: "(shkrimi latin)"
        },
        be: {
          nl: "(у тым ліку фламандская)",
          ro: "(Румынія і Малдова)",
          "sr-Cyrl": "(кірыліца)",
          sr: "(лацінка)"
        },
        sr: {
          nl: "(uključujući flamanski)",
          ro: "(Rumunija i Moldavija)",
          "sr-Cyrl": "(ćirilica)",
          sr: "(latinica)"
        },
        it: {
          nl: "(compreso il fiammingo)",
          ro: "(Romania e Moldavia)",
          "sr-Cyrl": "(scrittura cirillica)",
          sr: "(scrittura latina)"
        },
        lv: {
          nl: "(ieskaitot flāmu valodu)",
          ro: "(Rumānija un Moldova)",
          "sr-Cyrl": "(kirilicas rakstība)",
          sr: "(latīņu rakstība)"
        },
        lt: {
          nl: "(įskaitant flamandų kalbą)",
          ro: "(Rumunija ir Moldova)",
          "sr-Cyrl": "(kirilica)",
          sr: "(lotyniška rašyba)"
        },
        "sr-Cyrl": {
          nl: "(укључујући фламански)",
          ro: "(Румунија и Молдавија)",
          "sr-Cyrl": "(ћирилица)",
          sr: "(латиница)"
        },
        hu: {
          nl: "(a flamand nyelvet is beleértve)",
          ro: "(Románia és Moldova)",
          "sr-Cyrl": "(cirill írás)",
          sr: "(latin betűs írás)"
        },
        mt: {
          nl: "(inkluża l-lingwa Fjamminga)",
          ro: "(ir-Rumanija u l-Moldova)",
          "sr-Cyrl": "(kitba Ċirillika)",
          sr: "(kitba Latina)"
        },
        da: {
          nl: "(herunder flamsk)",
          ro: "(Rumænien og Moldova)",
          "sr-Cyrl": "(kyrillisk skrift)",
          sr: "(latinsk skrift)"
        },
        no: {
          nl: "(inkludert flamsk)",
          ro: "(Romania og Moldova)",
          "sr-Cyrl": "(kyrillisk skrift)",
          sr: "(latinsk skrift)"
        },
        de: {
          nl: "(einschließlich Flämisch)",
          ro: "(Rumänien und Moldau)",
          "sr-Cyrl": "(kyrillische Schrift)",
          sr: "(lateinische Schrift)"
        },
        pl: {
          nl: "(w tym flamandzki)",
          ro: "(Rumunia i Mołdawia)",
          "sr-Cyrl": "(pismo cyrylickie)",
          sr: "(pismo łacińskie)"
        },
        pt: {
          nl: "(incluindo o flamengo)",
          ro: "(Roménia e Moldávia)",
          "sr-Cyrl": "(escrita cirílica)",
          sr: "(escrita latina)"
        },
        sv: {
          nl: "(inklusive flamländska)",
          ro: "(Rumänien och Moldavien)",
          "sr-Cyrl": "(kyrillisk skrift)",
          sr: "(latinsk skrift)"
        },
        tr: {
          nl: "(Flamanca dâhil)",
          ro: "(Romanya ve Moldova)",
          "sr-Cyrl": "(Kiril alfabesi)",
          sr: "(Latin alfabesi)"
        },
        en: {
          nl: "(including Flemish)",
          ro: "(Romania and Moldova)",
          "sr-Cyrl": "(Cyrillic script)",
          sr: "(Latin script)"
        },
        hr: {
          nl: "(uključujući flamanski)",
          ro: "(Rumunjska i Moldavija)",
          "sr-Cyrl": "(ćirilično pismo)",
          sr: "(latinično pismo)"
        },
        ga: {
          nl: "(an Fhlóndras san áireamh)",
          ro: "(an Rómáin agus an Mholdóiv)",
          "sr-Cyrl": "(aibítir Choireallach)",
          sr: "(aibítir Laidineach)"
        },
        nl: {
          nl: "(inclusief Vlaams)",
          ro: "(Roemenië en Moldavië)",
          "sr-Cyrl": "(Cyrillisch schrift)",
          sr: "(Latijns schrift)"
        },
        ru: {
          nl: "(включая фламандский)",
          ro: "(Румыния и Молдова)",
          "sr-Cyrl": "(кириллическая письменность)",
          sr: "(латинская письменность)"
        },
        es: {
          nl: "(incluido el flamenco)",
          ro: "(Rumanía y Moldavia)",
          "sr-Cyrl": "(escritura cirílica)",
          sr: "(escritura latina)"
        },
        uk: {
          nl: "(зокрема фламандську)",
          ro: "(Румунія та Молдова)",
          "sr-Cyrl": "(кириличне письмо)",
          sr: "(латинська абетка)"
        }
      };
      const clarificationText = localizedClarifications[locale]?.[option.value]
        || (clarificationMatch ? clarificationMatch[2] : "");
      // Search every localized clarification, not only the currently displayed one.
      option.dataset.searchClarifications = Object.values(localizedClarifications)
        .map((labels) => labels[option.value] || "")
        .concat(clarificationMatch ? clarificationMatch[2] : "")
        .join(" ");
      const clarification = clarificationText ? " " + clarificationText : "";
      let localizedName = "";

      try {
        localizedName = displayNames ? (displayNames.of(option.value) || "") : "";
      } catch (error) {}
      // Prefer standard localized language names where browser labels are less precise.
      if (locale === "uk" && option.value === "lv") localizedName = "Латвійська";
      if (locale === "sk" && option.value === "nl") localizedName = "Nizozemčina";

      if (!localizedName || localizedName.toLowerCase() === option.value.toLowerCase()) {
        localizedName = nativeName;
      }

      // Some browser locale names already include a parenthetical script/region label.
      // Remove that suffix before adding our single, consistently localized clarification.
      if (clarificationText) localizedName = localizedName.replace(/\s*\([^()]*\)\s*$/u, "");
      localizedName = localizedName.charAt(0).toLocaleUpperCase(displayNamesLocale) + localizedName.slice(1);
      option.textContent = flag + localizedName + clarification;
    });
  });
}

const localizedBrandNames = {
  sq: "PËRKTHYES VIDEO (VIDEO PREVODITELJ)",
  be: "ВІДЭАПЕРАКЛАДЧЫК (VIDEO PREVODITELJ)",
  bs: "VIDEO PREVODILAC (VIDEO PREVODITELJ)",
  bg: "ВИДЕО ПРЕВОДАЧ (VIDEO PREVODITELJ)",
  cnr: "VIDEO PREVODILAC (VIDEO PREVODITELJ)",
  cs: "VIDEO PŘEKLADAČ (VIDEO PREVODITELJ)",
  da: "VIDEOOVERSÆTTER (VIDEO PREVODITELJ)",
  en: "VIDEO TRANSLATOR (VIDEO PREVODITELJ)",
  et: "VIDEO TÕLKIJA (VIDEO PREVODITELJ)",
  fi: "VIDEOKÄÄNTÄJÄ (VIDEO PREVODITELJ)",
  fr: "TRADUCTEUR VIDÉO (VIDEO PREVODITELJ)",
  el: "ΜΕΤΑΦΡΑΣΤΗΣ ΒΙΝΤΕΟ (VIDEO PREVODITELJ)",
  hr: "VIDEO PREVODITELJ (VIDEO TRANSLATOR)",
  ga: "AISTRIÚCHÁN FÍSEÁIN (VIDEO PREVODITELJ)",
  it: "TRADUTTORE VIDEO (VIDEO PREVODITELJ)",
  lv: "VIDEO TULKOTĀJS (VIDEO PREVODITELJ)",
  lt: "VAIZDO ĮRAŠŲ VERTĖJAS (VIDEO PREVODITELJ)",
  hu: "VIDEÓFORDÍTÓ (VIDEO PREVODITELJ)",
  mk: "ВИДЕО ПРЕВЕДУВАЧ (VIDEO PREVODITELJ)",
  mt: "TRADUTTUR TAL-VIDJO (VIDEO PREVODITELJ)",
  nl: "VIDEOVERTALER (VIDEO PREVODITELJ)",
  no: "VIDEOOVERSETTER (VIDEO PREVODITELJ)",
  de: "VIDEOÜBERSETZER (VIDEO PREVODITELJ)",
  pl: "TŁUMACZ WIDEO (VIDEO PREVODITELJ)",
  pt: "TRADUTOR DE VÍDEO (VIDEO PREVODITELJ)",
  ro: "TRADUCĂTOR VIDEO (VIDEO PREVODITELJ)",
  ru: "ВИДЕОПЕРЕВОДЧИК (VIDEO PREVODITELJ)",
  sk: "VIDEO PREKLADAČ (VIDEO PREVODITELJ)",
  sl: "VIDEO PREVAJALEC (VIDEO PREVODITELJ)",
  "sr-Cyrl": "ВИДЕО ПРЕВОДИЛАЦ (VIDEO PREVODITELJ)",
  sr: "VIDEO PREVODILAC (VIDEO PREVODITELJ)",
  es: "TRADUCTOR DE VÍDEO (VIDEO PREVODITELJ)",
  sv: "VIDEÖVERSÄTTARE (VIDEO PREVODITELJ)",
  tr: "VİDEO ÇEVİRMENİ (VIDEO PREVODITELJ)",
  uk: "ВІДЕОПЕРЕКЛАДАЧ (VIDEO PREVODITELJ)"
};

function setSiteLanguage(language, remember = false) {
  const selectedLanguage = supportedSiteLanguages.includes(language) ? language : fallbackSiteLanguage;
  const dictionary = { ...translations.en, ...translations[selectedLanguage] };
  document.documentElement.lang = selectedLanguage;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) element.innerHTML = dictionary[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = dictionary[element.dataset.i18nAria];
    if (value) element.setAttribute("aria-label", value);
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    const value = dictionary[element.dataset.i18nContent];
    if (value) element.setAttribute("content", value);
  });
  languageButton.value = selectedLanguage;
  localizeLanguageOptions(selectedLanguage);
  refreshLanguagePicker();
  const localizedTitles = {
    hr: "Video Prevoditelj — Svaki jezik. Svaki video.",
    en: "Video Prevoditelj — Every language. Every video.",
    de: "Video Prevoditelj — Jede Sprache. Jedes Video.",
    es: "Video Prevoditelj — Cada idioma. Cada vídeo.",
    it: "Video Prevoditelj — Ogni lingua. Ogni video.",
    ru: "Video Prevoditelj — Любой язык. Любое видео.",
    fr: "Video Prevoditelj — Chaque langue. Chaque vidéo.",
    hu: "Video Prevoditelj — Minden nyelv. Minden videó."
  };
  const localizedBrand = localizedBrandNames[selectedLanguage] || localizedBrandNames.en;
  document.querySelectorAll("[data-i18n='brandName']").forEach((element) => {
    element.textContent = localizedBrand;
  });
  const titleFallback = localizedTitles[selectedLanguage] || localizedTitles.en;
  const titleSuffix = dictionary.siteTitle && dictionary.siteTitle.includes(" — ")
    ? dictionary.siteTitle.split(" — ").slice(1).join(" — ")
    : titleFallback.split(" — ").slice(1).join(" — ");
  document.title = `${localizedBrand} — ${titleSuffix}`;
  if (remember) {
    try { localStorage.setItem("videoPrevoditeljSiteLanguage", selectedLanguage); } catch (error) {}
  }
}

let initialSiteLanguage = "";
try { initialSiteLanguage = localStorage.getItem("videoPrevoditeljSiteLanguage") || ""; } catch (error) {}
setSiteLanguage(initialSiteLanguage || detectBrowserLanguage());
languageButton.addEventListener("change", () => setSiteLanguage(languageButton.value, true));

const menuToggle = document.getElementById("menu-toggle");
const siteNavigation = document.getElementById("site-navigation");

function setNavigationOpen(isOpen) {
  document.querySelector(".site-header").classList.toggle("nav-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  const dictionary = { ...translations.en, ...translations[languageButton.value] };
  menuToggle.setAttribute("aria-label", isOpen ? dictionary.menuCloseLabel : dictionary.menuOpenLabel);
}

menuToggle.addEventListener("click", () => {
  setNavigationOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

siteNavigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavigationOpen(false));
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 650) setNavigationOpen(false);
});


const swapButton = document.getElementById("swap-languages");
swapButton.addEventListener("click", () => {
  const source = document.getElementById("source-language");
  const target = document.getElementById("target-language");
  const previousSource = source.value;
  source.value = target.value;
  target.value = previousSource;
});
