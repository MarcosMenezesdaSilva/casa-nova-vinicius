-- Alexa + lâmpadas na Sala, já reservada pro Marcos e o Brayan. Cole no SQL Editor e clique em Run.
insert into public.itens (id, room, ordem, icon, name, sub, idea, min, max, tip, picks)
select 'alexa', 'sala', coalesce(max(ordem), 0) + 10, 'i-alexa', 'Alexa com lâmpadas inteligentes', 'Echo Show 5 e 2 lâmpadas pra acender a casa pela voz', true, 749, 749,
  'As lâmpadas são Wi-Fi e conectam direto na Alexa: dá pra acender, apagar e mudar a cor pela voz ou pelo app.',
  '[{"l":"Echo Show 5 (geração mais recente), com tela","q":"echo show 5","p":0,"loja":"Amazon","ml":"https://www.amazon.com.br/s?k=echo+show+5","img":"944682-MLB111701372277_052026-E--amazon-echo-show-5-3a-geracao-com-alexa-original.webp"},{"l":"2 lâmpadas smart Intelbras EWS 410, 16 milhões de cores","q":"lâmpada smart intelbras ews 410","p":0,"loja":"Amazon","ml":"https://www.amazon.com.br/s?k=intelbras+ews+410","img":"923586-MLA99504165032_112025-E.webp"}]'::jsonb
from public.itens where room = 'sala'
on conflict (id) do nothing;

insert into public.escolhas (item_id, nome, origem)
values ('alexa', 'Marcos e Brayan', 'admin')
on conflict (item_id) do nothing;
