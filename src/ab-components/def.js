import { createHtmlCode, getPropsPT, getTagContentAsString, parseNode, pushLayerToScope } from "../functions/createHtmlCode";

export default {
  props: {
    name: String,
    params: String,
    style: String
  },
  create(name, params,style,treeNode,pt,scope){
    name=name.toLowerCase();
    let s=params.split(",");
    params=[];
    let props={};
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
    
    let customTag={
      name,
      params,
      props,
      style,
      treeNode,
      createFromHtml: function(tag,code,scope){
        let {props,pt}=getPropsPT(tag,code,this.props,scope);
        console.log("create custom props",props);
        let newCode="";
        pushLayerToScope(scope,{
          customTag: tag
        });
        let child=this.treeNode.firstChild;
        while(child){
          newCode+=parseNode(code,child,scope);
          child=child.nextSibling;
        }
        for(let a in props){
          let p=props[a];
          let re=new RegExp("params."+a+"\\b","g");
          newCode=newCode.replace(re,p);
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