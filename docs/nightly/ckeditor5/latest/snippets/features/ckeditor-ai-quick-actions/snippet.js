import{Alignment as he,Autoformat as j,AutoImage as fe,AutoLink as be,Autosave as ye,BalloonToolbar as we,BlockQuote as ke,Bold as G,Bookmark as Ce,CKBox as Ie,CKBoxImageEdit as Te,CloudServices as Se,Code as xe,DecoupledEditor as ve,Emoji as Ee,Essentials as Ae,FindAndReplace as Le,FontBackgroundColor as _e,FontColor as Be,FontFamily as Pe,FontSize as Re,Fullscreen as Me,GeneralHtmlSupport as Ue,Heading as De,HorizontalLine as Fe,ImageBlock as Oe,ImageCaption as He,ImageEditing as Ne,ImageInline as qe,ImageInsert as We,ImageInsertViaUrl as Ve,ImageResize as Ke,ImageStyle as ze,ImageTextAlternative as Qe,ImageToolbar as je,ImageUpload as Ge,ImageUtils as Xe,Indent as $e,IndentBlock as Je,Italic as X,Link as Ze,LinkImage as Ye,List as et,ListProperties as tt,Mention as ot,Paragraph as rt,PasteFromOffice as it,PictureEditing as nt,Plugin as at,RemoveFormat as st,SpecialCharacters as lt,SpecialCharactersArrows as dt,SpecialCharactersCurrency as ct,SpecialCharactersEssentials as mt,SpecialCharactersLatin as ut,SpecialCharactersMathematical as pt,SpecialCharactersText as gt,Strikethrough as ht,Subscript as ft,Superscript as bt,Table as yt,TableCaption as wt,TableCellProperties as kt,TableColumnResize as Ct,TableProperties as It,TableToolbar as Tt,TextTransformation as St,TodoList as xt,Underline as vt}from"ckeditor5";var Y="https://33333.cke-cs.com/token/dev/ijrDsqFix838Gh3wGO3F77FSW94BwcLXprJ4APSp3XQ26xsUHTi0jcb1hoBt",ee="https://33333.cke-cs.com/easyimage/upload/",te="33333.cke-cs.com/ws",C={tokenUrl:Y,uploadUrl:ee,webSocketUrl:te};var S="https://api.ckbox.io/token/demo";import{Plugin as ao}from"@ckeditor/ckeditor5-core";import{Essentials as lo}from"@ckeditor/ckeditor5-essentials";import{Autoformat as mo}from"@ckeditor/ckeditor5-autoformat";import{BlockQuote as po}from"@ckeditor/ckeditor5-block-quote";import{Bold as ho,Italic as fo}from"@ckeditor/ckeditor5-basic-styles";import{Heading as yo}from"@ckeditor/ckeditor5-heading";import{Image as ko,ImageCaption as Co,ImageStyle as Io,ImageToolbar as To}from"@ckeditor/ckeditor5-image";import{Indent as xo}from"@ckeditor/ckeditor5-indent";import{Link as Eo}from"@ckeditor/ckeditor5-link";import{List as Lo}from"@ckeditor/ckeditor5-list";import{MediaEmbed as Bo}from"@ckeditor/ckeditor5-media-embed";import{Paragraph as Ro}from"@ckeditor/ckeditor5-paragraph";import{Table as Uo,TableToolbar as Do}from"@ckeditor/ckeditor5-table";function x({id:e,target:t,text:o,editor:r,tippyOptions:i}){if(!t){console.warn("[attachTourBalloon] The target DOM node for the feature tour balloon does not exist.",{text:o});return}if(!t.offsetParent){console.warn("[attachTourBalloon] The target DOM node is invisible and the balloon could not be attached.",{target:t,text:o});return}let n=window.umberto.Tooltip.create({id:e,text:o,trigger:t,mode:"click",variant:"dark",icon:"bulb",disableOnMobile:!1,showCloseButton:!0,showAfterMount:!0,hideOnOutsideClick:!1,destroyOnHide:!0,...i?.placement&&{position:i.placement}});for(let a of r.editing.view.document.roots)a.once("change:isFocused",(c,l,p)=>{p&&n.destroy()});return n}function v(e,t){let o=e.items,r;return typeof t=="function"?r=o.find(t):r=o.get(t),r?r.element:void 0}function E(){let e=document.documentElement;return parseInt(window.getComputedStyle(e).getPropertyValue("--ck-snippet-viewport-top-offset"))}function I(e){return document.querySelector(`link[href*="${e}/snippet.css"][data-cke]`)?.href||""}function A(e,t){customElements.get(e)||customElements.define(e,t)}function L(){return document.readyState==="complete"?Promise.resolve():new Promise(e=>window.addEventListener("load",()=>e(),{once:!0}))}function y(e,t){return Object.assign(document.createElement(e),t)}function N(e){return new Promise(t=>{e.addEventListener("load",()=>t(),{once:!0}),e.addEventListener("error",()=>t(),{once:!0})})}function _(e){try{return e&&!e.disabled?Array.from(e.cssRules):[]}catch{return[]}}var B=class extends HTMLElement{connectedCallback(){if(this.shadowRoot)return;this.attachShadow({mode:"open"}).append(...this.childNodes);let t=this.getAttribute("layers")?.match(/\S+/g);this.stylesLoaded=L().then(()=>oe(this.shadowRoot,t))}};A("snippet-shadow-root",B);async function oe(e,t){let o=re(t),r=y("style",{textContent:":host { display: block; }"}),i=Array.from(document.styleSheets).filter(ie).map(ne);e.prepend(r,...i),await Promise.all(i.map(async n=>{await N(n),q(n.sheet,o)}))}function re(e){return t=>!e||e.some(o=>`${t}.`.startsWith(`${o}.`))}function ie(e){return e.ownerNode instanceof HTMLElement&&_(e).length>0}function ne(e){let t=e.href?y("link",{rel:"stylesheet",href:e.href}):y("style",{textContent:e.ownerNode.textContent});return t.media=e.media.mediaText,t}function q(e,t){let o=_(e);for(let r=o.length-1;r>=0;r--){let i=o[r];i instanceof CSSImportRule&&i.layerName===null?q(i.styleSheet,t):ae(i,t)||e.deleteRule(r)}}function ae(e,t){return e instanceof CSSLayerStatementRule||e instanceof CSSNamespaceRule||e instanceof CSSLayerBlockRule&&t(e.name)||e instanceof CSSImportRule&&t(e.layerName)}import{BalloonEditor as zo,Essentials as Qo,Autoformat as jo,BlockToolbar as Go,Bold as Xo,Italic as $o,BlockQuote as Jo,CKBox as Zo,Heading as Yo,Image as er,ImageCaption as tr,ImageStyle as or,ImageToolbar as rr,ImageUpload as ir,PictureEditing as nr,Indent as ar,IndentBlock as sr,Link as lr,List as dr,MediaEmbed as cr,Paragraph as mr,PasteFromOffice as ur,Table as pr,TableToolbar as gr,TextTransformation as hr,CloudServices as fr}from"ckeditor5";import{BalloonEditor as kr,Essentials as Cr,Autoformat as Ir,Bold as Tr,Italic as Sr,BlockQuote as xr,CKBox as vr,Heading as Er,Image as Ar,ImageCaption as Lr,ImageStyle as _r,ImageToolbar as Br,ImageUpload as Pr,PictureEditing as Rr,Indent as Mr,IndentBlock as Ur,Link as Dr,List as Fr,MediaEmbed as Or,Paragraph as Hr,PasteFromOffice as Nr,Table as qr,TableToolbar as Wr,TextTransformation as Vr,CloudServices as Kr}from"ckeditor5";import{ClassicEditor as Gr,Essentials as Xr,Autoformat as $r,Bold as Jr,Italic as Zr,BlockQuote as Yr,CKBox as ei,Heading as ti,Image as oi,ImageCaption as ri,ImageStyle as ii,ImageToolbar as ni,ImageUpload as ai,PictureEditing as si,Indent as li,IndentBlock as di,Link as ci,List as mi,MediaEmbed as ui,Paragraph as pi,PasteFromOffice as gi,Table as hi,TableToolbar as fi,TextTransformation as bi,CloudServices as yi,AutoImage as wi,ImageInsert as ki,Bookmark as Ci}from"ckeditor5";import{DecoupledEditor as xi,Essentials as vi,Alignment as Ei,FontSize as Ai,FontFamily as Li,FontColor as _i,FontBackgroundColor as Bi,Autoformat as Pi,Bold as Ri,Italic as Mi,Strikethrough as Ui,Underline as Di,BlockQuote as Fi,CKBox as Oi,Heading as Hi,Image as Ni,ImageCaption as qi,ImageResize as Wi,ImageStyle as Vi,ImageToolbar as Ki,ImageUpload as zi,PictureEditing as Qi,Indent as ji,IndentBlock as Gi,Link as Xi,List as $i,ListProperties as Ji,MediaEmbed as Zi,Paragraph as Yi,PasteFromOffice as en,Table as tn,TableToolbar as on,TextTransformation as rn,CloudServices as nn}from"ckeditor5";import{InlineEditor as dn,Essentials as cn,Autoformat as mn,Bold as un,Italic as pn,BlockQuote as gn,CKBox as hn,Heading as fn,Image as bn,ImageCaption as yn,ImageStyle as wn,ImageToolbar as kn,ImageUpload as Cn,PictureEditing as In,Indent as Tn,IndentBlock as Sn,Link as xn,List as vn,MediaEmbed as En,Paragraph as An,PasteFromOffice as Ln,Table as _n,TableToolbar as Bn,TextTransformation as Pn,CloudServices as Rn}from"ckeditor5";import{MultiRootEditor as Fn,Essentials as On,Autoformat as Hn,Bold as Nn,Italic as qn,BlockQuote as Wn,CKBox as Vn,Heading as Kn,Image as zn,ImageCaption as Qn,ImageStyle as jn,ImageToolbar as Gn,ImageUpload as Xn,PictureEditing as $n,Indent as Jn,IndentBlock as Zn,Link as Yn,List as ea,MediaEmbed as ta,Paragraph as oa,PasteFromOffice as ra,Table as ia,TableToolbar as na,TextTransformation as aa,CloudServices as sa}from"ckeditor5";import{AIChat as Et,AIEditorIntegration as At,AIQuickActions as Lt,AIReviewMode as _t,AITranslate as Bt,CaseChange as Pt,Comments as Rt,CommentsRepository as Mt,ExportPdf as Ut,ExportWord as Dt,Footnotes as Ft,FormatPainter as Ot,ImportWord as Ht,LineHeight as Nt,MultiLevelList as qt,PasteFromOfficeEnhanced as Wt,SlashCommand as Vt,TableOfContents as Kt,Template as zt,TrackChanges as Qt,TrackChangesData as jt,TrackChangesPreview as Gt,Users as Xt}from"ckeditor5-premium-features";import{uid as se}from"ckeditor5";function W(){let e=["Bo","Jo","Moe","Mex","Tex","Hex","Brick","Em","Plate","Zee","DJ","CJ","AJ"],t=["King","Egli","Zwart","Principe","Siddiqui","Ehlers","Coltrane","Grimes","Cavallaro","Croce","Haddox","Weatherspoon","Gilpatrick","Funderburk","Mustard","Enterline","Redden","Hayford","Hevey","Dey","Demaio","Chenard","Whalley","Light","Kleist","Huntsman","Drovin","Duenes","Weintraub","Mcbeath","Harden","Streicher","Nadel","Philbrick","Ramm","Byrge","Broce","Olivera","Hamm","Tweedie","Hershman","Hertzler","Fielding","Dao","Constante","Berens","Finks","Corvin","Lemmons","Cuenca"],o=se(),r=e[Math.floor(Math.random()*e.length)],i=t[Math.floor(Math.random()*t.length)];return{name:r+" "+i,id:o}}function V(e,t=W()){return`${e}?`+Object.keys(t).filter(r=>t[r]).map(r=>`user.${r}=${t[r]}`).join("&")}function le(e){return e&&Object.fromEntries(Object.entries(e).map(([t,o])=>[t,de(o)]))}function de(e){let o=typeof e=="object"&&e!==null&&!(e instanceof Error)&&typeof e.toJSON!="function"?ce(e):e;return typeof o!="string"?e:o.length>8192?me(o):o}function ce(e){try{return JSON.stringify(e)}catch{return}}function me(e){let t=e.charCodeAt(8191),r=t>=55296&&t<=56319?8191:8192;return`${e.slice(0,r)}\u2026`}var K=new WeakSet;function z(e){if(!e.plugins.has("AIErrorSink"))return;let t=e.plugins.get("AIErrorSink");K.has(t)||(K.add(t),t.on("error",(o,{error:r,component:i,code:n,type:a,severity:c,context:l})=>{if(typeof window.Sentry>"u"||a==="user"||a==="network")return;let p=window.CKEDITOR_VERSION,d=ue(),h=pe({module:"docs",component:i,errorCode:n,errorType:a,ckeditorVersion:p,operation:l&&l.operation,httpStatus:l&&l.status,backendCode:l&&l.backendCode,traceId:l&&l.traceId}),g=le(l);window.Sentry.captureException(r,m=>(m.setTags(h),m.setLevel(c==="warning"?"warning":"error"),m.setExtras(g||{}),m.setFingerprint(n?[i,n]:["{{ default }}",i]),d&&m.setUser({id:d}),m))}))}function ue(){return!window.ckeditorAIErrorsSessionId&&typeof crypto<"u"&&crypto.randomUUID&&(window.ckeditorAIErrorsSessionId=crypto.randomUUID()),window.ckeditorAIErrorsSessionId}function pe(e){let t=o=>o!=null&&(typeof o!="string"||o.trim()!=="");return Object.fromEntries(Object.entries(e).filter(([,o])=>t(o)))}function Q(e){e.commands.get("aiQuickAction")&&e.commands.get("aiQuickAction").on("execute",(o,r)=>{r[0].type==="CHAT"&&(e.commands.get("toggleAi").value||e.execute("toggleAi"))},{priority:"high"})}function P(e,t=0,o={}){typeof o!="object"&&(o={});let{leading:r=!1,trailing:i=!0}=o,n=Number(t)||0,a="maxWait"in o?Math.max(Number(o.maxWait)||0,n):null,c,l=null,p,d=null,h=null,g=0,m=()=>{let u=c,f=l;c=void 0,l=null,g=Date.now(),p=e.apply(u,f)},b=u=>h===null||u-h>=n||a!==null&&u-g>=a,k=u=>{d=setTimeout(J,Math.min(u,2147483647))},J=()=>{let u=Date.now();if(b(u)){O();return}let f=n-(u-h);k(a===null?f:Math.min(f,a-(u-g)))},Z=()=>{d!==null&&(clearTimeout(d),d=null),c=void 0,l=null,h=null,g=0},O=()=>(d===null||(d=null,i&&l!==null?m():(c=void 0,l=null)),p),T=function(...u){let f=Date.now(),H=b(f);return c=this,l=u,h=f,H&&d===null?(g=f,k(n),r&&m()):H&&a!==null?(clearTimeout(d),k(n),m()):d===null&&k(n),p};return T.cancel=Z,T.flush=O,T}function R(e){e.on("ready",()=>{let t=e.plugins.get("AnnotationsUIs"),o=e.commands.get("toggleFullscreen"),r=document.querySelector(".editing-area-scroll-wrapper"),i=parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue("--ck-demo-sidebar-wide-min-width"));if(isNaN(parseFloat(i))){console.error("--ck-demo-sidebar-wide-min-width is required by DynamicAnnotationsModeIntegration");return}let n=new Map([[document.querySelector(".editing-area-scroll-wrapper .ck.editor-content"),["margin-left","margin-right","border-left-width","border-right-width","scrollWidth"]],[document.querySelector(".editing-area-scroll-wrapper .editor-content-wrapper"),["padding-left","padding-right"]]]),a=P(()=>{if(!(o&&o.value))if(r.scrollWidth>r.clientWidth)p("narrowSidebar");else{let d=0;n.forEach((h,g)=>{let m=getComputedStyle(g);for(let b of h)b==="scrollWidth"?d+=g.scrollWidth:d+=parseFloat(m.getPropertyValue(b))||0}),d+i<r.clientWidth&&p("wideSidebar")}},10),c=new ResizeObserver(a);c.observe(r),c.observe(document.querySelector(".editor-content-wrapper")),o&&o.on("execute",()=>{o.value||a()}),a();let l="wideSidebar";function p(d){l!==d&&(t.switchTo(d),l=d)}})}function M(){let e=document.querySelectorAll(".live-snippet"),t=[];return e.forEach(o=>{let r=o.querySelector(".live-snippet__container");if(!r)return;let i=document.createElement("div");i.classList.add("live-snippet__loader"),i.innerHTML=`<svg class="spinner" viewBox="25 25 50 50">
				<circle class="path" cx="50" cy="50" r="20" fill="none" stroke-width="2" stroke-miterlimit="10"></circle>
			</svg>`,o.prepend(i),t.push({container:r,spinner:i,markDemoAsLoaded(){i.classList.add("fadeout"),r.classList.add("loaded")},markDemoAsFailed(){if(r.classList.contains("loaded")||i.classList.contains("failed"))return;let n=document.createElement("p");n.classList.add("live-snippet__failed-message"),n.setAttribute("role","status");let a=document.createElement("button"),c=document.createElement("span");c.classList.add("c-button__label"),c.textContent="Reload page",a.type="button",a.className="c-button c-button--secondary c-button--base",a.append(c),a.addEventListener("click",()=>window.location.reload()),i.classList.remove("fadeout"),i.classList.add("failed"),i.replaceChildren(n,a),setTimeout(()=>{n.textContent="This demo could not be loaded."},100)}})}),t}import{uid as ge}from"ckeditor5";function U(e){let t=location.search.match(new RegExp(`${e}=([^&]+)`)),o=t?decodeURIComponent(t[1]):null;if(!o){o=ge();let r=new URL(window.location.href);r.searchParams.set(e,o),window.history.replaceState({},document.title,r.toString())}return o}var $t=U("channelId"),w=U("userId"),D={name:Zt(),id:w,role:"writer"},F=class extends at{static get requires(){return[Xt,Mt]}init(){let t=this.editor.plugins.get("Users"),o=this.editor.plugins.get("CommentsRepository");t.addUser(D),t.defineMe(D.id),o.adapter={addComment:()=>Promise.resolve(),updateComment:()=>Promise.resolve(),removeComment:()=>Promise.resolve(),getCommentThread:({threadId:r})=>{let i={"thread-1":{threadId:"thread-1",comments:[{commentId:"comment-1",authorId:w,content:"<p>What are some typical examples of Tier 2 cases?</p>",createdAt:new Date}]},"thread-2":{threadId:"thread-2",comments:[{commentId:"comment-1",authorId:w,content:"<p>Could we add one sentence explaining what qualifies as \u201Chigh-impact\u201D?</p>",createdAt:new Date}]},"thread-3":{threadId:"thread-3",comments:[{commentId:"comment-1",authorId:w,content:"<p>Can we add percentages for each category?</p>",createdAt:new Date}]},"thread-4":{threadId:"thread-4",comments:[{commentId:"comment-1",authorId:w,content:"<p>Can we add a short explanation here?</p>",createdAt:new Date}]}};return Promise.resolve(i[r])},addCommentThread:()=>Promise.resolve({comments:[]}),updateCommentThread:()=>Promise.resolve(),resolveCommentThread:()=>Promise.resolve({resolvedAt:new Date,resolvedBy:t.me.id}),reopenCommentThread:()=>Promise.resolve(),removeCommentThread:()=>Promise.resolve()}}},Jt=`<h1>Customer Support Metrics Report</h1>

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

<p>Overall support performance remained within expected operational ranges. Most key indicators were stable, with moderate improvements observed in response efficiency. At the same time, the data suggests that further improvements in communication clarity and escalation handling could positively impact customer experience in future reporting periods.</p>`;function $(e=()=>{}){let t={ui:{viewportOffset:{top:E()}},root:{title:"Customer Support Metrics Report",initialData:Jt,placeholder:"Type or paste your content here!",element:document.querySelector(".editor-content")},plugins:[he,j,fe,be,ye,we,ke,G,Ce,Ie,Te,Se,xe,Ee,Ae,Le,_e,Be,Pe,Re,Me,Ue,De,Fe,Oe,He,Ne,qe,We,Ve,Ke,ze,Qe,je,Ge,Xe,$e,Je,X,Ze,Ye,et,tt,ot,rt,it,nt,st,lt,dt,ct,mt,ut,pt,gt,ht,ft,bt,yt,wt,kt,Ct,It,Tt,St,xt,vt,Et,At,Lt,_t,Bt,Pt,Rt,Ut,Dt,Ft,Ot,Ht,Nt,qt,Wt,Vt,Kt,zt,Qt,jt,Gt,R,F],toolbar:{items:["undo","redo","|","trackChanges","comment","commentsArchive","|","toggleAi","aiQuickActions","|","importWord","exportWord","exportPdf","formatPainter","caseChange","findAndReplace","fullscreen","|","heading","|","fontSize","fontFamily","fontColor","fontBackgroundColor","|","bold","italic","underline","strikethrough","subscript","superscript","code","removeFormat","|","emoji","specialCharacters","horizontalLine","link","insertFootnote","bookmark","insertImage","insertImageViaUrl","ckbox","insertTable","tableOfContents","insertTemplate","blockQuote","|","alignment","lineHeight","|","bulletedList","numberedList","multiLevelList","todoList","outdent","indent"]},balloonToolbar:["comment","|","aiQuickActions","ask-ai","|","bold","italic","|","link","insertImage","|","bulletedList","numberedList"],htmlSupport:{allow:[{name:/^.*$/,styles:!0,attributes:!0,classes:!0}]},heading:{options:[{model:"paragraph",title:"Paragraph",class:"ck-heading_paragraph"},{model:"heading1",view:"h1",title:"Heading 1",class:"ck-heading_heading1"},{model:"heading2",view:"h2",title:"Heading 2",class:"ck-heading_heading2"},{model:"heading3",view:"h3",title:"Heading 3",class:"ck-heading_heading3"},{model:"heading4",view:"h4",title:"Heading 4",class:"ck-heading_heading4"},{model:"heading5",view:"h5",title:"Heading 5",class:"ck-heading_heading5"},{model:"heading6",view:"h6",title:"Heading 6",class:"ck-heading_heading6"}]},fontFamily:{supportAllValues:!0},fontSize:{options:[10,12,14,"default",18,20,22],supportAllValues:!0},image:{styles:["alignCenter","alignLeft","alignRight"],resizeOptions:[{name:"resizeImage:original",label:"Original",value:null},{name:"resizeImage:50",label:"50%",value:"50"},{name:"resizeImage:75",label:"75%",value:"75"}],toolbar:["imageTextAlternative","toggleImageCaption","|","imageStyle:inline","imageStyle:wrapText","imageStyle:breakText","|","resizeImage","|","ckboxImageEdit"]},list:{enableSkipLevelLists:!0,properties:{styles:!0,startIndex:!0,reversed:!0}},link:{addTargetToExternalLinks:!0,defaultProtocol:"https://",decorators:{toggleDownloadable:{mode:"manual",label:"Downloadable",attributes:{download:"file"}}}},table:{contentToolbar:["tableColumn","tableRow","mergeTableCells","tableProperties","tableCellProperties","toggleTableCaption"]},ckbox:{tokenUrl:S,forceDemoLabel:!0,allowExternalImagesEditing:[/^data:/,"origin",/ckbox/]},collaboration:{channelId:$t},cloudServices:{...C,tokenUrl:V(C.tokenUrl,D)},ai:{container:{type:"sidebar",element:document.querySelector(".demo-container")},chat:{context:{alwaysAddSelection:!0,document:{enabled:!0},urls:{enabled:!0},files:{enabled:!0},sources:[{id:"customer_support_metrics",label:"Customer Support Metrics",useDefaultFiltering:!0,getResources:async()=>{let r=[{id:"customer_support_metrics_source",type:"file",label:"Customer Support Metrics - Source Data"}];return Promise.resolve(r)},getData:async()=>{let n=await(await fetch("../../assets/pdf/Customer_Support_Metrics-Source_Data.pdf")).blob(),a=new File([n],"Customer_Support_Metrics-Source_Data.pdf",{type:"application/pdf"});return Promise.resolve(a)}}]}}},sidebar:{container:document.querySelector(".sidebar-container")},comments:{editorConfig:{extraPlugins:[G,X,j]}},trackChanges:{showAISource:"pill"},emoji:{skinTone:"default",definitionsUrl:"cdn"},exportPdf:{stylesheets:["../../assets/pagination-fonts.css","../../assets/ckeditor5/ckeditor5.css","../../assets/ckeditor5-premium-features/ckeditor5-premium-features.css",I("full-featured-editor")],fileName:"export-pdf-demo.pdf",appID:"cke5-docs",converterOptions:{document:{size:"Tabloid",orientation:"portrait",margins:{top:"20mm",bottom:"20mm",right:"24mm",left:"24mm"}}}},exportWord:{stylesheets:["../../assets/pagination-fonts.css","../../assets/ckeditor5/ckeditor5.css","../../assets/ckeditor5-premium-features/ckeditor5-premium-features.css",I("full-featured-editor")],fileName:"export-word-demo.docx",appID:"cke5-docs",converterOptions:{document:{size:"A4",orientation:"portrait",margin:{top:"20mm",bottom:"20mm",right:"12mm",left:"12mm"}}}},template:{definitions:[{title:"Introduction",description:"Simple introduction to an article",icon:`<svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,data:"<h2>Introduction</h2><p>In today's fast-paced world, keeping up with the latest trends and insights is essential for both personal growth and professional development. This article aims to shed light on a topic that resonates with many, providing valuable information and actionable advice. Whether you're seeking to enhance your knowledge, improve your skills, or simply stay informed, our comprehensive analysis offers a deep dive into the subject matter, designed to empower and inspire our readers.</p>"}]}};e(t);let o=M()[0];return ve.create(t).then(r=>(window.editor=r,document.querySelector(".menubar-container").appendChild(r.ui.view.menuBarView.element),document.querySelector(".toolbar-container").appendChild(r.ui.view.toolbar.element),z(r),o.markDemoAsLoaded(),Q(r),r)).catch(r=>{throw o&&o.markDemoAsFailed(),r})}function Zt(){let e=["Alex","Jordan","Taylor","Casey","Morgan","Riley","Avery","Quinn","Sage","River"],t=["Smith","Johnson","Williams","Brown","Jones","Garcia","Miller","Davis","Rodriguez","Martinez"],o=e[Math.floor(Math.random()*e.length)],r=t[Math.floor(Math.random()*t.length)];return`${o} ${r}`}$(e=>{let t=e.toolbar.items.indexOf("aiQuickActions"),o=e.balloonToolbar.indexOf("aiQuickActions"),r=["improve-writing","translate"];e.toolbar.items.splice(t+1,0,...r),e.balloonToolbar.splice(o+1,0,...r);let i=["AIQuickActions","AIEditorIntegration"];e.plugins=e.plugins.filter(n=>n.pluginName&&n.pluginName.startsWith("AI")?i.includes(n.pluginName):!0),e.toolbar.items=e.toolbar.items.filter(n=>n!=="toggleAi"),e.balloonToolbar=e.balloonToolbar.filter(n=>n!=="ask-ai"),e.ai.container.type="custom"}).then(e=>{window.editor=e,x({target:v(e.ui.view.toolbar,t=>t&&t.buttonView&&t.buttonView.label==="AI Quick Actions"),text:"Click to access the AI Quick Actions menu",editor:e,tippyOptions:{placement:"bottom-start"}})});
