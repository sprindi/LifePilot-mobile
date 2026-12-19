// PDF.js renders the original document; no text extraction or external viewer.
export async function mountPaperReader({container,toolbar,paper,onPage}) {
 const pdfjs=await import('/vendor/pdfjs/build/pdf.mjs');
 const ui=await import('/vendor/pdfjs/web/pdf_viewer.mjs');
 pdfjs.GlobalWorkerOptions.workerSrc='/vendor/pdfjs/build/pdf.worker.mjs';
 if(!document.querySelector('[data-pdf-style]')){const css=document.createElement('link');css.rel='stylesheet';css.href='/vendor/pdfjs/web/pdf_viewer.css';css.dataset.pdfStyle='true';document.head.append(css);}
 const host=document.createElement('div');host.className='pdf-scroll';host.tabIndex=0;
 const pages=document.createElement('div');pages.className='pdfViewer';host.append(pages);container.append(host);
 const bus=new ui.EventBus(),links=new ui.PDFLinkService({eventBus:bus}),find=new ui.PDFFindController({eventBus:bus,linkService:links});
 const lifetime=new AbortController();
 const viewer=new ui.PDFViewer({container:host,viewer:pages,eventBus:bus,linkService:links,findController:find,textLayerMode:1,abortSignal:lifetime.signal});links.setViewer(viewer);
 function control(label,action){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=action;toolbar.append(b);return b;}
 control('Previous',()=>{viewer.currentPageNumber=Math.max(1,viewer.currentPageNumber-1)});
 const number=document.createElement('input');number.type='number';number.min='1';number.value='1';number.className='pdf-page-number';number.setAttribute('aria-label','Page number');toolbar.append(number);
 const count=document.createElement('span');count.className='pdf-page-count';toolbar.append(count);
 control('Next',()=>{viewer.currentPageNumber=Math.min(viewer.pagesCount,viewer.currentPageNumber+1)});
 number.onchange=()=>{viewer.currentPageNumber=Math.max(1,Math.min(viewer.pagesCount,Number(number.value)||1))};
 control('−',()=>viewer.decreaseScale()).setAttribute('aria-label','Zoom out');
 control('Fit width',()=>{viewer.currentScaleValue='page-width'});
 control('+',()=>viewer.increaseScale()).setAttribute('aria-label','Zoom in');
 const search=document.createElement('input');search.type='search';search.placeholder='Search paper';search.setAttribute('aria-label','Search paper');search.className='pdf-search';toolbar.append(search);
 const result=document.createElement('span');result.className='pdf-search-result';result.setAttribute('role','status');toolbar.append(result);
 function findText(again=false,previous=false){bus.dispatch('find',{source:search,type:again?'again':'',query:search.value,caseSensitive:false,entireWord:false,highlightAll:true,findPrevious:previous});}
 search.oninput=()=>findText();search.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();findText(true,e.shiftKey)}};
 bus.on('updatefindmatchescount',({matchesCount:m})=>{result.textContent=m.total?`${m.current} / ${m.total}`:''});
 bus.on('updatefindcontrolstate',({state})=>{if(state===1)result.textContent='No matches'});
 bus.on('pagechanging',({pageNumber})=>{number.value=pageNumber;onPage(pageNumber)});
 let closed=false,documentPDF;
 let savedPage=paper.initialPage||1;try{if(!paper.initialPage)savedPage=JSON.parse(localStorage.getItem('studio-paper-pages')||'{}')[paper.id]||1}catch{}
 const task=pdfjs.getDocument({url:'/api/paper-pdf?id='+encodeURIComponent(paper.id.split('/abs/')[1]),cMapUrl:'/vendor/pdfjs/cmaps/',cMapPacked:true,standardFontDataUrl:'/vendor/pdfjs/standard_fonts/',wasmUrl:'/vendor/pdfjs/wasm/',isEvalSupported:false});
 const cleanup=()=>{if(closed)return;closed=true;container.removeEventListener('readerclose',cleanup);viewer.setDocument(null);links.setDocument(null);lifetime.abort();void task.destroy();host.remove()};
 // Expose cleanup before loading so closing the dialog aborts the download.
 container.addEventListener('readerclose',cleanup,{once:true});
 try{
  documentPDF=await task.promise;if(closed)return cleanup;
  count.textContent='/ '+documentPDF.numPages;number.max=documentPDF.numPages;
  bus.on('pagesinit',()=>{viewer.currentScaleValue='page-width';viewer.currentPageNumber=Math.max(1,Math.min(documentPDF.numPages,Number(savedPage)||1))});
  viewer.setDocument(documentPDF);links.setDocument(documentPDF);
 }catch(error){cleanup();throw error;}
 return cleanup;
}
