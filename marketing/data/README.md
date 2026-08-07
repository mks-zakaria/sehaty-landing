# Béni Mellal-Khénifra healthcare dataset (OpenStreetMap)

**Extracted:** 2026-08-06 (UTC)
**Source:** OpenStreetMap, via the public Overpass API — `https://overpass-api.de/api/interpreter`
**Status:** RAW EXTRACT — NOT IMPORTED, NOT VERIFIED. Human review required before any import.

## Files

| File | Rows | Contents |
|---|---|---|
| `beni-mellal-khenifra-doctors.csv` | 112 | doctors, dentists, clinics, hospitals, one laboratory |
| `beni-mellal-khenifra-pharmacies.csv` | 370 | pharmacies only (not doctors — kept separate deliberately) |

Both files are **UTF-8 with BOM**, CRLF line endings, RFC-4180 quoting (Excel opens
the Arabic / Tifinagh / French names correctly without a manual import step).

Columns (identical in both files):

```
osm_type,osm_id,name,category,speciality,city,street,phone,website,opening_hours,lat,lon,source
```

`osm_type` + `osm_id` is the stable primary key. Any row can be checked against the
live object at `https://www.openstreetmap.org/{osm_type}/{osm_id}`.

## Licence and attribution — REQUIRED

The data is © OpenStreetMap contributors and is published under the
**Open Database License (ODbL) v1.0** (<https://opendatacommons.org/licenses/odbl/>).

If any of this data is published — in the Sehaty app, on the website, in an export,
or in a printed directory — the following must be visible to the end user:

> © OpenStreetMap contributors — data available under the Open Database License (ODbL)

ODbL is a **share-alike** licence. A derived database that is publicly distributed
must itself be offered under ODbL. If Sehaty's practitioner table will contain
proprietary records mixed with these, get a decision on the licence boundary
(produced work vs derived database) before publishing. This is a legal question, not
a technical one.

## Exact Overpass queries used

The region was first resolved to an OSM relation:

```overpassql
[out:json][timeout:60];
relation["boundary"="administrative"]["admin_level"="4"]["name"~"Mellal"];
out tags;
```

→ relation **4734547**, `Béni Mellal-Khénifra ⴰⵢⵜ ⵎⵍⵍⴰⵍ-ⵅⵏⵉⴼⵕⴰ بني ملال-خنيفرة`
(Overpass area id `3604734547`).

### 1. Main extraction query (this is what produced both CSVs)

```overpassql
[out:json][timeout:180];
area(3604734547)->.searchArea;
(
  nwr["amenity"~"^(doctors|clinic|hospital|dentist|pharmacy)$"](area.searchArea);
  nwr["healthcare"](area.searchArea);
);
out center tags;
```

→ 482 elements (460 nodes, 22 ways).

### 2. City-radius cross-check (verification only — produced no extra rows)

Run to confirm the region polygon was not silently clipping POIs near the boundary:

```overpassql
[out:json][timeout:180];
(
  node["place"~"^(city|town)$"]["name"~"Béni Mellal|Beni Mellal|Khénifra|Khenifra|Kasba Tadla|Oued Zem|Khouribga|Fquih Ben Salah|Fkih Ben Salah|Azilal|Demnate|Zaouiat Cheikh|El Ksiba|Souk Sebt Oulad Nemma|Boujad|Bejaad"](30.8,-7.9,33.5,-5.5);
)->.cities;
(
  nwr["amenity"~"^(doctors|clinic|hospital|dentist|pharmacy)$"](around.cities:15000);
  nwr["healthcare"](around.cities:15000);
);
out center tags;
```

→ 458 elements, **all of them already present** in query 1. Zero new records. The
region query is a strict superset, so the extraction is complete for these tags.

### 3. Commune boundaries (used only to fill the `city` column)

```overpassql
[out:json][timeout:180];
area(3604734547)->.searchArea;
relation["boundary"="administrative"]["admin_level"="8"](area.searchArea);
out geom;
```

→ 135 communes.

## How each column was filled

Nothing in these files is inferred, guessed or completed. Every value is either a
verbatim OSM tag string, a coordinate straight from OSM, or the name of the OSM
boundary that geometrically contains the point. Unknown values are **empty strings**.

| Column | Rule |
|---|---|
| `osm_type`, `osm_id` | verbatim |
| `name` | `name` tag, verbatim (may be French, Arabic, Tifinagh or a mix) |
| `category` | `amenity` if present, else `healthcare` |
| `speciality` | `healthcare:speciality` if present; otherwise, **for non-pharmacy rows only**, the verbatim `description` tag, else the verbatim `note` tag. This fallback is why the column sometimes holds free French prose ("spécialiste en gastro-entérologie") rather than a controlled term. Nothing was translated or normalised. |
| `city` | the `name` of the OSM `admin_level=8` commune whose polygon contains the point (point-in-polygon, Shapely). All 482 rows resolved this way; the `addr:city` tag was **not** needed. Multi-script boundary names were truncated to their Latin run (`Beni Mellal ⴰⵢⵜ ⵎⵍⵍⴰⵍ بني ملال` → `Beni Mellal`) — characters were removed, never added. |
| `street` | `addr:street`, else `addr:place` |
| `phone` | first of `phone`, `contact:phone`, `contact:mobile`, `mobile`. 8 doctor rows hold **several numbers separated by `;`** — split before import. |
| `website` | first of `website`, `contact:website`, `contact:facebook`, `facebook` |
| `opening_hours` | verbatim (OSM opening_hours syntax; one value is malformed — see below) |
| `lat`, `lon` | node coordinates, or Overpass `center` for ways. Present on all 482 rows. |
| `source` | literal `openstreetmap` |

### `city` sanity check

The derived commune was compared against the raw `addr:city` tag on the 435 rows
that carry one. Only 7 distinct disagreements, all benign (casing, transliteration,
or a hospital sitting in a peri-urban commune while tagged with the nearby city):

```
boundary=Beni Mellal      | addr:city=بني ملال
boundary=Boulanouare      | addr:city=Khouribga
boundary=Fkih Ben Salah   | addr:city=Fkeh Ben Salah
boundary=Khouribga        | addr:city=CHP KHOURIBGA
boundary=Khouribga        | addr:city=chp khouribga
boundary=M'rirt           | addr:city=MRIRT
boundary=Oulad Abdoune    | addr:city=Khouribga
```

Note the `city` values are OSM **commune** names, so a POI on the edge of Khouribga
may be filed under `Boulanouare` or `Oulad Abdoune` rather than `Khouribga`.

## Per-city row counts

| Commune (OSM admin_level=8) | Doctors file | Pharmacies file | Total |
|---|---:|---:|---:|
| Beni Mellal | 76 | 79 | 155 |
| Khouribga | 6 | 80 | 86 |
| Fkih Ben Salah | 1 | 45 | 46 |
| Khenifra | 3 | 36 | 39 |
| Oued Zem | 3 | 28 | 31 |
| Kasba Tadla | 4 | 18 | 22 |
| Bejaad (Boujad) | 0 | 19 | 19 |
| Azilal | 6 | 10 | 16 |
| Souk Sebt Oulad Nemma | 0 | 14 | 14 |
| M'rirt | 0 | 11 | 11 |
| Demnate | 0 | 9 | 9 |
| Boujniba | 0 | 5 | 5 |
| Oulad Abdoune | 0 | 4 | 4 |
| Oulad Said l'Oued | 2 | 2 | 4 |
| Ait Tamlil | 1 | 1 | 2 |
| El Kbab | 0 | 2 | 2 |
| Krifate | 0 | 2 | 2 |
| Ait Ouqabli | 1 | 0 | 1 |
| Ait Taguella | 0 | 1 | 1 |
| Anergui | 1 | 0 | 1 |
| Boulanouare | 0 | 1 | 1 |
| Boutferda | 1 | 0 | 1 |
| Had Boumoussa | 1 | 0 | 1 |
| Imlil | 1 | 0 | 1 |
| Moha Ou Hammou Zayani | 1 | 0 | 1 |
| Ouaouizaght | 1 | 0 | 1 |
| Ouaoumana | 0 | 1 | 1 |
| Taghzirt | 0 | 1 | 1 |
| Tagleft | 1 | 0 | 1 |
| Tighassaline | 1 | 0 | 1 |
| Tilougguite | 0 | 1 | 1 |
| Zaouiat Ahansal | 1 | 0 | 1 |
| **TOTAL** | **112** | **370** | **482** |

### Requested cities that returned nothing

Both of these communes exist as OSM boundaries inside the region and were inside the
query area, but have **zero** healthcare POIs mapped at all:

- **El Ksiba** — 0 doctors, 0 pharmacies
- **Zaouiat Cheikh** — 0 doctors, 0 pharmacies

Additionally these towns have pharmacies but **no doctor/clinic/hospital record at
all**: Bejaad (Boujad), Souk Sebt Oulad Nemma, M'rirt, Demnate, Boujniba.

(Midelt was excluded as instructed — it is in Drâa-Tafilalet, not this region.)

### Category breakdown, doctors file

| `category` | Rows |
|---|---:|
| doctors | 44 |
| dentist | 28 |
| hospital | 24 |
| clinic | 14 |
| laboratory | 1 |
| yes | 1 |

`category=yes` is an under-tagged OSM object (`healthcare=yes`) — it says a health
facility is there but not what kind. Treat it as unknown.

---

## Data quality — read this before importing anything

### Doctors file (112 rows)

| Check | Rows | % |
|---|---:|---:|
| **has a phone number** | 76 | **67.9%** |
| has a street (`addr:street`/`addr:place`) | 76 | 67.9% |
| has a city | 112 | 100% |
| has some address (street or city) | 112 | 100% |
| has a speciality (incl. free-text fallback) | 44 | 39.3% |
| has `healthcare:speciality` (structured) | 8 | 7.1% |
| has opening hours | 6 | 5.4% |
| has a website | 6 | 5.4% |
| **no name at all** | 9 | 8.0% |
| **generic name only** | 13 | 11.6% |
| **usable specific name** | 90 | **80.4%** |
| name identifies a practitioner (`Dr`/`Docteur`) | 23 | 20.5% |
| **specific name AND a phone number** | 70 | **62.5%** |

### Pharmacies file (370 rows)

| Check | Rows | % |
|---|---:|---:|
| **has a phone number** | 13 | **3.5%** |
| has a street | 111 | 30.0% |
| has a city | 370 | 100% |
| has opening hours | 5 | 1.4% |
| has a website | 2 | 0.5% |
| **no name at all** | 7 | 1.9% |
| **generic name only** | 2 | 0.5% |
| **usable specific name** | 361 | **97.6%** |

### Rows with no name at all (unusable as a listing without a survey)

Doctors file — 9 rows:
`way/789180918` (hospital, Beni Mellal), `node/4231695340` (doctors, Beni Mellal),
`way/1075549119` (hospital, Imlil), `way/183451845` and `way/256581793` (hospitals,
Kasba Tadla), `way/259583568` (clinic, Kasba Tadla), `way/592872447` (hospital,
Khenifra), `way/591443010` and `way/591443017` (hospitals, Oued Zem).

Pharmacies file — 7 rows: `node/11453982029`, `way/257057006`, `node/1992439593`,
`node/1992439597`, `node/1992439603`, `node/3206572946`, `node/8118998972`.

### Generic names (present, but identify a facility type, not a practice)

Doctors file: `Centre Dentaire`, `Centre de Santé Rural`, `Centre de Santé Rural
Niveau 2`, `Dentiste`, `dentiste`, `Dispensaire`, `dispensaire مستوصف`, `Hôpital`,
`Hopital provincial`, `laboratoire dentaire`, `مستشفى`.

Pharmacies file: `صيدلية`, `Pharmacie du Centre`.

The generic-name test removes filler vocabulary (pharmacie / cabinet / centre / santé
/ hôpital / dr / niveau / roman numerals / digits …) and flags the name if nothing is
left. It is a heuristic: `Pharmacie du Centre` is probably a real trading name and is
a false positive, so treat 13 / 2 as an upper bound.

### Other known defects

- **`website` sometimes holds an email address.** `node/4228604144` →
  `grane01@gmail.com`, `node/4228604161` → `A.Ghalloudi@gmail.com`, and in the
  pharmacies file `myparafbs@gmail.com`. Mis-tagged in OSM; do not render these as
  links. One pharmacy website is the malformed `https://www.facebook.com/para Ainasserdoune`.
- **Multi-value phone fields.** 8 doctor rows contain 2–3 numbers joined by `; `.
- **One malformed `opening_hours`:** `Mo-Fr 09:00-13:00 16:00-19:00     Sat 09:00-13:00`
  (`Sat` is not valid OSM syntax; should be `Sa`, and the two ranges need a comma).
- **`speciality` is free text, mixed language, and misspelled in places**
  ("churirgie générale", "gastro-entrologie", "GENERLISTE", "PHOMATOLOGUE").
  It needs mapping to a controlled vocabulary by a human who reads French.
- **Names mix scripts** (`Grande Pharmacie de l'Atlas صيدلية الأطلس الكبرى`).
- **No freshness signal.** OSM has no "last verified" for most of these. A large
  block of the Béni Mellal doctor entries share a contiguous id range
  (`node/42286…`), i.e. a single bulk import from around 2016. Ten-year-old
  practitioner records: phones may be dead and practices may have moved or closed.
- **Hospitals are mapped as building polygons** (`way/…`), so `lat`/`lon` is the
  building centroid, not an entrance.

### Honest verdict

- **Import-ready as-is: none of it.** No row has been verified against reality.
- **Best candidate slice: 70 rows** (62.5% of the doctors file) have **both** a
  specific name **and** a phone number. They break down as Béni Mellal 63, Azilal 4,
  Khouribga 2, Khénifra 1. That is the realistic size of a first, phone-verifiable
  batch — and it is essentially a Béni Mellal city dataset, not a regional one.
- The remaining 42 doctor rows need a name, a phone, or both before they can be listed.
- The pharmacies file is a good **map layer** (97.6% named, 100% geocoded) but a bad
  **contact directory** (3.5% have a phone).
- Coverage outside Béni Mellal city is poor and should not be presented as a regional
  directory: Khouribga, a city of ~200k, has 6 doctor records; Fkih Ben Salah has 1;
  El Ksiba and Zaouiat Cheikh have 0.

Suggested next step: verify the ~76 named-with-phone doctor rows by phone before any
of them reach users, and treat the rest as leads rather than listings.
