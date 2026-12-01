// Builds a table of contents for posts that have section headings.
(() => {
  const article = document.querySelector('.blog-page article');
  const flow = article && article.querySelector('.article-flow');
  if (!flow) return;
  const heads = [...flow.querySelectorAll('.post-body > h2')];
  if (heads.length < 3) return;
  const nav = document.createElement('nav');
  nav.className = 'post-toc';
  nav.setAttribute('aria-label', 'Contents');
  const label = document.createElement('p');
  label.className = 'post-toc-label';
  label.textContent = 'Contents';
  const list = document.createElement('ol');
  const links = heads.map((h, i) => {
    if (!h.id) h.id = 'section-' + (i + 1);
    const full = h.textContent.trim();
    const cut = full.indexOf(': ');
    const a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = cut > 0 ? full.slice(0, cut) : full;
    a.title = full;
    const li = document.createElement('li');
    li.appendChild(a);
    list.appendChild(li);
    return a;
  });
  nav.append(label, list);
  article.insertBefore(nav, flow);
  article.classList.add('has-toc');
  // Mark the section being read.
  const mark = () => {
    let current = 0;
    heads.forEach((h, i) => { if (h.getBoundingClientRect().top < 140) current = i; });
    links.forEach((a, i) => a.classList.toggle('is-current', i === current));
  };
  mark();
  addEventListener('scroll', mark, { passive: true });
})();
