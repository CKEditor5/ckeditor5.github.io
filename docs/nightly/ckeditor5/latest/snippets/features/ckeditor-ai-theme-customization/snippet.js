import{Alignment as ge,Autoformat as z,AutoImage as he,AutoLink as fe,Autosave as be,BalloonToolbar as ye,BlockQuote as we,Bold as Q,Bookmark as ke,CKBox as Ce,CKBoxImageEdit as Se,CloudServices as Ie,Code as ve,DecoupledEditor as Te,Emoji as xe,Essentials as Ee,FindAndReplace as Le,FontBackgroundColor as Ae,FontColor as _e,FontFamily as Be,FontSize as Pe,Fullscreen as Re,GeneralHtmlSupport as Me,Heading as De,HorizontalLine as Ue,ImageBlock as Fe,ImageCaption as Oe,ImageEditing as He,ImageInline as Ne,ImageInsert as qe,ImageInsertViaUrl as We,ImageResize as Ke,ImageStyle as Ve,ImageTextAlternative as ze,ImageToolbar as Qe,ImageUpload as je,ImageUtils as Ge,Indent as Xe,IndentBlock as $e,Italic as j,Link as Je,LinkImage as Ze,List as Ye,ListProperties as et,Mention as tt,Paragraph as ot,PasteFromOffice as rt,PictureEditing as nt,Plugin as it,RemoveFormat as at,SpecialCharacters as st,SpecialCharactersArrows as lt,SpecialCharactersCurrency as dt,SpecialCharactersEssentials as ct,SpecialCharactersLatin as mt,SpecialCharactersMathematical as ut,SpecialCharactersText as pt,Strikethrough as gt,Subscript as ht,Superscript as ft,Table as bt,TableCaption as yt,TableCellProperties as wt,TableColumnResize as kt,TableProperties as Ct,TableToolbar as St,TextTransformation as It,TodoList as vt,Underline as Tt}from"ckeditor5";var Z="https://33333.cke-cs.com/token/dev/ijrDsqFix838Gh3wGO3F77FSW94BwcLXprJ4APSp3XQ26xsUHTi0jcb1hoBt",Y="https://33333.cke-cs.com/easyimage/upload/",ee="33333.cke-cs.com/ws",C={tokenUrl:Z,uploadUrl:Y,webSocketUrl:ee};var v="https://api.ckbox.io/token/demo";import{Plugin as lo}from"@ckeditor/ckeditor5-core";import{Essentials as mo}from"@ckeditor/ckeditor5-essentials";import{Autoformat as po}from"@ckeditor/ckeditor5-autoformat";import{BlockQuote as ho}from"@ckeditor/ckeditor5-block-quote";import{Bold as bo,Italic as yo}from"@ckeditor/ckeditor5-basic-styles";import{Heading as ko}from"@ckeditor/ckeditor5-heading";import{Image as So,ImageCaption as Io,ImageStyle as vo,ImageToolbar as To}from"@ckeditor/ckeditor5-image";import{Indent as Eo}from"@ckeditor/ckeditor5-indent";import{Link as Ao}from"@ckeditor/ckeditor5-link";import{List as Bo}from"@ckeditor/ckeditor5-list";import{MediaEmbed as Ro}from"@ckeditor/ckeditor5-media-embed";import{Paragraph as Do}from"@ckeditor/ckeditor5-paragraph";import{Table as Fo,TableToolbar as Oo}from"@ckeditor/ckeditor5-table";function T(){let e=document.documentElement;return parseInt(window.getComputedStyle(e).getPropertyValue("--ck-snippet-viewport-top-offset"))}function S(e){return document.querySelector(`link[href*="${e}/snippet.css"][data-cke]`)?.href||""}function x(e,t){customElements.get(e)||customElements.define(e,t)}function E(){return document.readyState==="complete"?Promise.resolve():new Promise(e=>window.addEventListener("load",()=>e(),{once:!0}))}function y(e,t){return Object.assign(document.createElement(e),t)}function O(e){return new Promise(t=>{e.addEventListener("load",()=>t(),{once:!0}),e.addEventListener("error",()=>t(),{once:!0})})}function L(e){try{return e&&!e.disabled?Array.from(e.cssRules):[]}catch{return[]}}var A=class extends HTMLElement{connectedCallback(){if(this.shadowRoot)return;this.attachShadow({mode:"open"}).append(...this.childNodes);let t=this.getAttribute("layers")?.match(/\S+/g);this.stylesLoaded=E().then(()=>te(this.shadowRoot,t))}};x("snippet-shadow-root",A);async function te(e,t){let o=oe(t),r=y("style",{textContent:":host { display: block; }"}),n=Array.from(document.styleSheets).filter(re).map(ne);e.prepend(r,...n),await Promise.all(n.map(async i=>{await O(i),H(i.sheet,o)}))}function oe(e){return t=>!e||e.some(o=>`${t}.`.startsWith(`${o}.`))}function re(e){return e.ownerNode instanceof HTMLElement&&L(e).length>0}function ne(e){let t=e.href?y("link",{rel:"stylesheet",href:e.href}):y("style",{textContent:e.ownerNode.textContent});return t.media=e.media.mediaText,t}function H(e,t){let o=L(e);for(let r=o.length-1;r>=0;r--){let n=o[r];n instanceof CSSImportRule&&n.layerName===null?H(n.styleSheet,t):ie(n,t)||e.deleteRule(r)}}function ie(e,t){return e instanceof CSSLayerStatementRule||e instanceof CSSNamespaceRule||e instanceof CSSLayerBlockRule&&t(e.name)||e instanceof CSSImportRule&&t(e.layerName)}import{BalloonEditor as jo,Essentials as Go,Autoformat as Xo,BlockToolbar as $o,Bold as Jo,Italic as Zo,BlockQuote as Yo,CKBox as er,Heading as tr,Image as or,ImageCaption as rr,ImageStyle as nr,ImageToolbar as ir,ImageUpload as ar,PictureEditing as sr,Indent as lr,IndentBlock as dr,Link as cr,List as mr,MediaEmbed as ur,Paragraph as pr,PasteFromOffice as gr,Table as hr,TableToolbar as fr,TextTransformation as br,CloudServices as yr}from"ckeditor5";import{BalloonEditor as Sr,Essentials as Ir,Autoformat as vr,Bold as Tr,Italic as xr,BlockQuote as Er,CKBox as Lr,Heading as Ar,Image as _r,ImageCaption as Br,ImageStyle as Pr,ImageToolbar as Rr,ImageUpload as Mr,PictureEditing as Dr,Indent as Ur,IndentBlock as Fr,Link as Or,List as Hr,MediaEmbed as Nr,Paragraph as qr,PasteFromOffice as Wr,Table as Kr,TableToolbar as Vr,TextTransformation as zr,CloudServices as Qr}from"ckeditor5";import{ClassicEditor as $r,Essentials as Jr,Autoformat as Zr,Bold as Yr,Italic as en,BlockQuote as tn,CKBox as on,Heading as rn,Image as nn,ImageCaption as an,ImageStyle as sn,ImageToolbar as ln,ImageUpload as dn,PictureEditing as cn,Indent as mn,IndentBlock as un,Link as pn,List as gn,MediaEmbed as hn,Paragraph as fn,PasteFromOffice as bn,Table as yn,TableToolbar as wn,TextTransformation as kn,CloudServices as Cn,AutoImage as Sn,ImageInsert as In,Bookmark as vn}from"ckeditor5";import{DecoupledEditor as Ln,Essentials as An,Alignment as _n,FontSize as Bn,FontFamily as Pn,FontColor as Rn,FontBackgroundColor as Mn,Autoformat as Dn,Bold as Un,Italic as Fn,Strikethrough as On,Underline as Hn,BlockQuote as Nn,CKBox as qn,Heading as Wn,Image as Kn,ImageCaption as Vn,ImageResize as zn,ImageStyle as Qn,ImageToolbar as jn,ImageUpload as Gn,PictureEditing as Xn,Indent as $n,IndentBlock as Jn,Link as Zn,List as Yn,ListProperties as ei,MediaEmbed as ti,Paragraph as oi,PasteFromOffice as ri,Table as ni,TableToolbar as ii,TextTransformation as ai,CloudServices as si}from"ckeditor5";import{InlineEditor as mi,Essentials as ui,Autoformat as pi,Bold as gi,Italic as hi,BlockQuote as fi,CKBox as bi,Heading as yi,Image as wi,ImageCaption as ki,ImageStyle as Ci,ImageToolbar as Si,ImageUpload as Ii,PictureEditing as vi,Indent as Ti,IndentBlock as xi,Link as Ei,List as Li,MediaEmbed as Ai,Paragraph as _i,PasteFromOffice as Bi,Table as Pi,TableToolbar as Ri,TextTransformation as Mi,CloudServices as Di}from"ckeditor5";import{MultiRootEditor as Hi,Essentials as Ni,Autoformat as qi,Bold as Wi,Italic as Ki,BlockQuote as Vi,CKBox as zi,Heading as Qi,Image as ji,ImageCaption as Gi,ImageStyle as Xi,ImageToolbar as $i,ImageUpload as Ji,PictureEditing as Zi,Indent as Yi,IndentBlock as ea,Link as ta,List as oa,MediaEmbed as ra,Paragraph as na,PasteFromOffice as ia,Table as aa,TableToolbar as sa,TextTransformation as la,CloudServices as da}from"ckeditor5";import{AIChat as xt,AIEditorIntegration as Et,AIQuickActions as Lt,AIReviewMode as At,AITranslate as _t,CaseChange as Bt,Comments as Pt,CommentsRepository as Rt,ExportPdf as Mt,ExportWord as Dt,Footnotes as Ut,FormatPainter as Ft,ImportWord as Ot,LineHeight as Ht,MultiLevelList as Nt,PasteFromOfficeEnhanced as qt,SlashCommand as Wt,TableOfContents as Kt,Template as Vt,TrackChanges as zt,TrackChangesData as Qt,TrackChangesPreview as jt,Users as Gt}from"ckeditor5-premium-features";import{uid as ae}from"ckeditor5";function N(){let e=["Bo","Jo","Moe","Mex","Tex","Hex","Brick","Em","Plate","Zee","DJ","CJ","AJ"],t=["King","Egli","Zwart","Principe","Siddiqui","Ehlers","Coltrane","Grimes","Cavallaro","Croce","Haddox","Weatherspoon","Gilpatrick","Funderburk","Mustard","Enterline","Redden","Hayford","Hevey","Dey","Demaio","Chenard","Whalley","Light","Kleist","Huntsman","Drovin","Duenes","Weintraub","Mcbeath","Harden","Streicher","Nadel","Philbrick","Ramm","Byrge","Broce","Olivera","Hamm","Tweedie","Hershman","Hertzler","Fielding","Dao","Constante","Berens","Finks","Corvin","Lemmons","Cuenca"],o=ae(),r=e[Math.floor(Math.random()*e.length)],n=t[Math.floor(Math.random()*t.length)];return{name:r+" "+n,id:o}}function q(e,t=N()){return`${e}?`+Object.keys(t).filter(r=>t[r]).map(r=>`user.${r}=${t[r]}`).join("&")}function se(e){return e&&Object.fromEntries(Object.entries(e).map(([t,o])=>[t,le(o)]))}function le(e){let o=typeof e=="object"&&e!==null&&!(e instanceof Error)&&typeof e.toJSON!="function"?de(e):e;return typeof o!="string"?e:o.length>8192?ce(o):o}function de(e){try{return JSON.stringify(e)}catch{return}}function ce(e){let t=e.charCodeAt(8191),r=t>=55296&&t<=56319?8191:8192;return`${e.slice(0,r)}\u2026`}var W=new WeakSet;function K(e){if(!e.plugins.has("AIErrorSink"))return;let t=e.plugins.get("AIErrorSink");W.has(t)||(W.add(t),t.on("error",(o,{error:r,component:n,code:i,type:a,severity:c,context:d})=>{if(typeof window.Sentry>"u"||a==="user"||a==="network")return;let g=window.CKEDITOR_VERSION,l=me(),h=ue({module:"docs",component:n,errorCode:i,errorType:a,ckeditorVersion:g,operation:d&&d.operation,httpStatus:d&&d.status,backendCode:d&&d.backendCode,traceId:d&&d.traceId}),p=se(d);window.Sentry.captureException(r,m=>(m.setTags(h),m.setLevel(c==="warning"?"warning":"error"),m.setExtras(p||{}),m.setFingerprint(i?[n,i]:["{{ default }}",n]),l&&m.setUser({id:l}),m))}))}function me(){return!window.ckeditorAIErrorsSessionId&&typeof crypto<"u"&&crypto.randomUUID&&(window.ckeditorAIErrorsSessionId=crypto.randomUUID()),window.ckeditorAIErrorsSessionId}function ue(e){let t=o=>o!=null&&(typeof o!="string"||o.trim()!=="");return Object.fromEntries(Object.entries(e).filter(([,o])=>t(o)))}function V(e){e.commands.get("aiQuickAction")&&e.commands.get("aiQuickAction").on("execute",(o,r)=>{r[0].type==="CHAT"&&(e.commands.get("toggleAi").value||e.execute("toggleAi"))},{priority:"high"})}function _(e,t=0,o={}){typeof o!="object"&&(o={});let{leading:r=!1,trailing:n=!0}=o,i=Number(t)||0,a="maxWait"in o?Math.max(Number(o.maxWait)||0,i):null,c,d=null,g,l=null,h=null,p=0,m=()=>{let u=c,f=d;c=void 0,d=null,p=Date.now(),g=e.apply(u,f)},b=u=>h===null||u-h>=i||a!==null&&u-p>=a,k=u=>{l=setTimeout($,Math.min(u,2147483647))},$=()=>{let u=Date.now();if(b(u)){U();return}let f=i-(u-h);k(a===null?f:Math.min(f,a-(u-p)))},J=()=>{l!==null&&(clearTimeout(l),l=null),c=void 0,d=null,h=null,p=0},U=()=>(l===null||(l=null,n&&d!==null?m():(c=void 0,d=null)),g),I=function(...u){let f=Date.now(),F=b(f);return c=this,d=u,h=f,F&&l===null?(p=f,k(i),r&&m()):F&&a!==null?(clearTimeout(l),k(i),m()):l===null&&k(i),g};return I.cancel=J,I.flush=U,I}function B(e){e.on("ready",()=>{let t=e.plugins.get("AnnotationsUIs"),o=e.commands.get("toggleFullscreen"),r=document.querySelector(".editing-area-scroll-wrapper"),n=parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue("--ck-demo-sidebar-wide-min-width"));if(isNaN(parseFloat(n))){console.error("--ck-demo-sidebar-wide-min-width is required by DynamicAnnotationsModeIntegration");return}let i=new Map([[document.querySelector(".editing-area-scroll-wrapper .ck.editor-content"),["margin-left","margin-right","border-left-width","border-right-width","scrollWidth"]],[document.querySelector(".editing-area-scroll-wrapper .editor-content-wrapper"),["padding-left","padding-right"]]]),a=_(()=>{if(!(o&&o.value))if(r.scrollWidth>r.clientWidth)g("narrowSidebar");else{let l=0;i.forEach((h,p)=>{let m=getComputedStyle(p);for(let b of h)b==="scrollWidth"?l+=p.scrollWidth:l+=parseFloat(m.getPropertyValue(b))||0}),l+n<r.clientWidth&&g("wideSidebar")}},10),c=new ResizeObserver(a);c.observe(r),c.observe(document.querySelector(".editor-content-wrapper")),o&&o.on("execute",()=>{o.value||a()}),a();let d="wideSidebar";function g(l){d!==l&&(t.switchTo(l),d=l)}})}function P(){let e=document.querySelectorAll(".live-snippet"),t=[];return e.forEach(o=>{let r=o.querySelector(".live-snippet__container");if(!r)return;let n=document.createElement("div");n.classList.add("live-snippet__loader"),n.innerHTML=`<svg class="spinner" viewBox="25 25 50 50">
				<circle class="path" cx="50" cy="50" r="20" fill="none" stroke-width="2" stroke-miterlimit="10"></circle>
			</svg>`,o.prepend(n),t.push({container:r,spinner:n,markDemoAsLoaded(){n.classList.add("fadeout"),r.classList.add("loaded")},markDemoAsFailed(){if(r.classList.contains("loaded")||n.classList.contains("failed"))return;let i=document.createElement("p");i.classList.add("live-snippet__failed-message"),i.setAttribute("role","status");let a=document.createElement("button"),c=document.createElement("span");c.classList.add("c-button__label"),c.textContent="Reload page",a.type="button",a.className="c-button c-button--secondary c-button--base",a.append(c),a.addEventListener("click",()=>window.location.reload()),n.classList.remove("fadeout"),n.classList.add("failed"),n.replaceChildren(i,a),setTimeout(()=>{i.textContent="This demo could not be loaded."},100)}})}),t}import{uid as pe}from"ckeditor5";function R(e){let t=location.search.match(new RegExp(`${e}=([^&]+)`)),o=t?decodeURIComponent(t[1]):null;if(!o){o=pe();let r=new URL(window.location.href);r.searchParams.set(e,o),window.history.replaceState({},document.title,r.toString())}return o}var Xt=R("channelId"),w=R("userId"),M={name:Jt(),id:w,role:"writer"},D=class extends it{static get requires(){return[Gt,Rt]}init(){let t=this.editor.plugins.get("Users"),o=this.editor.plugins.get("CommentsRepository");t.addUser(M),t.defineMe(M.id),o.adapter={addComment:()=>Promise.resolve(),updateComment:()=>Promise.resolve(),removeComment:()=>Promise.resolve(),getCommentThread:({threadId:r})=>{let n={"thread-1":{threadId:"thread-1",comments:[{commentId:"comment-1",authorId:w,content:"<p>What are some typical examples of Tier 2 cases?</p>",createdAt:new Date}]},"thread-2":{threadId:"thread-2",comments:[{commentId:"comment-1",authorId:w,content:"<p>Could we add one sentence explaining what qualifies as \u201Chigh-impact\u201D?</p>",createdAt:new Date}]},"thread-3":{threadId:"thread-3",comments:[{commentId:"comment-1",authorId:w,content:"<p>Can we add percentages for each category?</p>",createdAt:new Date}]},"thread-4":{threadId:"thread-4",comments:[{commentId:"comment-1",authorId:w,content:"<p>Can we add a short explanation here?</p>",createdAt:new Date}]}};return Promise.resolve(n[r])},addCommentThread:()=>Promise.resolve({comments:[]}),updateCommentThread:()=>Promise.resolve(),resolveCommentThread:()=>Promise.resolve({resolvedAt:new Date,resolvedBy:t.me.id}),reopenCommentThread:()=>Promise.resolve(),removeCommentThread:()=>Promise.resolve()}}},$t=`<h1>Customer Support Metrics Report</h1>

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

<p>Overall support performance remained within expected operational ranges. Most key indicators were stable, with moderate improvements observed in response efficiency. At the same time, the data suggests that further improvements in communication clarity and escalation handling could positively impact customer experience in future reporting periods.</p>`;function G(e=()=>{}){let t={ui:{viewportOffset:{top:T()}},root:{title:"Customer Support Metrics Report",initialData:$t,placeholder:"Type or paste your content here!",element:document.querySelector(".editor-content")},plugins:[ge,z,he,fe,be,ye,we,Q,ke,Ce,Se,Ie,ve,xe,Ee,Le,Ae,_e,Be,Pe,Re,Me,De,Ue,Fe,Oe,He,Ne,qe,We,Ke,Ve,ze,Qe,je,Ge,Xe,$e,j,Je,Ze,Ye,et,tt,ot,rt,nt,at,st,lt,dt,ct,mt,ut,pt,gt,ht,ft,bt,yt,wt,kt,Ct,St,It,vt,Tt,xt,Et,Lt,At,_t,Bt,Pt,Mt,Dt,Ut,Ft,Ot,Ht,Nt,qt,Wt,Kt,Vt,zt,Qt,jt,B,D],toolbar:{items:["undo","redo","|","trackChanges","comment","commentsArchive","|","toggleAi","aiQuickActions","|","importWord","exportWord","exportPdf","formatPainter","caseChange","findAndReplace","fullscreen","|","heading","|","fontSize","fontFamily","fontColor","fontBackgroundColor","|","bold","italic","underline","strikethrough","subscript","superscript","code","removeFormat","|","emoji","specialCharacters","horizontalLine","link","insertFootnote","bookmark","insertImage","insertImageViaUrl","ckbox","insertTable","tableOfContents","insertTemplate","blockQuote","|","alignment","lineHeight","|","bulletedList","numberedList","multiLevelList","todoList","outdent","indent"]},balloonToolbar:["comment","|","aiQuickActions","ask-ai","|","bold","italic","|","link","insertImage","|","bulletedList","numberedList"],htmlSupport:{allow:[{name:/^.*$/,styles:!0,attributes:!0,classes:!0}]},heading:{options:[{model:"paragraph",title:"Paragraph",class:"ck-heading_paragraph"},{model:"heading1",view:"h1",title:"Heading 1",class:"ck-heading_heading1"},{model:"heading2",view:"h2",title:"Heading 2",class:"ck-heading_heading2"},{model:"heading3",view:"h3",title:"Heading 3",class:"ck-heading_heading3"},{model:"heading4",view:"h4",title:"Heading 4",class:"ck-heading_heading4"},{model:"heading5",view:"h5",title:"Heading 5",class:"ck-heading_heading5"},{model:"heading6",view:"h6",title:"Heading 6",class:"ck-heading_heading6"}]},fontFamily:{supportAllValues:!0},fontSize:{options:[10,12,14,"default",18,20,22],supportAllValues:!0},image:{styles:["alignCenter","alignLeft","alignRight"],resizeOptions:[{name:"resizeImage:original",label:"Original",value:null},{name:"resizeImage:50",label:"50%",value:"50"},{name:"resizeImage:75",label:"75%",value:"75"}],toolbar:["imageTextAlternative","toggleImageCaption","|","imageStyle:inline","imageStyle:wrapText","imageStyle:breakText","|","resizeImage","|","ckboxImageEdit"]},list:{enableSkipLevelLists:!0,properties:{styles:!0,startIndex:!0,reversed:!0}},link:{addTargetToExternalLinks:!0,defaultProtocol:"https://",decorators:{toggleDownloadable:{mode:"manual",label:"Downloadable",attributes:{download:"file"}}}},table:{contentToolbar:["tableColumn","tableRow","mergeTableCells","tableProperties","tableCellProperties","toggleTableCaption"]},ckbox:{tokenUrl:v,forceDemoLabel:!0,allowExternalImagesEditing:[/^data:/,"origin",/ckbox/]},collaboration:{channelId:Xt},cloudServices:{...C,tokenUrl:q(C.tokenUrl,M)},ai:{container:{type:"sidebar",element:document.querySelector(".demo-container")},chat:{context:{alwaysAddSelection:!0,document:{enabled:!0},urls:{enabled:!0},files:{enabled:!0},sources:[{id:"customer_support_metrics",label:"Customer Support Metrics",useDefaultFiltering:!0,getResources:async()=>{let r=[{id:"customer_support_metrics_source",type:"file",label:"Customer Support Metrics - Source Data"}];return Promise.resolve(r)},getData:async()=>{let i=await(await fetch("../../assets/pdf/Customer_Support_Metrics-Source_Data.pdf")).blob(),a=new File([i],"Customer_Support_Metrics-Source_Data.pdf",{type:"application/pdf"});return Promise.resolve(a)}}]}}},sidebar:{container:document.querySelector(".sidebar-container")},comments:{editorConfig:{extraPlugins:[Q,j,z]}},trackChanges:{showAISource:"pill"},emoji:{skinTone:"default",definitionsUrl:"cdn"},exportPdf:{stylesheets:["../../assets/pagination-fonts.css","../../assets/ckeditor5/ckeditor5.css","../../assets/ckeditor5-premium-features/ckeditor5-premium-features.css",S("full-featured-editor")],fileName:"export-pdf-demo.pdf",appID:"cke5-docs",converterOptions:{document:{size:"Tabloid",orientation:"portrait",margins:{top:"20mm",bottom:"20mm",right:"24mm",left:"24mm"}}}},exportWord:{stylesheets:["../../assets/pagination-fonts.css","../../assets/ckeditor5/ckeditor5.css","../../assets/ckeditor5-premium-features/ckeditor5-premium-features.css",S("full-featured-editor")],fileName:"export-word-demo.docx",appID:"cke5-docs",converterOptions:{document:{size:"A4",orientation:"portrait",margin:{top:"20mm",bottom:"20mm",right:"12mm",left:"12mm"}}}},template:{definitions:[{title:"Introduction",description:"Simple introduction to an article",icon:`<svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,data:"<h2>Introduction</h2><p>In today's fast-paced world, keeping up with the latest trends and insights is essential for both personal growth and professional development. This article aims to shed light on a topic that resonates with many, providing valuable information and actionable advice. Whether you're seeking to enhance your knowledge, improve your skills, or simply stay informed, our comprehensive analysis offers a deep dive into the subject matter, designed to empower and inspire our readers.</p>"}]}};e(t);let o=P()[0];return Te.create(t).then(r=>(window.editor=r,document.querySelector(".menubar-container").appendChild(r.ui.view.menuBarView.element),document.querySelector(".toolbar-container").appendChild(r.ui.view.toolbar.element),K(r),o.markDemoAsLoaded(),V(r),r)).catch(r=>{throw o&&o.markDemoAsFailed(),r})}function Jt(){let e=["Alex","Jordan","Taylor","Casey","Morgan","Riley","Avery","Quinn","Sage","River"],t=["Smith","Johnson","Williams","Brown","Jones","Garcia","Miller","Davis","Rodriguez","Martinez"],o=e[Math.floor(Math.random()*e.length)],r=t[Math.floor(Math.random()*t.length)];return`${o} ${r}`}var X=`/*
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
`;var Yt={default:`/* The default theme. No overrides. */
`,brand:X};G().then(e=>{window.editor=e;let t=document.createElement("style");document.head.appendChild(t),e.on("destroy",()=>t.remove()),window.umberto.afterReady(()=>{let{codeBlock:o}=document.getElementById("snippet-ai-theme-css"),r=document.querySelectorAll('[id^="snippet-ai-theme-"] input[name="snippet-ai-theme"]');for(let i of r)i.addEventListener("change",()=>n(i.value));n("brand");function n(i){let a=eo(Yt[i]);t.textContent=a;for(let c of r)c.checked=c.value===i;o.setCode(a)}})});function eo(e){return e.replace(/^\/\*[\s\S]*?@license[\s\S]*?\*\/\s*/,"")}
