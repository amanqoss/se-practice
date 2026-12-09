import { catalogue } from './catalogue.mjs';
import { estimate } from './estimate.mjs';

const form = document.querySelector('#run-form');
const result = document.querySelector('#result');

function element(tag, value, id) {
  const node = document.createElement(tag);
  node.textContent = value;
  if (id) node.id = id;
  return node;
}

function renderCatalogue() {
  const list = document.querySelector('#stock-list');
  for (const stock of catalogue) {
    const row = document.createElement('tr');
    const code = element('th', stock.code);
    code.scope = 'row';
    row.append(code, element('td', stock.packSize ?? '—'), element('td', stock.held ? 'On hold' : 'Available'));
    list.append(row);
  }
}

function renderEstimate(outcome) {
  const status = element('span', outcome.status, 'status');
  const message = element('p', outcome.message, 'message');
  const fields = [status];
  if (outcome.status === 'ready') {
    const amounts = document.createElement('dl');
    for (const [key, label] of [['packs', 'Packs to open'], ['leftover', 'Leftover sheets']]) {
      const group = document.createElement('div');
      group.append(element('dt', label), element('dd', outcome[key], key));
      amounts.append(group);
    }
    fields.push(amounts);
  }
  result.replaceChildren(...fields, message);
}

renderCatalogue();
form.addEventListener('input', () => {
  if (result.querySelector('#status')) {
    result.replaceChildren(element('p', 'Inputs changed. Submit to update the estimate.', 'message'));
  }
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  renderEstimate(estimate(form.elements.stock.value, form.elements.sheets.value));
});

form.querySelector('#estimate').disabled = false;
result.replaceChildren(element('p', 'Enter your stock code and sheet count to see the estimate.', 'message'));
