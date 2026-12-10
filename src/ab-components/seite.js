import { setInScope, getPropsPT, parseNode, getFromScope } from "../functions/createHtmlCode";
import kopfzeile from "./kopfzeile-alt";

export default{
  props: {
    brief: {
      type: Boolean,
      default: false
    }
  },
  create(brief,pt,scope){
    let eh=getFromScope(scope,"erwartungshorizont");
    if(!eh){
      scope.variables.seite++;
      scope.endVariables.seite++;
    }
    let templates=["links","mitte","rechts"];
    let open=`<div class='papier'><div class="seite"><div class="kopfzeile">`;
    let template;
    for(let i=0; i<templates.length;i++){
      template=scope.templates["kopfzeile-"+templates[i]];
      if(template){
        let code=parseNode(template.code,template.node,scope,true);
        open+=code;
      }
    }
    open+=`</div>`;
    open+=`<div class="seiteninhalt">`;
    if(brief){
      open+=`<div class="brief-anschriftfeld">`;
      let templates=["absender","anschrift-name","anschrift-strasse","anschrift-ort","anschrift-zusatz"];
      for(let i=0;i<templates.length;i++){
        template=scope.templates["brief-"+templates[i]];
        if(template){
          let code=parseNode(template.code,template.node,scope,true);
          open+=code;
        }
      }
      open+=`</div>`;
      open+=`<div class="faltmarke-1"></div>`;
      open+=`<div class="faltmarke-2"></div>`;
      open+=`<div class="brief-abstand-dummy"></div>`;
      templates=["datum","betreff"];
      for(let i=0;i<templates.length;i++){
        template=scope.templates["brief-"+templates[i]];
        if(template){
          let code=parseNode(template.code,template.node,scope,true);
          open+=code;
        }
      }
    }
    let close=``;
    if(eh){
      open+=`<table class="erwartungshorizont">
      <thead>
        <tr><th></th><th></th><th>I</th><th>II</th><th>III</th><th>&Sigma;</th></tr>
      </thead>
      <tbody>`;
      close+=`</tbody></table>`;
    }
    close+=`</div>`;
    close+=`<div class="fusszeile">`;
    for(let i=0; i<templates.length;i++){
      template=scope.templates["fusszeile-"+templates[i]];
      if(template){
        let code=parseNode(template.code,template.node,scope,true);
        close+=code;
      }
    }
    close+=`</div></div></div>`;
    return {
      open, close
    };
  },
  createFromHtml(node,nodeCode,scope){
    let {props,pt}=getPropsPT(node,nodeCode,this.props,scope);
    return this.create(props.brief,pt,scope);
  }
}