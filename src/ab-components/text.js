import { getFromScope, setInScope, getPropsPT } from "../functions/createHtmlCode"

export default {
  props: {
    "x": {
      type: Number,
      default: 0
    },
    "y": {
      type: Number,
      default: 0
    },
    "style": String,
  },
  create(x,y, style, clazz, pt,scope){
    if(!style) style="";
    let grafik=getFromScope(scope,"grafik");
    console.log(grafik);
    clazz=("text "+clazz).trim();
    let open=`<text x="${x}" y="${-y}" style="${style}" class="${clazz}" ${pt} >`;
    let close="</text>";
    return {open,close};
  },
  createFromHtml(node,nodeCode,scope){
    let {props,pt}=getPropsPT(node,nodeCode,this.props,scope);
    return this.create(props.x,props.y,props.style,props.clazz,pt,scope);
  }
}