// Itens da lista. Usado pelo site e pelo portal do Vini e da Isadora.
window.CASA = (() => {
const NOME = 'Vinicius';
const ZAP_VINI = '5511954521168';
const ROOMS = [
  {id:'cozinha', name:'Cozinha', art:'a', icon:'i-cafe'},
  {id:'sala', name:'Sala', art:'a', icon:'i-luminaria'},
  {id:'quartos', name:'Quartos', art:'os', icon:'i-cama'},
  {id:'banheiro', name:'Banheiro', art:'o', icon:'i-armario'}
];
const ITEMS = [
  {id:'tacas', room:'cozinha', icon:'i-tacas', name:'Copos e taças', sub:'Pro dia a dia e pra receber visita', min:35, max:150,
   tip:'Um jogo de copos pro dia a dia e um de taças pra receber resolve. Seis unidades é o padrão; cristal sem chumbo costuma ir na lava-louças. Dá pra duas pessoas dividirem: uma dá os copos, outra as taças.',
   picks:[
    {l:'Copos Oca Nadir 400 ml, 6 un.', q:'jogo 6 copos oca nadir', p:44, ml:'https://www.mercadolivre.com.br/jogo-6-copos-agua-suco-oca-nadir-400ml-vidro-transparente-drinks-mesa-posta/p/MLB24204730', img:'721944-MLA95933906635_102025-E.webp'},
    {l:'Copo americano Nadir 190 ml, kit 24 un.', q:'kit copo americano nadir', p:38, ml:'https://www.mercadolivre.com.br/copo-americano-copo-nadir-kit-24-unidades-190ml/p/MLB23246066', img:'925975-MLA117751158469_092026-E.webp'},
    {l:'Copos baixos de cristal Bohemia Kate 300 ml, 6 un.', q:'jogo 6 copos cristal bohemia', p:145, ml:'https://www.mercadolivre.com.br/jogo-6-copos-cristal-bohemia-kate-whisky-300ml-elegante/up/MLBU4670922089', img:'945627-MLB114612538702_082026-E--jogo-6-copos-cristal-bohemia-kate-whisky-300ml-elegante.webp'},
    {l:'Taças de cristal Bohemia Ardea 540 ml, 6 un.', q:'jogo 6 taças cristal bohemia vinho', p:114, ml:'https://www.mercadolivre.com.br/jogo-6-tacas-cristal-bohemia-agua-vinho-540ml-linha-ardea/p/MLB25450721', img:'760154-MLA99492506990_112025-E.webp'},
    {l:'Taças de vidro Nadir Barone 490 ml, 6 un.', q:'jogo 6 taças vidro água vinho', p:75, ml:'https://www.mercadolivre.com.br/jogo-6-tacas-de-vidro-vinhoagua-490ml-nadir-figueiredo-barone/p/MLB23597116', img:'668259-MLA96125061659_102025-E.webp'}]},
  {id:'panos', room:'cozinha', icon:'i-panos', name:'Panos de prato', min:25, max:60,
   tip:'Kits de 5 a 10 peças rendem mais. Algodão seca melhor a louça; microfibra seca rápido no varal.',
   picks:[
    {l:'Kit 10 panos de prato de algodão', q:'kit pano de prato algodão', p:24, ml:'https://www.mercadolivre.com.br/kit-10-panos-de-prato-estampado-cozinha-branco-algodao-copa/p/MLB23942853', img:'890120-MLA120884810236_112026-E.webp'},
    {l:'Kit 3 panos atoalhados Döhler', q:'kit pano de prato atoalhado dohler', p:36, ml:'https://www.mercadolivre.com.br/kit-3-panos-de-prato-atoalhado-atacado-dohler-felpudo-pia-cor-menu/p/MLB47408447', img:'893843-MLA119247958070_112026-E.webp'},
    {l:'Kit 10 panos de microfibra 35x55', q:'kit pano de prato microfibra', p:39, ml:'https://www.mercadolivre.com.br/kit-10-toalha-de-prato-de-microfibra-35x55-toalha-de-copa/up/MLBU3332986630', img:'801120-MLB88562948410_072025-E--kit-10-toalha-de-prato-de-microfibra-35x55-toalha-de-copa.webp'}]},
  {id:'sal', room:'cozinha', icon:'i-sal', name:'Saleiro e açucareiro', min:30, max:80,
   tip:'Vidro com tampa de inox combina com qualquer cozinha. Um kit que já vem com os dois resolve de uma vez.',
   picks:[
    {l:'Kit saleiro e açucareiro de vidro com suporte', q:'kit saleiro açucareiro vidro', p:69, ml:'https://www.mercadolivre.com.br/kit-saleiro-e-acucareiro-de-vidro-com-tampa-colher-e-suporte/up/MLBU6055313944', img:'672426-MLB120636196994_112026-E--kit-saleiro-e-acucareiro-de-vidro-com-tampa-colher-e-suporte.webp'},
    {l:'Açucareiro inox com tampa de vidro', q:'açucareiro vidro tampa inox', p:37, ml:'https://www.mercadolivre.com.br/acucareiro-com-colher-em-aco-inox-e-tampa-de-vidro-260ml/up/MLBU3435928038', img:'780347-MLB92479523646_092025-E--acucareiro-com-colher-em-aco-inox-e-tampa-de-vidro-260ml.webp'},
    {l:'Saleiro de cerâmica com tampa de bambu', q:'saleiro porta sal cerâmica com tampa', p:30, ml:'https://www.mercadolivre.com.br/saleiro-de-ceramica-branco-300ml-com-tampa-articulada-de-bambu-e-colher-porta-sal-tempero-cozinha/p/MLB83583855', img:'638672-MLA122236789019_112026-E.webp'}]},
  {id:'travessas', room:'cozinha', icon:'i-travessas', name:'Jogo de travessas', sub:'Alumínio e vidro', min:60, max:200,
   tip:'Ele pediu dos dois materiais: vidro vai ao forno, ao micro-ondas e à mesa; alumínio é pra assados e bolos. Dá pra duas pessoas dividirem.',
   picks:[
    {l:'Conjunto Marinex 6 peças de vidro com tampa', q:'conjunto assadeiras marinex vidro com tampa', p:139, ml:'https://www.mercadolivre.com.br/conjunto-assadeiras-6-pecas-de-vidro-com-tampa-cinza-marinex/p/MLB28025230', img:'680923-MLA99452904082_112025-E.webp'},
    {l:'Par de travessas Marinex retangulares', q:'conjunto travessas refratárias marinex', p:59, ml:'https://www.mercadolivre.com.br/conjunto-2-assadeiras-travessas-vidro-marinex-retangular/up/MLBU1419615172', img:'826369-MLB48285092921_112021-E--conjunto-2-assadeiras-travessas-vidro-marinex-retangular.webp'},
    {l:'Assadeiras de alumínio Tramontina, 3 peças', q:'jogo assadeiras alumínio tramontina', p:157, ml:'https://www.mercadolivre.com.br/jogo-de-assadeiras-brasil-em-aluminio-com-revestimento-antiaderente-starflon-max-3-pecas-cor-grafite-tramontina/p/MLB27670124', img:'908696-MLA95835439355_102025-E.webp'}]},
  {id:'cafe', room:'cozinha', icon:'i-cafe', name:'Cafeteira', min:90, max:280,
   tip:'Confirme no grupo a voltagem do apê (110 ou 220 V) antes de comprar. Timer e corta-pingo valem a diferença.',
   picks:[
    {l:'Oster OCAF550 programável', q:'cafeteira oster ocaf550 programável', p:274, ml:'https://www.mercadolivre.com.br/cafeteira-programavel-oster-ocaf550-para-cafe-coado-com-display-digital-e-sabor-intenso/p/MLB59774653', img:'641269-MLA117754451259_092026-E.webp'},
    {l:'Mondial Dolce Arome', q:'cafeteira mondial dolce arome', p:91, ml:'https://www.mercadolivre.com.br/cafeteira-eletrica-dolce-arome-mondial-550w-c-30-18x-fb/p/MLB18716121', img:'777003-MLA99397735744_112025-E.webp'},
    {l:'Philco PCF40D com jarra inox', q:'cafeteira philco jarra inox', p:229, ml:'https://www.mercadolivre.com.br/cafeteira-philco-40-cafezinhos-16l-jarra-em-inox-pcf40d-preto/p/MLB49675361', img:'709341-MLA100072893419_122025-E.webp'}]},
  {id:'escorredor', room:'cozinha', icon:'i-escorredor', name:'Escorredor de louça', min:70, max:200,
   tip:'Pra um casal, 12 a 16 pratos dá conta. Vale perguntar se cabe na bancada ou se precisa ser de pendurar.',
   picks:[
    {l:'Brinox Suprema inox, 16 pratos', q:'escorredor brinox suprema 16 pratos', p:177, ml:'https://www.mercadolivre.com.br/escorredor-de-loucas-16-pratos-brinox-suprema-aco-inox-preto-preto/p/MLB22775198', img:'938541-MLA96423877007_102025-E.webp'},
    {l:'Inox 2 andares com bandeja', q:'escorredor louça inox 2 andares bandeja', p:119, ml:'https://www.mercadolivre.com.br/escorredor-de-louca-2-andares-aco-inox-organizador-de-pia-com-dreno-bandeja-porta-copos-talheres/p/MLB80045577', img:'674078-MLA118422186731_092026-E.webp'},
    {l:'Arthi Fantastik cromado', q:'escorredor louça arthi fantastik', p:78, ml:'https://www.mercadolivre.com.br/escorredor-de-louca-fantastik-cromado-arthi/p/MLB23619234', img:'851074-MLA93091489300_092025-E.webp'}]},
  {id:'lava', room:'cozinha', icon:'i-lava', name:'Lava-louças', idea:true, sub:'Boa pra vaquinha', min:1600, max:3000,
   tip:'Não estava na lista dele, então vale combinar antes. Confira se cabe na bancada ou no gabinete, a voltagem do apê e se tem ponto de água perto da pia. Pra um casal, 8 serviços dá conta.',
   picks:[
    {l:'Brastemp 8 serviços inox BLF08BS', q:'lava louças brastemp 8 serviços', p:1672, ml:'https://www.mercadolivre.com.br/lava-loucas-brastemp-8-servicos-inox-blf08bs/p/MLB19628776', img:'820519-MLA99529786356_122025-E.webp'},
    {l:'Midea 8 serviços DWA08S2 (220 V)', q:'lava louças midea 8 serviços', p:1997, ml:'https://www.mercadolivre.com.br/lava-loucas-midea-8-servicos-cinza-dwa08s2-220-volts/p/MLB19820244', img:'972989-MLA99969943689_112025-E.webp'},
    {l:'Brastemp 14 serviços com Smart Sensor', q:'lava louças brastemp 14 serviços smart sensor', p:2939, ml:'https://www.mercadolivre.com.br/lava-loucas-brastemp-14-servicos-branca-com-smart-sensor-blf60ab/p/MLB48358804', img:'763986-MLA99502281026_112025-E.webp'}]},
  {id:'manta', room:'sala', icon:'i-manta', name:'Manta e almofadas', idea:true, min:35, max:120,
   tip:'Manta no braço do sofá e capas de almofada mudam a cara da sala gastando pouco. Tons neutros combinam com quase tudo.',
   picks:[
    {l:'Manta de tricô Siena 150 × 100 cm', q:'manta sofá tricô', p:69, ml:'https://produto.mercadolivre.com.br/MLB-5571658790-manta-de-trico-sofa-poltrona-150x100cm-siena-decorativa-_JM', img:'932403-MLB93499721402_102025-E-manta-de-trico-sofa-poltrona-150x100cm-siena-decorativa.webp'},
    {l:'Kit 4 capas de almofada de linho 45 × 45', q:'kit 4 capas almofada linho 45x45', p:78, ml:'https://produto.mercadolivre.com.br/MLB-5776009376-kit-4-capas-almofada-sofisticada-45x45-linho-essencia-ziper-_JM', img:'801894-MLB117853537166_102026-E-kit-4-capas-almofada-sofisticada-45x45-linho-essencia-ziper.webp'},
    {l:'Manta de microfibra soft, tamanho casal', q:'manta microfibra sofá casal', p:34, ml:'https://www.mercadolivre.com.br/cobertor-casal-poa-manta-luxo-toque-macio-microfibra-soft-confort-sofa-cama-sofisticado-cor-caqui/p/MLB69439055', img:'991294-MLA110578591850_052026-E.webp'}]},
  {id:'luminaria', room:'sala', icon:'i-luminaria', name:'Luminária de chão', idea:true, min:110, max:210,
   tip:'Luz amarela no canto do sofá deixa a sala aconchegante à noite. Prefira modelos bivolt.',
   picks:[
    {l:'Tripé Jayden com cúpula off-white, 148 cm', q:'luminária de chão tripé cúpula', p:202, ml:'https://www.mercadolivre.com.br/luminaria-tripe-jayden-de-chao-com-cupula-off-white-e-base-de-metal-preto-148-cm/p/MLB65216955', img:'630158-MLA122257460963_112026-E.webp'},
    {l:'Coluna nórdica LucZeng com cúpula branca', q:'luminária de chão coluna nórdica', p:209, ml:'https://www.mercadolivre.com.br/luminaria-de-chao-coluna-luczeng-nordica-com-cupula-branca-para-quarto-e-sala/p/MLB66535505', img:'634820-MLA118150982641_092026-E.webp'},
    {l:'Coluna articulada de leitura', q:'luminária de chão articulada leitura', p:113, ml:'https://www.mercadolivre.com.br/luminaria-abajur-metal-articulada-pedestal-chao-coluna-leitura-cupula-branco-flexivel/p/MLB66399229', img:'823279-MLA108593182009_032026-E.webp'}]},
  {id:'robo', room:'sala', icon:'i-robo', name:'Robô aspirador', idea:true, sub:'O próximo sonho da galera, boa pra vaquinha', min:1070, max:2350,
   tip:'Aspira sozinho pelo app, e os modelos com mop também passam pano. Base autolimpante esvazia o pó sozinha. Confira a voltagem do apê antes.',
   picks:[
    {l:'Xiaomi Vacuum E10, aspira e passa pano', q:'robô aspirador xiaomi vacuum e10', p:1073, ml:'https://www.mercadolivre.com.br/xiaomi-vacuum-e10-b112-robo-aspirador-de-po-inteligente-branco-e-preto/p/MLB24237954', img:'769155-MLA100013097399_122025-E.webp'},
    {l:'Electrolux ERB80 com mapeamento e base autolimpante', q:'robô aspirador electrolux erb80 base autolimpante', p:1999, ml:'https://www.mercadolivre.com.br/robo-aspirador-electrolux-4-em-1-wi-fi-experience-ate-1h40-mapeamento-e-base-autolimpante-erb80/p/MLB56560210', img:'854453-MLA110600692480_052026-E.webp'},
    {l:'WAP Robot W4000 com estação autolimpante e mop giratório', q:'robô aspirador wap w4000', p:2349, ml:'https://www.mercadolivre.com.br/robo-aspirador-de-po-wap-robot-w4000-estacao-autolimpante-mapeamento-lds-360-passa-pano-com-mop-giratorio/p/MLB42518869', img:'990287-MLA99936567695_112025-E.webp'}]},
  {id:'alexa', room:'sala', icon:'i-alexa', name:'Alexa com lâmpadas inteligentes', idea:true, sub:'Echo Show 5 e 2 lâmpadas pra acender a casa pela voz', min:749, max:749,
   tip:'As lâmpadas são Wi-Fi e conectam direto na Alexa: dá pra acender, apagar e mudar a cor pela voz ou pelo app.',
   picks:[
    {l:'Echo Show 5 (geração mais recente), com tela', q:'echo show 5', p:0, loja:'Amazon', ml:'https://www.amazon.com.br/s?k=echo+show+5', img:'944682-MLB111701372277_052026-E--amazon-echo-show-5-3a-geracao-com-alexa-original.webp'},
    {l:'2 lâmpadas smart Intelbras EWS 410, 16 milhões de cores', q:'lâmpada smart intelbras ews 410', p:0, loja:'Amazon', ml:'https://www.amazon.com.br/s?k=intelbras+ews+410', img:'923586-MLA99504165032_112025-E.webp'}]},
  {id:'cama', room:'quartos', icon:'i-cama', name:'Jogo de cama', idea:true, min:30, max:500,
   tip:'Confirme o tamanho da cama (casal ou queen) antes. Lençol avulso é barato; jogo completo com fronhas é o presente mais caprichado.',
   picks:[
    {l:'Lençol queen 400 fios com elástico, 3 peças', q:'jogo de lençol queen 400 fios', p:31, ml:'https://www.mercadolivre.com.br/jogo-de-lencol-queen-3-pecas-400-fios-c-elastico-hotel-cinza-liso/p/MLB54119882', img:'867906-MLA99620937568_122025-E.webp'},
    {l:'Jogo de cama casal Kacyumara 200 fios, 4 peças', q:'jogo de cama casal kacyumara 200 fios', p:395, ml:'https://www.mercadolivre.com.br/jogo-de-cama-casal-200-fios-kacyumara-4-pecas-vida-bela-elan/up/MLBU5564909371', img:'879708-MLB119794904299_102026-E--jogo-de-cama-casal-200-fios-kacyumara-4-pecas-vida-bela-elan.webp'},
    {l:'Jogo de cama casal Buddemeyer percal, 4 peças', q:'jogo de cama casal buddemeyer percal', p:499, ml:'https://www.mercadolivre.com.br/jogo-cama-casal-200-fios-buddemeyer-percalle-04-pc-bellagio/up/MLBU6057178419', img:'800945-MLB122803431309_112026-E--jogo-cama-casal-200-fios-buddemeyer-percalle-04-pc-bellagio.webp'}]},
  {id:'travesseiros', room:'quartos', icon:'i-travesseiro', name:'Travesseiros', idea:true, sub:'Kit com 2', min:70, max:200,
   tip:'Travesseiro tem gosto pessoal: fibra é mais macio, viscoelástico (tipo NASA) é mais firme.',
   picks:[
    {l:'Altenburg Royal fibra siliconizada 50 × 70', q:'kit 2 travesseiros altenburg royal', p:162, ml:'https://www.mercadolivre.com.br/kit-2-travesseiros-altenburg-royal-50x70-fibra-siliconizada/p/MLB28232774', img:'897615-MLA99506815138_112025-E.webp'},
    {l:'Duoflex NASA X alto', q:'kit 2 travesseiros nasa duoflex', p:199, ml:'https://www.mercadolivre.com.br/duoflex-nasa-x-alto-travesseiro-tradicional-60cm-40cm-kit-2-unidades-cor-branco/p/MLB36465620', img:'720825-MLB120070908302_112026-E.webp'},
    {l:'Gransonata antialérgico 50 × 70', q:'kit 2 travesseiros antialérgico', p:69, ml:'https://www.mercadolivre.com.br/2-travesseiros-gransonata-antialergico-50-x-70cm-grantoque-branco/p/MLB68240444', img:'725327-MLA118134004557_092026-E.webp'}]},
  {id:'abajur', room:'quartos', icon:'i-abajur', name:'Abajur de cabeceira', idea:true, min:100, max:210,
   tip:'Um de cada lado da cama é o ideal. O kit com 2 sai mais em conta.',
   picks:[
    {l:'Abajur de alumínio com cúpula bege', q:'abajur de mesa cúpula bege', p:108, ml:'https://www.mercadolivre.com.br/abajur-branco-em-aluminio-com-cupula-bege-tecido-algodao-soquete-e27-lateral-de-cama-quarto-cabeceira-mesa-tensao-bivolt-110v220v/p/MLB28293735', img:'763771-MLU78482567717_082024-E.webp'},
    {l:'Abajur Tangerina cobre', q:'abajur tangerina cobre', p:116, ml:'https://www.mercadolivre.com.br/abajur-luminaria-de-mesa-tangerina-de-aluminio-cobre-com-cupula-bege-de-tecido/p/MLB28011948', img:'623346-MLA112249336547_052026-E.webp'},
    {l:'Kit 2 abajures pra criado-mudo', q:'kit 2 abajur criado mudo', p:207, ml:'https://www.mercadolivre.com.br/abajur-de-mesa-kit-2-unidades-em-aluminio-para-criado-mudo-e-lateral-de-cama-cupula-de-algodao-branca-e27/p/MLB28458215', img:'710396-MLA112050036057_052026-E.webp'}]},
  {id:'armario', room:'banheiro', icon:'i-armario', name:'Armário de banheiro', sub:'O modelo que a esposa dele escolheu', min:205, max:205,
   tip:'Espelheira suspensa com porta de espelho e nicho aberto, 60 × 54 × 13 cm, na cor off com cinamomo. Vai pendurada na parede, em cima da pia.',
   picks:[
    {l:'Espelheira Aqua com porta espelho e nicho, Casa Uau', q:'espelheira armário banheiro aqua casa uau', p:205, loja:'MadeiraMadeira', ml:'https://www.madeiramadeira.com.br/espelheira-armario-suspenso-para-banheiro-com-porta-espelho-e-nicho-aqua-casa-uau-off-cinamomo-180411006.html?seller=12959', src:'https://product-hub-prd.madeiramadeira.com.br/180411006/images/c591d832-a417-474c-b505-a0ba2bd98a43anheiro20Spa20Aconchegante.png'}]},
  {id:'toalhas', room:'banheiro', icon:'i-toalha', name:'Toalhas e tapete', idea:true, min:30, max:180,
   tip:'Jogo de toalhas é presente certeiro. Tapete antiderrapante na saída do box evita escorregão.',
   picks:[
    {l:'Jogo Altenburg Striscia 5 peças, 100% algodão', q:'jogo de toalhas altenburg 5 peças', p:156, ml:'https://www.mercadolivre.com.br/jogo-de-toalhas-altenburg-striscia-5-pecas-branco-100-algodao/p/MLB53199229', img:'841115-MLA96125677491_102025-E.webp'},
    {l:'Kit 4 toalhões de banho de algodão', q:'kit 4 toalhas banho gigante algodão', p:64, ml:'https://www.mercadolivre.com.br/jogo-c-4-toalha-de-banho-gigante-toalhao-algodao/p/MLB28522777', img:'753043-MLA110476514677_042026-E.webp'},
    {l:'Kit 2 tapetes de banheiro antiderrapantes', q:'kit tapete banheiro antiderrapante', p:28, ml:'https://www.mercadolivre.com.br/kit-2-tapete-de-banheiro-antiderrapante-super-suave-60x40cm-cor-cinza/p/MLB80251908', img:'790250-MLA117204688874_102026-E.webp'}]}
];
const IMG = "https://http2.mlstatic.com/D_Q_NP_2X_";
const ENDERECO = {rua:'Rua Cardoso Pimentel, 9', cidade:'São Paulo, SP', cep:'02316-100'};
return {NOME, ZAP_VINI, ROOMS, ITEMS, IMG, ENDERECO};
})();
