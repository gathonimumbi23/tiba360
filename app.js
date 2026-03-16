// ============================================================
// Tiba360 — Your Health Companion
// Main Application JavaScript
// ============================================================

(function () {
    'use strict';

    // ==================== APP STATE ====================
    const state = {
        currentSlide: 0,
        currentPage: 'home',
        pageHistory: [],
        selectedSymptoms: [],
        symptomSeverity: 0,
        selectedCondition: 'diabetes',
        selectedMood: null,
        sleepQuality: null,
        userRole: null,
        currentVitalType: null,
        recTab: 'eat',
        waterIntake: 0,
        steps: 0,
        calories: 0,
        mealLog: [],
        darkMode: false
    };

    // ==================== SYMPTOMS DATABASE ====================
    const symptomsData = [
        { name: 'Headache', icon: '🤕', area: 'head' },
        { name: 'Dizziness', icon: '😵', area: 'head' },
        { name: 'Blurred Vision', icon: '👁️', area: 'head' },
        { name: 'Ear Pain', icon: '👂', area: 'head' },
        { name: 'Sore Throat', icon: '🗣️', area: 'head' },
        { name: 'Runny Nose', icon: '🤧', area: 'head' },
        { name: 'Jaw Pain', icon: '😬', area: 'head' },
        { name: 'Chest Pain', icon: '💔', area: 'chest' },
        { name: 'Shortness of Breath', icon: '😮‍💨', area: 'chest' },
        { name: 'Cough', icon: '😷', area: 'chest' },
        { name: 'Heart Palpitations', icon: '💓', area: 'chest' },
        { name: 'Wheezing', icon: '🌬️', area: 'chest' },
        { name: 'Nausea', icon: '🤢', area: 'stomach' },
        { name: 'Vomiting', icon: '🤮', area: 'stomach' },
        { name: 'Stomach Pain', icon: '😣', area: 'stomach' },
        { name: 'Diarrhea', icon: '💩', area: 'stomach' },
        { name: 'Bloating', icon: '🎈', area: 'stomach' },
        { name: 'Loss of Appetite', icon: '🍽️', area: 'stomach' },
        { name: 'Constipation', icon: '😖', area: 'stomach' },
        { name: 'Fever', icon: '🌡️', area: 'general' },
        { name: 'Fatigue', icon: '😴', area: 'general' },
        { name: 'Body Aches', icon: '🦴', area: 'general' },
        { name: 'Chills', icon: '🥶', area: 'general' },
        { name: 'Night Sweats', icon: '💦', area: 'general' },
        { name: 'Weight Loss', icon: '⚖️', area: 'general' },
        { name: 'Weight Gain', icon: '📈', area: 'general' },
        { name: 'Insomnia', icon: '🌙', area: 'general' },
        { name: 'Anxiety', icon: '😰', area: 'general' },
        { name: 'Rash', icon: '🔴', area: 'skin' },
        { name: 'Itching', icon: '🤏', area: 'skin' },
        { name: 'Swelling', icon: '🫧', area: 'skin' },
        { name: 'Bruising', icon: '🟣', area: 'skin' },
        { name: 'Dry Skin', icon: '🏜️', area: 'skin' },
        { name: 'Skin Discoloration', icon: '🎨', area: 'skin' }
    ];

    // ==================== CONDITIONS DATABASE ====================
    const conditionsDB = {
        headache_fever_fatigue: {
            conditions: [
                { name: 'Common Flu', probability: 78, severity: 'Moderate' },
                { name: 'Viral Infection', probability: 65, severity: 'Moderate' },
                { name: 'COVID-19', probability: 45, severity: 'Variable' }
            ],
            actions: [
                'Rest and stay hydrated',
                'Take over-the-counter pain relievers',
                'Monitor your temperature regularly',
                'See a doctor if symptoms persist beyond 3 days',
                'Consider getting a COVID-19 test'
            ]
        },
        chest_pain_shortness: {
            conditions: [
                { name: 'Anxiety/Panic Attack', probability: 55, severity: 'Moderate' },
                { name: 'Respiratory Infection', probability: 40, severity: 'Moderate' },
                { name: 'Cardiac Issue', probability: 25, severity: 'Serious' }
            ],
            actions: [
                'If severe, seek emergency care immediately',
                'Practice deep breathing exercises',
                'Monitor your heart rate and blood pressure',
                'Avoid strenuous physical activity',
                'Schedule an appointment with your doctor'
            ]
        },
        stomach_nausea: {
            conditions: [
                { name: 'Gastritis', probability: 60, severity: 'Mild-Moderate' },
                { name: 'Food Poisoning', probability: 50, severity: 'Moderate' },
                { name: 'Irritable Bowel Syndrome', probability: 35, severity: 'Chronic' }
            ],
            actions: [
                'Stay hydrated with small, frequent sips of water',
                'Follow the BRAT diet (Bananas, Rice, Applesauce, Toast)',
                'Avoid spicy, fatty, or dairy-heavy foods',
                'Rest your digestive system for a few hours',
                'Consult a doctor if symptoms persist over 48 hours'
            ]
        },
        default: {
            conditions: [
                { name: 'General Infection', probability: 50, severity: 'Mild-Moderate' },
                { name: 'Stress-Related Symptoms', probability: 40, severity: 'Mild' },
                { name: 'Nutritional Deficiency', probability: 30, severity: 'Mild' }
            ],
            actions: [
                'Rest adequately and stay hydrated',
                'Maintain a balanced diet rich in vitamins',
                'Track your symptoms over the next few days',
                'Manage stress through relaxation techniques',
                'Consult a healthcare professional if symptoms worsen'
            ]
        }
    };

    // ==================== RECOMMENDATIONS DATABASE ====================
    const recommendationsDB = {
        diabetes: {
            eat: [
                { name: 'Leafy Greens', desc: 'Spinach, kale, collards — low carb, high nutrients', icon: '🥬' },
                { name: 'Whole Grains', desc: 'Brown rice, oats, quinoa — slow-release energy', icon: '🌾' },
                { name: 'Lean Proteins', desc: 'Fish, chicken breast, tofu — stable blood sugar', icon: '🐟' },
                { name: 'Legumes', desc: 'Lentils, chickpeas, beans — fiber-rich', icon: '🫘' },
                { name: 'Nuts & Seeds', desc: 'Almonds, chia seeds, flaxseeds — healthy fats', icon: '🥜' },
                { name: 'Berries', desc: 'Blueberries, strawberries — low glycemic fruits', icon: '🫐' }
            ],
            avoid: [
                { name: 'Sugary Drinks', desc: 'Soda, fruit juice, sweetened tea', icon: '🥤' },
                { name: 'White Bread/Rice', desc: 'Refined carbs spike blood sugar quickly', icon: '🍞' },
                { name: 'Processed Snacks', desc: 'Chips, cookies, candy bars', icon: '🍪' },
                { name: 'Fried Foods', desc: 'French fries, deep-fried items', icon: '🍟' },
                { name: 'Sweetened Cereals', desc: 'High-sugar breakfast cereals', icon: '🥣' }
            ],
            meals: {
                breakfast: 'Oatmeal with berries and a handful of almonds',
                lunch: 'Grilled chicken salad with quinoa and vegetables',
                dinner: 'Baked fish with steamed broccoli and brown rice',
                snack: 'Greek yogurt with chia seeds'
            },
            exercises: [
                { name: 'Brisk Walking', duration: '30 min', intensity: 'Moderate', icon: '🚶' },
                { name: 'Swimming', duration: '30 min', intensity: 'Moderate', icon: '🏊' },
                { name: 'Cycling', duration: '20-30 min', intensity: 'Moderate', icon: '🚴' },
                { name: 'Yoga', duration: '30 min', intensity: 'Low', icon: '🧘' },
                { name: 'Resistance Training', duration: '20 min', intensity: 'Moderate', icon: '🏋️' }
            ],
            weeklyPlan: [
                { day: 'Monday', activity: 'Brisk Walking — 30 min' },
                { day: 'Tuesday', activity: 'Resistance Training — 20 min' },
                { day: 'Wednesday', activity: 'Swimming — 30 min' },
                { day: 'Thursday', activity: 'Yoga — 30 min' },
                { day: 'Friday', activity: 'Cycling — 25 min' },
                { day: 'Saturday', activity: 'Brisk Walking — 40 min' },
                { day: 'Sunday', activity: 'Rest / Light Stretching' }
            ]
        },
        hypertension: {
            eat: [
                { name: 'Bananas', desc: 'Rich in potassium, helps lower blood pressure', icon: '🍌' },
                { name: 'Oats', desc: 'Whole grain fiber reduces cholesterol', icon: '🌾' },
                { name: 'Salmon', desc: 'Omega-3 fatty acids support heart health', icon: '🐟' },
                { name: 'Garlic', desc: 'Natural blood pressure reducer', icon: '🧄' },
                { name: 'Beetroot', desc: 'Nitrates help widen blood vessels', icon: '🥬' },
                { name: 'Dark Chocolate', desc: 'Flavonoids support vascular health (70%+ cocoa)', icon: '🍫' }
            ],
            avoid: [
                { name: 'Salty Foods', desc: 'Processed meats, canned soups, chips', icon: '🧂' },
                { name: 'Alcohol', desc: 'Raises blood pressure significantly', icon: '🍺' },
                { name: 'Caffeine', desc: 'Can cause temporary spikes', icon: '☕' },
                { name: 'Red Meat', desc: 'High saturated fat increases BP', icon: '🥩' },
                { name: 'Pickled Foods', desc: 'Very high sodium content', icon: '🥒' }
            ],
            meals: {
                breakfast: 'Oatmeal with banana slices and a drizzle of honey',
                lunch: 'Grilled salmon with roasted vegetables and quinoa',
                dinner: 'Chicken stir-fry with garlic, ginger, and brown rice',
                snack: 'Mixed nuts and seeds with dark chocolate'
            },
            exercises: [
                { name: 'Walking', duration: '30-45 min', intensity: 'Moderate', icon: '🚶' },
                { name: 'Swimming', duration: '30 min', intensity: 'Moderate', icon: '🏊' },
                { name: 'Tai Chi', duration: '30 min', intensity: 'Low', icon: '🧘' },
                { name: 'Light Cycling', duration: '20 min', intensity: 'Low-Moderate', icon: '🚴' },
                { name: 'Deep Breathing', duration: '15 min', intensity: 'Low', icon: '🌬️' }
            ],
            weeklyPlan: [
                { day: 'Monday', activity: 'Walking — 30 min' },
                { day: 'Tuesday', activity: 'Tai Chi — 30 min' },
                { day: 'Wednesday', activity: 'Swimming — 30 min' },
                { day: 'Thursday', activity: 'Deep Breathing & Stretching — 20 min' },
                { day: 'Friday', activity: 'Light Cycling — 20 min' },
                { day: 'Saturday', activity: 'Walking — 45 min' },
                { day: 'Sunday', activity: 'Rest / Gentle Yoga' }
            ]
        },
        obesity: {
            eat: [
                { name: 'Vegetables', desc: 'High fiber, low calorie — fill up on these', icon: '🥗' },
                { name: 'Lean Protein', desc: 'Chicken, fish, eggs — keeps you full longer', icon: '🍗' },
                { name: 'Whole Grains', desc: 'Brown rice, oats — sustained energy', icon: '🌾' },
                { name: 'Fruits', desc: 'Apples, berries, oranges — natural sweetness', icon: '🍎' },
                { name: 'Water', desc: 'Drink plenty — often thirst mimics hunger', icon: '💧' },
                { name: 'Green Tea', desc: 'Boosts metabolism naturally', icon: '🍵' }
            ],
            avoid: [
                { name: 'Fast Food', desc: 'Burgers, pizza, fried chicken', icon: '🍔' },
                { name: 'Sugary Drinks', desc: 'Soda, juice, energy drinks', icon: '🥤' },
                { name: 'Processed Snacks', desc: 'Chips, candy, pastries', icon: '🍩' },
                { name: 'Large Portions', desc: 'Use smaller plates, eat mindfully', icon: '🍽️' },
                { name: 'Late Night Eating', desc: 'Avoid eating 3 hours before bed', icon: '🌙' }
            ],
            meals: {
                breakfast: 'Scrambled eggs with spinach and whole-wheat toast',
                lunch: 'Grilled chicken breast with mixed green salad',
                dinner: 'Baked fish with steamed vegetables',
                snack: 'Apple slices with a tablespoon of peanut butter'
            },
            exercises: [
                { name: 'Walking', duration: '30-45 min', intensity: 'Moderate', icon: '🚶' },
                { name: 'Swimming', duration: '30 min', intensity: 'Low-Moderate', icon: '🏊' },
                { name: 'Dancing', duration: '30 min', intensity: 'Moderate', icon: '💃' },
                { name: 'Bodyweight Exercises', duration: '20 min', intensity: 'Moderate', icon: '🏋️' },
                { name: 'Cycling', duration: '25 min', intensity: 'Moderate', icon: '🚴' }
            ],
            weeklyPlan: [
                { day: 'Monday', activity: 'Walking — 30 min + Bodyweight — 15 min' },
                { day: 'Tuesday', activity: 'Swimming — 30 min' },
                { day: 'Wednesday', activity: 'Walking — 45 min' },
                { day: 'Thursday', activity: 'Dancing — 30 min' },
                { day: 'Friday', activity: 'Cycling — 25 min' },
                { day: 'Saturday', activity: 'Bodyweight Exercises — 20 min' },
                { day: 'Sunday', activity: 'Rest / Light Stretching' }
            ]
        },
        anemia: {
            eat: [
                { name: 'Red Meat', desc: 'Beef, lamb — richest source of heme iron', icon: '🥩' },
                { name: 'Dark Leafy Greens', desc: 'Spinach, kale — plant-based iron', icon: '🥬' },
                { name: 'Legumes', desc: 'Lentils, beans, chickpeas — iron & folate', icon: '🫘' },
                { name: 'Citrus Fruits', desc: 'Oranges, lemons — vitamin C boosts iron absorption', icon: '🍊' },
                { name: 'Eggs', desc: 'Good source of iron and B12', icon: '🥚' },
                { name: 'Fortified Cereals', desc: 'Iron-fortified breakfast cereals', icon: '🥣' }
            ],
            avoid: [
                { name: 'Tea/Coffee with Meals', desc: 'Tannins block iron absorption', icon: '☕' },
                { name: 'Calcium-rich Foods with Iron', desc: 'Dairy during iron-rich meals', icon: '🥛' },
                { name: 'Processed Foods', desc: 'Low nutritional value', icon: '🍟' },
                { name: 'Excessive Fiber During Meals', desc: 'Can reduce iron absorption', icon: '🌾' }
            ],
            meals: {
                breakfast: 'Iron-fortified cereal with orange juice',
                lunch: 'Lentil soup with whole grain bread and a side salad',
                dinner: 'Grilled beef with spinach and roasted sweet potato',
                snack: 'Trail mix with dried apricots and nuts'
            },
            exercises: [
                { name: 'Light Walking', duration: '20 min', intensity: 'Low', icon: '🚶' },
                { name: 'Yoga', duration: '25 min', intensity: 'Low', icon: '🧘' },
                { name: 'Stretching', duration: '15 min', intensity: 'Low', icon: '🤸' },
                { name: 'Light Dancing', duration: '15 min', intensity: 'Low', icon: '💃' }
            ],
            weeklyPlan: [
                { day: 'Monday', activity: 'Light Walking — 20 min' },
                { day: 'Tuesday', activity: 'Yoga — 25 min' },
                { day: 'Wednesday', activity: 'Rest' },
                { day: 'Thursday', activity: 'Light Walking — 20 min' },
                { day: 'Friday', activity: 'Stretching — 15 min' },
                { day: 'Saturday', activity: 'Light Dancing — 15 min' },
                { day: 'Sunday', activity: 'Rest / Gentle Stretching' }
            ]
        },
        heart_disease: {
            eat: [
                { name: 'Fatty Fish', desc: 'Salmon, mackerel — omega-3 for heart health', icon: '🐟' },
                { name: 'Walnuts', desc: 'Heart-healthy fats and antioxidants', icon: '🥜' },
                { name: 'Berries', desc: 'Antioxidants reduce inflammation', icon: '🫐' },
                { name: 'Oats', desc: 'Soluble fiber lowers cholesterol', icon: '🌾' },
                { name: 'Olive Oil', desc: 'Monounsaturated fats protect the heart', icon: '🫒' },
                { name: 'Avocado', desc: 'Healthy fats lower bad cholesterol', icon: '🥑' }
            ],
            avoid: [
                { name: 'Trans Fats', desc: 'Margarine, fried foods, baked goods', icon: '🍩' },
                { name: 'Excess Salt', desc: 'Processed & packaged foods', icon: '🧂' },
                { name: 'Red Meat', desc: 'High saturated fat content', icon: '🥩' },
                { name: 'Sugary Foods', desc: 'Increases inflammation and weight', icon: '🍭' },
                { name: 'Alcohol', desc: 'Can weaken heart muscle', icon: '🍺' }
            ],
            meals: {
                breakfast: 'Oatmeal with walnuts and blueberries',
                lunch: 'Grilled salmon salad with olive oil dressing',
                dinner: 'Baked chicken with steamed vegetables and quinoa',
                snack: 'Avocado toast on whole grain bread'
            },
            exercises: [
                { name: 'Walking', duration: '30 min', intensity: 'Moderate', icon: '🚶' },
                { name: 'Stationary Cycling', duration: '20 min', intensity: 'Low-Moderate', icon: '🚴' },
                { name: 'Water Aerobics', duration: '25 min', intensity: 'Low', icon: '🏊' },
                { name: 'Tai Chi', duration: '20 min', intensity: 'Low', icon: '🧘' }
            ],
            weeklyPlan: [
                { day: 'Monday', activity: 'Walking — 30 min' },
                { day: 'Tuesday', activity: 'Stationary Cycling — 20 min' },
                { day: 'Wednesday', activity: 'Rest / Light Stretching' },
                { day: 'Thursday', activity: 'Water Aerobics — 25 min' },
                { day: 'Friday', activity: 'Walking — 30 min' },
                { day: 'Saturday', activity: 'Tai Chi — 20 min' },
                { day: 'Sunday', activity: 'Rest' }
            ]
        },
        anxiety: {
            eat: [
                { name: 'Dark Chocolate', desc: 'Magnesium and mood-boosting compounds', icon: '🍫' },
                { name: 'Chamomile Tea', desc: 'Natural calming properties', icon: '🍵' },
                { name: 'Salmon', desc: 'Omega-3 supports brain health', icon: '🐟' },
                { name: 'Bananas', desc: 'Tryptophan and vitamin B6', icon: '🍌' },
                { name: 'Yogurt', desc: 'Probiotics support gut-brain connection', icon: '🥛' },
                { name: 'Turmeric', desc: 'Curcumin reduces inflammation and anxiety', icon: '🟡' }
            ],
            avoid: [
                { name: 'Caffeine', desc: 'Can trigger and worsen anxiety', icon: '☕' },
                { name: 'Alcohol', desc: 'Disrupts sleep and mood balance', icon: '🍺' },
                { name: 'Refined Sugar', desc: 'Causes energy crashes and irritability', icon: '🍬' },
                { name: 'Processed Foods', desc: 'Artificial additives may worsen symptoms', icon: '🍟' }
            ],
            meals: {
                breakfast: 'Greek yogurt with banana and a drizzle of honey',
                lunch: 'Salmon wrap with leafy greens and avocado',
                dinner: 'Turkey stir-fry with turmeric rice and vegetables',
                snack: 'Chamomile tea with a piece of dark chocolate'
            },
            exercises: [
                { name: 'Yoga', duration: '30 min', intensity: 'Low', icon: '🧘' },
                { name: 'Meditation', duration: '15 min', intensity: 'Low', icon: '🧠' },
                { name: 'Walking in Nature', duration: '30 min', intensity: 'Low', icon: '🌳' },
                { name: 'Deep Breathing', duration: '10 min', intensity: 'Low', icon: '🌬️' },
                { name: 'Swimming', duration: '25 min', intensity: 'Moderate', icon: '🏊' }
            ],
            weeklyPlan: [
                { day: 'Monday', activity: 'Yoga — 30 min' },
                { day: 'Tuesday', activity: 'Walking in Nature — 30 min' },
                { day: 'Wednesday', activity: 'Meditation — 15 min + Deep Breathing — 10 min' },
                { day: 'Thursday', activity: 'Swimming — 25 min' },
                { day: 'Friday', activity: 'Yoga — 30 min' },
                { day: 'Saturday', activity: 'Walking in Nature — 30 min' },
                { day: 'Sunday', activity: 'Meditation & Rest' }
            ]
        },
        arthritis: {
            eat: [
                { name: 'Fatty Fish', desc: 'Omega-3 reduces joint inflammation', icon: '🐟' },
                { name: 'Ginger', desc: 'Natural anti-inflammatory', icon: '🫚' },
                { name: 'Turmeric', desc: 'Curcumin eases joint pain', icon: '🟡' },
                { name: 'Cherries', desc: 'Anthocyanins fight inflammation', icon: '🍒' },
                { name: 'Olive Oil', desc: 'Healthy fats reduce swelling', icon: '🫒' },
                { name: 'Broccoli', desc: 'Sulforaphane protects cartilage', icon: '🥦' }
            ],
            avoid: [
                { name: 'Fried Foods', desc: 'Increases inflammation', icon: '🍟' },
                { name: 'Refined Sugar', desc: 'Triggers inflammatory response', icon: '🍬' },
                { name: 'Red Meat', desc: 'AGEs worsen joint inflammation', icon: '🥩' },
                { name: 'Alcohol', desc: 'Can trigger gout flares', icon: '🍺' }
            ],
            meals: {
                breakfast: 'Turmeric smoothie with ginger and berries',
                lunch: 'Grilled salmon with broccoli and olive oil',
                dinner: 'Chicken with roasted vegetables and brown rice',
                snack: 'Cherry juice and a handful of walnuts'
            },
            exercises: [
                { name: 'Water Aerobics', duration: '25 min', intensity: 'Low', icon: '🏊' },
                { name: 'Gentle Yoga', duration: '20 min', intensity: 'Low', icon: '🧘' },
                { name: 'Stretching', duration: '15 min', intensity: 'Low', icon: '🤸' },
                { name: 'Stationary Cycling', duration: '15 min', intensity: 'Low', icon: '🚴' }
            ],
            weeklyPlan: [
                { day: 'Monday', activity: 'Water Aerobics — 25 min' },
                { day: 'Tuesday', activity: 'Gentle Yoga — 20 min' },
                { day: 'Wednesday', activity: 'Rest / Stretching — 10 min' },
                { day: 'Thursday', activity: 'Stationary Cycling — 15 min' },
                { day: 'Friday', activity: 'Water Aerobics — 25 min' },
                { day: 'Saturday', activity: 'Gentle Yoga — 20 min' },
                { day: 'Sunday', activity: 'Rest' }
            ]
        },
        asthma: {
            eat: [
                { name: 'Fruits & Vegetables', desc: 'Antioxidants reduce airway inflammation', icon: '🍎' },
                { name: 'Ginger', desc: 'Natural bronchodilator', icon: '🫚' },
                { name: 'Fatty Fish', desc: 'Omega-3 reduces airway inflammation', icon: '🐟' },
                { name: 'Vitamin D Foods', desc: 'Eggs, fortified milk — supports lung function', icon: '🥚' },
                { name: 'Honey', desc: 'Soothes airways and reduces coughing', icon: '🍯' }
            ],
            avoid: [
                { name: 'Sulfite-rich Foods', desc: 'Wine, dried fruits, shrimp', icon: '🍷' },
                { name: 'Allergens', desc: 'Peanuts, shellfish if allergic', icon: '🥜' },
                { name: 'Cold Drinks', desc: 'Can trigger bronchospasm', icon: '🧊' },
                { name: 'Processed Foods', desc: 'Preservatives may trigger attacks', icon: '🍟' }
            ],
            meals: {
                breakfast: 'Scrambled eggs with spinach and a glass of warm milk',
                lunch: 'Grilled fish with steamed vegetables and ginger tea',
                dinner: 'Chicken soup with vegetables and whole grain bread',
                snack: 'Apple with honey and a cup of ginger tea'
            },
            exercises: [
                { name: 'Swimming (Indoor)', duration: '20 min', intensity: 'Low-Moderate', icon: '🏊' },
                { name: 'Walking', duration: '20 min', intensity: 'Low', icon: '🚶' },
                { name: 'Yoga (Breathing)', duration: '20 min', intensity: 'Low', icon: '🧘' },
                { name: 'Light Cycling', duration: '15 min', intensity: 'Low', icon: '🚴' }
            ],
            weeklyPlan: [
                { day: 'Monday', activity: 'Walking — 20 min' },
                { day: 'Tuesday', activity: 'Yoga Breathing — 20 min' },
                { day: 'Wednesday', activity: 'Swimming (Indoor) — 20 min' },
                { day: 'Thursday', activity: 'Rest' },
                { day: 'Friday', activity: 'Light Cycling — 15 min' },
                { day: 'Saturday', activity: 'Walking — 20 min' },
                { day: 'Sunday', activity: 'Rest / Gentle Stretching' }
            ]
        },
        general: {
            eat: [
                { name: 'Colorful Vegetables', desc: 'Eat the rainbow — diverse nutrients', icon: '🥗' },
                { name: 'Whole Grains', desc: 'Fiber and sustained energy', icon: '🌾' },
                { name: 'Lean Proteins', desc: 'Fish, poultry, beans, tofu', icon: '🍗' },
                { name: 'Fruits', desc: 'Natural vitamins and antioxidants', icon: '🍎' },
                { name: 'Healthy Fats', desc: 'Avocado, nuts, olive oil', icon: '🥑' },
                { name: 'Water', desc: '8+ glasses daily for optimal hydration', icon: '💧' }
            ],
            avoid: [
                { name: 'Excess Sugar', desc: 'Leads to weight gain and energy crashes', icon: '🍬' },
                { name: 'Processed Foods', desc: 'High in sodium, preservatives', icon: '🍟' },
                { name: 'Excess Alcohol', desc: 'Impacts liver, sleep, and mood', icon: '🍺' },
                { name: 'Trans Fats', desc: 'Found in fried and packaged foods', icon: '🍩' },
                { name: 'Excess Caffeine', desc: 'Can disrupt sleep and cause anxiety', icon: '☕' }
            ],
            meals: {
                breakfast: 'Smoothie bowl with fruits, granola, and seeds',
                lunch: 'Grilled chicken with mixed salad and whole grain bread',
                dinner: 'Stir-fried vegetables with tofu and brown rice',
                snack: 'Mixed fruits with a handful of nuts'
            },
            exercises: [
                { name: 'Walking', duration: '30 min', intensity: 'Moderate', icon: '🚶' },
                { name: 'Jogging', duration: '20 min', intensity: 'Moderate-High', icon: '🏃' },
                { name: 'Strength Training', duration: '25 min', intensity: 'Moderate', icon: '🏋️' },
                { name: 'Yoga', duration: '30 min', intensity: 'Low', icon: '🧘' },
                { name: 'Cycling', duration: '30 min', intensity: 'Moderate', icon: '🚴' },
                { name: 'Swimming', duration: '30 min', intensity: 'Moderate', icon: '🏊' }
            ],
            weeklyPlan: [
                { day: 'Monday', activity: 'Jogging — 20 min + Strength — 15 min' },
                { day: 'Tuesday', activity: 'Yoga — 30 min' },
                { day: 'Wednesday', activity: 'Cycling — 30 min' },
                { day: 'Thursday', activity: 'Swimming — 30 min' },
                { day: 'Friday', activity: 'Strength Training — 25 min' },
                { day: 'Saturday', activity: 'Walking — 45 min' },
                { day: 'Sunday', activity: 'Rest / Light Stretching' }
            ]
        }
    };

    // ==================== HEALTH TIPS ====================
    const healthTips = [
        'Drinking warm water with lemon in the morning boosts metabolism and aids digestion. Try it for 30 days!',
        'Walking for just 30 minutes a day can reduce the risk of heart disease by up to 35%.',
        'Getting 7-8 hours of sleep helps your body repair cells and strengthen immunity.',
        'Eating slowly and chewing thoroughly helps with digestion and prevents overeating.',
        'Deep breathing for 5 minutes can lower blood pressure and reduce stress hormones.',
        'Eating a handful of nuts daily can reduce bad cholesterol by up to 10%.',
        'Staying hydrated improves brain function, energy levels, and skin health.',
        'Adding turmeric to your meals can reduce inflammation and joint pain.',
        'Taking a 10-minute walk after meals helps regulate blood sugar levels.',
        'Laughing for 15 minutes a day burns about 40 calories and boosts your mood!',
        'Replacing one sugary drink with water daily can help you lose up to 6kg per year.',
        'Stretching for 10 minutes before bed improves sleep quality significantly.',
        'Eating dark leafy greens daily provides essential iron and folate for blood health.',
        'Regular handwashing reduces the risk of respiratory infections by up to 20%.',
        'Spending 15 minutes in sunlight helps your body produce vitamin D naturally.'
    ];

    // ==================== HEALTH DATA BANK ====================
    const dataBankDB = {
        diabetes: {
            title: 'Diabetes',
            subtitle: 'A chronic condition that affects how your body turns food into energy. When you have diabetes, your body either doesn\'t make enough insulin or can\'t use it as well as it should.',
            stats: [
                { value: '537M', label: 'People Worldwide' },
                { value: '1 in 10', label: 'Adults Affected' },
                { value: '#8', label: 'Cause of Death' }
            ],
            types: [
                { name: 'Type 1 Diabetes', cls: 'type1', desc: 'An autoimmune condition where the body attacks insulin-producing cells in the pancreas. Usually diagnosed in children and young adults. Requires daily insulin.' },
                { name: 'Type 2 Diabetes', cls: 'type2', desc: 'The most common form (90-95% of cases). The body doesn\'t use insulin properly (insulin resistance). Often linked to lifestyle factors and can be managed with diet, exercise, and medication.' },
                { name: 'Gestational Diabetes', cls: 'gestational', desc: 'Develops during pregnancy in women who don\'t already have diabetes. Usually goes away after birth but increases future Type 2 risk.' }
            ],
            symptoms: [
                'Frequent urination (polyuria), especially at night',
                'Excessive thirst (polydipsia)',
                'Unexplained weight loss',
                'Increased hunger (polyphagia)',
                'Blurred vision',
                'Slow-healing wounds and frequent infections',
                'Tingling or numbness in hands and feet',
                'Fatigue and irritability',
                'Darkened skin patches (acanthosis nigricans)',
                'Dry, itchy skin'
            ],
            riskFactors: [
                { icon: '⚖️', title: 'Overweight/Obesity', desc: 'BMI over 25 significantly increases risk' },
                { icon: '👨‍👩‍👧', title: 'Family History', desc: 'Having a parent or sibling with diabetes' },
                { icon: '🎂', title: 'Age', desc: 'Risk increases after age 45' },
                { icon: '🏃', title: 'Inactivity', desc: 'Less than 3x physical activity per week' },
                { icon: '🤰', title: 'Gestational Diabetes', desc: 'History of diabetes during pregnancy' },
                { icon: '🩸', title: 'Prediabetes', desc: 'Fasting blood sugar 100-125 mg/dL' }
            ],
            bloodSugarRanges: [
                { category: 'Normal (Fasting)', range: '70 – 99 mg/dL', cls: 'good' },
                { category: 'Normal (After Meal)', range: 'Below 140 mg/dL', cls: 'good' },
                { category: 'Prediabetes (Fasting)', range: '100 – 125 mg/dL', cls: 'warn' },
                { category: 'Diabetes (Fasting)', range: '126+ mg/dL', cls: 'bad' },
                { category: 'Diabetes (After Meal)', range: '200+ mg/dL', cls: 'bad' },
                { category: 'Dangerously Low', range: 'Below 70 mg/dL', cls: 'bad' },
                { category: 'HbA1c Normal', range: 'Below 5.7%', cls: 'good' },
                { category: 'HbA1c Prediabetes', range: '5.7% – 6.4%', cls: 'warn' },
                { category: 'HbA1c Diabetes', range: '6.5% or higher', cls: 'bad' }
            ],
            complications: [
                'Heart disease and stroke (2-4x higher risk)',
                'Kidney disease (diabetic nephropathy)',
                'Eye damage and blindness (diabetic retinopathy)',
                'Nerve damage (diabetic neuropathy)',
                'Foot problems, infections, and potential amputation',
                'Skin conditions and bacterial/fungal infections',
                'Hearing impairment',
                'Alzheimer\'s disease (increased risk with Type 2)',
                'Depression and anxiety'
            ],
            management: [
                'Monitor blood sugar levels regularly (fasting and after meals)',
                'Take prescribed medications or insulin as directed',
                'Follow a balanced, low-glycemic diet',
                'Exercise at least 150 minutes per week',
                'Maintain a healthy weight (BMI 18.5-24.9)',
                'Check feet daily for cuts, blisters, or swelling',
                'Get regular eye exams (at least annually)',
                'Monitor blood pressure and cholesterol',
                'Stay hydrated — drink plenty of water',
                'Manage stress through meditation or yoga',
                'Get 7-8 hours of quality sleep',
                'Never skip meals — eat at regular intervals'
            ],
            emergencyWarning: 'Seek immediate medical attention if you experience: blood sugar above 300 mg/dL, fruity-smelling breath, nausea/vomiting with high blood sugar, confusion or loss of consciousness, or blood sugar below 54 mg/dL that doesn\'t respond to treatment.',
            faqs: [
                { q: 'Can diabetes be cured?', a: 'Type 1 diabetes cannot be cured. Type 2 diabetes can sometimes go into remission through significant lifestyle changes, weight loss, and proper management, but it requires ongoing monitoring.' },
                { q: 'What is the best diet for diabetics?', a: 'Focus on whole grains, lean proteins, vegetables, and healthy fats. Limit refined carbs, sugary foods, and processed snacks. The Mediterranean diet and DASH diet are highly recommended.' },
                { q: 'How often should I check my blood sugar?', a: 'It depends on your type and treatment plan. Type 1: 4-10 times daily. Type 2 on insulin: 2-4 times daily. Type 2 without insulin: as advised by your doctor, often 1-2 times daily.' },
                { q: 'Can I eat fruit if I have diabetes?', a: 'Yes! Fruits contain fiber, vitamins, and minerals. Choose lower-glycemic options like berries, apples, and pears. Eat whole fruit instead of juice, and pair with protein or healthy fat.' },
                { q: 'What exercise is best for diabetes?', a: 'A mix of aerobic exercise (walking, swimming, cycling) and resistance training is ideal. Aim for 150 minutes of moderate activity per week. Even a 10-minute walk after meals helps lower blood sugar.' },
                { q: 'What is HbA1c and why is it important?', a: 'HbA1c (glycated hemoglobin) measures your average blood sugar over the past 2-3 months. It gives a bigger picture than daily readings. Target is usually below 7% for most diabetics.' }
            ]
        },
        hypertension: {
            title: 'Hypertension',
            subtitle: 'High blood pressure is a common condition where the force of blood against artery walls is consistently too high, making the heart work harder and increasing risk of heart disease and stroke.',
            stats: [
                { value: '1.3B', label: 'People Worldwide' },
                { value: '46%', label: 'Unaware They Have It' },
                { value: '#1', label: 'Preventable Risk' }
            ],
            types: [
                { name: 'Primary (Essential) Hypertension', cls: 'type1', desc: 'The most common type (90-95%). Develops gradually over years with no identifiable cause. Linked to genetics, diet, and lifestyle.' },
                { name: 'Secondary Hypertension', cls: 'type2', desc: 'Caused by an underlying condition such as kidney disease, thyroid disorders, or certain medications. Tends to appear suddenly with higher readings.' }
            ],
            symptoms: [
                'Often called the "silent killer" — may have no symptoms for years',
                'Severe headaches (in very high blood pressure)',
                'Nosebleeds',
                'Shortness of breath',
                'Dizziness and lightheadedness',
                'Chest pain',
                'Visual changes',
                'Blood in urine',
                'Flushing and facial redness',
                'Fatigue'
            ],
            riskFactors: [
                { icon: '🎂', title: 'Age', desc: 'Risk increases with age, especially after 65' },
                { icon: '👨‍👩‍👧', title: 'Family History', desc: 'Runs in families due to genetics' },
                { icon: '⚖️', title: 'Overweight', desc: 'More blood volume requires higher pressure' },
                { icon: '🧂', title: 'High Sodium Diet', desc: 'Excess salt causes fluid retention' },
                { icon: '🍺', title: 'Alcohol/Smoking', desc: 'Both damage blood vessels over time' },
                { icon: '😰', title: 'Stress', desc: 'Chronic stress raises blood pressure' }
            ],
            bloodSugarRanges: [
                { category: 'Normal BP', range: 'Below 120/80 mmHg', cls: 'good' },
                { category: 'Elevated', range: '120-129 / <80 mmHg', cls: 'warn' },
                { category: 'High (Stage 1)', range: '130-139 / 80-89 mmHg', cls: 'warn' },
                { category: 'High (Stage 2)', range: '140+ / 90+ mmHg', cls: 'bad' },
                { category: 'Hypertensive Crisis', range: '180+ / 120+ mmHg', cls: 'bad' }
            ],
            complications: [
                'Heart attack and heart failure',
                'Stroke and brain damage',
                'Kidney disease and failure',
                'Vision loss',
                'Peripheral artery disease',
                'Aneurysm',
                'Cognitive decline and dementia'
            ],
            management: [
                'Monitor blood pressure at home regularly',
                'Reduce sodium intake to under 2,300 mg/day',
                'Follow the DASH diet (fruits, vegetables, whole grains)',
                'Exercise 30 minutes most days of the week',
                'Maintain a healthy weight',
                'Limit alcohol consumption',
                'Quit smoking completely',
                'Manage stress with mindfulness and relaxation',
                'Take prescribed medications consistently',
                'Get enough potassium from diet (bananas, spinach)'
            ],
            emergencyWarning: 'Seek immediate medical attention if your blood pressure reading is 180/120 mmHg or higher, especially if accompanied by chest pain, shortness of breath, vision changes, difficulty speaking, or severe headache.',
            faqs: [
                { q: 'Can hypertension be reversed?', a: 'Lifestyle changes can significantly lower blood pressure and sometimes eliminate the need for medication, but continuous monitoring is essential. It\'s more about ongoing management than a permanent cure.' },
                { q: 'How much salt is too much?', a: 'The recommended limit is less than 2,300 mg of sodium per day (about 1 teaspoon of salt). Ideally, aim for 1,500 mg if you have hypertension.' },
                { q: 'Does stress cause high blood pressure?', a: 'Temporary stress causes temporary spikes. Chronic stress can contribute to sustained high blood pressure through unhealthy coping behaviors and hormonal changes.' },
                { q: 'How often should I check my blood pressure?', a: 'If diagnosed with hypertension, check daily at the same time. Otherwise, at least once every 1-2 years for adults with normal readings.' }
            ]
        },
        heart_disease: {
            title: 'Heart Disease',
            subtitle: 'A group of conditions affecting the heart and blood vessels, including coronary artery disease, heart failure, and arrhythmias. It remains the leading cause of death globally.',
            stats: [
                { value: '17.9M', label: 'Deaths/Year' },
                { value: '#1', label: 'Cause of Death' },
                { value: '80%', label: 'Preventable' }
            ],
            types: [
                { name: 'Coronary Artery Disease', cls: 'type1', desc: 'Narrowing of arteries supplying the heart due to plaque buildup. Most common type of heart disease.' },
                { name: 'Heart Failure', cls: 'type2', desc: 'The heart can\'t pump blood efficiently enough to meet the body\'s needs. Can result from other heart conditions.' },
                { name: 'Arrhythmias', cls: 'gestational', desc: 'Irregular heartbeat — too fast, too slow, or erratic. Can be harmless or life-threatening.' }
            ],
            symptoms: [
                'Chest pain or discomfort (angina)',
                'Shortness of breath',
                'Pain in neck, jaw, throat, upper abdomen, or back',
                'Fatigue and weakness',
                'Irregular heartbeat',
                'Swelling in legs, ankles, and feet',
                'Dizziness or lightheadedness',
                'Cold sweats and nausea'
            ],
            riskFactors: [
                { icon: '🩸', title: 'High Blood Pressure', desc: 'Damages arteries over time' },
                { icon: '🧬', title: 'High Cholesterol', desc: 'Plaque buildup narrows arteries' },
                { icon: '🚬', title: 'Smoking', desc: 'Damages blood vessels and heart' },
                { icon: '🍬', title: 'Diabetes', desc: 'Doubles heart disease risk' },
                { icon: '⚖️', title: 'Obesity', desc: 'Extra strain on the heart' },
                { icon: '🏃', title: 'Sedentary Lifestyle', desc: 'Lack of exercise weakens the heart' }
            ],
            bloodSugarRanges: [
                { category: 'Total Cholesterol (Ideal)', range: 'Below 200 mg/dL', cls: 'good' },
                { category: 'LDL "Bad" (Ideal)', range: 'Below 100 mg/dL', cls: 'good' },
                { category: 'HDL "Good" (Ideal)', range: '60+ mg/dL', cls: 'good' },
                { category: 'Resting Heart Rate', range: '60-100 bpm', cls: 'good' },
                { category: 'High Cholesterol', range: '240+ mg/dL', cls: 'bad' }
            ],
            complications: [
                'Heart attack (myocardial infarction)',
                'Stroke',
                'Heart failure',
                'Sudden cardiac arrest',
                'Peripheral artery disease',
                'Kidney damage'
            ],
            management: [
                'Follow a heart-healthy diet (Mediterranean or DASH)',
                'Exercise regularly — at least 150 min/week',
                'Quit smoking and avoid secondhand smoke',
                'Manage blood pressure, cholesterol, and diabetes',
                'Maintain a healthy weight',
                'Limit alcohol consumption',
                'Reduce and manage stress',
                'Take all prescribed medications as directed',
                'Get regular heart health checkups'
            ],
            emergencyWarning: 'Call emergency services immediately if you experience: crushing chest pain, pain spreading to arm/jaw/back, sudden shortness of breath, cold sweat with nausea, or sudden severe headache with confusion.',
            faqs: [
                { q: 'What is a heart attack?', a: 'A heart attack occurs when blood flow to part of the heart muscle is blocked, usually by a blood clot. Without quick treatment, that part of the heart muscle begins to die.' },
                { q: 'Can young people get heart disease?', a: 'Yes. While risk increases with age, heart disease can affect young people, especially those with risk factors like obesity, smoking, diabetes, or family history.' },
                { q: 'Is all chest pain a heart attack?', a: 'No. Chest pain can be caused by many things including acid reflux, muscle strain, anxiety, or lung issues. However, always seek medical evaluation for unexplained chest pain.' }
            ]
        },
        asthma: {
            title: 'Asthma',
            subtitle: 'A chronic respiratory condition where airways become inflamed, narrow, and produce extra mucus, making breathing difficult. It can range from mild to life-threatening.',
            stats: [
                { value: '339M', label: 'People Affected' },
                { value: '455K', label: 'Deaths/Year' },
                { value: '80%', label: 'In Low-Income' }
            ],
            types: [
                { name: 'Allergic Asthma', cls: 'type1', desc: 'Triggered by allergens like pollen, dust mites, mold, or pet dander. The most common type.' },
                { name: 'Non-Allergic Asthma', cls: 'type2', desc: 'Triggered by stress, exercise, cold air, infections, or irritants like smoke and strong odors.' }
            ],
            symptoms: [
                'Wheezing (whistling sound when breathing)',
                'Shortness of breath',
                'Chest tightness or pressure',
                'Persistent coughing (especially at night)',
                'Difficulty sleeping due to breathing problems',
                'Rapid breathing',
                'Fatigue during exercise'
            ],
            riskFactors: [
                { icon: '👨‍👩‍👧', title: 'Family History', desc: 'Genetic predisposition to asthma' },
                { icon: '🤧', title: 'Allergies', desc: 'Eczema, hay fever, or food allergies' },
                { icon: '🏙️', title: 'Air Pollution', desc: 'Urban living and poor air quality' },
                { icon: '🚬', title: 'Smoking Exposure', desc: 'Secondhand or direct smoke exposure' },
                { icon: '⚖️', title: 'Obesity', desc: 'Excess weight increases risk' },
                { icon: '👶', title: 'Childhood Infections', desc: 'Frequent respiratory infections early in life' }
            ],
            bloodSugarRanges: [
                { category: 'Peak Flow (Green Zone)', range: '80-100% of personal best', cls: 'good' },
                { category: 'Peak Flow (Yellow Zone)', range: '50-80% of personal best', cls: 'warn' },
                { category: 'Peak Flow (Red Zone)', range: 'Below 50% of personal best', cls: 'bad' }
            ],
            complications: [
                'Permanent airway narrowing (remodeling)',
                'Frequent hospitalizations',
                'Side effects from long-term medication',
                'Sleep disruption and fatigue',
                'Reduced ability to exercise',
                'Severe asthma attacks (status asthmaticus)'
            ],
            management: [
                'Identify and avoid your triggers',
                'Use controller medications daily as prescribed',
                'Keep a rescue inhaler accessible at all times',
                'Follow your asthma action plan',
                'Monitor symptoms and peak flow readings',
                'Get an annual flu vaccination',
                'Exercise regularly with proper warm-up',
                'Keep indoor air clean (use air purifiers)',
                'Regular checkups with your pulmonologist'
            ],
            emergencyWarning: 'Seek emergency help if: your rescue inhaler doesn\'t relieve symptoms, you can barely speak due to breathlessness, lips or fingernails turn blue, or your peak flow reading is in the red zone.',
            faqs: [
                { q: 'Can asthma go away?', a: 'Children may outgrow asthma, but it can return later in life. In adults, asthma is typically a lifelong condition that can be well-controlled with proper treatment.' },
                { q: 'Can I exercise with asthma?', a: 'Absolutely! Regular exercise strengthens your lungs. Warm up properly, use your inhaler before if prescribed, and choose activities like swimming or walking that are easier on airways.' },
                { q: 'What is an asthma action plan?', a: 'A written plan from your doctor that outlines your daily medications, how to handle worsening symptoms, and when to seek emergency care. Everyone with asthma should have one.' }
            ]
        },
        obesity: {
            title: 'Obesity',
            subtitle: 'A complex, chronic disease involving excessive body fat that increases the risk of many other health problems. It\'s influenced by genetics, behavior, environment, and metabolism.',
            stats: [
                { value: '1B+', label: 'People Worldwide' },
                { value: '2.8M', label: 'Deaths/Year' },
                { value: '3x', label: 'Rise Since 1975' }
            ],
            types: [
                { name: 'Class I Obesity', cls: 'type1', desc: 'BMI 30-34.9. Moderate health risk. Often manageable with lifestyle changes.' },
                { name: 'Class II Obesity', cls: 'type2', desc: 'BMI 35-39.9. High health risk. May require medical intervention alongside lifestyle changes.' },
                { name: 'Class III (Morbid) Obesity', cls: 'gestational', desc: 'BMI 40+. Very high health risk. May benefit from surgical options in addition to other treatments.' }
            ],
            symptoms: [
                'BMI of 30 or higher',
                'Difficulty with physical activity',
                'Shortness of breath',
                'Excessive sweating',
                'Joint and back pain',
                'Fatigue and low energy',
                'Sleep apnea and snoring',
                'Low self-esteem and depression'
            ],
            riskFactors: [
                { icon: '🍔', title: 'Poor Diet', desc: 'High-calorie, processed food consumption' },
                { icon: '🛋️', title: 'Sedentary Lifestyle', desc: 'Lack of regular physical activity' },
                { icon: '🧬', title: 'Genetics', desc: 'Family history influences fat storage' },
                { icon: '😰', title: 'Stress/Emotions', desc: 'Emotional eating and comfort food' },
                { icon: '💊', title: 'Medications', desc: 'Some drugs cause weight gain' },
                { icon: '😴', title: 'Poor Sleep', desc: 'Sleep deprivation increases hunger hormones' }
            ],
            bloodSugarRanges: [
                { category: 'Underweight', range: 'BMI below 18.5', cls: 'warn' },
                { category: 'Normal Weight', range: 'BMI 18.5 – 24.9', cls: 'good' },
                { category: 'Overweight', range: 'BMI 25 – 29.9', cls: 'warn' },
                { category: 'Obese (Class I)', range: 'BMI 30 – 34.9', cls: 'bad' },
                { category: 'Obese (Class II)', range: 'BMI 35 – 39.9', cls: 'bad' },
                { category: 'Obese (Class III)', range: 'BMI 40+', cls: 'bad' }
            ],
            complications: [
                'Type 2 diabetes',
                'Heart disease and high blood pressure',
                'Stroke',
                'Sleep apnea',
                'Osteoarthritis',
                'Certain cancers',
                'Fatty liver disease',
                'Depression and anxiety'
            ],
            management: [
                'Set realistic weight loss goals (0.5-1 kg/week)',
                'Create a calorie deficit through diet and exercise',
                'Eat more whole foods, vegetables, and lean protein',
                'Practice portion control and mindful eating',
                'Exercise at least 300 minutes per week for weight loss',
                'Get 7-9 hours of sleep nightly',
                'Keep a food and activity journal',
                'Seek support (nutritionist, support group)',
                'Consider medical interventions if lifestyle changes aren\'t enough'
            ],
            emergencyWarning: 'Seek medical help if you experience severe chest pain, difficulty breathing at rest, sudden severe headache, or signs of a blood clot (leg swelling, pain, warmth).',
            faqs: [
                { q: 'Is obesity just about willpower?', a: 'No. Obesity is a complex disease influenced by genetics, hormones, environment, and social factors. It\'s not simply a matter of eating less and moving more.' },
                { q: 'How much weight loss makes a difference?', a: 'Even losing 5-10% of your body weight can significantly improve blood pressure, blood sugar, and cholesterol levels.' },
                { q: 'Is BMI the best way to measure obesity?', a: 'BMI is a useful screening tool but doesn\'t account for muscle mass, bone density, or fat distribution. Waist circumference and body composition tests can provide more insight.' }
            ]
        },
        anemia: {
            title: 'Anemia',
            subtitle: 'A condition where you lack enough healthy red blood cells to carry adequate oxygen to your body\'s tissues. It can make you feel tired and weak.',
            stats: [
                { value: '1.7B', label: 'People Affected' },
                { value: '30%', label: 'Of World Pop.' },
                { value: '#1', label: 'Blood Disorder' }
            ],
            types: [
                { name: 'Iron-Deficiency Anemia', cls: 'type1', desc: 'The most common type. Caused by insufficient iron, which is needed to make hemoglobin.' },
                { name: 'Vitamin B12/Folate Deficiency', cls: 'type2', desc: 'The body needs B12 and folate to produce healthy red blood cells. Common in vegetarians and elderly.' },
                { name: 'Sickle Cell Anemia', cls: 'gestational', desc: 'An inherited form where red blood cells become sickle-shaped, blocking blood flow and breaking down prematurely.' }
            ],
            symptoms: [
                'Fatigue and weakness',
                'Pale or yellowish skin',
                'Shortness of breath',
                'Dizziness or lightheadedness',
                'Cold hands and feet',
                'Rapid or irregular heartbeat',
                'Brittle nails',
                'Unusual cravings (ice, dirt — pica)',
                'Headaches'
            ],
            riskFactors: [
                { icon: '🍽️', title: 'Poor Diet', desc: 'Low intake of iron, B12, or folate' },
                { icon: '🤰', title: 'Pregnancy', desc: 'Increased blood volume demands more iron' },
                { icon: '🩸', title: 'Heavy Periods', desc: 'Menstrual blood loss depletes iron' },
                { icon: '🧬', title: 'Chronic Disease', desc: 'Cancer, kidney disease, or autoimmune conditions' },
                { icon: '👨‍👩‍👧', title: 'Family History', desc: 'Inherited anemias like sickle cell' },
                { icon: '🥬', title: 'Vegetarian Diet', desc: 'Without proper iron/B12 supplementation' }
            ],
            bloodSugarRanges: [
                { category: 'Normal Hemoglobin (Men)', range: '13.5 – 17.5 g/dL', cls: 'good' },
                { category: 'Normal Hemoglobin (Women)', range: '12.0 – 15.5 g/dL', cls: 'good' },
                { category: 'Mild Anemia', range: '10 – 12 g/dL', cls: 'warn' },
                { category: 'Moderate Anemia', range: '7 – 10 g/dL', cls: 'bad' },
                { category: 'Severe Anemia', range: 'Below 7 g/dL', cls: 'bad' }
            ],
            complications: [
                'Severe fatigue and inability to perform daily tasks',
                'Heart problems (enlarged heart, heart failure)',
                'Pregnancy complications',
                'Weakened immune system',
                'Developmental delays in children',
                'Depression'
            ],
            management: [
                'Eat iron-rich foods (red meat, spinach, lentils)',
                'Pair iron-rich foods with vitamin C for better absorption',
                'Take prescribed iron or B12 supplements',
                'Avoid tea/coffee during meals (blocks iron absorption)',
                'Get regular blood tests to monitor levels',
                'Cook in cast-iron pots (adds iron to food)',
                'Include folate-rich foods (beans, citrus, dark greens)',
                'Address underlying causes with your doctor'
            ],
            emergencyWarning: 'Seek immediate care if you experience rapid heartbeat, severe dizziness, fainting, chest pain, or extreme shortness of breath — these may indicate severe anemia requiring urgent treatment.',
            faqs: [
                { q: 'Can anemia be cured?', a: 'Many forms of anemia are treatable and can be resolved with proper supplementation and dietary changes. Inherited forms like sickle cell require ongoing management.' },
                { q: 'How long does it take to recover?', a: 'Iron-deficiency anemia typically improves within 2-3 weeks of starting supplements, but it takes 2-3 months to fully restore iron stores.' },
                { q: 'Do vegetarians always get anemia?', a: 'Not necessarily. Vegetarians can get enough iron from plant sources (lentils, spinach, fortified cereals) combined with vitamin C. B12 supplementation is recommended.' }
            ]
        },
        arthritis: {
            title: 'Arthritis',
            subtitle: 'Inflammation of one or more joints, causing pain, stiffness, and swelling. There are over 100 types, with osteoarthritis and rheumatoid arthritis being the most common.',
            stats: [
                { value: '350M+', label: 'People Affected' },
                { value: '100+', label: 'Types Exist' },
                { value: '#1', label: 'Disability Cause' }
            ],
            types: [
                { name: 'Osteoarthritis', cls: 'type1', desc: 'The most common type. Caused by wear and tear of joint cartilage over time. Common in knees, hips, and hands.' },
                { name: 'Rheumatoid Arthritis', cls: 'type2', desc: 'An autoimmune disease where the immune system attacks joint lining. Affects joints symmetrically.' },
                { name: 'Gout', cls: 'gestational', desc: 'Caused by uric acid crystal buildup in joints. Often affects the big toe. Triggered by diet and genetics.' }
            ],
            symptoms: [
                'Joint pain and tenderness',
                'Joint stiffness, especially in the morning',
                'Swelling around joints',
                'Reduced range of motion',
                'Redness and warmth around joints',
                'Fatigue',
                'Joint deformity (in advanced cases)',
                'Crackling or grinding sensation in joints'
            ],
            riskFactors: [
                { icon: '🎂', title: 'Age', desc: 'Risk increases significantly after 50' },
                { icon: '♀️', title: 'Gender', desc: 'Women are more likely to develop RA' },
                { icon: '⚖️', title: 'Obesity', desc: 'Extra weight stresses joints' },
                { icon: '🏋️', title: 'Joint Injuries', desc: 'Previous injuries increase osteoarthritis risk' },
                { icon: '👨‍👩‍👧', title: 'Family History', desc: 'Genetic predisposition to certain types' },
                { icon: '🚬', title: 'Smoking', desc: 'Increases risk of rheumatoid arthritis' }
            ],
            bloodSugarRanges: [
                { category: 'Normal CRP', range: 'Below 3 mg/L', cls: 'good' },
                { category: 'Elevated CRP (Inflammation)', range: '3 – 10 mg/L', cls: 'warn' },
                { category: 'High CRP', range: 'Above 10 mg/L', cls: 'bad' },
                { category: 'Normal Uric Acid', range: '3.4 – 7.0 mg/dL', cls: 'good' },
                { category: 'High Uric Acid (Gout risk)', range: 'Above 7.0 mg/dL', cls: 'bad' }
            ],
            complications: [
                'Chronic pain and disability',
                'Joint destruction and deformity',
                'Reduced mobility and independence',
                'Heart disease (with RA)',
                'Osteoporosis (from medications)',
                'Depression and anxiety'
            ],
            management: [
                'Stay physically active with low-impact exercises',
                'Maintain a healthy weight to reduce joint stress',
                'Apply hot/cold therapy for pain relief',
                'Take anti-inflammatory medications as prescribed',
                'Use assistive devices when needed',
                'Eat anti-inflammatory foods (fish, ginger, turmeric)',
                'Get adequate rest and protect your joints',
                'Consider physical therapy for flexibility',
                'Regular checkups with your rheumatologist'
            ],
            emergencyWarning: 'Seek medical attention if you experience sudden, severe joint swelling, joint that is hot and red, inability to move a joint, or fever accompanying joint pain.',
            faqs: [
                { q: 'Can arthritis be prevented?', a: 'You can\'t always prevent arthritis, but you can reduce risk by maintaining a healthy weight, staying active, protecting joints from injury, and not smoking.' },
                { q: 'Is cracking joints bad?', a: 'Occasional cracking of joints is generally harmless. However, if it\'s accompanied by pain or swelling, consult a doctor.' },
                { q: 'What is the best exercise for arthritis?', a: 'Low-impact activities like swimming, water aerobics, cycling, yoga, and walking are excellent. They strengthen muscles around joints without excessive stress.' }
            ]
        },
        anxiety: {
            title: 'Anxiety & Depression',
            subtitle: 'Mental health conditions affecting mood, thoughts, and behavior. Anxiety involves excessive worry and fear, while depression involves persistent sadness and loss of interest.',
            stats: [
                { value: '280M+', label: 'With Depression' },
                { value: '301M+', label: 'With Anxiety' },
                { value: '#1', label: 'Disability Cause' }
            ],
            types: [
                { name: 'Generalized Anxiety Disorder', cls: 'type1', desc: 'Persistent, excessive worry about everyday things that is difficult to control.' },
                { name: 'Major Depressive Disorder', cls: 'type2', desc: 'Persistent feelings of sadness, hopelessness, and loss of interest lasting 2+ weeks.' },
                { name: 'Panic Disorder', cls: 'gestational', desc: 'Recurrent unexpected panic attacks with intense fear and physical symptoms.' }
            ],
            symptoms: [
                'Persistent sadness or empty feeling',
                'Excessive worrying or restlessness',
                'Loss of interest in activities you once enjoyed',
                'Sleep disturbances (insomnia or oversleeping)',
                'Changes in appetite or weight',
                'Fatigue and decreased energy',
                'Difficulty concentrating or making decisions',
                'Feelings of worthlessness or guilt',
                'Physical symptoms (headaches, stomach issues)',
                'Social withdrawal and isolation'
            ],
            riskFactors: [
                { icon: '🧬', title: 'Genetics', desc: 'Family history of mental health conditions' },
                { icon: '😰', title: 'Trauma', desc: 'Childhood abuse, loss, or traumatic events' },
                { icon: '💊', title: 'Substance Use', desc: 'Alcohol and drug abuse' },
                { icon: '🩺', title: 'Chronic Illness', desc: 'Living with ongoing health conditions' },
                { icon: '😔', title: 'Loneliness', desc: 'Social isolation and lack of support' },
                { icon: '⚡', title: 'Life Stressors', desc: 'Financial, work, or relationship problems' }
            ],
            bloodSugarRanges: [
                { category: 'PHQ-9 (Minimal)', range: '0 – 4 score', cls: 'good' },
                { category: 'PHQ-9 (Mild)', range: '5 – 9 score', cls: 'warn' },
                { category: 'PHQ-9 (Moderate)', range: '10 – 14 score', cls: 'warn' },
                { category: 'PHQ-9 (Severe)', range: '15+ score', cls: 'bad' },
                { category: 'GAD-7 (Normal)', range: '0 – 4 score', cls: 'good' },
                { category: 'GAD-7 (Moderate Anxiety)', range: '10 – 14 score', cls: 'warn' },
                { category: 'GAD-7 (Severe Anxiety)', range: '15+ score', cls: 'bad' }
            ],
            complications: [
                'Substance abuse',
                'Social isolation',
                'Relationship difficulties',
                'Work or school problems',
                'Physical health deterioration',
                'Self-harm or suicidal thoughts',
                'Chronic pain conditions'
            ],
            management: [
                'Seek professional help (therapist or psychiatrist)',
                'Practice mindfulness and meditation daily',
                'Exercise regularly — it boosts mood-lifting chemicals',
                'Maintain a regular sleep schedule',
                'Stay connected with supportive people',
                'Limit alcohol and caffeine intake',
                'Practice deep breathing and grounding techniques',
                'Keep a mood and thought journal',
                'Take prescribed medications consistently',
                'Set small, achievable daily goals',
                'Spend time in nature regularly',
                'Learn to say no and set healthy boundaries'
            ],
            emergencyWarning: 'If you or someone you know is having thoughts of self-harm or suicide, please reach out immediately to a crisis helpline, go to the nearest emergency room, or call emergency services. You are not alone.',
            faqs: [
                { q: 'Is anxiety/depression my fault?', a: 'Absolutely not. These are medical conditions caused by brain chemistry, genetics, and life circumstances. They are not a sign of weakness and are very treatable.' },
                { q: 'How long does treatment take?', a: 'It varies. Some people feel better within weeks of starting therapy or medication. Full recovery may take months. Ongoing management is key to preventing relapse.' },
                { q: 'Can exercise really help?', a: 'Yes! Regular exercise releases endorphins and serotonin, reduces stress hormones, improves sleep, and boosts self-esteem. Even 20-30 minutes of walking can make a difference.' },
                { q: 'Should I tell people about my condition?', a: 'Sharing with trusted friends, family, or support groups can provide comfort and understanding. You don\'t have to tell everyone — share with those who you feel safe with.' }
            ]
        }
    };

    // ==================== VITAL CONFIGS ====================
    const vitalConfigs = {
        bp: {
            title: 'Blood Pressure',
            fields: [
                { id: 'bpSystolic', label: 'Systolic (top)', placeholder: 'e.g. 120', type: 'number' },
                { id: 'bpDiastolic', label: 'Diastolic (bottom)', placeholder: 'e.g. 80', type: 'number' }
            ],
            evaluate: (vals) => {
                const sys = parseInt(vals.bpSystolic);
                const dia = parseInt(vals.bpDiastolic);
                if (sys < 120 && dia < 80) return { display: `${sys} / ${dia}`, status: 'Normal', cls: 'good' };
                if (sys < 130 && dia < 80) return { display: `${sys} / ${dia}`, status: 'Elevated', cls: 'warning' };
                if (sys < 140 || dia < 90) return { display: `${sys} / ${dia}`, status: 'High (Stage 1)', cls: 'warning' };
                return { display: `${sys} / ${dia}`, status: 'High (Stage 2)', cls: 'danger' };
            }
        },
        hr: {
            title: 'Heart Rate',
            fields: [
                { id: 'hrInput', label: 'Beats per Minute', placeholder: 'e.g. 72', type: 'number' }
            ],
            evaluate: (vals) => {
                const hr = parseInt(vals.hrInput);
                if (hr >= 60 && hr <= 100) return { display: `${hr}`, status: 'Normal', cls: 'good' };
                if (hr < 60) return { display: `${hr}`, status: 'Low', cls: 'warning' };
                return { display: `${hr}`, status: 'High', cls: 'danger' };
            }
        },
        sugar: {
            title: 'Blood Sugar',
            fields: [
                { id: 'sugarInput', label: 'Level (mg/dL)', placeholder: 'e.g. 100', type: 'number' }
            ],
            evaluate: (vals) => {
                const s = parseInt(vals.sugarInput);
                if (s < 100) return { display: `${s}`, status: 'Normal', cls: 'good' };
                if (s < 126) return { display: `${s}`, status: 'Pre-diabetic', cls: 'warning' };
                return { display: `${s}`, status: 'High', cls: 'danger' };
            }
        },
        temp: {
            title: 'Temperature',
            fields: [
                { id: 'tempInput', label: 'Temperature (°C)', placeholder: 'e.g. 36.6', type: 'number', step: '0.1' }
            ],
            evaluate: (vals) => {
                const t = parseFloat(vals.tempInput);
                if (t >= 36.1 && t <= 37.2) return { display: t.toFixed(1), status: 'Normal', cls: 'good' };
                if (t > 37.2 && t <= 38) return { display: t.toFixed(1), status: 'Low Fever', cls: 'warning' };
                if (t > 38) return { display: t.toFixed(1), status: 'Fever', cls: 'danger' };
                return { display: t.toFixed(1), status: 'Low', cls: 'warning' };
            }
        },
        oxygen: {
            title: 'Oxygen Level',
            fields: [
                { id: 'oxygenInput', label: 'SpO2 (%)', placeholder: 'e.g. 98', type: 'number' }
            ],
            evaluate: (vals) => {
                const o = parseInt(vals.oxygenInput);
                if (o >= 95) return { display: `${o}`, status: 'Normal', cls: 'good' };
                if (o >= 90) return { display: `${o}`, status: 'Low', cls: 'warning' };
                return { display: `${o}`, status: 'Critical', cls: 'danger' };
            }
        },
        bmi: {
            title: 'BMI Calculator',
            fields: [
                { id: 'bmiWeight', label: 'Weight (kg)', placeholder: 'e.g. 65', type: 'number' },
                { id: 'bmiHeight', label: 'Height (cm)', placeholder: 'e.g. 170', type: 'number' }
            ],
            evaluate: (vals) => {
                const w = parseFloat(vals.bmiWeight);
                const h = parseFloat(vals.bmiHeight) / 100;
                const bmi = (w / (h * h)).toFixed(1);
                if (bmi < 18.5) return { display: bmi, status: 'Underweight', cls: 'warning' };
                if (bmi < 25) return { display: bmi, status: 'Normal', cls: 'good' };
                if (bmi < 30) return { display: bmi, status: 'Overweight', cls: 'warning' };
                return { display: bmi, status: 'Obese', cls: 'danger' };
            }
        }
    };

    // ==================== INITIALIZATION ====================
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        loadFromStorage();
        startSplash();
        updateStatusTime();
        setInterval(updateStatusTime, 60000);
        renderDailyTip();
        renderSymptoms();
        loadRecommendations('diabetes');
        loadTodaySummary();
    }

    // ==================== LOCAL STORAGE ====================
    function saveToStorage(key, value) {
        try {
            localStorage.setItem('tiba360_' + key, JSON.stringify(value));
        } catch (e) {
            console.warn('Storage error:', e);
        }
    }

    function getFromStorage(key) {
        try {
            const val = localStorage.getItem('tiba360_' + key);
            return val ? JSON.parse(val) : null;
        } catch (e) {
            return null;
        }
    }

    function loadFromStorage() {
        const profile = getFromStorage('profile');
        if (profile) {
            state.profile = profile;
        }
        const water = getFromStorage('water_' + getTodayKey());
        if (water !== null) state.waterIntake = water;

        const steps = getFromStorage('steps_' + getTodayKey());
        if (steps !== null) state.steps = steps;

        const calories = getFromStorage('calories_' + getTodayKey());
        if (calories !== null) state.calories = calories;

        const meals = getFromStorage('meals_' + getTodayKey());
        if (meals) state.mealLog = meals;

        const dark = getFromStorage('darkMode');
        if (dark) {
            state.darkMode = true;
            document.body.classList.add('dark-mode');
            const toggle = document.getElementById('darkModeToggle');
            if (toggle) toggle.checked = true;
        }
    }

    function getTodayKey() {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    // ==================== SPLASH SCREEN ====================
    function startSplash() {
        const profile = getFromStorage('profile');
        const hasOnboarded = getFromStorage('onboarded');
        const hasRole = getFromStorage('userRole');
        const isLoggedIn = getFromStorage('loggedIn');

        setTimeout(() => {
            document.getElementById('splashScreen').classList.add('hidden');
            if (profile && isLoggedIn) {
                // Logged in — go straight to app
                showApp(profile);
            } else if (profile && !isLoggedIn) {
                // Has account but not logged in — show login
                showScreen('loginRoleScreen');
            } else if (hasRole) {
                // Started signup but didn't complete — go back to setup
                if (hasRole === 'doctor') showScreen('docProfileSetupScreen');
                else if (hasRole === 'caregiver') showScreen('cgProfileSetupScreen');
                else showScreen('profileSetupScreen');
            } else if (hasOnboarded) {
                showScreen('roleSelectionScreen');
            } else {
                showScreen('onboardingScreen');
            }
        }, 2500);
    }

    function showScreen(id) {
        document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
        document.getElementById(id).classList.remove('hidden');
    }
    window.showScreen = showScreen;

    function showApp(profile) {
        document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
        const role = getFromStorage('userRole') || 'patient';
        state.userRole = role;

        if (role === 'doctor') {
            document.getElementById('doctorShell').classList.remove('hidden');
            if (profile) updateDocProfileDisplay(profile);
            updateDocGreeting();
            updateDocStatusTime();
            initDocPatients();
            renderDocConversations();
        } else if (role === 'caregiver') {
            document.getElementById('caregiverShell').classList.remove('hidden');
            if (profile) updateCgProfileDisplay(profile);
            updateCgGreeting();
            updateCgStatusTime();
            renderCgConversations();
            initCgDashboard();
        } else {
            document.getElementById('appShell').classList.remove('hidden');
            if (profile) updateProfileDisplay(profile);
            updateGreeting();
            setTodayDate();
            updateHealthScore();
            initGlucoseGauge();
            drawGlucoseChart();
            initFoodDiary();
        }
    }

    // ==================== ONBOARDING ====================
    window.nextSlide = function () {
        state.currentSlide++;
        if (state.currentSlide >= 3) {
            finishOnboarding();
            return;
        }
        updateSlides();
    };

    window.skipOnboarding = function () {
        finishOnboarding();
    };

    function finishOnboarding() {
        saveToStorage('onboarded', true);
        showScreen('roleSelectionScreen');
    }

    // ==================== ROLE SELECTION ====================
    window.selectRole = function (role) {
        saveToStorage('userRole', role);
        state.userRole = role;
        if (role === 'doctor') {
            showScreen('docProfileSetupScreen');
        } else if (role === 'caregiver') {
            showScreen('cgProfileSetupScreen');
        } else {
            showScreen('profileSetupScreen');
        }
        showToast('Role set: ' + role.charAt(0).toUpperCase() + role.slice(1));
    };

    // ==================== LOGIN ====================
    window.goToLoginRoleSelect = function () {
        showScreen('loginRoleScreen');
    };

    window.goToSignupRoleSelect = function () {
        showScreen('roleSelectionScreen');
    };

    window.selectLoginRole = function (role) {
        const savedRole = getFromStorage('userRole');
        const profile = getFromStorage('profile');

        // Check if there's an account for this role
        if (!profile || savedRole !== role) {
            showToast('No ' + role + ' account found. Please sign up first.', 'error');
            return;
        }

        if (role === 'patient') showScreen('loginPatientScreen');
        else if (role === 'doctor') showScreen('loginDoctorScreen');
        else if (role === 'caregiver') showScreen('loginCaregiverScreen');
    };

    window.loginUser = function (e, role) {
        e.preventDefault();
        const profile = getFromStorage('profile');
        const savedPass = getFromStorage('password');
        const savedRole = getFromStorage('userRole');

        if (!profile || savedRole !== role) {
            showToast('No account found for this role', 'error');
            return;
        }

        let inputName, inputPass;

        if (role === 'patient') {
            inputName = document.getElementById('loginPatientName').value.trim();
            inputPass = document.getElementById('loginPatientPass').value;
            if (inputName.toLowerCase() !== profile.name.toLowerCase()) {
                showToast('Name does not match', 'error');
                return;
            }
        } else if (role === 'doctor') {
            inputName = document.getElementById('loginDocLicense').value.trim();
            inputPass = document.getElementById('loginDocPass').value;
            if (inputName.toLowerCase() !== (profile.license || '').toLowerCase()) {
                showToast('License number does not match', 'error');
                return;
            }
        } else if (role === 'caregiver') {
            inputName = document.getElementById('loginCgName').value.trim();
            inputPass = document.getElementById('loginCgPass').value;
            if (inputName.toLowerCase() !== profile.name.toLowerCase()) {
                showToast('Name does not match', 'error');
                return;
            }
        }

        if (inputPass !== savedPass) {
            showToast('Incorrect password', 'error');
            return;
        }

        // Success — set logged in
        saveToStorage('loggedIn', true);
        state.profile = profile;
        state.userRole = role;
        showApp(profile);
        showToast('Welcome back, ' + profile.name.split(' ')[0] + '!');
    };

    window.togglePasswordVisibility = function (btn) {
        const input = btn.parentElement.querySelector('input[type="password"], input[type="text"]');
        const icon = btn.querySelector('.material-icons-round');
        if (input.type === 'password') {
            input.type = 'text';
            icon.textContent = 'visibility';
        } else {
            input.type = 'password';
            icon.textContent = 'visibility_off';
        }
    };

    // Patient Logout
    window.patientLogout = function () {
        if (confirm('Are you sure you want to logout?')) {
            saveToStorage('loggedIn', false);
            showToast('Logged out');
            setTimeout(() => location.reload(), 1000);
        }
    };

    function updateSlides() {
        document.querySelectorAll('.onboarding-slide').forEach(slide => {
            slide.classList.remove('active');
            if (parseInt(slide.dataset.slide) === state.currentSlide) {
                slide.classList.add('active');
            }
        });
        document.querySelectorAll('.onboarding-dots .dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === state.currentSlide);
        });
        const btn = document.querySelector('.btn-next');
        if (state.currentSlide === 2) {
            btn.textContent = 'Get Started';
        }
    }

    // ==================== PROFILE SETUP (PATIENT) ====================
    window.saveProfile = function (e) {
        e.preventDefault();
        const pass = document.getElementById('signupPatientPass').value;
        const passConfirm = document.getElementById('signupPatientPassConfirm').value;
        if (pass !== passConfirm) { showToast('Passwords do not match', 'error'); return; }

        const name = document.getElementById('userName').value.trim();
        const age = document.getElementById('userAge').value;
        const gender = document.querySelector('input[name="gender"]:checked')?.value || 'female';
        const height = document.getElementById('userHeight').value;
        const weight = document.getElementById('userWeight').value;
        const emergency = document.getElementById('emergencyContact').value;

        const conditions = [];
        document.querySelectorAll('#conditionChips input:checked').forEach(cb => {
            conditions.push(cb.value);
        });

        const profile = { name, age, gender, height, weight, emergency, conditions };
        saveToStorage('profile', profile);
        saveToStorage('password', pass);
        saveToStorage('loggedIn', true);
        state.profile = profile;
        showApp(profile);
        showToast('Account created! Welcome to Tiba360');
    };

    // ==================== PROFILE SETUP (DOCTOR) ====================
    window.saveDocProfile = function (e) {
        e.preventDefault();
        const pass = document.getElementById('signupDocPass').value;
        const passConfirm = document.getElementById('signupDocPassConfirm').value;
        if (pass !== passConfirm) { showToast('Passwords do not match', 'error'); return; }

        const name = document.getElementById('docSetupName').value.trim();
        const gender = document.querySelector('input[name="docGender"]:checked')?.value || 'female';
        const specialty = document.getElementById('docSpecialty').value;
        const license = document.getElementById('docLicense').value.trim();
        const hospital = document.getElementById('docHospital').value.trim();
        const years = document.getElementById('docYears').value;
        const phone = document.getElementById('docPhone').value.trim();
        const email = document.getElementById('docEmail').value.trim();
        const bio = document.getElementById('docBio').value.trim();

        const profile = { name, gender, specialty, license, hospital, years, phone, email, bio };
        saveToStorage('profile', profile);
        saveToStorage('password', pass);
        saveToStorage('loggedIn', true);
        state.profile = profile;
        showApp(profile);
        showToast('Welcome, Dr. ' + name.split(' ')[0] + '!');
    };

    // ==================== PROFILE SETUP (CAREGIVER) ====================
    window.saveCgProfile = function (e) {
        e.preventDefault();
        const pass = document.getElementById('signupCgPass').value;
        const passConfirm = document.getElementById('signupCgPassConfirm').value;
        if (pass !== passConfirm) { showToast('Passwords do not match', 'error'); return; }

        const name = document.getElementById('cgSetupName').value.trim();
        const age = document.getElementById('cgSetupAge').value;
        const gender = document.querySelector('input[name="cgGender"]:checked')?.value || 'female';
        const phone = document.getElementById('cgSetupPhone').value.trim();
        const patientName = document.getElementById('cgPatientSetupName').value.trim();
        const patientAge = document.getElementById('cgPatientAge').value;
        const relationship = document.getElementById('cgRelationship').value;
        const doctorName = document.getElementById('cgDoctorName').value.trim();
        const emergency = document.getElementById('cgEmergencyContact').value.trim();

        const conditions = [];
        document.querySelectorAll('#cgConditionChips input:checked').forEach(cb => {
            conditions.push(cb.value);
        });

        const profile = { name, age, gender, phone, patientName, patientAge, relationship, conditions, doctorName, emergency };
        saveToStorage('profile', profile);
        saveToStorage('password', pass);
        saveToStorage('loggedIn', true);
        state.profile = profile;
        showApp(profile);
        showToast('Welcome, ' + name.split(' ')[0] + '! Caregiving is a gift \ud83d\udc9c');
    };

    function updateProfileDisplay(profile) {
        const firstName = profile.name.split(' ')[0];
        document.getElementById('displayName').textContent = firstName;
        document.getElementById('profileName').textContent = profile.name;
        document.getElementById('profileDetails').textContent =
            `${profile.age} years • ${profile.gender.charAt(0).toUpperCase() + profile.gender.slice(1)}`;
        document.getElementById('pHeight').textContent = profile.height ? `${profile.height} cm` : '--';
        document.getElementById('pWeight').textContent = profile.weight ? `${profile.weight} kg` : '--';

        if (profile.height && profile.weight) {
            const h = profile.height / 100;
            const bmi = (profile.weight / (h * h)).toFixed(1);
            document.getElementById('pBMI').textContent = bmi;
            document.getElementById('bmiValue').textContent = bmi;
        }

        if (profile.emergency) {
            const sosLink = document.getElementById('sosEmergencyContact');
            if (sosLink) sosLink.href = 'tel:' + profile.emergency;
        }
    }

    // ==================== NAVIGATION ====================
    window.navigateTo = function (page) {
        const screenMap = {
            home: 'homeScreen',
            vitals: 'vitalsScreen',
            symptomChecker: 'symptomCheckerScreen',
            recommendations: 'recommendationsScreen',
            mood: 'moodScreen',
            medications: 'medicationsScreen',
            water: 'waterScreen',
            sleep: 'sleepScreen',
            journal: 'journalScreen',
            notifications: 'notificationsScreen',
            profile: 'profileScreen',
            steps: 'stepsScreen',
            calories: 'caloriesScreen',
            calendar: 'calendarScreen',
            messages: 'messagesScreen',
            analysis: 'analysisScreen'
        };

        const screenId = screenMap[page];
        if (!screenId) return;

        state.pageHistory.push(state.currentPage);
        state.currentPage = page;

        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');

        // Scroll to top
        const pageScroll = document.querySelector('#' + screenId + ' .page-scroll');
        if (pageScroll) pageScroll.scrollTop = 0;

        // Update bottom nav active state
        updateBottomNav(page);

        if (page === 'calendar') initCalendar();
        if (page === 'messages') renderConversations();
        if (page === 'analysis') refreshAnalysis();
    };

    window.goBack = function () {
        const prev = state.pageHistory.pop();
        if (prev) {
            state.currentPage = prev;
            const screenMap = {
                home: 'homeScreen',
                vitals: 'vitalsScreen',
                symptomChecker: 'symptomCheckerScreen',
                recommendations: 'recommendationsScreen',
                mood: 'moodScreen',
                medications: 'medicationsScreen',
                water: 'waterScreen',
                sleep: 'sleepScreen',
                journal: 'journalScreen',
                notifications: 'notificationsScreen',
                profile: 'profileScreen',
                steps: 'stepsScreen',
                calories: 'caloriesScreen',
                calendar: 'calendarScreen',
                messages: 'messagesScreen',
                analysis: 'analysisScreen'
            };
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            const screenId = screenMap[prev];
            if (screenId) document.getElementById(screenId).classList.add('active');
            updateBottomNav(prev);
        }
    };

    window.switchTab = function (tab, el) {
        state.pageHistory = [];
        state.currentPage = tab;
        const screenMap = {
            home: 'homeScreen',
            vitals: 'vitalsScreen',
            analysis: 'analysisScreen',
            messages: 'messagesScreen',
            calendar: 'calendarScreen',
            recommendations: 'recommendationsScreen',
            journal: 'journalScreen',
            profile: 'profileScreen'
        };
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        const screenId = screenMap[tab];
        if (screenId) document.getElementById(screenId).classList.add('active');

        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        if (el) el.classList.add('active');

        if (tab === 'calendar') initCalendar();
        if (tab === 'messages') renderConversations();
        if (tab === 'analysis') refreshAnalysis();
    };

    function updateBottomNav(page) {
        const tabPages = ['home', 'analysis', 'messages', 'recommendations', 'profile'];
        document.querySelectorAll('.nav-item').forEach((btn, idx) => {
            btn.classList.toggle('active', tabPages[idx] === page);
        });

        if (page === 'calendar') initCalendar();
    }

    // ==================== STATUS BAR & GREETING ====================
    function updateStatusTime() {
        const now = new Date();
        const h = now.getHours();
        const m = String(now.getMinutes()).padStart(2, '0');
        const ampm = h >= 12 ? 'PM' : 'AM';
        const h12 = h % 12 || 12;
        document.getElementById('statusTime').textContent = `${h12}:${m} ${ampm}`;
    }

    function updateGreeting() {
        const h = new Date().getHours();
        let greeting = 'Good Evening,';
        if (h < 12) greeting = 'Good Morning,';
        else if (h < 17) greeting = 'Good Afternoon,';
        document.getElementById('greeting').textContent = greeting;
    }

    function setTodayDate() {
        const options = { weekday: 'short', month: 'short', day: 'numeric' };
        document.getElementById('todayDate').textContent = new Date().toLocaleDateString('en-US', options);
    }

    // ==================== HEALTH SCORE ====================
    function updateHealthScore() {
        let score = 70; // Base score

        // Water bonus
        score += Math.min(state.waterIntake, 8) * 1.5;
        // Steps bonus
        score += Math.min(state.steps / 10000, 1) * 5;
        // Sleep bonus (check if logged)
        const sleepData = getFromStorage('sleep_' + getTodayKey());
        if (sleepData) {
            score += sleepData.hours >= 7 ? 5 : 2;
        }
        // Mood bonus
        const moodData = getFromStorage('mood_' + getTodayKey());
        if (moodData && (moodData.mood === 'great' || moodData.mood === 'good')) {
            score += 3;
        }

        score = Math.min(Math.round(score), 100);

        const scoreEl = document.getElementById('healthScore');
        const fillEl = document.getElementById('scoreFill');
        const msgEl = document.getElementById('scoreMessage');

        if (scoreEl) scoreEl.textContent = score;

        // SVG circle animation
        if (fillEl) {
            const circumference = 2 * Math.PI * 52;
            const offset = circumference - (score / 100) * circumference;
            fillEl.style.strokeDasharray = circumference;
            fillEl.style.strokeDashoffset = offset;
        }

        // Message
        if (msgEl) {
            if (score >= 85) msgEl.textContent = "You're doing great! Keep up the healthy habits.";
            else if (score >= 70) msgEl.textContent = "Good progress! A little more effort will make a big difference.";
            else if (score >= 50) msgEl.textContent = "Room for improvement. Focus on hydration and activity.";
            else msgEl.textContent = "Let's get back on track! Start with small healthy steps.";
        }
    }

    // ==================== TODAY'S SUMMARY ====================
    function loadTodaySummary() {
        updateWaterDisplay();
        updateStepsDisplay();
        updateCaloriesDisplay();

        const sleepData = getFromStorage('sleep_' + getTodayKey());
        if (sleepData) {
            document.getElementById('sleepHours').textContent = sleepData.hours;
            const pct = Math.min((sleepData.hours / 8) * 100, 100);
            document.getElementById('sleepProgress').style.width = pct + '%';
        }
    }

    // ==================== GLUCOSE GAUGE & TREND ====================
    const glucoseDataSets = {
        daily: [
            { day: '6AM', value: 82 },
            { day: '9AM', value: 118 },
            { day: '12PM', value: 135 },
            { day: '3PM', value: 98 },
            { day: '6PM', value: 142 },
            { day: '9PM', value: 105 },
            { day: 'Now', value: 95 }
        ],
        weekly: [
            { day: 'Mon', value: 88 },
            { day: 'Tue', value: 102 },
            { day: 'Wed', value: 95 },
            { day: 'Thu', value: 138 },
            { day: 'Fri', value: 72 },
            { day: 'Sat', value: 110 },
            { day: 'Sun', value: 95 }
        ],
        monthly: [
            { day: 'Wk1', value: 96 },
            { day: 'Wk2', value: 108 },
            { day: 'Wk3', value: 92 },
            { day: 'Wk4', value: 118 }
        ]
    };

    let currentGlucosePeriod = 'weekly';
    const glucoseHistory = glucoseDataSets.weekly;

    function initGlucoseGauge() {
        const stored = getFromStorage('latestGlucose');
        const glucoseVal = stored ? stored : glucoseHistory[glucoseHistory.length - 1].value;
        updateGauge(glucoseVal);
        updateGlucoseAlert(glucoseVal);

        // Set alert date
        const alertDateEl = document.getElementById('alertDate');
        if (alertDateEl) {
            const options = { weekday: 'short', month: 'short', day: 'numeric' };
            alertDateEl.textContent = new Date().toLocaleDateString('en-US', options);
        }
    }

    function updateGauge(value) {
        const needle = document.getElementById('gaugeNeedle');
        const valueEl = document.getElementById('glucoseValue');
        const statusEl = document.getElementById('glucoseStatus');

        if (valueEl) valueEl.textContent = value;

        // Map glucose 40-250 to angle -90 to 90
        const minG = 40, maxG = 250;
        const clamped = Math.max(minG, Math.min(maxG, value));
        const angle = ((clamped - minG) / (maxG - minG)) * 180 - 90;

        if (needle) {
            needle.style.transition = 'transform 1s ease';
            needle.setAttribute('transform', `rotate(${angle}, 130, 140)`);
        }

        // Update status text and dot
        if (statusEl) {
            let label, dotClass;
            if (value < 70) {
                label = 'Low — Consider having a snack';
                dotClass = 'low';
            } else if (value <= 140) {
                label = 'Normal Range';
                dotClass = 'normal';
            } else {
                label = 'High — Monitor closely';
                dotClass = 'high';
            }
            statusEl.innerHTML = `<span class="status-dot ${dotClass}"></span><span>${label}</span>`;
        }
    }

    function updateGlucoseAlert(value) {
        const banner = document.getElementById('healthAlertBanner');
        const icon = document.getElementById('alertIcon');
        const title = document.getElementById('alertTitle');
        const msg = document.getElementById('alertMessage');

        if (!banner) return;

        banner.classList.remove('alert-warning', 'alert-danger');

        if (value < 70) {
            banner.classList.add('alert-danger');
            if (icon) icon.textContent = 'warning';
            if (title) title.textContent = 'Low Blood Glucose';
            if (msg) msg.textContent = 'Your glucose is below normal. Eat something with sugar and recheck in 15 minutes.';
        } else if (value > 140) {
            banner.classList.add('alert-warning');
            if (icon) icon.textContent = 'report_problem';
            if (title) title.textContent = 'Elevated Blood Glucose';
            if (msg) msg.textContent = 'Your glucose is above the normal range. Stay hydrated and avoid sugary foods.';
        } else {
            if (icon) icon.textContent = 'check_circle';
            if (title) title.textContent = 'Blood Glucose Normal';
            if (msg) msg.textContent = 'Your latest reading is within the healthy range. Keep it up!';
        }
    }

    window.dismissAlert = function () {
        const banner = document.getElementById('healthAlertBanner');
        if (banner) {
            banner.style.opacity = '0';
            banner.style.transform = 'translateY(-10px)';
            setTimeout(() => { banner.style.display = 'none'; }, 300);
        }
    };

    const periodTitles = {
        daily: 'Glucose Trend (Today)',
        weekly: 'Glucose Trend (7 Days)',
        monthly: 'Glucose Trend (4 Weeks)'
    };

    window.switchGlucosePeriod = function (period, btn) {
        currentGlucosePeriod = period;

        // Update active tab
        document.querySelectorAll('.trend-period-tab').forEach(t => t.classList.remove('active'));
        if (btn) btn.classList.add('active');

        // Update title
        const titleEl = document.getElementById('trendTitleText');
        if (titleEl) titleEl.textContent = periodTitles[period] || 'Glucose Trend';

        // Redraw
        drawGlucoseChart(period);
    };

    function drawGlucoseChart(period) {
        period = period || currentGlucosePeriod;
        const canvas = document.getElementById('glucoseChart');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        // Hi-DPI support
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        canvas.style.width = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
        ctx.scale(dpr, dpr);

        const W = rect.width;
        const H = rect.height;
        const padding = { top: 15, right: 15, bottom: 28, left: 10 };
        const chartW = W - padding.left - padding.right;
        const chartH = H - padding.top - padding.bottom;

        const data = glucoseDataSets[period] || glucoseDataSets.weekly;
        const minY = 40, maxY = 200;

        function yPos(val) {
            return padding.top + chartH - ((val - minY) / (maxY - minY)) * chartH;
        }
        function xPos(i) {
            return padding.left + (i / (data.length - 1)) * chartW;
        }

        ctx.clearRect(0, 0, W, H);

        // Draw threshold lines
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1;

        // High threshold (140)
        ctx.strokeStyle = 'rgba(255,152,0,0.35)';
        ctx.beginPath();
        ctx.moveTo(padding.left, yPos(140));
        ctx.lineTo(W - padding.right, yPos(140));
        ctx.stroke();

        // Low threshold (70)
        ctx.strokeStyle = 'rgba(255,107,107,0.35)';
        ctx.beginPath();
        ctx.moveTo(padding.left, yPos(70));
        ctx.lineTo(W - padding.right, yPos(70));
        ctx.stroke();

        ctx.setLineDash([]);

        // Draw gradient fill under curve
        ctx.beginPath();
        ctx.moveTo(xPos(0), yPos(data[0].value));
        for (let i = 1; i < data.length; i++) {
            const cx = (xPos(i - 1) + xPos(i)) / 2;
            ctx.quadraticCurveTo(xPos(i - 1), yPos(data[i - 1].value), cx, (yPos(data[i - 1].value) + yPos(data[i].value)) / 2);
        }
        ctx.quadraticCurveTo(xPos(data.length - 2), yPos(data[data.length - 2].value), xPos(data.length - 1), yPos(data[data.length - 1].value));
        ctx.lineTo(xPos(data.length - 1), H - padding.bottom);
        ctx.lineTo(xPos(0), H - padding.bottom);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(0, padding.top, 0, H - padding.bottom);
        gradient.addColorStop(0, 'rgba(10,110,92,0.2)');
        gradient.addColorStop(1, 'rgba(10,110,92,0.02)');
        ctx.fillStyle = gradient;
        ctx.fill();

        // Draw the line
        ctx.beginPath();
        ctx.moveTo(xPos(0), yPos(data[0].value));
        for (let i = 1; i < data.length; i++) {
            const cx = (xPos(i - 1) + xPos(i)) / 2;
            ctx.quadraticCurveTo(xPos(i - 1), yPos(data[i - 1].value), cx, (yPos(data[i - 1].value) + yPos(data[i].value)) / 2);
        }
        ctx.quadraticCurveTo(xPos(data.length - 2), yPos(data[data.length - 2].value), xPos(data.length - 1), yPos(data[data.length - 1].value));
        ctx.strokeStyle = '#0A6E5C';
        ctx.lineWidth = 2.5;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.stroke();

        // Draw data points
        data.forEach((d, i) => {
            const x = xPos(i);
            const y = yPos(d.value);
            let color = '#4CAF50';
            if (d.value < 70) color = '#FF6B6B';
            else if (d.value > 140) color = '#FF9800';

            // Outer glow
            ctx.beginPath();
            ctx.arc(x, y, 6, 0, Math.PI * 2);
            ctx.fillStyle = color + '33';
            ctx.fill();

            // Inner dot
            ctx.beginPath();
            ctx.arc(x, y, 3.5, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Day label
            ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim() || '#6B7280';
            ctx.font = '500 10px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(d.day, x, H - padding.bottom + 14);

            // Value label
            ctx.fillStyle = color;
            ctx.font = '700 10px Inter, sans-serif';
            ctx.fillText(d.value, x, y - 10);
        });

        // Update stats
        const values = data.map(d => d.value);
        const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
        const min = Math.min(...values);
        const max = Math.max(...values);
        const inRange = Math.round((values.filter(v => v >= 70 && v <= 140).length / values.length) * 100);

        const avgEl = document.getElementById('avgGlucose');
        const minEl = document.getElementById('minGlucose');
        const maxEl = document.getElementById('maxGlucose');
        const rangeEl = document.getElementById('inRangePercent');

        if (avgEl) avgEl.textContent = avg;
        if (minEl) minEl.textContent = min;
        if (maxEl) maxEl.textContent = max;
        if (rangeEl) rangeEl.textContent = inRange + '%';
    }

    // ==================== HEALTH CALENDAR ====================
    let calYear = new Date().getFullYear();
    let calMonth = new Date().getMonth();
    let calSelectedDay = null;

    // Simulated daily glucose readings for the current and past months
    function generateGlucoseData() {
        const data = {};
        const now = new Date();
        // Generate random but consistent data for past 90 days
        for (let i = 90; i >= 0; i--) {
            const d = new Date(now);
            d.setDate(d.getDate() - i);
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
            // Seed from date for consistency
            const seed = d.getDate() * 7 + d.getMonth() * 13 + d.getFullYear();
            const base = 70 + (seed % 80);
            const avg = Math.round(base + (Math.sin(i * 0.5) * 20));
            const mn = Math.max(55, avg - 10 - (seed % 12));
            const mx = Math.min(200, avg + 10 + (seed % 15));
            data[key] = { avg: Math.max(55, Math.min(190, avg)), min: mn, max: mx };
        }
        return data;
    }

    const calGlucoseData = generateGlucoseData();

    // Upcoming appointments data
    let appointmentsData = [
        { date: '2026-02-26', time: '09:00 AM', title: 'Dr. Wanjiku — General Checkup', desc: 'Nairobi Medical Centre, Room 204' },
        { date: '2026-02-28', time: '02:30 PM', title: 'Lab Work — Blood Panel', desc: 'PathCare Diagnostics, Main Branch' },
        { date: '2026-03-05', time: '10:00 AM', title: 'Dr. Ochieng — Diabetes Follow-up', desc: 'Kenyatta Hospital, Diabetes Clinic' },
        { date: '2026-03-12', time: '11:30 AM', title: 'Nutritionist — Diet Review', desc: 'Tiba Wellness Centre, 3rd Floor' },
        { date: '2026-03-20', time: '08:00 AM', title: 'Dr. Amina — Eye Examination', desc: 'Eye Care Kenya, Westlands' },
        { date: '2026-04-02', time: '03:00 PM', title: 'Dr. Wanjiku — Follow-up', desc: 'Nairobi Medical Centre, Room 204' }
    ];

    // Load saved appointments from storage
    const savedAppts = getFromStorage('appointments');
    if (savedAppts && Array.isArray(savedAppts)) {
        appointmentsData = savedAppts;
    }

    function initCalendar() {
        renderCalendar();
        renderAppointments();
    }

    function renderCalendar() {
        const grid = document.getElementById('calGrid');
        const titleEl = document.getElementById('calMonthTitle');
        if (!grid || !titleEl) return;

        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        titleEl.textContent = `${months[calMonth]} ${calYear}`;

        const firstDay = new Date(calYear, calMonth, 1).getDay();
        const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
        const today = new Date();

        let html = '';

        // Empty cells for days before start
        for (let i = 0; i < firstDay; i++) {
            html += '<div class=\"cal-cell empty\"></div>';
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const key = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const reading = calGlucoseData[key];
            const isToday = (day === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear());
            const isSelected = (calSelectedDay === day);

            let glucoseClass = '';
            let readingHtml = '';

            if (reading) {
                if (reading.avg < 70) glucoseClass = 'glucose-low';
                else if (reading.avg > 140) glucoseClass = 'glucose-high';
                else glucoseClass = 'glucose-normal';
                readingHtml = `<span class=\"cal-cell-reading\">${reading.avg}</span>`;
            }

            const todayClass = isToday ? ' today' : '';
            const selectedClass = isSelected ? ' selected' : '';

            html += `<div class=\"cal-cell${todayClass}${selectedClass} ${glucoseClass}\" onclick=\"selectCalDay(${day})\">
                <span class=\"cal-cell-day\">${day}</span>
                ${readingHtml}
            </div>`;
        }

        grid.innerHTML = html;
    }

    window.changeCalMonth = function (dir) {
        calMonth += dir;
        if (calMonth > 11) { calMonth = 0; calYear++; }
        if (calMonth < 0) { calMonth = 11; calYear--; }
        calSelectedDay = null;
        document.getElementById('calDayDetail').style.display = 'none';
        renderCalendar();
        renderAppointments();
    };

    window.selectCalDay = function (day) {
        calSelectedDay = day;
        renderCalendar();

        const key = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const reading = calGlucoseData[key];
        const detailSection = document.getElementById('calDayDetail');

        if (reading) {
            detailSection.style.display = '';

            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            document.getElementById('calDetailDate').textContent = `${months[calMonth]} ${day}, ${calYear}`;
            document.getElementById('calDetailAvg').textContent = reading.avg;
            document.getElementById('calDetailMin').textContent = reading.min;
            document.getElementById('calDetailMax').textContent = reading.max;

            const statusEl = document.getElementById('calDetailStatus');
            if (reading.avg < 70) {
                statusEl.textContent = 'Low';
                statusEl.style.color = '#FF6B6B';
            } else if (reading.avg > 140) {
                statusEl.textContent = 'High';
                statusEl.style.color = '#FF9800';
            } else {
                statusEl.textContent = 'Normal';
                statusEl.style.color = '#4CAF50';
            }
        } else {
            detailSection.style.display = 'none';
        }
    };

    function renderAppointments() {
        const list = document.getElementById('appointmentsList');
        if (!list) return;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Filter appointments for current month or upcoming
        const upcoming = appointmentsData.filter(a => {
            const d = new Date(a.date);
            return d >= today;
        }).sort((a, b) => new Date(a.date) - new Date(b.date));

        if (upcoming.length === 0) {
            list.innerHTML = `<div class=\"empty-appointments\">
                <span class=\"material-icons-round\">event_available</span>
                <p>No upcoming appointments</p>
            </div>`;
            return;
        }

        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        list.innerHTML = upcoming.map(a => {
            const d = new Date(a.date);
            const dayNum = d.getDate();
            const mon = months[d.getMonth()];
            const isThisMonth = (d.getMonth() === calMonth && d.getFullYear() === calYear);

            return `<div class=\"appointment-card${isThisMonth ? '' : ' past'}\">
                <div class=\"appt-date-badge\">
                    <span class=\"appt-day\">${dayNum}</span>
                    <span class=\"appt-month\">${mon}</span>
                </div>
                <div class=\"appt-info\">
                    <h4>${a.title}</h4>
                    <p>${a.desc}</p>
                </div>
                <div class=\"appt-time\">
                    <span class=\"material-icons-round\">schedule</span>
                    ${a.time}
                </div>
            </div>`;
        }).join('');
    }

    window.openAddAppointment = function () {
        // Set default date to today
        const today = new Date();
        const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
        const apptDateEl = document.getElementById('apptDate');
        if (apptDateEl) apptDateEl.value = dateStr;

        // Clear previous values
        const titleEl = document.getElementById('apptTitle');
        const descEl = document.getElementById('apptDesc');
        const timeEl = document.getElementById('apptTime');
        if (titleEl) titleEl.value = '';
        if (descEl) descEl.value = '';
        if (timeEl) timeEl.value = '09:00';

        document.getElementById('apptModal').classList.remove('hidden');
    };

    window.saveAppointment = function () {
        const title = document.getElementById('apptTitle').value.trim();
        const desc = document.getElementById('apptDesc').value.trim();
        const date = document.getElementById('apptDate').value;
        const timeRaw = document.getElementById('apptTime').value;

        if (!title) {
            showToast('Please enter an appointment title', 'warning');
            return;
        }
        if (!date) {
            showToast('Please select a date', 'warning');
            return;
        }

        // Format time to 12-hour
        let timeFormatted = '09:00 AM';
        if (timeRaw) {
            const [hh, mm] = timeRaw.split(':');
            const h = parseInt(hh);
            const ampm = h >= 12 ? 'PM' : 'AM';
            const h12 = h % 12 || 12;
            timeFormatted = `${String(h12).padStart(2, '0')}:${mm} ${ampm}`;
        }

        appointmentsData.push({
            date: date,
            time: timeFormatted,
            title: title,
            desc: desc || 'No location specified'
        });

        // Save to localStorage
        saveToStorage('appointments', appointmentsData);

        closeModal('apptModal');
        renderAppointments();
        showToast('Appointment added successfully!');
    };

    // ==================== DAILY TIP ====================
    function renderDailyTip() {
        const dayIndex = new Date().getDate() % healthTips.length;
        document.getElementById('tipText').textContent = healthTips[dayIndex];
    }

    window.shareTip = function () {
        const tip = document.getElementById('tipText').textContent;
        if (navigator.share) {
            navigator.share({ title: 'Health Tip from Tiba360', text: tip }).catch(() => { });
        } else {
            navigator.clipboard.writeText('💡 Health Tip: ' + tip).then(() => {
                showToast('Tip copied to clipboard!');
            }).catch(() => {
                showToast('Could not share tip');
            });
        }
    };

    // ==================== REMINDER ACTIONS ====================
    window.markDone = function (el) {
        const card = el.closest('.reminder-card');
        card.style.opacity = '0.5';
        el.innerHTML = '<span class="material-icons-round" style="color:#4CAF50">check_circle</span>';
        el.disabled = true;
        showToast('Marked as done!');
    };

    // ==================== SYMPTOM CHECKER ====================
    function renderSymptoms(filter = 'all', search = '') {
        const grid = document.getElementById('symptomsGrid');
        if (!grid) return;

        let symptoms = symptomsData;
        if (filter !== 'all') {
            symptoms = symptoms.filter(s => s.area === filter);
        }
        if (search) {
            const q = search.toLowerCase();
            symptoms = symptoms.filter(s => s.name.toLowerCase().includes(q));
        }

        grid.innerHTML = symptoms.map(s => `
            <button class="symptom-chip ${state.selectedSymptoms.includes(s.name) ? 'selected' : ''}"
                    onclick="toggleSymptom('${s.name}', this)">
                <span>${s.icon}</span>
                <span>${s.name}</span>
            </button>
        `).join('');
    }

    window.filterSymptoms = function (value) {
        const activeArea = document.querySelector('.area-tab.active');
        const area = activeArea ? activeArea.textContent.toLowerCase() : 'all';
        renderSymptoms(area, value);
    };

    window.filterBodyArea = function (area, el) {
        document.querySelectorAll('.area-tab').forEach(t => t.classList.remove('active'));
        el.classList.add('active');
        const search = document.getElementById('symptomSearch').value;
        renderSymptoms(area, search);
    };

    window.toggleSymptom = function (name, el) {
        const idx = state.selectedSymptoms.indexOf(name);
        if (idx === -1) {
            state.selectedSymptoms.push(name);
            el.classList.add('selected');
        } else {
            state.selectedSymptoms.splice(idx, 1);
            el.classList.remove('selected');
        }
        updateSelectedSymptoms();
    };

    function updateSelectedSymptoms() {
        const count = state.selectedSymptoms.length;
        document.getElementById('symptomCount').textContent = count;

        const chipsContainer = document.getElementById('selectedChips');
        chipsContainer.innerHTML = state.selectedSymptoms.map(s =>
            `<span class="selected-chip">${s} <button onclick="removeSymptom('${s}')">&times;</button></span>`
        ).join('');

        const severitySection = document.getElementById('severitySection');
        const analyzeBtn = document.getElementById('analyzeBtn');

        if (count > 0) {
            severitySection.classList.remove('hidden');
            analyzeBtn.disabled = false;
        } else {
            severitySection.classList.add('hidden');
            analyzeBtn.disabled = true;
        }
    }

    window.removeSymptom = function (name) {
        state.selectedSymptoms = state.selectedSymptoms.filter(s => s !== name);
        updateSelectedSymptoms();
        renderSymptoms();
    };

    window.setSeverity = function (level, el) {
        state.symptomSeverity = level;
        document.querySelectorAll('.severity-btn').forEach(b => b.classList.remove('active'));
        el.classList.add('active');
    };

    window.analyzeSymptoms = function () {
        const symptoms = state.selectedSymptoms.map(s => s.toLowerCase());

        // Determine condition category
        let category = 'default';
        if (symptoms.some(s => s.includes('headache') || s.includes('fever') || s.includes('fatigue'))) {
            category = 'headache_fever_fatigue';
        } else if (symptoms.some(s => s.includes('chest') || s.includes('breath') || s.includes('palpitation'))) {
            category = 'chest_pain_shortness';
        } else if (symptoms.some(s => s.includes('nausea') || s.includes('stomach') || s.includes('vomit') || s.includes('diarrhea'))) {
            category = 'stomach_nausea';
        }

        const result = conditionsDB[category];

        // Render conditions
        const conditionsList = document.getElementById('conditionsList');
        conditionsList.innerHTML = result.conditions.map(c => `
            <div class="condition-item">
                <div class="condition-info">
                    <h4>${c.name}</h4>
                    <span class="condition-severity">${c.severity}</span>
                </div>
                <div class="condition-probability">
                    <div class="prob-bar">
                        <div class="prob-fill" style="width:${c.probability}%"></div>
                    </div>
                    <span>${c.probability}% match</span>
                </div>
            </div>
        `).join('');

        // Render actions
        const actionsList = document.getElementById('actionsList');
        actionsList.innerHTML = result.actions.map(a => `
            <div class="action-item">
                <span class="material-icons-round">arrow_right</span>
                <span>${a}</span>
            </div>
        `).join('');

        document.getElementById('symptomResults').classList.remove('hidden');
        document.getElementById('symptomResults').scrollIntoView({ behavior: 'smooth' });

        // Save to history
        const entry = {
            date: new Date().toISOString(),
            symptoms: state.selectedSymptoms,
            severity: state.symptomSeverity,
            duration: document.getElementById('symptomDuration').value,
            result: category
        };
        const history = getFromStorage('symptomHistory') || [];
        history.unshift(entry);
        saveToStorage('symptomHistory', history.slice(0, 20));
    };

    window.getRecommendationsForCondition = function () {
        // Navigate to recommendations with a relevant condition
        const symptoms = state.selectedSymptoms.map(s => s.toLowerCase()).join(' ');
        let condition = 'general';
        if (symptoms.includes('sugar') || symptoms.includes('thirst')) condition = 'diabetes';
        else if (symptoms.includes('chest') || symptoms.includes('palpitation')) condition = 'heart_disease';
        else if (symptoms.includes('breath') || symptoms.includes('wheez')) condition = 'asthma';
        else if (symptoms.includes('anxiety') || symptoms.includes('insomnia')) condition = 'anxiety';

        navigateTo('recommendations');
        selectCondition(condition);
    };

    // ==================== VITALS ====================
    window.openVitalModal = function (type) {
        state.currentVitalType = type;
        const config = vitalConfigs[type];
        if (!config) return;

        document.getElementById('vitalModalTitle').textContent = config.title;

        const body = document.getElementById('vitalModalBody');
        body.innerHTML = config.fields.map(f => `
            <div class="form-group">
                <label>${f.label}</label>
                <input type="${f.type}" id="${f.id}" placeholder="${f.placeholder}" 
                       class="modal-input" ${f.step ? 'step="' + f.step + '"' : ''}>
            </div>
        `).join('');

        // Pre-fill from profile for BMI
        if (type === 'bmi' && state.profile) {
            const wInput = document.getElementById('bmiWeight');
            const hInput = document.getElementById('bmiHeight');
            if (wInput && state.profile.weight) wInput.value = state.profile.weight;
            if (hInput && state.profile.height) hInput.value = state.profile.height;
        }

        document.getElementById('vitalModal').classList.remove('hidden');
    };

    window.saveVital = function () {
        const type = state.currentVitalType;
        const config = vitalConfigs[type];
        if (!config) return;

        // Gather values
        const vals = {};
        let allFilled = true;
        config.fields.forEach(f => {
            const input = document.getElementById(f.id);
            if (!input || !input.value) allFilled = false;
            else vals[f.id] = input.value;
        });

        if (!allFilled) {
            showToast('Please fill in all fields', 'warning');
            return;
        }

        const result = config.evaluate(vals);

        // Update display
        const valueMap = {
            bp: 'bpValue', hr: 'hrValue', sugar: 'sugarValue',
            temp: 'tempValue', oxygen: 'oxygenValue', bmi: 'bmiValue'
        };
        const statusMap = {
            bp: 'bpStatus', hr: 'hrStatus', sugar: 'sugarStatus',
            temp: 'tempStatus', oxygen: 'oxygenStatus', bmi: 'bmiStatus'
        };

        document.getElementById(valueMap[type]).textContent = result.display;
        const statusEl = document.getElementById(statusMap[type]);
        statusEl.textContent = result.status;
        statusEl.className = 'vital-status ' + result.cls;

        // Save to history
        const historyEntry = {
            type,
            title: config.title,
            value: result.display,
            status: result.status,
            cls: result.cls,
            date: new Date().toISOString()
        };
        const vitalsHistory = getFromStorage('vitalsHistory') || [];
        vitalsHistory.unshift(historyEntry);
        saveToStorage('vitalsHistory', vitalsHistory.slice(0, 50));
        renderVitalsHistory();

        closeModal('vitalModal');
        showToast(`${config.title} saved: ${result.display} (${result.status})`);
        updateHealthScore();
    };

    function renderVitalsHistory() {
        const container = document.getElementById('vitalsHistory');
        const history = getFromStorage('vitalsHistory') || [];

        if (history.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <span class="material-icons-round">timeline</span>
                    <p>No vitals logged yet. Tap a vital above to start tracking.</p>
                </div>`;
            return;
        }

        container.innerHTML = history.slice(0, 10).map(entry => {
            const date = new Date(entry.date);
            const timeStr = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
            const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            return `
                <div class="history-item">
                    <div class="history-icon ${entry.cls}">
                        <span class="material-icons-round">monitor_heart</span>
                    </div>
                    <div class="history-info">
                        <h4>${entry.title}</h4>
                        <p>${entry.value} — <span class="${entry.cls}">${entry.status}</span></p>
                    </div>
                    <div class="history-time">
                        <span>${timeStr}</span>
                        <small>${dateStr}</small>
                    </div>
                </div>`;
        }).join('');
    }

    // ==================== RECOMMENDATIONS ====================
    window.selectCondition = function (condition, el) {
        state.selectedCondition = condition;
        document.querySelectorAll('.condition-pill').forEach(p => p.classList.remove('active'));
        if (el) {
            el.classList.add('active');
        } else {
            // Find the button by condition name
            document.querySelectorAll('.condition-pill').forEach(p => {
                if (p.textContent.trim().toLowerCase().includes(condition.replace('_', ' '))) {
                    p.classList.add('active');
                }
            });
        }
        state.recTab = 'eat';
        document.querySelectorAll('.rec-tab').forEach(t => t.classList.remove('active'));
        document.querySelector('.rec-tab')?.classList.add('active');
        loadRecommendations(condition);
    };

    window.switchRecTab = function (tab, el) {
        state.recTab = tab;
        document.querySelectorAll('.rec-tab').forEach(t => t.classList.remove('active'));
        el.classList.add('active');
        renderFoodList();
    };

    function loadRecommendations(condition) {
        const data = recommendationsDB[condition] || recommendationsDB.general;
        renderFoodList(data);
        renderMealPlan(data);
        renderExerciseList(data);
        renderWeeklyPlan(data);
    }

    function renderFoodList(data) {
        if (!data) data = recommendationsDB[state.selectedCondition] || recommendationsDB.general;
        const foodList = document.getElementById('foodList');
        const items = state.recTab === 'eat' ? data.eat : data.avoid;
        const isAvoid = state.recTab === 'avoid';

        foodList.innerHTML = items.map(item => `
            <div class="food-item ${isAvoid ? 'avoid' : 'eat'}">
                <span class="food-icon">${item.icon}</span>
                <div class="food-info">
                    <h4>${item.name}</h4>
                    <p>${item.desc}</p>
                </div>
                ${isAvoid ? '<span class="material-icons-round avoid-icon">block</span>' : '<span class="material-icons-round eat-icon">check_circle</span>'}
            </div>
        `).join('');
    }

    function renderMealPlan(data) {
        const container = document.getElementById('mealPlan');
        const meals = data.meals;
        container.innerHTML = `
            <div class="meal-item"><span class="meal-time">🌅 Breakfast</span><p>${meals.breakfast}</p></div>
            <div class="meal-item"><span class="meal-time">☀️ Lunch</span><p>${meals.lunch}</p></div>
            <div class="meal-item"><span class="meal-time">🌙 Dinner</span><p>${meals.dinner}</p></div>
            <div class="meal-item"><span class="meal-time">🍎 Snack</span><p>${meals.snack}</p></div>
        `;
    }

    function renderExerciseList(data) {
        const container = document.getElementById('exerciseList');
        container.innerHTML = data.exercises.map(ex => `
            <div class="exercise-item">
                <span class="exercise-icon">${ex.icon}</span>
                <div class="exercise-info">
                    <h4>${ex.name}</h4>
                    <div class="exercise-meta">
                        <span><span class="material-icons-round">schedule</span> ${ex.duration}</span>
                        <span><span class="material-icons-round">speed</span> ${ex.intensity}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function renderWeeklyPlan(data) {
        const container = document.getElementById('weeklyPlan');
        const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
        container.innerHTML = data.weeklyPlan.map(d => `
            <div class="weekly-day ${d.day === today ? 'today' : ''}">
                <span class="day-name">${d.day}</span>
                <span class="day-activity">${d.activity}</span>
            </div>
        `).join('');
    }

    // ==================== FOOD DIARY & DIET SCORE ====================
    function getDiaryKey() {
        const d = new Date();
        return 'foodDiary_' + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function getFoodDiary() {
        return getFromStorage(getDiaryKey()) || [];
    }

    function saveFoodDiary(diary) {
        saveToStorage(getDiaryKey(), diary);
    }

    function classifyFood(foodName) {
        const condition = state.selectedCondition || 'general';
        const data = recommendationsDB[condition] || recommendationsDB.general;
        const lower = foodName.toLowerCase().trim();

        // Check eat list
        for (const item of data.eat) {
            const keywords = item.name.toLowerCase().split(/[\s&,\/]+/);
            for (const kw of keywords) {
                if (kw.length > 2 && lower.includes(kw)) return { status: 'approved', reason: `Good for ${condition}`, icon: item.icon };
            }
            if (item.desc) {
                const descWords = item.desc.toLowerCase().split(/[\s,—]+/);
                for (const dw of descWords) {
                    if (dw.length > 3 && lower.includes(dw)) return { status: 'approved', reason: `Good for ${condition}`, icon: item.icon };
                }
            }
        }

        // Check avoid list
        for (const item of data.avoid) {
            const keywords = item.name.toLowerCase().split(/[\s&,\/]+/);
            for (const kw of keywords) {
                if (kw.length > 2 && lower.includes(kw)) return { status: 'not-approved', reason: `Avoid with ${condition}`, icon: item.icon };
            }
            if (item.desc) {
                const descWords = item.desc.toLowerCase().split(/[\s,—]+/);
                for (const dw of descWords) {
                    if (dw.length > 3 && lower.includes(dw)) return { status: 'not-approved', reason: `Avoid with ${condition}`, icon: item.icon };
                }
            }
        }

        // Common healthy foods (generic)
        const healthyGeneric = ['salad', 'vegetable', 'fruit', 'water', 'egg', 'avocado', 'tomato', 'carrot', 'broccoli', 'spinach', 'apple', 'banana', 'orange', 'grapes', 'mango', 'pineapple', 'watermelon', 'cucumber', 'lettuce', 'cabbage', 'yogurt', 'milk', 'cheese', 'chicken', 'fish', 'rice', 'beans', 'lentils', 'peas', 'corn', 'potato', 'sweet potato'];
        const unhealthyGeneric = ['soda', 'candy', 'cake', 'donut', 'pizza', 'burger', 'fries', 'ice cream', 'chocolate', 'cookie', 'chips', 'bacon', 'sausage', 'hot dog', 'fried', 'beer', 'wine', 'vodka', 'whiskey', 'rum'];

        for (const h of healthyGeneric) {
            if (lower.includes(h)) return { status: 'approved', reason: 'Generally healthy choice', icon: '✅' };
        }
        for (const u of unhealthyGeneric) {
            if (lower.includes(u)) return { status: 'not-approved', reason: 'Generally unhealthy choice', icon: '⚠️' };
        }

        return { status: 'neutral', reason: 'Not in our database — eat in moderation', icon: '🍽️' };
    }

    window.addFoodDiaryItem = function () {
        const input = document.getElementById('foodDiaryInput');
        const name = input.value.trim();
        if (!name) return;

        const diary = getFoodDiary();
        const classification = classifyFood(name);

        diary.push({
            name: name,
            status: classification.status,
            reason: classification.reason,
            icon: classification.icon,
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        });

        saveFoodDiary(diary);
        input.value = '';
        renderFoodDiary();
        updateDietScore();

        // Scroll to the diet score card so the user sees the impact
        const scoreCard = document.querySelector('.diet-score-card');
        if (scoreCard) scoreCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.removeFoodDiaryItem = function (index) {
        const diary = getFoodDiary();
        diary.splice(index, 1);
        saveFoodDiary(diary);
        renderFoodDiary();
        updateDietScore();
    };

    function renderFoodDiary() {
        const diary = getFoodDiary();
        const list = document.getElementById('foodDiaryList');
        if (!list) return;

        if (diary.length === 0) {
            list.innerHTML = `
                <div class="diary-empty">
                    <span class="material-icons-round">restaurant</span>
                    <p>No foods logged today.<br>Start adding what you've eaten!</p>
                </div>`;
            return;
        }

        list.innerHTML = diary.map((item, i) => `
            <div class="diary-food-item ${item.status}">
                <span class="diary-food-icon">${item.icon}</span>
                <div class="diary-food-info">
                    <h4>${item.name}</h4>
                    <p>${item.reason} · ${item.time}</p>
                </div>
                <span class="diary-food-badge ${item.status === 'approved' ? 'approved-badge' : item.status === 'not-approved' ? 'not-approved-badge' : 'neutral-badge'}">
                    <span class="material-icons-round">${item.status === 'approved' ? 'check_circle' : item.status === 'not-approved' ? 'cancel' : 'help_outline'}</span>
                    ${item.status === 'approved' ? 'Approved' : item.status === 'not-approved' ? 'Not Approved' : 'Moderate'}
                </span>
                <button class="diary-food-remove btn-ghost" onclick="removeFoodDiaryItem(${i})">
                    <span class="material-icons-round">close</span>
                </button>
            </div>
        `).join('');
    }

    function updateDietScore() {
        const diary = getFoodDiary();
        const fillEl = document.getElementById('dietScoreFill');
        const numEl = document.getElementById('dietScoreNum');
        const msgEl = document.getElementById('dietScoreMsg');
        const approvedEl = document.getElementById('dietApprovedCount');
        const notApprovedEl = document.getElementById('dietNotApprovedCount');

        if (!fillEl) return;

        const approved = diary.filter(f => f.status === 'approved').length;
        const notApproved = diary.filter(f => f.status === 'not-approved').length;
        const neutral = diary.filter(f => f.status === 'neutral').length;
        const total = diary.length;

        let score = 0;
        if (total > 0) {
            // approved = +1, neutral = +0.5, not-approved = -1 (penalty)
            const raw = (approved * 1 + neutral * 0.5 + notApproved * -1) / total;
            // Map from [-1, 1] range to [0, 100]
            score = Math.round(((raw + 1) / 2) * 100);
            score = Math.max(0, Math.min(100, score));
        }

        // Update SVG ring (circumference = 2 * PI * 50 = ~314)
        const circumference = 314;
        const offset = circumference - (circumference * score / 100);
        fillEl.style.strokeDashoffset = offset;

        // Color based on score
        if (score >= 75) {
            fillEl.style.stroke = '#4CAF50';
        } else if (score >= 50) {
            fillEl.style.stroke = '#FF9800';
        } else if (total > 0) {
            fillEl.style.stroke = '#F44336';
        } else {
            fillEl.style.stroke = 'var(--primary)';
        }

        numEl.textContent = total > 0 ? score : '—';

        if (total === 0) {
            msgEl.textContent = 'Log foods to see your score';
        } else if (score >= 80) {
            msgEl.textContent = 'Excellent diet choices today!';
        } else if (score >= 60) {
            msgEl.textContent = 'Good job, keep improving!';
        } else if (score >= 40) {
            msgEl.textContent = 'Try to add more healthy foods';
        } else {
            msgEl.textContent = 'Consider healthier alternatives';
        }

        approvedEl.textContent = approved + ' Approved';
        notApprovedEl.textContent = notApproved + ' Not Approved';
    }

    function renderFoodSuggestions() {
        const container = document.getElementById('foodDiarySuggestions');
        if (!container) return;

        const condition = state.selectedCondition || 'general';
        const data = recommendationsDB[condition] || recommendationsDB.general;

        const eatChips = data.eat.slice(0, 4).map(item =>
            `<button class="diary-suggest-chip eat-chip" onclick="quickAddFood('${item.name.replace(/'/g, "\\'")}')">
                ${item.icon} ${item.name}
            </button>`
        );

        const avoidChips = data.avoid.slice(0, 2).map(item =>
            `<button class="diary-suggest-chip avoid-chip" onclick="quickAddFood('${item.name.replace(/'/g, "\\'")}')">
                ${item.icon} ${item.name}
            </button>`
        );

        container.innerHTML = eatChips.concat(avoidChips).join('');
    }

    window.quickAddFood = function (name) {
        document.getElementById('foodDiaryInput').value = name;
        addFoodDiaryItem();
    };

    // Hook into selectCondition to refresh diary suggestions
    const origLoadRecommendations = loadRecommendations;
    loadRecommendations = function (condition) {
        origLoadRecommendations(condition);
        renderFoodSuggestions();
        renderFoodDiary();
        updateDietScore();
    };

    // Initialize diary on first load
    function initFoodDiary() {
        const dateEl = document.getElementById('diaryDateDisplay');
        if (dateEl) {
            dateEl.textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
        }
        renderFoodSuggestions();
        renderFoodDiary();
        updateDietScore();
    }

    // ==================== ANALYSIS TAB ====================
    state.analysisPeriod = 'week';

    window.switchAnalysisPeriod = function (period, el) {
        state.analysisPeriod = period;
        document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
        el.classList.add('active');
        refreshAnalysis();
    };

    window.refreshAnalysis = function () {
        computeHealthScore();
        computeGlucoseAnalysis();
        computeVitalsSummary();
        computeActivityAnalysis();
        computeMoodAnalysis();
        computeSleepAnalysis();
        computeDietAnalysis();
        generateInsights();
    };

    function getDateRange() {
        const now = new Date();
        const period = state.analysisPeriod;
        let days = 7;
        if (period === 'month') days = 30;
        if (period === 'all') days = 365;
        const keys = [];
        for (let i = 0; i < days; i++) {
            const d = new Date(now);
            d.setDate(d.getDate() - i);
            keys.push(d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'));
        }
        return keys;
    }

    function computeHealthScore() {
        let vitalsScore = 50, activityScore = 50, sleepScore = 50, moodScore = 50;
        let hasData = false;

        // Vitals score based on history
        const vitals = getFromStorage('vitalsHistory') || [];
        if (vitals.length > 0) {
            hasData = true;
            let goodCount = 0;
            vitals.forEach(v => {
                if (v.status === 'Normal' || v.status === 'normal') goodCount++;
            });
            vitalsScore = Math.round((goodCount / vitals.length) * 100);
        }

        // Activity score
        const steps = getFromStorage('steps_' + getTodayKey()) || 0;
        const water = getFromStorage('water_' + getTodayKey()) || 0;
        if (steps > 0 || water > 0) {
            hasData = true;
            const stepPct = Math.min(steps / 10000, 1) * 100;
            const waterPct = Math.min(water / 8, 1) * 100;
            activityScore = Math.round((stepPct + waterPct) / 2);
        }

        // Sleep score
        const sleep = getFromStorage('sleep_' + getTodayKey());
        if (sleep) {
            hasData = true;
            const hrs = parseFloat(sleep.hours) || 0;
            const qualityMap = { poor: 25, fair: 50, good: 75, excellent: 100 };
            const qualScore = qualityMap[sleep.quality] || 50;
            const durScore = Math.min(hrs / 8, 1) * 100;
            sleepScore = Math.round((qualScore + durScore) / 2);
        }

        // Mood score
        const moodHistory = getFromStorage('moodHistory') || [];
        if (moodHistory.length > 0) {
            hasData = true;
            const moodValues = { happy: 100, good: 80, okay: 60, sad: 30, angry: 20 };
            const recent = moodHistory.slice(0, 7);
            const total = recent.reduce((s, m) => s + (moodValues[m.mood] || 50), 0);
            moodScore = Math.round(total / recent.length);
        }

        const overall = Math.round((vitalsScore * 0.3 + activityScore * 0.25 + sleepScore * 0.25 + moodScore * 0.2));
        const clampedScore = Math.max(0, Math.min(100, overall));

        // Update ring
        const circumference = 377;
        const offset = circumference - (circumference * clampedScore / 100);
        const fill = document.getElementById('analysisRingFill');
        if (fill) {
            fill.style.strokeDashoffset = offset;
            if (clampedScore >= 75) fill.style.stroke = '#4CAF50';
            else if (clampedScore >= 50) fill.style.stroke = '#FF9800';
            else fill.style.stroke = '#F44336';
        }

        const numEl = document.getElementById('analysisScoreNum');
        if (numEl) numEl.textContent = hasData ? clampedScore : '--';

        const msgEl = document.getElementById('analysisScoreMsg');
        if (msgEl) {
            if (!hasData) msgEl.textContent = 'Start logging data to see your score';
            else if (clampedScore >= 80) msgEl.textContent = 'Excellent! Your health is on track 🎉';
            else if (clampedScore >= 60) msgEl.textContent = 'Good progress. Keep it up! 💪';
            else if (clampedScore >= 40) msgEl.textContent = 'Room for improvement. Stay consistent.';
            else msgEl.textContent = 'Focus on small daily improvements 🌱';
        }

        const bv = document.getElementById('aBreakVitals');
        const ba = document.getElementById('aBreakActivity');
        const bs = document.getElementById('aBreakSleep');
        const bm = document.getElementById('aBreakMood');
        if (bv) bv.textContent = 'Vitals: ' + vitalsScore + '%';
        if (ba) ba.textContent = 'Activity: ' + activityScore + '%';
        if (bs) bs.textContent = 'Sleep: ' + sleepScore + '%';
        if (bm) bm.textContent = 'Mood: ' + moodScore + '%';
    }

    function computeGlucoseAnalysis() {
        const glucoseDaily = (typeof glucoseDataSets !== 'undefined') ? glucoseDataSets.daily : [];
        const values = glucoseDaily.map(d => d.value).filter(v => typeof v === 'number');

        if (values.length === 0) {
            setEl('aGlucoseAvg', '--');
            setEl('aGlucoseMin', '--');
            setEl('aGlucoseMax', '--');
            return;
        }

        const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
        const min = Math.min(...values);
        const max = Math.max(...values);

        setEl('aGlucoseAvg', avg);
        setEl('aGlucoseMin', min);
        setEl('aGlucoseMax', max);

        // Time in range
        const low = values.filter(v => v < 70).length;
        const normal = values.filter(v => v >= 70 && v <= 140).length;
        const high = values.filter(v => v > 140).length;
        const total = values.length;

        const lowPct = Math.round((low / total) * 100);
        const normalPct = Math.round((normal / total) * 100);
        const highPct = 100 - lowPct - normalPct;

        setStyle('aRangeLow', 'width', lowPct + '%');
        setStyle('aRangeNormal', 'width', normalPct + '%');
        setStyle('aRangeHigh', 'width', highPct + '%');
        setEl('aRangeLowPct', lowPct + '%');
        setEl('aRangeNormalPct', normalPct + '%');
        setEl('aRangeHighPct', highPct + '%');

        // Draw mini chart
        drawAnalysisGlucoseChart(glucoseDaily);
    }

    function drawAnalysisGlucoseChart(data) {
        const canvas = document.getElementById('analysisGlucoseChart');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const W = canvas.width = canvas.offsetWidth * 2;
        const H = canvas.height = 320;
        ctx.clearRect(0, 0, W, H);

        if (data.length < 2) return;

        const pad = { t: 20, b: 30, l: 10, r: 10 };
        const vals = data.map(d => d.value);
        const minV = Math.min(...vals) - 10;
        const maxV = Math.max(...vals) + 10;
        const rangeV = maxV - minV || 1;

        const pts = data.map((d, i) => ({
            x: pad.l + (i / (data.length - 1)) * (W - pad.l - pad.r),
            y: pad.t + (1 - (d.value - minV) / rangeV) * (H - pad.t - pad.b),
            v: d.value
        }));

        // Gradient fill
        const grad = ctx.createLinearGradient(0, pad.t, 0, H - pad.b);
        grad.addColorStop(0, 'rgba(10, 110, 92, 0.18)');
        grad.addColorStop(1, 'rgba(10, 110, 92, 0.0)');
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
            const prev = pts[i - 1], curr = pts[i];
            const cpx = (prev.x + curr.x) / 2;
            ctx.bezierCurveTo(cpx, prev.y, cpx, curr.y, curr.x, curr.y);
        }
        ctx.lineTo(pts[pts.length - 1].x, H - pad.b);
        ctx.lineTo(pts[0].x, H - pad.b);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        // Line
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
            const prev = pts[i - 1], curr = pts[i];
            const cpx = (prev.x + curr.x) / 2;
            ctx.bezierCurveTo(cpx, prev.y, cpx, curr.y, curr.x, curr.y);
        }
        ctx.strokeStyle = '#0A6E5C';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Dots
        pts.forEach(p => {
            const color = p.v < 70 ? '#2196F3' : p.v > 140 ? '#F44336' : '#4CAF50';
            ctx.beginPath();
            ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
        });
    }

    function computeVitalsSummary() {
        const history = getFromStorage('vitalsHistory') || [];
        const hrVals = [], bpSys = [], bpDia = [], tempVals = [], spo2Vals = [];

        history.forEach(v => {
            if (v.type === 'Heart Rate' && v.value) hrVals.push(parseFloat(v.value));
            if (v.type === 'Blood Pressure' && v.value) {
                const parts = v.value.split('/');
                if (parts.length === 2) { bpSys.push(parseFloat(parts[0])); bpDia.push(parseFloat(parts[1])); }
            }
            if (v.type === 'Temperature' && v.value) tempVals.push(parseFloat(v.value));
            if (v.type === 'SpO2' && v.value) spo2Vals.push(parseFloat(v.value));
        });

        function avgArr(arr) { return arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : null; }
        function trendLabel(arr) {
            if (arr.length < 2) return { text: '--', cls: '' };
            const recent = arr.slice(-3);
            const older = arr.slice(-6, -3);
            if (older.length === 0) return { text: 'New', cls: 'stable' };
            const rAvg = avgArr(recent);
            const oAvg = avgArr(older);
            if (rAvg > oAvg + 2) return { text: '↑ Rising', cls: 'up' };
            if (rAvg < oAvg - 2) return { text: '↓ Falling', cls: 'down' };
            return { text: '→ Stable', cls: 'stable' };
        }

        const hrAvg = avgArr(hrVals);
        setEl('aVitalHR', hrAvg ? hrAvg + ' bpm' : '-- bpm');
        const hrT = trendLabel(hrVals);
        setElClassAndText('aVitalHRTrend', hrT.text, hrT.cls);

        const bpAvgS = avgArr(bpSys), bpAvgD = avgArr(bpDia);
        setEl('aVitalBP', bpAvgS ? bpAvgS + '/' + bpAvgD + ' mmHg' : '--/-- mmHg');
        const bpT = trendLabel(bpSys);
        setElClassAndText('aVitalBPTrend', bpT.text, bpT.cls);

        const tempAvg = tempVals.length ? (tempVals.reduce((a, b) => a + b, 0) / tempVals.length).toFixed(1) : null;
        setEl('aVitalTemp', tempAvg ? tempAvg + ' °C' : '-- °C');
        const tempT = trendLabel(tempVals);
        setElClassAndText('aVitalTempTrend', tempT.text, tempT.cls);

        const spo2Avg = avgArr(spo2Vals);
        setEl('aVitalSpO2', spo2Avg ? spo2Avg + ' %' : '-- %');
        const spo2T = trendLabel(spo2Vals);
        setElClassAndText('aVitalSpO2Trend', spo2T.text, spo2T.cls);
    }

    function computeActivityAnalysis() {
        const steps = getFromStorage('steps_' + getTodayKey()) || 0;
        const water = getFromStorage('water_' + getTodayKey()) || 0;
        const calories = getFromStorage('calories_' + getTodayKey()) || 0;

        setEl('aStepsVal', steps.toLocaleString());
        setEl('aWaterVal', water);
        setEl('aCalVal', calories.toLocaleString());

        // Rings (circumference = 2*PI*34 = 213.6)
        const circ = 213.6;
        setStyle('aStepsRing', 'strokeDashoffset', circ - (circ * Math.min(steps / 10000, 1)));
        setStyle('aWaterRing', 'strokeDashoffset', circ - (circ * Math.min(water / 8, 1)));
        setStyle('aCalRing', 'strokeDashoffset', circ - (circ * Math.min(calories / 2000, 1)));

        // 7-day activity bars
        const barsEl = document.getElementById('analysisActivityBars');
        if (!barsEl) return;
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        let bars = '';
        let maxSteps = 1;
        const weekData = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
            const s = getFromStorage('steps_' + key) || 0;
            weekData.push({ day: days[d.getDay()], steps: s });
            if (s > maxSteps) maxSteps = s;
        }
        weekData.forEach(wd => {
            const h = Math.max(4, (wd.steps / maxSteps) * 60);
            bars += `<div class="activity-bar-col"><div class="activity-bar" style="height:${h}px"></div><small>${wd.day}</small></div>`;
        });
        barsEl.innerHTML = bars;
    }

    function computeMoodAnalysis() {
        const moodHistory = getFromStorage('moodHistory') || [];
        const distEl = document.getElementById('analysisMoodDist');
        const streakEl = document.getElementById('aMoodStreak');
        if (!distEl) return;

        const moods = { happy: { emoji: '😊', count: 0 }, good: { emoji: '🙂', count: 0 }, okay: { emoji: '😐', count: 0 }, sad: { emoji: '😢', count: 0 }, angry: { emoji: '😤', count: 0 } };
        const period = state.analysisPeriod === 'week' ? 7 : state.analysisPeriod === 'month' ? 30 : 365;
        const recent = moodHistory.slice(0, period);

        recent.forEach(m => { if (moods[m.mood]) moods[m.mood].count++; });
        const maxCount = Math.max(...Object.values(moods).map(m => m.count), 1);

        distEl.innerHTML = Object.entries(moods).map(([key, val]) => {
            const pct = Math.round((val.count / maxCount) * 100);
            return `<div class="mood-dist-item">
                <span class="emoji">${val.emoji}</span>
                <div class="mood-dist-bar"><div class="mood-dist-bar-fill" style="width:${pct}%"></div></div>
                <small>${val.count}</small>
            </div>`;
        }).join('');

        // Streak
        let streak = 0;
        for (let i = 0; i < 60; i++) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
            const m = getFromStorage('mood_' + key);
            if (m) streak++;
            else break;
        }
        if (streakEl) {
            streakEl.textContent = streak > 0 ? `🔥 ${streak}-day mood logging streak!` : 'Log your mood daily to build a streak!';
        }
    }

    function computeSleepAnalysis() {
        const days = state.analysisPeriod === 'week' ? 7 : state.analysisPeriod === 'month' ? 30 : 90;
        const sleepData = [];
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

        for (let i = days - 1; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
            const s = getFromStorage('sleep_' + key);
            if (s) {
                sleepData.push({ day: dayNames[d.getDay()], hours: parseFloat(s.hours) || 0, quality: s.quality || 'fair' });
            }
        }

        if (sleepData.length === 0) {
            setEl('aSleepAvg', '-- hrs');
            setEl('aSleepQuality', '--');
            setEl('aSleepBest', '--');
            const barsEl = document.getElementById('analysisSleepBars');
            if (barsEl) barsEl.innerHTML = '<p style="text-align:center;font-size:12px;color:var(--text-light);padding:20px 0;">No sleep data yet</p>';
            return;
        }

        const avgHrs = (sleepData.reduce((a, b) => a + b.hours, 0) / sleepData.length).toFixed(1);
        setEl('aSleepAvg', avgHrs + ' hrs');

        const qualMap = { poor: 1, fair: 2, good: 3, excellent: 4 };
        const qualLabels = ['', 'Poor', 'Fair', 'Good', 'Excellent'];
        const avgQual = Math.round(sleepData.reduce((a, b) => a + (qualMap[b.quality] || 2), 0) / sleepData.length);
        setEl('aSleepQuality', qualLabels[avgQual] || 'Fair');

        const best = sleepData.reduce((a, b) => b.hours > a.hours ? b : a, sleepData[0]);
        setEl('aSleepBest', best.hours + ' hrs');

        // Bars (last 7 entries)
        const barsEl = document.getElementById('analysisSleepBars');
        if (!barsEl) return;
        const recent7 = sleepData.slice(-7);
        const maxH = Math.max(...recent7.map(s => s.hours), 1);
        barsEl.innerHTML = recent7.map(s => {
            const h = Math.max(4, (s.hours / maxH) * 55);
            return `<div class="sleep-bar-col"><div class="sleep-bar" style="height:${h}px"></div><small>${s.day}</small></div>`;
        }).join('');
    }

    function computeDietAnalysis() {
        const diary = getFoodDiary();
        const approved = diary.filter(f => f.status === 'approved').length;
        const notApproved = diary.filter(f => f.status === 'not-approved').length;
        const neutral = diary.filter(f => f.status === 'neutral').length;
        const total = diary.length;

        let score = 0;
        if (total > 0) {
            const raw = (approved * 1 + neutral * 0.5 + notApproved * -1) / total;
            score = Math.round(((raw + 1) / 2) * 100);
            score = Math.max(0, Math.min(100, score));
        }

        setEl('aDietToday', total > 0 ? score : '--');
        setEl('aDietApproved', approved);
        setEl('aDietNotApproved', notApproved);
    }

    function generateInsights() {
        const container = document.getElementById('analysisInsights');
        if (!container) return;
        const insights = [];

        // Glucose insights
        const glucoseDaily = (typeof glucoseDataSets !== 'undefined') ? glucoseDataSets.daily : [];
        const gVals = glucoseDaily.map(d => d.value).filter(v => typeof v === 'number');
        if (gVals.length > 0) {
            const avg = Math.round(gVals.reduce((a, b) => a + b, 0) / gVals.length);
            if (avg > 140) {
                insights.push({ icon: 'warning', text: `Your average glucose is ${avg} mg/dL — above the normal range. Consider reducing sugar and refined carbs.`, cls: 'alert' });
            } else if (avg >= 70 && avg <= 140) {
                insights.push({ icon: 'check_circle', text: `Great! Your average glucose is ${avg} mg/dL — within the normal range. Keep it up!`, cls: 'good' });
            } else {
                insights.push({ icon: 'info', text: `Your average glucose is ${avg} mg/dL — below normal. Make sure you\'re eating regular meals.`, cls: 'warn' });
            }
        }

        // Steps insight
        const steps = getFromStorage('steps_' + getTodayKey()) || 0;
        if (steps > 0) {
            if (steps >= 10000) insights.push({ icon: 'emoji_events', text: `Amazing! You've hit ${steps.toLocaleString()} steps today — goal achieved! 🏆`, cls: 'good' });
            else if (steps >= 5000) insights.push({ icon: 'directions_walk', text: `${steps.toLocaleString()} steps so far. You're halfway to 10K — keep moving!`, cls: 'good' });
            else insights.push({ icon: 'directions_walk', text: `${steps.toLocaleString()} steps today. Try to fit in a short walk to boost your count.`, cls: 'warn' });
        }

        // Water insight
        const water = getFromStorage('water_' + getTodayKey()) || 0;
        if (water > 0) {
            if (water >= 8) insights.push({ icon: 'water_drop', text: `Hydration on point! ${water} glasses today. Well done! 💧`, cls: 'good' });
            else insights.push({ icon: 'water_drop', text: `${water}/8 glasses of water today. Remember to stay hydrated!`, cls: 'warn' });
        }

        // Mood insight
        const moodHistory = getFromStorage('moodHistory') || [];
        if (moodHistory.length >= 3) {
            const recent3 = moodHistory.slice(0, 3);
            const sadCount = recent3.filter(m => m.mood === 'sad' || m.mood === 'angry').length;
            if (sadCount >= 2) {
                insights.push({ icon: 'sentiment_dissatisfied', text: 'Your mood has been low recently. Consider talking to someone or doing a relaxing activity.', cls: 'warn' });
            } else {
                insights.push({ icon: 'mood', text: 'Your mood has been positive recently. Keep doing what makes you happy!', cls: 'good' });
            }
        }

        // Sleep insight
        const sleep = getFromStorage('sleep_' + getTodayKey());
        if (sleep) {
            const hrs = parseFloat(sleep.hours) || 0;
            if (hrs >= 7) insights.push({ icon: 'bedtime', text: `${hrs} hours of sleep last night — well rested! Quality sleep supports healing.`, cls: 'good' });
            else if (hrs >= 5) insights.push({ icon: 'bedtime', text: `Only ${hrs} hours of sleep. Aim for 7-8 hours for optimal health.`, cls: 'warn' });
            else insights.push({ icon: 'bedtime', text: `${hrs} hours is too little sleep. This can affect your blood sugar and mood.`, cls: 'alert' });
        }

        // Diet insight
        const diary = getFoodDiary();
        if (diary.length > 0) {
            const notApproved = diary.filter(f => f.status === 'not-approved').length;
            if (notApproved === 0) insights.push({ icon: 'restaurant', text: 'All your meals today are approved for your condition. Excellent diet choices!', cls: 'good' });
            else if (notApproved >= 3) insights.push({ icon: 'restaurant', text: `${notApproved} unapproved foods today. Try swapping them for healthier alternatives.`, cls: 'alert' });
        }

        if (insights.length === 0) {
            insights.push({ icon: 'hourglass_empty', text: 'Not enough data yet. Log your vitals, mood, and activities to get personalized AI insights.', cls: '' });
        }

        container.innerHTML = insights.map(ins =>
            `<div class="insight-item ${ins.cls}"><span class="material-icons-round">${ins.icon}</span><p>${ins.text}</p></div>`
        ).join('');
    }

    // Helper functions for setting element text/style
    function setEl(id, text) {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    }
    function setStyle(id, prop, val) {
        const el = document.getElementById(id);
        if (el) el.style[prop] = val;
    }
    function setElClassAndText(id, text, cls) {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = text;
            el.className = 'av-trend' + (cls ? ' ' + cls : '');
        }
    }

    // ==================== MESSAGES / CHAT ====================
    const defaultContacts = [
        { id: 'dr_smith', name: 'Dr. Sarah Smith', role: 'doctor', specialty: 'General Physician', initials: 'SS', online: true },
        { id: 'dr_ochieng', name: 'Dr. James Ochieng', role: 'doctor', specialty: 'Cardiologist', initials: 'JO', online: false },
        { id: 'dr_wanjiku', name: 'Dr. Grace Wanjiku', role: 'doctor', specialty: 'Endocrinologist', initials: 'GW', online: true },
        { id: 'nurse_akinyi', name: 'Nurse Mary Akinyi', role: 'doctor', specialty: 'Diabetes Care Nurse', initials: 'MA', online: true },
        { id: 'care_team', name: 'Care Team', role: 'doctor', specialty: 'Your health support team', initials: 'CT', online: true }
    ];

    function getContacts() {
        return getFromStorage('msgContacts') || defaultContacts;
    }

    function getConversations() {
        return getFromStorage('msgConversations') || {};
    }
    function saveConversations(convos) {
        saveToStorage('msgConversations', convos);
    }

    state.currentChat = null;
    state.pendingAttachment = null;

    function renderConversations() {
        const container = document.getElementById('msgConversations');
        if (!container) return;
        const contacts = getContacts();
        const convos = getConversations();

        container.innerHTML = contacts.map(c => {
            const msgs = convos[c.id] || [];
            const last = msgs[msgs.length - 1];
            const unread = msgs.filter(m => m.from === 'them' && !m.read).length;
            let preview = last ? last.text || '📎 Attachment' : 'Tap to start chatting';
            if (preview.length > 40) preview = preview.substring(0, 40) + '…';
            const timeStr = last ? formatMsgTime(last.timestamp) : '';

            return `
                <div class="msg-conv-item" onclick="openChat('${c.id}')">
                    <div class="msg-conv-avatar ${c.role}">${c.initials}</div>
                    <div class="msg-conv-body">
                        <h4>${c.name}</h4>
                        <p>${preview}</p>
                    </div>
                    <div class="msg-conv-meta">
                        <small>${timeStr}</small>
                        <span class="msg-conv-badge ${unread === 0 ? 'hidden' : ''}">${unread}</span>
                    </div>
                </div>`;
        }).join('');
    }

    function formatMsgTime(ts) {
        const d = new Date(ts);
        const now = new Date();
        if (d.toDateString() === now.toDateString()) {
            return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        }
        const yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }

    window.openChat = function (contactId) {
        const contacts = getContacts();
        const contact = contacts.find(c => c.id === contactId);
        if (!contact) return;

        state.currentChat = contactId;
        state.pendingAttachment = null;

        // Mark messages as read
        const convos = getConversations();
        if (convos[contactId]) {
            convos[contactId].forEach(m => { if (m.from === 'them') m.read = true; });
            saveConversations(convos);
        }

        // Update header
        document.getElementById('chatAvatar').textContent = contact.initials;
        document.getElementById('chatContactName').textContent = contact.name;
        document.getElementById('chatContactStatus').textContent = contact.online ? 'Online' : 'Last seen recently';
        document.getElementById('chatContactStatus').style.color = contact.online ? '#4CAF50' : 'var(--text-light)';

        // Switch view
        document.getElementById('msgListView').classList.add('hidden');
        document.getElementById('msgChatView').classList.remove('hidden');
        document.getElementById('msgAttachPreview').classList.add('hidden');

        renderMessages();
    };

    window.closeChatView = function () {
        state.currentChat = null;
        state.pendingAttachment = null;
        document.getElementById('msgChatView').classList.add('hidden');
        document.getElementById('msgListView').classList.remove('hidden');
        renderConversations();
    };

    function renderMessages() {
        const body = document.getElementById('msgChatBody');
        if (!body || !state.currentChat) return;

        const convos = getConversations();
        const msgs = convos[state.currentChat] || [];

        if (msgs.length === 0) {
            body.innerHTML = `
                <div class="msg-date-divider">Start of conversation</div>
                <div class="msg-bubble received">
                    <span>Hello! How can I help you today? Feel free to ask me anything about your health. 😊</span>
                    <span class="msg-time">Just now</span>
                </div>`;
            return;
        }

        let html = '';
        let lastDate = '';
        msgs.forEach(m => {
            const d = new Date(m.timestamp);
            const dateStr = d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
            if (dateStr !== lastDate) {
                html += `<div class="msg-date-divider">${dateStr}</div>`;
                lastDate = dateStr;
            }

            const timeStr = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
            const dir = m.from === 'me' ? 'sent' : 'received';

            if (m.type === 'emergency') {
                html += `
                    <div class="msg-bubble emergency-msg">
                        <div class="emergency-label"><span class="material-icons-round">emergency</span> EMERGENCY SOS</div>
                        <span>${m.text}</span>
                        <span class="msg-time">${timeStr}</span>
                    </div>`;
            } else if (m.type === 'appointment') {
                html += `
                    <div class="msg-bubble appointment-msg ${dir}">
                        <div class="appt-label"><span class="material-icons-round">calendar_month</span> Appointment Request</div>
                        <span>${m.text}</span>
                        <span class="msg-time">${timeStr}</span>
                    </div>`;
            } else {
                const attachHtml = m.attachment ? `
                    <div class="msg-attachment">
                        <span class="material-icons-round">description</span>
                        ${m.attachment}
                    </div>` : '';
                html += `
                    <div class="msg-bubble ${dir}">
                        ${attachHtml}
                        <span>${m.text}</span>
                        <span class="msg-time">${timeStr}</span>
                    </div>`;
            }
        });

        body.innerHTML = html;
        body.scrollTop = body.scrollHeight;
    }

    window.sendMessage = function () {
        if (!state.currentChat) return;
        const input = document.getElementById('msgTextInput');
        const text = input.value.trim();
        const attachment = state.pendingAttachment;

        if (!text && !attachment) return;

        const convos = getConversations();
        if (!convos[state.currentChat]) convos[state.currentChat] = [];

        const msg = {
            from: 'me',
            text: text || (attachment ? '' : ''),
            timestamp: new Date().toISOString(),
            read: true,
            type: 'text'
        };
        if (attachment) {
            msg.attachment = attachment;
        }

        convos[state.currentChat].push(msg);
        saveConversations(convos);
        input.value = '';
        state.pendingAttachment = null;
        document.getElementById('msgAttachPreview').classList.add('hidden');
        renderMessages();

        // Simulate auto-reply after 1.5s
        simulateReply(text);
    };

    function simulateReply(userText) {
        setTimeout(() => {
            if (!state.currentChat) return;
            const convos = getConversations();
            if (!convos[state.currentChat]) convos[state.currentChat] = [];

            const replies = [
                "Thank you for reaching out. I've noted your concern and will review it.",
                "I understand. Let me check your recent records and get back to you shortly.",
                "That's a great question. Based on your profile, I'd recommend we schedule a follow-up.",
                "Noted! Please continue monitoring your vitals and let me know if anything changes.",
                "I appreciate you sharing that. Let's discuss this further at your next appointment.",
                "Your health data looks stable. Keep up the good work with your medication schedule!",
                "I'll review your attached documents and respond with my assessment soon."
            ];

            const reply = {
                from: 'them',
                text: replies[Math.floor(Math.random() * replies.length)],
                timestamp: new Date().toISOString(),
                read: false,
                type: 'text'
            };

            convos[state.currentChat].push(reply);
            saveConversations(convos);
            if (state.currentChat) {
                reply.read = true;
                saveConversations(convos);
                renderMessages();
            }
        }, 1500 + Math.random() * 1500);
    }

    window.sendEmergencyMsg = function () {
        // Show emergency from conversations list — pick first doctor
        const contacts = getContacts();
        const doctor = contacts[0];
        if (doctor) {
            openChat(doctor.id);
            setTimeout(() => sendEmergencyInChat(), 300);
        }
    };

    window.sendEmergencyInChat = function () {
        if (!state.currentChat) return;
        const convos = getConversations();
        if (!convos[state.currentChat]) convos[state.currentChat] = [];

        const profile = getFromStorage('userProfile') || {};
        const userName = profile.name || 'Patient';

        convos[state.currentChat].push({
            from: 'me',
            text: `🚨 EMERGENCY: ${userName} needs immediate medical attention! Current vitals may be critical. Please respond ASAP.`,
            timestamp: new Date().toISOString(),
            read: true,
            type: 'emergency'
        });
        saveConversations(convos);
        renderMessages();
        showToast('Emergency alert sent to your doctor!', 'warning');

        // Doctor auto-response to emergency
        setTimeout(() => {
            if (!state.currentChat) return;
            const convos2 = getConversations();
            if (!convos2[state.currentChat]) convos2[state.currentChat] = [];
            convos2[state.currentChat].push({
                from: 'them',
                text: '🔴 Emergency acknowledged! I\'m reviewing your records now. If you\'re in immediate danger, please call 911 / emergency services. Stay calm, I\'m here to help.',
                timestamp: new Date().toISOString(),
                read: true,
                type: 'text'
            });
            saveConversations(convos2);
            renderMessages();
        }, 1000);
    };

    window.msgBookAppointment = function () {
        // Open the existing appointment modal
        const modal = document.getElementById('apptModal');
        if (modal) {
            modal.classList.remove('hidden');
        } else {
            showToast('Opening appointment scheduler...');
        }
    };

    window.chatBookAppointment = function () {
        if (!state.currentChat) return;
        const contacts = getContacts();
        const contact = contacts.find(c => c.id === state.currentChat);
        const doctorName = contact ? contact.name : 'Doctor';

        const convos = getConversations();
        if (!convos[state.currentChat]) convos[state.currentChat] = [];

        convos[state.currentChat].push({
            from: 'me',
            text: `I'd like to book an appointment with ${doctorName}. Please let me know your available slots.`,
            timestamp: new Date().toISOString(),
            read: true,
            type: 'appointment'
        });
        saveConversations(convos);
        renderMessages();

        // Doctor reply
        setTimeout(() => {
            if (!state.currentChat) return;
            const convos2 = getConversations();
            if (!convos2[state.currentChat]) convos2[state.currentChat] = [];
            convos2[state.currentChat].push({
                from: 'them',
                text: 'I have slots available this week: Monday 10:00 AM, Wednesday 2:00 PM, and Friday 9:00 AM. Which works best for you?',
                timestamp: new Date().toISOString(),
                read: true,
                type: 'appointment'
            });
            saveConversations(convos2);
            renderMessages();
        }, 2000);
    };

    window.triggerFileAttach = function () {
        document.getElementById('msgFileInput').click();
    };

    window.handleFileAttach = function (event) {
        const file = event.target.files[0];
        if (!file) return;

        // Max 10MB
        if (file.size > 10 * 1024 * 1024) {
            showToast('File too large. Max 10MB allowed.', 'warning');
            return;
        }

        state.pendingAttachment = file.name;
        document.getElementById('attachFileName').textContent = file.name;
        document.getElementById('msgAttachPreview').classList.remove('hidden');

        // Reset input
        event.target.value = '';
    };

    window.removeAttachment = function () {
        state.pendingAttachment = null;
        document.getElementById('msgAttachPreview').classList.add('hidden');
    };

    window.filterConversations = function (query) {
        const contacts = getContacts();
        const items = document.querySelectorAll('.msg-conv-item');
        const q = query.toLowerCase();
        items.forEach((item, i) => {
            const name = contacts[i] ? contacts[i].name.toLowerCase() : '';
            item.style.display = name.includes(q) ? 'flex' : 'none';
        });
    };

    window.showNewChatModal = function () {
        const contacts = getContacts();
        const overlay = document.createElement('div');
        overlay.className = 'msg-new-chat-overlay';
        overlay.onclick = function (e) { if (e.target === overlay) overlay.remove(); };
        overlay.innerHTML = `
            <div class="msg-new-chat-modal">
                <h3>New Conversation</h3>
                <div class="msg-contact-list">
                    ${contacts.map(c => `
                        <div class="msg-contact-option" onclick="this.closest('.msg-new-chat-overlay').remove(); openChat('${c.id}')">
                            <div class="msg-conv-avatar ${c.role}">${c.initials}</div>
                            <div class="msg-conv-body">
                                <h4>${c.name}</h4>
                                <p>${c.specialty}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>`;
        document.body.appendChild(overlay);
    };

    // ==================== MOOD TRACKER ====================
    window.selectMood = function (mood, el) {
        state.selectedMood = mood;
        document.querySelectorAll('.mood-emoji').forEach(e => e.classList.remove('selected'));
        el.classList.add('selected');
        document.getElementById('moodFactors').classList.remove('hidden');
    };

    window.saveMood = function () {
        if (!state.selectedMood) {
            showToast('Please select a mood first', 'warning');
            return;
        }

        const factors = [];
        document.querySelectorAll('#moodFactors .factor-chips input:checked').forEach(cb => {
            factors.push(cb.value);
        });

        const notes = document.getElementById('moodNotes').value;

        const entry = {
            mood: state.selectedMood,
            factors,
            notes,
            date: new Date().toISOString()
        };

        saveToStorage('mood_' + getTodayKey(), entry);

        const history = getFromStorage('moodHistory') || [];
        history.unshift(entry);
        saveToStorage('moodHistory', history.slice(0, 60));

        // Update mood history display
        updateMoodHistory();

        showToast('Mood saved! Take care of yourself 💙');
        state.selectedMood = null;
        document.querySelectorAll('.mood-emoji').forEach(e => e.classList.remove('selected'));
        document.getElementById('moodFactors').classList.add('hidden');
        document.getElementById('moodNotes').value = '';
        document.querySelectorAll('#moodFactors .factor-chips input:checked').forEach(cb => cb.checked = false);
        updateHealthScore();
    };

    function updateMoodHistory() {
        const moodEmojis = { great: '😄', good: '🙂', okay: '😐', low: '😔', bad: '😢' };
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const today = new Date().getDay(); // 0=Sun
        const todayIdx = today === 0 ? 6 : today - 1; // Convert to Mon=0 index

        const history = getFromStorage('moodHistory') || [];
        const weekContainer = document.querySelector('.mood-week');
        if (!weekContainer) return;

        // Build week display from history
        const weekHtml = days.map((day, idx) => {
            const isToday = idx === todayIdx;
            let emoji = '❓';

            if (history.length > 0) {
                // Find mood for this day
                const targetDate = new Date();
                const diff = todayIdx - idx;
                targetDate.setDate(targetDate.getDate() - diff);
                const key = `${targetDate.getFullYear()}-${String(targetDate.getMonth() + 1).padStart(2, '0')}-${String(targetDate.getDate()).padStart(2, '0')}`;
                const moodForDay = getFromStorage('mood_' + key);
                if (moodForDay) emoji = moodEmojis[moodForDay.mood] || '❓';
            }

            return `<div class="mood-day ${isToday ? 'today' : ''}"><small>${day}</small><span>${emoji}</span></div>`;
        }).join('');

        weekContainer.innerHTML = weekHtml;
    }

    // ==================== MEDICATIONS ====================
    window.openAddMedication = function () {
        document.getElementById('medModal').classList.remove('hidden');
    };

    window.saveMedication = function () {
        const name = document.getElementById('medName').value.trim();
        const dosage = document.getElementById('medDosage').value.trim();
        const frequency = document.getElementById('medFrequency').value;
        const time = document.getElementById('medTime').value;

        if (!name) {
            showToast('Please enter medication name', 'warning');
            return;
        }

        const freqMap = {
            once: 'Once daily',
            twice: 'Twice daily',
            thrice: 'Three times daily',
            asneeded: 'As needed'
        };

        const timeFormatted = formatTime12(time);
        const colors = ['bg-teal', 'bg-coral', 'bg-purple', 'bg-amber', 'bg-blue', 'bg-pink'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        const card = document.createElement('div');
        card.className = 'med-card';
        card.innerHTML = `
            <div class="med-icon ${randomColor}">
                <span class="material-icons-round">medication</span>
            </div>
            <div class="med-info">
                <h4>${name}</h4>
                <p>${dosage || 'No dosage specified'} — ${freqMap[frequency]}</p>
                <div class="med-schedule">
                    <span class="material-icons-round">schedule</span>
                    <span>${timeFormatted}</span>
                </div>
            </div>
            <div class="med-actions">
                <span class="med-status-pill active">Active</span>
            </div>
        `;

        document.getElementById('medicationsList').appendChild(card);

        // Save to storage
        const meds = getFromStorage('medications') || [];
        meds.push({ name, dosage, frequency, time, color: randomColor });
        saveToStorage('medications', meds);

        // Reset form
        document.getElementById('medName').value = '';
        document.getElementById('medDosage').value = '';
        document.getElementById('medTime').value = '08:00';

        closeModal('medModal');
        showToast('Medication added successfully!');
    };

    window.switchMedTab = function (tab, el) {
        document.querySelectorAll('.med-tab').forEach(t => t.classList.remove('active'));
        el.classList.add('active');

        if (tab === 'history') {
            showToast('No medication history yet');
        }
    };

    // ==================== HEALTH DATA BANK ====================
    let currentDataBankCondition = 'diabetes';

    window.switchDataBankCondition = function (condition, el) {
        currentDataBankCondition = condition;
        document.querySelectorAll('.db-tab').forEach(t => t.classList.remove('active'));
        if (el) el.classList.add('active');
        renderDataBank(condition);
    };

    window.filterDataBank = function (query) {
        query = query.toLowerCase().trim();
        if (!query) {
            renderDataBank(currentDataBankCondition);
            return;
        }
        // Find matching conditions
        const matches = Object.keys(dataBankDB).filter(key => {
            const data = dataBankDB[key];
            const searchable = [
                data.title, data.subtitle,
                ...data.symptoms,
                ...data.management,
                ...data.complications,
                ...data.faqs.map(f => f.q + ' ' + f.a)
            ].join(' ').toLowerCase();
            return searchable.includes(query);
        });

        if (matches.length > 0) {
            // Highlight matching tab
            document.querySelectorAll('.db-tab').forEach(t => t.classList.remove('active'));
            const firstMatch = matches[0];
            currentDataBankCondition = firstMatch;
            const tabs = document.querySelectorAll('.db-tab');
            const conditionKeys = Object.keys(dataBankDB);
            const idx = conditionKeys.indexOf(firstMatch);
            if (idx >= 0 && tabs[idx]) tabs[idx].classList.add('active');
            renderDataBank(firstMatch, query);
        }
    };

    window.toggleFaq = function (el) {
        const q = el;
        const a = el.nextElementSibling;
        q.classList.toggle('open');
        a.classList.toggle('show');
    };

    function renderDataBank(condition, highlight) {
        const data = dataBankDB[condition];
        if (!data) return;

        const container = document.getElementById('dataBankContent');
        const rangeTitle = condition === 'diabetes' ? 'Blood Sugar Ranges'
            : condition === 'hypertension' ? 'Blood Pressure Ranges'
                : condition === 'heart_disease' ? 'Key Health Numbers'
                    : condition === 'asthma' ? 'Peak Flow Zones'
                        : condition === 'obesity' ? 'BMI Categories'
                            : condition === 'anemia' ? 'Hemoglobin Levels'
                                : condition === 'arthritis' ? 'Inflammation Markers'
                                    : condition === 'anxiety' ? 'Assessment Scores'
                                        : 'Key Ranges';

        let html = '';

        // Overview Card
        html += `
        <div class="section">
            <div class="db-overview-card fade-in">
                <h3>${data.title}</h3>
                <p class="db-subtitle">${data.subtitle}</p>
                <div class="db-stats-row">
                    ${data.stats.map(s => `
                        <div class="db-stat">
                            <span class="db-stat-value">${s.value}</span>
                            <span class="db-stat-label">${s.label}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>`;

        // Types
        html += `
        <div class="section">
            <div class="db-section-card fade-in">
                <h4><span class="material-icons-round">category</span> Types</h4>
                ${data.types.map(t => `
                    <div style="margin-bottom:12px">
                        <span class="db-type-badge ${t.cls}">${t.name}</span>
                        <p style="font-size:13px;color:var(--text-secondary);line-height:1.5;margin:4px 0 0 0">${t.desc}</p>
                    </div>
                `).join('')}
            </div>
        </div>`;

        // Symptoms
        html += `
        <div class="section">
            <div class="db-section-card fade-in">
                <h4><span class="material-icons-round">sick</span> Signs & Symptoms</h4>
                <ul class="db-list">
                    ${data.symptoms.map(s => `
                        <li><span class="db-bullet"></span> ${s}</li>
                    `).join('')}
                </ul>
            </div>
        </div>`;

        // Risk Factors
        html += `
        <div class="section">
            <div class="db-section-card fade-in">
                <h4><span class="material-icons-round">warning</span> Risk Factors</h4>
                <div class="db-info-grid">
                    ${data.riskFactors.map(r => `
                        <div class="db-info-item">
                            <span class="db-info-icon">${r.icon}</span>
                            <span class="db-info-title">${r.title}</span>
                            <span class="db-info-desc">${r.desc}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>`;

        // Key Ranges / Numbers Table
        html += `
        <div class="section">
            <div class="db-section-card fade-in">
                <h4><span class="material-icons-round">analytics</span> ${rangeTitle}</h4>
                <table class="db-range-table">
                    <thead>
                        <tr><th>Category</th><th>Range</th></tr>
                    </thead>
                    <tbody>
                        ${data.bloodSugarRanges.map(r => `
                            <tr>
                                <td>${r.category}</td>
                                <td class="db-range-${r.cls}">${r.range}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>`;

        // Complications
        html += `
        <div class="section">
            <div class="db-section-card fade-in">
                <h4><span class="material-icons-round">report_problem</span> Possible Complications</h4>
                <ul class="db-list">
                    ${data.complications.map(c => `
                        <li><span class="db-bullet"></span> ${c}</li>
                    `).join('')}
                </ul>
            </div>
        </div>`;

        // Management
        html += `
        <div class="section">
            <div class="db-section-card fade-in">
                <h4><span class="material-icons-round">healing</span> Management & Self-Care</h4>
                <ul class="db-list">
                    ${data.management.map(m => `
                        <li><span class="db-bullet"></span> ${m}</li>
                    `).join('')}
                </ul>
            </div>
        </div>`;

        // Emergency Warning
        html += `
        <div class="section">
            <div class="db-warning-box fade-in">
                <span class="material-icons-round">emergency</span>
                <p><strong>When to Seek Emergency Help:</strong> ${data.emergencyWarning}</p>
            </div>
        </div>`;

        // FAQs
        html += `
        <div class="section">
            <div class="db-section-card fade-in">
                <h4><span class="material-icons-round">help</span> Frequently Asked Questions</h4>
                ${data.faqs.map(f => `
                    <div class="db-faq-item">
                        <div class="db-faq-q" onclick="toggleFaq(this)">
                            <span>${f.q}</span>
                            <span class="material-icons-round">expand_more</span>
                        </div>
                        <div class="db-faq-a">${f.a}</div>
                    </div>
                `).join('')}
            </div>
        </div>`;

        // CTA Card
        html += `
        <div class="section">
            <div class="db-cta-card fade-in">
                <h4>Get Personalized Recommendations</h4>
                <p>View food and exercise plans tailored for ${data.title}</p>
                <button onclick="navigateTo('recommendations'); selectCondition('${condition}', null)">
                    View Recommendations →
                </button>
            </div>
        </div>`;

        // Disclaimer
        html += `
        <div class="section">
            <div class="disclaimer-card">
                <span class="material-icons-round">info</span>
                <p>This information is for educational purposes only and is not a substitute for professional medical advice. Always consult a qualified healthcare provider for diagnosis and treatment.</p>
            </div>
        </div>`;

        container.innerHTML = html;

        // Scroll to top
        const pageScroll = document.querySelector('#dataBankScreen .page-scroll');
        if (pageScroll) pageScroll.scrollTop = 0;
    }

    // ==================== WATER TRACKER ====================
    window.adjustWater = function (amount) {
        state.waterIntake = Math.max(0, Math.min(state.waterIntake + amount, 20));
        saveToStorage('water_' + getTodayKey(), state.waterIntake);
        updateWaterDisplay();
        updateHealthScore();

        if (state.waterIntake === 8) {
            showToast('🎉 Great job! You reached your daily water goal!');
        }
    };

    function updateWaterDisplay() {
        const count = state.waterIntake;

        // Home screen
        const waterCount = document.getElementById('waterCount');
        if (waterCount) waterCount.textContent = count;
        const waterProgress = document.getElementById('waterProgress');
        if (waterProgress) waterProgress.style.width = Math.min((count / 8) * 100, 100) + '%';

        // Water screen
        const waterDisplay = document.getElementById('waterDisplay');
        if (waterDisplay) waterDisplay.textContent = count;
        const waterLevel = document.getElementById('waterLevel');
        if (waterLevel) waterLevel.style.height = Math.min((count / 8) * 100, 100) + '%';
    }

    // ==================== SLEEP TRACKER ====================
    window.setSleepQuality = function (quality, el) {
        state.sleepQuality = quality;
        document.querySelectorAll('.quality-btn').forEach(b => b.classList.remove('active'));
        el.classList.add('active');
    };

    window.saveSleep = function () {
        const bedtime = document.getElementById('bedtime').value;
        const wakeTime = document.getElementById('wakeTime').value;

        if (!bedtime || !wakeTime) {
            showToast('Please set bedtime and wake time', 'warning');
            return;
        }

        // Calculate hours
        const [bH, bM] = bedtime.split(':').map(Number);
        const [wH, wM] = wakeTime.split(':').map(Number);
        let bedMinutes = bH * 60 + bM;
        let wakeMinutes = wH * 60 + wM;
        if (wakeMinutes <= bedMinutes) wakeMinutes += 24 * 60; // Next day
        const totalMinutes = wakeMinutes - bedMinutes;
        const hours = (totalMinutes / 60).toFixed(1);

        const entry = {
            bedtime,
            wakeTime,
            hours: parseFloat(hours),
            quality: state.sleepQuality || 'fair',
            date: new Date().toISOString()
        };

        saveToStorage('sleep_' + getTodayKey(), entry);

        // Update displays
        document.getElementById('sleepDisplay').textContent = hours + ' hours';
        document.getElementById('sleepHours').textContent = hours;
        const pct = Math.min((hours / 8) * 100, 100);
        document.getElementById('sleepProgress').style.width = pct + '%';

        showToast(`Sleep logged: ${hours} hours`);
        updateHealthScore();
    };

    // ==================== STEPS TRACKER ====================
    window.addSteps = function (count) {
        state.steps += count;
        saveToStorage('steps_' + getTodayKey(), state.steps);
        updateStepsDisplay();
        updateHealthScore();

        if (state.steps >= 10000 && state.steps - count < 10000) {
            showToast('🎉 Congratulations! You reached 10,000 steps!');
        }
    };

    function updateStepsDisplay() {
        const steps = state.steps;

        // Home screen
        const stepCount = document.getElementById('stepCount');
        if (stepCount) stepCount.textContent = steps.toLocaleString();
        const stepsProgress = document.getElementById('stepsProgress');
        if (stepsProgress) stepsProgress.style.width = Math.min((steps / 10000) * 100, 100) + '%';

        // Steps screen
        const stepsDisplay = document.getElementById('stepsDisplay');
        if (stepsDisplay) stepsDisplay.textContent = steps.toLocaleString();

        // Circle fill
        const fillCircle = document.getElementById('stepsFillCircle');
        if (fillCircle) {
            const circumference = 2 * Math.PI * 70;
            const pct = Math.min(steps / 10000, 1);
            const offset = circumference - pct * circumference;
            fillCircle.style.strokeDasharray = circumference;
            fillCircle.style.strokeDashoffset = offset;
        }

        // Stats
        const cal = document.getElementById('stepsCalories');
        if (cal) cal.textContent = Math.round(steps * 0.04);
        const dist = document.getElementById('stepsDistance');
        if (dist) dist.textContent = (steps * 0.0008).toFixed(1);
    }

    // ==================== CALORIES TRACKER ====================
    window.logMeal = function (name, cal) {
        state.calories += cal;
        state.mealLog.push({ name, calories: cal, time: new Date().toISOString() });
        saveToStorage('calories_' + getTodayKey(), state.calories);
        saveToStorage('meals_' + getTodayKey(), state.mealLog);
        updateCaloriesDisplay();
        showToast(`${name} logged: ${cal} kcal`);
        updateHealthScore();
    };

    function updateCaloriesDisplay() {
        const cal = state.calories;

        // Home screen
        const calorieCount = document.getElementById('calorieCount');
        if (calorieCount) calorieCount.textContent = cal;
        const caloriesProgress = document.getElementById('caloriesProgress');
        if (caloriesProgress) caloriesProgress.style.width = Math.min((cal / 2000) * 100, 100) + '%';

        // Calories screen
        const calDisplay = document.getElementById('calDisplay');
        if (calDisplay) calDisplay.textContent = cal;

        // Circle fill
        const fillCircle = document.getElementById('calFillCircle');
        if (fillCircle) {
            const circumference = 2 * Math.PI * 60;
            const pct = Math.min(cal / 2000, 1);
            const offset = circumference - pct * circumference;
            fillCircle.style.strokeDasharray = circumference;
            fillCircle.style.strokeDashoffset = offset;
        }

        // Meal history
        const mealHistory = document.getElementById('mealHistory');
        if (mealHistory && state.mealLog.length > 0) {
            mealHistory.innerHTML = '<h4>Today\'s Meals</h4>' + state.mealLog.map(m => {
                const time = new Date(m.time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                return `
                    <div class="logged-meal">
                        <span class="logged-meal-name">${m.name}</span>
                        <span class="logged-meal-cal">${m.calories} kcal</span>
                        <span class="logged-meal-time">${time}</span>
                    </div>`;
            }).join('');
        }
    }

    // ==================== JOURNAL ====================
    window.newJournalEntry = function () {
        const form = document.getElementById('journalForm');
        form.classList.toggle('hidden');
        if (!form.classList.contains('hidden')) {
            document.getElementById('journalText').focus();
        }
    };

    window.saveJournal = function () {
        const text = document.getElementById('journalText').value.trim();
        if (!text) {
            showToast('Please write something in your journal', 'warning');
            return;
        }

        const tags = [];
        document.querySelectorAll('#journalForm .journal-tags input:checked').forEach(cb => {
            tags.push(cb.value);
        });

        const entry = {
            text,
            tags,
            date: new Date().toISOString()
        };

        const entries = getFromStorage('journal') || [];
        entries.unshift(entry);
        saveToStorage('journal', entries.slice(0, 100));

        // Add to UI
        const now = new Date();
        const card = document.createElement('div');
        card.className = 'journal-card';
        card.innerHTML = `
            <div class="journal-date">
                <span class="j-day">${now.getDate()}</span>
                <span class="j-month">${now.toLocaleString('en-US', { month: 'short' })}</span>
            </div>
            <div class="journal-content">
                <div class="j-tags">
                    ${tags.map(t => `<span class="j-tag">${t.charAt(0).toUpperCase() + t.slice(1)}</span>`).join('')}
                </div>
                <p>${text}</p>
            </div>
        `;

        const list = document.getElementById('journalList');
        list.insertBefore(card, list.firstChild);

        // Reset form
        document.getElementById('journalText').value = '';
        document.querySelectorAll('#journalForm .journal-tags input:checked').forEach(cb => cb.checked = false);
        document.getElementById('journalForm').classList.add('hidden');

        showToast('Journal entry saved!');
    };

    // ==================== NOTIFICATIONS ====================
    window.clearNotifications = function () {
        const cards = document.querySelectorAll('.notif-card');
        cards.forEach(card => card.classList.remove('unread'));
        const badge = document.getElementById('notifBadge');
        if (badge) badge.style.display = 'none';
        showToast('All notifications marked as read');
    };

    // ==================== SOS / EMERGENCY ====================
    window.triggerSOS = function () {
        document.getElementById('sosModal').classList.remove('hidden');

        // Vibrate if supported
        if (navigator.vibrate) {
            navigator.vibrate([200, 100, 200, 100, 200]);
        }
    };

    window.shareLocation = function () {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    const mapUrl = `https://maps.google.com/maps?q=${latitude},${longitude}`;
                    if (navigator.share) {
                        navigator.share({
                            title: 'My Location — Emergency',
                            text: `I need help! My location: ${mapUrl}`,
                            url: mapUrl
                        }).catch(() => { });
                    } else {
                        navigator.clipboard.writeText(`Emergency! My location: ${mapUrl}`).then(() => {
                            showToast('Location copied to clipboard');
                        });
                    }
                },
                () => {
                    showToast('Could not get location. Please enable GPS.', 'warning');
                }
            );
        } else {
            showToast('Geolocation not supported', 'warning');
        }
    };

    // ==================== MODALS ====================
    window.closeModal = function (id) {
        document.getElementById(id).classList.add('hidden');
    };

    // Close modals on overlay click
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            e.target.classList.add('hidden');
        }
    });

    // ==================== DARK MODE ====================
    window.toggleDarkMode = function () {
        state.darkMode = !state.darkMode;
        document.body.classList.toggle('dark-mode', state.darkMode);
        saveToStorage('darkMode', state.darkMode);
    };

    // ==================== RESET APP ====================
    window.resetApp = function () {
        if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
            // Clear all Tiba360 data
            Object.keys(localStorage).forEach(key => {
                if (key.startsWith('tiba360_')) {
                    localStorage.removeItem(key);
                }
            });
            showToast('App reset. Reloading...');
            setTimeout(() => location.reload(), 1500);
        }
    };

    // ==================== TOAST ====================
    function showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const icon = document.getElementById('toastIcon');
        const msg = document.getElementById('toastMessage');

        const icons = {
            success: 'check_circle',
            warning: 'warning',
            error: 'error'
        };

        icon.textContent = icons[type] || icons.success;
        msg.textContent = message;

        toast.classList.remove('hidden');
        toast.className = 'toast show ' + type;

        clearTimeout(toast._timeout);
        toast._timeout = setTimeout(() => {
            toast.classList.remove('show');
            toast.classList.add('hidden');
        }, 3000);
    }

    // ==================== UTILITIES ====================
    function formatTime12(time24) {
        const [h, m] = time24.split(':').map(Number);
        const ampm = h >= 12 ? 'PM' : 'AM';
        const h12 = h % 12 || 12;
        return `${h12}:${String(m).padStart(2, '0')} ${ampm}`;
    }

    // ============================================================
    // DOCTOR PLATFORM
    // ============================================================

    const docPatients = [
        { id: 1, name: 'Jane Akinyi', initials: 'JA', age: 32, gender: 'Female', condition: 'Diabetes', status: 'critical', glucose: '245 mg/dL', hr: '78 bpm', bp: '138/88', spo2: '97%', glucoseStatus: 'high', hrStatus: 'normal', bpStatus: 'high', spo2Status: 'normal' },
        { id: 2, name: 'Peter Mwangi', initials: 'PM', age: 45, gender: 'Male', condition: 'Hypertension', status: 'attention', glucose: '110 mg/dL', hr: '82 bpm', bp: '150/95', spo2: '96%', glucoseStatus: 'normal', hrStatus: 'normal', bpStatus: 'high', spo2Status: 'normal' },
        { id: 3, name: 'Sarah Wafula', initials: 'SW', age: 28, gender: 'Female', condition: 'Asthma', status: 'stable', glucose: '95 mg/dL', hr: '72 bpm', bp: '120/80', spo2: '98%', glucoseStatus: 'normal', hrStatus: 'normal', bpStatus: 'normal', spo2Status: 'normal' },
        { id: 4, name: 'David Ochieng', initials: 'DO', age: 55, gender: 'Male', condition: 'Diabetes & Hypertension', status: 'attention', glucose: '168 mg/dL', hr: '88 bpm', bp: '145/92', spo2: '95%', glucoseStatus: 'high', hrStatus: 'normal', bpStatus: 'high', spo2Status: 'normal' },
        { id: 5, name: 'Mary Njeri', initials: 'MN', age: 40, gender: 'Female', condition: 'Diabetes', status: 'stable', glucose: '102 mg/dL', hr: '68 bpm', bp: '118/76', spo2: '99%', glucoseStatus: 'normal', hrStatus: 'normal', bpStatus: 'normal', spo2Status: 'normal' },
        { id: 6, name: 'Joseph Kipchoge', initials: 'JK', age: 62, gender: 'Male', condition: 'Heart Disease', status: 'critical', glucose: '130 mg/dL', hr: '98 bpm', bp: '160/100', spo2: '93%', glucoseStatus: 'normal', hrStatus: 'high', bpStatus: 'high', spo2Status: 'low' },
        { id: 7, name: 'Grace Atieno', initials: 'GA', age: 35, gender: 'Female', condition: 'Gestational Diabetes', status: 'attention', glucose: '155 mg/dL', hr: '80 bpm', bp: '125/82', spo2: '98%', glucoseStatus: 'high', hrStatus: 'normal', bpStatus: 'normal', spo2Status: 'normal' },
        { id: 8, name: 'Samuel Mutua', initials: 'SM', age: 50, gender: 'Male', condition: 'Chronic Kidney Disease', status: 'stable', glucose: '108 mg/dL', hr: '74 bpm', bp: '130/85', spo2: '97%', glucoseStatus: 'normal', hrStatus: 'normal', bpStatus: 'normal', spo2Status: 'normal' }
    ];

    const docConversations = [
        { id: 1, name: 'Jane Akinyi', initials: 'JA', lastMsg: 'Doctor, my glucose was 245 this morning', time: '8:30 AM', unread: 2, online: true },
        { id: 2, name: 'Peter Mwangi', initials: 'PM', lastMsg: 'I forgot my medication for 2 days', time: '7:15 AM', unread: 1, online: false },
        { id: 3, name: 'Sarah Wafula', initials: 'SW', lastMsg: 'Thank you doctor, feeling much better', time: 'Yesterday', unread: 0, online: true },
        { id: 4, name: 'David Ochieng', initials: 'DO', lastMsg: 'When is my next appointment?', time: 'Yesterday', unread: 0, online: false },
        { id: 5, name: 'Grace Atieno', initials: 'GA', lastMsg: 'Can I eat mangoes?', time: '2 days ago', unread: 0, online: false }
    ];

    let docCurrentChatId = null;
    let docChatMessages = {};

    function updateDocStatusTime() {
        const el = document.getElementById('docStatusTime');
        if (!el) return;
        const now = new Date();
        const h = now.getHours();
        const m = String(now.getMinutes()).padStart(2, '0');
        const ampm = h >= 12 ? 'PM' : 'AM';
        const h12 = h % 12 || 12;
        el.textContent = `${h12}:${m} ${ampm}`;
    }

    function updateDocGreeting() {
        const el = document.getElementById('docGreeting');
        if (!el) return;
        const h = new Date().getHours();
        let g = 'Good Evening,';
        if (h < 12) g = 'Good Morning,';
        else if (h < 17) g = 'Good Afternoon,';
        el.textContent = g;
    }

    function updateDocProfileDisplay(profile) {
        const firstName = profile.name.split(' ')[0];
        const el = document.getElementById('docDisplayName');
        if (el) el.textContent = firstName;
        const pn = document.getElementById('docProfileName');
        if (pn) pn.textContent = 'Dr. ' + profile.name;
        const sp = document.getElementById('docProfileSpecialty');
        if (sp) sp.textContent = profile.specialty || 'General Physician';
        const ps = document.getElementById('docProfSpecialty');
        if (ps) ps.textContent = profile.specialty || '--';
        const pl = document.getElementById('docProfLicense');
        if (pl) pl.textContent = profile.license || '--';
        const py = document.getElementById('docProfYears');
        if (py) py.textContent = profile.years ? profile.years + ' yrs' : '--';
    }

    function initDocPatients() {
        renderDocPatientsList(docPatients);
    }

    function renderDocPatientsList(patients) {
        const list = document.getElementById('docPatientsList');
        if (!list) return;
        list.innerHTML = patients.map(p => `
            <div class="doc-patient-item" onclick="openDocPatientDetail(${p.id})">
                <div class="doc-p-avatar">${p.initials}</div>
                <div class="doc-p-info">
                    <h4>${p.name}</h4>
                    <p>${p.age} yrs · ${p.condition}</p>
                </div>
                <span class="doc-p-badge ${p.status}">${p.status.charAt(0).toUpperCase() + p.status.slice(1)}</span>
            </div>
        `).join('');
    }

    window.filterDocPatients = function (query) {
        const q = query.toLowerCase();
        const filtered = docPatients.filter(p =>
            p.name.toLowerCase().includes(q) || p.condition.toLowerCase().includes(q)
        );
        renderDocPatientsList(filtered);
    };

    window.openDocPatientDetail = function (id) {
        const p = docPatients.find(x => x.id === id);
        if (!p) return;
        document.getElementById('docPatientDetailName').textContent = p.name;
        document.getElementById('docPDetailAvatar').textContent = p.initials;
        document.getElementById('docPDetailFullName').textContent = p.name;
        document.getElementById('docPDetailMeta').textContent = `${p.age} yrs · ${p.gender} · ${p.condition}`;
        document.getElementById('docPDetailVitals').innerHTML = `
            <div class="doc-vital-card"><small>Glucose</small><b>${p.glucose}</b><span class="${p.glucoseStatus}">${p.glucoseStatus.charAt(0).toUpperCase() + p.glucoseStatus.slice(1)}</span></div>
            <div class="doc-vital-card"><small>Heart Rate</small><b>${p.hr}</b><span class="${p.hrStatus}">${p.hrStatus.charAt(0).toUpperCase() + p.hrStatus.slice(1)}</span></div>
            <div class="doc-vital-card"><small>Blood Pressure</small><b>${p.bp}</b><span class="${p.bpStatus}">${p.bpStatus === 'normal' ? 'Normal' : 'Elevated'}</span></div>
            <div class="doc-vital-card"><small>SpO2</small><b>${p.spo2}</b><span class="${p.spo2Status}">${p.spo2Status.charAt(0).toUpperCase() + p.spo2Status.slice(1)}</span></div>
        `;
        // Load saved notes
        const saved = getFromStorage('docNotes_' + id);
        document.getElementById('docPatientNotes').value = saved || '';
        state._docDetailPatientId = id;

        // Show detail page
        document.querySelectorAll('#doctorShell .page').forEach(p => p.classList.remove('active'));
        document.getElementById('docPatientDetailScreen').classList.add('active');
    };

    window.docGoBack = function () {
        document.querySelectorAll('#doctorShell .page').forEach(p => p.classList.remove('active'));
        document.getElementById('docPatientsScreen').classList.add('active');
        // Reset bottom nav
        document.querySelectorAll('#docBottomNav .nav-item').forEach((b, i) => b.classList.toggle('active', i === 1));
    };

    window.saveDocNotes = function () {
        const id = state._docDetailPatientId;
        const notes = document.getElementById('docPatientNotes').value;
        saveToStorage('docNotes_' + id, notes);
        showToast('Notes saved');
    };

    window.docMessagePatient = function () {
        const id = state._docDetailPatientId;
        const p = docPatients.find(x => x.id === id);
        if (!p) return;
        const conv = docConversations.find(c => c.name === p.name);
        if (conv) {
            switchDocTab('docMessages', document.querySelectorAll('#docBottomNav .nav-item')[2]);
            setTimeout(() => openDocChat(conv.id), 100);
        } else {
            showToast('No conversation with this patient');
        }
    };

    window.docCallPatient = function () { showToast('Calling patient...'); };
    window.docSchedulePatient = function () { showToast('Opening scheduler...'); };
    window.showAddPatientModal = function () { showToast('Add patient feature coming soon'); };

    // Doctor Navigation
    window.switchDocTab = function (tab, el) {
        const screenMap = {
            docHome: 'docHomeScreen',
            docPatients: 'docPatientsScreen',
            docMessages: 'docMessagesScreen',
            docProfile: 'docProfileScreen'
        };
        document.querySelectorAll('#doctorShell .page').forEach(p => p.classList.remove('active'));
        const screenId = screenMap[tab];
        if (screenId) document.getElementById(screenId).classList.add('active');
        document.querySelectorAll('#docBottomNav .nav-item').forEach(n => n.classList.remove('active'));
        if (el) el.classList.add('active');

        if (tab === 'docMessages') renderDocConversations();
    };

    window.navigateDoc = function (page) {
        showToast('Notifications');
    };

    // Doctor Messaging
    function renderDocConversations() {
        const container = document.getElementById('docMsgConversations');
        if (!container) return;
        container.innerHTML = docConversations.map(c => `
            <div class="msg-conversation-item" onclick="openDocChat(${c.id})">
                <div class="msg-avatar">${c.initials}</div>
                <div class="msg-conv-info">
                    <div class="msg-conv-top">
                        <h4>${c.name}</h4><small>${c.time}</small>
                    </div>
                    <div class="msg-conv-bottom">
                        <p>${c.lastMsg}</p>
                        ${c.unread ? `<span class="msg-unread-badge">${c.unread}</span>` : ''}
                    </div>
                </div>
            </div>
        `).join('');
    }

    window.openDocChat = function (id) {
        docCurrentChatId = id;
        const conv = docConversations.find(c => c.id === id);
        if (!conv) return;
        document.getElementById('docChatAvatar').textContent = conv.initials;
        document.getElementById('docChatName').textContent = conv.name;
        document.getElementById('docChatStatus').textContent = conv.online ? 'Online' : 'Last seen recently';
        conv.unread = 0;

        // Load or create messages
        if (!docChatMessages[id]) {
            docChatMessages[id] = [
                { from: 'them', text: conv.lastMsg, time: conv.time }
            ];
        }

        renderDocChatMessages();
        document.getElementById('docMsgListView').classList.add('hidden');
        document.getElementById('docMsgChatView').classList.remove('hidden');
    };

    function renderDocChatMessages() {
        const body = document.getElementById('docChatBody');
        const msgs = docChatMessages[docCurrentChatId] || [];
        body.innerHTML = msgs.map(m => `
            <div class="msg-bubble ${m.from === 'me' ? 'msg-sent' : 'msg-received'}">
                ${m.file ? `<div class="msg-attachment"><span class="material-icons-round">description</span>${m.file}</div>` : ''}
                ${m.text ? `<p>${m.text}</p>` : ''}
                <span class="msg-time">${m.time}</span>
            </div>
        `).join('');
        body.scrollTop = body.scrollHeight;
    }

    window.sendDocMessage = function () {
        const input = document.getElementById('docMsgInput');
        const text = input.value.trim();
        if (!text) return;
        const now = new Date();
        const time = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')} ${now.getHours() >= 12 ? 'PM' : 'AM'}`;
        if (!docChatMessages[docCurrentChatId]) docChatMessages[docCurrentChatId] = [];
        docChatMessages[docCurrentChatId].push({ from: 'me', text, time });
        input.value = '';
        renderDocChatMessages();

        // Auto-reply
        setTimeout(() => {
            const replies = [
                'Thank you doctor, I will follow your advice.',
                'Okay, I understand. Will update you soon.',
                'Should I come to the clinic?',
                'I took my medication as prescribed.',
                'My readings have improved since yesterday.'
            ];
            docChatMessages[docCurrentChatId].push({
                from: 'them',
                text: replies[Math.floor(Math.random() * replies.length)],
                time
            });
            renderDocChatMessages();
        }, 1500);
    };

    window.closeDocChat = function () {
        document.getElementById('docMsgChatView').classList.add('hidden');
        document.getElementById('docMsgListView').classList.remove('hidden');
        renderDocConversations();
    };

    window.handleDocFileAttach = function (event) {
        const file = event.target.files[0];
        if (!file) return;
        const now = new Date();
        const time = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')} ${now.getHours() >= 12 ? 'PM' : 'AM'}`;
        if (!docChatMessages[docCurrentChatId]) docChatMessages[docCurrentChatId] = [];
        docChatMessages[docCurrentChatId].push({ from: 'me', file: file.name, text: '', time });
        renderDocChatMessages();
        event.target.value = '';
    };

    window.filterDocMsgList = function (query) {
        const q = query.toLowerCase();
        const container = document.getElementById('docMsgConversations');
        const filtered = docConversations.filter(c => c.name.toLowerCase().includes(q));
        container.innerHTML = filtered.map(c => `
            <div class="msg-conversation-item" onclick="openDocChat(${c.id})">
                <div class="msg-avatar">${c.initials}</div>
                <div class="msg-conv-info">
                    <div class="msg-conv-top"><h4>${c.name}</h4><small>${c.time}</small></div>
                    <div class="msg-conv-bottom"><p>${c.lastMsg}</p>${c.unread ? `<span class="msg-unread-badge">${c.unread}</span>` : ''}</div>
                </div>
            </div>
        `).join('');
    };

    // Doctor Logout
    window.docLogout = function () {
        if (confirm('Are you sure you want to logout?')) {
            saveToStorage('loggedIn', false);
            showToast('Logged out');
            setTimeout(() => location.reload(), 1000);
        }
    };



    // ============================================================
    // CAREGIVER PLATFORM
    // ============================================================

    const cgConversations = [
        { id: 1, name: 'Dr. Wanjiku', initials: 'DW', lastMsg: 'Keep monitoring the glucose levels', time: '10:00 AM', unread: 1, online: true },
        { id: 2, name: 'Dr. Ochieng', initials: 'DO', lastMsg: 'Schedule a follow-up next week', time: 'Yesterday', unread: 0, online: false },
        { id: 3, name: 'Nurse Kamau', initials: 'NK', lastMsg: 'Insulin dose has been adjusted', time: 'Yesterday', unread: 0, online: true },
        { id: 4, name: 'PharmaCare', initials: 'PC', lastMsg: 'Your order is ready for pickup', time: '2 days ago', unread: 0, online: false }
    ];

    let cgCurrentChatId = null;
    let cgChatMessages = {};

    function updateCgStatusTime() {
        const el = document.getElementById('cgStatusTime');
        if (!el) return;
        const now = new Date();
        const h = now.getHours();
        const m = String(now.getMinutes()).padStart(2, '0');
        const ampm = h >= 12 ? 'PM' : 'AM';
        const h12 = h % 12 || 12;
        el.textContent = `${h12}:${m} ${ampm}`;
    }

    function updateCgGreeting() {
        const el = document.getElementById('cgGreeting');
        if (!el) return;
        const h = new Date().getHours();
        let g = 'Good Evening,';
        if (h < 12) g = 'Good Morning,';
        else if (h < 17) g = 'Good Afternoon,';
        el.textContent = g;
    }

    function updateCgProfileDisplay(profile) {
        const firstName = profile.name.split(' ')[0];
        const el = document.getElementById('cgDisplayName');
        if (el) el.textContent = firstName;
        const pn = document.getElementById('cgProfileName');
        if (pn) pn.textContent = profile.name;
        const pr = document.getElementById('cgProfileRelation');
        if (pr) pr.textContent = (profile.relationship || 'Family') + ' Caregiver';
        const pp = document.getElementById('cgProfPatient');
        if (pp) pp.textContent = profile.patientName || '--';
        const pc = document.getElementById('cgProfCondition');
        if (pc) {
            const conds = profile.conditions && profile.conditions.length ? profile.conditions.map(c => c.charAt(0).toUpperCase() + c.slice(1).replace('_', ' ')).join(', ') : '--';
            pc.textContent = conds;
        }
        const ps = document.getElementById('cgProfSince');
        if (ps) ps.textContent = new Date().getFullYear();
        // Update patient card on home screen
        const cpn = document.getElementById('cgPatientName');
        if (cpn) cpn.textContent = profile.patientName || 'Your Loved One';
        const cpc = document.getElementById('cgPatientCondition');
        if (cpc && profile.conditions && profile.conditions.length) {
            cpc.textContent = profile.conditions.map(c => c.charAt(0).toUpperCase() + c.slice(1).replace('_', ' ')).join(', ');
        }
        // Set patient avatar initials
        if (profile.patientName) {
            const initials = profile.patientName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
            const av = document.querySelector('.cg-p-avatar');
            if (av) av.textContent = initials;
        }
    }

    function initCgDashboard() {
        // Set simulated vitals for the patient being monitored
        const glucose = document.getElementById('cgVitalGlucose');
        const hr = document.getElementById('cgVitalHR');
        const bp = document.getElementById('cgVitalBP');
        if (glucose) glucose.textContent = '132 mg/dL';
        if (hr) hr.textContent = '76 bpm';
        if (bp) bp.textContent = '128/82';
    }

    // Caregiver Navigation
    window.switchCgTab = function (tab, el) {
        const screenMap = {
            cgHome: 'cgHomeScreen',
            cgCalendar: 'cgCalendarScreen',
            cgMessages: 'cgMessagesScreen',
            cgProfile: 'cgProfileScreen'
        };
        document.querySelectorAll('#caregiverShell .page').forEach(p => p.classList.remove('active'));
        const screenId = screenMap[tab];
        if (screenId) document.getElementById(screenId).classList.add('active');
        document.querySelectorAll('#cgBottomNav .nav-item').forEach(n => n.classList.remove('active'));
        if (el) el.classList.add('active');

        if (tab === 'cgMessages') renderCgConversations();
    };

    window.navigateCg = function (page) {
        showToast('Notifications');
    };

    // Task toggling
    window.toggleCgTask = function (btn) {
        const item = btn.closest('.cg-task-item');
        const icon = btn.querySelector('.material-icons-round');
        const isDone = item.classList.toggle('done');
        icon.textContent = isDone ? 'check_circle' : 'radio_button_unchecked';

        // Add to activity log
        if (isDone) {
            const taskName = item.querySelector('h4').textContent;
            const now = new Date();
            const time = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')} ${now.getHours() >= 12 ? 'PM' : 'AM'}`;
            const log = document.getElementById('cgActivityLog');
            const entry = document.createElement('div');
            entry.className = 'cg-log-item';
            entry.innerHTML = `<span class="material-icons-round" style="color:#4CAF50">check_circle</span><div><p>${taskName} completed</p><small>Today ${time}</small></div>`;
            log.insertBefore(entry, log.firstChild);
            showToast('Task completed: ' + taskName);
        }
    };

    // Caregiver Quick Actions
    window.cgLogVital = function () {
        const glucose = prompt('Enter glucose reading (mg/dL):');
        if (glucose && !isNaN(glucose)) {
            const el = document.getElementById('cgVitalGlucose');
            if (el) el.textContent = glucose + ' mg/dL';
            const now = new Date();
            const time = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')} ${now.getHours() >= 12 ? 'PM' : 'AM'}`;
            const log = document.getElementById('cgActivityLog');
            const entry = document.createElement('div');
            entry.className = 'cg-log-item';
            entry.innerHTML = `<span class="material-icons-round" style="color:#2196F3">bloodtype</span><div><p>Glucose: ${glucose} mg/dL</p><small>Today ${time}</small></div>`;
            log.insertBefore(entry, log.firstChild);

            // Alert if high
            if (parseInt(glucose) > 180) {
                const banner = document.getElementById('cgAlertBanner');
                if (banner) {
                    banner.querySelector('strong').textContent = 'High Glucose Alert!';
                    banner.querySelector('p').textContent = `Reading ${glucose} mg/dL is above normal range`;
                    banner.style.display = 'flex';
                }
                showToast('⚠️ High glucose reading recorded', 'warning');
            } else {
                showToast('Glucose reading recorded: ' + glucose + ' mg/dL');
            }
        }
    };

    window.cgEmergency = function () {
        if (confirm('🚨 Call emergency services?')) {
            showToast('Calling emergency services...', 'error');
        }
    };

    // Caregiver Messaging
    function renderCgConversations() {
        const container = document.getElementById('cgMsgConversations');
        if (!container) return;
        container.innerHTML = cgConversations.map(c => `
            <div class="msg-conversation-item" onclick="openCgChat(${c.id})">
                <div class="msg-avatar" style="background:linear-gradient(135deg,#9C27B0,#7B1FA2)">${c.initials}</div>
                <div class="msg-conv-info">
                    <div class="msg-conv-top">
                        <h4>${c.name}</h4><small>${c.time}</small>
                    </div>
                    <div class="msg-conv-bottom">
                        <p>${c.lastMsg}</p>
                        ${c.unread ? `<span class="msg-unread-badge">${c.unread}</span>` : ''}
                    </div>
                </div>
            </div>
        `).join('');
    }

    window.openCgChat = function (id) {
        cgCurrentChatId = id;
        const conv = cgConversations.find(c => c.id === id);
        if (!conv) return;
        document.getElementById('cgChatAvatar').textContent = conv.initials;
        document.getElementById('cgChatName').textContent = conv.name;
        document.getElementById('cgChatStatus').textContent = conv.online ? 'Online' : 'Last seen recently';
        conv.unread = 0;

        if (!cgChatMessages[id]) {
            cgChatMessages[id] = [
                { from: 'them', text: conv.lastMsg, time: conv.time }
            ];
        }

        renderCgChatMessages();
        document.getElementById('cgMsgListView').classList.add('hidden');
        document.getElementById('cgMsgChatView').classList.remove('hidden');
    };

    function renderCgChatMessages() {
        const body = document.getElementById('cgChatBody');
        const msgs = cgChatMessages[cgCurrentChatId] || [];
        body.innerHTML = msgs.map(m => `
            <div class="msg-bubble ${m.from === 'me' ? 'msg-sent' : 'msg-received'}">
                ${m.file ? `<div class="msg-attachment"><span class="material-icons-round">description</span>${m.file}</div>` : ''}
                ${m.text ? `<p>${m.text}</p>` : ''}
                <span class="msg-time">${m.time}</span>
            </div>
        `).join('');
        body.scrollTop = body.scrollHeight;
    }

    window.sendCgMessage = function () {
        const input = document.getElementById('cgMsgInput');
        const text = input.value.trim();
        if (!text) return;
        const now = new Date();
        const time = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')} ${now.getHours() >= 12 ? 'PM' : 'AM'}`;
        if (!cgChatMessages[cgCurrentChatId]) cgChatMessages[cgCurrentChatId] = [];
        cgChatMessages[cgCurrentChatId].push({ from: 'me', text, time });
        input.value = '';
        renderCgChatMessages();

        // Auto-reply
        setTimeout(() => {
            const replies = [
                'Thank you for the update. Keep monitoring.',
                'I will review the readings and get back to you.',
                'Please ensure the medication is taken on time.',
                'Good to hear. Continue with the current plan.',
                'If there are any changes, contact us immediately.'
            ];
            cgChatMessages[cgCurrentChatId].push({
                from: 'them',
                text: replies[Math.floor(Math.random() * replies.length)],
                time
            });
            renderCgChatMessages();
        }, 1500);
    };

    window.closeCgChat = function () {
        document.getElementById('cgMsgChatView').classList.add('hidden');
        document.getElementById('cgMsgListView').classList.remove('hidden');
        renderCgConversations();
    };

    window.handleCgFileAttach = function (event) {
        const file = event.target.files[0];
        if (!file) return;
        const now = new Date();
        const time = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')} ${now.getHours() >= 12 ? 'PM' : 'AM'}`;
        if (!cgChatMessages[cgCurrentChatId]) cgChatMessages[cgCurrentChatId] = [];
        cgChatMessages[cgCurrentChatId].push({ from: 'me', file: file.name, text: '', time });
        renderCgChatMessages();
        event.target.value = '';
    };

    // Caregiver Logout
    window.cgLogout = function () {
        if (confirm('Are you sure you want to logout?')) {
            saveToStorage('loggedIn', false);
            showToast('Logged out');
            setTimeout(() => location.reload(), 1000);
        }
    };



})();
