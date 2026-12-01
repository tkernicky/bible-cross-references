import type { Quotation } from './types.ts';

/**
 * New Testament passages that quote or cite an Old Testament passage as fulfilled in Jesus or
 * spoken of him, beyond those Torrey already pairs. Compiled for this fork from the New
 * Testament text itself (KJV verse numbering): each entry is a place where the New Testament
 * writer quotes the Old Testament wording, names it as fulfilled, or applies it to Christ.
 * References only; no translation's wording is copied.
 */
export const QUOTATIONS: readonly Quotation[] = [
  // Birth and childhood
  { label: 'Ruler from Bethlehem', ot: ['Mic.5.2'], nt: ['Matt.2.5-Matt.2.6', 'John.7.42'] },
  { label: 'A star out of Jacob', ot: ['Num.24.17'], nt: ['Matt.2.2', 'Rev.22.16'] },
  { label: 'Unto us a child is born', ot: ['Isa.9.6'], nt: ['Luke.2.11'] },
  { label: 'Called a Nazarene (the Branch)', ot: ['Isa.11.1'], nt: ['Matt.2.23'] },
  {
    label: 'Heir to David’s throne for ever',
    ot: ['2Sam.7.12-2Sam.7.13', '2Sam.7.16'],
    nt: ['Luke.1.32-Luke.1.33', 'Acts.2.30'],
  },
  {
    label: 'A light to the Gentiles',
    ot: ['Isa.42.6', 'Isa.49.6'],
    nt: ['Luke.2.32', 'Acts.13.47'],
  },
  // Forerunner
  {
    label: 'A voice crying in the wilderness',
    ot: ['Isa.40.3-Isa.40.5'],
    nt: ['Mark.1.3', 'Luke.3.4-Luke.3.6', 'John.1.23'],
  },
  {
    label: 'My messenger before thy face',
    ot: ['Mal.3.1'],
    nt: ['Matt.11.10', 'Mark.1.2', 'Luke.7.27'],
  },
  {
    label: 'Elijah sent before the day of the Lord',
    ot: ['Mal.4.5-Mal.4.6'],
    nt: ['Matt.11.14', 'Matt.17.11-Matt.17.13'],
  },
  // Ministry
  { label: 'This is my beloved Son', ot: ['Ps.2.7', 'Isa.42.1'], nt: ['Matt.3.17', 'Mark.1.11'] },
  {
    label: 'My servant, in whom my soul delights',
    ot: ['Isa.42.1-Isa.42.4'],
    nt: ['Matt.12.17-Matt.12.21'],
  },
  { label: 'He took our infirmities', ot: ['Isa.53.4'], nt: ['Matt.8.16-Matt.8.17'] },
  {
    label: 'The blind see and the lame walk',
    ot: ['Isa.35.5-Isa.35.6', 'Isa.61.1'],
    nt: ['Luke.7.22'],
  },
  {
    label: 'The Spirit of the Lord upon him',
    ot: ['Isa.61.1-Isa.61.2'],
    nt: ['Luke.4.18-Luke.4.19'],
  },
  { label: 'The good shepherd', ot: ['Ezek.34.23', 'Isa.40.11'], nt: ['John.10.11', 'John.10.14'] },
  {
    label: 'Hearing they do not understand',
    ot: ['Isa.6.9-Isa.6.10'],
    nt: ['Matt.13.14-Matt.13.15', 'John.12.39-John.12.41'],
  },
  {
    label: 'Who hath believed our report?',
    ot: ['Isa.53.1'],
    nt: ['John.12.37-John.12.38', 'Rom.10.16'],
  },
  { label: 'Jonah three days in the fish', ot: ['Jonah.1.17'], nt: ['Matt.12.40'] },
  // Entry into Jerusalem
  {
    label: 'Thy King cometh, riding upon an ass',
    ot: ['Zech.9.9', 'Isa.62.11'],
    nt: ['Matt.21.4-Matt.21.5', 'Mark.11.7', 'John.12.14-John.12.15'],
  },
  {
    label: 'Blessed is he that cometh in the name of the Lord',
    ot: ['Ps.118.25-Ps.118.26'],
    nt: ['Matt.21.9', 'Matt.23.39', 'Mark.11.9-Mark.11.10', 'Luke.19.38', 'John.12.13'],
  },
  { label: 'Out of the mouth of babes', ot: ['Ps.8.2'], nt: ['Matt.21.15-Matt.21.16'] },
  { label: 'Zeal for thine house', ot: ['Ps.69.9'], nt: ['John.2.17'] },
  {
    label: 'The rejected stone becomes the head of the corner',
    ot: ['Ps.118.22-Ps.118.23'],
    nt: ['Mark.12.10-Mark.12.11', 'Luke.20.17', 'Acts.4.11', '1Pet.2.7'],
  },
  {
    label: 'A stone of stumbling, a sure foundation',
    ot: ['Isa.8.14', 'Isa.28.16'],
    nt: ['Rom.9.33', 'Rom.10.11'],
  },
  {
    label: 'Sit thou at my right hand',
    ot: ['Ps.110.1'],
    nt: [
      'Matt.22.44',
      'Mark.12.36',
      'Mark.16.19',
      'Luke.20.42-Luke.20.43',
      'Acts.2.34-Acts.2.35',
      'Heb.1.13',
      'Heb.10.12-Heb.10.13',
    ],
  },
  // Betrayal and passion
  { label: 'He that eateth bread with me', ot: ['Ps.41.9'], nt: ['Mark.14.18', 'John.13.18'] },
  { label: 'They hated me without a cause', ot: ['Ps.35.19', 'Ps.69.4'], nt: ['John.15.25'] },
  { label: 'Smite the shepherd, the sheep scattered', ot: ['Zech.13.7'], nt: ['Mark.14.27'] },
  {
    label: 'Thirty pieces of silver and the potter',
    ot: ['Zech.11.12-Zech.11.13'],
    nt: ['Matt.27.9-Matt.27.10'],
  },
  { label: 'His office let another take', ot: ['Ps.69.25', 'Ps.109.8'], nt: ['Acts.1.20'] },
  { label: 'Numbered with the transgressors', ot: ['Isa.53.12'], nt: ['Luke.22.37'] },
  {
    label: 'The Son of Man coming in the clouds',
    ot: ['Dan.7.13'],
    nt: ['Matt.26.64', 'Mark.14.62', 'Rev.1.7'],
  },
  {
    label: 'Led as a lamb to the slaughter',
    ot: ['Isa.53.7-Isa.53.8'],
    nt: ['Acts.8.32-Acts.8.35'],
  },
  { label: 'The Lamb of God', ot: ['Isa.53.7'], nt: ['John.1.29'] },
  { label: 'He trusted in God; let him deliver him', ot: ['Ps.22.8'], nt: ['Matt.27.43'] },
  {
    label: 'They parted my garments',
    ot: ['Ps.22.18'],
    nt: ['Mark.15.24', 'Luke.23.34', 'John.19.23-John.19.24'],
  },
  { label: 'My God, my God, why hast thou forsaken me?', ot: ['Ps.22.1'], nt: ['Mark.15.34'] },
  { label: 'In my thirst they gave me vinegar', ot: ['Ps.69.21'], nt: ['John.19.28-John.19.29'] },
  { label: 'Into thine hand I commit my spirit', ot: ['Ps.31.5'], nt: ['Luke.23.46'] },
  { label: 'Not a bone of him broken', ot: ['Num.9.12'], nt: ['John.19.36'] },
  { label: 'They shall look on him whom they pierced', ot: ['Zech.12.10'], nt: ['Rev.1.7'] },
  { label: 'Cursed is every one that hangeth on a tree', ot: ['Deut.21.23'], nt: ['Gal.3.13'] },
  {
    label: 'By his stripes ye were healed',
    ot: ['Isa.53.5-Isa.53.6'],
    nt: ['1Pet.2.24-1Pet.2.25'],
  },
  { label: 'He shall sprinkle many nations', ot: ['Isa.52.15'], nt: ['Rom.15.21'] },
  // Resurrection and exaltation
  {
    label: 'Thou wilt not leave my soul in hell',
    ot: ['Ps.16.8-Ps.16.11'],
    nt: ['Acts.2.25-Acts.2.28', 'Acts.13.35'],
  },
  {
    label: 'Thou art my Son; this day have I begotten thee',
    ot: ['Ps.2.7'],
    nt: ['Acts.13.33', 'Heb.1.5', 'Heb.5.5'],
  },
  { label: 'The sure mercies of David', ot: ['Isa.55.3'], nt: ['Acts.13.34'] },
  { label: 'I will be to him a Father', ot: ['2Sam.7.14'], nt: ['Heb.1.5'] },
  { label: 'He led captivity captive', ot: ['Ps.68.18'], nt: ['Eph.4.8'] },
  {
    label: 'All things put under his feet',
    ot: ['Ps.8.4-Ps.8.6'],
    nt: ['1Cor.15.27', 'Heb.2.6-Heb.2.9'],
  },
  { label: 'Thy throne, O God, is for ever', ot: ['Ps.45.6-Ps.45.7'], nt: ['Heb.1.8-Heb.1.9'] },
  {
    label: 'Thou, Lord, laid the foundation of the earth',
    ot: ['Ps.102.25-Ps.102.27'],
    nt: ['Heb.1.10-Heb.1.12'],
  },
  { label: 'A priest for ever after Melchizedek', ot: ['Ps.110.4'], nt: ['Heb.7.17', 'Heb.7.21'] },
  { label: 'I will declare thy name unto my brethren', ot: ['Ps.22.22'], nt: ['Heb.2.12'] },
  {
    label: 'I and the children which God hath given me',
    ot: ['Isa.8.17-Isa.8.18'],
    nt: ['Heb.2.13'],
  },
  { label: 'Lo, I come to do thy will', ot: ['Ps.40.6-Ps.40.8'], nt: ['Heb.10.5-Heb.10.9'] },
  {
    label: 'The new covenant',
    ot: ['Jer.31.31-Jer.31.34'],
    nt: ['Luke.22.20', 'Heb.8.8-Heb.8.12'],
  },
  {
    label: 'Rule them with a rod of iron',
    ot: ['Ps.2.9'],
    nt: ['Rev.2.27', 'Rev.12.5', 'Rev.19.15'],
  },
  {
    label: 'The Lion of the tribe of Judah, the Root of David',
    ot: ['Gen.49.9-Gen.49.10', 'Isa.11.10'],
    nt: ['Rev.5.5'],
  },
  { label: 'There shall come a root of Jesse', ot: ['Isa.11.10'], nt: ['Rom.15.12'] },
  {
    label: 'Kings and rulers set against his Anointed',
    ot: ['Ps.2.1-Ps.2.2'],
    nt: ['Acts.4.25-Acts.4.26'],
  },
  {
    label: 'A prophet like unto Moses',
    ot: ['Deut.18.15', 'Deut.18.18-Deut.18.19'],
    nt: ['Acts.3.22-Acts.3.23', 'Acts.7.37'],
  },
  // Promise to the nations
  {
    label: 'In thy seed shall all nations be blessed',
    ot: ['Gen.12.3', 'Gen.22.18'],
    nt: ['Acts.3.25-Acts.3.26', 'Gal.3.8'],
  },
  { label: 'To thy seed, which is Christ', ot: ['Gen.13.15'], nt: ['Gal.3.16'] },
  {
    label: 'The tabernacle of David rebuilt',
    ot: ['Amos.9.11-Amos.9.12'],
    nt: ['Acts.15.15-Acts.15.17'],
  },
  {
    label: 'The Deliverer shall come out of Sion',
    ot: ['Isa.59.20-Isa.59.21'],
    nt: ['Rom.11.26-Rom.11.27'],
  },
  {
    label: 'I will pour out my Spirit upon all flesh',
    ot: ['Joel.2.28-Joel.2.32'],
    nt: ['Acts.2.16-Acts.2.21'],
  },
];
