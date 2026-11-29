'use strict';
let lang='pt', cwd='~', lastView='home', history=[], historyIndex=0;
const $=s=>document.querySelector(s);
const output=$('#terminal-output'), screen=$('#terminal-screen'), input=$('#command');
const t=(pt,en)=>lang==='pt'?pt:en;
let completion=null;
const commands=['ia','ai','stack ia','cat ai.txt','tree','history','theme','theme green','theme amber','theme light','theme default','neofetch','cd projects','help','sobre','projetos','stack','contato','ls','pwd','clear','cd ..','cd ~','cat about.txt','cat stack.txt','cat README.md'];
const stackBadgeAssets={"agno":"assets/stack/agno-4d6f567b9f0d.svg","crewai":"assets/stack/crewai-20f5a8f62907.svg","gemini":"assets/stack/gemini-5c6a226cc635.svg","inngest":"assets/stack/inngest-3fc177f21e8d.svg","langchain":"assets/stack/langchain-a60c5f448969.svg","langgraph":"assets/stack/langgraph-dbf27c11d846.svg","openai":"assets/stack/openai-9fce97eea367.svg","pgvector":"assets/stack/pgvector-ef83f43dd2c4.svg"};
const projects={
 elloai:{name:'ELLOAI',image:'assets/elloai-logo.svg',url:'https://elloai.com.br',stack:'Next.js · Python · Gemini · Prisma · PostgreSQL · Redis · Inngest',description:()=>t('Uma atendente de WhatsApp com IA, CRM e automações. Fiz tudo, do backend à logo. É o projeto de que mais me orgulho.','A WhatsApp AI assistant with CRM and automations. I built everything, from the backend to the logo. It is the project I’m most proud of.'),status:()=>t('em produção','in production'),details:()=>[
 [t('Modo Aprendiz','Learning Mode'),t('Usa conversas anteriores para organizar conhecimento, perfis e sugestões de configuração do atendimento.','Uses previous conversations to organize knowledge, profiles and suggested customer service configuration.')],
 [t('Atendimento','Customer service'),t('A IA consulta conhecimento, registra vendas e movimenta oportunidades. Quando precisa, passa o atendimento para uma pessoa.','The AI retrieves knowledge, records sales and moves opportunities. When needed, it hands the conversation over to a person.')],
 [t('Por baixo','Under the hood'),t('Busca híbrida com pgvector e pg_trgm. Tarefas duráveis no Inngest. Redis para coordenação, créditos com débito atômico e Sentry para erros.','Hybrid search with pgvector and pg_trgm. Durable Inngest tasks. Redis for coordination, atomic credit deductions and Sentry for errors.')],
 [t('Como começou','How it started'),t('A primeira versão era em FastAPI, com FastAPI Users, SQLAlchemy e agentes no Agno. Depois migrei a aplicação principal para Next.js.','The first version used FastAPI, FastAPI Users, SQLAlchemy and Agno agents. I later moved the main application to Next.js.')]
 ]},
 cepi:{name:'CEPI Conecta',image:'assets/cepi-conecta-astronautas.jpg',url:'https://play.google.com/store/apps/details?id=com.cepiconecta.app',stack:'Flutter · Dart · Provider · SQLite · Supabase · PostgreSQL',description:()=>t('O aplicativo que fiz para minha escola, o CEPI Osmundo Gonzaga Filho. Tem avisos, turmas, calendário e comunicação com as famílias.','The app I built for my school, CEPI Osmundo Gonzaga Filho. It has announcements, classes, a calendar and family communication.'),status:()=>t('publicado no Google Play','published on Google Play'),details:()=>[
 [t('Sem internet','Offline'),t('No app nativo, o SQLite guarda os dados e uma fila persistente reenvia operações quando a conexão volta. A versão web não usa esse mecanismo.','In the native app, SQLite stores data and a persistent queue retries operations when connectivity returns. The web version does not use this mechanism.')],
 [t('Quem usa','Who it is for'),t('Alunos, professores, responsáveis e administração. O painel de gestão também foi adaptado para computador.','Students, teachers, guardians and administrators. The administration panel was also adapted for desktop.')],
 [t('Publicação','Release'),t('Testes de lógica e widgets, builds automatizados de Android e web e pipelines de migrações e funções de servidor.','Logic and widget tests, automated Android and web builds, and pipelines for migrations and server functions.')],
 [t('Na escola','At school'),t('A adoção integral pela escola está planejada para 2027.','Full school adoption is planned for 2027.')]
 ]},
 vexim:{
  name:'Vexim',
  motion:'assets/vexim-flow.gif',
  motionAlt:()=>t('Compilação de Vexim para SystemVerilog pelo compilador em Rust','Vexim source compiling to SystemVerilog through Rust'),
  url:'https://github.com/yanmayck/vexim',
  stack:'Rust · Vexim · SystemVerilog · Yosys · Icarus Verilog',
  description:()=>t('Criei uma linguagem de descrição de hardware com tipagem explícita. O compilador, escrito em Rust, gera SystemVerilog sintetizável.','I built an explicitly typed hardware description language. Its Rust compiler generates synthesizable SystemVerilog.'),
  status:()=>t('linguagem e compilador','language and compiler'),
  details:()=>[
   [t('O que dá para descrever','What it can describe'),t('Circuitos combinacionais, registradores e memórias, com exemplos como um transmissor UART e um controlador de memória.','Combinational circuits, registers and memories, with examples such as a UART transmitter and a memory controller.')],
   [t('Como eu verifico','How I verify it'),t('A suíte do compilador testa diagnósticos e geração de código. Os exemplos passam por simulação e síntese.','The compiler suite tests diagnostics and code generation. The examples go through simulation and synthesis.')]
  ]
 },
 'rtl-forge':{
  name:'RTL Forge',
  motion:'assets/rtl-forge-flow.gif',
  motionAlt:()=>t('Cursor percorrendo os sinais clk, valid e ready em uma simulação ilustrativa','A cursor moving through clk, valid and ready in an illustrative simulation'),
  stack:'Python · SystemVerilog · Docker · Verilator · Icarus Verilog · Yosys · SymbiYosys',
  description:()=>t('Montei um laboratório para simular, sintetizar e verificar circuitos digitais, com um agente de IA que usa os resultados para revisar o RTL.','I built a lab to simulate, synthesize and verify digital circuits, with an AI agent that uses the results to revise RTL.'),
  status:()=>t('laboratório de hardware digital · código fechado','digital hardware lab · closed source'),
  details:()=>[
   [t('Verificação','Verification'),t('O laboratório roda testes de blocos como FIFO, UART e SPI em Docker. A FIFO também passa por verificação formal.','The lab runs tests for blocks such as a FIFO, UART and SPI in Docker. The FIFO also undergoes formal verification.')],
   [t('Agente de IA','AI agent'),t('O agente usa diagnósticos das ferramentas para revisar código em SystemVerilog ou Vexim.','The agent uses tool diagnostics to revise SystemVerilog or Vexim code.')]
  ]
 },
 'sistema-fiscal':{
  name:'Sistema Fiscal',
  motion:'assets/sistema-fiscal-flow.gif',
  motionAlt:()=>t('Geração de NF-e em XML e DANFE em PDF a partir da API','NF-e XML and DANFE PDF generation from the API'),
  stack:'Python · FastAPI · SQLAlchemy · Alembic · SQLite · nfelib · BrazilFiscalReport',
  description:()=>t('Estou construindo o backend de um ERP multiempresa para gerenciar cadastros e notas fiscais eletrônicas.','I’m building a multi-tenant ERP backend for managing business records and Brazilian electronic invoices.'),
  status:()=>t('backend de ERP fiscal · código fechado','fiscal ERP backend · closed source'),
  details:()=>[
   [t('Cadastros','Business records'),t('A API separa os dados por empresa e gerencia clientes, fornecedores e produtos.','The API keeps each company’s data separate and manages customers, suppliers and products.')],
   [t('NF-e','Electronic invoicing'),t('O fluxo gera XML de NF-e e DANFE em PDF, com autorização e cancelamento simulados para desenvolvimento.','The workflow generates NF-e XML and DANFE PDFs, with simulated authorization and cancellation for development.')]
  ]
 }
};
const projectKeys=Object.keys(projects);
commands.push(...projectKeys.map(key=>'cd '+key));
function el(tag,value,cls){const node=document.createElement(tag);if(value!==undefined)node.textContent=value;if(cls)node.className=cls;return node;}
function paragraph(target,value,cls='output-text'){target.append(el('p',value,cls));}
function commandButton(label,command){const b=el('button',label,'command-chip');b.type='button';b.dataset.command=command;return b;}
function choices(target,list){const group=el('div',undefined,'commands');list.forEach(([label,command])=>group.append(commandButton(label,command)));target.append(group);}
function links(target,list){const group=el('div',undefined,'links');list.forEach(([label,url])=>{const a=el('a',label);a.href=url;a.target='_blank';a.rel='noopener';group.append(a);});target.append(group);}
function setPath(path){cwd=path;$('#prompt-path').textContent=':'+cwd;$('#terminal-title').textContent='yan@portfolio:'+cwd;document.title='yan@portfolio:'+cwd;}
function welcome(target){paragraph(target,'yan@portfolio ~','welcome-pre');const layout=el('div',undefined,'welcome-layout');const ascii=el('pre',String.raw` __   __ __  __
 \ \ / /|  \/  |
  \ V / | |\/| |
   | |  | |  | |
   |_|  |_|  |_|`,'ascii-mark');ascii.setAttribute('aria-hidden','true');const identity=el('div');const name=el('h1','Yan Mayck','welcome-name');name.append(el('span','_'));identity.append(name);const meta=el('p',undefined,'welcome-meta');meta.append(el('strong','Python'),el('span',' / backend / AI'),el('br'),el('span','Goiás, Brasil'));identity.append(meta);layout.append(ascii,identity);target.append(layout);paragraph(target,t('Sou de Goiás, programo principalmente em Python e gosto de backend e agentes de IA.','I’m from Goiás, Brazil. I mainly work with Python and like backend development and AI agents.'));paragraph(target,t('Aqui estão meus projetos e as ferramentas que uso. Pode clicar abaixo ou digitar um comando.','Here are my projects and the tools I use. Click below or type a command.'),'output-text muted');choices(target,[[t('sobre','about'),'sobre'],[t('projetos/','projects/'),'projetos'],['stack.txt','stack'],['ai.txt','ia'],[t('contato','contact'),'contato']]);paragraph(target,t('Dica: help mostra os comandos. Tab completa o que você está digitando.','Tip: help lists the commands. Tab completes what you’re typing.'),'output-text muted small');}
function about(target){paragraph(target,'about.txt','output-title');paragraph(target,t('Sou o Yan. Estou no terceiro ano do ensino médio e pretendo cursar Ciência da Computação.','I’m Yan. I’m in my final year of high school and plan to study Computer Science.'));paragraph(target,t('Criei a ELLOAI e o CEPI Conecta, cuidando também do deploy e da manutenção. Python é a linguagem com que mais trabalho. Para APIs web, costumo usar Next.js.','I built ELLOAI and CEPI Conecta, including deployment and maintenance. Python is the language I use most. For web APIs, I usually use Next.js.'));paragraph(target,t('Estou aberto a oportunidades em desenvolvimento. Também estou aprendendo C++.','I’m open to software development opportunities. I’m also learning C++.'));choices(target,[[t('ver projetos','see projects'),'projetos'],['stack','stack']]);}
function row(target,name,description,command){const button=el('button',undefined,'file-row');button.type='button';button.dataset.command=command;button.append(el('span',name,'file-name'),el('span',description,'file-desc'),el('span','↵','file-arrow'));target.append(button);}
function listProjects(target){paragraph(target,'~/projects','output-title');const list=el('div',undefined,'file-list');row(list,'elloai/',t('atendimento com IA pelo WhatsApp','WhatsApp AI customer service'),'cd elloai');row(list,'cepi/',t('o aplicativo da minha escola','my school’s app'),'cd cepi');row(list,'vexim/',t('minha linguagem de descrição de hardware','my hardware description language'),'cd vexim');row(list,'rtl-forge/',t('laboratório de hardware digital com IA','digital hardware lab with AI'),'cd rtl-forge');row(list,'sistema-fiscal/',t('ERP multiempresa e emissão de NF-e','multi-tenant ERP and electronic invoicing'),'cd sistema-fiscal');row(list,'furry-friends',t('gestão de banho e tosa · código público','pet grooming management · public code'),'furry-friends');row(list,'meta-educacao',t('plataforma educacional · código público','educational platform · public code'),'meta-educacao');target.append(list);paragraph(target,t('Clique em um projeto ou digite cd seguido do nome.','Click a project or type cd followed by its name.'),'output-text muted small');}
function project(target,key){
 const data=projects[key];
 const top=el('div',undefined,'project-top');
 if(data.image){
  const image=el('img');
  image.src=data.image;
  image.alt=data.name;
  top.append(image);
 }
 const title=el('div');
 title.append(el('h2',data.name,'output-title'),el('p',data.status(),'muted small'));
 top.append(title);
 target.append(top);
 paragraph(target,data.description());
 if(data.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const motion=el('img',undefined,'project-motion');
  motion.src=data.motion;
  motion.alt=data.motionAlt();
  motion.width=600;
  motion.height=216;
  target.append(motion);
 }
 paragraph(target,data.stack,'output-text muted small');
 data.details().forEach(([heading,body])=>{
  target.append(el('h3',heading,'output-heading'));
  paragraph(target,body);
 });
 if(data.url){
  const label=key==='elloai'?'elloai.com.br ↗':key==='cepi'?'Google Play ↗':'GitHub ↗';
  links(target,[[label,data.url]]);
 }
 choices(target,[[t('voltar aos projetos','back to projects'),'cd ..'],['stack','stack']]);
}
function stack(target){paragraph(target,'stack.txt','output-title');const rows=[['backend','Python · FastAPI · FastAPI Users · Pydantic · SQLAlchemy · Next.js'],[t('agentes','agents'),'Agno · Gemini · LangChain · LangGraph · CrewAI · OpenAI SDK'],[t('busca/IA','search/AI'),'Embeddings · pgvector · RAG · pg_trgm · '+t('busca híbrida','hybrid search')],[t('execução','execution'),'Tool calling · Inngest · '+t('memória de conversas','conversation memory')],['dados','PostgreSQL · Prisma · Supabase · Redis · SQLite · pgvector'],['web/mobile','React · Tailwind · shadcn/ui · Flutter · Dart · Provider'],['infra','Linux · Docker Compose · Nginx · GitHub Actions'],['cloud','Cloud Run · Compute Engine · Cloud Storage'],['automação','Selenium · PyAutoGUI'],['rotina','Git · Bash · pnpm · uv · Nx · Postman'],[t('estudando','learning'),'C++']];const dl=el('dl',undefined,'stack-list');rows.forEach(([label,value])=>dl.append(el('dt',label),el('dd',value)));target.append(dl);paragraph(target,t('Meu foco é backend e IA. A experiência com frontend e mobile vem dos meus projetos. Também já usei Django e Flask.','My focus is backend and AI. My frontend and mobile experience comes from my projects. I’ve also used Django and Flask.'),'output-text muted');paragraph(target,t('Uso IA no desenvolvimento. A escolha das ferramentas depende do projeto.','I use AI in development. Tool choices depend on the project.'),'output-text muted small');choices(target,[['cat ai.txt','ia']]);}
function aiStack(target){paragraph(target,'ai.txt','output-title');paragraph(target,t('Os frameworks que já usei e o que entra no atendimento da ELLOAI.','Frameworks I have used and the components behind ELLOAI’s customer service.'),'output-text muted');
 const badges=el('div',undefined,'ai-badges');[['agno','Agno'],['gemini','Gemini'],['openai','OpenAI'],['inngest','Inngest'],['langchain','LangChain'],['langgraph','LangGraph'],['crewai','CrewAI'],['pgvector','pgvector · PostgreSQL']].forEach(([file,label])=>{const image=el('img');image.src=stackBadgeAssets[file];image.alt=label;image.width=160;image.height=36;badges.append(image);});target.append(badges);
 const data=[['frameworks','Agno · LangChain · LangGraph · CrewAI'],['SDKs','Google GenAI · OpenAI SDK'],[t('conhecimento','knowledge'),'Embeddings · pgvector · RAG · pg_trgm'],[t('recuperação','retrieval'),t('Busca semântica + busca aproximada por nome','Semantic search + fuzzy name matching')],[t('agentes','agents'),t('Tool calling · roteamento · memória · intervenção humana','Tool calling · routing · memory · human handoff')],[t('orquestração','orchestration'),'Inngest · Redis']];
 const list=el('dl',undefined,'stack-list');data.forEach(([label,value])=>list.append(el('dt',label),el('dd',value)));target.append(list);
 paragraph(target,t('Na ELLOAI: os embeddings e o pgvector ajudam a recuperar conhecimento; o pg_trgm encontra nomes mesmo com erros de digitação. O Inngest coordena as etapas de processamento.','In ELLOAI: embeddings and pgvector help retrieve knowledge; pg_trgm finds names even with typos. Inngest coordinates processing steps.'));
 paragraph(target,t('Usei Agno nas primeiras versões. A arquitetura atual usa o SDK Google GenAI.','I used Agno in earlier versions. The current architecture uses the Google GenAI SDK.'),'output-text muted small');choices(target,[['cd elloai','cd elloai'],['stack.txt','stack']]);}
function contact(target){paragraph(target,t('contato','contact'),'output-title');paragraph(target,t('Por enquanto, meu ponto de contato público é o GitHub.','For now, my public contact point is GitHub.'));links(target,[['github.com/yanmayck ↗','https://github.com/yanmayck']]);}
function help(target){paragraph(target,'help','output-title');const list=el('div',undefined,'file-list');[['sobre',t('quem sou eu','about me')],['projetos',t('listar os projetos','list projects')],...projectKeys.map(key=>['cd '+key,t('abrir ','open ')+projects[key].name]),['cd ..',t('voltar','go back')],['stack',t('tecnologias','technologies')],['ia',t('stack de IA e conhecimento','AI and knowledge stack')],['contato',t('meus links','my links')],['tree',t('árvore de arquivos','file tree')],['theme',t('trocar as cores','change colors')],['history',t('comandos desta sessão','session commands')],['clear',t('limpar a tela','clear the screen')]].forEach(([command,desc])=>row(list,command,desc,command));target.append(list);paragraph(target,t('Também funciona: ls, pwd, cat about.txt, cat stack.txt, cat README.md.\n↑ ↓ histórico · Tab autocomplete · Ctrl+L limpa a tela.','Also works: ls, pwd, cat about.txt, cat stack.txt, cat README.md.\n↑ ↓ history · Tab autocomplete · Ctrl+L clears the screen.'),'output-text muted small');}
function newEntry(command){const entry=el('section',undefined,'entry');if(command){const line=el('p',undefined,'command-line');line.append(el('span','yan','command-user'),el('span',cwd,'command-path'),el('span','❯','command-arrow'),el('span',command,'typed'));entry.append(line);}output.append(entry);while(output.children.length>24)output.firstChild.remove();return entry;}
function scrollDown(){const entry=output.lastElementChild;if(entry)screen.scrollTop=Math.max(0,entry.offsetTop-screen.offsetTop-20);}
function renderTabs(view){document.querySelectorAll('[data-tab]').forEach(button=>{const active=button.dataset.tab===view||(button.dataset.tab==='stack'&&view==='ia')||(button.dataset.tab==='projetos'&&projectKeys.includes(view));button.classList.toggle('active',active);if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});}
function matches(prefix){const pool=prefix.startsWith('cat ')?['cat about.txt','cat stack.txt','cat ai.txt','cat README.md','cat contact.txt']:commands;return pool.filter(value=>value.startsWith(prefix)).slice(0,8);}
function suggestions(){const box=$('#suggestions');box.replaceChildren();const prefix=input.value.toLowerCase().trimStart();const list=prefix?matches(prefix):[];box.hidden=!list.length;list.slice(0,5).forEach(value=>{const button=el('button',value);button.type='button';button.dataset.complete=value;box.append(button);});}
function theme(target,name){const allowed=['default','green','amber','light'];if(!name){paragraph(target,t('Escolha as cores:','Choose your colors:'),'output-title');choices(target,allowed.map(value=>[value,'theme '+value]));return;}if(!allowed.includes(name)){paragraph(target,t('Tema não encontrado. Use: ','Theme not found. Use: ')+allowed.join(', '),'output-text error');return;}if(name==='default')delete document.body.dataset.theme;else document.body.dataset.theme=name;paragraph(target,'theme → '+name,'output-text muted');}
function fileTree(target){
 paragraph(target,'/home/yan','output-title');
 const folders=projectKeys.map(key=>`    ├── ${key}/\n    │   ├── README.md\n    │   └── stack.txt`);
 const tree=['~','├── about.txt','├── stack.txt','├── ai.txt','├── contact.txt','└── projects/',...folders,'    ├── furry-friends','    └── meta-educacao'];
 target.append(el('pre',tree.join('\n'),'ascii-tree'));
 choices(target,projectKeys.map(key=>['cd '+key,'cd '+key]));
}
function show(view,entry){lastView=view;renderTabs(view);if(view==='home')welcome(entry);else if(view==='sobre')about(entry);else if(view==='projetos')listProjects(entry);else if(view==='stack')stack(entry);else if(view==='ia')aiStack(entry);else if(view==='contato')contact(entry);else if(view==='help')help(entry);else if(projects[view])project(entry,view);}
function run(raw){const command=raw.trim().replace(/\s+/g,' ');if(!command)return;history.push(command);historyIndex=history.length;$('#command-count').textContent=history.length+' cmd';completion=null;$('#suggestions').hidden=true;const c=command.toLowerCase();const projectKey=c.startsWith('cd ')?c.slice(3).replace(/^(?:~\/)?projects\//,'').replace(/\/$/,''):'';if(c==='clear'){output.replaceChildren();lastView='empty';return;}const entry=newEntry(command);if(c==='pwd'){paragraph(entry,cwd.replace('~','/home/yan'));scrollDown();return;}
if(c==='theme'||c.startsWith('theme ')){theme(entry,c.split(' ')[1]);}
else if(c==='tree')fileTree(entry);
else if(c==='history')paragraph(entry,history.slice(-20).map((value,i)=>String(Math.max(1,history.length-19)+i).padStart(3)+'  '+value).join('\n'));
else if(c==='neofetch')show('home',entry);
else if(c==='cd ~'||c==='home'||c==='cd /'){setPath('~');show('home',entry);}
else if(c==='cd ..'||c==='back'||c==='voltar'){const wasProject=cwd.startsWith('~/projects/');setPath(wasProject?'~/projects':'~');show(wasProject?'projetos':'home',entry);}
else if(projectKeys.includes(projectKey)){setPath('~/projects/'+projectKey);show(projectKey,entry);}
else if(c==='ls'){if(cwd.startsWith('~/projects/')){paragraph(entry,'README.md  stack.txt');choices(entry,[['cat README.md','cat README.md'],['cat stack.txt','cat stack.txt']]);}else if(cwd==='~/projects')show('projetos',entry);else{paragraph(entry,'about.txt  projects/  stack.txt  ai.txt  contact.txt');choices(entry,[['cat about.txt','sobre'],['cd projects','projetos'],['cat stack.txt','stack'],['cat ai.txt','ia']]);}}
else if(['projetos','projects','cd projects','cd projetos','cd ~/projects'].includes(c)){setPath('~/projects');show('projetos',entry);}
else if(['sobre','about','whoami','cat about.txt'].includes(c))show('sobre',entry);
else if(c==='cat stack.txt'&&cwd.startsWith('~/projects/')){paragraph(entry,'stack.txt','output-title');paragraph(entry,projects[cwd.split('/').pop()].stack);}
else if(['stack','cat stack.txt'].includes(c))show('stack',entry);
else if(['ia','ai','stack ia','cat ai.txt'].includes(c))show('ia',entry);
else if(['contato','contact','cat contact.txt'].includes(c))show('contato',entry);
else if(c==='help')show('help',entry);
else if(c==='cat readme.md'){show(cwd.startsWith('~/projects/')?cwd.split('/').pop():'home',entry);}
else if(c==='furry-friends'||c==='meta-educacao'){paragraph(entry,c==='furry-friends'?t('Gestão de banho e tosa: clientes, pets e agendamentos.','Pet grooming management: clients, pets and appointments.'):t('Plataforma educacional para estudantes e administração.','An educational platform for students and administrators.'));links(entry,[[t('ver código ↗','view source ↗'),c==='furry-friends'?'https://github.com/yanmayck/aplicacacao-banho-tosa-fullstak':'https://github.com/yanmayck/meta-ensino-digital']]);}
else{paragraph(entry,t('Comando não encontrado: ','Command not found: ')+command,'output-text error');choices(entry,[['help','help']]);}scrollDown();}
function reset(view='home'){input.value='';completion=null;suggestions();output.replaceChildren();setPath(projectKeys.includes(view)?'~/projects/'+view:view==='projetos'?'~/projects':'~');show(view,newEntry());screen.scrollTop=0;}
$('#terminal-form').addEventListener('submit',event=>{event.preventDefault();run(input.value);input.value='';suggestions();});
$('.terminal').addEventListener('click',event=>{const button=event.target.closest('[data-command],[data-complete]');if(button){const command=button.dataset.command||button.dataset.complete;input.value='';completion=null;suggestions();run(command);input.focus({preventScroll:true});}});
input.addEventListener('input',()=>{completion=null;suggestions();});
input.addEventListener('keydown',event=>{
 if(event.key==='Escape'){completion=null;$('#suggestions').hidden=true;return;}
 if(event.key==='ArrowUp'||event.key==='ArrowDown'){event.preventDefault();historyIndex=Math.max(0,Math.min(history.length,historyIndex+(event.key==='ArrowUp'?-1:1)));input.value=history[historyIndex]||'';input.setSelectionRange(input.value.length,input.value.length);completion=null;suggestions();}
 if(event.key==='Tab'&&!event.shiftKey&&input.value.trim()){
  if(!completion){const prefix=input.value.toLowerCase();completion={prefix,values:matches(prefix),index:-1};}
  if(completion.values.length){event.preventDefault();completion.index=(completion.index+1)%completion.values.length;input.value=completion.values[completion.index];suggestions();}
 }
 if(event.ctrlKey&&event.key.toLowerCase()==='l'){event.preventDefault();output.replaceChildren();lastView='empty';}
 if(event.ctrlKey&&event.key.toLowerCase()==='c'){event.preventDefault();if(input.value){const entry=newEntry(input.value+' ^C');input.value='';completion=null;suggestions();scrollDown();}}
});
$('#fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('.terminal').requestFullscreen();}catch{const entry=newEntry();paragraph(entry,t('Este navegador não liberou a tela cheia.','This browser did not allow full screen.'),'output-text muted');scrollDown();}});
document.addEventListener('fullscreenchange',()=>{$('#fullscreen').textContent=document.fullscreenElement?'⤡':'⤢';$('#fullscreen').setAttribute('aria-label',document.fullscreenElement?t('Sair da tela cheia','Exit full screen'):t('Tela cheia','Full screen'));});
$('#reset').addEventListener('click',()=>reset());$('#home-link').addEventListener('click',event=>{event.preventDefault();reset();});
$('#language').addEventListener('click',()=>{lang=lang==='pt'?'en':'pt';document.documentElement.lang=lang==='pt'?'pt-BR':'en';$('#language').textContent=lang==='pt'?'en':'pt';$('#language').setAttribute('aria-label',t('Switch to English','Mudar para português'));$('#intro-role').textContent=t('python / backend / ia','python / backend / ai');$('#intro-hint').textContent=t('um portfólio pelo terminal','a portfolio in a terminal');$('#keyboard-hint').textContent=t('tab completa · ↑↓ histórico','tab completes · ↑↓ history');$('#local-label').textContent=t('local, sem servidor','local, no server');$('#session-label').textContent=t('sessão local','local session');$('#outside-hint').textContent=t('Pode digitar ou clicar nos comandos.','Type or click the commands.');if(lastView==='empty')return;const view=lastView;output.replaceChildren();show(view,newEntry());screen.scrollTop=0;});
reset();
