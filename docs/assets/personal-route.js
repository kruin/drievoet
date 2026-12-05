/* Public virtual entrances; personal data never lives in these GitHub directories. */
(() => {
 const root=new URL('../',document.currentScript.src),prefix=root.pathname.replace(/\/$/,''),path=location.pathname.slice(prefix.length),match=path.match(/^\/u(?:\/([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}))?\/?$/i);
 if(!match)return;const target=new URL('route/',root),version=new URLSearchParams(location.search).get('v');target.searchParams.set('ruimte',match[1]?.toLowerCase()||'mijn');if(version)target.searchParams.set('v',version);location.replace(target.href);
})();
