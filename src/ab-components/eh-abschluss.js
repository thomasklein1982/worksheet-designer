import { getFromScope, setInScope, getPropsPT } from "../functions/createHtmlCode";

export default {
  props: {
    
  },
  create(pt,scope){
    let eh=getFromScope(scope,"erwartungshorizont");
    let open=`<tr class="eh-abschluss"><td></td><td>Gesamt:</td><td>${eh.gesamt[0]}</td><td>${eh.gesamt[1]}</td><td>${eh.gesamt[2]}</td><td>${eh.gesamt[0]+eh.gesamt[1]+eh.gesamt[2]}</td></tr>`;
    if(eh.letzteAufgabeName){
      let name=eh.letzteAufgabeName;
      open+=`<script>
        window.e=null;
        e=document.querySelector("#eh-${name}-1");
        console.log(e,"#eh-${name}-1")
        e.textContent=${eh.aufgabe[0]};
        e=document.querySelector("#eh-${name}-2");
        e.textContent=${eh.aufgabe[1]};
        e=document.querySelector("#eh-${name}-3");
        e.textContent=${eh.aufgabe[2]};
        e=document.querySelector("#eh-${name}");
        e.textContent=${eh.aufgabe[0]+eh.aufgabe[1]+eh.aufgabe[2]};
      </script>`
    }
    let close=``;
    return {open,close};
  },
  createFromHtml(node,nodeCode,scope){
    let {props,pt}=getPropsPT(node,nodeCode,this.props,scope);
    return this.create(pt,scope);
  }
}