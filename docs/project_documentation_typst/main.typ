#let config(doc) = {
    set document(
        title:"Projektová dokumentace projektu Ephotobooth",
        author: "Miroslav Sklenář",
        keywords: "",)

    set page(
        header: [ _Projektová dokumentace projektu Ephotobooth_
        #h(1fr)
        Miroslav Sklenář],
        paper: "a4",
        margin: (
            top:25mm,
            bottom:30mm,
            left:30mm,
            right:25mm,
        ),
        numbering: "1",
        number-align: center,
        )

        set text(
            font: "New Computer Modern",
            size: 12pt,
            weight: "regular",
            region: "CZ",
            lang: "cs",
        )

        set par(
            justify: true,
            leading: 1em,
            spacing: 5mm,
        )

        //This adds more spacing after heading, this is used for cleaner look of the text
        //Found at https://forum.typst.app/t/how-to-add-spacing-around-headings-but-not-between-headings/5967
        show heading: it => {
        // Clever trick to reduce spacing between consecutive headings
        // See https://github.com/typst/typst/issues/2953
        let previous_headings = query(selector(heading).before(here(), inclusive: false))
        if previous_headings.len() > 0 {
        let prev_loc = previous_headings.last().location().position()
        let it_loc = it.location().position()
        if (it_loc.page == prev_loc.page and it_loc.x == prev_loc.x and it_loc.y - prev_loc.y < 60pt) { // threshold
            v(-1.5em) // amount to reduce spacing, could make this dependent on it.level
        }
        else {}
        }
        [#v(1em) #it #v(0.5em)]
    }
    doc
}

#show: config.with()

// WIP - Pridat uvodni stranu s logem

= Popis projektu

Projekt má sloužit jakožto online alternativa k fyzickým fotokoutkům v reálném světě. Zároveň kvůli soukromí uživatelů bude veškeré zpracování pouze na straně uživatele v prohlížeči a žádná data nebudou odesílána zpět na server. Uživatel, poté co se připojí na stránku, bude mít k dispozici živý náhled #footnote[Pouze pokud povolí přístup ke kameře] a několik základních možností pro nastavení focení. Poté se mu zobrazí všechny snímky a bude si moct vybrat formát pro export finálního souboru.

= Návrhy UI
U projektu jsou zamýšleny 2 stránky. Jedna hlavní, jež bude obsahovat živý obraz z kamery, možnosti pro změnu nastavení kamery a sekvence snímků a nakonec tlačítko pro zahájení.

#figure(
image("../assets/UI-Example-Main-Page.svg", alt: "Návrh UI rozhraní hlavní stránky"),
caption: "Návrh UI rozhraní hlavní stránky"
)

U druhé stránky se zobrazí výsledky (náhledy jednotlivých snímků) a možnosti pro export do žádaných formátů.

#figure(
image("../assets/UI-Example-Summary-Page.svg", alt: "Návrh UI rozhraní stránky s výsledky a zpracováním"),
caption: "Návrh UI rozhraní stránky s výsledky a zpracováním"
)

= Technologie

Aplikace bude přístupná buďto lokálně, kdy si ji uživatel bude muset nainstalovat a nebo na internetu jakožto webová stránka. #footnote[Adresa webové stránky bude zveřejněna až při dokončení projektu]
Pro vývoj a pro spuštění projektu lokálně jsou nutné tyto technologie:

- Počítač
- Webkamera či jiný nástroj pro záznam obrazu a schopný připojení k počítači
- Node.js
- Vite
- TypeScript
- Internetový prohlížeč

= Architektura

= Vstupní a výstupní formáty


