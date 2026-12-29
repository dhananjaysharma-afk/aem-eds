import { moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  [...block.children].forEach((row) => {
    const [label, body, imageCol] = [...row.children];

    // Clickable title
    const summary = document.createElement('summary');
    summary.className = 'accordion-item-label';
    summary.append(...label.childNodes);

    // Expandable body
    body.className = 'accordion-item-body';
    if (imageCol?.querySelector('picture')) {
      imageCol.className = 'accordion-item-image';
      body.append(imageCol);
    }

    // Wrap in <details> while preserving data-aue-* attributes for UE
    const details = document.createElement('details');
    moveInstrumentation(row, details);
    details.className = 'accordion-item';
    details.append(summary, body);
    row.replaceWith(details);
  });
}
