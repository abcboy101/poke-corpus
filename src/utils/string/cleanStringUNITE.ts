import { grammarBranch, genderBranch, numberBranch, genderNumberBranch } from './branches';
import { particlesKO, particlesKONamesK } from './grammar';
import { TextInfo } from './TextInfo';

export function preprocessStringUNITE(s: string) {
  return (s
    // Special characters
    .replaceAll(/\[Grm:nbsp \]/g,  '\u00A0') // non-breaking space
  );
}

export function postprocessStringUNITE(s: string, ti: TextInfo) {
  return (s
    // System
    // Size and Color are handled in cleanStringPost
    .replaceAll(/\[System:(?:Font|PageBreak)(?: [^[]*?)?\]/g, ti.func('[System]'))

    // Grammar
    .replaceAll(/\[Grm:Gen (?:M="([^"]*)" )?(?:F="([^"]*)" )?\]/g, (code, male?: string, female?: string) => ti.asBranch(code, genderBranch(male ?? '', female ?? '')))
    .replaceAll(/\[Grm:Qty (?:S="([^"]*)" )?(?:P="([^"]*)" )?(?:Idx="\d+" )?\]/g, (code, singular?: string, plural?: string) => ti.asBranch(code, numberBranch(singular ?? '', plural ?? '')))
    .replaceAll(/\[Grm:GenQty (?:MS="([^"]*)" )?(?:FS="([^"]*)" )?(?:MP="([^"]*)" )?(?:FP="([^"]*)" )?(?:Idx="\d+" )?\]/g, (code, maleSingular?: string, femaleSingular?: string, malePlural?: string, femalePlural?: string) => ti.asBranch(code, genderNumberBranch(maleSingular ?? '', femaleSingular ?? '', malePlural ?? '', femalePlural ?? '')))
    // nbsp is handled in preprocessStringUNITE
    .replaceAll(/\[Grm:PkmGen (?:M="([^"]*)" )?(?:F="([^"]*)" )?(?:Idx="\d+" )?\]/g, (code, male?: string, female?: string) => ti.asBranch(code, genderBranch(male ?? '', female ?? '')))
    .replaceAll(/\[Grm:Qty_RU (?:S="([^"]*)" )?(?:P="([^"]*)" )?(?:O="([^"]*)" )?(?:Idx="\d+" )?\]/g, (code, singular?: string, paucal?: string, plural?: string) => ti.asBranch(code, numberBranch(singular ?? '', plural ?? '', '', paucal ?? '')))

    .replaceAll(/\[Kor:Particle char="([^"]*)" \]/g, (code, char: string) => ti.asBranch(code, grammarBranch(...particlesKO[particlesKONamesK.indexOf(char)])))
    .replaceAll(/\[TC:Gen (?:Ref="\d+" )?(?:M="([^"]*)" )?(?:F="([^"]*)" )?\]/g, (code, male?: string, female?: string) => ti.asBranch(code, genderBranch(male ?? '', female ?? '')))

    // Variables
    .replaceAll(/\[Name:Number(?: [^[]*?)?\]/g, ti.var('[Number]'))
    .replaceAll(/\[Name:[^ ]+(?: [^[]*?)?\]/g, ti.var('[Name]'))
    .replaceAll(/\{\d+(?::[^\]]+?)?\}/g, ti.var())
    .replaceAll(/\{\d*%?@(?:[^\]]+?)?\}/g, ti.var())

    // Tags
    .replaceAll(/(<size=([^>]*)>)(.*?)(<\/size>|(?=<size=))/g, (_, start: string, value: string, text: string, end: string) => ti.as({ kind: 'tag', start, style: `font-size: ${+value / 32 * 100}%`, children: text, end })) // size
    .replaceAll(/(<color="?([^>"]*)"?>)(.*?)(<\/color>|(?=<color=))/g, (_, start: string, value: string, text: string, end: string) => ti.as({ kind: 'tag', start, className: 'color', style: `color: ${value}`, children: text, end })) // color
    .replaceAll(/<[Ee]moji=\d+>/g, ti.var('<emoji>')) // emoji
    .replaceAll(/(<a href=\d+>)(.+?)(<\/a>)/g, (_, start: string, children: string, end: string) => ti.as({ kind: 'tag', start, className: 'link', children, end }))
  );
}
