const products = [
  { name: 'Premium Maize', type: 'Grain', description: 'High-quality corn selected for consistent quality and broad agricultural and industrial use.', points: ['Carefully selected kernels', 'Suitable for feed and processing', 'Bulk supply enquiries welcome'] },
  { name: 'Kurnool Sona Masuri', type: 'Paddy & rice', description: 'A premium rice variety valued for its delicate aroma, excellent taste and dependable cooking quality.', points: ['A trusted everyday rice', 'Known for aroma and texture', 'Suitable for retail and hospitality'] },
  { name: 'Foxtail Millet', type: 'Millet', description: 'A wholesome heritage grain for modern, health-conscious kitchens.', points: ['Naturally nutrient-rich', 'A versatile pantry grain', 'Ideal for bulk and specialty orders'] },
  { name: 'Black Gram', type: 'Pulse', description: 'Premium black gram with the hearty flavour and quality expected for traditional recipes.', points: ['Protein-rich pulse', 'Perfect for idli, dosa and dal', 'Quality-selected lots'] },
  { name: 'Bengal Gram', type: 'Pulse', description: 'Wholesome Bengal gram, chosen for its flavour, protein and fibre.', points: ['Kitchen staple', 'Good source of protein and fibre', 'Available for bulk orders'] },
  { name: 'Red Gram', type: 'Pulse', description: 'A beloved household pulse with a dependable everyday quality.', points: ['Excellent cooking quality', 'A traditional pantry essential', 'Enquire for quantity and availability'] },
  { name: 'Jowar', type: 'Grain', description: 'Nutritious sorghum for classic recipes and contemporary, gluten-conscious cooking.', points: ['Naturally gluten-free grain', 'Nutrient-rich staple', 'Versatile culinary use'] },
  { name: 'Sesame Seed', type: 'Oil seed', description: 'Quality sesame seeds with a rich natural character for culinary and commercial applications.', points: ['Naturally rich in nutrients', 'Culinary and oil applications', 'Bulk quantities available'] },
  { name: 'Rashtika Tobacco', type: 'Specialty crop', description: 'Rashtika variety tobacco grown for commercial requirements.', points: ['Specialty cultivation', 'Commercial applications', 'Speak with the farm team for details'] }
];

const whatsappNumber = '919390031013';
const whatsappUrl = (message) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
const grid = document.querySelector('#product-grid');
const dialog = document.querySelector('#product-dialog');

grid.innerHTML = products.map((product, index) => `
  <article class="product-card" data-product="${index}" tabindex="0" role="button" aria-label="View details for ${product.name}">
    <span class="product-index">0${index + 1}</span>
    <h3>${product.name}</h3>
    <span class="product-meta">${product.type}</span>
    <span class="product-arrow" aria-hidden="true">↗</span>
  </article>`).join('');

function openProduct(index) {
  const product = products[index];
  document.querySelector('#dialog-type').textContent = product.type;
  document.querySelector('#dialog-title').textContent = product.name;
  document.querySelector('#dialog-description').textContent = product.description;
  document.querySelector('#dialog-points').innerHTML = product.points.map(point => `<li>${point}</li>`).join('');
  const quoteLink = document.querySelector('#dialog-whatsapp');
  quoteLink.href = whatsappUrl(`Hello KGR Agro Farms, I would like to enquire about ${product.name}.`);
  dialog.showModal();
}

grid.addEventListener('click', (event) => { const card = event.target.closest('.product-card'); if (card) openProduct(card.dataset.product); });
grid.addEventListener('keydown', (event) => { if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.product-card')) { event.preventDefault(); openProduct(event.target.dataset.product); } });
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

document.querySelectorAll('[data-whatsapp]').forEach(link => { link.href = whatsappUrl(link.dataset.whatsapp); link.target = '_blank'; link.rel = 'noreferrer'; });
document.querySelector('#year').textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
menuButton.addEventListener('click', () => { const expanded = menuButton.getAttribute('aria-expanded') === 'true'; menuButton.setAttribute('aria-expanded', String(!expanded)); nav.classList.toggle('open', !expanded); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); }));
