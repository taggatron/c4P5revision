// Chemistry & Physics flashcards (higher-tier set)
const higherTierFlashcards = [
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

// Foundation-tier flashcards (from pasted image) with answers populated
const foundationFlashcards = [
    {
        id: 1,
        question: "State what the period and group an element is in tells you about its electronic configuration.",
        answer: "Period number = number of electron shells. Group number (for main-group elements) = number of electrons in the outer shell (valence electrons)."
    },
    {
        id: 2,
        question: "Describe the trend in reactivity of the elements in the following groups: Group 1, Group 7, Group 0",
        answer: "Group 1: reactivity increases down the group. Group 7 (halogens): reactivity decreases down the group. Group 0 (noble gases): very low reactivity (elements are inert because they have full outer shells)."
    },
    {
        id: 3,
        question: "Explain the trend in reactivity of Group 1, Group 7 and Group 0.",
        answer: "Group 1: atoms get larger down the group so the outer electron is further from the nucleus and more shielded, it is lost more easily → more reactive. Group 7: atoms get larger down the group so the attraction for an extra electron is weaker → less reactive. Group 0: full outer shells make atoms stable and unlikely to react."
    },
    {
        id: 4,
        question: "Define a displacement reaction.",
        answer: "A displacement reaction is when a more reactive element takes the place of a less reactive element in a compound (e.g., A + BC → AC + B if A is more reactive than B)."
    },
    {
        id: 5,
        question: "Complete the word and balanced symbol equation for the reaction between sodium bromide and chlorine.",
        answer: "Word: Chlorine + sodium bromide → sodium chloride + bromine. Symbol: Cl₂ + 2NaBr → 2NaCl + Br₂."
    },
    {
        id: 6,
        question: "Draw a fully labelled diagram for electrolysis of a solution (describe).",
        answer: "Labelled diagram: container with aqueous electrolyte, two electrodes (anode +, cathode -), power supply, ions shown moving (cations to cathode, anions to anode). Label products (e.g., metal deposition or hydrogen at cathode, oxygen/halogen at anode) and electron flow in the external circuit."
    },
    {
        id: 7,
        question: "State the products at the cathode and anode during the electrolysis of aqueous copper sulfate, CuSO4.",
        answer: "With inert electrodes and aqueous CuSO₄: at the cathode Cu²⁺ ions are reduced → copper metal deposited. At the anode water is oxidised → oxygen gas (unless copper electrodes are used, in which case copper dissolves at the anode)."
    },
    {
        id: 8,
        question: "Place the following metals in order of reactivity: Potassium, Copper, Zinc, Magnesium, Sodium, Lead, Gold.",
        answer: "Most to least reactive: Potassium > Sodium > Magnesium > Zinc > Lead > Copper > Gold."
    },
    {
        id: 9,
        question: "Explain how reacting hydrochloric acid with different metals can be used to deduce their reactivity. Include all equipment you would need to use.",
        answer: "Procedure: place equal-sized pieces of each metal in separate test tubes containing the same concentration and volume of dilute HCl. Measure rate of reaction by bubbling (hydrogen gas) or time to dissolve, and test gas with a lit splint (squeaky pop). Equipment: test tubes, rack, measuring cylinder, dilute HCl, metal samples, bung and delivery tube (if collecting gas), lit splint, safety goggles. Faster reaction and more bubbling = more reactive metal."
    },
    {
        id: 10,
        question: "How does the reaction 'Zinc + copper oxide → Zinc oxide + copper' show that zinc is more reactive than copper?",
        answer: "Zinc displaces copper from copper oxide: zinc reacts with the copper oxide to form zinc oxide and free copper. This displacement shows zinc is higher in the reactivity series (more reactive) than copper."
    },
    {
        id: 11,
        question: "What is meant by the following energy stores: Kinetic, Thermal, Chemical.",
        answer: "Kinetic: energy of motion of an object. Thermal: internal energy due to the temperature of particles (random motion). Chemical: energy stored in chemical bonds that can be released or absorbed in reactions."
    },
    {
        id: 12,
        question: "Explain what is meant by the conservation of energy.",
        answer: "The total energy in an isolated system remains constant: energy cannot be created or destroyed, only transferred between stores or converted to different forms."
    },
    {
        id: 13,
        question: "Describe the change in energy stores that occur when a car comes to a stop while braking.",
        answer: "The car's kinetic energy is converted mainly into thermal energy in the brakes (and some into sound). The brakes and surrounding air heat up."
    },
    {
        id: 14,
        question: "A roller coaster carriage with mass 500 kg moves up a 20 m slope. What is its gravitational potential energy?",
        answer: "GPE = m g h = 500 kg × 9.8 m/s² × 20 m = 98,000 J (using g = 9.8 m/s²)."
    },
    {
        id: 15,
        question: "A car of mass 1450 kg is travelling at 28 m/s. Calculate its kinetic energy. Give your answer to 2 s.f.",
        answer: "KE = ½ m v² = 0.5 × 1450 × 28² = 568,400 J ≈ 5.7 × 10⁵ J (2 s.f.)."
    }
];

// Initialize the flashcard app
document.addEventListener('DOMContentLoaded', function() {
    const container = document.getElementById('flashcard-container');
    const resetButton = document.getElementById('reset-button');
    const tierToggle = document.getElementById('tier-toggle');

    // active set defaults to higher tier
    let activeSet = 'higher';

    function getActiveCards() {
        return activeSet === 'foundation' ? foundationFlashcards : higherTierFlashcards;
    }

    // Create flashcards from a given array
    function createFlashcards(cardsArray) {
        container.innerHTML = '';

        cardsArray.forEach(card => {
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

    // Switch tier and re-render
    function switchTier(to) {
        activeSet = to;
        const cards = getActiveCards();
        createFlashcards(cards);
    }

    // Initialize with higher tier
    switchTier('higher');

    // Toggle listener
    tierToggle.addEventListener('change', function() {
        if (this.checked) {
            // checked -> foundation
            switchTier('foundation');
        } else {
            switchTier('higher');
        }
    });

    // Reset button functionality
    resetButton.addEventListener('click', resetAllCards);
});