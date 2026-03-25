document.addEventListener('DOMContentLoaded', function() {
    if (window.dailyLimitReached) return;

    // ==================== 100 QUESTIONS ====================
const questionPool = [
    {
        question: "Which bin should a plastic bottle go into?",
        options: ["Plastic bin", "Paper bin", "Organic bin", "Glass bin"],
        correct: 0,
        explanation: "Plastic bottles are recycled in the plastic bin."
    },
    {
        question: "What can you do with a banana peel?",
        options: ["Compost it", "Put it in plastic bin", "Burn it", "Throw in water"],
        correct: 0,
        explanation: "Banana peels are organic and can be composted."
    },
    {
        question: "Which of these can be recycled?",
        options: ["Dirty diaper", "Glass jar", "Broken toy", "Plastic bag"],
        correct: 1,
        explanation: "Glass jars can be melted and made into new glass."
    },
    {
        question: "What does 'reduce' mean?",
        options: ["Use more", "Throw away", "Use less", "Buy more"],
        correct: 2,
        explanation: "Reducing means using fewer things so we make less waste."
    },
    {
        question: "Where should you put a newspaper when you are done reading?",
        options: ["Trash", "Paper bin", "Organic bin", "Plastic bin"],
        correct: 1,
        explanation: "Newspapers are made of paper and go in the paper bin."
    },
    {
        question: "What is composting?",
        options: ["Burning trash", "Turning food scraps into soil", "Recycling plastic", "Throwing away"],
        correct: 1,
        explanation: "Composting turns food and plant waste into rich soil for gardens."
    },
    {
        question: "Which item belongs in the organic bin?",
        options: ["Plastic cup", "Glass bottle", "Aluminum can", "Apple core"],
        correct: 3,
        explanation: "Apple cores are food waste and can be composted."
    },
    {
        question: "What should you do with a used battery?",
        options: ["Throw in trash", "Take to a special recycling place", "Put in water", "Bury it"],
        correct: 1,
        explanation: "Batteries have chemicals that can hurt the environment, so they need special recycling."
    },
    {
        question: "Which of these can be recycled in the paper bin?",
        options: ["Plastic bottle", "Glass jar", "Cardboard box", "Metal can"],
        correct: 2,
        explanation: "Cardboard is made from paper fibers and can be recycled."
    },
    {
        question: "How can you help the Earth at home?",
        options: ["Leave lights on", "Use many plastic bags", "Turn off lights when not in use", "Throw trash on ground"],
        correct: 2,
        explanation: "Saving energy helps protect our planet."
    },
    {
        question: "What is a reusable bag?",
        options: ["A plastic bag", "A paper bag", "A trash bag", "A bag you use many times"],
        correct: 3,
        explanation: "Reusable bags can be used again and again, reducing waste."
    },
    {
        question: "Which bin does a glass bottle go in?",
        options: ["Plastic bin", "Glass bin", "Paper bin", "Organic bin"],
        correct: 1,
        explanation: "Glass bottles are recycled in the glass bin."
    },
    {
        question: "What should you do with a plastic bag?",
        options: ["Throw it in the ocean", "Reuse it or take it to a store that recycles bags", "Burn it", "Put it in the compost"],
        correct: 1,
        explanation: "Plastic bags can be reused or recycled at special places – never put them in the regular recycling bin."
    },
    {
        question: "Which of these is a way to reuse?",
        options: ["Throw it away", "Buy a new one", "Use a water bottle again", "Recycle it"],
        correct: 2,
        explanation: "Reusing means using something again instead of throwing it away."
    },
    {
        question: "What happens to paper when it is recycled?",
        options: ["It becomes plastic", "It disappears", "It becomes food", "It gets made into new paper"],
        correct: 3,
        explanation: "Recycled paper is mashed up and made into new paper products."
    },
    {
        question: "Which of these is NOT good for the Earth?",
        options: ["Recycling", "Littering", "Composting", "Planting trees"],
        correct: 1,
        explanation: "Littering makes the environment dirty and harms animals."
    },
    {
        question: "What can you put in a compost bin?",
        options: ["Plastic toys", "Vegetable scraps", "Glass bottles", "Metal cans"],
        correct: 1,
        explanation: "Only natural things like fruit and vegetable scraps can be composted."
    },
    {
        question: "Why should we recycle?",
        options: ["To make more trash", "To throw away more", "To save resources and energy", "To fill landfills"],
        correct: 2,
        explanation: "Recycling saves materials and energy, and helps keep the planet clean."
    },
    {
        question: "Which bin does a soda can go into?",
        options: ["Plastic bin", "Paper bin", "Organic bin", "Metal bin"],
        correct: 3,
        explanation: "Soda cans are made of aluminum and go in the metal bin."
    },
    {
        question: "What is litter?",
        options: ["Recycled paper", "A compost pile", "Trash on the ground", "A clean park"],
        correct: 2,
        explanation: "Litter is trash that is not put in a bin – it harms animals and nature."
    },
    {
        question: "Which of these is a renewable resource?",
        options: ["Oil", "Coal", "Plastic", "Trees"],
        correct: 3,
        explanation: "Trees can be replanted and grow again, so they are renewable."
    },
    {
        question: "How can you save water?",
        options: ["Let it run", "Take long showers", "Turn off the tap while brushing teeth", "Fill the bathtub every day"],
        correct: 2,
        explanation: "Turning off the tap saves clean water."
    },
    {
        question: "What does 'recycle' mean?",
        options: ["Throw away", "Use less", "Burn", "Make old things into new things"],
        correct: 3,
        explanation: "Recycling means processing used materials to make new products."
    },
    {
        question: "Which bin does a yogurt container go into?",
        options: ["Paper bin", "Glass bin", "Organic bin", "Plastic bin"],
        correct: 3,
        explanation: "Most yogurt containers are plastic and can be recycled."
    },
    {
        question: "What should you do with old clothes you don't wear?",
        options: ["Throw in trash", "Burn them", "Bury them", "Donate or give to someone"],
        correct: 3,
        explanation: "Donating clothes helps others and keeps them out of landfills."
    },
    {
        question: "Which of these can be composted?",
        options: ["Plastic straw", "Glass bottle", "Aluminum foil", "Eggshells"],
        correct: 3,
        explanation: "Eggshells are from food and can break down in compost."
    },
    {
        question: "What is a landfill?",
        options: ["A recycling center", "A compost pile", "A place where trash is buried", "A park"],
        correct: 2,
        explanation: "Landfills are where our trash goes when it's not recycled."
    },
    {
        question: "How can you help reduce waste at lunch?",
        options: ["Use paper bags every day", "Throw leftovers away", "Buy packaged snacks", "Use a reusable lunch box"],
        correct: 3,
        explanation: "Reusable lunch boxes create less trash than paper bags."
    },
    {
        question: "Which bin does a glass jar go into?",
        options: ["Plastic bin", "Paper bin", "Metal bin", "Glass bin"],
        correct: 3,
        explanation: "Glass jars are recycled in the glass bin."
    },
    {
        question: "What should you do with a broken toy?",
        options: ["Throw in trash", "Burn it", "Bury it", "Try to fix it or recycle parts"],
        correct: 3,
        explanation: "Fixing toys or recycling them is better than throwing away."
    },
    {
        question: "Which of these is a way to reuse a plastic bottle?",
        options: ["Throw it away", "Recycle it", "Burn it", "Fill it with water again"],
        correct: 3,
        explanation: "Refilling a plastic bottle is reusing it."
    },
    {
        question: "What is the 3 R's?",
        options: ["Run, Rest, Recycle", "Read, Write, Recycle", "Rake, Reuse, Reduce", "Reduce, Reuse, Recycle"],
        correct: 3,
        explanation: "The three R's help us remember to reduce, reuse, and recycle."
    },
    {
        question: "Which bin does a newspaper go into?",
        options: ["Plastic bin", "Glass bin", "Organic bin", "Paper bin"],
        correct: 3,
        explanation: "Newspapers are paper and go in the paper bin."
    },
    {
        question: "Why shouldn't we put plastic bags in the recycling bin?",
        options: ["They are too small", "They are not recyclable", "They are dirty", "They get stuck in machines"],
        correct: 3,
        explanation: "Plastic bags can tangle recycling machines, so they need special handling."
    },
    {
        question: "What can you do with food scraps instead of throwing them away?",
        options: ["Burn them", "Bury them", "Flush them", "Compost them"],
        correct: 3,
        explanation: "Composting turns food scraps into healthy soil."
    },
    {
        question: "Which of these is a renewable energy source?",
        options: ["Coal", "Oil", "Gas", "Sun"],
        correct: 3,
        explanation: "The sun gives us solar energy, which never runs out."
    },
    {
        question: "How can you save electricity at home?",
        options: ["Leave TV on all day", "Keep fridge open", "Use many lamps", "Turn off lights when you leave a room"],
        correct: 3,
        explanation: "Turning off lights saves energy and money."
    },
    {
        question: "What should you do with an empty milk carton?",
        options: ["Throw in trash", "Burn it", "Bury it", "Recycle it in the paper bin"],
        correct: 3,
        explanation: "Milk cartons are often made of paper and can be recycled."
    },
    {
        question: "Which of these belongs in the organic bin?",
        options: ["Plastic fork", "Glass cup", "Metal lid", "Carrot peel"],
        correct: 3,
        explanation: "Carrot peels are food waste and can be composted."
    },
    {
        question: "What is pollution?",
        options: ["Clean water", "Fresh air", "Recycling", "Dirty stuff that harms nature"],
        correct: 3,
        explanation: "Pollution is anything that makes the environment dirty and unsafe."
    },
    {
        question: "Which bin does a cereal box go into?",
        options: ["Plastic bin", "Glass bin", "Metal bin", "Paper bin"],
        correct: 3,
        explanation: "Cereal boxes are cardboard and go in the paper bin."
    },
    {
        question: "How can you reuse a glass jar?",
        options: ["Throw it away", "Recycle it", "Break it", "Store food in it"],
        correct: 3,
        explanation: "Glass jars can be washed and used again for storage."
    },
    {
        question: "Which of these takes the longest to break down?",
        options: ["Banana peel", "Paper", "Cotton shirt", "Plastic bottle"],
        correct: 3,
        explanation: "Plastic takes hundreds of years to decompose."
    },
    {
        question: "What should you do with a crayon stub?",
        options: ["Throw in trash", "Bury it", "Burn it", "Melt it to make a new crayon"],
        correct: 3,
        explanation: "Old crayons can be melted into new ones instead of throwing away."
    },
    {
        question: "Which bin does a tin can go into?",
        options: ["Plastic bin", "Paper bin", "Glass bin", "Metal bin"],
        correct: 3,
        explanation: "Tin cans are metal and can be recycled."
    },
    {
        question: "Why is it bad to throw trash in the ocean?",
        options: ["It makes the water salty", "It helps plants grow", "It's okay", "It hurts fish and other animals"],
        correct: 3,
        explanation: "Ocean animals can eat or get tangled in trash."
    },
    {
        question: "What is a good way to carry groceries?",
        options: ["Plastic bag", "Paper bag", "No bag", "Reusable bag"],
        correct: 3,
        explanation: "Reusable bags are better for the environment."
    },
    {
        question: "Which of these can be recycled in the metal bin?",
        options: ["Plastic cup", "Glass jar", "Paper bag", "Aluminum foil"],
        correct: 3,
        explanation: "Clean aluminum foil can be recycled with metals."
    },
    {
        question: "What should you do with leftover paint?",
        options: ["Pour down sink", "Throw in trash", "Bury it", "Take to a hazardous waste center"],
        correct: 3,
        explanation: "Paint is toxic and needs special disposal."
    },
    {
        question: "Which bin does a shampoo bottle go into?",
        options: ["Paper bin", "Glass bin", "Organic bin", "Plastic bin"],
        correct: 3,
        explanation: "Shampoo bottles are usually plastic and recyclable."
    },
    {
        question: "How can you help keep the air clean?",
        options: ["Burn trash", "Use many cars", "Leave engines running", "Walk or bike instead of driving"],
        correct: 3,
        explanation: "Walking or biking creates no pollution."
    },
    {
        question: "What is a habitat?",
        options: ["A type of trash", "A recycling bin", "A park", "A place where animals live"],
        correct: 3,
        explanation: "Habitats are homes for animals – we must keep them clean."
    },
    {
        question: "Which of these is a way to reduce waste?",
        options: ["Buy many toys", "Use plastic bags", "Throw away food", "Buy things with less packaging"],
        correct: 3,
        explanation: "Choosing products with less packaging creates less trash."
    },
    {
        question: "What should you do with a broken electronic toy?",
        options: ["Throw in trash", "Bury it", "Burn it", "Take it to an e-waste recycler"],
        correct: 3,
        explanation: "Electronics contain materials that can be recycled safely."
    },
    {
        question: "Which bin does a glass bottle cap go into?",
        options: ["Glass bin", "Plastic bin", "Paper bin", "Metal bin"],
        correct: 3,
        explanation: "Bottle caps are often metal and go in the metal bin."
    },
    {
        question: "Why should we plant trees?",
        options: ["They make more trash", "They take up space", "They are not useful", "They give us oxygen and clean the air"],
        correct: 3,
        explanation: "Trees help clean the air and provide homes for animals."
    },
    {
        question: "Which of these is a single-use plastic?",
        options: ["Reusable water bottle", "Plastic toy", "Plastic chair", "Plastic straw"],
        correct: 3,
        explanation: "Plastic straws are used once and thrown away."
    },
    {
        question: "What can you do with old newspapers?",
        options: ["Throw in water", "Burn them", "Bury them", "Recycle them"],
        correct: 3,
        explanation: "Newspapers can be recycled into new paper."
    },
    {
        question: "Which bin does a yogurt cup go into?",
        options: ["Paper bin", "Glass bin", "Organic bin", "Plastic bin"],
        correct: 3,
        explanation: "Yogurt cups are plastic and can be recycled."
    },
    {
        question: "What is 'compost'?",
        options: ["A type of trash", "A recycling bin", "Plastic", "Rich soil made from food scraps"],
        correct: 3,
        explanation: "Compost is nutrient-rich soil we get from decomposed organic matter."
    },
    {
        question: "How can you save paper?",
        options: ["Use new paper each time", "Throw away scraps", "Print everything", "Write on both sides"],
        correct: 3,
        explanation: "Using both sides of paper saves trees and reduces waste."
    },
    {
        question: "Which of these belongs in the paper bin?",
        options: ["Plastic bottle", "Glass jar", "Metal can", "Cardboard"],
        correct: 3,
        explanation: "Cardboard is made of paper and can be recycled."
    },
    {
        question: "What should you do with a plastic spoon after lunch?",
        options: ["Throw on ground", "Burn it", "Put in water", "Wash and reuse it if possible"],
        correct: 3,
        explanation: "Reusing plastic utensils reduces waste."
    },
    {
        question: "Why is it important to recycle?",
        options: ["It makes more trash", "It costs money", "It's fun", "It saves resources and energy"],
        correct: 3,
        explanation: "Recycling uses less energy than making new things from scratch."
    },
    {
        question: "Which bin does a milk jug go into?",
        options: ["Paper bin", "Glass bin", "Organic bin", "Plastic bin"],
        correct: 3,
        explanation: "Milk jugs are usually plastic and recyclable."
    },
    {
        question: "What can you do with an old t-shirt?",
        options: ["Throw it away", "Burn it", "Bury it", "Turn it into a cleaning rag"],
        correct: 3,
        explanation: "Old clothes can be reused as rags or donated."
    },
    {
        question: "Which of these is a greenhouse gas?",
        options: ["Oxygen", "Nitrogen", "Hydrogen", "Carbon dioxide"],
        correct: 3,
        explanation: "Too much carbon dioxide traps heat and warms the planet."
    },
    {
        question: "How can you help animals in your neighborhood?",
        options: ["Feed them plastic", "Leave trash around", "Scare them", "Keep trash in bins so they don't eat it"],
        correct: 3,
        explanation: "Litter can hurt animals if they eat it or get tangled."
    },
    {
        question: "Which bin does a glass bottle with a metal lid go into?",
        options: ["All in one bin", "Trash", "Compost", "Glass bin for bottle, metal bin for lid"],
        correct: 3,
        explanation: "Separate the lid and put each in the correct bin."
    },
    {
        question: "What is 'littering'?",
        options: ["Recycling", "Composting", "Planting", "Dropping trash on the ground"],
        correct: 3,
        explanation: "Littering is when people leave trash where it doesn't belong."
    },
    {
        question: "Which of these is a renewable resource?",
        options: ["Oil", "Coal", "Plastic", "Wind"],
        correct: 3,
        explanation: "Wind energy is clean and never runs out."
    },
    {
        question: "How can you reduce water waste?",
        options: ["Let water run", "Take long showers", "Fill pool every day", "Fix dripping faucets"],
        correct: 3,
        explanation: "Fixing leaks saves a lot of water."
    },
    {
        question: "What should you do with a broken glass?",
        options: ["Put in glass bin", "Throw in compost", "Bury it", "Wrap carefully and put in trash (not recycling)"],
        correct: 3,
        explanation: "Broken glass can hurt workers, so it's safer in the trash."
    },
    {
        question: "Which of these is biodegradable?",
        options: ["Plastic", "Glass", "Metal", "Paper"],
        correct: 3,
        explanation: "Paper breaks down naturally over time."
    },
    {
        question: "What can you do with leftover fruits and vegetables?",
        options: ["Throw in plastic bin", "Burn them", "Put in water", "Compost them"],
        correct: 3,
        explanation: "Composting turns food scraps into soil."
    },
    {
        question: "Which bin does a juice box go into?",
        options: ["Plastic bin", "Glass bin", "Organic bin", "Check local rules – often paper bin"],
        correct: 3,
        explanation: "Many juice boxes have paper and plastic layers – check with your town."
    },
    {
        question: "Why should we use both sides of paper?",
        options: ["To use more paper", "To make notebooks", "To draw more", "To save trees"],
        correct: 3,
        explanation: "Using less paper means fewer trees are cut down."
    },
    {
        question: "What is a 'zero waste' goal?",
        options: ["To make no trash at all", "To recycle everything", "To burn trash", "To send nothing to landfill"],
        correct: 3,
        explanation: "Zero waste means trying to reduce what we throw away."
    },
    {
        question: "Which of these can be recycled?",
        options: ["Diaper", "Plastic bag (if clean)", "Broken toy", "Aluminum can"],
        correct: 3,
        explanation: "Aluminum cans are easily recycled."
    },
    {
        question: "How can you help at the beach?",
        options: ["Leave your trash", "Bury trash in sand", "Throw in ocean", "Pick up trash you see"],
        correct: 3,
        explanation: "Picking up trash keeps the beach clean for animals and people."
    },
    {
        question: "Which bin does a cereal box go into?",
        options: ["Plastic bin", "Glass bin", "Metal bin", "Paper bin"],
        correct: 3,
        explanation: "Cereal boxes are cardboard and go in the paper bin."
    },
    {
        question: "What is 'upcycling'?",
        options: ["Recycling", "Throwing away", "Burning", "Making something better from old items"],
        correct: 3,
        explanation: "Upcycling turns trash into something useful or beautiful."
    },
    {
        question: "Why shouldn't we put batteries in the trash?",
        options: ["They are too big", "They are not trash", "They are valuable", "They can leak chemicals"],
        correct: 3,
        explanation: "Batteries contain harmful chemicals that can pollute soil and water."
    },
    {
        question: "Which of these is a natural resource?",
        options: ["Plastic", "Glass", "Metal", "Water"],
        correct: 3,
        explanation: "Water comes from nature and is essential for life."
    },
    {
        question: "How can you save energy at home?",
        options: ["Leave lights on", "Use many appliances", "Open fridge often", "Use LED bulbs"],
        correct: 3,
        explanation: "LED bulbs use less electricity than regular bulbs."
    },
    {
        question: "What should you do with an old phone?",
        options: ["Throw in trash", "Bury it", "Burn it", "Recycle it at an e-waste center"],
        correct: 3,
        explanation: "Old electronics can be recycled for valuable materials."
    },
    {
        question: "Which bin does a glass bottle go into?",
        options: ["Plastic bin", "Paper bin", "Organic bin", "Glass bin"],
        correct: 3,
        explanation: "Glass bottles are recycled in the glass bin."
    },
    {
        question: "What is a good way to pack lunch without waste?",
        options: ["Use plastic bags", "Use paper bags", "Use foil", "Use a reusable container"],
        correct: 3,
        explanation: "Reusable containers create no trash."
    },
    {
        question: "Which of these can be composted?",
        options: ["Plastic wrapper", "Glass jar", "Aluminum can", "Apple core"],
        correct: 3,
        explanation: "Apple cores are organic and can be composted."
    },
    {
        question: "Why should we turn off lights when leaving a room?",
        options: ["To make it dark", "To use more power", "It doesn't matter", "To save electricity"],
        correct: 3,
        explanation: "Turning off lights saves energy and money."
    },
    {
        question: "What is the best way to deal with food waste?",
        options: ["Throw in trash", "Burn it", "Flush it", "Compost it"],
        correct: 3,
        explanation: "Composting turns food scraps into healthy soil."
    },
    {
        question: "Which bin does a plastic bottle cap go into?",
        options: ["Glass bin", "Paper bin", "Metal bin", "Check local rules – often plastic bin"],
        correct: 3,
        explanation: "Plastic caps can be recycled, but check with your local program."
    },
    {
        question: "What is a 'carbon footprint'?",
        options: ["Our shoe size", "A type of trash", "A recycling symbol", "The amount of CO2 we produce"],
        correct: 3,
        explanation: "Carbon footprint is the greenhouse gases we cause."
    },
    {
        question: "How can you reduce food waste?",
        options: ["Take more than you need", "Throw leftovers away", "Cook too much", "Only take what you will eat"],
        correct: 3,
        explanation: "Taking only what you'll eat means less food in the trash."
    },
    {
        question: "Which of these is a way to reuse a glass jar?",
        options: ["Throw it away", "Recycle it", "Break it", "Store food in it"],
        correct: 3,
        explanation: "Glass jars are great for storing leftovers or crafts."
    },
    {
        question: "Why are trees important?",
        options: ["They make trash", "They block sun", "They are not needed", "They give us oxygen"],
        correct: 3,
        explanation: "Trees produce oxygen and clean the air."
    },
    {
        question: "What should you do with a broken crayon?",
        options: ["Throw it away", "Bury it", "Burn it", "Melt it to make a new crayon"],
        correct: 3,
        explanation: "Old crayons can be melted and reshaped."
    },
    {
        question: "Which bin does a tin foil go into?",
        options: ["Plastic bin", "Paper bin", "Organic bin", "Metal bin (if clean)"],
        correct: 3,
        explanation: "Clean aluminum foil can be recycled with metal."
    },
    {
        question: "How can you help keep the park clean?",
        options: ["Leave trash on ground", "Feed animals junk food", "Pick flowers", "Put trash in bins"],
        correct: 3,
        explanation: "Always put your trash in a bin to keep the park nice."
    }
];

    const TOTAL_QUESTIONS_PER_GAME = 5;
    const QUIZ_TIME = 20;

    // Randomly select 5 distinct questions
    function getRandomQuestions(count) {
        const shuffled = [...questionPool];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled.slice(0, count);
    }

    const questions = getRandomQuestions(TOTAL_QUESTIONS_PER_GAME);

    // ==================== STATE ====================
    let currentIndex = 0;
    let score = 0;
    let timeLeft = QUIZ_TIME;
    let timerInterval = null;
    let quizActive = true;
    let answerSelected = false;

    const root = document.getElementById('quiz-root');
    if (!root) return;

    const mainElement = document.querySelector('main');
    let gameOverDiv = null;

    // Build the UI with question card and timer
    function buildUI() {
        root.innerHTML = `
            <div class="question-card" id="question-card">
                <div class="quiz-timer-ring" id="quiz-timer">${QUIZ_TIME}</div>
                <div class="question-text" id="question-text"></div>
                <div class="options-grid" id="options-grid"></div>
            </div>
            <div id="progress-dots" class="progress-indicator"></div>
            <div id="quiz-message" style="text-align: center; min-height: 40px; margin-top: 1rem;"></div>
        `;
    }
    buildUI();

    const questionText = document.getElementById('question-text');
    const optionsGrid = document.getElementById('options-grid');
    const progressDots = document.getElementById('progress-dots');
    const messageEl = document.getElementById('quiz-message');
    const timerEl = document.getElementById('quiz-timer');

    function renderQuestion(index) {
        const q = questions[index];
        questionText.textContent = q.question;

        optionsGrid.innerHTML = q.options.map((opt, i) => `
            <div class="quiz-option-card" data-option-index="${i}">
                ${opt}
            </div>
        `).join('');

        const optionCards = document.querySelectorAll('.quiz-option-card');
        optionCards.forEach(card => {
            card.addEventListener('click', () => handleOptionClick(parseInt(card.dataset.optionIndex)));
        });

        updateProgressDots(index);
    }

    function updateProgressDots(activeIndex) {
        let dotsHTML = '';
        for (let i = 0; i < TOTAL_QUESTIONS_PER_GAME; i++) {
            let className = 'progress-dot';
            if (i === activeIndex) className += ' active';
            if (i < activeIndex) className += ' completed';
            dotsHTML += `<div class="${className}"></div>`;
        }
        progressDots.innerHTML = dotsHTML;
    }

    function handleOptionClick(selectedIndex) {
        if (!quizActive || answerSelected) return;
        answerSelected = true;

        const q = questions[currentIndex];
        const isCorrect = (selectedIndex === q.correct);
        const optionCards = document.querySelectorAll('.quiz-option-card');

        optionCards[q.correct].classList.add('correct');
        if (!isCorrect) {
            optionCards[selectedIndex].classList.add('wrong');
        } else {
            score++;
        }

        optionCards.forEach(card => {
            card.classList.add('disabled');
            card.style.pointerEvents = 'none';
        });

        messageEl.innerHTML = `<span style="color: ${isCorrect ? '#2e7d32' : '#c62828'};">
            ${isCorrect ? '✅ Correct!' : '❌ Wrong!'} ${q.explanation || ''}
        </span>`;

        setTimeout(() => {
            if (currentIndex < TOTAL_QUESTIONS_PER_GAME - 1) {
                currentIndex++;
                answerSelected = false;
                renderQuestion(currentIndex);
                messageEl.innerHTML = '';
            } else {
                endQuiz();
            }
        }, 1200);
    }

    // Timer functions
    function startTimer() {
        timeLeft = QUIZ_TIME;
        updateTimerDisplay();
        timerInterval = setInterval(() => {
            timeLeft--;
            updateTimerDisplay();

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                timerInterval = null;
                if (quizActive) {
                    endQuiz();
                }
            }
        }, 1000);
    }

 function updateTimerDisplay() {
    if (!timerEl) return;
    timerEl.textContent = timeLeft;

    const percentage = timeLeft / QUIZ_TIME;
    const degrees = percentage * 360;

    // Remove previous color classes
    timerEl.classList.remove('timer-green', 'timer-orange', 'timer-red', 'timer-low');

    // Apply color class based on time left
    if (timeLeft <= 3) {
        timerEl.classList.add('timer-red');
        timerEl.classList.add('timer-low');
        timerEl.style.color = '#d32f2f';
    } else if (timeLeft <= 5) {
        timerEl.classList.add('timer-orange');
        timerEl.style.color = '#f57c00';
    } else {
        timerEl.classList.add('timer-green');
        timerEl.style.color = '#2e7d32';
    }

    // Update the ring's conic gradient via custom property
    timerEl.style.setProperty('--progress', `${degrees}deg`);

    // Debug: log the degrees (remove after fixing)
    console.log('Timer degrees:', degrees);
 }

    function endQuiz() {
        if (!quizActive) return;
        quizActive = false;
        clearInterval(timerInterval);

        const optionCards = document.querySelectorAll('.quiz-option-card');
        optionCards.forEach(card => {
            card.classList.add('disabled');
            card.style.pointerEvents = 'none';
        });

        submitScore(score);
    }

    function submitScore(points) {
        fetch(window.BASE_URL + 'games/submit_score.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `score=${points}&game=quiz`
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                messageEl.innerHTML = `<span style="color: #2e7d32; font-weight: 700;">✔️ You earned ${points} points! Daily: ${data.daily}/10000</span>`;
                showGameOver(points);
            } else {
                messageEl.innerHTML = `<span style="color: #c62828;">❌ ${data.message}</span>`;
                showGameOver(points);
            }
        })
        .catch(() => {
            messageEl.innerHTML = '<span style="color: #c62828;">❌ Error submitting score.</span>';
            showGameOver(points);
        });
    }

    function showGameOver(finalScore) {
        if (mainElement) mainElement.classList.add('blur');

        gameOverDiv = document.createElement('div');
        gameOverDiv.id = 'gameOverScreen';
        gameOverDiv.className = 'game-over';
        gameOverDiv.innerHTML = `
            <div class="game-over-content">
                <h2>Quiz Completed</h2>
                <div class="final-score">${finalScore} / ${TOTAL_QUESTIONS_PER_GAME}</div>
                <p>${finalScore === TOTAL_QUESTIONS_PER_GAME ? '🌟 Perfect Score! Amazing!' : 'Great effort! Keep learning.'}</p>
                <div class="fact">${getRandomFact()}</div>
                <div class="game-over-actions">
                    <button id="newGameBtn" class="btn">🔄 New Game</button>
                    <a href="${window.BASE_URL}games.php" class="btn btn-outline">◀ Back to Games</a>
                </div>
            </div>
        `;
        document.body.appendChild(gameOverDiv);

        document.getElementById('newGameBtn').addEventListener('click', resetQuiz);
    }

    function getRandomFact() {
        const facts = [
            'Recycling one aluminum can saves enough energy to run a TV for 3 hours.',
            'Plastic bottles take 450 years to decompose.',
            'Glass can be recycled endlessly without loss of quality.',
            'Composting food waste reduces methane from landfills.',
            'The average person generates 4.5 pounds of waste per day.',
            'Recycling paper saves 17 trees per ton.',
            'Up to 80% of a car can be recycled.',
            'Styrofoam takes 500+ years to break down.'
        ];
        return facts[Math.floor(Math.random() * facts.length)];
    }

    function resetQuiz() {
        if (mainElement) mainElement.classList.remove('blur');
        if (gameOverDiv) gameOverDiv.remove();
        location.reload();
    }

    // Start the game
    renderQuestion(0);
    startTimer();
}); 