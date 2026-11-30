import { getFromScope, setInScope, getPropsPT, getTagContentAsString, getReferenceFromScope } from "../functions/createHtmlCode"

export default {
  props: {
    name: String
  },
  create(name, pt,scope){
    // let ref=getReferenceFromScope(scope,name);
    // if(!ref) return {open: "Unbekannte Referenz "+name,close: ""};
    let open=`<a data-reference="${name}"  class="ref-material" ${pt}>`;

    let close="</a>";
    return {open,close};
  },
  createFromHtml(node,code,scope){
    let {props,pt}=getPropsPT(node,code,this.props,scope);
    return this.create(props.name,pt,scope);
  }
}
