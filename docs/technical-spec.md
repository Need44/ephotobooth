# Technická specifikace projektu Ephotobooth

## Class diagram

<div style="text-align:center">
    <img src="./assets/ClassDiagram.svg" style="width:75%" alt="Class diagram for the project Ephotobooth">
</div>

## Použité technologie

- [Node.js](https://nodejs.org/en)
- [Vite](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/)

## Funkčnost částí aplikace

| Stránka           | Funkčnost                                                                     |
|-------------------|-------------------------------------------------------------------------------|
| Hlavní stránka    | Stránka s živým přenosem z kamery a možnostmi pro nastavení kamery/záznamu    |
| Souhrn            | Stránka s výsledky focení a možnostmi pro export                              |

## Datový logický model

### Photo

- id - číslo fotky (pořadí)
- bitmap - data(bitmapa) fotky
- previewURL - odkaz(na lokální adresu uložení) pro zobrazení náhledů ve stránce souhrnu
- width - šířka fotky
- height - výška fotky

## Architektura

| Třída                     | Co má na starost?                                                                                                         |
|---------------------------|---------------------------------------------------------------------------------------------------------------------------|
| App                       | Zapne celou aplikaci a zobrazuje potřebné View podle kontextu                                                             |
| ViewBooth                 | Stará se o hlavní část aplikace - focení. Zobrazuje live preview, nastavení kamery a spouští focení                       |
| CameraService             | Má na starost inicializaci kamery včetně zeptání se uživatele o přístup ke kameře                                         |
| PhotoboothSession         | Reprezentuje proces focení, kdy se stará o pauzy mezi fotkami a spouští funkci pro sejmutí fotky                          |
| Capturer                  | Sejme fotku a vrátí ji                                                                                                    |
| ViewSummary               | Stará se o finální část aplikace - zpracování a export. Zobrazuje výsledky focení a možnosti pro jejich další zpracování  |
| Exporter                  | Exportuje fotky do různých formátů pro stažení                                                                            |
