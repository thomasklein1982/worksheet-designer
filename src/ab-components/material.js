import { getFromScope, setInScope, getPropsPT, getTagContentAsString, addReferenceToScope } from "../functions/createHtmlCode"

export default {
  props: {
    titel: {
      type: String,
      default: ""
    },
    name: String
  },
  create(titel, name, pt,scope){
    scope.variables.material++;
    scope.endVariables.material++;
    addReferenceToScope(scope,name, "Material",scope.variables.material);
    let text="";
    if(titel){
      text=": "+titel;
    }
    let open=`<div id="ref-${name}" class="material" ${pt}><h3>Material ${scope.variables.material}${text}</h3>`;

    let close="</div>";
    return {open,close};
  },
  createFromHtml(node,code,scope){
    let {props,pt}=getPropsPT(node,code,this.props,scope);
    return this.create(props.titel,props.name,pt,scope);
  }
}
