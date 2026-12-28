export function csv(rows){
  const cell=value=>{
    let s=String(value??'');
    if(/^\s*[=+@-]/.test(s)&&!Number.isFinite(Number(s))) s="'"+s;
    return '"'+s.replaceAll('"','""')+'"';
  };
  return '\uFEFF'+rows.map(row=>row.map(cell).join(',')).join('\r\n')+'\r\n';
}
export function save(text, file, type='text/plain') {
  const url=URL.createObjectURL(new Blob([text],{type:type+';charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=file;
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),20000);
}
export async function copy(value,button,lang='en') {
  const label=button.dataset.label||button.textContent;
  button.dataset.label=label;
  try {await navigator.clipboard.writeText(value);button.textContent=({da:'Kopieret',ar:'تم النسخ'})[lang]||'Copied';}
  catch {window.prompt(label,value);return;}
  clearTimeout(button.resetLabel);
  button.resetLabel=setTimeout(()=>{button.textContent=label;},1800);
}
