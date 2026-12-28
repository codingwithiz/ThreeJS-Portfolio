import { RO, $, $$, T, sleep, anim, popIn, fadeUp, shake, stamp, ghost, gchip, tween } from './util.js';
import { D } from './data.js';
import { defMachine } from './core.js';

/* Maxis agents · the relay. The shape is the real one: a master step decides who runs next, five agents do one job each. They read the
   business documents on a case, compare them with the data logged through the API, and the CRM is updated.
   Both documents and every value are made up. No real document, prompt or internal name is on this page. */
{
  const M = D.maxis, KINDS = [['clean', 'Clean case'], ['smudge', 'Smudged scan'], ['mismatch', 'Names don’t match']];
  let ui, API, at = -1;

  const spot = i => { const a = (i < 0 ? ui.hub : $('i', ui.st[i])).getBoundingClientRect(), r = ui.rail.getBoundingClientRect(); const k = i < 0 ? 0 : 15; return [a.left + a.width / 2 - r.left + k, a.top + a.height / 2 - r.top - k]; };
  function place(i) { at = i; const [x, y] = spot(i); ui.tok.style.left = x + 'px'; ui.tok.style.top = y + 'px'; }
  async function hop(i) {   // the case travels: it sits at its new place and animates in from the old one
    const [x0, y0] = spot(at); place(i); const [x1, y1] = spot(i), dx = x0 - x1, dy = y0 - y1;
    await anim(ui.tok, [{ transform: `translate(${dx}px,${dy}px)` }, { transform: `translate(${dx / 2}px,${dy / 2 - 16}px) scale(1.35)`, offset: .5 }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.45,0,.3,1)' });
  }
  function setRace(min) {
    ui.ai.style.setProperty('--f', (Math.min(min, 5) / 30).toFixed(4)); ui.me.style.setProperty('--f', (min / 30).toFixed(4));
    ui.ai.classList.toggle('done', min >= 5); ui.me.classList.toggle('done', min >= 30);
    ui.clock.textContent = Math.round(min);
  }
  function clear(kind) {
    ui.pick.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === kind));
    ui.st.forEach(s => { s.className = ''; }); ui.checks.forEach(c => { c.className = ''; });
    ui.docs.forEach(d => { d.className = 'mx-doc scan'; }); ui.stamps.forEach(s => { s.hidden = true; }); ui.rej.hidden = ui.chute.hidden = true;
    ui.dd[0][2].classList.toggle('smudge', kind === 'smudge');
    ui.rows.forEach((r, k) => { r.className = 'mx-r'; $('.d', r).textContent = ''; $('.c', r).textContent = logged(kind, k); });
    crm('Waiting for documents', '');
    place(-1);
  }
  const value = k => { const [, d, line] = M.fields[k]; return M.docs[d].fields[line][1]; };
  const logged = (kind, k) => M.api[kind]?.[M.fields[k][0]] ?? value(k);
  function crm(status, cls, note = 'Opened through the API. The agents have not read anything yet.') { ui.crm.className = 'mx-crm ' + cls; ui.crmS.textContent = status; ui.crmN.textContent = note; }

  /* one case through the relay. quiet = paint the finished picture without talking or counting */
  async function play(kind, quiet) {
    const say = t => { if (!quiet) API.say(t); };
    const go = async (i, t) => { await hop(i); ui.st[i].className = 'on'; say(t); };
    const pass = async i => { ui.st[i].className = 'ok'; await hop(-1); };
    const fail = async (i, d, why) => {
      ui.st[i].className = 'no'; shake(ui.st[i]); await hop(-1);
      ui.st.slice(i + 1).forEach(s => { s.className = 'rest'; });
      ui.why.textContent = why; ui.chute.hidden = false;
      ui.docs[d].append(ui.rej); ui.rej.hidden = false; stamp(ui.rej);
      crm('Needs a person', 'no', 'Nothing was changed. The reason is on the case.');
      await ghost(gchip('the case', 'g-mx'), ui.docs[d], ui.chute, { size: false, scale: 1 });
      fadeUp(ui.chute);
      say('The master step stops the relay and hands the case to a person. ' + why);
    };
    clear(kind);
    say('A case arrives with two documents, an SSM company profile and a letter of authorisation.'); await sleep(900);

    await go(0, 'Convert: every page becomes an image the model can read.');
    ui.docs.forEach(d => d.classList.remove('scan'));
    await Promise.all(ui.beams.map((b, i) => anim(b, [{ top: '0%', opacity: 1 }, { top: '100%', opacity: 1 }], { duration: 760, delay: i * 180, easing: 'linear' })));
    await pass(0);

    await go(1, 'Classify: which document is which?');
    for (let d = 0; d < 2; d++) {
      ui.stamps[d].hidden = false;
      for (let k = 0; k < 6; k++) { ui.stamps[d].textContent = ['LOA', 'SSM', '?'][k % 3]; await sleep(80); }
      ui.stamps[d].textContent = M.docs[d].kind; await stamp(ui.stamps[d]);
    }
    await pass(1);

    await go(2, 'Validate: are they complete, readable and signed?');
    for (let k = 0; k < 3; k++) {
      const bad = kind === 'smudge' && k === 1;
      ui.checks[k].className = 'chk'; await sleep(280);
      ui.checks[k].className = bad ? 'no' : 'ok'; popIn($('i', ui.checks[k]), { duration: 220 });
      if (bad) return fail(2, 0, 'The address on the SSM profile is smudged and cannot be read.');
    }
    await pass(2);

    await go(3, 'Extract: pull the fields the case needs out of both documents.');
    await Promise.all(M.fields.map(([, d, line], k) => {
      const cell = $('.d', ui.rows[k]), v = value(k);
      return ghost(gchip(v, 'g-mx'), ui.dd[d][line], cell, { size: false, scale: 1, duration: 460, delay: k * 150 }).then(() => { cell.textContent = v; popIn(cell, { duration: 200 }); });
    }));
    await pass(3);

    await go(4, 'Compare: do the documents agree with what was logged through the API?');
    for (let k = 0; k < M.fields.length; k++) {
      const same = value(k) === logged(kind, k), r = ui.rows[k];
      r.className = 'mx-r chk'; await sleep(320);
      r.className = 'mx-r ' + (same ? 'ok' : 'no');
      if (!same) return fail(4, M.fields[k][1], 'The person on the letter is not the person logged through the API.');
    }
    await pass(4);

    await go(5, 'Everything agrees, so the case in the CRM is updated.');
    crm('Documents verified', 'ok', 'SSM and LOA match the API data on all four fields.'); await popIn(ui.crmS, { duration: 320 });
    ui.st[5].className = 'ok'; await hop(-1);
    say('Done: the CRM is updated, with the reason on the case.');
    return true;
  }
  /* the resting picture is a finished clean case. Under turbo every wait in play() is a microtask, so this settles before anything paints. */
  async function rest() { T.turbo = true; await play('clean', true); setRace(30); T.turbo = false; }

  defMachine('maxis', {
    build(api) {
      API = api;
      const sheet = d => `<div class="mx-doc scan">
            <p class="mx-dh">${d.title} <b class="mx-stamp" hidden></b><span>made-up sample</span></p>
            <dl>${d.fields.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
            ${d.signed ? '<div class="mx-sig"><svg viewBox="0 0 120 30" aria-hidden="true"><path d="M4 22c8-14 14-16 18-6s6 10 12-2 10-10 14 0 8 8 14-4 12-6 18 4 10 4 22-6"/></svg><span>Signature</span></div>' : ''}
            <i class="mx-beam"></i>
          </div>`;
      api.board.innerHTML = `<div class="mx">
        <div class="mx-pick"><p class="lab">Send a case <span>three made-up samples</span></p>
          <div>${KINDS.map(([k, n]) => `<button class="btn sm quiet" type="button" data-k="${k}" aria-pressed="false">${n}</button>`).join('')}</div></div>
        <div class="mx-rail">
          <div class="mx-master"><i class="mx-hub"></i><b>Master step</b><span>Step Functions decides who runs next</span></div>
          <ol class="mx-stations">${M.stations.map(([n, d], i) => `<li><i>${i < 5 ? i + 1 : '✓'}</i><b>${n}</b><span>${d}</span></li>`).join('')}</ol>
          <b class="mx-token" aria-hidden="true"></b>
        </div>
        <div class="mx-desk">
          <div class="mx-docs"><p class="lab">On the case <span>two documents</span></p>${M.docs.map(sheet).join('')}
            <ul class="mx-checks">${M.checks.map(c => `<li><i></i>${c}</li>`).join('')}</ul></div>
          <div class="mx-side"><p class="lab">What the agents compare <span>sample values</span></p>
            <div class="mx-rows"><div class="mx-rh"><span>Read from the documents</span><span>Logged through the API</span></div>
              ${M.fields.map(([k, d]) => `<div class="mx-r"><b>${k} <u>${M.docs[d].kind}</u></b><span class="d"></span><span class="c"></span><i></i></div>`).join('')}</div>
            <div class="mx-chute" hidden><b>A person takes it from here</b><p class="mx-why"></p></div>
            <div class="mx-crm"><p class="lab">CRM <span>sample case</span></p><b class="mx-crms"></b><p class="mx-crmn"></p></div>
          </div>
        </div>
        <div class="mx-race"><p class="lab">The same case, two ways <span>minute <b class="mx-clock">30</b> of 30</span></p>
          <div class="mx-lane l-ai"><b>Agents</b><div class="trk"><i></i><u></u></div><span>about 5 min</span></div>
          <div class="mx-lane l-me"><b>By hand</b><div class="trk"><i></i></div><span>about 30 min</span></div>
          <div class="mx-axis" aria-hidden="true">${[0, 5, 10, 15, 20, 25, 30].map(n => `<span>${n}</span>`).join('')}</div>
        </div>
      </div>`;
      const b = api.board;
      const rej = document.createElement('span'); rej.className = 'mx-rej'; rej.textContent = 'Needs a person'; rej.hidden = true;
      ui = { pick: $$('.mx-pick button', b), rail: $('.mx-rail', b), hub: $('.mx-hub', b), st: $$('.mx-stations li', b), tok: $('.mx-token', b), rej,
        docs: $$('.mx-doc', b), dd: $$('.mx-doc', b).map(d => $$('dd', d)), beams: $$('.mx-beam', b), stamps: $$('.mx-stamp', b),
        checks: $$('.mx-checks li', b), rows: $$('.mx-r', b), chute: $('.mx-chute', b), why: $('.mx-why', b), crm: $('.mx-crm', b), crmS: $('.mx-crms', b), crmN: $('.mx-crmn', b),
        ai: $('.l-ai', b), me: $('.l-me', b), clock: $('.mx-clock', b) };
      this.ready = rest();
      RO(() => place(at)).observe(ui.rail);
      if (document.fonts) document.fonts.ready.then(() => place(at));
      ui.pick.forEach(x => x.addEventListener('click', () => api.act(() => play(x.dataset.k))));
    },
    reset() { return rest(); },
    async run(api) {
      setRace(0);
      await play('clean'); await sleep(600);
      api.say('By hand the same case takes about 30 minutes. With the agents, about 5.');
      await tween(3400, t => setRace(t * 30));
      api.say('Now break it: send the smudged scan or the names that don’t match, and the relay hands the case to a person.');
    },
  });
}
