import { getFromScope, setInScope, getPropsPT, getTagContentAsString } from "../functions/createHtmlCode"

export default {
  props: {
    hoehe: {
      type: Number,
      default: 0.7
    },
    breite: String,
    style: String,
    faktor: {
      type: Number,
      default: 3
    }
  },
  create(code,hoehe,faktor, breite, style,pt,scope){
    if(!style) style="";
    if(breite){
      style="width: "+breite+";"+style;
    }
    style='style="'+style+'"';
    let ast=createAST(code);
    console.log(ast);
    let open=`<div class="struktogramm" ${style} ${pt}>`;
    open+=astToHTML(ast,hoehe,faktor);
    open+="<div style='display: none'>";
    let close="</div></div>";
    return {open,close};
  },
  createFromHtml(node,code,scope){
    let content=getTagContentAsString(node,code);
    let {props,pt}=getPropsPT(node,code,this.props,scope);
    return this.create(content,props.hoehe,props.faktor,props.breite, props.style, pt,scope);
  }
}

function astToHTML(ast, height, faktor){
  let t="";
  if(!ast) return t;
  for(let i=0;i<ast.length;i++){
    let a=ast[i];
    let style=`style="line-height: ${height/2}cm; height: ${height}cm"`;
    if(a.type==="normal"){
      t+=`<div class="struktogramm-block" ${style}>${a.text}</div>`;
    }else if(a.type==="return"){
      t+=`<div class="struktogramm-return" ${style}><svg class="struktogramm-return-wedge" viewBox="0 0 10 10"><polyline points="10 0 0 5 10 10"/> </svg> ${a.text}</div>`;
    }else if(a.type==="call"){
      t+=`<div class="struktogramm-call" ${style}><svg class="struktogramm-call-line-left" viewBox="0 0 4 10"><polyline points="2 0 2 10"/> </svg><div style="flex: 1">${a.text}</div><svg class="struktogramm-call-line-right" viewBox="0 0 4 10"><polyline points="2 0 2 10"/> </svg></div>`;
    }else if(a.type==="loop"){
      t+=`<div class="struktogramm-loop" style="grid-template-columns: ${height}cm 1fr">
        <div class="struktogramm-loop-condition" ${style}>
          ${a.condition}
        </div>
        <div class="struktogramm-loop-left"></div>
        <div class="struktogramm-loop-program">
          ${astToHTML(a.sub,height,faktor)}
        </div>
      </div>`;
    }else if(a.type==="ifelse"){
      let headerGridStyle="grid-template-columns: ";
      let bodyGridStyle=headerGridStyle;
      if(a.sub){
        if(a.sub2){
          headerGridStyle+="1fr 1fr 1fr 1fr";
          bodyGridStyle+="1fr 1fr";
        }else{
          headerGridStyle+=faktor+"fr "+faktor+"fr 1fr 1fr";
          bodyGridStyle+=faktor+"fr 1fr";
        }
      }else{
        if(a.sub2){
          headerGridStyle+="1fr 1fr "+faktor+"fr "+faktor+"fr";
          bodyGridStyle+="1fr "+faktor+"fr";
        }else{
          headerGridStyle+="1fr 1fr 1fr 1fr";
          bodyGridStyle+="1fr 1fr";
        }
      }
      t+=`<div class="struktogramm-ifelse-header" style="${headerGridStyle}; height: ${height}cm;">
        <div class="line diagonal-down" style="height: ${height}cm"></div>
        <div class="line diagonal-up" style="height: ${height}cm"></div>
        <div class="struktogramm-ifelse-condition" style="height: ${height}cm; line-height: ${height/2}cm;">
          ${a.condition}
        </div>
        <div class="struktogramm-ifelse-header-yes">
          Ja
        </div>
        <div class="struktogramm-ifelse-header-no">
          Nein
        </div>
      </div>
      <div class="struktogramm-ifelse-body" style="${bodyGridStyle}">
        <div class="struktogramm-ifelse-body-yes">
          ${astToHTML(a.sub,height,faktor)}
        </div>
        <div class="struktogramm-ifelse-body-no">
          ${astToHTML(a.sub2,height,faktor)}
        </div>
      </div>`
    }
  }
  return t;
}

function createAST(code){
  let depth=0;
  let ast=[];
  let word="";
  for(let i=0;i<code.length;i++){
    let c=code.charAt(i);
    if(c==="{"){
      depth++;
      word+=c;
    }else if(c==="}"){
      depth--;
      word+=c;
    }else if(c===";" && depth===0){
      word=word.trim();
      if(word.startsWith("return ")){
        ast.push({
          type: "return",
          text: word.substring(7)
        });
      }else if(word.startsWith("while(")){
        let d=1;
        let condition="";
        for(let j=6;j<word.length;j++){
          let ch=word.charAt(j);
          if(ch==="("){
            d++;
          }else if(ch===")"){
            d--;
            if(d===0){
              break;
            }
          }
          condition+=ch;
        }
        let pos1=word.indexOf("{");
        let pos2=word.lastIndexOf("}");
        let sub=word.substring(pos1+1,pos2).trim();
        sub=createAST(sub);
        ast.push({
          type: "loop",
          condition, sub
        });
      }else if(word.startsWith("if(")){
        let d=1;
        let condition="";
        for(let j=3;j<word.length;j++){
          let ch=word.charAt(j);
          if(ch==="("){
            d++;
          }else if(ch===")"){
            d--;
            if(d===0){
              break;
            }
          }
          condition+=ch;
        }
        let pos1=word.indexOf("{");
        let sub="";
        d=1;
        let pos2=0;
        for(let j=pos1+1;j<word.length;j++){
          let ch=word.charAt(j);
          if(ch==="{"){
            d++;
          }else if(ch==="}"){
            d--;
            if(d===0){
              pos2=j;
              break;
            }
          }
          sub+=ch;
        }
        sub=sub.trim();
        if(sub.length===0) sub=null;
        else sub=createAST(sub);
        word=word.substring(pos2+1).trim();
        let sub2=null;
        if(word.startsWith("else{")){
          pos2=word.lastIndexOf("}");
          sub2=word.substring(5,pos2).trim();
          if(sub2.length===0) sub2=null;
          else sub2=createAST(sub2);
        }
        ast.push({
          type: "ifelse",
          condition, sub, sub2
        });
      }else if(word.startsWith("!call ")){
        ast.push({
          type: "call",
          text: word.substring(6).trim()
        })
      }else{
        ast.push({
          type: "normal",
          text: word
        });
      }
      word="";
    }else{
      word+=c;
    }
  }
  return ast;
}
