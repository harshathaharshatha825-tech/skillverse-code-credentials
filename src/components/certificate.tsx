import { Award, BadgeCheck } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { getCourse, type Certificate, verificationUrl } from '@/lib/courses';
export function Brand({small=false}:{small?:boolean}) {return <span className={`brand ${small?'small':''}`}><span className="brand-mark">s<span>v</span></span><span>Skill<span className="brand-verse">Verse</span><span className="brand-dot">.</span></span></span>;}
export function CertificateArt({certificate,sample=false,origin='',exporting=false}:{certificate:Certificate;sample?:boolean;origin?:string;exporting?:boolean}) {
 const course=getCourse(certificate.course_id);
 return <div className={`certificate-art cert-${course.id} ${exporting?'export-art':''}`} data-testid={`certificate-${course.id}`}>
 <div className="cert-decoration"/><div className="cert-inner">
 <div className="cert-top"><Brand small/><span className="cert-language">{course.symbol}<span>{course.name}</span></span></div>
 <div className="cert-body"><div className="cert-eyebrow">SKILLVERSE • ACADEMY OF POSSIBILITIES</div><h2>CERTIFICATE <span>OF COMPLETION</span></h2><p className="cert-presented">This certificate is proudly presented to</p><h3>{certificate.full_name}</h3><p className="cert-description">for successfully completing all lessons and the final assessment in</p><h4>{course.name} Programming{course.id==='html'||course.id==='css'?' & Web Foundations':''}</h4><p className="cert-message">{course.message}</p></div>
 <div className="cert-bottom"><div><span className="cert-label">COMPLETION DATE</span><strong>{new Date(certificate.issued_at).toLocaleDateString('en-GB',{day:'2-digit',month:'long',year:'numeric',timeZone:'UTC'})}</strong><span className="cert-id">{sample?'DESIGN PREVIEW · NOT AN EARNED CERTIFICATE':`ID: ${certificate.id}`}</span></div><div className="cert-seal"><Award/><span>SKILLVERSE<br/>CERTIFIED</span></div><div className="cert-signature"><span>SkillVerse</span><strong>Learning & Achievement</strong><small>Academy certification</small></div>{!sample&&<div className="cert-qr"><QRCodeSVG value={verificationUrl(certificate.id,origin)} size={exporting?100:60} level="M" marginSize={2}/><span>SCAN TO VERIFY</span></div>}</div>
 </div>{sample&&<span className="sample-watermark">SAMPLE</span>}
 </div>;
}
export function VerifiedBadge(){return <span className="verified-badge"><BadgeCheck size={13}/> Verified achievement</span>;}
