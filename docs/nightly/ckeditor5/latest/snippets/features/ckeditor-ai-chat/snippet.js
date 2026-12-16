import{WideSidebar as Zt,AIChatShortcuts as Yt}from"ckeditor5-premium-features";import{Alignment as ge,Autoformat as K,AutoImage as he,AutoLink as fe,Autosave as be,BalloonToolbar as ye,BlockQuote as we,Bold as Q,Bookmark as ke,CKBox as Ce,CKBoxImageEdit as Ie,CloudServices as Se,Code as ve,DecoupledEditor as Te,Emoji as xe,Essentials as Ee,FindAndReplace as Ae,FontBackgroundColor as Le,FontColor as _e,FontFamily as Be,FontSize as Pe,Fullscreen as Re,GeneralHtmlSupport as Me,Heading as De,HorizontalLine as Ue,ImageBlock as Fe,ImageCaption as Oe,ImageEditing as He,ImageInline as Ne,ImageInsert as qe,ImageInsertViaUrl as We,ImageResize as ze,ImageStyle as Ve,ImageTextAlternative as Ke,ImageToolbar as Qe,ImageUpload as je,ImageUtils as Ge,Indent as Xe,IndentBlock as $e,Italic as j,Link as Je,LinkImage as Ze,List as Ye,ListProperties as et,Mention as tt,Paragraph as ot,PasteFromOffice as rt,PictureEditing as it,Plugin as nt,RemoveFormat as at,SpecialCharacters as st,SpecialCharactersArrows as lt,SpecialCharactersCurrency as dt,SpecialCharactersEssentials as ct,SpecialCharactersLatin as mt,SpecialCharactersMathematical as ut,SpecialCharactersText as pt,Strikethrough as gt,Subscript as ht,Superscript as ft,Table as bt,TableCaption as yt,TableCellProperties as wt,TableColumnResize as kt,TableProperties as Ct,TableToolbar as It,TextTransformation as St,TodoList as vt,Underline as Tt}from"ckeditor5";var Z="https://33333.cke-cs.com/token/dev/ijrDsqFix838Gh3wGO3F77FSW94BwcLXprJ4APSp3XQ26xsUHTi0jcb1hoBt",Y="https://33333.cke-cs.com/easyimage/upload/",ee="33333.cke-cs.com/ws",C={tokenUrl:Z,uploadUrl:Y,webSocketUrl:ee};var v="https://api.ckbox.io/token/demo";import{Plugin as so}from"@ckeditor/ckeditor5-core";import{Essentials as co}from"@ckeditor/ckeditor5-essentials";import{Autoformat as uo}from"@ckeditor/ckeditor5-autoformat";import{BlockQuote as go}from"@ckeditor/ckeditor5-block-quote";import{Bold as fo,Italic as bo}from"@ckeditor/ckeditor5-basic-styles";import{Heading as wo}from"@ckeditor/ckeditor5-heading";import{Image as Co,ImageCaption as Io,ImageStyle as So,ImageToolbar as vo}from"@ckeditor/ckeditor5-image";import{Indent as xo}from"@ckeditor/ckeditor5-indent";import{Link as Ao}from"@ckeditor/ckeditor5-link";import{List as _o}from"@ckeditor/ckeditor5-list";import{MediaEmbed as Po}from"@ckeditor/ckeditor5-media-embed";import{Paragraph as Mo}from"@ckeditor/ckeditor5-paragraph";import{Table as Uo,TableToolbar as Fo}from"@ckeditor/ckeditor5-table";function T(){let e=document.documentElement;return parseInt(window.getComputedStyle(e).getPropertyValue("--ck-snippet-viewport-top-offset"))}function I(e){return document.querySelector(`link[href*="${e}/snippet.css"][data-cke]`)?.href||""}function x(e,t){customElements.get(e)||customElements.define(e,t)}function E(){return document.readyState==="complete"?Promise.resolve():new Promise(e=>window.addEventListener("load",()=>e(),{once:!0}))}function y(e,t){return Object.assign(document.createElement(e),t)}function O(e){return new Promise(t=>{e.addEventListener("load",()=>t(),{once:!0}),e.addEventListener("error",()=>t(),{once:!0})})}function A(e){try{return e&&!e.disabled?Array.from(e.cssRules):[]}catch{return[]}}var L=class extends HTMLElement{connectedCallback(){if(this.shadowRoot)return;this.attachShadow({mode:"open"}).append(...this.childNodes);let t=this.getAttribute("layers")?.match(/\S+/g);this.stylesLoaded=E().then(()=>te(this.shadowRoot,t))}};x("snippet-shadow-root",L);async function te(e,t){let o=oe(t),r=y("style",{textContent:":host { display: block; }"}),i=Array.from(document.styleSheets).filter(re).map(ie);e.prepend(r,...i),await Promise.all(i.map(async n=>{await O(n),H(n.sheet,o)}))}function oe(e){return t=>!e||e.some(o=>`${t}.`.startsWith(`${o}.`))}function re(e){return e.ownerNode instanceof HTMLElement&&A(e).length>0}function ie(e){let t=e.href?y("link",{rel:"stylesheet",href:e.href}):y("style",{textContent:e.ownerNode.textContent});return t.media=e.media.mediaText,t}function H(e,t){let o=A(e);for(let r=o.length-1;r>=0;r--){let i=o[r];i instanceof CSSImportRule&&i.layerName===null?H(i.styleSheet,t):ne(i,t)||e.deleteRule(r)}}function ne(e,t){return e instanceof CSSLayerStatementRule||e instanceof CSSNamespaceRule||e instanceof CSSLayerBlockRule&&t(e.name)||e instanceof CSSImportRule&&t(e.layerName)}import{BalloonEditor as Qo,Essentials as jo,Autoformat as Go,BlockToolbar as Xo,Bold as $o,Italic as Jo,BlockQuote as Zo,CKBox as Yo,Heading as er,Image as tr,ImageCaption as or,ImageStyle as rr,ImageToolbar as ir,ImageUpload as nr,PictureEditing as ar,Indent as sr,IndentBlock as lr,Link as dr,List as cr,MediaEmbed as mr,Paragraph as ur,PasteFromOffice as pr,Table as gr,TableToolbar as hr,TextTransformation as fr,CloudServices as br}from"ckeditor5";import{BalloonEditor as Cr,Essentials as Ir,Autoformat as Sr,Bold as vr,Italic as Tr,BlockQuote as xr,CKBox as Er,Heading as Ar,Image as Lr,ImageCaption as _r,ImageStyle as Br,ImageToolbar as Pr,ImageUpload as Rr,PictureEditing as Mr,Indent as Dr,IndentBlock as Ur,Link as Fr,List as Or,MediaEmbed as Hr,Paragraph as Nr,PasteFromOffice as qr,Table as Wr,TableToolbar as zr,TextTransformation as Vr,CloudServices as Kr}from"ckeditor5";import{ClassicEditor as Xr,Essentials as $r,Autoformat as Jr,Bold as Zr,Italic as Yr,BlockQuote as ei,CKBox as ti,Heading as oi,Image as ri,ImageCaption as ii,ImageStyle as ni,ImageToolbar as ai,ImageUpload as si,PictureEditing as li,Indent as di,IndentBlock as ci,Link as mi,List as ui,MediaEmbed as pi,Paragraph as gi,PasteFromOffice as hi,Table as fi,TableToolbar as bi,TextTransformation as yi,CloudServices as wi,AutoImage as ki,ImageInsert as Ci,Bookmark as Ii}from"ckeditor5";import{DecoupledEditor as xi,Essentials as Ei,Alignment as Ai,FontSize as Li,FontFamily as _i,FontColor as Bi,FontBackgroundColor as Pi,Autoformat as Ri,Bold as Mi,Italic as Di,Strikethrough as Ui,Underline as Fi,BlockQuote as Oi,CKBox as Hi,Heading as Ni,Image as qi,ImageCaption as Wi,ImageResize as zi,ImageStyle as Vi,ImageToolbar as Ki,ImageUpload as Qi,PictureEditing as ji,Indent as Gi,IndentBlock as Xi,Link as $i,List as Ji,ListProperties as Zi,MediaEmbed as Yi,Paragraph as en,PasteFromOffice as tn,Table as on,TableToolbar as rn,TextTransformation as nn,CloudServices as an}from"ckeditor5";import{InlineEditor as cn,Essentials as mn,Autoformat as un,Bold as pn,Italic as gn,BlockQuote as hn,CKBox as fn,Heading as bn,Image as yn,ImageCaption as wn,ImageStyle as kn,ImageToolbar as Cn,ImageUpload as In,PictureEditing as Sn,Indent as vn,IndentBlock as Tn,Link as xn,List as En,MediaEmbed as An,Paragraph as Ln,PasteFromOffice as _n,Table as Bn,TableToolbar as Pn,TextTransformation as Rn,CloudServices as Mn}from"ckeditor5";import{MultiRootEditor as On,Essentials as Hn,Autoformat as Nn,Bold as qn,Italic as Wn,BlockQuote as zn,CKBox as Vn,Heading as Kn,Image as Qn,ImageCaption as jn,ImageStyle as Gn,ImageToolbar as Xn,ImageUpload as $n,PictureEditing as Jn,Indent as Zn,IndentBlock as Yn,Link as ea,List as ta,MediaEmbed as oa,Paragraph as ra,PasteFromOffice as ia,Table as na,TableToolbar as aa,TextTransformation as sa,CloudServices as la}from"ckeditor5";import{AIChat as xt,AIEditorIntegration as Et,AIQuickActions as At,AIReviewMode as Lt,AITranslate as _t,CaseChange as Bt,Comments as Pt,CommentsRepository as Rt,ExportPdf as Mt,ExportWord as Dt,Footnotes as Ut,FormatPainter as Ft,ImportWord as Ot,LineHeight as Ht,MultiLevelList as Nt,PasteFromOfficeEnhanced as qt,SlashCommand as Wt,TableOfContents as zt,Template as Vt,TrackChanges as Kt,TrackChangesData as Qt,TrackChangesPreview as jt,Users as Gt}from"ckeditor5-premium-features";import{uid as ae}from"ckeditor5";function N(){let e=["Bo","Jo","Moe","Mex","Tex","Hex","Brick","Em","Plate","Zee","DJ","CJ","AJ"],t=["King","Egli","Zwart","Principe","Siddiqui","Ehlers","Coltrane","Grimes","Cavallaro","Croce","Haddox","Weatherspoon","Gilpatrick","Funderburk","Mustard","Enterline","Redden","Hayford","Hevey","Dey","Demaio","Chenard","Whalley","Light","Kleist","Huntsman","Drovin","Duenes","Weintraub","Mcbeath","Harden","Streicher","Nadel","Philbrick","Ramm","Byrge","Broce","Olivera","Hamm","Tweedie","Hershman","Hertzler","Fielding","Dao","Constante","Berens","Finks","Corvin","Lemmons","Cuenca"],o=ae(),r=e[Math.floor(Math.random()*e.length)],i=t[Math.floor(Math.random()*t.length)];return{name:r+" "+i,id:o}}function q(e,t=N()){return`${e}?`+Object.keys(t).filter(r=>t[r]).map(r=>`user.${r}=${t[r]}`).join("&")}function se(e){return e&&Object.fromEntries(Object.entries(e).map(([t,o])=>[t,le(o)]))}function le(e){let o=typeof e=="object"&&e!==null&&!(e instanceof Error)&&typeof e.toJSON!="function"?de(e):e;return typeof o!="string"?e:o.length>8192?ce(o):o}function de(e){try{return JSON.stringify(e)}catch{return}}function ce(e){let t=e.charCodeAt(8191),r=t>=55296&&t<=56319?8191:8192;return`${e.slice(0,r)}\u2026`}var W=new WeakSet;function z(e){if(!e.plugins.has("AIErrorSink"))return;let t=e.plugins.get("AIErrorSink");W.has(t)||(W.add(t),t.on("error",(o,{error:r,component:i,code:n,type:s,severity:c,context:d})=>{if(typeof window.Sentry>"u"||s==="user"||s==="network")return;let g=window.CKEDITOR_VERSION,l=me(),h=ue({module:"docs",component:i,errorCode:n,errorType:s,ckeditorVersion:g,operation:d&&d.operation,httpStatus:d&&d.status,backendCode:d&&d.backendCode,traceId:d&&d.traceId}),p=se(d);window.Sentry.captureException(r,m=>(m.setTags(h),m.setLevel(c==="warning"?"warning":"error"),m.setExtras(p||{}),m.setFingerprint(n?[i,n]:["{{ default }}",i]),l&&m.setUser({id:l}),m))}))}function me(){return!window.ckeditorAIErrorsSessionId&&typeof crypto<"u"&&crypto.randomUUID&&(window.ckeditorAIErrorsSessionId=crypto.randomUUID()),window.ckeditorAIErrorsSessionId}function ue(e){let t=o=>o!=null&&(typeof o!="string"||o.trim()!=="");return Object.fromEntries(Object.entries(e).filter(([,o])=>t(o)))}function V(e){e.commands.get("aiQuickAction")&&e.commands.get("aiQuickAction").on("execute",(o,r)=>{r[0].type==="CHAT"&&(e.commands.get("toggleAi").value||e.execute("toggleAi"))},{priority:"high"})}function _(e,t=0,o={}){typeof o!="object"&&(o={});let{leading:r=!1,trailing:i=!0}=o,n=Number(t)||0,s="maxWait"in o?Math.max(Number(o.maxWait)||0,n):null,c,d=null,g,l=null,h=null,p=0,m=()=>{let u=c,f=d;c=void 0,d=null,p=Date.now(),g=e.apply(u,f)},b=u=>h===null||u-h>=n||s!==null&&u-p>=s,k=u=>{l=setTimeout($,Math.min(u,2147483647))},$=()=>{let u=Date.now();if(b(u)){U();return}let f=n-(u-h);k(s===null?f:Math.min(f,s-(u-p)))},J=()=>{l!==null&&(clearTimeout(l),l=null),c=void 0,d=null,h=null,p=0},U=()=>(l===null||(l=null,i&&d!==null?m():(c=void 0,d=null)),g),S=function(...u){let f=Date.now(),F=b(f);return c=this,d=u,h=f,F&&l===null?(p=f,k(n),r&&m()):F&&s!==null?(clearTimeout(l),k(n),m()):l===null&&k(n),g};return S.cancel=J,S.flush=U,S}function B(e){e.on("ready",()=>{let t=e.plugins.get("AnnotationsUIs"),o=e.commands.get("toggleFullscreen"),r=document.querySelector(".editing-area-scroll-wrapper"),i=parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue("--ck-demo-sidebar-wide-min-width"));if(isNaN(parseFloat(i))){console.error("--ck-demo-sidebar-wide-min-width is required by DynamicAnnotationsModeIntegration");return}let n=new Map([[document.querySelector(".editing-area-scroll-wrapper .ck.editor-content"),["margin-left","margin-right","border-left-width","border-right-width","scrollWidth"]],[document.querySelector(".editing-area-scroll-wrapper .editor-content-wrapper"),["padding-left","padding-right"]]]),s=_(()=>{if(!(o&&o.value))if(r.scrollWidth>r.clientWidth)g("narrowSidebar");else{let l=0;n.forEach((h,p)=>{let m=getComputedStyle(p);for(let b of h)b==="scrollWidth"?l+=p.scrollWidth:l+=parseFloat(m.getPropertyValue(b))||0}),l+i<r.clientWidth&&g("wideSidebar")}},10),c=new ResizeObserver(s);c.observe(r),c.observe(document.querySelector(".editor-content-wrapper")),o&&o.on("execute",()=>{o.value||s()}),s();let d="wideSidebar";function g(l){d!==l&&(t.switchTo(l),d=l)}})}function P(){let e=document.querySelectorAll(".live-snippet"),t=[];return e.forEach(o=>{let r=o.querySelector(".live-snippet__container");if(!r)return;let i=document.createElement("div");i.classList.add("live-snippet__loader"),i.innerHTML=`<svg class="spinner" viewBox="25 25 50 50">
				<circle class="path" cx="50" cy="50" r="20" fill="none" stroke-width="2" stroke-miterlimit="10"></circle>
			</svg>`,o.prepend(i),t.push({container:r,spinner:i,markDemoAsLoaded(){i.classList.add("fadeout"),r.classList.add("loaded")},markDemoAsFailed(){if(r.classList.contains("loaded")||i.classList.contains("failed"))return;let n=document.createElement("p");n.classList.add("live-snippet__failed-message"),n.setAttribute("role","status");let s=document.createElement("button"),c=document.createElement("span");c.classList.add("c-button__label"),c.textContent="Reload page",s.type="button",s.className="c-button c-button--secondary c-button--base",s.append(c),s.addEventListener("click",()=>window.location.reload()),i.classList.remove("fadeout"),i.classList.add("failed"),i.replaceChildren(n,s),setTimeout(()=>{n.textContent="This demo could not be loaded."},100)}})}),t}import{uid as pe}from"ckeditor5";function R(e){let t=location.search.match(new RegExp(`${e}=([^&]+)`)),o=t?decodeURIComponent(t[1]):null;if(!o){o=pe();let r=new URL(window.location.href);r.searchParams.set(e,o),window.history.replaceState({},document.title,r.toString())}return o}var Xt=R("channelId"),w=R("userId"),M={name:Jt(),id:w,role:"writer"},D=class extends nt{static get requires(){return[Gt,Rt]}init(){let t=this.editor.plugins.get("Users"),o=this.editor.plugins.get("CommentsRepository");t.addUser(M),t.defineMe(M.id),o.adapter={addComment:()=>Promise.resolve(),updateComment:()=>Promise.resolve(),removeComment:()=>Promise.resolve(),getCommentThread:({threadId:r})=>{let i={"thread-1":{threadId:"thread-1",comments:[{commentId:"comment-1",authorId:w,content:"<p>What are some typical examples of Tier 2 cases?</p>",createdAt:new Date}]},"thread-2":{threadId:"thread-2",comments:[{commentId:"comment-1",authorId:w,content:"<p>Could we add one sentence explaining what qualifies as \u201Chigh-impact\u201D?</p>",createdAt:new Date}]},"thread-3":{threadId:"thread-3",comments:[{commentId:"comment-1",authorId:w,content:"<p>Can we add percentages for each category?</p>",createdAt:new Date}]},"thread-4":{threadId:"thread-4",comments:[{commentId:"comment-1",authorId:w,content:"<p>Can we add a short explanation here?</p>",createdAt:new Date}]}};return Promise.resolve(i[r])},addCommentThread:()=>Promise.resolve({comments:[]}),updateCommentThread:()=>Promise.resolve(),resolveCommentThread:()=>Promise.resolve({resolvedAt:new Date,resolvedBy:t.me.id}),reopenCommentThread:()=>Promise.resolve(),removeCommentThread:()=>Promise.resolve()}}},$t=`<h1>Customer Support Metrics Report</h1>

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

<p>Overall support performance remained within expected operational ranges. Most key indicators were stable, with moderate improvements observed in response efficiency. At the same time, the data suggests that further improvements in communication clarity and escalation handling could positively impact customer experience in future reporting periods.</p>`;function G(e=()=>{}){let t={ui:{viewportOffset:{top:T()}},root:{title:"Customer Support Metrics Report",initialData:$t,placeholder:"Type or paste your content here!",element:document.querySelector(".editor-content")},plugins:[ge,K,he,fe,be,ye,we,Q,ke,Ce,Ie,Se,ve,xe,Ee,Ae,Le,_e,Be,Pe,Re,Me,De,Ue,Fe,Oe,He,Ne,qe,We,ze,Ve,Ke,Qe,je,Ge,Xe,$e,j,Je,Ze,Ye,et,tt,ot,rt,it,at,st,lt,dt,ct,mt,ut,pt,gt,ht,ft,bt,yt,wt,kt,Ct,It,St,vt,Tt,xt,Et,At,Lt,_t,Bt,Pt,Mt,Dt,Ut,Ft,Ot,Ht,Nt,qt,Wt,zt,Vt,Kt,Qt,jt,B,D],toolbar:{items:["undo","redo","|","trackChanges","comment","commentsArchive","|","toggleAi","aiQuickActions","|","importWord","exportWord","exportPdf","formatPainter","caseChange","findAndReplace","fullscreen","|","heading","|","fontSize","fontFamily","fontColor","fontBackgroundColor","|","bold","italic","underline","strikethrough","subscript","superscript","code","removeFormat","|","emoji","specialCharacters","horizontalLine","link","insertFootnote","bookmark","insertImage","insertImageViaUrl","ckbox","insertTable","tableOfContents","insertTemplate","blockQuote","|","alignment","lineHeight","|","bulletedList","numberedList","multiLevelList","todoList","outdent","indent"]},balloonToolbar:["comment","|","aiQuickActions","ask-ai","|","bold","italic","|","link","insertImage","|","bulletedList","numberedList"],htmlSupport:{allow:[{name:/^.*$/,styles:!0,attributes:!0,classes:!0}]},heading:{options:[{model:"paragraph",title:"Paragraph",class:"ck-heading_paragraph"},{model:"heading1",view:"h1",title:"Heading 1",class:"ck-heading_heading1"},{model:"heading2",view:"h2",title:"Heading 2",class:"ck-heading_heading2"},{model:"heading3",view:"h3",title:"Heading 3",class:"ck-heading_heading3"},{model:"heading4",view:"h4",title:"Heading 4",class:"ck-heading_heading4"},{model:"heading5",view:"h5",title:"Heading 5",class:"ck-heading_heading5"},{model:"heading6",view:"h6",title:"Heading 6",class:"ck-heading_heading6"}]},fontFamily:{supportAllValues:!0},fontSize:{options:[10,12,14,"default",18,20,22],supportAllValues:!0},image:{styles:["alignCenter","alignLeft","alignRight"],resizeOptions:[{name:"resizeImage:original",label:"Original",value:null},{name:"resizeImage:50",label:"50%",value:"50"},{name:"resizeImage:75",label:"75%",value:"75"}],toolbar:["imageTextAlternative","toggleImageCaption","|","imageStyle:inline","imageStyle:wrapText","imageStyle:breakText","|","resizeImage","|","ckboxImageEdit"]},list:{enableSkipLevelLists:!0,properties:{styles:!0,startIndex:!0,reversed:!0}},link:{addTargetToExternalLinks:!0,defaultProtocol:"https://",decorators:{toggleDownloadable:{mode:"manual",label:"Downloadable",attributes:{download:"file"}}}},table:{contentToolbar:["tableColumn","tableRow","mergeTableCells","tableProperties","tableCellProperties","toggleTableCaption"]},ckbox:{tokenUrl:v,forceDemoLabel:!0,allowExternalImagesEditing:[/^data:/,"origin",/ckbox/]},collaboration:{channelId:Xt},cloudServices:{...C,tokenUrl:q(C.tokenUrl,M)},ai:{container:{type:"sidebar",element:document.querySelector(".demo-container")},chat:{context:{alwaysAddSelection:!0,document:{enabled:!0},urls:{enabled:!0},files:{enabled:!0},sources:[{id:"customer_support_metrics",label:"Customer Support Metrics",useDefaultFiltering:!0,getResources:async()=>{let r=[{id:"customer_support_metrics_source",type:"file",label:"Customer Support Metrics - Source Data"}];return Promise.resolve(r)},getData:async()=>{let n=await(await fetch("../../assets/pdf/Customer_Support_Metrics-Source_Data.pdf")).blob(),s=new File([n],"Customer_Support_Metrics-Source_Data.pdf",{type:"application/pdf"});return Promise.resolve(s)}}]}}},sidebar:{container:document.querySelector(".sidebar-container")},comments:{editorConfig:{extraPlugins:[Q,j,K]}},trackChanges:{showAISource:"pill"},emoji:{skinTone:"default",definitionsUrl:"cdn"},exportPdf:{stylesheets:["../../assets/pagination-fonts.css","../../assets/ckeditor5/ckeditor5.css","../../assets/ckeditor5-premium-features/ckeditor5-premium-features.css",I("full-featured-editor")],fileName:"export-pdf-demo.pdf",appID:"cke5-docs",converterOptions:{document:{size:"Tabloid",orientation:"portrait",margins:{top:"20mm",bottom:"20mm",right:"24mm",left:"24mm"}}}},exportWord:{stylesheets:["../../assets/pagination-fonts.css","../../assets/ckeditor5/ckeditor5.css","../../assets/ckeditor5-premium-features/ckeditor5-premium-features.css",I("full-featured-editor")],fileName:"export-word-demo.docx",appID:"cke5-docs",converterOptions:{document:{size:"A4",orientation:"portrait",margin:{top:"20mm",bottom:"20mm",right:"12mm",left:"12mm"}}}},template:{definitions:[{title:"Introduction",description:"Simple introduction to an article",icon:`<svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,data:"<h2>Introduction</h2><p>In today's fast-paced world, keeping up with the latest trends and insights is essential for both personal growth and professional development. This article aims to shed light on a topic that resonates with many, providing valuable information and actionable advice. Whether you're seeking to enhance your knowledge, improve your skills, or simply stay informed, our comprehensive analysis offers a deep dive into the subject matter, designed to empower and inspire our readers.</p>"}]}};e(t);let o=P()[0];return Te.create(t).then(r=>(window.editor=r,document.querySelector(".menubar-container").appendChild(r.ui.view.menuBarView.element),document.querySelector(".toolbar-container").appendChild(r.ui.view.toolbar.element),z(r),o.markDemoAsLoaded(),V(r),r)).catch(r=>{throw o&&o.markDemoAsFailed(),r})}function Jt(){let e=["Alex","Jordan","Taylor","Casey","Morgan","Riley","Avery","Quinn","Sage","River"],t=["Smith","Johnson","Williams","Brown","Jones","Garcia","Miller","Davis","Rodriguez","Martinez"],o=e[Math.floor(Math.random()*e.length)],r=t[Math.floor(Math.random()*t.length)];return`${o} ${r}`}var X=[{id:"summarize-document",type:"chat",label:"Summarize the document",prompt:"Summarize the following document in 5-7 sentences. Focus on the main ideas and essential details. Exclude examples, repetition, and minor points. Do not introduce new information."},{id:"continue-writing",type:"chat",label:"Continue writing",prompt:"Continue writing this document. Match the existing tone, vocabulary level, and formatting. Do not repeat or summarize earlier sections. Ensure logical flow and progression of ideas. Add approximately 3 paragraphs.",useReasoning:!0,useWebSearch:!0},{id:"rewrite-document",type:"chat",label:"Rewrite the document",prompt:`Rewrite the document below for the following audience:

Audience: [e.g. Product / Engineering /Leadership]
Primary concern: [e.g., escalations, integrations, customer sentiment]
Context: [e.g. Internal performance review]

Guidelines:

- Emphasize sections most relevant to this audience
- De-emphasize or condense less relevant details
- Adjust terminology to match how this team thinks and speaks
- Keep metrics accurate and unchanged

Tone: [e.g. Clear, practical, collaborative]`,useReasoning:!0,draftMode:!0},{id:"fix-grammar-and-spelling",type:"review",label:"Fix grammar and spelling",check:"correctness"},{id:"review-document",type:"review",label:"Review document"},{id:"translate-document",type:"translate",label:"Translate document"}];G(e=>{e.plugins=e.plugins.filter(t=>t.pluginName!=="AIReviewMode"&&t.pluginName!=="AITranslate"),e.ai.chat.shortcuts=X.filter(t=>t.type==="chat"),e.plugins.push(Zt,Yt)}).then(e=>{window.editor=e});
