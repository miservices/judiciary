/* MC 53: Notice of Legal Name Change. Layout measured from the court's PDF. The Department of State files one on every case a person is on when their name change is approved. */
import { plainPlaintiffs as plaintiffs, plainDefendants as defendants, caption } from './caseinfo.js?v=3';

const css = ({ U, P, B }) => `
.page{width:816px;height:1056px;position:relative;overflow:hidden;background:#fff;margin:0 auto 16px;box-shadow:0 1px 6px rgba(0,0,0,.25);padding:${P(35)} ${P(49)} 0;font-family:Arial,Helvetica,sans-serif;color:#000;font-size:${P(9.7)};line-height:${P(13)}}
.page *{box-sizing:border-box}
.pc{width:${P(512)}}
.foot{position:absolute;left:0;right:0;top:${P(722)};text-align:center;font-weight:bold;font-size:${P(7.5)};line-height:${P(11)}}
.b{font-weight:bold}.r{text-align:right}.sm{font-size:${P(7.7)};font-weight:normal}
.hd{display:flex;width:${P(512)};height:${P(46)};margin-top:${P(3)};border-top:${B} solid #000;border-bottom:${B} solid #000}
.h1{width:${P(170)};padding:${P(7)} ${P(5)} 0 0;line-height:${P(11.3)}}
.h2{width:${P(170)};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-weight:bold;line-height:${P(13)};padding:0 ${P(6)}}
.h3{flex:1;padding:${P(11)} 0 0 ${P(6.5)};line-height:${P(11.5)}}.jv{margin-left:${P(6)};font-weight:normal}
.hd>div+div{border-left:${B} solid #000}
.pt{display:flex;width:${P(512)};border-bottom:${B} solid #000;margin-top:${P(12)};height:${P(72)}}
.pt>.pa{flex:1;min-width:0;border-top:${B} solid #000;padding-left:${P(5)}}.pt>.pa.l{border-right:${B} solid #000}.pt>.pa.rr{border-left:${B} solid #000}
.pt>.pv{width:${P(31)};flex:none;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:${P(7.7)};border-top:${B} solid transparent}
.lb{font-size:${P(7.7)};line-height:${P(9)};padding-top:${P(5.5)}}
.vv{line-height:${P(12)};margin-top:${P(4)};white-space:pre-wrap;word-wrap:break-word;overflow:hidden}
.sec{margin-top:${P(14)}}
.oo{display:flex;align-items:flex-start;line-height:${P(13.6)}}.oo .tx{flex:1;min-width:0}
.cb{width:${P(10)};height:${P(10)};border:${B} solid #333;border-radius:2px;flex:none;text-align:center;font-size:${P(10)};line-height:${P(8)};margin:${P(1.8)} ${P(9)} 0 ${P(2)}}
.in1{margin-left:${P(18)}}
.u{display:inline-block;border-bottom:${B} solid #000;min-height:${P(12)};vertical-align:bottom;padding:0 ${P(3)};text-align:left;line-height:${P(12)}}
.gl{border-bottom:${B} solid #000;min-height:${P(25)};margin:${P(3)} 0 0 ${P(7)};padding-top:${P(9)};line-height:${P(15)};white-space:pre-wrap;word-wrap:break-word}
.sx{position:relative;display:flex;justify-content:center;align-items:center;height:${P(28)};margin-top:${P(11)}}.sx.g{margin-top:${P(14)}}
.sx .sl2{position:absolute;left:${P(5.6)};top:50%;transform:translateY(-35%);font-size:${P(7.7)};line-height:${P(9)}}
.sx .bx{border:${B} solid #222;box-shadow:1px 1px 0 #222;background:#f4f4f4;padding:${P(5)} ${P(21)};font-weight:bold;text-align:center;line-height:${P(12)};min-width:${P(86)}}
.np{margin:${P(3)} 0 0}.np>div{display:flex;margin-top:${P(2)}}.np>div>span:first-child{width:${P(18)};flex:none;padding-left:${P(5)}}.np>div>span:last-child{flex:1;min-width:0}
.tb{display:flex;width:${P(512)};border:${B} solid #000;height:${P(34)};margin-top:${P(10)}}.tb>div{padding:0 ${P(5)};min-width:0;overflow:hidden}.tb>div+div{border-left:${B} solid #000}
.ch{width:${P(512)};text-align:right;font-weight:bold;line-height:${P(12)};height:${P(12)};margin-top:${P(2)}}
.cu{display:inline-block;min-width:${P(85)};border-bottom:${B} solid #000;text-align:center;font-weight:normal;line-height:${P(11)}}
.sg{display:flex;align-items:flex-end}.sg>.sc{display:flex;flex-direction:column}
.sv{display:flex;align-items:flex-end;min-height:${P(16)};line-height:${P(14)};border-bottom:${B} solid #000;overflow:visible;white-space:nowrap}
.sv .in{flex:1;min-width:0;position:relative;z-index:1}
.sl{font-size:${P(7.7)};line-height:${P(9)};padding:${P(5)} 0 0 ${P(5)}}
.pos .tx{line-height:${P(17.6)}}.pos .tx.s{line-height:${P(13.6)}}.pos:not(.s) .cb{margin-top:${P(4.2)}}
.mt{display:flex;align-items:center;width:${P(512)};height:${P(28)};border-bottom:${B} solid #000;padding-left:${P(8)};margin-top:${P(2)}}.mt .b{margin-right:${P(4)};flex:none}.mt .vv{margin:0;padding:0;flex:1;min-width:0;line-height:${P(13)}}
.ind{margin-left:${P(18)}}.ind2{margin-left:${P(36)}}.fl{display:flex;align-items:flex-end;line-height:${P(13)}}.fl .u{margin-left:${P(3)}}
.dl{display:flex;margin-top:${P(2)}}.dl .sc{display:flex;flex-direction:column}
.tl{border-bottom:${B} solid #000;min-height:${P(14.4)};margin-top:${P(0.5)};padding-top:${P(1)};line-height:${P(13.5)};white-space:pre-wrap;word-wrap:break-word}.bk{min-height:${P(25)};margin-top:${P(2)};line-height:${P(15)};white-space:pre-wrap;word-wrap:break-word}
`;

const panel = () => {
  const inp = (id, l, ph = '', f = '') => `<label>${l}</label><input type="text" id="${id}"${ph ? ` placeholder="${ph}"` : ''}${f ? ` data-font="${f}"` : ''}>`;
  const row = (...c) => `<div class="row">${c.map(x => `<div>${x}</div>`).join('')}</div>`;
  const area = (id, l, r = 2) => `<label>${l}</label><textarea id="${id}" rows="${r}"></textarea>`;
  return `<h2>Header</h2>${row(inp('judge', 'Judge'), inp('caseno', 'Case No.'))}<h2>Parties</h2>${inp('pln', 'Plaintiff/Petitioner’s name', 'e.g. Jane Roe')}${area('pla', 'Plaintiff/Petitioner’s address')}${inp('dfn', 'Defendant/Respondent’s name', 'e.g. John Doe')}${area('dfa', 'Defendant/Respondent’s address')}${inp('matter', 'In the matter of', 'e.g. Paul v. Doe')}
  <h2>1. Former legal name</h2>${row(inp('ff', 'a. First'), inp('fm', 'b. Middle'), inp('fl', 'c. Last'))}
  <h2>2. Current legal name</h2>${row(inp('cf', 'a. First'), inp('cm', 'b. Middle'), inp('cl', 'c. Last'))}${row(inp('dob', 'd. Date of birth', '', 'date'), inp('pin', 'e. Personal identification number'))}
  <h2>Certification</h2>${inp('rep', 'Authorized representative (type or print)', '', 'sig')}${row(inp('od', 'Date', '', 'date'), inp('sg', 'Signature (typed)', '', 'sig'))}`;
};
const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const hdr = (P, j, c) => `<div class="hd"><div class="h1"><div class="b" style="padding-left:${P(33.5)}">STATE OF MICHIGAN</div>${globalThis.__mcSup ? '<div class="r">IN THE SUPREME COURT</div>' : '<div class="r">THE 7TH DISTRICT COURT FOR</div><div class="r">GENESEE COUNTY</div>'}</div><div class="h2">NOTICE OF LEGAL NAME CHANGE</div><div class="h3"><div><b>JUDGE</b><span class="jv">${j}</span></div><div><b>CASE NO.</b><span class="jv">${c}</span></div></div></div>`;
const cell = (l, v) => `<div class="lb">${l}</div><div class="vv">${v}</div>`;
const cbx = (on, key) => `<div class="cb"${key ? ` data-chk="${key}" title="Click to check or uncheck"` : ''}>${on ? '✓' : ''}</div>`;


function build(api) {
  const { $, P } = api, E = api.ed;
  const box = (note, title) => `<div class="sx"><div class="sl2">${note}</div><div class="bx">${title}</div></div>`;
  const u = (id, w, o = {}) => `<span class="u" style="min-width:${P(w)}">${E(id, o)}</span>`;
  const parties = `<div class="pt"><div class="pa l">${cell('Plaintiff/Petitioner’s name and address', `<div>${E('pln')}</div><div>${E('pla', { multi: true })}</div>`)}</div><div class="pv">v</div><div class="pa rr">${cell('Defendant/Respondent’s name and address', `<div>${E('dfn')}</div><div>${E('dfa', { multi: true })}</div>`)}</div></div>`;
  const row = (l, a, b, c) => `<div class="tl2" style="margin-left:${P(3)}">${l} ${u(a, 104)}<span style="margin-left:${P(14)}">b. Middle: </span>${u(b, 104)}<span style="margin-left:${P(14)}">c. Last: </span>${u(c, 104)}</div>`;
  return [{ html: hdr(P, E('judge'), E('caseno')) + parties + `<div class="mtr" style="margin-top:${P(14)};border-top:${P(0.75)} solid #000;border-bottom:${P(0.75)} solid #000;padding:${P(5)} ${P(3)}"><b>In the matter of:</b> ${E('matter')}</div>
    <div style="margin-top:${P(16)}">This form is being filed on behalf of a litigant to this action.</div>
    <div class="b" style="margin-top:${P(16)}">1. Former legal name:</div>${row('a. First:', 'ff', 'fm', 'fl')}
    <div class="b" style="margin-top:${P(26)}">2. Current legal name:</div>${row('a. First:', 'cf', 'cm', 'cl')}
    <div class="tl2" style="margin-left:${P(3)}">d. Date of birth: ${u('dob', 74)}<span style="margin-left:${P(14)}">e. Personal identification number: </span>${u('pin', 200)}</div>
    ${box('', 'CERTIFICATION')}
    <div style="margin-top:${P(16)}">The Department of State hereby provides notice that the individual identified in this filing has legally changed their name from the former legal name stated above to the current legal name stated above.</div>
    <div style="margin-top:${P(12)}">The receiving court is requested to update its records, indexes, and associated case management systems to reflect the individual’s current legal name. This notice does not alter the identity of the individual, the validity of any prior court proceedings, or the legal effect of any existing judgment, order, or other court record.</div>
    <div class="sg" style="margin-top:${P(52)};align-items:flex-start"><div class="sc" style="margin-left:${P(300)};width:${P(212)}"><div class="sv"><div class="in">${E('rep', { ph: 'Authorized representative' })}</div></div><div class="sl">Authorized representative (type or print)</div></div></div>
    <div class="sg" style="margin-top:${P(40)};align-items:flex-start"><div class="sc" style="margin-left:${P(3)};width:${P(110)}"><div class="sv"><div class="in">${E('od')}</div></div><div class="sl">Date</div></div><div class="sc" style="margin-left:${P(187)};width:${P(212)}"><div class="sv"><div class="in">${E('sg', { pre: '/s/ ' })}</div></div><div class="sl">Signature</div></div></div>` }];
}

export default {
  id: 'mc53', number: 'MC 53', title: 'Notice of Legal Name Change', footer: 'MC 53',
  css, panel: panel(), usable: U => 684 * U, build,
  fromCase: c => ({ pln: plaintiffs(c).join(', '), dfn: defendants(c).join(', '), matter: caption(c) }),
  contHeader: api => `<div class="ch">Case Number: <span class="cu">${api.ed('caseno')}</span></div>`,
  md: {
    title: 'Notice of Legal Name Change', malias: { 'plaintiff/petitioner name and address': 'pl', 'defendant/respondent name and address': 'df' },
    sections: [
      { name: 'Case', fields: [['judge', 'Judge'], ['caseno', 'Case No.'], ['pln', 'Plaintiff/Petitioner name'], ['dfn', 'Defendant/Respondent name'], ['matter', 'In the matter of']], multi: [['pla', 'Plaintiff/Petitioner address'], ['dfa', 'Defendant/Respondent address']] },
      { name: 'Former legal name', fields: [['ff', 'Former first name'], ['fm', 'Former middle name'], ['fl', 'Former last name']] },
      { name: 'Current legal name', fields: [['cf', 'Current first name'], ['cm', 'Current middle name'], ['cl', 'Current last name'], ['dob', 'Date of birth'], ['pin', 'Personal identification number']] },
      { name: 'Certification', fields: [['rep', 'Authorized representative'], ['od', 'Date'], ['sg', 'Signature']] }
    ]
  }
};