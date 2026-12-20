# VAHE Atlas recovery

Exact raw JSON UTF-8 byte length and SHA256: 59638 e91a0cb5214ea2701b43d902e235cf9d5f9070d415f500eea83e6c03e2ae8e7e

Manifest:
[
  {
    "b": "josh",
    "rows": 422,
    "cards": 660,
    "refs": 865,
    "points": 162,
    "chapters": 24,
    "length": 13153
  },
  {
    "b": "judg",
    "rows": 141,
    "cards": 197,
    "refs": 362,
    "points": 45,
    "chapters": 21,
    "length": 4797
  },
  {
    "b": "ruth",
    "rows": 2,
    "cards": 6,
    "refs": 13,
    "points": 3,
    "chapters": 3,
    "length": 107
  },
  {
    "b": "1sam",
    "rows": 102,
    "cards": 173,
    "refs": 276,
    "points": 42,
    "chapters": 30,
    "length": 3515
  },
  {
    "b": "2sam",
    "rows": 92,
    "cards": 168,
    "refs": 273,
    "points": 57,
    "chapters": 23,
    "length": 3277
  },
  {
    "b": "1kgs",
    "rows": 102,
    "cards": 179,
    "refs": 294,
    "points": 68,
    "chapters": 22,
    "length": 3570
  },
  {
    "b": "2kgs",
    "rows": 103,
    "cards": 207,
    "refs": 413,
    "points": 76,
    "chapters": 25,
    "length": 4212
  },
  {
    "b": "1chr",
    "rows": 193,
    "cards": 268,
    "refs": 330,
    "points": 74,
    "chapters": 28,
    "length": 5565
  },
  {
    "b": "2chr",
    "rows": 117,
    "cards": 222,
    "refs": 376,
    "points": 96,
    "chapters": 36,
    "length": 4347
  },
  {
    "b": "ezra",
    "rows": 43,
    "cards": 70,
    "refs": 123,
    "points": 27,
    "chapters": 10,
    "length": 1332
  },
  {
    "b": "neh",
    "rows": 95,
    "cards": 137,
    "refs": 178,
    "points": 42,
    "chapters": 11,
    "length": 2802
  }
]

Pinned source OpenBible ancient.jsonl commit 7eb18a5ee62f27b9b93bd6689ea272d76dd23b8f. Format id|Russian label|status|canonical Synodal chapter.verse. P confirmed source point; V probable, explicit caveat; A broad region/river, U uncertain localization, C contextual/structure not exact coordinates; never use representative/center/settlement coordinate for pin. Only source verified point geometry for P/V, subject to current map extent; remote valid point show in proper overview or text-only, not clamp. No route derivation or ancient boundaries. Source refs canonical Synodal reviewed, not automatic translation mapping.
Joshua: complete 422 rows. Source refs offset documented in earlier messages, check exact source data against stored anchors; do not infer unknown refs. Root previously confirmed all rows match store.
Judges: 9 exclusions aliases/mismatch including Abiezer8:2 person/tribe, Aram18:7/28 absent in Syn, Gulloth aggregate duplicates distinct upper/lower, Jericho vs city palms ambiguous, Luz alias redundant Bethel, Maareh-geba20:33 absent, Maon10:12 absent, Tabur-erez9:37 generic, Zephath alias merged Hormah. Ievus19:11 no coordinate to avoid duplicate pin with Jerusalem19:10; merge provenance where supported. Jordan3:26/6:33/12:1/20:1 and Tabor5:13 absent direct text.
Ruth: Ephrathah af6c09e alias at 4:11 same coordinates as Bethlehem a112427, retain source alias metadata, not duplicate pin. 2:1 Bethlehem absent only Boaz. 3 no named source geography.
1Sam: a51df0e local24.1 source1Sam.23.29; a51df0e local24.2 source1Sam.24.1; adea7b0 local24.3 source1Sam.24.2. 5:10 English Ekron vs Syn Ashkelon, no inherited pin. 10:27 Iavish/Gordan source absent local text. 7:1/10:10 hill generic not Gibeah; Gath5:9/5:10/22:1 context omitted. 31:7 no named Jezreel in Syn.
2Sam: source Edom8:12–13 local Syrian; Edom only8:14. 10:16 no Euphrates name; 24:6 Dan-Yaan not Dan; Kadesh24:6 instead Tahthim-Hodshi; 23:11 Lehi vs Firia; Ethiopia18:21/31 name Hushiy; Nob21:16 absent; Zion5:7 source af20c46 alias City of David a84f426. Gibeah6:3/4 generic hill. Aram/Syria two source IDs with no pin, can merge same chapter provenance.
1Kgs: Tamar9:18 vs Fadmor local (not same source), omitted; Tarshish22:48 absent; 10:22 contextual ship not port. Samaria13:32 districts not city. Zion8:1 merged with city David a84f426 source alias af20c46; Hall Throne a5e2c12 merged Hall Judgment a8c2deb at7:7. 11:7 mount before Jerusalem not explicit Olivet, C. Temple interiors C.
2Kgs: 12:20 source Beth-millo Shechem inconsistent house Millo Jerusalem context excluded. Carmel19:23 absent. Gozan source point but local river, U. Hamath V only city named; 23:33/25:21 are region omitted. Babylon city only direct city references not titles. Mount Zion19:31 C. 1Kgs/2Kgs verified references no numbering remap needed.
1Chr: source Ayyah7:28 vs Syn Gaza; Baalah13:6 vs explicit Kiriath-Jearim already covered; Kartah/Jokneam6:77 absent; Juttah6:59 absent; Jattir11:40 variant Iphriy; Gibeon6:60 local Geba; Gedor4:39 local Gerar; Gederah/Netaim4:23 generic garden/fields; Mezahab1:50 person; Zion11:5 alias City David a84f426; Jebus11:4 alias Jerusalem a15257a. Genealogical 'father of' names C as uncertain context. 
2Chr: 20:2 source Edom vs local Syria, exclude; Hazazon-tamar alias Engedi explicit same place; city palms28:15 alias Jericho; Zion5:2 alias city David; 25:28 local city Judah not City David; Abelmaim16:4 instead Abel Beth Maacah U; Kidron33:14 generic valley exclude, Sela25:12 generic rock exclude; Fadmor8:4 correct Tadmor source P (different from 1Kgs9:18); no general numbering remap. Carchemish and Tadmor remote coordinates.
Ezra: Assyria4:2 local Syria, excluded; 6:22 title Assyrian exact, area A. 2:59 Cherub-Addon-Immer compound C alias one item; Gibbar2:20, Harim2:32/39/10:31 and Nebo10:43 genealogy no geographic proof. 5:6/6:6 'beyond river' province, not independent Euphrates. Ecbatana, Erech, Susa and Babylon remote.
Nehemiah: 7:61 local Cherub-Addon and Immer distinct; C/U no pin. Harim genealogy excluded, Hakkephirim6:2 generic villages in Ono, Second Quarter11:9 means second official, Kidron2:15 generic valley, Babylon7:6/13:6 title only removed. City gates/towers/quarter C no false precise coordinate. Broad Wall V, Siloam3:15 P, unnamed royal pool2:14 excluded. Susa1:1 and Ur9:7 remote. No general remap.
Remote genuine points (lon,lat): Babylon 44.422222,32.543333; Cuth 44.612861,32.760028; Nineveh 43.1528,36.3594; Haran 39.032778,36.864444; Arpad 37.094722,36.4725; Carchemish 38.015,36.829722; Tadmor 38.274,34.547; Ecbatana 48.516247,34.8065; Uruk 45.636111,31.322222; Susa 48.25778,32.18922; Ur source candidate 46.104444,30.962222 marked V. Never imply coast/route not loaded.
