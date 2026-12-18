import {html} from "@codemirror/lang-html"

const textTags=["div","abc","abstand","bild","box","grafik","formel","titel","mathe-trainer","hessenkasten","daneben","zentriert", "titel-klausur","punktspiegel","notenspiegel","punkte", "codebox"];
const topTags=["fusszeile","kopfzeile","seite"];
const graphicTags=["karopapier","kreis","ksystem","text","kurve","pfeil","text"];

const abHtml=html({
  selfClosingTags: true,

  extraTags: {
    "seite": {
      attrs: {
        "titel": null
      },
      globalAttrs: false,
      children: textTags.concat(["aufgabe","material"])
    },
    "aufgabe": {
      attrs: {
        "titel": null,
        punkte: null
      },
      globalAttrs: false,
      children: textTags
    },
    "abc": {
      attrs: {
        "spalten": ["1","2","3","4","5","6","7"],
        zeichen: ["a)","1)","1.", "(A)", "◼"]
      },
      globalAttrs: false,
      children: ["div","box","formel"]
    },
    "formel": {
      attrs: {
        "block": null
      },
      globalAttrs: false,
      children: []
    },
    kopfzeile: {
      attrs: {
        "links": ["true","false"],
        rechts: ["true","false"],

      },
      globalAttrs: false
    },
    fusszeile: {
      attrs: {
        "links": ["true","false"],
        rechts: ["true","false"],

      },
      globalAttrs: false
    },
    "abstand": {
      attrs: {
        "x": ["1cm","2.5cm"],
        "y": ["1cm","2.5cm"]
      },
      globalAttrs: false,
      children: []
    },
    grafik: {
      attrs: {
        x: ["-2.5:5.5"],
        y: ["-3.5:6.5"],
        "zoom-x": ["1"],
        "zoom-y": ["1"]
      },
      globalAttrs: false,
      children: graphicTags
    },
    ksystem: {
      attrs: {
        x: ["-2:5:1"],
        y: ["-3:6:2"],
      },
      globalAttrs: false,
      children: graphicTags
    },
    text: {
      attrs: {
        x: ["0"],
        y: ["0"],
      },
      globalAttrs: false,
    },
    setup: {
      attrs: {
        papier: ["21x29.7","29.7x21","14.8x21","21x14.8"],
        punkte: ["(# P)","#P"],
        aufgabe: ["#aufgabe","A#aufgabe","#aufgabe."]
      },
      globalAttrs: false,
      children: null
    },
    bild: {
      attrs: {
        datei: null,
        breite: ["3cm"],
        hoehe: ["3cm"],
        links: ["0cm"],
        rechts: ["0cm"],
        oben: ["0cm"],
        unten: ["0cm"],
      },
      globalAttrs: false,
      children: null
    },
    box: {
      attrs: {
        links: ["0cm"],
        rechts: ["0cm"],
        oben: ["0cm"],
        unten: ["0cm"],
      },
      globalAttrs: false,
      children: textTags.concat(["aufgabe","material"])
    },
    hessenkasten: {
      attrs: {
        breite: ["4cm","5cm","6cm","7cm","8cm"]
      },
      globalAttrs: false,
      children: textTags
    },
    titel: {
      attrs: {
        groesse: ["1","2","3","4"]
      },
      globalAttrs: false,
      children: textTags
    },
    punktspiegel: {
      globalAttrs: false
    },
    notenspiegel: {
      globalAttrs: false
    },
    punkte: {
      attrs: {
        
      },
      globalAttrs: false,
      children: null
    },
    "titel-klausur": {
      attrs: {
        gruppe: ["7b"],
        zeit: ["45","60","90"],
        hilfsmittel: ["keine","Taschenrechner, Operatorenliste"],
        punkte: ["auto","50"]
      },
      globalAttrs: false,
      children: textTags
    },
    "mathe-trainer": {
      attrs: {
        link: null,
        nummer: ["1","2","3","4","5","6","7","8","9"],
        spalten: ["1","2","3","4"],
        hoehe: ["1cm","2cm","3cm","4cm","5cm","6cm"],
        seed: ["1","2","3","4","5"]
      },
      globalAttrs: false,
      children: null
    },
    fragment: {
      attrs: {
        name: null,
      },
      globalAttrs: false,
      children: null
    },
    weblink: {
      attrs: {
        
      },
      globalAttrs: false,
      children: null
    },
    daneben: {
      attrs: {
        links: null
      },
      globalAttrs: false,
      children: textTags
    },
    zentriert: {
      globalAttrs: false,
      children: textTags
    },
    punkt: {
      attrs: {
        x: ["0"],
        y: ["0"],
        form: [".","x"],
        pos: ["n","s","w","o","nw","no","sw","so"],
        winkel: ["0","90","180","270"],
        farbe: ["black","red","blue","green"],
        groesse: ["0.25pt", "0.5pt", "1pt","2pt"]
      },
      globalAttrs: false,
      children: null
    },
    kurve: {
      attrs: {
        x: ["-3:6"],
        farbe: ["black","red","blue","green"],
        punkte: ["black","red","blue","green"],
      },
      globalAttrs: false,
      children: null
    },
    karopapier: {
      attrs: {
        x: ["-2:5"],
        y: ["-4:6"],
        breite: ["0.5","1"],
        hoehe: ["0.5","1"]
      },
      globalAttrs: false,
      children: null
    },
    pfeil: {
      attrs: {
        x1: ["0"],
        y1: ["0"],
        x2: ["2"],
        y2: ["2"],
        spitze: ["dreieck"]
      },
      globalAttrs: false,
      children: null
    },
    def: {
      attrs: {
        name: ["tag"],
        params: ["x=5,y=6"],
      },
      globalAttrs: false
    },
    if: {
      attrs: {
        cond: ["1<2"],
      },
      globalAttrs: false
    },
    else: {
      attrs: {
        
      },
      globalAttrs: false
    },
    elseif: {
      attrs: {
        cond: ["1<2"],
      },
      globalAttrs: false
    },
    loop: {
      attrs: {
        for: ["(a,i) in $.array"],
        //until: ["$.a>2"]
      },
      globalAttrs: false
    },
    codebox: {
      attrs: {

      },
      globalAttrs: false
    },
    erwartungshorizont: {
      attrs: {

      },
      globalAttrs: false,
      children: ["seite"]
    },
    "eh-aufgabe": {
      attrs: {
        name: ["A1","A2","A3","A4"]
      },
      globalAttrs: false,
      children: ["eh-zeile"]
    },
    "eh-zeile": {
      attrs: {
        punkte: ["1:0:0","0:1:0","0:0:1"]
      },
      globalAttrs: false,
      children: textTags
    }
  }
});

export default abHtml;