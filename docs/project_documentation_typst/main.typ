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
            leading: 1.5em,
            spacing: 5mm,
        )
    doc
}

#show: config.with()

= Popis projektu

= Návrhy UI
#figure(
image("../assets/UI-Example-Main-Page.svg", alt: "Návrh UI rozhraní hlavní stránky"),
caption: "Návrh UI rozhraní hlavní stránky"
)
#figure(
image("../assets/UI-Example-Summary-Page.svg", alt: "Návrh UI rozhraní stránky s výsledky a zpracováním"),
caption: "Návrh UI rozhraní stránky s výsledky a zpracováním"
)

= Technologie

