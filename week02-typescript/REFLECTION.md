# Individuālā refleksija

Aizpildiet šo daļu individuāli nodarbības beigās, **neizmantojot mākslīgā intelekta rīkus**.

Ieteicamais kopējais apjoms: **aptuveni 200–300 vārdi**.

---

## 1. Ko deva tipi?

Savā formulējumā paskaidrojiet, kāda ir atšķirība starp JavaScript un TypeScript.

Aprakstiet **vienu konkrētu kļūdu**, ko TypeScript jums parādīja šī darba laikā. Ko kods darīja nepareizi, un kā jūs to izlabojāt?

---

JavaScript kods var darboties arī tad, ja kāda funkcija vēlāk saņem nepareizu vērtību, un problēmas parādās tikai tad, kad lietotājs jau lieto lapu. TypeScript lielāko daļu šādu kļūdu parāda jau pirms palaišanas.

Man tas labi redzams projektu sarakstā. Kad pārbaudīju kodu bez rindas if (!projectGrid) return;, TypeScript pie renderProjects izmeta kļūdu TS2345. Funkcijai vajadzēja HTML elementu, bet projectGrid varēja būt arī null. Kad šo pārbaudi pievienoju, kļūda pazuda.
## 2. `null` un `querySelector`

Kāpēc TypeScript uzskata, ka `document.querySelector(...)` rezultāts var būt `null`?

Parādiet, kā jūs šo gadījumu apstrādājāt savā kodā, un paskaidrojiet, kāpēc izvēlējāties tieši šo veidu.

---

Tas ir tāpēc, ka TypeScript nevar zināt, vai lapā tiešām ir elements ar tādu id vai klasi. Ja HTML failā elements ir pārsaukts vai izdzēsts, querySelector neko neatrod un atgriež null. Tāpēc TypeScript uzreiz uzskata, ka rezultāts var būt vai nu elements, vai null, un neļauj ar to strādāt, kamēr es to nepārbaudu.

Savā kodā es to atrisināju ar vienu rindu pašā funkcijas sākumā:

if (!projectGrid) return;

Ja elementa nav, funkcija uzreiz beidzas un neko nemēģina darīt ar null. Ja elements ir, kods iet tālāk, un TypeScript jau zina, ka projectGrid ir parasts HTML elements, tāpēc projektus var droši parādīt.

Šo variantu izvēlējos, jo tas ir vienkāršs un saprotams. Es varēju likt ! aiz querySelector, bet tad es TypeScript tikai pateiktu "tici man", un, ja elements tomēr pazustu, lapa vienkārši salūztu. Ar pārbaudi kļūda pazuda, un kods ir drošāks.

## 3. Dati no ārpuses

`localStorage` saturu var izmainīt jebkurš lietotājs caur DevTools.

Paskaidrojiet:

- kāpēc `JSON.parse` rezultātam nevar vienkārši uzticēties, pat ja kodā tam ir norādīts tips;
- kāpēc lietotāja tekstu nedrīkst ievietot lapā ar `innerHTML`.

---

localStorage saturu var izmainīt jebkurš, kas atver DevTools, tāpēc kods nevar būt drošs, ka tur vienmēr ir tieši tas, ko es pats iepriekš saglabāju. JSON.parse tikai pārvērš tekstu par objektu, bet nepārbauda, kāds tas ir. Pat ja kodā es norādu tipu Project[], TypeScript to tikai pieņem uz vārda un izpildes laikā neko nepārbauda. Tāpēc progress var izrādīties teksts, nevis skaitlis, vai projektam var pavisam trūkt nosaukuma. Lai tā nenotiktu, es katru projektu pārbaudu ar funkciju isProject. Ja dati ir bojāti, lapa neizmanto tos, bet paņem sākotnējo projektu sarakstu. Lietotāja tekstu nevajag ievietot ar innerHTML, jo pārlūks to uztver kā īstu HTML kodu, nevis kā parastu tekstu. Ja nosaukumā ierakstu <b>test</b>, ar textContent lapā redzēšu visas ievadītās zīmes, bet ar innerHTML pārlūks to parādīs kā treknrakstu. Tas nozīmē, ka tādā pašā veidā var ievietot arī bīstamāku kodu, tāpēc textContent ir drošāks. Formā bija vēl viena problēma ar tukšu progresa lauku. Number("") atgriež nulli, tāpēc tukšs lauks izskatītos kā ievadīta nulle. Tāpēc tukšu lauku pārbaudu atsevišķi, jo nulle pati par sevi ir derīga vērtība.

## 4. Jūsu vērtējums

Aprakstiet vienu situāciju, kurā TypeScript, jūsuprāt, ir lieks, un vienu, kurā bez tā būtu grūti iztikt. Pamatojiet.

Ja vajadzētu tikai vienu pogu, kas atver izvēlni, man pietiktu ar parasto JavaScript. Bet CampusFlow projektā TypeScript ir noderīgs, jo vieni un tie paši dati tiek lietoti formā, filtros un kartītēs. Ja es kādu lauku nomainu, TypeScript uzreiz parāda, kur vēl kodā tas ir jālabo, un man pašam nav jāmeklē visur.