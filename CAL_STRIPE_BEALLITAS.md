# Online felmérés foglalása + kártyás fizetés – beállítás lépésről lépésre

Cél: a weboldalon a szülő kiválaszt egy időpontot a felmérésre, kitölti a kérdéseket, kártyával
kifizeti a 14 000 Ft-ot, és automatikusan kap egy visszaigazolást a Zoom-linkkel. Az időpont
bekerül Noémi Google-naptárába.

**Ezt Noéminek kell csinálnia** (a saját nevén, a saját okmányaival), kb. 1–1,5 óra. Számítógépen
könnyebb, mint telefonon.

---

## 0. Ami kell hozzá (készítsd elő)

- [ ] **Személyi igazolvány vagy útlevél** (a Stripe lefényképezteti, vagy fel kell tölteni)
- [ ] **Lakcímkártya** (a Stripe kérheti a cím igazolására)
- [ ] **Adószám:** 69172775-1-33, **nyilvántartási szám:** 52803330, székhely: 2164 Váchartyán, József Attila út 36.
- [ ] **Bankszámla IBAN-formában** (HU-val kezdődik, 28 karakter), ide utalja a Stripe a pénzt
- [ ] **Telefon** az SMS-es ellenőrző kódhoz (ez nem jelenik meg sehol nyilvánosan)
- [ ] A Gmail-fiók (nyevelkanoemi@gmail.com) és annak a **Google-naptára**
- [ ] **Zoom-fiók**, ⚠️ lásd lent: az ingyenes Zoom 40 perc után megszakítja a hívást, a felmérés 60 perces!

> **Zoom vagy Google Meet?** Ha Noéminek **fizetős Zoomja** van, maradhat a Zoom. Ha
> **ingyenes**, akkor a 60 perces felmérés közepén megszakad a hívás. Ilyenkor a **Google Meet**
> a jobb választás: kéttagú hívásnál az ingyenes Meet nem korlátoz 40 percre. A Cal.com
> mindkettőt automatikusan hozzáadja a foglaláshoz. **Szóljatok, melyik lesz**, mert a weboldalon
> most a „Zoom” szó szerepel.

---

## 1. Stripe-fiók (ez fogadja a kártyás fizetést)

1. Nyisd meg a **https://dashboard.stripe.com/register** oldalt.
2. Add meg az e-mail címet (nyevelkanoemi@gmail.com), a teljes nevet és egy erős jelszót.
   Ország: **Hungary**. Erősítsd meg az e-mail címet a kapott levélből.
3. A Stripe kér egy **kétlépcsős azonosítást** (SMS vagy hitelesítő app). Ezt állítsd be.
4. A kezdőlapon: **„Activate payments”** (Fizetések aktiválása). Itt az űrlapon:
   - **Business type / Vállalkozás típusa:** *Individual / Sole proprietorship* (Egyéni vállalkozó)
   - **Business details:** a név (Nyevelka Noémi Anna), az adószám, a székhely
   - **Industry / Iparág:** keresd ki, hogy *„Medical services”* vagy *„Education”* alatt mi illik a logopédiához
     (pl. *„Other medical services”* vagy *„Educational services”*). Bármelyik jó, csak ne „webáruház” legyen.
   - **Website:** `https://nyevelkanoemi.netlify.app`
   - **Product description / Mit árulsz:** pl. *„Online logopédiai felmérés és terápia videóhívásban, gyerekeknek és felnőtteknek. A felmérés díját előre, az időpontfoglaláskor fizetik.”*
   - **Personal details:** születési dátum, lakcím, személyi igazolvány (feltöltés vagy fotó)
   - **Bank account / Payouts:** az **IBAN**. A pénznem **HUF**.
   - **Statement descriptor** (ez jelenik meg a szülő bankszámlakivonatán): pl. `NYEVELKA LOGOPEDIA`
     (5–22 karakter, ékezet nélkül).
5. Küldd be. A Stripe általában pár perc és 1–2 nap között ellenőrzi. Ha valamit még kér
   (pl. egy másik dokumentumot), arról e-mailt küld.
6. **Árak:** a regisztráció végén a Stripe *Pricing* oldalán látszik, mennyi a díj egy magyar/EU
   kártyás fizetésnél. Ez nagyjából **300–400 Ft egy 14 000 Ft-os felmérésnél**. Havidíj nincs.

> A pénzt a Stripe nem azonnal utalja tovább: a kifizetés (payout) az első alkalommal kb.
> 7 nap, utána általában 2–3 munkanap. Ez a Stripe-ban a *Balances → Payouts* alatt állítható.

---

## 2. Cal.com-fiók (ez a naptár és a foglalás)

### 2.1. Regisztráció
1. Nyisd meg a **https://cal.com/signup** oldalt, és válaszd a **„Continue with Google”**
   lehetőséget a nyevelkanoemi@gmail.com fiókkal. Így a naptár-összekötés is egyszerűbb.
2. **Username:** ez lesz a link eleje, pl. `nyevelka-noemi` → `cal.com/nyevelka-noemi`.
   **Ezt írd fel, nekem kell majd.**
3. Időzóna: **Europe/Budapest**.
4. A kezdő varázslóban: **Connect Google Calendar** → engedélyezd. Így:
   - a már beírt magánprogramok idejére nem lehet foglalni,
   - minden új foglalás bekerül a Google-naptárba.

### 2.2. Munkaidő (Availability)
Bal menü → **Availability** → az alapértelmezett beosztás → állítsd be:

| Nap | Idő |
|---|---|
| Hétfő | 13:00–20:00 |
| Kedd | 08:00–10:00 **és** 13:00–20:00 (a „+” jellel adj hozzá második sávot) |
| Szerda | 13:00–20:00 |
| Csütörtök | 13:00–18:00 |
| Péntek | 13:00–18:00 |
| Szombat, vasárnap | kikapcsolva |

> Ha Noémi nem akarja, hogy a teljes munkaidejére lehessen felmérést foglalni (mert ott tartja
> a rendszeres óráit is), akkor csinálj egy **külön beosztást** („Felmérés”) csak azokkal a
> sávokkal, amiket felmérésre szán, és a 2.4. lépésben azt válaszd. A rendszeres órákat úgyis
> beírja a Google-naptárba, és azokra nem lehet majd foglalni.

### 2.3. Stripe összekötése
1. Bal menü → **Apps** → keresd: **Stripe** → **Install** → jelentkezz be a Stripe-fiókkal, és engedélyezd.
2. Ha Google Meet lesz: **Apps** → **Google Meet** → Install.
   Ha Zoom: **Apps** → **Zoom** → Install → jelentkezz be a Zoom-fiókkal.

### 2.4. A felmérés mint esemény (Event Type)
Bal menü → **Event Types** → **New** →
- **Title:** `Online logopédiai felmérés`
- **URL:** `felmeres` → a teljes link: `cal.com/nyevelka-noemi/felmeres`
- **Duration:** `60` perc
- **Description:** pl. *„A közös munka első alkalma: felmérjük az aktuális állapotot, és megbeszéljük a terápiás tervet. A foglalkozás online zajlik, a videóhívás linkjét e-mailben kapod meg.”*
- **Location:** Google Meet vagy Zoom (amelyik lett)

A beállított eseményen belül, a füleken:

**Availability fül:** válaszd a 2.2. pontban beállított beosztást.

**Limits fül** (javaslat):
- **Before event / After event buffer:** 15 perc utána (szünet, jegyzetelés)
- **Minimum notice:** 24 óra (ne lehessen 1 órán belülre foglalni)
- **Limit booking frequency:** pl. legfeljebb 2 felmérés/nap, ha nem akar többet
- **Limit future bookings:** pl. 30 nappal előre

**Advanced fül → Booking questions.** Ide kerülnek a Google-űrlap kérdései. A *Name* és az
*Email* mező alapból benne van. Ezeket add hozzá az **„Add a question”** gombbal:

| # | Kérdés (Label) | Típus | Kötelező |
|---|---|---|---|
| 1 | Számlázási név | Short text | igen |
| 2 | Számlázási cím: irányítószám, település, utca, házszám | Short text | igen |
| 3 | Miért kerestél/kerestetek fel logopédust? Kérlek, írd le pár mondatban! | Long text | igen |
| 4 | Ha tudod, jelöld be a felmérés típusát! | Select: *Artikulációs nehézség (hangcsere, hanghiány)* · *Nyelvlökéses nyelés* · *Beszédtechnikára irányuló felmérés* · *Logopédiai alkalmasságira készülsz* · *Nyelvi késés* · *Egyéb* | nem |
| 5 | Hány éves a felmérésre érkező? | Short text (vagy Number) | igen |
| 6 | Jártál-e/Járt-e már logopédushoz? | Radio: *Igen, korábban.* · *Igen, most is járunk.* · *Nem.* | igen |
| 7 | Hozzájárulok, hogy a fenti adatokat – köztük az egészségi állapotra vonatkozókat – az adatkezelési tájékoztató szerint kezeld. | Checkbox | igen |
| 8 | Elfogadom az ÁSZF-et, és kérem, hogy a felmérést a 14 napos elállási határidőn belül is megtartsd. | Checkbox | igen |

> A Google-űrlap 8. kérdése (az időpont kiválasztása) itt már nem kell, mert azt a naptár adja.
> A 7. és 8. kérdés leírásába (Description) tedd be a linkeket:
> `https://nyevelkanoemi.netlify.app/adatkezelesi-tajekoztato` és `https://nyevelkanoemi.netlify.app/aszf`.

**Apps fül → Stripe:** kapcsold be (**Enable**), majd:
- **Price:** `14000`
- **Currency:** **HUF**. ⚠️ Ellenőrizd, hogy van-e forint a listában. Ha nincs, **szólj**, mielőtt bármi mást választanál.
- Payment option: **Collect payment on booking** (a foglaláskor fizet)

**Mentés** (Save).

### 2.5. E-mailek, lemondás
- A Cal.com automatikusan küld visszaigazolást a szülőnek és Noéminek is. A levélben van egy
  **Reschedule / Cancel** link.
- **Workflows** menü → **Create** → *„Before event starts”* → **24 órával előtte** e-mailes
  emlékeztető a résztvevőnek. Az ingyenes csomagban ez elérhető lehet. Ha nem, nem baj.
- ⚠️ **Lemondás esetén a pénz NEM megy vissza automatikusan.** Ha valaki 24 órán túl lemondja,
  Noéminek a **Stripe → Payments → az adott fizetés → Refund** gombbal kell visszautalnia
  (ez kb. 1 perc). Így van leírva az ÁSZF-ben is.

### 2.6. Próbafoglalás
1. Nyisd meg a `cal.com/nyevelka-noemi/felmeres` linket egy **másik böngészőben** (vagy inkognitóban).
2. Foglalj egy időpontot, és fizess egy saját kártyával.
3. Nézd meg, hogy:
   - megjött-e a visszaigazoló e-mail a videóhívás linkjével,
   - bekerült-e a Google-naptárba,
   - látszik-e a fizetés a Stripe-ban (*Payments*),
   - látszanak-e a kérdésekre adott válaszok (a Cal.com-ban: *Bookings* → a foglalás).
4. Utána **mondd le**, és a Stripe-ban **Refund** → így azt is kipróbáltad. A visszatérítésnél a
   Stripe-díj nem jár vissza, ez kb. 300 Ft, ami ennek a tesztnek az ára.

### 2.7. Ha minden működik
Küldd el nekem a linket (pl. `nyevelka-noemi/felmeres`). Én beállítom a Netlify-on
(`VITE_CAL_LINK` környezeti változó), és onnantól a weboldal **Foglalás** részében ez a naptár jelenik meg.

---

## 3. Számla – Számlázz.hu + Stripe

A Stripe **nem állít ki magyar számlát**, és a Számlázz.hu-nak **nincs kész összekötése a Stripe-pal**.
Két lehetőség van:

### A) Kézzel (ezt javaslom az induláshoz)
Minden kártyás fizetésről a Stripe e-mailt küld Noéminek („Payment received”). Ilyenkor:
1. A Cal.com-ban (*Bookings*) megnézi a foglalást: **számlázási név és cím**, e-mail.
2. A Számlázz.hu-ban új számla:
   - vevő: a számlázási név és cím, e-mail,
   - tétel: *Online logopédiai felmérés (60 perc)*, 14 000 Ft (az ÁFA-kulcs és az adómentességi
     jelölés ugyanaz, mint a többi számláján),
   - **fizetési mód: Bankkártya**, és **kifizetettnek** jelölve (a teljesítés dátuma a fizetés napja),
   - **e-mailben elküldve** a vevőnek.
3. Lemondáskor és visszatérítéskor: **sztornó számla** a Számlázz.hu-ban.

Ez fizetésenként 2–3 perc. Heti néhány felmérésnél bőven elég.

> **Könyvelés:** a Stripe a díjat levonja, és a maradékot utalja. Tehát a bankba pl. 13 650 Ft
> érkezik, a számla viszont 14 000 Ft-ról szól. A különbség a Stripe díja, ami költség. A Stripe
> havonta letölthető kimutatást ad róla (*Reports* / *Documents*). **Ezt mondjátok el a
> könyvelőnek**, és kérdezzétek meg, milyen formában kéri.

### B) Automatikusan (később, ha sok lesz a foglalás)
Egy kis program a Netlify-on: a Stripe minden sikeres fizetésnél szól neki, ő pedig a
**Számlázz.hu Számla Agent** felületén kiállítja és elküldi a számlát. Ehhez kell egy
**Számla Agent kulcs** a Számlázz.hu-fiókból. Ezt meg tudom írni, de csak az indulás után, ha
a kézi út már működik, és ki tudjuk próbálni. Fizetős közvetítő szolgáltatások (pl.
SalesAutopilot) is tudják, de havidíjasak.

---

## Ami még nyitott

- [ ] **Zoom vagy Google Meet?** (az ingyenes Zoom 40 perces korlátja miatt)
- [ ] Van-e **könyvelő**? Ha igen, a neve vagy a cége bekerül az adatkezelési tájékoztató adatfeldolgozói közé.
- [ ] Szolgáltatásképek (`public/szolgaltatas-logopedia.jpg`, `public/szolgaltatas-joga.jpg`). Amíg nincsenek, egy kék ikonos háttér jelenik meg a kártyákon.
- [ ] Facebookos és szülői értékelések szövege, ha mehetnek ki.
- [ ] A kapcsolati űrlap még nem küld semmit. Vagy bekötjük (Netlify Forms, ingyenes), vagy kivesszük, és csak az e-mail marad.
