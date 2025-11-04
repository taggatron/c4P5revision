// Chemistry & Physics flashcards (updated to match pasted image prompts)
const flashcards = [
    {
        id: 1,
        question: "Describe the physical appearance and uses of chlorine and iodine.",
        answer: "Chlorine: pale green poisonous gas at room temperature; used to disinfect water and make bleach. Iodine: dark, lustrous solid that sublimes to a purple vapour; used as an antiseptic and in iodised salt and some chemical applications."
    },
    {
        id: 2,
        question: "Describe and explain the reactivity as you go down Group 1.",
        answer: "Reactivity increases down Group 1. Atoms get larger and the outer electron is further from the nucleus and more shielded, so it is lost more easily, making the elements more reactive."
    },
    {
        id: 3,
        question: "Complete the balanced symbol equation for the reaction between sodium bromide and chlorine.",
        answer: "Cl₂ + 2NaBr → 2NaCl + Br₂ (chlorine displaces bromine from sodium bromide)."
    },
    {
        id: 4,
        question: "Define oxidation and reduction.",
        answer: "Oxidation is the loss of electrons (or gain of oxygen); reduction is the gain of electrons (or loss of oxygen)."
    },
    {
        id: 5,
        question: "Complete the half-equation for the oxidation of bromide ions, Br⁻, to form bromine, Br₂.",
        answer: "2Br⁻ → Br₂ + 2e⁻ (oxidation half-equation)."
    },
    {
        id: 6,
        question: "Define a displacement reaction.",
        answer: "A displacement reaction is when a more reactive element takes the place of a less reactive element in a compound."
    },
    {
        id: 7,
        question: "State the metal reactivity series.",
        answer: "Common series (most to least reactive): K, Na, Ca, Mg, Al, Zn, Fe, (H), Cu, Ag, Au. Often shown as: K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au."
    },
    {
        id: 8,
        question: "Explain how you could use the reaction between different metals and an acid to show the reactivity of the different metals.",
        answer: "Place each metal in the same acid and observe reaction rate and hydrogen gas evolution. More reactive metals react faster and produce more H₂ (bubbling); less reactive metals react slowly or not at all. Compare rates to order reactivity."
    },
    {
        id: 9,
        question: "Complete the word and symbol equation for the reaction between sodium and water.",
        answer: "Word: Sodium + Water → Sodium hydroxide + Hydrogen. Symbol: 2Na + 2H₂O → 2NaOH + H₂."
    },
    {
        id: 10,
        question: "Draw a fully labelled diagram of electrolysis.",
        answer: "Diagram description: container with electrolyte, two electrodes (anode + and cathode -), power supply with + and -, arrows showing anions moving to anode and cations to cathode, labels for products at each electrode and electron flow in the external circuit. (Label: electrolyte, electrodes, power source, ion movement, product gases/metal)."
    },
    {
        id: 11,
        question: "State the products at the cathode and anode during the electrolysis of molten sodium chloride, NaCl.",
        answer: "Molten NaCl: Cathode → sodium metal (Na). Anode → chlorine gas (Cl₂)."
    },
    {
        id: 12,
        question: "State the products at the cathode and anode during the electrolysis of a solution of potassium bromide, KBr.",
        answer: "Aqueous KBr: Cathode → hydrogen gas (H₂) from water (K⁺ not reduced). Anode → bromine gas (Br₂) from Br⁻."
    },
    {
        id: 13,
        question: "What is meant by conservation of energy?",
        answer: "Energy cannot be created or destroyed; it can only be transferred between stores or converted from one form to another. The total energy remains constant."
    },
    {
        id: 14,
        question: "A light bulb is supplied with 230 J of energy. 100 J of this energy is released as light. How efficient is the light bulb?",
        answer: "Efficiency = (useful energy output ÷ total energy input) × 100 = (100 ÷ 230) × 100 ≈ 43.5%."
    },
    {
        id: 15,
        question: "Double glazing costs £2000 for a house. It saves £80 a year on energy. How long until it is paid for?",
        answer: "Payback time = cost ÷ annual saving = £2000 ÷ £80 = 25 years."
    },
    {
        id: 16,
        question: "What are the equations for work done and power?",
        answer: "Work done: W = F × d (force × distance). Power: P = W ÷ t (work done ÷ time). Also P = F × v."
    },
    {
        id: 17,
        question: "How much power is produced by a 800 J electric motor running for 18 seconds?",
        answer: "Power = work ÷ time = 800 J ÷ 18 s ≈ 44.44 W (about 44.4 W)."
    },
    {
        id: 18,
        question: "How much energy is required to apply a 8 N force for 3 m?",
        answer: "Energy (work) = F × d = 8 N × 3 m = 24 J."
    },
    {
        id: 19,
        question: "State the equation for kinetic energy and gravitational potential energy.",
        answer: "Kinetic energy: KE = ½ m v². Gravitational potential energy: GPE = m g h."
    },
    {
        id: 20,
        question: "How much kinetic energy does a 0.5 kg toy car have, when moving at 4 m/s?",
        answer: "KE = ½ m v² = 0.5 × 0.5 kg × (4 m/s)² = 0.25 × 16 = 4 J."
    }
];

// Initialize the flashcard app
document.addEventListener('DOMContentLoaded', function() {
    const container = document.getElementById('flashcard-container');
    const resetButton = document.getElementById('reset-button');
    
    // Create flashcards
    function createFlashcards() {
        container.innerHTML = '';
        
        flashcards.forEach(card => {
            const flashcardElement = document.createElement('div');
            flashcardElement.className = 'flashcard';
            flashcardElement.setAttribute('data-id', card.id);
            
            flashcardElement.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">
                        <div class="question-number">Question ${card.id}</div>
                        <div class="question-text">${card.question}</div>
                        <div class="click-hint">Click to reveal answer</div>
                    </div>
                    <div class="card-back">
                        <div class="answer-label">Answer ${card.id}</div>
                        <div class="answer-text">${card.answer}</div>
                        <div class="click-hint">Click to show question</div>
                    </div>
                </div>
            `;
            
            // Add click handler
            flashcardElement.addEventListener('click', function() {
                this.classList.toggle('flipped');
            });
            
            container.appendChild(flashcardElement);
        });
    }
    
    // Reset all cards
    function resetAllCards() {
        const allCards = document.querySelectorAll('.flashcard');
        allCards.forEach(card => {
            card.classList.remove('flipped');
        });
    }
    
    // Initialize
    createFlashcards();
    
    // Add reset button functionality
    resetButton.addEventListener('click', resetAllCards);
});