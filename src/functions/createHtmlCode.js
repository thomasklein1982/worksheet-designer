import abc from "../ab-components/abc";
import abstand from "../ab-components/abstand";
import achse from "../ab-components/achse";
import arbeitsblatt from "../ab-components/arbeitsblatt";
import aufgabe from "../ab-components/aufgabe";
import bild from "../ab-components/bild";
import box from "../ab-components/box";
import briefAbsender from "../ab-components/brief-absender";
import briefAnschriftName from "../ab-components/brief-anschrift-name";
import briefAnschriftOrt from "../ab-components/brief-anschrift-ort";
import briefAnschriftStrasse from "../ab-components/brief-anschrift-strasse";
import briefAnschriftZusatz from "../ab-components/brief-anschrift-zusatz";
import briefBetreff from "../ab-components/brief-betreff";
import briefDatum from "../ab-components/brief-datum";
import codebox from "../ab-components/codebox";
import daneben from "../ab-components/daneben";
import def from "../ab-components/def";
import ehAbschluss from "../ab-components/eh-abschluss";
import ehAufgabe from "../ab-components/eh-aufgabe";
import ehZeile from "../ab-components/eh-zeile";
import erwartungshorizont from "../ab-components/erwartungshorizont";
import fragment from "../ab-components/fragment";
import fusszeile from "../ab-components/fusszeile";
import grafik from "../ab-components/grafik";
import hessenkasten from "../ab-components/hessenkasten";
import ifelse from "../ab-components/ifelse";
import jbutton from "../ab-components/jbutton";
import jframe from "../ab-components/jframe";
import jlabel from "../ab-components/jlabel";
import jpanel from "../ab-components/jpanel";
import jprompt from "../ab-components/jprompt";
import jtextfield from "../ab-components/jtextfield";
import karopapier from "../ab-components/karopapier";
import karten from "../ab-components/karten";
import kopfzeile from "../ab-components/kopfzeile";
import kreis from "../ab-components/kreis";
import ksystem from "../ab-components/ksystem";
import kurve from "../ab-components/kurve";
import linien from "../ab-components/linien";
import loop from "../ab-components/loop";
import material from "../ab-components/material";
import matheTrainer from "../ab-components/mathe-trainer";
import notenspiegel from "../ab-components/notenspiegel";
import pfeil from "../ab-components/pfeil";
import punkt from "../ab-components/punkt";
import punkte from "../ab-components/punkte";
import punktspiegel from "../ab-components/punktspiegel";
import rechts from "../ab-components/rechts";
import refMaterial from "../ab-components/ref-material";
import seite from "../ab-components/seite";
import setup from "../ab-components/setup";
import struktogramm from "../ab-components/struktogramm";
import text from "../ab-components/text";
import titel from "../ab-components/titel";
import titelKlausur from "../ab-components/titel-klausur";
import weblink from "../ab-components/weblink";
import zentriert from "../ab-components/zentriert";

let SpecialTags={
  arbeitsblatt, aufgabe, abc, grafik, karopapier, kreis, seite, ksystem, bild, fusszeile, box, abstand, kopfzeile, punkte, punkt, loop, "if": ifelse, setup, titel, "mathe-trainer": matheTrainer, fragment, weblink, hessenkasten, daneben, zentriert, punkt, kurve, pfeil, "titel-klausur": titelKlausur, punktspiegel, notenspiegel, achse, linien, rechts, jframe, jlabel, jbutton, jtextfield, jpanel, material, jprompt, codebox, def, "ref-material": refMaterial, erwartungshorizont, "eh-aufgabe": ehAufgabe, "eh-zeile": ehZeile, "eh-abschluss": ehAbschluss, struktogramm, "brief-absender": briefAbsender, "brief-anschrift-name": briefAnschriftName, "brief-anschrift-ort": briefAnschriftOrt, "brief-anschrift-strasse": briefAnschriftStrasse, "brief-anschrift-zusatz": briefAnschriftZusatz, "brief-datum": briefDatum, "brief-betreff": briefBetreff, text, karten
};
let IgnoreTags={
  "elseif": true, "else": true
}

let freeLineMarksNewParagraph=true;

export function createHtmlCode(code,tree,scope){
  let newCode;
  try{
    let node=tree.topNode;
    newCode=parseNode(code,node,scope);
  }catch(e){
    console.log(e);
    newCode=code;
  }
  return newCode;
}

export default function createFullHtmlCode(ab,code,tree){
  app.setupData.width=21;
  app.setupData.height=29.7;

  let newCode=`<script>
  window.scope={
    variables: {
    }
  };
  window.$=window.scope.variables;
  </script>
  `;
  let scope={
    layers: [],
    interpolates: [],
    ab,
    variables: {
      aufgabe: 0,
      seite: 0,
      punkte: 0,
      material: 0
    },
    endVariables: {
      aufgabe: 0,
      seite: 0,
      punkte: 0,
      material: 0
    },
    references: [],
    templates: {
      "kopfzeile-links": null,
      "kopfzeile-rechts": null,
      "kopfzeile-mitte": null,
      "fusszeile-links": null,
      "fusszeile-rechts": null,
      "fusszeile-mitte": null,
      "brief-absender": null,
      "brief-anschrift-name": null,
      "brief-anschrift-strasse": null,
      "brief-anschrift-ort": null,
      "brief-anschrift-zusatz": null,
      "brief-datum": null,
      "brief-betreff": null,
    },
    setup: {
      aufgabe: null
    },
    customTags: {

    },
    code
  };
  window.$=scope.variables;
  newCode+=createHtmlCode(code,tree,scope);
  
  newCode+=`
  <script>
  scope.variables.seite=${scope.endVariables.seite};
  scope.variables.aufgabe=${scope.endVariables.aufgabe};
  scope.variables.punkte=${scope.endVariables.punkte};
  let macros={
    
  };
  function renderKatexFormula(el){
    let f=el.textContent;
    let block=el.getAttribute("block")!==null;
    try{
      katex.render(f, el, {
        macros, 
        displayMode: block
      });
    }catch(e){
      el.textContent="Fehler in Formel '"+f+"': "+e;
    }
  }
  function replaceInterpolate(index,code){
    try{
      code=replaceScopeVariables(code,scope);
      window.eval("window.value="+code);
    }catch(e){
      window.value="Interpolationsfehler "+code;
    }
    let el=document.getElementById("interpolate-"+index);
    if(!el) return;
    el.innerHTML=window.value;
  }`;
  /*muss angepasst werden mit Funktionen unten:*/
  newCode+=`
function replaceScopeVariables(text,scope){
  let newText="";
  const len=text.length;
  let start=0;
  while(start<len){
    let pos=text.indexOf("#",start);
    if(pos<0) break;
    newText+=text.substring(start,pos);
    let variables;
    if(text.charAt(pos+1)==="#"){
      variables=scope.endVariables;
      pos++;
    }else{
      variables=scope.variables;
    }
    start=pos+1;
    let w=parseVariable(text,start);
    start+=w.length;
    if(!w) continue;
    if(w in variables){
      if(variables===scope.variables){
        newText+=scope.variables[w];
      }else{
        newText+="#"+w;
      }
    }else{
      newText+="#"+w;
    }
  }
  newText+=text.substring(start);
  return newText;
}

function parseVariable(text,start){
  let len=text.length;
  let w="";
  while(start<len){
    let c=text.codePointAt(start);
    if(c===95 || c>=48 && c<=57 || c>=97 && c<=122){
      w+=text.charAt(start);
    }else{
      break;
    }
    start++;
  }
  return w;
}
  
function replaceReferences(ref){
  let els=document.querySelectorAll("[data-reference="+ref.name+"]");
  for(let i=0;i<els.length;i++){
    let el=els[i];
    el.textContent=ref.type+" "+ref.number;
    el.href="#ref-"+ref.name;
  }
}`;

  for(let i=0;i<scope.interpolates.length;i++){
    newCode+=`replaceInterpolate(${i},"${scope.interpolates[i]}");`;
  }
  for(let i=0;i<scope.references.length;i++){
    let ref=scope.references[i];
    newCode+=`\nreplaceReferences(${JSON.stringify(ref)});`
  }
  newCode+=`setTimeout(()=>{
    let formulas=document.getElementsByTagName("formel");
    for(let i=0;i<formulas.length;i++){
      renderKatexFormula(formulas[i]);
    }
  },0);
  `;
  newCode+=`</script>`;
  return newCode;
}


export function parseNode(code,node,scope,forceTemplateRendering){
  let newCode="";
  if(!node){
    return newCode;
  }
  if(node.name==="EntityReference"){
    return code.substring(node.from,node.to);
  }else if(node.name==="Element"){
    let tag=node;
    let openTag=tag.firstChild;
    let nameTag=openTag.firstChild.nextSibling;
    let closeTag=null;
    if(openTag.name==="OpenTag"){
      closeTag=tag.lastChild;
      if(closeTag.name!=="CloseTag") closeTag=null;
    }else if(openTag.name==="SelfClosingTag"){

    }else{
      throw "Seltsamer Tag?!?";
    }
    let name=code.substring(nameTag.from,nameTag.to).toLowerCase();
    let openTagCode="",closeTagCode="";
    let goOn=true;
    let extraLayerPushed=false;
    if(name==="script" || name==="style"){
      let tagCode=code.substring(tag.from,tag.to);
      goOn=false;
      if(name==="script"){
        let s=node.firstChild.nextSibling;
        let c=code.substring(s.from,s.to);
        console.log("script",c);
        c="let scope=window.scope; let $=window.$;\n"+c;
        try{
          let func=new Function(window.additionalJSCode+"\n"+c);
          func();
          tagCode="<script>\n"+c+"\n</script>";
        }catch(e){
          console.log("error script",e,c);
          tagCode="";
        }
      }
      newCode+=tagCode;
    }else if(name==="slot"){
      let customTag=getFromScope(scope,"customTag");
      let c="";
      let child=customTag.firstChild;
      while(child){
        c+=parseNode(code,child,scope);
        child=child.nextSibling;
      }
      newCode=c;
      goOn=false;
    }else if(name in SpecialTags){
      let st=SpecialTags[name];
      if(st.isTemplate && !forceTemplateRendering){
        let tname;
        tname=st.createFromHtml(tag,code,scope,true);
        scope.templates[tname]={
          node: tag, code: code
        };
        goOn=false;
      }else{
        pushLayerToScope(scope, {});
        extraLayerPushed=true;
        let {open,close}=st.createFromHtml(tag,code,scope);
        openTagCode=open;
        closeTagCode=close;
      }
    }else if(name in IgnoreTags){
      return "";
    }else{
      let customTag=scope.customTags[name.toLowerCase()];
      if(customTag){
        newCode=customTag.createFromHtml(tag,code,scope);
        goOn=false;
      }else{
        openTagCode=code.substring(openTag.from,openTag.to);
        if(closeTag){
          closeTagCode=code.substring(closeTag.from,closeTag.to);
        }
      }
    }
    if(!openTagCode) goOn=false;
    if(goOn){
      if(openTagCode.loop){
        let index=openTagCode.index;
        let value=openTagCode.value;
        let src=openTagCode.src;
        if(Array.isArray(src)){
          for(let i=0;i<src.length;i++){
            let a=src[i];
            scope.variables[value]=a;
            //window[value]=a;
            if(index!==undefined){
              //window[index]=i;
              scope.variables[index]=i;
            }
            let child=openTag.nextSibling;
            while(child && child!==closeTag){
              newCode+=parseNode(code,child,scope);
              child=child.nextSibling;
            }
          }
        }else if(typeof src === "number"){
          for(let i=1;i<=src;i++){
            let a=i;
            scope.variables[value]=a;
            //window[value]=a;
            if(index!==undefined){
              //window[index]=i-1;
              scope.variables[index]=i-1;
            }
            let child=openTag.nextSibling;
            while(child && child!==closeTag){
              newCode+=parseNode(code,child,scope);
              child=child.nextSibling;
            }
          }
        }
      }else if(openTagCode.ifelse){
        for(let i=0;i<openTagCode.ifs.length;i++){
          let data=openTagCode.ifs[i];
          let res=runCodeWithScope(data.cond,scope);
          if(res){
            let n=getFirstHtmlChild(data.node);
            if(n) newCode+=parseNode(code,n,scope);
            return newCode;
          }
        }
        if(openTagCode.else){
          let n=getFirstHtmlChild(openTagCode.else.node);
          if(n) newCode+=parseNode(code,n,scope);
          return newCode;
        }
      }else if(openTagCode.setup){
        
      }else{
        newCode+=openTagCode;
        let child=openTag.nextSibling;
        while(child && child!==closeTag){
          newCode+=parseNode(code,child,scope);
          child=child.nextSibling;
        }
        newCode+=closeTagCode;
      }
      if(extraLayerPushed) popLayerFromScope(scope);
    }
  }else if(node.name==="Text"){
    let t=interpolateText(code.substring(node.from,node.to),scope);
    if(freeLineMarksNewParagraph) t=convertFreeLinesToParagraphs(t);
    newCode+=t;
  }else{
    let child=node.firstChild;
    while(child){
      newCode+=parseNode(code,child,scope);
      child=child.nextSibling;
    }
    
  }
  return newCode;
}

export function getChildElements(elementNode){
  if(elementNode.name!=="Element") throw "getChildElements: Das ist kein Element";
  let child=elementNode.firstChild.nextSibling;
  let children=[];
  while(child){
    if(child.name==="Element") children.push(child);
    child=child.nextSibling;
  }
  return children;
}

function convertFreeLinesToParagraphs(text){
  let parts=[];
  let newlineCount=0;
  let part="";
  let textStarted=false;
  for(let i=0;i<text.length;i++){
    let c=text.charAt(i);
    let isWhitespace=/\s/.test(c);
    if(textStarted){
      if(c==="\n"){
        newlineCount++;
      }else if(newlineCount>0){ 
        if(!isWhitespace){
          if(newlineCount>=2){
            parts.push(part);
            part="";
          }
          newlineCount=0;
        }
      }
    }else{
      if(!isWhitespace) textStarted=true;
    }
    part+=c;
  }
  parts.push(part);
  let code=parts[0];
  for(let i=1;i<parts.length;i++){
    code+="\n<p class='auto-absatz'></p>"+parts[i];
  }
  return code;
}

export function getTagContentAsString(node,code){
  let nodeCode=code.substring(node.from,node.to);
  let from=nodeCode.indexOf(">");
  let to=nodeCode.lastIndexOf("<");
  
  let content=nodeCode.substring(from+1,to);
  return content;
}

export function getFirstHtmlChild(node,code){
  let open=node.firstChild;
  if(!open) return null;
  let content=open.nextSibling;
  return content;
}

export function runCodeWithScope(code,scope){
  let params=getFromScope(scope,"params");
  let newCode="let scope=window.scope; let $=window.$;\n";
  if(params){
    newCode+="window.params="+JSON.stringify(params)+";\n";
  }
  newCode+=code+";"
  return window.eval(newCode);
}

export function pushLayerToScope(scope, layer){
  scope.layers.push(layer);
}

export function popLayerFromScope(scope){
  return scope.layers.pop();
}

export function setInScope(scope,key,value){
  let layer=scope.layers;
  layer=layer[layer.length-1];
  layer[key]=value;
}

export function getFromScope(scope,key){
  let layers=scope.layers;
  for(let i=layers.length-1;i>=0;i--){
    let layer=layers[i];
    if(key in layer){
      return layer[key];
    }
  }
  return undefined;
}

export function addReferenceToScope(scope,name,type,number){
  scope.references.push({
    name: name.toLowerCase(), type, number
  });
}

export function getReferenceFromScope(scope,name){
  name=name.toLowerCase();
  for(let i=0;i<scope.references.length;i++){
    let r=scope.references[i];
    if(r.name===name) return r;
  }
  return null;
}

export function interpolateText(text,scope){
  let open="{{";
  let close="}}";
  let start=-1;
  let end=-1;
  let newText="";
  let index=0;
  while(true){
    start=text.indexOf(open,start+1);
    if(start<0) break;
    while(text.charAt(start+2)==="{") start++;
    end=text.indexOf(close,start+1);
    if(end<0) break;
    let it=text.substring(start+2,end);
    newText+=text.substring(index,start);
    if(it){
      it=replaceScopeVariables(it,scope);
      try{
        let val=runCodeWithScope(it,scope);
        newText+=val;
      }catch(e){
        newText+="<span id='interpolate-"+scope.interpolates.length+"'></span>";
        scope.interpolates.push(it);
      }
    }
    index=end+2;
  }
  newText+=text.substring(index);
  return newText;
}

export function replaceScopeVariables(text,scope){
  let newText="";
  const len=text.length;
  let start=0;
  while(start<len){
    let pos=text.indexOf("#",start);
    if(pos<0) break;
    newText+=text.substring(start,pos);
    let variables;
    if(text.charAt(pos+1)==="#"){
      variables=scope.endVariables;
      pos++;
    }else{
      variables=scope.variables;
    }
    start=pos+1;
    let w=parseVariable(text,start);
    start+=w.length;
    if(!w) continue;
    if(w in variables){
      if(variables===scope.variables){
        newText+=scope.variables[w];
      }else{
        newText+="#"+w;
      }
    }else{
      newText+="#"+w;
    }
  }
  newText+=text.substring(start);
  return newText;
}

function parseVariable(text,start){
  let len=text.length;
  let w="";
  while(start<len){
    let c=text.codePointAt(start);
    if(c===95 || c>=48 && c<=57 || c>=97 && c<=122){
      w+=text.charAt(start);
    }else{
      break;
    }
    start++;
  }
  return w;
}

const scale=1;



export function getPropsPT(elementNode,code,props,scope){
  let res={
    props: {},
    pt: ""
  };
  let attrs=getAttributes(elementNode,code,scope);
  for(let a in props){
    let p=props[a];
    let v=attrs[a];
    delete attrs[a];
    if(v===undefined){
      if("default" in p) v=p.default;
    }
    if(p===Number){
      if(v!==undefined) v*=1;
    }else if(p.type){
      if(p.type===Number){
        if(v!==undefined) v*=1;
      }else{
        if(v===undefined) v=p.default;
      }
    }
    res.props[a]=v;
  }
  if("class" in attrs){
    res.props.clazz=attrs["clazz"];
    delete attrs["clazz"];
  }else{
    res.props.clazz="";
  }
  for(let a in attrs){
    let v=attrs[a];
    res.pt+=a+'='+JSON.stringify(v)+" ";
  }
  return res;
}

function getAttributes(elementNode,src,scope){
  let attrs={};
  let offset=0;
  let node=elementNode.firstChild.firstChild.nextSibling.nextSibling;
  while(node.name==="Attribute"){
    let name, value;
    let n=node.firstChild;
    name=src.substring(n.from-offset,n.to-offset);
    n=n.nextSibling;
    if(!n){
      value=true;
    }else{
      n=n.nextSibling;
      if(n.name==="UnquotedAttributeValue"){
        value=src.substring(n.from-offset,n.to-offset);
      }else if(n.name==="AttributeValue"){
        value=src.substring(n.from+1-offset,n.to-1-offset);
      }
      if(value){
        value=interpolateText(value,scope);
      }
    }
    attrs[name]=value;
    
    node=node.nextSibling;
  }
  return attrs;
}