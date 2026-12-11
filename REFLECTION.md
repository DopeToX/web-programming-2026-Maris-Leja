# Individuālā refleksija

Aizpildiet šo daļu individuāli nodarbības beigās, **neizmantojot mākslīgā intelekta rīkus**.

Ieteicamais kopējais apjoms: **aptuveni 200–300 vārdi**.

---

## 1. Utility-first CSS pieeja

Savā formulējumā paskaidrojiet, ko nozīmē **utility-first CSS** pieeja.

Kā pāreja no `styles.css` uz Tailwind CSS mainīja to, **kur un kā tiek aprakstīts tīmekļa lapas vizuālais noformējums**?

---

Utility-first pieeja man nozīmē, ka lapas izskatu neapraksta atsevišķā css failā, bet uzreiz html elementā ar mazām gatavām klasēm, kur katra maina vienu īpašību. Agrāk es html uzrakstīju klases nosaukumu un tad meklēju styles.css, kur tā ir aprakstīta. Tagad dizains ir pie paša elementa, un nav jāizdomā savi nosaukumi. index.html kļuva garāks, bet nav jāpārslēdzas starp failiem.

## 2. Divi migrācijas piemēri

Izvēlieties **divas tīmekļa vietnes daļas**, kuras jūs pats/pati pārveidojāt no tradicionālā css uz Tailwind css.

Katram piemēram paskaidrojiet:

- ko darīja sākotnējais css kods;
- kuras Tailwind css utilītklases jūs izmantojāt;
- kāpēc izvēlētās utilītklases nodrošina nepieciešamo rezultātu.

---

Pirmais piemērs ir lapas header. Vecajā css tā bija piestiprināta augšā, ar fonu un apakšējo līniju, bet saturs bija izkārtots vienā rindā. Tailwind es to izdarīju ar klasēm, kas pieķer header pie augšas, pievieno puscaurspīdīgu fonu un saliek elementus rindā pa vidu. Tas darbojas, jo katra klase aizstāj vienu agrāko css īpašību, tikai tā ir uzrakstīta tieši pie elementa. Otrais piemērs ir projektu kartītes. Vecajā css tām bija noapaļoti stūri, apmale, atstarpes un efekts, kad uzbrauc ar peli. Tagad to visu nodrošina Tailwind klases pašā html, tostarp hover efekts, kas kartīti nedaudz pacel un pievieno ēnu. Man patika, ka arī kartīšu izkārtojumu mazākos ekrānos var uzreiz uzrakstīt turpat, un nav jātaisa atsevišķs css noteikums.

## 3. Jūsu vērtējums

Aprakstiet:

- vienu situāciju, kurā Tailwind css, jūsuprāt, ir ērtāks par tradicionālo css;
- vienu situāciju, kurā jūs dotu priekšroku individuāli rakstītam css.

Pamatojiet savu viedokli.

Man Tailwind ir ērtāks tādās lietās kā responsīvums un hover efekti, jo tos var uzrakstīt turpat pie elementa un nav jātaisa atsevišķi media un hover noteikumi. Arī tad, ja kāds stils nav jālieto bieži un ir vajadzīgs tikai vienā vietā, nav jēgas taisīt atsevišķu klasi css failā. To var uzreiz uzrakstīt html, un tas ir ātrāk. Savukārt savu css es izmantotu, ja klašu virknes kļūst pārāk garas vai ja vienu un to pašu stilu vajag daudzās vietās. Piemēram, kartītēm es to pašu garo klašu komplektu kopēju trīs reizes, un tas ir neērti, ja kaut kas jāmaina. Tādās vietās labāk uzrakstīt vienu klasi css failā.
