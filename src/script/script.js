// util
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const toast = (msg) => { const t = $('#toast'); t.textContent = msg; t.style.display = 'block'; setTimeout(() => t.style.display = 'none', 2600); };

// ano automático
$('#year').textContent = new Date().getFullYear();

// navegação
const openMenu = $('#openMenu');
const mobile = $('#mobile');
const closeMenu = $('#closeMenu');
const linksMobile = $$('#mobile a');

openMenu?.addEventListener('click', () => {
    mobile.style.display = 'block';
    openMenu.setAttribute('aria-expanded', 'true');
    mobile.setAttribute('aria-hidden', 'false');
});
closeMenu?.addEventListener('click', () => {
    mobile.style.display = 'none';
    openMenu.setAttribute('aria-expanded', 'false');
    mobile.setAttribute('aria-hidden', 'true');
});
linksMobile.forEach(a => a.addEventListener('click', () => closeMenu.click()));

// rolar para áreas
$('#scrollAreas')?.addEventListener('click', () => {
    document.getElementById('areas').scrollIntoView({ behavior: 'smooth' });
});

// botão back to top
const back = $('#backtop');
window.addEventListener('scroll', () => {
    back.style.display = window.scrollY > 500 ? 'grid' : 'none';
});
back.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// modal agenda
const dialog = $('#modalAgenda');
$('#btnAgendar')?.addEventListener('click', () => dialog.showModal());
$('#btnAgendar2')?.addEventListener('click', () => dialog.showModal());

// envio formulário contato (demo)
$('#formContato')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = $('#nome').value.trim();
    const email = $('#email').value.trim();
    const mensagem = $('#mensagem').value.trim();
    if (!nome || !email || !mensagem) { toast('Preencha os campos obrigatórios.'); return; }
    toast('Mensagem enviada! Retornaremos em breve.');
    e.target.reset();
});

// envio agendamento (demo)
$('#agendarEnviar')?.addEventListener('click', (e) => {
    e.preventDefault();
    const campos = ['#ag-nome', '#ag-email', '#ag-area', '#ag-data', '#ag-msg'].map(s => $(s).value.trim());
    if (campos.some(v => !v)) { toast('Preencha todos os campos para agendar.'); return; }
    toast('Solicitação de consulta enviada!');
    dialog.close();
});

// acessibilidade menor: focos visíveis
const style = document.createElement('style');
style.textContent = `:focus{outline:2px solid var(--brand-2); outline-offset:3px}`;
document.head.appendChild(style);