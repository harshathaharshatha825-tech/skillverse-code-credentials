import {describe,it,expect} from 'vitest';
import {isEligible,verificationUrl,courses} from '@/lib/courses';
describe('Certificate rules',()=>{
 it('requires every lesson before issuance',()=>{expect(isEligible(2,100)).toBe(false);expect(isEligible(3,100)).toBe(true);});
 it('accepts the user-required 75% score, but not 74%',()=>{expect(isEligible(3,75)).toBe(true);expect(isEligible(3,74)).toBe(false);});
 it('builds QR verification links with the unique certificate ID',()=>{expect(verificationUrl('abc-123','https://skillverse.example')).toBe('https://skillverse.example/verify/abc-123');});
 it('provides an individual achievement message for every requested language',()=>{expect(courses).toHaveLength(7);expect(new Set(courses.map(c=>c.message)).size).toBe(7);});
});
