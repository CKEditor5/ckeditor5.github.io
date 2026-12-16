import{Alignment as pe,Autoformat as z,AutoImage as ge,AutoLink as he,Autosave as fe,BalloonToolbar as be,BlockQuote as ye,Bold as Q,Bookmark as we,CKBox as ke,CKBoxImageEdit as Ce,CloudServices as ve,Code as Ie,DecoupledEditor as Te,Emoji as Se,Essentials as xe,FindAndReplace as Ee,FontBackgroundColor as Ae,FontColor as Le,FontFamily as _e,FontSize as Be,Fullscreen as Pe,GeneralHtmlSupport as Re,Heading as Me,HorizontalLine as Ue,ImageBlock as De,ImageCaption as Fe,ImageEditing as Oe,ImageInline as He,ImageInsert as Ne,ImageInsertViaUrl as qe,ImageResize as We,ImageStyle as Ve,ImageTextAlternative as Ke,ImageToolbar as ze,ImageUpload as Qe,ImageUtils as je,Indent as Ge,IndentBlock as Xe,Italic as j,Link as $e,LinkImage as Je,List as Ze,ListProperties as Ye,Mention as et,Paragraph as tt,PasteFromOffice as ot,PictureEditing as rt,Plugin as it,RemoveFormat as nt,SpecialCharacters as at,SpecialCharactersArrows as st,SpecialCharactersCurrency as lt,SpecialCharactersEssentials as dt,SpecialCharactersLatin as ct,SpecialCharactersMathematical as mt,SpecialCharactersText as ut,Strikethrough as pt,Subscript as gt,Superscript as ht,Table as ft,TableCaption as bt,TableCellProperties as yt,TableColumnResize as wt,TableProperties as kt,TableToolbar as Ct,TextTransformation as vt,TodoList as It,Underline as Tt}from"ckeditor5";var J="https://33333.cke-cs.com/token/dev/ijrDsqFix838Gh3wGO3F77FSW94BwcLXprJ4APSp3XQ26xsUHTi0jcb1hoBt",Z="https://33333.cke-cs.com/easyimage/upload/",Y="33333.cke-cs.com/ws",C={tokenUrl:J,uploadUrl:Z,webSocketUrl:Y};var T="https://api.ckbox.io/token/demo";import{Plugin as io}from"@ckeditor/ckeditor5-core";import{Essentials as ao}from"@ckeditor/ckeditor5-essentials";import{Autoformat as lo}from"@ckeditor/ckeditor5-autoformat";import{BlockQuote as mo}from"@ckeditor/ckeditor5-block-quote";import{Bold as po,Italic as go}from"@ckeditor/ckeditor5-basic-styles";import{Heading as fo}from"@ckeditor/ckeditor5-heading";import{Image as yo,ImageCaption as wo,ImageStyle as ko,ImageToolbar as Co}from"@ckeditor/ckeditor5-image";import{Indent as Io}from"@ckeditor/ckeditor5-indent";import{Link as So}from"@ckeditor/ckeditor5-link";import{List as Eo}from"@ckeditor/ckeditor5-list";import{MediaEmbed as Lo}from"@ckeditor/ckeditor5-media-embed";import{Paragraph as Bo}from"@ckeditor/ckeditor5-paragraph";import{Table as Ro,TableToolbar as Mo}from"@ckeditor/ckeditor5-table";function S(){let e=document.documentElement;return parseInt(window.getComputedStyle(e).getPropertyValue("--ck-snippet-viewport-top-offset"))}function v(e){return document.querySelector(`link[href*="${e}/snippet.css"][data-cke]`)?.href||""}function x(e,t){customElements.get(e)||customElements.define(e,t)}function E(){return document.readyState==="complete"?Promise.resolve():new Promise(e=>window.addEventListener("load",()=>e(),{once:!0}))}function y(e,t){return Object.assign(document.createElement(e),t)}function O(e){return new Promise(t=>{e.addEventListener("load",()=>t(),{once:!0}),e.addEventListener("error",()=>t(),{once:!0})})}function A(e){try{return e&&!e.disabled?Array.from(e.cssRules):[]}catch{return[]}}var L=class extends HTMLElement{connectedCallback(){if(this.shadowRoot)return;this.attachShadow({mode:"open"}).append(...this.childNodes);let t=this.getAttribute("layers")?.match(/\S+/g);this.stylesLoaded=E().then(()=>ee(this.shadowRoot,t))}};x("snippet-shadow-root",L);async function ee(e,t){let r=te(t),o=y("style",{textContent:":host { display: block; }"}),i=Array.from(document.styleSheets).filter(oe).map(re);e.prepend(o,...i),await Promise.all(i.map(async n=>{await O(n),H(n.sheet,r)}))}function te(e){return t=>!e||e.some(r=>`${t}.`.startsWith(`${r}.`))}function oe(e){return e.ownerNode instanceof HTMLElement&&A(e).length>0}function re(e){let t=e.href?y("link",{rel:"stylesheet",href:e.href}):y("style",{textContent:e.ownerNode.textContent});return t.media=e.media.mediaText,t}function H(e,t){let r=A(e);for(let o=r.length-1;o>=0;o--){let i=r[o];i instanceof CSSImportRule&&i.layerName===null?H(i.styleSheet,t):ie(i,t)||e.deleteRule(o)}}function ie(e,t){return e instanceof CSSLayerStatementRule||e instanceof CSSNamespaceRule||e instanceof CSSLayerBlockRule&&t(e.name)||e instanceof CSSImportRule&&t(e.layerName)}import{BalloonEditor as Vo,Essentials as Ko,Autoformat as zo,BlockToolbar as Qo,Bold as jo,Italic as Go,BlockQuote as Xo,CKBox as $o,Heading as Jo,Image as Zo,ImageCaption as Yo,ImageStyle as er,ImageToolbar as tr,ImageUpload as or,PictureEditing as rr,Indent as ir,IndentBlock as nr,Link as ar,List as sr,MediaEmbed as lr,Paragraph as dr,PasteFromOffice as cr,Table as mr,TableToolbar as ur,TextTransformation as pr,CloudServices as gr}from"ckeditor5";import{BalloonEditor as yr,Essentials as wr,Autoformat as kr,Bold as Cr,Italic as vr,BlockQuote as Ir,CKBox as Tr,Heading as Sr,Image as xr,ImageCaption as Er,ImageStyle as Ar,ImageToolbar as Lr,ImageUpload as _r,PictureEditing as Br,Indent as Pr,IndentBlock as Rr,Link as Mr,List as Ur,MediaEmbed as Dr,Paragraph as Fr,PasteFromOffice as Or,Table as Hr,TableToolbar as Nr,TextTransformation as qr,CloudServices as Wr}from"ckeditor5";import{ClassicEditor as Qr,Essentials as jr,Autoformat as Gr,Bold as Xr,Italic as $r,BlockQuote as Jr,CKBox as Zr,Heading as Yr,Image as ei,ImageCaption as ti,ImageStyle as oi,ImageToolbar as ri,ImageUpload as ii,PictureEditing as ni,Indent as ai,IndentBlock as si,Link as li,List as di,MediaEmbed as ci,Paragraph as mi,PasteFromOffice as ui,Table as pi,TableToolbar as gi,TextTransformation as hi,CloudServices as fi,AutoImage as bi,ImageInsert as yi,Bookmark as wi}from"ckeditor5";import{DecoupledEditor as Ii,Essentials as Ti,Alignment as Si,FontSize as xi,FontFamily as Ei,FontColor as Ai,FontBackgroundColor as Li,Autoformat as _i,Bold as Bi,Italic as Pi,Strikethrough as Ri,Underline as Mi,BlockQuote as Ui,CKBox as Di,Heading as Fi,Image as Oi,ImageCaption as Hi,ImageResize as Ni,ImageStyle as qi,ImageToolbar as Wi,ImageUpload as Vi,PictureEditing as Ki,Indent as zi,IndentBlock as Qi,Link as ji,List as Gi,ListProperties as Xi,MediaEmbed as $i,Paragraph as Ji,PasteFromOffice as Zi,Table as Yi,TableToolbar as en,TextTransformation as tn,CloudServices as on}from"ckeditor5";import{InlineEditor as sn,Essentials as ln,Autoformat as dn,Bold as cn,Italic as mn,BlockQuote as un,CKBox as pn,Heading as gn,Image as hn,ImageCaption as fn,ImageStyle as bn,ImageToolbar as yn,ImageUpload as wn,PictureEditing as kn,Indent as Cn,IndentBlock as vn,Link as In,List as Tn,MediaEmbed as Sn,Paragraph as xn,PasteFromOffice as En,Table as An,TableToolbar as Ln,TextTransformation as _n,CloudServices as Bn}from"ckeditor5";import{MultiRootEditor as Un,Essentials as Dn,Autoformat as Fn,Bold as On,Italic as Hn,BlockQuote as Nn,CKBox as qn,Heading as Wn,Image as Vn,ImageCaption as Kn,ImageStyle as zn,ImageToolbar as Qn,ImageUpload as jn,PictureEditing as Gn,Indent as Xn,IndentBlock as $n,Link as Jn,List as Zn,MediaEmbed as Yn,Paragraph as ea,PasteFromOffice as ta,Table as oa,TableToolbar as ra,TextTransformation as ia,CloudServices as na}from"ckeditor5";import{AIChat as St,AIEditorIntegration as xt,AIQuickActions as Et,AIReviewMode as At,AITranslate as Lt,CaseChange as _t,Comments as Bt,CommentsRepository as Pt,ExportPdf as Rt,ExportWord as Mt,Footnotes as Ut,FormatPainter as Dt,ImportWord as Ft,LineHeight as Ot,MultiLevelList as Ht,PasteFromOfficeEnhanced as Nt,SlashCommand as qt,TableOfContents as Wt,Template as Vt,TrackChanges as Kt,TrackChangesData as zt,TrackChangesPreview as Qt,Users as jt}from"ckeditor5-premium-features";import{uid as ne}from"ckeditor5";function N(){let e=["Bo","Jo","Moe","Mex","Tex","Hex","Brick","Em","Plate","Zee","DJ","CJ","AJ"],t=["King","Egli","Zwart","Principe","Siddiqui","Ehlers","Coltrane","Grimes","Cavallaro","Croce","Haddox","Weatherspoon","Gilpatrick","Funderburk","Mustard","Enterline","Redden","Hayford","Hevey","Dey","Demaio","Chenard","Whalley","Light","Kleist","Huntsman","Drovin","Duenes","Weintraub","Mcbeath","Harden","Streicher","Nadel","Philbrick","Ramm","Byrge","Broce","Olivera","Hamm","Tweedie","Hershman","Hertzler","Fielding","Dao","Constante","Berens","Finks","Corvin","Lemmons","Cuenca"],r=ne(),o=e[Math.floor(Math.random()*e.length)],i=t[Math.floor(Math.random()*t.length)];return{name:o+" "+i,id:r}}function q(e,t=N()){return`${e}?`+Object.keys(t).filter(o=>t[o]).map(o=>`user.${o}=${t[o]}`).join("&")}function ae(e){return e&&Object.fromEntries(Object.entries(e).map(([t,r])=>[t,se(r)]))}function se(e){let r=typeof e=="object"&&e!==null&&!(e instanceof Error)&&typeof e.toJSON!="function"?le(e):e;return typeof r!="string"?e:r.length>8192?de(r):r}function le(e){try{return JSON.stringify(e)}catch{return}}function de(e){let t=e.charCodeAt(8191),o=t>=55296&&t<=56319?8191:8192;return`${e.slice(0,o)}\u2026`}var W=new WeakSet;function V(e){if(!e.plugins.has("AIErrorSink"))return;let t=e.plugins.get("AIErrorSink");W.has(t)||(W.add(t),t.on("error",(r,{error:o,component:i,code:n,type:s,severity:c,context:d})=>{if(typeof window.Sentry>"u"||s==="user"||s==="network")return;let g=window.CKEDITOR_VERSION,l=ce(),h=me({module:"docs",component:i,errorCode:n,errorType:s,ckeditorVersion:g,operation:d&&d.operation,httpStatus:d&&d.status,backendCode:d&&d.backendCode,traceId:d&&d.traceId}),p=ae(d);window.Sentry.captureException(o,m=>(m.setTags(h),m.setLevel(c==="warning"?"warning":"error"),m.setExtras(p||{}),m.setFingerprint(n?[i,n]:["{{ default }}",i]),l&&m.setUser({id:l}),m))}))}function ce(){return!window.ckeditorAIErrorsSessionId&&typeof crypto<"u"&&crypto.randomUUID&&(window.ckeditorAIErrorsSessionId=crypto.randomUUID()),window.ckeditorAIErrorsSessionId}function me(e){let t=r=>r!=null&&(typeof r!="string"||r.trim()!=="");return Object.fromEntries(Object.entries(e).filter(([,r])=>t(r)))}function K(e){e.commands.get("aiQuickAction")&&e.commands.get("aiQuickAction").on("execute",(r,o)=>{o[0].type==="CHAT"&&(e.commands.get("toggleAi").value||e.execute("toggleAi"))},{priority:"high"})}function _(e,t=0,r={}){typeof r!="object"&&(r={});let{leading:o=!1,trailing:i=!0}=r,n=Number(t)||0,s="maxWait"in r?Math.max(Number(r.maxWait)||0,n):null,c,d=null,g,l=null,h=null,p=0,m=()=>{let u=c,f=d;c=void 0,d=null,p=Date.now(),g=e.apply(u,f)},b=u=>h===null||u-h>=n||s!==null&&u-p>=s,k=u=>{l=setTimeout(X,Math.min(u,2147483647))},X=()=>{let u=Date.now();if(b(u)){D();return}let f=n-(u-h);k(s===null?f:Math.min(f,s-(u-p)))},$=()=>{l!==null&&(clearTimeout(l),l=null),c=void 0,d=null,h=null,p=0},D=()=>(l===null||(l=null,i&&d!==null?m():(c=void 0,d=null)),g),I=function(...u){let f=Date.now(),F=b(f);return c=this,d=u,h=f,F&&l===null?(p=f,k(n),o&&m()):F&&s!==null?(clearTimeout(l),k(n),m()):l===null&&k(n),g};return I.cancel=$,I.flush=D,I}function B(e){e.on("ready",()=>{let t=e.plugins.get("AnnotationsUIs"),r=e.commands.get("toggleFullscreen"),o=document.querySelector(".editing-area-scroll-wrapper"),i=parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue("--ck-demo-sidebar-wide-min-width"));if(isNaN(parseFloat(i))){console.error("--ck-demo-sidebar-wide-min-width is required by DynamicAnnotationsModeIntegration");return}let n=new Map([[document.querySelector(".editing-area-scroll-wrapper .ck.editor-content"),["margin-left","margin-right","border-left-width","border-right-width","scrollWidth"]],[document.querySelector(".editing-area-scroll-wrapper .editor-content-wrapper"),["padding-left","padding-right"]]]),s=_(()=>{if(!(r&&r.value))if(o.scrollWidth>o.clientWidth)g("narrowSidebar");else{let l=0;n.forEach((h,p)=>{let m=getComputedStyle(p);for(let b of h)b==="scrollWidth"?l+=p.scrollWidth:l+=parseFloat(m.getPropertyValue(b))||0}),l+i<o.clientWidth&&g("wideSidebar")}},10),c=new ResizeObserver(s);c.observe(o),c.observe(document.querySelector(".editor-content-wrapper")),r&&r.on("execute",()=>{r.value||s()}),s();let d="wideSidebar";function g(l){d!==l&&(t.switchTo(l),d=l)}})}function P(){let e=document.querySelectorAll(".live-snippet"),t=[];return e.forEach(r=>{let o=r.querySelector(".live-snippet__container");if(!o)return;let i=document.createElement("div");i.classList.add("live-snippet__loader"),i.innerHTML=`<svg class="spinner" viewBox="25 25 50 50">
				<circle class="path" cx="50" cy="50" r="20" fill="none" stroke-width="2" stroke-miterlimit="10"></circle>
			</svg>`,r.prepend(i),t.push({container:o,spinner:i,markDemoAsLoaded(){i.classList.add("fadeout"),o.classList.add("loaded")},markDemoAsFailed(){if(o.classList.contains("loaded")||i.classList.contains("failed"))return;let n=document.createElement("p");n.classList.add("live-snippet__failed-message"),n.setAttribute("role","status");let s=document.createElement("button"),c=document.createElement("span");c.classList.add("c-button__label"),c.textContent="Reload page",s.type="button",s.className="c-button c-button--secondary c-button--base",s.append(c),s.addEventListener("click",()=>window.location.reload()),i.classList.remove("fadeout"),i.classList.add("failed"),i.replaceChildren(n,s),setTimeout(()=>{n.textContent="This demo could not be loaded."},100)}})}),t}import{uid as ue}from"ckeditor5";function R(e){let t=location.search.match(new RegExp(`${e}=([^&]+)`)),r=t?decodeURIComponent(t[1]):null;if(!r){r=ue();let o=new URL(window.location.href);o.searchParams.set(e,r),window.history.replaceState({},document.title,o.toString())}return r}var Gt=R("channelId"),w=R("userId"),M={name:$t(),id:w,role:"writer"},U=class extends it{static get requires(){return[jt,Pt]}init(){let t=this.editor.plugins.get("Users"),r=this.editor.plugins.get("CommentsRepository");t.addUser(M),t.defineMe(M.id),r.adapter={addComment:()=>Promise.resolve(),updateComment:()=>Promise.resolve(),removeComment:()=>Promise.resolve(),getCommentThread:({threadId:o})=>{let i={"thread-1":{threadId:"thread-1",comments:[{commentId:"comment-1",authorId:w,content:"<p>What are some typical examples of Tier 2 cases?</p>",createdAt:new Date}]},"thread-2":{threadId:"thread-2",comments:[{commentId:"comment-1",authorId:w,content:"<p>Could we add one sentence explaining what qualifies as \u201Chigh-impact\u201D?</p>",createdAt:new Date}]},"thread-3":{threadId:"thread-3",comments:[{commentId:"comment-1",authorId:w,content:"<p>Can we add percentages for each category?</p>",createdAt:new Date}]},"thread-4":{threadId:"thread-4",comments:[{commentId:"comment-1",authorId:w,content:"<p>Can we add a short explanation here?</p>",createdAt:new Date}]}};return Promise.resolve(i[o])},addCommentThread:()=>Promise.resolve({comments:[]}),updateCommentThread:()=>Promise.resolve(),resolveCommentThread:()=>Promise.resolve({resolvedAt:new Date,resolvedBy:t.me.id}),reopenCommentThread:()=>Promise.resolve(),removeCommentThread:()=>Promise.resolve()}}},Xt=`<h1>Customer Support Metrics Report</h1>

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

<p>Overall support performance remained within expected operational ranges. Most key indicators were stable, with moderate improvements observed in response efficiency. At the same time, the data suggests that further improvements in communication clarity and escalation handling could positively impact customer experience in future reporting periods.</p>`;function G(e=()=>{}){let t={ui:{viewportOffset:{top:S()}},root:{title:"Customer Support Metrics Report",initialData:Xt,placeholder:"Type or paste your content here!",element:document.querySelector(".editor-content")},plugins:[pe,z,ge,he,fe,be,ye,Q,we,ke,Ce,ve,Ie,Se,xe,Ee,Ae,Le,_e,Be,Pe,Re,Me,Ue,De,Fe,Oe,He,Ne,qe,We,Ve,Ke,ze,Qe,je,Ge,Xe,j,$e,Je,Ze,Ye,et,tt,ot,rt,nt,at,st,lt,dt,ct,mt,ut,pt,gt,ht,ft,bt,yt,wt,kt,Ct,vt,It,Tt,St,xt,Et,At,Lt,_t,Bt,Rt,Mt,Ut,Dt,Ft,Ot,Ht,Nt,qt,Wt,Vt,Kt,zt,Qt,B,U],toolbar:{items:["undo","redo","|","trackChanges","comment","commentsArchive","|","toggleAi","aiQuickActions","|","importWord","exportWord","exportPdf","formatPainter","caseChange","findAndReplace","fullscreen","|","heading","|","fontSize","fontFamily","fontColor","fontBackgroundColor","|","bold","italic","underline","strikethrough","subscript","superscript","code","removeFormat","|","emoji","specialCharacters","horizontalLine","link","insertFootnote","bookmark","insertImage","insertImageViaUrl","ckbox","insertTable","tableOfContents","insertTemplate","blockQuote","|","alignment","lineHeight","|","bulletedList","numberedList","multiLevelList","todoList","outdent","indent"]},balloonToolbar:["comment","|","aiQuickActions","ask-ai","|","bold","italic","|","link","insertImage","|","bulletedList","numberedList"],htmlSupport:{allow:[{name:/^.*$/,styles:!0,attributes:!0,classes:!0}]},heading:{options:[{model:"paragraph",title:"Paragraph",class:"ck-heading_paragraph"},{model:"heading1",view:"h1",title:"Heading 1",class:"ck-heading_heading1"},{model:"heading2",view:"h2",title:"Heading 2",class:"ck-heading_heading2"},{model:"heading3",view:"h3",title:"Heading 3",class:"ck-heading_heading3"},{model:"heading4",view:"h4",title:"Heading 4",class:"ck-heading_heading4"},{model:"heading5",view:"h5",title:"Heading 5",class:"ck-heading_heading5"},{model:"heading6",view:"h6",title:"Heading 6",class:"ck-heading_heading6"}]},fontFamily:{supportAllValues:!0},fontSize:{options:[10,12,14,"default",18,20,22],supportAllValues:!0},image:{styles:["alignCenter","alignLeft","alignRight"],resizeOptions:[{name:"resizeImage:original",label:"Original",value:null},{name:"resizeImage:50",label:"50%",value:"50"},{name:"resizeImage:75",label:"75%",value:"75"}],toolbar:["imageTextAlternative","toggleImageCaption","|","imageStyle:inline","imageStyle:wrapText","imageStyle:breakText","|","resizeImage","|","ckboxImageEdit"]},list:{enableSkipLevelLists:!0,properties:{styles:!0,startIndex:!0,reversed:!0}},link:{addTargetToExternalLinks:!0,defaultProtocol:"https://",decorators:{toggleDownloadable:{mode:"manual",label:"Downloadable",attributes:{download:"file"}}}},table:{contentToolbar:["tableColumn","tableRow","mergeTableCells","tableProperties","tableCellProperties","toggleTableCaption"]},ckbox:{tokenUrl:T,forceDemoLabel:!0,allowExternalImagesEditing:[/^data:/,"origin",/ckbox/]},collaboration:{channelId:Gt},cloudServices:{...C,tokenUrl:q(C.tokenUrl,M)},ai:{container:{type:"sidebar",element:document.querySelector(".demo-container")},chat:{context:{alwaysAddSelection:!0,document:{enabled:!0},urls:{enabled:!0},files:{enabled:!0},sources:[{id:"customer_support_metrics",label:"Customer Support Metrics",useDefaultFiltering:!0,getResources:async()=>{let o=[{id:"customer_support_metrics_source",type:"file",label:"Customer Support Metrics - Source Data"}];return Promise.resolve(o)},getData:async()=>{let n=await(await fetch("../../assets/pdf/Customer_Support_Metrics-Source_Data.pdf")).blob(),s=new File([n],"Customer_Support_Metrics-Source_Data.pdf",{type:"application/pdf"});return Promise.resolve(s)}}]}}},sidebar:{container:document.querySelector(".sidebar-container")},comments:{editorConfig:{extraPlugins:[Q,j,z]}},trackChanges:{showAISource:"pill"},emoji:{skinTone:"default",definitionsUrl:"cdn"},exportPdf:{stylesheets:["../../assets/pagination-fonts.css","../../assets/ckeditor5/ckeditor5.css","../../assets/ckeditor5-premium-features/ckeditor5-premium-features.css",v("full-featured-editor")],fileName:"export-pdf-demo.pdf",appID:"cke5-docs",converterOptions:{document:{size:"Tabloid",orientation:"portrait",margins:{top:"20mm",bottom:"20mm",right:"24mm",left:"24mm"}}}},exportWord:{stylesheets:["../../assets/pagination-fonts.css","../../assets/ckeditor5/ckeditor5.css","../../assets/ckeditor5-premium-features/ckeditor5-premium-features.css",v("full-featured-editor")],fileName:"export-word-demo.docx",appID:"cke5-docs",converterOptions:{document:{size:"A4",orientation:"portrait",margin:{top:"20mm",bottom:"20mm",right:"12mm",left:"12mm"}}}},template:{definitions:[{title:"Introduction",description:"Simple introduction to an article",icon:`<svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,data:"<h2>Introduction</h2><p>In today's fast-paced world, keeping up with the latest trends and insights is essential for both personal growth and professional development. This article aims to shed light on a topic that resonates with many, providing valuable information and actionable advice. Whether you're seeking to enhance your knowledge, improve your skills, or simply stay informed, our comprehensive analysis offers a deep dive into the subject matter, designed to empower and inspire our readers.</p>"}]}};e(t);let r=P()[0];return Te.create(t).then(o=>(window.editor=o,document.querySelector(".menubar-container").appendChild(o.ui.view.menuBarView.element),document.querySelector(".toolbar-container").appendChild(o.ui.view.toolbar.element),V(o),r.markDemoAsLoaded(),K(o),o)).catch(o=>{throw r&&r.markDemoAsFailed(),o})}function $t(){let e=["Alex","Jordan","Taylor","Casey","Morgan","Riley","Avery","Quinn","Sage","River"],t=["Smith","Johnson","Williams","Brown","Jones","Garcia","Miller","Davis","Rodriguez","Martinez"],r=e[Math.floor(Math.random()*e.length)],o=t[Math.floor(Math.random()*t.length)];return`${r} ${o}`}G(e=>{let t=["AIChat","AIQuickActions","AITranslate"],r=["ask-ai","aiQuickActions"];e.plugins=e.plugins.filter(o=>!(o.pluginName&&t.includes(o.pluginName))),e.balloonToolbar=e.balloonToolbar.filter(o=>!r.includes(o)),e.toolbar.items=e.toolbar.items.filter(o=>!r.includes(o)),e.ai.review={extraCommands:[{id:"company-style-guide",label:"Company style guide",description:"Apply the company writing style guide to ensure consistent, professional language.",prompt:'Apply the following company style guide rules to the text. For each violation, suggest a concrete rewrite. Replace hedging phrases (e.g., "may require", "could positively impact", "should be treated as") with direct, confident statements. Convert passive voice to active voice where the actor is known or implied. Remove filler words and redundant qualifiers (e.g., "overall", "generally", "in terms of"). Replace vague language with precise wording (e.g., "minor improvement" \u2192 state the actual change). Keep all data, metrics, and factual content unchanged.'}]}}).then(e=>{window.editor=e,e.plugins.get("AITabs").view.activateTab("reviewMode")});
