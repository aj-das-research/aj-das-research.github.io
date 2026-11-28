// Site-wide styles that are easier to state as plain CSS than as props.
const css = `
.site-nav{position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(250,250,248,.82);
  border-bottom:1px solid #E2E7E8;-webkit-backdrop-filter:saturate(1.6) blur(8px);backdrop-filter:saturate(1.6) blur(8px);}
.site-nav .inner{width:90%;max-width:840px;margin:0 auto;display:flex;justify-content:space-between;
  align-items:center;gap:1rem;padding:.6rem 0;min-height:54px;}
.site-nav .brand{font-family:'Source Serif 4','Iowan Old Style',Georgia,serif;color:#131A1D;font-weight:600;
  font-size:1.35rem;letter-spacing:-.01em;line-height:1.1;white-space:nowrap;text-decoration:none;}
.site-nav .brand:hover{opacity:.72;}
.site-nav .links{display:flex;flex-wrap:wrap;align-items:center;gap:.1rem .3rem;}
.site-nav .nl{position:relative;display:inline-flex;align-items:center;padding:.4rem .65rem;font-size:.92rem;
  font-weight:500;color:#485256;border-radius:5px;white-space:nowrap;text-decoration:none;
  transition:color .15s ease,background-color .15s ease;}
.site-nav .nl:hover{color:#131A1D;background:#EEF2F3;}
.site-nav .nl.active{color:#1D5C6E;}
.site-nav .nl.active::after{content:'';position:absolute;left:.65rem;right:.65rem;bottom:.12rem;height:1.5px;
  background:#3B8595;border-radius:2px;}
.site-nav .nl.startup{color:#00509F;}
.site-nav .nl.startup:hover{color:#006AD6;background:#EAF2FC;}
.site-nav .nl.startup.active::after{background:#006AD6;}
.site-nav .lang{display:inline-grid;grid-template-columns:1fr 1fr;background:#E9EEEF;border-radius:999px;
  padding:3px;margin-left:.5rem;font-size:.75rem;font-weight:600;}
.site-nav .lang button{border:0;background:none;cursor:pointer;font:inherit;color:#485256;padding:.2rem .6rem;
  border-radius:999px;}
.site-nav .lang button[aria-pressed="true"]{background:#1D5C6E;color:#FAFAF8;}
.site-nav .burger{display:none;flex-direction:column;justify-content:center;gap:4px;width:40px;height:40px;
  border:0;background:none;cursor:pointer;align-items:center;}
.site-nav .burger span{display:block;width:19px;height:1.6px;border-radius:2px;background:#485256;}
@media (max-width:820px){
  .site-nav .links{display:none;position:absolute;top:100%;right:5%;flex-direction:column;align-items:stretch;
    background:#FAFAF8;border:1px solid #D2DADC;border-radius:5px;padding:.35rem;min-width:11rem;
    box-shadow:0 8px 24px rgba(19,26,29,.10);}
  .site-nav .links.open{display:flex;}
  .site-nav .burger{display:inline-flex;}
  .site-nav .lang{margin:.35rem .3rem .1rem;}
}
.site-footer{border-top:1px solid #E2E7E8;text-align:center;padding:1.5rem 0;margin-top:2.75rem;
  font-size:.82rem;color:#5A6468;}
.net-bg{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;}

/* About page */
.about-grid{display:grid;grid-template-columns:minmax(190px,235px) 1fr;gap:2.25rem;align-items:start;}
.profile{display:flex;flex-direction:column;gap:1.1rem;}
.profile img{width:100%;display:block;border-radius:8px;border:1px solid #E2E7E8;}
.profile h2{font-family:'Inter',sans-serif;font-size:.72rem;font-weight:600;letter-spacing:.09em;
  text-transform:uppercase;color:#5A6468;margin:0 0 .4rem;}
.contact p{margin:.12rem 0 0;font-size:.88rem;line-height:1.5;}
.contact .group{margin-top:.55rem;}
.contact .group:first-of-type{margin-top:.1rem;}
.tag{display:inline-block;font-size:.6rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;
  line-height:1.5;padding:.05em .42em;border-radius:4px;border:1px solid;white-space:nowrap;}
.tag-academic{color:#144553;background:#E1EDF0;border-color:#BFD5DB;}
.tag-startup{color:#00509F;background:#EAF2FC;border-color:#CBE0F8;}
.contact .note{margin-top:.5rem;font-size:.78rem;line-height:1.45;color:#5A6468;}
.career{border-collapse:collapse;width:100%;font-size:.86rem;}
.career td{padding:.16rem .5rem .45rem 0;vertical-align:top;line-height:1.4;}
.career td.when{color:#646E73;white-space:nowrap;}
.career i{color:#485256;}
.info p{margin:0 0 1rem;}
.info strong{font-weight:600;color:#1B2326;}
.pills{display:flex;flex-wrap:wrap;gap:.5rem;margin:.35rem 0 1rem;}
.pills a{display:inline-flex;align-items:center;gap:.45rem;padding:.42rem .85rem;min-height:36px;
  border:1px solid #D2DADC;border-radius:999px;background:#FAFAF8;color:#131A1D;font-size:.85rem;font-weight:500;
  line-height:1.2;text-decoration:none;transition:background-color .15s ease,border-color .15s ease;}
.pills a svg{color:#1D5C6E;}
.pills a:hover{background:#E1EDF0;border-color:#3B8595;}
.sec-h{display:flex;align-items:baseline;gap:.5rem;font-family:'Source Serif 4',Georgia,serif;font-weight:500;
  color:#131A1D;font-size:1.2rem;padding-bottom:.5rem;margin:0 0 .6rem;border-bottom:1px solid #E2E7E8;}
.sec-h small{font-family:'Inter',sans-serif;font-size:.86rem;color:#5A6468;font-weight:400;}
.news-list{margin-top:.5rem;padding-left:1rem;border-left:1px solid #D2DADC;}
.news-item{display:flex;gap:.85rem;align-items:baseline;margin:0 0 .6rem;font-size:.9rem;line-height:1.55;}
.news-item .when{flex:0 0 3.8rem;color:#646E73;font-variant-numeric:tabular-nums;white-space:nowrap;}
.chip{display:inline-block;padding:.06em .5em;border:1px solid #D2DADC;border-radius:5px;background:#EAF0F2;
  color:#144553;font-size:.78em;font-weight:600;line-height:1.5;letter-spacing:.01em;white-space:nowrap;}
.chip.mark{background:#E1EDF0;border-color:#BFD5DB;color:#1D5C6E;}
@media (max-width:700px){.about-grid{grid-template-columns:1fr;}.profile img{max-width:220px;}}

.info a,.contact a,.news-item a,.pub-row a,.venue-summary a,.linked a{color:#1D5C6E;text-decoration:none;text-underline-offset:2px;}
.info a:hover,.contact a:hover,.news-item a:hover,.pub-row a:hover,.linked a:hover{color:#3B8595;text-decoration:underline;}
.info .pills a,.info .pills a:hover{color:#131A1D;text-decoration:none;}

/* Shared page furniture */
.page-title{font-family:'Source Serif 4',Georgia,serif;font-size:1.35rem;font-weight:500;color:#131A1D;
  letter-spacing:-.005em;line-height:1.25;margin:0 0 .35rem;}
.page-lead{color:#5A6468;font-size:.94rem;margin:0 0 1.5rem;max-width:66ch;}
.crumb{font-size:.82rem;color:#5A6468;margin-bottom:.5rem;}
.crumb a{color:#1D5C6E;text-decoration:none;}
.crumb a:hover{text-decoration:underline;}
.prose p{margin:0 0 1rem;}
.prose ol{margin:.2rem 0 1rem;padding-left:1.4rem;}
.prose ol li{margin:.3rem 0;padding-left:.2rem;}
.prose a{color:#1D5C6E;text-decoration:none;}
.prose a:hover{color:#3B8595;text-decoration:underline;}
.prose strong{font-weight:600;color:#1B2326;}
.hero-img{display:block;width:100%;border-radius:8px;border:1px solid #E2E7E8;margin:0 0 1.25rem;}
.status{display:inline-block;font-size:.62rem;font-weight:600;letter-spacing:.07em;text-transform:uppercase;
  line-height:1.5;padding:.05em .45em;border-radius:4px;border:1px solid #D2DADC;background:#F4F6F6;color:#485256;
  white-space:nowrap;vertical-align:.08em;margin-left:.35rem;}
.status.published{color:#144553;background:#E1EDF0;border-color:#BFD5DB;}
.work-list{list-style:none;margin:0;padding:0;}
.work-list li{padding:.6rem 0;border-top:1px solid #E2E7E8;font-size:.92rem;line-height:1.5;}
.work-list li:first-child{border-top:none;padding-top:.2rem;}
.work-list .nm{font-family:'Source Serif 4',Georgia,serif;font-weight:600;color:#131A1D;font-size:1rem;}
.work-list .nm a{color:inherit;text-decoration:none;}
.work-list .nm a:hover{color:#1D5C6E;text-decoration:underline;}
.work-list .tx{display:block;color:#485256;margin-top:.1rem;}
.collab{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:.85rem;}
.collab .card{padding:.8rem .95rem;background:#F4F6F6;border:1px solid #E2E7E8;border-radius:8px;font-size:.86rem;line-height:1.45;}
.collab .card img{height:34px;width:auto;display:block;margin-bottom:.6rem;}
.collab .card .who{font-weight:600;font-size:.95rem;}
.collab .card a{color:#1D5C6E;text-decoration:none;}
.collab .card a:hover{text-decoration:underline;}
.step-nav{display:flex;justify-content:space-between;gap:1rem;margin-top:2rem;padding-top:1rem;border-top:1px solid #E2E7E8;font-size:.88rem;}
.step-nav a{color:#1D5C6E;text-decoration:none;max-width:48%;}
.step-nav a:hover{text-decoration:underline;}
.step-nav small{display:block;color:#5A6468;font-size:.72rem;letter-spacing:.07em;text-transform:uppercase;}
/* Projects index: a tree. The trunk is the programme, each numbered node a
   project, each twig a line of work, each leaf a paper. */
.tree{list-style:none;margin:0;padding:0;}
.tree > li{position:relative;padding:0 0 1.5rem 3.1rem;}
.tree > li::before{content:'';position:absolute;left:15px;top:0;bottom:0;width:2px;background:#1D5C6E;}
.tree > li:first-child::before{top:16px;}
.tree > li:last-child::before{bottom:auto;height:16px;}
.tree > li:last-child{padding-bottom:.4rem;}
.tree .num{position:absolute;left:0;top:.1rem;width:32px;height:32px;border-radius:50%;background:#1D5C6E;color:#FAFAF8;
  font-weight:600;font-size:.85rem;display:flex;align-items:center;justify-content:center;z-index:1;}
.tree a.head{display:block;padding:.75rem 1rem;border:1px solid #D2DADC;border-radius:8px;background:rgba(250,250,248,.9);
  text-decoration:none;color:inherit;transition:border-color .15s ease,background-color .15s ease;}
.tree a.head:hover{border-color:#3B8595;background:#F4F6F6;}
.tree a.head h2{font-family:'Source Serif 4',Georgia,serif;font-size:1.1rem;font-weight:600;color:#131A1D;margin:0 0 .1rem;}
.tree a.head p{margin:0;font-size:.9rem;color:#485256;}
.tree .leads{margin:.9rem 0 0 -1.55rem;padding:.1rem .6rem;display:inline-block;background:#FAFAF8;position:relative;z-index:1;
  font-size:.84rem;font-style:italic;color:#1D5C6E;border:1px solid #BFD5DB;border-radius:999px;}
.twigs,.leaves{list-style:none;margin:0;padding:0;}
.twigs{margin:0 0 0 1.1rem;}
.twigs > li,.leaves > li{position:relative;padding:.55rem 0 0 1.5rem;}
.twigs > li::before,.leaves > li::before{content:'';position:absolute;left:0;top:0;width:1.05rem;height:1.25rem;
  border-left:1.5px solid #B4BEC2;border-bottom:1.5px solid #B4BEC2;border-bottom-left-radius:10px;}
.twigs > li::after,.leaves > li::after{content:'';position:absolute;left:0;top:0;bottom:0;border-left:1.5px solid #B4BEC2;}
.twigs > li:last-child::after,.leaves > li:last-child::after{display:none;}
.twigs .grp{font-size:.7rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#485256;}
.leaves{margin:.05rem 0 0 .35rem;}
.leaves > li{padding-left:1.75rem;font-size:.9rem;line-height:1.45;}
.leaves > li .nm{font-family:'Source Serif 4',Georgia,serif;font-weight:600;color:#131A1D;font-size:.98rem;margin-right:.4rem;}
.leaves > li .nm::before{content:'';position:absolute;left:1.02rem;top:.98rem;width:8px;height:8px;border-radius:50%;
  background:#FAFAF8;border:1.5px solid #131A1D;}
.leaves > li.done .nm::before{background:#131A1D;}
.leaves > li .status{margin-left:0;}
.leaves > li .tx{display:block;color:#5A6468;font-size:.84rem;margin-top:.05rem;}
.tree-key{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .5rem;font-size:.78rem;color:#485256;margin:.2rem 0 0 3.1rem;}
.tree-key .k{display:inline-block;width:8px;height:8px;border-radius:50%;border:1.5px solid #131A1D;background:#FAFAF8;margin-left:.8rem;}
.tree-key .k:first-child{margin-left:0;}
.tree-key .k.done{background:#131A1D;}
@media (max-width:600px){.tree > li{padding-left:2.6rem;}.twigs{margin-left:.3rem;}}
/* Figures: inline SVG in the site's colours, with slight motion */
.fig{margin:0 0 1.25rem;padding:.6rem;border:1px solid #E2E7E8;border-radius:8px;background:rgba(250,250,248,.9);}
.fig svg{display:block;width:100%;height:auto;}
.tree .fig{margin:.7rem 0 .2rem;}
.fig .flow{stroke-dasharray:5 5;animation:figflow 1.4s linear infinite;}
.fig .pulse{animation:figpulse 2.6s ease-in-out infinite;}
.fig .travel{animation:figtravel 2.4s ease-in-out infinite;}
.fig .grow{transform-box:fill-box;transform-origin:50% 100%;animation:figgrow 3.2s ease-in-out infinite;}
@keyframes figflow{to{stroke-dashoffset:-20;}}
@keyframes figpulse{0%,100%{opacity:1;}50%{opacity:.45;}}
@keyframes figtravel{0%{transform:translateX(0);opacity:0;}15%{opacity:1;}85%{opacity:1;}100%{transform:translateX(var(--dx));opacity:0;}}
@keyframes figgrow{0%,15%{transform:scaleY(.25);}60%,100%{transform:scaleY(1);}}
@media (prefers-reduced-motion:reduce){.fig .flow,.fig .pulse,.fig .travel,.fig .grow{animation:none;}}

/* Tools */
.tool{padding:1.1rem 0;border-top:1px solid #E2E7E8;}
.tool:first-of-type{border-top:none;padding-top:.2rem;}
.tool h2{font-family:'Source Serif 4',Georgia,serif;font-size:1.08rem;font-weight:600;color:#131A1D;margin:0 0 .3rem;}
.tool .chips{display:flex;flex-wrap:wrap;gap:.35rem;margin-bottom:.5rem;font-size:.8rem;}
.tool p{margin:0 0 .6rem;}
.tool dl{display:grid;grid-template-columns:8.5rem 1fr;gap:.25rem .8rem;margin:0 0 .6rem;font-size:.88rem;}
.tool dt{font-size:.68rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#5A6468;padding-top:.2rem;}
.tool dd{margin:0;}
.tool .lk{display:flex;flex-wrap:wrap;gap:.6rem;font-size:.84rem;}
.tool .lk a{color:#1D5C6E;text-decoration:none;}
.tool .lk a:hover{text-decoration:underline;}
@media (max-width:600px){.tool dl{grid-template-columns:1fr;}}

/* Research map */
.rmap{margin-top:.4rem;overflow-x:auto;}
.rmap-grid{position:relative;display:grid;grid-template-columns:2.4rem repeat(var(--cols),minmax(160px,1fr));min-width:700px;}
.rmap-lines{position:absolute;left:0;top:0;pointer-events:none;overflow:visible;z-index:0;}
.rmap-cell,.rmap-topic,.rmap-year{position:relative;z-index:1;}
.rmap-links{opacity:.85;}
.rmap-topic{padding:0 .9rem .7rem 0;}
.rmap-topic h3{font-family:'Source Serif 4',Georgia,serif;font-size:1rem;font-weight:600;color:#131A1D;margin:0;}
.rmap-topic h3 span{font-family:'Inter',sans-serif;font-size:.78rem;font-weight:400;color:#5A6468;margin-left:.35rem;}
.rmap-topic p{font-size:.76rem;line-height:1.4;color:#5A6468;margin:.15rem 0 0;}
.rmap-year{font-size:.8rem;color:#646E73;border-top:1px solid #E2E7E8;padding-top:.45rem;font-variant-numeric:tabular-nums;}
.rmap-cell{border-top:1px solid #E2E7E8;list-style:none;margin:0;padding:.3rem 0 .45rem;min-height:2rem;}
.rmap-cell li{padding:.1rem .5rem .1rem var(--pad);font-size:.8rem;line-height:1.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.rmap-cell .at{display:inline-block;width:0;height:.6em;vertical-align:middle;}
.rmap-cell a,.rmap-cell .nm{color:#131A1D;font-weight:500;text-decoration:none;}
.rmap-cell a:hover{color:#1D5C6E;text-decoration:underline;}
.rmap-cell .what{color:#5A6468;margin-left:.4rem;font-size:.76rem;}
.rmap-cell li{cursor:default;transition:opacity .15s ease;outline:none;}
.rmap.has-hover .rmap-cell li:not(.is-on){opacity:.28;}
.rmap-cell li.is-self a,.rmap-cell li.is-self .nm{color:#1D5C6E;font-weight:600;}
.rmap-lines path,.rmap-lines circle{transition:opacity .15s ease;}
.rmap-links path{animation:figflow 1.2s linear infinite;}
.rmap-foot{display:grid;grid-template-columns:1fr minmax(260px,360px);gap:1rem 1.5rem;align-items:start;margin-top:.8rem;}
.rmap-legend{display:flex;flex-direction:column;gap:.25rem;font-size:.78rem;color:#485256;}
.rmap-card{min-height:7.2rem;padding:.7rem .85rem;border:1px solid #E2E7E8;border-radius:8px;background:rgba(250,250,248,.92);font-size:.82rem;line-height:1.45;}
.rmap-card.on{border-color:#BFD5DB;box-shadow:0 4px 18px rgba(19,26,29,.07);}
.rmap-card .ttl{font-family:'Source Serif 4',Georgia,serif;font-weight:600;font-size:.95rem;line-height:1.3;color:#131A1D;}
.rmap-card .meta{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;margin:.35rem 0;color:#5A6468;font-size:.76rem;}
.rmap-card p{margin:0;color:#485256;}
.rmap-card .hint{color:#646E73;font-style:italic;}
@media (max-width:700px){.rmap-foot{grid-template-columns:1fr;}}
@media (prefers-reduced-motion:reduce){.rmap-links path{animation:none;}}

/* Publication list */
.pub-row{display:grid;grid-template-columns:3.4rem 1fr;gap:0 .75rem;padding:1rem 0;border-top:1px solid #E2E7E8;}
.pub-row:first-of-type{border-top:none;}
.pub-row .year{font-family:'Source Serif 4',Georgia,serif;font-size:1.05rem;font-weight:500;color:#5A6468;}
.pub-row .title{font-family:'Source Serif 4',Georgia,serif;font-weight:600;font-size:1.02rem;color:#131A1D;line-height:1.35;}
.pub-row .links{display:inline-flex;flex-wrap:wrap;gap:.5rem;font-size:.8rem;margin-left:.5rem;}
.pub-row .authors{font-size:.88rem;color:#485256;margin:.1rem 0;}
.pub-row .authors strong{color:#1B2326;font-weight:600;}
.pub-row .venue{font-size:.83rem;font-weight:500;color:#5A6468;margin-top:.3rem;}
.venue-summary{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;margin:.5rem 0 1rem;font-size:.8rem;}
.venue-summary .label{color:#5A6468;font-weight:500;margin-right:.15rem;}
`

const Fonts = () => <style dangerouslySetInnerHTML={{ __html: css }} />
export default Fonts
