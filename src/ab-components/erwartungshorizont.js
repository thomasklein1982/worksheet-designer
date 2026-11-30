import { getFromScope, setInScope, getPropsPT } from "../functions/createHtmlCode";

export default {
  props: {
    
  },
  create(pt,scope){
    let open=`<div></div>`;
    let close=``;
    setInScope(scope,"erwartungshorizont",{
      gesamt: [0,0,0],
      aufgabe: [0,0,0],
      aufgabeName: "",
      letzteAufgabeName: null
    });
    return {open,close};
  },
  createFromHtml(node,nodeCode,scope){
    let {props,pt}=getPropsPT(node,nodeCode,this.props,scope);
    return this.create(pt,scope);
  }
}