import { getFromScope, setInScope, getPropsPT } from "../functions/createHtmlCode";

export default {
  props: {
    name: String
  },
  create(name,pt,scope){
    let eh=getFromScope(scope,"erwartungshorizont");
    eh.aufgabeName=name;
    let open=`<tr></tr>`;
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
    eh.aufgabe=[0,0,0];
    let close=`<tr><td></td><td>Gesamt ${name}:</td><td id="eh-${name}-1"></td><td id="eh-${name}-2"></td><td id="eh-${name}-3"></td><td id="eh-${name}"></td></tr>`;
    eh.letzteAufgabeName=name;
    return {open,close};
  },
  createFromHtml(node,nodeCode,scope){
    let {props,pt}=getPropsPT(node,nodeCode,this.props,scope);
    return this.create(props.name,pt,scope);
  }
}