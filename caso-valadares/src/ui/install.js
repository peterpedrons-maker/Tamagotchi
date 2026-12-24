// The invitation to install the game, shown as soon as the page opens on a phone. An iPhone has no install button for pages: the person does it from the
// Share menu, and only then does the game get the whole screen. Android and computers offer one, kept by the page head in window.__install.
import { $, el, icon, btn, tool } from './kit.js';
import { installed, pack, label } from '../handoff.js';
const KEY = 'valadares-instalar', U = navigator.userAgent, APPLE = /iPhone|iPad|iPod/.test(U) || /Macintosh/.test(U) && navigator.maxTouchPoints > 1, SAFARI = !/CriOS|FxiOS|EdgiOS|OPiOS|GSA|FBAN|FBAV|Instagram|Line\//.test(U);
const framed = (() => { try { return window.top !== window; } catch { return true; } })(), no = () => { try { return localStorage.getItem(KEY) === 'nao'; } catch { return false; } };
export const canInstall = () => !framed && !installed() && (APPLE || !!window.__install?.event);
export async function showInstall() {
  const M = $('install'); if (!M.hidden) return; const hide = () => { M.hidden = true; M.replaceChildren(); if (APPLE) label(''); };
  const app = el('div', 'homeicon', Object.assign(el('img'), { src: './icone-192.png', alt: '' }), el('span', '', 'Pocketful')), step = (pict, ...t) => el('li', '', el('i', '', pict), el('p', '', ...t)), b = t => el('b', '', t);
  const list = APPLE ? el('ol', 'steps', step(icon('share'), 'Toque em ', b('Compartilhar'), '. Não apareceu? Toque antes em ', b('•••'), '.'), step(icon('addhome'), 'Escolha ', b('Adicionar à Tela de Início'), ' (às vezes em “Ver mais”).'), step(icon('check'), 'Toque em ', b('Adicionar'), ' e abra pelo ícone novo.')) : null;
  const never = Object.assign(el('input'), { type: 'checkbox', id: 'instNever' }), lab = el('label', 'never', never, el('span', '', 'Não mostrar de novo')); never.checked = no(); never.addEventListener('change', () => { try { never.checked ? localStorage.setItem(KEY, 'nao') : localStorage.removeItem(KEY); } catch { /* private window */ } });
  const go = APPLE ? null : btn('Instalar', async () => { const e = window.__install.event; window.__install.event = null; hide(); try { await e.prompt(); } catch { /* the browser said no */ } }, 'go', 'cell');
  const box = el('div', 'window', el('header', '', el('h2', '', 'Tela cheia'), tool('close', 'Fechar', hide, 'close')), el('div', 'body inst', app, el('div', 'txt', el('p', 'lead', APPLE ? 'Instale o jogo para tirar as barras do navegador.' : 'Instale o jogo para abrir direto pelo ícone, sem as barras do navegador.'), list, APPLE && !SAFARI ? el('p', 'fine', 'Não achou a opção? Abra este endereço no Safari.') : null), el('div', 'opts', go, btn('Jogar no navegador', hide, go ? 'half' : ''), lab)));
  M.replaceChildren(box); M.hidden = false; if (matchMedia('(pointer:fine)').matches) box.querySelector('.btn').focus({ preventScroll: true }); if (APPLE) { const t = await pack(); if (t && !M.hidden) label(t); }
}
export function invite() { if (no()) return; if (canInstall()) return void showInstall(); if (!APPLE && !framed && !installed() && matchMedia('(pointer:coarse)').matches) window.__install && (window.__install.then = () => { if ($('load') && !$('load').hidden || $('title') && $('title').classList.contains('wait')) showInstall(); }); }
addEventListener('appinstalled', () => { const M = $('install'); M.hidden = true; M.replaceChildren(); });
