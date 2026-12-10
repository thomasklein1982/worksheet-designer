import { getFromScope, setInScope, getPropsPT } from "../functions/createHtmlCode";

export default {
  props: {
    
  },
  isTemplate: true,
  create(pt,scope, getAsTemplate){
    if(getAsTemplate){
      return "brief-anschrift-strasse";
    }
    let open=`<div class="brief-anschrift-strasse" ${pt}>`;
    let close=`</div>`;
    return {open,close};
  },
  createFromHtml(node,nodeCode,scope, getAsTemplate){
    let {props,pt}=getPropsPT(node,nodeCode,this.props,scope);
    return this.create(pt,scope, getAsTemplate);
  }
}