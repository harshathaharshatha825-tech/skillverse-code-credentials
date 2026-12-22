export async function downloadCertificate(element:HTMLElement,name:string) {
 const {toPng}=await import('html-to-image');
 const {PDFDocument}=await import('pdf-lib');
 await document.fonts.ready;
 const png=await toPng(element,{pixelRatio:3,cacheBust:true});
 const doc=await PDFDocument.create();
 const image=await doc.embedPng(png);
 const page=doc.addPage([841.89,595.28]);
 page.drawImage(image,{x:0,y:0,width:841.89,height:595.28});
 doc.setTitle(`SkillVerse ${name} Certificate`);doc.setAuthor('SkillVerse');
 const bytes=await doc.save();
 const blob=new Blob([new Uint8Array(bytes)],{type:'application/pdf'});
 const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`SkillVerse-${name}-Certificate.pdf`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
