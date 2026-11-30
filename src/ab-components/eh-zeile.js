import { getFromScope, setInScope, getPropsPT } from "../functions/createHtmlCode";

export default {
  props: {
    punkte: String
  },
  create(punkteString,pt,scope){
    if(!punkteString) punkteString="0:0:0";
    let punkte=punkteString.split(":");
    let eh=getFromScope(scope,"erwartungshorizont");
    let total=0;
    for(let i=0;i<eh.gesamt.length;i++){
      eh.gesamt[i]+=punkte[i]*1;
      eh.aufgabe[i]+=punkte[i]*1;
      total+=punkte[i]*1;
    }
    let open=`<tr><td>${eh.aufgabeName}</td><td>`;
    eh.aufgabeName="";
    let close=`</td><td>${punkte[0]}</td><td>${punkte[1]}</td><td>${punkte[2]}</td><th>${total}</th></tr>`;
    return {open,close};
  },
  createFromHtml(node,nodeCode,scope){
    let {props,pt}=getPropsPT(node,nodeCode,this.props,scope);
    return this.create(props.punkte,pt,scope);
  }
}