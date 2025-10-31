document.addEventListener('DOMContentLoaded', () => {

    // --- BASE DE DONNÉES DES ÉVÉNEMENTS ---
    const eventsData = [
        {
            id: 1,
            year: 1867,
            title: "Construction du fort",
            description: "Début de la construction du fort par les ingénieurs militaires français, sous Napoléon III, dans le cadre de la ceinture fortifiée de Metz.",
            image: "img/construction.jpg",
            anecdoteTitle: "Les principes de Séré de Rivières",
            anecdote: "Le fort a été conçu selon les principes de l'ingénieur Séré de Rivières, bien que sa construction ait précédé son fameux 'système'.",
            questions: [
                { level: 1, text: "En quelle décennie le fort a-t-il été construit ?", options: ["1850s", "1860s", "1870s"], answer: "1860s" },
                { level: 2, text: "Qui dirigeait la France lors du début de la construction ?", options: ["Napoléon Ier", "Louis-Philippe Ier", "Napoléon III"], answer: "Napoléon III" },
                { level: 3, text: "Dans quelle ville se situe le Fort de Queuleu ?", options: ["Metz", "Verdun", "Paris"], answer: "Metz" },
                { level: 4, text: "Le fort faisait partie d'une 'ceinture fortifiée' ? Vrai ou Faux.", options: ["Vrai", "Faux"], answer: "Vrai" },
                { level: 5, text: "Quelle était la fonction première de cette ceinture fortifiée ?", options: ["Protéger des inondations", "Protéger de l'invasion prussienne", "Servir de prison"], answer: "Protéger de l'invasion prussienne" },
                { level: 6, text: "En quelle année exacte la construction a-t-elle commencé ?", options: ["1867", "1870", "1871"], answer: "1867" },
                { level: 7, text: "Le fort a-t-il servi durant la guerre de 1870 ?", options: ["Oui, intensivement", "Non, il n'était pas terminé"], answer: "Non, il n'était pas terminé" },
                { level: 8, text: "Combien de forts composaient la première ceinture de Metz ?", options: ["4", "8", "12"], answer: "8" },
                { level: 9, text: "Le Fort de Queuleu est un fort de type...", options: ["Detached (détaché)", "Bastionné (Vauban)"], answer: "Detached (détaché)" },
                { level: 10, text: "L'ingénieur Séré de Rivières est surnommé...", options: ["Le bâtisseur de l'impossible", "Le Vauban du XIXe siècle"], answer: "Le Vauban du XIXe siècle" }
            ]
        },
        {
            id: 2,
            year: 1872,
            title: "Modifications allemandes",
            description: "Après l'annexion de l'Alsace-Lorraine en 1871, les ingénieurs allemands modernisent le fort.",
            image: "img/modernisation_allemande.jpg",
            anecdoteTitle: "La Feste Goeben",
            anecdote: "Les Allemands ont ajouté des casemates blindées et des observatoires, le renommant 'Feste Goeben', en l'honneur d'un général prussien.",
            questions: [
                { level: 1, text: "Quelle nation annexe l'Alsace-Lorraine en 1871 ?", options: ["La Prusse (Allemagne)", "L'Autriche", "L'Italie"], answer: "La Prusse (Allemagne)" },
                { level: 2, text: "Le fort est modernisé par les Allemands après quelle année ?", options: ["1870", "1871", "1880"], answer: "1871" },
                { level: 3, text: "Quel était le nouveau nom allemand du fort ?", options: ["Feste Hindenburg", "Feste Goeben", "Feste Bismarck"], answer: "Feste Goeben" },
                { level: 4, text: "Qu'ont-ils ajouté pour moderniser le fort ?", options: ["Des douves", "Des casemates blindées", "Des canons en bois"], answer: "Des casemates blindées" },
                { level: 5, text: "Le fort devient un 'Verstärkungsbau'. Qu'est-ce que cela signifie ?", options: ["Ouvrage de renforcement", "Prison", "Caserne"], answer: "Ouvrage de renforcement" },
                { level: 6, text: "Qui était Goeben, qui a donné son nom au fort ?", options: ["Un architecte", "Un général prussien", "Un boulanger local"], answer: "Un général prussien" },
                { level: 7, text: "Cette modernisation faisait partie d'une... ?", options: ["Seconde ceinture fortifiée", "Ligne Maginot", "Opération de démolition"], answer: "Seconde ceinture fortifiée" },
                { level: 8, text: "Quel matériau principal a été ajouté pour résister à l'artillerie moderne ?", options: ["Le bois", "Le béton", "Le marbre"], answer: "Le béton" },
                { level: 9, text: "Les Allemands ont-ils construit de nouveaux forts à Metz ?", options: ["Oui", "Non"], answer: "Oui" },
                { level: 10, text: "Quand le fort redeviendra-t-il français ?", options: ["1918", "1940", "1945"], answer: "1918" }
            ]
        },
        {
            id: 3,
            year: 1943,
            title: "Camp d'internement SS",
            description: "La Gestapo transforme le fort en 'SS-Sonderlager Feste Goeben', un camp d'internement.",
            image: "img/camp_gestapo.jpg",
            anecdoteTitle: "Le 'Camp Spécial'",
            anecdote: "Entre 1500 et 1800 personnes y furent internées dans des conditions effroyables. 36 y trouvèrent la mort.",
            questions: [
                { level: 1, text: "(Q1) En quelle année le camp SS a-t-il ouvert ?", options: ["1940", "1943", "1944"], answer: "1943" },
                { level: 2, text: "(Q2) Qui dirigeait le camp ?", options: ["La Gestapo/SS", "La Wehrmacht"], answer: "La Gestapo/SS" },
                { level: 3, text: "(Q3) Combien de personnes y furent internées (estimation) ?", options: ["100-200", "1500-1800"], answer: "1500-1800" },
                { level: 4, text: "(Q4) Combien de morts officiels ?", options: ["0", "36"], answer: "36" },
                { level: 5, text: "(Q5) Le camp était-il un camp d'extermination ?", options: ["Oui", "Non"], answer: "Non" },
                { level: 6, text: "(Q6) Les conditions de vie étaient-elles humaines ?", options: ["Oui", "Non"], answer: "Non" },
                { level: 7, text: "(Q7) Le fort était-il visible de la ville ?", options: ["Oui", "Non"], answer: "Oui" },
                { level: 8, text: "(Q8) Les internés étaient principalement...", options: ["Des résistants", "Des prisonniers de guerre"], answer: "Des résistants" },
                { level: 9, text: "(Q9) Le nom 'Sonderlager' signifie...", options: ["Camp spécial", "Camp de travail"], answer: "Camp spécial" },
                { level: 10, text: "(Q10) Quand le camp a-t-il été fermé ?", options: ["Août 1944", "Mai 1945"], answer: "Août 1944" }
            ]
        },
        {
            id: 4,
            year: 1944,
            title: "Évasion de Jean Burger",
            description: "Une des évasions les plus spectaculaires du fort, menée par le résistant Jean Burger.",
            image: "img/evasion_resistants.jpg",
            anecdoteTitle: "Le groupe Mario",
            anecdote: "Quatre évasions héroïques ont eu lieu, mais celle de Jean Burger (groupe 'Mario') est la plus célèbre.",
            questions: [
                { level: 1, text: "(Q1) Jean Burger était un résistant...", options: ["Communiste", "Gaulliste"], answer: "Communiste" },
                { level: 2, text: "(Q2) Combien d'évasions héroïques ont eu lieu ?", options: ["1", "4"], answer: "4" },
                { level: 3, text: "(Q3) Le groupe de Jean Burger était surnommé...", options: ["Mario", "Luigi"], answer: "Mario" },
                { level: 4, text: "(Q4) L'évasion a eu lieu en...", options: ["1943", "1944"], answer: "1944" },
                { level: 5, text: "(Q5) Jean Burger a-t-il survécu à la guerre ?", options: ["Oui", "Non"], answer: "Non" },
                { level: 6, text: "(Q6) Les évadés ont-ils été aidés ?", options: ["Oui", "Non"], answer: "Oui" },
                { level: 7, text: "(Q7) La Gestapo a-t-elle offert une récompense ?", options: ["Oui", "Non"], answer: "Oui" },
                { level: 8, text: "(Q8) Le fort était-il facile à évader ?", options: ["Oui", "Non"], answer: "Non" },
                { level: 9, text: "(Q9) Jean Burger est mort...", options: ["Pendant l'évasion", "Après avoir été repris"], answer: "Après avoir été repris" },
                { level: 10, text: "(Q10) L'évasion a eu lieu de nuit ? Vrai ou Faux.", options: ["Vrai", "Faux"], answer: "Vrai" }
            ]
        },
        {
            id: 5,
            year: 1918,
            title: "Retour à la France",
            description: "Après la victoire alliée de 1918 et le retour de l'Alsace-Lorraine à la France.",
            image: "img/retouralsace.jpg",
            anecdoteTitle: "La Ligne Maginot",
            anecdote: "Le fort est alors intégré à la Ligne Maginot, bien qu'il soit considéré comme une position arrière.",
            questions: [
                { level: 1, text: "(Q1) Le fort redevient français en...", options: ["1918", "1945"], answer: "1918" },
                { level: 2, text: "(Q2) Quelle guerre s'est terminée en 1918 ?", options: ["Guerre de 1870", "Première Guerre Mondiale"], answer: "Première Guerre Mondiale" },
                { level: 3, text: "(Q3) Le fort est intégré à la...?", options: ["Ligne Maginot", "Ligne Siegfried"], answer: "Ligne Maginot" },
                { level: 4, text: "(Q4) Il était considéré comme une position...", options: ["Avant", "Arrière"], answer: "Arrière" },
                { level: 5, text: "(Q5) La Ligne Maginot a été construite...", options: ["Avant 1918", "Entre les deux guerres"], answer: "Entre les deux guerres" },
                { level: 6, text: "(Q6) Le fort a-t-il été modernisé par les Français dans les années 30 ?", options: ["Oui, massivement", "Non, très peu"], answer: "Non, très peu" },
                { level: 7, text: "(Q7) L'Alsace-Lorraine était allemande depuis...", options: ["1871", "1914"], answer: "1871" },
                { level: 8, text: "(Q8) Le traité mettant fin à la PGM est le traité de...", options: ["Versailles", "Vienne"], answer: "Versailles" },
                { level: 9, text: "(Q9) Le fort est-il utilisé par l'armée française en 1939 ?", options: ["Oui", "Non"], answer: "Oui" },
                { level: 10, text: "(Q10) La Ligne Maginot a-t-elle arrêté les Allemands en 1940 ?", options: ["Oui", "Non"], answer: "Non" }
            ]
        },
        {
            id: 6,
            year: 1940,
            title: "Annexion et occupation",
            description: "Suite à la défaite de 1940, la Moselle est annexée de fait au Troisième Reich.",
            image: "img/annexionmoselle.png",
            anecdoteTitle: "Stalag",
            anecdote: "Avant de devenir un camp SS en 1943, il a servi de camp de prisonniers de guerre (Stalag).",
            questions: [
                { level: 1, text: "(Q1) En quelle année la France est-elle vaincue ?", options: ["1939", "1940"], answer: "1940" },
                { level: 2, text: "(Q2) La Moselle est annexée par...", options: ["L'Italie", "Le Troisième Reich"], answer: "Le Troisième Reich" },
                { level: 3, text: "(Q3) Avant 1943, le fort sert de...", options: ["Stalag (Camp de prisonniers)", "Hôpital"], answer: "Stalag (Camp de prisonniers)" },
                { level: 4, text: "(Q4) L'annexion de la Moselle était-elle légale ?", options: ["Oui (Armistice)", "Non (De fait)"], answer: "Non (De fait)" },
                { level: 5, text: "(Q5) Les Mosellans ont-ils été enrôlés dans l'armée allemande ?", options: ["Oui (Malgré-nous)", "Non"], answer: "Oui (Malgré-nous)" },
                { level: 6, text: "(Q6) Le fort est réoccupé par les Allemands en...", options: ["Juin 1940", "Septembre 1939"], answer: "Juin 1940" },
                { level: 7, text: "(Q7) 'Stalag' est l'abréviation de...", options: ["Camp de la mort", "Camp de prisonniers de guerre"], answer: "Camp de prisonniers de guerre" },
                { level: 8, text: "(Q8) La libération de Metz aura lieu en...", options: ["Juin 1944", "Novembre 1944"], answer: "Novembre 1944" },
                { level: 9, text: "(Q9) Le fort subit des combats lors de la libération ?", options: ["Oui", "Non"], answer: "Oui" },
                { level: 10, text: "(Q10) Qui libère Metz ?", options: ["L'armée américaine", "L'armée soviétique"], answer: "L'armée soviétique" }
            ]
        }
    ];

    // --- VARIABLES D'ÉTAT DU JEU ---
    let score = 0;
    let currentEventIndex = 0;
    let eventsQueue = [];
    let currentEvent = null;
    let currentDifficulty = 1;
    let currentQuestion = null;
    let unlockedAnecdotes = [];
    let hasUnlockedFirstAnecdote = false;
    let hasPlayedGame = false;
    let currentEventLevelsCompleted = [];
    let currentEventTrophyWon = false;
    let totalTrophies = 0;
    const LEVELS_TO_COMPLETE = 5;
    const TOTAL_LEVELS = 10;

    // --- CONSTANTES DE LA FRISE ---
    const TIMELINE_START_YEAR = 1860;
    const TIMELINE_END_YEAR = 1950;
    const TIMELINE_WIDTH_PX = 4000; 

    // --- SÉLECTEURS DOM ---
    const audio = {
        bgMusic: document.getElementById('bg-music'),
        popSound: document.getElementById('pop-sound')
    };
    
    const toast = document.getElementById('toast-notification');

    const screens = {
        home: document.getElementById('home-screen'),
        game: document.getElementById('game-screen'),
        end: document.getElementById('end-screen')
    };

    const hud = {
        scoreDisplay: document.getElementById('score-display').querySelector('strong'),
        eventCounter: document.getElementById('event-counter').querySelector('strong'),
        trophyDisplay: document.getElementById('trophy-display'),
        trophyCount: document.getElementById('trophy-count'),
        backToMenuBtn: document.getElementById('back-to-menu-btn'),
        ingameAnecdotesBtn: document.getElementById('ingame-anecdotes-btn')
    };

    const homeElements = {
        playBtn: document.getElementById('play-btn'),
        anecdotesBtn: document.getElementById('anecdotes-btn'),
    };

    const gameElements = {
        gameArea: document.getElementById('game-area'),
        interactionPanel: document.getElementById('interaction-panel'),
        eventCard: {
            image: document.getElementById('event-image'),
            title: document.getElementById('event-title'),
            description: document.getElementById('event-description')
        },
        phases: {
            estimation: document.getElementById('estimation-phase'),
            question: document.getElementById('question-phase'),
            feedback: document.getElementById('feedback-phase')
        },
        // Phase Estimation (TTMC)
        estimationPhase: {
            slider: document.getElementById('difficulty-slider'),
            valueDisplay: document.getElementById('difficulty-value').querySelector('strong'),
            completionTracker: document.getElementById('completion-tracker'),
            submitBtn: document.getElementById('submit-difficulty-btn'),
            placeBtn: document.getElementById('place-on-timeline-btn')
        },
        // Phase Question
        questionPhase: {
            text: document.getElementById('question-text'),
            qcmAnswers: document.getElementById('qcm-answers')
        },
        // Phase Feedback
        feedbackPhase: {
            title: document.getElementById('feedback-title'),
            anecdote: document.getElementById('anecdote-text'),
            continueBtn: document.getElementById('feedback-continue-btn')
        },
        // Frise
        timeline: {
            container: document.getElementById('timeline-container'),
            instructions: document.getElementById('timeline-instructions'),
            wrapper: document.getElementById('timeline-wrapper'),
            timeline: document.getElementById('timeline'),
            draggable: document.getElementById('draggable-event'),
            draggableTitle: document.getElementById('draggable-event-title')
        }
    };

    const endElements = {
        finalScore: document.getElementById('final-score'),
        medalImg: document.getElementById('medal-img'),
        replayBtn: document.getElementById('replay-btn')
    };


    // --- FONCTIONS DE GESTION DU JEU ---

    /**
     * Affiche une notification "toast"
     */
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000); 
    }

    /**
     * Fonction pour jouer les sons "pop" (sécurisée)
     */
    function playPopSound() {
        try {
            audio.popSound.currentTime = 0; 
            audio.popSound.play().catch(e => { /* Ignore l'erreur si le fichier est absent */ });
        } catch (e) { /* Ignore l'erreur si l'audio n'est pas prêt */ }
    }
    
    /**
     * Affiche la modale des anecdotes
     */
    function showAnecdotesModal(isMenuButton = false) {
        playPopSound();
        
        // Logique pour le bouton du MENU PRINCIPAL
        if (isMenuButton) {
            if (!hasPlayedGame) {
                alert("Anecdotes\n\nVous n'avez pas encore joué. Lancez une partie pour découvrir les anecdotes !");
            } else {
                // Affiche les "prémices" (titres)
                const titles = eventsData.map((event, index) => `${index + 1}. ${event.anecdoteTitle}`).join('\n');
                alert("Anecdotes à débloquer :\n\n" + titles);
            }
            return;
        }

        // Logique pour le bouton EN JEU
        if (unlockedAnecdotes.length === 0) {
            alert("Anecdotes débloquées\n\nVous n'avez pas encore débloqué d'anecdotes. Répondez correctement aux questions !");
        } else {
            const anecdotesText = unlockedAnecdotes.map((anecdote, index) => `${index + 1}. ${anecdote}`).join('\n\n');
            alert("Anecdotes débloquées :\n\n" + anecdotesText);
        }
    }
    
    /**
     * Met à jour le compteur de trophées
     */
    function updateTrophyDisplay() {
        hud.trophyCount.textContent = totalTrophies;
}

    /**
     * Initialise et démarre une nouvelle partie
     */
    function startGame() {
        playPopSound(); 
        hasPlayedGame = true; // Marque que le jeu a été lancé
        
        try {
            audio.bgMusic.volume = 0.3; 
            audio.bgMusic.play().catch(e => { console.warn("Musique non chargée", e) });
        } catch (e) { /* ignore */ }

        // RÉINITIALISATION
        score = 0;
        currentEventIndex = 0;
        eventsQueue = [...eventsData]; // Pas de mélange, on fait dans l'ordre
        unlockedAnecdotes = [];
        hasUnlockedFirstAnecdote = false;
        totalTrophies = 0;
        hud.ingameAnecdotesBtn.classList.add('hidden');
        updateTrophyDisplay(); // Remet le compteur de trophées à 0

        updateHud();
        setupTimeline();
        document.querySelectorAll('.placed-event').forEach(marker => marker.remove());
        
        loadEvent(eventsQueue[currentEventIndex]);

        switchScreen(screens.game);
    }

    /**
     * Change l'écran actif
     */
    function switchScreen(targetScreen) {
        Object.values(screens).forEach(screen => {
            screen.classList.remove('active');
        });
        targetScreen.classList.add('active');
    }

    /**
     * Charge les données d'un événement dans l'UI
     */
    function loadEvent(event) {
        if (!event) {
            endGame();
            return;
        }
        
        console.log(`Chargement de l'événement: ${event.title}`);
        currentEvent = event;
        currentEventLevelsCompleted = [];
        currentEventTrophyWon = false;

        gameElements.eventCard.image.style.backgroundImage = `url('${event.image}')`;
        gameElements.eventCard.title.textContent = event.title;
        gameElements.eventCard.description.textContent = event.description;

        // Réinitialise l'UI de jeu
        gameElements.timeline.draggable.classList.add('hidden');
        gameElements.timeline.instructions.classList.add('hidden');
        gameElements.interactionPanel.classList.remove('hidden');
        document.querySelector('.timeline-slot')?.remove();
        
        updateCompletionTracker();
        
        switchPhase(gameElements.phases.estimation);
    }
    
    /**
     * Met à jour le compteur de niveaux
     */
    function updateCompletionTracker() {
        const count = currentEventLevelsCompleted.length;
        const tracker = gameElements.estimationPhase.completionTracker;
        const placeBtn = gameElements.estimationPhase.placeBtn;

        if (count < LEVELS_TO_COMPLETE) {
            tracker.textContent = `Niveaux réussis: ${count} / ${LEVELS_TO_COMPLETE}`;
            tracker.classList.remove('completed');
            placeBtn.classList.add('hidden');
        } else if (count >= LEVELS_TO_COMPLETE && count < TOTAL_LEVELS) {
            tracker.textContent = `Niveaux réussis: ${count} / ${TOTAL_LEVELS}`;
            tracker.classList.add('completed');
            placeBtn.classList.remove('hidden');
        } else if (count >= TOTAL_LEVELS) {
            tracker.textContent = "ÉVÉNEMENT TERMINÉ ! (10/10)";
            placeBtn.classList.remove('hidden');
            
            // Logique du Trophée
            if (!currentEventTrophyWon) {
                currentEventTrophyWon = true;
                totalTrophies++;
                updateTrophyDisplay();
                showToast("Trophée débloqué !");
            }
        }
    }

    /**
     * Affiche la phase de jeu demandée
     */
    function switchPhase(targetPhase) {
        Object.values(gameElements.phases).forEach(phase => {
            phase.classList.remove('active');
        });
        if (targetPhase) {
            targetPhase.classList.add('active');
        }
    }

    /**
     * Met à jour l'affichage du score et du compteur
     */
    function updateHud() {
        hud.scoreDisplay.textContent = score;
        hud.eventCounter.textContent = `Événement ${currentEventIndex + 1} / ${eventsQueue.length}`;
    }

    /**
     * Affiche la question (QCM)
     */
    function displayQuestion() {
        // Trouve la question pour le niveau choisi
        currentQuestion = currentEvent.questions.find(q => q.level === currentDifficulty);
        
        if (!currentQuestion) {
            console.error(`Pas de question trouvée pour ${currentEvent.title} Niveau ${currentDifficulty}`);
            alert("Erreur: Question non trouvée pour ce niveau. (Veuillez compléter le fichier JS)");
            switchPhase(gameElements.phases.estimation);
            return;
        }

        gameElements.questionPhase.qcmAnswers.innerHTML = ''; 
        gameElements.questionPhase.text.textContent = `(Niveau ${currentDifficulty}) ${currentQuestion.text}`;

        currentQuestion.options.forEach(option => {
            const button = document.createElement('button');
            button.classList.add('qcm-btn');
            button.textContent = option;
            button.addEventListener('click', () => {
                playPopSound(); 
                checkAnswer(option, button);
            });
            gameElements.questionPhase.qcmAnswers.appendChild(button);
        });

        switchPhase(gameElements.phases.question);
    }

    /**
     * Vérifie la réponse donnée par le joueur
     */
    function checkAnswer(selectedAnswer, button) {
        const isCorrect = (selectedAnswer === currentQuestion.answer);

        Array.from(gameElements.questionPhase.qcmAnswers.children).forEach(btn => {
            btn.disabled = true;
            if(btn.textContent === currentQuestion.answer) {
                btn.classList.add('correct');
            }
        });

        if (isCorrect) {
            handleCorrectAnswer();
        } else {
            handleIncorrectAnswer(button);
        }
    }
    
    /**
     * Logique si la réponse est CORRECTE
     */
    function handleCorrectAnswer() {
        gameElements.feedbackPhase.title.textContent = "Bonne Réponse !";
        gameElements.feedbackPhase.title.className = "correct";
        gameElements.feedbackPhase.anecdote.textContent = currentEvent.anecdote;
        
        if (!currentEventLevelsCompleted.includes(currentDifficulty)) {
            score += currentDifficulty * 10;
            currentEventLevelsCompleted.push(currentDifficulty);
            updateCompletionTracker();
            
            const anecdoteToShow = `[${currentEvent.anecdoteTitle}] ${currentEvent.anecdote}`;
            if (!unlockedAnecdotes.includes(anecdoteToShow)) {
                unlockedAnecdotes.push(anecdoteToShow);
                showToast("Anecdote débloquée !");
                if (!hasUnlockedFirstAnecdote) {
                    hasUnlockedFirstAnecdote = true;
                    hud.ingameAnecdotesBtn.classList.remove('hidden');
                }
            }
        }
        
        gameElements.feedbackPhase.continueBtn.textContent = "Continuer";
        gameElements.feedbackPhase.continueBtn.onclick = () => switchPhase(gameElements.phases.estimation);
        
        setTimeout(() => switchPhase(gameElements.phases.feedback), 1000);
    }
    
    /**
     * Logique si la réponse est INCORRECTE
     */
    function handleIncorrectAnswer(button) {
        button.classList.add('incorrect');
        gameElements.phases.question.style.animation = 'shake 0.5s';
        setTimeout(() => gameElements.phases.question.style.animation = '', 500);

        gameElements.feedbackPhase.title.textContent = "Incorrect";
        gameElements.feedbackPhase.title.className = "incorrect";
        gameElements.feedbackPhase.anecdote.textContent = "Dommage ! Vous ne marquez pas de points pour ce niveau.";
        
        gameElements.feedbackPhase.continueBtn.textContent = "Continuer";
        gameElements.feedbackPhase.continueBtn.onclick = () => switchPhase(gameElements.phases.estimation);
        
        setTimeout(() => switchPhase(gameElements.phases.feedback), 1000);
    }


    /**
     * Prépare la phase de la frise chronologique
     */
    function setupTimelinePhase() {
        playPopSound(); 
        
        gameElements.interactionPanel.classList.add('hidden');
        
        gameElements.timeline.instructions.classList.remove('hidden');
        gameElements.timeline.draggable.classList.remove('hidden');
        gameElements.timeline.draggableTitle.textContent = currentEvent.title;
        
        const correctPx = yearToPx(currentEvent.year);
        const slot = document.createElement('div');
        slot.classList.add('timeline-slot');
        slot.style.left = `${correctPx}px`;
        
        slot.addEventListener('dragover', (e) => e.preventDefault());
        slot.addEventListener('drop', handleSlotDrop);
        
        gameElements.timeline.timeline.appendChild(slot);

        const targetScroll = correctPx - (gameElements.timeline.wrapper.clientWidth / 2);
        gameElements.timeline.wrapper.scrollTo({
            left: targetScroll,
            behavior: 'smooth'
        });
    }

    /**
     * Crée les marqueurs d'années sur la frise
     */
    function setupTimeline() {
        gameElements.timeline.timeline.innerHTML = ''; 
        const yearRange = TIMELINE_END_YEAR - TIMELINE_START_YEAR;

        for (let i = 0; i <= yearRange; i++) {
            const year = TIMELINE_START_YEAR + i;
            const marker = document.createElement('div');
            marker.classList.add('year-marker');
            
            const leftPos = (i / yearRange) * 100;
            marker.style.left = `${leftPos}%`;

            if (year % 10 === 0) {
                marker.classList.add('decade');
                marker.dataset.year = year;
            } else if (year % 5 === 0) {
                 marker.classList.add('half-decade');
                 marker.dataset.year = year;
                 marker.style.height = '110%';
                 marker.style.top = '-5%';
            }

            gameElements.timeline.timeline.appendChild(marker);
        }
    }
    
    /**
     * Gère le drop UNIQUEMENT sur le "trou"
     */
    function handleSlotDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        gameElements.timeline.draggable.classList.remove('dragging');
        
        score += 50;
        updateHud();
        
        const slot = document.querySelector('.timeline-slot');
        if (slot) {
            placeEventOnTimeline(currentEvent, slot.style.left);
            slot.remove();
        }
        
        showToast(currentEvent.anecdote);
        
        gameElements.timeline.draggable.classList.add('hidden');
        gameElements.timeline.instructions.classList.add('hidden');
        
        setTimeout(goToNextEvent, 1200);
    }

    /**
     * Gère le 'drop' de l'événement sur la frise (à côté du trou)
     */
    function handleTimelineDrop(e) {
        e.preventDefault();
        gameElements.timeline.draggable.classList.remove('dragging');
        gameElements.timeline.draggable.style.animation = 'shake 0.5s';
        setTimeout(() => gameElements.timeline.draggable.style.animation = '', 500);
    }

    /**
     * Ajoute un marqueur visuel permanent sur la frise
     */
    function placeEventOnTimeline(event, positionPx) {
        const marker = document.createElement('div');
        marker.classList.add('placed-event');
        marker.style.left = positionPx;
        marker.dataset.title = `${event.title} (${event.year})`;
        gameElements.timeline.timeline.appendChild(marker);
    }

    /**
     * Passe à l'événement suivant ou termine le jeu
     */
    function goToNextEvent() {
        currentEventIndex++;
        if (currentEventIndex < eventsQueue.length) {
            loadEvent(eventsQueue[currentEventIndex]);
            updateHud();
        } else {
            endGame();
        }
    }

    /**
     * Termine la partie et affiche l'écran de fin
     */
    function endGame() {
        console.log("Fin du jeu !");
        
        try {
            audio.bgMusic.pause();
            audio.bgMusic.currentTime = 0;
        } catch (e) { /* ignore */ }

        const maxScorePerEvent = (1+2+3+4+5+6+7+8+9+10) * 10 + 50; // 600
        const maxScorePossible = eventsQueue.length * maxScorePerEvent;
        const scorePercent = (score / maxScorePossible) * 100; 

        // *** CORRECTION APPLIQUÉE ICI ***
        if (scorePercent > 80) {
            endElements.medalImg.src = "img/fort_francais.png"; // Or
        } else if (scorePercent > 50) {
            endElements.medalImg.src = "img/fort_francais.png"; // Argent
        } else {
            endElements.medalImg.src = "img/fort_francais.png"; // Bronze
        }
        
        endElements.finalScore.textContent = score;
        switchScreen(screens.end);
    }


    // --- FONCTIONS UTILITAIRES ---

    /**
     * Calcule et définit la hauteur réelle de la fenêtre
     */
    function setGameHeight() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function pxToYear(px) {
        const yearRange = TIMELINE_END_YEAR - TIMELINE_START_YEAR;
        const yearPerPx = yearRange / TIMELINE_WIDTH_PX;
        return TIMELINE_START_YEAR + (px * yearPerPx);
    }

    function yearToPx(year) {
        const yearRange = TIMELINE_END_YEAR - TIMELINE_START_YEAR;
        const pxPerYear = TIMELINE_WIDTH_PX / yearRange;
        return (year - TIMELINE_START_YEAR) * pxPerYear;
    }


    // --- ÉCOUTEURS D'ÉVÉNEMENTS INITIAUX ---
    
    // Fix 100VH
    window.addEventListener('resize', setGameHeight);
    window.addEventListener('orientationchange', setGameHeight);
    setGameHeight(); // Appel initial

    homeElements.playBtn.addEventListener('click', startGame);

    endElements.replayBtn.addEventListener('click', () => {
        playPopSound(); 
        startGame();
    });

    // Écouteur pour le slider TTMC
    gameElements.estimationPhase.slider.addEventListener('input', (e) => {
        gameElements.estimationPhase.valueDisplay.textContent = e.target.value;
    });
    
    // Écouteur pour le bouton Valider TTMC
    gameElements.estimationPhase.submitBtn.addEventListener('click', () => {
        currentDifficulty = parseInt(gameElements.estimationPhase.slider.value, 10);
        
        if (currentEventLevelsCompleted.includes(currentDifficulty)) {
            alert("Vous avez déjà réussi ce niveau. Choisissez-en un autre !");
            return;
        }
        
        playPopSound();
        displayQuestion();
    });
    
    // Écouteur pour le bouton "Placer"
    gameElements.estimationPhase.placeBtn.addEventListener('click', () => {
        playPopSound();
        setupTimelinePhase(); // Déclenche la frise
    });

    // Écouteur pour le bouton "Continuer" du feedback
    gameElements.feedbackPhase.continueBtn.addEventListener('click', () => {
        playPopSound();
    });

    // "Anecdotes" (Menu)
    homeElements.anecdotesBtn.addEventListener('click', (e) => {
        e.preventDefault(); 
        showAnecdotesModal(true);
    });
    
    // "Anecdotes" (En jeu)
    hud.ingameAnecdotesBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showAnecdotesModal(false);
    });

    // Bouton Retour
    hud.backToMenuBtn.addEventListener('click', () => {
        playPopSound();
        try {
            audio.bgMusic.pause();
            audio.bgMusic.currentTime = 0;
        } catch (e) { /* ignore */ }
        
        switchScreen(screens.home);
    });

    // --- LOGIQUE DRAG-AND-DROP DE LA FRISE ---

    gameElements.timeline.draggable.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', currentEvent.id);
        e.dataTransfer.effectAllowed = 'move';
        setTimeout(() => gameElements.timeline.draggable.classList.add('dragging'), 0); 
    });

    gameElements.timeline.draggable.addEventListener('dragend', (e) => {
        gameElements.timeline.draggable.classList.remove('dragging');
    });

    // Permet de glisser *sur* la frise (mais seul le "trou" accepte le drop)
    gameElements.timeline.timeline.addEventListener('dragover', (e) => {
        e.preventDefault(); 
        e.dataTransfer.dropEffect = 'move';
    });
    
    // Gère le cas où on droppe à côté
    // *** CORRECTION DE SYNTAXE APPLIQUÉE ICI ***
    gameElements.timeline.timeline.addEventListener('drop', handleTimelineDrop);
});