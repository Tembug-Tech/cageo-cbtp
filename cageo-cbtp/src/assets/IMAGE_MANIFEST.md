# CAGEO-CBTP Sarl — Image Manifest
# All images extracted from the official company presentation document
# Cabinet de Géotechnique — Construction, Bâtiment et Travaux Publics

---

## 🏢 COMPANY BRANDING (2 images)

| File | Description (FR) | Description (EN) | Use on Website |
|------|-----------------|-----------------|----------------|
| 01_company_banner.jpeg | Bannière principale de l'entreprise | Company main banner | Hero section, About page banner |
| 02_company_logo.png | Logo / photo de présentation CAGEO-CBTP | Company logo / presentation photo | Navbar logo, Footer, About page |

---

## 🔬 EQUIPMENT — LABORATORY (16 images)

| File | Description (FR) | Description (EN) | Page |
|------|-----------------|-----------------|------|
| 03_sieve_column.png | Colonne de tamis | Sieve column | Equipment page — Lab Testing tab |
| 04_casagrande_machine.jpeg | Appareil de Casagrande | Casagrande machine | Equipment page — Lab Testing tab |
| 05_laboratory_label.jpeg | Étiquette laboratoire | Laboratory label | Equipment page — Lab Testing tab |
| 06_cbr_proctor_mould.jpeg | Moules CBR et Proctor | CBR and Proctor mould | Equipment page — Lab Testing tab |
| 07_dame_proctor.jpeg | Dame Proctor modifié | Modified Proctor hammer | Equipment page — Lab Testing tab |
| 08_scale_30kg.jpeg | Balance 30 kg | 30 kg scale | Equipment page — Lab Testing tab |
| 09_scale_10kg.jpeg | Balance 10 kg | 10 kg scale | Equipment page — Lab Testing tab |
| 10_punching_machine.jpeg | Presse / machine de poinçonnage | Punching / press machine | Equipment page — Lab Testing tab |
| 11_electric_oven.jpeg | Étuve électrique 300L | Electric oven 300L | Equipment page — Lab Testing tab |
| 12_pressiometre_menard.jpeg | Pressiomètre Ménard | Ménard pressuremeter | Equipment page — Soil Recon tab |
| 13_core_drill.jpeg | Machine sondage carotté | Core drill machine | Equipment page — Soil Recon tab |
| 14_heavy_dynamic_penetrometer.jpeg | Pénétromètre dynamique lourd | Heavy dynamic penetrometer | Equipment page — Soil Recon tab |
| 15_sand_equivalent_apparatus.png | Appareil d'équivalent de sable | Sand equivalent apparatus | Equipment page — Lab Testing tab |
| 16_rice_grain_densitometer.jpeg | Densitomètre à grains de riz | Rice-grain densitometer | Equipment page — Site Control tab |
| 17_membrane_densitometer.jpeg | Densitomètre à membranes | Membrane densitometer | Equipment page — Site Control tab |
| 18_penetrometer_vicat_1.jpeg | Pénétromètre + machine VICAT (vue 1) | Penetrometer + VICAT machine (view 1) | Equipment page — Lab Testing tab |
| 19_penetrometer_vicat_2.jpeg | Pénétromètre + machine VICAT (vue 2) | Penetrometer + VICAT machine (view 2) | Equipment page — Lab Testing tab |
| 20_cylindrical_mould_16x32.png | Moule cylindrique 16x32 | Cylindrical mould 16x32 | Equipment page — Lab Testing tab |

---

## 🔧 EQUIPMENT — GEOPHYSICS & FIELD (2 images)

| File | Description (FR) | Description (EN) | Page |
|------|-----------------|-----------------|------|
| 21_geophysics_machine.jpeg | Machine géophysique | Geophysics machine | Equipment page — Soil Recon tab |
| 22_sclerometer.jpeg | Scléromètre | Sclerometer | Equipment page — Lab Testing tab |

---

## 💻 EQUIPMENT — OFFICE (2 images)

| File | Description (FR) | Description (EN) | Page |
|------|-----------------|-----------------|------|
| 23_desktop_computer.jpeg | Ordinateur de bureau | Desktop computer | Equipment page — Vehicles & Office tab |
| 24_laptop.jpeg | Ordinateur portable | Laptop | Equipment page — Vehicles & Office tab |

---

## 🏗️ FIELD WORK / PROJECT PHOTOS (7 images)

| File | Description (FR) | Description (EN) | Page |
|------|-----------------|-----------------|------|
| 25_fieldwork_project_1.png | Photo chantier / travaux terrain 1 | Field work / project photo 1 | Projects page, Home hero background |
| 26_fieldwork_project_2.png | Photo chantier / travaux terrain 2 | Field work / project photo 2 | Projects page |
| 27_fieldwork_project_3.jpeg | Photo chantier / travaux terrain 3 | Field work / project photo 3 | Projects page |
| 28_fieldwork_project_4.png | Photo chantier / travaux terrain 4 | Field work / project photo 4 | Projects page |
| 29_fieldwork_project_5.png | Photo chantier / travaux terrain 5 | Field work / project photo 5 | Projects page |
| 30_fieldwork_project_6.png | Photo chantier / travaux terrain 6 | Field work / project photo 6 | Projects page |
| 31_fieldwork_project_7.png | Photo chantier / travaux terrain 7 (grande) | Field work / project photo 7 (large) | Projects page, About page |

---

## 📌 HOW TO USE IN THE REACT PROJECT

1. Copy all images into `src/assets/images/` in your React project
2. Import them in each component:
```jsx
import companyBanner from '../assets/images/01_company_banner.jpeg'
import sieveColumn from '../assets/images/03_sieve_column.png'
// etc.
```

### Suggested mapping per page:

**Home.jsx — Hero background:**
→ `25_fieldwork_project_1.png` or `01_company_banner.jpeg`

**About.jsx — Company photo:**
→ `02_company_logo.png` + `31_fieldwork_project_7.png`

**Equipment.jsx — Tab: Reconnaissance des Sols:**
→ image12, image13, image14, image21

**Equipment.jsx — Tab: Essais de Laboratoire:**
→ image03, image04, image05, image06, image07, image08, image09, image10, image11, image15, image18, image19, image20, image22

**Equipment.jsx — Tab: Contrôle de Chantiers:**
→ image16, image17

**Equipment.jsx — Tab: Véhicules & Bureau:**
→ image23, image24

**Projects.jsx — Project cards:**
→ image25, image26, image27, image28, image29, image30, image31

---

*Total: 31 images extracted from official CAGEO-CBTP Sarl company document*
