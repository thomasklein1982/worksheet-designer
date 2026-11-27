import { createHtmlCode, getPropsPT, getTagContentAsString, parseNode, pushLayerToScope } from "../functions/createHtmlCode";

export default {
  props: {
    name: String,
    params: String,
    style: String
  },
  create(name, params,style,treeNode,pt,scope){
    name=name.toLowerCase();
    let props={};
    if(params){
      let s=params.split(",");
      params=[];
      for(let i=0;i<s.length;i++){
        let p=s[i].split("=");
        let pname=p[0].toLowerCase();
        params.push({
          name: pname,
          default: p[1]
        });
        props[pname]={
          type: String,
          default: p[1]
        };
      }
      //absteigend nach Länge sortieren:
      params.sort((a,b)=>{
        return b.name.length-a.name.length;
      });
    }
    
    let customTag={
      name,
      params,
      props,
      style,
      treeNode,
      createFromHtml: function(tag,code,scope){
        let {props,pt}=getPropsPT(tag,code,this.props,scope);
        let newCode="";
        pushLayerToScope(scope,{
          customTag: tag,
          params: props
        });
        let child=this.treeNode.firstChild;
        while(child){
          newCode+=parseNode(code,child,scope);
          child=child.nextSibling;
        }
        if(this.params){
          for(let i=0;i<this.params.length;i++){
            let a=this.params[i].name;
            let p=props[a];
            let re=new RegExp("params."+a,"g");
            newCode=newCode.replace(re,p);
          }
        }
        return newCode;
      }
    }
    scope.customTags[name]=customTag;
    let open=null;
    let close=null;
    return {open,close};
  },
  createFromHtml(node,code,scope){
    let {props,pt}=getPropsPT(node,code,this.props,scope);
    return this.create(props.name,props.params,props.style,node,pt,scope);
  }
}