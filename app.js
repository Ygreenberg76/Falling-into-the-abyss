const TIMELINE_KIND="jewish";
function stableEventId(event,index){const slug=String(event.title||"event").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,72)||"event";return TIMELINE_KIND+"-"+String(event.year).replace("-","bce-")+"-"+slug+(index!==undefined?"-"+index:"");}
const events = [
  {
    year:-1800, depth:180, title:"Jacob is given the name Israel", location:"Canaan / Biblical tradition",
    story:"According to Genesis, Jacob (Yaakov), son of Isaac and grandson of Abraham, is given the name Israel (Yisrael). His descendants are subsequently known as Bnei Yisrael — the Children of Israel. The biblical text is the source for this account; there is no independently established historical date for Jacob, so the date shown here is an approximate traditional-era placement rather than an archaeological date.",
    context:"This is the narrative starting point of the website, not the first independently attested historical event. The site distinguishes biblical tradition from later extra-biblical and archaeological evidence.",
    aftermath:"The name Israel becomes central to the biblical identity of Jacob's descendants and the traditions of the Twelve Tribes of Israel.",
    stats:{Type:"Biblical tradition / origin narrative",Evidence:"Biblical text; date historically uncertain"},
    sourceStatus:"Traditional biblical account — not independently dated",
    sources:[{label:"Genesis 32 — Jacob renamed Israel",url:"https://www.sefaria.org/Genesis.32.29?lang=bi"}]
  },
  {
    year:-1750, depth:350, title:"Bnei Yisrael — the Children of Israel", location:"Biblical tradition",
    story:"In the biblical narrative, the descendants of Jacob/Israel become known as Bnei Yisrael, the Children of Israel. The Twelve Tribes are traditionally traced to Jacob's sons and family. This entry establishes the meaning of the name before the timeline reaches independently attested references to Israel.",
    context:"This is a traditional genealogical and identity framework preserved in the Hebrew Bible. It should not be confused with archaeological proof of a single historical family from which every later Israelite descended.",
    aftermath:"The term Children of Israel becomes a recurring collective designation throughout the Torah and later biblical literature.",
    stats:{Type:"Biblical tradition / peoplehood",Evidence:"Biblical text; historical reconstruction uncertain"},
    sourceStatus:"Traditional biblical account",
    sources:[{label:"Genesis — Jacob and the Children of Israel",url:"https://www.sefaria.org/Genesis.35.10?lang=bi"}]
  },
  {
    year:-1650, depth:520, title:"Israel's family goes down to Egypt", location:"Egypt / Biblical tradition",
    story:"Genesis describes Jacob/Israel and his household moving to Egypt during a famine, where Joseph had risen to authority. This is part of the biblical origin narrative of Bnei Yisrael; no independent Egyptian record has been securely identified as documenting Jacob or Joseph.",
    context:"This entry is included because it is fundamental to the traditional story that leads to the Exodus. Its placement is approximate and should not be read as an established archaeological date.",
    aftermath:"The biblical narrative later describes the descendants of Israel becoming numerous in Egypt and being subjected to forced labor.",
    stats:{Type:"Biblical tradition / migration",Evidence:"Biblical text; independently unverified"},
    sourceStatus:"Traditional biblical account — date historically uncertain",
    sources:[{label:"Genesis 46 — Israel goes to Egypt",url:"https://www.sefaria.org/Genesis.46?lang=bi"}]
  },
  {
    year:-1300, depth:690, title:"Enslavement of Bnei Yisrael in Egypt", location:"Egypt / Biblical tradition",
    story:"The book of Exodus describes a new pharaoh enslaving the Children of Israel and imposing forced labor upon them. The account is foundational to Jewish history and identity, but historians have not found independent evidence establishing the biblical enslavement on the scale or in the form described.",
    context:"The site presents this as biblical tradition rather than a securely dated Egyptian historical event. Ancient Egypt did use forced labor and enslaved populations, but that fact alone does not independently verify the Exodus narrative.",
    aftermath:"In the biblical account, oppression leads to Moses' leadership and the departure of Bnei Yisrael from Egypt.",
    stats:{Type:"Biblical tradition / persecution and forced labor",Evidence:"Biblical text; historical scale and chronology uncertain"},
    sourceStatus:"Traditional biblical account",
    sources:[{label:"Exodus 1 — oppression of the Children of Israel",url:"https://www.sefaria.org/Exodus.1?lang=bi"}]
  },
  {
    year:-1250, depth:860, title:"The Exodus from Egypt", location:"Egypt → Sinai / Biblical tradition",
    story:"According to the Torah, Moses leads Bnei Yisrael out of slavery in Egypt. The Exodus becomes one of the central narratives of Jewish identity and religious memory. Scholars continue to debate whether the story preserves memories of smaller historical movements or events, but the biblical Exodus as narrated has not been independently established archaeologically.",
    context:"This marker deliberately separates religious and cultural tradition from independently attested history. The date is an approximate traditional-era placement, not a proven date.",
    aftermath:"The biblical narrative continues with the wilderness journey, covenant at Sinai, and the development of Israel as a people bound by a shared law and tradition.",
    stats:{Type:"Biblical tradition / liberation narrative",Evidence:"Biblical text; historicity and chronology debated"},
    sourceStatus:"Traditional biblical account — not independently established at the narrated scale",
    sources:[{label:"Exodus — departure from Egypt",url:"https://www.sefaria.org/Exodus.12?lang=bi"}]
  },
  {
    year:-1240, depth:1030, title:"Amalek attacks Bnei Yisrael", location:"Rephidim / Biblical tradition",
    story:"Exodus describes Amalek attacking the Israelites at Rephidim during the wilderness journey. Later biblical texts make Amalek a recurring enemy in Israelite memory. There is no independent contemporary evidence that securely identifies this particular battle.",
    context:"Because this is an account of armed conflict involving Bnei Yisrael, it belongs in the project's traditional-history section, but it is explicitly labeled as a biblical narrative rather than independently verified history.",
    aftermath:"The conflict becomes an enduring motif in biblical and later Jewish memory.",
    stats:{Type:"Biblical tradition / battle",Evidence:"Biblical text; independently unverified"},
    sourceStatus:"Traditional biblical account",
    sources:[{label:"Exodus 17 — battle with Amalek",url:"https://www.sefaria.org/Exodus.17?lang=bi"}]
  },
  {
    year:-1230, depth:1200, title:"Joshua and warfare in Canaan", location:"Canaan / Biblical tradition",
    story:"The book of Joshua describes Israelite campaigns against Canaanite cities after the wilderness period. Archaeology shows that Canaan underwent major political and social changes around the end of the Late Bronze Age, but it does not support a simple reconstruction in which every city in Joshua fell in one unified conquest exactly as narrated.",
    context:"Some sites named in Joshua experienced destruction in the relevant broad period, while others present different archaeological histories. Hazor, for example, was destroyed in the 13th century BCE, but the identity of those responsible remains debated.",
    aftermath:"Biblical tradition presents the campaigns as leading into settlement by the tribes of Israel; historical reconstruction instead points to a complex emergence of early Israel within Canaan.",
    stats:{Type:"Biblical tradition / conquest narratives",Evidence:"Mixed: biblical narrative plus archaeological evidence for regional upheaval; specific campaigns disputed"},
    sourceStatus:"Traditional narrative with partial archaeological context — details debated",
    sources:[{label:"Joshua — Canaan campaigns",url:"https://www.sefaria.org/Joshua.11?lang=bi"},{label:"Hazor archaeological context",url:"https://www.bibleodyssey.org/map-gallery/hazor-map"}]
  },
  {
    year:-1208, depth:1370, title:"Merneptah Stele: earliest extra-biblical reference to Israel", location:"Canaan",
    story:"An Egyptian royal victory inscription dating to about 1208 BCE contains the earliest widely accepted non-biblical reference to a people called Israel. Merneptah claims that this group was defeated during his campaign in Canaan. The Egyptian writing identifies Israel as a people rather than a city, territory, kingdom, or state.",
    context:"This marker is the site's transition from the traditional biblical narrative to independently attested evidence. It shows that a population known as Israel existed in Canaan by about 1208 BCE; it does not show that the later Kingdom of Israel already existed. The pharaoh's statement is an Egyptian royal victory claim, not proof that the people Israel were destroyed.",
    aftermath:"Later Iron Age evidence documents Israel and Judah as political kingdoms. Their precise development from earlier highland populations remains a subject of historical and archaeological research.",
    stats:{Type:"Egyptian campaign / earliest external Israel reference",Evidence:"Very high for inscription; interpretation of early Israel's organization remains debated"},
    sourceStatus:"Contemporary Egyptian inscription — earliest widely accepted extra-biblical Israel reference",
    sources:[{label:"Merneptah Stele — historical reference",url:"https://www.britannica.com/topic/Merneptah-Stele"}]
  },
  {
    year:-1150, depth:1540, title:"Philistine expansion and conflict with early Israel", location:"Southern Canaan / Philistia",
    story:"The Philistines established a distinctive material culture in the southern coastal plain as Egyptian control receded. Archaeological evidence supports the existence and expansion of Philistine centers and makes conflict with emerging Israelite groups historically plausible, although individual stories in Judges and Samuel cannot all be independently verified.",
    context:"This entry distinguishes the biblical narrative from archaeological and extra-biblical evidence where those sources differ.",
    aftermath:"Its place in the timeline is based on the best-supported broad chronology; ancient dates and campaign details may remain debated.",
    stats:{Type:"Ancient conflict / political transition",Evidence:"Archaeology supports Philistine settlement and regional conflict; biblical details vary in evidentiary strength"},
    sourceStatus:"Archaeology supports Philistine settlement and regional conflict; biblical details vary in evidentiary strength",
    sources:[{label:"Source / further reading",url:"https://resources.metmuseum.org/resources/metpublications/pdf/Assyria_to_Iberia_at_the_Dawn_of_the_Classical_Age.pdf"}]
  },
  {
    year:-1050, depth:1710, title:"Saul and the Philistine wars", location:"Israel / Philistia — biblical narrative",
    story:"The books of Samuel describe Saul as Israel's first king and portray his reign as dominated by warfare with the Philistines. Philistine-Israelite conflict fits the broader Iron Age setting supported by archaeology, but Saul's individual campaigns and chronology are known principally from the biblical narrative.",
    context:"This entry distinguishes the biblical narrative from archaeological and extra-biblical evidence where those sources differ.",
    aftermath:"Its place in the timeline is based on the best-supported broad chronology; ancient dates and campaign details may remain debated.",
    stats:{Type:"Ancient conflict / political transition",Evidence:"Biblical narrative within a historically plausible Iron Age conflict setting"},
    sourceStatus:"Biblical narrative within a historically plausible Iron Age conflict setting",
    sources:[{label:"Source / further reading",url:"https://www.sefaria.org/I_Samuel.13?lang=bi"}]
  },
  {
    year:-1010, depth:1880, title:"Battle of Mount Gilboa and death of Saul", location:"Mount Gilboa — biblical narrative",
    story:"According to 1 Samuel, Philistine forces defeated Israel at Mount Gilboa. Saul and his sons, including Jonathan, died during the battle. The event is important to the biblical transition from Saul's dynasty to David, but no contemporary external inscription securely documents the battle.",
    context:"This entry distinguishes the biblical narrative from archaeological and extra-biblical evidence where those sources differ.",
    aftermath:"Its place in the timeline is based on the best-supported broad chronology; ancient dates and campaign details may remain debated.",
    stats:{Type:"Ancient conflict / political transition",Evidence:"Biblical narrative; not independently attested"},
    sourceStatus:"Biblical narrative; not independently attested",
    sources:[{label:"Source / further reading",url:"https://www.sefaria.org/I_Samuel.31?lang=bi"}]
  },
  {
    year:-1000, depth:2050, title:"David's wars and rise of the Israelite monarchy", location:"Israel / Judah / Philistia",
    story:"Biblical tradition portrays David defeating Philistine forces and establishing rule from Jerusalem. Archaeology and inscriptions support the existence of Iron Age Judah and Israel, while the scale and political reach of David's kingdom remain debated. The later Tel Dan Stele contains the widely discussed phrase 'House of David,' providing external evidence for a Davidic dynasty.",
    context:"This entry distinguishes the biblical narrative from archaeological and extra-biblical evidence where those sources differ.",
    aftermath:"Its place in the timeline is based on the best-supported broad chronology; ancient dates and campaign details may remain debated.",
    stats:{Type:"Ancient conflict / political transition",Evidence:"Davidic dynasty has extra-biblical support; individual campaigns mainly biblical"},
    sourceStatus:"Davidic dynasty has extra-biblical support; individual campaigns mainly biblical",
    sources:[{label:"Source / further reading",url:"https://isac.uchicago.edu/sites/default/files/uploads/shared/docs/ois8.pdf"}]
  },
  {
    year:-930, depth:2220, title:"Division into the kingdoms of Israel and Judah", location:"Israel and Judah",
    story:"After Solomon, the biblical narrative describes the monarchy dividing into a northern Kingdom of Israel and a southern Kingdom of Judah. By the ninth century BCE, both kingdoms are visible in external inscriptions and the archaeological record.",
    context:"This entry distinguishes the biblical narrative from archaeological and extra-biblical evidence where those sources differ.",
    aftermath:"Its place in the timeline is based on the best-supported broad chronology; ancient dates and campaign details may remain debated.",
    stats:{Type:"Ancient conflict / political transition",Evidence:"Strong for existence of separate Iron Age kingdoms; precise biblical chronology debated"},
    sourceStatus:"Strong for existence of separate Iron Age kingdoms; precise biblical chronology debated",
    sources:[{label:"Source / further reading",url:"https://www.metmuseum.org/exhibitions/listings/2014/assyria-to-iberia/blog/posts/phoenicia-and-the-bible"}]
  },
  {
    year:-925, depth:2390, title:"Shoshenq I campaign in the southern Levant", location:"Judah / Israel / southern Levant",
    story:"Egyptian Pharaoh Shoshenq I campaigned in the Levant in the 10th century BCE. Egyptian inscriptions provide an external anchor for warfare affecting settlements associated with early Israel and Judah; the relationship to the biblical Shishak narrative is debated in detail.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"Egyptian military campaign",Evidence:"High for campaign; reconstruction of targets debated"},
    sourceStatus:"High for campaign; reconstruction of targets debated",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Sheshonk-I"}]
  },
  {
    year:-853, depth:2560, title:"Battle of Qarqar: Ahab of Israel against Assyria", location:"Qarqar, Syria",
    story:"The Assyrian king Shalmaneser III recorded a major battle at Qarqar against a coalition of Levantine rulers. His inscription names Ahab the Israelite among the coalition and credits him with a substantial chariot and infantry force. This is important external evidence for the northern Kingdom of Israel as a regional power.",
    context:"This entry distinguishes the biblical narrative from archaeological and extra-biblical evidence where those sources differ.",
    aftermath:"Its place in the timeline is based on the best-supported broad chronology; ancient dates and campaign details may remain debated.",
    stats:{Type:"Ancient conflict / political transition",Evidence:"Contemporary Assyrian royal inscription; military numbers may be propagandistic"},
    sourceStatus:"Contemporary Assyrian royal inscription; military numbers may be propagandistic",
    sources:[{label:"Source / further reading",url:"https://www.britishmuseum.org/collection/object/W_1848-1104-1"}]
  },
  {
    year:-840, depth:2730, title:"Mesha's revolt against Israel", location:"Moab / Kingdom of Israel",
    story:"The Moabite king Mesha recorded the recovery of territories from Israel in a royal inscription. The Mesha Stele is an unusually important contemporary non-biblical source for conflict between Moab and the Kingdom of Israel.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"War / revolt",Evidence:"Very high for core conflict"},
    sourceStatus:"Very high for core conflict",
    sources:[{label:"Source / further reading",url:"https://collections.louvre.fr/ark:/53355/cl010120339"}]
  },
  {
    year:-840, depth:2900, title:"Aramean wars and the Tel Dan Stele", location:"Northern Israel / Aram-Damascus",
    story:"An Aramaic victory inscription discovered at Tel Dan commemorates victories over kings associated with Israel and the 'House of David.' The inscription provides direct evidence for warfare between Aram-Damascus and the Israelite/Judahite kingdoms in the ninth century BCE.",
    context:"This entry distinguishes the biblical narrative from archaeological and extra-biblical evidence where those sources differ.",
    aftermath:"Its place in the timeline is based on the best-supported broad chronology; ancient dates and campaign details may remain debated.",
    stats:{Type:"Ancient conflict / political transition",Evidence:"Contemporary/near-contemporary monumental inscription; reconstruction has damaged portions"},
    sourceStatus:"Contemporary/near-contemporary monumental inscription; reconstruction has damaged portions",
    sources:[{label:"Source / further reading",url:"https://isac.uchicago.edu/sites/default/files/uploads/shared/docs/ois8.pdf"}]
  },
  {
    year:-734, depth:3070, title:"Tiglath-pileser III invades Israel and the Levant", location:"Kingdom of Israel / Galilee / Levant",
    story:"Assyrian expansion under Tiglath-pileser III transformed the region. Campaigns in the 730s BCE reduced the northern Kingdom of Israel, annexed territory and led to deportations, setting the stage for the final Assyrian conquest of Samaria a decade later.",
    context:"This entry distinguishes the biblical narrative from archaeological and extra-biblical evidence where those sources differ.",
    aftermath:"Its place in the timeline is based on the best-supported broad chronology; ancient dates and campaign details may remain debated.",
    stats:{Type:"Ancient conflict / political transition",Evidence:"Strong Assyrian and biblical evidence"},
    sourceStatus:"Strong Assyrian and biblical evidence",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Tiglath-pileser-III"}]
  },
  {
    year:-722, depth:3240, title:"Assyrian conquest of Samaria", location:"Samaria / Kingdom of Israel",
    story:"Assyria conquered Samaria and ended the northern Kingdom of Israel; deportations and resettlement followed.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Conquest / deportation",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.metmuseum.org/exhibitions/listings/2014/assyria-to-iberia/blog/posts/phoenicia-and-the-bible"}]
  },
  {
    year:-701, depth:3410, title:"Assyrian invasion of Judah and fall of Lachish", location:"Kingdom of Judah",
    story:"Sennacherib's forces devastated Judah and captured Lachish; Jerusalem survived the campaign.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Invasion / siege",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.metmuseum.org/exhibitions/listings/2014/assyria-to-iberia/blog/posts/sennacherib-and-jerusalem"}]
  },
  {
    year:-597, depth:3580, title:"First Babylonian capture of Jerusalem", location:"Jerusalem / Kingdom of Judah",
    story:"Nebuchadnezzar II captured Jerusalem after a revolt by Judah. King Jehoiachin, members of the royal court, soldiers, craftsmen and other elites were deported to Babylonia. This first major deportation preceded the later destruction of Jerusalem and the First Temple.",
    context:"This entry is included to show both violence directed at Jewish/Judean communities and conflicts in which Jewish rulers or factions were themselves participants.",
    aftermath:"The consequences are placed in the broader political development of Judea and the surrounding empires.",
    stats:{Type:"Ancient war / conquest / political conflict",Evidence:"Strong Babylonian chronicle and biblical evidence"},
    sourceStatus:"Strong Babylonian chronicle and biblical evidence",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Jerusalem/The-Babylonian-Exile"}]
  },
  {
    year:-587, depth:3750, title:"Babylonian destruction of Jerusalem and First Temple", location:"Jerusalem / Judah",
    story:"Babylonian forces captured Jerusalem, destroyed the First Temple and ended the Kingdom of Judah.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Conquest / destruction / exile",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Babylonian-Captivity"}]
  },
  {
    year:-539, depth:3920, title:"Cyrus conquers Babylon and permits return", location:"Babylonia / Persian Empire / Judah",
    story:"Cyrus II of Persia conquered Babylon in 539 BCE. Persian policy permitted displaced peoples, including Judeans, to restore sanctuaries and communities. Biblical texts connect this policy to the return from Babylonian exile and rebuilding in Jerusalem.",
    context:"This entry is included to show both violence directed at Jewish/Judean communities and conflicts in which Jewish rulers or factions were themselves participants.",
    aftermath:"The consequences are placed in the broader political development of Judea and the surrounding empires.",
    stats:{Type:"Ancient war / conquest / political conflict",Evidence:"Strong for Persian conquest and restoration policy; details of Judean return rely partly on biblical sources"},
    sourceStatus:"Strong for Persian conquest and restoration policy; details of Judean return rely partly on biblical sources",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Cyrus-the-Great"}]
  },
  {
    year:-332, depth:4090, title:"Alexander the Great conquers the Levant", location:"Levant / Judea",
    story:"Alexander's conquest ended Persian control of the Levant and brought Judea into the Hellenistic political world. Jerusalem itself was not the scene of a securely documented major battle in Alexander's campaign, but the conquest transformed the political environment in which later Jewish conflicts developed.",
    context:"This entry is included to show both violence directed at Jewish/Judean communities and conflicts in which Jewish rulers or factions were themselves participants.",
    aftermath:"The consequences are placed in the broader political development of Judea and the surrounding empires.",
    stats:{Type:"Ancient war / conquest / political conflict",Evidence:"Very high for regional conquest; later stories about Alexander and Jerusalem are less secure"},
    sourceStatus:"Very high for regional conquest; later stories about Alexander and Jerusalem are less secure",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Alexander-the-Great"}]
  },
  {
    year:-200, depth:4260, title:"Seleucid control of Judea after the Battle of Panium", location:"Judea / Coele-Syria",
    story:"Following decades of Ptolemaic-Seleucid warfare, Antiochus III's victory brought Judea under Seleucid rule. Initially Jewish institutions received protections, but later Seleucid political and fiscal crises contributed to the confrontation under Antiochus IV.",
    context:"This entry is included to show both violence directed at Jewish/Judean communities and conflicts in which Jewish rulers or factions were themselves participants.",
    aftermath:"The consequences are placed in the broader political development of Judea and the surrounding empires.",
    stats:{Type:"Ancient war / conquest / political conflict",Evidence:"Strong Hellenistic historical evidence"},
    sourceStatus:"Strong Hellenistic historical evidence",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Palestine/The-Hellenistic-age"}]
  },
  {
    year:-168, depth:4430, title:"Antiochus IV captures Jerusalem and suppresses Jewish practices", location:"Jerusalem / Judea",
    story:"During political turmoil in Judea, forces of Antiochus IV Epiphanes intervened in Jerusalem. Ancient Jewish sources describe killings, plunder of the Temple, restrictions on Jewish religious practices and the installation of a pagan cult in the sanctuary. These measures helped trigger armed revolt.",
    context:"This entry is included to show both violence directed at Jewish/Judean communities and conflicts in which Jewish rulers or factions were themselves participants.",
    aftermath:"The consequences are placed in the broader political development of Judea and the surrounding empires.",
    stats:{Type:"Ancient war / conquest / political conflict",Evidence:"Strong ancient literary evidence; exact sequence and motives debated"},
    sourceStatus:"Strong ancient literary evidence; exact sequence and motives debated",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Antiochus-IV-Epiphanes"}]
  },
  {
    year:-167, depth:4600, title:"Maccabean Revolt", location:"Judaea",
    story:"A Jewish revolt broke out against Seleucid rule amid Antiochus IV's coercive policies and conflict within Judaean society.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Revolt / religious persecution",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Maccabean-Revolt"}]
  },
  {
    year:-164, depth:4770, title:"Maccabees recapture and rededicate the Temple", location:"Jerusalem / Judea",
    story:"Forces led by Judas Maccabeus gained control of Jerusalem's Temple precinct and rededicated the sanctuary after its desecration under Seleucid rule. The event became the basis for Hanukkah, while warfare against Seleucid forces continued.",
    context:"This entry is included to show both violence directed at Jewish/Judean communities and conflicts in which Jewish rulers or factions were themselves participants.",
    aftermath:"The consequences are placed in the broader political development of Judea and the surrounding empires.",
    stats:{Type:"Ancient war / conquest / political conflict",Evidence:"Strong ancient literary evidence"},
    sourceStatus:"Strong ancient literary evidence",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Hanukkah"}]
  },
  {
    year:-142, depth:4940, title:"Hasmonean independence emerges", location:"Judea",
    story:"Under Simon, the Hasmonean leadership achieved effective political independence from Seleucid control. The dynasty that emerged from the revolt later expanded beyond Judea through warfare and conquest.",
    context:"This entry is included to show both violence directed at Jewish/Judean communities and conflicts in which Jewish rulers or factions were themselves participants.",
    aftermath:"The consequences are placed in the broader political development of Judea and the surrounding empires.",
    stats:{Type:"Ancient war / conquest / political conflict",Evidence:"Strong ancient literary and historical evidence"},
    sourceStatus:"Strong ancient literary and historical evidence",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/topic/Hasmonean-dynasty"}]
  },
  {
    year:-125, depth:5110, title:"Hasmonean conquest of Idumea", location:"Idumea / southern Judea",
    story:"John Hyrcanus expanded the Hasmonean state into Idumea. Ancient sources report that Idumeans were incorporated into the Judean polity and required to adopt Jewish practices including circumcision. Modern historians debate how best to characterize the process and its degree of coercion.",
    context:"This entry is included to show both violence directed at Jewish/Judean communities and conflicts in which Jewish rulers or factions were themselves participants.",
    aftermath:"The consequences are placed in the broader political development of Judea and the surrounding empires.",
    stats:{Type:"Ancient war / conquest / political conflict",Evidence:"Ancient literary evidence; nature and degree of forced conversion debated"},
    sourceStatus:"Ancient literary evidence; nature and degree of forced conversion debated",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/John-Hyrcanus-I"}]
  },
  {
    year:-103, depth:5280, title:"Hasmonean expansion under Alexander Jannaeus", location:"Judea and neighboring territories",
    story:"Alexander Jannaeus expanded Hasmonean territory through repeated wars against neighboring cities and peoples. His reign also saw severe internal Jewish conflict between the monarchy and opponents associated in later sources with the Pharisees.",
    context:"This entry is included to show both violence directed at Jewish/Judean communities and conflicts in which Jewish rulers or factions were themselves participants.",
    aftermath:"The consequences are placed in the broader political development of Judea and the surrounding empires.",
    stats:{Type:"Ancient war / conquest / political conflict",Evidence:"Ancient literary evidence; casualty figures and factional descriptions require caution"},
    sourceStatus:"Ancient literary evidence; casualty figures and factional descriptions require caution",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Alexander-Jannaeus"}]
  },
  {
    year:-88, depth:5450, title:"Hasmonean civil conflict and repression", location:"Judea",
    story:"Ancient accounts describe bitter internal conflict during Alexander Jannaeus's reign, including rebellion against the king and brutal reprisals. Josephus reports mass executions, though his dramatic numbers and details must be treated cautiously.",
    context:"This entry is included to show both violence directed at Jewish/Judean communities and conflicts in which Jewish rulers or factions were themselves participants.",
    aftermath:"The consequences are placed in the broader political development of Judea and the surrounding empires.",
    stats:{Type:"Ancient war / conquest / political conflict",Evidence:"Ancient literary evidence, principally Josephus; exact numbers uncertain"},
    sourceStatus:"Ancient literary evidence, principally Josephus; exact numbers uncertain",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Alexander-Jannaeus"}]
  },
  {
    year:-67, depth:5620, title:"Hasmonean civil war: Hyrcanus II and Aristobulus II", location:"Judea / Jerusalem",
    story:"A succession dispute between Hyrcanus II and Aristobulus II escalated into civil war. Both sides sought outside support, creating the conditions for Roman general Pompey to intervene in Judea.",
    context:"This entry is included to show both violence directed at Jewish/Judean communities and conflicts in which Jewish rulers or factions were themselves participants.",
    aftermath:"The consequences are placed in the broader political development of Judea and the surrounding empires.",
    stats:{Type:"Ancient war / conquest / political conflict",Evidence:"Strong ancient literary evidence"},
    sourceStatus:"Strong ancient literary evidence",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Hyrcanus-II"}]
  },
  {
    year:-63, depth:5790, title:"Pompey's siege and capture of Jerusalem", location:"Jerusalem",
    story:"Roman general Pompey intervened in a Hasmonean civil war, besieged Jerusalem and brought Judaea into Rome's sphere.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Siege / Roman intervention",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Pompey-the-Great"}]
  },
  {
    year:-37, depth:5960, title:"Herod and Roman forces capture Jerusalem", location:"Jerusalem",
    story:"Herod, backed by Roman forces, besieged and captured Jerusalem from Antigonus II Mattathias, the last Hasmonean king. The conquest ended the independent Hasmonean monarchy and established Herod as Rome's client king of Judea.",
    context:"This entry is included to show both violence directed at Jewish/Judean communities and conflicts in which Jewish rulers or factions were themselves participants.",
    aftermath:"The consequences are placed in the broader political development of Judea and the surrounding empires.",
    stats:{Type:"Ancient war / conquest / political conflict",Evidence:"Strong ancient literary and Roman-period historical evidence"},
    sourceStatus:"Strong ancient literary and Roman-period historical evidence",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Herod-king-of-Judaea"}]
  },
  {
    year:6, depth:6130, title:"Judea becomes a Roman province and census resistance", location:"Judea",
    story:"Rome removed Herod Archelaus and incorporated Judea under direct Roman administration. The census associated with Quirinius provoked resistance remembered in ancient sources and helped shape later anti-Roman movements.",
    context:"This event is presented with attention to the limits and biases of surviving ancient sources, especially where later literary accounts supply casualty figures or motives.",
    aftermath:"Its consequences affected Jewish political autonomy, settlement, communal relations, or the wider Roman and Byzantine environment.",
    stats:{Type:"Roman/Byzantine conflict",Evidence:"Ancient literary evidence; political context well established"},
    sourceStatus:"Ancient literary evidence; political context well established",
    sources:[{label:"Academic / reference source",url:"https://www.cambridge.org/core/books/ruling-class-of-judaea/introduction/479D7B62CB7776BBBBF8D79755A1A25D"}]
  },
  {
    year:38, depth:6300, title:"Alexandria anti-Jewish violence", location:"Alexandria, Roman Egypt",
    story:"Severe communal violence erupted in Alexandria between Greek and Jewish inhabitants amid a political dispute under the Roman prefect Aulus Avilius Flaccus. Philo describes Jews being driven into a restricted quarter, homes and shops looted, and people assaulted and killed. Modern historians often describe the episode as one of antiquity's clearest large-scale anti-Jewish outbreaks.",
    context:"Roman and Byzantine Palestine contained imperial repression, Jewish resistance, and intercommunal violence. This entry identifies the participants rather than treating every conflict as a single continuous ethnic war.",
    aftermath:"The consequences are described conservatively where ancient authors give dramatic or conflicting casualty claims.",
    stats:{Type:"Roman/Byzantine conflict or persecution",Evidence:"Strong contemporary literary evidence from Philo; exact casualty totals unknown"},
    sourceStatus:"Strong contemporary literary evidence from Philo; exact casualty totals unknown",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Alexandria-Egypt"}]
  },
  {
    year:46, depth:6470, title:"Roman crucifixion of Jacob and Simon, sons of Judas the Galilean", location:"Judea",
    story:"Josephus records that the Roman procurator Tiberius Julius Alexander ordered the crucifixion of Jacob and Simon, sons of Judas the Galilean, whose movement had resisted Roman taxation. The episode illustrates continuing armed resistance and Roman repression before the great revolt of 66 CE.",
    context:"Roman and Byzantine Palestine contained imperial repression, Jewish resistance, and intercommunal violence. This entry identifies the participants rather than treating every conflict as a single continuous ethnic war.",
    aftermath:"The consequences are described conservatively where ancient authors give dramatic or conflicting casualty claims.",
    stats:{Type:"Roman/Byzantine conflict or persecution",Evidence:"Ancient literary evidence, principally Josephus"},
    sourceStatus:"Ancient literary evidence, principally Josephus",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Palestine/Roman-Palestine"}]
  },
  {
    year:50, depth:6640, title:"Jewish–Samaritan violence under Roman rule", location:"Judea / Samaria",
    story:"After Galilean pilgrims were killed while traveling through Samaria, Jewish groups retaliated against Samaritan villages. Roman intervention followed. The episode shows that violence in Roman Palestine was not simply Jews against Rome but also included serious intercommunal conflict.",
    context:"Roman and Byzantine Palestine contained imperial repression, Jewish resistance, and intercommunal violence. This entry identifies the participants rather than treating every conflict as a single continuous ethnic war.",
    aftermath:"The consequences are described conservatively where ancient authors give dramatic or conflicting casualty claims.",
    stats:{Type:"Roman/Byzantine conflict or persecution",Evidence:"Ancient literary evidence; details primarily Josephus"},
    sourceStatus:"Ancient literary evidence; details primarily Josephus",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Samaria-historical-region-Palestine"}]
  },
  {
    year:64, depth:6810, title:"Gessius Florus and escalating violence in Judea", location:"Jerusalem / Judea",
    story:"Roman procurator Gessius Florus became notorious in Jewish sources for harsh taxation and violence. His seizure of funds from the Temple treasury and brutal suppression of protests in Jerusalem helped turn long-standing tensions into open revolt.",
    context:"Roman and Byzantine Palestine contained imperial repression, Jewish resistance, and intercommunal violence. This entry identifies the participants rather than treating every conflict as a single continuous ethnic war.",
    aftermath:"The consequences are described conservatively where ancient authors give dramatic or conflicting casualty claims.",
    stats:{Type:"Roman/Byzantine conflict or persecution",Evidence:"Strong ancient literary evidence; motives and details filtered through hostile sources"},
    sourceStatus:"Strong ancient literary evidence; motives and details filtered through hostile sources",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/First-Jewish-Revolt"}]
  },
  {
    year:66, depth:6980, title:"First Jewish–Roman War", location:"Roman Judaea",
    story:"A major Jewish revolt against Roman rule began in 66 CE and was crushed over several years.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"War / revolt",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/First-Jewish-Revolt"}]
  },
  {
    year:66, depth:7150, title:"Defeat of Cestius Gallus at Beth Horon", location:"Judea",
    story:"Early in the revolt against Rome, the Syrian governor Cestius Gallus advanced on Jerusalem and then withdrew. Judaean forces attacked the retreat near Beth Horon and inflicted a serious Roman defeat, greatly strengthening the rebellion and ensuring a major imperial response.",
    context:"This event is presented with attention to the limits and biases of surviving ancient sources, especially where later literary accounts supply casualty figures or motives.",
    aftermath:"Its consequences affected Jewish political autonomy, settlement, communal relations, or the wider Roman and Byzantine environment.",
    stats:{Type:"Roman/Byzantine conflict",Evidence:"Strong ancient literary evidence; exact casualty totals uncertain"},
    sourceStatus:"Strong ancient literary evidence; exact casualty totals uncertain",
    sources:[{label:"Academic / reference source",url:"https://www.cambridge.org/core/books/history-of-the-jewish-war/neros-war-i-the-blunder-of-cestius-gallus/96D313480094F1FE648A41266B60CCA4"}]
  },
  {
    year:67, depth:7320, title:"Roman campaign in Galilee", location:"Galilee",
    story:"Roman forces under Vespasian and Titus systematically retook Galilee during the First Jewish–Roman War. Major centers including Jotapata fell after sieges, with large-scale deaths, enslavement and displacement reported by Josephus.",
    context:"Roman and Byzantine Palestine contained imperial repression, Jewish resistance, and intercommunal violence. This entry identifies the participants rather than treating every conflict as a single continuous ethnic war.",
    aftermath:"The consequences are described conservatively where ancient authors give dramatic or conflicting casualty claims.",
    stats:{Type:"Roman/Byzantine conflict or persecution",Evidence:"Strong ancient literary and archaeological evidence; casualty numbers in Josephus may be inflated"},
    sourceStatus:"Strong ancient literary and archaeological evidence; casualty numbers in Josephus may be inflated",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/First-Jewish-Revolt"}]
  },
  {
    year:68, depth:7490, title:"Jewish factional fighting inside Jerusalem", location:"Jerusalem",
    story:"As Roman pressure increased, rival Jewish factions fought violently for control of Jerusalem. Ancient accounts describe killings and destruction within the city before and during the Roman siege. This internal conflict weakened the defense and demonstrates that the war was also a Jewish civil struggle, not simply Romans against Jews.",
    context:"This event is presented with attention to the limits and biases of surviving ancient sources, especially where later literary accounts supply casualty figures or motives.",
    aftermath:"Its consequences affected Jewish political autonomy, settlement, communal relations, or the wider Roman and Byzantine environment.",
    stats:{Type:"Roman/Byzantine conflict",Evidence:"Strong ancient literary evidence, especially Josephus; interpretation shaped by his political perspective"},
    sourceStatus:"Strong ancient literary evidence, especially Josephus; interpretation shaped by his political perspective",
    sources:[{label:"Academic / reference source",url:"https://www.cambridge.org/core/books/ruling-class-of-judaea/independent-jewish-state-ad-6770/44967201B40388C31963DCEEC72C9029"}]
  },
  {
    year:70, depth:7660, title:"Destruction of Jerusalem and Second Temple", location:"Jerusalem",
    story:"Roman forces under Titus captured Jerusalem and destroyed the Second Temple. Ancient casualty totals are disputed.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Siege / destruction",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Siege-of-Jerusalem-70"}]
  },
  {
    year:73, depth:7830, title:"Siege and fall of Masada", location:"Masada, Judean Desert",
    story:"Roman forces besieged the fortress of Masada, held by Jewish rebels after the fall of Jerusalem. Josephus reports that the defenders chose mass suicide rather than capture. Archaeology confirms the Roman siege works and destruction, while historians debate aspects of Josephus's account of the final deaths.",
    context:"Roman and Byzantine Palestine contained imperial repression, Jewish resistance, and intercommunal violence. This entry identifies the participants rather than treating every conflict as a single continuous ethnic war.",
    aftermath:"The consequences are described conservatively where ancient authors give dramatic or conflicting casualty claims.",
    stats:{Type:"Roman/Byzantine conflict or persecution",Evidence:"Very strong archaeological evidence for siege; final suicide narrative depends on Josephus"},
    sourceStatus:"Very strong archaeological evidence for siege; final suicide narrative depends on Josephus",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Masada"}]
  },
  {
    year:115, depth:8000, title:"Kitos War / Diaspora Revolt", location:"Eastern Roman Empire",
    story:"Jewish revolts erupted in several eastern Roman provinces during Trajan's reign and were violently suppressed.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Revolt / suppression",Evidence:"High; casualty totals uncertain"},
    sourceStatus:"High; casualty totals uncertain",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/topic/Judaism/The-Roman-period-63-bce-135-ce"}]
  },
  {
    year:116, depth:8170, title:"Trajanic revolt spreads through Jewish diaspora", location:"Egypt, Cyrenaica, Cyprus and Mesopotamia",
    story:"During Trajan's eastern wars, major Jewish uprisings and intercommunal violence erupted across several regions of the Roman world. Jewish rebels, Roman forces and local populations suffered heavily. Ancient casualty numbers are extremely large and generally regarded with caution.",
    context:"This event is presented with attention to the limits and biases of surviving ancient sources, especially where later literary accounts supply casualty figures or motives.",
    aftermath:"Its consequences affected Jewish political autonomy, settlement, communal relations, or the wider Roman and Byzantine environment.",
    stats:{Type:"Roman/Byzantine conflict",Evidence:"Multiple ancient sources; scale clear but casualty totals unreliable"},
    sourceStatus:"Multiple ancient sources; scale clear but casualty totals unreliable",
    sources:[{label:"Academic / reference source",url:"https://www.cambridge.org/core/books/cambridge-history-of-judaism/political-social-and-economic-life-in-the-land-of-israel-66c-235/9B8F740CD3C91D2600B977B8A5EA2A09"}]
  },
  {
    year:117, depth:8340, title:"Roman suppression of the Diaspora Revolt", location:"Cyrenaica / Egypt / Cyprus / Mesopotamia",
    story:"The Kitos War or Diaspora Revolt spread through several eastern Roman provinces. Ancient sources describe extensive killing by both Jewish rebels and their opponents. Roman forces eventually suppressed the revolts with devastating consequences for several Jewish communities.",
    context:"Roman and Byzantine Palestine contained imperial repression, Jewish resistance, and intercommunal violence. This entry identifies the participants rather than treating every conflict as a single continuous ethnic war.",
    aftermath:"The consequences are described conservatively where ancient authors give dramatic or conflicting casualty claims.",
    stats:{Type:"Roman/Byzantine conflict or persecution",Evidence:"Well-attested revolt; ancient casualty figures highly unreliable"},
    sourceStatus:"Well-attested revolt; ancient casualty figures highly unreliable",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/topic/Judaism/The-Roman-period-63-bce-135-ce"}]
  },
  {
    year:132, depth:8510, title:"Bar Kokhba Revolt", location:"Judaea",
    story:"Bar Kokhba led a major Jewish revolt against Rome. Roman suppression devastated Judaea; ancient casualty figures require caution.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"War / revolt / devastation",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Bar-Kokhba-Revolt"}]
  },
  {
    year:135, depth:8680, title:"Roman suppression after the Bar Kokhba Revolt", location:"Judea",
    story:"After defeating Bar Kokhba's revolt, Rome devastated much of Judea. Ancient sources describe enormous losses, enslavement and destruction. Jerusalem was refounded as the Roman colony Aelia Capitolina, and Jewish access to the city was heavily restricted.",
    context:"Roman and Byzantine Palestine contained imperial repression, Jewish resistance, and intercommunal violence. This entry identifies the participants rather than treating every conflict as a single continuous ethnic war.",
    aftermath:"The consequences are described conservatively where ancient authors give dramatic or conflicting casualty claims.",
    stats:{Type:"Roman/Byzantine conflict or persecution",Evidence:"Strong literary, epigraphic and archaeological evidence; ancient casualty totals debated"},
    sourceStatus:"Strong literary, epigraphic and archaeological evidence; ancient casualty totals debated",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Bar-Kokhba-Revolt"}]
  },
  {
    year:351, depth:8850, title:"Jewish revolt against Constantius Gallus", location:"Galilee / Sepphoris",
    story:"A Jewish revolt broke out in Roman Palestine during the reign of Constantius II and his cousin Gallus. Rebels seized or attacked several centers, including Sepphoris. Roman forces suppressed the uprising, and ancient accounts report significant destruction.",
    context:"Roman and Byzantine Palestine contained imperial repression, Jewish resistance, and intercommunal violence. This entry identifies the participants rather than treating every conflict as a single continuous ethnic war.",
    aftermath:"The consequences are described conservatively where ancient authors give dramatic or conflicting casualty claims.",
    stats:{Type:"Roman/Byzantine conflict or persecution",Evidence:"Historically attested but surviving literary accounts are brief and sometimes contradictory"},
    sourceStatus:"Historically attested but surviving literary accounts are brief and sometimes contradictory",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Palestine/Roman-Palestine"}]
  },
  {
    year:415, depth:9020, title:"Expulsion of Jews from Alexandria under Cyril", location:"Alexandria, Byzantine Egypt",
    story:"During violent conflict among Christian, Jewish and imperial factions in Alexandria, Patriarch Cyril led action against the city's Jewish community after an outbreak of communal violence. Socrates Scholasticus reports that synagogues were seized and many Jews were expelled. The scale and permanence of the expulsion are debated.",
    context:"Roman and Byzantine Palestine contained imperial repression, Jewish resistance, and intercommunal violence. This entry identifies the participants rather than treating every conflict as a single continuous ethnic war.",
    aftermath:"The consequences are described conservatively where ancient authors give dramatic or conflicting casualty claims.",
    stats:{Type:"Roman/Byzantine conflict or persecution",Evidence:"Late-antique literary evidence; scale and sequence debated"},
    sourceStatus:"Late-antique literary evidence; scale and sequence debated",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Saint-Cyril-of-Alexandria"}]
  },
  {
    year:529, depth:9190, title:"Samaritan revolts and Jewish communities in Byzantine Palestine", location:"Palestine",
    story:"Repeated Samaritan revolts against Byzantine rule brought severe warfare to Palestine in the sixth century. Jewish communities lived within the same contested landscape and appear in some accounts as participants or victims depending on locality and episode. The conflicts devastated parts of the region.",
    context:"Roman and Byzantine Palestine contained imperial repression, Jewish resistance, and intercommunal violence. This entry identifies the participants rather than treating every conflict as a single continuous ethnic war.",
    aftermath:"The consequences are described conservatively where ancient authors give dramatic or conflicting casualty claims.",
    stats:{Type:"Roman/Byzantine conflict or persecution",Evidence:"Revolts well attested; specific Jewish participation varies by source and episode"},
    sourceStatus:"Revolts well attested; specific Jewish participation varies by source and episode",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Palestine/Roman-Palestine"}]
  },
  {
    year:614, depth:9360, title:"Sasanian capture of Jerusalem", location:"Jerusalem, Byzantine Palestine",
    story:"Sasanian Persian forces captured Jerusalem during the Byzantine–Sasanian war. Jewish groups participated on the Persian side; Christian inhabitants suffered extensive violence. Later accounts differ substantially on casualty numbers and the roles of participants.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"Siege / conquest / communal violence",Evidence:"Core conquest high; massacre details and numbers disputed"},
    sourceStatus:"Core conquest high; massacre details and numbers disputed",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Jerusalem/Roman-rule"}]
  },
  {
    year:622, depth:9530, title:"Muhammad's Hijra to Medina", location:"Medina, Arabia",
    story:"Muhammad (c. 570–632 CE) migrated from Mecca to Medina in 622. Medina included Jewish tribes as well as Arab groups. This event establishes the political setting for later conflicts already documented in the timeline.",
    context:"This marker separates political change and legal status from direct episodes of violence.",
    aftermath:"Jewish life varied substantially across regions and rulers; the timeline records both coexistence and conflict.",
    stats:{Type:"Political / communal transition",Evidence:"The Hijra is securely historical; many details of community agreements survive in later Islamic literary sources."},
    sourceStatus:"The Hijra is securely historical; many details of community agreements survive in later Islamic literary sources.",
    sources:[{label:"Encyclopaedia Britannica — Muhammad",url:"https://www.britannica.com/biography/Muhammad"}]
  },
  {
    year:624, depth:9700, title:"Banu Qaynuqa conflict", location:"Medina",
    story:"Early Islamic literary traditions describe a conflict between Muhammad's Medinan community and Banu Qaynuqa, followed by the group's expulsion.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Conflict / expulsion",Evidence:"Later literary sources; details debated"},
    sourceStatus:"Later literary sources; details debated",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Muhammad"}]
  },
  {
    year:625, depth:9870, title:"Banu Nadir conflict", location:"Medina",
    story:"Early Islamic sources describe Muhammad's conflict with Banu Nadir and their expulsion from Medina.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Conflict / expulsion",Evidence:"Later literary sources; details debated"},
    sourceStatus:"Later literary sources; details debated",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Muhammad"}]
  },
  {
    year:627, depth:10040, title:"Banu Qurayza episode", location:"Medina",
    story:"Islamic tradition describes the surrender of Banu Qurayza after the Battle of the Trench and the execution of many adult males; details and numbers are debated.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Siege / execution",Evidence:"Later literary sources; numbers disputed"},
    sourceStatus:"Later literary sources; numbers disputed",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/Muhammad"}]
  },
  {
    year:628, depth:10210, title:"Khaybar campaign", location:"Khaybar, Arabia",
    story:"Muhammad's forces defeated the Jewish oasis communities of Khaybar; agreements allowed many inhabitants to remain under new political conditions.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Military campaign",Evidence:"Broad event established; narrative details derive from Islamic sources"},
    sourceStatus:"Broad event established; narrative details derive from Islamic sources",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Khaybar"}]
  },
  {
    year:629, depth:10380, title:"Byzantine restoration and reported anti-Jewish reprisals", location:"Jerusalem / Byzantine Palestine",
    story:"After Emperor Heraclius restored Byzantine control, later traditions describe persecution and killings of Jews accused of collaborating with the Persians. The existence of renewed restrictions is credible, but accounts of a systematic empire-wide massacre or a specific Heraclean oath are late and disputed.",
    context:"Roman and Byzantine Palestine contained imperial repression, Jewish resistance, and intercommunal violence. This entry identifies the participants rather than treating every conflict as a single continuous ethnic war.",
    aftermath:"The consequences are described conservatively where ancient authors give dramatic or conflicting casualty claims.",
    stats:{Type:"Roman/Byzantine conflict or persecution",Evidence:"Evidence for restrictions stronger than later massacre narratives"},
    sourceStatus:"Evidence for restrictions stronger than later massacre narratives",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Palestine/Roman-Palestine"}]
  },
  {
    year:638, depth:10550, title:"Muslim conquest of Jerusalem", location:"Jerusalem",
    story:"Jerusalem passed from Byzantine to early Muslim rule during the Arab conquests. Later traditions connect the new administration with renewed Jewish access or settlement after Byzantine restrictions, although details differ among sources.",
    context:"This marker separates political change and legal status from direct episodes of violence.",
    aftermath:"Jewish life varied substantially across regions and rulers; the timeline records both coexistence and conflict.",
    stats:{Type:"Political / communal transition",Evidence:"The conquest is securely historical; detailed surrender narratives and early communal policies vary among later sources."},
    sourceStatus:"The conquest is securely historical; detailed surrender narratives and early communal policies vary among later sources.",
    sources:[{label:"Encyclopaedia Britannica — Jerusalem history",url:"https://www.britannica.com/place/Jerusalem/Roman-rule"}]
  },
  {
    year:717, depth:10720, title:"Jewish life under early Islamic rule and dhimmi status", location:"Early Islamic territories",
    story:"Across the early Islamic centuries, Jewish and Christian communities generally lived as protected but legally subordinate non-Muslim populations. Taxes, restrictions and local practice varied greatly across rulers, places and periods.",
    context:"This marker separates political change and legal status from direct episodes of violence.",
    aftermath:"Jewish life varied substantially across regions and rulers; the timeline records both coexistence and conflict.",
    stats:{Type:"Political / communal transition",Evidence:"Broad legal-historical framework is established; enforcement and specific rules varied considerably."},
    sourceStatus:"Broad legal-historical framework is established; enforcement and specific rules varied considerably.",
    sources:[{label:"Encyclopaedia Britannica — Dhimmi",url:"https://www.britannica.com/topic/dhimmi"}]
  },
  {
    year:1011, depth:10890, title:"Persecution under al-Hakim", location:"Fatimid Caliphate",
    story:"Under Fatimid caliph al-Hakim, discriminatory and coercive measures were imposed on Christians and Jews, including restrictions and destruction of houses of worship. The intensity and chronology of policies varied over his reign.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"Religious persecution",Evidence:"High for persecution; not a single massacre"},
    sourceStatus:"High for persecution; not a single massacre",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/biography/al-Hakim-Fatimid-caliph"}]
  },
  {
    year:1066, depth:11060, title:"Granada massacre", location:"Granada, al-Andalus",
    story:"A mob attacked Granada's Jewish community and killed the Jewish vizier Joseph ibn Naghrela; medieval sources describe extensive killing.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Massacre",Evidence:"Established; medieval numerical estimates uncertain"},
    sourceStatus:"Established; medieval numerical estimates uncertain",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/topic/anti-Semitism/Anti-Semitism-in-medieval-Europe"}]
  },
  {
    year:1095, depth:11230, title:"Pope Urban II calls the First Crusade", location:"Clermont, France",
    story:"Pope Urban II called for an armed expedition toward the eastern Mediterranean. The call was not formally directed against European Jews, but crusading mobilization was followed by severe anti-Jewish attacks in the Rhineland in 1096.",
    context:"This marker separates political change and legal status from direct episodes of violence.",
    aftermath:"Jewish life varied substantially across regions and rulers; the timeline records both coexistence and conflict.",
    stats:{Type:"Political / communal transition",Evidence:"The crusading call is well documented; surviving versions of Urban's speech were written after the event."},
    sourceStatus:"The crusading call is well documented; surviving versions of Urban's speech were written after the event.",
    sources:[{label:"Encyclopaedia Britannica — Council of Clermont",url:"https://www.britannica.com/event/Council-of-Clermont"}]
  },
  {
    year:1096, depth:11400, title:"Speyer massacre", location:"Speyer, Holy Roman Empire",
    story:"As First Crusade violence spread through the Rhineland, attackers targeted the Jewish community of Speyer. The bishop protected many Jews, but a number were murdered.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"Crusader-era massacre",Evidence:"High; medieval chronicles"},
    sourceStatus:"High; medieval chronicles",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/antisemitism-in-history-from-the-early-church-to-1400"}]
  },
  {
    year:1096, depth:11570, title:"Worms massacre", location:"Worms, Holy Roman Empire",
    story:"Crusaders and local participants attacked Jews in Worms during the First Crusade. Many Jews were killed despite attempts to shelter under episcopal protection.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"Crusader-era massacre",Evidence:"High; medieval chronicles"},
    sourceStatus:"High; medieval chronicles",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/antisemitism-in-history-from-the-early-church-to-1400"}]
  },
  {
    year:1096, depth:11740, title:"Mainz massacre", location:"Mainz, Holy Roman Empire",
    story:"The Jewish community of Mainz was attacked during the First Crusade despite taking refuge with the archbishop. Medieval accounts describe mass killing and suicide under threat of forced conversion.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"Crusader-era massacre",Evidence:"High; medieval chronicles; exact totals vary"},
    sourceStatus:"High; medieval chronicles; exact totals vary",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/antisemitism-in-history-from-the-early-church-to-1400"}]
  },
  {
    year:1096, depth:11910, title:"Rhineland massacres during the First Crusade", location:"Worms, Mainz, Cologne and Rhineland",
    story:"Crusading bands and local mobs attacked Jewish communities as the First Crusade moved east.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Massacres",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/antisemitism-in-history-from-the-early-church-to-1400"}]
  },
  {
    year:1099, depth:12080, title:"Crusader capture of Jerusalem", location:"Jerusalem",
    story:"First Crusade forces captured Jerusalem in July 1099 and massacred Muslim and Jewish inhabitants. Jewish residents were among those killed during the conquest.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"Siege / massacre",Evidence:"Very high for conquest and massacre; exact numbers disputed"},
    sourceStatus:"Very high for conquest and massacre; exact numbers disputed",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Crusades/The-First-Crusade-and-the-establishment-of-the-Latin-states"}]
  },
  {
    year:1144, depth:12250, title:"Norwich accusation and the emergence of the blood libel", location:"Norwich, England",
    story:"After the death of William of Norwich, Jews were falsely accused of ritual murder. The accusation became an influential model for the medieval blood libel: the fabricated claim that Jews murdered Christian children for religious purposes. Similar accusations later triggered persecution and violence across Europe.",
    context:"This marker distinguishes documented persecution from the false accusations used to justify it.",
    aftermath:"The event contributed to the wider development of anti-Jewish restrictions, expulsions or recurring conspiracy myths in medieval Europe.",
    stats:{Type:"Medieval persecution",Evidence:"Well documented as the emergence of a medieval accusation; the ritual-murder claim itself was false."},
    sourceStatus:"Well documented as the emergence of a medieval accusation; the ritual-murder claim itself was false.",
    sources:[{label:"USHMM — Blood Libel",url:"https://encyclopedia.ushmm.org/content/en/article/blood-libel"}]
  },
  {
    year:1146, depth:12420, title:"Second Crusade violence and Almohad persecution", location:"Western Europe / North Africa / Iberia",
    story:"The mid-12th century brought anti-Jewish violence connected to crusading in Europe and coercive Almohad policies in North Africa and Iberia.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Persecution / massacre",Evidence:"High for broad pattern"},
    sourceStatus:"High for broad pattern",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/antisemitism-in-history-from-the-early-church-to-1400"}]
  },
  {
    year:1171, depth:12590, title:"Blois blood-libel executions", location:"Blois, France",
    story:"Dozens of Jews were burned after a false ritual-murder accusation, an early major blood-libel prosecution.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Execution / persecution",Evidence:"High; exact details from medieval sources"},
    sourceStatus:"High; exact details from medieval sources",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/blood-libel"}]
  },
  {
    year:1189, depth:12760, title:"London coronation riots", location:"London, England",
    story:"Violence broke out against Jews around the coronation of Richard I in 1189. Attacks spread beyond London during the following months and helped set the stage for the York massacre.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"Anti-Jewish riot",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.english-heritage.org.uk/visit/places-to-visit/cliffords-tower/history-and-stories/massacre-of-the-jews/"}]
  },
  {
    year:1190, depth:12930, title:"York massacre at Clifford's Tower", location:"York, England",
    story:"About 150 members of York's Jewish community were besieged in the royal castle. Many killed their families and themselves rather than face forced conversion or murder; survivors who emerged were killed by attackers.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"Massacre / forced-conversion threat",Evidence:"Very high; multiple chronicles and administrative records"},
    sourceStatus:"Very high; multiple chronicles and administrative records",
    sources:[{label:"Source / further reading",url:"https://www.english-heritage.org.uk/visit/places-to-visit/cliffords-tower/history-and-stories/history/"}]
  },
  {
    year:1235, depth:13100, title:"Fulda blood-libel accusations", location:"Fulda, Holy Roman Empire",
    story:"After the deaths of Christian children at Fulda, local Jews were accused of ritual murder. The accusation contributed to violence and became one of the prominent medieval blood-libel cases later repeated across Europe.",
    context:"This marker distinguishes documented persecution from the false accusations used to justify it.",
    aftermath:"The event contributed to the wider development of anti-Jewish restrictions, expulsions or recurring conspiracy myths in medieval Europe.",
    stats:{Type:"Medieval persecution",Evidence:"The accusation and persecution are historically documented; the ritual-murder allegation was false."},
    sourceStatus:"The accusation and persecution are historically documented; the ritual-murder allegation was false.",
    sources:[{label:"USHMM — Blood Libel",url:"https://encyclopedia.ushmm.org/content/en/article/blood-libel"}]
  },
  {
    year:1236, depth:13270, title:"Anjou and Poitou attacks on Jewish communities", location:"Western France",
    story:"Crusading violence in western France targeted Jewish communities in Anjou and Poitou. Medieval sources describe killings and forced conversion pressures.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"Massacre / crusading violence",Evidence:"Documented in medieval scholarship; totals vary"},
    sourceStatus:"Documented in medieval scholarship; totals vary",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/antisemitism-in-history-from-the-early-church-to-1400"}]
  },
  {
    year:1255, depth:13440, title:"Lincoln blood-libel case", location:"Lincoln, England",
    story:"After the death of a Christian boy known as Little Saint Hugh, Jews were falsely accused of ritual murder. Eighteen Jews were executed following proceedings encouraged by the crown.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"Blood libel / judicial persecution",Evidence:"High; accusation itself was false"},
    sourceStatus:"High; accusation itself was false",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/blood-libel"}]
  },
  {
    year:1286, depth:13610, title:"Munich blood-libel persecution", location:"Munich, Bavaria",
    story:"A blood-libel accusation in Munich became part of the expanding medieval pattern in which false ritual-murder claims exposed Jewish communities to persecution and violence.",
    context:"This marker distinguishes documented persecution from the false accusations used to justify it.",
    aftermath:"The event contributed to the wider development of anti-Jewish restrictions, expulsions or recurring conspiracy myths in medieval Europe.",
    stats:{Type:"Medieval persecution",Evidence:"The medieval accusation is documented; the ritual-murder allegation was false."},
    sourceStatus:"The medieval accusation is documented; the ritual-murder allegation was false.",
    sources:[{label:"USHMM — Blood Libel",url:"https://encyclopedia.ushmm.org/content/en/article/blood-libel"}]
  },
  {
    year:1290, depth:13780, title:"Expulsion of Jews from England", location:"England",
    story:"Edward I ordered the expulsion of Jews from England in 1290 after decades of discriminatory taxation, restrictions and violence. Jewish communal life in England was formally ended for centuries.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"State expulsion / persecution",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.english-heritage.org.uk/learn/story-of-england/medieval/religion/"}]
  },
  {
    year:1298, depth:13950, title:"Rintfleisch massacres", location:"Franconia and Bavaria",
    story:"Anti-Jewish massacres spread through numerous German communities under the Rintfleisch movement.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Massacre wave",Evidence:"High; totals vary"},
    sourceStatus:"High; totals vary",
    sources:[{label:"Source / further reading",url:"https://www.cambridge.org/core/books/abs/cambridge-world-history-of-genocide/genocidal-massacres-of-jews-in-medieval-western-europe-10961392/00724C8FEFEDF90A56EE4CF62E2CB536"}]
  },
  {
    year:1320, depth:14120, title:"Shepherds' Crusade attacks", location:"France and northern Iberia",
    story:"Bands associated with the Shepherds' Crusade attacked Jewish communities across parts of France and northern Iberia.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Massacre wave",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.cambridge.org/core/books/abs/cambridge-world-history-of-genocide/genocidal-massacres-of-jews-in-medieval-western-europe-10961392/00724C8FEFEDF90A56EE4CF62E2CB536"}]
  },
  {
    year:1336, depth:14290, title:"Armleder massacres", location:"German lands",
    story:"Armed bands attacked Jewish communities across parts of the German lands during the 1330s.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Massacre wave",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.cambridge.org/core/books/abs/cambridge-world-history-of-genocide/genocidal-massacres-of-jews-in-medieval-western-europe-10961392/00724C8FEFEDF90A56EE4CF62E2CB536"}]
  },
  {
    year:1348, depth:14460, title:"Black Death massacres", location:"Central and Western Europe",
    story:"Jews were falsely accused of causing the plague by poisoning wells, triggering massacres and destruction of communities across Europe.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Massacre / persecution",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/antisemitism-in-history-from-the-early-church-to-1400"}]
  },
  {
    year:1349, depth:14630, title:"Strasbourg massacre during the Black Death", location:"Strasbourg, Holy Roman Empire",
    story:"During Black Death persecutions, Strasbourg authorities and citizens burned a large number of Jews after false accusations that Jews had poisoned wells and caused the plague.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"Massacre / persecution",Evidence:"Very high for massacre; exact number varies"},
    sourceStatus:"Very high for massacre; exact number varies",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/antisemitism-in-history-from-the-early-church-to-1400"}]
  },
  {
    year:1391, depth:14800, title:"Anti-Jewish massacres in Iberia", location:"Castile and Aragon",
    story:"Urban violence swept Jewish communities in Spain, killing Jews and driving many others into forced conversion.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Massacre / forced conversion",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.cambridge.org/core/books/abs/cambridge-world-history-of-genocide/genocidal-massacres-of-jews-in-medieval-western-europe-10961392/00724C8FEFEDF90A56EE4CF62E2CB536"}]
  },
  {
    year:1421, depth:14970, title:"Vienna Gesera", location:"Duchy of Austria",
    story:"Austrian Jews were arrested, dispossessed, expelled or executed during the Vienna Gesera.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Persecution / executions / expulsion",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.jewishvirtuallibrary.org/the-vienna-gesera"}]
  },
  {
    year:1475, depth:15140, title:"Trent blood-libel persecution", location:"Trent, Prince-Bishopric of Trent",
    story:"After a Christian child disappeared, local Jews were accused of ritual murder, tortured and executed. The ritual-murder allegation was false and became one of Europe's most influential blood libels.",
    context:"This entry distinguishes the securely attested core event from later narrative details where the evidence requires caution.",
    aftermath:"Consequences and casualty figures are presented conservatively; exact totals are omitted where surviving sources do not support confidence.",
    stats:{Type:"Blood libel / executions",Evidence:"High; ritual-murder claim false"},
    sourceStatus:"High; ritual-murder claim false",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/blood-libel"}]
  },
  {
    year:1478, depth:15310, title:"Spanish Inquisition begins", location:"Spain",
    story:"The Spanish Inquisition targeted alleged heresy, including converted Jews accused of secretly practicing Judaism; torture and executions followed.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"State persecution / executions",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/antisemitism"}]
  },
  {
    year:1492, depth:15480, title:"Expulsion of Jews from Spain", location:"Spain",
    story:"The Alhambra Decree ordered practicing Jews to convert or leave Spain, producing mass displacement and severe hardship.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Expulsion / persecution",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Spanish-Inquisition"}]
  },
  {
    year:1497, depth:15650, title:"Forced conversion of Jews in Portugal", location:"Kingdom of Portugal",
    story:"After many Jews expelled from Spain entered Portugal, King Manuel I ordered Jews to leave his kingdom. In practice, authorities prevented most from departing and coerced mass baptism in 1497, creating a large population of New Christians.",
    context:"This event is presented within its political and social setting and distinguishes documented violence from disputed casualty figures or false accusations.",
    aftermath:"Its consequences affected Jewish security, migration, legal status or communal organization in the early modern period.",
    stats:{Type:"Early modern persecution / communal violence",Evidence:"State policy and forced conversion are well documented; estimates of the affected population vary."},
    sourceStatus:"State policy and forced conversion are well documented; estimates of the affected population vary.",
    sources:[{label:"National Library of Israel — Spanish expulsion and Portugal",url:"https://www.nli.org.il/en/discover/judaism/jewish-history/spain-jews-expulsion"}]
  },
  {
    year:1510, depth:15820, title:"Brandenburg host-desecration persecution", location:"Brandenburg, Holy Roman Empire",
    story:"Jews in Brandenburg were accused in a host-desecration case, leading to executions and expulsion. Such accusations falsely alleged that Jews abused consecrated Christian communion wafers and repeatedly served as triggers for persecution.",
    context:"This event is presented within its political and social setting and distinguishes documented violence from disputed casualty figures or false accusations.",
    aftermath:"Its consequences affected Jewish security, migration, legal status or communal organization in the early modern period.",
    stats:{Type:"Early modern persecution / communal violence",Evidence:"The prosecution and executions are historical; the supernatural host-desecration accusation was a religious libel."},
    sourceStatus:"The prosecution and executions are historical; the supernatural host-desecration accusation was a religious libel.",
    sources:[{label:"USHMM — Antisemitism in history",url:"https://encyclopedia.ushmm.org/content/en/article/antisemitism-in-history-from-the-early-church-to-1400?series=30"}]
  },
  {
    year:1648, depth:15990, title:"Khmelnytsky uprising massacres", location:"Polish–Lithuanian Commonwealth / Ukraine",
    story:"During the Khmelnytsky uprising, Jewish communities were among populations subjected to widespread killing and destruction. Historical death estimates vary greatly.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"War / massacre wave",Evidence:"High; totals disputed"},
    sourceStatus:"High; totals disputed",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Khmelnytsky-Insurrection"}]
  },
  {
    year:1648, depth:16160, title:"Nemyriv massacre during the Khmelnytsky uprising", location:"Nemyriv, Polish-Lithuanian Commonwealth",
    story:"During the Khmelnytsky uprising, Cossack and allied forces captured Nemyriv and killed many Jewish inhabitants as well as other opponents. Jewish chronicles remembered the event as one of the great catastrophes of 1648.",
    context:"This event is presented within its political and social setting and distinguishes documented violence from disputed casualty figures or false accusations.",
    aftermath:"Its consequences affected Jewish security, migration, legal status or communal organization in the early modern period.",
    stats:{Type:"Early modern persecution / communal violence",Evidence:"The massacre is well attested in contemporary and near-contemporary chronicles; exact casualty totals are disputed."},
    sourceStatus:"The massacre is well attested in contemporary and near-contemporary chronicles; exact casualty totals are disputed.",
    sources:[{label:"YIVO Encyclopedia — Khmelnytsky uprising",url:"https://yivoencyclopedia.org/article.aspx/Khmelnytsky_Uprising"}]
  },
  {
    year:1648, depth:16330, title:"Tulchyn massacre during the Khmelnytsky uprising", location:"Tulchyn, Polish-Lithuanian Commonwealth",
    story:"At Tulchyn, Jews and Polish defenders initially resisted besieging forces. Contemporary Jewish accounts describe a betrayal followed by mass killing. The episode forms part of the wider 1648–49 devastation of Jewish communities.",
    context:"This event is presented within its political and social setting and distinguishes documented violence from disputed casualty figures or false accusations.",
    aftermath:"Its consequences affected Jewish security, migration, legal status or communal organization in the early modern period.",
    stats:{Type:"Early modern persecution / communal violence",Evidence:"The event is documented in Jewish chronicles; precise numbers and some narrative details remain uncertain."},
    sourceStatus:"The event is documented in Jewish chronicles; precise numbers and some narrative details remain uncertain.",
    sources:[{label:"YIVO Encyclopedia — Khmelnytsky uprising",url:"https://yivoencyclopedia.org/article.aspx/Khmelnytsky_Uprising"}]
  },
  {
    year:1768, depth:16500, title:"Uman massacre during the Koliivshchyna uprising", location:"Uman, Polish-Lithuanian Commonwealth",
    story:"Haidamak rebels captured Uman during the Koliivshchyna uprising and killed large numbers of Jews, Polish nobles, clergy and other inhabitants. Later accounts give widely varying casualty figures, so the scale should be described without treating one traditional number as certain.",
    context:"This event is presented within its political and social setting and distinguishes documented violence from disputed casualty figures or false accusations.",
    aftermath:"Its consequences affected Jewish security, migration, legal status or communal organization in the early modern period.",
    stats:{Type:"Early modern persecution / communal violence",Evidence:"The massacre is historical; casualty estimates vary widely in later sources."},
    sourceStatus:"The massacre is historical; casualty estimates vary widely in later sources.",
    sources:[{label:"Encyclopaedia Britannica — Uman",url:"https://www.britannica.com/place/Uman"}]
  },
  {
    year:1819, depth:16670, title:"Hep-Hep riots", location:"German states",
    story:"Anti-Jewish riots beginning in Würzburg spread through several German cities during a period of debate over Jewish emancipation. Crowds attacked Jewish homes, businesses and individuals while shouting the cry from which the riots took their name.",
    context:"This event is presented within its political and social setting and distinguishes documented violence from disputed casualty figures or false accusations.",
    aftermath:"Its consequences affected Jewish security, migration, legal status or communal organization in the early modern period.",
    stats:{Type:"Early modern persecution / communal violence",Evidence:"Well documented through contemporary records; motives combined anti-Jewish prejudice with political and economic tensions."},
    sourceStatus:"Well documented through contemporary records; motives combined anti-Jewish prejudice with political and economic tensions.",
    sources:[{label:"Encyclopaedia Britannica — antisemitism",url:"https://www.britannica.com/topic/antisemitism"}]
  },
  {
    year:1821, depth:16840, title:"Odessa anti-Jewish riot", location:"Odessa, Russian Empire",
    story:"Anti-Jewish rioting in Odessa is commonly identified as the first incident to be labeled a pogrom.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Pogrom / riot",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/pogroms"}]
  },
  {
    year:1834, depth:17010, title:"Safed looting and attacks on the Jewish community", location:"Safed, Ottoman Palestine",
    story:"During regional upheaval associated with the 1834 revolt in Palestine, Safed's Jewish community was attacked and extensively looted. Homes and synagogues were damaged and residents were assaulted and displaced.",
    context:"This event is presented within its political and social setting and distinguishes documented violence from disputed casualty figures or false accusations.",
    aftermath:"Its consequences affected Jewish security, migration, legal status or communal organization in the early modern period.",
    stats:{Type:"Early modern persecution / communal violence",Evidence:"The attacks and looting are documented; accounts differ on details and casualty totals."},
    sourceStatus:"The attacks and looting are documented; accounts differ on details and casualty totals.",
    sources:[{label:"National Library of Israel — Safed history",url:"https://www.nli.org.il/en/discover/israel/cities/safed"}]
  },
  {
    year:1840, depth:17180, title:"Damascus Affair", location:"Damascus, Ottoman Syria",
    story:"After a Catholic friar and his servant disappeared, members of Damascus's Jewish community were falsely accused of ritual murder. Several were imprisoned and tortured. International Jewish advocacy helped secure their release and made the affair a major turning point in modern Jewish political organization.",
    context:"This event is presented within its political and social setting and distinguishes documented violence from disputed casualty figures or false accusations.",
    aftermath:"Its consequences affected Jewish security, migration, legal status or communal organization in the early modern period.",
    stats:{Type:"Early modern persecution / communal violence",Evidence:"The arrests and torture are well documented; the ritual-murder accusation was false."},
    sourceStatus:"The arrests and torture are well documented; the ritual-murder accusation was false.",
    sources:[{label:"Encyclopaedia Britannica — Damascus Affair",url:"https://www.britannica.com/event/Damascus-Affair"}]
  },
  {
    year:1859, depth:17350, title:"Odessa anti-Jewish riot of 1859", location:"Odessa, Russian Empire",
    story:"Anti-Jewish violence broke out in Odessa around Easter. Greek sailors and local Greeks were prominent among the attackers. Religious hostility mixed with growing economic rivalry in the Black Sea port.",
    context:"This marker distinguishes the specific local or political setting from other episodes of anti-Jewish violence and avoids assuming that all pogroms had the same perpetrators, causes or government role.",
    aftermath:"The violence contributed to Jewish self-defense, political organization, migration and changing attitudes toward security and emancipation.",
    stats:{Type:"Pogrom / persecution",Evidence:"Well documented; historians emphasize local Greek-Jewish tensions and economic competition rather than treating it as identical to the later imperial pogrom waves."},
    sourceStatus:"Well documented; historians emphasize local Greek-Jewish tensions and economic competition rather than treating it as identical to the later imperial pogrom waves.",
    sources:[{label:"YIVO Encyclopedia — Odessa",url:"https://encyclopedia.yivo.org/article.aspx/odessa"}]
  },
  {
    year:1871, depth:17520, title:"Odessa pogrom of 1871", location:"Odessa, Russian Empire",
    story:"Several days of anti-Jewish violence in Odessa damaged Jewish homes and businesses. Greeks participated prominently, but Russians also joined the attacks. Historians regard 1871 as an important precursor to the broader pogrom era that followed.",
    context:"This marker distinguishes the specific local or political setting from other episodes of anti-Jewish violence and avoids assuming that all pogroms had the same perpetrators, causes or government role.",
    aftermath:"The violence contributed to Jewish self-defense, political organization, migration and changing attitudes toward security and emancipation.",
    stats:{Type:"Pogrom / persecution",Evidence:"Well documented in official reports and historical scholarship; motivations included religious, ethnic and economic tensions."},
    sourceStatus:"Well documented in official reports and historical scholarship; motivations included religious, ethnic and economic tensions.",
    sources:[{label:"YIVO Encyclopedia — Pogroms",url:"https://encyclopedia.yivo.org/article.aspx/pogroms"}]
  },
  {
    year:1881, depth:17690, title:"Russian Empire pogrom wave", location:"Russian Empire",
    story:"After Tsar Alexander II's assassination, extensive anti-Jewish riots swept southern and western parts of the Russian Empire from 1881 to 1884.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Pogrom wave",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/pogroms"}]
  },
  {
    year:1882, depth:17860, title:"May Laws intensify restrictions on Russian Jews", location:"Russian Empire",
    story:"In the aftermath of the 1881 pogrom wave, the imperial government imposed temporary regulations known as the May Laws, restricting where many Jews could settle and conduct business. They were discriminatory state measures rather than a violent attack, but they form part of the political aftermath of the pogroms.",
    context:"This marker distinguishes the specific local or political setting from other episodes of anti-Jewish violence and avoids assuming that all pogroms had the same perpetrators, causes or government role.",
    aftermath:"The violence contributed to Jewish self-defense, political organization, migration and changing attitudes toward security and emancipation.",
    stats:{Type:"Pogrom / persecution",Evidence:"Imperial legislation is securely documented."},
    sourceStatus:"Imperial legislation is securely documented.",
    sources:[{label:"YIVO Encyclopedia — Pogroms",url:"https://encyclopedia.yivo.org/article.aspx/pogroms"}]
  },
  {
    year:1903, depth:18030, title:"Kishinev pogrom", location:"Kishinev, Russian Empire",
    story:"Three days of anti-Jewish violence killed nearly 50 Jews, wounded hundreds, and destroyed or looted hundreds of homes and businesses.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Pogrom",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/blood-libel"}]
  },
  {
    year:1905, depth:18200, title:"Odessa pogrom", location:"Odessa, Russian Empire",
    story:"During revolutionary unrest, Odessa experienced one of the deadliest pogroms of 1905, with extensive killing, injury and destruction.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Pogrom",Evidence:"High; casualty estimates vary"},
    sourceStatus:"High; casualty estimates vary",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/pogroms"}]
  },
  {
    year:1918, depth:18370, title:"Civil War pogroms in Ukraine and neighboring regions", location:"Ukraine / Belarus / Galicia",
    story:"During the post-1917 civil wars, forces from several political and military camps carried out pogroms that killed tens of thousands of Jews.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Pogrom wave",Evidence:"Very high; aggregate totals vary"},
    sourceStatus:"Very high; aggregate totals vary",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/pogroms"}]
  },
  {
    year:1919, depth:18540, title:"Proskurov pogrom", location:"Proskurov, Ukraine",
    story:"During the Ukrainian revolutionary and civil-war period, troops killed Jewish civilians in Proskurov in one of the most notorious pogroms of 1919. It occurred amid a much larger wave of anti-Jewish mass violence involving multiple armed forces and political factions.",
    context:"This marker distinguishes the specific local or political setting from other episodes of anti-Jewish violence and avoids assuming that all pogroms had the same perpetrators, causes or government role.",
    aftermath:"The violence contributed to Jewish self-defense, political organization, migration and changing attitudes toward security and emancipation.",
    stats:{Type:"Pogrom / persecution",Evidence:"The massacre is well documented; casualty estimates differ among sources."},
    sourceStatus:"The massacre is well documented; casualty estimates differ among sources.",
    sources:[{label:"YIVO Encyclopedia — Pogroms",url:"https://encyclopedia.yivo.org/article.aspx/pogroms"}]
  },
  {
    year:1920, depth:18710, title:"Nebi Musa riots", location:"Jerusalem",
    story:"Violence during the Nebi Musa festival included attacks on Jerusalem's Jewish community amid escalating Arab–Jewish political tensions under the British Mandate.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Communal riot",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Palestine/World-War-I-and-after"}]
  },
  {
    year:1921, depth:18880, title:"Jaffa riots", location:"Jaffa and surrounding area",
    story:"Arab–Jewish violence in Jaffa and nearby areas killed and injured members of both communities and deepened Mandate-era tensions.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Communal violence",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Palestine/World-War-I-and-after"}]
  },
  {
    year:1929, depth:19050, title:"Hebron massacre and 1929 Palestine riots", location:"Hebron and Mandatory Palestine",
    story:"During widespread 1929 violence, Arab attackers killed 67 Jews in Hebron; Jews were also attacked elsewhere, while Arabs were killed in clashes and by British forces.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Massacre / communal violence",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Hebron-city-West-Bank"}]
  },
  {
    year:1929, depth:19220, title:"Safed massacre during the 1929 riots", location:"Safed, Mandatory Palestine",
    story:"During the 1929 Palestine disturbances, Arab attackers killed Jewish residents of Safed and burned and looted Jewish homes.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Massacre / communal violence",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Palestine/World-War-I-and-after"}]
  },
  {
    year:1933, depth:19390, title:"Nazi seizure of power begins systematic persecution of German Jews", location:"Germany",
    story:"After Adolf Hitler became chancellor on January 30, 1933, the Nazi regime rapidly transformed antisemitic ideology into government policy. Jews faced intimidation, assaults, exclusion from public institutions and an expanding system of discriminatory laws.",
    context:"This marker traces the escalation from antisemitic ideology to state policy, legal exclusion, economic dispossession and increasingly open violence. It is separated from later mass murder so visitors can see how persecution developed step by step.",
    aftermath:"These measures progressively isolated, impoverished and endangered Jewish communities and helped create the institutional framework for the more radical persecution and mass murder that followed during World War II.",
    stats:{Type:"State persecution",Evidence:"Extensively documented in German records, contemporary reporting and Holocaust archives."},
    sourceStatus:"Extensively documented in German records, contemporary reporting and Holocaust archives.",
    sources:[{label:"USHMM — Prewar Nazi Germany, 1933–1938",url:"https://encyclopedia.ushmm.org/content/en/timeline-group/holocaust/1933-1938"}]
  },
  {
    year:1933, depth:19560, title:"Nationwide Nazi boycott of Jewish businesses", location:"Germany",
    story:"On April 1, 1933, the Nazi Party organized a nationwide boycott of Jewish-owned businesses and Jewish professionals. SA members stood outside shops and offices to intimidate customers. Although the formal boycott lasted one day, it marked the beginning of a national campaign to remove Jews from German economic life.",
    context:"This marker traces the escalation from antisemitic ideology to state policy, legal exclusion, economic dispossession and increasingly open violence. It is separated from later mass murder so visitors can see how persecution developed step by step.",
    aftermath:"These measures progressively isolated, impoverished and endangered Jewish communities and helped create the institutional framework for the more radical persecution and mass murder that followed during World War II.",
    stats:{Type:"State-organized persecution",Evidence:"Extensively documented; the boycott was organized by Nazi Party authorities."},
    sourceStatus:"Extensively documented; the boycott was organized by Nazi Party authorities.",
    sources:[{label:"USHMM — Boycott of Jewish Businesses",url:"https://encyclopedia.ushmm.org/content/en/article/boycott-of-jewish-businesses"}]
  },
  {
    year:1933, depth:19730, title:"Civil Service Law excludes Jews from government employment", location:"Germany",
    story:"The April 7 Law for the Restoration of the Professional Civil Service removed many Jews and political opponents from government employment. It was one of the first major legal steps by the Nazi regime to exclude Jews systematically from German public life.",
    context:"This marker traces the escalation from antisemitic ideology to state policy, legal exclusion, economic dispossession and increasingly open violence. It is separated from later mass murder so visitors can see how persecution developed step by step.",
    aftermath:"These measures progressively isolated, impoverished and endangered Jewish communities and helped create the institutional framework for the more radical persecution and mass murder that followed during World War II.",
    stats:{Type:"Discriminatory state law",Evidence:"The legislation and its implementation are directly documented."},
    sourceStatus:"The legislation and its implementation are directly documented.",
    sources:[{label:"USHMM — Prewar Nazi Germany, 1933–1938",url:"https://encyclopedia.ushmm.org/content/en/timeline-group/holocaust/1933-1938"}]
  },
  {
    year:1935, depth:19900, title:"Nuremberg Laws strip Jews of rights and impose racial definitions", location:"Nuremberg / Nazi Germany",
    story:"The Nuremberg Laws deprived German Jews of full citizenship and prohibited marriage and sexual relations between Jews and people classified as German or related blood. Nazi authorities defined Jewish identity through racialized ancestry rather than personal religious belief.",
    context:"This marker traces the escalation from antisemitic ideology to state policy, legal exclusion, economic dispossession and increasingly open violence. It is separated from later mass murder so visitors can see how persecution developed step by step.",
    aftermath:"These measures progressively isolated, impoverished and endangered Jewish communities and helped create the institutional framework for the more radical persecution and mass murder that followed during World War II.",
    stats:{Type:"Racial legislation / persecution",Evidence:"Extensively documented Nazi legislation and administrative practice."},
    sourceStatus:"Extensively documented Nazi legislation and administrative practice.",
    sources:[{label:"USHMM — Nazi Antisemitism",url:"https://encyclopedia.ushmm.org/content/en/article/antisemitism-in-history-nazi-antisemitism?series=30"}]
  },
  {
    year:1936, depth:20070, title:"1936–1939 Arab Revolt: attacks on Jewish civilians", location:"Mandatory Palestine",
    story:"The Arab Revolt against British rule and mass Jewish immigration included attacks on Jewish civilians and communities, alongside British counterinsurgency and Jewish armed responses.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Insurgency / communal violence",Evidence:"Very high; individual incidents require separate sourcing"},
    sourceStatus:"Very high; individual incidents require separate sourcing",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Palestine/The-Arab-Revolt"}]
  },
  {
    year:1937, depth:20240, title:"Escalating exclusion and Aryanization of Jewish economic life", location:"Germany",
    story:"From 1937 into 1939, Nazi policy increasingly forced Jews out of professions and businesses and transferred Jewish-owned property to non-Jewish ownership under coercive conditions. This process, commonly called Aryanization, impoverished Jewish families and further isolated them from German society.",
    context:"This marker traces the escalation from antisemitic ideology to state policy, legal exclusion, economic dispossession and increasingly open violence. It is separated from later mass murder so visitors can see how persecution developed step by step.",
    aftermath:"These measures progressively isolated, impoverished and endangered Jewish communities and helped create the institutional framework for the more radical persecution and mass murder that followed during World War II.",
    stats:{Type:"Economic persecution / dispossession",Evidence:"Extensively documented through Nazi decrees, property records and Holocaust scholarship."},
    sourceStatus:"Extensively documented through Nazi decrees, property records and Holocaust scholarship.",
    sources:[{label:"USHMM — From Citizens to Outcasts",url:"https://www.ushmm.org/learn/holocaust/from-citizens-to-outcasts-1933-1938"}]
  },
  {
    year:1938, depth:20410, title:"Kristallnacht / November Pogrom", location:"Germany and Austria",
    story:"Nazi leaders unleashed nationwide anti-Jewish violence: synagogues burned, businesses and homes were destroyed, Jews were killed and about 26,000 Jewish men were imprisoned in concentration camps.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"State-sponsored pogrom",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/kristallnacht"}]
  },
  {
    year:1939, depth:20580, title:"German invasion of Poland and persecution of Polish Jews", location:"Occupied Poland",
    story:"Germany invaded Poland on September 1, 1939. German forces and occupation authorities immediately subjected Jews to humiliation, forced labor, robbery, displacement and violence. Poland's very large Jewish population was brought under Nazi rule, marking a major expansion of the persecution begun in Germany.",
    context:"This marker is part of the Holocaust chronology. It distinguishes the specific policy, massacre, deportation or act of resistance from broader umbrella events elsewhere in the timeline.",
    aftermath:"Together, these events show the progression from occupation and forced confinement to systematic mass shooting, deportation, extermination, resistance and the lethal evacuation of camps as Nazi Germany collapsed.",
    stats:{Type:"War / occupation / persecution",Evidence:"Extensively documented in German records, eyewitness testimony and Holocaust archives."},
    sourceStatus:"Extensively documented in German records, eyewitness testimony and Holocaust archives.",
    sources:[{label:"USHMM — Invasion of Poland, Fall 1939",url:"https://encyclopedia.ushmm.org/content/en/article/invasion-of-poland-fall-1939"}]
  },
  {
    year:1940, depth:20750, title:"Nazi ghettos isolate Jewish communities in occupied Poland", location:"German-occupied Poland",
    story:"German authorities forced Jews into sealed or restricted urban districts known as ghettos. Ghettos such as Łódź and Warsaw became sites of extreme overcrowding, hunger, disease and forced labor. They later served as collection points for deportation to killing centers.",
    context:"This marker is part of the Holocaust chronology. It distinguishes the specific policy, massacre, deportation or act of resistance from broader umbrella events elsewhere in the timeline.",
    aftermath:"Together, these events show the progression from occupation and forced confinement to systematic mass shooting, deportation, extermination, resistance and the lethal evacuation of camps as Nazi Germany collapsed.",
    stats:{Type:"Forced confinement / persecution",Evidence:"Extensively documented through German administrative records, photographs, diaries and survivor testimony."},
    sourceStatus:"Extensively documented through German administrative records, photographs, diaries and survivor testimony.",
    sources:[{label:"USHMM — Ghettos",url:"https://encyclopedia.ushmm.org/content/en/article/ghettos"}]
  },
  {
    year:1941, depth:20920, title:"Farhud", location:"Baghdad, Iraq",
    story:"Anti-Jewish violence in Baghdad on June 1–2, 1941 killed and injured Jews and involved widespread looting and destruction.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Pogrom / massacre",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/the-farhud"}]
  },
  {
    year:1941, depth:21090, title:"Iași pogrom", location:"Iași, Romania",
    story:"Romanian authorities and military units, assisted at times by German soldiers, murdered at least 8,000 Jews during the June 1941 pogrom and related death transports.",
    context:"This event is shown separately because it is an identifiable episode within a broader period of violence.",
    aftermath:"Event-specific consequences and additional primary and secondary sources will continue to be expanded.",
    stats:{Type:"Pogrom / mass murder",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/pogroms"}]
  },
  {
    year:1941, depth:21260, title:"Lviv pogrom", location:"Lviv, German-occupied Ukraine",
    story:"Following the German occupation of Lviv, German forces, Ukrainian nationalist activists, militia members and local civilians participated in anti-Jewish humiliation, beatings and killings.",
    context:"This event is shown separately because it is an identifiable episode within a broader period of violence.",
    aftermath:"Event-specific consequences and additional primary and secondary sources will continue to be expanded.",
    stats:{Type:"Pogrom / mass violence",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/the-lwow-pogrom-of-july-1-1941"}]
  },
  {
    year:1941, depth:21430, title:"Jedwabne massacre", location:"Jedwabne, German-occupied Poland",
    story:"Hundreds of Jewish residents of Jedwabne were murdered by Polish neighbors in July 1941 in the presence of German police; aspects of German instigation remain historically examined.",
    context:"This event is shown separately because it is an identifiable episode within a broader period of violence.",
    aftermath:"Event-specific consequences and additional primary and secondary sources will continue to be expanded.",
    stats:{Type:"Massacre / pogrom",Evidence:"Very high; aspects debated"},
    sourceStatus:"Very high; aspects debated",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/pogroms"}]
  },
  {
    year:1941, depth:21600, title:"Ponary mass killings begin", location:"Near Vilna (Vilnius), Lithuania",
    story:"German SS and police units with Lithuanian collaborators murdered Jews from Vilna and surrounding areas at Ponary. Tens of thousands of Jews were ultimately killed at the site.",
    context:"This event is shown separately because it is an identifiable episode within a broader period of violence.",
    aftermath:"Event-specific consequences and additional primary and secondary sources will continue to be expanded.",
    stats:{Type:"Mass shooting / genocide",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://wwv.yadvashem.org/yv/en/exhibitions/music/vilna-ghetto.asp"}]
  },
  {
    year:1941, depth:21770, title:"Chełmno killing center begins mass murder", location:"Chełmno, German-occupied Poland",
    story:"Mass murder began at Chełmno in December 1941 using gas vans. Nazi Germany murdered at least 152,000 Jews there.",
    context:"This event is represented separately because it is an identifiable episode within a broader historical period of violence.",
    aftermath:"The database uses conservative figures from institutional historical sources; additional source notes can be added as research continues.",
    stats:{Type:"Killing center / genocide",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/chelmno"}]
  },
  {
    year:1941, depth:21940, title:"Holocaust mass shootings and extermination", location:"German-occupied Europe",
    story:"Nazi Germany and its allies and collaborators systematically murdered approximately six million European Jews through shootings, killing centers, ghettos, starvation, forced labor and other methods.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Genocide",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/introduction-to-the-holocaust"}]
  },
  {
    year:1941, depth:22110, title:"Rumbula massacre", location:"Near Riga, German-occupied Latvia",
    story:"German SS and police and Latvian auxiliaries murdered approximately 25,000 Jews from the Riga ghetto and about 1,000 German Jews in the Rumbula forest in late 1941.",
    context:"This event is represented separately because it is an identifiable episode within a broader historical period of violence.",
    aftermath:"The database uses conservative figures from institutional historical sources; additional source notes can be added as research continues.",
    stats:{Type:"Mass shooting / genocide",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/riga"}]
  },
  {
    year:1941, depth:22280, title:"Babi Yar massacre", location:"Kyiv, German-occupied Ukraine",
    story:"On September 29–30, 1941, Einsatzgruppe C personnel and collaborators murdered 33,771 Jewish men, women and children at the Babi Yar ravine.",
    context:"This event is shown separately because it is an identifiable episode within a broader period of violence.",
    aftermath:"Event-specific consequences and additional primary and secondary sources will continue to be expanded.",
    stats:{Type:"Mass shooting / genocide",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://wwv.yadvashem.org/yv/en/exhibitions/communities/kiev/babi-yar.asp"}]
  },
  {
    year:1941, depth:22450, title:"Operation Barbarossa and Einsatzgruppen mass shootings", location:"German-occupied Soviet territories",
    story:"After Germany invaded the Soviet Union in June 1941, mobile killing units known as Einsatzgruppen, supported by other German forces and local auxiliaries in various locations, carried out mass shootings of Jews and other targeted groups. Entire Jewish communities were murdered near their homes.",
    context:"This marker is part of the Holocaust chronology. It distinguishes the specific policy, massacre, deportation or act of resistance from broader umbrella events elsewhere in the timeline.",
    aftermath:"Together, these events show the progression from occupation and forced confinement to systematic mass shooting, deportation, extermination, resistance and the lethal evacuation of camps as Nazi Germany collapsed.",
    stats:{Type:"Genocide / mass shootings",Evidence:"Extensively documented by German operational reports, wartime records, mass graves and survivor and witness testimony."},
    sourceStatus:"Extensively documented by German operational reports, wartime records, mass graves and survivor and witness testimony.",
    sources:[{label:"USHMM — Einsatzgruppen",url:"https://encyclopedia.ushmm.org/content/en/article/einsatzgruppen"}]
  },
  {
    year:1941, depth:22620, title:"Kamianets-Podilskyi massacre", location:"Kamianets-Podilskyi, occupied Soviet Ukraine",
    story:"In late August 1941, German SS and police forces, with participation by forces under German command, murdered tens of thousands of Jews near Kamianets-Podilskyi. Many victims had previously been deported from Hungarian-controlled territory; local Ukrainian Jews were also killed.",
    context:"This marker is part of the Holocaust chronology. It distinguishes the specific policy, massacre, deportation or act of resistance from broader umbrella events elsewhere in the timeline.",
    aftermath:"Together, these events show the progression from occupation and forced confinement to systematic mass shooting, deportation, extermination, resistance and the lethal evacuation of camps as Nazi Germany collapsed.",
    stats:{Type:"Genocide / mass shooting",Evidence:"Extensively documented; approximately 23,600 Jews were reported murdered in the action."},
    sourceStatus:"Extensively documented; approximately 23,600 Jews were reported murdered in the action.",
    sources:[{label:"USHMM — Kamianets-Podilskyi",url:"https://encyclopedia.ushmm.org/content/en/article/kamenets-podolsk"}]
  },
  {
    year:1941, depth:22790, title:"Odessa massacre under Romanian occupation", location:"Odessa and surrounding region, occupied Ukraine",
    story:"After Romanian and German forces captured Odessa, Romanian authorities carried out mass reprisals against Jews following an explosion at Romanian military headquarters. Jews were shot, hanged, burned in buildings and deported into killing sites and camps in Romanian-controlled Transnistria.",
    context:"This marker is part of the Holocaust chronology. It distinguishes the specific policy, massacre, deportation or act of resistance from broader umbrella events elsewhere in the timeline.",
    aftermath:"Together, these events show the progression from occupation and forced confinement to systematic mass shooting, deportation, extermination, resistance and the lethal evacuation of camps as Nazi Germany collapsed.",
    stats:{Type:"Genocide / massacre",Evidence:"The Romanian role and mass murder are extensively documented; casualty totals vary depending on the geographic and chronological scope counted."},
    sourceStatus:"The Romanian role and mass murder are extensively documented; casualty totals vary depending on the geographic and chronological scope counted.",
    sources:[{label:"USHMM — Odessa",url:"https://encyclopedia.ushmm.org/content/en/article/odessa"}]
  },
  {
    year:1942, depth:22960, title:"Belzec killing center", location:"Bełżec, German-occupied Poland",
    story:"Belzec became an Operation Reinhard killing center. Approximately 435,000 Jews were murdered there, overwhelmingly in gas chambers.",
    context:"This event is represented separately because it is an identifiable episode within a broader historical period of violence.",
    aftermath:"The database uses conservative figures from institutional historical sources; additional source notes can be added as research continues.",
    stats:{Type:"Killing center / genocide",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/belzec"}]
  },
  {
    year:1942, depth:23130, title:"Sobibor killing center", location:"Sobibór, German-occupied Poland",
    story:"Sobibor was established as an Operation Reinhard killing center. At least 167,000 Jews were murdered there.",
    context:"This event is represented separately because it is an identifiable episode within a broader historical period of violence.",
    aftermath:"The database uses conservative figures from institutional historical sources; additional source notes can be added as research continues.",
    stats:{Type:"Killing center / genocide",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/sobibor"}]
  },
  {
    year:1942, depth:23300, title:"Treblinka II killing center", location:"Treblinka, German-occupied Poland",
    story:"Treblinka II operated as an Operation Reinhard killing center. Nazi personnel murdered an estimated 925,000 Jews there.",
    context:"This event is represented separately because it is an identifiable episode within a broader historical period of violence.",
    aftermath:"The database uses conservative figures from institutional historical sources; additional source notes can be added as research continues.",
    stats:{Type:"Killing center / genocide",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/treblinka"}]
  },
  {
    year:1942, depth:23470, title:"Auschwitz-Birkenau mass murder of Jews", location:"Auschwitz-Birkenau, German-occupied Poland",
    story:"Auschwitz-Birkenau became the largest Nazi concentration and killing complex. Approximately one million Jews were murdered in the Auschwitz camp complex.",
    context:"This event is represented separately because it is an identifiable episode within a broader historical period of violence.",
    aftermath:"The database uses conservative figures from institutional historical sources; additional source notes can be added as research continues.",
    stats:{Type:"Killing center / genocide",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/auschwitz"}]
  },
  {
    year:1942, depth:23640, title:"Great Action: deportation of Warsaw Jews to Treblinka", location:"Warsaw, German-occupied Poland",
    story:"From July to September 1942, German authorities deported about 265,000 Jews from the Warsaw ghetto to Treblinka and killed approximately 35,000 Jews in the ghetto during the operation.",
    context:"This event is represented separately because it is an identifiable episode within a broader historical period of violence.",
    aftermath:"The database uses conservative figures from institutional historical sources; additional source notes can be added as research continues.",
    stats:{Type:"Deportation / genocide",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/warsaw-ghetto-uprising"}]
  },
  {
    year:1942, depth:23810, title:"Operation Reinhard", location:"German-occupied Poland",
    story:"Operation Reinhard was the Nazi program to murder the Jews of the General Government in occupied Poland. Its principal killing centers were Belzec, Sobibor and Treblinka. Deportations and mass shootings accompanied the destruction of Jewish communities throughout the region.",
    context:"This marker is part of the Holocaust chronology. It distinguishes the specific policy, massacre, deportation or act of resistance from broader umbrella events elsewhere in the timeline.",
    aftermath:"Together, these events show the progression from occupation and forced confinement to systematic mass shooting, deportation, extermination, resistance and the lethal evacuation of camps as Nazi Germany collapsed.",
    stats:{Type:"Genocide / extermination program",Evidence:"Extensively documented. Individual killing-center markers elsewhere in this timeline provide more specific victim estimates."},
    sourceStatus:"Extensively documented. Individual killing-center markers elsewhere in this timeline provide more specific victim estimates.",
    sources:[{label:"USHMM — Operation Reinhard",url:"https://encyclopedia.ushmm.org/content/en/article/operation-reinhard-einsatz-reinhard"}]
  },
  {
    year:1943, depth:23980, title:"Warsaw Ghetto Uprising", location:"Warsaw, German-occupied Poland",
    story:"Jewish fighters resisted the final German deportation operation beginning April 19, 1943. At least 7,000 Jews died fighting or in hiding as German forces destroyed the ghetto.",
    context:"This event is represented separately because it is an identifiable episode within a broader historical period of violence.",
    aftermath:"The database uses conservative figures from institutional historical sources; additional source notes can be added as research continues.",
    stats:{Type:"Jewish armed resistance / suppression",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/warsaw-ghetto-uprising"}]
  },
  {
    year:1943, depth:24150, title:"Operation Harvest Festival", location:"Lublin district, German-occupied Poland",
    story:"German SS and police murdered tens of thousands of Jewish forced laborers in the Lublin district during Operation Harvest Festival in November 1943.",
    context:"This event is represented separately because it is an identifiable episode within a broader historical period of violence.",
    aftermath:"The database uses conservative figures from institutional historical sources; additional source notes can be added as research continues.",
    stats:{Type:"Mass shooting / genocide",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/warsaw-ghetto-uprising"}]
  },
  {
    year:1943, depth:24320, title:"Białystok Ghetto Uprising", location:"Białystok, occupied Poland",
    story:"When German forces began the final liquidation of the Białystok ghetto in August 1943, Jewish underground fighters launched an armed uprising. The resistance was overwhelmed, and most remaining Jews were deported to killing centers and camps.",
    context:"This marker is part of the Holocaust chronology. It distinguishes the specific policy, massacre, deportation or act of resistance from broader umbrella events elsewhere in the timeline.",
    aftermath:"Together, these events show the progression from occupation and forced confinement to systematic mass shooting, deportation, extermination, resistance and the lethal evacuation of camps as Nazi Germany collapsed.",
    stats:{Type:"Jewish resistance / ghetto liquidation",Evidence:"Well documented through German records, underground accounts and survivor testimony."},
    sourceStatus:"Well documented through German records, underground accounts and survivor testimony.",
    sources:[{label:"USHMM — Białystok",url:"https://encyclopedia.ushmm.org/content/en/article/bialystok"}]
  },
  {
    year:1943, depth:24490, title:"Sobibor uprising and mass escape", location:"Sobibor killing center, occupied Poland",
    story:"On October 14, 1943, Jewish prisoners at Sobibor organized an uprising, killed several SS personnel and guards, and attempted a mass escape. Hundreds broke out of the camp; a smaller number survived the war. The revolt contributed to the German decision to dismantle the killing center.",
    context:"This marker is part of the Holocaust chronology. It distinguishes the specific policy, massacre, deportation or act of resistance from broader umbrella events elsewhere in the timeline.",
    aftermath:"Together, these events show the progression from occupation and forced confinement to systematic mass shooting, deportation, extermination, resistance and the lethal evacuation of camps as Nazi Germany collapsed.",
    stats:{Type:"Jewish resistance / killing-center uprising",Evidence:"Extensively documented through survivor testimony, German records and postwar investigations."},
    sourceStatus:"Extensively documented through survivor testimony, German records and postwar investigations.",
    sources:[{label:"USHMM — Sobibor Uprising",url:"https://encyclopedia.ushmm.org/content/en/article/sobibor-uprising"}]
  },
  {
    year:1943, depth:24660, title:"Treblinka prisoner uprising", location:"Treblinka II, occupied Poland",
    story:"On August 2, 1943, prisoners at the Treblinka killing center seized weapons, set parts of the camp on fire and attempted a mass escape. Hundreds escaped the camp perimeter, although many were hunted down and killed; a smaller number survived the war.",
    context:"This marker was added during the full timeline audit to fill a significant historical gap while maintaining the site's distinction between violence, political developments, diplomacy and legal context.",
    aftermath:"Its significance is best understood together with the surrounding events in the same period rather than as an isolated episode.",
    stats:{Type:"Jewish resistance / killing-center uprising",Evidence:"The uprising is extensively documented through survivor testimony, German records and postwar research."},
    sourceStatus:"The uprising is extensively documented through survivor testimony, German records and postwar research.",
    sources:[{label:"USHMM — Treblinka uprising",url:"https://encyclopedia.ushmm.org/content/en/article/treblinka"}]
  },
  {
    year:1944, depth:24830, title:"Deportation of Hungarian Jews to Auschwitz-Birkenau", location:"Hungary → Auschwitz-Birkenau",
    story:"After Germany occupied Hungary in March 1944, Hungarian authorities working with German SS officials rapidly concentrated and deported Jews. Between May and July, approximately 440,000 Jews were deported, most to Auschwitz-Birkenau, where the majority were murdered.",
    context:"This marker is part of the Holocaust chronology. It distinguishes the specific policy, massacre, deportation or act of resistance from broader umbrella events elsewhere in the timeline.",
    aftermath:"Together, these events show the progression from occupation and forced confinement to systematic mass shooting, deportation, extermination, resistance and the lethal evacuation of camps as Nazi Germany collapsed.",
    stats:{Type:"Genocide / deportation",Evidence:"Extensively documented through deportation records, German and Hungarian documentation, photographs and survivor testimony."},
    sourceStatus:"Extensively documented through deportation records, German and Hungarian documentation, photographs and survivor testimony.",
    sources:[{label:"USHMM — Hungary after German Occupation",url:"https://encyclopedia.ushmm.org/content/en/article/hungary-after-the-german-occupation"}]
  },
  {
    year:1944, depth:25000, title:"Auschwitz Sonderkommando revolt", location:"Auschwitz-Birkenau, occupied Poland",
    story:"On October 7, 1944, Jewish Sonderkommando prisoners at Auschwitz-Birkenau revolted. They attacked SS guards and damaged Crematorium IV using explosives smuggled into the camp by female Jewish prisoners working in a nearby factory. The revolt was suppressed and participants were executed.",
    context:"This marker is part of the Holocaust chronology. It distinguishes the specific policy, massacre, deportation or act of resistance from broader umbrella events elsewhere in the timeline.",
    aftermath:"Together, these events show the progression from occupation and forced confinement to systematic mass shooting, deportation, extermination, resistance and the lethal evacuation of camps as Nazi Germany collapsed.",
    stats:{Type:"Jewish resistance / camp uprising",Evidence:"Extensively documented through camp records and survivor testimony."},
    sourceStatus:"Extensively documented through camp records and survivor testimony.",
    sources:[{label:"USHMM — Jewish Resistance",url:"https://encyclopedia.ushmm.org/content/en/article/jewish-resistance"}]
  },
  {
    year:1944, depth:25170, title:"Liquidation of the Łódź ghetto", location:"Łódź, occupied Poland",
    story:"In 1944 German authorities liquidated the Łódź ghetto, one of the largest and longest-lasting ghettos in occupied Poland. Most remaining Jews were deported to Auschwitz-Birkenau, while earlier deportations had sent tens of thousands to Chełmno.",
    context:"This marker was added during the full timeline audit to fill a significant historical gap while maintaining the site's distinction between violence, political developments, diplomacy and legal context.",
    aftermath:"Its significance is best understood together with the surrounding events in the same period rather than as an isolated episode.",
    stats:{Type:"Ghetto liquidation / deportation / genocide",Evidence:"The liquidation and deportations are extensively documented in German records, ghetto documentation and survivor testimony."},
    sourceStatus:"The liquidation and deportations are extensively documented in German records, ghetto documentation and survivor testimony.",
    sources:[{label:"USHMM — Łódź",url:"https://encyclopedia.ushmm.org/content/en/article/lodz"}]
  },
  {
    year:1945, depth:25340, title:"Death marches during the collapse of Nazi Germany", location:"Central and Eastern Europe",
    story:"As Allied armies approached concentration camps, SS authorities evacuated prisoners into the German interior. Prisoners, including large numbers of Jews, were forced on marches and transports in brutal winter conditions; guards murdered those unable to continue and many others died from exposure, starvation and exhaustion.",
    context:"This marker is part of the Holocaust chronology. It distinguishes the specific policy, massacre, deportation or act of resistance from broader umbrella events elsewhere in the timeline.",
    aftermath:"Together, these events show the progression from occupation and forced confinement to systematic mass shooting, deportation, extermination, resistance and the lethal evacuation of camps as Nazi Germany collapsed.",
    stats:{Type:"Forced evacuation / mass death",Evidence:"Extensively documented across numerous concentration-camp evacuations; totals vary because many separate marches occurred."},
    sourceStatus:"Extensively documented across numerous concentration-camp evacuations; totals vary because many separate marches occurred.",
    sources:[{label:"USHMM — Death Marches",url:"https://encyclopedia.ushmm.org/content/en/article/death-marches-1"}]
  },
  {
    year:1946, depth:25510, title:"Kielce pogrom", location:"Kielce, Poland",
    story:"A mob, joined by some police and soldiers, killed Jewish Holocaust survivors and other Jews in Kielce; at least 42 Jews were murdered.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Postwar pogrom",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://encyclopedia.ushmm.org/content/en/article/pogroms"}]
  },
  {
    year:1946, depth:25680, title:"King David Hotel bombing", location:"Jerusalem, British Mandate Palestine",
    story:"On July 22, 1946, the Irgun Jewish underground organization bombed the southern wing of Jerusalem's King David Hotel, which housed British administrative and military offices. Ninety-one people were killed, including Arabs, Britons, Jews and others.",
    context:"This marker is part of the 1947–49 Palestine war and the creation of Israel. The timeline includes violence, military actions and displacement affecting both Jewish and Palestinian Arab communities rather than presenting only one side of the conflict.",
    aftermath:"The war created the State of Israel, reshaped Jerusalem and the region's borders, displaced large populations and left unresolved refugee, territorial and political disputes that continued into later Arab–Israeli and Israeli–Palestinian conflicts.",
    stats:{Type:"Underground bombing / Mandate conflict",Evidence:"The attack, perpetrators and casualty total are extensively documented. Disputes persist over warnings and British response before the explosion."},
    sourceStatus:"The attack, perpetrators and casualty total are extensively documented. Disputes persist over warnings and British response before the explosion.",
    sources:[{label:"Encyclopaedia Britannica — Irgun",url:"https://www.britannica.com/topic/Irgun-Zvai-Leumi"}]
  },
  {
    year:1947, depth:25850, title:"Fajja bus attacks", location:"Near Petah Tikva, Mandatory Palestine",
    story:"On November 30, 1947, the day after the UN partition vote, Arab gunmen attacked Jewish buses, among the opening incidents of the civil-war phase of the 1947–49 conflict.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Attack on civilian buses",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Palestine/The-1948-war"}]
  },
  {
    year:1947, depth:26020, title:"1947–1949 Palestine war / Arab–Israeli War", location:"Mandatory Palestine / Israel",
    story:"Fighting followed the UN partition vote; after Israel declared independence in May 1948, neighboring Arab armies entered the war. Jewish and Arab civilians and combatants suffered major losses and displacement.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Civil war / interstate war",Evidence:"Very high; narratives and some figures contested"},
    sourceStatus:"Very high; narratives and some figures contested",
    sources:[{label:"Source / further reading",url:"https://history.state.gov/milestones/1945-1952/arab-israeli-war"}]
  },
  {
    year:1947, depth:26190, title:"UN Partition Plan and outbreak of civil war in Mandatory Palestine", location:"British Mandate Palestine",
    story:"On November 29, 1947, the UN General Assembly recommended partitioning Palestine into Arab and Jewish states with an international regime for Jerusalem. Jewish Agency leaders accepted partition as a basis for statehood; Arab leaders rejected it. Fighting between Palestinian Arab and Jewish forces escalated almost immediately.",
    context:"This marker is part of the 1947–49 Palestine war and the creation of Israel. The timeline includes violence, military actions and displacement affecting both Jewish and Palestinian Arab communities rather than presenting only one side of the conflict.",
    aftermath:"The war created the State of Israel, reshaped Jerusalem and the region's borders, displaced large populations and left unresolved refugee, territorial and political disputes that continued into later Arab–Israeli and Israeli–Palestinian conflicts.",
    stats:{Type:"Political partition / civil war",Evidence:"UN Resolution 181 and the subsequent escalation are extensively documented; interpretations of responsibility, intentions and the plan's fairness remain contested."},
    sourceStatus:"UN Resolution 181 and the subsequent escalation are extensively documented; interpretations of responsibility, intentions and the plan's fairness remain contested.",
    sources:[{label:"United Nations — Resolution 181 (II)",url:"https://www.un.org/unispal/document/auto-insert-185393/"}]
  },
  {
    year:1948, depth:26360, title:"Hadassah medical convoy massacre", location:"Jerusalem",
    story:"An Arab force ambushed a convoy carrying medical personnel and supplies to Hadassah Hospital and Hebrew University on Mount Scopus in April 1948; 78 Jews were killed.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Convoy ambush / massacre",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Jerusalem"}]
  },
  {
    year:1948, depth:26530, title:"Deir Yassin massacre", location:"Deir Yassin, near Jerusalem",
    story:"On April 9, 1948, fighters from the Irgun and Lehi attacked the Palestinian Arab village of Deir Yassin. More than one hundred villagers, including civilians, were killed. The massacre became a major symbol of Palestinian suffering and contributed to fear during the wider 1948 war.",
    context:"This marker is part of the 1947–49 Palestine war and the creation of Israel. The timeline includes violence, military actions and displacement affecting both Jewish and Palestinian Arab communities rather than presenting only one side of the conflict.",
    aftermath:"The war created the State of Israel, reshaped Jerusalem and the region's borders, displaced large populations and left unresolved refugee, territorial and political disputes that continued into later Arab–Israeli and Israeli–Palestinian conflicts.",
    stats:{Type:"Massacre / civil war",Evidence:"The attack and killing of civilians are firmly documented. Exact casualty totals and some details of the battle have been debated; modern scholarship generally places the dead at roughly 100 to 110."},
    sourceStatus:"The attack and killing of civilians are firmly documented. Exact casualty totals and some details of the battle have been debated; modern scholarship generally places the dead at roughly 100 to 110.",
    sources:[{label:"Encyclopaedia Britannica — Deir Yassin",url:"https://www.britannica.com/place/Deir-Yassin"}]
  },
  {
    year:1948, depth:26700, title:"Kfar Etzion massacre", location:"Kfar Etzion, south of Jerusalem",
    story:"On May 13, 1948, Kfar Etzion fell to Arab Legion and local Arab forces after prolonged fighting. A large number of Jewish defenders and residents were killed after the settlement's defenses collapsed; only a few survived. The remaining Etzion Bloc settlements surrendered the following day.",
    context:"This marker is part of the 1947–49 Palestine war and the creation of Israel. The timeline includes violence, military actions and displacement affecting both Jewish and Palestinian Arab communities rather than presenting only one side of the conflict.",
    aftermath:"The war created the State of Israel, reshaped Jerusalem and the region's borders, displaced large populations and left unresolved refugee, territorial and political disputes that continued into later Arab–Israeli and Israeli–Palestinian conflicts.",
    stats:{Type:"Battle / massacre",Evidence:"The fall of Kfar Etzion and mass killing are well documented; accounts differ over the precise circumstances of individual deaths after surrender."},
    sourceStatus:"The fall of Kfar Etzion and mass killing are well documented; accounts differ over the precise circumstances of individual deaths after surrender.",
    sources:[{label:"National Library of Israel — Kfar Etzion",url:"https://www.nli.org.il/en/discover/israel/settlements/kfar-etzion"}]
  },
  {
    "year": 1897,
    "depth": 21910,
    "title": "First Zionist Congress",
    "location": "Basel, Switzerland",
    "story": "The First Zionist Congress met in Basel from August 29 to 31, 1897, under Theodor Herzl's leadership. Delegates adopted the Basel Program calling for a publicly and legally secured home for the Jewish people in Palestine.",
    "context": "Political Zionism grew amid European antisemitism and Jewish debates about identity, safety and self-determination. Palestine was already home to an Arab majority and Jewish communities; competing national aspirations would shape later developments.",
    "aftermath": "The congress established a durable international political organization and institutions that helped organize the Zionist movement.",
    "stats": {
      "Type": "Political movement / congress"
    },
    "sourceStatus": "The congress, dates and Basel Program are well documented.",
    "localized": {"he":{"title":"הקונגרס הציוני הראשון","location":"בזל, שווייץ","story":"הקונגרס הציוני הראשון התכנס בבזל באוגוסט 1897 בהנהגת בנימין זאב הרצל. הצירים אימצו את תוכנית בזל, שקראה להקמת בית לעם היהודי בארץ ישראל המעוגן במשפט הציבורי.","context":"הציונות המדינית התפתחה על רקע אנטישמיות באירופה ודיונים על ביטחון והגדרה עצמית. בארץ ישראל חיו רוב ערבי וקהילות יהודיות, והשאיפות הלאומיות המתחרות עיצבו את האירועים הבאים.","aftermath":"הקונגרס ייסד ארגון ומוסדות בין־לאומיים שסייעו לארגן את התנועה הציונית.","sourceStatus":"הקונגרס, תאריכיו ותוכנית בזל מתועדים היטב."},"ar":{"title":"المؤتمر الصهيوني الأول","location":"بازل، سويسرا","story":"انعقد المؤتمر الصهيوني الأول في بازل في أغسطس 1897 بقيادة تيودور هرتزل. واعتمد المندوبون برنامج بازل الداعي إلى إقامة وطن للشعب اليهودي في فلسطين بضمان قانوني وعلني.","context":"نشأت الصهيونية السياسية وسط معاداة السامية في أوروبا والنقاشات حول الأمان وتقرير المصير. وكانت فلسطين موطنًا لأغلبية عربية وجماعات يهودية، وأسهمت التطلعات القومية المتنافسة في تشكيل التطورات اللاحقة.","aftermath":"أسس المؤتمر منظمة ومؤسسات دولية ساعدت على تنظيم الحركة الصهيونية.","sourceStatus":"انعقاد المؤتمر وتواريخه وبرنامج بازل موثقة جيدًا."}},
    "sources": [
      {
        "label": "Encyclopaedia Britannica (1911) — Zionism and the Basel Program",
        "url": "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Zionism"
      }
    ]
  },
  {
    "year": 1917,
    "depth": 22540,
    "title": "Balfour Declaration",
    "location": "London, United Kingdom",
    "story": "On November 2, 1917, British Foreign Secretary Arthur Balfour issued a declaration supporting the establishment in Palestine of a national home for the Jewish people, while stating that the civil and religious rights of existing non-Jewish communities should not be prejudiced.",
    "context": "The declaration was made during World War I as Britain sought influence in the region. Palestinian Arabs were not promised equivalent national political rights in its text, contributing to enduring controversy.",
    "aftermath": "The declaration became central to Britain's subsequent Mandate policy and to conflicting Jewish and Palestinian Arab expectations.",
    "stats": {
      "Type": "Diplomatic declaration"
    },
    "sourceStatus": "The declaration's wording and date are directly documented; interpretations and consequences are debated.",
    "localized": {"he":{"title":"הצהרת בלפור","location":"לונדון, בריטניה","story":"ב־2 בנובמבר 1917 פרסם שר החוץ הבריטי ארתור בלפור הצהרה התומכת בבית לאומי לעם היהודי בארץ ישראל, תוך התחייבות שלא לפגוע בזכויות האזרחיות והדתיות של הקהילות הלא־יהודיות.","context":"ההצהרה פורסמה במהלך מלחמת העולם הראשונה. היא לא הבטיחה לערבים הפלסטינים זכויות לאומיות פוליטיות מקבילות, ועוררה מחלוקת מתמשכת.","aftermath":"ההצהרה נעשתה מרכזית במדיניות המנדט הבריטי ובציפיות הסותרות של יהודים וערבים פלסטינים.","sourceStatus":"נוסח ההצהרה ותאריכה מתועדים; פרשנויותיה והשלכותיה שנויות במחלוקת."},"ar":{"title":"وعد بلفور","location":"لندن، المملكة المتحدة","story":"في 2 نوفمبر 1917 أصدر وزير الخارجية البريطاني آرثر بلفور إعلانًا يؤيد إقامة وطن قومي للشعب اليهودي في فلسطين، مع التعهد بعدم المساس بالحقوق المدنية والدينية للمجتمعات غير اليهودية.","context":"صدر الإعلان خلال الحرب العالمية الأولى. ولم يتضمن وعدًا بحقوق قومية سياسية مماثلة للعرب الفلسطينيين، مما أثار جدلًا مستمرًا.","aftermath":"أصبح الإعلان عنصرًا أساسيًا في سياسة الانتداب البريطاني وفي التوقعات المتعارضة لدى اليهود والعرب الفلسطينيين.","sourceStatus":"نص الإعلان وتاريخه موثقان؛ وتفسيراته وعواقبه محل نقاش."}},
    "sources": [
      {
        "label": "Interactive Encyclopedia of the Palestine Question — Balfour Declaration",
        "url": "https://www.palquest.org/en/highlight/157/balfour-declaration-2-november-1917"
      }
    ]
  },
  {
    "year": 1922,
    "depth": 23150,
    "title": "League of Nations approves British Mandate for Palestine",
    "location": "Geneva / Palestine",
    "story": "On July 24, 1922, the League of Nations Council approved the Mandate for Palestine, incorporating Britain's commitment to a Jewish national home while also providing for protection of the civil and religious rights of inhabitants. The Mandate formally came into force in 1923.",
    "context": "British administration followed the collapse of Ottoman rule. Jewish immigration, land questions and competing national movements contributed to increasing political tensions.",
    "aftermath": "The Mandate framed British governance and disputes over immigration, political representation and self-determination until 1948.",
    "stats": {
      "Type": "International mandate"
    },
    "sourceStatus": "The 1922 approval and 1923 commencement are documented; political interpretations remain contested.",
    "localized": {"he":{"title":"חבר הלאומים מאשר את המנדט הבריטי על ארץ ישראל","location":"ז׳נבה / ארץ ישראל","story":"ב־24 ביולי 1922 אישר חבר הלאומים את המנדט על ארץ ישראל, שכלל את התחייבות בריטניה לבית לאומי יהודי ולהגנה על זכויות האזרח והדת של התושבים. המנדט נכנס לתוקף ב־1923.","context":"הממשל הבריטי בא לאחר התמוטטות השלטון העות׳מאני. הגירה יהודית, שאלות קרקע ותנועות לאומיות מתחרות הגבירו את המתיחות.","aftermath":"המנדט עיצב את המחלוקות על הגירה, ייצוג פוליטי והגדרה עצמית עד 1948.","sourceStatus":"אישור המנדט בשנת 1922 וכניסתו לתוקף בשנת 1923 מתועדים."},"ar":{"title":"عصبة الأمم تقر الانتداب البريطاني على فلسطين","location":"جنيف / فلسطين","story":"في 24 يوليو 1922 وافقت عصبة الأمم على الانتداب على فلسطين، بما فيه التزام بريطانيا بوطن قومي يهودي وحماية الحقوق المدنية والدينية للسكان. ودخل الانتداب حيز التنفيذ عام 1923.","context":"جاء الحكم البريطاني بعد انهيار الحكم العثماني. وأسهمت الهجرة اليهودية وقضايا الأراضي والحركات القومية المتنافسة في زيادة التوتر.","aftermath":"حدد الانتداب إطار النزاعات حول الهجرة والتمثيل السياسي وتقرير المصير حتى عام 1948.","sourceStatus":"الموافقة عام 1922 وبدء النفاذ عام 1923 موثقان."}},
    "sources": [
      {
        "label": "Britannica — Palestine under the British Mandate",
        "url": "https://www.britannica.com/place/Palestine/The-British-mandate"
      }
    ]
  },
  {
    "year": 1947,
    "depth": 26220,
    "title": "Civil war in Mandatory Palestine begins",
    "location": "Mandatory Palestine",
    "story": "Following the UN partition vote on November 29, 1947, clashes between Palestinian Arab and Jewish forces escalated into a civil war as Britain prepared to withdraw. Attacks, counterattacks, sieges and displacement affected communities across the territory.",
    "context": "Jewish leaders accepted partition as a basis for statehood, while Palestinian Arab and neighboring Arab leaders rejected the proposed division. The fighting preceded Israel's May 1948 declaration and the intervention of neighboring Arab armies.",
    "aftermath": "By May 1948 the conflict had caused significant deaths, flight and expulsions, and deepened the struggle over territory and sovereignty.",
    "stats": {
      "Type": "Civil war / escalation"
    },
    "sourceStatus": "The escalation following the partition vote is well documented; responsibility for particular incidents and precise displacement figures require event-specific sourcing.",
    "localized": {"he":{"title":"פרוץ מלחמת האזרחים בארץ ישראל המנדטורית","location":"ארץ ישראל המנדטורית","story":"לאחר הצבעת האו״ם על החלוקה בנובמבר 1947 הסלימו העימותים בין כוחות ערביים פלסטיניים לכוחות יהודיים למלחמת אזרחים. התקפות, מצורים ועקירה פגעו בקהילות ברחבי הארץ.","context":"ההנהגה היהודית קיבלה את החלוקה כבסיס למדינה, והנהגות ערביות פלסטיניות ואחרות דחו אותה. הלחימה קדמה להכרזה במאי 1948 ולהתערבות צבאות ערב השכנים.","aftermath":"עד מאי 1948 גרם הסכסוך למקרי מוות רבים, לבריחה ולגירוש, והעמיק את המאבק על שטח וריבונות.","sourceStatus":"ההסלמה מתועדת; אחריות לאירועים מסוימים ומספרי עקורים דורשים מקורות ייעודיים."},"ar":{"title":"اندلاع الحرب الأهلية في فلسطين الانتدابية","location":"فلسطين تحت الانتداب","story":"بعد تصويت الأمم المتحدة على التقسيم في نوفمبر 1947 تصاعدت الاشتباكات بين القوات العربية الفلسطينية والقوات اليهودية إلى حرب أهلية. وأثرت الهجمات والحصار والنزوح في المجتمعات في أنحاء البلاد.","context":"قبلت القيادة اليهودية التقسيم أساسًا لإقامة دولة، بينما رفضته القيادات العربية الفلسطينية وأطراف عربية أخرى. وسبق القتال إعلان مايو 1948 وتدخل جيوش الدول العربية المجاورة.","aftermath":"بحلول مايو 1948 تسبب النزاع في سقوط قتلى كثيرين وفرار السكان وطردهم، وعمق الصراع على الأرض والسيادة.","sourceStatus":"التصعيد موثق؛ وتحتاج المسؤولية عن وقائع محددة وأعداد النازحين إلى مصادر متخصصة."}},
    "sources": [
      {
        "label": "United Nations — Origins and Evolution of the Palestine Problem, Part II",
        "url": "https://www.un.org/unispal/history2/origins-and-evolution-of-the-palestine-problem/part-ii-1947-1977/"
      },
      {
        "label": "U.S. State Department — Arab-Israeli War of 1948",
        "url": "https://history.state.gov/milestones/1945-1952/arab-israeli-war"
      }
    ]
  },
  {
    year:1948, depth:26870, title:"Declaration of the State of Israel", location:"Tel Aviv",
    story:"On May 14, 1948, David Ben-Gurion proclaimed the establishment of the State of Israel as the British Mandate ended. The declaration transformed the ongoing civil war into an interstate conflict when neighboring Arab armies entered the former Mandate territory.",
    context:"This marker is part of the 1947–49 Palestine war and the creation of Israel. The timeline includes violence, military actions and displacement affecting both Jewish and Palestinian Arab communities rather than presenting only one side of the conflict.",
    aftermath:"The war created the State of Israel, reshaped Jerusalem and the region's borders, displaced large populations and left unresolved refugee, territorial and political disputes that continued into later Arab–Israeli and Israeli–Palestinian conflicts.",
    stats:{Type:"Statehood / war transition",Evidence:"The declaration and immediate military transition are directly documented."},
    sourceStatus:"The declaration and immediate military transition are directly documented.",
    localized:{"he":{"title":"הכרזת הקמת מדינת ישראל","location":"תל אביב","story":"ב־14 במאי 1948 הכריז דוד בן־גוריון על הקמת מדינת ישראל עם סיום המנדט הבריטי. ההכרזה התרחשה במהלך מלחמת האזרחים בארץ ישראל, והעימות התרחב למלחמה בין מדינות עם כניסת צבאות ערב השכנים לשטח המנדט לשעבר.","context":"האירוע הוא חלק ממלחמת 1947–1949 בארץ ישראל ומהקמת מדינת ישראל. ציר הזמן מציג גם אלימות, פעולות צבאיות ועקירה שהשפיעו על יהודים ועל ערבים פלסטינים.","aftermath":"המלחמה ביססה את מדינת ישראל, שינתה את השליטה בירושלים ובגבולות האזור, הביאה לעקירת אוכלוסיות גדולות והותירה מחלוקות על פליטים, שטחים ופוליטיקה.","sourceStatus":"ההכרזה והמעבר המיידי למלחמה בין מדינות מתועדים ישירות."},"ar":{"title":"إعلان قيام دولة إسرائيل","location":"تل أبيب","story":"في 14 مايو 1948 أعلن دافيد بن غوريون قيام دولة إسرائيل مع انتهاء الانتداب البريطاني. وقع الإعلان خلال الحرب الأهلية في فلسطين، واتسع النزاع إلى حرب بين دول مع دخول جيوش عربية مجاورة إلى أراضي الانتداب السابق.","context":"يشكل هذا الحدث جزءًا من حرب فلسطين 1947–1949 وقيام إسرائيل. ويعرض الخط الزمني العنف والعمليات العسكرية والتهجير التي طالت المجتمعات اليهودية والعربية الفلسطينية.","aftermath":"أدت الحرب إلى قيام دولة إسرائيل وتغيير السيطرة على القدس وحدود المنطقة وتهجير أعداد كبيرة من السكان، وتركت نزاعات مستمرة بشأن اللاجئين والأراضي والسياسة.","sourceStatus":"الإعلان والانتقال المباشر إلى حرب بين دول موثقان بمصادر مباشرة."}},
    sources:[{label:"Israel State Archives — Declaration of Independence",url:"https://catalog.archives.gov.il/en/chapter/the-declaration-of-independence/"}]
  },
  {
    year:1948, depth:27040, title:"Arab armies enter Palestine and the first Arab–Israeli war expands", location:"Israel / former Mandatory Palestine",
    story:"Beginning on May 15, armies from Egypt, Transjordan, Syria, Iraq and Lebanon entered the conflict following Israel's declaration of independence. The war now involved the new Israeli state, Palestinian Arab forces and multiple neighboring Arab states.",
    context:"This marker is part of the 1947–49 Palestine war and the creation of Israel. The timeline includes violence, military actions and displacement affecting both Jewish and Palestinian Arab communities rather than presenting only one side of the conflict.",
    aftermath:"The war created the State of Israel, reshaped Jerusalem and the region's borders, displaced large populations and left unresolved refugee, territorial and political disputes that continued into later Arab–Israeli and Israeli–Palestinian conflicts.",
    stats:{Type:"Interstate war",Evidence:"The intervention by neighboring Arab armies is extensively documented. Military aims and political calculations differed among the Arab governments."},
    sourceStatus:"The intervention by neighboring Arab armies is extensively documented. Military aims and political calculations differed among the Arab governments.",
    sources:[{label:"U.S. Office of the Historian — Arab-Israeli War of 1948",url:"https://history.state.gov/milestones/1945-1952/arab-israeli-war"}]
  },
  {
    year:1948, depth:27210, title:"Fall of the Jewish Quarter of Jerusalem's Old City", location:"Jerusalem",
    story:"After siege and fighting, the Jewish Quarter of Jerusalem's Old City surrendered to the Transjordanian Arab Legion on May 28, 1948. Jewish residents were evacuated from the quarter, while surviving defenders became prisoners of war. Synagogues and other Jewish sites were subsequently damaged or destroyed during Jordanian control.",
    context:"This marker is part of the 1947–49 Palestine war and the creation of Israel. The timeline includes violence, military actions and displacement affecting both Jewish and Palestinian Arab communities rather than presenting only one side of the conflict.",
    aftermath:"The war created the State of Israel, reshaped Jerusalem and the region's borders, displaced large populations and left unresolved refugee, territorial and political disputes that continued into later Arab–Israeli and Israeli–Palestinian conflicts.",
    stats:{Type:"Battle / displacement",Evidence:"The surrender and evacuation are well documented; descriptions of later destruction vary by site and source."},
    sourceStatus:"The surrender and evacuation are well documented; descriptions of later destruction vary by site and source.",
    sources:[{label:"Encyclopaedia Britannica — Jerusalem, 1948 war",url:"https://www.britannica.com/place/Jerusalem/Capital-of-Israel"}]
  },
  {
    year:1948, depth:27380, title:"Lydda and Ramle: fighting, killings and Palestinian expulsion", location:"Lydda (Lod) and Ramle",
    story:"Israeli forces captured Lydda and Ramle in July 1948 during Operation Dani. Civilians were killed during fighting in Lydda, and most of the Palestinian Arab population of the two towns was then expelled or forced to flee eastward. The episode remains central to historical debate over the Palestinian refugee crisis.",
    context:"This marker is part of the 1947–49 Palestine war and the creation of Israel. The timeline includes violence, military actions and displacement affecting both Jewish and Palestinian Arab communities rather than presenting only one side of the conflict.",
    aftermath:"The war created the State of Israel, reshaped Jerusalem and the region's borders, displaced large populations and left unresolved refugee, territorial and political disputes that continued into later Arab–Israeli and Israeli–Palestinian conflicts.",
    stats:{Type:"Battle / civilian deaths / forced displacement",Evidence:"The capture and mass displacement are firmly documented. Historians debate aspects of orders, casualty totals and the precise mechanisms of expulsion."},
    sourceStatus:"The capture and mass displacement are firmly documented. Historians debate aspects of orders, casualty totals and the precise mechanisms of expulsion.",
    sources:[{label:"Encyclopaedia Britannica — Lod",url:"https://www.britannica.com/place/Lod"}]
  },
  {
    year:1948, depth:27550, title:"Palestinian refugee and displacement crisis", location:"Palestine / neighboring Arab countries",
    story:"During the 1947–49 war, hundreds of thousands of Palestinian Arabs fled or were expelled from homes in territory that became Israel. Causes varied by place and phase of the war and included direct expulsions, flight from fighting, fear of attack and collapse of Palestinian society. Israel generally prevented most refugees from returning after the war.",
    context:"This marker is part of the 1947–49 Palestine war and the creation of Israel. The timeline includes violence, military actions and displacement affecting both Jewish and Palestinian Arab communities rather than presenting only one side of the conflict.",
    aftermath:"The war created the State of Israel, reshaped Jerusalem and the region's borders, displaced large populations and left unresolved refugee, territorial and political disputes that continued into later Arab–Israeli and Israeli–Palestinian conflicts.",
    stats:{Type:"Mass displacement / refugee crisis",Evidence:"The large-scale displacement is undisputed. The balance of causes and responsibility in particular localities remains one of the most contested subjects in the history of the conflict."},
    sourceStatus:"The large-scale displacement is undisputed. The balance of causes and responsibility in particular localities remains one of the most contested subjects in the history of the conflict.",
    sources:[{label:"United Nations — Palestinian refugees",url:"https://www.un.org/unispal/history/"}]
  },
  {
    year:1948, depth:27720, title:"Assassination of UN mediator Folke Bernadotte", location:"Jerusalem",
    story:"On September 17, 1948, UN mediator Count Folke Bernadotte was assassinated in Jerusalem by members of Lehi, a Jewish militant organization. Bernadotte had been appointed to mediate the Arab–Israeli war and had proposed arrangements addressing borders, Jerusalem and refugees.",
    context:"This marker was added during the full timeline audit to fill a significant historical gap while maintaining the site's distinction between violence, political developments, diplomacy and legal context.",
    aftermath:"Its significance is best understood together with the surrounding events in the same period rather than as an isolated episode.",
    stats:{Type:"Political assassination / Jewish militant violence",Evidence:"The assassination and Lehi responsibility are firmly documented in UN and historical records."},
    sourceStatus:"The assassination and Lehi responsibility are firmly documented in UN and historical records.",
    sources:[{label:"United Nations — Palestine historical timeline",url:"https://www.un.org/unispal/timeline/"}]
  },
  {
    year:1949, depth:27890, title:"1949 Armistice Agreements end major fighting", location:"Israel and neighboring Arab states",
    story:"Israel signed separate armistice agreements with Egypt, Lebanon, Jordan and Syria in 1949. The agreements ended the major interstate fighting but did not create comprehensive peace treaties. The armistice lines became the practical boundaries until the 1967 war.",
    context:"This marker is part of the 1947–49 Palestine war and the creation of Israel. The timeline includes violence, military actions and displacement affecting both Jewish and Palestinian Arab communities rather than presenting only one side of the conflict.",
    aftermath:"The war created the State of Israel, reshaped Jerusalem and the region's borders, displaced large populations and left unresolved refugee, territorial and political disputes that continued into later Arab–Israeli and Israeli–Palestinian conflicts.",
    stats:{Type:"Armistice / conflict transition",Evidence:"The agreements and armistice lines are directly documented in UN records."},
    sourceStatus:"The agreements and armistice lines are directly documented in UN records.",
    sources:[{label:"United Nations Peacemaker — 1949 Armistice Agreements",url:"https://peacemaker.un.org/israel-jordan-generalarmistice49"}]
  },
  {
    year:1951, depth:28060, title:"Post-armistice infiltration and border violence", location:"Israel and neighboring armistice lines",
    story:"After the 1949 armistices, Israel's borders remained unstable. Palestinian refugees and other infiltrators crossed armistice lines for varied reasons including return to former homes, recovery of property, smuggling and armed attacks. Israeli civilians and soldiers were killed in some incursions, while Israeli border enforcement and retaliatory actions also killed Palestinians.",
    context:"This marker is part of the post-1949 Arab–Israeli border conflict. It distinguishes Palestinian infiltration and armed attacks, Israeli military reprisals, violence against civilians and broader interstate tensions rather than assigning every incident to a single cause.",
    aftermath:"Repeated attacks and reprisals hardened borders, increased regional military competition and contributed to the escalation that culminated in the 1956 Sinai/Suez War and, after further tensions, the 1967 Six-Day War.",
    stats:{Type:"Border conflict / infiltration",Evidence:"The pattern of infiltration and border violence is well documented. Motives and the proportion of armed versus non-armed crossings varied greatly and should not be treated as one category."},
    sourceStatus:"The pattern of infiltration and border violence is well documented. Motives and the proportion of armed versus non-armed crossings varied greatly and should not be treated as one category.",
    sources:[{label:"U.S. Office of the Historian — Arab-Israeli dispute",url:"https://history.state.gov/historicaldocuments/frus1952-54v09p1"}]
  },
  {
    year:1953, depth:28230, title:"Qibya raid", location:"Qibya, Jordanian West Bank",
    story:"On October 14–15, 1953, Israeli forces carried out a retaliatory raid on the West Bank village of Qibya after earlier attacks inside Israel. Houses were demolished and dozens of Palestinian Arab civilians were killed. The United Nations Security Council strongly censured the action.",
    context:"This marker is part of the post-1949 Arab–Israeli border conflict. It distinguishes Palestinian infiltration and armed attacks, Israeli military reprisals, violence against civilians and broader interstate tensions rather than assigning every incident to a single cause.",
    aftermath:"Repeated attacks and reprisals hardened borders, increased regional military competition and contributed to the escalation that culminated in the 1956 Sinai/Suez War and, after further tensions, the 1967 Six-Day War.",
    stats:{Type:"Israeli reprisal / civilian deaths",Evidence:"The Israeli raid and civilian deaths are firmly documented. UN Security Council Resolution 101 identified it as retaliatory action by armed forces of Israel and found it inconsistent with the armistice obligations."},
    sourceStatus:"The Israeli raid and civilian deaths are firmly documented. UN Security Council Resolution 101 identified it as retaliatory action by armed forces of Israel and found it inconsistent with the armistice obligations.",
    sources:[{label:"United Nations — Security Council Resolution 101",url:"https://www.un.org/unispal/document/auto-insert-179237/"}]
  },
  {
    year:1954, depth:28400, title:"Ma'ale Akrabim bus massacre", location:"Negev, Israel",
    story:"Gunmen ambushed an Israeli passenger bus at Ma'ale Akrabim in March 1954, killing passengers and leaving only a few survivors.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Attack on civilian bus",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.gov.il/en/pages/terrorism-deaths-in-israel-1920-1999"}]
  },
  {
    year:1955, depth:28570, title:"Patish wedding attack", location:"Patish, Israel",
    story:"Attackers threw grenades and opened fire on a crowded wedding celebration in March 1955, killing a young woman and wounding 18 people.",
    context:"This event is represented separately because it is an identifiable episode within a broader historical period of violence.",
    aftermath:"The database uses conservative figures from institutional historical sources; additional source notes can be added as research continues.",
    stats:{Type:"Terrorist attack",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.gov.il/BlobFolder/generalpage/israel_in_maps/en/English_SiteTransfer_DOCUMENTS_mapstorypart3.pdf"}]
  },
  {
    year:1955, depth:28740, title:"Gaza raid and escalation of Israel–Egypt border conflict", location:"Gaza Strip",
    story:"In February 1955, Israeli forces raided an Egyptian military installation in Gaza after continuing border incidents. The operation killed Egyptian soldiers and helped accelerate a cycle of confrontation between Egypt and Israel. Egypt subsequently expanded organization and sponsorship of Palestinian fedayeen raids.",
    context:"This marker is part of the post-1949 Arab–Israeli border conflict. It distinguishes Palestinian infiltration and armed attacks, Israeli military reprisals, violence against civilians and broader interstate tensions rather than assigning every incident to a single cause.",
    aftermath:"Repeated attacks and reprisals hardened borders, increased regional military competition and contributed to the escalation that culminated in the 1956 Sinai/Suez War and, after further tensions, the 1967 Six-Day War.",
    stats:{Type:"Military reprisal / border escalation",Evidence:"The raid and subsequent escalation are well documented; historians differ over how much weight to assign the raid among the causes of Egypt's changing military policy."},
    sourceStatus:"The raid and subsequent escalation are well documented; historians differ over how much weight to assign the raid among the causes of Egypt's changing military policy.",
    sources:[{label:"U.S. Office of the Historian — Arab-Israeli dispute",url:"https://history.state.gov/historicaldocuments/frus1955-57v14"}]
  },
  {
    year:1956, depth:28910, title:"Kfar Chabad synagogue attack", location:"Kfar Chabad, Israel",
    story:"Gunmen opened fire on a synagogue containing children and teenagers in April 1956, killing three children and a youth worker and injuring others.",
    context:"This event is represented separately because it is an identifiable episode within a broader historical period of violence.",
    aftermath:"The database uses conservative figures from institutional historical sources; additional source notes can be added as research continues.",
    stats:{Type:"Terrorist attack on children",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.gov.il/BlobFolder/generalpage/israel_in_maps/en/English_SiteTransfer_DOCUMENTS_mapstorypart3.pdf"}]
  },
  {
    year:1956, depth:29080, title:"Ramat Rachel shooting", location:"Ramat Rachel, Israel",
    story:"Gunfire from a Jordanian position killed four archaeologists and wounded sixteen people at Ramat Rachel in September 1956.",
    context:"This event is represented separately because it is an identifiable episode within a broader historical period of violence.",
    aftermath:"The database uses conservative figures from institutional historical sources; additional source notes can be added as research continues.",
    stats:{Type:"Cross-border shooting",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.gov.il/BlobFolder/generalpage/israel_in_maps/en/English_SiteTransfer_DOCUMENTS_mapstorypart3.pdf"}]
  },
  {
    year:1956, depth:29250, title:"Suez Crisis / Sinai War", location:"Egypt / Sinai / Israel",
    story:"Israel invaded Egypt's Sinai Peninsula in coordination with the Anglo-French intervention after Egypt nationalized the Suez Canal.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Interstate war",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://history.state.gov/milestones/1953-1960/suez"}]
  },
  {
    year:1956, depth:29420, title:"Fedayeen raids and Israeli reprisals before the Sinai War", location:"Israel, Gaza Strip and neighboring borders",
    story:"During the mid-1950s, Palestinian fedayeen operating especially from Egyptian-controlled Gaza carried out raids and attacks inside Israel. Israel responded with increasingly large military reprisal operations. The cycle killed civilians and soldiers on both sides and contributed to the security crisis preceding the 1956 war.",
    context:"This marker is part of the post-1949 Arab–Israeli border conflict. It distinguishes Palestinian infiltration and armed attacks, Israeli military reprisals, violence against civilians and broader interstate tensions rather than assigning every incident to a single cause.",
    aftermath:"Repeated attacks and reprisals hardened borders, increased regional military competition and contributed to the escalation that culminated in the 1956 Sinai/Suez War and, after further tensions, the 1967 Six-Day War.",
    stats:{Type:"Cross-border attacks / military reprisals",Evidence:"The cycle of fedayeen attacks and Israeli reprisals is extensively documented; individual incidents differed in perpetrators, targets and casualties."},
    sourceStatus:"The cycle of fedayeen attacks and Israeli reprisals is extensively documented; individual incidents differed in perpetrators, targets and casualties.",
    sources:[{label:"U.S. Office of the Historian — Suez Crisis",url:"https://history.state.gov/milestones/1953-1960/suez"}]
  },
  {
    year:1956, depth:29590, title:"Kafr Qasim massacre", location:"Kafr Qasim, Israel",
    story:"On October 29, 1956, Israeli Border Police killed 48 Arab citizens of Israel and one unborn child after villagers returned home unaware that a wartime curfew had been moved earlier. Israeli courts later convicted several members of the unit, and the case became a landmark in Israeli law concerning manifestly illegal orders.",
    context:"This marker is part of the post-1949 Arab–Israeli border conflict. It distinguishes Palestinian infiltration and armed attacks, Israeli military reprisals, violence against civilians and broader interstate tensions rather than assigning every incident to a single cause.",
    aftermath:"Repeated attacks and reprisals hardened borders, increased regional military competition and contributed to the escalation that culminated in the 1956 Sinai/Suez War and, after further tensions, the 1967 Six-Day War.",
    stats:{Type:"Massacre / state security forces",Evidence:"The killings, victims and subsequent Israeli trials are firmly documented."},
    sourceStatus:"The killings, victims and subsequent Israeli trials are firmly documented.",
    sources:[{label:"Israel State Archives — Kafr Qasim",url:"https://catalog.archives.gov.il/en/chapter/kafr-qasim-massacre/"}]
  },
  {
    year:1956, depth:29760, title:"Coordinated Israeli, British and French attack on Egypt", location:"Sinai Peninsula and Suez Canal",
    story:"On October 29, 1956, Israel invaded Egypt's Sinai Peninsula under a secret plan coordinated with Britain and France. Britain and France then intervened around the Suez Canal. International pressure, particularly from the United States and United Nations, ultimately forced the attacking powers to withdraw.",
    context:"This marker is part of the post-1949 Arab–Israeli border conflict. It distinguishes Palestinian infiltration and armed attacks, Israeli military reprisals, violence against civilians and broader interstate tensions rather than assigning every incident to a single cause.",
    aftermath:"Repeated attacks and reprisals hardened borders, increased regional military competition and contributed to the escalation that culminated in the 1956 Sinai/Suez War and, after further tensions, the 1967 Six-Day War.",
    stats:{Type:"Interstate war / coordinated intervention",Evidence:"The secret Sèvres coordination and military sequence are extensively documented in diplomatic archives."},
    sourceStatus:"The secret Sèvres coordination and military sequence are extensively documented in diplomatic archives.",
    sources:[{label:"U.S. Office of the Historian — Suez Crisis",url:"https://history.state.gov/milestones/1953-1960/suez"}]
  },
  {
    year:1964, depth:29930, title:"Creation of the Palestine Liberation Organization", location:"Jerusalem / Arab League context",
    story:"The Palestine Liberation Organization was established in 1964 as an umbrella political organization claiming to represent the Palestinian people. Its creation reflected the growing institutionalization of Palestinian nationalism; armed organizations such as Fatah developed separately and later became dominant within the PLO.",
    context:"This marker is part of the post-1949 Arab–Israeli border conflict. It distinguishes Palestinian infiltration and armed attacks, Israeli military reprisals, violence against civilians and broader interstate tensions rather than assigning every incident to a single cause.",
    aftermath:"Repeated attacks and reprisals hardened borders, increased regional military competition and contributed to the escalation that culminated in the 1956 Sinai/Suez War and, after further tensions, the 1967 Six-Day War.",
    stats:{Type:"Political organization / conflict development",Evidence:"The PLO's establishment in 1964 is firmly documented; its political program and relationship to different Arab governments changed over time."},
    sourceStatus:"The PLO's establishment in 1964 is firmly documented; its political program and relationship to different Arab governments changed over time.",
    sources:[{label:"Encyclopaedia Britannica — PLO",url:"https://www.britannica.com/topic/Palestine-Liberation-Organization"}]
  },
  {
    year:1965, depth:30100, title:"Fatah begins armed operations against Israel", location:"Israel and neighboring states",
    story:"Fatah announced the beginning of its armed struggle at the start of 1965 and carried out sabotage and infiltration attempts against Israel. The organization later became the dominant faction of the PLO.",
    context:"This marker is part of the post-1949 Arab–Israeli border conflict. It distinguishes Palestinian infiltration and armed attacks, Israeli military reprisals, violence against civilians and broader interstate tensions rather than assigning every incident to a single cause.",
    aftermath:"Repeated attacks and reprisals hardened borders, increased regional military competition and contributed to the escalation that culminated in the 1956 Sinai/Suez War and, after further tensions, the 1967 Six-Day War.",
    stats:{Type:"Guerrilla campaign / armed conflict",Evidence:"Fatah's public launch of armed operations in 1965 is well documented; accounts differ on the operational success of the earliest attacks."},
    sourceStatus:"Fatah's public launch of armed operations in 1965 is well documented; accounts differ on the operational success of the earliest attacks.",
    sources:[{label:"Encyclopaedia Britannica — Fatah",url:"https://www.britannica.com/topic/Fatah"}]
  },
  {
    year:1966, depth:30270, title:"Samu raid", location:"Samu, Jordanian West Bank",
    story:"In November 1966, Israeli forces launched a large retaliatory raid against the West Bank village of Samu after a land-mine incident killed Israeli soldiers. The raid led to fighting with Jordanian forces and significant destruction in the village, sharply worsening Israeli-Jordanian tensions before the Six-Day War.",
    context:"This marker is part of the post-1949 Arab–Israeli border conflict. It distinguishes Palestinian infiltration and armed attacks, Israeli military reprisals, violence against civilians and broader interstate tensions rather than assigning every incident to a single cause.",
    aftermath:"Repeated attacks and reprisals hardened borders, increased regional military competition and contributed to the escalation that culminated in the 1956 Sinai/Suez War and, after further tensions, the 1967 Six-Day War.",
    stats:{Type:"Israeli reprisal / border battle",Evidence:"The operation and battle are well documented in diplomatic and military records; assessments of its strategic effect differ."},
    sourceStatus:"The operation and battle are well documented in diplomatic and military records; assessments of its strategic effect differ.",
    sources:[{label:"U.S. Foreign Relations — Arab-Israeli dispute",url:"https://history.state.gov/historicaldocuments/frus1964-68v18"}]
  },
  {
    year:1967, depth:30440, title:"Six-Day War", location:"Israel / Egypt / Jordan / Syria",
    story:"Israel fought Egypt, Jordan and Syria in June 1967 and captured the Sinai, Gaza Strip, West Bank, East Jerusalem and Golan Heights.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Interstate war",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://history.state.gov/historicaldocuments/frus1964-68v14/d217"}]
  },
  {
    year:1967, depth:30610, title:"Israeli occupation begins in the West Bank, East Jerusalem and Gaza", location:"West Bank, East Jerusalem and Gaza Strip",
    story:"Israel's victory in the Six-Day War brought the West Bank, East Jerusalem and Gaza Strip under Israeli control, along with the Sinai Peninsula and Golan Heights. The status of these territories and the Palestinians living in them became central to the conflict. Israel later annexed East Jerusalem, a move not internationally recognized by most states.",
    context:"This marker places attacks on Israelis, Palestinian armed activity, Israeli military actions, Arab-state warfare and diplomatic efforts in the same chronology so the period is not reduced to a single side's experience.",
    aftermath:"Events in this period reshaped territorial control, Palestinian armed organizations, Arab–Israeli diplomacy and the regional balance of power, setting conditions for the Lebanon War and the later Israeli–Palestinian conflict.",
    stats:{Type:"Military occupation / territorial conflict",Evidence:"Israel's capture and subsequent control of the territories are firmly documented. Legal and political claims over particular territories remain disputed."},
    sourceStatus:"Israel's capture and subsequent control of the territories are firmly documented. Legal and political claims over particular territories remain disputed.",
    sources:[{label:"U.S. Office of the Historian — 1967 Arab-Israeli War",url:"https://history.state.gov/milestones/1961-1968/arab-israeli-war-1967"}]
  },
  {
    year:1967, depth:30780, title:"UN Security Council Resolution 242 establishes land-for-peace framework", location:"United Nations",
    story:"On November 22, 1967, the UN Security Council unanimously adopted Resolution 242. It called for Israeli withdrawal from territories occupied in the recent conflict and for termination of belligerency, recognition of every state's sovereignty and the right to live within secure and recognized boundaries.",
    context:"This marker places attacks on Israelis, Palestinian armed activity, Israeli military actions, Arab-state warfare and diplomatic efforts in the same chronology so the period is not reduced to a single side's experience.",
    aftermath:"Events in this period reshaped territorial control, Palestinian armed organizations, Arab–Israeli diplomacy and the regional balance of power, setting conditions for the Lebanon War and the later Israeli–Palestinian conflict.",
    stats:{Type:"Diplomatic framework",Evidence:"The resolution text is directly documented. Differences over interpretation of its withdrawal language became a lasting diplomatic dispute."},
    sourceStatus:"The resolution text is directly documented. Differences over interpretation of its withdrawal language became a lasting diplomatic dispute.",
    sources:[{label:"United Nations — Security Council Resolution 242",url:"https://www.un.org/unispal/document/auto-insert-184858/"}]
  },
  {
    year:1968, depth:30950, title:"El Al Flight 253 attack in Athens", location:"Athens, Greece",
    story:"Palestinian militants attacked an El Al aircraft at Athens airport in December 1968, killing an Israeli passenger and injuring others.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Terrorist attack on aircraft",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.gov.il/en/pages/terrorism-deaths-in-israel-1920-1999"}]
  },
  {
    year:1968, depth:31120, title:"Battle of Karameh", location:"Karameh, Jordan",
    story:"Israeli forces attacked Palestinian guerrilla bases around Karameh in Jordan after a series of Fatah attacks, including a mine explosion that killed Israelis. Jordanian forces and Palestinian fighters resisted the raid. Israel inflicted losses but also suffered significant casualties, while Fatah presented the battle as a political and symbolic victory.",
    context:"This marker places attacks on Israelis, Palestinian armed activity, Israeli military actions, Arab-state warfare and diplomatic efforts in the same chronology so the period is not reduced to a single side's experience.",
    aftermath:"Events in this period reshaped territorial control, Palestinian armed organizations, Arab–Israeli diplomacy and the regional balance of power, setting conditions for the Lebanon War and the later Israeli–Palestinian conflict.",
    stats:{Type:"Cross-border battle / guerrilla conflict",Evidence:"The battle is well documented; competing Israeli, Jordanian and Palestinian narratives emphasize different military and political outcomes."},
    sourceStatus:"The battle is well documented; competing Israeli, Jordanian and Palestinian narratives emphasize different military and political outcomes.",
    sources:[{label:"Encyclopaedia Britannica — Fatah",url:"https://www.britannica.com/topic/Fatah"}]
  },
  {
    year:1969, depth:31290, title:"War of Attrition along the Suez Canal", location:"Suez Canal / Sinai front",
    story:"Egypt and Israel fought an increasingly intense War of Attrition after the Six-Day War. Artillery exchanges, air raids and commando operations caused military and civilian casualties. Soviet personnel and equipment became increasingly involved on Egypt's side before a U.S.-backed ceasefire took effect in 1970.",
    context:"This marker places attacks on Israelis, Palestinian armed activity, Israeli military actions, Arab-state warfare and diplomatic efforts in the same chronology so the period is not reduced to a single side's experience.",
    aftermath:"Events in this period reshaped territorial control, Palestinian armed organizations, Arab–Israeli diplomacy and the regional balance of power, setting conditions for the Lebanon War and the later Israeli–Palestinian conflict.",
    stats:{Type:"Interstate war / attrition",Evidence:"The conflict and superpower involvement are extensively documented in diplomatic and military records."},
    sourceStatus:"The conflict and superpower involvement are extensively documented in diplomatic and military records.",
    sources:[{label:"U.S. Office of the Historian — 1973 Arab-Israeli War background",url:"https://history.state.gov/milestones/1969-1976/arab-israeli-war-1973"}]
  },
  {
    year:1970, depth:31460, title:"Avivim school bus massacre", location:"Avivim, Israel",
    story:"Militants fired on an Israeli school bus near the Lebanese border in May 1970, killing children and adults and wounding others.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Attack on school bus",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.gov.il/en/pages/terrorism-deaths-in-israel-1920-1999"}]
  },
  {
    year:1970, depth:31630, title:"Black September conflict in Jordan", location:"Jordan",
    story:"Tensions between the Jordanian monarchy and armed Palestinian organizations erupted into major fighting in September 1970. Jordanian forces moved against PLO organizations, producing heavy casualties and eventually driving the PLO's main armed presence from Jordan into Lebanon.",
    context:"This marker places attacks on Israelis, Palestinian armed activity, Israeli military actions, Arab-state warfare and diplomatic efforts in the same chronology so the period is not reduced to a single side's experience.",
    aftermath:"Events in this period reshaped territorial control, Palestinian armed organizations, Arab–Israeli diplomacy and the regional balance of power, setting conditions for the Lebanon War and the later Israeli–Palestinian conflict.",
    stats:{Type:"Jordanian-Palestinian civil conflict",Evidence:"The conflict and expulsion of the PLO from Jordan are well documented; casualty estimates vary substantially."},
    sourceStatus:"The conflict and expulsion of the PLO from Jordan are well documented; casualty estimates vary substantially.",
    sources:[{label:"Encyclopaedia Britannica — Black September",url:"https://www.britannica.com/topic/Black-September-political-organization-Palestine"}]
  },
  {
    year:1972, depth:31800, title:"Lod Airport massacre", location:"Lod Airport, Israel",
    story:"Gunmen from the Japanese Red Army, acting with a Palestinian militant organization, attacked passengers at Lod Airport in May 1972.",
    context:"This event is shown separately because it is an identifiable episode within a broader period of violence.",
    aftermath:"Event-specific consequences and additional primary and secondary sources will continue to be expanded.",
    stats:{Type:"Terrorist attack",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://archives.mod.gov.il/sites/English/theTimeAxis/Pages/1972-%E2%80%93-1980.aspx"}]
  },
  {
    year:1972, depth:31970, title:"Munich Olympics attack", location:"Munich, West Germany",
    story:"Members of Black September took Israeli Olympic team members hostage; eleven Israeli athletes and coaches were killed during the attack and failed rescue.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Terrorist attack",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Munich-Massacre"}]
  },
  {
    year:1973, depth:32140, title:"Yom Kippur / October War", location:"Israel / Egypt / Syria",
    story:"Egypt and Syria launched a surprise attack on Israeli positions on October 6, 1973, beginning a major regional war.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Interstate war",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://history.state.gov/historicaldocuments/frus1969-76v36/d209"}]
  },
  {
    year:1973, depth:32310, title:"Israel crosses the Suez Canal and encircles Egypt's Third Army", location:"Egypt / Suez Canal",
    story:"During the later phase of the October 1973 war, Israeli forces crossed to the west bank of the Suez Canal and encircled Egypt's Third Army. The battlefield reversal intensified U.S.-Soviet diplomacy and helped drive the push for a ceasefire.",
    context:"This marker places attacks on Israelis, Palestinian armed activity, Israeli military actions, Arab-state warfare and diplomatic efforts in the same chronology so the period is not reduced to a single side's experience.",
    aftermath:"Events in this period reshaped territorial control, Palestinian armed organizations, Arab–Israeli diplomacy and the regional balance of power, setting conditions for the Lebanon War and the later Israeli–Palestinian conflict.",
    stats:{Type:"Interstate war / counteroffensive",Evidence:"The crossing and encirclement are firmly documented in military and diplomatic records."},
    sourceStatus:"The crossing and encirclement are firmly documented in military and diplomatic records.",
    sources:[{label:"U.S. Office of the Historian — 1973 Arab-Israeli War",url:"https://history.state.gov/milestones/1969-1976/arab-israeli-war-1973"}]
  },
  {
    year:1974, depth:32480, title:"Kiryat Shmona massacre", location:"Kiryat Shmona, Israel",
    story:"Palestinian militants infiltrated Kiryat Shmona in April 1974 and murdered civilians, including children.",
    context:"This event is shown separately because it is an identifiable episode within a broader period of violence.",
    aftermath:"Event-specific consequences and additional primary and secondary sources will continue to be expanded.",
    stats:{Type:"Terrorist attack",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.gov.il/BlobFolder/generalpage/israel_in_maps/en/English_SiteTransfer_DOCUMENTS_mapstorypart3.pdf"}]
  },
  {
    year:1974, depth:32650, title:"Ma'alot massacre", location:"Ma'alot, Israel",
    story:"Three Palestinian militants seized schoolchildren and other hostages in May 1974. During the attempted rescue, the attackers fired on the children and threw grenades; many hostages were killed.",
    context:"This event is shown separately because it is an identifiable episode within a broader period of violence.",
    aftermath:"Event-specific consequences and additional primary and secondary sources will continue to be expanded.",
    stats:{Type:"Hostage-taking / terrorist attack",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://archives.mod.gov.il/sites/English/theTimeAxis/Pages/1972-%E2%80%93-1980.aspx"}]
  },
  {
    year:1975, depth:32820, title:"Savoy Hotel attack", location:"Tel Aviv, Israel",
    story:"Fatah militants seized the Savoy Hotel in March 1975. Eight hostages and three Israeli soldiers were killed during the incident and rescue operation.",
    context:"This event is shown separately because it is an identifiable episode within a broader period of violence.",
    aftermath:"Event-specific consequences and additional primary and secondary sources will continue to be expanded.",
    stats:{Type:"Hostage-taking / terrorist attack",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://archives.mod.gov.il/Exhib/malons/Pages/default.aspx"}]
  },
  {
    year:1976, depth:32990, title:"Entebbe hijacking and hostage crisis", location:"Entebbe, Uganda",
    story:"PFLP-linked and German militants hijacked an Air France flight and diverted it to Entebbe. Israeli and Jewish passengers were separated from many other hostages before an Israeli commando rescue.",
    context:"This event is shown separately because it is an identifiable episode within a broader period of violence.",
    aftermath:"Event-specific consequences and additional primary and secondary sources will continue to be expanded.",
    stats:{Type:"Aircraft hijacking / hostage-taking",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://archives.mod.gov.il/sites/English/theTimeAxis/Pages/1972-%E2%80%93-1980.aspx"}]
  },
  {
    year:1978, depth:33160, title:"Coastal Road massacre", location:"Israel",
    story:"Palestinian militants attacked civilians traveling on Israel's Coastal Road, killing dozens and triggering a major Israeli military response in Lebanon.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Terrorist attack",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/place/Israel/War-in-Lebanon"}]
  },
  {
    year:1978, depth:33330, title:"Camp David Accords", location:"Camp David, Maryland, United States",
    story:"Egyptian President Anwar Sadat and Israeli Prime Minister Menachem Begin, mediated by U.S. President Jimmy Carter, reached the Camp David Accords in September 1978. The agreements created frameworks for an Egyptian-Israeli peace treaty and for negotiations concerning Palestinian self-government.",
    context:"This marker places attacks on Israelis, Palestinian armed activity, Israeli military actions, Arab-state warfare and diplomatic efforts in the same chronology so the period is not reduced to a single side's experience.",
    aftermath:"Events in this period reshaped territorial control, Palestinian armed organizations, Arab–Israeli diplomacy and the regional balance of power, setting conditions for the Lebanon War and the later Israeli–Palestinian conflict.",
    stats:{Type:"Peace diplomacy",Evidence:"The agreements are directly documented. Their Palestinian-autonomy provisions were never implemented as originally envisioned."},
    sourceStatus:"The agreements are directly documented. Their Palestinian-autonomy provisions were never implemented as originally envisioned.",
    sources:[{label:"U.S. Office of the Historian — Camp David Accords",url:"https://history.state.gov/milestones/1977-1980/camp-david"}]
  },
  {
    year:1979, depth:33500, title:"Egypt–Israel Peace Treaty", location:"Washington, D.C. / Egypt and Israel",
    story:"Egypt and Israel signed a peace treaty on March 26, 1979. Israel agreed to withdraw from the Sinai Peninsula, and Egypt became the first Arab state to formally recognize Israel. The treaty fundamentally changed the strategic balance of the Arab–Israeli conflict.",
    context:"This marker places attacks on Israelis, Palestinian armed activity, Israeli military actions, Arab-state warfare and diplomatic efforts in the same chronology so the period is not reduced to a single side's experience.",
    aftermath:"Events in this period reshaped territorial control, Palestinian armed organizations, Arab–Israeli diplomacy and the regional balance of power, setting conditions for the Lebanon War and the later Israeli–Palestinian conflict.",
    stats:{Type:"Peace treaty",Evidence:"The treaty and phased Israeli withdrawal from Sinai are directly documented."},
    sourceStatus:"The treaty and phased Israeli withdrawal from Sinai are directly documented.",
    sources:[{label:"U.S. Office of the Historian — Camp David and Egyptian-Israeli Peace",url:"https://history.state.gov/milestones/1977-1980/camp-david"}]
  },
  {
    year:1980, depth:33670, title:"Paris synagogue bombing", location:"Paris, France",
    story:"A bomb exploded outside the Rue Copernic synagogue in Paris in October 1980, killing four people and injuring dozens.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Antisemitic terrorist bombing",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/topic/anti-Semitism"}]
  },
  {
    year:1982, depth:33840, title:"1982 Lebanon War", location:"Lebanon / Israel",
    story:"Israel invaded Lebanon amid conflict with the PLO and cross-border attacks. The war involved Israeli, Palestinian, Lebanese and Syrian forces and caused extensive civilian suffering.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"War",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Lebanon-War"}]
  },
  {
    year:1982, depth:34010, title:"Great Synagogue of Rome attack", location:"Rome, Italy",
    story:"Gunmen attacked worshippers leaving the Great Synagogue of Rome in October 1982, killing a two-year-old child and wounding dozens.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Antisemitic terrorist attack",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/topic/anti-Semitism"}]
  },
  {
    year:1982, depth:34180, title:"Siege of Beirut and PLO evacuation", location:"Beirut, Lebanon",
    story:"During Israel's 1982 invasion of Lebanon, Israeli forces surrounded West Beirut, where the PLO was based. Heavy bombardment and fighting caused military and civilian casualties. A U.S.-brokered arrangement eventually led to the evacuation of PLO fighters from Beirut to several Arab countries.",
    context:"This marker places attacks on Israelis, Palestinian armed activity, Israeli military actions, Arab-state warfare and diplomatic efforts in the same chronology so the period is not reduced to a single side's experience.",
    aftermath:"Events in this period reshaped territorial control, Palestinian armed organizations, Arab–Israeli diplomacy and the regional balance of power, setting conditions for the Lebanon War and the later Israeli–Palestinian conflict.",
    stats:{Type:"Urban siege / war",Evidence:"The siege and PLO evacuation are extensively documented; casualty estimates and assessments of proportionality remain contested."},
    sourceStatus:"The siege and PLO evacuation are extensively documented; casualty estimates and assessments of proportionality remain contested.",
    sources:[{label:"U.S. Office of the Historian — Lebanon, 1982–1984",url:"https://history.state.gov/milestones/1981-1988/lebanon"}]
  },
  {
    year:1982, depth:34350, title:"Sabra and Shatila massacre", location:"Beirut, Lebanon",
    story:"In September 1982, Lebanese Christian Phalangist militiamen entered the Sabra and Shatila refugee camps and massacred Palestinian and Lebanese civilians while Israeli forces controlled the surrounding area. Israel's Kahan Commission later found that Israeli officials bore indirect responsibility for failing to foresee and prevent the danger of a massacre.",
    context:"This marker places attacks on Israelis, Palestinian armed activity, Israeli military actions, Arab-state warfare and diplomatic efforts in the same chronology so the period is not reduced to a single side's experience.",
    aftermath:"Events in this period reshaped territorial control, Palestinian armed organizations, Arab–Israeli diplomacy and the regional balance of power, setting conditions for the Lebanon War and the later Israeli–Palestinian conflict.",
    stats:{Type:"Massacre / Lebanon War",Evidence:"The massacre by Lebanese Phalangist forces is firmly documented. Victim estimates vary. Israel's own Kahan Commission found indirect, not direct perpetrator, responsibility on the part of Israeli officials."},
    sourceStatus:"The massacre by Lebanese Phalangist forces is firmly documented. Victim estimates vary. Israel's own Kahan Commission found indirect, not direct perpetrator, responsibility on the part of Israeli officials.",
    sources:[{label:"U.S. Office of the Historian — Lebanon, 1982–1984",url:"https://history.state.gov/milestones/1981-1988/lebanon"}]
  },
  {
    year:1985, depth:34520, title:"Rome and Vienna airport attacks", location:"Rome, Italy / Vienna, Austria",
    story:"Gunmen attacked El Al ticket counters at airports in Rome and Vienna in December 1985, killing and wounding travelers.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Terrorist attacks",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/topic/terrorism"}]
  },
  {
    year:1985, depth:34690, title:"Israel withdraws from most of Lebanon and establishes a security zone", location:"Southern Lebanon",
    story:"By 1985 Israel withdrew from most of Lebanon but retained forces in a self-declared security zone in the south, working with the South Lebanon Army. Fighting with Lebanese armed groups, increasingly including Hezbollah, continued for years.",
    context:"This marker is part of the period linking the Lebanon conflict, the First Intifada and the Oslo peace process. The timeline includes Palestinian attacks, Israeli military policy, Jewish extremist violence and diplomatic efforts in the same chronology.",
    aftermath:"The period produced both unprecedented Israeli–Palestinian recognition and continuing violence. Unresolved final-status issues, extremist attacks and political breakdown contributed to the collapse of the peace process and renewed large-scale violence in 2000.",
    stats:{Type:"Occupation / insurgency",Evidence:"The withdrawal and security-zone period are well documented; assessments of military necessity and the occupation's effects remain contested."},
    sourceStatus:"The withdrawal and security-zone period are well documented; assessments of military necessity and the occupation's effects remain contested.",
    sources:[{label:"U.S. Office of the Historian — Lebanon, 1982–1984",url:"https://history.state.gov/milestones/1981-1988/lebanon"}]
  },
  {
    year:1987, depth:34860, title:"First Intifada", location:"West Bank / Gaza / Israel",
    story:"A Palestinian uprising against Israeli occupation involved demonstrations, riots, attacks and Israeli military responses, causing deaths on both sides.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Uprising / conflict",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/topic/intifada"}]
  },
  {
    year:1987, depth:35030, title:"Hamas emerges during the First Intifada", location:"Gaza Strip and West Bank",
    story:"Hamas emerged in 1987 during the First Intifada from networks associated with the Palestinian Muslim Brotherhood. It combined social and religious organization with armed opposition to Israel and later became a major rival to the secular nationalist Fatah movement.",
    context:"This marker is part of the period linking the Lebanon conflict, the First Intifada and the Oslo peace process. The timeline includes Palestinian attacks, Israeli military policy, Jewish extremist violence and diplomatic efforts in the same chronology.",
    aftermath:"The period produced both unprecedented Israeli–Palestinian recognition and continuing violence. Unresolved final-status issues, extremist attacks and political breakdown contributed to the collapse of the peace process and renewed large-scale violence in 2000.",
    stats:{Type:"Islamist organization / armed conflict",Evidence:"Hamas's emergence during the First Intifada is firmly documented. Its organization, tactics and political role changed substantially over subsequent decades."},
    sourceStatus:"Hamas's emergence during the First Intifada is firmly documented. Its organization, tactics and political role changed substantially over subsequent decades.",
    sources:[{label:"Encyclopaedia Britannica — Hamas",url:"https://www.britannica.com/topic/Hamas"}]
  },
  {
    year:1991, depth:35200, title:"Madrid Peace Conference", location:"Madrid, Spain",
    story:"Israel, neighboring Arab states and a joint Jordanian-Palestinian delegation met at the Madrid Peace Conference in October 1991. The conference did not itself produce a final settlement, but it opened direct bilateral and multilateral negotiations and helped establish the diplomatic track that preceded Oslo.",
    context:"This marker is part of the period linking the Lebanon conflict, the First Intifada and the Oslo peace process. The timeline includes Palestinian attacks, Israeli military policy, Jewish extremist violence and diplomatic efforts in the same chronology.",
    aftermath:"The period produced both unprecedented Israeli–Palestinian recognition and continuing violence. Unresolved final-status issues, extremist attacks and political breakdown contributed to the collapse of the peace process and renewed large-scale violence in 2000.",
    stats:{Type:"Peace diplomacy",Evidence:"The conference and participating delegations are directly documented in diplomatic records."},
    sourceStatus:"The conference and participating delegations are directly documented in diplomatic records.",
    sources:[{label:"U.S. Office of the Historian — Madrid Conference",url:"https://history.state.gov/milestones/1989-1992/madrid-conference"}]
  },
  {
    year:1992, depth:35370, title:"Israeli embassy bombing in Buenos Aires", location:"Buenos Aires, Argentina",
    story:"A suicide bombing destroyed the Israeli embassy in Buenos Aires in March 1992, killing 29 people and injuring hundreds.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Terrorist bombing",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/1992-Buenos-Aires-embassy-bombing"}]
  },
  {
    year:1993, depth:35540, title:"Oslo Accord and mutual Israel–PLO recognition", location:"Oslo / Washington, D.C.",
    story:"Secret Israeli-PLO negotiations produced the 1993 Declaration of Principles. Israel recognized the PLO as the representative of the Palestinian people, while the PLO recognized Israel's right to exist in peace and renounced terrorism. The agreement envisioned Palestinian self-government and later negotiations over permanent-status issues.",
    context:"This marker is part of the period linking the Lebanon conflict, the First Intifada and the Oslo peace process. The timeline includes Palestinian attacks, Israeli military policy, Jewish extremist violence and diplomatic efforts in the same chronology.",
    aftermath:"The period produced both unprecedented Israeli–Palestinian recognition and continuing violence. Unresolved final-status issues, extremist attacks and political breakdown contributed to the collapse of the peace process and renewed large-scale violence in 2000.",
    stats:{Type:"Peace agreement / Palestinian self-government",Evidence:"The agreement and mutual recognition are directly documented. Oslo left borders, Jerusalem, refugees, settlements and other final-status questions unresolved."},
    sourceStatus:"The agreement and mutual recognition are directly documented. Oslo left borders, Jerusalem, refugees, settlements and other final-status questions unresolved.",
    sources:[{label:"U.S. Office of the Historian — Oslo Accords",url:"https://history.state.gov/milestones/1993-2000/oslo"}]
  },
  {
    year:1994, depth:35710, title:"AMIA bombing", location:"Buenos Aires, Argentina",
    story:"A bombing destroyed the AMIA Jewish community center, killing 85 people and injuring hundreds.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Terrorist bombing",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/AMIA-bombing"}]
  },
  {
    year:1994, depth:35880, title:"Tel Aviv bus 5 bombing", location:"Tel Aviv, Israel",
    story:"A Hamas suicide bomber attacked a city bus in Tel Aviv in October 1994, killing 22 people.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Suicide bombing / terrorist attack",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.gov.il/BlobFolder/news/cabinet-communique-29-jan-2006/en/English_SiteTransfer_DOCUMENTS_Profile-of-the-Hamas-movement_ITIC.pdf"}]
  },
  {
    year:1994, depth:36050, title:"Cave of the Patriarchs massacre", location:"Hebron, West Bank",
    story:"On February 25, 1994, Baruch Goldstein, an Israeli Jewish extremist, opened fire on Muslim worshippers at the Ibrahimi Mosque/Cave of the Patriarchs in Hebron, killing 29 Palestinians and wounding many others before he was killed. The massacre intensified Israeli-Palestinian tensions during the Oslo process.",
    context:"This marker is part of the period linking the Lebanon conflict, the First Intifada and the Oslo peace process. The timeline includes Palestinian attacks, Israeli military policy, Jewish extremist violence and diplomatic efforts in the same chronology.",
    aftermath:"The period produced both unprecedented Israeli–Palestinian recognition and continuing violence. Unresolved final-status issues, extremist attacks and political breakdown contributed to the collapse of the peace process and renewed large-scale violence in 2000.",
    stats:{Type:"Jewish extremist mass shooting",Evidence:"The perpetrator, location and killing of 29 Palestinian worshippers are firmly documented."},
    sourceStatus:"The perpetrator, location and killing of 29 Palestinian worshippers are firmly documented.",
    sources:[{label:"Encyclopaedia Britannica — Hebron",url:"https://www.britannica.com/place/Hebron-city-West-Bank"}]
  },
  {
    year:1994, depth:36220, title:"Israel–Jordan Peace Treaty", location:"Arava/Wadi Araba border",
    story:"Israel and Jordan signed a peace treaty in October 1994, formally ending the state of war between them and establishing diplomatic relations. Jordan became the second Arab country, after Egypt, to sign a peace treaty with Israel.",
    context:"This marker is part of the period linking the Lebanon conflict, the First Intifada and the Oslo peace process. The timeline includes Palestinian attacks, Israeli military policy, Jewish extremist violence and diplomatic efforts in the same chronology.",
    aftermath:"The period produced both unprecedented Israeli–Palestinian recognition and continuing violence. Unresolved final-status issues, extremist attacks and political breakdown contributed to the collapse of the peace process and renewed large-scale violence in 2000.",
    stats:{Type:"Peace treaty",Evidence:"The treaty and diplomatic recognition are directly documented."},
    sourceStatus:"The treaty and diplomatic recognition are directly documented.",
    sources:[{label:"U.S. Office of the Historian — Oslo peace process",url:"https://history.state.gov/milestones/1993-2000/oslo"}]
  },
  {
    year:1995, depth:36390, title:"Oslo II divides West Bank administrative control", location:"West Bank",
    story:"The 1995 Israeli-Palestinian Interim Agreement, commonly called Oslo II, divided the West Bank into Areas A, B and C with different arrangements for Palestinian civil authority and Israeli security or administrative control. The framework was intended to be interim pending final-status negotiations.",
    context:"This marker is part of the period linking the Lebanon conflict, the First Intifada and the Oslo peace process. The timeline includes Palestinian attacks, Israeli military policy, Jewish extremist violence and diplomatic efforts in the same chronology.",
    aftermath:"The period produced both unprecedented Israeli–Palestinian recognition and continuing violence. Unresolved final-status issues, extremist attacks and political breakdown contributed to the collapse of the peace process and renewed large-scale violence in 2000.",
    stats:{Type:"Interim agreement / territorial administration",Evidence:"The agreement and administrative divisions are directly documented; their later political and legal consequences remain deeply contested."},
    sourceStatus:"The agreement and administrative divisions are directly documented; their later political and legal consequences remain deeply contested.",
    sources:[{label:"U.S. Office of the Historian — Oslo Accords",url:"https://history.state.gov/milestones/1993-2000/oslo"}]
  },
  {
    year:1995, depth:36560, title:"Assassination of Yitzhak Rabin", location:"Tel Aviv, Israel",
    story:"On November 4, 1995, Israeli Prime Minister Yitzhak Rabin was assassinated after a peace rally by Yigal Amir, an Israeli Jewish extremist who opposed the Oslo Accords. Rabin's murder shocked Israeli society and damaged the political momentum behind the peace process.",
    context:"This marker is part of the period linking the Lebanon conflict, the First Intifada and the Oslo peace process. The timeline includes Palestinian attacks, Israeli military policy, Jewish extremist violence and diplomatic efforts in the same chronology.",
    aftermath:"The period produced both unprecedented Israeli–Palestinian recognition and continuing violence. Unresolved final-status issues, extremist attacks and political breakdown contributed to the collapse of the peace process and renewed large-scale violence in 2000.",
    stats:{Type:"Political assassination / Jewish extremism",Evidence:"The assassination, perpetrator and anti-Oslo motive are firmly documented."},
    sourceStatus:"The assassination, perpetrator and anti-Oslo motive are firmly documented.",
    sources:[{label:"U.S. Office of the Historian — Oslo Accords",url:"https://history.state.gov/milestones/1993-2000/oslo"}]
  },
  {
    year:1996, depth:36730, title:"Jerusalem bus 18 bombings", location:"Jerusalem, Israel",
    story:"Two suicide bombings on Jerusalem bus route 18 in 1996 killed dozens of civilians during a wave of Hamas attacks.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Suicide bombings",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.gov.il/BlobFolder/news/cabinet-communique-29-jan-2006/en/English_SiteTransfer_DOCUMENTS_Profile-of-the-Hamas-movement_ITIC.pdf"}]
  },
  {
    year:1996, depth:36900, title:"Hamas suicide-bombing campaign undermines Oslo process", location:"Jerusalem, Tel Aviv and other Israeli cities",
    story:"A series of Hamas suicide bombings in 1996 killed Israeli civilians and intensified fear and political opposition to the Oslo process. The attacks followed earlier Hamas bombings and came amid a wider cycle of Israeli-Palestinian violence.",
    context:"This marker is part of the period linking the Lebanon conflict, the First Intifada and the Oslo peace process. The timeline includes Palestinian attacks, Israeli military policy, Jewish extremist violence and diplomatic efforts in the same chronology.",
    aftermath:"The period produced both unprecedented Israeli–Palestinian recognition and continuing violence. Unresolved final-status issues, extremist attacks and political breakdown contributed to the collapse of the peace process and renewed large-scale violence in 2000.",
    stats:{Type:"Terrorism / suicide bombings",Evidence:"The attacks and Hamas responsibility for major bombings are extensively documented. Individual attacks are represented separately elsewhere in the timeline where appropriate."},
    sourceStatus:"The attacks and Hamas responsibility for major bombings are extensively documented. Individual attacks are represented separately elsewhere in the timeline where appropriate.",
    sources:[{label:"U.S. Office of the Historian — Oslo Accords",url:"https://history.state.gov/milestones/1993-2000/oslo"}]
  },
  {
    year:1998, depth:37070, title:"Wye River Memorandum", location:"Maryland, United States",
    story:"Israeli Prime Minister Benjamin Netanyahu and PLO Chairman Yasser Arafat negotiated the Wye River Memorandum under U.S. mediation. It called for further Israeli redeployments from parts of the West Bank and Palestinian security commitments, but implementation disputes soon stalled the process.",
    context:"This marker is part of the period linking the Lebanon conflict, the First Intifada and the Oslo peace process. The timeline includes Palestinian attacks, Israeli military policy, Jewish extremist violence and diplomatic efforts in the same chronology.",
    aftermath:"The period produced both unprecedented Israeli–Palestinian recognition and continuing violence. Unresolved final-status issues, extremist attacks and political breakdown contributed to the collapse of the peace process and renewed large-scale violence in 2000.",
    stats:{Type:"Peace diplomacy / interim agreement",Evidence:"The agreement and subsequent implementation disputes are directly documented."},
    sourceStatus:"The agreement and subsequent implementation disputes are directly documented.",
    sources:[{label:"U.S. Office of the Historian — Oslo Accords",url:"https://history.state.gov/milestones/1993-2000/oslo"}]
  },
  {
    year:2000, depth:37240, title:"Second Intifada", location:"Israel / West Bank / Gaza",
    story:"The Second Intifada brought suicide bombings and other attacks against Israelis alongside major Israeli military operations; thousands of Palestinians and Israelis were killed.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Uprising / terrorism / armed conflict",Evidence:"Very high; totals depend on definitions"},
    sourceStatus:"Very high; totals depend on definitions",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/topic/intifada"}]
  },
  {
    year:2000, depth:37410, title:"Israel withdraws from southern Lebanon", location:"Southern Lebanon",
    story:"In May 2000, Israel withdrew its forces from southern Lebanon, ending the security-zone presence maintained since the 1980s. Hezbollah portrayed the withdrawal as a victory, while disputes over the border area and subsequent attacks continued.",
    context:"This marker is part of the period linking the Lebanon conflict, the First Intifada and the Oslo peace process. The timeline includes Palestinian attacks, Israeli military policy, Jewish extremist violence and diplomatic efforts in the same chronology.",
    aftermath:"The period produced both unprecedented Israeli–Palestinian recognition and continuing violence. Unresolved final-status issues, extremist attacks and political breakdown contributed to the collapse of the peace process and renewed large-scale violence in 2000.",
    stats:{Type:"Military withdrawal / Lebanon conflict",Evidence:"The withdrawal is firmly documented; disputes over Shebaa Farms and the meaning of the withdrawal persisted."},
    sourceStatus:"The withdrawal is firmly documented; disputes over Shebaa Farms and the meaning of the withdrawal persisted.",
    sources:[{label:"U.S. Office of the Historian — Oslo era",url:"https://history.state.gov/milestones/1993-2000/oslo"}]
  },
  {
    year:2000, depth:37580, title:"Camp David summit fails to reach final Israeli–Palestinian agreement", location:"Camp David, Maryland, United States",
    story:"U.S. President Bill Clinton convened Israeli Prime Minister Ehud Barak and PLO Chairman Yasser Arafat in July 2000 for final-status negotiations. The summit ended without agreement over major issues including borders, Jerusalem and Palestinian refugees.",
    context:"This marker is part of the period linking the Lebanon conflict, the First Intifada and the Oslo peace process. The timeline includes Palestinian attacks, Israeli military policy, Jewish extremist violence and diplomatic efforts in the same chronology.",
    aftermath:"The period produced both unprecedented Israeli–Palestinian recognition and continuing violence. Unresolved final-status issues, extremist attacks and political breakdown contributed to the collapse of the peace process and renewed large-scale violence in 2000.",
    stats:{Type:"Failed peace negotiation",Evidence:"The summit and unresolved issues are firmly documented. Accounts differ substantially over why negotiations failed and how responsibility should be apportioned."},
    sourceStatus:"The summit and unresolved issues are firmly documented. Accounts differ substantially over why negotiations failed and how responsibility should be apportioned.",
    sources:[{label:"U.S. Office of the Historian — Oslo Accords",url:"https://history.state.gov/milestones/1993-2000/oslo"}]
  },
  {
    year:2001, depth:37750, title:"Dolphinarium discotheque bombing", location:"Tel Aviv, Israel",
    story:"A suicide bomber attacked young people waiting outside the Dolphinarium nightclub in June 2001; 21 Israeli civilians were killed, most of them teenagers.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Suicide bombing / terrorist attack",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.gov.il/BlobFolder/generalpage/palestinian-violence-and-terrorism-since-september-2000/en/English_SiteTransfer_DOCUMENTS_Leading-Palestinian-Terrorist-Organizations-Aug-2004.pdf"}]
  },
  {
    year:2001, depth:37920, title:"Sbarro restaurant bombing", location:"Jerusalem, Israel",
    story:"A suicide bomber attacked the crowded Sbarro restaurant in Jerusalem in August 2001, killing 15 civilians.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Suicide bombing / terrorist attack",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.gov.il/BlobFolder/generalpage/palestinian-violence-and-terrorism-since-september-2000/en/English_SiteTransfer_DOCUMENTS_Leading-Palestinian-Terrorist-Organizations-Aug-2004.pdf"}]
  },
  {
    year:2001, depth:38090, title:"Taba Summit continues final-status negotiations", location:"Taba, Egypt",
    story:"Israeli and Palestinian negotiators met at Taba in January 2001 after the failed Camp David summit and amid the Second Intifada. The sides reported narrowing some differences but did not reach a final agreement before negotiations ended.",
    context:"This marker was added during the full timeline audit to fill a significant historical gap while maintaining the site's distinction between violence, political developments, diplomacy and legal context.",
    aftermath:"Its significance is best understood together with the surrounding events in the same period rather than as an isolated episode.",
    stats:{Type:"Peace diplomacy",Evidence:"The summit and failure to reach a final settlement are well documented; assessments differ over how close the parties were to agreement."},
    sourceStatus:"The summit and failure to reach a final settlement are well documented; assessments differ over how close the parties were to agreement.",
    sources:[{label:"United Nations — Palestine timeline",url:"https://www.un.org/unispal/timeline/"}]
  },
  {
    year:2002, depth:38260, title:"Passover massacre", location:"Netanya, Israel",
    story:"A suicide bomber attacked a Passover seder at the Park Hotel in Netanya during the Second Intifada, killing civilians and injuring many others.",
    context:"This event is shown separately because it is an identifiable episode within a broader period of violence.",
    aftermath:"Event-specific consequences and additional primary and secondary sources will continue to be expanded.",
    stats:{Type:"Suicide bombing / terrorist attack",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/topic/intifada"}]
  },
  {
    year:2002, depth:38430, title:"Operation Defensive Shield", location:"West Bank",
    story:"Following a wave of Palestinian suicide bombings, including the Passover massacre, Israel launched Operation Defensive Shield in March 2002 and re-entered major Palestinian cities in the West Bank. Fighting, arrests and extensive damage occurred, with especially intense combat in Jenin and Nablus.",
    context:"This marker is part of the contemporary Israeli–Palestinian and regional conflict. The timeline distinguishes attacks on civilians, armed-group activity, Israeli military operations, Palestinian internal conflict and political or territorial changes rather than treating them as equivalent events.",
    aftermath:"The Second Intifada and its aftermath transformed Israeli and Palestinian security policy, weakened the peace process and contributed to the political and geographic division between Hamas-controlled Gaza and the Palestinian Authority in the West Bank.",
    stats:{Type:"Israeli military operation / Second Intifada",Evidence:"The operation and reoccupation of major West Bank population centers are firmly documented. Casualty narratives around particular battles, especially Jenin, were intensely disputed."},
    sourceStatus:"The operation and reoccupation of major West Bank population centers are firmly documented. Casualty narratives around particular battles, especially Jenin, were intensely disputed.",
    sources:[{label:"United Nations — Jenin report",url:"https://www.un.org/unispal/document/auto-insert-185675/"}]
  },
  {
    year:2002, depth:38600, title:"Construction of the West Bank barrier begins", location:"West Bank and East Jerusalem area",
    story:"Israel began constructing a system of fences and walls during the Second Intifada, citing the need to prevent suicide bombers and other attackers from reaching Israeli population centers. Much of the route runs inside the West Bank rather than along the 1949 armistice line, generating Palestinian displacement and access concerns and major international legal controversy.",
    context:"This marker is part of the contemporary Israeli–Palestinian and regional conflict. The timeline distinguishes attacks on civilians, armed-group activity, Israeli military operations, Palestinian internal conflict and political or territorial changes rather than treating them as equivalent events.",
    aftermath:"The Second Intifada and its aftermath transformed Israeli and Palestinian security policy, weakened the peace process and contributed to the political and geographic division between Hamas-controlled Gaza and the Palestinian Authority in the West Bank.",
    stats:{Type:"Security barrier / territorial dispute",Evidence:"Construction, route and security rationale are documented. Israel credits the barrier as one factor in reducing attacks; Palestinians and international bodies have challenged portions of its route and humanitarian effects."},
    sourceStatus:"Construction, route and security rationale are documented. Israel credits the barrier as one factor in reducing attacks; Palestinians and international bodies have challenged portions of its route and humanitarian effects.",
    sources:[{label:"International Court of Justice — Wall advisory proceedings",url:"https://www.icj-cij.org/case/131"}]
  },
  {
    year:2002, depth:38770, title:"Arab Peace Initiative", location:"Beirut, Lebanon",
    story:"At the 2002 Arab League summit in Beirut, Arab states endorsed an initiative offering normalized relations with Israel in exchange for Israeli withdrawal from territories occupied in 1967, a negotiated solution to the Palestinian refugee issue and establishment of a Palestinian state with East Jerusalem as its capital.",
    context:"This marker was added during the full timeline audit to fill a significant historical gap while maintaining the site's distinction between violence, political developments, diplomacy and legal context.",
    aftermath:"Its significance is best understood together with the surrounding events in the same period rather than as an isolated episode.",
    stats:{Type:"Regional peace initiative",Evidence:"The initiative and its core terms are directly documented and were reaffirmed by Arab states in later years."},
    sourceStatus:"The initiative and its core terms are directly documented and were reaffirmed by Arab states in later years.",
    sources:[{label:"United Nations — Palestine timeline",url:"https://www.un.org/unispal/timeline/"}]
  },
  {
    year:2003, depth:38940, title:"Maxim restaurant bombing", location:"Haifa, Israel",
    story:"A suicide bomber attacked the Maxim restaurant in Haifa in October 2003, killing 21 people.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Suicide bombing / terrorist attack",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.gov.il/BlobFolder/generalpage/saving-lives-israel-s-anti-terrorist-fence-answers-to-questions-jan-2004/en/English_SiteTransfer_DOCUMENTS_PDF_19279_2.pdf"}]
  },
  {
    year:2003, depth:39110, title:"Quartet Roadmap for Peace", location:"Israel and Palestinian territories",
    story:"The United States, European Union, United Nations and Russia presented a performance-based Roadmap intended to lead through reciprocal security and political steps toward a permanent two-state settlement. The UN Security Council endorsed the Roadmap in Resolution 1515.",
    context:"This marker was added during the full timeline audit to fill a significant historical gap while maintaining the site's distinction between violence, political developments, diplomacy and legal context.",
    aftermath:"Its significance is best understood together with the surrounding events in the same period rather than as an isolated episode.",
    stats:{Type:"Peace framework",Evidence:"The Roadmap and Security Council endorsement are directly documented; implementation stalled amid continued violence and political disputes."},
    sourceStatus:"The Roadmap and Security Council endorsement are directly documented; implementation stalled amid continued violence and political disputes.",
    sources:[{label:"United Nations — Palestine timeline",url:"https://www.un.org/unispal/timeline/"}]
  },
  {
    year:2005, depth:39280, title:"Israel disengages from the Gaza Strip", location:"Gaza Strip and northern West Bank",
    story:"In August and September 2005, Israel evacuated all Israeli settlements in Gaza and four in the northern West Bank and withdrew its permanent military presence from inside Gaza. Palestinian Authority security forces entered the former settlement areas. Israel continued to control important aspects of Gaza's external access, while Egypt controlled its side of the Rafah border under later arrangements.",
    context:"This marker is part of the contemporary Israeli–Palestinian and regional conflict. The timeline distinguishes attacks on civilians, armed-group activity, Israeli military operations, Palestinian internal conflict and political or territorial changes rather than treating them as equivalent events.",
    aftermath:"The Second Intifada and its aftermath transformed Israeli and Palestinian security policy, weakened the peace process and contributed to the political and geographic division between Hamas-controlled Gaza and the Palestinian Authority in the West Bank.",
    stats:{Type:"Unilateral withdrawal / territorial change",Evidence:"The evacuation of settlers and withdrawal of the permanent IDF presence are directly documented. The legal question of Gaza's occupation status after disengagement remained disputed."},
    sourceStatus:"The evacuation of settlers and withdrawal of the permanent IDF presence are directly documented. The legal question of Gaza's occupation status after disengagement remained disputed.",
    sources:[{label:"United Nations OCHA — Gaza disengagement",url:"https://www.un.org/unispal/document/auto-insert-203265/"}]
  },
  {
    year:2006, depth:39450, title:"Hamas wins Palestinian legislative election", location:"Palestinian territories",
    story:"Hamas won a majority of seats in the January 2006 Palestinian Legislative Council election. The result produced a major political confrontation because Hamas did not accept the Quartet's conditions to renounce violence, recognize Israel and accept previous Israeli-Palestinian agreements.",
    context:"This marker is part of the contemporary Israeli–Palestinian and regional conflict. The timeline distinguishes attacks on civilians, armed-group activity, Israeli military operations, Palestinian internal conflict and political or territorial changes rather than treating them as equivalent events.",
    aftermath:"The Second Intifada and its aftermath transformed Israeli and Palestinian security policy, weakened the peace process and contributed to the political and geographic division between Hamas-controlled Gaza and the Palestinian Authority in the West Bank.",
    stats:{Type:"Election / political rupture",Evidence:"The election result and subsequent international political crisis are firmly documented."},
    sourceStatus:"The election result and subsequent international political crisis are firmly documented.",
    sources:[{label:"United Nations — History of the Question of Palestine",url:"https://www.un.org/unispal/history/"}]
  },
  {
    year:2006, depth:39620, title:"Gilad Shalit captured in Gaza border attack", location:"Kerem Shalom / Gaza border",
    story:"On June 25, 2006, Palestinian militants tunneled across the Gaza border and attacked an Israeli military post, killing two Israeli soldiers and capturing Corporal Gilad Shalit. Israel launched major military operations in Gaza. Shalit remained captive until a 2011 prisoner exchange.",
    context:"This marker is part of the contemporary Israeli–Palestinian and regional conflict. The timeline distinguishes attacks on civilians, armed-group activity, Israeli military operations, Palestinian internal conflict and political or territorial changes rather than treating them as equivalent events.",
    aftermath:"The Second Intifada and its aftermath transformed Israeli and Palestinian security policy, weakened the peace process and contributed to the political and geographic division between Hamas-controlled Gaza and the Palestinian Authority in the West Bank.",
    stats:{Type:"Cross-border attack / hostage capture",Evidence:"The attack, deaths, capture and subsequent captivity are firmly documented."},
    sourceStatus:"The attack, deaths, capture and subsequent captivity are firmly documented.",
    sources:[{label:"Encyclopaedia Britannica — Gilad Shalit",url:"https://www.britannica.com/biography/Gilad-Shalit"}]
  },
  {
    year:2006, depth:39790, title:"Second Lebanon War", location:"Israel and Lebanon",
    story:"On July 12, 2006, Hezbollah fighters crossed the border, killed Israeli soldiers and captured two. Israel responded with a major air and ground campaign in Lebanon, while Hezbollah fired thousands of rockets into northern Israel. The war caused substantial civilian casualties and displacement in Lebanon and Israel.",
    context:"This marker is part of the contemporary Israeli–Palestinian and regional conflict. The timeline distinguishes attacks on civilians, armed-group activity, Israeli military operations, Palestinian internal conflict and political or territorial changes rather than treating them as equivalent events.",
    aftermath:"The Second Intifada and its aftermath transformed Israeli and Palestinian security policy, weakened the peace process and contributed to the political and geographic division between Hamas-controlled Gaza and the Palestinian Authority in the West Bank.",
    stats:{Type:"Israel–Hezbollah war",Evidence:"The initiating cross-border attack, rocket campaign and Israeli military response are extensively documented. Assessments of conduct, proportionality and strategic outcome remain contested."},
    sourceStatus:"The initiating cross-border attack, rocket campaign and Israeli military response are extensively documented. Assessments of conduct, proportionality and strategic outcome remain contested.",
    sources:[{label:"United Nations — Security Council Resolution 1701",url:"https://www.un.org/press/en/2006/sc8808.doc.htm"}]
  },
  {
    year:2007, depth:39960, title:"Hamas–Fatah fighting and Hamas takeover of Gaza", location:"Gaza Strip",
    story:"After months of escalating conflict between Palestinian factions, Hamas forces defeated Fatah-aligned security forces and took control of the Gaza Strip in June 2007. The Palestinian political system split, with Hamas controlling Gaza and the Palestinian Authority under Mahmoud Abbas governing parts of the West Bank.",
    context:"This marker is part of the contemporary Israeli–Palestinian and regional conflict. The timeline distinguishes attacks on civilians, armed-group activity, Israeli military operations, Palestinian internal conflict and political or territorial changes rather than treating them as equivalent events.",
    aftermath:"The Second Intifada and its aftermath transformed Israeli and Palestinian security policy, weakened the peace process and contributed to the political and geographic division between Hamas-controlled Gaza and the Palestinian Authority in the West Bank.",
    stats:{Type:"Palestinian internal armed conflict",Evidence:"The violent takeover and political division are firmly documented. Accounts differ over responsibility for the breakdown of earlier power-sharing arrangements."},
    sourceStatus:"The violent takeover and political division are firmly documented. Accounts differ over responsibility for the breakdown of earlier power-sharing arrangements.",
    sources:[{label:"United Nations — Gaza ten years later",url:"https://www.un.org/unispal/wp-content/uploads/2017/10/GAZARPT_110717.pdf"}]
  },
  {
    year:2007, depth:40130, title:"Israel tightens blockade of the Gaza Strip after Hamas takeover", location:"Gaza Strip",
    story:"Following Hamas's takeover of Gaza, Israel imposed increasingly severe restrictions on movement of people and goods, while Egypt also restricted the Rafah crossing. Israel cited security concerns and attacks from Gaza; humanitarian organizations documented major effects on Gaza's economy and civilian population.",
    context:"This marker is part of the contemporary Israeli–Palestinian and regional conflict. The timeline distinguishes attacks on civilians, armed-group activity, Israeli military operations, Palestinian internal conflict and political or territorial changes rather than treating them as equivalent events.",
    aftermath:"The Second Intifada and its aftermath transformed Israeli and Palestinian security policy, weakened the peace process and contributed to the political and geographic division between Hamas-controlled Gaza and the Palestinian Authority in the West Bank.",
    stats:{Type:"Blockade / security policy",Evidence:"The restrictions following Hamas's takeover are extensively documented. Their legality, scope, humanitarian impact and security justification remain heavily contested."},
    sourceStatus:"The restrictions following Hamas's takeover are extensively documented. Their legality, scope, humanitarian impact and security justification remain heavily contested.",
    sources:[{label:"United Nations — History of the Question of Palestine",url:"https://www.un.org/unispal/history/"}]
  },
  {
    year:2007, depth:40300, title:"Annapolis Conference attempts to restart final-status negotiations", location:"Annapolis, Maryland, United States",
    story:"Israeli Prime Minister Ehud Olmert and Palestinian Authority President Mahmoud Abbas met under U.S. sponsorship at Annapolis and committed to renewed negotiations aimed at a peace agreement and implementation of the Roadmap.",
    context:"This marker was added during the full timeline audit to fill a significant historical gap while maintaining the site's distinction between violence, political developments, diplomacy and legal context.",
    aftermath:"Its significance is best understood together with the surrounding events in the same period rather than as an isolated episode.",
    stats:{Type:"Peace diplomacy",Evidence:"The conference and joint understanding are directly documented. Negotiations continued afterward but did not produce a final agreement."},
    sourceStatus:"The conference and joint understanding are directly documented. Negotiations continued afterward but did not produce a final agreement.",
    sources:[{label:"United Nations — Palestine timeline",url:"https://www.un.org/unispal/timeline/"}]
  },
  {
    year:2008, depth:40470, title:"Mumbai Chabad House attack", location:"Mumbai, India",
    story:"During the coordinated Mumbai attacks, terrorists seized the Chabad Jewish center at Nariman House and murdered hostages there.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Terrorist attack",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Mumbai-terrorist-attacks-of-2008"}]
  },
  {
    year:2008, depth:40640, title:"Escalating rocket fire and Israeli strikes around Gaza", location:"Gaza Strip and southern Israel",
    story:"Palestinian armed groups fired rockets and mortars from Gaza toward Israeli communities, while Israel conducted air strikes, raids and other military actions in Gaza. A six-month truce reduced violence for a period in 2008, but it unraveled amid renewed attacks and military action.",
    context:"This marker is part of the contemporary Israeli–Palestinian and regional conflict. The timeline distinguishes attacks on civilians, armed-group activity, Israeli military operations, Palestinian internal conflict and political or territorial changes rather than treating them as equivalent events.",
    aftermath:"The Second Intifada and its aftermath transformed Israeli and Palestinian security policy, weakened the peace process and contributed to the political and geographic division between Hamas-controlled Gaza and the Palestinian Authority in the West Bank.",
    stats:{Type:"Rocket attacks / military strikes",Evidence:"Rocket fire, Israeli strikes and the 2008 truce are well documented. The sequence of violations and responsibility for the truce's collapse is disputed."},
    sourceStatus:"Rocket fire, Israeli strikes and the 2008 truce are well documented. The sequence of violations and responsibility for the truce's collapse is disputed.",
    sources:[{label:"United Nations — Gaza conflict background",url:"https://www.un.org/unispal/document/auto-insert-186806/"}]
  },
  {
    year:2008, depth:40810, title:"Operation Cast Lead / 2008–09 Gaza War", location:"Gaza Strip and southern Israel",
    story:"Israel began Operation Cast Lead on December 27, 2008 after renewed escalation in rocket fire and hostilities. The campaign included intensive air strikes followed by a ground offensive. Palestinian armed groups continued firing rockets into Israel. Large numbers of Palestinians, including civilians, were killed, as were Israeli soldiers and civilians.",
    context:"This marker is part of the contemporary Israeli–Palestinian and regional conflict. The timeline distinguishes attacks on civilians, armed-group activity, Israeli military operations, Palestinian internal conflict and political or territorial changes rather than treating them as equivalent events.",
    aftermath:"The Second Intifada and its aftermath transformed Israeli and Palestinian security policy, weakened the peace process and contributed to the political and geographic division between Hamas-controlled Gaza and the Palestinian Authority in the West Bank.",
    stats:{Type:"Gaza war / rockets / Israeli military operation",Evidence:"The war and major military actions are extensively documented. Casualty classifications, proportionality and alleged violations of international law were and remain disputed."},
    sourceStatus:"The war and major military actions are extensively documented. Casualty classifications, proportionality and alleged violations of international law were and remain disputed.",
    sources:[{label:"United Nations — Gaza conflict report",url:"https://digitallibrary.un.org/record/681797/files/S_2009_537-EN.pdf"}]
  },
  {
    year:2011, depth:40980, title:"Gilad Shalit prisoner exchange", location:"Israel / Gaza",
    story:"After more than five years in captivity in Gaza, Israeli soldier Gilad Shalit was released in October 2011 in exchange for more than one thousand Palestinian prisoners held by Israel. The exchange demonstrated the political importance of captives and prisoners to both Israeli and Palestinian societies.",
    context:"This marker is part of the contemporary conflict chronology. It distinguishes attacks on civilians, armed-group actions, Israeli military operations, Jewish extremist violence, mass protest and diplomatic developments rather than presenting them as morally or legally identical.",
    aftermath:"These events deepened the political division between Gaza and the West Bank, produced repeated rounds of Gaza–Israel warfare and violence in Jerusalem and the West Bank, while regional diplomacy increasingly developed on a separate track from the unresolved Israeli–Palestinian conflict.",
    stats:{Type:"Prisoner exchange / conflict diplomacy",Evidence:"The captivity, negotiated exchange and release are firmly documented."},
    sourceStatus:"The captivity, negotiated exchange and release are firmly documented.",
    sources:[{label:"Encyclopaedia Britannica — Gilad Shalit",url:"https://www.britannica.com/biography/Gilad-Shalit"}]
  },
  {
    year:2012, depth:41150, title:"Toulouse Jewish school attack", location:"Toulouse, France",
    story:"A gunman attacked the Ozar Hatorah Jewish school, murdering a teacher and three children.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Terrorist attack",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Toulouse-and-Montauban-shootings"}]
  },
  {
    year:2012, depth:41320, title:"Operation Pillar of Defense / November Gaza conflict", location:"Gaza Strip and Israel",
    story:"Eight days of intense fighting began on November 14, 2012 when Israel killed Hamas military commander Ahmed Jabari. Israel carried out extensive air strikes while Hamas and other Palestinian armed groups fired rockets toward Israeli population centers, including the Tel Aviv and Jerusalem areas. An Egyptian-mediated ceasefire ended the escalation.",
    context:"This marker is part of the contemporary conflict chronology. It distinguishes attacks on civilians, armed-group actions, Israeli military operations, Jewish extremist violence, mass protest and diplomatic developments rather than presenting them as morally or legally identical.",
    aftermath:"These events deepened the political division between Gaza and the West Bank, produced repeated rounds of Gaza–Israel warfare and violence in Jerusalem and the West Bank, while regional diplomacy increasingly developed on a separate track from the unresolved Israeli–Palestinian conflict.",
    stats:{Type:"Gaza conflict / rockets / air strikes",Evidence:"The military actions and civilian casualties on both sides are extensively documented. UN reporting criticized indiscriminate Palestinian rocket attacks and examined civilian harm from Israeli strikes."},
    sourceStatus:"The military actions and civilian casualties on both sides are extensively documented. UN reporting criticized indiscriminate Palestinian rocket attacks and examined civilian harm from Israeli strikes.",
    sources:[{label:"United Nations OCHA — November 2012 hostilities",url:"https://www.un.org/unispal/document/auto-insert-201184/"}]
  },
  {
    year:2012, depth:41490, title:"Palestine becomes a UN non-member observer State", location:"United Nations, New York",
    story:"On November 29, 2012, the UN General Assembly adopted Resolution 67/19, granting Palestine non-member observer State status at the United Nations. The move did not resolve questions of sovereignty, borders or recognition but strengthened Palestine's ability to participate in international institutions.",
    context:"This marker is part of the contemporary conflict chronology. It distinguishes attacks on civilians, armed-group actions, Israeli military operations, Jewish extremist violence, mass protest and diplomatic developments rather than presenting them as morally or legally identical.",
    aftermath:"These events deepened the political division between Gaza and the West Bank, produced repeated rounds of Gaza–Israel warfare and violence in Jerusalem and the West Bank, while regional diplomacy increasingly developed on a separate track from the unresolved Israeli–Palestinian conflict.",
    stats:{Type:"Diplomatic status change",Evidence:"The General Assembly vote and status change are directly documented."},
    sourceStatus:"The General Assembly vote and status change are directly documented.",
    sources:[{label:"United Nations — Question of Palestine timeline",url:"https://www.un.org/unispal/timeline/"}]
  },
  {
    year:2014, depth:41660, title:"Jerusalem synagogue attack", location:"Jerusalem",
    story:"Two Palestinian attackers armed with guns, knives and axes attacked worshippers at a synagogue in Har Nof in November 2014, killing worshippers and a police officer.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Synagogue terrorist attack",Evidence:"High"},
    sourceStatus:"High",
    sources:[{label:"Source / further reading",url:"https://www.gov.il/en/pages/terrorism-deaths-in-israel-1920-1999"}]
  },
  {
    year:2014, depth:41830, title:"Kidnapping and murder of three Israeli teenagers", location:"West Bank",
    story:"In June 2014, Israeli teenagers Eyal Yifrah, Gilad Shaar and Naftali Fraenkel were abducted and murdered in the West Bank. Israel launched a large search and arrest operation against Hamas networks. The killings and ensuing operations sharply increased Israeli-Palestinian tensions.",
    context:"This marker is part of the contemporary conflict chronology. It distinguishes attacks on civilians, armed-group actions, Israeli military operations, Jewish extremist violence, mass protest and diplomatic developments rather than presenting them as morally or legally identical.",
    aftermath:"These events deepened the political division between Gaza and the West Bank, produced repeated rounds of Gaza–Israel warfare and violence in Jerusalem and the West Bank, while regional diplomacy increasingly developed on a separate track from the unresolved Israeli–Palestinian conflict.",
    stats:{Type:"Kidnapping / murder / escalation",Evidence:"The abduction and murder are firmly documented. Israel attributed the attack to Hamas members; Hamas leadership initially disputed direct organizational responsibility while later praising those responsible."},
    sourceStatus:"The abduction and murder are firmly documented. Israel attributed the attack to Hamas members; Hamas leadership initially disputed direct organizational responsibility while later praising those responsible.",
    sources:[{label:"United Nations — Israeli letter on kidnapped teenagers",url:"https://www.un.org/unispal/document/auto-insert-186162/"}]
  },
  {
    year:2014, depth:42000, title:"Murder of Palestinian teenager Mohammed Abu Khdeir", location:"East Jerusalem",
    story:"In July 2014, Palestinian teenager Mohammed Abu Khdeir was abducted and murdered by Jewish Israelis in a revenge attack following the murder of three Israeli teenagers. His killing triggered widespread Palestinian protests and clashes with Israeli security forces.",
    context:"This marker is part of the contemporary conflict chronology. It distinguishes attacks on civilians, armed-group actions, Israeli military operations, Jewish extremist violence, mass protest and diplomatic developments rather than presenting them as morally or legally identical.",
    aftermath:"These events deepened the political division between Gaza and the West Bank, produced repeated rounds of Gaza–Israel warfare and violence in Jerusalem and the West Bank, while regional diplomacy increasingly developed on a separate track from the unresolved Israeli–Palestinian conflict.",
    stats:{Type:"Jewish extremist kidnapping / murder",Evidence:"The abduction, murder and revenge motive were established in Israeli criminal proceedings and are widely documented."},
    sourceStatus:"The abduction, murder and revenge motive were established in Israeli criminal proceedings and are widely documented.",
    sources:[{label:"UNICEF — East Jerusalem and Gaza, 2014",url:"https://www.un.org/unispal/document/auto-insert-194480/"}]
  },
  {
    year:2014, depth:42170, title:"Operation Protective Edge / 2014 Gaza War", location:"Gaza Strip and Israel",
    story:"After weeks of escalating violence, Israel launched Operation Protective Edge in July 2014 against Hamas and other armed groups in Gaza. Israel conducted air strikes and a ground offensive, while Palestinian armed groups fired thousands of rockets and mortars toward Israel and used cross-border tunnels. The war caused extensive destruction and very high Palestinian casualties, including many civilians, as well as Israeli military and civilian deaths.",
    context:"This marker is part of the contemporary conflict chronology. It distinguishes attacks on civilians, armed-group actions, Israeli military operations, Jewish extremist violence, mass protest and diplomatic developments rather than presenting them as morally or legally identical.",
    aftermath:"These events deepened the political division between Gaza and the West Bank, produced repeated rounds of Gaza–Israel warfare and violence in Jerusalem and the West Bank, while regional diplomacy increasingly developed on a separate track from the unresolved Israeli–Palestinian conflict.",
    stats:{Type:"Gaza war / rockets / ground operation",Evidence:"The war and major actions are extensively documented. Exact combatant-versus-civilian classifications, proportionality and allegations of violations of international humanitarian law remain contested."},
    sourceStatus:"The war and major actions are extensively documented. Exact combatant-versus-civilian classifications, proportionality and allegations of violations of international humanitarian law remain contested.",
    sources:[{label:"United Nations — Question of Palestine timeline",url:"https://www.un.org/unispal/timeline/"}]
  },
  {
    year:2015, depth:42340, title:"Hyper Cacher hostage attack", location:"Paris, France",
    story:"A gunman attacked a kosher supermarket in Paris, killing four Jewish hostages.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Antisemitic terrorist attack",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Charlie-Hebdo-shooting"}]
  },
  {
    year:2015, depth:42510, title:"Duma arson attack kills Palestinian Dawabsheh family", location:"Duma, West Bank",
    story:"In July 2015, attackers set fire to two Palestinian homes in the village of Duma and left Hebrew extremist graffiti. Eighteen-month-old Ali Dawabsheh and his parents later died from their injuries; his young brother survived. Israeli authorities prosecuted Jewish extremists in connection with the attack.",
    context:"This marker is part of the contemporary conflict chronology. It distinguishes attacks on civilians, armed-group actions, Israeli military operations, Jewish extremist violence, mass protest and diplomatic developments rather than presenting them as morally or legally identical.",
    aftermath:"These events deepened the political division between Gaza and the West Bank, produced repeated rounds of Gaza–Israel warfare and violence in Jerusalem and the West Bank, while regional diplomacy increasingly developed on a separate track from the unresolved Israeli–Palestinian conflict.",
    stats:{Type:"Jewish extremist terrorism / arson",Evidence:"The attack, deaths and extremist motive are firmly documented; Israeli courts later convicted a principal defendant."},
    sourceStatus:"The attack, deaths and extremist motive are firmly documented; Israeli courts later convicted a principal defendant.",
    sources:[{label:"U.S. State Department — Country Reports on Terrorism 2015",url:"https://2009-2017.state.gov/j/ct/rls/crt/2015/257517.htm"}]
  },
  {
    year:2015, depth:42680, title:"2015–2016 Palestinian stabbing, shooting and vehicle-ramming wave", location:"Israel, Jerusalem and West Bank",
    story:"Beginning in late 2015, numerous Palestinians carried out stabbing, shooting and vehicle-ramming attacks against Israeli civilians and security personnel. Israeli forces and civilians killed many attackers, and Palestinians were also killed during clashes and security operations. The violence was sometimes called the 'Knife Intifada,' though it lacked the centralized structure of earlier uprisings.",
    context:"This marker is part of the contemporary conflict chronology. It distinguishes attacks on civilians, armed-group actions, Israeli military operations, Jewish extremist violence, mass protest and diplomatic developments rather than presenting them as morally or legally identical.",
    aftermath:"These events deepened the political division between Gaza and the West Bank, produced repeated rounds of Gaza–Israel warfare and violence in Jerusalem and the West Bank, while regional diplomacy increasingly developed on a separate track from the unresolved Israeli–Palestinian conflict.",
    stats:{Type:"Terror attacks / individual violence / security response",Evidence:"The wave of attacks and fatalities is extensively documented. Motives varied and many perpetrators acted individually rather than under direct organizational command."},
    sourceStatus:"The wave of attacks and fatalities is extensively documented. Motives varied and many perpetrators acted individually rather than under direct organizational command.",
    sources:[{label:"U.S. State Department — Country Reports on Terrorism 2015",url:"https://2009-2017.state.gov/j/ct/rls/crt/2015/257517.htm"}]
  },
  {
    year:2016, depth:42850, title:"UN Security Council Resolution 2334 on Israeli settlements", location:"United Nations",
    story:"In December 2016, the UN Security Council adopted Resolution 2334, stating that Israeli settlements in territory occupied since 1967, including East Jerusalem, have no legal validity and constitute a major obstacle to a two-state solution. Israel rejected the resolution's position.",
    context:"This marker is part of the contemporary conflict chronology. It distinguishes attacks on civilians, armed-group actions, Israeli military operations, Jewish extremist violence, mass protest and diplomatic developments rather than presenting them as morally or legally identical.",
    aftermath:"These events deepened the political division between Gaza and the West Bank, produced repeated rounds of Gaza–Israel warfare and violence in Jerusalem and the West Bank, while regional diplomacy increasingly developed on a separate track from the unresolved Israeli–Palestinian conflict.",
    stats:{Type:"Diplomatic / settlement dispute",Evidence:"The Security Council resolution and Israel's rejection are directly documented."},
    sourceStatus:"The Security Council resolution and Israel's rejection are directly documented.",
    sources:[{label:"United Nations — Question of Palestine timeline",url:"https://www.un.org/unispal/timeline/"}]
  },
  {
    year:2017, depth:43020, title:"United States recognizes Jerusalem as Israel's capital", location:"Jerusalem / Washington, D.C.",
    story:"In December 2017, the United States recognized Jerusalem as the capital of Israel and announced plans to move its embassy there. Israel welcomed the decision, while Palestinian leaders and many governments opposed it because Jerusalem's final status remained unresolved.",
    context:"This marker was added during the full timeline audit to fill a significant historical gap while maintaining the site's distinction between violence, political developments, diplomacy and legal context.",
    aftermath:"Its significance is best understood together with the surrounding events in the same period rather than as an isolated episode.",
    stats:{Type:"Diplomatic status / Jerusalem dispute",Evidence:"The U.S. recognition is directly documented. Its legal and diplomatic implications remain disputed internationally."},
    sourceStatus:"The U.S. recognition is directly documented. Its legal and diplomatic implications remain disputed internationally.",
    sources:[{label:"United Nations — Palestine timeline",url:"https://www.un.org/unispal/timeline/"}]
  },
  {
    year:2018, depth:43190, title:"Pittsburgh synagogue shooting", location:"Pittsburgh, United States",
    story:"A gunman attacked worshippers at the Tree of Life synagogue complex, murdering eleven people.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Antisemitic terrorist attack / mass shooting",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.justice.gov/opa/pr/pennsylvania-man-sentenced-death-2018-tree-life-synagogue-shooting"}]
  },
  {
    year:2018, depth:43360, title:"Gaza border protests and clashes", location:"Gaza–Israel border",
    story:"Beginning in March 2018, Palestinians held large demonstrations near the Gaza perimeter fence known as the Great March of Return. Some protesters approached or damaged the fence, threw incendiary devices or explosives, while Israeli forces used live fire, tear gas and other measures. Large numbers of Palestinians were killed and wounded, including civilians.",
    context:"This marker is part of the contemporary conflict chronology. It distinguishes attacks on civilians, armed-group actions, Israeli military operations, Jewish extremist violence, mass protest and diplomatic developments rather than presenting them as morally or legally identical.",
    aftermath:"These events deepened the political division between Gaza and the West Bank, produced repeated rounds of Gaza–Israel warfare and violence in Jerusalem and the West Bank, while regional diplomacy increasingly developed on a separate track from the unresolved Israeli–Palestinian conflict.",
    stats:{Type:"Mass protest / border violence",Evidence:"The protests, attempted border breaches and large Palestinian casualty toll are extensively documented. The necessity and proportionality of Israeli live fire became the subject of major international legal dispute."},
    sourceStatus:"The protests, attempted border breaches and large Palestinian casualty toll are extensively documented. The necessity and proportionality of Israeli live fire became the subject of major international legal dispute.",
    sources:[{label:"United Nations — Question of Palestine timeline",url:"https://www.un.org/unispal/timeline/"}]
  },
  {
    year:2018, depth:43530, title:"United States opens embassy in Jerusalem", location:"Jerusalem",
    story:"The United States formally opened its embassy in Jerusalem in May 2018, implementing the recognition announced the previous year. The move coincided with intense Gaza border protests and was rejected by Palestinian leadership.",
    context:"This marker was added during the full timeline audit to fill a significant historical gap while maintaining the site's distinction between violence, political developments, diplomacy and legal context.",
    aftermath:"Its significance is best understood together with the surrounding events in the same period rather than as an isolated episode.",
    stats:{Type:"Diplomatic change / Jerusalem dispute",Evidence:"The embassy move and international responses are directly documented."},
    sourceStatus:"The embassy move and international responses are directly documented.",
    sources:[{label:"United Nations — Palestine timeline",url:"https://www.un.org/unispal/timeline/"}]
  },
  {
    year:2019, depth:43700, title:"Poway synagogue shooting", location:"Poway, California, United States",
    story:"An antisemitic gunman opened fire inside Chabad of Poway on the final day of Passover, killing one worshipper and injuring three others, including a child.",
    context:"This event is shown separately because it is an identifiable episode within a broader period of violence.",
    aftermath:"Event-specific consequences and additional primary and secondary sources will continue to be expanded.",
    stats:{Type:"Antisemitic mass shooting",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.justice.gov/usao-sdca/pr/john-earnest-pleads-guilty-113-count-federal-hate-crime-indictment-connection-poway"}]
  },
  {
    year:2019, depth:43870, title:"Halle synagogue attack", location:"Halle, Germany",
    story:"An armed extremist attempted to enter a synagogue on Yom Kippur; unable to enter, he murdered two people nearby.",
    context:"This entry is part of the site's chronological record of documented violence involving Jewish communities. Open the cited source for fuller historical context and competing interpretations where relevant.",
    aftermath:"Consequences are summarized conservatively; this database will be expanded with event-specific aftermath, casualty notes and additional primary/secondary sources.",
    stats:{Type:"Antisemitic terrorist attack",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.britannica.com/event/Halle-synagogue-shooting"}]
  },
  {
    year:2020, depth:44040, title:"Monsey Hanukkah stabbing", location:"Monsey, New York, United States",
    story:"During a Hanukkah gathering at a rabbi's home, an attacker stabbed multiple people; one victim later died from his injuries.",
    context:"This is an individually identifiable episode within the broader history of violence involving Jewish or Israeli targets. The surrounding conflict is represented separately where appropriate.",
    aftermath:"Additional casualty, perpetrator and aftermath fields will be expanded as the research database grows.",
    stats:{Type:"Antisemitic stabbing attack",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.justice.gov/opa/pr/monsey-man-charged-federal-hate-crimes-december-2019-stabbing"}]
  },
  {
    year:2020, depth:44210, title:"Abraham Accords normalize Israel's relations with Arab states", location:"Israel, United Arab Emirates, Bahrain and region",
    story:"In 2020, U.S.-brokered agreements established or advanced normalization between Israel and the United Arab Emirates, Bahrain, Morocco and Sudan. The agreements represented a major shift in Arab-Israeli diplomacy because normalization proceeded without a prior Israeli-Palestinian peace settlement.",
    context:"This marker is part of the contemporary conflict chronology. It distinguishes attacks on civilians, armed-group actions, Israeli military operations, Jewish extremist violence, mass protest and diplomatic developments rather than presenting them as morally or legally identical.",
    aftermath:"These events deepened the political division between Gaza and the West Bank, produced repeated rounds of Gaza–Israel warfare and violence in Jerusalem and the West Bank, while regional diplomacy increasingly developed on a separate track from the unresolved Israeli–Palestinian conflict.",
    stats:{Type:"Regional normalization / diplomacy",Evidence:"The agreements and normalization steps are directly documented; implementation and the status of individual bilateral arrangements have varied."},
    sourceStatus:"The agreements and normalization steps are directly documented; implementation and the status of individual bilateral arrangements have varied.",
    sources:[{label:"United Nations — Question of Palestine timeline",url:"https://www.un.org/unispal/timeline/"}]
  },
  {
    year:2021, depth:44380, title:"May 2021 Jerusalem crisis and Israel–Hamas war", location:"Jerusalem, Gaza Strip and Israel",
    story:"Tensions over Sheikh Jarrah, Ramadan restrictions and clashes at Jerusalem holy sites escalated sharply in May 2021. Hamas fired rockets toward Jerusalem and other Israeli cities; Israel responded with an intensive air campaign in Gaza. During eleven days of fighting, thousands of rockets were fired from Gaza and hundreds of Israeli strikes hit Gaza.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Gaza–Israel war / rockets / air strikes",Evidence:"The escalation, rocket fire, Israeli strikes and casualties are extensively documented. UN reporting recorded 253 Palestinians killed during the hostilities and 13 people killed in Israel, while casualty classifications and individual strike legality were disputed."},
    sourceStatus:"The escalation, rocket fire, Israeli strikes and casualties are extensively documented. UN reporting recorded 253 Palestinians killed during the hostilities and 13 people killed in Israel, while casualty classifications and individual strike legality were disputed.",
    sources:[{label:"United Nations — May 2021 hostilities",url:"https://www.un.org/unispal/document/action-by-un-system-and-intergovernmental-organizations-relevant-to-the-question-of-palestine-may-2021-monthly-bulletin/"}]
  },
  {
    year:2021, depth:44550, title:"Jewish–Arab communal violence in mixed Israeli cities", location:"Lod, Acre, Jaffa and other Israeli cities",
    story:"As the May 2021 Gaza conflict unfolded, serious communal violence erupted inside Israel. Jewish and Arab mobs attacked people, homes, businesses, vehicles and religious sites in several mixed cities. The violence included killings and assaults and exposed deep tensions between Jewish and Arab citizens.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Communal violence / riots",Evidence:"Violence by both Jewish and Arab groups is extensively documented. Individual incidents had different perpetrators and circumstances and should not be collapsed into one-sided attribution."},
    sourceStatus:"Violence by both Jewish and Arab groups is extensively documented. Individual incidents had different perpetrators and circumstances and should not be collapsed into one-sided attribution.",
    sources:[{label:"United Nations — May 2021 bulletin",url:"https://www.un.org/unispal/document/action-by-un-system-and-intergovernmental-organizations-relevant-to-the-question-of-palestine-may-2021-monthly-bulletin/"}]
  },
  {
    year:2022, depth:44720, title:"Colleyville synagogue hostage crisis", location:"Colleyville, Texas, United States",
    story:"An armed man took worshippers hostage at Congregation Beth Israel in January 2022. The hostages ultimately escaped or were rescued; the attacker was killed.",
    context:"This event is shown separately because it is an identifiable episode within a broader period of violence.",
    aftermath:"Event-specific consequences and additional primary and secondary sources will continue to be expanded.",
    stats:{Type:"Synagogue hostage-taking",Evidence:"Very high"},
    sourceStatus:"Very high",
    sources:[{label:"Source / further reading",url:"https://www.justice.gov/usao-ndtx/press-release/file/1465966/dl"}]
  },
  {
    year:2022, depth:44890, title:"West Bank violence reaches highest Palestinian death toll in years", location:"West Bank and Israel",
    story:"Violence intensified sharply during 2022. Palestinian attacks killed Israelis, while Israeli arrest raids and armed clashes, especially around Jenin and Nablus, killed growing numbers of Palestinians. Settler attacks against Palestinians also increased. The UN described 2022 as on course to be the deadliest year for Palestinians in the West Bank since systematic UN tracking began in 2005.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Armed attacks / raids / settler violence",Evidence:"The escalation and casualty trend are extensively documented by UN monitoring. Individual incidents involved civilians, militants, security forces and settlers in different circumstances."},
    sourceStatus:"The escalation and casualty trend are extensively documented by UN monitoring. Individual incidents involved civilians, militants, security forces and settlers in different circumstances.",
    sources:[{label:"United Nations Security Council — 2022 violence",url:"https://press.un.org/en/2022/sc15086.doc.htm"}]
  },
  {
    year:2023, depth:45060, title:"Huwara attack and settler rampage", location:"Huwara and surrounding West Bank villages",
    story:"On February 26, 2023, a Palestinian gunman killed two Israeli brothers near Huwara. Hours later, hundreds of Israeli settlers attacked Huwara and nearby Palestinian communities, burning homes, shops and vehicles. A Palestinian man was killed and many people were injured.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Terror attack / settler mob violence",Evidence:"Both the killing of the Israeli brothers and the subsequent settler rampage are extensively documented. Israeli leaders, including the president, condemned the settler violence."},
    sourceStatus:"Both the killing of the Israeli brothers and the subsequent settler rampage are extensively documented. Israeli leaders, including the president, condemned the settler violence.",
    sources:[{label:"UN Human Rights — Huwara violence",url:"https://www.un.org/unispal/document/ohchr-statement-opt-3mar2023/"}],
    localized:{he:{"title":"הפיגוע בחווארה והתפרעות המתנחלים","location":"חווארה וכפרים סמוכים בגדה המערבית","story":"ב־26 בפברואר 2023 ירה חמוש פלסטיני למוות בשני אחים ישראלים ליד חווארה. שעות לאחר מכן תקפו מאות מתנחלים ישראלים את חווארה וקהילות פלסטיניות סמוכות והציתו בתים, חנויות וכלי רכב. פלסטיני אחד נהרג ורבים נפצעו.","context":"האירוע מוצג כרצף של פיגוע פלסטיני קטלני ולאחריו אלימות המונית של מתנחלים ישראלים נגד פלסטינים.","aftermath":"האירועים החריפו את המתיחות בגדה והביאו לגינויים ישראליים ובינלאומיים של אלימות המתנחלים.","sourceStatus":"גם רצח שני האחים הישראלים וגם התפרעות המתנחלים שבאה אחריו מתועדים בהרחבה. מנהיגים ישראלים, ובהם הנשיא, גינו את אלימות המתנחלים"}}
  },
  {
    year:2023, depth:45230, title:"Large-scale Israeli operation in Jenin refugee camp", location:"Jenin, West Bank",
    story:"On July 3–4, 2023, Israeli forces launched a large air-and-ground operation in and around Jenin refugee camp targeting armed groups and weapons infrastructure. Palestinian militants exchanged fire with Israeli forces. Palestinians, including children, were killed, many people were injured and infrastructure in the camp was damaged.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Israeli military raid / armed clashes",Evidence:"The operation, air strikes, armed exchanges and casualties are extensively documented. Israeli authorities said forces targeted militant infrastructure; humanitarian organizations documented civilian harm and access problems."},
    sourceStatus:"The operation, air strikes, armed exchanges and casualties are extensively documented. Israeli authorities said forces targeted militant infrastructure; humanitarian organizations documented civilian harm and access problems.",
    sources:[{label:"United Nations OCHA — Jenin operation",url:"https://www.un.org/unispal/document/israeli-operation-jenin-ocha-3july2023/"}],
    localized:{he:{"title":"מבצע ישראלי רחב היקף במחנה הפליטים ג'נין","location":"ג'נין, הגדה המערבית","story":"ב־3–4 ביולי 2023 פתחו כוחות ישראליים במבצע אווירי וקרקעי גדול בג'נין ובסביבת מחנה הפליטים, במטרה לפגוע בארגונים חמושים ובתשתיות נשק. חמושים פלסטינים החליפו אש עם הכוחות. פלסטינים, ובהם ילדים, נהרגו, רבים נפצעו ונגרם נזק לתשתיות במחנה.","context":"האירוע היה מבצע צבאי ישראלי נגד תשתיות חמושות בתוך אזור עירוני צפוף, עם לחימה ונזק לאזרחים ולתשתיות.","aftermath":"המבצע לא סיים את פעילות הארגונים החמושים בג'נין והעימותים באזור נמשכו.","sourceStatus":"המבצע, התקיפות האוויריות, חילופי האש והנפגעים מתועדים בהרחבה. הרשויות בישראל אמרו שהכוחות פגעו בתשתיות חמושים; ארגונים הומניטריים תיעדו פגיעה באזרחים ובעיות גישה"}}
  },
  {
    year:2023, depth:45400, title:"October 7 Hamas-led attack on southern Israel", location:"Southern Israel near the Gaza Strip",
    story:"On October 7, 2023, Hamas and other Palestinian armed groups launched a coordinated assault into southern Israel under heavy rocket fire. Attackers entered communities, a music festival and military sites, deliberately killed civilians and soldiers, and abducted hostages into Gaza. About 1,200 Israelis and foreign nationals were killed and 251 people were taken hostage according to current Israeli figures.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Massacre / terrorism / hostage-taking",Evidence:"The coordinated attack, deliberate killing of civilians and hostage-taking are extensively documented. A UN Commission of Inquiry concluded that Hamas and other armed groups committed war crimes, including murder and hostage-taking, and found evidence of sexual and gender-based violence."},
    sourceStatus:"The coordinated attack, deliberate killing of civilians and hostage-taking are extensively documented. A UN Commission of Inquiry concluded that Hamas and other armed groups committed war crimes, including murder and hostage-taking, and found evidence of sexual and gender-based violence.",
    sources:[{label:"United Nations Commission of Inquiry — October 7",url:"https://www.un.org/unispal/document/coi-report-a-hrc-56-26-27may24/"}],
    localized:{he:{"title":"מתקפת 7 באוקטובר בהובלת חמאס על דרום ישראל","location":"דרום ישראל סמוך לרצועת עזה","story":"ב־7 באוקטובר 2023 פתחו חמאס וארגונים פלסטיניים חמושים נוספים במתקפה מתואמת על דרום ישראל תחת ירי רקטות כבד. תוקפים חדרו ליישובים, לפסטיבל מוזיקה ולאתרים צבאיים, הרגו במכוון אזרחים וחיילים וחטפו בני ערובה לעזה. לפי הנתונים הישראליים העדכניים נהרגו כ־1,200 ישראלים ואזרחים זרים ו־251 בני אדם נחטפו.","context":"הסמן מפריד את מתקפת 7 באוקטובר ואת הפגיעה המכוונת באזרחים מן המלחמה הישראלית בעזה שבאה בעקבותיה.","aftermath":"המתקפה הובילה למלחמת עזה רחבת ההיקף, למשבר בני ערובה ולהתרחבות העימות האזורי.","sourceStatus":"המתקפה המתואמת, הרג מכוון של אזרחים ולקיחת בני ערובה מתועדים בהרחבה. ועדת חקירה של האו״ם קבעה שחמאס וארגונים חמושים נוספים ביצעו פשעי מלחמה, ובהם רצח ולקיחת בני ערובה, ומצאה ראיות לאלימות מינית ומגדרית"}}
  },
  {
    year:2023, depth:45570, title:"Israel launches large-scale Gaza war after October 7", location:"Gaza Strip",
    story:"Israel responded to the October 7 attack with a large-scale air campaign and ground invasion of Gaza, stating that its objectives were to dismantle Hamas and return the hostages. The campaign caused enormous destruction, mass displacement and a very high Palestinian death toll, including civilians, while Israeli soldiers were also killed in combat and Palestinian armed groups continued attacks.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"War / ground invasion / humanitarian catastrophe",Evidence:"The scale of military operations, destruction and displacement is extensively documented. Palestinian casualty totals are reported by Gaza health authorities and widely used by UN agencies, while combatant classifications and allegations concerning proportionality, starvation, genocide and other violations remain subjects of legal proceedings and intense dispute."},
    sourceStatus:"The scale of military operations, destruction and displacement is extensively documented. Palestinian casualty totals are reported by Gaza health authorities and widely used by UN agencies, while combatant classifications and allegations concerning proportionality, starvation, genocide and other violations remain subjects of legal proceedings and intense dispute.",
    sources:[{label:"United Nations OCHA — one year since October 7",url:"https://www.un.org/unispal/document/ocha-statement-07oct24/"}],
    localized:{he:{"title":"ישראל פותחת במלחמה רחבת היקף בעזה לאחר 7 באוקטובר","location":"רצועת עזה","story":"ישראל הגיבה למתקפת 7 באוקטובר במערכה אווירית רחבת היקף ובפלישה קרקעית לעזה, והצהירה שמטרותיה הן פירוק חמאס והשבת החטופים. המערכה גרמה להרס עצום, לעקירה המונית ולמספר גבוה מאוד של הרוגים פלסטינים, ובהם אזרחים, בעוד חיילים ישראלים נהרגו בלחימה וארגונים פלסטיניים חמושים המשיכו לתקוף.","context":"הסמן מציג את המלחמה הישראלית כתגובה נפרדת למתקפת 7 באוקטובר ומאפשר לבחון באופן עצמאי את התנהלותה ואת השפעתה על אזרחי עזה.","aftermath":"המלחמה יצרה משבר הומניטרי עצום, עקירה רחבה, הליכים משפטיים בינלאומיים ומשא ומתן ממושך על הפסקת אש וחטופים.","sourceStatus":"היקף הפעולות הצבאיות, ההרס והעקירה מתועדים בהרחבה. מספרי ההרוגים הפלסטינים מדווחים בידי רשויות הבריאות בעזה ומשמשים בהרחבה את סוכנויות האו״ם, בעוד סיווגי לוחמים וטענות בדבר מידתיות, הרעבה, רצח עם והפרות אחרות נתונים להליכים משפטיים ולמחלוקת חריפה"}}
  },
  {
    year:2023, depth:45740, title:"Israel–Hezbollah border conflict expands after October 7", location:"Israel–Lebanon border",
    story:"Beginning shortly after October 7, Hezbollah and Israel exchanged near-daily fire across the Lebanon border. Hezbollah said it was acting in support of Gaza; Israel struck Hezbollah positions and commanders. Tens of thousands of civilians on both sides of the border were displaced as the confrontation intensified.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Cross-border war / rockets / air strikes",Evidence:"The sustained exchanges and mass displacement are extensively documented. The conflict escalated significantly during 2024 and again later in the regional war."},
    sourceStatus:"The sustained exchanges and mass displacement are extensively documented. The conflict escalated significantly during 2024 and again later in the regional war.",
    sources:[{label:"United Nations — Lebanon and Israel",url:"https://news.un.org/en/tags/lebanon"}],
    localized:{he:{"title":"העימות בגבול ישראל–חזבאללה מתרחב לאחר 7 באוקטובר","location":"גבול ישראל–לבנון","story":"זמן קצר לאחר 7 באוקטובר החלו חזבאללה וישראל להחליף אש כמעט מדי יום לאורך גבול לבנון. חזבאללה אמר שהוא פועל לתמיכה בעזה; ישראל תקפה עמדות ומפקדים של חזבאללה. עשרות אלפי אזרחים משני צדי הגבול נעקרו מבתיהם ככל שהעימות החריף.","context":"העימות הפך את מלחמת עזה למשבר אזורי רחב יותר והציב את צפון ישראל ודרום לבנון תחת איום מתמשך.","aftermath":"הלחימה החריפה משמעותית במהלך 2024 והובילה לעימות רחב בהרבה בין ישראל לחזבאללה.","sourceStatus":"חילופי האש המתמשכים והעקירה ההמונית מתועדים בהרחבה. העימות החריף משמעותית במהלך 2024 ושוב בהמשך המלחמה האזורית"}}
  },
  {
    year:2024, depth:45910, title:"Iran and Israel exchange direct attacks", location:"Israel and Iran",
    story:"In April 2024, Iran launched hundreds of drones and missiles toward Israel after an Israeli strike on an Iranian diplomatic compound in Damascus killed senior Iranian commanders. Israel and partners intercepted most incoming weapons, and Israel subsequently carried out a limited strike in Iran. The exchange marked an unprecedented move from the long-running shadow conflict into direct state-to-state attacks.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Iran–Israel direct conflict",Evidence:"The attacks and interceptions are extensively documented. Attribution for the Damascus strike was widely reported as Israeli although Israel did not publicly claim it at the time."},
    sourceStatus:"The attacks and interceptions are extensively documented. Attribution for the Damascus strike was widely reported as Israeli although Israel did not publicly claim it at the time.",
    sources:[{label:"United Nations — Security Council on Iran-Israel escalation",url:"https://press.un.org/en/2024/sc15660.doc.htm"}],
    localized:{he:{"title":"איראן וישראל מחליפות תקיפות ישירות","location":"ישראל ואיראן","story":"באפריל 2024 שיגרה איראן מאות כטב״מים וטילים לעבר ישראל לאחר תקיפה ישראלית במתחם דיפלומטי איראני בדמשק שבה נהרגו מפקדים איראנים בכירים. ישראל ובעלות בריתה יירטו את רוב האיומים, ובהמשך ביצעה ישראל תקיפה מוגבלת באיראן. חילופי התקיפות סימנו מעבר חסר תקדים ממלחמת הצללים ארוכת השנים לעימות ישיר בין המדינות.","context":"האירוע הרחיב את העימות האזורי מעבר לזירות השליחים והפך את ישראל ואיראן למשתתפות ישירות בתקיפות זו נגד זו.","aftermath":"חילופי התקיפות יצרו תקדים להסלמה ישירה נוספת בין שתי המדינות.","sourceStatus":"התקיפות והיירוטים מתועדים בהרחבה. התקיפה בדמשק יוחסה באופן נרחב לישראל, אף שישראל לא קיבלה עליה אחריות פומבית באותה עת"}}
  },
  {
    year:2024, depth:46080, title:"Israel–Hezbollah war escalates in Lebanon", location:"Lebanon and northern Israel",
    story:"The Israel–Hezbollah confrontation escalated dramatically in 2024, including Israeli strikes across Lebanon, Hezbollah rocket and missile fire into Israel, the killing of senior Hezbollah leaders and Israeli ground operations in southern Lebanon. Large civilian populations were displaced and casualties rose sharply.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Israel–Hezbollah war",Evidence:"The escalation, strikes, ground fighting and displacement are extensively documented. Assessments of individual attacks and compliance with international humanitarian law remain contested."},
    sourceStatus:"The escalation, strikes, ground fighting and displacement are extensively documented. Assessments of individual attacks and compliance with international humanitarian law remain contested.",
    sources:[{label:"United Nations — Lebanon crisis",url:"https://news.un.org/en/tags/lebanon"}],
    localized:{he:{"title":"מלחמת ישראל–חזבאללה מסלימה בלבנון","location":"לבנון וצפון ישראל","story":"העימות בין ישראל לחזבאללה החריף באופן דרמטי ב־2024 וכלל תקיפות ישראליות ברחבי לבנון, ירי רקטות וטילים של חזבאללה לעבר ישראל, הריגת בכירים בחזבאללה ופעולות קרקעיות ישראליות בדרום לבנון. אוכלוסיות אזרחיות גדולות נעקרו ומספר הנפגעים עלה בחדות.","context":"המלחמה התפתחה מן העימות הגבולי שהחל לאחר 7 באוקטובר לעימות צבאי רחב יותר.","aftermath":"ההסלמה שינתה את מאזן הכוחות בלבנון והובילה בסופו של דבר להסדרי הפסקת אש שבריריים.","sourceStatus":"ההסלמה, התקיפות, הלחימה הקרקעית והעקירה מתועדות בהרחבה. הערכות של תקיפות בודדות והעמידה במשפט ההומניטרי הבינלאומי נותרו שנויות במחלוקת"}}
  },
  {
    year:2024, depth:46250, title:"ICJ advisory opinion on Israel's occupation and settlement policies", location:"International Court of Justice, The Hague",
    story:"In July 2024, the International Court of Justice issued an advisory opinion concluding that Israel's continued presence in the Occupied Palestinian Territory is unlawful and addressing consequences arising from settlement and annexation policies. Israel rejected the opinion's conclusions and criticized the proceedings.",
    context:"This marker was added during the full timeline audit to fill a significant historical gap while maintaining the site's distinction between violence, political developments, diplomacy and legal context.",
    aftermath:"Its significance is best understood together with the surrounding events in the same period rather than as an isolated episode.",
    stats:{Type:"International legal ruling / occupation",Evidence:"The advisory opinion is an authoritative court document, but it is advisory rather than a judgment resolving a contentious case between consenting states."},
    sourceStatus:"The advisory opinion is an authoritative court document, but it is advisory rather than a judgment resolving a contentious case between consenting states.",
    sources:[{label:"International Court of Justice — Advisory Opinion",url:"https://www.icj-cij.org/case/186"}],
    localized:{he:{"title":"חוות הדעת המייעצת של בית הדין הבינלאומי לצדק על הכיבוש ומדיניות ההתנחלויות של ישראל","location":"בית הדין הבינלאומי לצדק, האג","story":"ביולי 2024 פרסם בית הדין הבינלאומי לצדק חוות דעת מייעצת שקבעה כי המשך נוכחותה של ישראל בשטח הפלסטיני הכבוש אינו חוקי והתייחסה להשלכות של מדיניות ההתנחלויות והסיפוח. ישראל דחתה את מסקנות חוות הדעת ומתחה ביקורת על ההליך.","context":"האירוע הוא התפתחות משפטית בינלאומית ולא אירוע צבאי, והוא מוצג בנפרד כדי להבחין בין פסיקה משפטית, מדיניות ואלימות.","aftermath":"חוות הדעת הפכה לנקודת ייחוס מרכזית בדיון המשפטי והדיפלומטי על הכיבוש וההתנחלויות.","sourceStatus":"חוות הדעת היא מסמך סמכותי של בית הדין, אך היא מייעצת ואינה פסק דין המכריע בסכסוך בין מדינות שהסכימו להתדיין בפניו"}}
  },
  {
    year:2025, depth:46420, title:"Gaza ceasefire and hostage-prisoner exchanges", location:"Gaza Strip and Israel",
    story:"Ceasefire arrangements during the post-October 7 war produced exchanges in which Israeli hostages held in Gaza were released in return for Palestinian prisoners and detainees. A later U.S.-brokered ceasefire agreed in October 2025 ended full-scale fighting, though Israeli attacks continued and major political, humanitarian and security issues remained unresolved.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Ceasefire / hostage and prisoner exchange",Evidence:"The ceasefire and exchanges are documented. Implementation remained incomplete and the agreement did not produce a comprehensive political settlement or fully end violence."},
    sourceStatus:"The ceasefire and exchanges are documented. Implementation remained incomplete and the agreement did not produce a comprehensive political settlement or fully end violence.",
    sources:[{label:"Reuters — Gaza ceasefire context, 2026",url:"https://www.reuters.com/world/middle-east/evacuated-an-incubator-now-back-gaza-getting-know-mama-2026-10-02/"}],
    localized:{he:{"title":"הפסקת האש בעזה וחילופי חטופים–אסירים","location":"רצועת עזה וישראל","story":"הסדרי הפסקת אש במהלך המלחמה שלאחר 7 באוקטובר הובילו לעסקאות שבהן שוחררו חטופים ישראלים שהוחזקו בעזה בתמורה לאסירים ולעצורים פלסטינים. הפסקת אש מאוחרת יותר בתיווך אמריקאי, שהוסכמה באוקטובר 2025, סיימה את הלחימה בהיקף מלא, אף שתקיפות ישראליות נמשכו וסוגיות פוליטיות, הומניטריות וביטחוניות מרכזיות נותרו בלתי פתורות.","context":"ההסדרים שילבו סוגיית חטופים ואסירים עם ניסיון לעצור את המלחמה בלי להגיע להסדר מדיני כולל.","aftermath":"הפסקת האש הפחיתה את היקף הלחימה אך לא יצרה שלום יציב ולא פתרה את שאלת שלטון חמאס, ביטחון ישראל ושיקום עזה.","sourceStatus":"הפסקת האש והחילופים מתועדים. היישום נותר חלקי וההסכם לא יצר הסדר פוליטי כולל ולא הפסיק לחלוטין את האלימות"}}
  },
  {"id":"jewish-2025-boulder-antisemitic-firebombing","year":2025,"depth":46510,"title":"June 1, 2025: Antisemitic Firebombing at Boulder Hostage Solidarity Gathering","location":"Pearl Street Mall, outside Boulder County Courthouse, Boulder, Colorado, United States","story":"On June 1, 2025, Mohamed Sabry Soliman threw two lit Molotov cocktails at a Run for Their Lives gathering supporting hostages taken during the October 7, 2023 attacks in Israel. Karen Sorin Diamond, 82, died from severe burns more than three weeks later. Seven other people sustained significant injuries according to the U.S. Attorney's Office; broader media counts of injured and targeted people differ in definition. On October 29, 2026, Soliman pleaded guilty in federal court to nine hate-crime counts and three explosives charges, admitting he selected the group because of its actual or perceived Jewish religion and Israeli national origin.","context":"Run for Their Lives held recurring walks to raise awareness of hostages taken in the October 7, 2023 attacks. According to the federal plea agreement, Soliman planned the attack and targeted the gathering on account of perceived Jewish religion and Israeli national origin. The Israel–Gaza war is historical context, not justification for violence against civilians. His admitted motivation should not be attributed to Muslim communities or Palestinian-rights supporters generally.","aftermath":"Boulder police arrested Soliman at the scene. Karen Diamond died later in June 2025, and other participants suffered burns and trauma. In May 2026, Soliman pleaded guilty to Colorado state charges including murder and received a life sentence. On October 29, 2026, he pleaded guilty in federal court to nine hate-crime counts and three explosives charges. Prosecutors requested an additional federal life sentence plus 50 years; federal sentencing is scheduled for January 7, 2027, and no federal sentence had been imposed as of October 30, 2026.","stats":{"Date":"June 1, 2025","Killed":"One: Karen Sorin Diamond (died June 2025)","Injured":"Seven others with significant injuries (U.S. Attorney's Office); broader injury/target counts differ","FederalPlea":"October 29, 2026: nine hate-crime counts, three explosives charges","StateSentence":"Life imprisonment, imposed May 2026","FederalSentence":"Pending; January 7, 2027 hearing scheduled"},"sourceStatus":"The U.S. Attorney's Office for the District of Colorado confirms the date, location, victim's death, seven others with significant injuries, and the October 29, 2026 guilty plea with admitted discriminatory motive. Reuters and Associated Press independently reported the plea and attack. Other reports count roughly a dozen injured or 29 total victims, using broader definitions including those targeted without physical injuries; these should not be conflated. A proposed federal sentence is not an imposed sentence.","sources":[{"label":"U.S. Attorney's Office, District of Colorado — October 29, 2026 guilty plea","url":"https://www.justice.gov/usao-co/pr/man-who-carried-out-antisemitic-firebomb-attack-boulder-pleads-guilty-federal-hate"},{"label":"Reuters — October 29, 2026 federal guilty plea","url":"https://www.reuters.com/legal/government/egyptian-man-who-fire-bombed-pro-israel-rally-colorado-pleads-guilty-federal-2026-10-29/"},{"label":"Associated Press — October 29, 2026","url":"https://apnews.com/article/eb743d76c83e694cedd764afc814d07f"},{"label":"Colorado Public Radio — October 29, 2026","url":"https://www.cpr.org/2026/10/29/firebomber-pleads/"}],"localized":{"he":{"title":"1 ביוני 2025: מתקפת בקבוקי תבערה אנטישמית במפגן תמיכה בחטופים בבולדר","location":"מדרחוב פרל, ליד בית המשפט של מחוז בולדר, קולורדו, ארצות הברית","story":"ב־1 ביוני 2025 השליך מוחמד סברי סולימאן שני בקבוקי תבערה בוערים לעבר משתתפי מפגש של ״Run for Their Lives״ למען החטופים שנלקחו במתקפות 7 באוקטובר 2023 בישראל. קארן סורין דיימונד, בת 82, מתה מכוויות קשות יותר משלושה שבועות לאחר מכן. לפי משרד התובע הפדרלי, שבעה אנשים נוספים נפצעו פציעות משמעותיות; דיווחים אחרים כוללים קטגוריות רחבות יותר של נפגעים ומי שהיו יעד לתקיפה. ב־29 באוקטובר 2026 הודה סולימאן בבית משפט פדרלי בתשעה סעיפי פשע שנאה ובשלושה סעיפי עבירות חומרי נפץ, והודה שבחר בקבוצה בשל דתם היהודית או מוצאם הלאומי הישראלי, בפועל או לפי תפיסתו.","context":"תנועת Run for Their Lives ערכה צעדות למען מודעות לחטופים שנלקחו ב־7 באוקטובר 2023. על פי הסדר הטיעון, סולימאן תכנן את התקיפה ובחר במפגש בשל הזהות היהודית או הישראלית שיוחסה למשתתפים. המלחמה בעזה היא רק רקע היסטורי ואינה מצדיקה אלימות כלפי אזרחים; אין להשליך את מניעיו על מוסלמים או תומכי זכויות הפלסטינים בכלל.","aftermath":"המשטרה עצרה את סולימאן במקום. דיימונד מתה ביוני 2025 ונפגעים נוספים סבלו מכוויות וטראומה. במאי 2026 הודה באשמה בעבירות מדינת קולורדו, לרבות רצח, ונידון למאסר עולם. ב־29 באוקטובר 2026 הודה באשמה בתשעה סעיפי פשע שנאה ובשלוש עבירות חומרי נפץ פדרליות. התביעה מבקשת מאסר עולם נוסף ועוד 50 שנה; גזר הדין הפדרלי נקבע ל־7 בינואר 2027 וטרם ניתן נכון ל־30 באוקטובר 2026.","sourceStatus":"משרד התובע הפדרלי בקולורדו אישר את התאריך, המיקום, מותה של דיימונד, שבעה פצועים נוספים באורח משמעותי ואת ההודאה הפדרלית והמניע. רויטרס ו־AP דיווחו בנפרד. מספרים גבוהים יותר בדיווחים אחרים כוללים הגדרות שונות של פצועים ומי שהיו יעד לתקיפה. העונש הפדרלי המבוקש טרם נגזר."},"ar":{"title":"1 يونيو 2025: هجوم حارق معادٍ للسامية على تجمع لدعم الرهائن في بولدر","location":"ممر بيرل ستريت قرب محكمة مقاطعة بولدر، كولورادو، الولايات المتحدة","story":"في 1 يونيو 2025 ألقى محمد صبري سليمان زجاجتين حارقتين مشتعِلتين على مشاركين في تجمع «Run for Their Lives» الداعم للرهائن الذين أُخذوا في هجمات 7 أكتوبر 2023 في إسرائيل. وتوفيت كارين سورين دايموند، البالغة 82 عامًا، متأثرة بحروق شديدة بعد أكثر من ثلاثة أسابيع. ووفق مكتب المدعي الفدرالي أصيب سبعة آخرون بجروح كبيرة، فيما تستخدم تقارير أخرى تعريفات أوسع للمصابين والمستهدفين. وفي 29 أكتوبر 2026 أقر سليمان بالذنب في تسع تهم جرائم كراهية وثلاث تهم متعلقة بالمتفجرات، واعترف باستهداف المجموعة بسبب ديانتها اليهودية أو أصلها القومي الإسرائيلي الحقيقي أو المتصور.","context":"نظمت حركة Run for Their Lives مسيرات للتوعية بقضية الرهائن الذين أُخذوا في هجمات 7 أكتوبر 2023. وبحسب اتفاق الإقرار بالذنب، خطط سليمان للهجوم واختار التجمع بسبب الهوية اليهودية أو الإسرائيلية التي نسبها إلى المشاركين. تشكل حرب غزة سياقًا تاريخيًا لا تبريرًا للعنف ضد المدنيين، ولا ينبغي تعميم دوافعه على المسلمين أو المدافعين عن الحقوق الفلسطينية.","aftermath":"اعتقلت الشرطة سليمان في موقع الهجوم. وتوفيت دايموند في يونيو 2025 وأصيب آخرون بحروق وصدمات نفسية. وفي مايو 2026 أقر بالذنب في قضايا ولاية كولورادو، بما فيها القتل، وحُكم عليه بالسجن المؤبد. وفي 29 أكتوبر 2026 أقر بالذنب في تسع تهم فدرالية بجرائم كراهية وثلاث تهم متعلقة بالمتفجرات. وطلب الادعاء عقوبة فدرالية إضافية بالسجن المؤبد و50 عامًا؛ وحددت جلسة النطق بالحكم في 7 يناير 2027، ولم يصدر الحكم الفدرالي حتى 30 أكتوبر 2026.","sourceStatus":"أكد مكتب المدعي الفدرالي في كولورادو تاريخ الهجوم وموقعه ووفاة دايموند وإصابة سبعة آخرين بجروح كبيرة، والإقرار الفدرالي بالدافع التمييزي. كما غطت رويترز وأسوشيتد برس القضية. وتعكس الأرقام الأعلى في بعض التقارير اختلاف تعريفات المصابين والأشخاص المستهدفين. ولم تُفرض العقوبة الفدرالية المطلوبة بعد."}}},
  {
    year:2026, depth:46590, title:"Gaza after the 2025 ceasefire: continuing strikes and humanitarian crisis", location:"Gaza Strip",
    story:"By 2026, the October 2025 ceasefire had ended full-scale warfare but had not produced a stable peace. Israeli strikes continued, Hamas had not been disarmed, and Gaza remained devastated by years of war. Severe shortages, damaged infrastructure and displacement continued to affect civilians.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Post-ceasefire conflict / humanitarian crisis",Evidence:"Current as of October 2026. Reuters reports that strikes continued despite the ceasefire and that Gaza's humanitarian and energy crises remained severe. Because conditions continue to change, this marker should be treated as an evolving record."},
    sourceStatus:"Current as of October 2026. Reuters reports that strikes continued despite the ceasefire and that Gaza's humanitarian and energy crises remained severe. Because conditions continue to change, this marker should be treated as an evolving record.",
    sources:[{label:"Reuters — Gaza conditions, September 2026",url:"https://www.reuters.com/business/energy/gazas-hospitals-homes-struggle-keep-generators-running-oil-shortages-bite-2026-09-10/"}],
    localized:{he:{"title":"עזה לאחר הפסקת האש של 2025: תקיפות נמשכות ומשבר הומניטרי","location":"רצועת עזה","story":"עד 2026 הפסקת האש מאוקטובר 2025 סיימה את המלחמה בהיקף מלא אך לא יצרה שלום יציב. תקיפות ישראליות נמשכו, חמאס לא פורק מנשקו ועזה נותרה הרוסה משנות מלחמה. מחסור חמור, תשתיות פגועות ועקירה המשיכו להשפיע על אזרחים.","context":"הסמן מתייחס למצב כאל היסטוריה מתפתחת ולא כאל סיום מוסכם של המלחמה.","aftermath":"המצב ההומניטרי והביטחוני נותר בלתי יציב ותלוי בהמשך יישום הפסקת האש ובהסדרים פוליטיים עתידיים.","sourceStatus":"נכון לאוקטובר 2026. דיווחי רויטרס מצביעים על המשך תקיפות למרות הפסקת האש ועל משברי אנרגיה והומניטריים חמורים בעזה. מאחר שהתנאים ממשיכים להשתנות, יש לראות בסמן זה רשומה מתפתחת"}}
  },
  {
    year:2026, depth:46760, title:"U.S.–Israel campaign against Iran", location:"Iran and wider Middle East",
    story:"In 2026, the regional conflict expanded into a direct U.S.–Israeli military campaign against Iran, described by U.S. officials as Operation Epic Fury. The war produced major regional repercussions and affected diplomacy, energy security and neighboring states.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Regional interstate war",Evidence:"Current as of October 2026. Reuters reporting confirms the U.S.–Israel campaign against Iran. Operational details and consequences remain developing and should be updated as stronger official and archival records become available."},
    sourceStatus:"Current as of October 2026. Reuters reporting confirms the U.S.–Israel campaign against Iran. Operational details and consequences remain developing and should be updated as stronger official and archival records become available.",
    sources:[{label:"Reuters — U.S.–Israel campaign against Iran",url:"https://www.reuters.com/world/africa/us-waives-rights-conditions-320-million-military-aid-egypt-letter-shows-2026-10-01/"}],
    localized:{he:{"title":"המערכה האמריקאית–ישראלית נגד איראן","location":"איראן והמזרח התיכון הרחב","story":"ב־2026 התרחב העימות האזורי למערכה צבאית ישירה של ארצות הברית וישראל נגד איראן, שתוארה בידי גורמים אמריקאים כמבצע Epic Fury. המלחמה יצרה השלכות אזוריות גדולות והשפיעה על דיפלומטיה, ביטחון אנרגיה ומדינות שכנות.","context":"האירוע מסמן שלב חדש שבו העימות עם איראן הפך ממלחמת צללים וחילופי תקיפות מוגבלים למערכה צבאית ישירה ורחבה יותר.","aftermath":"השלכות המערכה על איראן, ישראל, מדינות המפרץ, לבנון והסדר האזורי עדיין מתפתחות.","sourceStatus":"נכון לאוקטובר 2026. דיווחי רויטרס מאשרים את המערכה האמריקאית–ישראלית נגד איראן. פרטי המבצעים וההשלכות עדיין מתפתחים ויש לעדכנם ככל שיהיו זמינים תיעוד רשמי וארכיוני חזקים יותר"}}
  },
  {
    year:2026, depth:46930, title:"Israel–Hezbollah ceasefire after renewed Lebanon escalation", location:"Israel and Lebanon",
    story:"After renewed fighting linked to the wider regional conflict, Israel and Hezbollah agreed to a U.S.-announced ceasefire in June 2026. Israeli forces remained in southern Lebanon, and early strikes occurred around the ceasefire's start, underscoring the fragility of the arrangement.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Ceasefire / Israel–Hezbollah conflict",Evidence:"Current as of October 2026. Reuters reported confirmation of the ceasefire by a U.S. official, an Israeli official and Hezbollah sources. Its durability remains an evolving question."},
    sourceStatus:"Current as of October 2026. Reuters reported confirmation of the ceasefire by a U.S. official, an Israeli official and Hezbollah sources. Its durability remains an evolving question.",
    sources:[{label:"Reuters — Israel–Hezbollah ceasefire, June 2026",url:"https://www.investing.com/news/world-news/israeli-hezbollah-agree-to-ceasefire-starting-on-friday-us-official-4751504"}],
    localized:{he:{"title":"הפסקת אש בין ישראל לחזבאללה לאחר הסלמה מחודשת בלבנון","location":"ישראל ולבנון","story":"לאחר לחימה מחודשת הקשורה לעימות האזורי הרחב הסכימו ישראל וחזבאללה להפסקת אש שעליה הודיעה ארצות הברית ביוני 2026. כוחות ישראליים נותרו בדרום לבנון ותקיפות מוקדמות התרחשו סביב תחילת הפסקת האש, דבר שהדגיש את שבריריות ההסדר.","context":"הפסקת האש הגיעה לאחר שלב נוסף של הסלמה והייתה חלק מן הניסיון לבלום את המלחמה האזורית הרחבה.","aftermath":"עמידות ההסדר, שאלת הנוכחות הצבאית והסדרי הגבול נותרו פתוחים.","sourceStatus":"נכון לאוקטובר 2026. רויטרס דיווחה כי גורם אמריקאי, גורם ישראלי ומקורות בחזבאללה אישרו את הפסקת האש. עמידותה נותרה שאלה מתפתחת"}}
  },
  {
    "id": "jewish-2026-manchester-alleged-bomb-plot",
    "localized": {"he":{"title":"מנצ'סטר: סוכל לכאורה תכנון פיגוע נגד הקהילה היהודית","location":"מנצ'סטר, אנגליה, בריטניה","story":"ב־20 בספטמבר 2026 עצרה משטרת בריטניה שני גברים בחקירת חשד לתכנון פיגוע נגד הקהילה היהודית במנצ'סטר. ב־2 באוקטובר הוגשו נגדם כתבי אישום בגין הכנה למעשי טרור. בדיון ב־3 באוקטובר טענה התביעה כי ביצעו סיורים מקדימים ליד בית הכנסת היטון פארק והמוזיאון היהודי במנצ'סטר וכי נערכו להכנת מטען. אלה טענות התביעה, ולא קביעות אשמה.","context":"המעצרים התרחשו סמוך ליום הכיפורים וליום השנה לפיגוע הקטלני בבית הכנסת היטון פארק ב־2 באוקטובר 2025. התביעה טענה לקשר עם אדם מחוץ לבריטניה, שלפי הערכתה נמצא באיראן. מעורבות ממשלתית ומניע דתי לא הוכחו בבית המשפט.","aftermath":"השניים לא מסרו תשובה לאישומים בדיון ב־3 באוקטובר והושארו במעצר עד לדיון שנקבע ל־23 באוקטובר 2026. המשטרה הודיעה כי לפי הערכתה סוכל התכנון וכי לא זוהה איום מתמשך לציבור מהחקירה. לא התרחש פיצוץ בפרשה זו. נכון ל־9 באוקטובר 2026.","sourceStatus":"ודאות גבוהה לגבי המעצרים, האישומים והדיון בבית המשפט. פרטי התכנון והקשר הנטען לחו״ל טרם הוכחו; אזרחות איראנית אינה מוכיחה מניע דתי או אחריות של מדינה."},"ar":{"title":"مانشستر: إحباط مخطط تفجير مزعوم يستهدف الجالية اليهودية","location":"مانشستر، إنجلترا، المملكة المتحدة","story":"في 20 سبتمبر 2026 ألقت شرطة مكافحة الإرهاب البريطانية القبض على رجلين ضمن تحقيق في مخطط مزعوم لاستهداف الجالية اليهودية في مانشستر. وفي 2 أكتوبر وُجهت إليهما تهم التحضير لأعمال إرهابية. وقال الادعاء في جلسة 3 أكتوبر إنهما راقبا كنيس هيتون بارك والمتحف اليهودي في مانشستر وإن هناك استعدادات لصنع عبوة متفجرة. هذه اتهامات لم تثبت بحكم قضائي.","context":"جاء الاعتقال قرب يوم الغفران اليهودي والذكرى الأولى للهجوم المميت على كنيس هيتون بارك في 2 أكتوبر 2025. وزعم الادعاء وجود اتصال بشخص خارج بريطانيا يُعتقد أنه في إيران. لم تثبت مسؤولية دولة أو دافع ديني أمام المحكمة.","aftermath":"لم يقدم المتهمان إقرارًا بشأن التهم في جلسة 3 أكتوبر وأُبقيا رهن الاحتجاز حتى جلسة مقررة في 23 أكتوبر 2026. وقالت الشرطة إنها تعتقد أن المخطط المشتبه به أُحبط وإنه لا يوجد تهديد مستمر معروف للجمهور من هذا التحقيق. لم يقع تفجير في هذه القضية. الوضع حتى 9 أكتوبر 2026.","sourceStatus":"ثقة عالية في وقائع الاعتقال والتهم والجلسة القضائية. تفاصيل المخطط والاتصال الخارجي المزعوم لا تزال اتهامات غير مثبتة؛ الجنسية الإيرانية لا تثبت دافعًا دينيًا أو مسؤولية حكومية."}},
    "year": 2026,
    "depth": 47030,
    "title": "Manchester Jewish community: alleged bomb plot disrupted",
    "location": "Manchester, England, United Kingdom",
    "story": "On 20 September 2026, British counterterrorism police arrested two men during an investigation into an alleged plan to attack Manchester's Jewish community. On 2 October, prosecutors charged them with preparation of terrorist acts. At a 3 October hearing, prosecutors alleged reconnaissance of Heaton Park Synagogue and the Manchester Jewish Museum, and preparations involving a homemade explosive device. These are allegations, not findings of guilt.",
    "context": "The arrests occurred around Yom Kippur and close to the first anniversary of the deadly 2 October 2025 attack at Heaton Park Synagogue. British authorities also reported heightened concern about antisemitic threats. Prosecutors alleged instructions from an overseas individual believed to be in Iran; state direction and the defendants' motives have not been established in court.",
    "aftermath": "The two defendants did not enter pleas at the 3 October hearing and were remanded in custody pending a scheduled 23 October 2026 hearing. Police said they believed the suspected plot had been disrupted and identified no ongoing public threat from this investigation. No bombing occurred in this case. Status as of 9 October 2026.",
    "stats": {
      "Type": "Alleged terrorism plot / criminal proceedings",
      "Arrested": "2 (20 September 2026)",
      "Charged": "2 (2 October 2026)",
      "PotentialTargets": "Heaton Park Synagogue and Manchester Jewish Museum, according to prosecutors",
      "Deaths": "0 reported from the alleged 2026 plot",
      "Injuries": "0 reported from the alleged 2026 plot",
      "Status": "Allegations unproven; proceedings ongoing",
      "Overlap": "Jewish community targeted; no established Christian or Islamic religious connection"
    },
    "sourceStatus": "High certainty: arrests, charges and court appearance (police, CPS, Reuters/AP). Alleged plot, targets, device and overseas direction are prosecution allegations, not judicial findings. Iranian nationality does not establish religious motive or state responsibility.",
    "sources": [
      {
        "label": "Crown Prosecution Service — charges, 2 Oct 2026",
        "url": "https://www.cps.gov.uk/national-news/news/cps-prosecute-two-men-preparing-act-terrorism-manchester"
      },
      {
        "label": "Metropolitan Police — charges, 2 Oct 2026",
        "url": "https://news.met.police.uk/news/two-men-charged-with-suspected-terror-plot-targeting-jewish-community-in-manchester-513537"
      },
      {
        "label": "Reuters — court hearing, 3 Oct 2026",
        "url": "https://www.reuters.com/world/uk/two-iranians-appear-uk-court-over-alleged-plot-target-jews-2026-10-03/"
      },
      {
        "label": "Associated Press — court hearing, 3 Oct 2026",
        "url": "https://apnews.com/article/65bb5f95964b9df386790266cddfc6ce"
      }
    ]
  },
  {"id":"jewish-2026-hebron-checkpoint-shooting","year":2026,"depth":47055,"title":"October 23, 2026: Hebron checkpoint shooting and West Bank closure order","location":"Yehuda Junction near Hebron, West Bank","story":"On October 23, two Palestinian gunmen attacked an Israeli military checkpoint near Yehuda Junction. Israeli forces killed both gunmen. Initial reports listed five wounded, two critically; later the Israeli military identified two soldiers killed—Staff Sgt. Ron Yonatan Roytman, 23, and Sgt. Yuval Shai Svilem, 20—and three other soldiers wounded. The later figures supersede the initial reports. The army said the gunmen carried firearms and additional ammunition; its assessment that a larger attack was planned remains unproven.","context":"The shooting occurred amid the longstanding Israeli-Palestinian conflict over security, territory, settlements and Palestinian self-determination, four days before an Israeli parliamentary election. This context does not prove the attackers' motives or religious targeting.","aftermath":"Israeli authorities ordered Hebron cordoned off and preparations for a broader West Bank closure. Local roadblocks, searches and arrests were reported. The exact implementation and duration of territory-wide restrictions remained uncertain.","stats":{"Type":"Shooting / Israeli-Palestinian conflict","IsraeliDeaths":"2 soldiers (Israeli military, later update)","IsraeliInjuries":"3 other soldiers (Israeli military)","GunmenKilled":"2","HamasAttribution":"Conflicting reports; not confirmed","Closure":"Hebron cordon ordered; wider closure extent unclear"},"sourceStatus":"AP reported the later military confirmation of two Israeli soldiers killed and three wounded. Earlier medical reports of five wounded are superseded. Hamas responsibility and alleged plans for a larger attack are not established independently; no evidence of religious targeting.","sources":[{"label":"Associated Press — updated October 23, 2026","url":"https://apnews.com/article/f6646718072b4ff6929cff43297edd05"},{"label":"ABC News — October 23, 2026","url":"https://abcnews.com/amp/International/5-injured-thwarted-potential-major-attack-israeli-checkpoint/story?id=137501628"},{"label":"AFP via CNA — October 23, 2026","url":"https://www.channelnewsasia.com/world/netanyahu-orders-west-bank-closure-attack-wounds-israelis-election-6485546"}],"localized":{"he":{"title":"23 באוקטובר 2026: ירי ליד חברון והיערכות לסגר בגדה המערבית","location":"צומת יהודה ליד חברון, הגדה המערבית","story":"ב־23 באוקטובר תקפו שני חמושים פלסטינים מחסום צבאי ישראלי ליד חברון, וכוחות ישראליים הרגו את שניהם. דיווח ראשוני מסר על חמישה פצועים, שניים באורח אנוש. בהמשך הודיע צה״ל כי שני חיילים, רון יונתן רויטמן (23) ויובל שי סווילם (20), נהרגו ושלושה חיילים נוספים נפצעו. הנתונים המאוחרים מחליפים את הדיווח הראשוני. צה״ל העריך כי תוכננה מתקפה גדולה יותר, אך הדבר לא אומת עצמאית.","context":"האירוע התרחש על רקע הסכסוך הישראלי־פלסטיני ובסמוך לבחירות בישראל. הרקע אינו מוכיח מניע דתי.","aftermath":"הרשויות הורו לכתר את חברון ולהיערך לסגר נרחב בגדה. דווח על מחסומים, חיפושים ומעצרים; היקף הסגר הכולל ומשכו אינם ברורים.","sourceStatus":"דיווח AP המאוחר מאשר הודעת צה״ל על שני חיילים הרוגים ושלושה פצועים. אחריות חמאס, כוונה למתקפה גדולה יותר ומניע דתי לא אומתו."},"ar":{"title":"23 أكتوبر 2026: إطلاق نار قرب الخليل والاستعداد لإغلاق الضفة الغربية","location":"مفترق يهودا قرب الخليل، الضفة الغربية","story":"في 23 أكتوبر هاجم مسلحان فلسطينيان حاجزًا عسكريًا إسرائيليًا قرب الخليل وقتلتهما القوات الإسرائيلية. ذكرت التقارير الأولية إصابة خمسة، اثنين منهم بحالة حرجة. ثم أعلن الجيش مقتل جنديين هما رون يوناتان رويتمان (23 عامًا) ويوفال شاي سفيلم (20 عامًا)، وإصابة ثلاثة جنود آخرين. وتحل هذه الأرقام محل الحصيلة الأولية. وقال الجيش إن هجومًا أكبر كان مخططًا له، لكن ذلك لم يثبت مستقلًا.","context":"وقع الهجوم في سياق النزاع الإسرائيلي الفلسطيني وقبل الانتخابات الإسرائيلية بأيام. ولا يثبت ذلك دافعًا دينيًا.","aftermath":"أمرت السلطات بتطويق الخليل والاستعداد لإغلاق أوسع للضفة. وأفادت تقارير بحواجز وتفتيش واعتقالات؛ ولم يتضح نطاق الإغلاق الشامل ومدته.","sourceStatus":"نقلت أسوشيتد برس إعلان الجيش اللاحق بمقتل جنديين وإصابة ثلاثة. ولم تثبت بصورة مستقلة مسؤولية حماس أو التخطيط لهجوم أكبر أو وجود دافع ديني."}}},
  {"id":"jewish-2026-italy-ihra-legislation","year":2026,"depth":47080,"title":"November 17, 2026: Italian Parliament approves antisemitism legislation","location":"Rome, Italy","story":"On November 17, Italy's Chamber of Deputies gave final parliamentary approval to legislation adopting the International Holocaust Remembrance Alliance (IHRA) working definition of antisemitism, by 147 votes to 93 with five abstentions. The legislation provides for coordination, prevention, education and monitoring, without creating new criminal offenses or penalties.","context":"The Senate had approved the bill on March 4, 2026. The measure followed growing concern about antisemitism in Italy and debate over the scope of the IHRA definition.","aftermath":"The Union of Italian Jewish Communities welcomed approval. Opposition parties and Amnesty International raised concerns about possible restrictions on legitimate criticism of Israeli government policies and advocacy for Palestinian rights; supporters maintained that political expression remains protected. The President promulgated Law No. 215/2026 on November 23; it was published in Official Gazette No. 274 on November 24 and is scheduled to take effect December 9, 2026. Article 1 expressly preserves constitutional freedoms of political criticism, expression, assembly and association. Practical implementation and long-term consequences remain uncertain.","stats":{"Type":"Legislation / Jewish civil rights","Vote":"147 in favor, 93 against, 5 abstentions","Status":"Promulgated November 23; published November 24; effective December 9, 2026 (scheduled)","Overlap":"Jewish history; no separate Christian or Islamic milestone established"},"sourceStatus":"Parliamentary approval corroborated by parliamentary records and independent reporting. Promulgation, publication and scheduled effective date confirmed by the Official Gazette and parliamentary records. Practical implementation remains uncertain.","sources":[{"label":"Italian Chamber of Deputies — November 17 session","url":"https://webtv.camera.it/evento/32923"},{"label":"Italian Senate — legislative status","url":"https://www.senato.it/node/94168/printable/print?did=59963"},{"label":"Reuters — November 18","url":"https://www.reuters.com/world/italy-approves-antisemitism-law-amid-leftist-opposition-protests-2026-11-18/"},{"label":"Associated Press","url":"https://apnews.com/article/e1013623873e8711b9ce2b1d25cefba8"},{"label":"ANSA — November 17","url":"https://www.ansa.it/sito/notizie/topnews/2026/11/17/la-camera-approva-il-ddl-antisemitismo-147-i-si.-e-legge_6fa3d854-cd7f-4508-ab3c-c18fd579eb6c.html"},{"label":"Italian Official Gazette — Law No. 215/2026","url":"https://www.gazzettaufficiale.it/eli/id/2026/11/24/26G00235/sg"},{"label":"Italian Official Gazette — full issue No. 274","url":"https://www.gazzettaufficiale.it/eli/gu/2026/11/24/274/sg/pdf"},{"label":"Italian Senate — updated legislative record","url":"https://www.senato.it/leggi-e-documenti/disegni-di-legge/scheda-ddl?did=59963&tab=datiGenerali"},{"label":"Chamber of Deputies — updated legislative record","url":"https://www.camera.it/leg19/126?idDocumento=2830&leg=19&sede=&tab=&tipo="},{"label":"CdO Opere Educative — November 25","url":"https://www.foe.it/centro-servizi/gazzetta-ufficiale-legge-23-novembre-2026-n-215-disposizioni-per-il-contrasto-allantisemitismo-e-per-ladozione-della-definizione-operativa-di-antisemitismo"}],"localized":{"he":{"title":"17 בנובמבר 2026: הפרלמנט האיטלקי מאשר חקיקה נגד אנטישמיות","location":"רומא, איטליה","story":"ב־17 בנובמבר העניק בית הנבחרים האיטלקי אישור פרלמנטרי סופי לחקיקה המאמצת את הגדרת העבודה של IHRA לאנטישמיות, ברוב של 147 מול 93 וחמישה נמנעים. החקיקה כוללת תיאום, מניעה, חינוך ומעקב, ללא יצירת עבירות פליליות או עונשים חדשים.","context":"הסנאט אישר את ההצעה ב־4 במרץ 2026. החקיקה באה בעקבות דאגה גוברת מאנטישמיות באיטליה ודיון בהיקף ההגדרה.","aftermath":"איגוד הקהילות היהודיות באיטליה בירך על האישור. מפלגות האופוזיציה ואמנסטי הביעו חשש מפגיעה בביקורת לגיטימית על מדיניות ממשלת ישראל ובפעילות למען זכויות פלסטינים; התומכים טענו שחופש הביטוי הפוליטי נשמר. הנשיא פרסם את חוק מס׳ 215/2026 ב־23 בנובמבר; החוק פורסם ברשומות הרשמיות מס׳ 274 ב־24 בנובמבר וצפוי להיכנס לתוקף ב־9 בדצמבר 2026. סעיף 1 שומר במפורש על חופש הביקורת הפוליטית, הביטוי, ההתכנסות וההתאגדות בהתאם לחוקה. היישום וההשלכות לטווח ארוך עדיין אינם ידועים.","sourceStatus":"האישור הפרלמנטרי נתמך ברישומי הפרלמנט ובדיווחים עצמאיים. אישור החוק בידי הנשיא, פרסומו ומועד כניסתו המתוכנן לתוקף אומתו ברשומות הרשמיות וברישומי הפרלמנט. יישומו המעשי עדיין אינו ידוע."},"ar":{"title":"17 نوفمبر 2026: البرلمان الإيطالي يقر تشريعًا لمكافحة معاداة السامية","location":"روما، إيطاليا","story":"في 17 نوفمبر منح مجلس النواب الإيطالي الموافقة البرلمانية النهائية على تشريع يتبنى التعريف العملي لمعاداة السامية الصادر عن التحالف الدولي لإحياء ذكرى الهولوكوست، بأغلبية 147 صوتًا مقابل 93 وامتناع خمسة. وينص التشريع على التنسيق والوقاية والتعليم والرصد دون استحداث جرائم أو عقوبات جنائية جديدة.","context":"وافق مجلس الشيوخ على المشروع في 4 مارس 2026. وجاء التشريع في ظل تزايد القلق من معاداة السامية في إيطاليا والجدل حول نطاق التعريف.","aftermath":"رحب اتحاد الجاليات اليهودية في إيطاليا بالموافقة. وأعربت أحزاب المعارضة ومنظمة العفو الدولية عن مخاوف من تقييد النقد المشروع لسياسات الحكومة الإسرائيلية والدفاع عن حقوق الفلسطينيين، بينما أكد المؤيدون حماية التعبير السياسي. أصدر الرئيس القانون رقم 215 لسنة 2026 في 23 نوفمبر، ونُشر في الجريدة الرسمية العدد 274 في 24 نوفمبر، ومن المقرر أن يدخل حيز التنفيذ في 9 ديسمبر 2026. وتصون المادة الأولى صراحة الحريات الدستورية للنقد السياسي والتعبير والتجمع وتكوين الجمعيات. ولا يزال التنفيذ العملي والآثار طويلة الأمد غير محسومين.","sourceStatus":"تؤيد السجلات البرلمانية والتقارير المستقلة الموافقة البرلمانية. وتؤكد الجريدة الرسمية والسجلات البرلمانية إصدار القانون ونشره وتاريخ نفاذه المقرر. ولا يزال التنفيذ العملي غير محسوم."}}},
  {"id":"jewish-2026-quebec-bill-21-ruling","year":2026,"depth":47100,"title":"November 27, 2026: Canada's Supreme Court largely upholds Quebec Bill 21","location":"Ottawa, Ontario, Canada (Quebec law)","story":"On November 27, 2026, Canada's Supreme Court largely upheld Quebec's 2019 state secularism law, Bill 21 (2026 SCC 41). Six of seven judges accepted the use of constitutional override clauses. The Court found that section 8 infringes democratic rights insofar as it applies to elected members of Quebec's National Assembly whose faith requires face coverings. The law restricts religious symbols worn at work by specified public employees, including teachers and police officers, affecting Jewish kippahs, Christian crosses, Muslim hijabs and Sikh turbans.","context":"Quebec enacted Bill 21 in 2019 to promote state secularism, invoking the notwithstanding clause. Litigation challenged the restrictions on grounds including religious liberty, equality and minority-language education. The judges differed on several constitutional issues.","aftermath":"Quebec's government welcomed the ruling as supporting secularism; rights advocates criticized its impact, especially on Muslim women. Canada's justice minister said the federal government respected the Court and was reviewing the decision. The ruling concerns Quebec, not a nationwide prohibition on religious practice. Future legislative changes, employment impacts and broader constitutional consequences remain uncertain.","stats":{"Type":"Constitutional ruling / religious freedom","Decision":"2026 SCC 41","OverrideVote":"6–1 on validity of override power","Casualties":"Not applicable","Overlap":"Jewish, Christian, Islamic and Sikh religious expression"},"sourceStatus":"Official Supreme Court summary and docket, federal Justice Department statement, Reuters and Associated Press corroborate the ruling. The full reasons were not independently reviewed; majority alignments vary by issue and future consequences remain uncertain.","sources":[{"label":"Supreme Court of Canada — case summary","url":"https://www.scc-csc.ca/judgments-jugements/cb/2026/41231/"},{"label":"Supreme Court of Canada — docket","url":"https://scc-csc.gc.ca/cases-dossiers/search-recherche/41231/"},{"label":"Department of Justice Canada — November 27 statement","url":"https://www.canada.ca/en/department-justice/news/2026/11/statement-by-minister-fraser-on-the-supreme-court-of-canadas-decision-in-english-montreal-school-board-et-al-v-attorney-general-of-quebec-et-al.html"},{"label":"Reuters — November 27","url":"https://www.reuters.com/legal/government/canadas-supreme-court-rule-quebecs-law-religious-symbols-test-canadian-unity-2026-11-27/"},{"label":"Associated Press","url":"https://apnews.com/article/8fa520067e80483a7e0c5d1c01fb4189"}],"localized":{"he":{"title":"27 בנובמבר 2026: בית המשפט העליון של קנדה מאשר את רוב הוראות חוק 21 של קוויבק","location":"אוטווה, אונטריו, קנדה (חוק קוויבק)","story":"ב־27 בנובמבר 2026 אישר בית המשפט העליון של קנדה את רוב הוראות חוק החילוניות של קוויבק משנת 2019 (2026 SCC 41). שישה משבעת השופטים אישרו את השימוש בסעיפי ההתגברות. נקבע שסעיף 8 פוגע בזכויות הדמוקרטיות ככל שהוא חל על נבחרי האספה הלאומית של קוויבק שדתם מחייבת כיסוי פנים. החוק מגביל לבישת סמלים דתיים בעבודה בתפקידים ציבוריים מסוימים, ובהם מורים ושוטרים, ומשפיע על חובשי כיפה, עונדי צלב, לובשות חיג׳אב וחובשי טורבן סיקי.","context":"קוויבק חוקקה את החוק ב־2019 לקידום חילוניות המדינה והפעילה את סעיף ההתגברות. ההליכים עסקו בחופש הדת, שוויון וזכויות החינוך של מיעוט לשוני. השופטים נחלקו בכמה סוגיות חוקתיות.","aftermath":"ממשלת קוויבק בירכה על ההחלטה; ארגוני זכויות מתחו ביקורת על השפעתה, במיוחד על נשים מוסלמיות. שר המשפטים הקנדי הודיע שהממשלה מכבדת את בית המשפט ובוחנת את ההחלטה. הפסיקה נוגעת לקוויבק ואינה איסור כלל־ארצי על קיום דת. השלכותיה העתידיות על חקיקה, תעסוקה והמשפט החוקתי אינן ודאיות.","sourceStatus":"תקציר בית המשפט, תיק ההליך, הודעת משרד המשפטים ודיווחי רויטרס ו־AP מאמתים את הפסיקה. פסק הדין המלא לא נבדק באופן עצמאי; הרוב משתנה לפי הסוגיה וההשלכות העתידיות אינן ודאיות."},"ar":{"title":"27 نوفمبر 2026: المحكمة العليا الكندية تؤيد معظم أحكام قانون كيبيك رقم 21","location":"أوتاوا، أونتاريو، كندا (قانون كيبيك)","story":"في 27 نوفمبر 2026 أيدت المحكمة العليا الكندية معظم أحكام قانون علمانية الدولة في كيبيك الصادر عام 2019 (2026 SCC 41). وأقر ستة من سبعة قضاة صحة استخدام بنود الاستثناء الدستوري. ووجدت المحكمة أن المادة 8 تنتهك الحقوق الديمقراطية بقدر انطباقها على أعضاء الجمعية الوطنية المنتخبين الذين تفرض معتقداتهم تغطية الوجه. ويقيد القانون ارتداء الرموز الدينية أثناء العمل في وظائف عامة محددة، منها التدريس والشرطة، ويشمل القلنسوة اليهودية والصليب المسيحي والحجاب الإسلامي والعمامة السيخية.","context":"سنت كيبيك القانون عام 2019 لتعزيز علمانية الدولة واستندت إلى بند الاستثناء الدستوري. وتناولت الطعون حرية الدين والمساواة وحقوق التعليم للأقلية اللغوية. واختلف القضاة بشأن عدة مسائل دستورية.","aftermath":"رحبت حكومة كيبيك بالحكم، فيما انتقد مدافعون عن الحقوق آثاره، خصوصًا على النساء المسلمات. وقال وزير العدل الكندي إن الحكومة تحترم المحكمة وتدرس القرار. يتعلق الحكم بكيبيك ولا يشكل حظرًا على ممارسة الدين في عموم كندا. ولا تزال الآثار المستقبلية على التشريعات والتوظيف والقانون الدستوري غير مؤكدة.","sourceStatus":"يؤكد ملخص المحكمة وسجل القضية وبيان وزارة العدل وتقارير رويترز وأسوشيتد برس الحكم. لم تُراجع الأسباب الكاملة للحكم بصورة مستقلة؛ وتختلف الأغلبية بحسب المسألة، وتظل النتائج المستقبلية غير مؤكدة."}}},
  {"id":"jewish-2026-ofcom-lualua-licence-revocation","year":2026,"depth":47110,"title":"November 27, 2026: Ofcom revokes Lualua TV's UK broadcasting licence","location":"United Kingdom","story":"On November 27, 2026, Ofcom announced the immediate revocation of the broadcasting licence held by Shells for Media Productions Limited for Lualua TV. Its formal decision was dated November 26. Ofcom concluded that the company was unsuitable to retain the licence, citing antisemitic content, promotion of proscribed terrorist organizations and concerns about transparency during the investigation.","context":"On October 7, 2026, Ofcom identified an online livestream featuring a speech by Yemen's Houthi leader. The regulator found anti-Jewish hate speech and promotion of proscribed groups without adequate editorial scrutiny, as well as related social media material. Islamic history overlap concerns the specific political and armed movements involved, not Islam or Muslims generally.","aftermath":"The decision removes the licence for regulated UK television distribution. Lualua TV was already streaming online rather than broadcasting under that licence; online streaming is not prohibited by this decision. Ofcom considered the interference with freedom of expression proportionate to its statutory objectives. Reuters reported no immediate response from the channel. Any subsequent challenge or long-term impact remains uncertain.","stats":{"Type":"Media regulation / antisemitism","Decision":"November 26, 2026","Effective":"November 27, 2026","Casualties":"Not applicable"},"sourceStatus":"Ofcom's announcement and formal decision establish the regulatory findings and scope; Reuters and Arab News corroborate the action. Subsequent legal challenges and long-term effects are not established.","sources":[{"label":"Ofcom — official announcement","url":"https://www.ofcom.org.uk/tv-radio-and-on-demand/broadcast-standards/ofcom-revokes-lualua-tvs-licence-to-broadcast-in-the-uk"},{"label":"Ofcom — formal decision","url":"https://www.ofcom.org.uk/siteassets/resources/documents/about-ofcom/bulletins/content-sanctions-and-adjudications/revocation-decision-shells-for-media-productions-limited-26-november-2026.pdf?v=429127"},{"label":"Reuters","url":"https://www.reuters.com/business/uk-media-regulator-revokes-uk-broadcast-licence-of-news-channel-lualua-tv-2026-11-27/"},{"label":"Arab News","url":"https://www.arabnews.com/media/uk-regulator-revokes-lualua-tvs-license-over-terrorist-hate-speech-concerns-3014292"},{"label":"The Jewish Chronicle","url":"https://www.thejc.com/news/uk/television-channel-which-jc-exposed-for-praising-october-7-has-licence-revoked-by-ofcom-utccq7uz"}],"localized":{"he":{"title":"27 בנובמבר 2026: אופקום מבטל את רישיון השידור הבריטי של לולואה TV","location":"בריטניה","story":"ב־27 בנובמבר 2026 הודיע רגולטור התקשורת אופקום על ביטול מיידי של רישיון השידור של חברת Shells for Media Productions Limited עבור ערוץ לולואה. ההחלטה הרשמית נושאת את התאריך 26 בנובמבר. הרגולטור קבע שהחברה אינה כשירה להחזיק ברישיון, בשל תוכן אנטישמי, קידום ארגוני טרור שהוצאו מחוץ לחוק וחששות בנוגע לשקיפות בחקירה.","context":"ב־7 באוקטובר 2026 זיהה אופקום שידור מקוון שכלל נאום של מנהיג החות׳ים בתימן. לפי ממצאי הרגולטור, השידור כלל דברי שנאה נגד יהודים וקידום ארגונים אסורים ללא ביקורת מערכתית מספקת, לצד פרסומים דומים ברשתות החברתיות. הקשר להיסטוריה האסלאמית נוגע לתנועות הפוליטיות והחמושות המסוימות ולא לאסלאם או למוסלמים ככלל.","aftermath":"ההחלטה מבטלת את הרישיון להפצת שידורי טלוויזיה מפוקחים בבריטניה. הערוץ כבר פעל באינטרנט ולא שידר במסגרת הרישיון; ההחלטה אינה אוסרת שידור מקוון. אופקום קבע שהפגיעה בחופש הביטוי מידתית ביחס למטרות החוק. רויטרס דיווחה שלא התקבלה תגובה מיידית מהערוץ. ערעור עתידי והשלכות ארוכות טווח אינם ידועים.","sourceStatus":"הודעת אופקום והחלטתו הרשמית מאמתות את הממצאים ואת היקף ההחלטה; רויטרס וערב ניוז מאשרים את ביטול הרישיון. הליכים משפטיים עתידיים והשלכות ארוכות טווח אינם ידועים."},"ar":{"title":"27 نوفمبر 2026: أوفكوم تلغي ترخيص البث البريطاني لقناة اللؤلؤة","location":"المملكة المتحدة","story":"في 27 نوفمبر 2026 أعلنت هيئة أوفكوم الإلغاء الفوري لترخيص البث الذي تحمله شركة Shells for Media Productions Limited لقناة اللؤلؤة. ويحمل القرار الرسمي تاريخ 26 نوفمبر. وخلصت الهيئة إلى أن الشركة غير مؤهلة للاحتفاظ بالترخيص، مستندة إلى محتوى معادٍ للسامية والترويج لمنظمات إرهابية محظورة ومخاوف بشأن الشفافية أثناء التحقيق.","context":"في 7 أكتوبر 2026 رصدت أوفكوم بثًا مباشرًا عبر الإنترنت تضمن خطابًا لزعيم الحوثيين في اليمن. ووجدت الهيئة خطاب كراهية ضد اليهود وترويجًا لجماعات محظورة دون نقد تحريري كافٍ، إضافة إلى منشورات مماثلة على وسائل التواصل الاجتماعي. وتتعلق الصلة بالتاريخ الإسلامي بالحركات السياسية والمسلحة المعنية تحديدًا، لا بالإسلام أو المسلمين عمومًا.","aftermath":"يلغي القرار الترخيص لتوزيع البث التلفزيوني الخاضع للتنظيم في بريطانيا. وكانت القناة تبث بالفعل عبر الإنترنت لا بموجب الترخيص؛ ولا يحظر القرار البث عبر الإنترنت. واعتبرت أوفكوم أن تقييد حرية التعبير متناسب مع أهدافها القانونية. وأفادت رويترز بعدم تلقي رد فوري من القناة. ولا تزال الطعون القانونية المحتملة والآثار طويلة الأمد غير معروفة.","sourceStatus":"يؤكد إعلان أوفكوم وقرارها الرسمي النتائج التنظيمية ونطاق القرار، وتؤكد رويترز وعرب نيوز إلغاء الترخيص. ولم تتضح الطعون اللاحقة أو الآثار طويلة الأمد."}}},
  {
    year:2026, depth:47180, title:"2026 — YOU ARE HERE", location:"Present day",
    story:"The timeline reaches the present in October 2026. The historical record remains open: Gaza is under a fragile post-war ceasefire environment, Israeli-Palestinian violence and displacement remain unresolved, and the wider regional confrontation involving Israel, Iran and Hezbollah has produced new wars and ceasefires.",
    context:"This marker belongs to the contemporary phase of the conflict. Events after 2021 are presented with explicit perpetrator attribution, separate markers for attacks and military responses, and caution around evolving casualty figures and unresolved legal claims.",
    aftermath:"The consequences remain ongoing. This section is intentionally treated as a living historical record and should be updated as ceasefires, wars, investigations, hostage issues and regional political arrangements develop.",
    stats:{Type:"Present-day marker",Evidence:"This is a live endpoint, not a settled historical conclusion. Contemporary facts, casualty figures, legal findings and political arrangements may change as new evidence and authoritative records emerge."},
    sourceStatus:"This is a live endpoint, not a settled historical conclusion. Contemporary facts, casualty figures, legal findings and political arrangements may change as new evidence and authoritative records emerge.",
    sources:[{label:"Reuters — Middle East developments, October 2026",url:"https://www.reuters.com/world/middle-east/"}]
  }
];
// Keep the live-present marker permanently at the end of the timeline.
const presentMarkerIndex=events.findIndex(event=>/YOU ARE HERE/i.test(event.title||""));
if(presentMarkerIndex>=0&&presentMarkerIndex!==events.length-1){
  const [presentMarker]=events.splice(presentMarkerIndex,1);
  events.push(presentMarker);
}
events.forEach((event,index)=>{if(!event.id)event.id=stableEventId(event,index);});


const eras = [
  {name:"Biblical Origins & Ancient Israel",range:"Jacob/Israel tradition → 586 BCE",start:0,end:3920},
  {name:"Second Temple Period",range:"586 BCE–70 CE",start:3920,end:7660},
  {name:"Roman & Byzantine Period",range:"70–622 CE",start:7660,end:9530},
  {name:"Early Islamic Period",range:"622–1096 CE",start:9530,end:11400},
  {name:"Crusades & Medieval Period",range:"1096–1492 CE",start:11400,end:15480},
  {name:"Early Modern Jewish Diaspora",range:"1492–1881 CE",start:15480,end:17690},
  {name:"Modern Europe & Pogroms",range:"1881–1933 CE",start:17690,end:19390},
  {name:"The Holocaust",range:"1933–1945 CE",start:19390,end:25340},
  {name:"Israel & Arab–Israeli Conflict",range:"1945–2000 CE",start:25340,end:37240},
  {name:"Contemporary Era",range:"2000–2026 CE",start:37240,end:47620}
];

// Enforce readable vertical separation, including newly appended events.
const MIN_EVENT_SPACING=180;
const originalEventDepths=events.map(event=>event.depth);
for(let i=1;i<events.length;i++){
  events[i].depth=Math.max(events[i].depth,events[i-1].depth+MIN_EVENT_SPACING);
}
// Move era boundaries with the expanded timeline rather than changing historical dates.
function expandedTimelineDepth(value){
  let previousOriginal=0,previousExpanded=0;
  for(let i=0;i<events.length;i++){
    const original=originalEventDepths[i],expanded=events[i].depth;
    if(value<=original&&original>previousOriginal){
      return Math.round(previousExpanded+(value-previousOriginal)*(expanded-previousExpanded)/(original-previousOriginal));
    }
    previousOriginal=original;previousExpanded=expanded;
  }
  return value+previousExpanded-previousOriginal;
}
eras.forEach(era=>{era.start=expandedTimelineDepth(era.start);era.end=expandedTimelineDepth(era.end);});
const MAX_DEPTH=Math.max(expandedTimelineDepth(47630),events[events.length-1].depth+450);
eras[eras.length-1].end=MAX_DEPTH+1;
let depth=0, velocity=0, paused=false, rafId=0;
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const abyss=document.getElementById("abyss");
const person=document.getElementById("fallingPerson");
const personLight=document.getElementById("personLight");
const eventsLayer=document.getElementById("eventsLayer");
const yearReadout=document.getElementById("yearReadout");
const eraReadout=document.getElementById("eraReadout");
const eraRange=document.getElementById("eraRange");
const eraLayer=document.getElementById("eraLayer");
const depthReadout=document.getElementById("depthReadout");
const progressFill=document.getElementById("progressFill");
const speedLines=document.getElementById("speedLines");
const fallTrail=document.getElementById("fallTrail");
const rockLeft=document.querySelector(".rock-left");
const rockRight=document.querySelector(".rock-right");
const rockFarLeft=document.querySelector(".rock-far-left");
const rockFarRight=document.querySelector(".rock-far-right");
const rockMidLeft=document.querySelector(".rock-mid-left");
const rockMidRight=document.querySelector(".rock-mid-right");
const bottomMarker=document.getElementById("bottomMarker");
const skyOpening=document.querySelector(".sky-opening");
const lightShaft=document.querySelector(".light-shaft");
const mist1=document.querySelector(".mist-1");
const mist2=document.querySelector(".mist-2");
const panel=document.getElementById("eventPanel");
const aboutPanel=document.getElementById("aboutPanel");

function makeParticles(){
  const wrap=document.getElementById("particles");
  for(let i=0;i<46;i++){
    const s=document.createElement("span");
    s.style.left=(8+Math.random()*84)+"%";
    s.style.top=(Math.random()*100)+"%";
    s.style.opacity=(.08+Math.random()*.25).toFixed(2);
    s.style.transform="scale("+(0.6+Math.random()*1.5)+")";
    wrap.appendChild(s);
  }
}
function yearAt(d){
  const points=[{depth:0,year:-1800},...events,{depth:MAX_DEPTH,year:2026}];
  let a=points[0],b=points[1];
  for(let i=1;i<points.length;i++){
    if(d<=points[i].depth){b=points[i];a=points[i-1];break}
  }
  const span=Math.max(1,b.depth-a.depth);
  const t=Math.max(0,Math.min(1,(d-a.depth)/span));
  return Math.round(a.year+(b.year-a.year)*t);
}
function currentEraAt(d){
  return eras.find(era=>d>=era.start&&d<era.end)||eras[eras.length-1];
}
const eraEls=eras.map((era,index)=>{
  const el=document.createElement("div");
  el.className="era-transition";
  el.innerHTML='<span class="era-kicker">Entering historical era</span><strong>'+era.name+'</strong><small>'+era.range+'</small>';
  eraLayer.appendChild(el);
  return el;
});
function renderEras(){
  const center=abyss.clientHeight/2;
  const active=currentEraAt(depth);
  if(eraReadout.textContent!==active.name) eraReadout.textContent=active.name;
  if(eraRange.textContent!==active.range) eraRange.textContent=active.range;
  eras.forEach((era,index)=>{
    const boundary=index===0?0:era.start;
    const y=center+(boundary-depth);
    const el=eraEls[index];
    el.style.top=y+"px";
    const distance=Math.abs(y-center);
    el.style.opacity=(y>-100&&y<abyss.clientHeight+100)?Math.max(.12,1-distance/(abyss.clientHeight*.7)):0;
  });
}
function historyOverlap(event){
  const text=[event.title,event.location,event.story,event.context,event.aftermath].filter(Boolean).join(" ").toLowerCase();
  const christian=/christian|christianity|church|pope|crusad|byzantine|jesus|christ|patriarch|blood libel|ritual murder|inquisition/.test(text);
  const islamic=/islam|muslim|muhammad|caliph|caliphate|ottoman|dhimmi|medina|mecca|banu |khaybar|arab conquest|fatimid|mamluk/.test(text);
  return christian&&islamic?"both":christian?"christian":islamic?"islamic":"";
}
function overlapBadge(kind){
  if(kind==="christian")return '<em class="overlap-badge christian-overlap-badge">Christian history overlap</em>';
  if(kind==="islamic")return '<em class="overlap-badge islam-overlap-badge">Islamic history overlap</em>';
  if(kind==="both")return '<em class="overlap-badge christian-overlap-badge">Christian history overlap</em><em class="overlap-badge islam-overlap-badge">Islamic history overlap</em>';
  return "";
}
const markerEls=events.map((event,index)=>{
  const displayEvent=(window.FALLING_I18N&&window.FALLING_I18N.localizeEvent)?window.FALLING_I18N.localizeEvent(TIMELINE_KIND,event):event;
  const btn=document.createElement("button");
  btn.type="button";
  btn.className="event-marker";
  const overlap=historyOverlap(event);
  if(overlap==="christian") btn.classList.add("christian-overlap");
  if(overlap==="islamic") btn.classList.add("islam-overlap");
  if(overlap==="both") btn.classList.add("christian-overlap","islam-overlap");
  btn.setAttribute("aria-label",event.year+" — "+displayEvent.title+". Open event details.");
  if(index%2===0) btn.style.left="7%"; else btn.style.right="7%";
  btn.innerHTML='<span class="dot"></span><span><small>'+event.year+'</small><strong>'+displayEvent.title+'</strong>'+overlapBadge(overlap)+'</span>';
  btn.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();openEvent(event)});
  wireOverlapLinks(btn,event);
  eventsLayer.appendChild(btn);
  return btn;
});
function wireOverlapLinks(btn,event){
  const links=[["christian-overlap-badge","christianity.html"],["islam-overlap-badge","islam.html"]];
  links.forEach(([cls,page])=>btn.querySelectorAll("."+cls).forEach(badge=>{
    badge.dataset.historyLink="true";
    badge.title="Open this year in the related history timeline";
    badge.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();window.location.href=page+"?year="+encodeURIComponent(event.year)+"&from=jewish"});
  }));
}
function renderEvents(){
  const center=abyss.clientHeight/2;
  events.forEach((event,index)=>{
    const y=center+(event.depth-depth);
    const btn=markerEls[index];
    btn.style.top=(y-30)+"px";
    btn.style.display=(y<-120||y>abyss.clientHeight+120)?"none":"grid";
  });
}
function render(){
  const pct=Math.round((depth/MAX_DEPTH)*100);
  const currentYear=yearAt(depth);
  yearReadout.textContent=currentYear<0?Math.abs(currentYear)+" BCE":currentYear+" CE";
  depthReadout.textContent=pct+"%";
  progressFill.style.height=pct+"%";

  const speed=Math.min(1,Math.abs(velocity)/105);
  speedLines.style.opacity=(speed*.85).toFixed(2);
  fallTrail.style.opacity=(.12+speed*.5).toFixed(2);

  const direction=velocity>=0?1:-1;
  const rotate=Math.sin(depth/360)*8+(direction*speed*5);
  const bob=Math.sin(depth/105)*5;
  const depthT=pct/100;
  const perspectiveScale=(1.02-depthT*.28)+speed*.025;
  person.style.transform='translate(-50%,calc(-50% + '+bob+'px)) rotate('+rotate+'deg) scale('+perspectiveScale+')';
  person.style.opacity=Math.max(.72,1-depthT*.18);
  if(personLight){
    const lightStrength=Math.max(0,1-depthT);
    const lightFade=Math.pow(lightStrength,2.15);
    const lightScale=.18+lightFade*.98;
    personLight.style.opacity=(lightFade*.92).toFixed(3);
    personLight.style.transform='translate(-50%,-50%) scale('+lightScale.toFixed(3)+')';
    personLight.style.filter='blur('+(10+depthT*30).toFixed(1)+'px)';
  }

  const wallSway=Math.sin(depth/420)*5;
  rockLeft.style.transform='translate3d('+(-wallSway)+'px,'+((depth%760)*-.24)+'px,35px) scale(1.035)';
  rockRight.style.transform='translate3d('+wallSway+'px,'+((depth%820)*-.22)+'px,35px) scale(1.035)';
  rockMidLeft.style.transform='translate3d('+(-wallSway*.55)+'px,'+((depth%980)*-.13)+'px,0) scale(1.015)';
  rockMidRight.style.transform='translate3d('+(wallSway*.55)+'px,'+((depth%1040)*-.12)+'px,0) scale(1.015)';
  rockFarLeft.style.transform='translate3d(0,'+((depth%1300)*-.07)+'px,-50px)';
  rockFarRight.style.transform='translate3d(0,'+((depth%1380)*-.065)+'px,-50px)';
  mist1.style.transform='translateY('+((depth%900)*-.23)+'px)';
  mist2.style.transform='translateY('+((depth%1100)*-.18)+'px)';

  const openingScale=Math.max(.16,1-depthT*.82);
  const openingOpacity=Math.max(.08,.9-depthT*.82);
  skyOpening.style.transform='translateX(-50%) scale('+openingScale+')';
  skyOpening.style.opacity=openingOpacity;
  skyOpening.style.filter='blur('+(5+depthT*8)+'px)';
  lightShaft.style.transform='translateX(-50%) scaleX('+(1-depthT*.45)+') scaleY('+(1-depthT*.6)+')';
  lightShaft.style.opacity=Math.max(.03,.58-depthT*.52);
  abyss.style.background=
    'radial-gradient(ellipse at 50% 0%,rgba(150,190,210,'+(0.17*(1-depthT))+'),transparent '+(25-depthT*13)+'%),'+
    'linear-gradient(180deg,#'+(depthT<.45?'17191d':'0c0d10')+' 0%,#08090b 30%,#030405 64%,#000 100%)';

  bottomMarker.classList.toggle("visible",pct>=94);
  document.querySelectorAll(".particles span").forEach((p,i)=>{
    const drift=((depth*(.04+(i%5)*.009))%(abyss.clientHeight+80));
    p.style.transform='translateY('+(-drift)+'px) translateX('+(Math.sin((depth+i*31)/130)*8)+'px)';
  });
  renderEras();
  renderEvents();
}
function tick(){
  if(!paused&&!reduced){
    depth=Math.max(0,Math.min(MAX_DEPTH,depth+velocity));
    velocity*=.84;
    if(Math.abs(velocity)<.05)velocity=0;
  }
  render();
  rafId=requestAnimationFrame(tick);
}
function descend(delta){
  if(paused)return;
  const scaled=Math.max(-260,Math.min(260,delta));
  depth=Math.max(0,Math.min(MAX_DEPTH,depth+scaled*.72));
  velocity=Math.max(-115,Math.min(115,velocity+scaled*.037));
}
function compareWords(text){
  return new Set((text||"").toLowerCase().replace(/[^a-z0-9\s]/g," ").split(/\s+/).filter(w=>w.length>3&&!["history","event","during","after","before","against","under","from","into","this","that","with","were","their","which","where"].includes(w)));
}
function compareScore(source,candidate){
  let score=0;
  const gap=Math.abs((source.year||0)-(candidate.year||0));
  if(gap===0)score+=90;else if(gap<=2)score+=55;else if(gap<=10)score+=25;else if(gap<=25)score+=8;else score-=Math.min(40,gap/10);
  const a=compareWords([source.title,source.location,source.context].join(" "));
  const b=compareWords([candidate.title,candidate.location,candidate.context].join(" "));
  a.forEach(w=>{if(b.has(w))score+=7;});
  const st=(source.title||"").toLowerCase(),ct=(candidate.title||"").toLowerCase();
  if(st&&ct&&(st.includes(ct)||ct.includes(st)))score+=60;
  return score;
}
function bestComparedEvent(source,kind){
  const pool=(window.HISTORY_COMPARE_DATA&&window.HISTORY_COMPARE_DATA[kind])||[];
  if(!pool.length)return null;
  let best=pool[0],bestScore=-Infinity;
  pool.forEach(candidate=>{const s=compareScore(source,candidate);if(s>bestScore){best=candidate;bestScore=s;}});
  return bestScore>=20?best:null;
}
function renderCompareCard(kind,label,event,page,fromKind){
  const card=document.createElement("article");card.className="compare-history-card "+kind+"-compare";
  if(!event){
    card.innerHTML="<small>"+label+"</small><h3>No confident matching event</h3><p>The timelines do not yet contain a sufficiently close corresponding entry for this comparison.</p>";
    return card;
  }
  card.innerHTML="<small>"+label+"</small><h3></h3><p class=\"compare-location\"></p><h4>What happened</h4><p class=\"compare-story\"></p><h4>Historical context</h4><p class=\"compare-context\"></p><h4>Aftermath</h4><p class=\"compare-aftermath\"></p><div class=\"compare-source-status\"><strong>Sources & certainty</strong><p></p></div>";
  card.querySelector("h3").textContent=event.year+" — "+event.title;
  card.querySelector(".compare-location").textContent=event.location||"";
  card.querySelector(".compare-story").textContent=event.story||"";
  card.querySelector(".compare-context").textContent=event.context||"";
  card.querySelector(".compare-aftermath").textContent=event.aftermath||"";
  card.querySelector(".compare-source-status p").textContent=event.sourceStatus||"Source review still in progress.";
  const a=document.createElement("a");a.className="btn compare-open";a.href=page+"?year="+encodeURIComponent(event.year)+"&from="+fromKind+"&match="+eventKey(event);a.textContent="Open in "+label+" →";card.appendChild(a);
  return card;
}
function historyConnectionType(a,b){
  const text=[a.title,a.story,a.context,a.aftermath,b.title,b.story,b.context,b.aftermath].filter(Boolean).join(" ").toLowerCase();
  const sameYear=Math.abs((a.year||0)-(b.year||0))<=2;
  const words=s=>new Set((s||"").toLowerCase().replace(/[^a-z0-9\s]/g," ").split(/\s+/).filter(w=>w.length>4));
  const aw=words(a.title),bw=words(b.title);let shared=0;aw.forEach(w=>{if(bw.has(w))shared++;});
  if(sameYear&&shared>=1)return["Shared Event","These entries describe the same or closely connected historical moment from different historical traditions."];
  if(/war|battle|conquest|crusad|massacre|persecution|revolt|expulsion|siege|conflict/.test(text))return["Conflict","The histories intersect through conflict, political violence, persecution, conquest, or competing control of people and territory."];
  if(/empire|emperor|caliph|sultan|kingdom|roman|byzantine|ottoman|rule|dynasty|province/.test(text))return["Empire & Rule","The connection is political: both histories were shaped by the same empire, ruler, government, or change in territorial control."];
  if(/diaspora|migration|migrat|exile|expel|refugee|settle|dispers|immigra/.test(text))return["Migration & Diaspora","The connection involves the movement or displacement of communities, linking religious history across different regions."];
  if(/church|rabbi|synagogue|mosque|theology|doctrine|scripture|council|reform|religious|faith|conversion|prophet/.test(text))return["Religious Development","The events connect through the development of religious belief, institutions, scripture, leadership, or practice."];
  if(/trade|culture|translation|learning|philosoph|science|language|exchange|scholar/.test(text))return["Cultural Exchange","The histories intersect through ideas, scholarship, language, commerce, or cultural contact between communities."];
  return["Different Perspectives","These events are historically close enough to compare, showing how different communities experienced or interpreted the same broader period."];
}
function renderHistoryConnection(items){
 const box=document.getElementById("compareHistoryConnection");if(!box)return;box.innerHTML="";
 if(items.length<2){box.classList.add("hidden");return;}box.classList.remove("hidden");
 const base=items[0],parts=[];
 const clean=s=>(s||"").replace(/\s+/g," ").trim();
 const esc=s=>clean(s).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 const yearLabel=y=>Number(y)<0?Math.abs(Number(y))+" BCE":Number(y)===0?"1 BCE / 1 CE":Number(y)+" CE";
 const keywords=s=>new Set(clean(s).toLowerCase().replace(/[^a-z0-9\s]/g," ").split(/\s+/).filter(w=>w.length>4&&!["history","event","people","during","after","before","their","these","which","through","between","under","against","became"].includes(w)));
 items.slice(1).forEach(other=>{
   const a=base.event,b=other.event,[type,desc]=historyConnectionType(a,b),diff=Math.abs(Number(a.year)-Number(b.year));
   const at=keywords([a.title,a.location,a.context].join(" ")),bt=keywords([b.title,b.location,b.context].join(" ")),shared=[];at.forEach(w=>{if(bt.has(w)&&shared.length<4)shared.push(w);});
   const samePlace=clean(a.location).toLowerCase()===clean(b.location).toLowerCase()&&clean(a.location);
   let timing=diff<=2?"They occur at essentially the same historical moment":diff<=25?"They occur within "+diff+" years of one another":(Number(a.year)<Number(b.year)?base.label+" event comes about "+diff+" years earlier":other.label+" event comes about "+diff+" years earlier");
   let specific=timing+". ";
   if(samePlace)specific+="Both are centered on "+a.location+", so the overlap is geographic as well as historical. ";
   else if(shared.length)specific+="Their descriptions share historical context around "+shared.map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(", ")+". ";
   specific+=desc+" ";
   specific+="In "+base.label+", this appears as “"+a.title+"” ("+yearLabel(a.year)+"); in "+other.label+", the related entry is “"+b.title+"” ("+yearLabel(b.year)+").";
   parts.push('<div class="history-connection-item '+other.kind+'-connection"><span class="history-connection-type">'+esc(type)+'</span><strong>'+esc(base.label)+' ↔ '+esc(other.label)+'</strong><p>'+esc(specific)+'</p></div>');
 });
 box.innerHTML='<div class="history-connection-heading"><small>Historical connection</small><strong>Why these histories are connected</strong><p>Compare the same period through the events, places and communities recorded in each timeline.</p></div>'+parts.join("");
}
function showComparisonMap(items){
  const dots=document.getElementById("compareAtlasDots"),land=document.getElementById("compareAtlasLand"),legend=document.getElementById("compareAtlasLegend"),insight=document.getElementById("compareAtlasInsight");
  if(!dots||!land||!legend||!insight||!window.findHistoryMapPlace)return;
  dots.replaceChildren();legend.replaceChildren();insight.innerHTML="";
  const mainLand=document.getElementById("mapLand");
  if(mainLand&&mainLand.childNodes.length)land.innerHTML=mainLand.innerHTML;
  else fetch("data/ne_110m_land.geojson").then(r=>r.json()).then(data=>{
    const ns="http://www.w3.org/2000/svg";
    const point=(lat,lon)=>({x:lon+180,y:90-lat});
    const ringPath=r=>r.map((v,i)=>{const q=point(v[1],v[0]);return(i?"L":"M")+q.x.toFixed(2)+" "+q.y.toFixed(2)}).join(" ")+" Z";
    const geometryPath=g=>g.type==="Polygon"?g.coordinates.map(ringPath).join(" "):g.type==="MultiPolygon"?g.coordinates.flatMap(p=>p.map(ringPath)).join(" "):"";
    data.features.forEach(feature=>{const d=geometryPath(feature.geometry);if(!d)return;const path=document.createElementNS(ns,"path");path.setAttribute("d",d);path.setAttribute("fill-rule","evenodd");land.appendChild(path);});
  }).catch(()=>{});
  const ns="http://www.w3.org/2000/svg",plotted=[];
  items.forEach(item=>{const place=window.findHistoryMapPlace(item.event);if(place)plotted.push({...item,place});});
  const geoDistanceKm=(a,b)=>{const R=6371,rad=n=>n*Math.PI/180,dLat=rad(b.lat-a.lat),dLon=rad(b.lon-a.lon),la1=rad(a.lat),la2=rad(b.lat);const h=Math.sin(dLat/2)**2+Math.cos(la1)*Math.cos(la2)*Math.sin(dLon/2)**2;return Math.round(2*R*Math.asin(Math.sqrt(h)));};
  const geoDirection=(a,b)=>{const dy=b.lat-a.lat,dx=b.lon-a.lon;if(Math.abs(dx)<2&&Math.abs(dy)<2)return"same area";const ns=dy>2?"north":dy<-2?"south":"",ew=dx>2?"east":dx<-2?"west":"";return ns&&ew?ns+"-"+ew:ns||ew;};
  if(plotted.length>1){
    const relations=[];
    for(let i=1;i<plotted.length;i++){
      const a=plotted[0],b=plotted[i],km=geoDistanceKm(a.place,b.place),direction=geoDirection(a.place,b.place);
      if(km<80)relations.push("<strong>Shared geography:</strong> "+a.label+" and "+b.label+" events occur in the same historical area around "+a.event.location+".");
      else relations.push("<strong>"+a.label+" ↔ "+b.label+":</strong> approximately "+km.toLocaleString()+" km apart; the "+b.label+" event is "+direction+" of the "+a.label+" event.");
    }
    insight.innerHTML=relations.join("<br>");
  }else if(plotted.length===1){insight.innerHTML="<strong>Geographic context:</strong> only one of the compared events has a precise mapped location, so no distance relationship can be calculated.";}
  else{insight.innerHTML="<strong>Geographic context:</strong> these events do not yet have precise enough location data for a meaningful map comparison.";}
  if(plotted.length>1){
    const lines=document.createElementNS(ns,"g");lines.setAttribute("class","compare-map-connections");
    for(let i=1;i<plotted.length;i++){const a=plotted[0].place,b=plotted[i].place,line=document.createElementNS(ns,"line");line.setAttribute("x1",a.lon+180);line.setAttribute("y1",90-a.lat);line.setAttribute("x2",b.lon+180);line.setAttribute("y2",90-b.lat);line.setAttribute("class","compare-map-connection");lines.appendChild(line);}dots.appendChild(lines);
  }
  plotted.forEach(({kind,label,event,place})=>{
    const x=place.lon+180,y=90-place.lat,g=document.createElementNS(ns,"g"),halo=document.createElementNS(ns,"circle"),core=document.createElementNS(ns,"circle"),title=document.createElementNS(ns,"title");
    g.setAttribute("class","compare-map-marker "+kind+"-map-marker");halo.setAttribute("cx",x);halo.setAttribute("cy",y);halo.setAttribute("r","7");halo.setAttribute("class","compare-map-halo");core.setAttribute("cx",x);core.setAttribute("cy",y);core.setAttribute("r","2.8");core.setAttribute("class","compare-map-core");title.textContent=label+" — "+event.title+" • "+event.location;g.append(title,halo,core);dots.appendChild(g);
    const tag=document.createElement("span");tag.className="compare-map-legend "+kind+"-map-legend";tag.textContent=label+": "+event.location;legend.appendChild(tag);
  });
  if(!plotted.length){const tag=document.createElement("span");tag.textContent="No precise map location is available for these events.";legend.appendChild(tag);}
}
function restoreTimelineMap(){}
function comparisonTargets(event){const targets=[];const overlap=historyOverlap(event);if(overlap==="christian"||overlap==="both")targets.push(["christian","Christian history","christianity.html"]);if(overlap==="islamic"||overlap==="both")targets.push(["islamic","Islamic history","islam.html"]);return targets;}
function eventKey(event){return encodeURIComponent(event.title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""));}
function openComparison(event){
  const compare=document.getElementById("comparePanel"),grid=document.getElementById("compareGrid");
  document.getElementById("compareSubtitle").textContent=event.year+" • "+event.location;
  grid.innerHTML="";
  const current=renderCompareCard("jewish","Jewish history",event,location.pathname.split("/").pop()||"index.html","jewish");
  current.classList.add("current-history");grid.appendChild(current);
  const mapItems=[{kind:"jewish",label:"Jewish",event}];
  comparisonTargets(event).forEach(([kind,label,page])=>{
    const matched=bestComparedEvent(event,kind);
    grid.appendChild(renderCompareCard(kind,label,matched,page,"jewish"));
    if(matched)mapItems.push({kind,label,event:matched});
  });
  renderHistoryConnection(mapItems);showComparisonMap(mapItems);panel.classList.add("hidden");compare.classList.remove("hidden");document.body.classList.add("event-open");
}
function closeComparison(){document.getElementById("comparePanel").classList.add("hidden");document.body.classList.remove("event-open");restoreTimelineMap();paused=false;}
function sameTimeYearLabel(year){const y=Number(year);if(!Number.isFinite(y))return String(year||"");return y<0?Math.abs(y)+" BCE":y===0?"1 BCE / 1 CE":y+" CE";}
function renderSameTimeHistory(currentEvent){
  let box=document.getElementById("sameTimeHistoryBox");
  if(!box){box=document.createElement("section");box.id="sameTimeHistoryBox";box.className="same-time-history";const sourceCard=document.querySelector(".sources-card");if(sourceCard)sourceCard.before(box);}
  const data=window.HISTORY_COMPARE_DATA||{},currentYear=Number(currentEvent.year);
  const timelines=[{kind:"jewish",label:"Jewish",page:"index.html"},{kind:"christian",label:"Christian",page:"christianity.html"},{kind:"islamic",label:"Islamic",page:"islam.html"}],candidates=[];
  timelines.forEach(t=>(data[t.kind]||[]).forEach(e=>{const y=Number(e.year),diff=Math.abs(y-currentYear);if(!Number.isFinite(y)||diff>35)return;if(t.kind==="jewish"&&e.title===currentEvent.title&&y===currentYear)return;candidates.push({event:e,timeline:t,diff});}));
  candidates.sort((a,b)=>a.diff-b.diff||(a.timeline.kind==="jewish")-(b.timeline.kind==="jewish"));
  const chosen=[],usedKinds=new Set(),used=new Set();
  for(const item of candidates){const key=item.timeline.kind+":"+item.event.title+":"+item.event.year;if(used.has(key))continue;if(!usedKinds.has(item.timeline.kind)){chosen.push(item);used.add(key);usedKinds.add(item.timeline.kind);}if(chosen.length===3)break;}
  for(const item of candidates){if(chosen.length===3)break;const key=item.timeline.kind+":"+item.event.title+":"+item.event.year;if(used.has(key))continue;chosen.push(item);used.add(key);}
  box.innerHTML='<div class="same-time-heading"><small>World at this time</small><h3>What was happening around '+sameTimeYearLabel(currentYear)+'?</h3><p>A snapshot of nearby events already documented across the site, within about 35 years of this event.</p></div>';
  if(!chosen.length){box.innerHTML+='<p class="same-time-empty">No other documented timeline events are currently close enough to this date.</p>';return;}
  const grid=document.createElement("div");grid.className="same-time-grid world-snapshot-grid";
  chosen.forEach(item=>{const a=document.createElement("a");a.className="same-time-card "+item.timeline.kind+"-same-time";a.href=item.timeline.page+"?year="+encodeURIComponent(item.event.year)+"&match="+encodeURIComponent(eventKey(item.event))+"&from=jewish";const relation=item.timeline.kind==="jewish"?"Same timeline":"Another tradition";a.innerHTML='<span class="same-time-timeline">'+relation+' · '+item.timeline.label+' history</span><strong>'+sameTimeYearLabel(item.event.year)+' · '+item.event.title+'</strong><small>'+(item.event.location||"Location not specified")+'</small><em>Explore this event →</em>';grid.appendChild(a);});
  box.appendChild(grid);
}
const HISTORY_PATH_KEY="fallingHistoryPathV1";
function recordHistoryPath(event){
  let path=[];try{path=JSON.parse(sessionStorage.getItem(HISTORY_PATH_KEY)||"[]");if(!Array.isArray(path))path=[];}catch{}
  const stop={kind:"jewish",title:event.title,year:event.year,location:event.location||"",key:eventKey(event)};
  const last=path[path.length-1];if(!last||last.kind!==stop.kind||last.key!==stop.key)path.push(stop);
  if(path.length>12)path=path.slice(-12);try{sessionStorage.setItem(HISTORY_PATH_KEY,JSON.stringify(path));}catch{}return path;
}
function renderHistoricalPath(event){
  const path=recordHistoryPath(event);let box=document.getElementById("historicalPathBox");
  if(!box){box=document.createElement("div");box.id="historicalPathBox";box.className="historical-path";const trail=document.getElementById("historyTrailBox");(trail||document.querySelector(".sources-card")).before(box);}
  box.innerHTML='<div class="historical-path-heading"><small>Your historical path</small><strong>Where your journey has taken you</strong></div>';
  const rail=document.createElement("div");rail.className="historical-path-rail";
  path.forEach((stop,i)=>{if(i){const arrow=document.createElement("span");arrow.className="historical-path-arrow";arrow.textContent="→";rail.appendChild(arrow);}const chip=document.createElement("span");chip.className="historical-path-stop "+stop.kind+"-path-stop"+(i===path.length-1?" active":"");chip.title=stop.location||stop.title;chip.innerHTML="<small>"+sameTimeYearLabel(stop.year)+"</small><strong>"+stop.title+"</strong>";rail.appendChild(chip);});
  box.appendChild(rail);
  if(path.length>1){const clear=document.createElement("button");clear.type="button";clear.className="historical-path-clear";clear.textContent="Start a new path";clear.addEventListener("click",()=>{try{sessionStorage.removeItem(HISTORY_PATH_KEY);}catch{}renderHistoricalPath(event);});box.appendChild(clear);}
}
const CONFLICT_CHAINS={
  "Declaration of the State of Israel":{note:"These milestones trace political Zionism, British policy, Nazi persecution, the UN partition proposal and the war preceding independence. They provide historical context without treating the outcome as inevitable or excusing violence against civilians.",steps:[{"title":"First Zionist Congress","role":"Political origins","detail":"The 1897 congress organized political Zionism and its program."},{"title":"Balfour Declaration","role":"British policy","detail":"Britain supported a Jewish national home in Palestine in 1917 while addressing existing communities' civil and religious rights."},{"title":"League of Nations approves British Mandate for Palestine","role":"Mandate framework","detail":"The League approved British administration and the Mandate's commitments in 1922."},{"title":"Holocaust mass shootings and extermination","role":"Humanitarian background","detail":"The Nazi genocide intensified demands for Jewish refuge and self-determination."},{"title":"UN Partition Plan and outbreak of civil war in Mandatory Palestine","role":"Diplomatic turning point","detail":"The UN recommended partition in November 1947; Jewish and Arab leaders differed sharply over the proposal."},{"title":"Civil war in Mandatory Palestine begins","role":"Immediate escalation","detail":"Fighting, displacement and Britain's withdrawal preceded the declaration."},{"title":"Declaration of the State of Israel","role":"This event","detail":"Israel declared independence on May 14, 1948."}]},

  "Six-Day War":{note:"The May–June 1967 crisis followed escalating Israel–Syria clashes, a mistaken Soviet warning about Israeli troop concentrations, Egypt's mobilization in Sinai, the withdrawal of UN peacekeepers and Egypt's closure of the Straits of Tiran. Israel opened the war with air strikes on June 5. The diplomatic record distinguishes the immediate escalation from disputed intentions and longer-term causes.",steps:[{title:"1948 Arab–Israeli War",role:"Long-term background",detail:"The 1948 war left unresolved territorial, refugee and security disputes."},{title:"Suez Crisis",role:"Regional background",detail:"The 1956 conflict shaped Israeli–Egyptian relations and UN peacekeeping arrangements."},{title:"Egypt moves forces into Sinai",role:"Immediate escalation",detail:"Egypt deployed forces into Sinai and requested the withdrawal of UN emergency forces in May 1967."},{title:"Closure of the Straits of Tiran",role:"Immediate escalation",detail:"Egypt restricted Israeli shipping through the straits, which Israel regarded as a casus belli."},{title:"Six-Day War",role:"This event",detail:"Israel launched air strikes on Egypt on June 5, 1967; war spread to Jordan and Syria."} ]},
  "Yom Kippur / October War":{note:"Egypt and Syria launched coordinated attacks on October 6, 1973, seeking to challenge the territorial and diplomatic status quo after Israel's 1967 victories. Egypt's President Anwar Sadat had pursued diplomacy but concluded that limited war could reopen negotiations; Syria sought to regain the Golan Heights. The surprise offensive coincided with Yom Kippur and Ramadan. Military aims and diplomatic calculations differed between the two governments.",steps:[{title:"Six-Day War",role:"Long-term background",detail:"Israel occupied the Sinai Peninsula and Golan Heights after the 1967 war."},{title:"War of Attrition along the Suez Canal",role:"Earlier escalation",detail:"Egypt and Israel fought along the canal between 1969 and 1970."},{title:"Stalled diplomacy after 1967",role:"Diplomatic background",detail:"Negotiations failed to produce territorial settlements acceptable to the parties."},{title:"Yom Kippur / October War",role:"This event",detail:"Egypt and Syria launched coordinated attacks on October 6, 1973."} ]},
  "1982 Lebanon War":{note:"Israel's June 1982 invasion of Lebanon followed years of conflict involving the PLO's armed presence in southern Lebanon, attacks across the Israel–Lebanon border, Israeli reprisals and the Lebanese civil war. The immediate stated pretext was the attempted assassination of Israel's ambassador in London by the Abu Nidal Organization, which was hostile to the PLO and was not acting on its behalf. Israeli leaders pursued broader objectives against the PLO, and the invasion expanded far beyond the border.",steps:[{title:"Palestinian armed groups relocate to Lebanon",role:"Background",detail:"PLO organizations developed a major presence in Lebanon after their expulsion from Jordan."},{title:"Lebanese Civil War",role:"Regional background",detail:"Lebanon's civil war and foreign interventions destabilized the border region."},{title:"Israel–PLO cross-border violence",role:"Escalation",detail:"Attacks and reprisals persisted despite a 1981 ceasefire."},{title:"Attempted assassination of Israeli ambassador in London",role:"Immediate pretext",detail:"The Abu Nidal Organization carried out the attempt; it was not the PLO, though Israel cited the attack before invading."},{title:"1982 Lebanon War",role:"This event",detail:"Israel invaded Lebanon in June 1982."} ]},
  "First Intifada":{note:"The First Intifada began in December 1987 after two decades of Israeli occupation of the West Bank and Gaza Strip, amid grievances over military rule, settlement expansion, land, employment and political rights. A December 8 traffic collision in Gaza that killed four Palestinian workers helped spark protests; rumors that the crash was deliberate spread, but intent was not established. Demonstrations, strikes, civil disobedience and violent confrontations then spread. The uprising was not caused by the traffic incident alone.",steps:[{title:"Six-Day War",role:"Long-term background",detail:"Israel occupied the West Bank, East Jerusalem and Gaza in 1967."},{title:"Occupation, settlements and economic restrictions",role:"Structural background",detail:"Palestinians faced military rule, land disputes and restrictions over two decades."},{title:"December 1987 Gaza traffic collision and protests",role:"Immediate trigger",detail:"A fatal collision involving an Israeli vehicle and Palestinian workers preceded widespread protests; rumors and interpretations differed."},{title:"First Intifada",role:"This event",detail:"The uprising began in December 1987 and spread across the occupied territories."} ]},
  "Oslo Accord and mutual Israel–PLO recognition":{note:"The 1993 Oslo breakthrough followed the First Intifada, the 1991 Madrid peace process, changes in regional diplomacy after the Gulf War and confidential negotiations in Norway. Israel and the PLO exchanged letters of mutual recognition before signing the Declaration of Principles in Washington in September 1993. The agreement established a framework for limited Palestinian self-government while deferring Jerusalem, refugees, settlements, borders and security to later negotiations; it was not a final peace treaty.",steps:[{title:"First Intifada",role:"Background",detail:"The uprising intensified international attention to the Israeli–Palestinian conflict."},{title:"Madrid Peace Conference",role:"Diplomatic background",detail:"The 1991 conference opened a new negotiating framework."},{title:"Secret Israel–PLO talks in Norway",role:"Negotiations",detail:"Back-channel discussions produced mutual recognition and a declaration of principles."},{title:"Oslo Accord and mutual Israel–PLO recognition",role:"This event",detail:"Israel and the PLO exchanged letters of recognition and signed the Oslo agreement in 1993."} ]},
  "Second Intifada":{note:"The Second Intifada began in late September 2000 amid Palestinian frustration with the stalled Oslo process, continued Israeli occupation and settlement expansion, and the failure of the July 2000 Camp David summit to produce a final agreement. Ariel Sharon's September 28 visit to the Temple Mount/Haram al-Sharif and deadly confrontations that followed became immediate flashpoints, but historians dispute how far the uprising was planned or spontaneous. Subsequent attacks on civilians and military responses require separate examination rather than being treated as justified by preceding events.",steps:[{title:"Oslo Accord and mutual Israel–PLO recognition",role:"Background",detail:"The Oslo process deferred core disputes over borders, settlements, refugees and Jerusalem."},{title:"Camp David summit fails to reach final Israeli–Palestinian agreement",role:"Diplomatic impasse",detail:"The July 2000 summit ended without a final agreement."},{title:"Ariel Sharon visits Temple Mount / Haram al-Sharif",role:"Immediate trigger",detail:"The September 2000 visit was followed by protests and deadly confrontations."},{title:"Second Intifada",role:"This event",detail:"The uprising and severe Israeli–Palestinian violence escalated from late September 2000."} ]},
  "Second Lebanon War":{note:"The 2006 Lebanon war began after Hezbollah fighters crossed the Israel–Lebanon border on July 12, killed Israeli soldiers and captured two others, prompting large-scale Israeli military operations. The confrontation followed Israel's 2000 withdrawal from southern Lebanon amid unresolved disputes over prisoners, the Shebaa Farms area and Hezbollah's armed role. The immediate raid is distinguishable from these longer-term tensions; attacks on civilians by either side require separate assessment.",steps:[{title:"Israel withdraws from southern Lebanon",role:"Background",detail:"Israel withdrew its forces from southern Lebanon in 2000."},{title:"Hezbollah–Israel border clashes",role:"Escalation",detail:"Cross-border incidents and disputes over prisoners and territory continued."},{title:"Hezbollah cross-border raid in July 2006",role:"Immediate trigger",detail:"Hezbollah fighters killed and captured Israeli soldiers in a raid on July 12."},{title:"Second Lebanon War",role:"This event",detail:"Large-scale fighting between Israel and Hezbollah followed."} ]},

  "October 7 Hamas-led attack on southern Israel":{note:"On October 7, 2023, Hamas-led armed groups launched a planned cross-border assault from Gaza, killing approximately 1,200 people in Israel, most of them civilians, and taking around 250 hostages. The attack followed decades of Israeli–Palestinian conflict, the 2005 Israeli withdrawal of settlements and permanent ground forces from Gaza, Hamas's 2007 takeover, Israeli and Egyptian restrictions, recurrent wars, and escalating regional tensions. These circumstances are historical context, not proof of a single cause and never justification for deliberate attacks on civilians or hostage-taking. Hamas leaders' stated objectives must be distinguished from independently established facts.",steps:[
{title:"Israel disengages from the Gaza Strip",role:"Broader background",detail:"Israel withdrew its permanent military presence and settlements from inside Gaza in 2005."},
{title:"Hamas–Fatah fighting and Hamas takeover of Gaza",role:"Broader background",detail:"Hamas took control of Gaza in 2007, creating a separate political and security reality from the Palestinian Authority in the West Bank."},
{title:"Israel tightens blockade of the Gaza Strip after Hamas takeover",role:"Broader background",detail:"Israel tightened restrictions around Gaza after the Hamas takeover; Egypt also restricted its border. The blockade became a major part of the continuing conflict."},
{title:"May 2021 Jerusalem crisis and Israel–Hamas war",role:"Earlier escalation",detail:"A major round of fighting followed tensions in Jerusalem. Hamas and other groups fired rockets at Israel and Israel carried out extensive strikes in Gaza."},
{title:"West Bank violence reaches highest Palestinian death toll in years",role:"Escalating context",detail:"Violence increased sharply in the West Bank during 2022, involving Israeli raids, Palestinian attacks and armed clashes."},
{title:"Large-scale Israeli operation in Jenin refugee camp",role:"Recent escalation",detail:"In July 2023 Israeli forces carried out a major operation in Jenin amid growing armed-group activity and West Bank violence."},
{title:"October 7 Hamas-led attack on southern Israel",role:"This attack",detail:"Hamas and other armed groups launched the October 7 assault. Hamas leaders publicly framed the operation in terms of occupation, Al-Aqsa/Jerusalem and Palestinian prisoners; those stated motives are not the same as an independently proven single trigger."},
{title:"Israel launches large-scale Gaza war after October 7",role:"Immediate response",detail:"Israel declared war and launched a large-scale air and ground campaign in Gaza, saying its goals included dismantling Hamas and returning the hostages."}]},
  "Dolphinarium discotheque bombing":{note:"On June 1, 2001, a Palestinian suicide bomber attacked young people waiting outside the Dolphinarium nightclub in Tel Aviv, killing 21 people, most of them teenagers. The bombing occurred during the Second Intifada, a period of escalating Israeli–Palestinian violence. The broader conflict helps establish chronology but does not explain or justify the choice to target civilians. The later Sbarro and Passover bombings were subsequent attacks, not causes of the Dolphinarium bombing.",steps:[{title:"Second Intifada",role:"Earlier context",detail:"The Second Intifada brought suicide bombings and other attacks against Israelis alongside major Israeli military operations; thousands of Palestinians and Israelis were killed."},{title:"Dolphinarium discotheque bombing",role:"This attack",detail:"A suicide bomber attacked young people waiting outside the Dolphinarium nightclub in June 2001; 21 Israeli civilians were killed, most of them teenagers."}]},
  "Sbarro restaurant bombing":{note:"On August 9, 2001, a Hamas suicide bomber detonated an explosive device inside the crowded Sbarro restaurant in Jerusalem, killing 15 civilians, including children. The attack took place amid the Second Intifada and followed other deadly attacks, including the Dolphinarium bombing in June. That chronology does not establish that one attack caused another, nor does the conflict justify deliberately targeting civilians. The Passover massacre occurred in March 2002 and cannot be a cause of the Sbarro bombing.",steps:[{title:"Second Intifada",role:"Earlier context",detail:"The Second Intifada brought suicide bombings and other attacks against Israelis alongside major Israeli military operations; thousands of Palestinians and Israelis were killed."},{title:"Dolphinarium discotheque bombing",role:"Escalation / context",detail:"A suicide bomber attacked young people waiting outside the Dolphinarium nightclub in June 2001; 21 Israeli civilians were killed, most of them teenagers."},{title:"Sbarro restaurant bombing",role:"This attack",detail:"A suicide bomber attacked the crowded Sbarro restaurant in Jerusalem in August 2001, killing 15 civilians."}]},
  "Passover massacre":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Second Intifada",role:"Earlier context",detail:"The Second Intifada brought suicide bombings and other attacks against Israelis alongside major Israeli military operations; thousands of Palestinians and Israelis were killed."},{title:"Sbarro restaurant bombing",role:"Escalation / context",detail:"A suicide bomber attacked the crowded Sbarro restaurant in Jerusalem in August 2001, killing 15 civilians."},{title:"Passover massacre",role:"This attack",detail:"A suicide bomber attacked a Passover seder at the Park Hotel in Netanya during the Second Intifada, killing civilians and injuring many others."},{title:"Operation Defensive Shield",role:"Escalation / context",detail:"Following a wave of Palestinian suicide bombings, including the Passover massacre, Israel launched Operation Defensive Shield in March 2002 and re-entered major Palestinian cities in the West Bank. Fighting, arrests and extensive damage occurred, with especially intense combat in Jenin and Nablus."},{title:"Construction of the West Bank barrier begins",role:"What followed",detail:"Israel began constructing a system of fences and walls during the Second Intifada, citing the need to prevent suicide bombers and other attackers from reaching Israeli population centers. Much of the route runs inside the West Bank rather than along the 1949 armistice line, generating Palestinian displacement and access concerns and major international legal controversy."}]},
  "Operation Defensive Shield":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Second Intifada",role:"Earlier context",detail:"The Second Intifada brought suicide bombings and other attacks against Israelis alongside major Israeli military operations; thousands of Palestinians and Israelis were killed."},{title:"Passover massacre",role:"Escalation / context",detail:"A suicide bomber attacked a Passover seder at the Park Hotel in Netanya during the Second Intifada, killing civilians and injuring many others."},{title:"Operation Defensive Shield",role:"This operation",detail:"Following a wave of Palestinian suicide bombings, including the Passover massacre, Israel launched Operation Defensive Shield in March 2002 and re-entered major Palestinian cities in the West Bank. Fighting, arrests and extensive damage occurred, with especially intense combat in Jenin and Nablus."},{title:"Construction of the West Bank barrier begins",role:"What followed",detail:"Israel began constructing a system of fences and walls during the Second Intifada, citing the need to prevent suicide bombers and other attackers from reaching Israeli population centers. Much of the route runs inside the West Bank rather than along the 1949 armistice line, generating Palestinian displacement and access concerns and major international legal controversy."}]},
  "Construction of the West Bank barrier begins":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Second Intifada",role:"Earlier context",detail:"The Second Intifada brought suicide bombings and other attacks against Israelis alongside major Israeli military operations; thousands of Palestinians and Israelis were killed."},{title:"Passover massacre",role:"Escalation / context",detail:"A suicide bomber attacked a Passover seder at the Park Hotel in Netanya during the Second Intifada, killing civilians and injuring many others."},{title:"Operation Defensive Shield",role:"Escalation / context",detail:"Following a wave of Palestinian suicide bombings, including the Passover massacre, Israel launched Operation Defensive Shield in March 2002 and re-entered major Palestinian cities in the West Bank. Fighting, arrests and extensive damage occurred, with especially intense combat in Jenin and Nablus."},{title:"Construction of the West Bank barrier begins",role:"This policy response",detail:"Israel began constructing a system of fences and walls during the Second Intifada, citing the need to prevent suicide bombers and other attackers from reaching Israeli population centers. Much of the route runs inside the West Bank rather than along the 1949 armistice line, generating Palestinian displacement and access concerns and major international legal controversy."}]},
  "Gilad Shalit captured in Gaza border attack":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Israel disengages from the Gaza Strip",role:"Earlier context",detail:"In August and September 2005, Israel evacuated all Israeli settlements in Gaza and four in the northern West Bank and withdrew its permanent military presence from inside Gaza. Palestinian Authority security forces entered the former settlement areas. Israel continued to control important aspects of Gaza's external access, while Egypt controlled its side of the Rafah border under later arrangements."},{title:"Hamas wins Palestinian legislative election",role:"Escalation / context",detail:"Hamas won a majority of seats in the January 2006 Palestinian Legislative Council election. The result produced a major political confrontation because Hamas did not accept the Quartet's conditions to renounce violence, recognize Israel and accept previous Israeli-Palestinian agreements."},{title:"Gilad Shalit captured in Gaza border attack",role:"This attack",detail:"On June 25, 2006, Palestinian militants tunneled across the Gaza border and attacked an Israeli military post, killing two Israeli soldiers and capturing Corporal Gilad Shalit. Israel launched major military operations in Gaza. Shalit remained captive until a 2011 prisoner exchange."},{title:"Hamas–Fatah fighting and Hamas takeover of Gaza",role:"What followed",detail:"After months of escalating conflict between Palestinian factions, Hamas forces defeated Fatah-aligned security forces and took control of the Gaza Strip in June 2007. The Palestinian political system split, with Hamas controlling Gaza and the Palestinian Authority under Mahmoud Abbas governing parts of the West Bank."}]},
  "Hamas–Fatah fighting and Hamas takeover of Gaza":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Israel disengages from the Gaza Strip",role:"Earlier context",detail:"In August and September 2005, Israel evacuated all Israeli settlements in Gaza and four in the northern West Bank and withdrew its permanent military presence from inside Gaza. Palestinian Authority security forces entered the former settlement areas. Israel continued to control important aspects of Gaza's external access, while Egypt controlled its side of the Rafah border under later arrangements."},{title:"Hamas wins Palestinian legislative election",role:"Escalation / context",detail:"Hamas won a majority of seats in the January 2006 Palestinian Legislative Council election. The result produced a major political confrontation because Hamas did not accept the Quartet's conditions to renounce violence, recognize Israel and accept previous Israeli-Palestinian agreements."},{title:"Hamas–Fatah fighting and Hamas takeover of Gaza",role:"This event",detail:"After months of escalating conflict between Palestinian factions, Hamas forces defeated Fatah-aligned security forces and took control of the Gaza Strip in June 2007. The Palestinian political system split, with Hamas controlling Gaza and the Palestinian Authority under Mahmoud Abbas governing parts of the West Bank."},{title:"Israel tightens blockade of the Gaza Strip after Hamas takeover",role:"Escalation / context",detail:"Following Hamas's takeover of Gaza, Israel imposed increasingly severe restrictions on movement of people and goods, while Egypt also restricted the Rafah crossing. Israel cited security concerns and attacks from Gaza; humanitarian organizations documented major effects on Gaza's economy and civilian population."},{title:"Escalating rocket fire and Israeli strikes around Gaza",role:"What followed",detail:"Palestinian armed groups fired rockets and mortars from Gaza toward Israeli communities, while Israel conducted air strikes, raids and other military actions in Gaza. A six-month truce reduced violence for a period in 2008, but it unraveled amid renewed attacks and military action."}]},
  "Israel tightens blockade of the Gaza Strip after Hamas takeover":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Hamas wins Palestinian legislative election",role:"Earlier context",detail:"Hamas won a majority of seats in the January 2006 Palestinian Legislative Council election. The result produced a major political confrontation because Hamas did not accept the Quartet's conditions to renounce violence, recognize Israel and accept previous Israeli-Palestinian agreements."},{title:"Hamas–Fatah fighting and Hamas takeover of Gaza",role:"Escalation / context",detail:"After months of escalating conflict between Palestinian factions, Hamas forces defeated Fatah-aligned security forces and took control of the Gaza Strip in June 2007. The Palestinian political system split, with Hamas controlling Gaza and the Palestinian Authority under Mahmoud Abbas governing parts of the West Bank."},{title:"Israel tightens blockade of the Gaza Strip after Hamas takeover",role:"This policy",detail:"Following Hamas's takeover of Gaza, Israel imposed increasingly severe restrictions on movement of people and goods, while Egypt also restricted the Rafah crossing. Israel cited security concerns and attacks from Gaza; humanitarian organizations documented major effects on Gaza's economy and civilian population."},{title:"Escalating rocket fire and Israeli strikes around Gaza",role:"Escalation / context",detail:"Palestinian armed groups fired rockets and mortars from Gaza toward Israeli communities, while Israel conducted air strikes, raids and other military actions in Gaza. A six-month truce reduced violence for a period in 2008, but it unraveled amid renewed attacks and military action."},{title:"Operation Cast Lead / 2008–09 Gaza War",role:"What followed",detail:"Israel began Operation Cast Lead on December 27, 2008 after renewed escalation in rocket fire and hostilities. The campaign included intensive air strikes followed by a ground offensive. Palestinian armed groups continued firing rockets into Israel. Large numbers of Palestinians, including civilians, were killed, as were Israeli soldiers and civilians."}]},
  "Escalating rocket fire and Israeli strikes around Gaza":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Israel tightens blockade of the Gaza Strip after Hamas takeover",role:"Earlier context",detail:"Following Hamas's takeover of Gaza, Israel imposed increasingly severe restrictions on movement of people and goods, while Egypt also restricted the Rafah crossing. Israel cited security concerns and attacks from Gaza; humanitarian organizations documented major effects on Gaza's economy and civilian population."},{title:"Escalating rocket fire and Israeli strikes around Gaza",role:"This escalation",detail:"Palestinian armed groups fired rockets and mortars from Gaza toward Israeli communities, while Israel conducted air strikes, raids and other military actions in Gaza. A six-month truce reduced violence for a period in 2008, but it unraveled amid renewed attacks and military action."},{title:"Operation Cast Lead / 2008–09 Gaza War",role:"What followed",detail:"Israel began Operation Cast Lead on December 27, 2008 after renewed escalation in rocket fire and hostilities. The campaign included intensive air strikes followed by a ground offensive. Palestinian armed groups continued firing rockets into Israel. Large numbers of Palestinians, including civilians, were killed, as were Israeli soldiers and civilians."}]},
  "Operation Cast Lead / 2008–09 Gaza War":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Israel disengages from the Gaza Strip",role:"Earlier context",detail:"In August and September 2005, Israel evacuated all Israeli settlements in Gaza and four in the northern West Bank and withdrew its permanent military presence from inside Gaza. Palestinian Authority security forces entered the former settlement areas. Israel continued to control important aspects of Gaza's external access, while Egypt controlled its side of the Rafah border under later arrangements."},{title:"Hamas–Fatah fighting and Hamas takeover of Gaza",role:"Escalation / context",detail:"After months of escalating conflict between Palestinian factions, Hamas forces defeated Fatah-aligned security forces and took control of the Gaza Strip in June 2007. The Palestinian political system split, with Hamas controlling Gaza and the Palestinian Authority under Mahmoud Abbas governing parts of the West Bank."},{title:"Israel tightens blockade of the Gaza Strip after Hamas takeover",role:"Escalation / context",detail:"Following Hamas's takeover of Gaza, Israel imposed increasingly severe restrictions on movement of people and goods, while Egypt also restricted the Rafah crossing. Israel cited security concerns and attacks from Gaza; humanitarian organizations documented major effects on Gaza's economy and civilian population."},{title:"Escalating rocket fire and Israeli strikes around Gaza",role:"Escalation / context",detail:"Palestinian armed groups fired rockets and mortars from Gaza toward Israeli communities, while Israel conducted air strikes, raids and other military actions in Gaza. A six-month truce reduced violence for a period in 2008, but it unraveled amid renewed attacks and military action."},{title:"Operation Cast Lead / 2008–09 Gaza War",role:"This war",detail:"Israel began Operation Cast Lead on December 27, 2008 after renewed escalation in rocket fire and hostilities. The campaign included intensive air strikes followed by a ground offensive. Palestinian armed groups continued firing rockets into Israel. Large numbers of Palestinians, including civilians, were killed, as were Israeli soldiers and civilians."}]},
  "Operation Pillar of Defense / November Gaza conflict":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Israel tightens blockade of the Gaza Strip after Hamas takeover",role:"Earlier context",detail:"Following Hamas's takeover of Gaza, Israel imposed increasingly severe restrictions on movement of people and goods, while Egypt also restricted the Rafah crossing. Israel cited security concerns and attacks from Gaza; humanitarian organizations documented major effects on Gaza's economy and civilian population."},{title:"Operation Pillar of Defense / November Gaza conflict",role:"This conflict",detail:"Eight days of intense fighting began on November 14, 2012 when Israel killed Hamas military commander Ahmed Jabari. Israel carried out extensive air strikes while Hamas and other Palestinian armed groups fired rockets toward Israeli population centers, including the Tel Aviv and Jerusalem areas. An Egyptian-mediated ceasefire ended the escalation."},{title:"Operation Protective Edge / 2014 Gaza War",role:"What followed",detail:"After weeks of escalating violence, Israel launched Operation Protective Edge in July 2014 against Hamas and other armed groups in Gaza. Israel conducted air strikes and a ground offensive, while Palestinian armed groups fired thousands of rockets and mortars toward Israel and used cross-border tunnels. The war caused extensive destruction and very high Palestinian casualties, including many civilians, as well as Israeli military and civilian deaths."}]},
  "Kidnapping and murder of three Israeli teenagers":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Kidnapping and murder of three Israeli teenagers",role:"This attack",detail:"In June 2014, Israeli teenagers Eyal Yifrah, Gilad Shaar and Naftali Fraenkel were abducted and murdered in the West Bank. Israel launched a large search and arrest operation against Hamas networks. The killings and ensuing operations sharply increased Israeli-Palestinian tensions."},{title:"Murder of Palestinian teenager Mohammed Abu Khdeir",role:"Escalation / context",detail:"In July 2014, Palestinian teenager Mohammed Abu Khdeir was abducted and murdered by Jewish Israelis in a revenge attack following the murder of three Israeli teenagers. His killing triggered widespread Palestinian protests and clashes with Israeli security forces."},{title:"Operation Protective Edge / 2014 Gaza War",role:"What followed",detail:"After weeks of escalating violence, Israel launched Operation Protective Edge in July 2014 against Hamas and other armed groups in Gaza. Israel conducted air strikes and a ground offensive, while Palestinian armed groups fired thousands of rockets and mortars toward Israel and used cross-border tunnels. The war caused extensive destruction and very high Palestinian casualties, including many civilians, as well as Israeli military and civilian deaths."}]},
  "Murder of Palestinian teenager Mohammed Abu Khdeir":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Kidnapping and murder of three Israeli teenagers",role:"Earlier context",detail:"In June 2014, Israeli teenagers Eyal Yifrah, Gilad Shaar and Naftali Fraenkel were abducted and murdered in the West Bank. Israel launched a large search and arrest operation against Hamas networks. The killings and ensuing operations sharply increased Israeli-Palestinian tensions."},{title:"Murder of Palestinian teenager Mohammed Abu Khdeir",role:"This retaliatory murder",detail:"In July 2014, Palestinian teenager Mohammed Abu Khdeir was abducted and murdered by Jewish Israelis in a revenge attack following the murder of three Israeli teenagers. His killing triggered widespread Palestinian protests and clashes with Israeli security forces."},{title:"Operation Protective Edge / 2014 Gaza War",role:"What followed",detail:"After weeks of escalating violence, Israel launched Operation Protective Edge in July 2014 against Hamas and other armed groups in Gaza. Israel conducted air strikes and a ground offensive, while Palestinian armed groups fired thousands of rockets and mortars toward Israel and used cross-border tunnels. The war caused extensive destruction and very high Palestinian casualties, including many civilians, as well as Israeli military and civilian deaths."}]},
  "Operation Protective Edge / 2014 Gaza War":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Kidnapping and murder of three Israeli teenagers",role:"Earlier context",detail:"In June 2014, Israeli teenagers Eyal Yifrah, Gilad Shaar and Naftali Fraenkel were abducted and murdered in the West Bank. Israel launched a large search and arrest operation against Hamas networks. The killings and ensuing operations sharply increased Israeli-Palestinian tensions."},{title:"Murder of Palestinian teenager Mohammed Abu Khdeir",role:"Escalation / context",detail:"In July 2014, Palestinian teenager Mohammed Abu Khdeir was abducted and murdered by Jewish Israelis in a revenge attack following the murder of three Israeli teenagers. His killing triggered widespread Palestinian protests and clashes with Israeli security forces."},{title:"Operation Protective Edge / 2014 Gaza War",role:"This war",detail:"After weeks of escalating violence, Israel launched Operation Protective Edge in July 2014 against Hamas and other armed groups in Gaza. Israel conducted air strikes and a ground offensive, while Palestinian armed groups fired thousands of rockets and mortars toward Israel and used cross-border tunnels. The war caused extensive destruction and very high Palestinian casualties, including many civilians, as well as Israeli military and civilian deaths."}]},
  "May 2021 Jerusalem crisis and Israel–Hamas war":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Construction of the West Bank barrier begins",role:"Earlier context",detail:"Israel began constructing a system of fences and walls during the Second Intifada, citing the need to prevent suicide bombers and other attackers from reaching Israeli population centers. Much of the route runs inside the West Bank rather than along the 1949 armistice line, generating Palestinian displacement and access concerns and major international legal controversy."},{title:"Gaza border protests and clashes",role:"Escalation / context",detail:"Beginning in March 2018, Palestinians held large demonstrations near the Gaza perimeter fence known as the Great March of Return. Some protesters approached or damaged the fence, threw incendiary devices or explosives, while Israeli forces used live fire, tear gas and other measures. Large numbers of Palestinians were killed and wounded, including civilians."},{title:"May 2021 Jerusalem crisis and Israel–Hamas war",role:"This crisis and war",detail:"Tensions over Sheikh Jarrah, Ramadan restrictions and clashes at Jerusalem holy sites escalated sharply in May 2021. Hamas fired rockets toward Jerusalem and other Israeli cities; Israel responded with an intensive air campaign in Gaza. During eleven days of fighting, thousands of rockets were fired from Gaza and hundreds of Israeli strikes hit Gaza."},{title:"West Bank violence reaches highest Palestinian death toll in years",role:"What followed",detail:"Violence intensified sharply during 2022. Palestinian attacks killed Israelis, while Israeli arrest raids and armed clashes, especially around Jenin and Nablus, killed growing numbers of Palestinians. Settler attacks against Palestinians also increased. The UN described 2022 as on course to be the deadliest year for Palestinians in the West Bank since systematic UN tracking began in 2005."}]},
  "Huwara attack and settler rampage":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"West Bank violence reaches highest Palestinian death toll in years",role:"Earlier context",detail:"Violence intensified sharply during 2022. Palestinian attacks killed Israelis, while Israeli arrest raids and armed clashes, especially around Jenin and Nablus, killed growing numbers of Palestinians. Settler attacks against Palestinians also increased. The UN described 2022 as on course to be the deadliest year for Palestinians in the West Bank since systematic UN tracking began in 2005."},{title:"Huwara attack and settler rampage",role:"This attack and retaliatory rampage",detail:"On February 26, 2023, a Palestinian gunman killed two Israeli brothers near Huwara. Hours later, hundreds of Israeli settlers attacked Huwara and nearby Palestinian communities, burning homes, shops and vehicles. A Palestinian man was killed and many people were injured."},{title:"Large-scale Israeli operation in Jenin refugee camp",role:"What followed",detail:"On July 3–4, 2023, Israeli forces launched a large air-and-ground operation in and around Jenin refugee camp targeting armed groups and weapons infrastructure. Palestinian militants exchanged fire with Israeli forces. Palestinians, including children, were killed, many people were injured and infrastructure in the camp was damaged."}]},
  "Large-scale Israeli operation in Jenin refugee camp":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"West Bank violence reaches highest Palestinian death toll in years",role:"Earlier context",detail:"Violence intensified sharply during 2022. Palestinian attacks killed Israelis, while Israeli arrest raids and armed clashes, especially around Jenin and Nablus, killed growing numbers of Palestinians. Settler attacks against Palestinians also increased. The UN described 2022 as on course to be the deadliest year for Palestinians in the West Bank since systematic UN tracking began in 2005."},{title:"Huwara attack and settler rampage",role:"Escalation / context",detail:"On February 26, 2023, a Palestinian gunman killed two Israeli brothers near Huwara. Hours later, hundreds of Israeli settlers attacked Huwara and nearby Palestinian communities, burning homes, shops and vehicles. A Palestinian man was killed and many people were injured."},{title:"Large-scale Israeli operation in Jenin refugee camp",role:"This operation",detail:"On July 3–4, 2023, Israeli forces launched a large air-and-ground operation in and around Jenin refugee camp targeting armed groups and weapons infrastructure. Palestinian militants exchanged fire with Israeli forces. Palestinians, including children, were killed, many people were injured and infrastructure in the camp was damaged."},{title:"October 7 Hamas-led attack on southern Israel",role:"What followed",detail:"On October 7, 2023, Hamas and other Palestinian armed groups launched a coordinated assault into southern Israel under heavy rocket fire. Attackers entered communities, a music festival and military sites, deliberately killed civilians and soldiers, and abducted hostages into Gaza. About 1,200 Israelis and foreign nationals were killed and 251 people were taken hostage according to current Israeli figures."}]},
  "Israel launches large-scale Gaza war after October 7":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"October 7 Hamas-led attack on southern Israel",role:"Earlier context",detail:"On October 7, 2023, Hamas and other Palestinian armed groups launched a coordinated assault into southern Israel under heavy rocket fire. Attackers entered communities, a music festival and military sites, deliberately killed civilians and soldiers, and abducted hostages into Gaza. About 1,200 Israelis and foreign nationals were killed and 251 people were taken hostage according to current Israeli figures."},{title:"Israel launches large-scale Gaza war after October 7",role:"This military response",detail:"Israel responded to the October 7 attack with a large-scale air campaign and ground invasion of Gaza, stating that its objectives were to dismantle Hamas and return the hostages. The campaign caused enormous destruction, mass displacement and a very high Palestinian death toll, including civilians, while Israeli soldiers were also killed in combat and Palestinian armed groups continued attacks."},{title:"Gaza ceasefire and hostage-prisoner exchanges",role:"What followed",detail:"Ceasefire arrangements during the post-October 7 war produced exchanges in which Israeli hostages held in Gaza were released in return for Palestinian prisoners and detainees. A later U.S.-brokered ceasefire agreed in October 2025 ended full-scale fighting, though Israeli attacks continued and major political, humanitarian and security issues remained unresolved."}]},
  "Israel–Hezbollah border conflict expands after October 7":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"October 7 Hamas-led attack on southern Israel",role:"Earlier context",detail:"On October 7, 2023, Hamas and other Palestinian armed groups launched a coordinated assault into southern Israel under heavy rocket fire. Attackers entered communities, a music festival and military sites, deliberately killed civilians and soldiers, and abducted hostages into Gaza. About 1,200 Israelis and foreign nationals were killed and 251 people were taken hostage according to current Israeli figures."},{title:"Israel–Hezbollah border conflict expands after October 7",role:"This regional front",detail:"Beginning shortly after October 7, Hezbollah and Israel exchanged near-daily fire across the Lebanon border. Hezbollah said it was acting in support of Gaza; Israel struck Hezbollah positions and commanders. Tens of thousands of civilians on both sides of the border were displaced as the confrontation intensified."},{title:"Israel–Hezbollah war escalates in Lebanon",role:"What followed",detail:"The Israel–Hezbollah confrontation escalated dramatically in 2024, including Israeli strikes across Lebanon, Hezbollah rocket and missile fire into Israel, the killing of senior Hezbollah leaders and Israeli ground operations in southern Lebanon. Large civilian populations were displaced and casualties rose sharply."}]},
  "Israel–Hezbollah war escalates in Lebanon":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Israel–Hezbollah border conflict expands after October 7",role:"Earlier context",detail:"Beginning shortly after October 7, Hezbollah and Israel exchanged near-daily fire across the Lebanon border. Hezbollah said it was acting in support of Gaza; Israel struck Hezbollah positions and commanders. Tens of thousands of civilians on both sides of the border were displaced as the confrontation intensified."},{title:"Israel–Hezbollah war escalates in Lebanon",role:"This escalation",detail:"The Israel–Hezbollah confrontation escalated dramatically in 2024, including Israeli strikes across Lebanon, Hezbollah rocket and missile fire into Israel, the killing of senior Hezbollah leaders and Israeli ground operations in southern Lebanon. Large civilian populations were displaced and casualties rose sharply."},{title:"Israel–Hezbollah ceasefire after renewed Lebanon escalation",role:"What followed",detail:"After renewed fighting linked to the wider regional conflict, Israel and Hezbollah agreed to a U.S.-announced ceasefire in June 2026. Israeli forces remained in southern Lebanon, and early strikes occurred around the ceasefire's start, underscoring the fragility of the arrangement."}]},
  "Gaza ceasefire and hostage-prisoner exchanges":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"October 7 Hamas-led attack on southern Israel",role:"Earlier context",detail:"On October 7, 2023, Hamas and other Palestinian armed groups launched a coordinated assault into southern Israel under heavy rocket fire. Attackers entered communities, a music festival and military sites, deliberately killed civilians and soldiers, and abducted hostages into Gaza. About 1,200 Israelis and foreign nationals were killed and 251 people were taken hostage according to current Israeli figures."},{title:"Israel launches large-scale Gaza war after October 7",role:"Escalation / context",detail:"Israel responded to the October 7 attack with a large-scale air campaign and ground invasion of Gaza, stating that its objectives were to dismantle Hamas and return the hostages. The campaign caused enormous destruction, mass displacement and a very high Palestinian death toll, including civilians, while Israeli soldiers were also killed in combat and Palestinian armed groups continued attacks."},{title:"Gaza ceasefire and hostage-prisoner exchanges",role:"This ceasefire / exchange",detail:"Ceasefire arrangements during the post-October 7 war produced exchanges in which Israeli hostages held in Gaza were released in return for Palestinian prisoners and detainees. A later U.S.-brokered ceasefire agreed in October 2025 ended full-scale fighting, though Israeli attacks continued and major political, humanitarian and security issues remained unresolved."},{title:"Gaza after the 2025 ceasefire: continuing strikes and humanitarian crisis",role:"What followed",detail:"By 2026, the October 2025 ceasefire had ended full-scale warfare but had not produced a stable peace. Israeli strikes continued, Hamas had not been disarmed, and Gaza remained devastated by years of war. Severe shortages, damaged infrastructure and displacement continued to affect civilians."}]},
  "Gaza after the 2025 ceasefire: continuing strikes and humanitarian crisis":{note:"This chain shows chronology and documented conflict context. An earlier event is not presented as justification, and chronological connection does not by itself prove a single cause.",steps:[{title:"Gaza ceasefire and hostage-prisoner exchanges",role:"Earlier context",detail:"Ceasefire arrangements during the post-October 7 war produced exchanges in which Israeli hostages held in Gaza were released in return for Palestinian prisoners and detainees. A later U.S.-brokered ceasefire agreed in October 2025 ended full-scale fighting, though Israeli attacks continued and major political, humanitarian and security issues remained unresolved."},{title:"Gaza after the 2025 ceasefire: continuing strikes and humanitarian crisis",role:"This aftermath",detail:"By 2026, the October 2025 ceasefire had ended full-scale warfare but had not produced a stable peace. Israeli strikes continued, Hamas had not been disarmed, and Gaza remained devastated by years of war. Severe shortages, damaged infrastructure and displacement continued to affect civilians."}]}
};
const CONFLICT_CHAIN_TRANSLATIONS_1948={"he":{"note":"השלבים מציגים את התפתחות הציונות המדינית, מדיניות בריטניה, השואה, תוכנית החלוקה והמלחמה שקדמה לעצמאות. זהו הקשר היסטורי, לא טענה שהתוצאה הייתה בלתי נמנעת או הצדקה לפגיעה באזרחים.","steps":[["הקונגרס הציוני הראשון","ראשית פוליטית","הקונגרס של 1897 גיבש את התנועה הציונית המדינית ואת תוכניתה."],["הצהרת בלפור","מדיניות בריטית","בשנת 1917 תמכה בריטניה בבית לאומי לעם היהודי בארץ ישראל, תוך התייחסות לזכויות האזרחיות והדתיות של הקהילות הלא־יהודיות."],["חבר הלאומים מאשר את המנדט הבריטי על ארץ ישראל","מסגרת המנדט","חבר הלאומים אישר בשנת 1922 את המנדט ואת התחייבויותיו."],["ירי המוני והשמדה בשואה","רקע הומניטרי","רצח העם שביצעו הנאצים הגביר את הדרישה למקלט ליהודים ולהגדרה עצמית."],["תוכנית החלוקה של האו״ם ופרוץ מלחמת האזרחים בארץ ישראל המנדטורית","נקודת מפנה מדינית","בנובמבר 1947 המליץ האו״ם על חלוקה; ההנהגות היהודית והערבית נחלקו בחריפות ביחסן לתוכנית."],["פרוץ מלחמת האזרחים בארץ ישראל המנדטורית","הסלמה מיידית","הלחימה, העקירה והנסיגה הבריטית קדמו להכרזה."],["הכרזת הקמת מדינת ישראל","האירוע הנוכחי","ישראל הכריזה על עצמאותה ב־14 במאי 1948."]]},"ar":{"note":"توضح هذه المحطات تطور الصهيونية السياسية والسياسة البريطانية والاضطهاد النازي والمحرقة وخطة التقسيم والحرب التي سبقت الاستقلال. وهي سياق تاريخي لا يعني أن النتيجة كانت حتمية أو يبرر إيذاء المدنيين.","steps":[["المؤتمر الصهيوني الأول","الجذور السياسية","نظم مؤتمر عام 1897 الحركة الصهيونية السياسية وبرنامجها."],["وعد بلفور","السياسة البريطانية","أيدت بريطانيا عام 1917 إقامة وطن قومي للشعب اليهودي في فلسطين مع الإشارة إلى الحقوق المدنية والدينية للمجتمعات غير اليهودية."],["عصبة الأمم تقر الانتداب البريطاني على فلسطين","إطار الانتداب","أقرت عصبة الأمم الانتداب والتزاماته عام 1922."],["عمليات القتل الجماعي والإبادة خلال المحرقة","خلفية إنسانية","زادت الإبادة النازية من المطالب بتوفير ملاذ لليهود وبحق تقرير المصير."],["خطة الأمم المتحدة للتقسيم واندلاع الحرب الأهلية في فلسطين الانتدابية","منعطف دبلوماسي","أوصت الأمم المتحدة بالتقسيم في نوفمبر 1947، واختلفت القيادات اليهودية والعربية بشدة بشأن الخطة."],["اندلاع الحرب الأهلية في فلسطين الانتدابية","التصعيد المباشر","سبقت المعارك والتهجير والانسحاب البريطاني إعلان الاستقلال."],["إعلان قيام دولة إسرائيل","هذا الحدث","أُعلن استقلال إسرائيل في 14 مايو 1948."]]}};
const VERIFIED_CHAIN_NOTES={"Six-Day War":{"he":"משבר מאי–יוני 1967 התפתח לאחר עימותים בין ישראל לסוריה, התרעה סובייטית שגויה על ריכוז כוחות ישראליים, כניסת כוחות מצריים לסיני, נסיגת כוח החירום של האו״ם וסגירת מצרי טיראן לשיט ישראלי. ישראל פתחה במלחמה בתקיפות אוויריות ב־5 ביוני. התיעוד הדיפלומטי מבחין בין צעדי ההסלמה לבין כוונות שנויות במחלוקת וגורמים ארוכי טווח.","ar":"تطورت أزمة مايو ويونيو 1967 بعد اشتباكات بين إسرائيل وسوريا، وتحذير سوفيتي غير صحيح بشأن حشد إسرائيلي، وحشد القوات المصرية في سيناء، وانسحاب قوات الطوارئ التابعة للأمم المتحدة، وإغلاق مصر مضيق تيران أمام الملاحة الإسرائيلية. بدأت إسرائيل الحرب بضربات جوية في 5 يونيو. وتُميز الوثائق الدبلوماسية بين التصعيد المباشر والنوايا المتنازع عليها والأسباب الأبعد.","source":"https://history.state.gov/milestones/1961-1968/arab-israeli-war-1967"},"Yom Kippur / October War":{"he":"מצרים וסוריה פתחו במתקפה מתואמת ב־6 באוקטובר 1973 כדי לשנות את המצב הטריטוריאלי והמדיני שנוצר לאחר ניצחונות ישראל ב־1967. נשיא מצרים אנואר סאדאת ניסה לקדם מהלכים דיפלומטיים, אך סבר שמלחמה מוגבלת עשויה לחדש את המשא ומתן; סוריה ביקשה להשיב לידיה את רמת הגולן. מתקפת הפתע חלה ביום הכיפורים וברמדאן. המטרות הצבאיות והשיקולים המדיניים של שתי המדינות לא היו זהים.","ar":"شنّت مصر وسوريا هجومًا منسقًا في 6 أكتوبر 1973 لتغيير الوضع الإقليمي والدبلوماسي الذي أعقب انتصارات إسرائيل عام 1967. سعى الرئيس المصري أنور السادات إلى مسار دبلوماسي، لكنه رأى أن حربًا محدودة قد تعيد فتح المفاوضات؛ وسعت سوريا إلى استعادة الجولان. تزامن الهجوم المفاجئ مع يوم الغفران وشهر رمضان. ولم تتطابق الأهداف العسكرية والحسابات السياسية لدى الحكومتين.","source":"https://history.state.gov/milestones/1969-1976/arab-israeli-war-1973"},"1982 Lebanon War":{"he":"פלישת ישראל ללבנון ביוני 1982 באה לאחר שנים של עימותים הקשורים לנוכחות החמושה של אש״ף בדרום לבנון, לתקיפות מעבר לגבול, לתגובות צבאיות ישראליות ולמלחמת האזרחים בלבנון. העילה המיידית שהוצגה הייתה ניסיון ההתנקשות בשגריר ישראל בלונדון בידי ארגון אבו נידאל, שהיה עוין לאש״ף ולא פעל מטעמו. להנהגה הישראלית היו גם מטרות רחבות יותר נגד אש״ף, והפלישה התרחבה הרבה מעבר לאזור הגבול.","ar":"جاء الغزو الإسرائيلي للبنان في يونيو 1982 بعد سنوات من الصراع المرتبط بالوجود المسلح لمنظمة التحرير الفلسطينية في جنوب لبنان، والهجمات عبر الحدود، والردود العسكرية الإسرائيلية، والحرب الأهلية اللبنانية. وكانت الذريعة المباشرة المعلنة محاولة اغتيال السفير الإسرائيلي في لندن على يد منظمة أبو نضال، التي كانت معادية لمنظمة التحرير ولم تنفذ العملية باسمها. وسعت القيادة الإسرائيلية إلى أهداف أوسع ضد المنظمة، وامتد الغزو إلى ما هو أبعد من المنطقة الحدودية.","source":"https://www.britannica.com/event/Lebanon-War-1982"},"First Intifada":{"he":"האינתיפאדה הראשונה החלה בדצמבר 1987 לאחר שני עשורים של שלטון ישראלי בגדה המערבית וברצועת עזה, על רקע מחלוקות על ממשל צבאי, התרחבות התנחלויות, קרקעות, תעסוקה וזכויות פוליטיות. תאונת דרכים ב־8 בדצמבר בעזה, שבה נהרגו ארבעה פועלים פלסטינים, תרמה לפרוץ ההפגנות; נפוצו שמועות שהתאונה הייתה מכוונת, אך כוונה כזאת לא הוכחה. לאחר מכן התפשטו הפגנות, שביתות, אי־ציות אזרחי ועימותים אלימים. התאונה לא הייתה הסיבה היחידה להתקוממות.","ar":"بدأت الانتفاضة الأولى في ديسمبر 1987 بعد عقدين من الاحتلال الإسرائيلي للضفة الغربية وقطاع غزة، وسط مظالم تتعلق بالحكم العسكري وتوسع المستوطنات والأرض والعمل والحقوق السياسية. وأسهم حادث سير في غزة يوم 8 ديسمبر أودى بحياة أربعة عمال فلسطينيين في إشعال الاحتجاجات؛ وانتشرت شائعات بأن الحادث متعمد، لكن لم يثبت ذلك. ثم اتسعت المظاهرات والإضرابات والعصيان المدني والمواجهات العنيفة. ولم يكن حادث السير السبب الوحيد للانتفاضة.","source":"https://www.britannica.com/topic/intifada"},"Oslo Accord and mutual Israel–PLO recognition":{"he":"פריצת הדרך של הסכמי אוסלו בשנת 1993 באה לאחר האינתיפאדה הראשונה, תהליך מדריד משנת 1991, שינויים בדיפלומטיה האזורית בעקבות מלחמת המפרץ ושיחות חשאיות בנורווגיה. ישראל ואש״ף החליפו איגרות הכרה הדדית לפני חתימת הצהרת העקרונות בוושינגטון בספטמבר 1993. ההסכם קבע מסגרת לממשל עצמי פלסטיני מוגבל, אך דחה את סוגיות ירושלים, הפליטים, ההתנחלויות, הגבולות והביטחון למשא ומתן עתידי; הוא לא היה הסכם שלום סופי.","ar":"جاء اختراق أوسلو عام 1993 بعد الانتفاضة الأولى، وعملية مدريد للسلام عام 1991، وتغيرات الدبلوماسية الإقليمية عقب حرب الخليج، ومفاوضات سرية في النرويج. وتبادلت إسرائيل ومنظمة التحرير الفلسطينية رسائل الاعتراف المتبادل قبل توقيع إعلان المبادئ في واشنطن في سبتمبر 1993. ووضع الاتفاق إطارًا لحكم ذاتي فلسطيني محدود، لكنه أرجأ قضايا القدس واللاجئين والمستوطنات والحدود والأمن إلى مفاوضات لاحقة؛ ولم يكن معاهدة سلام نهائية.","source":"https://history.state.gov/milestones/1993-2000/oslo"},"Second Intifada":{"he":"האינתיפאדה השנייה החלה בסוף ספטמבר 2000 על רקע תסכול פלסטיני מקיפאון תהליך אוסלו, המשך השליטה הישראלית והתרחבות ההתנחלויות, וכישלון פסגת קמפ דייוויד ביולי 2000 להגיע להסכם קבע. ביקור אריאל שרון בהר הבית/חרם א־שריף ב־28 בספטמבר והעימותים הקטלניים שבאו בעקבותיו היו מוקדי התלקחות מיידיים, אך חוקרים חלוקים בשאלה עד כמה ההתקוממות תוכננה מראש או התפתחה באופן ספונטני. יש לבחון בנפרד פגיעות מאוחרות יותר באזרחים ותגובות צבאיות, ולא להציגן כמוצדקות בשל אירועים קודמים.","ar":"بدأت الانتفاضة الثانية في أواخر سبتمبر 2000 وسط إحباط فلسطيني من تعثر عملية أوسلو واستمرار الاحتلال الإسرائيلي وتوسع المستوطنات، وفشل قمة كامب ديفيد في يوليو 2000 في التوصل إلى اتفاق نهائي. وأصبحت زيارة أريئيل شارون للحرم الشريف/جبل الهيكل في 28 سبتمبر والمواجهات الدامية اللاحقة نقطتي اشتعال مباشرتين، لكن المؤرخين يختلفون بشأن مدى التخطيط المسبق للانتفاضة أو عفويتها. وينبغي دراسة الاعتداءات اللاحقة على المدنيين والردود العسكرية كلٌّ على حدة، لا باعتبار أن أحداثًا سابقة تبررها.","source":"https://www.britannica.com/topic/intifada"},"Second Lebanon War":{"he":"מלחמת לבנון השנייה בשנת 2006 פרצה לאחר שלוחמי חזבאללה חצו את גבול ישראל–לבנון ב־12 ביולי, הרגו חיילים ישראלים וחטפו שניים נוספים, ובעקבות זאת פתחה ישראל בפעולות צבאיות נרחבות. העימות התרחש לאחר נסיגת ישראל מדרום לבנון בשנת 2000, על רקע מחלוקות שלא נפתרו על אסירים, אזור חוות שבעא ותפקידו החמוש של חזבאללה. יש להבחין בין הפשיטה המיידית לבין המתחים ארוכי הטווח; פגיעות באזרחים מצד כל אחד מהצדדים מחייבות בחינה נפרדת.","ar":"بدأت حرب لبنان عام 2006 بعدما عبر مقاتلو حزب الله الحدود بين لبنان وإسرائيل في 12 يوليو، وقتلوا جنودًا إسرائيليين وأسروا اثنين آخرين، مما دفع إسرائيل إلى شن عمليات عسكرية واسعة. وجاءت المواجهة بعد انسحاب إسرائيل من جنوب لبنان عام 2000، وسط خلافات غير محسومة بشأن الأسرى ومنطقة مزارع شبعا ودور حزب الله المسلح. وينبغي التمييز بين العملية المباشرة والتوترات الأطول أمدًا؛ كما يتطلب استهداف المدنيين من أي طرف تقييمًا مستقلًا.","source":"https://www.britannica.com/event/2006-Lebanon-War"},"October 7 Hamas-led attack on southern Israel":{"he":"ב־7 באוקטובר 2023 פתחו ארגונים חמושים בהובלת חמאס במתקפה מתוכננת שחצתה את הגבול מרצועת עזה. כ־1,200 בני אדם נהרגו בישראל, רובם אזרחים, וכ־250 בני אדם נחטפו. למתקפה קדמו עשרות שנים של סכסוך ישראלי–פלסטיני, נסיגת ההתנחלויות וכוחות הקרקע הקבועים של ישראל מעזה בשנת 2005, השתלטות חמאס בשנת 2007, הגבלות ישראליות ומצריות, סבבי לחימה חוזרים ומתחים אזוריים גוברים. נסיבות אלה הן רקע היסטורי, אינן מוכיחות סיבה יחידה ואינן מצדיקות בשום אופן פגיעה מכוונת באזרחים או לקיחת בני ערובה. יש להבחין בין המטרות שהצהירו עליהן מנהיגי חמאס לבין עובדות שהוכחו באופן עצמאי.","ar":"في 7 أكتوبر 2023 شنت جماعات مسلحة بقيادة حماس هجومًا مخططًا عبر الحدود انطلاقًا من غزة، أسفر عن مقتل نحو 1200 شخص في إسرائيل، معظمهم مدنيون، واحتجاز نحو 250 رهينة. وسبق الهجوم عقود من الصراع الإسرائيلي الفلسطيني، وانسحاب المستوطنات والقوات البرية الإسرائيلية الدائمة من غزة عام 2005، وسيطرة حماس عام 2007، والقيود الإسرائيلية والمصرية، وحروب متكررة وتوترات إقليمية متصاعدة. وهذه الظروف سياق تاريخي، وليست دليلًا على سبب وحيد، ولا تبرر مطلقًا استهداف المدنيين عمدًا أو أخذ الرهائن. ويجب التمييز بين الأهداف التي أعلنها قادة حماس والحقائق المثبتة بصورة مستقلة.","source":"https://www.un.org/unispal/document/independent-international-commission-of-inquiry-report-a-hrc-56-26-27may24/"},"Dolphinarium discotheque bombing":{"he":"ב־1 ביוני 2001 ביצע מחבל מתאבד פלסטיני פיגוע בצעירים שהמתינו מחוץ למועדון הדולפינריום בתל אביב, והרג 21 בני אדם, רובם בני נוער. הפיגוע התרחש במהלך האינתיפאדה השנייה, בתקופה של הסלמה באלימות הישראלית–פלסטינית. הסכסוך הרחב מספק רקע כרונולוגי, אך אינו מסביר או מצדיק את ההחלטה לפגוע באזרחים. הפיגועים בסבארו ובמלון פארק התרחשו מאוחר יותר ולא היו גורמים לפיגוע בדולפינריום.","ar":"في 1 يونيو 2001 نفذ مهاجم فلسطيني تفجيرًا انتحاريًا استهدف شبانًا كانوا ينتظرون خارج ملهى دولفيناريوم في تل أبيب، فقتل 21 شخصًا، معظمهم من المراهقين. وقع التفجير خلال الانتفاضة الثانية في فترة تصاعد العنف الإسرائيلي الفلسطيني. ويوضح الصراع الأوسع التسلسل الزمني، لكنه لا يفسر أو يبرر قرار استهداف المدنيين. وكانت هجمات مطعم سبارو وعيد الفصح لاحقة وليست أسبابًا لتفجير دولفيناريوم.","source":"https://www.britannica.com/topic/intifada"},"Sbarro restaurant bombing":{"he":"ב־9 באוגוסט 2001 פוצץ מחבל מתאבד של חמאס מטען במסעדת סבארו ההומה בירושלים והרג 15 אזרחים, בהם ילדים. הפיגוע התרחש במהלך האינתיפאדה השנייה ולאחר פיגועים קטלניים אחרים, ובהם הפיגוע בדולפינריום ביוני. רצף האירועים אינו מוכיח שפיגוע אחד גרם לאחר, והסכסוך אינו מצדיק פגיעה מכוונת באזרחים. הטבח בליל הסדר התרחש במרץ 2002 ולכן אינו יכול להיות גורם לפיגוע בסבארו.","ar":"في 9 أغسطس 2001 فجّر انتحاري من حماس عبوة ناسفة داخل مطعم سبارو المزدحم في القدس، فقتل 15 مدنيًا بينهم أطفال. وقع الهجوم خلال الانتفاضة الثانية وبعد هجمات دامية أخرى، منها تفجير دولفيناريوم في يونيو. ولا يثبت هذا التسلسل الزمني أن هجومًا تسبب في آخر، كما لا يبرر الصراع الاستهداف المتعمد للمدنيين. وقد وقعت مذبحة عيد الفصح في مارس 2002، ولذلك لا يمكن أن تكون سببًا لتفجير سبارو.","source":"https://www.britannica.com/topic/intifada"}};
const VERIFIED_CHAIN_STEP_TRANSLATIONS={
 "October 7 Hamas-led attack on southern Israel":{
  he:[
   ["ההתנתקות הישראלית מרצועת עזה","רקע רחב","ישראל פינתה את ההתנחלויות ואת כוחותיה הקבועים מתוך הרצועה בשנת 2005; סוגיות השליטה במעברים ובתנועה נותרו במחלוקת."],
   ["השתלטות חמאס על רצועת עזה","רקע רחב","חמאס השתלט על הרצועה ב־2007 לאחר עימותים עם פת״ח, ונוצר פיצול פוליטי וביטחוני בין עזה לגדה המערבית."],
   ["הידוק הסגר על רצועת עזה","רקע רחב","ישראל החמירה את מגבלות המעבר לאחר השתלטות חמאס, וגם מצרים הגבילה את מעבר הגבול. הסגר היה מרכיב מרכזי בעימות המתמשך."],
   ["משבר ירושלים והמלחמה במאי 2021","הסלמה קודמת","בעקבות מתיחות בירושלים שיגרו חמאס וארגונים נוספים רקטות לעבר ישראל, וישראל ביצעה תקיפות נרחבות בעזה."],
   ["החרפת האלימות בגדה המערבית","רקע להסלמה","בשנים 2022–2023 גברו בגדה פשיטות ישראליות, פיגועים פלסטיניים ועימותים חמושים."],
   ["המבצע הישראלי בג׳נין ביולי 2023","הסלמה קודמת","כוחות ישראליים ביצעו מבצע נרחב בג׳נין על רקע התגברות הפעילות החמושה והאלימות בגדה; אין בכך הוכחה שהמבצע גרם למתקפת אוקטובר."],
   ["מתקפת 7 באוקטובר על דרום ישראל","המתקפה הנוכחית","ב־7 באוקטובר 2023 תקפו חמאס וארגונים חמושים נוספים יישובים ובסיסים בישראל, הרגו כ־1,200 בני אדם, רובם אזרחים, וחטפו כ־250 בני ערובה. שום רקע היסטורי אינו מצדיק פגיעה מכוונת באזרחים."],
   ["ישראל פותחת במלחמה נרחבת בעזה","תגובה מיידית","ישראל הכריזה על מלחמה ופתחה במתקפה אווירית ובהמשך קרקעית בעזה; מטרותיה המוצהרות כללו פגיעה ביכולות חמאס והשבת החטופים."]
  ],
  ar:[
   ["الانسحاب الإسرائيلي من قطاع غزة","خلفية أوسع","أخلت إسرائيل المستوطنات وقواتها الدائمة من داخل القطاع عام 2005، وظلت مسائل السيطرة على المعابر والحركة محل نزاع."],
   ["سيطرة حماس على قطاع غزة","خلفية أوسع","سيطرت حماس على القطاع عام 2007 بعد قتال مع فتح، مما عمّق الانقسام السياسي والأمني بين غزة والضفة الغربية."],
   ["تشديد الحصار على قطاع غزة","خلفية أوسع","شدّدت إسرائيل قيود العبور بعد سيطرة حماس، كما قيّدت مصر معبرها الحدودي. وأصبح الحصار عنصرًا رئيسيًا في الصراع المستمر."],
   ["أزمة القدس وحرب مايو 2021","تصعيد سابق","عقب التوترات في القدس أطلقت حماس وفصائل أخرى صواريخ نحو إسرائيل، وشنت إسرائيل ضربات واسعة في غزة."],
   ["تصاعد العنف في الضفة الغربية","سياق التصعيد","شهدت الضفة الغربية في 2022 و2023 زيادة في المداهمات الإسرائيلية والهجمات الفلسطينية والاشتباكات المسلحة."],
   ["العملية الإسرائيلية في جنين في يوليو 2023","تصعيد سابق","نفذت القوات الإسرائيلية عملية واسعة في جنين وسط تصاعد نشاط الجماعات المسلحة والعنف في الضفة؛ ولا يثبت ذلك أن العملية تسببت في هجوم أكتوبر."],
   ["هجوم 7 أكتوبر على جنوب إسرائيل","الهجوم الحالي","في 7 أكتوبر 2023 هاجمت حماس وجماعات مسلحة أخرى بلدات وقواعد في إسرائيل، وقتلت نحو 1200 شخص معظمهم مدنيون، واقتادت نحو 250 رهينة. ولا يبرر أي سياق تاريخي استهداف المدنيين عمدًا."],
   ["إسرائيل تبدأ حربًا واسعة في غزة","رد مباشر","أعلنت إسرائيل الحرب وبدأت حملة جوية ثم برية في غزة، وذكرت أن أهدافها تشمل إضعاف قدرات حماس وإعادة الرهائن."]
  ]
 },
 "Dolphinarium discotheque bombing":{
  he:[
   ["האינתיפאדה השנייה","רקע","מאז ספטמבר 2000 החריפה האלימות הישראלית–פלסטינית, לרבות פיגועים נגד אזרחים ופעולות צבאיות."],
   ["הפיגוע בדולפינריום בתל אביב","הפיגוע הנוכחי","ב־1 ביוני 2001 מחבל מתאבד פלסטיני פוצץ את עצמו ליד מועדון הדולפינריום בתל אביב ורצח 21 בני אדם, רובם בני נוער. אין הצדקה לפגיעה מכוונת באזרחים."]
  ],
  ar:[
   ["الانتفاضة الثانية","خلفية","تصاعد العنف الإسرائيلي الفلسطيني منذ سبتمبر 2000، بما في ذلك هجمات على مدنيين وعمليات عسكرية."],
   ["تفجير ملهى الدولفيناريوم في تل أبيب","الهجوم الحالي","في 1 يونيو 2001 فجّر مهاجم انتحاري فلسطيني نفسه قرب ملهى الدولفيناريوم في تل أبيب وقتل 21 شخصًا، معظمهم من المراهقين. ولا مبرر لاستهداف المدنيين عمدًا."]
  ]
 },
 "Sbarro restaurant bombing":{
  he:[
   ["האינתיפאדה השנייה","רקע","במהלך האינתיפאדה השנייה התרחבו פיגועים נגד אזרחים ופעולות צבאיות במסגרת העימות."],
   ["הפיגוע בדולפינריום","פיגוע קודם","ביוני 2001 נהרגו 21 בני אדם בפיגוע התאבדות ליד מועדון בתל אביב. סמיכות הזמנים אינה מוכיחה שפיגוע אחד גרם לאחר."],
   ["הפיגוע במסעדת סבארו בירושלים","הפיגוע הנוכחי","ב־9 באוגוסט 2001 מחבל מתאבד של חמאס התפוצץ במסעדת סבארו בירושלים ורצח 15 אזרחים, בהם ילדים."]
  ],
  ar:[
   ["الانتفاضة الثانية","خلفية","شهدت الانتفاضة الثانية تصاعد الهجمات على المدنيين والعمليات العسكرية ضمن الصراع."],
   ["تفجير الدولفيناريوم","هجوم سابق","قُتل 21 شخصًا في تفجير انتحاري قرب ملهى في تل أبيب في يونيو 2001. ولا يثبت تقارب التواريخ أن أحد الهجومين تسبب في الآخر."],
   ["تفجير مطعم سبارو في القدس","الهجوم الحالي","في 9 أغسطس 2001 فجّر مهاجم انتحاري من حماس نفسه في مطعم سبارو بالقدس وقتل 15 مدنيًا، بينهم أطفال."]
  ]
 },

 "Gaza ceasefire and hostage-prisoner exchanges":{
  he:[
   ["מתקפת 7 באוקטובר על דרום ישראל","רקע","ב־7 באוקטובר 2023 הרגו חמושים בהובלת חמאס כ־1,200 בני אדם בישראל וחטפו כ־250 בני ערובה לרצועת עזה."],
   ["המלחמה הנרחבת ברצועת עזה","רקע מלחמתי","המערכה הישראלית בעזה גרמה לאבדות רבות, לעקירה המונית ולהרס נרחב. המשא ומתן עסק גם בחטופים, באסירים, בסיוע ובנסיגת כוחות."],
   ["הפסקת האש וחילופי החטופים והאסירים","ההסדר הנוכחי","הפסקת האש נכנסה לתוקף ב־10 באוקטובר 2025. במסגרת השלב הראשון שוחררו חטופים ישראלים ואסירים ועצורים פלסטינים, והחלה היערכות מחדש חלקית של הכוחות הישראליים."],
   ["עזה לאחר הפסקת האש של 2025","התפתחות מאוחרת","למרות ההסכם נמשכו תקיפות ותקריות קטלניות, לצד משבר הומניטרי חריף וקשיים בשיקום ובגישה לסיוע."]
  ],
  ar:[
   ["هجوم 7 أكتوبر على جنوب إسرائيل","خلفية","في 7 أكتوبر 2023 قتل مسلحون بقيادة حماس نحو 1200 شخص في إسرائيل واقتادوا نحو 250 رهينة إلى قطاع غزة."],
   ["الحرب الواسعة في قطاع غزة","سياق الحرب","تسببت الحملة العسكرية الإسرائيلية في غزة في خسائر بشرية كبيرة ونزوح جماعي ودمار واسع. وشملت المفاوضات الرهائن والأسرى والمساعدات وانسحاب القوات."],
   ["وقف إطلاق النار وتبادل الرهائن والأسرى","الاتفاق الحالي","دخل وقف إطلاق النار حيز التنفيذ في 10 أكتوبر 2025. وشملت مرحلته الأولى الإفراج عن رهائن إسرائيليين وأسرى ومعتقلين فلسطينيين وإعادة انتشار جزئية للقوات الإسرائيلية."],
   ["غزة بعد وقف إطلاق النار لعام 2025","تطور لاحق","استمرت رغم الاتفاق ضربات وحوادث دامية إلى جانب أزمة إنسانية حادة وصعوبات في إعادة الإعمار وإيصال المساعدات."]
  ]
 },
 "Gaza after the 2025 ceasefire: continuing strikes and humanitarian crisis":{
  he:[
   ["הפסקת האש וחילופי החטופים והאסירים באוקטובר 2025","רקע","הפסקת האש נכנסה לתוקף ב־10 באוקטובר 2025 ואפשרה שחרור חטופים ואסירים והרחבה מסוימת של פעילות הסיוע."],
   ["עזה לאחר הפסקת האש: תקיפות נמשכות ומשבר הומניטרי","המצב המתמשך","נכון לאוקטובר 2026 דווח על תקיפות ותקריות קטלניות גם לאחר ההסכם. תושבים רבים נותרו עקורים, והגישה למזון, למים, לטיפול רפואי ולשיקום נותרה מוגבלת. הנתונים והמצב עשויים להשתנות."]
  ],
  ar:[
   ["وقف إطلاق النار وتبادل الرهائن والأسرى في أكتوبر 2025","خلفية","دخل وقف إطلاق النار حيز التنفيذ في 10 أكتوبر 2025، وأتاح الإفراج عن رهائن وأسرى وتوسيع بعض عمليات الإغاثة."],
   ["غزة بعد وقف إطلاق النار: استمرار الضربات والأزمة الإنسانية","الوضع المستمر","حتى أكتوبر 2026 وردت تقارير عن ضربات وحوادث دامية رغم الاتفاق. وظل كثير من السكان نازحين، مع قيود على الغذاء والمياه والرعاية الصحية وإعادة الإعمار. وقد تتغير الأرقام والظروف."]
  ]
 },

 "Israel launches large-scale Gaza war after October 7":{
  he:[
   ["מתקפת חמאס בהובלת ארגונים חמושים על דרום ישראל ב־7 באוקטובר","הגורם המיידי","ב־7 באוקטובר 2023 הרגו חמושים בהובלת חמאס כ־1,200 בני אדם בישראל, רובם אזרחים, וחטפו כ־250 בני ערובה לעזה."],
   ["ישראל פותחת במלחמה רחבת היקף ברצועת עזה","התגובה הצבאית הנוכחית","ישראל פתחה בתקיפות אוויריות ובהמשך בפעולה קרקעית נגד חמאס. הלחימה גרמה להרג המוני, לעקירה נרחבת ולהרס קשה ברצועת עזה; הגנה על אזרחים חלה על כל הצדדים."],
   ["הפסקות אש וחילופי חטופים ואסירים","התפתחות מאוחרת","בשלבים שונים הושגו הסדרי הפסקת אש ושחרור חטופים ישראלים ואסירים פלסטינים. כל הסדר צריך להיבחן לפי מועדו ותנאיו."]
  ],
  ar:[
   ["هجوم 7 أكتوبر الذي قادته حماس على جنوب إسرائيل","السبب المباشر","في 7 أكتوبر 2023 قتل مسلحون بقيادة حماس نحو 1200 شخص في إسرائيل، معظمهم مدنيون، واقتادوا نحو 250 رهينة إلى غزة."],
   ["إسرائيل تشن حربًا واسعة في قطاع غزة","الرد العسكري الحالي","بدأت إسرائيل غارات جوية ثم عملية برية ضد حماس. وأسفر القتال عن مقتل أعداد كبيرة ونزوح واسع ودمار شديد في قطاع غزة؛ وحماية المدنيين واجب على جميع الأطراف."],
   ["وقف إطلاق النار وتبادل الرهائن والأسرى","تطور لاحق","جرى التوصل في مراحل مختلفة إلى ترتيبات لوقف إطلاق النار والإفراج عن رهائن إسرائيليين وأسرى فلسطينيين. ويجب تقييم كل اتفاق وفق تاريخه وشروطه."]
  ]
 },
 "Israel–Hezbollah border conflict expands after October 7":{
  he:[
   ["מתקפת 7 באוקטובר על דרום ישראל","רקע מיידי","המתקפה בהובלת חמאס והמלחמה בעזה יצרו משבר אזורי חדש."],
   ["התרחבות העימות בגבול ישראל–לבנון","החזית הנוכחית","ב־8 באוקטובר 2023 החל חיזבאללה לירות לעבר עמדות ישראליות באזור הגבול, וישראל הגיבה בתקיפות. חילופי האש התרחבו, גרמו לנפגעים ולעקירת תושבים משני צדי הגבול."],
   ["הסלמת המלחמה בין ישראל לחיזבאללה בלבנון","התפתחות מאוחרת","בשנת 2024 התרחב העימות לתקיפות ולפעולות צבאיות נרחבות יותר בלבנון ובישראל."]
  ],
  ar:[
   ["هجوم 7 أكتوبر على جنوب إسرائيل","خلفية مباشرة","أدى الهجوم الذي قادته حماس والحرب في غزة إلى أزمة إقليمية جديدة."],
   ["اتساع المواجهة على الحدود الإسرائيلية اللبنانية","الجبهة الحالية","في 8 أكتوبر 2023 بدأ حزب الله إطلاق النار على مواقع إسرائيلية قرب الحدود وردت إسرائيل بضربات. واتسع تبادل النيران وأوقع ضحايا وتسبب في نزوح السكان على جانبي الحدود."],
   ["تصاعد الحرب بين إسرائيل وحزب الله في لبنان","تطور لاحق","اتسع الصراع في عام 2024 إلى ضربات وعمليات عسكرية أكبر في لبنان وإسرائيل."]
  ]
 },
 "Israel–Hezbollah war escalates in Lebanon":{
  he:[
   ["העימות המתמשך בגבול ישראל–לבנון","רקע","מאוקטובר 2023 נמשכו חילופי אש בין חיזבאללה לישראל, לצד פינוי תושבים והרג משני צדי הגבול."],
   ["הסלמת המלחמה בלבנון בשנת 2024","ההסלמה הנוכחית","בספטמבר 2024 התרחבו התקיפות הישראליות בלבנון, ובהמשך החל מבצע קרקעי בדרום המדינה. חיזבאללה המשיך לשגר רקטות לעבר ישראל; אזרחים רבים נפגעו ונעקרו."],
   ["הפסקת האש בין ישראל לחיזבאללה","התפתחות מאוחרת","בסוף נובמבר 2024 נכנס לתוקף הסדר הפסקת אש בתיווך בין־לאומי, אף שהיו בהמשך טענות להפרות ותקריות נוספות."]
  ],
  ar:[
   ["المواجهة المستمرة على الحدود الإسرائيلية اللبنانية","خلفية","استمر تبادل إطلاق النار بين حزب الله وإسرائيل منذ أكتوبر 2023، مع إجلاء سكان وسقوط قتلى على جانبي الحدود."],
   ["تصاعد الحرب في لبنان عام 2024","التصعيد الحالي","توسعت الضربات الإسرائيلية في لبنان خلال سبتمبر 2024، ثم بدأت عملية برية في جنوب البلاد. وواصل حزب الله إطلاق الصواريخ باتجاه إسرائيل؛ وتضرر ونزح عدد كبير من المدنيين."],
   ["وقف إطلاق النار بين إسرائيل وحزب الله","تطور لاحق","دخل ترتيب لوقف إطلاق النار بوساطة دولية حيز التنفيذ في أواخر نوفمبر 2024، مع استمرار اتهامات بخرقه ووقوع حوادث لاحقة."]
  ]
 },

 "Huwara attack and settler rampage":{
  he:[
   ["החרפת האלימות בגדה המערבית","רקע","ב־2022 ובראשית 2023 התגברו פשיטות, עימותים ופיגועים בגדה המערבית, לצד עלייה במספר ההרוגים הפלסטינים."],
   ["הפיגוע בחווארה ופרעות המתנחלים","האירוע הנוכחי","ב־26 בפברואר 2023 ירה תוקף פלסטיני למוות בשני אחים ישראלים ליד חווארה. לאחר מכן תקפו מתנחלים ישראלים פלסטינים ורכוש בעיירה ובסביבתה; פלסטיני אחד נהרג ונגרם נזק נרחב."],
   ["מבצע צבאי ישראלי נרחב במחנה הפליטים ג׳נין","התפתחות מאוחרת","ביולי 2023 פתחה ישראל במבצע נרחב בג׳נין. האירוע בחווארה הוא חלק מהקשר ההסלמה, לא סיבה ישירה מוכחת למבצע."]
  ],
  ar:[
   ["تصاعد العنف في الضفة الغربية","خلفية","ازدادت المداهمات والمواجهات والهجمات في الضفة الغربية خلال 2022 ومطلع 2023، مع ارتفاع عدد القتلى الفلسطينيين."],
   ["هجوم حوارة واعتداءات المستوطنين","الحدث الحالي","في 26 فبراير 2023 قتل مهاجم فلسطيني شقيقين إسرائيليين قرب حوارة. وبعد ذلك هاجم مستوطنون إسرائيليون فلسطينيين وممتلكاتهم في البلدة ومحيطها؛ وقُتل فلسطيني واحد ووقعت أضرار واسعة."],
   ["عملية عسكرية إسرائيلية واسعة في مخيم جنين","تطور لاحق","بدأت إسرائيل عملية واسعة في جنين في يوليو 2023. يُعدّ حدث حوارة جزءًا من سياق التصعيد، وليس سببًا مباشرًا مثبتًا للعملية."]
  ]
 },
 "Large-scale Israeli operation in Jenin refugee camp":{
  he:[
   ["החרפת האלימות בגדה המערבית","רקע","בשנים 2022–2023 התגברו עימותים, פיגועים ומבצעים צבאיים בגדה המערבית."],
   ["הפיגוע בחווארה ופרעות המתנחלים","הקשר קודם","אירועי פברואר 2023 המחישו את ההסלמה והפגיעה באזרחים ישראלים ופלסטינים; הם לא היו עילה ישירה מוכחת למבצע בג׳נין."],
   ["המבצע הישראלי הנרחב במחנה הפליטים ג׳נין","המבצע הנוכחי","ב־3–5 ביולי 2023 ערכה ישראל מבצע צבאי רחב במחנה ג׳נין, בטענה לפגיעה בתשתיות של ארגונים חמושים; במהלך המבצע נהרגו פלסטינים ונגרם נזק רב."],
   ["מתקפת חמאס וארגונים נוספים על דרום ישראל ב־7 באוקטובר","אירוע מאוחר ונפרד","המתקפה באוקטובר 2023 התרחשה מאוחר יותר, אך אין להסיק מהסדר הכרונולוגי שמבצע ג׳נין גרם לה."]
  ],
  ar:[
   ["تصاعد العنف في الضفة الغربية","خلفية","تصاعدت المواجهات والهجمات والعمليات العسكرية في الضفة الغربية خلال عامي 2022 و2023."],
   ["هجوم حوارة واعتداءات المستوطنين","سياق سابق","أظهرت أحداث فبراير 2023 تصاعد العنف ضد مدنيين إسرائيليين وفلسطينيين، ولم تكن ذريعة مباشرة مثبتة لعملية جنين."],
   ["العملية الإسرائيلية الواسعة في مخيم جنين","العملية الحالية","نفذت إسرائيل عملية عسكرية واسعة في مخيم جنين بين 3 و5 يوليو 2023، معلنة استهداف بنى تحتية لجماعات مسلحة؛ وقُتل فلسطينيون وحدث دمار كبير."],
   ["هجوم حماس وجماعات أخرى على جنوب إسرائيل في 7 أكتوبر","حدث لاحق منفصل","وقع هجوم أكتوبر 2023 لاحقًا، لكن التسلسل الزمني وحده لا يعني أن عملية جنين تسببت فيه."]
  ]
 },

 "Operation Protective Edge / 2014 Gaza War":{
  he:[
   ["חטיפתם ורציחתם של שלושה נערים ישראלים","רקע להסלמה","החטיפה והרצח ביוני 2014 הובילו למבצע מעצרים ישראלי בגדה המערבית ולהחרפת המתיחות."],
   ["רצח הנער הפלסטיני מוחמד אבו ח׳דיר","הסלמה נוספת","רציחתו בירושלים ב־2 ביולי בידי קיצונים יהודים עוררה מחאות וזעם. אין לראות ברצח הצדקה לאלימות נוספת."],
   ["מבצע צוק איתן / מלחמת עזה 2014","המלחמה הנוכחית","לאחר ירי רקטות מרצועת עזה ותקיפות ישראליות פתחה ישראל במבצע ב־8 ביולי 2014; המלחמה גרמה לאבדות כבדות, בעיקר ברצועת עזה."]
  ],
  ar:[
   ["اختطاف وقتل ثلاثة مراهقين إسرائيليين","خلفية التصعيد","أدى الاختطاف والقتل في يونيو 2014 إلى حملة اعتقالات إسرائيلية في الضفة الغربية وزيادة التوتر."],
   ["قتل الفتى الفلسطيني محمد أبو خضير","تصعيد إضافي","أثار مقتله على أيدي متطرفين يهود في القدس في 2 يوليو احتجاجات وغضبًا؛ ولا تبرر الجريمة مزيدًا من العنف."],
   ["عملية الجرف الصامد / حرب غزة 2014","الحرب الحالية","بعد إطلاق صواريخ من غزة وضربات إسرائيلية بدأت إسرائيل العملية في 8 يوليو 2014؛ وتسببت الحرب في خسائر بشرية كبيرة، لا سيما في قطاع غزة."]
  ]
 },
 "May 2021 Jerusalem crisis and Israel–Hamas war":{
  he:[
   ["הקמת גדר ההפרדה בגדה המערבית","רקע היסטורי רחב","הקמת המכשול החל ב־2002 משקפת את הסכסוך המתמשך, אך אינה גורם ישיר למשבר מאי 2021."],
   ["מחאות ועימותים בגבול עזה","רקע קודם","מחאות בגבול עזה בשנים 2018–2019 ותגובת הכוחות הישראליים העמיקו מתחים ומחלוקות סביב המצור וזכויות הפלסטינים."],
   ["משבר ירושלים ומלחמת ישראל–חמאס במאי 2021","האירוע הנוכחי","מתחים סביב פינוי משפחות בשייח׳ ג׳ראח, עימותים באל־אקצא ובירושלים וירי רקטות של חמאס לעבר ישראל קדמו לתקיפות ישראליות וללחימה בת 11 ימים במאי 2021."],
   ["החרפת האלימות בגדה המערבית בשנים שלאחר מכן","התפתחות מאוחרת","בשנים הבאות עלו מספר ההרוגים הפלסטינים בגדה; אין לייחס מגמה זו למשבר 2021 לבדו."]
  ],
  ar:[
   ["بناء الجدار الفاصل في الضفة الغربية","خلفية تاريخية أوسع","يعكس بناء الحاجز منذ عام 2002 الصراع المستمر، لكنه ليس سببًا مباشرًا لأزمة مايو 2021."],
   ["احتجاجات ومواجهات حدود غزة","خلفية سابقة","عمّقت احتجاجات حدود غزة في 2018–2019 ورد القوات الإسرائيلية التوترات والخلافات بشأن الحصار والحقوق الفلسطينية."],
   ["أزمة القدس وحرب إسرائيل وحماس في مايو 2021","الحدث الحالي","سبقت القتال توترات بشأن إخلاء عائلات في الشيخ جراح ومواجهات في الأقصى والقدس وإطلاق حماس صواريخ على إسرائيل، أعقبته ضربات إسرائيلية وقتال استمر 11 يومًا في مايو 2021."],
   ["تصاعد العنف في الضفة الغربية في السنوات اللاحقة","تطور لاحق","ارتفع عدد القتلى الفلسطينيين في الضفة الغربية في السنوات التالية؛ ولا يمكن إرجاع هذا الاتجاه إلى أزمة 2021 وحدها."]
  ]
 },

 "Operation Pillar of Defense / November Gaza conflict":{
  he:[
   ["הידוק הסגר על רצועת עזה","רקע מתמשך","הגבלות התנועה והסחר סביב עזה, ירי רקטות ותקיפות ישראליות היו חלק מן העימות המתמשך לאחר 2007."],
   ["מבצע עמוד ענן / העימות בנובמבר 2012","העימות הנוכחי","לאחר סבב הסלמה פתחה ישראל במבצע ב־14 בנובמבר 2012 וחיסלה את אחמד ג׳עברי, בכיר בזרוע הצבאית של חמאס. ירי רקטות ותקיפות אוויריות נמשכו עד להפסקת אש בתיווך מצרים ב־21 בנובמבר."],
   ["מבצע צוק איתן / מלחמת עזה 2014","התפתחות מאוחרת","מלחמת 2014 פרצה בהקשר של מתיחות מחודשת ואירועים נוספים; היא לא הייתה תוצאה ישירה ובלעדית של עימות 2012."]
  ],
  ar:[
   ["تشديد الحصار على قطاع غزة","خلفية مستمرة","كانت القيود على الحركة والتجارة حول غزة وإطلاق الصواريخ والضربات الإسرائيلية جزءًا من الصراع المستمر بعد عام 2007."],
   ["عملية عمود السحاب / مواجهة نوفمبر 2012","المواجهة الحالية","بعد جولة من التصعيد بدأت إسرائيل العملية في 14 نوفمبر 2012 باغتيال أحمد الجعبري، القيادي في الجناح العسكري لحماس. واستمر إطلاق الصواريخ والغارات حتى وقف إطلاق النار بوساطة مصرية في 21 نوفمبر."],
   ["عملية الجرف الصامد / حرب غزة 2014","تطور لاحق","اندلعت حرب 2014 في سياق توترات متجددة وأحداث إضافية؛ ولم تكن نتيجة مباشرة ووحيدة لمواجهة 2012."]
  ]
 },
 "Kidnapping and murder of three Israeli teenagers":{
  he:[
   ["חטיפתם ורציחתם של שלושה נערים ישראלים","הפיגוע הנוכחי","שלושת הנערים נחטפו בגדה המערבית ב־12 ביוני 2014 ונרצחו. גופותיהם נמצאו ב־30 ביוני. ישראל ייחסה את המעשה לפעילי חמאס; חמאס הכחיש בתחילה מעורבות הנהגתו."],
   ["רצח הנער הפלסטיני מוחמד אבו ח׳דיר","פשע נקמה שבא לאחר מכן","ב־2 ביולי 2014 חטפו ורצחו קיצונים יהודים את מוחמד אבו ח׳דיר בירושלים כמעשה נקמה; אין בכך הצדקה לפגיעה באף אזרח."],
   ["מבצע צוק איתן / מלחמת עזה 2014","הסלמה מאוחרת","המלחמה החלה ביולי לאחר שורת הסלמות, לרבות מעצרים בגדה, ירי רקטות ותקיפות ישראליות; לא היה לה גורם יחיד."]
  ],
  ar:[
   ["اختطاف وقتل ثلاثة مراهقين إسرائيليين","الهجوم الحالي","اختُطف ثلاثة مراهقين إسرائيليين في الضفة الغربية في 12 يونيو 2014 وقُتلوا، وعُثر على جثثهم في 30 يونيو. نسبت إسرائيل العملية إلى عناصر من حماس، بينما نفت قيادة الحركة في البداية تورطها."],
   ["قتل الفتى الفلسطيني محمد أبو خضير","جريمة انتقامية لاحقة","في 2 يوليو 2014 اختطف متطرفون يهود محمد أبو خضير وقتلوه في القدس انتقامًا؛ ولا يبرر ذلك الاعتداء على أي مدني."],
   ["عملية الجرف الصامد / حرب غزة 2014","تصعيد لاحق","بدأت الحرب في يوليو بعد سلسلة من التصعيد شملت اعتقالات في الضفة وإطلاق صواريخ وضربات إسرائيلية؛ ولم يكن لها سبب واحد."]
  ]
 },
 "Murder of Palestinian teenager Mohammed Abu Khdeir":{
  he:[
   ["חטיפתם ורציחתם של שלושה נערים ישראלים","רקע מיידי","לאחר חטיפתם ורציחתם של שלושה נערים ישראלים ביוני 2014 גברה המתיחות והופיעו קריאות לנקמה."],
   ["רצח מוחמד אבו ח׳דיר","הרצח הנוכחי","ב־2 ביולי 2014 חטפו ורצחו קיצונים יהודים את הנער הפלסטיני מוחמד אבו ח׳דיר בירושלים; הרצח הוגדר כמעשה נקמה."],
   ["מבצע צוק איתן / מלחמת עזה 2014","הסלמה מאוחרת","העימות התרחב למלחמה ביולי 2014 לאחר אירועים נוספים וירי רקטות ותקיפות ישראליות; אין לייחס את המלחמה לרצח זה בלבד."]
  ],
  ar:[
   ["اختطاف وقتل ثلاثة مراهقين إسرائيليين","خلفية مباشرة","بعد اختطاف ثلاثة مراهقين إسرائيليين وقتلهم في يونيو 2014 تصاعد التوتر وظهرت دعوات للانتقام."],
   ["قتل محمد أبو خضير","جريمة القتل الحالية","في 2 يوليو 2014 اختطف متطرفون يهود الفتى الفلسطيني محمد أبو خضير وقتلوه في القدس؛ ووصفت الجريمة بأنها انتقامية."],
   ["عملية الجرف الصامد / حرب غزة 2014","تصعيد لاحق","اتسع الصراع إلى حرب في يوليو 2014 بعد أحداث أخرى وإطلاق صواريخ وضربات إسرائيلية؛ ولا يمكن رد الحرب إلى جريمة القتل هذه وحدها."]
  ]
 },

 "Escalating rocket fire and Israeli strikes around Gaza":{
  he:[
   ["הידוק הסגר על רצועת עזה","רקע","לאחר השתלטות חמאס על עזה בשנת 2007 החמירו ישראל ומצרים הגבלות מעבר, על רקע עימותים וחששות ביטחוניים."],
   ["הסלמה בירי רקטות ובתקיפות ישראליות סביב עזה","ההסלמה הנוכחית","ירי רקטות לעבר יישובים בישראל ופעולות צבאיות ישראליות נמשכו. רגיעה בתיווך מצרים ביוני 2008 הפחיתה מאוד את האלימות, אך פשיטה ישראלית בעזה ב־4 בנובמבר וחידוש ירי הרקטות האיצו את קריסתה."],
   ["מבצע עופרת יצוקה / מלחמת עזה 2008–2009","התפתחות מאוחרת","ישראל פתחה במתקפה נרחבת בעזה ב־27 בדצמבר 2008 לאחר קריסת הרגיעה והתגברות ירי הרקטות."]
  ],
  ar:[
   ["تشديد الحصار على قطاع غزة","خلفية","بعد سيطرة حماس على غزة عام 2007 شددت إسرائيل ومصر القيود على المعابر وسط الصراع والمخاوف الأمنية."],
   ["تصاعد إطلاق الصواريخ والضربات الإسرائيلية حول غزة","التصعيد الحالي","استمر إطلاق الصواريخ على بلدات إسرائيلية والعمليات العسكرية الإسرائيلية. خفّضت تهدئة بوساطة مصرية في يونيو 2008 العنف كثيرًا، لكن غارة إسرائيلية داخل غزة في 4 نوفمبر وتجدد إطلاق الصواريخ سرّعا انهيارها."],
   ["عملية الرصاص المصبوب / حرب غزة 2008–2009","تطور لاحق","بدأت إسرائيل هجومًا واسعًا على غزة في 27 ديسمبر 2008 بعد انهيار التهدئة وتصاعد إطلاق الصواريخ."]
  ]
 },
 "Operation Cast Lead / 2008–09 Gaza War":{
  he:[
   ["ההתנתקות מרצועת עזה","רקע ארוך טווח","ישראל פינתה את יישוביה ואת כוחותיה הקבועים מתוך רצועת עזה בשנת 2005, אך השליטה במעברים ובתנועה נותרה מוקד מחלוקת."],
   ["השתלטות חמאס על רצועת עזה","רקע פוליטי","חמאס השתלט על עזה ביוני 2007 לאחר לחימה עם פת״ח."],
   ["הידוק הסגר על עזה","רקע מבני","ישראל החמירה את מגבלות המעבר והסחר אחרי השתלטות חמאס; גם מצרים הגבילה את מעבר רפיח. המצב ההומניטרי הידרדר."],
   ["ירי רקטות ותקיפות ישראליות סביב עזה","הסלמה מיידית","רגיעה שהחלה ביוני 2008 צמצמה מאוד את הלחימה. פשיטה ישראלית בעזה ב־4 בנובמבר וחידוש ירי הרקטות האיצו את קריסתה בדצמבר."],
   ["מבצע עופרת יצוקה / מלחמת עזה 2008–2009","המלחמה הנוכחית","ישראל פתחה בתקיפות נרחבות ב־27 בדצמבר 2008, בנימוק של עצירת ירי הרקטות; הלחימה גרמה לאבדות כבדות ולפגיעה נרחבת באזרחים בעזה."]
  ],
  ar:[
   ["الانسحاب الإسرائيلي من قطاع غزة","خلفية بعيدة المدى","أخلت إسرائيل مستوطناتها وقواتها الدائمة من داخل قطاع غزة عام 2005، لكن السيطرة على المعابر والحركة ظلت محل نزاع."],
   ["سيطرة حماس على قطاع غزة","خلفية سياسية","سيطرت حماس على غزة في يونيو 2007 بعد قتال مع فتح."],
   ["تشديد الحصار على غزة","خلفية بنيوية","شددت إسرائيل قيود الحركة والتجارة بعد سيطرة حماس، كما قيّدت مصر معبر رفح، وتدهورت الظروف الإنسانية."],
   ["إطلاق الصواريخ والضربات الإسرائيلية حول غزة","تصعيد مباشر","خفّضت تهدئة بدأت في يونيو 2008 القتال بشدة. وسرّعت غارة إسرائيلية داخل غزة في 4 نوفمبر وتجدد إطلاق الصواريخ انهيار التهدئة في ديسمبر."],
   ["عملية الرصاص المصبوب / حرب غزة 2008–2009","الحرب الحالية","بدأت إسرائيل ضربات واسعة في 27 ديسمبر 2008 معللة ذلك بوقف إطلاق الصواريخ، وتسبب القتال في خسائر بشرية جسيمة وأضرار واسعة للمدنيين في غزة."]
  ]
 },

 "Gilad Shalit captured in Gaza border attack":{
  he:[
   ["ההתנתקות מרצועת עזה","רקע","ישראל פינתה את יישוביה ואת כוחותיה הקבועים מתוך רצועת עזה בשנת 2005, אך המשיכה לשלוט בגבולות ובמעברים מרכזיים."],
   ["ניצחון חמאס בבחירות למועצה המחוקקת הפלסטינית","רקע פוליטי","חמאס זכה ברוב המושבים בבחירות בינואר 2006; המתיחות הפנים־פלסטינית והעימות עם ישראל נמשכו."],
   ["חטיפת גלעד שליט בפשיטה בגבול עזה","התקיפה הנוכחית","ב־25 ביוני 2006 תקפו חמושים פלסטינים עמדה צבאית ליד כרם שלום, הרגו שני חיילים ישראלים וחטפו את גלעד שליט לעזה."],
   ["עימותי חמאס–פת״ח והשתלטות חמאס על עזה","התפתחות מאוחרת","העימות הפנים־פלסטיני החריף וביוני 2007 השתלט חמאס על הרצועה; אין לראות בכך תוצאה ישירה ובלעדית של חטיפת שליט."]
  ],
  ar:[
   ["الانسحاب الإسرائيلي من قطاع غزة","خلفية","أخلت إسرائيل مستوطناتها وقواتها الدائمة من داخل قطاع غزة عام 2005، مع استمرار سيطرتها على حدود ومعابر رئيسية."],
   ["فوز حماس في الانتخابات التشريعية الفلسطينية","خلفية سياسية","حصلت حماس على أغلبية المقاعد في انتخابات يناير 2006، واستمرت التوترات الفلسطينية الداخلية والصراع مع إسرائيل."],
   ["أسر جلعاد شاليط في هجوم عند حدود غزة","الهجوم الحالي","في 25 يونيو 2006 هاجم مسلحون فلسطينيون موقعًا عسكريًا قرب كرم أبو سالم، وقتلوا جنديين إسرائيليين وأسروا جلعاد شاليط ونقلوه إلى غزة."],
   ["الاقتتال بين حماس وفتح وسيطرة حماس على غزة","تطور لاحق","اشتد الصراع الفلسطيني الداخلي وسيطرت حماس على القطاع في يونيو 2007؛ ولا يصح اعتباره نتيجة مباشرة ووحيدة لأسر شاليط."]
  ]
 },
 "Hamas–Fatah fighting and Hamas takeover of Gaza":{
  he:[
   ["ההתנתקות מרצועת עזה","רקע","בשנת 2005 הוציאה ישראל את יישוביה ואת כוחותיה הקבועים מתוך רצועת עזה."],
   ["ניצחון חמאס בבחירות הפלסטיניות","רקע פוליטי","חמאס זכה ברוב המושבים בבחירות למועצה המחוקקת בינואר 2006; מחלוקות על סמכויות וכוחות ביטחון החריפו."],
   ["עימותי חמאס–פת״ח והשתלטות חמאס על עזה","האירוע הנוכחי","לאחר חודשים של עימותים והסכם אחדות שלא החזיק מעמד, השתלט חמאס בכוח על רצועת עזה ביוני 2007."],
   ["הידוק הסגר הישראלי על עזה","התפתחות מאוחרת","ישראל החמירה את מגבלות המעבר והסחר לאחר השתלטות חמאס; גם מצרים הגבילה את מעבר רפיח."],
   ["ירי רקטות ותקיפות ישראליות סביב עזה","הסלמה מאוחרת","ירי רקטות מרצועת עזה ותקיפות ישראליות תרמו לסבבי אלימות נוספים."]
  ],
  ar:[
   ["الانسحاب الإسرائيلي من قطاع غزة","خلفية","أخرجت إسرائيل مستوطناتها وقواتها الدائمة من داخل قطاع غزة عام 2005."],
   ["فوز حماس في الانتخابات الفلسطينية","خلفية سياسية","فازت حماس بأغلبية مقاعد المجلس التشريعي في يناير 2006، وتفاقمت الخلافات على السلطة والأجهزة الأمنية."],
   ["الاقتتال بين حماس وفتح وسيطرة حماس على غزة","الحدث الحالي","بعد أشهر من الاشتباكات وفشل اتفاق الوحدة، سيطرت حماس بالقوة على قطاع غزة في يونيو 2007."],
   ["تشديد الحصار الإسرائيلي على غزة","تطور لاحق","شدّدت إسرائيل القيود على الحركة والتجارة بعد سيطرة حماس، كما قيّدت مصر العبور عبر رفح."],
   ["إطلاق الصواريخ والضربات الإسرائيلية حول غزة","تصعيد لاحق","أسهم إطلاق الصواريخ من غزة والضربات الإسرائيلية في جولات أخرى من العنف."]
  ]
 },
 "Israel tightens blockade of the Gaza Strip after Hamas takeover":{
  he:[
   ["ניצחון חמאס בבחירות הפלסטיניות","רקע פוליטי","ניצחון חמאס בבחירות 2006 החריף את המחלוקות הפוליטיות ואת המשבר ביחסים עם ישראל וגורמים בין־לאומיים."],
   ["השתלטות חמאס על רצועת עזה","גורם מיידי","ביוני 2007 השתלט חמאס על עזה לאחר לחימה עם פת״ח."],
   ["הידוק הסגר על רצועת עזה","המדיניות הנוכחית","ישראל החמירה את הגבלות המעבר והסחר לאחר ההשתלטות, בנימוקים ביטחוניים; ההגבלות פגעו קשות גם בחיי האזרחים. מצרים הגבילה את מעבר רפיח."],
   ["ירי רקטות ותקיפות ישראליות","הסלמה מתמשכת","ירי רקטות ותקיפות צבאיות נמשכו על רקע הסגר והעימות בין הצדדים."],
   ["מבצע עופרת יצוקה / מלחמת עזה 2008–2009","התפתחות מאוחרת","בדצמבר 2008 פתחה ישראל במתקפה רחבת היקף לאחר קריסת הרגיעה והתגברות ירי הרקטות."]
  ],
  ar:[
   ["فوز حماس في الانتخابات الفلسطينية","خلفية سياسية","فاقم فوز حماس في انتخابات 2006 الانقسام السياسي والأزمة في العلاقات مع إسرائيل وأطراف دولية."],
   ["سيطرة حماس على قطاع غزة","عامل مباشر","سيطرت حماس على غزة في يونيو 2007 بعد قتال مع فتح."],
   ["تشديد الحصار على قطاع غزة","السياسة الحالية","شدّدت إسرائيل القيود على الحركة والتجارة بعد سيطرة حماس لأسباب أمنية معلنة، وأثرت القيود بشدة في حياة المدنيين. وقيّدت مصر معبر رفح."],
   ["إطلاق الصواريخ والضربات الإسرائيلية","تصعيد مستمر","استمر إطلاق الصواريخ والعمليات العسكرية في ظل الحصار والصراع بين الأطراف."],
   ["عملية الرصاص المصبوب / حرب غزة 2008–2009","تطور لاحق","شنّت إسرائيل هجومًا واسعًا في ديسمبر 2008 بعد انهيار التهدئة وتصاعد إطلاق الصواريخ."]
  ]
 },

 "Passover massacre":{
  he:[
   ["האינתיפאדה השנייה","רקע","גל האלימות הישראלי–פלסטיני שהחל בשנת 2000 כלל פיגועים נגד אזרחים ופעולות צבאיות."],
   ["הפיגוע במסעדת סבארו","הסלמה קודמת","באוגוסט 2001 מחבל מתאבד רצח אזרחים במסעדת סבארו בירושלים."],
   ["הפיגוע במלון פארק בליל הסדר","הפיגוע הנוכחי","ב־27 במרץ 2002 פיגוע התאבדות במלון פארק בנתניה הרג 30 בני אדם; חמאס קיבל אחריות."],
   ["מבצע חומת מגן","תגובה צבאית שבאה לאחר מכן","בסוף מרץ 2002 פתחה ישראל במבצע צבאי נרחב בגדה המערבית בעקבות גל הפיגועים, ובהם הפיגוע בנתניה."],
   ["תחילת הקמת גדר ההפרדה בגדה המערבית","התפתחות מאוחרת","ישראל החלה בהקמת המכשול בשנת 2002 בנימוק ביטחוני; התוואי והשלכותיו על פלסטינים עוררו מחלוקת משפטית ומדינית."]
  ],
  ar:[
   ["الانتفاضة الثانية","خلفية","شملت موجة العنف الإسرائيلي الفلسطيني التي بدأت عام 2000 هجمات ضد المدنيين وعمليات عسكرية."],
   ["تفجير مطعم سبارو","تصعيد سابق","قتل تفجير انتحاري مدنيين في مطعم سبارو بالقدس في أغسطس 2001."],
   ["تفجير فندق بارك خلال عيد الفصح اليهودي","الهجوم الحالي","في 27 مارس 2002 أسفر تفجير انتحاري في فندق بارك بمدينة نتانيا عن مقتل 30 شخصًا، وأعلنت حماس مسؤوليتها."],
   ["عملية السور الواقي","رد عسكري لاحق","بدأت إسرائيل عملية عسكرية واسعة في الضفة الغربية أواخر مارس 2002 عقب موجة تفجيرات، ومنها هجوم نتانيا."],
   ["بدء بناء الجدار الفاصل في الضفة الغربية","تطور لاحق","بدأت إسرائيل بناء الحاجز عام 2002 لأسباب أمنية معلنة، وأثار مساره وآثاره على الفلسطينيين نزاعًا قانونيًا وسياسيًا."]
  ]
 },
 "Operation Defensive Shield":{
  he:[
   ["האינתיפאדה השנייה","רקע","במהלך האינתיפאדה השנייה התרחשו פיגועים קטלניים ופעולות צבאיות ישראליות."],
   ["הפיגוע במלון פארק","הסלמה מיידית","הפיגוע בנתניה ב־27 במרץ 2002, שבו נהרגו 30 בני אדם, היה גורם מרכזי בהחלטה על המבצע."],
   ["מבצע חומת מגן","המבצע הנוכחי","ישראל פתחה במבצע נרחב בגדה המערבית ב־29 במרץ 2002."],
   ["הקמת גדר ההפרדה","התפתחות מאוחרת","ישראל החלה בהקמת המכשול בשנת 2002 כחלק ממדיניות הביטחון שלה; התוואי נותר שנוי במחלוקת."]
  ],
  ar:[
   ["الانتفاضة الثانية","خلفية","شهدت الانتفاضة الثانية تفجيرات دامية وعمليات عسكرية إسرائيلية."],
   ["تفجير فندق بارك","تصعيد مباشر","كان هجوم نتانيا في 27 مارس 2002، الذي قتل 30 شخصًا، عاملًا رئيسيًا في قرار شن العملية."],
   ["عملية السور الواقي","العملية الحالية","بدأت إسرائيل عملية عسكرية واسعة في الضفة الغربية في 29 مارس 2002."],
   ["بناء الجدار الفاصل","تطور لاحق","بدأت إسرائيل بناء الحاجز عام 2002 ضمن سياستها الأمنية، وظل مساره محل نزاع."]
  ]
 },
 "Construction of the West Bank barrier begins":{
  he:[
   ["האינתיפאדה השנייה","רקע","פיגועים נגד אזרחים בישראל במהלך האינתיפאדה השנייה הגבירו את הדרישה הציבורית לאמצעי הגנה."],
   ["הפיגוע במלון פארק","הסלמה קודמת","הפיגוע הקטלני בנתניה במרץ 2002 היה חלק מגל הפיגועים שהשפיע על החלטות הביטחון."],
   ["מבצע חומת מגן","רקע ביטחוני","במרץ 2002 פתחה ישראל במבצע נרחב בגדה המערבית."],
   ["תחילת הקמת גדר ההפרדה","המדיניות הנוכחית","בשנת 2002 החלה ישראל בהקמת המכשול. ישראל הציגה אותו כאמצעי למניעת פיגועים; חלקים מתוואיו מעבר לקו הירוק עוררו ביקורת משפטית והומניטרית."]
  ],
  ar:[
   ["الانتفاضة الثانية","خلفية","زادت الهجمات ضد المدنيين في إسرائيل خلال الانتفاضة الثانية المطالب بإجراءات حماية."],
   ["تفجير فندق بارك","تصعيد سابق","كان تفجير نتانيا الدامي في مارس 2002 ضمن موجة الهجمات التي أثرت في القرارات الأمنية."],
   ["عملية السور الواقي","خلفية أمنية","بدأت إسرائيل عملية عسكرية واسعة في الضفة الغربية في مارس 2002."],
   ["بدء بناء الجدار الفاصل","السياسة الحالية","بدأت إسرائيل بناء الحاجز عام 2002 وقدّمته بوصفه وسيلة لمنع الهجمات؛ وأثار مرور أجزاء منه وراء الخط الأخضر انتقادات قانونية وإنسانية."]
  ]
 },

 "Second Lebanon War":{
  he:[
   ["נסיגת ישראל מדרום לבנון","רקע","ישראל הסיגה את כוחותיה מדרום לבנון בשנת 2000."],
   ["עימותי גבול בין חזבאללה לישראל","הסלמה","תקריות לאורך הגבול ומחלוקות על אסירים ועל שטחים, ובהם חוות שבעא, נמשכו לאחר הנסיגה."],
   ["פשיטת חזבאללה מעבר לגבול ביולי 2006","גורם מיידי להתפרצות","ב־12 ביולי 2006 הרגו לוחמי חזבאללה חיילים ישראלים וחטפו שניים נוספים בפשיטה מעבר לגבול."],
   ["מלחמת לבנון השנייה","האירוע הנוכחי","בעקבות הפשיטה התפתחה לחימה נרחבת בין ישראל לחזבאללה."]
  ],
  ar:[
   ["انسحاب إسرائيل من جنوب لبنان","خلفية","سحبت إسرائيل قواتها من جنوب لبنان عام 2000."],
   ["اشتباكات حدودية بين حزب الله وإسرائيل","تصعيد","استمرت الحوادث عبر الحدود والخلافات بشأن الأسرى والأراضي، ومنها مزارع شبعا، بعد الانسحاب."],
   ["عملية حزب الله عبر الحدود في يوليو 2006","الشرارة المباشرة","في 12 يوليو 2006 قتل مقاتلو حزب الله جنودًا إسرائيليين وأسروا اثنين آخرين خلال عملية عبر الحدود."],
   ["حرب لبنان الثانية","الحدث الحالي","أعقبت العملية مواجهات واسعة النطاق بين إسرائيل وحزب الله."]
  ]
 },

 "Second Intifada":{
  he:[
   ["הסכם אוסלו וההכרה ההדדית בין ישראל לאש״ף","רקע","תהליך אוסלו דחה את ההכרעה בסוגיות מרכזיות, ובהן גבולות, התנחלויות, פליטים וירושלים."],
   ["פסגת קמפ דייוויד מסתיימת ללא הסכם קבע","מבוי סתום מדיני","פסגת יולי 2000 הסתיימה ללא הסכם סופי בין ישראל לפלסטינים."],
   ["אריאל שרון מבקר בהר הבית / אל־חרם א־שריף","מוקד הסלמה מיידי","ביקורו ב־28 בספטמבר 2000 לווה בהמשך במחאות ובעימותים קטלניים; מידת התכנון המוקדם של ההתקוממות נתונה במחלוקת מחקרית."],
   ["האינתיפאדה השנייה","האירוע הנוכחי","מסוף ספטמבר 2000 החריפו ההתקוממות והאלימות הקשה בין ישראלים לפלסטינים."]
  ],
  ar:[
   ["اتفاق أوسلو والاعتراف المتبادل بين إسرائيل ومنظمة التحرير الفلسطينية","خلفية","أرجأت عملية أوسلو البت في قضايا أساسية منها الحدود والمستوطنات واللاجئون والقدس."],
   ["قمة كامب ديفيد تنتهي دون اتفاق نهائي","جمود دبلوماسي","انتهت قمة يوليو 2000 دون التوصل إلى اتفاق نهائي بين الإسرائيليين والفلسطينيين."],
   ["أريئيل شارون يزور الحرم القدسي الشريف / جبل الهيكل","بؤرة تصعيد مباشرة","أعقبت زيارة 28 سبتمبر 2000 احتجاجات ومواجهات دامية؛ ولا يزال مدى التخطيط المسبق للانتفاضة موضع خلاف بين الباحثين."],
   ["الانتفاضة الثانية","الحدث الحالي","تصاعدت الانتفاضة وأعمال العنف الشديدة بين الإسرائيليين والفلسطينيين ابتداءً من أواخر سبتمبر 2000."]
  ]
 },

 "Oslo Accord and mutual Israel–PLO recognition":{
  he:[
   ["האינתיפאדה הראשונה","רקע","ההתקוממות הגבירה את תשומת הלב הבין־לאומית לסכסוך הישראלי–פלסטיני."],
   ["ועידת השלום במדריד","רקע דיפלומטי","הוועידה בשנת 1991 פתחה מסגרת חדשה למשא ומתן מדיני."],
   ["השיחות החשאיות בין ישראל לאש״ף בנורווגיה","משא ומתן","שיחות בערוץ לא רשמי הובילו להכרה הדדית ולגיבוש הצהרת העקרונות."],
   ["הסכם אוסלו וההכרה ההדדית בין ישראל לאש״ף","האירוע הנוכחי","ישראל ואש״ף החליפו מכתבי הכרה וחתמו על הצהרת העקרונות בוושינגטון בספטמבר 1993. זה לא היה הסכם שלום סופי."]
  ],
  ar:[
   ["الانتفاضة الأولى","خلفية","زادت الانتفاضة الاهتمام الدولي بالصراع الإسرائيلي الفلسطيني."],
   ["مؤتمر مدريد للسلام","خلفية دبلوماسية","فتح مؤتمر عام 1991 إطارًا جديدًا للمفاوضات السياسية."],
   ["المحادثات السرية بين إسرائيل ومنظمة التحرير الفلسطينية في النرويج","مفاوضات","أسفرت المباحثات غير العلنية عن الاعتراف المتبادل وصياغة إعلان المبادئ."],
   ["اتفاق أوسلو والاعتراف المتبادل بين إسرائيل ومنظمة التحرير الفلسطينية","الحدث الحالي","تبادلت إسرائيل ومنظمة التحرير رسائل الاعتراف ووقعتا إعلان المبادئ في واشنطن في سبتمبر 1993. ولم يكن ذلك معاهدة سلام نهائية."]
  ]
 },

 "First Intifada":{
  he:[
   ["מלחמת ששת הימים","רקע ארוך טווח","במלחמת 1967 כבשה ישראל את הגדה המערבית, מזרח ירושלים ורצועת עזה."],
   ["כיבוש, התנחלויות ומגבלות כלכליות","רקע מבני","במשך שני עשורים חיו פלסטינים תחת ממשל צבאי, מחלוקות על קרקעות ומגבלות שונות."],
   ["תאונת הדרכים והמחאות בעזה בדצמבר 1987","גורם מיידי להתפרצות","ב־8 בדצמבר נהרגו ארבעה פועלים פלסטינים בתאונה שבה היה מעורב כלי רכב ישראלי. לאחריה פרצו מחאות; נפוצו שמועות שהתאונה הייתה מכוונת, אך כוונה כזאת לא הוכחה."],
   ["האינתיפאדה הראשונה","האירוע הנוכחי","ההתקוממות החלה בדצמבר 1987 והתפשטה ברחבי השטחים הכבושים."]
  ],
  ar:[
   ["حرب الأيام الستة","خلفية بعيدة المدى","احتلت إسرائيل الضفة الغربية والقدس الشرقية وقطاع غزة في حرب عام 1967."],
   ["الاحتلال والمستوطنات والقيود الاقتصادية","خلفية بنيوية","عاش الفلسطينيون على مدى عقدين في ظل الحكم العسكري ونزاعات الأراضي وقيود متعددة."],
   ["حادث السير واحتجاجات غزة في ديسمبر 1987","شرارة مباشرة","قُتل أربعة عمال فلسطينيين في 8 ديسمبر في حادث سير شاركت فيه مركبة إسرائيلية. أعقب الحادث اندلاع احتجاجات وانتشرت شائعات بأنه كان متعمدًا، لكن هذا القصد لم يثبت."],
   ["الانتفاضة الأولى","الحدث الحالي","بدأت الانتفاضة في ديسمبر 1987 وامتدت إلى أنحاء الأراضي المحتلة."]
  ]
 },

 "1982 Lebanon War":{
  he:[
   ["הארגונים הפלסטיניים החמושים מתבססים בלבנון","רקע","לאחר גירושם מירדן הרחיבו ארגוני אש״ף את נוכחותם הצבאית בלבנון."],
   ["מלחמת האזרחים בלבנון","רקע אזורי","מלחמת האזרחים בלבנון והתערבות גורמים זרים ערערו את היציבות באזור הגבול."],
   ["אלימות חוצת גבול בין ישראל לאש״ף","הסלמה","תקיפות ופעולות תגמול נמשכו גם בתקופת הפסקת האש של 1981."],
   ["ניסיון ההתנקשות בשגריר ישראל בלונדון","עילה מיידית מוצהרת","ארגון אבו נידאל ביצע את ניסיון ההתנקשות; הוא היה עוין לאש״ף ולא פעל מטעמו, אף שישראל הסתמכה על האירוע לפני הפלישה."],
   ["מלחמת לבנון הראשונה (1982)","האירוע הנוכחי","ישראל פלשה ללבנון ביוני 1982."]
  ],
  ar:[
   ["انتقال الجماعات الفلسطينية المسلحة إلى لبنان","خلفية","وسّعت فصائل منظمة التحرير الفلسطينية وجودها العسكري في لبنان بعد إخراجها من الأردن."],
   ["الحرب الأهلية اللبنانية","خلفية إقليمية","أدت الحرب الأهلية في لبنان والتدخلات الخارجية إلى زعزعة الاستقرار في المنطقة الحدودية."],
   ["العنف عبر الحدود بين إسرائيل ومنظمة التحرير الفلسطينية","تصعيد","استمرت الهجمات والعمليات الانتقامية رغم وقف إطلاق النار عام 1981."],
   ["محاولة اغتيال السفير الإسرائيلي في لندن","الذريعة المباشرة المعلنة","نفّذ تنظيم أبو نضال محاولة الاغتيال، وكان معاديًا لمنظمة التحرير الفلسطينية ولم يعمل نيابة عنها، رغم أن إسرائيل استندت إلى الحادث قبل الغزو."],
   ["حرب لبنان عام 1982","الحدث الحالي","اجتاحت إسرائيل لبنان في يونيو 1982."]
  ]
 },

 "Yom Kippur / October War":{
  he:[
   ["מלחמת ששת הימים","רקע ארוך טווח","בעקבות מלחמת 1967 החזיקה ישראל בחצי האי סיני וברמת הגולן, והסכסוכים הטריטוריאליים נותרו בלתי פתורים."],
   ["מלחמת ההתשה לאורך תעלת סואץ","הסלמה קודמת","מצרים וישראל ניהלו לחימה לאורך תעלת סואץ בשנים 1969–1970."],
   ["קיפאון מדיני לאחר 1967","רקע דיפלומטי","המגעים המדיניים לא הניבו הסדרים טריטוריאליים שהיו מקובלים על הצדדים."],
   ["מלחמת יום הכיפורים / מלחמת אוקטובר","האירוע הנוכחי","מצרים וסוריה פתחו במתקפות מתואמות ב־6 באוקטובר 1973."]
  ],
  ar:[
   ["حرب الأيام الستة","خلفية بعيدة المدى","بعد حرب 1967 أصبحت شبه جزيرة سيناء وهضبة الجولان تحت الاحتلال الإسرائيلي، وبقيت النزاعات الإقليمية دون حل."],
   ["حرب الاستنزاف على طول قناة السويس","تصعيد سابق","خاضت مصر وإسرائيل قتالًا على طول قناة السويس بين عامي 1969 و1970."],
   ["تعثر الدبلوماسية بعد عام 1967","خلفية دبلوماسية","لم تُفضِ المفاوضات إلى تسويات إقليمية مقبولة لدى الأطراف."],
   ["حرب أكتوبر / حرب يوم الغفران","الحدث الحالي","شنّت مصر وسوريا هجمات منسقة في 6 أكتوبر 1973."]
  ]
 },

 "Six-Day War":{
  he:[
   ["מלחמת העצמאות / מלחמת 1948","רקע ארוך טווח","מלחמת 1948 הותירה מחלוקות בלתי פתורות על שטחים, פליטים וביטחון."],
   ["משבר סואץ","רקע אזורי","העימות ב־1956 עיצב את יחסי ישראל–מצרים ואת הסדרי שמירת השלום של האו״ם."],
   ["מצרים מכניסה כוחות לסיני","הסלמה מיידית","במאי 1967 הציבה מצרים כוחות בסיני וביקשה את נסיגת כוח החירום של האו״ם."],
   ["סגירת מצרי טיראן","הסלמה מיידית","מצרים הגבילה את השיט הישראלי במצרים, צעד שישראל ראתה בו עילה למלחמה."],
   ["מלחמת ששת הימים","האירוע הנוכחי","ישראל פתחה בתקיפות אוויריות נגד מצרים ב־5 ביוני 1967; המלחמה התרחבה לירדן ולסוריה."]
  ],
  ar:[
   ["حرب 1948 العربية الإسرائيلية","خلفية بعيدة المدى","خلّفت حرب 1948 نزاعات لم تُحل بشأن الأراضي واللاجئين والأمن."],
   ["أزمة السويس","خلفية إقليمية","شكّل صراع عام 1956 العلاقات المصرية الإسرائيلية وترتيبات حفظ السلام التابعة للأمم المتحدة."],
   ["مصر تحشد قواتها في سيناء","تصعيد مباشر","نشرت مصر قوات في سيناء وطلبت انسحاب قوات الطوارئ التابعة للأمم المتحدة في مايو 1967."],
   ["إغلاق مضيق تيران","تصعيد مباشر","قيّدت مصر الملاحة الإسرائيلية عبر المضيق، واعتبرت إسرائيل ذلك سببًا يبرر اللجوء إلى الحرب."],
   ["حرب الأيام الستة","الحدث الحالي","شنّت إسرائيل ضربات جوية على مصر في 5 يونيو 1967، ثم امتدت الحرب إلى الأردن وسوريا."]
  ]
 }
};
function conflictChainLanguage(){const q=new URLSearchParams(location.search).get("lang");return ["en","he","ar"].includes(q)?q:(["en","he","ar"].includes(document.documentElement.dataset.language)?document.documentElement.dataset.language:"en");}
function conflictChainText(lang,key){const words={en:{heading:"What led to this?",label:"Conflict chain",note:"These events provide historical context. Chronology alone does not establish causation or justify violence.",context:"Historical context — no separate timeline entry",earlier:"Earlier context",development:"Escalation / development",current:"This event",after:"What followed",key:"Earlier events do not justify violence. Links open existing timeline entries; contextual milestones without a dedicated event are informational."},he:{heading:"מה הוביל לכך?",label:"שרשרת אירועים",note:"האירועים מציגים הקשר היסטורי. רצף כרונולוגי לבדו אינו מוכיח סיבתיות ואינו מצדיק אלימות.",context:"רקע היסטורי — אין אירוע נפרד בציר הזמן",earlier:"רקע קודם",development:"התפתחות / הסלמה",current:"האירוע הנוכחי",after:"מה קרה בהמשך",key:"אירועים קודמים אינם מצדיקים אלימות. קישורים פותחים אירועים קיימים; שלבי רקע ללא אירוע נפרד הם למידע בלבד."},ar:{heading:"ما الذي أدى إلى ذلك؟",label:"تسلسل الأحداث",note:"تقدم هذه الأحداث سياقًا تاريخيًا. التسلسل الزمني وحده لا يثبت السببية ولا يبرر العنف.",context:"سياق تاريخي — لا يوجد حدث مستقل في الخط الزمني",earlier:"سياق سابق",development:"تطور / تصعيد",current:"هذا الحدث",after:"ما تلا ذلك",key:"الأحداث السابقة لا تبرر العنف. تفتح الروابط أحداثًا موجودة، أما المحطات التي لا تملك حدثًا مستقلًا فهي معلومات سياقية فقط."}};return (words[lang]||words.en)[key];}
function conflictChainRole(role,lang){if(lang==="en")return role;const s=String(role||"").toLowerCase();return conflictChainText(lang,s.includes("this event")||s.includes("current")?"current":s.includes("follow")||s.includes("later")?"after":s.includes("earlier")||s.includes("origin")||s.includes("background")?"earlier":"development");}
function renderConflictChain(event){
 let box=document.getElementById("conflictChainBox");
 if(!box){box=document.createElement("section");box.id="conflictChainBox";box.className="conflict-chain";const sourceCard=document.querySelector(".sources-card");if(sourceCard)sourceCard.before(box);}
 const chain=CONFLICT_CHAINS[event.title],lang=conflictChainLanguage();
 box.classList.toggle("hidden",!chain);box.innerHTML="";if(!chain)return;
 const special=typeof CONFLICT_CHAIN_TRANSLATIONS_1948!=="undefined"&&event.title==="Declaration of the State of Israel"?CONFLICT_CHAIN_TRANSLATIONS_1948[lang]:null;
 box.dir=lang==="en"?"ltr":"rtl";
 const heading=document.createElement("div");heading.className="conflict-chain-heading";
 const small=document.createElement("small");small.textContent=conflictChainText(lang,"label");
 const h3=document.createElement("h3");h3.textContent=conflictChainText(lang,"heading");
 const intro=document.createElement("p");intro.textContent=special?special.note:(lang!=="en"&&VERIFIED_CHAIN_NOTES[event.title]&&VERIFIED_CHAIN_NOTES[event.title][lang]?VERIFIED_CHAIN_NOTES[event.title][lang]:(lang==="en"?chain.note:conflictChainText(lang,"note")));
 heading.append(small,h3,intro);box.appendChild(heading);
 const rail=document.createElement("div");rail.className="conflict-chain-rail";
 chain.steps.forEach((step,i)=>{
  const linked=events.find(e=>e.title===step.title);
  const current=linked===event||step.title===event.title;
  const el=document.createElement(linked&&!current?"button":"div");
  if(el.tagName==="BUTTON")el.type="button";
  el.className="conflict-chain-step"+(current?" current":"")+(linked&&!current?" clickable":"")+(linked?"":" context-only");
  const num=document.createElement("span");num.className="conflict-chain-number";num.textContent=String(i+1).padStart(2,"0");
  const body=document.createElement("div");body.className="conflict-chain-body";
  const localizedStep=(special&&special.steps[i])||(VERIFIED_CHAIN_STEP_TRANSLATIONS[event.title]&&VERIFIED_CHAIN_STEP_TRANSLATIONS[event.title][lang]&&VERIFIED_CHAIN_STEP_TRANSLATIONS[event.title][lang][i]);
  const localizedEvent=linked&&window.FALLING_I18N&&window.FALLING_I18N.localizeEvent?window.FALLING_I18N.localizeEvent(TIMELINE_KIND,linked):linked;
  const role=document.createElement("small");role.textContent=(localizedStep?localizedStep[1]:conflictChainRole(step.role,lang))+(linked?" · "+sameTimeYearLabel(linked.year):" · "+conflictChainText(lang,"context"));
  const title=document.createElement("strong");title.textContent=localizedStep?localizedStep[0]:(localizedEvent&&localizedEvent.title||step.title);
  const detail=document.createElement("p");detail.textContent=localizedStep?localizedStep[2]:(lang==="en"?step.detail:((lang==="he"?"הסבר השרשרת המקורי באנגלית (תרגום ייעודי טרם אומת): ": "شرح التسلسل الأصلي بالإنجليزية (لم تُراجع ترجمة مخصصة بعد): ")+step.detail));
  body.append(role,title,detail);el.append(num,body);
  if(linked&&!current)el.addEventListener("click",()=>openEvent(linked));
  rail.appendChild(el);
 });
 box.appendChild(rail);
 const key=document.createElement("p");key.className="conflict-chain-key";key.textContent=conflictChainText(lang,"key");box.appendChild(key);
}
function renderHistoryTrail(event,connected){
  let box=document.getElementById("historyTrailBox");
  if(!box){box=document.createElement("div");box.id="historyTrailBox";box.className="history-trail";document.querySelector(".sources-card").before(box);}
  box.innerHTML='<div class="history-trail-heading"><small>Follow the history</small><strong>What came before and what happened next</strong></div>';
  const index=events.indexOf(event),row=document.createElement("div");row.className="history-trail-row";
  const add=(label,item,state)=>{
    const el=document.createElement(item?"button":"div");if(item)el.type="button";el.className="history-trail-step "+state+(item?"":" unavailable");
    const small=document.createElement("small");small.textContent=label;const strong=document.createElement("strong");const localizedItem=item&&window.FALLING_I18N&&window.FALLING_I18N.localizeEvent?window.FALLING_I18N.localizeEvent(TIMELINE_KIND,item):item;strong.textContent=item?(localizedItem.title||item.title):"No event";
    const date=document.createElement("span");date.textContent=item?sameTimeYearLabel(item.year):"";
    el.append(small,strong,date);if(item)el.addEventListener("click",()=>openEvent(item));row.appendChild(el);
  };
  add("Previous",index>0?events[index-1]:null,"previous");add("This event",event,"current");add("Next",index>=0&&index<events.length-1?events[index+1]:null,"next");box.appendChild(row);
  if(connected&&connected.length){
    const branches=document.createElement("div");branches.className="history-trail-branches";
    connected.forEach(([label,page,from])=>{const matched=bestComparedEvent(event,from);if(!matched)return;const a=document.createElement("a");a.className="history-trail-branch "+from+"-trail-branch";a.href=page+"?year="+encodeURIComponent(matched.year)+"&from="+from+"&match="+encodeURIComponent(eventKey(matched));a.innerHTML="<small>Continue into "+label+"</small><strong>"+matched.title+"</strong><span>"+sameTimeYearLabel(matched.year)+" →</span>";branches.appendChild(a);});
    if(branches.childNodes.length)box.appendChild(branches);
  }
}
function eventShareUrl(event){
  const url=new URL(window.location.href);
  url.search="";
  url.hash="";
  url.searchParams.set("year",event.year);
  url.searchParams.set("match",eventKey(event));
  return url.toString();
}
let activeEvent=null;
async function shareActiveEvent(){
  if(!activeEvent)return;
  const displayEvent=(window.FALLING_I18N&&window.FALLING_I18N.localizeEvent)?window.FALLING_I18N.localizeEvent(TIMELINE_KIND,activeEvent):activeEvent;
  const url=eventShareUrl(activeEvent);
  const data={title:displayEvent.title||activeEvent.title,text:(displayEvent.title||activeEvent.title)+" — Falling Into the Abyss",url};
  try{
    if(navigator.share){await navigator.share(data);}
    else if(navigator.clipboard){await navigator.clipboard.writeText(url);const btn=document.getElementById("shareEventBtn");if(btn){const old=btn.textContent;btn.textContent="Link copied";setTimeout(()=>btn.textContent=old,1800);}}
  }catch(err){if(err&&err.name!=="AbortError")console.warn("Unable to share event",err);}
}

function openEvent(event){
  paused=true;velocity=0;
  activeEvent=event;
  const presentFeedback=document.getElementById("presentFeedback");
  if(presentFeedback){
    const isPresent=event.year===2026 && /YOU ARE HERE/i.test(event.title||"");
    presentFeedback.classList.toggle("hidden",!isPresent);
  }
  const directUrl=eventShareUrl(event);
  if(window.location.href!==directUrl) history.replaceState({event:eventKey(event)},"",directUrl);
  const displayEvent=(window.FALLING_I18N&&window.FALLING_I18N.localizeEvent)?window.FALLING_I18N.localizeEvent(TIMELINE_KIND,event):event;
  document.getElementById("eventDate").textContent=event.year;
  document.getElementById("eventTitle").textContent=displayEvent.title||event.title;
  const perspectiveAction=document.getElementById("eventPerspectiveBtn");
  if(perspectiveAction){
    const title=event.title||"";
    const topic=event.year>=1095&&event.year<=1099&&/crusad|jerusalem|rhineland|speyer|worms|mainz|antioch/i.test(title)?"first-crusade":event.year>=637&&event.year<=638&&/jerusalem|caliph umar|muslim conquest/i.test(title)?"jerusalem-638":event.year===1187&&/saladin|jerusalem|hattin/i.test(title)?"saladin-1187":event.year===1453&&/constantinople|ottoman/i.test(title)?"constantinople-1453":event.year===70&&/jerusalem|second temple/i.test(title)?"jerusalem-70":event.year===1204&&/constantinople|fourth crusade|latin rule/i.test(title)?"constantinople-1204":event.year===1492&&/expulsion of jews|granada/i.test(title)?"spain-1492":event.year===1948&&/declaration of the state of israel|arab.israeli war and palestinian nakba|arab armies enter palestine|palestinian refugee and displacement/i.test(title)?"war-1948":event.year===1967&&/six.day war|occupation begins|jerusalem holy sites/i.test(title)?"war-1967":event.year===614&&/sasanian capture of jerusalem/i.test(title)?"jerusalem-614":event.year===1291&&/acre|mamluk/i.test(title)?"acre-1291":event.year===1917&&/british capture jerusalem/i.test(title)?"jerusalem-1917":event.year===1348&&/black death|plague|persecution/i.test(title)?"plague-1348":event.year===1258&&/baghdad|abbasid caliph/i.test(title)?"baghdad-1258":event.year===1915&&/armenian genocide|assyrian genocide|sayfo/i.test(title)?"armenians-1915":event.year===2023&&/october 7|gaza war|hamas.led attack/i.test(title)?"october-2023":null;
    const perspectiveCard=document.getElementById("eventPerspectiveCard");
    if(perspectiveCard)perspectiveCard.classList.remove("hidden");
    const summary=document.getElementById("eventPerspectiveSummary");
    if(summary)summary.textContent="Explore this event's documented context, available sources and how experiences or interpretations may differ across communities.";
    const eventIndex=events.indexOf(event);
    perspectiveAction.href="perspectives.html?timeline="+encodeURIComponent(TIMELINE_KIND)+"&index="+encodeURIComponent(eventIndex);

  }

  document.getElementById("eventLocation").textContent=displayEvent.location||event.location;
  document.getElementById("eventStory").textContent=displayEvent.story||event.story;
  document.getElementById("eventContext").textContent=displayEvent.context||event.context;
  document.getElementById("eventAftermath").textContent=displayEvent.aftermath||event.aftermath;
  document.getElementById("eventSourceStatus").textContent=displayEvent.sourceStatus||event.sourceStatus;
  if(window.FALLING_I18N&&window.FALLING_I18N.applyEventDirection)window.FALLING_I18N.applyEventDirection(displayEvent);
  const connected=[];
  const overlap=historyOverlap(event);
  if(overlap==="christian"||overlap==="both")connected.push(["Christianity timeline","christianity.html","christian"]);
  if(overlap==="islamic"||overlap==="both")connected.push(["Islam timeline","islam.html","islamic"]);
  let connectedBox=document.getElementById("connectedHistoryBox");
  if(!connectedBox){
    connectedBox=document.createElement("div");
    connectedBox.id="connectedHistoryBox";
    connectedBox.className="connected-history";
    document.querySelector(".sources-card").before(connectedBox);
  }
  connectedBox.innerHTML="";
  connectedBox.classList.toggle("hidden",!connected.length);
  if(connected.length){
    connectedBox.innerHTML="<h3>Connected history</h3><p>See how this event intersects with another historical tradition.</p>";
    const why=document.createElement("div");why.className="overlap-explanations";
    connected.forEach(([label,page,from])=>{
      const kind=from==="christian"?"Christian":from==="islamic"?"Islamic":"Jewish";
      const matched=bestComparedEvent(event,from);
      const item=document.createElement("div");item.className="overlap-explanation "+from+"-overlap-explanation";
      const heading=document.createElement("strong");heading.textContent="Why this overlaps "+kind+" history";
      const p=document.createElement("p");
      if(matched){const [type,desc]=historyConnectionType(event,matched);p.textContent=type+": "+desc+" Related event: "+matched.title+" ("+sameTimeYearLabel(matched.year)+")"+(matched.location?" in "+matched.location:"")+".";}
      else p.textContent="This event directly intersects "+kind+" history through the people, places, institutions, or political changes described in this event.";
      item.append(heading,p);why.appendChild(item);
    });
    connectedBox.appendChild(why);
    const nav=document.createElement("div");nav.className="connected-history-links";
    connected.forEach(([label,page,from])=>{
      const a=document.createElement("a");
      a.href=page+"?year="+encodeURIComponent(event.year)+"&from="+from;
      a.textContent="Open "+label+" →";nav.appendChild(a);
    });
    const compareBtn=document.createElement("button");compareBtn.type="button";compareBtn.className="btn compare-history-btn";compareBtn.textContent="Compare histories";compareBtn.addEventListener("click",()=>openComparison(event));connectedBox.appendChild(compareBtn);
    connectedBox.appendChild(nav);
  }
  const sourceWrap=document.getElementById("eventSources");
  sourceWrap.innerHTML="";
  (event.sources||[]).forEach(source=>{
    const a=document.createElement("a");
    a.href=source.url;a.target="_blank";a.rel="noopener noreferrer";
    let domain="";try{domain=new URL(source.url).hostname.replace(/^www\\./,"")}catch{}
    a.textContent=source.label+(domain&&!source.label.toLowerCase().includes(domain.toLowerCase())?" — "+domain:"");
    sourceWrap.appendChild(a);
  });
  if(!(event.sources||[]).length){
    const note=document.createElement("span");
    note.textContent="Source review still in progress.";
    sourceWrap.appendChild(note);
  }
  const dl=document.getElementById("eventStats");
  dl.innerHTML="";
  Object.entries(event.stats).forEach(([k,v])=>{
    const row=document.createElement("div");
    const dt=document.createElement("dt");
    const dd=document.createElement("dd");
    dt.textContent=k.replaceAll("_"," ");
    dd.textContent=v;
    row.append(dt,dd);dl.appendChild(row);
  });
  renderConflictChain(event);
  renderSameTimeHistory(event);
  renderHistoryTrail(event,connected);
  renderHistoricalPath(event);
  panel.classList.remove("hidden");
  document.body.classList.add("event-open");
  document.getElementById("closeEventBtn").focus();
}
function restart(){
  depth=0;velocity=0;paused=false;
  panel.classList.add("hidden");
  document.body.classList.remove("event-open");
  aboutPanel.classList.add("hidden");
  document.getElementById("intro").scrollIntoView({behavior:reduced?"auto":"smooth"});
}
abyss.addEventListener("wheel",e=>{
  const goingDown=e.deltaY>0, goingUp=e.deltaY<0;
  const atBottom=depth>=MAX_DEPTH-1, atTop=depth<=1;
  if((goingDown&&atBottom)||(goingUp&&atTop)) return;
  e.preventDefault();
  descend(e.deltaY);
},{passive:false});
let touchY=null;
abyss.addEventListener("touchstart",e=>{touchY=e.touches[0].clientY},{passive:true});
abyss.addEventListener("touchmove",e=>{if(touchY===null)return;const y=e.touches[0].clientY;descend((touchY-y)*2.2);touchY=y},{passive:true});
abyss.addEventListener("touchend",()=>touchY=null,{passive:true});
abyss.addEventListener("keydown",e=>{
  if(["ArrowDown","PageDown"," "].includes(e.key)){e.preventDefault();descend(230)}
  if(["ArrowUp","PageUp"].includes(e.key)){e.preventDefault();descend(-230)}
});
function centerAbyss(){
  const rect=abyss.getBoundingClientRect();
  const header=document.querySelector(".site-header");
  const headerBottom=header&&getComputedStyle(header).position==="sticky"?header.getBoundingClientRect().bottom:0;
  const topMargin=Math.max(18,headerBottom+14);
  const target=Math.max(0,window.scrollY+rect.top-topMargin);
  window.scrollTo({top:target,behavior:reduced?"auto":"smooth"});
  window.setTimeout(()=>abyss.focus({preventScroll:true}),reduced?0:450);
}
document.getElementById("beginBtn").addEventListener("click",centerAbyss);
document.getElementById("restartBtn").addEventListener("click",restart);
document.getElementById("shareEventBtn").addEventListener("click",shareActiveEvent);
document.getElementById("closeEventBtn").addEventListener("click",()=>{panel.classList.add("hidden");document.body.classList.remove("event-open");paused=false;activeEvent=null;const clean=new URL(window.location.href);clean.search="";clean.hash="";history.replaceState({},"",clean.toString());abyss.focus()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.classList.contains("hidden")){panel.classList.add("hidden");document.body.classList.remove("event-open");paused=false;abyss.focus()}});
document.getElementById("aboutBtn").addEventListener("click",()=>{aboutPanel.classList.remove("hidden");aboutPanel.scrollIntoView({behavior:reduced?"auto":"smooth"})});
document.getElementById("closeAboutBtn").addEventListener("click",()=>aboutPanel.classList.add("hidden"));

/* Explore timeline: search, filters and year jump */
const exploreToggle=document.getElementById("exploreToggle");
const explorePanel=document.getElementById("explorePanel");
const eventSearch=document.getElementById("eventSearch");
const eraFilter=document.getElementById("eraFilter");
const typeFilter=document.getElementById("typeFilter");
const filterResults=document.getElementById("filterResults");
const filterCount=document.getElementById("filterCount");
const yearJump=document.getElementById("yearJump");
const yearEra=document.getElementById("yearEra");

function eraForEvent(event){return eras.find(era=>event.depth>=era.start&&event.depth<era.end)||eras[eras.length-1]}
function eventType(event){return (event.stats&&event.stats.Type)||"Other"}
eras.forEach(era=>{const o=document.createElement("option");o.value=era.name;o.textContent=era.name;eraFilter.appendChild(o)});
[...new Set(events.map(eventType))].sort((a,b)=>a.localeCompare(b)).forEach(type=>{const o=document.createElement("option");o.value=type;o.textContent=type;typeFilter.appendChild(o)});

function jumpToDepth(target){
  paused=false;velocity=0;depth=Math.max(0,Math.min(MAX_DEPTH,target));render();
  abyss.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});abyss.focus({preventScroll:true});
}
function jumpToEvent(event){jumpToDepth(event.depth)}
function applyFilters(){
  const q=eventSearch.value.trim().toLowerCase(), era=eraFilter.value, type=typeFilter.value;
  const matches=events.filter((event,index)=>{
    const hay=[event.title,event.location,event.story,eventType(event),event.year].join(" ").toLowerCase();
    const ok=(!q||hay.includes(q))&&(!era||eraForEvent(event).name===era)&&(!type||eventType(event)===type);
    markerEls[index].classList.toggle("filtered-out",!ok);
    return ok;
  });
  filterCount.textContent=matches.length+" event"+(matches.length===1?"":"s");
  filterResults.innerHTML="";
  const show=(q||era||type)?matches.slice(0,18):[];
  show.forEach(event=>{
    const b=document.createElement("button");b.type="button";b.className="filter-result";
    const y=event.year<0?Math.abs(event.year)+" BCE":event.year+" CE";
    const displayEvent=(window.FALLING_I18N&&window.FALLING_I18N.localizeEvent)?window.FALLING_I18N.localizeEvent(TIMELINE_KIND,event):event;
    b.innerHTML="<small>"+y+" · "+(displayEvent.location||event.location)+"</small><strong>"+(displayEvent.title||event.title)+"</strong>";
    b.addEventListener("click",()=>jumpToEvent(event));filterResults.appendChild(b);
  });
  if((q||era||type)&&!matches.length){const n=document.createElement("span");n.className="source-links";n.textContent="No matching events.";filterResults.appendChild(n)}
}
function depthForYear(year){
  const sorted=events.slice().sort((a,b)=>a.year-b.year);
  if(year<=sorted[0].year)return sorted[0].depth;
  if(year>=sorted[sorted.length-1].year)return sorted[sorted.length-1].depth;
  for(let i=1;i<sorted.length;i++){
    if(year<=sorted[i].year){
      const a=sorted[i-1],b=sorted[i],span=Math.max(1,b.year-a.year),t=(year-a.year)/span;
      return a.depth+(b.depth-a.depth)*t;
    }
  }
  return 0;
}
function doYearJump(){
  const raw=parseInt(yearJump.value,10);if(!Number.isFinite(raw)||raw<1)return;
  const y=yearEra.value==="BCE"?-raw:raw;
  jumpToDepth(depthForYear(Math.max(-1800,Math.min(2026,y))));
}
exploreToggle.addEventListener("click",()=>{
  const open=explorePanel.classList.contains("hidden");explorePanel.classList.toggle("hidden",!open);exploreToggle.setAttribute("aria-expanded",String(open));
  if(open)eventSearch.focus();
});
[eventSearch,eraFilter,typeFilter].forEach(el=>el.addEventListener(el.tagName==="INPUT"?"input":"change",applyFilters));
document.addEventListener("falling:languagechange",applyFilters);
document.getElementById("yearJumpBtn").addEventListener("click",doYearJump);
yearJump.addEventListener("keydown",e=>{if(e.key==="Enter")doYearJump()});
document.getElementById("clearFilters").addEventListener("click",()=>{
  eventSearch.value="";eraFilter.value="";typeFilter.value="";yearJump.value="";yearEra.value="CE";applyFilters();
});
applyFilters();
const linkedYear=parseInt(new URLSearchParams(window.location.search).get("year"),10);
if(Number.isFinite(linkedYear)){
  const minYear=Math.min(...events.map(e=>e.year)),maxYear=Math.max(...events.map(e=>e.year));
  jumpToDepth(depthForYear(Math.max(minYear,Math.min(maxYear,linkedYear))));
  const linkedMatch=new URLSearchParams(window.location.search).get("match");
  const exactIndex=linkedMatch?events.findIndex(e=>eventKey(e)===linkedMatch):-1;
  const nearestIndex=exactIndex>=0?exactIndex:events.reduce((best,e,i)=>Math.abs(e.year-linkedYear)<Math.abs(events[best].year-linkedYear)?i:best,0);
  requestAnimationFrame(()=>{
    const marker=document.querySelectorAll(".event-marker")[nearestIndex];
    if(marker){
      marker.classList.add("linked-history-target");
      marker.scrollIntoView({block:"center",behavior:"smooth"});
      setTimeout(()=>marker.classList.remove("linked-history-target"),4200);
    }
    if(events[nearestIndex]) openEvent(events[nearestIndex]);
  });
}

const linkedFrom=new URLSearchParams(window.location.search).get("from");
if(linkedFrom&&Number.isFinite(linkedYear)){
  const names={jewish:"Jewish timeline",christian:"Christianity timeline",islamic:"Islam timeline"};
  const pages={jewish:"index.html",christian:"christianity.html",islamic:"islam.html"};
  if(names[linkedFrom]&&pages[linkedFrom]){
    const cue=document.createElement("a");
    cue.className="history-return-cue";
    cue.href=pages[linkedFrom]+"?year="+encodeURIComponent(linkedYear);
    cue.innerHTML='<small>History overlap</small><strong>← Back to '+names[linkedFrom]+'</strong>';
    document.getElementById("abyss").appendChild(cue);
  }
}

document.getElementById("closeCompareBtn").addEventListener("click",closeComparison);
makeParticles();render();rafId=requestAnimationFrame(tick);
if(window.location.hash==="#descent"){
  window.addEventListener("load",()=>{
    window.setTimeout(centerAbyss,120);
    window.setTimeout(centerAbyss,650);
  },{once:true});
}
