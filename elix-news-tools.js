const normalized=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function currentNewsIds(news){return new Set(news.currentReview?.itemIds??news.items.filter(n=>n.reviewed===news.lastReviewed).map(n=>n.id));}
export function selectNews(news,{id='',kind='',query='',scope='all'}={}){
 const current=currentNewsIds(news),terms=normalized(query).trim().split(/\s+/).filter(Boolean);
 return news.items.filter(n=>id?n.id===id:(!kind||n.kind===kind)&&(scope!=='current'||current.has(n.id))&&terms.every(t=>normalized([n.title,n.publisher,n.summary,n.result,...n.molecules].join(' ')).includes(t))).slice().sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id));
}
export function relatedNews(news,id){return (news.relations||[]).filter(r=>r.from===id||r.to===id).map(r=>({label:r.label,item:news.items.find(n=>n.id===(r.from===id?r.to:r.from))})).filter(r=>r.item);}
