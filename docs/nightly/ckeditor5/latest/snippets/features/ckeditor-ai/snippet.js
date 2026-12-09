import{Alignment as ue,Autoformat as W,AutoImage as pe,AutoLink as ge,Autosave as he,BalloonToolbar as fe,BlockQuote as be,Bold as z,Bookmark as ye,CKBox as we,CKBoxImageEdit as ke,CloudServices as Ce,Code as ve,DecoupledEditor as Ie,Emoji as Se,Essentials as Te,FindAndReplace as xe,FontBackgroundColor as Ee,FontColor as Ae,FontFamily as Le,FontSize as _e,Fullscreen as Be,GeneralHtmlSupport as Pe,Heading as Re,HorizontalLine as De,ImageBlock as Fe,ImageCaption as Me,ImageEditing as Ue,ImageInline as Oe,ImageInsert as He,ImageInsertViaUrl as qe,ImageResize as Ne,ImageStyle as Ve,ImageTextAlternative as We,ImageToolbar as ze,ImageUpload as Ke,ImageUtils as Qe,Indent as je,IndentBlock as Ge,Italic as K,Link as $e,LinkImage as Xe,List as Je,ListProperties as Ze,Mention as Ye,Paragraph as et,PasteFromOffice as tt,PictureEditing as ot,Plugin as rt,RemoveFormat as it,SpecialCharacters as nt,SpecialCharactersArrows as at,SpecialCharactersCurrency as st,SpecialCharactersEssentials as lt,SpecialCharactersLatin as dt,SpecialCharactersMathematical as ct,SpecialCharactersText as mt,Strikethrough as ut,Subscript as pt,Superscript as gt,Table as ht,TableCaption as ft,TableCellProperties as bt,TableColumnResize as yt,TableProperties as wt,TableToolbar as kt,TextTransformation as Ct,TodoList as vt,Underline as It}from"ckeditor5";var X="https://33333.cke-cs.com/token/dev/ijrDsqFix838Gh3wGO3F77FSW94BwcLXprJ4APSp3XQ26xsUHTi0jcb1hoBt",J="https://33333.cke-cs.com/easyimage/upload/",Z="33333.cke-cs.com/ws",w={tokenUrl:X,uploadUrl:J,webSocketUrl:Z};var C="https://api.ckbox.io/token/demo";import{Plugin as io}from"@ckeditor/ckeditor5-core";import{Essentials as ao}from"@ckeditor/ckeditor5-essentials";import{Autoformat as lo}from"@ckeditor/ckeditor5-autoformat";import{BlockQuote as mo}from"@ckeditor/ckeditor5-block-quote";import{Bold as po,Italic as go}from"@ckeditor/ckeditor5-basic-styles";import{Heading as fo}from"@ckeditor/ckeditor5-heading";import{Image as yo,ImageCaption as wo,ImageStyle as ko,ImageToolbar as Co}from"@ckeditor/ckeditor5-image";import{Indent as Io}from"@ckeditor/ckeditor5-indent";import{Link as To}from"@ckeditor/ckeditor5-link";import{List as Eo}from"@ckeditor/ckeditor5-list";import{MediaEmbed as Lo}from"@ckeditor/ckeditor5-media-embed";import{Paragraph as Bo}from"@ckeditor/ckeditor5-paragraph";import{Table as Ro,TableToolbar as Do}from"@ckeditor/ckeditor5-table";function v({id:e,target:t,text:o,editor:r,tippyOptions:i}){if(!t){console.warn("[attachTourBalloon] The target DOM node for the feature tour balloon does not exist.",{text:o});return}if(!t.offsetParent){console.warn("[attachTourBalloon] The target DOM node is invisible and the balloon could not be attached.",{target:t,text:o});return}let n=window.umberto.Tooltip.create({id:e,text:o,trigger:t,mode:"click",variant:"dark",icon:"bulb",disableOnMobile:!1,showCloseButton:!0,showAfterMount:!0,hideOnOutsideClick:!1,destroyOnHide:!0,...i?.placement&&{position:i.placement}});for(let s of r.editing.view.document.roots)s.once("change:isFocused",(c,l,m)=>{m&&n.destroy()});return n}function I(e,t){let o=e.items,r;return typeof t=="function"?r=o.find(t):r=o.get(t),r?r.element:void 0}function S(){let e=document.documentElement;return parseInt(window.getComputedStyle(e).getPropertyValue("--ck-snippet-viewport-top-offset"))}function k(e){return document.querySelector(`link[href*="${e}/snippet.css"][data-cke]`)?.href||""}function T(e,t){customElements.get(e)||customElements.define(e,t)}function x(){return document.readyState==="complete"?Promise.resolve():new Promise(e=>window.addEventListener("load",()=>e(),{once:!0}))}function f(e,t){return Object.assign(document.createElement(e),t)}function F(e){return new Promise(t=>{e.addEventListener("load",()=>t(),{once:!0}),e.addEventListener("error",()=>t(),{once:!0})})}function E(e){try{return e&&!e.disabled?Array.from(e.cssRules):[]}catch{return[]}}var A=class extends HTMLElement{connectedCallback(){if(this.shadowRoot)return;this.attachShadow({mode:"open"}).append(...this.childNodes);let t=this.getAttribute("layers")?.match(/\S+/g);this.stylesLoaded=x().then(()=>Y(this.shadowRoot,t))}};T("snippet-shadow-root",A);async function Y(e,t){let o=ee(t),r=f("style",{textContent:":host { display: block; }"}),i=Array.from(document.styleSheets).filter(te).map(oe);e.prepend(r,...i),await Promise.all(i.map(async n=>{await F(n),M(n.sheet,o)}))}function ee(e){return t=>!e||e.some(o=>`${t}.`.startsWith(`${o}.`))}function te(e){return e.ownerNode instanceof HTMLElement&&E(e).length>0}function oe(e){let t=e.href?f("link",{rel:"stylesheet",href:e.href}):f("style",{textContent:e.ownerNode.textContent});return t.media=e.media.mediaText,t}function M(e,t){let o=E(e);for(let r=o.length-1;r>=0;r--){let i=o[r];i instanceof CSSImportRule&&i.layerName===null?M(i.styleSheet,t):re(i,t)||e.deleteRule(r)}}function re(e,t){return e instanceof CSSLayerStatementRule||e instanceof CSSNamespaceRule||e instanceof CSSLayerBlockRule&&t(e.name)||e instanceof CSSImportRule&&t(e.layerName)}import{BalloonEditor as Wo,Essentials as zo,Autoformat as Ko,BlockToolbar as Qo,Bold as jo,Italic as Go,BlockQuote as $o,CKBox as Xo,Heading as Jo,Image as Zo,ImageCaption as Yo,ImageStyle as er,ImageToolbar as tr,ImageUpload as or,PictureEditing as rr,Indent as ir,IndentBlock as nr,Link as ar,List as sr,MediaEmbed as lr,Paragraph as dr,PasteFromOffice as cr,Table as mr,TableToolbar as ur,TextTransformation as pr,CloudServices as gr}from"ckeditor5";import{BalloonEditor as yr,Essentials as wr,Autoformat as kr,Bold as Cr,Italic as vr,BlockQuote as Ir,CKBox as Sr,Heading as Tr,Image as xr,ImageCaption as Er,ImageStyle as Ar,ImageToolbar as Lr,ImageUpload as _r,PictureEditing as Br,Indent as Pr,IndentBlock as Rr,Link as Dr,List as Fr,MediaEmbed as Mr,Paragraph as Ur,PasteFromOffice as Or,Table as Hr,TableToolbar as qr,TextTransformation as Nr,CloudServices as Vr}from"ckeditor5";import{ClassicEditor as Qr,Essentials as jr,Autoformat as Gr,Bold as $r,Italic as Xr,BlockQuote as Jr,CKBox as Zr,Heading as Yr,Image as ei,ImageCaption as ti,ImageStyle as oi,ImageToolbar as ri,ImageUpload as ii,PictureEditing as ni,Indent as ai,IndentBlock as si,Link as li,List as di,MediaEmbed as ci,Paragraph as mi,PasteFromOffice as ui,Table as pi,TableToolbar as gi,TextTransformation as hi,CloudServices as fi,AutoImage as bi,ImageInsert as yi,Bookmark as wi}from"ckeditor5";import{DecoupledEditor as Ii,Essentials as Si,Alignment as Ti,FontSize as xi,FontFamily as Ei,FontColor as Ai,FontBackgroundColor as Li,Autoformat as _i,Bold as Bi,Italic as Pi,Strikethrough as Ri,Underline as Di,BlockQuote as Fi,CKBox as Mi,Heading as Ui,Image as Oi,ImageCaption as Hi,ImageResize as qi,ImageStyle as Ni,ImageToolbar as Vi,ImageUpload as Wi,PictureEditing as zi,Indent as Ki,IndentBlock as Qi,Link as ji,List as Gi,ListProperties as $i,MediaEmbed as Xi,Paragraph as Ji,PasteFromOffice as Zi,Table as Yi,TableToolbar as en,TextTransformation as tn,CloudServices as on}from"ckeditor5";import{InlineEditor as sn,Essentials as ln,Autoformat as dn,Bold as cn,Italic as mn,BlockQuote as un,CKBox as pn,Heading as gn,Image as hn,ImageCaption as fn,ImageStyle as bn,ImageToolbar as yn,ImageUpload as wn,PictureEditing as kn,Indent as Cn,IndentBlock as vn,Link as In,List as Sn,MediaEmbed as Tn,Paragraph as xn,PasteFromOffice as En,Table as An,TableToolbar as Ln,TextTransformation as _n,CloudServices as Bn}from"ckeditor5";import{MultiRootEditor as Fn,Essentials as Mn,Autoformat as Un,Bold as On,Italic as Hn,BlockQuote as qn,CKBox as Nn,Heading as Vn,Image as Wn,ImageCaption as zn,ImageStyle as Kn,ImageToolbar as Qn,ImageUpload as jn,PictureEditing as Gn,Indent as $n,IndentBlock as Xn,Link as Jn,List as Zn,MediaEmbed as Yn,Paragraph as ea,PasteFromOffice as ta,Table as oa,TableToolbar as ra,TextTransformation as ia,CloudServices as na}from"ckeditor5";import{AIChat as St,AIEditorIntegration as Tt,AIQuickActions as xt,AIReviewMode as Et,AITranslate as At,CaseChange as Lt,Comments as _t,CommentsRepository as Bt,ExportPdf as Pt,ExportWord as Rt,Footnotes as Dt,FormatPainter as Ft,ImportWord as Mt,LineHeight as Ut,MultiLevelList as Ot,PasteFromOfficeEnhanced as Ht,SlashCommand as qt,TableOfContents as Nt,Template as Vt,TrackChanges as Wt,TrackChangesData as zt,TrackChangesPreview as Kt,Users as Qt}from"ckeditor5-premium-features";import{uid as ie}from"ckeditor5";function U(){let e=["Bo","Jo","Moe","Mex","Tex","Hex","Brick","Em","Plate","Zee","DJ","CJ","AJ"],t=["King","Egli","Zwart","Principe","Siddiqui","Ehlers","Coltrane","Grimes","Cavallaro","Croce","Haddox","Weatherspoon","Gilpatrick","Funderburk","Mustard","Enterline","Redden","Hayford","Hevey","Dey","Demaio","Chenard","Whalley","Light","Kleist","Huntsman","Drovin","Duenes","Weintraub","Mcbeath","Harden","Streicher","Nadel","Philbrick","Ramm","Byrge","Broce","Olivera","Hamm","Tweedie","Hershman","Hertzler","Fielding","Dao","Constante","Berens","Finks","Corvin","Lemmons","Cuenca"],o=ie(),r=e[Math.floor(Math.random()*e.length)],i=t[Math.floor(Math.random()*t.length)];return{name:r+" "+i,id:o}}function O(e,t=U()){return`${e}?`+Object.keys(t).filter(r=>t[r]).map(r=>`user.${r}=${t[r]}`).join("&")}function ne(e){return e&&Object.fromEntries(Object.entries(e).map(([t,o])=>[t,ae(o)]))}function ae(e){let o=typeof e=="object"&&e!==null&&!(e instanceof Error)&&typeof e.toJSON!="function"?se(e):e;return typeof o!="string"?e:o.length>8192?le(o):o}function se(e){try{return JSON.stringify(e)}catch{return}}function le(e){let t=e.charCodeAt(8191),r=t>=55296&&t<=56319?8191:8192;return`${e.slice(0,r)}\u2026`}var H=new WeakSet;function q(e){if(!e.plugins.has("AIErrorSink"))return;let t=e.plugins.get("AIErrorSink");H.has(t)||(H.add(t),t.on("error",(o,{error:r,component:i,code:n,type:s,severity:c,context:l})=>{if(typeof window.Sentry>"u"||s==="user"||s==="network")return;let m=window.CKEDITOR_VERSION,d=de(),h=ce({module:"docs",component:i,errorCode:n,errorType:s,ckeditorVersion:m,operation:l&&l.operation,httpStatus:l&&l.status,backendCode:l&&l.backendCode,traceId:l&&l.traceId}),p=ne(l);window.Sentry.captureException(r,u=>(u.setTags(h),u.setLevel(c==="warning"?"warning":"error"),u.setExtras(p||{}),u.setFingerprint(n?[i,n]:["{{ default }}",i]),d&&u.setUser({id:d}),u.addEventProcessor(g=>(m&&g.environment==="production"&&(g.release=`ckeditor5@${m}`),g.tags&&delete g.tags.CKEDITOR_VERSION,g)),u))}))}function de(){return!window.ckeditorAIErrorsSessionId&&typeof crypto<"u"&&crypto.randomUUID&&(window.ckeditorAIErrorsSessionId=crypto.randomUUID()),window.ckeditorAIErrorsSessionId}function ce(e){let t=o=>o!=null&&(typeof o!="string"||o.trim()!=="");return Object.fromEntries(Object.entries(e).filter(([,o])=>t(o)))}function N(e){e.commands.get("aiQuickAction")&&e.commands.get("aiQuickAction").on("execute",(o,r)=>{r[0].type==="CHAT"&&(e.commands.get("toggleAi").value||e.execute("toggleAi"))},{priority:"high"})}function V(e,t,{signal:o,edges:r}={}){let i,n=null,s=r!=null&&r.includes("leading"),c=r==null||r.includes("trailing"),l=()=>{n!==null&&(e.apply(i,n),i=void 0,n=null)},m=()=>{c&&l(),u()},d=null,h=()=>{d!=null&&clearTimeout(d),d=setTimeout(()=>{d=null,m()},t)},p=()=>{d!==null&&(clearTimeout(d),d=null)},u=()=>{p(),i=void 0,n=null},g=()=>{l()},y=function(...G){if(o?.aborted)return;i=this,n=G;let $=d==null;h(),s&&$&&l()};return y.schedule=h,y.cancel=u,y.flush=g,o?.addEventListener("abort",u,{once:!0}),y}function L(e,t=0,o={}){typeof o!="object"&&(o={});let{leading:r=!1,trailing:i=!0,maxWait:n}=o,s=Array(2);r&&(s[0]="leading"),i&&(s[1]="trailing");let c,l=null,m=V(function(...p){c=e.apply(this,p),l=null},t,{edges:s}),d=function(...p){return n!=null&&(l===null&&(l=Date.now()),Date.now()-l>=n)?((r||i)&&(c=e.apply(this,p)),l=Date.now(),m.cancel(),m.schedule(),c):(m.apply(this,p),c)},h=()=>(m.flush(),c);return d.cancel=m.cancel,d.flush=h,d}function _(e){e.on("ready",()=>{let t=e.plugins.get("AnnotationsUIs"),o=e.commands.get("toggleFullscreen"),r=document.querySelector(".editing-area-scroll-wrapper"),i=parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue("--ck-demo-sidebar-wide-min-width"));if(isNaN(parseFloat(i))){console.error("--ck-demo-sidebar-wide-min-width is required by DynamicAnnotationsModeIntegration");return}let n=new Map([[document.querySelector(".editing-area-scroll-wrapper .ck.editor-content"),["margin-left","margin-right","border-left-width","border-right-width","scrollWidth"]],[document.querySelector(".editing-area-scroll-wrapper .editor-content-wrapper"),["padding-left","padding-right"]]]),s=L(()=>{if(!(o&&o.value))if(r.scrollWidth>r.clientWidth)m("narrowSidebar");else{let d=0;n.forEach((h,p)=>{let u=getComputedStyle(p);for(let g of h)g==="scrollWidth"?d+=p.scrollWidth:d+=parseFloat(u.getPropertyValue(g))||0}),d+i<r.clientWidth&&m("wideSidebar")}},10),c=new ResizeObserver(s);c.observe(r),c.observe(document.querySelector(".editor-content-wrapper")),o&&o.on("execute",()=>{o.value||s()}),s();let l="wideSidebar";function m(d){l!==d&&(t.switchTo(d),l=d)}})}function B(){let e=document.querySelectorAll(".live-snippet"),t=[];return e.forEach(o=>{let r=o.querySelector(".live-snippet__container");if(!r)return;let i=document.createElement("div");i.classList.add("live-snippet__loader"),i.innerHTML=`<svg class="spinner" viewBox="25 25 50 50">
				<circle class="path" cx="50" cy="50" r="20" fill="none" stroke-width="2" stroke-miterlimit="10"></circle>
			</svg>`,o.prepend(i),t.push({container:r,spinner:i,markDemoAsLoaded(){i.classList.add("fadeout"),r.classList.add("loaded")},markDemoAsFailed(){if(r.classList.contains("loaded")||i.classList.contains("failed"))return;let n=document.createElement("p");n.classList.add("live-snippet__failed-message"),n.setAttribute("role","status");let s=document.createElement("button"),c=document.createElement("span");c.classList.add("c-button__label"),c.textContent="Reload page",s.type="button",s.className="c-button c-button--secondary c-button--base",s.append(c),s.addEventListener("click",()=>window.location.reload()),i.classList.remove("fadeout"),i.classList.add("failed"),i.replaceChildren(n,s),setTimeout(()=>{n.textContent="This demo could not be loaded."},100)}})}),t}import{uid as me}from"ckeditor5";function P(e){let t=location.search.match(new RegExp(`${e}=([^&]+)`)),o=t?decodeURIComponent(t[1]):null;if(!o){o=me();let r=new URL(window.location.href);r.searchParams.set(e,o),window.history.replaceState({},document.title,r.toString())}return o}var jt=P("channelId"),b=P("userId"),R={name:$t(),id:b,role:"writer"},D=class extends rt{static get requires(){return[Qt,Bt]}init(){let t=this.editor.plugins.get("Users"),o=this.editor.plugins.get("CommentsRepository");t.addUser(R),t.defineMe(R.id),o.adapter={addComment:()=>Promise.resolve(),updateComment:()=>Promise.resolve(),removeComment:()=>Promise.resolve(),getCommentThread:({threadId:r})=>{let i={"thread-1":{threadId:"thread-1",comments:[{commentId:"comment-1",authorId:b,content:"<p>What are some typical examples of Tier 2 cases?</p>",createdAt:new Date}]},"thread-2":{threadId:"thread-2",comments:[{commentId:"comment-1",authorId:b,content:"<p>Could we add one sentence explaining what qualifies as \u201Chigh-impact\u201D?</p>",createdAt:new Date}]},"thread-3":{threadId:"thread-3",comments:[{commentId:"comment-1",authorId:b,content:"<p>Can we add percentages for each category?</p>",createdAt:new Date}]},"thread-4":{threadId:"thread-4",comments:[{commentId:"comment-1",authorId:b,content:"<p>Can we add a short explanation here?</p>",createdAt:new Date}]}};return Promise.resolve(i[r])},addCommentThread:()=>Promise.resolve({comments:[]}),updateCommentThread:()=>Promise.resolve(),resolveCommentThread:()=>Promise.resolve({resolvedAt:new Date,resolvedBy:t.me.id}),reopenCommentThread:()=>Promise.resolve(),removeCommentThread:()=>Promise.resolve()}}},Gt=`<h1>Customer Support Metrics Report</h1>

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

<p>Overall support performance remained within expected operational ranges. Most key indicators were stable, with moderate improvements observed in response efficiency. At the same time, the data suggests that further improvements in communication clarity and escalation handling could positively impact customer experience in future reporting periods.</p>`;function Q(e=()=>{}){let t={ui:{viewportOffset:{top:S()}},root:{title:"Customer Support Metrics Report",initialData:Gt,placeholder:"Type or paste your content here!",element:document.querySelector(".editor-content")},plugins:[ue,W,pe,ge,he,fe,be,z,ye,we,ke,Ce,ve,Se,Te,xe,Ee,Ae,Le,_e,Be,Pe,Re,De,Fe,Me,Ue,Oe,He,qe,Ne,Ve,We,ze,Ke,Qe,je,Ge,K,$e,Xe,Je,Ze,Ye,et,tt,ot,it,nt,at,st,lt,dt,ct,mt,ut,pt,gt,ht,ft,bt,yt,wt,kt,Ct,vt,It,St,Tt,xt,Et,At,Lt,_t,Pt,Rt,Dt,Ft,Mt,Ut,Ot,Ht,qt,Nt,Vt,Wt,zt,Kt,_,D],toolbar:{items:["undo","redo","|","trackChanges","comment","commentsArchive","|","toggleAi","aiQuickActions","|","importWord","exportWord","exportPdf","formatPainter","caseChange","findAndReplace","fullscreen","|","heading","|","fontSize","fontFamily","fontColor","fontBackgroundColor","|","bold","italic","underline","strikethrough","subscript","superscript","code","removeFormat","|","emoji","specialCharacters","horizontalLine","link","insertFootnote","bookmark","insertImage","insertImageViaUrl","ckbox","insertTable","tableOfContents","insertTemplate","blockQuote","|","alignment","lineHeight","|","bulletedList","numberedList","multiLevelList","todoList","outdent","indent"]},balloonToolbar:["comment","|","aiQuickActions","ask-ai","|","bold","italic","|","link","insertImage","|","bulletedList","numberedList"],htmlSupport:{allow:[{name:/^.*$/,styles:!0,attributes:!0,classes:!0}]},heading:{options:[{model:"paragraph",title:"Paragraph",class:"ck-heading_paragraph"},{model:"heading1",view:"h1",title:"Heading 1",class:"ck-heading_heading1"},{model:"heading2",view:"h2",title:"Heading 2",class:"ck-heading_heading2"},{model:"heading3",view:"h3",title:"Heading 3",class:"ck-heading_heading3"},{model:"heading4",view:"h4",title:"Heading 4",class:"ck-heading_heading4"},{model:"heading5",view:"h5",title:"Heading 5",class:"ck-heading_heading5"},{model:"heading6",view:"h6",title:"Heading 6",class:"ck-heading_heading6"}]},fontFamily:{supportAllValues:!0},fontSize:{options:[10,12,14,"default",18,20,22],supportAllValues:!0},image:{styles:["alignCenter","alignLeft","alignRight"],resizeOptions:[{name:"resizeImage:original",label:"Original",value:null},{name:"resizeImage:50",label:"50%",value:"50"},{name:"resizeImage:75",label:"75%",value:"75"}],toolbar:["imageTextAlternative","toggleImageCaption","|","imageStyle:inline","imageStyle:wrapText","imageStyle:breakText","|","resizeImage","|","ckboxImageEdit"]},list:{enableSkipLevelLists:!0,properties:{styles:!0,startIndex:!0,reversed:!0}},link:{addTargetToExternalLinks:!0,defaultProtocol:"https://",decorators:{toggleDownloadable:{mode:"manual",label:"Downloadable",attributes:{download:"file"}}}},table:{contentToolbar:["tableColumn","tableRow","mergeTableCells","tableProperties","tableCellProperties","toggleTableCaption"]},ckbox:{tokenUrl:C,forceDemoLabel:!0,allowExternalImagesEditing:[/^data:/,"origin",/ckbox/]},collaboration:{channelId:jt},cloudServices:{...w,tokenUrl:O(w.tokenUrl,R)},ai:{container:{type:"sidebar",element:document.querySelector(".demo-container")},chat:{context:{alwaysAddSelection:!0,document:{enabled:!0},urls:{enabled:!0},files:{enabled:!0},sources:[{id:"customer_support_metrics",label:"Customer Support Metrics",useDefaultFiltering:!0,getResources:async()=>{let r=[{id:"customer_support_metrics_source",type:"file",label:"Customer Support Metrics - Source Data"}];return Promise.resolve(r)},getData:async()=>{let n=await(await fetch("../../assets/pdf/Customer_Support_Metrics-Source_Data.pdf")).blob(),s=new File([n],"Customer_Support_Metrics-Source_Data.pdf",{type:"application/pdf"});return Promise.resolve(s)}}]}}},sidebar:{container:document.querySelector(".sidebar-container")},comments:{editorConfig:{extraPlugins:[z,K,W]}},trackChanges:{showAISource:"pill"},emoji:{skinTone:"default",definitionsUrl:"cdn"},exportPdf:{stylesheets:["../../assets/pagination-fonts.css","../../assets/ckeditor5/ckeditor5.css","../../assets/ckeditor5-premium-features/ckeditor5-premium-features.css",k("full-featured-editor")],fileName:"export-pdf-demo.pdf",appID:"cke5-docs",converterOptions:{document:{size:"Tabloid",orientation:"portrait",margins:{top:"20mm",bottom:"20mm",right:"24mm",left:"24mm"}}}},exportWord:{stylesheets:["../../assets/pagination-fonts.css","../../assets/ckeditor5/ckeditor5.css","../../assets/ckeditor5-premium-features/ckeditor5-premium-features.css",k("full-featured-editor")],fileName:"export-word-demo.docx",appID:"cke5-docs",converterOptions:{document:{size:"A4",orientation:"portrait",margin:{top:"20mm",bottom:"20mm",right:"12mm",left:"12mm"}}}},template:{definitions:[{title:"Introduction",description:"Simple introduction to an article",icon:`<svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,data:"<h2>Introduction</h2><p>In today's fast-paced world, keeping up with the latest trends and insights is essential for both personal growth and professional development. This article aims to shed light on a topic that resonates with many, providing valuable information and actionable advice. Whether you're seeking to enhance your knowledge, improve your skills, or simply stay informed, our comprehensive analysis offers a deep dive into the subject matter, designed to empower and inspire our readers.</p>"}]}};e(t);let o=B()[0];return Ie.create(t).then(r=>(window.editor=r,document.querySelector(".menubar-container").appendChild(r.ui.view.menuBarView.element),document.querySelector(".toolbar-container").appendChild(r.ui.view.toolbar.element),q(r),o.markDemoAsLoaded(),N(r),r)).catch(r=>{throw o&&o.markDemoAsFailed(),r})}function $t(){let e=["Alex","Jordan","Taylor","Casey","Morgan","Riley","Avery","Quinn","Sage","River"],t=["Smith","Johnson","Williams","Brown","Jones","Garcia","Miller","Davis","Rodriguez","Martinez"],o=e[Math.floor(Math.random()*e.length)],r=t[Math.floor(Math.random()*t.length)];return`${o} ${r}`}import{AIChatShortcuts as Xt}from"ckeditor5-premium-features";var j=[{id:"summarize-document",type:"chat",label:"Summarize the document",prompt:"Summarize the following document in 5-7 sentences. Focus on the main ideas and essential details. Exclude examples, repetition, and minor points. Do not introduce new information."},{id:"continue-writing",type:"chat",label:"Continue writing",prompt:"Continue writing this document. Match the existing tone, vocabulary level, and formatting. Do not repeat or summarize earlier sections. Ensure logical flow and progression of ideas. Add approximately 3 paragraphs.",useReasoning:!0,useWebSearch:!0},{id:"rewrite-document",type:"chat",label:"Rewrite the document",prompt:`Rewrite the document below for the following audience:

Audience: [e.g. Product / Engineering /Leadership]
Primary concern: [e.g., escalations, integrations, customer sentiment]
Context: [e.g. Internal performance review]

Guidelines:

- Emphasize sections most relevant to this audience
- De-emphasize or condense less relevant details
- Adjust terminology to match how this team thinks and speaks
- Keep metrics accurate and unchanged

Tone: [e.g. Clear, practical, collaborative]`,useReasoning:!0,draftMode:!0},{id:"fix-grammar-and-spelling",type:"review",label:"Fix grammar and spelling",check:"correctness"},{id:"review-document",type:"review",label:"Review document"},{id:"translate-document",type:"translate",label:"Translate document"}];Q(e=>{e.ai.chat.shortcuts=j,e.ai.review={extraCommands:[{id:"company-style-guide",label:"Company style guide",description:"Apply the company writing style guide to ensure consistent, professional language.",prompt:'Apply the following company style guide rules to the text. For each violation, suggest a concrete rewrite. Replace hedging phrases (e.g., "may require", "could positively impact", "should be treated as") with direct, confident statements. Convert passive voice to active voice where the actor is known or implied. Remove filler words and redundant qualifiers (e.g., "overall", "generally", "in terms of"). Replace vague language with precise wording (e.g., "minor improvement" \u2192 state the actual change). Keep all data, metrics, and factual content unchanged.'}]},e.plugins.push(Xt)}).then(e=>{window.editor=e,v({target:I(e.ui.view.toolbar,t=>t&&t.buttonView&&t.buttonView.label==="AI Quick Actions"),text:"Click to see AI-powered Quick Actions.",editor:e,tippyOptions:{placement:"bottom-start"}})});
