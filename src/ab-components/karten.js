import { getFromScope, setInScope, getPropsPT } from "../functions/createHtmlCode"
import seite from "./seite";

export default {
  props: {
    daten: Array,
    breite: Number,
    hoehe: Number
  },
  create(daten,breite, hoehe, pt,scope){
    let r=Math.floor(Math.random()*100000000);
    let seitenrand=1;
    let cols=Math.floor((scope.setup.papier.breite-2*seitenrand)/breite);
    let rows=Math.floor((scope.setup.papier.hoehe-2*seitenrand)/hoehe);
    let seiteHTML=seite.create(false,"",scope);
    seiteHTML.open=JSON.stringify(seiteHTML.open);
    seiteHTML.close=JSON.stringify(seiteHTML.close);
    console.log(rows,cols);
    let open=`<div id="karten${r}">`;
    let close=`</div><script>
      let div=document.getElementById("karten${r}");
      let daten=${daten};
      let rows=${rows};
      let cols=${cols};
      console.log(div,daten,scope);
      let html="";
      for(let i=0;i<daten.length;i++){
        if (i%(cols*rows)==0){
          if(i>0){
            html+="</div>";
            html+=${seiteHTML.close};
          }
          html+=${seiteHTML.open};
          html+="<div class='kartenseite'>";
        }
        html+="
      }
      html+="</div>";
      html+=${seiteHTML.close};
      div.innerHTML=html;
    </script>`;
    return {open,close};
  },
  createFromHtml(node,nodeCode,scope){
    let {props,pt}=getPropsPT(node,nodeCode,this.props,scope);
    return this.create(props.daten,props.breite, props.hoehe,pt,scope);
  }
}