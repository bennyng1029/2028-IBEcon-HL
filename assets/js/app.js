(function(){
 'use strict';
 const lessons=globalThis.ECON_LESSONS, translations=globalThis.ECON_TRANSLATIONS, models=globalThis.ECON_MODELS, dictionaries=globalThis.ECON_UI;
 const visuals={'2.11':globalThis.ECON_UNIT_2_SUPPLEMENT,...globalThis.ECON_LEGACY_VISUALS,...globalThis.ECON_UNIT_3?.visuals,...globalThis.ECON_UNIT_4?.visuals};
 let locale='en', completed={}, storage=true, resetFailed=false;
 try { const saved=JSON.parse(localStorage.getItem('econ-progress')||'{}'); if(saved&&typeof saved==='object'&&!Array.isArray(saved)) completed=saved; } catch(e){storage=false;}
 const $=id=>document.getElementById(id), main=$('main');
 function node(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
 function t(key){return dictionaries[locale][key]||dictionaries.en[key]||key;}
 function label(key,value){return t(key)+': '+value;}
 function link(text,hash){const a=node('a',text);a.href='#'+hash;return a;}
 function add(parent,tag,text,cls){const n=node(tag,text,cls);parent.append(n);return n;}
 function button(parent,text,fn,cls){const b=add(parent,'button',text,cls);b.type='button';b.addEventListener('click',fn);return b;}
 function save(){try{localStorage.setItem('econ-progress',JSON.stringify(completed));}catch(e){storage=false;}}
 function overlay(base,translated,path=[]){if(locale==='en')return base; if(typeof base==='string')return typeof translated==='string'&&translated.trim()?translated:t('fallback')+': '+base; if(Array.isArray(base))return base.map((v,i)=>overlay(v,translated&&translated[i],path.concat(i))); if(base&&typeof base==='object'){const out={};for(const k of Object.keys(base)){if((path.includes('diagrams')?['id','scope','key','answer']:['id','unit','scope','concepts','model','answer','status','evidence','term','command','marks','prompt','modelAnswer','rubric']).includes(k)){out[k]=base[k];}else out[k]=overlay(base[k],translated&&translated[k],path.concat(k));}return out;}return base;}
 function lesson(base){const l=overlay(base,translations[locale]&&translations[locale][base.id]); // The challenge scaffold alone stays English; other prompts are localized.
 if(locale!=='en'){const tr=translations[locale]&&translations[locale][base.id]; for(const key of ['modelPrompt']) l[key]=overlay(base[key],tr&&tr[key]); l.worked.prompt=overlay(base.worked.prompt,tr&&tr.worked&&tr.worked.prompt); l.coverage=base.coverage.map((c,i)=>({...c,point:overlay(c.point,tr&&tr.coverage&&tr.coverage[i]&&tr.coverage[i].point), omissionExplanation:c.status==='omitted'?overlay(c.evidence,tr&&tr.coverage&&tr.coverage[i]&&tr.coverage[i].omissionExplanation):''}));}return l;}
 function shell(){document.documentElement.lang=locale; $('language').value=locale;$('language-label').textContent=t('language');$('skip').textContent=t('skip');$('nav').setAttribute('aria-label',t('map'));$('nav').replaceChildren(...['home','map','glossary','coverage','search'].map(k=>link(t(k),k)));$('footer').replaceChildren();add($('footer'),'p',t('notice'));const a=link(t('guide'),'');a.href='https://www.ibo.org/globalassets/new-structure/programmes/dp/pdfs/hl-economics-en.pdf';$('footer').append(a,document.createTextNode(' · '));const b=link(t('sourceLink'),'');b.href='docs/research/source-validation.md';$('footer').append(b);}
 function unitName(n){return t(['','unitOne','unitTwo','unitThree','unitFour'][n]);}
 function lessonCard(parent,l){const c=add(parent,'article',undefined,'card');add(c,'span',l.scope==='hl'?t('hl'):t('common'),'tag '+(l.scope==='hl'?'hl':''));add(c,'h3').append(link(l.id+' · '+l.title,'lesson/'+l.id));add(c,'p',l.summary);if(completed[l.id])add(c,'small',t('completed'));}
 function map(parent){for(let u=1;u<=4;u++){add(parent,'h2',t('unit')+' '+u+' · '+unitName(u));const g=add(parent,'div',undefined,'grid');lessons.filter(l=>l.unit===u).forEach(l=>lessonCard(g,lesson(l)));}}
 function progress(parent){const count=lessons.filter(l=>completed[l.id]).length;add(parent,'p',t('progress')+': '+count+' / '+lessons.length);const p=add(parent,'progress');p.max=lessons.length;p.value=count;p.setAttribute('aria-label',t('progress'));if(!storage)add(parent,'p',t('storageOff'));if(resetFailed)add(parent,'p',t('resetFailed'));button(parent,t('resetProgress'),()=>{completed={};save();resetFailed=!storage;render();});}
 function home(){add(main,'p','ECONOMICS HL','eyebrow');add(main,'h1',t('title'));add(main,'p',t('intro'),'lead');const a=link(t('start'),'lesson/1.1');a.className='tag';main.append(a);const p=add(main,'section',undefined,'panel');progress(p);add(main,'h2',t('map'));map(main);}
 function search(){add(main,'h1',t('search'));const input=add(main,'input');input.type='search';input.placeholder=t('searchPlaceholder');input.setAttribute('aria-label',t('search'));const results=add(main,'div');function update(){results.replaceChildren();const q=input.value.trim().toLocaleLowerCase();const found=lessons.map(lesson).filter(l=>[l.title,l.summary,...l.terms.flatMap(x=>[x.term,x.definition])].join(' ').toLocaleLowerCase().includes(q));add(results,'h2',t('searchResults')+' · '+found.length);if(!found.length)add(results,'p',t('noResults'));const g=add(results,'div',undefined,'grid');found.forEach(l=>lessonCard(g,l));}input.addEventListener('input',update);update();}
 function glossary(){add(main,'h1',t('glossary'));const seen=new Set();for(const base of lessons){for(const term of lesson(base).terms){if(seen.has(term.term))continue;seen.add(term.term);const d=add(main,'div',undefined,'panel');add(d,'h2',term.term);add(d,'p',term.definition);d.append(link(base.id,'lesson/'+base.id));}}}
 function coverage(){
 add(main,'h1',t('coverage'));add(main,'p',t('coverageIntro'));
 for(const base of lessons){
 const l=lesson(base),route='lesson/'+l.id;
 add(main,'h2').append(link(l.id+' · '+l.title,route));
 const table=add(main,'table',undefined,'coverage'),head=add(table,'tr');['point','status','evidence'].forEach(k=>add(head,'th',t(k)));
 for(const c of l.coverage){
 const row=add(table,'tr');add(row,'td',c.id+' · '+c.point);add(row,'td',t(c.status));const evidence=add(row,'td');
 const diagram=l.diagrams.find(d=>'diagram:'+d.id===c.evidence);
 const visual=(visuals[l.id]||[]).find(v=>'visual:'+v.id===c.evidence);
 if(c.status==='omitted')evidence.textContent=c.omissionExplanation||c.evidence;
 else if(diagram)evidence.append(link(diagram.title,route+'/diagram/'+diagram.id));
 else if(visual)evidence.append(link(visual.copy[locale].title,route+'/visual/'+visual.id));
 else evidence.textContent=c.evidence;
 }
 }
 }
 function svgGraph(parent,kind,values,type,guidedView){
 if(guidedView){
 const v=guidedView,ns='http://www.w3.org/2000/svg',roles=v.comparison?['initial','final']:['drawing'];
 const group=add(parent,'div',undefined,'guided-panels');
 for(const role of roles)for(const panel of v.geometry.panels){
 const visible=layer=>layer==='base'||(role!=='initial'&&v.visibleLayers.includes(layer));
 const figure=add(group,'figure',undefined,'guided-figure');
 const phase=role==='initial'?t('diagramInitial'):role==='final'?t('diagramFinal'):t('diagramDrawing');
 if(!v.static||v.geometry.panels.length>1)add(figure,'figcaption',v.static?v.labels[panel.key]:v.title+' · '+phase+' · '+v.labels[panel.key]);
 add(figure,'p',t('diagramScroll'),'diagram-scroll-hint');const scroll=add(figure,'div',undefined,'diagram-scroll');scroll.tabIndex=0;scroll.setAttribute('aria-label',t('diagramScroll'));
 const svg=document.createElementNS(ns,'svg');scroll.append(svg);svg.setAttribute('viewBox','0 0 800 560');svg.setAttribute('role','img');svg.classList.add('guided-svg');
 const prefix=('diagram-'+v.id+'-'+v.scenario+'-'+panel.key+'-'+role).replace(/[^a-zA-Z0-9_-]/g,'-');
 const el=(name,attrs={},text,target=svg)=>{const n=document.createElementNS(ns,name);for(const [k,value]of Object.entries(attrs))n.setAttribute(k,value);if(text!==undefined)n.textContent=text;target.append(n);return n;};
 const description=[v.baseDescription,...v.geometry.layers.filter(visible).map(k=>v.layerDescriptions[k])].join(' ');
 el('title',{id:prefix+'-title'},v.title+' · '+v.labels[panel.key]);el('desc',{id:prefix+'-desc'},description);svg.setAttribute('aria-labelledby',prefix+'-title '+prefix+'-desc');

 const defs=el('defs'),marker=el('marker',{id:prefix+'-arrow',viewBox:'0 0 10 10',refX:10,refY:5,markerWidth:8,markerHeight:8,orient:'auto-start-reverse'},undefined,defs);el('path',{d:'M 0 0 L 10 5 L 0 10 z',fill:'#62438a'},undefined,marker);
 const X=x=>90+x/panel.xMax*620,Y=y=>445-y/panel.yMax*350;
 const coords=points=>points.map(([x,y])=>X(x)+','+Y(y)).join(' ');
 const boxes=new Map((panel.nodes||[]).map(o=>{const width=o.width/panel.xMax*620,centerY=Y(o.y+o.height/2),name=v.labels[o.key].split(/[（(]/)[0].trim(),limit=Math.max(4,Math.floor(width/(/[\u3000-\u9fff\uac00-\ud7af]/.test(name)?14:7))),lines=[];let rest=name;while(rest.length>limit){let cut=rest.lastIndexOf(' ',limit);if(cut<1)cut=limit;lines.push(rest.slice(0,cut));rest=rest.slice(cut).trim();}if(rest)lines.push(rest);const height=Math.max(o.height/panel.yMax*350,lines.length*15+10);return [o.key,{x:X(o.x),y:centerY-height/2,width,height,centerY,lines}];}));
 const edgeCoords=o=>{const points=o.points.map(([x,y])=>[X(x),Y(y)]);const clip=(end,next,box)=>{if(!box||end[0]<box.x-.1||end[0]>box.x+box.width+.1||end[1]<box.y-.1||end[1]>box.y+box.height+.1)return end;const dx=end[0]-next[0],dy=end[1]-next[1],hits=[];for(const x of [box.x,box.x+box.width]){const t=(x-next[0])/dx,y=next[1]+t*dy;if(t>=0&&t<=1&&y>=box.y-.1&&y<=box.y+box.height+.1)hits.push([t,x,y]);}for(const y of [box.y,box.y+box.height]){const t=(y-next[1])/dy,x=next[0]+t*dx;if(t>=0&&t<=1&&x>=box.x-.1&&x<=box.x+box.width+.1)hits.push([t,x,y]);}hits.sort((a,b)=>a[0]-b[0]);return hits.length?hits[0].slice(1):end;};points[0]=clip(points[0],points[1],boxes.get(o.from));const last=points.length-1;points[last]=clip(points[last],points[last-1],boxes.get(o.to));return points.map(p=>p.join(',')).join(' ');};

 const legend=add(figure,'ul',undefined,'graph-legend'),annotations=[];let number=0;
 const annotate=(o,n,x,y,dx=0,dy=-12)=>annotations.push({key:o.key,n,x,y,dx,dy});
 const item=(kind,o,i)=>{if(!visible(o.layer))return;const n=++number,attrs={'data-geometry':o.key,'data-layer':o.layer};const text=v.labels[o.key];
 if(kind==='regions'){const pattern=el('pattern',{id:prefix+'-hatch-'+i,width:8+i*2,height:8+i*2,patternUnits:'userSpaceOnUse'},undefined,defs);el('path',{d:i%2?'M0 0 L8 8':'M0 8 L8 0',stroke:'#62438a','stroke-width':1.4},undefined,pattern);el('polygon',{...attrs,points:coords(o.points),fill:'url(#'+prefix+'-hatch-'+i+')',stroke:'#62438a','stroke-width':1});const center=o.points.reduce((a,p)=>[a[0]+p[0]/o.points.length,a[1]+p[1]/o.points.length],[0,0]);annotate(o,n,X(center[0]),Y(center[1]),0,0);}
 else if(kind==='nodes'){const box=boxes.get(o.key);el('rect',{...attrs,x:box.x,y:box.y,width:box.width,height:box.height,rx:5,fill:'#fffdf8',stroke:'#62438a'});const label=el('text',{x:box.x+box.width/2,y:box.centerY-(box.lines.length-1)*7.5+5,'text-anchor':'middle',style:'font-size:13px'},undefined);box.lines.forEach((line,j)=>el('tspan',{x:box.x+box.width/2,dy:j?15:0},line,label));el('title',{},text,label);}
 else if(kind==='points'){el(i%2?'rect':'circle',i%2?{...attrs,x:X(o.x)-5,y:Y(o.y)-5,width:10,height:10,fill:'#62438a'}:{...attrs,cx:X(o.x),cy:Y(o.y),r:6});annotate(o,n,X(o.x),Y(o.y),14,-12);}
 else {el('polyline',{...attrs,points:kind==='edges'?edgeCoords(o):coords(o.points),stroke:kind==='curves'?'#006d68':'#62438a','stroke-dasharray':kind==='guides'?'5 5':i%3===1?'10 5':i%3===2?'3 4':'','marker-end':kind==='arrows'||kind==='edges'?'url(#'+prefix+'-arrow)':'none'});const fraction=.25+(i%4)*.15,middle=o.points.length===2?o.points[0].map((v,j)=>v+(o.points[1][j]-v)*fraction):o.points[Math.floor((o.points.length-1)*.6)];annotate(o,n,X(middle[0]),Y(middle[1]),10,-12);}
 add(legend,'li',n+' · '+text);};
 if(!panel.axisFree){el('line',{x1:90,y1:445,x2:710,y2:445,class:'axis'});el('line',{x1:90,y1:445,x2:90,y2:95,class:'axis'});for(let i=0;i<=4;i++){el('text',{x:X(panel.xMax*i/4),y:470,'text-anchor':'middle'},String(Number((panel.xMax*i/4).toFixed(2))));el('text',{x:78,y:Y(panel.yMax*i/4)+5,'text-anchor':'end'},String(Number((panel.yMax*i/4).toFixed(2))));}el('text',{x:90,y:40},v.labels[panel.yLabel]);el('text',{x:400,y:520,'text-anchor':'middle'},v.labels[panel.xLabel]);}
 for(const kind of ['regions','curves','guides','arrows','edges','nodes','points'])(panel[kind]||[]).forEach((o,i)=>item(kind,o,i));
 // Place identifiers after geometry so coincident economic points retain separate,
 // legible identities. Leader lines preserve the exact geometry association.
 const occupied=[...svg.querySelectorAll('text')].map(node=>node.getBBox());
 const intersects=(a,b)=>a.x<b.x+b.width+7&&a.x+a.width+7>b.x&&a.y<b.y+b.height+7&&a.y+a.height+7>b.y;
 for(const a of annotations){
 const label=el('text',{'data-annotation':a.key,'text-anchor':'middle',class:'geometry-annotation'},String(a.n));let chosen;
 const offsets=[[a.dx,a.dy]];for(let radius=24;radius<=240;radius+=24)for(const [dx,dy]of [[1,-1],[-1,-1],[1,1],[-1,1],[0,-1],[1,0],[-1,0],[0,1]])offsets.push([dx*radius,dy*radius]);
 for(const [dx,dy]of offsets){label.setAttribute('x',a.x+dx);label.setAttribute('y',a.y+dy);const box=label.getBBox();if(box.x>=100&&box.x+box.width<=710&&box.y>=70&&box.y+box.height<=435&&!occupied.some(b=>intersects(box,b))){chosen={dx,dy,box};break;}}
 if(!chosen)throw Error('No readable annotation position: '+a.key);
 occupied.push(chosen.box);
 if(Math.hypot(chosen.dx,chosen.dy)>20){const line=el('line',{'data-annotation-leader':a.key,class:'annotation-leader',x1:a.x,y1:a.y,x2:a.x+chosen.dx,y2:a.y+chosen.dy-5,stroke:'#62438a','stroke-width':1});svg.insertBefore(line,label);}
 el('title',{},v.labels[a.key],label);
 }
 if(!v.static)add(figure,'p',description,'diagram-description');
 }return;
 }

 const g=models.diagram(kind,values,type),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 360 250');svg.setAttribute('role','img');svg.setAttribute('aria-label',t('modelDescription'));
 function el(name,attrs,text){const n=document.createElementNS(ns,name);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(text!==undefined)n.textContent=text;svg.append(n);}
 const X=x=>48+x/g.xMax*280,Y=y=>208-y/g.yMax*170;
 el('line',{x1:48,y1:208,x2:328,y2:208,class:'axis'});el('line',{x1:48,y1:208,x2:48,y2:38,class:'axis'});
 for(let i=0;i<=4;i++){const x=g.xMax*i/4,y=g.yMax*i/4;el('text',{x:X(x),y:225,'text-anchor':'middle'},String(x));el('text',{x:42,y:Y(y)+4,'text-anchor':'end'},String(y));}
 el('text',{x:188,y:244,'text-anchor':'middle'},t(g.xLabel)+' ('+t('units')+')');el('text',{x:48,y:20},t(g.yLabel)+' ('+t('units')+')');
 const legend=add(parent,'ul',undefined,'graph-legend');
 g.curves.forEach((c,i)=>{const dash=['','6 3','2 3','9 3 2 3','1 2'][i%5];el('line',{x1:X(c.a[0]),y1:Y(c.a[1]),x2:X(c.b[0]),y2:Y(c.b[1]),'stroke-dasharray':dash,'data-curve':c.key});const fraction=.2+i*.13;el('text',{x:X(c.a[0]+(c.b[0]-c.a[0])*fraction)+3,y:Y(c.a[1]+(c.b[1]-c.a[1])*fraction)-4},String(i+1));add(legend,'li',(i+1)+': '+t(c.key));});
 g.points.forEach((p,i)=>{const mark=String.fromCharCode(65+i);if(i%2)el('rect',{x:X(p.x)-3,y:Y(p.y)-3,width:6,height:6,fill:'#fff',stroke:'#62438a','stroke-width':2,'data-point':p.key});else el('circle',{cx:X(p.x),cy:Y(p.y),r:6,'data-point':p.key});el('text',{x:X(p.x)+8,y:Y(p.y)+(i%2?14:-8)},mark);add(legend,'li',mark+': '+t(p.key)+' ('+p.x+', '+p.y+')');});parent.prepend(svg);
 }
 function guidedStudio(parent,diagram){
 const details=add(parent,'details',undefined,'panel guided-studio');details.dataset.objective=diagram.id;
 add(details,'summary',diagram.title+' · '+t(diagram.scope==='hl'?'hl':'common'));
 add(details,'p',diagram.introduction);add(details,'p',t('diagramResetNotice'),'muted');
 const lab=add(details,'label',t('diagramScenario')+' ','control'),select=add(lab,'select');diagram.scenarios.forEach((s,i)=>{const o=add(select,'option',s.title);o.value=i;});
 const body=add(details,'div');let state;
 const reset=()=>{state={built:0,predicted:false,revealed:false,comparison:false};body.replaceChildren();build();};
 function build(){const s=diagram.scenarios[Number(select.value)],g=models.guided(diagram.id,s.key);details.dataset.scenario=s.key;
 add(body,'p',label('assumption',s.assumption));add(body,'p',label('limitation',s.limitation));
 const feedback=add(body,'p','','feedback diagram-feedback');feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
 const drawing=add(body,'div',undefined,'diagram-drawing');
 const status=add(body,'p',undefined,'diagram-status');status.setAttribute('aria-live','polite');
 function draw(){drawing.replaceChildren();details.dataset.state=state.revealed?'revealed':state.built===g.layers.length?'constructed':'constructing';details.dataset.built=state.built;status.textContent=state.revealed?t('diagramRevealed'):t('diagramProgress')+' '+state.built+' / '+g.layers.length;svgGraph(drawing,null,null,null,{geometry:g,labels:s.labels,id:diagram.id,scenario:s.key,title:diagram.title,baseDescription:s.baseDescription,layerDescriptions:Object.fromEntries(s.construction.map(x=>[x.key,x.description])),visibleLayers:state.revealed?g.layers:g.layers.slice(0,state.built),comparison:state.comparison});}
 function question(parent,data,key,onCorrect){const field=add(parent,'fieldset',undefined,'diagram-question');field.dataset.question=key;add(field,'legend',data.question);data.options.forEach((text,i)=>{const label=add(field,'label',undefined,'quiz-option'),input=add(label,'input');input.type='radio';input.name=diagram.id+'-'+s.key+'-'+key;input.value=i;label.append(document.createTextNode(' '+text));});const result=add(field,'p','','feedback');result.setAttribute('aria-live','polite');button(field,t('check'),()=>{const input=field.querySelector('input:checked');result.textContent=input?(Number(input.value)===data.answer?t('correct'):t('incorrect'))+' · '+data.feedback[Number(input.value)]:t('answerRequired');if(input&&Number(input.value)===data.answer&&onCorrect)onCorrect();}).dataset.action='check';return field;}
 const prediction=question(body,s.prediction,'prediction',()=>{state.predicted=true;updateSteps();});
 const construction=add(body,'section',undefined,'diagram-construction');add(construction,'h3',t('diagramConstruct'));
 const steps=s.construction.map((step,i)=>{const section=add(construction,'div',undefined,'diagram-step');section.dataset.step=step.key;add(section,'p',step.instruction);const buttons=step.choices.map(choice=>{const b=button(section,choice.label,()=>{if(i!==state.built||state.revealed||!state.predicted)return;feedback.textContent=choice.feedback;if(choice.key===step.answer){state.built++;draw();updateSteps();}});b.dataset.choice=choice.key;return b;});return {section,buttons};});
 function updateSteps(){steps.forEach(({section,buttons},i)=>{section.hidden=i>state.built||!state.predicted;buttons.forEach(b=>b.setAttribute('aria-disabled',String(i!==state.built||state.revealed||!state.predicted)));});compare.disabled=state.built!==g.layers.length&&!state.revealed;explain.hidden=!state.comparison;}
 const actions=add(body,'div',undefined,'actions');const compare=button(actions,t('diagramCompare'),()=>{state.comparison=true;draw();updateSteps();feedback.textContent=s.comparison;});compare.dataset.action='compare';
 button(actions,t('diagramReveal'),()=>{state.revealed=true;draw();updateSteps();feedback.textContent=t('diagramRevealed');}).dataset.action='reveal';
 button(actions,t('diagramReset'),()=>{reset();body.querySelector('[data-action=reset]').focus();}).dataset.action='reset';
 const explain=add(body,'section');explain.dataset.stage='explain';add(explain,'h3',t('diagramExplain'));add(explain,'p',s.comparison);question(explain,s.explanation,'explanation');
 if(s.extension){const extension=add(explain,'details');add(extension,'summary',t('diagramExtension'));question(extension,s.extension,'extension');}
 draw();updateSteps();
 }
 select.addEventListener('change',reset);reset();
 }
 function model(parent,l){const box=add(parent,'section',undefined,'panel lesson-calculator');add(box,'h2',t(l.model));add(box,'p',l.modelPrompt);

 const configs={ppc:[['outputX',0,10,4],['outputY',0,10,3]],market:[['shift',-4,4,0],['selectedPrice',0,10,5]],ped:[['initialQ',0,20,10],['finalQ',0,20,8],['initialP',0,20,10],['finalP',0,20,12]],policy:[['policyValue',0,10,2]],externality:[['externalCost',0,10,2]],firm:[['quantity',0,20,4],['price',0,20,3],['variableCost',0,20,2],['fixedCost',0,20,5]]};const layout=add(box,'div',undefined,'model-grid'),display=add(layout,'div'),controls=add(layout,'div');add(controls,'p',t('predict'));let type='tax';if(l.model==='policy'){const lab=add(controls,'label',t('policyType')+' ','control'),sel=add(lab,'select');['tax','subsidy','ceiling','floor'].forEach(v=>{const o=add(sel,'option',t(v));o.value=v;});sel.addEventListener('change',()=>{type=sel.value;update();});}
 const inputs=configs[l.model].map(([key,min,max,initial])=>{const lab=add(controls,'label',undefined,'control');add(lab,'span',t(key)+' ('+t('units')+')');const input=add(lab,'input');input.type='range';input.min=min;input.max=max;input.step='1';input.value=initial;const output=add(lab,'output',String(initial));input.addEventListener('input',()=>{output.value=input.value;update();});return {input,output,initial};});button(controls,t('resetModel'),()=>{inputs.forEach(x=>{x.input.value=x.initial;x.output.value=x.initial;});const sel=controls.querySelector('select');if(sel)sel.value=type='tax';update();});function update(){const v=inputs.map(x=>Number(x.input.value));const result=l.model==='policy'?models.policy(type,v[0]):models[l.model](...v);display.replaceChildren();svgGraph(display,l.model,result,type);const fields={ppc:()=>[['frontier',result.frontier],['opportunityCost',result.cost],[result.feasible?'feasible':'infeasible','']],market:()=>[['equilibrium',result.price+' / '+result.quantity],['demandAt',result.demandAtPrice]],ped:()=>[['elasticity',result.elasticity===null?t('undefined'):result.elasticity.toFixed(2)],['initialRevenue',result.p0*result.q0],['finalRevenue',result.p1*result.q1]],policy:()=>[['buyerPrice',result.buyer],['sellerPrice',result.seller],['quantity',result.quantity],...(type==='floor'||type==='ceiling'?[[result.binding?'binding':'nonbinding','']]:[])],externality:()=>[['marketQuantity',result.market],['socialQuantity',result.social],['gap',result.gap],['welfareLoss',result.loss]],firm:()=>[['revenue',result.revenue],['cost',result.cost],['profit',result.profit]]};for(const [k,val] of fields[l.model]())add(display,'p',val===''?t(k):label(k,val));}update();
 const notes=add(box,'details',undefined,'calculator-notes');add(notes,'summary',t('modelDetails'));add(notes,'p',label('assumption',l.modelAssumption));add(notes,'p',label('limitation',l.modelLimitation));add(notes,'p',t('modelNote'),'muted');
 }
 function staticPlot(parent,visual){
 svgGraph(parent,null,null,null,{...visual,comparison:false,static:true});
 }
 function lessonVisual(parent,lessonId,figure){
 const copy=figure.copy[locale];
 const card=add(parent,'section',undefined,'panel lesson-visual');
 card.dataset.visual=figure.id;card.tabIndex=-1;card.setAttribute('aria-label',copy.title);
 add(card,'h2',copy.title);
 if(figure.scope==='hl')add(card,'span',t('hl'),'tag hl');
 add(card,'p',copy.caption,'visual-caption');
 if(figure.panels){
 staticPlot(card,{id:lessonId+'-visual-'+figure.id,scenario:'preview',title:copy.title,baseDescription:copy.caption,
 labels:copy.labels,geometry:{panels:figure.panels,layers:[]},visibleLayers:[],layerDescriptions:{}});
 return;
 }
 const scroll=add(card,'div',undefined,'visual-table-scroll');
 scroll.tabIndex=0;scroll.setAttribute('aria-label',copy.title);
 const table=add(scroll,'table',undefined,'visual-table');
 const [head,...rows]=figure.rows,headers=add(add(table,'thead'),'tr');
 head.forEach(key=>{add(headers,'th',copy.labels[key]).scope='col';});
 const body=add(table,'tbody');
 for(const row of rows){const tr=add(body,'tr');row.forEach((key,i)=>{const cell=add(tr,i?'td':'th',copy.labels[key]);if(!i)cell.scope='row';});}
 }
 function workedExample(parent,worked,sequence){
 const box=add(parent,sequence?'section':'details',undefined,'panel '+(sequence?'visual-sequence':'lesson-worked'));
 add(box,sequence?'h2':'summary',t('worked'));add(box,'p',worked.prompt);
 const steps=add(box,'ol');worked.steps.forEach(step=>add(steps,'li',step));
 add(box,'p',label('conclusion',worked.conclusion));
 }
 function writtenChallenge(parent,lesson){
 const original=lesson.challenge;
 const localized=globalThis.ECON_CHALLENGE_TRANSLATIONS?.[locale]?.[lesson.id];
 const panel=add(parent,'section',undefined,'panel lesson-challenge');
 add(panel,'h2',t('challenge'));add(panel,'p',t('original'));
 if(original.scope==='hl')add(panel,'span',t('hl'),'tag hl');
 const command=add(panel,'p',original.command+' · '+original.marks);command.lang='en';
 add(panel,'p',localized?.prompt??original.prompt).lang=localized?locale:'en';
 if(localized){
 const details=add(panel,'details');
 add(details,'summary',t('englishQuestion'));
 add(details,'p',original.prompt).lang='en';
 }
 for(const [key,field] of [['hint','hint'],['answer','modelAnswer'],['rubric','rubric']]){
 const details=add(panel,'details');add(details,'summary',t(key));
 const translation=localized?.[field];
 const text=translation??original[field];
 if(field==='rubric'){
 const list=add(details,'ul');
 text.forEach(item=>add(list,'li',item));
 }else add(details,'p',text);
 if(translation){
 const english=add(details,'details');add(english,'summary',t('englishVersion'));
 if(field==='rubric'){
 const list=add(english,'ul');list.lang='en';
 original.rubric.forEach(item=>add(list,'li',item));
 }else add(english,'p',original[field]).lang='en';
 }
 }
 }
 function lessonPage(base,target){
 const l=lesson(base),idx=lessons.indexOf(base),figures=visuals[l.id]||[];
 const layout=add(main,'div',undefined,'lesson-layout'),side=add(layout,'aside',undefined,'sidebar panel'),content=add(layout,'article');
 const menu=add(side,'details',undefined,'lesson-menu');menu.open=window.matchMedia('(min-width:701px)').matches;
 add(menu,'summary',t('map'));
 for(const x of lessons)menu.append(link(x.id+' · '+(translations[locale]?.[x.id]?.title||x.title),'lesson/'+x.id));
 add(content,'p',t('unit')+' '+l.unit+' / '+l.id,'eyebrow');add(content,'h1',l.title);
 add(content,'span',t(l.scope==='hl'?'hl':'common'),'tag '+(l.scope==='hl'?'hl':''));
 add(content,'p',l.question,'lead');
 const lead=add(content,'div',undefined,'lesson-visual-lead');
 const openingFigure=l.id==='2.11'?undefined:figures[0];
 const supplementary=openingFigure?figures.slice(1):figures;
 const calculatorLead=!figures.length&&l.model!=='none'&&!['2.2','2.6','2.11'].includes(l.id);
 const diagram=l.diagrams[0];
 const workedLead=!figures.length&&!calculatorLead&&!diagram;
 if(openingFigure)lessonVisual(lead,l.id,openingFigure);
 else if(calculatorLead)model(lead,l);
 else if(diagram){
 const scenario=diagram.scenarios[0],geometry=models.guided(diagram.id,scenario.key),preview=add(lead,'section',undefined,'panel lesson-visual');
 add(preview,'h2',diagram.title);add(preview,'p',scenario.comparison,'visual-caption');
 staticPlot(preview,{geometry,labels:scenario.labels,id:diagram.id+'-preview',scenario:scenario.key,title:diagram.title,baseDescription:scenario.comparison,
 layerDescriptions:Object.fromEntries(scenario.construction.map(step=>[step.key,step.description])),visibleLayers:geometry.layers});
 }
 else workedExample(lead,l.worked,true);
 const details=add(content,'details',undefined,'panel lesson-detail');add(details,'summary',t('lessonDetails'));
 for(const s of l.sections){
 const section=add(details,'section');add(section,'h2',s.heading);
 if(s.scope==='hl')add(section,'span',t('hl'),'tag hl');s.body.forEach(p=>add(section,'p',p));
 add(section,'p',label('limitation',s.limitation),'muted');
 }
 if(supplementary.length){
 const gallery=add(content,'details',undefined,'panel lesson-visual-gallery');add(gallery,'summary',t('moreVisuals'));
 const load=()=>{if(gallery.children.length===1)supplementary.forEach(figure=>lessonVisual(gallery,l.id,figure));};
 gallery.addEventListener('toggle',()=>{if(gallery.open)load();});
 if(target?.kind==='visual'&&target.id!==openingFigure?.id){gallery.open=true;load();}
 }
 if(l.model!=='none'&&!calculatorLead)model(content,l);
 for(const d of l.diagrams)guidedStudio(content,d);
 if(!workedLead)workedExample(content,l.worked,false);
 const q=add(content,'section',undefined,'panel lesson-quiz');add(q,'h2',t('quiz'));if(l.quiz.scope==='hl')add(q,'span',t('hl'),'tag hl');add(q,'p',l.quiz.question);l.quiz.options.forEach((o,i)=>{const lab=add(q,'label',undefined,'quiz-option'),r=add(lab,'input');r.type='radio';r.name='quiz';r.value=i;lab.append(document.createTextNode(' '+o));});const feedback=add(q,'p',undefined,'feedback');feedback.setAttribute('aria-live','polite');button(q,t('check'),()=>{const selected=q.querySelector('input:checked');feedback.textContent=selected?(Number(selected.value)===l.quiz.answer?t('correct'):t('incorrect'))+' · '+l.quiz.feedback[Number(selected.value)]:t('answerRequired');});writtenChallenge(content,l);
 button(content,completed[l.id]?t('completed'):t('complete'),()=>{completed[l.id]=true;save();render();},'primary');const nav=add(content,'div',undefined,'actions');if(idx>0)nav.append(link('← '+t('previous')+' · '+lessons[idx-1].id,'lesson/'+lessons[idx-1].id));if(idx<lessons.length-1)nav.append(link(t('next')+' · '+lessons[idx+1].id+' →','lesson/'+lessons[idx+1].id));}
 function routeTarget(){
 const kind=main.dataset.targetKind, id=main.dataset.targetId;
 if(kind==='diagram'){
 const studio=[...main.querySelectorAll('.guided-studio')].find(d=>d.dataset.objective===id);
 if(studio){studio.open=true;return studio.querySelector('summary');}
 }
 if(kind==='visual')return [...main.querySelectorAll('[data-visual]')].find(v=>v.dataset.visual===id);
 }
 function routeFocus(){
 const target=routeTarget();
 (target||main).focus({preventScroll:true});
 if(target)target.scrollIntoView({block:'start'});
 else window.scrollTo(0,0);
 }
 function render(){
 delete main.dataset.targetKind;delete main.dataset.targetId;
 shell();main.replaceChildren();let hash;
 try{hash=decodeURIComponent(location.hash.slice(1));}catch(e){hash='home';}
 if(hash.startsWith('lesson/')){
 const [,id,kind,targetId,...extra]=hash.split('/'),found=lessons.find(l=>l.id===id);
 const targets=found&&(kind==='diagram'?found.diagrams:kind==='visual'?visuals[found.id]:null);
 const target=targets?.find(item=>item.id===targetId);
 if(found&&(kind===undefined||(!extra.length&&target))){
 if(target){main.dataset.targetKind=kind;main.dataset.targetId=targetId;}
 lessonPage(found,target?{kind,id:targetId}:null);
 routeTarget();return;
 }
 hash='home';
 }
 if(hash==='map'){add(main,'h1',t('map'));map(main);}else if(hash==='glossary')glossary();else if(hash==='coverage')coverage();else if(hash==='search')search();else home();
 }
 const languageStatus=add(document.body,'p','','locale-reset-notice');languageStatus.setAttribute('role','status');languageStatus.setAttribute('aria-live','polite');
 $('language').addEventListener('change',e=>{locale=e.target.value;render();languageStatus.textContent=t('diagramResetNotice');});$('skip').addEventListener('click',e=>{e.preventDefault();main.focus();});window.addEventListener('hashchange',()=>{render();routeFocus();});render();if(main.dataset.targetKind)routeFocus();
})();
