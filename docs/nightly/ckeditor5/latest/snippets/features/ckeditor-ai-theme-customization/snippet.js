import{Alignment as ce,Autoformat as q,AutoImage as me,AutoLink as ue,Autosave as pe,BalloonToolbar as ge,BlockQuote as he,Bold as W,Bookmark as fe,CKBox as be,CKBoxImageEdit as ye,CloudServices as we,Code as ke,DecoupledEditor as Ce,Emoji as Se,Essentials as Ie,FindAndReplace as Te,FontBackgroundColor as ve,FontColor as xe,FontFamily as Ee,FontSize as Le,Fullscreen as Ae,GeneralHtmlSupport as _e,Heading as Be,HorizontalLine as Pe,ImageBlock as Re,ImageCaption as Ue,ImageEditing as De,ImageInline as Fe,ImageInsert as Me,ImageInsertViaUrl as Oe,ImageResize as He,ImageStyle as Ne,ImageTextAlternative as qe,ImageToolbar as We,ImageUpload as Ke,ImageUtils as Ve,Indent as ze,IndentBlock as Qe,Italic as K,Link as je,LinkImage as Ge,List as $e,ListProperties as Xe,Mention as Je,Paragraph as Ze,PasteFromOffice as Ye,PictureEditing as et,Plugin as tt,RemoveFormat as ot,SpecialCharacters as rt,SpecialCharactersArrows as nt,SpecialCharactersCurrency as it,SpecialCharactersEssentials as at,SpecialCharactersLatin as st,SpecialCharactersMathematical as lt,SpecialCharactersText as dt,Strikethrough as ct,Subscript as mt,Superscript as ut,Table as pt,TableCaption as gt,TableCellProperties as ht,TableColumnResize as ft,TableProperties as bt,TableToolbar as yt,TextTransformation as wt,TodoList as kt,Underline as Ct}from"ckeditor5";var G="https://33333.cke-cs.com/token/dev/ijrDsqFix838Gh3wGO3F77FSW94BwcLXprJ4APSp3XQ26xsUHTi0jcb1hoBt",$="https://33333.cke-cs.com/easyimage/upload/",X="33333.cke-cs.com/ws",w={tokenUrl:G,uploadUrl:$,webSocketUrl:X};var C="https://api.ckbox.io/token/demo";import{Plugin as no}from"@ckeditor/ckeditor5-core";import{Essentials as ao}from"@ckeditor/ckeditor5-essentials";import{Autoformat as lo}from"@ckeditor/ckeditor5-autoformat";import{BlockQuote as mo}from"@ckeditor/ckeditor5-block-quote";import{Bold as po,Italic as go}from"@ckeditor/ckeditor5-basic-styles";import{Heading as fo}from"@ckeditor/ckeditor5-heading";import{Image as yo,ImageCaption as wo,ImageStyle as ko,ImageToolbar as Co}from"@ckeditor/ckeditor5-image";import{Indent as Io}from"@ckeditor/ckeditor5-indent";import{Link as vo}from"@ckeditor/ckeditor5-link";import{List as Eo}from"@ckeditor/ckeditor5-list";import{MediaEmbed as Ao}from"@ckeditor/ckeditor5-media-embed";import{Paragraph as Bo}from"@ckeditor/ckeditor5-paragraph";import{Table as Ro,TableToolbar as Uo}from"@ckeditor/ckeditor5-table";function S(){let e=document.documentElement;return parseInt(window.getComputedStyle(e).getPropertyValue("--ck-snippet-viewport-top-offset"))}function k(e){return document.querySelector(`link[href*="${e}/snippet.css"][data-cke]`)?.href||""}function I(e,t){customElements.get(e)||customElements.define(e,t)}function T(){return document.readyState==="complete"?Promise.resolve():new Promise(e=>window.addEventListener("load",()=>e(),{once:!0}))}function f(e,t){return Object.assign(document.createElement(e),t)}function R(e){return new Promise(t=>{e.addEventListener("load",()=>t(),{once:!0}),e.addEventListener("error",()=>t(),{once:!0})})}function v(e){try{return e&&!e.disabled?Array.from(e.cssRules):[]}catch{return[]}}var x=class extends HTMLElement{connectedCallback(){if(this.shadowRoot)return;this.attachShadow({mode:"open"}).append(...this.childNodes);let t=this.getAttribute("layers")?.match(/\S+/g);this.stylesLoaded=T().then(()=>J(this.shadowRoot,t))}};I("snippet-shadow-root",x);async function J(e,t){let o=Z(t),r=f("style",{textContent:":host { display: block; }"}),n=Array.from(document.styleSheets).filter(Y).map(ee);e.prepend(r,...n),await Promise.all(n.map(async i=>{await R(i),U(i.sheet,o)}))}function Z(e){return t=>!e||e.some(o=>`${t}.`.startsWith(`${o}.`))}function Y(e){return e.ownerNode instanceof HTMLElement&&v(e).length>0}function ee(e){let t=e.href?f("link",{rel:"stylesheet",href:e.href}):f("style",{textContent:e.ownerNode.textContent});return t.media=e.media.mediaText,t}function U(e,t){let o=v(e);for(let r=o.length-1;r>=0;r--){let n=o[r];n instanceof CSSImportRule&&n.layerName===null?U(n.styleSheet,t):te(n,t)||e.deleteRule(r)}}function te(e,t){return e instanceof CSSLayerStatementRule||e instanceof CSSNamespaceRule||e instanceof CSSLayerBlockRule&&t(e.name)||e instanceof CSSImportRule&&t(e.layerName)}import{BalloonEditor as Ko,Essentials as Vo,Autoformat as zo,BlockToolbar as Qo,Bold as jo,Italic as Go,BlockQuote as $o,CKBox as Xo,Heading as Jo,Image as Zo,ImageCaption as Yo,ImageStyle as er,ImageToolbar as tr,ImageUpload as or,PictureEditing as rr,Indent as nr,IndentBlock as ir,Link as ar,List as sr,MediaEmbed as lr,Paragraph as dr,PasteFromOffice as cr,Table as mr,TableToolbar as ur,TextTransformation as pr,CloudServices as gr}from"ckeditor5";import{BalloonEditor as yr,Essentials as wr,Autoformat as kr,Bold as Cr,Italic as Sr,BlockQuote as Ir,CKBox as Tr,Heading as vr,Image as xr,ImageCaption as Er,ImageStyle as Lr,ImageToolbar as Ar,ImageUpload as _r,PictureEditing as Br,Indent as Pr,IndentBlock as Rr,Link as Ur,List as Dr,MediaEmbed as Fr,Paragraph as Mr,PasteFromOffice as Or,Table as Hr,TableToolbar as Nr,TextTransformation as qr,CloudServices as Wr}from"ckeditor5";import{ClassicEditor as Qr,Essentials as jr,Autoformat as Gr,Bold as $r,Italic as Xr,BlockQuote as Jr,CKBox as Zr,Heading as Yr,Image as en,ImageCaption as tn,ImageStyle as on,ImageToolbar as rn,ImageUpload as nn,PictureEditing as an,Indent as sn,IndentBlock as ln,Link as dn,List as cn,MediaEmbed as mn,Paragraph as un,PasteFromOffice as pn,Table as gn,TableToolbar as hn,TextTransformation as fn,CloudServices as bn,AutoImage as yn,ImageInsert as wn,Bookmark as kn}from"ckeditor5";import{DecoupledEditor as Tn,Essentials as vn,Alignment as xn,FontSize as En,FontFamily as Ln,FontColor as An,FontBackgroundColor as _n,Autoformat as Bn,Bold as Pn,Italic as Rn,Strikethrough as Un,Underline as Dn,BlockQuote as Fn,CKBox as Mn,Heading as On,Image as Hn,ImageCaption as Nn,ImageResize as qn,ImageStyle as Wn,ImageToolbar as Kn,ImageUpload as Vn,PictureEditing as zn,Indent as Qn,IndentBlock as jn,Link as Gn,List as $n,ListProperties as Xn,MediaEmbed as Jn,Paragraph as Zn,PasteFromOffice as Yn,Table as ei,TableToolbar as ti,TextTransformation as oi,CloudServices as ri}from"ckeditor5";import{InlineEditor as si,Essentials as li,Autoformat as di,Bold as ci,Italic as mi,BlockQuote as ui,CKBox as pi,Heading as gi,Image as hi,ImageCaption as fi,ImageStyle as bi,ImageToolbar as yi,ImageUpload as wi,PictureEditing as ki,Indent as Ci,IndentBlock as Si,Link as Ii,List as Ti,MediaEmbed as vi,Paragraph as xi,PasteFromOffice as Ei,Table as Li,TableToolbar as Ai,TextTransformation as _i,CloudServices as Bi}from"ckeditor5";import{MultiRootEditor as Di,Essentials as Fi,Autoformat as Mi,Bold as Oi,Italic as Hi,BlockQuote as Ni,CKBox as qi,Heading as Wi,Image as Ki,ImageCaption as Vi,ImageStyle as zi,ImageToolbar as Qi,ImageUpload as ji,PictureEditing as Gi,Indent as $i,IndentBlock as Xi,Link as Ji,List as Zi,MediaEmbed as Yi,Paragraph as ea,PasteFromOffice as ta,Table as oa,TableToolbar as ra,TextTransformation as na,CloudServices as ia}from"ckeditor5";import{AIChat as St,AIEditorIntegration as It,AIQuickActions as Tt,AIReviewMode as vt,AITranslate as xt,CaseChange as Et,Comments as Lt,CommentsRepository as At,ExportPdf as _t,ExportWord as Bt,Footnotes as Pt,FormatPainter as Rt,ImportWord as Ut,LineHeight as Dt,MultiLevelList as Ft,PasteFromOfficeEnhanced as Mt,SlashCommand as Ot,TableOfContents as Ht,Template as Nt,TrackChanges as qt,TrackChangesData as Wt,TrackChangesPreview as Kt,Users as Vt}from"ckeditor5-premium-features";import{uid as oe}from"ckeditor5";function D(){let e=["Bo","Jo","Moe","Mex","Tex","Hex","Brick","Em","Plate","Zee","DJ","CJ","AJ"],t=["King","Egli","Zwart","Principe","Siddiqui","Ehlers","Coltrane","Grimes","Cavallaro","Croce","Haddox","Weatherspoon","Gilpatrick","Funderburk","Mustard","Enterline","Redden","Hayford","Hevey","Dey","Demaio","Chenard","Whalley","Light","Kleist","Huntsman","Drovin","Duenes","Weintraub","Mcbeath","Harden","Streicher","Nadel","Philbrick","Ramm","Byrge","Broce","Olivera","Hamm","Tweedie","Hershman","Hertzler","Fielding","Dao","Constante","Berens","Finks","Corvin","Lemmons","Cuenca"],o=oe(),r=e[Math.floor(Math.random()*e.length)],n=t[Math.floor(Math.random()*t.length)];return{name:r+" "+n,id:o}}function F(e,t=D()){return`${e}?`+Object.keys(t).filter(r=>t[r]).map(r=>`user.${r}=${t[r]}`).join("&")}function re(e){return e&&Object.fromEntries(Object.entries(e).map(([t,o])=>[t,ne(o)]))}function ne(e){let o=typeof e=="object"&&e!==null&&!(e instanceof Error)&&typeof e.toJSON!="function"?ie(e):e;return typeof o!="string"?e:o.length>8192?ae(o):o}function ie(e){try{return JSON.stringify(e)}catch{return}}function ae(e){let t=e.charCodeAt(8191),r=t>=55296&&t<=56319?8191:8192;return`${e.slice(0,r)}\u2026`}var M=new WeakSet;function O(e){if(!e.plugins.has("AIErrorSink"))return;let t=e.plugins.get("AIErrorSink");M.has(t)||(M.add(t),t.on("error",(o,{error:r,component:n,code:i,type:a,severity:c,context:d})=>{if(typeof window.Sentry>"u"||a==="user"||a==="network")return;let m=window.CKEDITOR_VERSION,s=se(),h=le({module:"docs",component:n,errorCode:i,errorType:a,ckeditorVersion:m,operation:d&&d.operation,httpStatus:d&&d.status,backendCode:d&&d.backendCode,traceId:d&&d.traceId}),p=re(d);window.Sentry.captureException(r,u=>(u.setTags(h),u.setLevel(c==="warning"?"warning":"error"),u.setExtras(p||{}),u.setFingerprint(i?[n,i]:["{{ default }}",n]),s&&u.setUser({id:s}),u.addEventProcessor(g=>(m&&g.environment==="production"&&(g.release=`ckeditor5@${m}`),g.tags&&delete g.tags.CKEDITOR_VERSION,g)),u))}))}function se(){return!window.ckeditorAIErrorsSessionId&&typeof crypto<"u"&&crypto.randomUUID&&(window.ckeditorAIErrorsSessionId=crypto.randomUUID()),window.ckeditorAIErrorsSessionId}function le(e){let t=o=>o!=null&&(typeof o!="string"||o.trim()!=="");return Object.fromEntries(Object.entries(e).filter(([,o])=>t(o)))}function H(e){e.commands.get("aiQuickAction")&&e.commands.get("aiQuickAction").on("execute",(o,r)=>{r[0].type==="CHAT"&&(e.commands.get("toggleAi").value||e.execute("toggleAi"))},{priority:"high"})}function N(e,t,{signal:o,edges:r}={}){let n,i=null,a=r!=null&&r.includes("leading"),c=r==null||r.includes("trailing"),d=()=>{i!==null&&(e.apply(n,i),n=void 0,i=null)},m=()=>{c&&d(),u()},s=null,h=()=>{s!=null&&clearTimeout(s),s=setTimeout(()=>{s=null,m()},t)},p=()=>{s!==null&&(clearTimeout(s),s=null)},u=()=>{p(),n=void 0,i=null},g=()=>{d()},y=function(...Q){if(o?.aborted)return;n=this,i=Q;let j=s==null;h(),a&&j&&d()};return y.schedule=h,y.cancel=u,y.flush=g,o?.addEventListener("abort",u,{once:!0}),y}function E(e,t=0,o={}){typeof o!="object"&&(o={});let{leading:r=!1,trailing:n=!0,maxWait:i}=o,a=Array(2);r&&(a[0]="leading"),n&&(a[1]="trailing");let c,d=null,m=N(function(...p){c=e.apply(this,p),d=null},t,{edges:a}),s=function(...p){return i!=null&&(d===null&&(d=Date.now()),Date.now()-d>=i)?((r||n)&&(c=e.apply(this,p)),d=Date.now(),m.cancel(),m.schedule(),c):(m.apply(this,p),c)},h=()=>(m.flush(),c);return s.cancel=m.cancel,s.flush=h,s}function L(e){e.on("ready",()=>{let t=e.plugins.get("AnnotationsUIs"),o=e.commands.get("toggleFullscreen"),r=document.querySelector(".editing-area-scroll-wrapper"),n=parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue("--ck-demo-sidebar-wide-min-width"));if(isNaN(parseFloat(n))){console.error("--ck-demo-sidebar-wide-min-width is required by DynamicAnnotationsModeIntegration");return}let i=new Map([[document.querySelector(".editing-area-scroll-wrapper .ck.editor-content"),["margin-left","margin-right","border-left-width","border-right-width","scrollWidth"]],[document.querySelector(".editing-area-scroll-wrapper .editor-content-wrapper"),["padding-left","padding-right"]]]),a=E(()=>{if(!(o&&o.value))if(r.scrollWidth>r.clientWidth)m("narrowSidebar");else{let s=0;i.forEach((h,p)=>{let u=getComputedStyle(p);for(let g of h)g==="scrollWidth"?s+=p.scrollWidth:s+=parseFloat(u.getPropertyValue(g))||0}),s+n<r.clientWidth&&m("wideSidebar")}},10),c=new ResizeObserver(a);c.observe(r),c.observe(document.querySelector(".editor-content-wrapper")),o&&o.on("execute",()=>{o.value||a()}),a();let d="wideSidebar";function m(s){d!==s&&(t.switchTo(s),d=s)}})}function A(){let e=document.querySelectorAll(".live-snippet"),t=[];return e.forEach(o=>{let r=o.querySelector(".live-snippet__container");if(!r)return;let n=document.createElement("div");n.classList.add("live-snippet__loader"),n.innerHTML=`<svg class="spinner" viewBox="25 25 50 50">
				<circle class="path" cx="50" cy="50" r="20" fill="none" stroke-width="2" stroke-miterlimit="10"></circle>
			</svg>`,o.prepend(n),t.push({container:r,spinner:n,markDemoAsLoaded(){n.classList.add("fadeout"),r.classList.add("loaded")},markDemoAsFailed(){if(r.classList.contains("loaded")||n.classList.contains("failed"))return;let i=document.createElement("p");i.classList.add("live-snippet__failed-message"),i.setAttribute("role","status");let a=document.createElement("button"),c=document.createElement("span");c.classList.add("c-button__label"),c.textContent="Reload page",a.type="button",a.className="c-button c-button--secondary c-button--base",a.append(c),a.addEventListener("click",()=>window.location.reload()),n.classList.remove("fadeout"),n.classList.add("failed"),n.replaceChildren(i,a),setTimeout(()=>{i.textContent="This demo could not be loaded."},100)}})}),t}import{uid as de}from"ckeditor5";function _(e){let t=location.search.match(new RegExp(`${e}=([^&]+)`)),o=t?decodeURIComponent(t[1]):null;if(!o){o=de();let r=new URL(window.location.href);r.searchParams.set(e,o),window.history.replaceState({},document.title,r.toString())}return o}var zt=_("channelId"),b=_("userId"),B={name:jt(),id:b,role:"writer"},P=class extends tt{static get requires(){return[Vt,At]}init(){let t=this.editor.plugins.get("Users"),o=this.editor.plugins.get("CommentsRepository");t.addUser(B),t.defineMe(B.id),o.adapter={addComment:()=>Promise.resolve(),updateComment:()=>Promise.resolve(),removeComment:()=>Promise.resolve(),getCommentThread:({threadId:r})=>{let n={"thread-1":{threadId:"thread-1",comments:[{commentId:"comment-1",authorId:b,content:"<p>What are some typical examples of Tier 2 cases?</p>",createdAt:new Date}]},"thread-2":{threadId:"thread-2",comments:[{commentId:"comment-1",authorId:b,content:"<p>Could we add one sentence explaining what qualifies as \u201Chigh-impact\u201D?</p>",createdAt:new Date}]},"thread-3":{threadId:"thread-3",comments:[{commentId:"comment-1",authorId:b,content:"<p>Can we add percentages for each category?</p>",createdAt:new Date}]},"thread-4":{threadId:"thread-4",comments:[{commentId:"comment-1",authorId:b,content:"<p>Can we add a short explanation here?</p>",createdAt:new Date}]}};return Promise.resolve(n[r])},addCommentThread:()=>Promise.resolve({comments:[]}),updateCommentThread:()=>Promise.resolve(),resolveCommentThread:()=>Promise.resolve({resolvedAt:new Date,resolvedBy:t.me.id}),reopenCommentThread:()=>Promise.resolve(),removeCommentThread:()=>Promise.resolve()}}},Qt=`<h1>Customer Support Metrics Report</h1>

<p><strong>Operational Summary \u2013 Second Half of 2025</strong></p>

<h2>Overview</h2>

<p>This report summarizes customer support performance during the second half of 2025. It focuses on ticket volumes, response efficiency and common issue categories, based on internal operational data across all support channels.</p>

<p>The information below should be treated as an overview of observed trends rather than a detailed performance evaluation.</p>

<h2>Support Process Overview</h2>

<p>The diagram outlines our internal customer support process, showing how incoming requests are handled across multiple support tiers based on complexity.</p>

<p>Customer inquiries are initially managed by <strong>Tier 1: Frontline Support</strong>, which is responsible for triage and resolution of common issues. <comment-start name="thread-1"></comment-start>More complex<comment-end name="thread-1"></comment-end> cases are escalated to <strong>Tier 2: Technical Support</strong>, where deeper technical investigation is performed.</p>

<p><comment-start name="thread-2"></comment-start>High-impact<comment-end name="thread-2"></comment-end> or unresolved issues are handled by <strong>Tier 3: Escalation Team</strong>, which coordinates with internal experts as required. <strong>Specialist Teams</strong> support Tier 2 and Tier 3 by providing domain-specific expertise, while typically remaining non-customer-facing.</p>

<p>The process is designed to allow flexible movement between tiers, supporting efficient resolution and appropriate escalation when needed.</p>

<figure class="image">
	<img src="../../assets/img/demo-content-customer-support-metrics-report-image.png" alt="Internal support workflow">
	<figcaption>Figure 1. Internal support workflow across frontline, technical and escalation teams.</figcaption>
</figure>

<h2>Ticket Volume</h2>

<p>During the reporting period, the support team processed <strong>184,600 tickets</strong>, representing an increase of <strong>11%</strong> compared to the previous period. Ticket volume peaked in September and gradually stabilized towards the end of the year.</p>

<p>The increase was primarily driven by onboarding-related questions and product configuration requests.</p>

<h2>Channel Distribution</h2>

<table>
	<thead>
		<tr>
			<th>Channel</th>
			<th>Share of Tickets</th>
			<th>Change vs. Previous Period</th>
			<th>Avg. First Response Time</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>Email</td>
			<td>54%</td>
			<td>-3%</td>
			<td>3.1 hours</td>
		</tr>
		<tr>
			<td>Live Chat</td>
			<td>31%</td>
			<td>+5%</td>
			<td>1.2 hours</td>
		</tr>
		<tr>
			<td>In-App Support</td>
			<td>15%</td>
			<td>-2%</td>
			<td>2.4 hours</td>
		</tr>
	</tbody>
</table>

<p>Email remained the dominant support channel, although live chat usage continued to increase, particularly among larger accounts.</p>

<h2>Resolution Efficiency</h2>

<p>Average response and resolution times showed minor improvement compared to earlier in the year.</p>

<ul>
	<li>Average first response time: <strong>2.4 hours</strong></li>
	<li>Average resolution time: <strong>18.7 hours</strong></li>
	<li>Tickets resolved within 24 hours: <strong>68%</strong></li>
</ul>

<p>More complex cases, especially those related to integrations, required additional follow-up and were not consistently resolved within standard timeframes. While faster response times were generally appreciated, qualitative feedback indicates that communication consistency played an equally important role in overall customer perception.</p>

<blockquote>
	<p>"Faster responses were helpful, but consistency in follow-up communication had a bigger impact on our overall experience."</p>
	<p><strong>\u2014 Enterprise customer, post-resolution survey</strong></p>
</blockquote>

<h2>Common Issue Categories</h2>

<p><comment-start name="thread-3"></comment-start>The most frequently reported issues were<comment-end name="thread-3"></comment-end>:</p>

<ol>
	<li>Account access and authentication</li>
	<li>Billing and invoice related questions</li>
	<li>Feature usage clarification</li>
	<li>Integration setup</li>
	<li>Performance-related concerns</li>
</ol>

<p>Billing-related requests declined slightly, while integration-related inquiries increased towards the end of the period.</p>

<h2>Customer Satisfaction</h2>

<p>Customer satisfaction was measured through post-resolution surveys. The overall response rate remained stable throughout the reporting period.</p>

<ul>
	<li><comment-start name="thread-4"></comment-start>Average CSAT score: <strong>4.2 / 5</strong></li>
	<li>Survey response rate: <strong>27%</strong><comment-end name="thread-4"></comment-end></li>
</ul>

<p>Feedback most often referenced response time and clarity of follow-up communication as areas for improvement, particularly in cases involving multiple handovers or escalations.</p>

<h2>Identified Bottlenecks</h2>

<p>Internal review identified several operational areas that may require further attention:</p>

<ul>
	<li>Delays in ticket reassignment for escalated cases</li>
	<li>Inconsistent categorization of incoming requests</li>
	<li>Limited coverage during selected regional peak hours</li>
</ul>

<p>While these issues did not materially impact aggregate performance metrics, they were visible in individual case handling and customer feedback.</p>

<blockquote>
	<p>"The issue was eventually resolved, although it was not always clear who was responsible for the case during escalation."</p>
	<p><strong>\u2014 Key account feedback, quarterly review</strong></p>
</blockquote>

<h2>Summary</h2>

<p>Overall support performance remained within expected operational ranges. Most key indicators were stable, with moderate improvements observed in response efficiency. At the same time, the data suggests that further improvements in communication clarity and escalation handling could positively impact customer experience in future reporting periods.</p>`;function V(e=()=>{}){let t={ui:{viewportOffset:{top:S()}},root:{title:"Customer Support Metrics Report",initialData:Qt,placeholder:"Type or paste your content here!",element:document.querySelector(".editor-content")},plugins:[ce,q,me,ue,pe,ge,he,W,fe,be,ye,we,ke,Se,Ie,Te,ve,xe,Ee,Le,Ae,_e,Be,Pe,Re,Ue,De,Fe,Me,Oe,He,Ne,qe,We,Ke,Ve,ze,Qe,K,je,Ge,$e,Xe,Je,Ze,Ye,et,ot,rt,nt,it,at,st,lt,dt,ct,mt,ut,pt,gt,ht,ft,bt,yt,wt,kt,Ct,St,It,Tt,vt,xt,Et,Lt,_t,Bt,Pt,Rt,Ut,Dt,Ft,Mt,Ot,Ht,Nt,qt,Wt,Kt,L,P],toolbar:{items:["undo","redo","|","trackChanges","comment","commentsArchive","|","toggleAi","aiQuickActions","|","importWord","exportWord","exportPdf","formatPainter","caseChange","findAndReplace","fullscreen","|","heading","|","fontSize","fontFamily","fontColor","fontBackgroundColor","|","bold","italic","underline","strikethrough","subscript","superscript","code","removeFormat","|","emoji","specialCharacters","horizontalLine","link","insertFootnote","bookmark","insertImage","insertImageViaUrl","ckbox","insertTable","tableOfContents","insertTemplate","blockQuote","|","alignment","lineHeight","|","bulletedList","numberedList","multiLevelList","todoList","outdent","indent"]},balloonToolbar:["comment","|","aiQuickActions","ask-ai","|","bold","italic","|","link","insertImage","|","bulletedList","numberedList"],htmlSupport:{allow:[{name:/^.*$/,styles:!0,attributes:!0,classes:!0}]},heading:{options:[{model:"paragraph",title:"Paragraph",class:"ck-heading_paragraph"},{model:"heading1",view:"h1",title:"Heading 1",class:"ck-heading_heading1"},{model:"heading2",view:"h2",title:"Heading 2",class:"ck-heading_heading2"},{model:"heading3",view:"h3",title:"Heading 3",class:"ck-heading_heading3"},{model:"heading4",view:"h4",title:"Heading 4",class:"ck-heading_heading4"},{model:"heading5",view:"h5",title:"Heading 5",class:"ck-heading_heading5"},{model:"heading6",view:"h6",title:"Heading 6",class:"ck-heading_heading6"}]},fontFamily:{supportAllValues:!0},fontSize:{options:[10,12,14,"default",18,20,22],supportAllValues:!0},image:{styles:["alignCenter","alignLeft","alignRight"],resizeOptions:[{name:"resizeImage:original",label:"Original",value:null},{name:"resizeImage:50",label:"50%",value:"50"},{name:"resizeImage:75",label:"75%",value:"75"}],toolbar:["imageTextAlternative","toggleImageCaption","|","imageStyle:inline","imageStyle:wrapText","imageStyle:breakText","|","resizeImage","|","ckboxImageEdit"]},list:{enableSkipLevelLists:!0,properties:{styles:!0,startIndex:!0,reversed:!0}},link:{addTargetToExternalLinks:!0,defaultProtocol:"https://",decorators:{toggleDownloadable:{mode:"manual",label:"Downloadable",attributes:{download:"file"}}}},table:{contentToolbar:["tableColumn","tableRow","mergeTableCells","tableProperties","tableCellProperties","toggleTableCaption"]},ckbox:{tokenUrl:C,forceDemoLabel:!0,allowExternalImagesEditing:[/^data:/,"origin",/ckbox/]},collaboration:{channelId:zt},cloudServices:{...w,tokenUrl:F(w.tokenUrl,B)},ai:{container:{type:"sidebar",element:document.querySelector(".demo-container")},chat:{context:{alwaysAddSelection:!0,document:{enabled:!0},urls:{enabled:!0},files:{enabled:!0},sources:[{id:"customer_support_metrics",label:"Customer Support Metrics",useDefaultFiltering:!0,getResources:async()=>{let r=[{id:"customer_support_metrics_source",type:"file",label:"Customer Support Metrics - Source Data"}];return Promise.resolve(r)},getData:async()=>{let i=await(await fetch("../../assets/pdf/Customer_Support_Metrics-Source_Data.pdf")).blob(),a=new File([i],"Customer_Support_Metrics-Source_Data.pdf",{type:"application/pdf"});return Promise.resolve(a)}}]}}},sidebar:{container:document.querySelector(".sidebar-container")},comments:{editorConfig:{extraPlugins:[W,K,q]}},trackChanges:{showAISource:"pill"},emoji:{skinTone:"default",definitionsUrl:"cdn"},exportPdf:{stylesheets:["../../assets/pagination-fonts.css","../../assets/ckeditor5/ckeditor5.css","../../assets/ckeditor5-premium-features/ckeditor5-premium-features.css",k("full-featured-editor")],fileName:"export-pdf-demo.pdf",appID:"cke5-docs",converterOptions:{document:{size:"Tabloid",orientation:"portrait",margins:{top:"20mm",bottom:"20mm",right:"24mm",left:"24mm"}}}},exportWord:{stylesheets:["../../assets/pagination-fonts.css","../../assets/ckeditor5/ckeditor5.css","../../assets/ckeditor5-premium-features/ckeditor5-premium-features.css",k("full-featured-editor")],fileName:"export-word-demo.docx",appID:"cke5-docs",converterOptions:{document:{size:"A4",orientation:"portrait",margin:{top:"20mm",bottom:"20mm",right:"12mm",left:"12mm"}}}},template:{definitions:[{title:"Introduction",description:"Simple introduction to an article",icon:`<svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g id="icons/article-image-right">
        <rect id="icon-bg" width="45" height="45" rx="2" fill="#A5E7EB"/>
        <g id="page" filter="url(#filter0_d_1_507)">
            <path d="M9 41H36V12L28 5H9V41Z" fill="white"/>
            <path d="M35.25 12.3403V40.25H9.75V5.75H27.7182L35.25 12.3403Z" stroke="#333333" stroke-width="1.5"/>
        </g>
        <g id="image">
            <path id="Rectangle 22" d="M21.5 23C21.5 22.1716 22.1716 21.5 23 21.5H31C31.8284 21.5 32.5 22.1716 32.5 23V29C32.5 29.8284 31.8284 30.5 31 30.5H23C22.1716 30.5 21.5 29.8284 21.5 29V23Z" fill="#B6E3FC" stroke="#333333"/>
            <path id="Vector 1" d="M24.1184 27.8255C23.9404 27.7499 23.7347 27.7838 23.5904 27.9125L21.6673 29.6268C21.5124 29.7648 21.4589 29.9842 21.5328 30.178C21.6066 30.3719 21.7925 30.5 22 30.5H32C32.2761 30.5 32.5 30.2761 32.5 30V27.7143C32.5 27.5717 32.4391 27.4359 32.3327 27.3411L30.4096 25.6268C30.2125 25.451 29.9127 25.4589 29.7251 25.6448L26.5019 28.8372L24.1184 27.8255Z" fill="#44D500" stroke="#333333" stroke-linejoin="round"/>
            <circle id="Ellipse 1" cx="26" cy="25" r="1.5" fill="#FFD12D" stroke="#333333"/>
        </g>
        <rect id="Rectangle 23" x="13" y="13" width="12" height="2" rx="1" fill="#B4B4B4"/>
        <rect id="Rectangle 24" x="13" y="17" width="19" height="2" rx="1" fill="#B4B4B4"/>
        <rect id="Rectangle 25" x="13" y="21" width="6" height="2" rx="1" fill="#B4B4B4"/>
        <rect id="Rectangle 26" x="13" y="25" width="6" height="2" rx="1" fill="#B4B4B4"/>
        <rect id="Rectangle 27" x="13" y="29" width="6" height="2" rx="1" fill="#B4B4B4"/>
        <rect id="Rectangle 28" x="13" y="33" width="16" height="2" rx="1" fill="#B4B4B4"/>
    </g>
    <defs>
        <filter id="filter0_d_1_507" x="9" y="5" width="28" height="37" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix"/>
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dx="1" dy="1"/>
            <feComposite in2="hardAlpha" operator="out"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.29 0"/>
            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_507"/>
            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_507" result="shape"/>
        </filter>
    </defs>
</svg>
`,data:"<h2>Introduction</h2><p>In today's fast-paced world, keeping up with the latest trends and insights is essential for both personal growth and professional development. This article aims to shed light on a topic that resonates with many, providing valuable information and actionable advice. Whether you're seeking to enhance your knowledge, improve your skills, or simply stay informed, our comprehensive analysis offers a deep dive into the subject matter, designed to empower and inspire our readers.</p>"}]}};e(t);let o=A()[0];return Ce.create(t).then(r=>(window.editor=r,document.querySelector(".menubar-container").appendChild(r.ui.view.menuBarView.element),document.querySelector(".toolbar-container").appendChild(r.ui.view.toolbar.element),O(r),o.markDemoAsLoaded(),H(r),r)).catch(r=>{throw o&&o.markDemoAsFailed(),r})}function jt(){let e=["Alex","Jordan","Taylor","Casey","Morgan","Riley","Avery","Quinn","Sage","River"],t=["Smith","Johnson","Williams","Brown","Jones","Garcia","Miller","Davis","Rodriguez","Martinez"],o=e[Math.floor(Math.random()*e.length)],r=t[Math.floor(Math.random()*t.length)];return`${o} ${r}`}var z=`/*
 * What you're currently looking at is the source code of a legally protected, proprietary software.
 * CKEditor 5 Collaboration is licensed under a commercial license and protected by copyright law. Where not otherwise indicated,
 * all CKEditor 5 Collaboration content is authored by CKSource engineers and consists of CKSource-owned intellectual property.
 *
 * @license Copyright (c) 2003-2026, CKSource Holding sp. z o.o. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-licensing-options
 */

/* Recolors the whole editor. */
:root {
	--ck-color-base-action: hsl(168, 76%, 34%);
	--ck-color-base-action-hover: hsl(168, 76%, 28%);
	--ck-color-base-action-muted: hsl(168, 45%, 92%);
	--ck-color-base-action-disabled: hsl(168, 40%, 70%);
	--ck-color-base-active: hsl(168, 76%, 34%);
	--ck-color-base-active-focus: hsl(168, 76%, 28%);
	--ck-color-base-selected: hsl(168, 60%, 96%);
	--ck-color-base-selected-hover: hsl(168, 60%, 92%);
}
`;var $t={default:`/* The default theme. No overrides. */
`,brand:z};V().then(e=>{window.editor=e;let t=document.createElement("style");document.head.appendChild(t),e.on("destroy",()=>t.remove()),window.umberto.afterReady(()=>{let{codeBlock:o}=document.getElementById("snippet-ai-theme-css"),r=document.querySelectorAll('[id^="snippet-ai-theme-"] input[name="snippet-ai-theme"]');for(let i of r)i.addEventListener("change",()=>n(i.value));n("brand");function n(i){let a=Xt($t[i]);t.textContent=a;for(let c of r)c.checked=c.value===i;o.setCode(a)}})});function Xt(e){return e.replace(/^\/\*[\s\S]*?@license[\s\S]*?\*\/\s*/,"")}
