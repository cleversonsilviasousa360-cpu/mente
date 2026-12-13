{
const PRIS=[...document.querySelectorAll('[data-m]')].map(e=>[e.parentNode===document.head,e.id==='state'?null:e.outerHTML]);
const $=s=>document.querySelector(s);

/* idioma */
let LANG='pt';try{LANG=localStorage.getItem('mente:lang')||''}catch(e){}if(!LANG)LANG=/^pt/i.test(navigator.language||'pt')?'pt':'en';
const EN={"Confere onde guardar:": "Check where to save it:", "prazo": "due", "Apagar sua conta na nuvem?": "Delete your cloud account?", "Isso apaga seu e-mail, a mente guardada na nuvem e todas as versões anteriores. Não dá para desfazer. A mente deste aparelho continua aqui.": "This deletes your email, the mind stored in the cloud and every previous version. It can't be undone. The mind on this device stays here.", "Apagar minha conta": "Delete my account", "Conta apagada. Seus dados na nuvem foram removidos.": "Account deleted. Your cloud data was removed.", "Apagar conta ainda não está disponível. Tente de novo mais tarde.": "Deleting accounts isn't available yet. Try again later.", "Privacidade": "Privacy", "Como cuidamos dos seus dados": "How we handle your data", "Sua mente no celular e no computador": "Your mind on your phone and computer", "Entre com seu e-mail e ela fica igual em todos os aparelhos, com cópia segura na nuvem.": "Sign in with your email and it stays the same on every device, with a safe copy in the cloud.", "Entrar": "Sign in", "Agora não": "Not now", "Foto da sua mente": "A photo of your mind", "Este botão salva a sua mente como imagem, pronta para mandar para alguém ou postar.": "This button saves your mind as an image, ready to send to someone or post.", "Ver modelos": "See templates", "Nuvem": "Cloud", "Qual mente você quer manter?": "Which mind do you want to keep?", "A mente salva na nuvem é diferente da que está neste aparelho. Escolha uma. A outra fica guardada nas versões anteriores.": "The mind saved in the cloud is different from the one on this device. Pick one. The other stays in the previous versions.", "A da nuvem": "The cloud one", "A deste aparelho": "This device's one", "Pronto. Este aparelho agora usa a mente da nuvem.": "Done. This device now uses the cloud mind.", "Pronto. A nuvem agora tem a mente deste aparelho.": "Done. The cloud now has this device's mind.", "Você saiu da nuvem. Seus dados continuam neste aparelho.": "You left the cloud. Your data stays on this device.", "Versão restaurada.": "Version restored.", "Sincronizado agora": "Synced just now", "Saia da mente de exemplo para usar a nuvem.": "Leave the example mind to use the cloud.", "Abra o e-mail neste aparelho e toque no link. Ele pode demorar um minuto e às vezes cai no spam.": "Open the email on this device and tap the link. It can take a minute and sometimes lands in spam.", "Usar outro e-mail": "Use another email", "Entre com seu e-mail para ter a mesma mente no celular e no computador. Não tem senha: chega um link no seu e-mail.": "Sign in with your email to have the same mind on your phone and computer. No password: a link arrives in your email.", "seu@email.com": "you@email.com", "Enviar link": "Send link", "Sincronizando...": "Syncing...", "Erro: ": "Error: ", "Conectado como": "Signed in as", "Sincronizar agora": "Sync now", "Versões anteriores": "Previous versions", "Sair da nuvem": "Leave the cloud", "Carregando...": "Loading...", "Restaurar": "Restore", "Ainda não há versões anteriores. Elas aparecem conforme você usa.": "No previous versions yet. They show up as you use it.", "Você entrou na nuvem. Sua mente agora sincroniza entre aparelhos.": "You're in the cloud. Your mind now syncs across devices.", "Sua sessão na nuvem expirou. Entre de novo em Ajustes.": "Your cloud session expired. Sign in again in Settings.", "Sem conexão com a nuvem.": "No connection to the cloud.", "Muitas tentativas. Espere alguns minutos e tente de novo.": "Too many attempts. Wait a few minutes and try again.", "Você saiu da nuvem.": "You left the cloud.", "beta": "beta", "Estudante": "Student", "Faculdade, estágio e carreira": "College, internship and career", "Faculdade": "College", "Carreira": "Career", "Definir o tema com o orientador": "Pick the topic with the advisor", "Escrever a introdução": "Write the introduction", "Revisão bibliográfica": "Literature review", "Provas do semestre": "Semester exams", "Montar cronograma de estudo": "Build a study schedule", "Fazer resumo de cada matéria": "Summarize each subject", "Trabalho em grupo": "Group project", "Dividir as tarefas": "Split the tasks", "Marcar reunião do grupo": "Schedule a group meeting", "Estágio": "Internship", "Atualizar o currículo": "Update the résumé", "Enviar para 5 vagas": "Apply to 5 openings", "Certificação": "Certification", "Escolher a certificação": "Choose the certification", "Separar 1 hora por dia": "Set aside 1 hour a day", "Aula de conversação": "Conversation class", "Dormir melhor": "Sleep better", "TI e suporte": "IT and support", "Chamados, infraestrutura e projetos": "Tickets, infrastructure and projects", "Chamados": "Tickets", "Infraestrutura": "Infrastructure", "Fila de chamados": "Ticket queue", "Revisar chamados abertos": "Review open tickets", "Atualizar a base de conhecimento": "Update the knowledge base", "Inventário de equipamentos": "Equipment inventory", "Listar máquinas por setor": "List machines by department", "Etiquetar patrimônio": "Tag assets", "Rotina de backup": "Backup routine", "Testar uma restauração": "Test a restore", "Documentar a rotina": "Document the routine", "Manual de procedimentos": "Procedures manual", "Escrever os 10 chamados mais comuns": "Write up the 10 most common tickets", "Revisão de acessos": "Access review", "Listar usuários inativos": "List inactive users", "Remover acessos sem uso": "Remove unused access", "Migração para a nuvem": "Cloud migration", "Levantar custos": "Estimate costs", "Estudar para certificação": "Study for a certification", "Escolher a prova": "Choose the exam", "Montar plano de estudo": "Build a study plan", "Freelancer": "Freelancer", "Clientes, dinheiro e divulgação": "Clients, money and promotion", "Clientes": "Clients", "Financeiro": "Finances", "Divulgação": "Promotion", "Site institucional": "Company website", "Enviar proposta": "Send the proposal", "Primeira versão do layout": "First layout draft", "Revisão com o cliente": "Review with the client", "Identidade visual": "Brand identity", "Briefing com o cliente": "Client briefing", "Três opções de logo": "Three logo options", "Notas e impostos": "Invoices and taxes", "Emitir as notas do mês": "Issue this month's invoices", "Separar o imposto": "Set aside the taxes", "Guardar 10% de cada projeto": "Save 10% of every project", "Escolher os 6 melhores trabalhos": "Pick the 6 best pieces", "Publicar": "Publish", "Posts semanais": "Weekly posts", "Planejar os posts do mês": "Plan the month's posts", "Curso online próprio": "My own online course", "Validar o tema": "Validate the topic", "Vida pessoal": "Personal life", "Casa, saúde, dinheiro e lazer": "Home, health, money and fun", "Dinheiro": "Money", "Lazer": "Fun", "Organizar a casa": "Tidy up the house", "Arrumar o guarda-roupa": "Sort the wardrobe", "Doar o que não uso": "Donate what I don't use", "Montar treino novo": "Plan a new workout", "Consultas do ano": "Yearly appointments", "Marcar o check-up": "Book the check-up", "Anotar os gastos do mês": "Log the month's expenses", "Cortar assinaturas": "Cut subscriptions", "Viagem de férias": "Vacation trip", "Pesquisar destinos": "Research destinations", "Definir orçamento": "Set a budget", "Ler 12 livros no ano": "Read 12 books this year", "Escolher o próximo livro": "Pick the next book", "Comece com um modelo": "Start from a template", "Uma mente pronta para você adaptar. Dá para renomear e apagar tudo depois.": "A ready-made mind for you to adapt. You can rename or delete anything later.", "Modelo aplicado. Agora é só adaptar.": "Template applied. Now make it yours.", "Minha mente": "My mind", "projetos": "projects", "regiões": "regions", "conexões": "connections", "por Cleverson Sousa Silva": "by Cleverson Sousa Silva", "Salvar como imagem": "Save as image", "Salvar a mente como imagem": "Save the mind as an image", "Não foi possível gerar a imagem.": "Could not create the image.", "Esta semana": "This week", "atrasado": "overdue", "amanhã": "tomorrow", "Prazo": "Due date", "Qualidade": "Quality", "Automática": "Automatic", "Alta": "High", "Leve": "Light", "agora no leve": "now light", "agora no completo": "now full", "No automático, a Mente fica mais leve sozinha se o aparelho estiver travando.": "On automatic, Mente lightens itself if your device starts to stutter.", "Modo leve ligado para deixar tudo mais fluido. Dá para mudar em Ajustes.": "Light mode turned on to keep things smooth. You can change it in Settings.", "Abrir a linha do tempo": "Open the timeline", "Acenda um neurônio para cada projeto, estudo ou ideia.": "Light a neuron for every project, study or idea.", "Acender": "Light it up", "Achou um erro ou teve uma ideia? Conte aqui. A mensagem vira um pedido no GitHub do projeto (precisa de uma conta GitHub gratuita).": "Found a bug or have an idea? Tell me here. Your message becomes an issue on the project's GitHub (you need a free GitHub account).", "Adicionar": "Add", "Adicionar área": "Add area", "Afastar": "Zoom out", "Agora é com você. Comece do zero, escolha um modelo pronto ou continue explorando o exemplo.": "Now it's your turn. Start from scratch, pick a ready-made template or keep exploring the example.", "Ajuda": "Help", "Ajustar rede": "Network settings", "Ajustes": "Settings", "Anotações": "Notes", "Ao tocar num ponto, o projeto abre ao lado: próximos passos (cada um pode ter prazo, no ícone de calendário), progresso, anotações e ligações. Para ligar dois projetos, use \"Conectar\" ou escreva [[Nome do projeto]] nas anotações.": "Tap a point and the project opens on the side: next steps (each can have a due date, on the calendar icon), progress, notes and links. To link two projects, use \"Connect\" or write [[Project name]] in the notes.", "Apagar neurônio": "Delete neuron", "Apagar tudo e começar do zero": "Delete everything and start over", "Aproximar": "Zoom in", "Aqui você vê tudo de uma vez. Cada ponto é um projeto ou passo, e as linhas são as ligações. Arraste para mover, puxe um ponto com o dedo ou o mouse e use a rolagem (ou dois dedos) para aproximar.": "Here you see everything at once. Each point is a project or step, and the lines are the links. Drag to move, pull a point with your finger or mouse, and scroll (or use two fingers) to zoom.", "Aqui você vê tudo de uma vez. Cada ponto brilhante é um projeto. Arraste para girar e use a rolagem (ou dois dedos) para aproximar.": "Here you see everything at once. Each bright point is a project. Drag to rotate and scroll (or use two fingers) to zoom.", "Arraste para girar · role para aproximar · clique num neurônio": "Drag to rotate · scroll to zoom · click a neuron", "Ativar IA local": "Turn on local AI", "Ativo": "Active", "Baixar backup": "Download backup", "Bem-vindo à Mente": "Welcome to Mente", "Bem-vindo à sua Mente": "Welcome to your Mente", "Bio": "Bio", "Buscar": "Search", "Buscar e comandos": "Search and commands", "Buscar e comandos (Ctrl+K)": "Search and commands (Ctrl+K)", "Buscar em projetos, passos e anotações": "Search projects, steps and notes", "Buscar projetos": "Search projects", "Busque um projeto ou digite um comando": "Search a project or type a command", "Cada projeto seu vira um neurônio neste cérebro. Ligue projetos relacionados, quebre em passos e veja o que está ficando esquecido.": "Each of your projects becomes a neuron in this brain. Link related projects, break them into steps and see what is being forgotten.", "Cada projeto, estudo ou ideia vira um ponto de luz, e as ligações entre eles formam a sua rede de ideias. Esta é uma mente de exemplo. Em um minuto você aprende a montar a sua.": "Every project, study or idea becomes a point of light, and the links between them form your web of ideas. This is an example mind. In one minute you'll learn to build yours.", "Cancelar": "Cancel", "Cancelar foco": "Cancel focus", "Casa": "Home", "Centralizar": "Center", "Cerebelo": "Cerebellum", "Clique de novo para apagar tudo": "Click again to delete everything", "Clique de novo para apagar": "Click again to delete", "Cole um link (https://…)": "Paste a link (https://…)", "Colorir por": "Color by", "Comando": "Command", "Começar": "Start", "Começar a minha mente": "Start my mind", "Como a sua mente aparece.": "How your mind looks.", "Como usar": "How to use", "Como você quer ver sua mente?": "How do you want to see your mind?", "Concluir": "Finish", "Concluído": "Done", "Conectar tocando em outro neurônio": "Connect by tapping another neuron", "Conhecer a Mente": "About Mente", "Conte com detalhes. Se for um erro, diga o que você fez e o que aconteceu.": "Give details. If it's a bug, say what you did and what happened.", "Continuar": "Resume", "Copiar JSON": "Copy JSON", "Copiar texto": "Copy text", "Copiado": "Copied", "Não deu para copiar": "Couldn't copy", "Cor": "Color", "Cor das partículas": "Particle color", "Cores, áreas, a nuvem para ter a mesma mente no celular e no computador, backup e este tour de novo, quando quiser.": "Colors, areas, the cloud to have the same mind on your phone and computer, backups and this tour again, whenever you want.", "Criado por": "Created by", "Criar": "Create", "Criar meu primeiro projeto": "Create my first project", "Criar primeiro projeto": "Create first project", "Crie seu primeiro projeto ou veja como fica uma mente cheia.": "Create your first project or see what a full mind looks like.", "Cérebro": "Brain", "Cérebro ou rede": "Brain or network", "Dados": "Data", "Decisões, links, lembretes. Escreva [[Nome de outro projeto]] para ligar os dois.": "Decisions, links, reminders. Write [[Another project's name]] to link the two.", "Densidade": "Density", "Dentro de": "Inside", "Dentro de um projeto": "Inside a project", "Desativar": "Turn off", "Descartar": "Discard", "Descrição": "Description", "Desfazer": "Undo", "Desligar": "Unlink", "Despejar um pensamento": "Drop a thought", "Despeje pensamentos soltos na barra de baixo, por texto ou voz.": "Drop loose thoughts in the bar below, by text or voice.", "Despeje um pensamento. A Mente organiza.": "Drop a thought. Mente organizes it.", "Distância das ligações": "Link distance", "Ditar": "Dictate", "Dá para trocar quando quiser pelo botão ao lado do zoom.": "You can switch anytime with the button next to the zoom.", "Elogio": "Praise", "Entrar neste projeto": "Enter this project", "Enviar pelo GitHub": "Send via GitHub", "Enviar sugestão ou erro": "Send a suggestion or bug", "Erro": "Bug", "Espessura das ligações": "Link thickness", "Esquecendo": "Fading", "Este botão cria um projeto: dê um nome, escolha a área e ele acende na sua mente.": "This button creates a project: give it a name, pick an area and it lights up in your mind.", "Este botão troca a visão entre o cérebro e a rede de ideias. Experimente agora.": "This button switches between the brain and the web of ideas. Try it now.", "Estudos": "Studies", "Exemplo, nada é salvo": "Example, nothing is saved", "Exibição": "Display", "Explorar o exemplo": "Explore the example", "Fale ou escreva": "Speak or type", "Escreva ou dite": "Type or dictate", "Faz parte de": "Part of", "Fazer o tour": "Take the tour", "Fazer o tour (1 minuto)": "Take the tour (1 minute)", "Fechar": "Close", "Filtros": "Filters", "Finanças": "Finances", "Foco em": "Focus on", "Foco nos últimos 7 dias": "Focus in the last 7 days", "Força das ligações": "Link strength", "Força do centro": "Center force", "Forças": "Forces", "Gelo": "Ice", "Grupos": "Groups", "Guardar": "Save", "Guarde o link de arquivos no Drive ou OneDrive, sites e referências do projeto.": "Keep links to files on Drive or OneDrive, websites and references for the project.", "Hoje": "Today", "hoje": "today", "ontem": "yesterday", "IA no seu aparelho": "AI on your device", "Ideia": "Idea", "Ideias": "Ideas", "Ideias sem ligação": "Unlinked ideas", "Ir para Ajustes": "Go to Settings", "Ir para Hoje": "Go to Today", "Ir para Mente": "Go to Mind", "Ir para Projetos": "Go to Projects", "Linha do tempo": "Timeline", "Links e anexos": "Links and attachments", "Lobo frontal": "Frontal lobe", "Lobo occipital": "Occipital lobe", "Lobo parietal": "Parietal lobe", "Lobo temporal": "Temporal lobe", "Memória que esmaece": "Fading memory", "Mente": "Mind", "Mente de exemplo. Nada aqui é salvo.": "Example mind. Nothing here is saved.", "Modo foco": "Focus mode", "Mostrar medula e nervos": "Show spinal cord and nerves", "Mostrar passos": "Show steps", "Movimento e rótulos": "Motion and labels", "Nada encontrado. Tente outra palavra.": "Nothing found. Try another word.", "Nada aqui na busca": "Nothing here for this search", "Navegação": "Navigation", "Nenhum (projeto principal)": "None (main project)", "Nenhum neurônio ainda": "No neurons yet", "Nenhum passo aberto. Mente tranquila.": "No open steps. Calm mind.", "Neural": "Neural", "Nome": "Name", "Nome (opcional)": "Name (optional)", "Nome da área": "Area name", "Nomes aparecem a partir do zoom": "Names appear from this zoom level", "Nomes sempre visíveis": "Always show names", "Novo": "New", "Novo passo": "New step", "Novo projeto": "New project", "Novo subprojeto": "New subproject", "O que fazer agora: os prazos desta semana, os próximos passos, os números da semana e os projetos que estão ficando esquecidos.": "What to do now: this week's due dates, your next steps, this week's numbers and the projects that are being forgotten.", "O que fica parado vai apagando. Reavive antes de esquecer.": "Whatever sits still slowly fades. Revive it before you forget.", "O que é esse projeto?": "What is this project?", "Onde guardar": "Where to save", "Organizar": "Organize", "Pensando…": "Thinking…", "Ou escolha na lista…": "Or pick from the list…", "Padrão": "Default", "Parece algo novo. Onde guardar?": "Looks like something new. Where should it go?", "Acho que isso é de": "I think this belongs to", ". Confere?": ". Right?", "Passo": "Step", "Passos concluídos": "Finished steps", "Pausado": "Paused", "Pausar": "Pause", "Pensamento": "Thought", "Pessoal": "Personal", "Por região": "By region", "Progresso": "Progress", "Projeto": "Project", "Projetos": "Projects", "Pronto!": "All set!", "Próximo": "Next", "Próximos passos": "Next steps", "Pular tour": "Skip tour", "Pulsos nas ligações": "Pulses on links", "Pulsos nas sinapses": "Pulses on synapses", "Quebre um projeto grande em partes menores, cada uma com seus passos.": "Break a big project into smaller parts, each with its own steps.", "Reavivar": "Revive", "Rede de ideias": "Web of ideas", "Região": "Region", "Remover link": "Remove link", "Remover passo": "Remove step", "Remover área": "Remove area", "Reorganizar": "Rearrange", "Repulsão": "Repulsion", "Restaurar backup": "Restore backup", "Resumo em uma frase": "One-sentence summary", "Rosa": "Pink", "Rotação automática": "Auto-rotate", "Sair": "Leave", "Sair do exemplo": "Leave the example", "Salvo neste aparelho": "Saved on this device", "Saúde": "Health", "Sem ligações diretas": "No direct links", "Sem tempo para organizar? Escreva ou fale qualquer coisa aqui, tipo \"preciso revisar o relatório\". Dá para escrever várias coisas de uma vez, com prazos como \"amanhã\" ou \"sexta\". A Mente sugere onde guardar cada uma e você só confirma.": "No time to organize? Type or say anything here, like \"I need to review the report\". You can write several things at once, with due dates like \"tomorrow\" or \"Friday\". Mente suggests where each one goes and you just confirm.", "Seu navegador não liberou o WebGL, então o cérebro não pode ser desenhado aqui. A lista e o painel continuam funcionando.": "Your browser didn't allow WebGL, so the brain can't be drawn here. The list and the panel still work.", "Seus dados ficam salvos só neste aparelho. Ninguém mais vê.": "Your data is saved only on this device. Nobody else sees it.", "Seus dados ficam só neste aparelho. Para levar a outro, use Ajustes e depois Baixar backup.": "Your data stays only on this device. To take it to another, go to Settings and Download backup.", "Sinapses": "Synapses", "Sobre": "About", "Status": "Status", "Sua mente está vazia": "Your mind is empty", "Subprojetos": "Subprojects", "Sugestão": "Suggestion", "Sugestões e erros": "Suggestions and bugs", "Tamanho dos nós": "Node size", "Tela Ajustes": "Settings screen", "Tela Hoje": "Today screen", "Tela Mente": "Mind screen", "Tela Projetos": "Projects screen", "Tem projetos nela": "It has projects", "Tentar de novo": "Try again", "Todos os projetos em cartões, separados por área, com busca por nome, passo ou anotação.": "All projects as cards, grouped by area, with search by name, step or note.", "Trabalho": "Work", "Trocar a visão": "Switch view", "Trocar visão": "Switch view", "Tudo fica salvo neste aparelho. Use o backup para levar sua mente para outro.": "Everything is saved on this device. Use the backup to take your mind to another one.", "Um modelo de IA pequeno (Qwen 2.5, 0,5B) roda no seu próprio aparelho para organizar seus pensamentos. Grátis, sem servidor e funciona até sem internet depois de baixado.": "A small AI model (Qwen 2.5, 0.5B) runs on your own device to organize your thoughts. Free, no server, and it even works offline once downloaded.", "Baixa cerca de 300 MB uma única vez e usa a placa de vídeo. Em aparelhos simples pode ficar lenta.": "It downloads about 300 MB only once and uses your graphics card. On simpler devices it may be slow.", "Seu navegador não tem WebGPU, então a IA local não roda aqui. Funciona no Chrome ou Edge do computador e em muitos Androids recentes. O organizador simples continua funcionando.": "Your browser doesn't have WebGPU, so the local AI can't run here. It works in Chrome or Edge on a computer and on many recent Android phones. The simple organizer keeps working.", "Ativada. O modelo carrega quando você usar o Organizar pela primeira vez.": "On. The model loads the first time you use Organize.", "Carregar agora": "Load now", "IA local pronta. Use o botão Organizar na tela Mente.": "Local AI ready. Use the Organize button on the Mind screen.", "Preparando…": "Getting ready…", "Um projeto parado apaga pela metade em": "A still project fades by half in", "Um projeto, ideia ou frente de trabalho. Ele acende na região da área escolhida.": "A project, idea or line of work. It lights up in the region of the chosen area.", "Ver a mente em": "See the mind on", "Ver como cérebro": "See as brain", "Ver como rede": "See as network", "Ver como rede de ideias": "See as web of ideas", "Ver exemplo": "See example", "Ver mente de exemplo": "See example mind", "Ver na mente": "See in mind", "Ver o tour de novo": "Take the tour again", "Ver uma mente de exemplo": "See an example mind", "Visão": "View", "Você está vendo uma mente de exemplo. Nada aqui é salvo.": "You're looking at an example mind. Nothing here is saved.", "Voltar": "Back", "ativos": "active", "experimental": "experimental", "neurônios": "neurons", "passos": "steps", "passos abertos": "open steps", "progresso médio": "average progress", "sinapses": "synapses", "vazio": "empty", "Área": "Area", "Áreas como nós": "Areas as nodes", "Áreas e regiões do cérebro": "Areas and brain regions", "Âmbar": "Amber", "↑ ↓ para escolher · Enter para abrir · Esc para fechar": "↑ ↓ to choose · Enter to open · Esc to close", "Ouvindo… pode falar": "Listening… go ahead", "Muitos pedidos agora. Tente de novo em instantes.": "Too many requests right now. Try again in a moment.", "Não consegui organizar agora. Tente de novo.": "I couldn't organize that right now. Try again.", "Não achei nada para guardar nesse pensamento. Tente dizer o que precisa ser feito ou lembrado.": "I found nothing to save in that thought. Try saying what needs to be done or remembered.", "O microfone não foi liberado no navegador.": "The microphone wasn't allowed in the browser.", "Esse arquivo não é um backup válido da Mente.": "This file isn't a valid Mente backup.", "Parte de": "Part of", "menciona este": "mentions this", "Concluir o foco atual": "Finish the current focus", "Desligados": "Unlinked", "Ligados": "Linked", "Pronta": "Ready", "Link inválido": "Invalid link", "Ativar": "Turn on", "Você ainda não fez backup": "You haven't made a backup yet", "Seus dados ficam só neste navegador. Um backup evita perder tudo se ele for limpo.": "Your data lives only in this browser. A backup keeps you from losing everything if it gets cleared.", "Nenhum backup ainda.": "No backup yet.", "O navegador vai manter seus dados guardados.": "The browser will keep your data stored.", "Nebulosas das áreas": "Area nebulas", "Sistema nervoso": "Nervous system", "Ver como sistema nervoso": "See as nervous system", "Coral": "Coral", "Três jeitos de ver": "Three ways to see", "Estes botões trocam a visão: cérebro, sistema nervoso e rede de ideias. Experimente.": "These buttons switch the view: brain, nervous system and web of ideas. Give it a try.", "Organizado pela IA local": "Organized by the local AI", "A IA local não entendeu este pensamento, então usei o organizador simples.": "The local AI didn't understand this thought, so I used the simple organizer.", "Seus números, o que está ficando esquecido e os próximos passos.": "Your numbers, what is being forgotten and your next steps.", "Placa de vídeo não disponível": "Graphics card not available", "Relatório mensal": "Monthly report", "Apresentação para a diretoria": "Board presentation", "Onboarding de novos colegas": "Onboarding new colleagues", "Automatizar planilha de custos": "Automate the cost spreadsheet", "Reunião semanal do time": "Weekly team meeting", "Migrar arquivos para a nuvem": "Move files to the cloud", "Pesquisa de satisfação": "Satisfaction survey", "Manual de processos": "Process manual", "TCC": "Thesis", "Curso de inglês": "English course", "Certificação em nuvem": "Cloud certification", "Leitura: Hábitos Atômicos": "Reading: Atomic Habits", "Curso de Python": "Python course", "Resumo de estatística": "Statistics summary", "Grupo de estudos": "Study group", "Academia 3x por semana": "Gym 3x a week", "Dormir antes da meia-noite": "Sleep before midnight", "Corrida de 5 km": "5 km run", "Check-up anual": "Yearly check-up", "Beber mais água": "Drink more water", "Reserva de emergência": "Emergency fund", "Planilha de gastos": "Expense sheet", "Quitar o cartão": "Pay off the card", "Investir todo mês": "Invest every month", "Comparar planos de celular": "Compare phone plans", "Canal no YouTube": "YouTube channel", "Aprender violão": "Learn guitar", "Fotografia de rua": "Street photography", "Escrever um conto": "Write a short story", "Portfólio online": "Online portfolio", "Podcast com amigos": "Podcast with friends", "Organizar o quarto": "Tidy the bedroom", "Horta na varanda": "Balcony garden", "Consertar o chuveiro": "Fix the shower", "Mudança de apartamento": "Moving apartments", "Compras do mês": "Monthly groceries", "App de receitas": "Recipe app", "Clube do livro": "Book club", "Viagem para o Chile": "Trip to Chile", "Brechó online": "Online thrift shop", "Bot para lembrar contas": "Bill reminder bot", "Curso de culinária": "Cooking class", "Levantar os dados": "Gather the data", "Montar o rascunho": "Build the draft", "Revisar com o time": "Review with the team", "Enviar para aprovação": "Send for approval", "Marcar a reunião": "Book the meeting", "Atualizar a planilha": "Update the spreadsheet", "Assistir a próxima aula": "Watch the next class", "Fazer os exercícios": "Do the exercises", "Revisar anotações": "Review notes", "Separar 1 hora na agenda": "Block 1 hour in the calendar", "Fazer um resumo": "Write a summary", "Marcar horário": "Book a time", "Montar a rotina": "Plan the routine", "Registrar na semana": "Log it this week", "Comprar o que falta": "Buy what's missing", "Anotar gastos da semana": "Write down this week's expenses", "Definir valor fixo": "Set a fixed amount", "Comparar opções": "Compare options", "Cancelar o que não usa": "Cancel what you don't use", "Separar referências": "Gather references", "Fazer o primeiro teste": "Make a first test", "Mostrar para alguém": "Show it to someone", "Publicar a primeira versão": "Publish the first version", "Listar o que precisa": "List what's needed", "Pedir orçamento": "Ask for a quote", "Separar um sábado": "Set aside a Saturday", "Comprar materiais": "Buy materials", "Pesquisar se já existe": "Check if it already exists", "Esboçar no papel": "Sketch it on paper", "Conversar com alguém sobre a ideia": "Talk to someone about the idea", "Escrever o rascunho": "Write the draft", "Ler 5 artigos": "Read 5 papers", "Fichar as citações": "Note the quotes", "Definir a amostra": "Define the sample", "Pasta do TCC no Drive": "Thesis folder on Drive", "Google Acadêmico": "Google Scholar", "Planilha de vendas (OneDrive)": "Sales sheet (OneDrive)", "Criatividade": "Creativity"},ENP={"Capítulo {n}: Introdução": "Chapter {n}: Introduction", "Capítulo {n}: Método": "Chapter {n}: Method", "Capítulo {n}: Revisão": "Chapter {n}: Literature review", "Fazer o tour ({n} minuto)": "Take the tour ({n} minute)", "{n} de {n}": "{n} of {n}", "{n} dias": "{n} days", "{n} mil pontos": "{n}k points", "{n} passos": "{n} steps", "{n} neurônio aceso": "{n} neuron lit", "{n} neurônios acesos": "{n} neurons lit", "há {n} dias": "{n} days ago", "Sem mexer há {n} dias": "Untouched for {n} days", "Baixa cerca de {n} MB uma única vez e usa a placa de vídeo. Em aparelhos simples pode ficar lenta.": "It downloads about {n} MB only once and uses your graphics card. On simpler devices it may be slow.", "Carregando IA {n}%": "Loading AI {n}%", "Academia {n}x por semana": "Gym {n}x a week", "Corrida de {n} km": "{n} km run", "{n} min": "{n} min", "{n} passo": "{n} step", "{n} neurônios": "{n} neurons", "{n} sinapses": "{n} synapses", "{n} passos abertos": "{n} open steps", "{n} ativos": "{n} active"};
const ago2=s=>s==='hoje'?'today':s==='ontem'?'yesterday':s.replace(/^há (\d+) dias$/,'$1 days ago');
const RULES=[
 [/^Entendi (\d+) coisas\. Confere onde cada uma vai:$/,(m,a)=>`I understood ${a} things. Check where each one goes:`],
 [/^Sincronizado há (\d+) min$/,(m,a)=>`Synced ${a} min ago`],[/^Link enviado para (.+)\.$/,(m,a)=>`Link sent to ${a}.`],[/^Erro (\d+)$/,(m,a)=>`Error ${a}`],
 [/^Imagem salva: (.+)$/,(m,a)=>`Image saved: ${a}`],
 [/^(\d+) atrasados?$/,(m,a)=>`${a} overdue`],[/^(\d+) com prazo$/,(m,a)=>`${a} with due dates`],
 [/^Foco de (\d+) min em (.+) começou\. Bom trabalho!$/,(m,a,b)=>`A ${a}-minute focus on ${b} has started. Good work!`],
 [/^Focar (\d+) min em (.+)$/,(m,a,b)=>`Focus ${a} min on ${b}`],
 [/^Passo em (.+)$/,(m,a)=>`Step in ${a}`],[/^passo em (.+)$/,(m,a)=>`step in ${a}`],
 [/^Novo passo em (.+)$/,(m,a)=>`New step in ${a}`],[/^Anotação em (.+)$/,(m,a)=>`Note in ${a}`],
 [/^Novo neurônio em (.+?)(?: · (\d+) (?:passos|passo))?(?: · ligado a (.+))?$/,(m,a,b,c)=>`New neuron in ${TR(a)}${b?` · ${b} step${b==='1'?'':'s'}`:''}${c?` · linked to ${c}`:''}`],
 [/^Toque no neurônio para ligar a (.+)$/,(m,a)=>`Tap the neuron to link it to ${a}`],
 [/^(Ligados|Desligados): (.+) e (.+)$/,(m,a,b,c)=>`${a==='Ligados'?'Linked':'Unlinked'}: ${b} and ${c}`],
 [/^Sessão concluída: \+(.+) em (.+)$/,(m,a,b)=>`Session done: +${a} on ${b}`],
 [/^Mexido (.+?) \((.+)\) · memória viva (\d+)% · nasceu em (.+)$/,(m,a,b,c,d)=>`Touched ${ago2(a)} (${b}) · ${c}% alive · born ${d}`],
 [/^Sem mexer (hoje|ontem)$/,(m,a)=>`Untouched since ${a==='hoje'?'today':'yesterday'}`],
 [/^Focado (.+?) no total(?: · (.+) nos últimos 7 dias)?$/,(m,a,b)=>`Focused ${a} in total${b?` · ${b} in the last 7 days`:''}`],
 [/^(\d+) projetos acesos em (\d+) regiões\. (.+)$/,(m,a,b,c)=>`${a} projects lit across ${b} regions. ${EN[c]||c}`],
 [/^Foco de (\d+) min em (.+)$/,(m,a,b)=>`${a}-minute focus on ${b}`],
 [/^Sair de (.+)$/,(m,a)=>`Leave ${a}`],[/^Faz (\d+) dias sem backup$/,(m,a)=>`${a} days without a backup`],[/^Último backup: (.+)\.(.*)$/,(m,a,b)=>`Last backup: ${a}.${b?' '+(EN[b.trim()]||b.trim()):''}`],[/^Sua mente em (.+)$/,(m,a)=>`Your mind on ${a}`],
 [/^Não carregou: (.+)$/,(m,a)=>`Didn't load: ${EN[a]||a}`],
 [/^Não consegui ligar o microfone aqui(.*)\. Use o microfone do teclado na barra\.$/,(m,a)=>`Couldn't start the microphone here${a}. Use your keyboard's microphone in the bar.`],
 [/^O microfone parou \((.+)\)\.$/,(m,a)=>`The microphone stopped (${a}).`],
 [/^O microfone não foi liberado\. Dá para usar o microfone do teclado do celular na barra\.$/,()=>`The microphone wasn't allowed. You can use your phone keyboard's microphone in the bar.`]];
function tr(s){const k=(s||'').trim();if(!k)return null;if(EN[k]!=null)return s.replace(k,EN[k]);
  for(const[re,f]of RULES){const m=k.match(re);if(m)return s.replace(k,f(...m))}
  const nums=[];const pk=k.replace(/\d+(?:[.,]\d+)?/g,x=>{nums.push(x);return'{n}'});if(nums.length&&ENP[pk]!=null){let i=0;return s.replace(k,ENP[pk].replace(/\{n\}/g,()=>nums[i++]))}return null}
const TR=s=>LANG==='en'?(tr(s)??s):s;
const TA=['placeholder','title','aria-label'];
function trNode(n){const p=n.parentElement;if(!p||p.closest('[data-notr],textarea,script,style'))return;const v=tr(n.nodeValue);if(v!=null&&v!==n.nodeValue)n.nodeValue=v}
function trAttrs(el){if(el.closest&&el.closest('[data-notr]'))return;for(const a of TA){const v=el.getAttribute&&el.getAttribute(a);if(v){const t=tr(v);if(t!=null&&t!==v)el.setAttribute(a,t)}}}
function trEl(root){if(root.nodeType===3){trNode(root);return}if(root.nodeType!==1)return;trAttrs(root);for(const el of root.querySelectorAll('[placeholder],[title],[aria-label]'))trAttrs(el);const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())trNode(n)}
function startI18n(){if(LANG!=='en')return;document.documentElement.lang='en';trEl(document.body);
  new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')trNode(m.target);else if(m.type==='attributes')trAttrs(m.target);else for(const n of m.addedNodes)trEl(n)}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:TA})}

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const br=s=>s?s.split('-').reverse().join('/'):'';
const PAL={neural:['Neural','#3ea6ff'],coral:['Coral','#ff6b5a'],ambar:['Âmbar','#ff9f3a'],bio:['Bio','#3dffb4'],gelo:['Gelo','#d6e9ff'],rosa:['Rosa','#ff5fa8']};
const bodyTint=()=>S.settings.palette&&S.settings.palette!=='neural'?(PAL[S.settings.palette]||PAL.coral)[1]:'#ff6b5a';
const STATUS={ativo:['Ativo','#6ff3ff'],ideia:['Ideia','#c3b5ff'],pausado:['Pausado','#ffb547'],concluido:['Concluído','#5be3a0']};
const LOBES={frontal:['Lobo frontal',[0,.3,.7]],parietal:['Lobo parietal',[0,.66,-.18]],temporal:['Lobo temporal',[.74,-.12,.22]],occipital:['Lobo occipital',[0,.2,-.9]],cerebelo:['Cerebelo',[0,-.5,-.72]]};
const DEF={palette:'neural',density:1,spin:true,pulses:true,labels:true,cord:true,memory:true,half:14,quality:'auto'};
let S;try{S=JSON.parse($('#state').textContent)}catch(e){S={v:1,stamp:0,areas:[],projects:[],settings:{}}}
try{const L=JSON.parse(localStorage.getItem('mente:state')||'null');if(L&&L.stamp>(S.stamp||0))S=L}catch(e){}
/* ---------- Nuvem (Supabase): login por link no e-mail e sincronização ---------- */
const SBU='https://yamnhuanjyejllijvavw.supabase.co',SBK='sb_publishable_ZqMR9favIiiGmkkh6jy-KA_OEuXdkMw';
var CL={s:null,rs:0,busy:false,last:0,err:'',t:null,sent:'',ref:null,justIn:false,ask:null,vers:null};
try{CL.s=JSON.parse(localStorage.getItem('mente:sb')||'null')}catch(e){}
function clSave(){try{CL.s?localStorage.setItem('mente:sb',JSON.stringify(CL.s)):localStorage.removeItem('mente:sb')}catch(e){}}
function jwt(t){try{let b=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';return JSON.parse(decodeURIComponent(escape(atob(b))))}catch(e){return{}}}
function clTake(j){const c=jwt(j.access_token);CL.s={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(+j.expires_in||3600)*1000,id:(j.user&&j.user.id)||c.sub||(CL.s&&CL.s.id),email:(j.user&&j.user.email)||c.email||(CL.s&&CL.s.email)||''};clSave()}
(function(){const h=location.hash;if(!/access_token=|error_description=/.test(h))return;const q=new URLSearchParams(h.slice(1));try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  if(q.get('access_token')){clTake({access_token:q.get('access_token'),refresh_token:q.get('refresh_token'),expires_in:q.get('expires_in')});CL.justIn=true}else CL.err=q.get('error_description')||''})();
function clToken(){if(!CL.s||CL.s.exp-60000>Date.now())return Promise.resolve();if(CL.ref)return CL.ref;
  CL.ref=fetch(SBU+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:SBK,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:CL.s.rt})})
    .then(async r=>{if(r.status===400||r.status===401){CL.s=null;clSave();toast('Sua sessão na nuvem expirou. Entre de novo em Ajustes.');return}if(r.ok)clTake(await r.json())}).catch(()=>{}).finally(()=>{CL.ref=null});return CL.ref}
async function clFetch(path,opt,auth){opt=opt||{};if(auth!==false){await clToken();if(!CL.s)throw new Error('Você saiu da nuvem.')}
  const h=Object.assign({apikey:SBK,'Content-Type':'application/json'},auth!==false?{Authorization:'Bearer '+CL.s.at}:{},opt.headers||{});
  let r;try{r=await fetch(SBU+path,Object.assign({},opt,{headers:h}))}catch(e){throw new Error('Sem conexão com a nuvem.')}
  if(!r.ok){let m='';try{const j=await r.json();m=j.msg||j.message||j.error_description||j.error||''}catch(e){}
    if(r.status===429)m='Muitas tentativas. Espere alguns minutos e tente de novo.';throw new Error(m||('Erro '+r.status))}
  const tx=await r.text();return tx?JSON.parse(tx):null}
const clOn=()=>!!(CL.s&&!DEMO&&location.hash!=='#vitrine');
const devKey=()=>'mente:sbdev';
function clMarkDev(){try{localStorage.setItem(devKey(),CL.s.id)}catch(e){}}
const clDevOk=()=>{try{return localStorage.getItem(devKey())===(CL.s&&CL.s.id)}catch(e){return false}};
function clAdopt(row){const ae=document.activeElement;if(ae&&ae.closest&&ae.closest('#right,#modal')&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName)){CL.rs=0;return false}
  const keep={};for(const k of ['quality','lastBackup','mode','persisted'])if(S.settings[k]!==undefined)keep[k]=S.settings[k];
  const X=row.data;if(!X||!Array.isArray(X.projects))return false;S=X;S.stamp=row.stamp;S.settings=Object.assign({},DEF,X.settings||{},keep);S.settings.net=Object.assign({},NETDEF,S.settings.net||{});
  S.projects.forEach(p=>{if(!p.born)p.born=p.upd||today()});const js=JSON.stringify(S);try{localStorage.setItem('mente:state',js)}catch(e){}IDB.set('state',js).catch(()=>{});
  if(sel&&!proj(sel))sel=null;if(R)uB.uTint.value.set(PAL[S.settings.palette]?.[1]||'#3ea6ff');makeBrain();refresh(true);renderPane();if(MODE==='rede')buildNet();CL.rs=row.stamp;return true}
const baseKey=()=>'mente:sbbase:'+(CL.s&&CL.s.id);
function clBase(){try{return JSON.parse(localStorage.getItem(baseKey())||'null')}catch(e){return null}}
function clSetBase(d){try{localStorage.setItem(baseKey(),JSON.stringify({areas:d.areas,projects:d.projects}))}catch(e){}}
const sig=d=>JSON.stringify({a:d.areas,p:d.projects});
function mergeMind(L,R,B){L=JSON.parse(JSON.stringify(L));R=JSON.parse(JSON.stringify(R));
  const by=a=>new Map((a||[]).map(x=>[x.id,x])),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),pl=(L.stamp||0)>=(R.stamp||0);
  const list=(l,r,b)=>{const Lm=by(l),Rm=by(r),Bm=by(b),out=[],seen=new Set();
    for(const x of [...(l||[]),...(r||[])]){if(seen.has(x.id))continue;seen.add(x.id);const lp=Lm.get(x.id),rp=Rm.get(x.id),bp=Bm.get(x.id);
      const v=eq(lp,bp)?rp:eq(rp,bp)?lp:!lp?rp:!rp?lp:(pl?lp:rp);if(v)out.push(v)}return out};
  const M=Object.assign({},pl?R:L,pl?L:R);M.projects=list(L.projects,R.projects,B&&B.projects);M.areas=list(L.areas,R.areas,B&&B.areas);
  const ids=new Set(M.projects.map(p=>p.id));M.projects.forEach(p=>{p.links=(p.links||[]).filter(i=>ids.has(i));if(p.parent&&!ids.has(p.parent))delete p.parent});
  M.settings=(pl?L:R).settings;M.stamp=Date.now();return M}
async function clUpsert(){await clFetch('/rest/v1/minds?on_conflict=user_id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({user_id:CL.s.id,data:S,stamp:S.stamp})});
  CL.rs=S.stamp;CL.last=Date.now();CL.err='';clSetBase(S);clMarkDev()}
function clMergeIn(row,B){const M=mergeMind(S,Object.assign({},row.data,{stamp:+row.stamp}),B);if(!clAdopt({data:M,stamp:M.stamp}))return false;
  try{localStorage.setItem('mente:state',JSON.stringify(S))}catch(e){}return true}
async function clPush(){if(!clOn()||CL.busy){if(clOn()){clearTimeout(CL.t);CL.t=setTimeout(clPush,2000)}return}CL.busy=true;renderCloud();
  try{const cur=await clFetch('/rest/v1/minds?select=stamp&user_id=eq.'+CL.s.id);const rs=cur&&cur[0]?+cur[0].stamp:0;
    if(rs&&rs!==CL.rs){const row=(await clFetch('/rest/v1/minds?select=data,stamp&user_id=eq.'+CL.s.id))[0],B=clBase();
      if(!B){CL.busy=false;const rp=row.data.projects&&row.data.projects.length;if(rp&&S.projects.length){clAsk(row);return}if(rp){if(clAdopt(row)){clSetBase(row.data);clMarkDev()}renderCloud();return}}
      else if(!clMergeIn(row,B)){CL.busy=false;clearTimeout(CL.t);CL.t=setTimeout(clPush,4000);return}}
    await clUpsert()}catch(e){CL.err=e.message}finally{CL.busy=false;renderCloud()}}
async function clPull(){if(!clOn()||CL.busy||CL.ask)return;CL.busy=true;renderCloud();
  try{const rows=await clFetch('/rest/v1/minds?select=data,stamp&user_id=eq.'+CL.s.id),row=rows&&rows[0];CL.busy=false;
    if(!row){CL.rs=0;await clPush();return}
    const B=clBase(),both=S.projects.length&&row.data&&row.data.projects&&row.data.projects.length;
    if(+row.stamp===(S.stamp||0)){CL.rs=+row.stamp;if(!B)clSetBase(row.data);clMarkDev()}
    else if(!B&&!clDevOk()&&both){clAsk(row);return}
    else if(+row.stamp>(S.stamp||0)){
      if(B&&sig(S)!==sig(B)){if(clMergeIn(row,B)){CL.rs=+row.stamp;await clPush();return}}
      else if(clAdopt(row)){clSetBase(row.data);clMarkDev()}}
    else{await clPush();return}
    CL.last=Date.now();CL.err=''}catch(e){CL.err=e.message}finally{CL.busy=false;renderCloud()}}
function clAsk(row){CL.ask=row;let d=$('#clAsk');if(!d){d=document.createElement('div');d.id='clAsk';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');document.body.appendChild(d)}
  const n=(row.data.projects||[]).length,when=new Date(+row.stamp).toLocaleString(LANG==='en'?'en-US':'pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
  d.innerHTML=`<div class="clbox"><h3>${TR('Qual mente você quer manter?')}</h3><p>${TR('A mente salva na nuvem é diferente da que está neste aparelho. Escolha uma. A outra fica guardada nas versões anteriores.')}</p>
  <button class="clopt" id="clUseC"><b>${TR('A da nuvem')}</b><span>${n} ${TR('projetos')} · ${esc(when)}</span></button>
  <button class="clopt" id="clUseL"><b>${TR('A deste aparelho')}</b><span>${S.projects.length} ${TR('projetos')} · ${esc(new Date(S.stamp||Date.now()).toLocaleString(LANG==='en'?'en-US':'pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}))}</span></button></div>`;d.hidden=false}
async function clResolve(cloud){const row=CL.ask;CL.ask=null;$('#clAsk').hidden=true;if(!row)return;
  if(cloud){IDB.set('antesDaNuvem',JSON.stringify(S)).catch(()=>{});clAdopt(row);clSetBase(row.data);clMarkDev();CL.last=Date.now();renderCloud();toast('Pronto. Este aparelho agora usa a mente da nuvem.')}
  else{CL.rs=+row.stamp;S.stamp=Date.now();try{localStorage.setItem('mente:state',JSON.stringify(S))}catch(e){}await clPush();toast('Pronto. A nuvem agora tem a mente deste aparelho.')}}
async function clSend(email){await clFetch('/auth/v1/otp?redirect_to='+encodeURIComponent(location.origin+location.pathname),{method:'POST',body:JSON.stringify({email,create_user:true})},false)}
function clDelAsk(){let d=$('#clAsk');if(!d){d=document.createElement('div');d.id='clAsk';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');document.body.appendChild(d)}
  d.innerHTML=`<div class="clbox"><h3>${TR('Apagar sua conta na nuvem?')}</h3><p>${TR('Isso apaga seu e-mail, a mente guardada na nuvem e todas as versões anteriores. Não dá para desfazer. A mente deste aparelho continua aqui.')}</p>
  <div class="add"><button class="go danger" id="clDelYes">${TR('Apagar minha conta')}</button><button class="btn" id="clDelNo">${TR('Cancelar')}</button></div></div>`;d.hidden=false}
async function clDel(){const b=$('#clDelYes');if(b)b.disabled=true;
  try{await clFetch('/rest/v1/rpc/delete_me',{method:'POST',body:'{}'});$('#clAsk').hidden=true;CL.s=null;CL.rs=0;CL.last=0;CL.vers=null;clSave();try{localStorage.removeItem(devKey())}catch(e){}renderCloud();toast('Conta apagada. Seus dados na nuvem foram removidos.')}
  catch(e){$('#clAsk').hidden=true;CL.err=/404|Could not find|PGRST202/.test(e.message)?'Apagar conta ainda não está disponível. Tente de novo mais tarde.':e.message;renderCloud()}}
async function clOut(){try{await clFetch('/auth/v1/logout',{method:'POST'})}catch(e){}CL.s=null;CL.rs=0;CL.last=0;CL.vers=null;clSave();renderCloud();toast('Você saiu da nuvem. Seus dados continuam neste aparelho.')}
async function clVersions(){CL.vers='…';renderCloud();try{CL.vers=await clFetch('/rest/v1/mind_versions?select=id,created_at&order=created_at.desc&limit=30')}catch(e){CL.vers=null;CL.err=e.message}renderCloud()}
async function clRestore(id){try{const v=await clFetch('/rest/v1/mind_versions?select=data&id=eq.'+id);if(v&&v[0]&&doImport(JSON.stringify(v[0].data))){toast('Versão restaurada.');CL.vers=null;renderCloud()}}catch(e){CL.err=e.message;renderCloud()}}
function clAgo(){if(!CL.last)return '';const m=Math.floor((Date.now()-CL.last)/60000);return m<1?TR('Sincronizado agora'):TR('Sincronizado há '+m+' min')}
function cloudHTML(){
  if(DEMO)return `<p>${TR('Saia da mente de exemplo para usar a nuvem.')}</p>`;
  if(!CL.s)return CL.sent?`<p>${TR('Link enviado para '+CL.sent+'.')}</p><p class="hint0">${TR('Abra o e-mail neste aparelho e toque no link. Ele pode demorar um minuto e às vezes cai no spam.')}</p><div class="add"><button class="btn" id="clBack">${TR('Usar outro e-mail')}</button></div>`
    :`<p>${TR('Entre com seu e-mail para ter a mesma mente no celular e no computador. Não tem senha: chega um link no seu e-mail.')}</p><form class="add" id="fCloud"><input class="f" id="clMail" type="email" required autocomplete="email" placeholder="${TR('seu@email.com')}"><button class="go">${TR('Enviar link')}</button></form><p class="hint0"><a href="privacidade.html" target="_blank" rel="noopener">${TR('Como cuidamos dos seus dados')}</a></p>${CL.err?`<p class="warn0">${esc(TR(CL.err))}</p>`:''}`;
  const st=CL.busy?TR('Sincronizando...'):CL.err?TR('Erro: ')+esc(TR(CL.err)):clAgo();
  return `<p>${TR('Conectado como')} <b data-notr>${esc(CL.s.email)}</b></p><p class="hint0" id="clSt">${st}</p>
  <div class="add" style="flex-wrap:wrap"><button class="btn" id="clNow">${TR('Sincronizar agora')}</button><button class="btn" id="clVer">${TR('Versões anteriores')}</button><button class="btn" id="clOutB">${TR('Sair da nuvem')}</button></div>
  <p class="hint0"><a href="privacidade.html" target="_blank" rel="noopener">${TR('Privacidade')}</a> · <button class="lnk" id="clDel">${TR('Apagar minha conta')}</button></p>
  ${CL.vers==='…'?`<p class="hint0">${TR('Carregando...')}</p>`:Array.isArray(CL.vers)?(CL.vers.length?`<div class="vers">${CL.vers.map(v=>`<div class="ver"><span>${esc(new Date(v.created_at).toLocaleString(LANG==='en'?'en-US':'pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}))}</span><button class="rv" data-ver="${+v.id}">${TR('Restaurar')}</button></div>`).join('')}</div>`:`<p class="hint0">${TR('Ainda não há versões anteriores. Elas aparecem conforme você usa.')}</p>`):''}`}
function renderCloud(){const b=document.getElementById('cloudBox');const ae=document.activeElement;if(b&&!(b.contains(ae)&&ae.tagName==='INPUT'))b.innerHTML=cloudHTML();else if(b){const s2=document.getElementById('clSt');if(s2)s2.textContent=CL.busy?TR('Sincronizando...'):clAgo()}}
setInterval(()=>{if(!document.hidden)clPull();renderCloud()},45000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)clPull()});

S.settings=Object.assign({},DEF,S.settings||{});
if(LANG==='en'&&!S.settings.enNamed){const M={Trabalho:'Work',Pessoal:'Personal',Estudos:'Studies',Ideias:'Ideas'};S.areas.forEach(a=>{if(M[a.name])a.name=M[a.name]});S.settings.enNamed=true}
S.projects.forEach(p=>{if(!p.born)p.born=p.upd||today()});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const WEAK=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=3;let LITE=false,AUTOLITE=WEAK;let STARKLITE=false;
function qEff(){const q=S.settings.quality||'auto';return q==='leve'||STARKLITE||(q==='auto'&&AUTOLITE)}
const PERF={n:0,t:0,bad:0,skip:0};
function perfTick(dt){if((S.settings.quality||'auto')!=='auto'||LITE)return;if(PERF.skip<90){PERF.skip++;return}
  PERF.n++;PERF.t+=dt;if(PERF.t<3)return;const fps=PERF.n/PERF.t;PERF.n=PERF.t=0;
  if(fps<28){if(++PERF.bad>=2){AUTOLITE=true;applyQ(true);toast('Modo leve ligado para deixar tudo mais fluido. Dá para mudar em Ajustes.')}}else PERF.bad=0}
function toast(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t)}
  t.textContent=TR(m);t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),5200)}
let sel=null,hov=null,tab='n',q='',fArea=null,ART=null,pubT=null,armDel=false;
const area=id=>S.areas.find(a=>a.id===id)||S.areas[0]||{id:'',name:'Sem área',lobe:'frontal',color:'#8796b6'};
const proj=id=>S.projects.find(p=>p.id===id);
const openN=p=>p.tasks.filter(t=>!t.d).length;
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const rng=seed=>{let s=(seed%2147483646)+1;return()=>(s=s*16807%2147483647)/2147483647};
const dnum=s=>{const[a,b,c]=String(s||'').split('-').map(Number);return a?Math.round(Date.UTC(a,b-1,c)/864e5):Math.round(Date.now()/864e5)};
const dueIn=t=>t&&t.due&&!t.d?dnum(t.due)-dnum(today()):null;
const dueCls=t=>{const n=dueIn(t);return n==null?'':n<0?'late':n<=2?'soon':'ok'};
const dueTxt=t=>{const n=dueIn(t);if(n==null)return '';if(n<0)return 'atrasado';if(n===0)return 'hoje';if(n===1)return 'amanhã';const d=new Date(dnum(t.due)*864e5+43200000);return n<7?d.toLocaleDateString(LANG==='en'?'en-US':'pt-BR',{weekday:'short',timeZone:'UTC'}).replace('.',''):d.toLocaleDateString(LANG==='en'?'en-US':'pt-BR',{day:'2-digit',month:'2-digit',timeZone:'UTC'})};
const lateN=p=>p.tasks.filter(t=>dueIn(t)!=null&&dueIn(t)<0).length;
const CAL='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
const dueChip=(t,attr)=>`<label class="due ${dueCls(t)}" title="Prazo">${t.due?`<span>${dueTxt(t)||esc(t.due.split('-').reverse().slice(0,2).join('/'))}</span>`:CAL}<input type="date" ${attr} value="${esc(t.due||'')}" aria-label="Prazo"></label>`;
const fmtDay=n=>br(new Date(n*864e5).toISOString().slice(0,10));
let viewDay=null;const nowDay=()=>viewDay??dnum(today());
const age=p=>Math.max(0,nowDay()-dnum(p.upd));
const fresh=p=>S.settings.memory?Math.max(.12,Math.exp(-age(p)/(+S.settings.half||14))):1;
const ago=n=>n<=0?'hoje':n===1?'ontem':'há '+n+' dias';
let inside=null,insideSet=null;
const kids=id=>S.projects.filter(p=>p.parent===id);
const descSet=id=>{const s=new Set([id]);let ch=true;while(ch){ch=false;for(const p of S.projects)if(p.parent&&s.has(p.parent)&&!s.has(p.id)){s.add(p.id);ch=true}}return s};
const matches=p=>(!insideSet||insideSet.has(p.id))&&(viewDay==null||dnum(p.born||p.upd)<=viewDay)&&(!fArea||p.area===fArea)&&(!q||(p.name+' '+p.desc+' '+p.notes+' '+p.tasks.map(t=>t.t).join(' ')+' '+(p.refs||[]).map(r=>r.t+' '+r.u).join(' ')).toLowerCase().includes(q));

/* ---------- 3D ---------- */
const stage=$('#stage'),cv=$('#cv');
let R=null;
try{if(window.THREE)R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});}catch(e){R=null}
if(!R){$('#nogl').style.display='grid'}
const scene=window.THREE?new THREE.Scene():null;
const cam=window.THREE?new THREE.PerspectiveCamera(38,1,.05,100):null;
const G=window.THREE?new THREE.Group():null;
if(scene){scene.add(G)}
const V=window.THREE?{rx:.12,ry:-.5,rxT:.12,ryT:-.5,d:5.2,dT:5.2,gy:.42,gyT:.42,fk:0,y:0,yT:0}:null;let lastY=0;
let brain=null,nodesO=null,linksO=null,pulsesO=null,NP={},curves=[],pulses=[];
const uB={uOff:{value:Array.from({length:8},()=>new THREE.Vector3())},uPartC:{value:Array.from({length:8},()=>new THREE.Color('#9fdcff'))},uExK:{value:0},uHold:{value:-1},uY:{value:0},uTintB:{value:null},uM:{value:0},uTime:{value:0},uPR:{value:1},uFK:{value:0},uFocus:{value:null},uTint:{value:null},uAct:{value:[]},uActC:{value:[]}};
const fire={};let nodeIdx={},baseSz={},actIds=[],actBase=[],hold=0;
const VS_B=`attribute float aB;attribute float aSize;attribute float aPhase;attribute vec3 aU;attribute vec3 aUC;attribute vec3 aY;attribute float aPart;uniform vec3 uOff[8];uniform vec3 uPartC[8];uniform float uExK;uniform float uHold;uniform float uY;uniform vec3 uTintB;uniform float uM;uniform float uTime;uniform float uPR;uniform float uFK;uniform vec3 uFocus;uniform vec3 uTint;uniform vec4 uAct[12];uniform vec3 uActC[12];varying vec3 vC;varying float vA;
void main(){float yb=smoothstep(aPhase*.35,aPhase*.35+.65,uY);yb=yb*yb*(3.-2.*yb);vec3 p0=mix(position,aY+uOff[int(aPart+.5)],yb);float m=smoothstep(aPhase*.4,aPhase*.4+.6,uM);vec3 p=mix(p0,aU,m*m*(3.-2.*m));vec4 mv=modelViewMatrix*vec4(p,1.);vec3 ac=vec3(0.);for(int i=0;i<12;i++){float dd=distance(p0,uAct[i].xyz);ac+=uActC[i]*uAct[i].w*smoothstep(.42,0.,dd);}ac=min(ac*.45,vec3(.5));float tw=.62+.38*sin(uTime*1.7+aPhase*6.2831);float d=distance(p0,uFocus);float f=uFK*smoothstep(.6-.25*yb,0.,d);
int pi=int(aPart+.5);float own=(aPart<6.5?1.:0.)*uExK*yb,hb=abs(aPart-uHold)<.5?1.75:1.;vC=mix(mix(mix(mix(uTint,uTintB,yb),uPartC[pi]*1.2,own*.82)*aB*1.35*hb,aUC*(.7+aB*.5),m),vec3(1.,.74,.38)*1.4,f*.75*(1.-m))+ac*aB*1.1*(1.-m);vA=tw*(.85+f*.9)+min(length(ac),1.)*.4*(1.-m);gl_PointSize=aSize*uPR*(1.+f*1.1)*(1.+m*.4)*(hb>1.?1.3:1.)*(11./-mv.z);gl_Position=projectionMatrix*mv;}`;
const FS_B=`varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float a=smoothstep(.5,0.,d);gl_FragColor=vec4(vC,a*a*vA*.9);}`;
const VS_N=`attribute vec3 aC;attribute float aSize;attribute float aA;uniform float uPR;varying vec3 vC;varying float vA;
void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vC=aC;vA=aA;gl_PointSize=aSize*uPR*(7.5/-mv.z);gl_Position=projectionMatrix*mv;}`;
const FS_N=`varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float h=smoothstep(.5,0.,d);float c=smoothstep(.15,0.,d);gl_FragColor=vec4(mix(vC,vec3(1.),c*.85),(h*h*.75+c)*vA);}`;
let matB=null,matN=null,matL=null;
if(R){
  LITE=qEff();R.setPixelRatio(LITE?1:Math.min(devicePixelRatio||1,2));R.setClearColor(0x000000,0);
  uB.uFocus.value=new THREE.Vector3(9,9,9);for(let i=0;i<12;i++){uB.uAct.value.push(new THREE.Vector4(0,-99,0,0));uB.uActC.value.push(new THREE.Vector3())}uB.uTint.value=new THREE.Color(PAL[S.settings.palette]?.[1]||'#3ea6ff');uB.uTintB.value=new THREE.Color(bodyTint());
  matB=new THREE.ShaderMaterial({uniforms:uB,vertexShader:VS_B,fragmentShader:FS_B,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  matN=new THREE.ShaderMaterial({uniforms:{uPR:uB.uPR},vertexShader:VS_N,fragmentShader:FS_N,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  matL=new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.6,depthWrite:false,blending:THREE.AdditiveBlending});
}
let BODY=null;
function bodyGeo(){if(BODY)return BODY;const r=rng(97),SEG=[],V3=(x,y,z)=>new THREE.Vector3(x,y,z),LIMB={};
  const poly=(pts,w,tag,part=7)=>{for(let i=0;i<pts.length-1;i++)SEG.push({a:pts[i],b:pts[i+1],w,part,len:pts[i].distanceTo(pts[i+1])*(w>.01?1.7:1)});if(tag)LIMB[tag]=pts};
  for(const s of [1,-1]){
    const arm=[V3(0,1.3,-.02),V3(s*.28,1.27,0),V3(s*.54,1.2,0),V3(s*.66,.82,.02),V3(s*.74,.42,.05),V3(s*.81,.02,.09),V3(s*.87,-.28,.12)];poly(arm,.02,s>0?'armR':'armL',s>0?1:2);
    for(let f=0;f<5;f++)poly([arm[6],V3(s*(.87+.03*(f-2)*.6),-.42-.04*Math.abs(f-2),.12+.035*(f-2)),V3(s*(.88+.045*(f-2)*.6),-.55-.03*Math.abs(f-2),.13+.05*(f-2))],.008,null,s>0?1:2);
    const leg=[V3(0,-.2,-.02),V3(s*.16,-.32,0),V3(s*.22,-.75,.03),V3(s*.24,-1.18,.05),V3(s*.22,-1.62,.01),V3(s*.21,-2.0,-.02),V3(s*.23,-2.1,.15)];poly(leg,.02,s>0?'legR':'legL',s>0?5:6);
    for(let k=0;k<11;k++){const y=1.12-k*.1,wd=k<8?1:1-(k-7)*.12;poly([V3(0,y,-.03),V3(s*.13*wd,y-.02,.08),V3(s*.27*wd,y-.06,.15),V3(s*.37*wd,y-.1,.11),V3(s*.4*wd,y-.14,.02)],.012,null,s>0?3:4)}
    LIMB[s>0?'torsoR':'torsoL']=[V3(s*.26,1.05,.15),V3(s*.32,.6,.15),V3(s*.28,.15,.13),V3(s*.2,-.1,.1)];
    poly([V3(0,1.45,-.02),V3(s*.08,1.55,.08),V3(s*.11,1.66,.12)],.006,null,0);
  }
  poly([V3(0,1.5,-.03),V3(0,.9,-.05),V3(0,.2,-.04),V3(0,-.3,-.03)],.03);
  const base=SEG.slice();
  for(const g of base){const nb=g.w>.01?3:1;for(let q=0;q<nb;q++){if(r()<.25)continue;const st=g.a.clone().lerp(g.b,r()),dir=g.b.clone().sub(g.a).normalize();
    const out=V3(st.x===0?(r()-.5):Math.sign(st.x)*(.3+r()*.7),-.3-r()*.7,(r()-.3)*.8).normalize().lerp(dir,.3).normalize(),L=.06+r()*.16,e=st.clone().addScaledVector(out,L);
    SEG.push({a:st,b:e,w:.006,len:L,part:g.part});if(r()<.6){const e2=e.clone().addScaledVector(V3(out.x+(r()-.5)*.8,out.y-.3,out.z+(r()-.5)*.6).normalize(),L*.6);SEG.push({a:e,b:e2,w:.004,len:L*.6,part:g.part})}}}
  let tot=0;for(const g of SEG){tot+=g.len;g.c=tot}
  BODY={SEG,tot,LIMB,pick(rr){const k=rr()*tot;let lo=0,hi=SEG.length-1;while(lo<hi){const m=(lo+hi)>>1;if(SEG[m].c<k)lo=m+1;else hi=m}const g=SEG[lo],t=rr(),v=g.a.clone().lerp(g.b,t),j=g.w*Math.sqrt(rr());const an=rr()*6.283;v.x+=Math.cos(an)*j;v.z+=Math.sin(an)*j;v.y+=(rr()-.5)*j;v.part=g.part;return v}};return BODY}
const ON_LIMB=['armR','armL','torsoR','legR','legL','torsoL'];
/* Vista explodida do corpo: 0 cabeça, 1-2 braços, 3-4 metades do tronco, 5-6 pernas, 7 coluna (fica no centro). */
const LIMB_PART={armR:1,armL:2,torsoR:3,torsoL:4,legR:5,legL:6};
const EXP_DIR=[[0,.4,.05],[1.15,.18,0],[-1.15,.18,0],[.45,-.02,.32],[-.45,-.02,.32],[.6,-.5,0],[-.6,-.5,0],[0,0,0]].map(a=>new THREE.Vector3(...a));
const EX={k:0,kT:0,hold:-1,pv:Array.from({length:8},()=>new THREE.Vector3()),built:0,snap:0};
function partOfArea(aid){const i=S.areas.findIndex(a=>a.id===aid);return i<0?7:LIMB_PART[ON_LIMB[i%6]]}
function partCenter(i){const B=bodyGeo(),L=B.LIMB,nm=Object.keys(LIMB_PART).find(k=>LIMB_PART[k]===i);return i===0?new THREE.Vector3(0,1.8,0):i===7?new THREE.Vector3(0,.6,0):polyAt(L[nm],.5)}
function stepExplode(dt){if(MODE!=='corpo'){EX.kT=0;EX.hold=-1}
  EX.k+=(EX.kT-EX.k)*(1-Math.pow(.02,dt));if(Math.abs(EX.k-EX.kT)<.001)EX.k=EX.kT;
  let sum=0;for(let i=0;i<8;i++){if(i!==EX.hold){const f=Math.pow(.0025,dt);EX.pv[i].multiplyScalar(f);if(EX.pv[i].lengthSq()<1e-6)EX.pv[i].set(0,0,0)}
    uB.uOff.value[i].copy(EXP_DIR[i]).multiplyScalar(EX.k).add(EX.pv[i]);sum+=uB.uOff.value[i].length()}
  uB.uExK.value=Math.min(1,EX.k/.6);uB.uHold.value=EX.hold;
  if(EX.k>.001)for(let i=0;i<7;i++){const a=i?S.areas.find(a=>partOfArea(a.id)===i):null;uB.uPartC.value[i].set(a?a.color:'#9fdcff')}
  if(Math.abs(sum-EX.built)>.006){EX.built=sum;return true}return false}
function polyAt(pts,t){const L=[];let tot=0;for(let i=0;i<pts.length-1;i++){const d=pts[i].distanceTo(pts[i+1]);L.push(d);tot+=d}let k=t*tot;for(let i=0;i<L.length;i++){if(k<=L[i])return pts[i].clone().lerp(pts[i+1],L[i]?k/L[i]:0);k-=L[i]}return pts[pts.length-1].clone()}
function bodyLayout(){const B=bodyGeo(),out={};
  S.areas.forEach((a,i)=>{const limb=B.LIMB[ON_LIMB[i%6]],ps=S.projects.filter(p=>p.area===a.id&&!(p.parent&&proj(p.parent))).sort((x,y)=>(x.born||'').localeCompare(y.born||'')||x.id.localeCompare(y.id));
    ps.forEach((p,j)=>{const t=(j+1)/(ps.length+1)*.88+.06,v=polyAt(limb,t),r=rng(hash(p.id+'b'));v.z+=.05+r()*.05;v.x+=(r()-.5)*.05;out[p.id]=v})});
  for(let pass=0;pass<6;pass++)for(const p of S.projects){if(out[p.id]||!p.parent)continue;const pv=out[p.parent];if(!pv)continue;const sib=kids(p.parent),i=sib.indexOf(p),an=i*2.39;out[p.id]=pv.clone().add(new THREE.Vector3(Math.cos(an)*.1,Math.sin(an)*.1,.04))}
  for(const p of S.projects)if(!out[p.id])out[p.id]=new THREE.Vector3(0,1.8,0);return out}
function makeBrain(){
  if(!R)return;
  if(brain){G.remove(brain);brain.geometry.dispose()}
  const n=Math.round(30000*S.settings.density*(LITE?.55:1)),r=rng(11),P=[],B=[],Z=[],H=[];
  const add=(x,y,z,b,s)=>{P.push(x,y,z);B.push(b);Z.push(s);H.push(r())};
  const unit=()=>{let x,y,z,d;do{x=r()*2-1;y=r()*2-1;z=r()*2-1;d=x*x+y*y+z*z}while(d>1||d<1e-4);d=Math.sqrt(d);return[x/d,y/d,z/d]};
  for(let i=0,m=n*.7;i<m;i++){
    const s=i%2?1:-1,[ux,uy,uz]=unit();
    const g=1+.05*Math.sin(13*uy+5*Math.sin(4*uz))*Math.cos(10*uz+3*ux)+.025*Math.sin(23*uy+17*uz+ux*9);
    const shell=r()<.86,k=shell?(1-.09*r()**2)*g:Math.cbrt(r())*.88;
    let x=s*.34+ux*.6*k,y=uy*.8*k,z=uz*1.1*k;
    if(s*x<.035)x=s*(.035+r()*.025);
    if(y<-.26)y=-.26+(y+.26)*.5;
    if(y<.05&&z>-.35)x*=1.06;
    x*=1-.12*Math.max(0,z)/1.1;
    let b=shell?.5+r()*.55:.3+r()*.3;if(r()<.012)b=2.4;
    add(x,y+.05,z,b,shell?1.2+r()*1.6:1+r());
  }
  const c1=B.length;
  for(let i=0,m=n*.1;i<m;i++){const[ux,uy,uz]=unit(),k=r()<.85?1-.08*r():Math.cbrt(r());let y=-.48+uy*.25*k+.016*Math.sin(uy*40);add(ux*.5*k,y,-.7+uz*.33*k,.45+r()*.5,1+r()*1.3)}
  for(let i=0,m=n*.035;i<m;i++){const t=r(),a=r()*6.283,rd=(.14-.06*t)*Math.sqrt(r());add(Math.cos(a)*rd,-.28-.8*t,-.22-.2*t+Math.sin(a)*rd,.5+r()*.5,1+r()*1.2)}
  const c3=B.length;
  if(S.settings.cord){
    const cz=t=>-.42-.1*Math.sin(t*3.4);
    for(let i=0,m=n*.07;i<m;i++){const t=r()**1.1,a=r()*6.283,rd=.065*(1-.45*t)*Math.sqrt(r());add(Math.cos(a)*rd,-1.08-2*t,cz(t)+Math.sin(a)*rd,.55+r()*.6,1+r()*1.1)}
    var c4=B.length;
    for(let i=0,m=n*.06;i<m;i++){
      const j=i%20,s=(i>>1)%2?1:-1,t=r(),lv=j/20,len=.22+.32*((j*7)%5)/5,y0=-1.12-lv*1.95;
      let x=s*t*len,y=y0-t*len*.55-t*t*.15,z=cz(lv)+t*len*(.2+.25*Math.sin(j*1.7));
      const jt=.012*(1+t*3);add(x+(r()-.5)*jt,y+(r()-.5)*jt,z+(r()-.5)*jt,.32+r()*.4,.9+r()*.8);
    }
  }
  for(let i=0;i<500;i++){const[ux,uy,uz]=unit(),k=1.6+r()*2.6;add(ux*k,uy*k-.6,uz*k,.18+r()*.2,.8+r())}
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
  geo.setAttribute('aB',new THREE.Float32BufferAttribute(B,1));
  geo.setAttribute('aSize',new THREE.Float32BufferAttribute(Z,1));
  geo.setAttribute('aPhase',new THREE.Float32BufferAttribute(H,1));
  {const N=B.length,Y=new Float32Array(N*3),PT=new Float32Array(N),rb=rng(23),BG=bodyGeo();const cc4=typeof c4==='number'?c4:c3;
    for(let i=0;i<N;i++){let x=P[i*3],y=P[i*3+1],z=P[i*3+2],v;
      if(i<c1&&rb()<.76){v=BG.pick(rb)}
      else if(i<c3){v={x:x*.25,y:1.8+(y-.12)*.25,z:z*.25,part:0}}
      else if(i<cc4){const t=Math.min(1,Math.max(0,(-1.08-y)/2));v={x:x*.55,y:1.6-t*1.85,z:-.04+(z+.42+.1*Math.sin(t*3.4))*.5,part:7}}
      else v=BG.pick(rb);
      Y[i*3]=v.x;Y[i*3+1]=v.y;Y[i*3+2]=v.z;PT[i]=v.part??7}
    geo.setAttribute('aY',new THREE.BufferAttribute(Y,3));geo.setAttribute('aPart',new THREE.BufferAttribute(PT,1))}
  geo.setAttribute('aU',new THREE.BufferAttribute(new Float32Array(P),3));geo.setAttribute('aUC',new THREE.BufferAttribute(new Float32Array(B.length*3).fill(.6),3));
  brain=new THREE.Points(geo,matB);brain.frustumCulled=false;G.add(brain);
}
function layout(){
  NP={};const pts=[];
  for(const p of S.projects){
    if(p.parent&&proj(p.parent))continue;
    const a=area(p.area),lobe=LOBES[a.lobe]?LOBES[a.lobe][1]:LOBES.frontal[1],r=rng(hash(p.id));
    let x,y=lobe[1]+(r()-.5)*.4,z=lobe[2]+(r()-.5)*.44;
    if(a.lobe==='temporal')x=(r()<.5?-1:1)*(.6+r()*.22);else if(a.lobe==='cerebelo')x=(r()-.5)*.7;else x=(r()*2-1)*.55;
    pts.push({id:p.id,v:new THREE.Vector3(x,y,z),cb:a.lobe==='cerebelo'});
  }
  for(let it=0;it<30;it++)for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
    const a=pts[i].v,b=pts[j].v,d=a.distanceTo(b);
    if(d<.42){const push=b.clone().sub(a).normalize().multiplyScalar((.42-d)/2+.001);if(!push.lengthSq())push.set(.01,0,0);a.sub(push);b.add(push)}
  }
  for(const o of pts){const v=o.v;if(o.cb){v.y=Math.min(Math.max(v.y,-.7),-.35);v.z=Math.min(v.z,-.5)}else{const e=(v.x/.98)**2+((v.y-.05)/.84)**2+(v.z/1.12)**2;if(e>.72)v.multiplyScalar(Math.sqrt(.72/e))}NP[o.id]=v}
  for(let pass=0;pass<6;pass++)for(const p of S.projects){if(NP[p.id]||!p.parent)continue;const pv=NP[p.parent];if(!pv)continue;
    const sib=kids(p.parent),i=sib.indexOf(p),r=rng(hash(p.id+'c')),an=i*2.39+r()*.5,rad=.15+.03*(i%3);
    const v=pv.clone().add(new THREE.Vector3(Math.cos(an)*rad,Math.sin(an)*rad*.8,Math.sin(an*1.3)*rad*.6));const e=(v.x/.98)**2+((v.y-.05)/.84)**2+(v.z/1.12)**2;if(e>.8)v.multiplyScalar(Math.sqrt(.8/e));NP[p.id]=v}
  for(const p of S.projects)if(!NP[p.id])NP[p.id]=new THREE.Vector3(0,.3,0);
}
function bez(a,b,lift){const m=a.clone().add(b).multiplyScalar(.5);const out=m.clone().multiplyScalar(lift).add(new THREE.Vector3(0,.12,0));const c=new THREE.QuadraticBezierCurve3(a,out,b);return c.getPoints(24)}
function buildGraph(){
  if(!R)return;
  layout();if(V&&V.y>.001){const bd=bodyLayout(),e=V.y*V.y*(3-2*V.y);for(const id in NP)if(bd[id]){NP[id]=NP[id].clone().lerp(bd[id],e);const pr=proj(id);if(pr&&EX.built)NP[id].addScaledVector(uB.uOff.value[partOfArea(pr.area)],e)}}nodeIdx={};baseSz={};
  for(const o of [nodesO,linksO,pulsesO])if(o){G.remove(o);o.geometry.dispose()}
  const P=[],C=[],Z=[],A=[],LP=[],LC=[];curves=[];pulses=[];
  const col=h=>new THREE.Color(h);
  const vis=p=>matches(p);
  for(const p of S.projects){
    const v=NP[p.id],c=col(area(p.area).color),on=vis(p),isS=sel===p.id;
    const fr=fresh(p),base=(15+Math.min(p.tasks.length,8)*1.3)*(.72+.38*fr);
    const al=(p.status==='pausado'?.55:p.status==='concluido'?.7:1)*(on?1:.12)*(.28+.72*fr);
    nodeIdx[p.id]=P.length/3;baseSz[p.id]=isS?base*1.7:hov===p.id?base*1.35:base;
    P.push(v.x,v.y,v.z);C.push(c.r,c.g,c.b);Z.push(baseSz[p.id]);A.push(isS?1.2:al);
    const r=rng(hash(p.id+'t'));
    p.tasks.forEach((t,i)=>{
      const th=r()*6.283,ph=Math.acos(r()*2-1),rad=.11+r()*.06;
      const tv=v.clone().add(new THREE.Vector3(Math.sin(ph)*Math.cos(th)*rad,Math.cos(ph)*rad,Math.sin(ph)*Math.sin(th)*rad));
      const tc=c.clone().lerp(new THREE.Color('#ffffff'),.35);
      P.push(tv.x,tv.y,tv.z);C.push(tc.r,tc.g,tc.b);Z.push(5.5);A.push((t.d?.3:.95)*(on?1:.12)*(.4+.6*fr));
      LP.push(v.x,v.y,v.z,tv.x,tv.y,tv.z);const k=(on?.45:.06)*(t.d?.5:1);LC.push(c.r*k,c.g*k,c.b*k,c.r*k,c.g*k,c.b*k);
    });
  }
  const seg=(pts,c1,c2,k)=>{for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],f1=i/(pts.length-1),f2=(i+1)/(pts.length-1);LP.push(a.x,a.y,a.z,b.x,b.y,b.z);const m1=c1.clone().lerp(c2,f1),m2=c1.clone().lerp(c2,f2);LC.push(m1.r*k,m1.g*k,m1.b*k,m2.r*k,m2.g*k,m2.b*k)}};
  const done=new Set();
  for(const p of S.projects){if(!p.parent||!proj(p.parent))continue;const o=proj(p.parent),key=[p.id,o.id].sort().join('|');if(done.has(key))continue;done.add(key);
    const pts=bez(NP[o.id],NP[p.id],1.02),on=vis(p)&&vis(o);seg(pts,col(area(o.area).color),col(area(p.area).color),on?.75:.08);curves.push(pts);if(on)pulses.push({c:curves.length-1,t:Math.random(),s:.25})}
  for(const p of S.projects)for(const lid of linkIds(p)){
    const o=proj(lid);if(!o)continue;const key=[p.id,o.id].sort().join('|');if(done.has(key))continue;done.add(key);
    const pts=bez(NP[p.id],NP[o.id],1.3),on=vis(p)&&vis(o),hl=sel&&(sel===p.id||sel===o.id);
    seg(pts,col(area(p.area).color),col(area(o.area).color),hl?1:on?.6:.08);
    curves.push(pts);if(on){pulses.push({c:curves.length-1,t:Math.random(),s:.18+Math.random()*.12});pulses.push({c:curves.length-1,t:Math.random(),s:-.2-Math.random()*.1})}
  }
  for(const a of S.areas){
    const ps=S.projects.filter(p=>p.area===a.id);
    for(let i=0;i<ps.length-1;i++){
      const p=ps[i],o=ps[i+1],key=[p.id,o.id].sort().join('|');if(done.has(key))continue;done.add(key);
      const pts=bez(NP[p.id],NP[o.id],1.08),on=vis(p)&&vis(o);
      seg(pts,col(a.color),col(a.color),on?.28:.05);curves.push(pts);if(on)pulses.push({c:curves.length-1,t:Math.random(),s:.12+Math.random()*.1});
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aC',new THREE.Float32BufferAttribute(C,3));
  g.setAttribute('aSize',new THREE.Float32BufferAttribute(Z,1));g.setAttribute('aA',new THREE.Float32BufferAttribute(A,1));
  nodesO=new THREE.Points(g,matN);
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(LP,3));lg.setAttribute('color',new THREE.Float32BufferAttribute(LC,3));
  linksO=new THREE.LineSegments(lg,matL);
  const pg=new THREE.BufferGeometry(),n=Math.max(pulses.length,1);
  pg.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(n*3),3));
  pg.setAttribute('aC',new THREE.Float32BufferAttribute(new Float32Array(n*3).map((_,i)=>[1,.85,.6][i%3]),3));
  pg.setAttribute('aSize',new THREE.Float32BufferAttribute(new Float32Array(n).fill(8),1));
  pg.setAttribute('aA',new THREE.Float32BufferAttribute(new Float32Array(n),1));
  pulsesO=new THREE.Points(pg,matN);
  G.add(linksO);G.add(nodesO);G.add(pulsesO);
  if(sel&&NP[sel])uB.uFocus.value.copy(NP[sel]);
  updateAct();
}
function updateAct(){
  const L=S.projects.filter(p=>matches(p)&&NP[p.id]).map(p=>[p,fresh(p)*(p.status==='ativo'?.6:.3)]).sort((a,b)=>b[1]-a[1]).slice(0,12);
  for(let i=0;i<12;i++){const v=uB.uAct.value[i],c=uB.uActC.value[i],e=L[i];
    if(e){const n=NP[e[0].id],col=new THREE.Color(area(e[0].area).color);v.set(n.x,n.y,n.z,S.settings.memory?e[1]:0);c.set(col.r,col.g,col.b);actIds[i]=e[0].id;actBase[i]=v.w}else{v.w=0;actIds[i]=null;actBase[i]=0}}
}
function stepFire(){
  const sa=nodesO&&nodesO.geometry.attributes.aSize;
  for(const id in fire){
    const k=1-(T-fire[id])/1.8,i=nodeIdx[id],j=actIds.indexOf(id);
    if(k<=0){delete fire[id];if(sa&&i!=null){sa.setX(i,baseSz[id]);sa.needsUpdate=true}if(j>=0)uB.uAct.value[j].w=actBase[j];continue}
    if(sa&&i!=null){sa.setX(i,baseSz[id]*(1+2.4*k*k));sa.needsUpdate=true}
    if(j>=0)uB.uAct.value[j].w=actBase[j]+k*1.8;
  }
}
function stepPulses(dt){
  if(!pulsesO)return;const pa=pulsesO.geometry.attributes.position,aa=pulsesO.geometry.attributes.aA;
  pulses.forEach((p,i)=>{
    p.t=((p.t+dt*p.s)%1+1)%1;const pts=curves[p.c],f=p.t*(pts.length-1),k=Math.floor(f),w=f-k,a=pts[k],b=pts[Math.min(k+1,pts.length-1)];
    pa.setXYZ(i,a.x+(b.x-a.x)*w,a.y+(b.y-a.y)*w,a.z+(b.z-a.z)*w);aa.setX(i,S.settings.pulses?Math.sin(Math.PI*p.t)*.95:0);
  });
  pa.needsUpdate=true;aa.needsUpdate=true;
}
function focusOn(id){
  if(!R)return;const v=NP[id];if(!v)return;
  if(V.yT){let ry=0;while(ry-V.ry>Math.PI)ry-=2*Math.PI;while(ry-V.ry<-Math.PI)ry+=2*Math.PI;V.ryT=ry;V.rxT=0;V.gxT=-v.x;V.gyT=-v.y;V.dT=Math.min(V.dT,3.4);return}
  let ry=Math.atan2(-v.x,v.z);const h=Math.hypot(v.x,v.z),rx=Math.atan2(v.y,h);
  while(ry-V.ry>Math.PI)ry-=2*Math.PI;while(ry-V.ry<-Math.PI)ry+=2*Math.PI;
  V.ryT=ry;V.rxT=rx;V.dT=Math.min(V.dT,V.yT?4.6:3.1);V.gyT=0;
}
const homeD=()=>(V&&V.yT?6.7:5.2)*Math.max(1,(.8/Math.max(cam.aspect,.3))**(V&&V.yT?.7:.45));
function unfocus(){if(!V)return;V.gxT=0;V.dT=homeD();V.gyT=V.yT?.02:.42;V.rxT=V.yT?.04:.12}
const tmp=window.THREE?new THREE.Vector3():null;
function scr(id){const w=stage.clientWidth,h=stage.clientHeight;tmp.copy(NP[id]).applyMatrix4(G.matrixWorld);const z=tmp.z;tmp.project(cam);return{x:(tmp.x+1)/2*w,y:(1-tmp.y)/2*h,z,ok:tmp.z<1}}
let pickR=26;
function pick(x,y){let best=null,bd=pickR;for(const p of S.projects){if(!NP[p.id]||!matches(p))continue;const s=scr(p.id);if(!s.ok)continue;const d=Math.hypot(s.x-x,s.y-y);if(d<bd){bd=d;best=p.id}}return best}
function renderLabels(){$('#labels').innerHTML=S.projects.map(p=>`<div class="lb" data-l="${esc(p.id)}">${esc(p.name)}<small>${openN(p)}</small></div>`).join('')}
function stepLabels(){
  const L=[];for(const el of $('#labels').children){const id=el.dataset.l,p=proj(id);if(!p||!NP[id]){el.style.opacity=0;continue}const s=scr(id);L.push({el,id,p,s,pri:id===sel?3:id===hov?2:0})}
  L.sort((a,b)=>b.pri-a.pri||b.s.z-a.s.z);const placed=[];
  for(const o of L){
    const{el,id,p,s}=o;if(!el._w)el._w=el.offsetWidth||120;
    const show=(S.settings.labels&&MODE!=='corpo'&&matches(p))||o.pri>0,back=s.z<G.position.z-.15;
    const W=stage.clientWidth,lx=Math.min(Math.max(s.x,el._w/2+6),W-el._w/2-6),r={x:lx-el._w/2,y:s.y-44,w:el._w,h:28},hit=placed.some(q=>r.x<q.x+q.w+4&&q.x<r.x+r.w+4&&r.y<q.y+q.h&&q.y<r.y+r.h);
    const vis=s.ok&&show&&(o.pri>0||!hit);if(vis)placed.push(r);
    el.style.opacity=!vis?0:o.pri>0?1:back?.35:.88;
    el.style.transform=`translate(${lx.toFixed(1)}px,${s.y.toFixed(1)}px) translate(-50%,-160%)`;
    el.classList.toggle('sel',id===sel);
  }
}
function resize(){if(!R)return;const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);cam.aspect=w/Math.max(h,1);cam.updateProjectionMatrix();if(!sel&&!resize.done){V.d=V.dT=homeD();resize.done=1}uB.uPR.value=R.getPixelRatio()*Math.max(.55,h/900)}
const ro=new ResizeObserver(resize);ro.observe(stage);
let last=performance.now(),T=0;
function applyQ(rebuild){const was=LITE;LITE=qEff();if(R){R.setPixelRatio(LITE?1:Math.min(devicePixelRatio||1,2));resize();if(rebuild||was!==LITE)makeBrain()}if(MODE==='rede')netDraw();const qd=document.getElementById('qv');if(qd)qd.textContent=qLabel()}
window.menteInfo=()=>({lite:LITE,weak:WEAK,points:brain?brain.geometry.attributes.position.count:0,pr:R?R.getPixelRatio():0,quality:S.settings.quality});
function qLabel(){const q=S.settings.quality||'auto';return q==='auto'?(LITE?'agora no leve':'agora no completo'):''}
function loop(now){
  requestAnimationFrame(loop);if(!R||document.hidden||SCR!=='mente'||(MODE==='rede'&&!morph)){last=now;return}
  const rdt=(now-last)/1000,dt=Math.min(.05,rdt);last=now;if(rdt<1)perfTick(rdt);T+=dt*(reduce?.3:1);
  if(S.settings.spin&&!sel&&!drag&&!reduce&&T>hold&&!morph)V.ryT+=dt*(V.yT?.05:.09);
  const k=1-Math.pow(.004,dt);
  V.rx+=(V.rxT-V.rx)*k;V.ry+=(V.ryT-V.ry)*k;V.d+=(V.dT-V.d)*k;V.gy+=(V.gyT-V.gy)*k;V.gx=(V.gx||0)+((V.gxT||0)-(V.gx||0))*k;V.fk+=((sel?1:0)-V.fk)*k;
  const sh=(mob()&&app.classList.contains('showR'))?$('#right').offsetHeight*.5:0;V.off=(V.off||0)+(sh-(V.off||0))*k;
  V.offx=(V.offx||0)+(-dOffX()-(V.offx||0))*k;
  const w=stage.clientWidth,hh=stage.clientHeight;if(Math.abs(V.off)>.5||Math.abs(V.offx)>.5)cam.setViewOffset(w,hh,V.offx,V.off,w,hh);else if(cam.view&&cam.view.enabled)cam.clearViewOffset();
  G.rotation.set(V.rx,V.ry,0);G.position.y=V.gy;G.position.x=V.gx||0;cam.position.set(0,0,V.d);cam.lookAt(0,0,0);
  if(morph){const f=Math.min(1,(now-morph.t0)/1700);uB.uM.value=morph.dir>0?f:1-f;
    if(morph.dir>0&&f>.55&&!morph.shown){morph.shown=1;MODE='rede';stage.classList.add('rede');nAlpha=.03}
    if(f>=1){stage.classList.remove('morph');morph=null}}
  {const vis=uB.uM.value<.03;for(const o of [nodesO,linksO,pulsesO])if(o)o.visible=vis}
  V.y+=(V.yT-V.y)*(1-Math.pow(.18,dt));if(Math.abs(V.yT-V.y)<.0015)V.y=V.yT;uB.uY.value=V.y;
  const exMoved=stepExplode(dt);
  if(Math.abs(V.y-lastY)>.004||(V.y===V.yT&&lastY!==V.y)||exMoved){lastY=V.y;buildGraph()}
  uB.uTime.value=T;uB.uFK.value=V.fk*(1-uB.uM.value);
  G.updateMatrixWorld();stepFire();stepPulses(dt*(reduce?.4:1));stepLabels();R.render(scene,cam);
}
/* pointer */
let drag=false,downAt=null,ptrs=new Map(),pinch0=0;
stage.addEventListener('pointerdown',e=>{if(MODE==='rede')return;pickR=e.pointerType==='touch'?38:26;if(e.target.closest('#legend,#zoom,#cap,#demoBar,#netui,#empty,#inBar'))return;stage.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});downAt={x:e.clientX,y:e.clientY,moved:0};if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y)}});
stage.addEventListener('pointermove',e=>{
  if(MODE==='rede')return;const r=stage.getBoundingClientRect();
  if(ptrs.has(e.pointerId)&&V){
    const p=ptrs.get(e.pointerId),dx=e.clientX-p.x,dy=e.clientY-p.y;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ptrs.size===2){const[a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch0){V.dT=Math.min(10,Math.max(2,V.dT*pinch0/d))}pinch0=d;return}
    downAt.moved+=Math.abs(dx)+Math.abs(dy);
    if(downAt.moved>5){drag=true;stage.classList.add('drag');V.ryT+=dx*.0065;V.rxT=Math.max(-1.3,Math.min(1.3,V.rxT+dy*.0065))}
  }else if(R&&!e.target.closest('#cap,#zoom,#legend')){const h=pick(e.clientX-r.left,e.clientY-r.top);if(h!==hov){hov=h;stage.classList.toggle('hov',!!h);buildGraph()}}
});
const up=e=>{if(MODE==='rede'||!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);if(ptrs.size<2)pinch0=0;
  if(!drag&&downAt&&ptrs.size===0&&R){const r=stage.getBoundingClientRect(),h=pick(e.clientX-r.left,e.clientY-r.top);if(linking)finishLink(h);else if(h)select(h);else if(sel)select(null)}
  if(ptrs.size===0){drag=false;stage.classList.remove('drag')}};
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
stage.addEventListener('pointerleave',()=>{if(MODE==='rede')return;if(hov&&!ptrs.size){hov=null;stage.classList.remove('hov');buildGraph()}});
stage.addEventListener('wheel',e=>{if(MODE==='rede'||!V||e.target.closest('#cap'))return;e.preventDefault();V.dT=Math.min(10,Math.max(2,V.dT*Math.exp(e.deltaY*.0012)))},{passive:false});
$('#zi').onclick=()=>{if(MODE==='rede')netZoom(1.25);else if(V)V.dT=Math.max(2,V.dT*.8)};$('#zo').onclick=()=>{if(MODE==='rede')netZoom(.8);else if(V)V.dT=Math.min(10,V.dT*1.25)};

/* ---------- UI ---------- */
const app=$('#app'),mob=()=>innerWidth<=700;
let SCR='mente';app.dataset.scr='mente';
const dOffX=()=>(!mob()&&app.classList.contains('showR')&&SCR==='mente')?-Math.min(400,innerWidth)*.5:0;
function renderList(){
  $('#list').innerHTML=S.areas.map(a=>{
    const ps0=S.projects.filter(p=>p.area===a.id&&matches(p)),ps=[],seenL=new Set();
    const put=(p,d)=>{if(seenL.has(p.id))return;seenL.add(p.id);p._d=d;ps.push(p);for(const c of ps0)if(c.parent===p.id)put(c,d+1)};
    for(const p of ps0)if(!p.parent||!ps0.some(x=>x.id===p.parent))put(p,0);for(const p of ps0)put(p,0);
    return `<div class="grp"><div class="gh"><i style="background:${esc(a.color)}"></i>${esc(a.name)}<span>${ps.length}</span></div>${ps.length?ps.map(p=>`<button class="it${sel===p.id?' on':''}${fresh(p)<.4?' old':''}${p._d?' sub':''}" style="${p._d?'--d:'+Math.min(p._d,3):''}" data-go="${esc(p.id)}"><b>${esc(p.name)}</b><small><span style="color:${STATUS[p.status]?.[1]}">${esc(STATUS[p.status]?.[0]||'')}</span>${age(p)>=3?`<em> · ${age(p)}d</em>`:''}</small><span class="mini"><u style="width:${+p.progress||0}%;background:${esc(a.color)}"></u></span></button>`).join(''):`<div class="empty">${q||fArea?'Nada aqui na busca':'Nenhum neurônio ainda'}</div>`}</div>`;
  }).join('');
}
function renderLegend(){$('#legend').innerHTML=S.areas.map(a=>`<button class="chip${fArea===a.id?' on':fArea?' off':''}" data-fa="${esc(a.id)}" style="${fArea===a.id?'color:'+esc(a.color):''}"><i style="background:${esc(a.color)}"></i><span style="color:var(--ink)">${esc(a.name)}</span></button>`).join('')}
function renderBar(){
  const ps=S.projects,links=new Set();ps.forEach(p=>linkIds(p).forEach(l=>links.add([p.id,l].sort().join('|'))));
  const open=ps.reduce((s,p)=>s+openN(p),0),act=ps.filter(p=>p.status==='ativo').length;
  const st=DEMO?['pend','Exemplo, nada é salvo']:ART?(pubT?['pend','Salvando…']:['','Salvo']):['','Salvo neste aparelho'];
  $('#bar').innerHTML=`<span><b>${ps.length}</b> neurônios</span><span class="hs"><b>${links.size}</b> sinapses</span><span><b>${open}</b> passos</span><span class="hx"><b>${act}</b> ativos</span><span id="sv" class="${st[0]}"><i></i>${st[1]}</span>`;
}
const opt=(o,v)=>Object.entries(o).map(([k,x])=>`<option value="${esc(k)}"${k===v?' selected':''}>${esc(Array.isArray(x)?x[0]:x)}</option>`).join('');
const aopt=v=>S.areas.map(a=>`<option value="${esc(a.id)}"${a.id===v?' selected':''}>${esc(a.name)}</option>`).join('');
function renderPane(){
  const p=sel&&proj(sel);if(p)$('#pane').innerHTML=paneDetail(p);armDel=false;fit();
  $('#hojeBody').innerHTML=paneOverview();
  if(!$('#scrAj').contains(document.activeElement)||document.activeElement.type==='button'||document.activeElement.tagName==='BUTTON')$('#ajBody').innerHTML=paneSettings();
}
function go(s){SCR=s;app.dataset.scr=s;for(const b of document.querySelectorAll('.nb[data-scr]'))b.classList.toggle('on',b.dataset.scr===s);
  if(s!=='mente')$('#netPanel').hidden=true;else resize();stopLink&&linking&&stopLink();renderPane();const sc=$('#scr'+{hoje:'Hoje',proj:'Proj',aj:'Aj'}[s]);if(sc)sc.scrollTop=0}
const dayStr=o=>{const d=new Date(Date.now()-o*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const EXAMPLE=()=>[
 {id:'ex-relatorio',name:'Relatório mensal',area:'trabalho',status:'ativo',progress:40,desc:'Fechar os números do mês e apresentar para a equipe.',tasks:[{t:'Juntar os dados de vendas',d:true},{t:'Montar os gráficos',d:false,due:dayStr(1)},{t:'Revisar com o gestor',d:false,due:dayStr(-3)}],links:['ex-arquivos'],notes:'',upd:dayStr(1),born:dayStr(20)},
 {id:'ex-arquivos',name:'Organizar arquivos do time',area:'trabalho',status:'ativo',progress:15,desc:'Padronizar pastas e nomes no drive compartilhado.',tasks:[{t:'Definir estrutura de pastas',d:false},{t:'Mover arquivos antigos',d:false}],links:['ex-relatorio'],notes:'',upd:dayStr(9),born:dayStr(30)},
 {id:'ex-ingles',name:'Curso de inglês',area:'estudos',status:'ativo',progress:55,desc:'Chegar ao nível intermediário até o fim do ano.',tasks:[{t:'Aula de conversação de quinta',d:false},{t:'Revisar vocabulário',d:false}],links:[],notes:'',upd:dayStr(3),born:dayStr(60)},
 {id:'ex-tcc',name:'TCC',area:'estudos',status:'ativo',progress:25,desc:'Trabalho de conclusão de curso.',tasks:[{t:'Fechar o tema com o orientador',d:true},{t:'Escrever a introdução',d:false},{t:'Levantar referências',d:false}],links:['ex-ingles'],notes:'',upd:dayStr(6),born:dayStr(45)},
 {id:'ex-viagem',name:'Viagem de férias',area:'pessoal',status:'ideia',progress:10,desc:'Escolher destino e juntar dinheiro.',tasks:[{t:'Pesquisar destinos',d:false},{t:'Definir orçamento',d:false}],links:[],notes:'',upd:dayStr(12),born:dayStr(25)},
 {id:'ex-academia',name:'Academia 3x por semana',area:'pessoal',status:'pausado',progress:30,desc:'Voltar à rotina de treinos.',tasks:[{t:'Montar treino novo',d:false}],links:[],notes:'',upd:dayStr(28),born:dayStr(90)},
 {id:'ex-canal',name:'Canal no YouTube',area:'ideias',status:'ideia',progress:0,desc:'Ideia de canal sobre tecnologia.',tasks:[],links:['ex-arquivos'],notes:'',upd:dayStr(40),born:dayStr(40)}];
const DEMO_A=[['trabalho','Trabalho','frontal','#5fd0ff'],['estudos','Estudos','temporal','#ff6fae'],['saude','Saúde','cerebelo','#5be3a0'],['financas','Finanças','parietal','#ffd166'],['criar','Criatividade','parietal','#c3b5ff'],['casa','Casa','occipital','#ffb547'],['ideias','Ideias','occipital','#9dff8a']];
const DEMO_P={trabalho:['Relatório mensal','Apresentação para a diretoria','Onboarding de novos colegas','Automatizar planilha de custos','Reunião semanal do time','Migrar arquivos para a nuvem','Pesquisa de satisfação','Manual de processos'],
 estudos:['TCC','Curso de inglês','Certificação em nuvem','Leitura: Hábitos Atômicos','Curso de Python','Resumo de estatística','Grupo de estudos'],
 saude:['Academia 3x por semana','Dormir antes da meia-noite','Corrida de 5 km','Check-up anual','Beber mais água'],
 financas:['Reserva de emergência','Planilha de gastos','Quitar o cartão','Investir todo mês','Comparar planos de celular'],
 criar:['Canal no YouTube','Aprender violão','Fotografia de rua','Escrever um conto','Portfólio online','Podcast com amigos'],
 casa:['Organizar o quarto','Horta na varanda','Consertar o chuveiro','Mudança de apartamento','Compras do mês'],
 ideias:['App de receitas','Clube do livro','Viagem para o Chile','Brechó online','Bot para lembrar contas','Curso de culinária']};
const DEMO_T={trabalho:['Levantar os dados','Montar o rascunho','Revisar com o time','Enviar para aprovação','Marcar a reunião','Atualizar a planilha'],estudos:['Assistir a próxima aula','Fazer os exercícios','Revisar anotações','Separar 1 hora na agenda','Fazer um resumo'],saude:['Marcar horário','Montar a rotina','Registrar na semana','Comprar o que falta'],financas:['Anotar gastos da semana','Definir valor fixo','Comparar opções','Cancelar o que não usa'],criar:['Separar referências','Fazer o primeiro teste','Mostrar para alguém','Publicar a primeira versão'],casa:['Listar o que precisa','Pedir orçamento','Separar um sábado','Comprar materiais'],ideias:['Pesquisar se já existe','Esboçar no papel','Conversar com alguém sobre a ideia']};
const DEMO_L=[['Curso de Python','Automatizar planilha de custos'],['Curso de Python','Bot para lembrar contas'],['Planilha de gastos','Automatizar planilha de custos'],['Planilha de gastos','Reserva de emergência'],['Quitar o cartão','Planilha de gastos'],['Investir todo mês','Reserva de emergência'],['Viagem para o Chile','Reserva de emergência'],['Viagem para o Chile','Curso de inglês'],['Fotografia de rua','Portfólio online'],['Canal no YouTube','Podcast com amigos'],['Canal no YouTube','Fotografia de rua'],['Leitura: Hábitos Atômicos','Dormir antes da meia-noite'],['Leitura: Hábitos Atômicos','Academia 3x por semana'],['Clube do livro','Leitura: Hábitos Atômicos'],['Clube do livro','Grupo de estudos'],['Corrida de 5 km','Academia 3x por semana'],['Check-up anual','Academia 3x por semana'],['App de receitas','Curso de culinária'],['App de receitas','Curso de Python'],['Horta na varanda','Curso de culinária'],['Mudança de apartamento','Reserva de emergência'],['Mudança de apartamento','Organizar o quarto'],['Compras do mês','Planilha de gastos'],['TCC','Resumo de estatística'],['TCC','Grupo de estudos'],['Certificação em nuvem','Migrar arquivos para a nuvem'],['Apresentação para a diretoria','Relatório mensal'],['Pesquisa de satisfação','Relatório mensal'],['Manual de processos','Onboarding de novos colegas'],['Brechó online','Portfólio online'],['Escrever um conto','Clube do livro'],['Aprender violão','Podcast com amigos'],['Comparar planos de celular','Planilha de gastos'],['Beber mais água','Corrida de 5 km'],['Reunião semanal do time','Relatório mensal'],['Bot para lembrar contas','Quitar o cartão'],['Consertar o chuveiro','Compras do mês'],['Curso de Python','Certificação em nuvem'],['Pesquisa de satisfação','Resumo de estatística'],['Portfólio online','Canal no YouTube']];
function makeDemo(){
  const r=rng(77),areas=DEMO_A.map(([id,name,lobe,color])=>({id,name:TR(name),lobe,color})),projects=[],byName={};
  for(const[a]of DEMO_A)DEMO_P[a].forEach((name,j)=>{
    const pool=DEMO_T[a],nt=a==='ideias'?Math.floor(r()*3):1+Math.floor(r()*4),tasks=[];
    for(let i=0;i<nt;i++){const t=pool[(j*3+i*2+Math.floor(r()*pool.length))%pool.length];if(!tasks.some(x=>x.t===t))tasks.push({t,d:r()<.3})}
    const st=a==='ideias'?'ideia':r()<.1?'pausado':r()<.12?'concluido':'ativo',age=Math.floor(r()**3*40);
    const p={id:'demo-'+a+'-'+j,name:TR(name),area:a,status:st,progress:st==='concluido'?100:st==='ideia'?0:Math.round(r()*9)*10,desc:'',tasks,links:[],notes:'',upd:dayStr(age),born:dayStr(age+10+Math.floor(r()*60))};
    p.tasks.forEach((t,i)=>{t.t=TR(t.t);const h=hash(p.id+':'+i)%100;if(!t.d&&h<24)t.due=dayStr(3-(h%11))});projects.push(p);byName[name]=p});
  for(const[x,y]of DEMO_L){const a=byName[x],b=byName[y];if(a&&b){a.links.push(b.id);b.links.push(a.id)}}
  const tcc=byName['TCC'];if(tcc){[['Capítulo 1: Introdução',['Escrever o rascunho'],true],['Capítulo 2: Revisão',['Ler 5 artigos','Fichar as citações'],false],['Capítulo 3: Método',['Definir a amostra'],false]].forEach(([name,ts,dn],i)=>projects.push({id:'demo-tcc-'+i,name:TR(name),area:tcc.area,status:dn?'concluido':'ativo',progress:dn?100:20*i,desc:'',tasks:ts.map(t=>({t:TR(t),d:dn})),links:[],notes:'',upd:dayStr(2+i*3),born:dayStr(30),parent:tcc.id}));
    tcc.refs=[{u:'https://drive.google.com/',t:TR('Pasta do TCC no Drive')},{u:'https://scholar.google.com/',t:TR('Google Acadêmico')}]}
  const rel=byName['Relatório mensal'];if(rel)rel.refs=[{u:'https://onedrive.live.com/',t:TR('Planilha de vendas (OneDrive)')}];
  return{v:1,stamp:0,areas,projects};
}
let DEMO=null;
function enterDemo(){if(DEMO)return;DEMO=JSON.stringify(S);const st=S.settings;S=makeDemo();S.settings=st;sel=null;fArea=null;nFitted=false;NN=[];
  makeBrain();refresh(true);renderPane();if(MODE==='rede')netBurst();else unfocus();$('#demoBar').hidden=false}
function exitDemo(){if(!DEMO)return;const st=S.settings;S=JSON.parse(DEMO);S.settings=st;DEMO=null;sel=null;fArea=null;nFitted=false;NN=[];
  makeBrain();refresh(true);renderPane();if(MODE==='rede')netBurst();else unfocus();$('#demoBar').hidden=true}
const TPL={"estudante": {"n": ["Estudante", "Faculdade, estágio e carreira"], "a": [["fac", "Faculdade", "frontal", "#ff6fae"], ["trab", "Trabalho", "parietal", "#5fd0ff"], ["car", "Carreira", "temporal", "#ffb547"], ["pes", "Pessoal", "occipital", "#9dff8a"]], "p": [["TCC", "fac", "ativo", ["Definir o tema com o orientador", "Escrever a introdução", "Revisão bibliográfica"], []], ["Provas do semestre", "fac", "ativo", ["Montar cronograma de estudo", "Fazer resumo de cada matéria"], ["TCC"]], ["Trabalho em grupo", "fac", "ativo", ["Dividir as tarefas", "Marcar reunião do grupo"], ["Provas do semestre"]], ["Estágio", "trab", "ativo", ["Atualizar o currículo", "Enviar para 5 vagas"], []], ["Certificação", "car", "ideia", ["Escolher a certificação", "Separar 1 hora por dia"], ["Estágio"]], ["Curso de inglês", "car", "ativo", ["Aula de conversação"], ["Certificação"]], ["Dormir melhor", "pes", "ativo", ["Dormir antes da meia-noite"], []]]}, "ti": {"n": ["TI e suporte", "Chamados, infraestrutura e projetos"], "a": [["cha", "Chamados", "frontal", "#5fd0ff"], ["inf", "Infraestrutura", "parietal", "#ffb547"], ["prj", "Projetos", "temporal", "#ff6fae"], ["est", "Estudos", "occipital", "#9dff8a"]], "p": [["Fila de chamados", "cha", "ativo", ["Revisar chamados abertos", "Atualizar a base de conhecimento"], []], ["Inventário de equipamentos", "inf", "ativo", ["Listar máquinas por setor", "Etiquetar patrimônio"], []], ["Rotina de backup", "inf", "ativo", ["Testar uma restauração", "Documentar a rotina"], ["Inventário de equipamentos"]], ["Manual de procedimentos", "prj", "ativo", ["Escrever os 10 chamados mais comuns"], ["Fila de chamados"]], ["Revisão de acessos", "prj", "pausado", ["Listar usuários inativos", "Remover acessos sem uso"], ["Fila de chamados"]], ["Migração para a nuvem", "prj", "ideia", ["Levantar custos"], ["Rotina de backup"]], ["Estudar para certificação", "est", "ativo", ["Escolher a prova", "Montar plano de estudo"], ["Migração para a nuvem"]]]}, "freela": {"n": ["Freelancer", "Clientes, dinheiro e divulgação"], "a": [["cli", "Clientes", "frontal", "#5fd0ff"], ["fin", "Financeiro", "parietal", "#ffd166"], ["mkt", "Divulgação", "temporal", "#ff6fae"], ["ide", "Ideias", "occipital", "#9dff8a"]], "p": [["Site institucional", "cli", "ativo", ["Enviar proposta", "Primeira versão do layout", "Revisão com o cliente"], []], ["Identidade visual", "cli", "ativo", ["Briefing com o cliente", "Três opções de logo"], []], ["Notas e impostos", "fin", "ativo", ["Emitir as notas do mês", "Separar o imposto"], ["Site institucional", "Identidade visual"]], ["Reserva de emergência", "fin", "ativo", ["Guardar 10% de cada projeto"], ["Notas e impostos"]], ["Portfólio online", "mkt", "ativo", ["Escolher os 6 melhores trabalhos", "Publicar"], ["Site institucional"]], ["Posts semanais", "mkt", "pausado", ["Planejar os posts do mês"], ["Portfólio online"]], ["Curso online próprio", "ide", "ideia", ["Validar o tema"], ["Posts semanais"]]]}, "vida": {"n": ["Vida pessoal", "Casa, saúde, dinheiro e lazer"], "a": [["casa", "Casa", "frontal", "#ffb547"], ["sau", "Saúde", "parietal", "#62e6a3"], ["din", "Dinheiro", "temporal", "#ffd166"], ["laz", "Lazer", "occipital", "#b69cff"]], "p": [["Organizar a casa", "casa", "ativo", ["Arrumar o guarda-roupa", "Doar o que não uso"], []], ["Academia 3x por semana", "sau", "ativo", ["Montar treino novo"], []], ["Consultas do ano", "sau", "ativo", ["Marcar o check-up"], ["Academia 3x por semana"]], ["Planilha de gastos", "din", "ativo", ["Anotar os gastos do mês", "Cortar assinaturas"], []], ["Viagem de férias", "laz", "ideia", ["Pesquisar destinos", "Definir orçamento"], ["Planilha de gastos"]], ["Ler 12 livros no ano", "laz", "ativo", ["Escolher o próximo livro"], []]]}};
function tplHTML(){return `<h3>Comece com um modelo</h3><p class="hint0" style="margin-bottom:8px">Uma mente pronta para você adaptar. Dá para renomear e apagar tudo depois.</p><div class="tpls">${Object.entries(TPL).map(([k,t])=>`<button class="tpl" data-tpl="${k}"><span class="dots">${t.a.map(a=>`<i style="background:${a[3]}"></i>`).join('')}</span><b>${t.n[0]}</b><small>${t.n[1]}</small></button>`).join('')}</div>`}
function applyTpl(k){const t=TPL[k];if(!t||DEMO)return;const d=today(),st=Date.now().toString(36),ids={};
  S.areas=t.a.map(([id,n,l,c])=>({id:id,name:TR(n),lobe:l,color:c}));
  S.projects=t.p.map(([n,a,stt,tk],i)=>{const id='p'+st+i;ids[n]=id;return{id,name:TR(n),area:a,status:stt,progress:stt==='ideia'?0:[10,20,30,40][i%4],desc:'',tasks:tk.map(x=>({t:TR(x),d:false})),links:[],notes:'',upd:d,born:d}});
  t.p.forEach(([n,,,,ln])=>{const p=S.projects.find(x=>x.id===ids[n]);for(const o of ln){const q=S.projects.find(x=>x.id===ids[o]);if(q&&!p.links.includes(q.id)){p.links.push(q.id);q.links.push(p.id)}}});
  sel=null;fArea=null;nFitted=false;save();makeBrain();refresh(true);renderPane();renderLegend&&renderLegend();go('mente');toast('Modelo aplicado. Agora é só adaptar.')}
function paneWelcome(){
  return `<h2>Bem-vindo à sua Mente</h2><p class="lead">Cada projeto seu vira um neurônio neste cérebro. Ligue projetos relacionados, quebre em passos e veja o que está ficando esquecido.</p>
  <div class="nx" style="grid-template-columns:28px minmax(0,1fr)"><b>1</b><div>Acenda um neurônio para cada projeto, estudo ou ideia.</div></div>
  <div class="nx" style="grid-template-columns:28px minmax(0,1fr)"><b>2</b><div>Despeje pensamentos soltos na barra de baixo, por texto ou voz.</div></div>
  <div class="nx" style="grid-template-columns:28px minmax(0,1fr)"><b>3</b><div>O que fica parado vai apagando. Reavive antes de esquecer.</div></div>
  <h3>Como você quer ver sua mente?</h3><div class="seg"><button data-mode="cerebro" class="${MODE==='cerebro'?'on':''}">Cérebro</button><button data-mode="corpo" class="${MODE==='corpo'?'on':''}">Sistema nervoso</button><button data-mode="rede" class="${MODE==='rede'?'on':''}">Rede de ideias</button></div>
  <p class="note" style="margin-top:6px">Dá para trocar quando quiser pelo botão ao lado do zoom.</p>
  <div class="add" style="margin-top:16px;flex-wrap:wrap"><button class="go" id="bTour">Fazer o tour (1 minuto)</button><button class="btn" id="bFirst">Criar meu primeiro projeto</button><button class="btn" id="bEx">Ver uma mente de exemplo</button></div>
  ${tplHTML()}
  <p class="note">Seus dados ficam salvos só neste aparelho. Ninguém mais vê.</p>`;
}
function cloudNag(){let no=false;try{no=!!localStorage.getItem('mente:cloudNo')}catch(e){}if(DEMO||CL.s||no||S.projects.length<2)return'';
  return`<div class="nag nagc"><div><b>${TR('Sua mente no celular e no computador')}</b><span>${TR('Entre com seu e-mail e ela fica igual em todos os aparelhos, com cópia segura na nuvem.')}</span></div><div class="nagb"><button class="go" id="cNag">${TR('Entrar')}</button><button class="tskip" id="cNo">${TR('Agora não')}</button></div></div>`}
function backupNag(){if(DEMO||S.projects.length<3)return'';if(CL.s)return'';const lb=S.settings.lastBackup||0,days=Math.floor((Date.now()-lb)/864e5);if(lb&&days<14)return'';
  return`<div class="nag"><div><b>${lb?TR('Faz '+days+' dias sem backup'):TR('Você ainda não fez backup')}</b><span>${TR('Seus dados ficam só neste navegador. Um backup evita perder tudo se ele for limpo.')}</span></div><button class="go" id="bNag">${TR('Baixar backup')}</button></div>`}
function paneOverview(){
  if(!S.projects.length&&viewDay==null)return paneWelcome();
  const ps=S.projects.filter(p=>viewDay==null||dnum(p.born||p.upd)<=viewDay),open=ps.reduce((s,p)=>s+openN(p),0),live=ps.filter(p=>p.status!=='concluido');
  const avg=live.length?Math.round(live.reduce((s,p)=>s+(+p.progress||0),0)/live.length):0;
  const wk=[];ps.filter(p=>p.status!=='concluido').forEach(p=>p.tasks.forEach((t,i)=>{const n=dueIn(t);if(n!=null&&n<=7)wk.push([p,t,i])}));wk.sort((a,b)=>a[1].due.localeCompare(b[1].due));
  const nx=[];[...ps].filter(p=>p.status==='ativo').sort((a,b)=>(b.upd||'').localeCompare(a.upd||'')).forEach(p=>p.tasks.forEach((t,i)=>{if(!t.d&&!(dueIn(t)!=null&&dueIn(t)<=7))nx.push([p,t,i])}));
  const nxRow=([p,t,i])=>`<div class="nx"><input type="checkbox" data-ot="${esc(p.id)}:${i}" aria-label="Concluir"><div>${esc(t.t)}${t.due?dueChip(t,`data-od="${esc(p.id)}:${i}"`):''}<small><button data-go="${esc(p.id)}">${esc(p.name)}</button></small></div></div>`;
  return `${cloudNag()||backupNag()}<h2>${viewDay==null?'Hoje':'Sua mente em '+fmtDay(viewDay)}</h2><p class="lead">${ps.length} projetos acesos em ${S.areas.filter(a=>ps.some(p=>p.area===a.id)).length} regiões. Seus números, o que está ficando esquecido e os próximos passos.</p>
  ${(()=>{const L=S.projects.map(p=>[p,focusMin(p,7)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]),tot=L.reduce((s,x)=>s+x[1],0);
    return tot?`<h3>Foco nos últimos 7 dias <span>${fmtMin(tot)}</span></h3>${L.slice(0,4).map(([p,m])=>`<div class="arow"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(p.name)}</span><span class="tr"><u style="width:${Math.round(m/L[0][1]*100)}%;background:var(--ac)"></u></span><em>${fmtMin(m)}</em></div>`).join('')}`:''})()}
  <div class="figs"><div class="fig3"><b>${ps.filter(p=>p.status==='ativo').length}</b><span>ativos</span></div><div class="fig3"><b>${open}</b><span>passos abertos</span></div><div class="fig3"><b>${avg}%</b><span>progresso médio</span></div></div>
  <h3>Por região</h3>${S.areas.map(a=>{const xs=ps.filter(p=>p.area===a.id),v=xs.length?Math.round(xs.reduce((s,p)=>s+(+p.progress||0),0)/xs.length):0;return `<div class="arow"><span>${esc(a.name)}</span><span class="tr"><u style="width:${v}%;background:${esc(a.color)}"></u></span><em>${xs.length?v+'%':'vazio'}</em></div>`}).join('')}
  ${(()=>{const fg=S.settings.memory?ps.filter(p=>p.status!=='concluido'&&age(p)>=(+S.settings.half||14)).sort((a,b)=>age(b)-age(a)):[];return fg.length?`<h3>Esquecendo <span>${fg.length}</span></h3>${fg.map(p=>`<div class="nx" style="grid-template-columns:minmax(0,1fr) auto;align-items:center"><div><button data-go="${esc(p.id)}" style="color:var(--ink);font-size:14px">${esc(p.name)}</button><small>Sem mexer ${ago(age(p))}</small></div><button class="rv" data-rv="${esc(p.id)}">Reavivar</button></div>`).join('')}`:''})()}
  ${wk.length?`<h3>Esta semana <span>${(L=>L?L+(L>1?' atrasados':' atrasado'):wk.length+' com prazo')(wk.filter(x=>dueIn(x[1])<0).length)}</span></h3>${wk.map(nxRow).join('')}`:''}
  ${!nx.length&&wk.length?'':`<h3>Próximos passos <span>${Math.min(nx.length,8)} de ${nx.length}</span></h3>`}
  ${nx.slice(0,8).map(nxRow).join('')||(wk.length?'':'<p class="lead">Nenhum passo aberto. Mente tranquila.</p>')}
  ${DEMO?'<p class="note">Você está vendo uma mente de exemplo. Nada aqui é salvo. <button class="rv" id="bExClr">Sair do exemplo</button></p>':'<p class="note">Seus dados ficam só neste aparelho. Para levar a outro, use Ajustes e depois Baixar backup.</p>'}`;
}
function wikiIds(p){const out=[];const txt=(p.notes||'')+' '+(p.desc||'');for(const m of txt.matchAll(/\[\[([^\]]+)\]\]/g)){const n=norm(m[1]).trim();const o=S.projects.find(x=>x.id!==p.id&&norm(x.name).trim()===n);if(o)out.push(o.id)}return out}
function linkIds(p){return[...new Set([...(p.links||[]).filter(l=>proj(l)),...wikiIds(p)])]}
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return u}};
function setInside(id){inside=id&&proj(id)?id:null;insideSet=inside?descSet(inside):null;$('#inBar').hidden=!inside;if(inside)$('#inName').textContent=proj(inside).name;fArea=null;nFitted=false;refresh(true);if(MODE==='rede')netBurst();else unfocus()}
function paneDetail(p){
  const a=area(p.area),dn=p.tasks.filter(t=>t.d).length,others=S.projects.filter(o=>o.id!==p.id&&!(p.links||[]).includes(o.id));
  return `<div class="hd"><span class="gh" style="padding:0"><i style="background:${esc(a.color)}"></i></span><select id="fArea" aria-label="Área">${aopt(p.area)}</select><span class="sp"></span>${SCR!=='mente'?'<button class="btn" id="bSee">Ver na mente</button>':''}</div>
  ${p.parent&&proj(p.parent)?`<div class="crumb">Parte de <button data-go="${esc(p.parent)}">${esc(proj(p.parent).name)}</button></div>`:''}
  <textarea class="ti" id="fName" rows="1" aria-label="Nome" maxlength="80">${esc(p.name)}</textarea>
  <div class="two"><label>Status<select id="fStatus">${opt(STATUS,p.status)}</select></label><label>Região<select disabled><option>${esc(LOBES[a.lobe]?.[0]||'')}</option></select></label></div>
  <div class="focus"><span>Modo foco</span><button data-focus="15">15 min</button><button data-focus="25">25 min</button><button data-focus="50">50 min</button></div>
  ${(()=>{const t=focusMin(p),w=focusMin(p,7);return t?`<div class="ftot">Focado ${fmtMin(t)} no total${w?' · '+fmtMin(w)+' nos últimos 7 dias':''}</div>`:''})()}
  <div class="pr"><input type="range" id="fProg" min="0" max="100" step="5" value="${+p.progress||0}" aria-label="Progresso"><b id="pv">${+p.progress||0}%</b></div>
  <h3>Descrição</h3><textarea class="f" id="fDesc" placeholder="O que é esse projeto?">${esc(p.desc)}</textarea>
  <h3>Próximos passos <span>${dn}/${p.tasks.length}</span></h3>
  <ul class="tasks">${p.tasks.map((t,i)=>`<li class="${t.d?'done':''}"><input type="checkbox" data-tk="${i}"${t.d?' checked':''} aria-label="Concluído"><input class="tt" data-tt="${i}" value="${esc(t.t)}" aria-label="Passo">${dueChip(t,`data-du="${i}"`)}<button class="del" data-dt="${i}" aria-label="Remover passo">×</button></li>`).join('')}</ul>
  <form class="add" id="fTask"><input class="f" id="nt" placeholder="Novo passo" autocomplete="off"><button class="btn">Adicionar</button></form>
  <h3>Subprojetos <span>${kids(p.id).length||''}</span></h3>
  ${kids(p.id).length?`<div class="chips">${kids(p.id).map(c=>`<span class="lk"><button data-go="${esc(c.id)}">${esc(c.name)}</button><em>${c.tasks.filter(t=>!t.d).length} passos&nbsp;</em></span>`).join('')}</div><button class="btn lkbtn" id="bInside">Entrar neste projeto</button>`:'<p class="hint0">Quebre um projeto grande em partes menores, cada uma com seus passos.</p>'}
  <form class="add" id="fSub"><input class="f" id="nsub" placeholder="Novo subprojeto" autocomplete="off" maxlength="80"><button class="btn">Criar</button></form>
  <label class="nt" style="margin-top:6px">Faz parte de<select id="fParent" style="max-width:60%"><option value="">Nenhum (projeto principal)</option>${(()=>{const ds=descSet(p.id);return S.projects.filter(o=>!ds.has(o.id)).map(o=>`<option value="${esc(o.id)}"${p.parent===o.id?' selected':''}>${esc(o.name)}</option>`).join('')})()}</select></label>
  <h3>Links e anexos <span>${(p.refs||[]).length||''}</span></h3>
  ${(p.refs||[]).length?`<ul class="refs">${p.refs.map((r,i)=>`<li><a href="${esc(r.u)}" target="_blank" rel="noopener noreferrer"><b>${esc(r.t||host(r.u))}</b><small>${esc(host(r.u))}</small></a><button class="del" data-dr="${i}" aria-label="Remover link">×</button></li>`).join('')}</ul>`:'<p class="hint0">Guarde o link de arquivos no Drive ou OneDrive, sites e referências do projeto.</p>'}
  <form class="add refadd" id="fRef"><input class="f" id="nru" type="text" inputmode="url" placeholder="Cole um link (https://…)" autocomplete="off"><input class="f" id="nrt" placeholder="Nome (opcional)" autocomplete="off" maxlength="80"><button class="btn">Guardar</button></form>
  <h3>Sinapses</h3><div class="chips">${(p.links||[]).map(l=>proj(l)).filter(Boolean).map(o=>`<span class="lk" style="border-color:${esc(area(o.area).color)}55"><button data-go="${esc(o.id)}">${esc(o.name)}</button><button class="del" data-ul="${esc(o.id)}" aria-label="Desligar">×</button></span>`).join('')||'<span class="empty" style="padding:0">Sem ligações diretas</span>'}</div>
  ${(()=>{const own=new Set([...(p.links||[]),...wikiIds(p)]),wk=wikiIds(p).filter(l=>!(p.links||[]).includes(l)),bk=S.projects.filter(o=>o.id!==p.id&&!own.has(o.id)&&linkIds(o).includes(p.id));
    return (wk.length||bk.length)?`<div class="chips" style="margin-top:6px">${wk.map(l=>proj(l)).map(o=>`<span class="lk wk"><button data-go="${esc(o.id)}">${esc(o.name)}</button><em>[[ ]]&nbsp;</em></span>`).join('')}${bk.map(o=>`<span class="lk wk"><button data-go="${esc(o.id)}">${esc(o.name)}</button><em>menciona este&nbsp;</em></span>`).join('')}</div>`:''})()}
  ${S.projects.length>1?'<button class="btn lkbtn" id="bLink">Conectar tocando em outro neurônio</button>':''}
  ${others.length?`<div class="add"><select class="f" id="nl"><option value="">Ou escolha na lista…</option>${others.map(o=>`<option value="${esc(o.id)}">${esc(o.name)}</option>`).join('')}</select></div>`:''}
  <h3>Anotações</h3><textarea class="f" id="fNotes" rows="5" placeholder="Decisões, links, lembretes. Escreva [[Nome de outro projeto]] para ligar os dois.">${esc(p.notes)}</textarea>
  <div class="meta">Mexido ${ago(age(p))} (${esc(br(p.upd))}) · memória viva ${Math.round(fresh(p)*100)}% · nasceu em ${esc(br(p.born))}</div>
  <button class="danger" id="bDel">Apagar neurônio</button>`;
}
function paneSettings(){
  const s=S.settings,lo=v=>Object.entries(LOBES).map(([k,x])=>`<option value="${k}"${k===v?' selected':''}>${esc(x[0])}</option>`).join('');
  return `<h2>Ajustes</h2><p class="lead">Como a sua mente aparece.</p><div class="seg" data-notr style="margin:0 0 10px"><button data-lang="pt" class="${LANG==='pt'?'on':''}">Português</button><button data-lang="en" class="${LANG==='en'?'on':''}">English</button></div><div class="add" style="margin:0 0 6px"><button class="btn" id="bTour">Ver o tour de novo</button></div>
  <h3>Cor das partículas</h3><div class="sw">${Object.entries(PAL).map(([k,[n,c]])=>`<button data-pal="${k}" class="${s.palette===k?'on':''}"><i style="background:${c};box-shadow:0 0 10px ${c}"></i>${n}</button>`).join('')}</div>
  <h3>Densidade <span id="dv">${Math.round(30000*s.density/1000)} mil pontos</span></h3><input type="range" id="sDen" min=".4" max="1.8" step=".1" value="${s.density}" style="width:100%" aria-label="Densidade">
  <h3>Qualidade <span id="qv">${qLabel()}</span></h3><div class="seg">${[['auto','Automática'],['alta','Alta'],['leve','Leve']].map(([k,n])=>`<button data-q="${k}" class="${(s.quality||'auto')===k?'on':''}">${n}</button>`).join('')}</div><p class="hint0">No automático, a Mente fica mais leve sozinha se o aparelho estiver travando.</p>
  <h3>Visão</h3><div class="seg"><button data-mode="cerebro" class="${MODE==='cerebro'?'on':''}">Cérebro</button><button data-mode="corpo" class="${MODE==='corpo'?'on':''}">Sistema nervoso</button><button data-mode="rede" class="${MODE==='rede'?'on':''}">Rede de ideias</button></div>
  <h3>Movimento e rótulos</h3>
  ${[['spin','Rotação automática'],['pulses','Pulsos nas sinapses'],['labels','Nomes sempre visíveis'],['cord','Mostrar medula e nervos'],['memory','Memória que esmaece']].map(([k,n])=>`<label class="tg">${n}<input type="checkbox" data-set="${k}"${s[k]?' checked':''}></label>`).join('')}
  <label class="tg">Um projeto parado apaga pela metade em<select data-half style="height:32px;border-radius:8px;border:1px solid var(--ln);background:var(--p2);color:var(--ink)">${[7,14,30,60].map(d=>`<option value="${d}"${+s.half===d?' selected':''}>${d} dias</option>`).join('')}</select></label>
  <h3>Áreas e regiões do cérebro</h3>
  ${S.areas.map((a,i)=>`<div class="ar"><input type="color" data-ac="${i}" value="${esc(a.color)}" aria-label="Cor"><input class="f" type="text" data-an="${i}" value="${esc(a.name)}" aria-label="Nome da área"><select data-al="${i}" aria-label="Região">${lo(a.lobe)}</select><button class="del" data-ad="${i}" aria-label="Remover área" ${S.projects.some(p=>p.area===a.id)?'disabled title="Tem projetos nela"':''}>×</button></div>`).join('')}
  <div class="add"><button class="btn" id="bAddA">Adicionar área</button></div>
  <h3>Nuvem <span style="color:var(--ac)">beta</span></h3><div class="aibox" id="cloudBox">${cloudHTML()}</div>
  <h3>Dados</h3><p class="lead" style="margin-bottom:8px">Tudo fica salvo neste aparelho. Use o backup para levar sua mente para outro.</p><p class="hint0">${S.settings.lastBackup?'Último backup: '+esc(new Date(S.settings.lastBackup).toLocaleDateString())+'.':'Nenhum backup ainda.'} ${S.settings.persisted?'O navegador vai manter seus dados guardados.':''}</p>
  <div class="add" style="flex-wrap:wrap"><button class="btn" id="bEx2">Ver mente de exemplo</button><button class="btn" id="bDown">Baixar backup</button><label class="btn" style="cursor:pointer">Restaurar backup<input type="file" id="impf" accept=".json,application/json" hidden></label><button class="btn" id="bCopy">Copiar JSON</button></div>
  <span id="impm" class="note" style="display:block"></span>
  <button class="danger" id="bWipe">Apagar tudo e começar do zero</button>
  <h3>IA no seu aparelho <span style="color:var(--ac)">experimental</span></h3><div class="aibox" id="aiBox">${aiBoxHTML()}</div>
  <h3 id="fbH">Sugestões e erros</h3><div class="fb">
    <p class="hint0">Achou um erro ou teve uma ideia? Conte aqui. A mensagem vira um pedido no GitHub do projeto (precisa de uma conta GitHub gratuita).</p>
    <div class="seg" id="fbType"><button class="on" data-fbt="Sugestão">Sugestão</button><button data-fbt="Erro">Erro</button><button data-fbt="Elogio">Elogio</button></div>
    <input class="f" id="fbTitle" placeholder="Resumo em uma frase" maxlength="120">
    <textarea class="f" id="fbBody" rows="4" placeholder="Conte com detalhes. Se for um erro, diga o que você fez e o que aconteceu."></textarea>
    <div class="add" style="flex-wrap:wrap"><a class="go" id="fbSend" href="#" target="_blank" rel="noopener noreferrer" style="text-decoration:none">Enviar pelo GitHub</a><button class="btn" id="fbCopy">Copiar texto</button></div>
  </div>
  <h3>Sobre</h3><div class="about"><b data-notr>Mente</b><span>Criado por <strong>Cleverson Sousa Silva</strong></span><a href="index.html">Conhecer a Mente</a></div>`;
}
function select(id){
  sel=id&&proj(id)?id:null;tab='n';if(sel&&MODE==='rede')netFocus(sel);
  if(sel){focusOn(sel);app.classList.add('showR')}else{unfocus();app.classList.remove('showR')}
  buildGraph();renderList();renderPane();
}
function refresh(full){const em=$('#empty');if(em)em.hidden=!!(S.projects.length||DEMO);buildGraph();if(MODE==='rede')buildNet();renderList();renderBar();renderLegend();if(full)renderLabels()}
const IDB={db:null,open(){return this.db||(this.db=new Promise((res,rej)=>{try{const q=indexedDB.open('mente',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}}))},
  async get(k){const d=await this.open();return new Promise((res,rej)=>{const t=d.transaction('kv').objectStore('kv').get(k);t.onsuccess=()=>res(t.result);t.onerror=()=>rej(t.error)})},
  async set(k,v){const d=await this.open();return new Promise((res,rej)=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)})}};
let persistAsked=false,idbT=null;
function save(){
  if(DEMO||location.hash==='#vitrine'){renderBar();return}
  S.stamp=Date.now();const js=JSON.stringify(S);let lsOk=true;try{localStorage.setItem('mente:state',js)}catch(e){lsOk=false}
  clearTimeout(idbT);idbT=setTimeout(()=>{IDB.set('state',js).catch(()=>{})},400);
  if(!persistAsked&&S.projects.length){persistAsked=true;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().then(ok=>{S.settings.persisted=!!ok}).catch(()=>{})}catch(e){}}
  if(typeof CL!=='undefined'&&clOn()){clearTimeout(CL.t);CL.t=setTimeout(clPush,2500)}
  if(ART){clearTimeout(pubT);pubT=setTimeout(pub,1400)}renderBar();
}
function buildDoc(){
  const js=JSON.stringify(S).replace(/</g,'\\u003c'),st='<script type="application/json" id="state" data-m>'+js+'</'+'script>';
  let h='',b='';for(const[isH,html]of PRIS){const x=html===null?st:html;if(isH)h+=x+'\n';else b+=x+'\n'}
  return '<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n'+h+'</head>\n<body>\n'+b+'</body>\n</html>';
}
async function pub(){
  const ae=document.activeElement;
  if(ae&&(ae.tagName==='TEXTAREA'||(ae.tagName==='INPUT'&&/text|search/.test(ae.type)))||!$('#modal').hidden||undoS||pending||busy){pubT=setTimeout(pub,1500);return}
  try{sessionStorage.setItem('mente:view',JSON.stringify({sel,tab,rx:V&&V.rxT,ry:V&&V.ryT,d:V&&V.dT}))}catch(e){}
  try{await ART.publish(buildDoc());pubT=null}catch(e){pubT=null;if(!/conflict/i.test(String(e&&(e.code||e.message||e)))){renderBar();const sv=$('#sv');if(sv){sv.className='err';sv.lastChild.textContent='Não salvou: '+(e&&e.code||'erro')}}}
}
const touch=p=>{if(p)p.upd=today()};
function fit(){const t=$('#fName');if(t){t.style.height='auto';t.style.height=t.scrollHeight+'px'}}

/* events */
document.addEventListener('click',e=>{
  const t=e.target.closest('button,[data-go]');if(!t)return;
  if(t.dataset.scr&&t.classList.contains('nb')){go(t.dataset.scr);return}
  if(t.dataset.go!==undefined){select(t.dataset.go);if(mob())app.classList.remove('showL');return}
  if(t.dataset.fa!==undefined){fArea=fArea===t.dataset.fa?null:t.dataset.fa;refresh();return}
  const p=sel&&proj(sel);
  if(t.dataset.t){tab=t.dataset.t;renderPane();return}
  if(t.dataset.ul!==undefined&&p){p.links=p.links.filter(l=>l!==t.dataset.ul);const o=proj(t.dataset.ul);if(o)o.links=(o.links||[]).filter(l=>l!==p.id);touch(p);refresh();renderPane();save();return}
  if(t.dataset.focus&&p){focusStart(p.id,+t.dataset.focus);return}
  if(t.dataset.dr!==undefined&&p){p.refs.splice(+t.dataset.dr,1);touch(p);renderPane();save();return}
  if(t.dataset.dt!==undefined&&p){p.tasks.splice(+t.dataset.dt,1);touch(p);refresh(true);renderPane();save();return}
  if(t.dataset.pal){S.settings.palette=t.dataset.pal;if(R){uB.uTint.value.set(PAL[t.dataset.pal][1]);uB.uTintB.value.set(bodyTint())}renderPane();save();return}
  if(t.dataset.lang){try{localStorage.setItem('mente:lang',t.dataset.lang)}catch(e){}location.reload();return}
  if(t.dataset.mode){setMode(t.dataset.mode);renderPane();return}
  {const tb=t.closest&&t.closest('[data-tpl]');if(tb){applyTpl(tb.dataset.tpl);return}}
  if(t.dataset.q){S.settings.quality=t.dataset.q;if(t.dataset.q==='auto'){AUTOLITE=WEAK;PERF.bad=PERF.n=PERF.t=PERF.skip=0}applyQ(true);save();renderPane();return}
  if(t.dataset.rv!==undefined){const o=proj(t.dataset.rv);if(o){touch(o);fire[o.id]=T;refresh();renderPane();save()}return}
  if(t.dataset.ad!==undefined){S.areas.splice(+t.dataset.ad,1);if(fArea&&!S.areas.some(a=>a.id===fArea))fArea=null;refresh();renderPane();save();return}
  if(t.dataset.ver){clRestore(+t.dataset.ver);return}
  switch(t.id){
    case 'clNow':CL.rs=CL.rs||0;clPull();break;
    case 'clVer':Array.isArray(CL.vers)?(CL.vers=null,renderCloud()):clVersions();break;
    case 'clOutB':clOut();break;
    case 'clDel':clDelAsk();break;
    case 'clDelYes':clDel();break;
    case 'clDelNo':$('#clAsk').hidden=true;break;
    case 'clBack':CL.sent='';renderCloud();break;
    case 'clUseC':clResolve(true);break;
    case 'clUseL':clResolve(false);break;
    case 'bL':app.classList.toggle('showL');app.classList.remove('showR');break;
    case 'bR':app.classList.toggle('showR');app.classList.remove('showL');break;
    case 'bX':select(null);break;
    case 'navCmd':cmdOpen();break;
    case 'fPause':focusPause();break;
    case 'fDone':focusEnd(true);break;
    case 'fCancel':focusEnd(false);break;
    case 'bInside':{const id=sel;select(null);go('mente');setInside(id);break}
    case 'inX':setInside(null);break;
    case 'bSee':go('mente');if(sel){focusOn(sel);if(MODE==='rede')netFocus(sel)}renderPane();break;
    case 'navNew':case 'bNew2':case 'eFirst':openModal();break;
    case 'eEx':go('mente');enterDemo();break;
    case 'eTour':tourOpen();break;
    case 'bBack':select(null);break;
    case 'bNew':openModal();break;
    case 'nCancel':$('#modal').hidden=true;break;
    case 'pOk':applyPrev();break;
    case 'bLink':startLink();break;
    case 'lkX':stopLink();break;
    case 'netBtn':{const pn=$('#netPanel');pn.hidden=!pn.hidden;t.setAttribute('aria-expanded',!pn.hidden);if(!pn.hidden)renderNetPanel();break}
    case 'nReheat':nAlpha=1;break;
    case 'nFit':netFit();break;
    case 'nReset':S.settings.net=Object.assign({},NETDEF);renderNetPanel();buildNet();nAlpha=1;save();break;
    case 'bFirst':openModal();break;
    case 'bTour':tourOpen();break;
    case 'bEx':case 'bEx2':go('mente');enterDemo();break;
    case 'bDemoX':exitDemo();break;
    case 'bExClr':exitDemo();break;
    case 'cNag':go('aj');setTimeout(()=>{const m=$('#clMail');if(m){m.scrollIntoView({block:'center',behavior:'smooth'});m.focus({preventScroll:true})}},120);break;
    case 'cNo':try{localStorage.setItem('mente:cloudNo','1')}catch(e){}renderPane();break;
    case 'bNag':go('aj');setTimeout(()=>$('#bDown')&&$('#bDown').click(),60);break;
    case 'bDown':{S.settings.lastBackup=Date.now();save();const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='mente-backup-'+today()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);break}
    case 'bWipe':if(!t.classList.contains('arm')){t.classList.add('arm');t.textContent='Clique de novo para apagar tudo'}else{S.projects=[];sel=null;unfocus();refresh(true);renderPane();save()}break;
    case 'pDis':pending=null;out.innerHTML='';break;
    case 'pUndo':undo();break;
    case 'bDel':if(!armDel){armDel=true;t.classList.add('arm');t.textContent='Clique de novo para apagar';}else{S.projects.forEach(x=>{if(x.parent===sel)x.parent=null});if(inside===sel)setInside(null);S.projects=S.projects.filter(x=>x.id!==sel);S.projects.forEach(x=>x.links=(x.links||[]).filter(l=>l!==sel));sel=null;unfocus();refresh(true);renderPane();save()}break;
    case 'bAddA':{const used=S.areas.map(a=>a.lobe),lb=Object.keys(LOBES).find(k=>!used.includes(k))||'cerebelo';S.areas.push({id:'a'+Date.now().toString(36),name:'Nova área',lobe:lb,color:'#7aa2ff'});refresh();renderPane();save();break}
    case 'bCopy':navigator.clipboard?.writeText(JSON.stringify(S,null,1)).then(()=>{t.textContent='Copiado'},()=>{t.textContent='Não deu para copiar'});break;
    case 'bImp':{try{const x=JSON.parse(($('#imp')||{}).value);if(!Array.isArray(x.projects)||!Array.isArray(x.areas))throw 0;S=Object.assign({v:1},x);S.settings=Object.assign({},DEF,x.settings||{});sel=null;if(R)uB.uTint.value.set(PAL[S.settings.palette]?.[1]||'#3ea6ff');makeBrain();refresh(true);renderPane();save()}catch(err){$('#impm').textContent='JSON inválido'}break}
  }
});
$('#shade').addEventListener('click',()=>app.classList.remove('showL'));
document.addEventListener('input',e=>{
  const t=e.target,p=sel&&proj(sel);
  if(t.id==='q'||t.id==='q2'){q=t.value.trim().toLowerCase();const o=$(t.id==='q'?'#q2':'#q');if(o)o.value=t.value;refresh();return}
  if(t.id==='capt'){grow();return}
  if(t.dataset.net){const k=t.dataset.net,st=S.settings.net;st[k]=t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value;
    if(['tasks','done','areas','orphans','color','size'].includes(k))buildNet();if(['center','repel','linkF','linkD'].includes(k))nAlpha=Math.max(nAlpha,.6);
    if(k==='color')renderNetPanel();return}
  if(t.id==='tlr'){const td=dnum(today());viewDay=+t.value>=0?null:td+(+t.value);$('#tld').textContent=viewDay==null?'hoje':fmtDay(viewDay);refresh();if(!sel&&tab==='n')renderPane();return}
  if(p){
    if(t.id==='fName'){p.name=t.value.replace(/\n/g,' ');fit();const lb=$(`[data-l="${CSS.escape(p.id)}"]`);if(lb)lb._w=0;touch(p);renderList();const l=$(`[data-l="${CSS.escape(p.id)}"]`);if(l)l.firstChild.textContent=p.name;return}
    if(t.id==='fDesc'){p.desc=t.value;return}
    if(t.id==='fNotes'){p.notes=t.value;return}
    if(t.id==='fDesc'&&0){return}
    if(t.id==='fProg'){p.progress=+t.value;$('#pv').textContent=t.value+'%';renderList();return}
    if(t.dataset.tt!==undefined){p.tasks[+t.dataset.tt].t=t.value;return}
  }
  if(t.dataset.an!==undefined){S.areas[+t.dataset.an].name=t.value;renderList();renderLegend();return}
  if(t.dataset.ac!==undefined){S.areas[+t.dataset.ac].color=t.value;refresh();return}
  if(t.id==='sDen'){$('#dv').textContent=Math.round(30000*t.value/1000)+' mil pontos'}
});
document.addEventListener('change',e=>{
  const t=e.target,p=sel&&proj(sel);
  if(t.id==='q'||t.id==='q2'||t.id==='capt'||t.id==='tlr')return;
  if(t.dataset.net){save();return}
  if(t.dataset.pt!==undefined&&pending){const i=+t.dataset.pt,a=pending.acoes[i],txt=a.texto||a.nome,due=a.due;
    pending.acoes[i]=t.value.startsWith('__new:')?{tipo:'projeto',nome:txt.slice(0,80),area:t.value.slice(6),status:'ideia',descricao:'',passos:[],ligar:[],...(due?{due}:{})}:{tipo:a.tipo==='nota'?'nota':'passo',projeto:t.value,texto:txt.slice(0,a.tipo==='nota'?600:140),...(due?{due}:{})};showPrev();return}
  if(t.dataset.pa!==undefined){if(pending)pending.on[+t.dataset.pa]=t.checked;return}
  if(t.dataset.half!==undefined){S.settings.half=+t.value;refresh();save();return}
  if(p){
    if(t.id==='fArea'){p.area=t.value;touch(p);refresh();renderPane();if(sel)focusOn(sel);save();return}
    if(t.id==='fParent'){p.parent=t.value||null;touch(p);if(inside)insideSet=descSet(inside);refresh(true);renderPane();save();return}
    if(t.id==='fStatus'){p.status=t.value;touch(p);refresh();save();return}
    if(t.dataset.du!==undefined){const k=p.tasks[+t.dataset.du];if(t.value)k.due=t.value;else delete k.due;touch(p);refresh();renderPane();save();return}
    if(t.dataset.tk!==undefined){p.tasks[+t.dataset.tk].d=t.checked;touch(p);t.closest('li').classList.toggle('done',t.checked);refresh(true);save();return}
    if(t.id==='nl'&&t.value){const o=proj(t.value);p.links=[...(p.links||[]),o.id];o.links=[...new Set([...(o.links||[]),p.id])];touch(p);refresh();renderPane();save();return}
    if(['fName','fDesc','fNotes','fProg'].includes(t.id)||t.dataset.tt!==undefined){touch(p);if(t.id==='fNotes'||t.id==='fDesc'||t.id==='fName')refresh(true);save();return}
  }
  if(t.dataset.od){const[id,i]=t.dataset.od.split(':'),o=proj(id);if(o){const k=o.tasks[+i];if(t.value)k.due=t.value;else delete k.due;touch(o);refresh();renderPane();save()}return}
  if(t.dataset.ot){const[id,i]=t.dataset.ot.split(':'),o=proj(id);if(o){o.tasks[+i].d=true;touch(o);refresh(true);renderPane();save()}return}
  if(t.dataset.set){S.settings[t.dataset.set]=t.checked;if(t.dataset.set==='cord')makeBrain();if(t.dataset.set==='memory')refresh();save();return}
  if(t.id==='sDen'){S.settings.density=+t.value;makeBrain();save();return}
  if(t.dataset.al!==undefined){S.areas[+t.dataset.al].lobe=t.value;refresh();save();return}
  if(t.dataset.an!==undefined||t.dataset.ac!==undefined){save()}
});
function doImport(txt){try{const x=JSON.parse(txt);if(!Array.isArray(x.projects)||!Array.isArray(x.areas))throw 0;S=Object.assign({v:1},x);S.settings=Object.assign({},DEF,x.settings||{});S.settings.net=Object.assign({},NETDEF,S.settings.net||{});S.projects.forEach(p=>{if(!p.born)p.born=p.upd||today()});sel=null;if(R)uB.uTint.value.set(PAL[S.settings.palette]?.[1]||'#3ea6ff');makeBrain();refresh(true);renderPane();save();return true}catch(e){const m=$('#impm');if(m)m.textContent='Esse arquivo não é um backup válido da Mente.';return false}}
document.addEventListener('change',e=>{if(e.target.id==='impf'&&e.target.files[0]){e.target.files[0].text().then(doImport)}});
document.addEventListener('submit',e=>{
  e.preventDefault();
  if(e.target.id==='fCloud'){const m=$('#clMail').value.trim(),b=e.target.querySelector('button');if(!m)return;b.disabled=true;CL.err='';clSend(m).then(()=>{CL.sent=m;renderCloud()}).catch(x=>{CL.err=x.message;b.disabled=false;renderCloud()});return}
  if(e.target.id==='fCap'){think();return}
  if(e.target.id==='fSub'){const p=proj(sel),v=$('#nsub').value.trim();if(!p||!v)return;const c={id:'p'+Date.now().toString(36),name:v,area:p.area,status:'ativo',progress:0,desc:'',tasks:[],links:[],notes:'',upd:today(),born:today(),parent:p.id};S.projects.push(c);fire[c.id]=T;touch(p);if(inside)insideSet=descSet(inside);refresh(true);renderPane();save();$('#nsub').focus();return}
  if(e.target.id==='fRef'){const p=proj(sel);let u=$('#nru').value.trim();if(!p||!u)return;if(!/^https?:\/\//i.test(u))u='https://'+u;try{const x=new URL(u);if(!/^https?:$/.test(x.protocol))throw 0}catch(err){$('#nru').setCustomValidity('Link inválido');$('#nru').reportValidity();$('#nru').setCustomValidity('');return}
    p.refs=[...(p.refs||[]),{u,t:$('#nrt').value.trim()}];touch(p);renderPane();save();return}
  if(e.target.id==='fTask'){const p=proj(sel),v=$('#nt').value.trim();if(!p||!v)return;p.tasks.push({t:v,d:false});touch(p);refresh(true);renderPane();$('#nt').focus();save()}
  if(e.target.id==='fNew'){
    const name=$('#nName').value.trim();if(!name)return;
    const p={id:'p'+Date.now().toString(36),name,area:$('#nArea').value,status:$('#nStatus').value,progress:0,desc:$('#nDesc').value.trim(),tasks:[],links:[],notes:'',upd:today(),born:today()};
    S.projects.push(p);fire[p.id]=T;$('#modal').hidden=true;refresh(true);select(p.id);save();
  }
});
function openModal(){$('#nArea').innerHTML=aopt(fArea||(sel&&proj(sel)?.area)||S.areas[0]?.id);$('#nStatus').innerHTML=opt(STATUS,'ativo');$('#nName').value='';$('#nDesc').value='';$('#modal').hidden=false;$('#nName').focus()}
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')$('#modal').hidden=true});
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='K')){e.preventDefault();$('#cmd').hidden?cmdOpen():cmdClose();return}
  if(!$('#cmd').hidden)return;
  if(e.target.id==='fName'&&e.key==='Enter'){e.preventDefault();e.target.blur();return}
  if(e.target.id==='capt'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();think();return}
  const typing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
  if(e.key==='Escape'&&linking){stopLink();return}
  if(e.key==='Escape'){if(!$('#modal').hidden)$('#modal').hidden=true;else if(typing)document.activeElement.blur();else if(sel)select(null);app.classList.remove('showL','showR');return}
  if(typing)return;
  if(e.key==='/'){e.preventDefault();cmdOpen()}
  if(e.key==='n'||e.key==='N'){e.preventDefault();openModal()}
});
document.addEventListener('focusout',()=>{if(ART&&pubT){clearTimeout(pubT);pubT=setTimeout(pub,900)}});

/* capture */
let SAMPLE=null,DIC=null,listening=false,dbase='',pending=null,undoS=null,undoT=null,busy=false;
const capt=$('#capt'),out=$('#out');
function grow(){capt.style.height='auto';capt.style.height=Math.min(capt.scrollHeight,120)+'px'}
function setGo(b){$('#go').disabled=b;$('#gol').textContent=b?'Pensando…':'Organizar';$('#go').firstElementChild.setAttribute('class',b?'spin':'')}
function clean(r){
  const ok=id=>!!proj(id),cl=(s,n)=>String(s??'').trim().slice(0,n),A=[];
  const rp=v=>{if(proj(v))return v;const n=norm(v).trim();const o=S.projects.find(x=>norm(x.name).trim()===n)||S.projects.find(x=>n&&norm(x.name).includes(n));return o?o.id:v};
  const ra=v=>{if(S.areas.some(x=>x.id===v))return v;const n=norm(v).trim();const o=S.areas.find(x=>norm(x.name)===n);return o?o.id:v};
  let acts=r&&Array.isArray(r.acoes)?r.acoes:r&&Array.isArray(r.actions)?r.actions:r&&r.tipo?[r]:[];
  for(const a of acts.slice(0,12)){
    if(!a||typeof a!=='object')continue;
    a.tipo=String(a.tipo||a.type||a.acao||a.action||'').toLowerCase();if(/task|step|tarefa/.test(a.tipo))a.tipo='passo';if(/note|nota|info/.test(a.tipo))a.tipo='nota';if(/project|novo/.test(a.tipo))a.tipo='projeto';
    a.projeto=a.projeto||a.project||a.project_id||a.projeto_id||a.id;a.texto=a.texto||a.text||a.task||a.tarefa||a.conteudo||a.content;a.nome=a.nome||a.name||a.title||a.titulo;a.area=a.area||a.area_id;
    if(a.tipo==='passo'&&!proj(rp(a.projeto))&&a.nome&&!a.texto){a.tipo='projeto'}
    a.projeto=rp(a.projeto);a.area=ra(a.area);if(Array.isArray(a.ligar))a.ligar=a.ligar.map(rp);
    if(a.tipo==='passo'&&ok(a.projeto)&&cl(a.texto,140))A.push({tipo:'passo',projeto:a.projeto,texto:cl(a.texto,140)});
    else if(a.tipo==='nota'&&ok(a.projeto)&&cl(a.texto,600))A.push({tipo:'nota',projeto:a.projeto,texto:cl(a.texto,600)});
    else if(a.tipo==='projeto'&&cl(a.nome,80))A.push({tipo:'projeto',nome:cl(a.nome,80),area:S.areas.some(x=>x.id===a.area)?a.area:(S.areas[0]||{}).id,status:STATUS[a.status]?a.status:'ativo',descricao:cl(a.descricao,400),passos:(Array.isArray(a.passos)?a.passos:[]).map(x=>cl(x,140)).filter(Boolean).slice(0,8),ligar:(Array.isArray(a.ligar)?a.ligar:[]).filter(ok).slice(0,4)});
  }
  return{resumo:cl(r&&r.resumo,240),acoes:A,on:A.map(()=>true)};
}
function descA(a){
  const dd=a.due?' · '+TR('prazo')+' '+esc(a.due.split('-').reverse().slice(0,2).join('/')):'';
  if(a.tipo==='passo')return`<b>${esc(a.texto)}</b><small>Novo passo em ${esc(proj(a.projeto)?.name)}${dd}</small>`;
  if(a.tipo==='nota')return`<b>${esc(a.texto)}</b><small>Anotação em ${esc(proj(a.projeto)?.name)}</small>`;
  return`<b>${esc(a.nome)}</b><small>Novo neurônio em ${esc(area(a.area).name)}${a.passos.length?' · '+a.passos.length+(a.passos.length>1?' passos':' passo'):''}${a.ligar.length?' · ligado a '+a.ligar.map(l=>esc(proj(l)?.name)).join(', '):''}${dd}</small>`;
}
function showPrev(){
  const P=pending;
  const why=P.why?`<p class="aiwhy">${esc(TR('A IA local não entendeu este pensamento, então usei o organizador simples.'))}</p>`:'';
  if(P.local){const dest=(a,i)=>{const v=a.tipo==='projeto'?'__new:'+a.area:a.projeto;return`<select class="f pdest" data-pt="${i}" aria-label="Onde guardar">${S.projects.map(p=>`<option value="${esc(p.id)}"${v===p.id?' selected':''}>${a.tipo==='nota'?'Anotação em ':'Passo em '}${esc(p.name)}</option>`).join('')}${S.areas.map(x=>`<option value="__new:${esc(x.id)}"${v==='__new:'+x.id?' selected':''}>Novo neurônio em ${esc(x.name)}</option>`).join('')}</select>`};
    out.innerHTML=`<div class="prev">${why}<p>${P.acoes.length>1?TR('Entendi '+P.acoes.length+' coisas. Confere onde cada uma vai:'):TR('Confere onde guardar:')}</p>${P.acoes.map((a,i)=>`<div class="act act2"><input type="checkbox" data-pa="${i}"${P.on[i]?' checked':''} aria-label="Incluir"><div><span>${descA(a)}</span>${dest(a,i)}</div></div>`).join('')}
    <div class="mact"><button type="button" class="btn" id="pDis">Descartar</button><button type="button" class="go" id="pOk">Acender</button></div></div>`;return}
  out.innerHTML=`<div class="prev">${P.src==='ia'?'<p class="aitag2"><i></i>Organizado pela IA local</p>':''}${P.resumo?`<p>${esc(P.resumo)}</p>`:''}${P.acoes.map((a,i)=>`<label class="act"><input type="checkbox" data-pa="${i}"${P.on[i]?' checked':''}><span>${descA(a)}</span></label>`).join('')}<div class="mact"><button type="button" class="btn" id="pDis">Descartar</button><button type="button" class="go" id="pOk">Acender</button></div></div>`;
}
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const STOP=new Set('para pela pelo com que uma umas uns como mais preciso precisa precisamos fazer ainda sobre isso essa esse este esta tenho temos vou vamos depois antes quando onde tambem porque entao amanha hoje semana'.split(' '));
const words=s=>norm(s).split(/[^a-z0-9]+/).filter(w=>w.length>=4&&!STOP.has(w)).map(w=>w.slice(0,6));
const ideaArea=()=>(S.areas.find(a=>a.lobe==='occipital')||S.areas[0]||{}).id;
function mkAct(target,txt){
  if(target.startsWith('__new:'))return{tipo:'projeto',nome:txt.slice(0,80),area:target.slice(6),status:'ideia',descricao:txt.length>80?txt:'',passos:[],ligar:[]};
  return{tipo:'passo',projeto:target,texto:txt.slice(0,140)};
}
/* Organizador simples: entende vários pensamentos, prazos e o projeto certo, sem IA. */
const WD=['domingo','segunda','terca','quarta','quinta','sexta','sabado'];
function isoIn(n){const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function findDue(t){const n=norm(t),pre='(?:\\s*(?:ate|para|pra|na|no|em|de|dia)\\s+)*';let m,due=null,cut=null;
  const tryRe=(re,f)=>{if(due)return;const x=new RegExp(pre+re,'i').exec(n);if(x){const v=f(x);if(v){due=v;cut=[x.index,x.index+x[0].length]}}};
  tryRe('\\bdepois de amanha\\b',()=>isoIn(2));tryRe('\\bamanha\\b',()=>isoIn(1));tryRe('\\bhoje\\b',()=>isoIn(0));
  tryRe('\\b(?:semana que vem|proxima semana)\\b',()=>isoIn(7));
  tryRe('\\b(\\d{1,2})/(\\d{1,2})(?:/(\\d{2,4}))?\\b',x=>{const d=+x[1],mo=+x[2];if(d<1||d>31||mo<1||mo>12)return null;let y=x[3]?+x[3]:new Date().getFullYear();if(y<100)y+=2000;
    const iso=y+'-'+String(mo).padStart(2,'0')+'-'+String(d).padStart(2,'0');return !x[3]&&iso<isoIn(0)?(y+1)+iso.slice(4):iso});
  tryRe('\\bdia (\\d{1,2})\\b',x=>{const d=+x[1];if(d<1||d>31)return null;const now=new Date();let y=now.getFullYear(),mo=now.getMonth()+1;if(d<now.getDate()){mo++;if(mo>12){mo=1;y++}}return y+'-'+String(mo).padStart(2,'0')+'-'+String(d).padStart(2,'0')});
  tryRe('\\b(domingo|segunda|terca|quarta|quinta|sexta|sabado)(?:-feira| feira)?\\b',x=>{const w=WD.indexOf(x[1]),today=new Date().getDay();let k=(w-today+7)%7;if(k===0)k=7;return isoIn(k)});
  if(!due)return{due:null,text:t};return{due,text:(t.slice(0,cut[0])+t.slice(cut[1])).replace(/\s{2,}/g,' ').replace(/\s+([,.!?])/g,'$1').trim()}}
function cleanStep(t){let x=t.trim().replace(/^[-•*]\s*/,'');
  x=x.replace(/^(?:eu\s+)?(?:preciso(?:\s+de)?|precisamos(?:\s+de)?|tenho\s+(?:que|de)|temos\s+(?:que|de)|devo|devemos|vou|vamos|quero|falta|lembrar\s+de|nao\s+esquecer\s+de|não\s+esquecer\s+de|lembrete:?|tarefa:?|fazer:?)\s+/i,'');
  x=x.replace(/[\s,.;!]+$/,'');return x?x[0].toUpperCase()+x.slice(1):x}
function matchProject(t,min){const tw=new Set(words(t));let best=null,bs=0;
  for(const p of S.projects){const nw=words(p.name);let sc=nw.filter(w=>tw.has(w)).length*3+words(p.desc+' '+p.tasks.map(x=>x.t).join(' ')).filter(w=>tw.has(w)).length;
    if(norm(t).includes(norm(p.name))&&p.name.length>2)sc+=6;if(sc>bs){bs=sc;best=p}}
  return best&&bs>=(min||2)?best.id:null}
function matchArea(t){const n=norm(t);const a=S.areas.find(a=>a.name.length>2&&n.includes(norm(a.name)));return a?a.id:null}
function splitThought(txt){return txt.split(/\n+|;|\s+(?:e também|e tambem|além disso|alem disso)\s+|(?<=[.!?])\s+(?=\S)/).map(x=>x.trim()).filter(x=>x.replace(/[^\p{L}\p{N}]/gu,'').length>=3).slice(0,8)}
function fallback(txt){
  const parts=splitThought(txt);if(!parts.length)parts.push(txt.trim());const acoes=[];
  for(let part of parts){let target=null;
    const ex=/^\s*(?:#|@)?([^:]{2,40}):\s*(.+)$/s.exec(part);if(ex){const n=norm(ex[1]).trim(),o=S.projects.find(p=>norm(p.name)===n)||S.projects.find(p=>norm(p.name).startsWith(n));if(o){target=o.id;part=ex[2]}}
    const tag=/(?:^|\s)#([\p{L}\p{N}_-]{2,})/u.exec(part);if(!target&&tag){const n=norm(tag[1]),o=S.projects.find(p=>norm(p.name).replace(/\s+/g,'').startsWith(n));if(o){target=o.id;part=part.replace(tag[0],' ').trim()}}
    const idea=/^\s*(?:ideia(?:\s+de)?|e se|projeto(?:\s+novo)?|novo projeto)\s*:?\s+/i.exec(part);
    const note=/^\s*(?:nota|obs|observação|observacao|anotação|anotacao|info)\s*:\s*/i.exec(part);
    const{due,text}=findDue(part);
    if(idea&&!target){const nm=cleanStep(text.slice(idea[0].length)||text);acoes.push({tipo:'projeto',nome:nm.slice(0,80),area:matchArea(text)||ideaArea(),status:'ideia',descricao:'',passos:[],ligar:[]});continue}
    if(note){const tt=text.slice(note[0].length).trim();const prev=[...acoes].reverse().find(x=>x.projeto);target=target||matchProject(tt,1)||(prev&&prev.projeto)||sel;if(target&&proj(target)){acoes.push({tipo:'nota',projeto:target,texto:tt.slice(0,600)});continue}
      part=tt}
    const txt2=note?part:text;target=target||matchProject(txt2)||(sel&&proj(sel)?sel:null);const step=cleanStep(txt2);
    if(target)acoes.push({tipo:'passo',projeto:target,texto:step.slice(0,140),...(due?{due}:{})});
    else acoes.push({tipo:'projeto',nome:step.slice(0,80),area:matchArea(txt2)||ideaArea(),status:'ideia',descricao:step.length>80?step:'',passos:[],ligar:[],...(due?{due}:{})})}
  return{local:true,txt,acoes,on:acoes.map(()=>true)};
}
async function think(){
  const txt=capt.value.trim();if(!txt||busy)return;
  if(listening&&DIC){try{await DIC.stop()}catch(e){}}
  const full=capt.value.trim();
  if(!SAMPLE){if(S.settings.ai&&AI.ok()){await localThink(full)}else{pending=fallback(full);showPrev()}return}
  busy=true;setGo(true);out.innerHTML='';
  const mind={hoje:today(),areas:S.areas.map(a=>({id:a.id,nome:a.name})),projetos:S.projects.map(p=>({id:p.id,nome:p.name,area:p.area,status:p.status,descricao:p.desc,passos_abertos:p.tasks.filter(t=>!t.d).map(t=>t.t)}))};
  const prompt=`Você organiza a "Mente" de uma pessoa: um mapa dos projetos dela. Ela despejou um pensamento solto, que pode conter várias coisas. Decida onde cada parte entra.

Mente atual (JSON):
${JSON.stringify(mind)}

Pensamento:
<pensamento>${full}</pensamento>

Regras:
- Encaixe num projeto existente sempre que a relação for clara; crie projeto novo só para uma frente realmente nova.
- "passo": uma ação concreta, curta, no infinitivo, em português (até 90 caracteres). Não repita passos que já existem.
- "nota": informação, decisão ou contexto que não é ação.
- "projeto": nova frente, com área existente, status "ativo" ou "ideia", descrição de uma frase, passos iniciais só se o pensamento indicar, e "ligar" com ids de projetos relacionados.
- Não invente fatos, prazos nem nomes que não estão no pensamento.
- "resumo": uma frase curta dizendo o que você entendeu.

Responda somente com JSON neste formato:
{"resumo":"...","acoes":[{"tipo":"passo","projeto":"<id>","texto":"..."},{"tipo":"nota","projeto":"<id>","texto":"..."},{"tipo":"projeto","nome":"...","area":"<id>","status":"ativo","descricao":"...","passos":["..."],"ligar":["<id>"]}]}`;
  try{
    const r=await SAMPLE.json(prompt,{modelTier:'default'});
    pending=clean(r);
    if(!pending.acoes.length){pending=null;out.innerHTML='<div class="prev"><p>Não achei nada para guardar nesse pensamento. Tente dizer o que precisa ser feito ou lembrado.</p></div>'}else showPrev();
  }catch(e){
    const c=e&&e.code;
    if(c==='not_granted'){SAMPLE=null;pending=fallback(full);showPrev()}
    else out.innerHTML=`<div class="prev err">${c==='rate_limited'?'Muitos pedidos agora. Tente de novo em instantes.':'Não consegui organizar agora. Tente de novo.'}</div>`;
  }
  busy=false;setGo(false);
}
function applyPrev(){
  if(!pending)return;undoS=JSON.stringify(S);const lit=[];
  pending.acoes.forEach((a,i)=>{
    if(!pending.on[i])return;
    if(a.tipo==='passo'){const p=proj(a.projeto);if(!p)return;p.tasks.push(a.due?{t:a.texto,d:false,due:a.due}:{t:a.texto,d:false});touch(p);lit.push(p.id)}
    else if(a.tipo==='nota'){const p=proj(a.projeto);if(!p)return;p.notes=(p.notes?p.notes+'\n':'')+'• '+a.texto;touch(p);lit.push(p.id)}
    else{const id='p'+Date.now().toString(36)+i;S.projects.push({id,name:a.nome,area:a.area,status:a.status,progress:0,desc:a.descricao,tasks:a.passos.length?a.passos.map(t=>({t,d:false})):(a.due?[{t:a.nome,d:false,due:a.due}]:[]),links:[...a.ligar],notes:'',upd:today(),born:today()});a.ligar.forEach(l=>{const o=proj(l);if(o)o.links=[...new Set([...(o.links||[]),id])]});lit.push(id)}
  });
  pending=null;capt.value='';dbase='';grow();
  if(!lit.length){out.innerHTML='';undoS=null;return}
  const u=[...new Set(lit)];
  refresh(true);renderPane();u.forEach(id=>fire[id]=T);hold=T+8;if(!sel&&u[0])focusOn(u[0]);
  out.innerHTML=`<div class="toast">${u.length===1?'1 neurônio aceso':u.length+' neurônios acesos'}<button type="button" id="pUndo">Desfazer</button></div>`;
  clearTimeout(undoT);undoT=setTimeout(()=>{out.innerHTML='';undoS=null;unfocusSoft()},8000);save();
}
function unfocusSoft(){if(!sel)unfocus()}
function undo(){
  if(!undoS)return;const st=S.settings;S=JSON.parse(undoS);S.settings=st;undoS=null;clearTimeout(undoT);
  if(sel&&!proj(sel))sel=null;out.innerHTML='';refresh(true);renderPane();if(!sel)unfocus();save();
}
const micMsg=m=>{out.innerHTML=`<div class="prev err">${esc(m)}</div>`;clearTimeout(micMsg.t);micMsg.t=setTimeout(()=>{if(out.querySelector('.prev.err'))out.innerHTML=''},6000)};
$('#mic').onclick=()=>{if(!DIC)return;if(listening){DIC.stop().catch(()=>{});return}dbase=capt.value.trim();
  DIC.start().catch(e=>{const c=e&&e.code;if(c==='not_granted'){$('#mic').hidden=true;micMsg('O microfone não foi liberado. Dá para usar o microfone do teclado do celular na barra.')}else if(c!=='dismissed')micMsg('Não consegui ligar o microfone aqui'+(c?' ('+c+')':'')+'. Use o microfone do teclado na barra.')})};
async function snapshot(){
  const P=mob()||innerHeight>innerWidth,W=P?1080:1920,H=P?1350:1080,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const bg=g.createRadialGradient(W/2,H*.45,0,W/2,H*.45,Math.max(W,H)*.75);bg.addColorStop(0,'#0b1326');bg.addColorStop(1,'#03050b');g.fillStyle=bg;g.fillRect(0,0,W,H);
  let src;if(MODE==='rede'){netDraw();src=net}else if(R){R.render(scene,cam);src=cv}
  if(src&&src.width){const sw=src.width,sh=src.height,q=document.createElement('canvas'),qs=Math.min(1,240/Math.max(sw,sh));q.width=Math.max(1,sw*qs|0);q.height=Math.max(1,sh*qs|0);
    const qg=q.getContext('2d',{willReadFrequently:true});qg.drawImage(src,0,0,q.width,q.height);const d=qg.getImageData(0,0,q.width,q.height).data;let x0=q.width,y0=q.height,x1=-1,y1=-1;
    for(let y=0;y<q.height;y++)for(let x=0;x<q.width;x++){const i=(y*q.width+x)*4;if(d[i+3]>40&&d[i]+d[i+1]+d[i+2]>110){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
    let cx=0,cy=0,cw=sw,ch=sh;if(x1>x0&&y1>y0){const pd=6;cx=Math.max(0,(x0-pd)/qs);cy=Math.max(0,(y0-pd)/qs);cw=Math.min(sw,(x1+pd)/qs)-cx;ch=Math.min(sh,(y1+pd)/qs)-cy}
    const top=P?200:170,bot=P?250:190,aw=W-(P?100:200),ah=H-top-bot,k=Math.min(aw/cw,ah/ch,2.4),dw=cw*k,dh=ch*k;
    g.drawImage(src,cx,cy,cw,ch,(W-dw)/2,top+(ah-dh)/2,dw,dh)}
  const ps=S.projects.filter(p=>!insideSet||insideSet.has(p.id)),links=ps.reduce((n,p)=>n+(p.links||[]).length,0)/2|0,ar=new Set(ps.map(p=>p.area)).size;
  const fade=(y0,y1,up)=>{const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,up?'rgba(3,5,11,0)':'rgba(3,5,11,.92)');gr.addColorStop(1,up?'rgba(3,5,11,.92)':'rgba(3,5,11,0)');g.fillStyle=gr;g.fillRect(0,y0,W,y1-y0)};
  fade(0,P?230:170,false);fade(H-(P?300:230),H,true);
  const F=(w,sz)=>`${w} ${sz}px Sora,Inter,system-ui,sans-serif`,ac=getComputedStyle(document.documentElement).getPropertyValue('--hi').trim()||'#5cc8ff';
  g.textBaseline='alphabetic';g.fillStyle='#e8eefb';g.font=F(700,P?64:56);g.fillText(TR('Minha mente'),60,P?118:98);
  g.font=F(400,P?30:26);g.fillStyle='rgba(200,212,238,.75)';g.fillText(new Date().toLocaleDateString(LANG==='en'?'en-US':'pt-BR',{day:'numeric',month:'long',year:'numeric'}),60,P?166:140);
  const st=[[ps.length,TR('projetos')],[ar,TR('regiões')],[links,TR('conexões')],[ps.reduce((n,p)=>n+openN(p),0),TR('passos abertos')]];
  let x=60;const yb=H-(P?110:80);for(const[v,l]of st){g.font=F(700,P?54:46);g.fillStyle='#fff';g.fillText(String(v),x,yb);const vw=g.measureText(String(v)).width;g.font=F(400,P?26:22);g.fillStyle='rgba(200,212,238,.7)';g.fillText(l,x,yb+(P?40:34));x+=Math.max(vw,g.measureText(l).width)+(P?56:70)}
  g.textAlign='right';g.font=F(700,P?30:28);g.fillStyle=ac;g.fillText('Mente',W-60,P?118:98);g.font=F(400,P?22:20);g.fillStyle='rgba(200,212,238,.6)';
  const url=/^https?:/.test(location.protocol)&&!/localhost|127\./.test(location.host)?location.host+location.pathname.replace(/app\.html$/,''):'';g.fillText(url||TR('por Cleverson Sousa Silva'),W-60,P?156:132);g.textAlign='left';
  const blob=await new Promise(res=>c.toBlob(res,'image/png'));if(!blob){toast('Não foi possível gerar a imagem.');return}
  const name='minha-mente-'+today()+'.png',file=new File([blob],name,{type:'image/png'});
  if(mob()&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Minha mente'});return}catch(e){if(e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Imagem salva: '+name);
}
$('#zsnap').onclick=()=>snapshot();
$('#ztl').onclick=()=>{
  const tl=$('#tl'),b=$('#ztl');tl.hidden=!tl.hidden;b.classList.toggle('on',!tl.hidden);
  if(!tl.hidden){const td=dnum(today()),mn=Math.min(td-30,...S.projects.map(p=>dnum(p.born||p.upd)));const r=$('#tlr');r.min=mn-td;r.max=0;r.value=viewDay==null?0:viewDay-td}
  else{viewDay=null;$('#tld').textContent='hoje';refresh();if(!sel&&tab==='n')renderPane()}
};

/* connect */
let linking=null;
function startLink(){if(!sel)return;linking=sel;stage.classList.add('linking');if(mob())app.classList.remove('showR');if(SCR!=='mente')go('mente');if(MODE==='rede')setTimeout(()=>netFit(),30);else if(V){V.dT=Math.max(V.dT,4.4);V.gyT=.2}nHot=null;
  out.innerHTML=`<div class="toast">Toque no neurônio para ligar a ${esc(proj(sel)?.name)}<button type="button" id="lkX">Cancelar</button></div>`}
function stopLink(){linking=null;stage.classList.remove('linking');if(out.querySelector('#lkX'))out.innerHTML=''}
function finishLink(h){const a=proj(linking),b=h&&proj(h);stopLink();if(!a||!b||a.id===b.id)return;
  const on=(a.links||[]).includes(b.id);
  a.links=on?a.links.filter(l=>l!==b.id):[...new Set([...(a.links||[]),b.id])];b.links=on?(b.links||[]).filter(l=>l!==a.id):[...new Set([...(b.links||[]),a.id])];
  touch(a);touch(b);fire[a.id]=T;fire[b.id]=T;refresh();renderPane();save();
  out.innerHTML=`<div class="toast">${on?'Desligados':'Ligados'}: ${esc(a.name)} e ${esc(b.name)}</div>`;setTimeout(()=>{if(!linking&&out.querySelector('.toast')&&!undoS)out.innerHTML=''},2500);
  if(mob())app.classList.add('showR')}

/* rede */
const NETDEF={tasks:true,done:false,areas:true,orphans:true,color:'area',size:1,width:1,fade:.45,anim:true,nebula:true,center:1,repel:1,linkF:1,linkD:1};
S.settings.net=Object.assign({},NETDEF,S.settings.net||{});
let MODE=['rede','corpo'].includes(S.settings.mode)?S.settings.mode:'cerebro';
const net=$('#net'),ctx=net.getContext('2d');
let NN=[],NL=[],nIdx={},NV={x:0,y:0,k:1},NVT=null,nAlpha=1,nHot=null,nDrag=null,nDown=null,nPinch=0,nFitted=false;
const nPtrs=new Map();
const nOffY=()=>(mob()&&app.classList.contains('showR'))?-$('#right').offsetHeight*.5:0;
const rgba=(hex,a)=>{let r,g,b;const m=/^#?([0-9a-f]{6})$/i.exec(hex||'');const n=m?parseInt(m[1],16):0x8796b6;r=n>>16&255;g=n>>8&255;b=n&255;return`rgba(${r},${g},${b},${a})`};
const colorOf=p=>S.settings.net.color==='status'?(STATUS[p.status]||STATUS.ativo)[1]:area(p.area).color;
function buildNet(){
  const st=S.settings.net,old={};for(const n of NN)old[n.id]=n;
  NN=[];let L=[];nIdx={};let fresh0=0;
  const add=n=>{const o=old[n.id];if(o){n.x=o.x;n.y=o.y;n.vx=o.vx;n.vy=o.vy;n.fx=o.fx;n.fy=o.fy}else{n.nw=1;fresh0++}nIdx[n.id]=NN.length;NN.push(n);return n};
  const vis=S.projects.filter(matches);
  if(st.areas)for(const a of S.areas)if(vis.some(p=>p.area===a.id))add({id:'a:'+a.id,kind:'a',a,label:a.name,col:a.color});
  for(const p of vis){
    add({id:'p:'+p.id,kind:'p',p,label:p.name,col:colorOf(p)});
    if(st.areas&&nIdx['a:'+p.area]!=null)L.push(['a:'+p.area,'p:'+p.id,'a']);
    if(st.tasks)p.tasks.forEach((t,i)=>{if(t.d&&!st.done)return;const id='t:'+p.id+':'+i;add({id,kind:'t',p,t,label:t.t,col:colorOf(p)});L.push(['p:'+p.id,id,'t'])});
  }
  const seen=new Set();for(const p of vis)if(p.parent&&nIdx['p:'+p.parent]!=null){seen.add([p.id,p.parent].sort().join('|'));L.push(['p:'+p.parent,'p:'+p.id,'c'])}
  for(const p of vis)for(const l of linkIds(p)){if(nIdx['p:'+l]==null)continue;const k=[p.id,l].sort().join('|');if(seen.has(k))continue;seen.add(k);L.push(['p:'+p.id,'p:'+l,'p'])}
  NL=L.map(([a,b,k])=>({s:NN[nIdx[a]],t:NN[nIdx[b]],k,ph:Math.random()}));
  for(const n of NN)n.deg=0;for(const l of NL){l.s.deg++;l.t.deg++}
  if(!st.orphans){NN=NN.filter(n=>n.deg>0);nIdx={};NN.forEach((n,i)=>nIdx[n.id]=i)}
  for(const n of NN){n.r=(n.kind==='a'?9+1.6*Math.sqrt(n.deg):n.kind==='p'?6.5+2.6*Math.sqrt(n.deg):3)*st.size;
    if(n.nw){const nb=NL.find(l=>(l.s===n&&!l.t.nw)||(l.t===n&&!l.s.nw)),o=nb?(nb.s===n?nb.t:nb.s):null,r=o?25+Math.random()*20:120+Math.random()*160,an=Math.random()*6.283;
      n.x=(o?o.x:0)+Math.cos(an)*r;n.y=(o?o.y:0)+Math.sin(an)*r;n.vx=n.vy=0;delete n.nw}}
  if(fresh0>8){nAlpha=1;for(let i=0;i<220;i++){netTick();nAlpha=Math.max(.05,nAlpha*.985)}nAlpha=.3}else if(fresh0)nAlpha=Math.max(nAlpha,.5);
  if(!nFitted&&NN.length){netFit(true);nFitted=true}
}
function netTick(){
  const st=S.settings.net,a=nAlpha,n=NN.length,rep=260*st.repel,cen=.006*st.center;
  for(let i=0;i<n;i++){const A=NN[i];for(let j=i+1;j<n;j++){const B=NN[j];let dx=B.x-A.x,dy=B.y-A.y,d2=dx*dx+dy*dy;if(d2>160000)continue;if(d2<1){dx=Math.random()-.5;dy=Math.random()-.5;d2=1}
    const f=rep*a/d2*((A.kind==='t'||B.kind==='t')?.4:1);A.vx-=dx*f;A.vy-=dy*f;B.vx+=dx*f;B.vy+=dy*f}}
  for(const l of NL){const A=l.s,B=l.t,dx=B.x-A.x,dy=B.y-A.y,d=Math.sqrt(dx*dx+dy*dy)||1,Ld=(l.k==='t'?26:l.k==='c'?48:l.k==='a'?75:95)*st.linkD,k=(l.k==='t'?.12:l.k==='c'?.09:.05)*st.linkF,f=(d-Ld)/d*k*a;A.vx+=dx*f;A.vy+=dy*f;B.vx-=dx*f;B.vy-=dy*f}
  for(const N of NN){N.vx-=N.x*cen*a;N.vy-=N.y*cen*a;if(N.fx!=null){N.x=N.fx;N.y=N.fy;N.vx=N.vy=0}else{N.vx*=.6;N.vy*=.6;N.x+=N.vx;N.y+=N.vy}}
}
function netFit(now){if(!NN.length)return;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const n of NN){x0=Math.min(x0,n.x);x1=Math.max(x1,n.x);y0=Math.min(y0,n.y);y1=Math.max(y1,n.y)}
  const W=net.clientWidth||600,H=net.clientHeight||500,k=Math.min(2.2,Math.max(.12,.86*Math.min(W/(x1-x0+90),(H-120)/(y1-y0+90))));const t={x:-(x0+x1)/2*k,y:-(y0+y1)/2*k,k};if(now)NV=t;else NVT=t}
function netZoom(f,sx,sy){const W=net.clientWidth,H=net.clientHeight;if(sx==null){sx=W/2;sy=H/2}const w=toW(sx,sy),k=Math.min(6,Math.max(.12,NV.k*f));NV.k=k;NV.x=sx-W/2-dOffX()-w.x*k;NV.y=sy-H/2-nOffY()-w.y*k;NVT=null}
function netFocus(id){const n=NN[nIdx['p:'+id]];if(!n)return;const k=Math.max(NV.k,1.1);NVT={x:-n.x*k,y:-n.y*k,k}}
function toW(sx,sy){const W=net.clientWidth,H=net.clientHeight;return{x:(sx-W/2-NV.x-dOffX())/NV.k,y:(sy-H/2-NV.y-nOffY())/NV.k}}
function nPick(sx,sy){const w=toW(sx,sy);let best=null,bd=1e9;for(const n of NN){const d=Math.hypot(n.x-w.x,n.y-w.y),lim=Math.max(n.r,3/NV.k)+(nPtrs.size||matchMedia('(pointer:coarse)').matches?14:7)/NV.k;if(d<lim&&d<bd){bd=d;best=n}}return best}
const STARS=(()=>{const r=rng(5),a=[];for(let i=0;i<260;i++)a.push({x:r(),y:r(),p:.04+r()*.14,s:r()<.1?1.6:.5+r()*.8,b:.15+r()*.5,ph:r()*6.28});return a})();
const NEB={};function neb(col){if(NEB[col])return NEB[col];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,rgba(col,.55));gr.addColorStop(.35,rgba(col,.2));gr.addColorStop(.7,rgba(col,.06));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.fillRect(0,0,128,128);return NEB[col]=c}
function nebula(hot,hs){const st=S.settings.net,tt=performance.now()/1000;ctx.globalCompositeOperation='lighter';
  for(const n of NN){if(n.kind==='t')continue;const dim=hot&&!hs.has(n.id)?.25:1,fr=n.kind==='p'?.45+.55*fresh(n.p):1;
    const rr=(n.kind==='a'?230:95+Math.min(n.deg,10)*12)*st.size,br=1+.06*Math.sin(tt*.6+n.x*.01);ctx.globalAlpha=Math.min(1,(n.kind==='a'?.6:.42)*dim*fr);
    ctx.drawImage(neb(n.col),n.x-rr*br,n.y-rr*br,rr*2*br,rr*2*br)}
  for(const n of LITE?[]:NN){if(n.kind==='t')continue;if(!n.dust){const r=rng(hash(n.id+'d')),k=n.kind==='a'?140:40;n.dust=Array.from({length:k},()=>{const a=r()*6.283,d=(r()+r()+r())/3*(n.kind==='a'?210:95);return[Math.cos(a)*d,Math.sin(a)*d,.8+r()*1.8,r()*6.28]})}
    const dim=hot&&!hs.has(n.id)?.2:1;ctx.fillStyle=n.col;
    for(const[dx,dy,s,ph]of n.dust){ctx.globalAlpha=(.3+.55*(.5+.5*Math.sin(tt*1.4+ph)))*dim;const z=s*1.3/NV.k;ctx.fillRect(n.x+dx,n.y+dy,z,z)}}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
const GLOW={};function glow(col){if(GLOW[col])return GLOW[col];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,rgba(col,.9));gr.addColorStop(.25,rgba(col,.35));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.fillRect(0,0,64,64);return GLOW[col]=c}
function netPrep(){buildNet();if(!NN.length)return false;nAlpha=1;for(let i=0;i<240;i++){netTick();nAlpha=Math.max(.04,nAlpha*.985)}netFit(true);nFitted=true;return true}
function netBurst(){if(!netPrep())return;
  if(!reduce){for(const n of NN){n.x*=.04;n.y*=.04;n.vx=n.vy=0}nAlpha=.9}else nAlpha=.05;nFitted=true}
function netDraw(){
  const W=net.clientWidth,H=net.clientHeight,dpr=LITE?1:Math.min(devicePixelRatio||1,2),st=S.settings.net;
  if(net.width!==Math.round(W*dpr)||net.height!==Math.round(H*dpr)){net.width=Math.round(W*dpr);net.height=Math.round(H*dpr)}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  const tt0=performance.now()/1000;
  for(const s of LITE?STARS.slice(0,90):STARS){const x=((s.x*W+NV.x*s.p)%W+W)%W,y=((s.y*H+NV.y*s.p)%H+H)%H,b=s.b*(reduce?1:.75+.25*Math.sin(tt0*1.3+s.ph));ctx.fillStyle=`rgba(170,195,255,${b})`;ctx.fillRect(x,y,s.s,s.s)}
  ctx.translate(W/2+NV.x+dOffX(),H/2+NV.y+nOffY());ctx.scale(NV.k,NV.k);
  const hot=nHot||(sel&&nIdx['p:'+sel]!=null?'p:'+sel:null),hs=new Set();
  if(hot){hs.add(hot);for(const l of NL){if(l.s.id===hot)hs.add(l.t.id);if(l.t.id===hot)hs.add(l.s.id)}}
  if(st.nebula)nebula(hot,hs);
  const lw=Math.max(.6,st.width)/NV.k;ctx.lineWidth=lw;
  for(const l of NL){if(hot&&(l.s.id===hot||l.t.id===hot))continue;const a=hot?.05:l.k==='p'||l.k==='c'?.42:l.k==='a'?.2:.26;
    if((l.k==='p'||l.k==='c')&&!hot){const g=ctx.createLinearGradient(l.s.x,l.s.y,l.t.x,l.t.y);g.addColorStop(0,rgba(l.s.col,a));g.addColorStop(1,rgba(l.t.col,a));ctx.strokeStyle=g}else ctx.strokeStyle=rgba(l.s.kind==='a'?l.s.col:l.t.col,a);
    ctx.beginPath();ctx.moveTo(l.s.x,l.s.y);ctx.lineTo(l.t.x,l.t.y);ctx.stroke()}
  if(hot){ctx.lineWidth=lw*1.7;for(const l of NL){if(l.s.id!==hot&&l.t.id!==hot)continue;ctx.strokeStyle=rgba((l.s.id===hot?l.s:l.t).col,.85);ctx.beginPath();ctx.moveTo(l.s.x,l.s.y);ctx.lineTo(l.t.x,l.t.y);ctx.stroke()}}
  if(st.anim&&!reduce){const tt=performance.now()/1000;for(const l of NL){if(l.k!=='p')continue;const f=(tt*.35+l.ph)%1,x=l.s.x+(l.t.x-l.s.x)*f,y=l.s.y+(l.t.y-l.s.y)*f;ctx.fillStyle='rgba(255,220,170,'+(Math.sin(Math.PI*f)*.9)+')';ctx.beginPath();ctx.arc(x,y,2.2/NV.k+.6,0,6.283);ctx.fill()}}
  const now=T;
  for(const n of NN){
    let a=hot&&!hs.has(n.id)?.16:1;if(n.kind==='p')a*=.35+.65*fresh(n.p);if(n.kind==='t'&&n.t.d)a*=.45;
    const r=Math.max(n.r,2.2/NV.k);
    if(n.kind!=='t'){const big=n.id===hot||(n.kind==='p'&&fire[n.p.id]!=null),gr=r*(big?5:3.4);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,(big?.9:Math.min(.85,.3+n.deg*.07))*a);ctx.drawImage(glow(n.col),n.x-gr,n.y-gr,gr*2,gr*2);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
    ctx.fillStyle=n.kind==='t'?rgba(n.col,.6*a):rgba(n.col,a);ctx.beginPath();ctx.arc(n.x,n.y,r,0,6.283);ctx.fill();
    if((n.kind==='t'&&dueIn(n.t)!=null&&dueIn(n.t)<0)||(n.kind==='p'&&lateN(n.p))){ctx.strokeStyle=`rgba(255,95,95,${.85*a*(.65+.35*Math.sin(performance.now()/260))})`;ctx.lineWidth=1.6/NV.k;ctx.beginPath();ctx.arc(n.x,n.y,r+3/NV.k,0,6.283);ctx.stroke()}if(n.kind!=='t'){ctx.fillStyle=`rgba(255,255,255,${.55*a})`;ctx.beginPath();ctx.arc(n.x,n.y,r*.38,0,6.283);ctx.fill()}
    if(n.kind==='a'){ctx.strokeStyle=rgba(n.col,.5*a);ctx.lineWidth=1.5/NV.k;ctx.beginPath();ctx.arc(n.x,n.y,r+3/NV.k,0,6.283);ctx.stroke()}
    if(n.kind==='p'&&n.p.id===sel){ctx.strokeStyle='#ffb547';ctx.lineWidth=2/NV.k;ctx.beginPath();ctx.arc(n.x,n.y,r+4/NV.k,0,6.283);ctx.stroke()}
  }
  ctx.textAlign='center';ctx.textBaseline='top';const fs=12/NV.k;ctx.font=`500 ${fs}px Inter,system-ui,sans-serif`;
  for(const n of NN){
    const th=n.kind==='t'?st.fade*2:n.kind==='a'?st.fade*.5:st.fade,forced=hot&&hs.has(n.id)&&n.kind!=='t'||n.id===hot;
    let a=forced?1:Math.max(0,Math.min(1,(NV.k-th)/(th*.35)));if(hot&&!hs.has(n.id))a*=.2;if(a<.03)continue;
    const txt=n.label.length>34?n.label.slice(0,33)+'…':n.label;
    ctx.fillStyle=`rgba(232,238,251,${a*(n.kind==='t'?.75:.95)})`;if(n.kind==='a')ctx.font=`600 ${fs*1.15}px Sora,Inter,sans-serif`;
    ctx.fillText(txt,n.x,n.y+Math.max(n.r,2.2/NV.k)+4/NV.k);if(n.kind==='a')ctx.font=`500 ${fs}px Inter,system-ui,sans-serif`;
  }
}
let nLast=0;function netLoop(now){requestAnimationFrame(netLoop);if(MODE!=='rede'||document.hidden||SCR!=='mente'){nLast=now;return}
  {const d=(now-nLast)/1000;nLast=now;if(d>0&&d<1)perfTick(d)}
  const breathe=S.settings.net.anim&&!reduce;if(breathe&&!nDrag&&nAlpha<.02){nAlpha=.02;for(const n of NN)if(n.kind!=='t'){n.vx+=(Math.random()-.5)*.06;n.vy+=(Math.random()-.5)*.06}}
  if(nAlpha>.004||nDrag){netTick();nAlpha+=((nDrag?.3:0)-nAlpha)*.02}
  if(NVT){NV.x+=(NVT.x-NV.x)*.14;NV.y+=(NVT.y-NV.y)*.14;NV.k+=(NVT.k-NV.k)*.14;if(Math.abs(NVT.x-NV.x)+Math.abs(NVT.y-NV.y)<.5&&Math.abs(NVT.k-NV.k)<.002)NVT=null}
  for(const id in fire)if(T-fire[id]>1.8)delete fire[id];
  netDraw()}
const nPos=e=>{const r=net.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
net.addEventListener('pointerdown',e=>{net.setPointerCapture(e.pointerId);const[x,y]=nPos(e);nPtrs.set(e.pointerId,{x,y});
  if(nPtrs.size===2){const[a,b]=[...nPtrs.values()];nPinch=Math.hypot(a.x-b.x,a.y-b.y);if(nDrag){nDrag.fx=null;nDrag=null}return}
  const hit=nPick(x,y);nDown={x,y,moved:0,hit};if(hit){nDrag=hit;const w=toW(x,y);hit.fx=hit.x;hit.fy=hit.y;hit.ox=hit.x-w.x;hit.oy=hit.y-w.y}});
net.addEventListener('pointermove',e=>{const[x,y]=nPos(e);
  if(nPtrs.has(e.pointerId)){const p=nPtrs.get(e.pointerId),dx=x-p.x,dy=y-p.y;nPtrs.set(e.pointerId,{x,y});
    if(nPtrs.size===2){const[a,b]=[...nPtrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(nPinch)netZoom(d/nPinch,(a.x+b.x)/2,(a.y+b.y)/2);nPinch=d;return}
    if(!nDown)return;nDown.moved+=Math.abs(dx)+Math.abs(dy);
    if(nDrag&&nDown.moved>4){const w=toW(x,y);nDrag.fx=w.x+nDrag.ox;nDrag.fy=w.y+nDrag.oy;nAlpha=Math.max(nAlpha,.3);net.style.cursor='grabbing'}
    else if(!nDrag){NV.x+=dx;NV.y+=dy;NVT=null;net.style.cursor='grabbing'}
  }else{const h=nPick(x,y);nHot=h?h.id:null;net.style.cursor=linking?'crosshair':h?'pointer':'grab'}});
const nUp=e=>{if(!nPtrs.has(e.pointerId))return;nPtrs.delete(e.pointerId);if(nPtrs.size<2)nPinch=0;if(nPtrs.size)return;
  const d=nDown;nDown=null;if(nDrag){nDrag.fx=null;nDrag.fy=null;nDrag=null}net.style.cursor='grab';
  if(d&&d.moved<5){const h=d.hit;
    if(linking){finishLink(h&&h.kind!=='a'?h.p.id:null);return}
    if(!h){if(sel)select(null);return}
    if(h.kind==='a'){fArea=fArea===h.a.id?null:h.a.id;refresh();return}
    select(h.p.id)}};
net.addEventListener('pointerup',nUp);net.addEventListener('pointercancel',nUp);
net.addEventListener('pointerleave',()=>{if(!nPtrs.size)nHot=null});
net.addEventListener('wheel',e=>{e.preventDefault();const[x,y]=nPos(e);netZoom(Math.exp(-e.deltaY*.0015),x,y)},{passive:false});
function renderNetPanel(){
  const s=S.settings.net,tg=(k,n)=>`<label class="nt">${n}<input type="checkbox" data-net="${k}"${s[k]?' checked':''}></label>`,rg=(k,n,a,b,st)=>`<label class="nr">${n}<input type="range" data-net="${k}" min="${a}" max="${b}" step="${st}" value="${s[k]}"></label>`;
  const legend=s.color==='status'?Object.values(STATUS).map(([n,c])=>`<span><i style="background:${c}"></i>${esc(n)}</span>`).join(''):S.areas.map(a=>`<span><i style="background:${esc(a.color)}"></i>${esc(a.name)}</span>`).join('');
  $('#netPanel').innerHTML=`<details open><summary>Filtros</summary>${tg('tasks','Mostrar passos')}${tg('done','Passos concluídos')}${tg('areas','Áreas como nós')}${tg('orphans','Ideias sem ligação')}</details>
  <details><summary>Grupos</summary><label class="nt">Colorir por<select data-net="color"><option value="area"${s.color==='area'?' selected':''}>Área</option><option value="status"${s.color==='status'?' selected':''}>Status</option></select></label><div class="leg">${legend}</div></details>
  <details><summary>Exibição</summary>${tg('nebula','Nebulosas das áreas')}${tg('anim','Pulsos nas ligações')}${rg('size','Tamanho dos nós',.5,2.2,.1)}${rg('width','Espessura das ligações',.3,3,.1)}${rg('fade','Nomes aparecem a partir do zoom',.2,2,.05)}</details>
  <details><summary>Forças</summary>${rg('center','Força do centro',0,3,.1)}${rg('repel','Repulsão',.2,3,.1)}${rg('linkF','Força das ligações',.2,3,.1)}${rg('linkD','Distância das ligações',.4,3,.1)}
  <div class="add" style="flex-wrap:wrap"><button class="btn" id="nReheat">Reorganizar</button><button class="btn" id="nFit">Centralizar</button><button class="btn" id="nReset">Padrão</button></div></details>`;
}
let morph=null;
function morphTargets(){
  if(!brain)return;const U=brain.geometry.attributes.aU,UC=brain.geometry.attributes.aUC,N=U.count,W=stage.clientWidth,H=stage.clientHeight;
  G.updateMatrixWorld();cam.updateMatrixWorld();const inv=new THREE.Matrix4().copy(G.matrixWorld).invert(),v=new THREE.Vector3(),c=new THREE.Color(),r=rng(41);
  const sx=x=>W/2+NV.x+dOffX()+x*NV.k,sy=y=>H/2+NV.y+nOffY()+y*NV.k;
  const pts=[];for(const n of NN){const w=n.kind==='t'?1:n.kind==='p'?3+n.deg:4+n.deg;pts.push({x:sx(n.x),y:sy(n.y),w,col:n.col,rad:Math.max(2,n.r*NV.k)})}
  let tw=0;for(const q of pts)tw+=q.w;
  for(let i=0;i<N;i++){let x,y,col;
    const q0=r();
    if(NL.length&&q0<.45){const l=NL[Math.floor(r()*NL.length)],t=r();x=sx(l.s.x+(l.t.x-l.s.x)*t)+(r()-.5)*2;y=sy(l.s.y+(l.t.y-l.s.y)*t)+(r()-.5)*2;col=t<.5?l.s.col:l.t.col}
    else if(pts.length&&q0<.9){let k=r()*tw,q=pts[0];for(const z of pts){k-=z.w;if(k<=0){q=z;break}}const a=r()*6.283,d=Math.sqrt(r())*q.rad*1.6;x=q.x+Math.cos(a)*d;y=q.y+Math.sin(a)*d;col=q.col}
    else{x=r()*W;y=r()*H;col='#9db8ff'}
    v.set(x/W*2-1,-(y/H)*2+1,.5).unproject(cam);v.sub(cam.position).normalize();const t=-cam.position.z/v.z;v.multiplyScalar(t).add(cam.position).applyMatrix4(inv);
    U.setXYZ(i,v.x,v.y,v.z);c.set(col);UC.setXYZ(i,c.r,c.g,c.b);
  }
  U.needsUpdate=true;UC.needsUpdate=true;
}
function paintModes(to){for(const b of document.querySelectorAll('[data-vm]'))b.classList.toggle('on',b.dataset.vm===to)}
function setMode(m){const to=m==='rede'||m==='corpo'?m:'cerebro';if(to===MODE&&!morph)return;const from=MODE;
  paintModes(to);S.settings.mode=to;
  const anim=!!R&&!reduce&&!document.hidden;
  if(to==='rede'){
    if(anim&&netPrep()!==false&&NN.length){stage.classList.add('morph');morphTargets();uB.uM.value=0;morph={dir:1,t0:performance.now()}}
    else{morph=null;stage.classList.remove('morph');MODE='rede';stage.classList.add('rede');netBurst()}
  }else{
    $('#netPanel').hidden=true;const yT=to==='corpo'?1:0;
    if(from==='rede'||(morph&&morph.dir>0)){if(V){V.y=V.yT=yT;lastY=-1}
      if(anim&&NN.length){morphTargets();uB.uM.value=1;morph={dir:-1,t0:performance.now()};stage.classList.add('morph')}
      else{uB.uM.value=0;morph=null;stage.classList.remove('morph')}}
    else if(V){V.yT=yT;if(!anim)V.y=yT}
    MODE=to;stage.classList.remove('rede');if(!sel)unfocus();buildGraph();
  }
  save()}
document.querySelectorAll('[data-vm]').forEach(b=>b.onclick=()=>{setMode(b.dataset.vm);renderPane()});
new ResizeObserver(()=>{if(MODE==='rede')netDraw()}).observe(stage);
requestAnimationFrame(netLoop);

/* foco */
const fmtMin=m=>{m=Math.round(m);const hh=Math.floor(m/60),mm=m%60;return hh?`${hh}h${mm?' '+String(mm).padStart(2,'0')+'min':''}`:`${mm} min`};
function focusMin(p,days){const lim=days?dnum(today())-days+1:-1e9;return(p.fs||[]).filter(s=>dnum(s.d)>=lim).reduce((a,s)=>a+s.m,0)}
function fEl(){const f=S.focus;if(!f)return 0;return(f.pausedAt||Date.now())-f.start-(f.pauseTot||0)}
function focusStart(pid,min){if(S.focus)focusEnd(true,true);S.focus={pid,start:Date.now(),dur:min,pauseTot:0,pausedAt:null};save();focusTick();
  const o=$('#out');if(o&&SCR==='mente'){o.innerHTML=`<div class="toast">Foco de ${min} min em ${esc(proj(pid)?.name)} começou. Bom trabalho!</div>`;setTimeout(()=>{if(o.querySelector('.toast')&&!undoS&&!linking)o.innerHTML=''},3000)}}
function focusPause(){const f=S.focus;if(!f)return;if(f.pausedAt){f.pauseTot+=Date.now()-f.pausedAt;f.pausedAt=null}else f.pausedAt=Date.now();save();focusTick()}
function beep(){try{const ac=new (window.AudioContext||window.webkitAudioContext)();[0,.18,.36].forEach((t,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=[660,880,990][i];g.gain.setValueAtTime(.0001,ac.currentTime+t);g.gain.exponentialRampToValueAtTime(.18,ac.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+t+.3);o.connect(g).connect(ac.destination);o.start(ac.currentTime+t);o.stop(ac.currentTime+t+.32)})}catch(e){}}
function focusEnd(log,quiet){const f=S.focus;if(!f)return;const p=proj(f.pid),m=Math.min(f.dur,Math.floor(fEl()/60000));S.focus=null;
  if(log&&p&&m>=1){p.fs=[...(p.fs||[]),{d:today(),m}].slice(-300);touch(p);fire[p.id]=T;if(!quiet){beep();const o=$('#out');if(o)o.innerHTML=`<div class="toast">Sessão concluída: +${fmtMin(m)} em ${esc(p.name)}</div>`;setTimeout(()=>{if(o&&o.querySelector('.toast')&&!undoS)o.innerHTML=''},4000)}}
  save();focusTick();refresh();if(sel)renderPane();else $('#hojeBody').innerHTML=paneOverview()}
let fLastFire=0;
function focusTick(){const f=S.focus,b=$('#focusBar');if(!f||!proj(f.pid)){b.hidden=true;document.title='Mente';if(f&&!proj(f.pid))S.focus=null;return}
  const left=f.dur*60000-fEl();if(left<=0){focusEnd(true);return}
  b.hidden=false;b.classList.toggle('paused',!!f.pausedAt);$('#fName2').textContent=proj(f.pid).name;const s=Math.ceil(left/1000),txt=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
  $('#fTime').textContent=txt;$('#fPause').textContent=f.pausedAt?'Continuar':'Pausar';document.title=(f.pausedAt?'⏸ ':'')+txt+' · Mente';
  if(!f.pausedAt&&performance.now()-fLastFire>1700){fLastFire=performance.now();fire[f.pid]=T}}
setInterval(focusTick,1000);

/* IA local (WebLLM) */
const AI={eng:null,loading:null,prog:0,txt:'',err:'',model:'',
  ok(){return!!navigator.gpu},
  async load(){if(this.eng)return this.eng;if(this.loading)return this.loading;
    this.loading=(async()=>{this.err='';this.prog=0;this.txt='Preparando…';aiPaint();
      try{const ad=await navigator.gpu.requestAdapter();if(!ad)throw new Error('Placa de vídeo não disponível');
        this.model=ad.features.has('shader-f16')?'Qwen2.5-0.5B-Instruct-q4f16_1-MLC':'Qwen2.5-0.5B-Instruct-q4f32_1-MLC';
        const wl=await import('https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.88/+esm');
        this.eng=await wl.CreateMLCEngine(this.model,{initProgressCallback:r=>{this.prog=r.progress||0;this.txt=r.text||'';aiPaint()}});
        this.prog=1;this.txt='Pronta';aiPaint();return this.eng}
      catch(e){this.err=String(e&&e.message||e).slice(0,160);this.loading=null;aiPaint();throw e}})();
    return this.loading},
  async unload(){try{if(this.eng)await this.eng.unload()}catch(e){}this.eng=null;this.loading=null;this.prog=0;aiPaint()}};
function aiBoxHTML(){
  if(!AI.ok())return'<span>Seu navegador não tem WebGPU, então a IA local não roda aqui. Funciona no Chrome ou Edge do computador e em muitos Androids recentes. O organizador simples continua funcionando.</span>';
  if(!S.settings.ai)return`<span>Um modelo de IA pequeno (Qwen 2.5, 0,5B) roda no seu próprio aparelho para organizar seus pensamentos. Grátis, sem servidor e funciona até sem internet depois de baixado.</span><span>Baixa cerca de 300 MB uma única vez e usa a placa de vídeo. Em aparelhos simples pode ficar lenta.</span><div class="add"><button class="go" id="aiOn">Ativar IA local</button></div>`;
  const st=AI.err?`<span style="color:#ff9aa5">Não carregou: ${esc(AI.err)}</span><div class="add"><button class="btn" id="aiRetry">Tentar de novo</button></div>`:AI.eng?'<span class="aitag"><i></i>IA local pronta. Use o botão Organizar na tela Mente.</span>':AI.loading?`<span>${esc(AI.txt.slice(0,120))}</span><div class="aibar"><u style="width:${Math.round(AI.prog*100)}%"></u></div>`:'<span>Ativada. O modelo carrega quando você usar o Organizar pela primeira vez.</span><div class="add"><button class="btn" id="aiLoad">Carregar agora</button></div>';
  return st+'<div class="add"><button class="btn" id="aiOff">Desativar</button></div>'}
function aiPaint(){const b=$('#aiBox');if(b)b.innerHTML=aiBoxHTML();if(busy&&AI.loading&&!AI.eng)$('#gol').textContent='Carregando IA '+Math.round(AI.prog*100)+'%'}
async function localThink(full){
  busy=true;setGo(true);out.innerHTML='';let why='';
  try{const eng=await AI.load();$('#gol').textContent=TR('Pensando…');
    const ps=S.projects.slice(0,50),ex=ps[0];
    const list=ps.map(p=>`${p.id} = ${p.name} (${area(p.area).name})`).join('\n');
    const areas=S.areas.map(a=>`${a.id} = ${a.name}`).join('\n');
    const sys=`Você organiza anotações pessoais em projetos. Responda APENAS com um objeto JSON válido, sem texto antes ou depois.${LANG==='en'?' Write the texts in English.':' Escreva os textos em português.'}`;
    const msg=`PROJETOS (id = nome):\n${list||'(nenhum)'}\n\nÁREAS (id = nome):\n${areas}\n\nPENSAMENTO: "${full.replace(/"/g,"'")}"\n\nTransforme o pensamento em ações. Tipos:\n- "passo": tarefa para um projeto da lista (use o id do projeto).\n- "nota": informação para um projeto da lista.\n- "projeto": algo novo que não está na lista (dê um nome curto e o id de uma área).\n\nExemplo de resposta:\n{"resumo":"Uma tarefa e uma ideia nova.","acoes":[{"tipo":"passo","projeto":"${ex?ex.id:'id-do-projeto'}","texto":"Revisar o rascunho"},{"tipo":"projeto","nome":"Canal sobre tecnologia","area":"${(S.areas.find(a=>a.lobe==='occipital')||S.areas[0]||{}).id}"}]}\n\nAgora responda para o PENSAMENTO acima:`;
    const res=await eng.chat.completions.create({messages:[{role:'system',content:sys},{role:'user',content:msg}],temperature:0,max_tokens:400,response_format:{type:'json_object'}});
    const txt=res.choices[0].message.content||'';AI.last=txt;console.log('[Mente IA]',txt);
    const m=txt.match(/\{[\s\S]*\}/);const r=JSON.parse(m?m[0]:txt);
    pending=clean(r);if(pending.acoes.length)pending.src='ia';else{why='empty';pending=fallback(full)}
  }catch(e){console.warn('[Mente IA] falhou',e);why=String(e&&e.message||e).slice(0,120);pending=fallback(full)}
  if(why)pending.why=why;
  busy=false;setGo(false);showPrev();
}
document.addEventListener('click',e=>{const b=e.target.closest('#aiOn,#aiOff,#aiLoad,#aiRetry');if(!b)return;
  if(b.id==='aiOn'){S.settings.ai=true;save();aiPaint();AI.load().catch(()=>{})}
  else if(b.id==='aiOff'){S.settings.ai=false;save();AI.unload()}
  else AI.load().catch(()=>{})});

/* sugestões */
const REPO='https://github.com/cleversonsilviasousa360-cpu/mente';
function fbText(){const ty=($('#fbType .on')||{}).dataset?.fbt||'Sugestão',ti=($('#fbTitle')||{}).value||'',bo=($('#fbBody')||{}).value||'';
  const info=ty==='Erro'?`\n\n---\nNavegador: ${navigator.userAgent}\nTela: ${innerWidth}x${innerHeight}\nVisão: ${MODE}`:'';return{title:`[${ty}] ${ti.trim()||'Sem título'}`,body:bo.trim()+info}}
function fbSync(){const a=$('#fbSend');if(!a)return;const t=fbText();a.href=`${REPO}/issues/new?title=${encodeURIComponent(t.title)}&body=${encodeURIComponent(t.body)}`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fbt]');if(b){for(const x of document.querySelectorAll('[data-fbt]'))x.classList.toggle('on',x===b);fbSync();return}
  if(e.target.closest('#fbSend')){const t=fbText();if(!($('#fbBody').value.trim()||$('#fbTitle').value.trim())){e.preventDefault();$('#fbTitle').focus();return}fbSync()}
  if(e.target.closest('#fbCopy')){const t=fbText(),btn=e.target.closest('#fbCopy');navigator.clipboard?.writeText(t.title+'\n\n'+t.body).then(()=>{btn.textContent='Copiado'},()=>{btn.textContent='Não deu para copiar'})}});
document.addEventListener('input',e=>{if(e.target.id==='fbTitle'||e.target.id==='fbBody')fbSync()});

/* paleta */
let cmdItems=[],cmdIdx=0;
function cmdBase(){const C=[
  ['Novo projeto','criar adicionar neurônio',()=>openModal()],
  ['Despejar um pensamento','captura ideia anotar',()=>{go('mente');setTimeout(()=>$('#capt').focus(),50)}],
  ['Ir para Mente','tela cérebro rede',()=>go('mente')],['Ir para Hoje','tela próximos passos',()=>go('hoje')],['Ir para Projetos','tela lista',()=>go('proj')],['Ir para Ajustes','tela configurações',()=>go('aj')],
  ...[['cerebro','Ver como cérebro'],['corpo','Ver como sistema nervoso'],['rede','Ver como rede de ideias']].filter(x=>x[0]!==MODE).map(([m,l])=>[l,'visão trocar modo corpo obsidian grafo',()=>{go('mente');setMode(m)}]),
  ['Salvar a mente como imagem','foto print compartilhar png',()=>{go('mente');setTimeout(snapshot,300)}],
  ['Abrir a linha do tempo','passado histórico',()=>{go('mente');if($('#tl').hidden)$('#ztl').click()}],
  ['Fazer o tour','ajuda tutorial como usar',()=>tourOpen()],
  [DEMO?'Sair da mente de exemplo':'Ver mente de exemplo','demo exemplo',()=>{if(DEMO)exitDemo();else{go('mente');enterDemo()}}],
  ['Enviar sugestão ou erro','feedback bug ideia contato',()=>{go('aj');setTimeout(()=>{const x=$('#fbH');if(x)x.scrollIntoView({block:'start'});$('#fbTitle')&&$('#fbTitle').focus()},60)}],
  ['Baixar backup','exportar salvar dados json',()=>{go('aj');setTimeout(()=>$('#bDown')&&$('#bDown').click(),50)}]];
  if(S.focus)C.unshift(['Concluir o foco atual','parar terminar timer',()=>focusEnd(true)]);
  if(inside)C.unshift(['Sair de '+(proj(inside)?.name||'projeto'),'voltar',()=>setInside(null)]);
  return C.map(([l,k,f])=>({l,k,f,kind:'cmd'}))}
function cmdRender(){
  const qq=norm($('#cmdq').value).trim(),ws=qq.split(/\s+/).filter(Boolean),hit=s=>ws.every(w=>norm(s).includes(w));
  let L=cmdBase().filter(c=>!ws.length||hit(c.l+' '+c.k));
  const ps=S.projects.filter(p=>!ws.length||hit(p.name+' '+area(p.area).name));
  L=L.concat(ps.slice(0,ws.length?30:8).map(p=>({l:p.name,sub:area(p.area).name,col:area(p.area).color,f:()=>{select(p.id)},kind:'p'})));
  if(ws.length){for(const p of ps.slice(0,3))L.push({l:'Focar 25 min em '+p.name,sub:'Modo foco',col:'#ffb547',f:()=>focusStart(p.id,25),kind:'f'});
    for(const p of S.projects)p.tasks.forEach(t=>{if(!t.d&&hit(t.t))L.push({l:t.t,sub:'passo em '+p.name,col:area(p.area).color,f:()=>select(p.id),kind:'t'})})}
  cmdItems=L.slice(0,60);cmdIdx=Math.min(cmdIdx,Math.max(0,cmdItems.length-1));
  $('#cmdl').innerHTML=cmdItems.length?cmdItems.map((c,i)=>`<button class="ci${i===cmdIdx?' on':''}" data-ci="${i}" role="option"><i style="${c.col?'background:'+esc(c.col):''}"></i><span>${esc(c.l)}</span><small>${esc(c.sub||(c.kind==='cmd'?'Comando':''))}</small></button>`).join(''):'<div class="cnone">Nada encontrado. Tente outra palavra.</div>';
  const on=$('#cmdl .ci.on');if(on)on.scrollIntoView({block:'nearest'})}
function cmdOpen(){if(!$('#tour').hidden)return;$('#cmd').hidden=false;$('#cmdq').value='';cmdIdx=0;cmdRender();setTimeout(()=>$('#cmdq').focus(),10)}
function cmdClose(){$('#cmd').hidden=true}
function cmdRun(i){const c=cmdItems[i];cmdClose();if(c)c.f()}
$('#cmdq').addEventListener('input',()=>{cmdIdx=0;cmdRender()});
$('#cmdq').addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();cmdIdx=Math.min(cmdItems.length-1,cmdIdx+1);cmdRender()}else if(e.key==='ArrowUp'){e.preventDefault();cmdIdx=Math.max(0,cmdIdx-1);cmdRender()}else if(e.key==='Enter'){e.preventDefault();cmdRun(cmdIdx)}else if(e.key==='Escape'){e.preventDefault();cmdClose()}});
$('#cmd').addEventListener('click',e=>{const b=e.target.closest('[data-ci]');if(b){cmdRun(+b.dataset.ci);return}if(e.target.id==='cmd')cmdClose()});
$('#cmd').addEventListener('mousemove',e=>{const b=e.target.closest('[data-ci]');if(b&&+b.dataset.ci!==cmdIdx){cmdIdx=+b.dataset.ci;for(const x of document.querySelectorAll('#cmdl .ci'))x.classList.toggle('on',+x.dataset.ci===cmdIdx)}});

/* tour */
let TI=0,tourDemo=false,tourPrev=null;
const TOUR=[
 {t:'Bem-vindo à Mente',p:'Cada projeto, estudo ou ideia vira um ponto de luz, e as ligações entre eles formam a sua rede de ideias. Esta é uma mente de exemplo. Em um minuto você aprende a montar a sua.',dim:.25,dock:'bottom',pre(){go('mente');if(tourPrev==null)tourPrev=MODE;if(!S.projects.length&&!DEMO){enterDemo();tourDemo=true}if(MODE!=='rede'&&!morph)setMode('rede')}},
 {s:'#stage',t:'Tela Mente',p:()=>MODE==='rede'?'Aqui você vê tudo de uma vez. Cada ponto é um projeto ou passo, e as linhas são as ligações. Arraste para mover, puxe um ponto com o dedo ou o mouse e use a rolagem (ou dois dedos) para aproximar.':'Aqui você vê tudo de uma vez. Cada ponto brilhante é um projeto. Arraste para girar e use a rolagem (ou dois dedos) para aproximar.',dim:.45,pre(){go('mente');if(sel)select(null)}},
 {s:'#fCap',t:'Despejar um pensamento',p:'Sem tempo para organizar? Escreva ou fale qualquer coisa aqui, tipo "preciso revisar o relatório". Dá para escrever várias coisas de uma vez, com prazos como "amanhã" ou "sexta". A Mente sugere onde guardar cada uma e você só confirma.'},
 {s:'#zmodes',t:'Três jeitos de ver',p:'Estes botões trocam a visão: cérebro, sistema nervoso e rede de ideias. Experimente.',btn:['Trocar a visão',()=>{setMode(MODE==='cerebro'?'corpo':MODE==='corpo'?'rede':'cerebro')}]},
 {s:'#zsnap',t:'Foto da sua mente',p:'Este botão salva a sua mente como imagem, pronta para mandar para alguém ou postar.'},
 {s:'#stage',t:'Dentro de um projeto',p:'Ao tocar num ponto, o projeto abre ao lado: próximos passos (cada um pode ter prazo, no ícone de calendário), progresso, anotações e ligações. Para ligar dois projetos, use "Conectar" ou escreva [[Nome do projeto]] nas anotações.',dim:.3,pre(){const p=S.projects.find(x=>x.tasks.length>1)||S.projects[0];if(p)select(p.id)},post(){select(null)},target:()=>$('#right')},
 {s:'#navNew',t:'Novo projeto',p:'Este botão cria um projeto: dê um nome, escolha a área e ele acende na sua mente.'},
 {s:'#scrHoje .scrw',t:'Tela Hoje',p:'O que fazer agora: os prazos desta semana, os próximos passos, os números da semana e os projetos que estão ficando esquecidos.',dim:.3,pre(){go('hoje')}},
 {s:'#scrProj .scrw',t:'Tela Projetos',p:'Todos os projetos em cartões, separados por área, com busca por nome, passo ou anotação.',dim:.3,pre(){go('proj')}},
 {s:'#scrAj .scrw',t:'Tela Ajustes',p:'Cores, áreas, a nuvem para ter a mesma mente no celular e no computador, backup e este tour de novo, quando quiser.',dim:.3,pre(){go('aj')},post(){go('mente')}},
 {t:'Pronto!',p:'Agora é com você. Comece do zero, escolha um modelo pronto ou continue explorando o exemplo.',end:true,pre(){go('mente')}}
];
function tourOpen(){TI=0;$('#tour').hidden=false;$('#modal').hidden=true;tourShow()}
function tourClose(start,keep){const s=TOUR[TI];if(s&&s.post)s.post();$('#tour').hidden=true;try{localStorage.setItem('mente:tour','1')}catch(e){}
  const pm=tourPrev;tourPrev=null;if(start||(!keep&&tourDemo)){if(DEMO&&tourDemo)exitDemo();tourDemo=false;if(pm&&pm!==S.settings.mode)setMode(pm);if(start)openModal()}if(keep)tourDemo=false}
function tourGo(d){const s=TOUR[TI];if(s&&s.post)s.post();TI=Math.max(0,Math.min(TOUR.length-1,TI+d));tourShow()}
function tourShow(){
  const s=TOUR[TI];if(s.pre)s.pre();
  const c=$('#tCard'),dots=TOUR.map((_,i)=>`<i class="${i===TI?'on':''}"></i>`).join('');
  c.innerHTML=`<div class="tn">${dots}<span style="margin-left:6px">${TI+1} de ${TOUR.length}</span></div><h2 id="tTitle">${esc(s.t)}</h2><p>${esc(typeof s.p==='function'?s.p():s.p)}</p>${s.btn?`<div class="ttry"><button class="btn" id="tTry">${esc(s.btn[0])}</button></div>`:''}
  <div class="tact">${s.end?`<button class="go" id="tStart">Começar a minha mente</button>${tourDemo?'<button class="btn" id="tTpl">Ver modelos</button>':''}<button class="btn" id="tKeep">Explorar o exemplo</button>`:`${TI?'<button class="btn" id="tBack">Voltar</button>':''}<button class="tskip" id="tSkip">Pular tour</button><span class="sp"></span><button class="go" id="tNext">${TI===0?'Começar':'Próximo'}</button>`}</div>`;
  $('#tHole').style.boxShadow=`0 0 0 9999px rgba(2,4,10,${s.dim??.74}),0 0 0 2px rgba(95,208,255,${s.s?.7:0}),0 0 30px rgba(95,208,255,${s.s?.35:0})`;
  setTimeout(tourPlace,s.pre?380:30);
  const nb=c.querySelector('#tNext,#tStart');if(nb)nb.focus({preventScroll:true});
}
function tourPlace(){
  if($('#tour').hidden)return;const s=TOUR[TI],hole=$('#tHole'),c=$('#tCard'),vw=innerWidth,vh=innerHeight,pad=6;
  const el=s.target?s.target():s.s&&$(s.s);let r=el&&el.getBoundingClientRect();
  const keepShadow=hole.style.boxShadow;
  if(!r||r.width<2||r.height<2||r.right<0||r.left>vw){hole.style.cssText=`left:${vw/2}px;top:${vh/2}px;width:0;height:0`;hole.style.boxShadow=keepShadow;c.style.left=(vw-c.offsetWidth)/2+'px';c.style.top=(s.dock==='bottom'?vh-c.offsetHeight-24:Math.max(12,(vh-c.offsetHeight)/2))+'px';return}
  const x=Math.max(4,r.left-pad),y=Math.max(4,r.top-pad),w=Math.min(vw-8,r.width+pad*2),hh=Math.min(vh-8,r.height+pad*2);
  hole.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${hh}px`;hole.style.boxShadow=keepShadow;
  const cw=c.offsetWidth,ch=c.offsetHeight,gap=14;let cx,cy;
  if(vw<600){const mid=y+hh/2;c.style.left=(vw-cw)/2+'px';c.style.top=(mid>vh*.5?Math.max(12,Math.min(y-gap-ch,12+0)):vh-ch-12)+'px';if(mid>vh*.5&&y-gap-ch<12)c.style.top='12px';return}
  if(y+hh+gap+ch<vh-8){cy=y+hh+gap;cx=x+w/2-cw/2}
  else if(y-gap-ch>8){cy=y-gap-ch;cx=x+w/2-cw/2}
  else if(x+w+gap+cw<vw-8){cx=x+w+gap;cy=y+hh/2-ch/2}
  else if(x-gap-cw>8){cx=x-gap-cw;cy=y+hh/2-ch/2}
  else{cx=(vw-cw)/2;cy=w*hh>vw*vh*.5?y+Math.min(hh*.12,60):vh-ch-12}
  c.style.left=Math.max(12,Math.min(vw-cw-12,cx))+'px';c.style.top=Math.max(12,Math.min(vh-ch-12,cy))+'px';
}
addEventListener('resize',()=>tourPlace());
$('#tour').addEventListener('click',e=>{const id=e.target.closest('button')?.id;
  if(id==='tNext')tourGo(1);else if(id==='tBack')tourGo(-1);else if(id==='tSkip')tourClose(false);
  else if(id==='tStart')tourClose(true);else if(id==='tKeep')tourClose(false,true);else if(id==='tTpl'){tourClose(false);go('hoje');setTimeout(()=>{const t=document.querySelector('.tpls');t&&t.scrollIntoView({block:'center',behavior:'smooth'})},300)}else if(id==='tTry'){TOUR[TI].btn[1]();setTimeout(tourPlace,200)}});
document.addEventListener('keydown',e=>{if($('#tour').hidden)return;if(e.key==='Escape'){e.stopImmediatePropagation();tourClose(false)}else if(e.key==='ArrowRight'&&!TOUR[TI].end)tourGo(1);else if(e.key==='ArrowLeft')tourGo(-1)},true);
$('#bHelp').onclick=tourOpen;

/* boot */
try{const v=JSON.parse(sessionStorage.getItem('mente:view')||'null');if(v){sessionStorage.removeItem('mente:view');if(v.sel&&proj(v.sel))sel=v.sel;if(v.tab)tab=v.tab;if(V&&v.rx!=null){V.rx=V.rxT=v.rx;V.ry=V.ryT=v.ry;V.d=V.dT=v.d;if(sel){V.gy=V.gyT=0;V.fk=1}}}}catch(e){}
if(MODE==='rede')stage.classList.add('rede');if(MODE==='corpo'&&V){V.y=V.yT=1;lastY=1;V.d=V.dT=6.7;V.gy=V.gyT=.02;V.rx=V.rxT=.04}paintModes(MODE);
makeBrain();buildGraph();if(MODE==='rede')buildNet();renderLabels();$('#empty').hidden=!!S.projects.length;renderList();renderLegend();renderPane();renderBar();resize();
if(sel&&NP[sel])uB.uFocus.value&&uB.uFocus.value.copy(NP[sel]);
if(R)requestAnimationFrame(loop);

const VIT=location.hash==='#vitrine';
if(VIT){app.classList.add('vit');if(MODE==='rede')setMode('cerebro');setTimeout(()=>{enterDemo();let up=false;
  const say=m=>{try{parent.postMessage({mente:m},location.origin)}catch(e){}};say('cerebro');
  const ORD=['cerebro','corpo','rede'];let vi=0;(function cyc(){setTimeout(()=>{vi=(vi+1)%3;setMode(ORD[vi]);say(ORD[vi]);cyc()},ORD[vi]==='rede'?5200:4200)})()},300)}
startI18n();
setTimeout(()=>{if(clOn()){clPull();if(CL.justIn){toast('Você entrou na nuvem. Sua mente agora sincroniza entre aparelhos.');}}},1800);
if(location.hash!=='#vitrine')IDB.get('state').then(js=>{if(!js)return;const X=JSON.parse(js);if(X&&Array.isArray(X.projects)&&X.stamp>(S.stamp||0)&&!DEMO){const st=Object.assign({},DEF,X.settings||{});S=X;S.settings=st;S.projects.forEach(p=>{if(!p.born)p.born=p.upd||today()});try{localStorage.setItem('mente:state',js)}catch(e){}makeBrain();refresh(true);renderPane();if(MODE==='rede')buildNet()}else if(S.projects.length&&!(X&&X.stamp>=(S.stamp||0)))IDB.set('state',JSON.stringify(S)).catch(()=>{})}).catch(()=>{});
try{if(!VIT&&!localStorage.getItem('mente:tour')&&!S.projects.length)setTimeout(tourOpen,900)}catch(e){}
const ph=()=>{capt.placeholder=innerWidth<=600?(DIC?'Fale ou escreva':'Escreva ou dite'):'Despeje um pensamento. A Mente organiza.'};ph();addEventListener('resize',ph);
setGo(false);
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!(window.claude&&window.claude.use)&&SR){
  let rec=null;
  DIC={start(){rec=new SR();rec.lang='pt-BR';rec.interimResults=true;rec.continuous=true;
      rec.onresult=e=>{let fin='',part='';for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)fin+=r[0].transcript;else part+=r[0].transcript}
        if(fin){dbase=(dbase?dbase+' ':'')+fin.trim();capt.value=dbase}else capt.value=(dbase?dbase+' ':'')+part;grow()};
      rec.onstart=()=>{listening=true;$('#mic').classList.add('on');capt.placeholder='Ouvindo… pode falar'};
      rec.onend=()=>{listening=false;$('#mic').classList.remove('on');ph()};
      rec.onerror=e=>{if(e.error==='not-allowed')micMsg('O microfone não foi liberado no navegador.');else if(e.error!=='no-speech'&&e.error!=='aborted')micMsg('O microfone parou ('+e.error+').')};
      rec.start();return Promise.resolve()},
    stop(){if(rec)rec.stop();return Promise.resolve()}};
  $('#mic').hidden=false;ph();
}
if(window.claude&&window.claude.use){
  window.claude.use('artifact').then(a=>{ART=a||null;renderBar()}).catch(()=>{});
  window.claude.use('sample').then(s=>{SAMPLE=s||null;setGo(busy)}).catch(()=>{});
  window.claude.use('dictation').then(d=>{DIC=d||null;ph();if(!DIC)return;$('#mic').hidden=false;
    DIC.onPartial(({text})=>{capt.value=(dbase?dbase+' ':'')+text;grow()});
    DIC.onFinal(({text})=>{dbase=(dbase?dbase+' ':'')+text;capt.value=dbase;grow()});
    DIC.onState(({state,reason})=>{listening=state==='listening';$('#mic').classList.toggle('on',listening);capt.placeholder=listening?'Ouvindo… pode falar':'';if(!listening)ph();
      if(!listening&&reason&&!/stopped|hidden|ended|done|silence/i.test(reason))micMsg('O microfone parou ('+reason+').')});
  }).catch(()=>{});
}
/* Ponte para o Modo Stark (stark.js): o controle por gestos usa só estas funções. */
window.menteAPI={
  addText(o){Object.assign(EN,o)},tr:s=>TR(s),toast,
  get screen(){return SCR},get mode(){return MODE},get sel(){return sel},
  area:()=>(MODE==='rede'?net:stage).getBoundingClientRect(),
  ready:()=>MODE==='rede'||!!(V&&R),
  hover(x,y){if(MODE==='rede'){const h=nPick(x,y);nHot=h?h.id:null;return}if(!V||!R)return;const h=pick(x,y);if(h!==hov){hov=h;stage.classList.toggle('hov',!!h);buildGraph()}},
  unhover(){if(MODE==='rede'){nHot=null;return}if(hov){hov=null;stage.classList.remove('hov');buildGraph()}},
  click(x,y){
    if(MODE==='rede'){const h=nPick(x,y);if(linking){finishLink(h&&h.kind!=='a'&&h.p?h.p.id:null);return}
      if(!h){if(sel)select(null);return}if(h.kind==='a'){fArea=fArea===h.a.id?null:h.a.id;refresh();return}if(h.p)select(h.p.id);return}
    if(!V||!R)return;const h=pick(x,y);if(linking)finishLink(h);else if(h)select(h);else if(sel)select(null)},
  grab(x,y){if(MODE!=='rede')return null;const h=nPick(x,y);if(!h)return null;const w=toW(x,y);h.fx=h.x;h.fy=h.y;h.ox=h.x-w.x;h.oy=h.y-w.y;return h},
  drag(dx,dy,node,x,y){
    if(MODE==='rede'){if(node){const w=toW(x,y);node.fx=w.x+node.ox;node.fy=w.y+node.oy;nAlpha=Math.max(nAlpha,.3);return'Puxando o ponto'}NV.x+=dx;NV.y+=dy;NVT=null;return'Movendo'}
    if(!V||!R)return'';const g=.008*(1+Math.min(1,Math.hypot(dx,dy)/40)),ax=dx*g,ay=dy*g;V.ryT+=ax;V.ry+=ax;const rx=Math.max(-1.3,Math.min(1.3,V.rxT+ay));V.rx+=rx-V.rxT;V.rxT=rx;hold=T+4;return'Girando'},
  release(node){if(node){node.fx=null;node.fy=null}},
  zoom(f,x,y){if(MODE==='rede'){netZoom(f,x,y);return}if(V&&R){const d=Math.min(10,Math.max(2,V.dT/f));V.d+=d-V.dT;V.dT=d;hold=T+4}},
  overview(){const was=EX.kT>0;EX.kT=0;if(sel)select(null);else if(MODE==='rede')netFit();else if(V&&R)unfocus();return was},
  /* Vista explodida (só na visão Sistema nervoso) */
  body:()=>MODE==='corpo'&&!!(V&&R)&&V.y>.9,
  exploded:()=>EX.k,
  explode(d){if(MODE!=='corpo'||!V)return EX.kT;const was=EX.kT;EX.kT=Math.max(0,Math.min(1.4,EX.kT+d));if(!was&&EX.kT){if(sel)select(null);let ry=Math.round(V.ryT/6.2832)*6.2832;V.ryT=ry;V.rxT=.04;V.gxT=0;V.gyT=.02;V.dT=homeD()}V.dT=Math.min(10,Math.max(2,V.dT+(EX.kT-was)*homeD()*.5));hold=T+6;return EX.kT},
  parts(){if(MODE!=='corpo'||!V||!R)return[];const w=stage.clientWidth,h=stage.clientHeight,out=[],e=V.y*V.y*(3-2*V.y);
    for(let i=0;i<7;i++){const as=S.areas.filter(a=>partOfArea(a.id)===i);if(i&&!as.length)continue;
      const v=partCenter(i).add(uB.uOff.value[i]).multiplyScalar(e).applyMatrix4(G.matrixWorld);const z=v.z;v.project(cam);
      const ps=S.projects.filter(p=>as.some(a=>a.id===p.area)),tk=ps.flatMap(p=>p.tasks);
      out.push({i,x:(v.x+1)/2*w,y:(1-v.y)/2*h,ok:v.z<1,name:i?as.map(a=>a.name).join(' · '):TR('Cabeça'),color:i?as[0].color:'#9fdcff',held:EX.hold===i,n:ps.length,done:tk.length?tk.filter(t=>t.d).length/tk.length:0})}
    return out},
  hud(){if(MODE!=='corpo'||!V||!R)return null;const w=stage.clientWidth,h=stage.clientHeight,e=V.y*V.y*(3-2*V.y),P=v=>{v.multiplyScalar(e).applyMatrix4(G.matrixWorld);v.project(cam);return{x:(v.x+1)/2*w,y:(1-v.y)/2*h,ok:v.z<1}};
    const fy=-2.2-EX.k*.3,rr=.95+EX.k*.55;return{k:EX.k,core:P(new THREE.Vector3(0,.6,0).add(uB.uOff.value[7])),floor:Array.from({length:48},(_,j)=>P(new THREE.Vector3(Math.cos(j/48*6.2832)*rr,fy,Math.sin(j/48*6.2832)*rr)))}},
  grabPart(x,y){if(MODE!=='corpo'||EX.k<.25)return -1;let best=-1,bd=Math.min(stage.clientWidth,stage.clientHeight)*.16;
    for(const o of this.parts()){if(!o.ok)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<bd){bd=d;best=o.i}}EX.hold=best;return best},
  dragPart(dx,dy){const i=EX.hold;if(i<0)return'';const rt=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0),up=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,1),q=new THREE.Quaternion();
    G.getWorldQuaternion(q).invert();rt.applyQuaternion(q);up.applyQuaternion(q);const c=partCenter(i).add(uB.uOff.value[i]).applyMatrix4(G.matrixWorld);
    const sc=2*cam.position.distanceTo(c)*Math.tan(cam.fov*Math.PI/360)/stage.clientHeight;EX.pv[i].addScaledVector(rt,dx*sc).addScaledVector(up,-dy*sc);hold=T+4;return'Puxando a peça'},
  releasePart(){const i=EX.hold;EX.hold=-1;return i},
  /* usados pelos testes */
  view:()=>({ex:EX.k,exT:EX.kT,pv:EX.pv.map(v=>+v.length().toFixed(3)),ryT:V?V.ryT:0,dT:V?V.dT:0,nx:NV.x,ny:NV.y,sel,mode:MODE,count:S.projects.length}),
  targets(){const r=(MODE==='rede'?net:stage).getBoundingClientRect(),out=[];
    if(MODE==='rede'){for(const n of NN)if(n.p){const x=n.x*NV.k+r.width/2+NV.x+dOffX(),y=n.y*NV.k+r.height/2+NV.y+nOffY();if(nPick(x,y)===n)out.push({id:n.p.id,x,y})}return out}
    if(!V||!R)return out;for(const p of S.projects){if(!NP[p.id])continue;const s=scr(p.id);if(s.ok&&pick(s.x,s.y)===p.id)out.push({id:p.id,x:s.x,y:s.y})}return out},
  empty:(x,y)=>MODE==='rede'?!nPick(x,y):!pick(x,y),
  noSpin(){S.settings.spin=false},
  lite(on){if(STARKLITE===!!on)return;STARKLITE=!!on;applyQ(true)},
};
}
if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')&&location.hash!=='#vitrine')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
