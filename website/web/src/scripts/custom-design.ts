// Custom design brief builder. Nothing is stored on the site: the form only prepares a
// WhatsApp or email message. A stone chosen on a stone page arrives as ?stone=D-10234.
import { customMessage, customSubject, type CustomBrief } from '../lib/custom-message';
import { emailLink, whatsappLink } from '../lib/enquiry';
import { money } from '../lib/format';
import { stoneName, stonePath, type Stone } from '../lib/stones';
import { applyCurrency } from './client';

const form = document.querySelector<HTMLFormElement>('#custom-brief');
if (form) {
  const wa = form.querySelector<HTMLAnchorElement>('#custom-wa')!;
  const mail = form.querySelector<HTMLAnchorElement>('#custom-email')!;
  const preview = form.querySelector<HTMLElement>('#custom-message')!;
  const stoneInput = form.querySelector<HTMLInputElement>('input[name="stone"]')!;
  const stoneCard = document.querySelector<HTMLElement>('#chosen-stone');
  const field = (name: string) =>
    form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
  const read = (name: string) => field(name)?.value ?? '';

  const update = () => {
    const brief: CustomBrief = {
      piece: read('piece'),
      metal: read('metal'),
      name: read('name'),
      email: read('email'),
      phone: read('phone'),
      country: read('country'),
      stone: read('stone'),
      stoneSize: read('stoneSize'),
      size: read('size'),
      budget: read('budget'),
      date: read('date'),
      idea: read('idea'),
    };
    const message = customMessage(brief);
    wa.href = whatsappLink(message);
    mail.href = emailLink(customSubject(brief), message);
    preview.textContent = message;
  };

  // Pre-fill the stone from the address and show its details.
  const fromUrl = new URLSearchParams(location.search).get('stone');
  if (fromUrl && /^[A-Za-z0-9-]{1,20}$/.test(fromUrl)) {
    stoneInput.value = fromUrl;
    fetch('/laboratory-grown-diamonds/stones.json')
      .then((r) => r.json() as Promise<Stone[]>)
      .then((stones) => {
        const stone = stones.find((s) => s.id === fromUrl);
        if (!stone || !stoneCard) return;
        const price = stone.priceUsd === null ? 'Price on request' : `<span data-usd="${stone.priceUsd}">${money(stone.priceUsd, 'USD')}</span>`;
        stoneCard.querySelector('[data-stone-name]')!.textContent = `${stone.id} · ${stoneName(stone)}`;
        stoneCard.querySelector('[data-stone-meta]')!.innerHTML = `${stone.colour} color · ${stone.clarity} clarity · IGI ${stone.reportNo} · ${price}`;
        stoneCard.querySelector<HTMLAnchorElement>('[data-stone-link]')!.href = stonePath(stone);
        stoneCard.hidden = false;
        applyCurrency(stoneCard);
      })
      .catch(() => {
        /* The stock number is still in the message even if the details can't load. */
      });
  }

  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', (event) => event.preventDefault());
  update();
}
