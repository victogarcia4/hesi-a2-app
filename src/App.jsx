import { useState, useEffect, useRef } from "react";

// ─── COLOR TOKENS (light mode) ────────────────────────────────────────────────
const C = {
  bg:        "#ffd500", // bold yellow
  surface:   "#ffffff",
  surface2:  "#f4f4f0",
  border:    "#000000",
  borderMd:  "#000000",
  text:      "#000000",
  textMd:    "#000000",
  textSm:    "#000000",
  textXs:    "#000000",
  blue:      "#0000ff", // electric blue
  blueLt:    "#9999ff",
  blueMd:    "#4d4dff",
  cyan:      "#00ffff",
  cyanLt:    "#ccffff",
  green:     "#00ff00", // neon green
  greenLt:   "#ccffcc",
  greenBd:   "#000000",
  red:       "#ff0000",
  redLt:     "#ffcccc",
  redBd:     "#000000",
  amber:     "#ff9900",
  amberLt:   "#ffdd99",
  purple:    "#ff00ff",
  purpleLt:  "#ffccff",
  purpleBd:  "#000000",
  teal:      "#00ffcc",
  tealLt:    "#99ffee",
};

// ─── LONG EXCERPTS (350+ words each) ──────────────────────────────────────────
const RC_EXCERPTS = [
  {
    id: "rc-a",
    title: "The Importance of Gamification in Healthcare",
    text: `Gamification—the application of game-design elements and principles in non-game contexts—has emerged as a compelling and evidence-informed strategy for improving patient engagement, medication adherence, and overall health outcomes. By incorporating familiar game mechanics such as points, badges, leaderboards, progress bars, and achievement milestones into digital healthcare platforms and mobile applications, providers and health systems can effectively motivate patients to adhere to complex treatment plans, consistently track symptoms, and gradually adopt healthier daily behaviors over time.

The theoretical foundation of gamification draws heavily from behavioral psychology, particularly self-determination theory and operant conditioning. When patients receive immediate, visible feedback for completing a health task—such as logging a blood glucose reading or completing a daily step goal—dopamine pathways are activated in ways similar to those observed in game-playing contexts. Research published in peer-reviewed journals suggests that gamified health applications can increase medication adherence by up to 40% in populations managing chronic diseases such as diabetes, hypertension, and congestive heart failure. In clinical trials, gamified physical rehabilitation programs also led to statistically significant improvements in both exercise frequency and patient-reported satisfaction scores compared to standard physical therapy protocols.

Despite these promising findings, not all stakeholders embrace gamification uncritically. A notable concern raised by behavioral scientists and healthcare ethicists is that extrinsic rewards—such as badges or leaderboard rankings—may inadvertently undermine a patient's intrinsic motivation once the reward system is removed or modified. This phenomenon, known as the overjustification effect, suggests that patients who once engaged in health-promoting behaviors for personal reasons may come to require external incentives to maintain the same behaviors over time.

Additionally, digital health equity is a growing concern. Gamification platforms often presuppose access to smartphones, reliable internet connectivity, and a baseline level of health literacy—resources that are disproportionately unavailable in lower-income and rural patient populations. Critics argue that without intentional design for inclusivity, gamification risks widening rather than narrowing existing health disparities among vulnerable groups.

Despite these valid concerns, the prevailing consensus among healthcare educators, clinical informaticists, and patient engagement specialists is that gamification, when thoughtfully and ethically designed, represents a meaningful net benefit for patient-centered care. The critical factor lies in aligning game mechanics with authentic clinical goals and measurable health outcomes, rather than optimizing solely for entertainment value or superficial engagement metrics. Nurses and allied health professionals play a pivotal role in recommending and evaluating gamified tools as part of holistic, individualized care planning.`,
    questions: [
      { id:"rca1", timer:60, stem:"What is the MAIN IDEA of this passage?", choices:["Gamification, thoughtfully designed, improves patient engagement and health outcomes.","Games are more effective than traditional medicine for chronic diseases.","Patients universally prefer entertainment over clinical care.","Extrinsic rewards permanently undermine all intrinsic motivation."], answer:0, rationale:"The passage argues gamification benefits patient engagement and outcomes when thoughtfully applied, despite valid criticisms." },
      { id:"rca2", timer:60, stem:"Which detail BEST supports the author's claim about gamification's effectiveness?", choices:["Gamification originated from video-game design principles.","Gamified apps can increase medication adherence by up to 40%.","Critics argue extrinsic rewards reduce long-term motivation.","Leaderboards are the most common gamification tool used."], answer:1, rationale:"The 40% adherence statistic is the only concrete quantitative data point directly supporting effectiveness." },
      { id:"rca3", timer:60, stem:"The author's tone toward gamification in healthcare is BEST described as:", choices:["Strongly opposed to its use","Cautiously optimistic about its potential","Completely neutral and non-committal","Dismissive of all critical perspectives"], answer:1, rationale:"The author acknowledges critics and equity concerns but ultimately concludes gamification represents a 'net benefit'—cautiously optimistic." },
      { id:"rca4", timer:60, stem:"Which statement from the passage is an OPINION rather than a fact?", choices:["Gamification represents a meaningful net benefit for patient-centered care.","Gamified apps can increase medication adherence by up to 40%.","Gamification uses points, badges, and leaderboards as mechanics.","Extrinsic rewards may activate the overjustification effect."], answer:0, rationale:"'Meaningful net benefit' is a value judgment—an opinion—not a verifiable, measurable fact." },
    ]
  },
  {
    id: "rc-b",
    title: "The Hydrological Cycle and Global Freshwater Systems",
    text: `The water cycle, formally known as the hydrological cycle, is the continuous, planet-wide movement of water through Earth's interconnected systems—encompassing the atmosphere, lithosphere, biosphere, and hydrosphere. Far from a simple loop, the hydrological cycle is a dynamic, multi-pathway process that sustains virtually all terrestrial and aquatic ecosystems, regulates global and regional climates, and distributes the freshwater resources upon which human civilization fundamentally depends.

The four primary stages of the water cycle are evaporation, condensation, precipitation, and collection, though scientists recognize numerous sub-processes that occur simultaneously within this broader framework. Evaporation is primarily driven by solar energy, which provides the thermal force necessary to convert liquid water from the surfaces of oceans, lakes, rivers, and moist soil into invisible water vapor that rises into the atmosphere. Transpiration—the release of water vapor through the stomata of plant leaves—is an equally significant contributor to atmospheric moisture, and the combined process is termed evapotranspiration when studied at the landscape or regional scale.

As water vapor rises into the upper layers of the troposphere, it encounters progressively cooler air temperatures. When the surrounding air reaches its dew point—the specific temperature at which it can no longer retain all of its water vapor—condensation begins. Water molecules condense around microscopic airborne particles known as condensation nuclei, which may include dust, sea salt, smoke, or pollen. This nucleation process forms the tiny visible droplets that aggregate over time into clouds and fog. When cloud droplets collide, coalesce, and grow sufficiently heavy, precipitation occurs in the form of rain, snow, sleet, freezing rain, or hail, depending on atmospheric temperature profiles and pressure gradients.

Precipitation that reaches Earth's surface follows several distinct pathways determined by landscape, geology, and land cover. Water may infiltrate the soil to slowly recharge underground aquifers that communities depend on for drinking water, flow across the land surface as runoff to replenish rivers and reservoirs, or be temporarily stored in snowpack, glaciers, and ice sheets. These collected water sources eventually re-enter the cycle through evaporation and transpiration, perpetuating the continuous loop.

Human activities are increasingly and measurably disrupting the natural balance of the hydrological cycle. Widespread deforestation reduces evapotranspiration rates and dramatically increases surface runoff, leading to accelerated soil erosion and altered regional precipitation patterns. Industrial and agricultural pollution introduces persistent contaminants into surface water and groundwater systems, threatening the long-term safety of freshwater supplies. Climate change, driven primarily by anthropogenic greenhouse gas emissions, is further intensifying the hydrological cycle—producing more extreme precipitation events, prolonged and severe droughts, accelerated glacial melt, and rising sea levels. Environmental scientists and global health policymakers now widely agree that protecting the integrity of the water cycle is among the most urgent priorities for ensuring long-term planetary and human health.`,
    questions: [
      { id:"rcb1", timer:60, stem:"What is the MAIN IDEA of this passage?", choices:["The water cycle continuously moves water through Earth's systems and is vital for life and human health.","Solar energy is the sole driver of all climate change phenomena.","Precipitation is the single most important stage of the water cycle.","Deforestation is the primary cause of current global water scarcity."], answer:0, rationale:"The passage describes all stages of the hydrological cycle, its global importance, and threats to it—a comprehensive main idea." },
      { id:"rcb2", timer:60, stem:"According to the passage, what initiates condensation in the atmosphere?", choices:["Increased solar radiation at Earth's surface","Rising water vapor cooling to its dew point","Precipitation collecting in rivers and aquifers","Industrial pollution releasing condensation nuclei"], answer:1, rationale:"The passage explicitly states vapor 'rises and encounters cooler temperatures' until it reaches its dew point, triggering condensation." },
      { id:"rcb3", timer:60, stem:"The author's PRIMARY PURPOSE in the final paragraph is to:", choices:["Celebrate recent industrial and agricultural progress","Introduce an unrelated environmental topic","Warn that human activity is measurably threatening the water cycle","Suggest the hydrological cycle has already broken down irreparably"], answer:2, rationale:"The final paragraph systematically lists human disruptions (deforestation, pollution, climate change) and frames freshwater protection as urgent." },
      { id:"rcb4", timer:60, stem:"Which of the following is a FACT rather than an opinion?", choices:["Protecting the water cycle is the most urgent environmental priority globally.","Human activities are increasingly disrupting the hydrological cycle.","The four primary stages are evaporation, condensation, precipitation, and collection.","Climate change poses a more serious threat than pollution to freshwater systems."], answer:2, rationale:"Naming the four defined stages of the cycle is a verifiable, objective fact stated directly in the passage." },
    ]
  }
];

// ─── A&P QUESTIONS (30) ────────────────────────────────────────────────────────
const AP_QUESTIONS = [
  {id:"ap01",timer:60,cat:"Endocrine",stem:"Which gland secretes cerumen (earwax)?",choices:["Parotid","Ceruminous","Sebaceous","Lacrimal"],answer:1,rationale:"Ceruminous glands are modified apocrine sweat glands lining the external auditory canal."},
  {id:"ap02",timer:60,cat:"Endocrine",stem:"Which gland is called the 'master gland' of the endocrine system?",choices:["Adrenal","Anterior pituitary","Thyroid","Pineal"],answer:1,rationale:"Anterior pituitary secretes tropic hormones that regulate thyroid, adrenal cortex, and gonads."},
  {id:"ap03",timer:60,cat:"Endocrine",stem:"Oxytocin during childbirth is an example of which feedback loop?",choices:["Negative feedback","Positive feedback","Homeostatic reset","Antagonistic inhibition"],answer:1,rationale:"Contractions → more oxytocin → stronger contractions — a positive (self-amplifying) feedback loop."},
  {id:"ap04",timer:60,cat:"Endocrine",stem:"Which hormone surge triggers ovulation?",choices:["Estrogen","Progesterone","LH (Luteinizing Hormone)","FSH"],answer:2,rationale:"The midcycle LH surge (~day 14) causes follicle rupture and egg release."},
  {id:"ap05",timer:60,cat:"Endocrine",stem:"Cortisol is secreted by which structure?",choices:["Adrenal medulla","Thyroid","Adrenal cortex","Anterior pituitary"],answer:2,rationale:"Adrenal cortex → glucocorticoids (cortisol). Medulla → catecholamines (epinephrine, norepinephrine)."},
  {id:"ap06",timer:60,cat:"Skeletal",stem:"What is the FIRST stage of bone fracture healing?",choices:["Hematoma formation","Fibrocartilaginous callus","Bony callus","Remodeling"],answer:0,rationale:"Sequence: Hematoma → Fibrocartilaginous callus → Bony callus → Remodeling."},
  {id:"ap07",timer:60,cat:"Skeletal",stem:"Which cells BUILD new bone tissue?",choices:["Osteoclasts","Osteoblasts","Osteocytes","Chondrocytes"],answer:1,rationale:"Osteoblasts = bone builders (deposit matrix). Osteoclasts = bone breakers (resorption)."},
  {id:"ap08",timer:60,cat:"Skeletal",stem:"The sagittal plane divides the body into:",choices:["Superior and inferior halves","Anterior and posterior halves","Left and right halves","Proximal and distal halves"],answer:2,rationale:"Sagittal = Left | Right. Transverse = Top/Bottom. Coronal/Frontal = Front/Back."},
  {id:"ap09",timer:60,cat:"Skeletal",stem:"The wrist is _____ to the elbow.",choices:["Proximal","Medial","Lateral","Distal"],answer:3,rationale:"Distal = farther from the trunk. The wrist is farther from the body's center than the elbow."},
  {id:"ap10",timer:60,cat:"Skeletal",stem:"The mandible is classified as which bone type?",choices:["Long","Short","Flat","Irregular"],answer:3,rationale:"Irregular bones have complex shapes not fitting other categories — mandible, vertebrae, and some facial bones."},
  {id:"ap11",timer:60,cat:"Reproductive",stem:"Where does fertilization most commonly occur?",choices:["Uterus","Ovary","Vagina","Fallopian tube"],answer:3,rationale:"Fertilization typically occurs in the ampulla of the fallopian (uterine) tube."},
  {id:"ap12",timer:60,cat:"Reproductive",stem:"Seminal vesicles contribute which substance to semen?",choices:["Sperm cells","Acid pH buffer","Fructose (energy source)","Testosterone"],answer:2,rationale:"Seminal vesicles produce fructose-rich alkaline fluid (~60% of semen volume) serving as sperm fuel."},
  {id:"ap13",timer:60,cat:"Reproductive",stem:"Which hormone maintains the uterine lining during pregnancy?",choices:["Estrogen","FSH","LH","Progesterone"],answer:3,rationale:"Progesterone = 'pro-gestation.' Maintains endometrium; its drop triggers menstruation."},
  {id:"ap14",timer:60,cat:"Reproductive",stem:"The female urethra functions to:",choices:["Transport urine and reproductive fluids","Transport urine only","Transport eggs to the uterus","Store reproductive hormones"],answer:1,rationale:"Female urethra = urine ONLY. Male urethra carries urine AND semen (not simultaneously)."},
  {id:"ap15",timer:60,cat:"Cell Biology",stem:"Active transport differs from passive transport because it:",choices:["Moves molecules down a gradient","Requires no energy","Requires ATP","Occurs only in neurons"],answer:2,rationale:"Active transport moves solutes AGAINST their concentration gradient — requires ATP energy."},
  {id:"ap16",timer:60,cat:"Cell Biology",stem:"A red blood cell placed in a hypotonic solution will:",choices:["Crenate (shrink)","Remain unchanged","Lyse (burst)","Form a protective cyst"],answer:2,rationale:"Hypotonic = more water outside → water rushes INTO the cell → it swells and lyses (bursts)."},
  {id:"ap17",timer:60,cat:"Cell Biology",stem:"A red blood cell placed in a hypertonic solution will:",choices:["Lyse (burst)","Crenate (shrink)","Divide by mitosis","Actively absorb electrolytes"],answer:1,rationale:"Hypertonic = more solute outside → water leaves the cell → crenation (shriveling/scalloping)."},
  {id:"ap18",timer:60,cat:"Cell Biology",stem:"Osmosis is defined as:",choices:["Active movement of ions across membranes","Diffusion of water across a semipermeable membrane","Transport of glucose via carrier proteins","Movement of large molecules via endocytosis"],answer:1,rationale:"Osmosis = passive diffusion of WATER (solvent) from areas of low solute to high solute concentration."},
  {id:"ap19",timer:60,cat:"Cell Biology",stem:"Meiosis produces cells with how many chromosomes?",choices:["46 (diploid)","23 (haploid)","92 (tetraploid)","2 (monoploid)"],answer:1,rationale:"Meiosis → gametes (sperm/eggs) with 23 chromosomes (haploid). Mitosis → 46 chromosomes (diploid)."},
  {id:"ap20",timer:60,cat:"Cell Biology",stem:"During which phase of mitosis do chromosomes align at the cell's equatorial plate?",choices:["Prophase","Anaphase","Metaphase","Telophase"],answer:2,rationale:"META-phase = Middle. Chromosomes line up at the metaphase plate, ready to be pulled apart."},
  {id:"ap21",timer:60,cat:"Cell Biology",stem:"Which organelle is responsible for protein synthesis?",choices:["Mitochondria","Lysosome","Ribosome","Golgi apparatus"],answer:2,rationale:"Ribosomes translate mRNA into proteins. Found free in cytoplasm or bound to rough ER."},
  {id:"ap22",timer:60,cat:"Microbiology",stem:"What is the causative agent of Syphilis?",choices:["Neisseria gonorrhoeae","Treponema pallidum","Chlamydia trachomatis","Candida albicans"],answer:1,rationale:"Treponema pallidum is the spirochete bacterium causing syphilis — a classic HESI V1 question."},
  {id:"ap23",timer:60,cat:"Digestion",stem:"Where does digestion BEGIN?",choices:["Stomach","Small intestine","Esophagus","Oral cavity (mouth)"],answer:3,rationale:"Mechanical (mastication) and chemical (salivary amylase) digestion both begin in the oral cavity."},
  {id:"ap24",timer:60,cat:"Hematology",stem:"Which blood type is the universal DONOR for red blood cells?",choices:["AB Positive","O Positive","A Negative","O Negative"],answer:3,rationale:"O Negative has no A, B antigens and no Rh factor — compatible with ALL recipient blood types."},
  {id:"ap25",timer:60,cat:"Integumentary",stem:"Which layer of the epidermis is the DEEPEST (closest to the dermis)?",choices:["Stratum corneum","Stratum granulosum","Stratum spinosum","Stratum basale"],answer:3,rationale:"Mnemonic deep→surface: Come Let's Get Sun Burned → Corneum, Lucidum, Granulosum, Spinosum, Basale (reversed)."},
  {id:"ap26",timer:60,cat:"Cell Biology",stem:"Mitosis produces:",choices:["4 haploid daughter cells","2 diploid daughter cells","2 haploid daughter cells","4 diploid daughter cells"],answer:1,rationale:"Mitosis → 2 genetically identical diploid (46-chromosome) daughter cells for growth and repair."},
  {id:"ap27",timer:60,cat:"Anatomy",stem:"The coronal (frontal) plane divides the body into:",choices:["Left and right halves","Superior and inferior halves","Anterior and posterior halves","Medial and lateral halves"],answer:2,rationale:"Coronal/Frontal plane = divides into Front (anterior) and Back (posterior) portions."},
  {id:"ap28",timer:60,cat:"Anatomy",stem:"Which structure is MORE medial: the nose or the ear?",choices:["Ear","Nose","Both are equally medial","Neither—both are lateral"],answer:1,rationale:"Medial = closer to the midline of the body. The nose sits on the midline; the ears are lateral."},
  {id:"ap29",timer:60,cat:"Endocrine",stem:"FSH (Follicle-Stimulating Hormone) primarily acts to:",choices:["Directly trigger ovulation","Stimulate follicle growth and maturation in the ovary","Maintain the corpus luteum","Inhibit the hypothalamus"],answer:1,rationale:"FSH stimulates follicular growth and maturation. The LH surge then triggers actual ovulation."},
  {id:"ap30",timer:60,cat:"Cell Biology",stem:"Which organelle is responsible for digesting worn-out organelles and cellular debris?",choices:["Ribosome","Mitochondria","Lysosome","Peroxisome"],answer:2,rationale:"Lysosomes contain hydrolytic enzymes for intracellular digestion (autophagy) — the cell's 'cleanup crew.'"},

  // ── Bones ────────────────────────────────────────────────────────────────
  {id:"ap31",timer:60,cat:"Bones",stem:"The femur (thigh bone) is classified as a:",choices:["Long bone","Short bone","Flat bone","Irregular bone"],answer:0,rationale:"Long bones are longer than wide and include the femur, humerus, tibia, and fibula."},
  {id:"ap32",timer:60,cat:"Bones",stem:"What is the name of the largest bone in the arm?",choices:["Humerus","Radius","Ulna","Carpals"],answer:0,rationale:"The humerus is the single bone of the upper arm, extending from the shoulder to the elbow."},
  {id:"ap33",timer:60,cat:"Bones",stem:"A ________ fracture occurs when the broken bone is exposed to the outside by an opening in the skin.",choices:["Compound","Stress","Greenstick","Comminuted"],answer:0,rationale:"A compound (open) fracture breaks through the skin. A greenstick fracture is incomplete; comminuted = shattered into fragments."},
  {id:"ap34",timer:60,cat:"Bones",stem:"The long shaft of a bone such as the femur is called its:",choices:["Epiphysis","Diaphysis","Periosteum","Medullary cavity"],answer:1,rationale:"Diaphysis = the cylindrical shaft. Epiphysis = the ends. Periosteum = the outer membrane covering the bone."},
  {id:"ap35",timer:60,cat:"Bones",stem:"Spongy bone is also referred to as __________ bone.",choices:["Cortical","Compact","Cancellous","Lamellar"],answer:2,rationale:"Cancellous (spongy) bone has a lattice-like trabeculae structure and is found at the epiphyses of long bones."},
  {id:"ap36",timer:60,cat:"Bones",stem:"The center of each osteon contains the:",choices:["Lacunae","Central (Haversian) canal","Canaliculi","Lamella"],answer:1,rationale:"The Haversian (central) canal runs through the core of each osteon, carrying blood vessels and nerves."},
  {id:"ap37",timer:60,cat:"Bones",stem:"Which of the following is NOT a cranial bone?",choices:["Parietal","Occipital","Sphenoid","Lacrimal"],answer:3,rationale:"The lacrimal bone is a facial bone (part of the medial orbital wall), not a cranial bone. The 8 cranial bones include frontal, parietal (×2), temporal (×2), occipital, sphenoid, and ethmoid."},
  {id:"ap38",timer:60,cat:"Bones",stem:"How many lumbar vertebrae are there?",choices:["Four","Five","Seven","Twelve"],answer:1,rationale:"Spinal column: 7 Cervical, 12 Thoracic, 5 Lumbar, 1 Sacrum, 1 Coccyx. Mnemonic: Breakfast at 7, Lunch at 12, Dinner at 5."},
  {id:"ap39",timer:60,cat:"Bones",stem:"Which organ system is the location of blood cell production?",choices:["Lymphatic","Cardiovascular","Integumentary","Skeletal"],answer:3,rationale:"Hematopoiesis (blood cell production) occurs in the red bone marrow housed within the skeletal system."},
  {id:"ap40",timer:60,cat:"Bones",stem:"The cells responsible for removing excess bone tissue after the fracture repair process are:",choices:["Osteoblasts","Osteocytes","Chondrocytes","Osteoclasts"],answer:3,rationale:"Osteoclasts resorb (break down) bone. Osteoblasts build it. After fracture repair, osteoclasts remodel excess callus."},

  // ── Joints ───────────────────────────────────────────────────────────────
  {id:"ap41",timer:60,cat:"Joints",stem:"The parietal and temporal bones of the skull are joined by a:",choices:["Cartilage","Ligament","Suture","Tendon"],answer:2,rationale:"Sutures are immovable fibrous joints unique to the skull, interlocking cranial bones tightly."},
  {id:"ap42",timer:60,cat:"Joints",stem:"Which of the following is NOT a synovial joint?",choices:["Ball-and-socket","Hinge","Pivot","Symphysis pubis"],answer:3,rationale:"The symphysis pubis is a cartilaginous (amphiarthrotic) joint, not synovial. Synovial joints have a fluid-filled cavity."},
  {id:"ap43",timer:60,cat:"Joints",stem:"Bones of a synovial joint are held together by:",choices:["Tendons","Cartilage","Sutures","A joint capsule"],answer:3,rationale:"The fibrous joint capsule (reinforced by ligaments) encloses the synovial cavity and holds bones together."},
  {id:"ap44",timer:60,cat:"Joints",stem:"Which of the following movements could occur at the hip joint?",choices:["Extension only","Adduction only","Rotation only","All of these (extension, adduction, rotation)"],answer:3,rationale:"The hip is a ball-and-socket joint allowing multiaxial movement: flexion, extension, abduction, adduction, rotation, and circumduction."},
  {id:"ap45",timer:60,cat:"Joints",stem:"Which type of joint allows the most possible movements?",choices:["Hinge","Pivot","Saddle","Ball-and-socket"],answer:3,rationale:"Ball-and-socket joints (hip, shoulder) permit multiaxial movement in all planes. Hinge and pivot are uniaxial."},
  {id:"ap46",timer:60,cat:"Joints",stem:"What is the movement called that brings the foot closer to the shin?",choices:["Plantar flexion","Inversion","Eversion","Dorsiflexion"],answer:3,rationale:"Dorsiflexion = pulling the foot toward the shin (↑ angle). Plantar flexion = pointing toes down (like a ballet dancer)."},
  {id:"ap47",timer:60,cat:"Joints",stem:"When you turn your head to look over your shoulder, that is an example of:",choices:["Flexion","Abduction","Circumduction","Rotation"],answer:3,rationale:"Rotation = movement around a longitudinal axis. The atlas-axis (C1-C2) pivot joint enables this head rotation."},
];

// ─── MATH QUESTIONS (5) ───────────────────────────────────────────────────────
const MATH_QUESTIONS = [
  {id:"m01",timer:60,stem:"A patient weighs 154 lbs. What is their weight in kilograms?",formula:"kg = lbs ÷ 2.2",choices:["60 kg","70 kg","75 kg","80 kg"],answer:1,rationale:"154 ÷ 2.2 = 70 kg. Key conversion: 1 kg = 2.2 lbs."},
  {id:"m02",timer:60,stem:"A child has a fever of 104°F. Convert this temperature to Celsius.",formula:"°C = (°F − 32) ÷ 1.8",choices:["36.0°C","37.5°C","40.0°C","42.2°C"],answer:2,rationale:"(104 − 32) ÷ 1.8 = 72 ÷ 1.8 = 40.0°C."},
  {id:"m03",timer:60,stem:"Order: 750 mg Amoxicillin. Available: 250 mg / 5 mL. How many mL to give?",formula:"(Desired ÷ Have) × Quantity",choices:["10 mL","12.5 mL","15 mL","20 mL"],answer:2,rationale:"(750 ÷ 250) × 5 = 3 × 5 = 15 mL."},
  {id:"m04",timer:60,stem:"Infuse 600 mL of NS over 4 hours. Drop factor: 20 gtt/mL. What is the drip rate in gtt/min?",formula:"(Total mL ÷ Time in min) × Drop factor",choices:["50 gtt/min","40 gtt/min","25 gtt/min","60 gtt/min"],answer:0,rationale:"600 ÷ 240 min = 2.5 mL/min × 20 = 50 gtt/min."},
  {id:"m05",timer:60,stem:"A patient drank 2 cups of broth and 8 oz of juice. What is their total intake in mL?",formula:"1 cup = 8 oz | 1 oz = 30 mL",choices:["600 mL","720 mL","840 mL","960 mL"],answer:1,rationale:"2 cups = 16 oz + 8 oz = 24 oz total. 24 × 30 mL = 720 mL."},
];

// ─── CONTROLLABLE TIMER BAR ───────────────────────────────────────────────────
function TimerBar({ seconds, total, onExpire, timerKey, autoStart = false }) {
  const [rem, setRem]       = useState(seconds);
  const [running, setRun]   = useState(autoStart);
  const tickRef             = useRef(null);

  // Reset when the key (question) changes
  useEffect(() => {
    clearInterval(tickRef.current);
    setRem(seconds);
    setRun(autoStart);
  }, [timerKey, seconds, autoStart]);

  useEffect(() => {
    if (!running) { clearInterval(tickRef.current); return; }
    tickRef.current = setInterval(() => {
      setRem(r => {
        if (r <= 1) { clearInterval(tickRef.current); setRun(false); onExpire?.(); return 0; }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(tickRef.current);
  }, [running]);

  const stop = () => { clearInterval(tickRef.current); setRun(false); setRem(seconds); };
  const pct  = (rem / total) * 100;
  const barClr = pct > 50 ? "#22c55e" : pct > 20 ? "#f59e0b" : "#ef4444";
  const expired = rem === 0;

  return (
    <div style={{ background: C.surface2, border:`3px solid #000`, padding:"10px 14px", marginBottom:14, boxShadow: "4px 4px 0px #000", transform: "rotate(-1deg)" }}>
      {/* Controls row */}
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
        {!expired && !running && (
          <button onClick={() => setRun(true)} style={timerBtn("#15803d","#dcfce7","#86efac")}>▶ Start Timer</button>
        )}
        {running && (
          <button onClick={() => setRun(false)} style={timerBtn("#b45309","#fef3c7","#fcd34d")}>⏸ Pause</button>
        )}
        {(running || (!running && rem < total && rem > 0)) && (
          <button onClick={stop} style={timerBtn("#b91c1c","#fee2e2","#fca5a5")}>⏹ Reset</button>
        )}
        <span style={{ marginLeft:"auto", fontSize:16, fontWeight:700, color: expired?"#b91c1c": pct<=20?"#b45309":"#334155" }}>
          {expired ? "⏰ TIME'S UP" : `${Math.floor(rem/60)}:${String(rem%60).padStart(2,"0")}`}
        </span>
      </div>
      {/* Bar */}
      <div style={{ background:"#fff", border:"3px solid #000", height:20, overflow:"hidden", boxShadow:"4px 4px 0px #000" }}>
        <div style={{ width:`${pct}%`, height:"100%", background: barClr, transition:"width 1s linear" }} />
      </div>
    </div>
  );
}

const timerBtn = (bg, lt, bd) => ({
  background: lt, border:`3px solid #000`, color: "#000",
  padding:"4px 12px", fontSize:18, fontWeight:900,
  cursor:"pointer", fontFamily:"inherit", textTransform:"uppercase"
});

// ─── CHOICE BUTTON ────────────────────────────────────────────────────────────
function ChoiceBtn({ label, idx, status, onClick }) {
  const cfg = {
    default:   { bg:C.surface,  bd:"#000", tx:"#000",  ic:"○" },
    selected:  { bg:C.cyanLt,   bd:"#000", tx:"#000",  ic:"◉" },
    correct:   { bg:C.greenLt,  bd:"#000", tx:"#000",  ic:"✓" },
    incorrect: { bg:C.redLt,    bd:"#000", tx:"#000",  ic:"✗" },
    disabled:  { bg:C.surface2, bd:"#000", tx:"#000",  ic:"○" },
  }[status] || { bg:C.surface, bd:"#000", tx:"#000", ic:"○" };
  const locked = ["correct","incorrect","disabled"].includes(status);
  return (
    <button onClick={locked ? undefined : onClick} style={{
      display:"flex", alignItems:"flex-start", gap:10, width:"100%",
      background:cfg.bg, border:`3px solid #000`, color:cfg.tx,
      padding:"11px 14px", marginBottom:12, textAlign:"left",
      cursor:locked?"default":"pointer", fontSize:18, fontFamily:"inherit",
      lineHeight:1.45, transform: "rotate(0.5deg)"
    }}>
      <span style={{ minWidth:16, fontWeight:700, marginTop:1 }}>{cfg.ic}</span>
      <span><strong style={{ marginRight:6 }}>{String.fromCharCode(65+idx)}.</strong>{label}</span>
    </button>
  );
}

// ─── CALCULATOR ───────────────────────────────────────────────────────────────
function Calculator({ onClose }) {
  const [expr, setExpr] = useState("");
  const press = v => {
    if (v==="C")  { setExpr(""); return; }
    if (v==="⌫") { setExpr(e => e.slice(0,-1)); return; }
    if (v==="=")  {
      try {
        const r = Function("return " + expr.replace(/×/g,"*").replace(/÷/g,"/").replace(/−/g,"-").replace(/%/g,"/100"))();
        setExpr(parseFloat(r.toFixed(6)).toString());
      } catch { setExpr("ERR"); }
      return;
    }
    setExpr(e => e + v);
  };
  const rows=[["7","8","9","÷"],["4","5","6","×"],["1","2","3","−"],["0",".","=","+"],["%","C","⌫",""]];
  const ops=["÷","×","−","=","+","%"];
  return (
    <div style={{ position:"fixed",bottom:82,right:20,width:216,zIndex:100,background:C.surface,border:`3px solid #000`,borderRadius:0,padding:14,boxShadow:"8px 8px 0px #000" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10 }}>
        <span style={{ color:C.blue,fontSize:16,fontWeight:700 }}>🔢 CALCULATOR</span>
        <button onClick={onClose} style={{ background:"none",border:"none",color:C.textSm,cursor:"pointer",fontSize:16 }}>✕</button>
      </div>
      <div style={{ background:C.surface2,border:`3px solid #000`,borderRadius:0,padding:"8px 12px",textAlign:"right",fontSize:18,fontWeight:900,color:"#000",minHeight:36,wordBreak:"break-all",marginBottom:10 }}>
        {expr||"0"}
      </div>
      {rows.map((row,ri)=>(
        <div key={ri} style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:4,marginBottom:4 }}>
          {row.map((b,bi)=>b?(
            <button key={bi} onClick={()=>press(b)} style={{
              background:ops.includes(b)?C.blueLt:b==="C"?C.redLt:C.surface2,
              color:ops.includes(b)?C.blue:b==="C"?C.red:C.text,
              border:`3px solid #000`,borderRadius:0,padding:"9px 4px",cursor:"pointer",fontSize:18,fontWeight:900,fontFamily:"inherit"}}>{b}</button>
          ):<div key={bi}/>)}
        </div>
      ))}
    </div>
  );
}

// ─── SCORE SUMMARY ────────────────────────────────────────────────────────────
function ScoreSummary({ questions, answers, onRetry, label }) {
  const score = questions.reduce((a,q,i)=>a+(answers[i]===q.answer?1:0),0);
  const pct   = Math.round((score/questions.length)*100);
  const [icon,grade,bdr,blt] = pct>=90 ? ["🏆","Excellent",C.green,C.greenLt] : pct>=75 ? ["✅","Passing",C.cyan,C.cyanLt] : pct>=60 ? ["⚠️","Borderline",C.amber,C.amberLt] : ["❌","Needs Work",C.red,C.redLt];
  return (
    <div style={{ width:'100%',margin:"0 auto" }}>
      <div style={{ background:blt,border:`4px solid #000`,padding:28,textAlign:"center",marginBottom:20,boxShadow:"6px 6px 0px #000",transform:"rotate(1.5deg)" }}>
        <div style={{ fontSize:60,marginBottom:8 }}>{icon}</div>
        <div style={{ color:bdr,fontSize:40,fontWeight:700 }}>{score}/{questions.length}</div>
        <div style={{ color:C.textMd,fontSize:18 }}>{pct}% — {grade}</div>
        <div style={{ color:C.textSm,fontSize:16,marginTop:4 }}>{label}</div>
      </div>
      <div style={{ display:"flex",flexDirection:"column",gap:8,marginBottom:20 }}>
        {questions.map((q,i)=>{
          const ok=answers[i]===q.answer;
          return (
            <div key={q.id} style={{ background:ok?C.greenLt:C.redLt,border:`3px solid #000`,padding:14,boxShadow:"4px 4px 0px #000",marginBottom:10 }}>
              <div style={{ color:C.text,fontSize:16,fontWeight:600,marginBottom:4 }}>{ok?"✓":"✗"} Q{i+1}: {q.stem}</div>
              {q.formula&&<div style={{ color:C.blue,fontSize:18,marginBottom:4 }}>📐 {q.formula}</div>}
              <div style={{ color:ok?C.green:C.red,fontSize:16 }}>
                {ok?`✓ ${q.choices[q.answer]}`:`✗ You: ${answers[i]>=0?q.choices[answers[i]]:"No answer"} | Correct: ${q.choices[q.answer]}`}
              </div>
              <div style={{ color:C.textSm,fontSize:16,marginTop:5,borderTop:`3px solid #000`,paddingTop:5 }}>💡 {q.rationale}</div>
            </div>
          );
        })}
      </div>
      <button onClick={onRetry} style={{ width:"100%",padding:13,background:C.blue,color:"#000",border:"3px solid #000",boxShadow:"4px 4px 0px #000",cursor:"pointer",fontSize:18,fontWeight:900,fontFamily:"inherit",textTransform:"uppercase" }}>↺ Retry Section</button>
    </div>
  );
}

// ─── QUIZ ENGINE ──────────────────────────────────────────────────────────────
function QuizEngine({ questions, mode, tkKey }) {
  const [idx,setIdx]=useState(0);
  const [sel,setSel]=useState(null);
  const [rev,setRev]=useState(false);
  const [ans,setAns]=useState([]);
  const [done,setDone]=useState(false);
  const isStudy=mode==="study";
  const q=questions[idx];

  const select=(ci)=>{ if(rev) return; setSel(ci); if(isStudy) setRev(true); };
  const advance=()=>{
    const a=[...ans, sel!==null?sel:-1];
    if(idx+1>=questions.length){setAns(a);setDone(true);return;}
    setAns(a); setIdx(i=>i+1); setSel(null); setRev(false);
  };
  const retry=()=>{ setIdx(0);setSel(null);setRev(false);setAns([]);setDone(false); };
  if(done) return <ScoreSummary questions={questions} answers={ans} onRetry={retry} label={`${isStudy?"Study":"Test"} Mode`}/>;

  const status=(ci)=>{ if(!rev) return ci===sel?"selected":"default"; if(ci===q.answer) return "correct"; if(ci===sel) return "incorrect"; return "disabled"; };
  const canNext=isStudy?rev:(sel!==null);

  return (
    <div style={{ width:'100%',margin:"0 auto" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10 }}>
        <span style={{ color:C.textSm,fontSize:16 }}>Question {idx+1} / {questions.length}</span>
        {q.cat&&<span style={{ background:C.cyanLt,padding:"2px 11px",borderRadius:0,fontSize:18,fontWeight:700,border:`3px solid #000`,boxShadow:"2px 2px 0px #000",color:"#000" }}>{q.cat}</span>}      </div>
      <TimerBar timerKey={`${tkKey}-${idx}`} seconds={q.timer} total={q.timer} onExpire={isStudy?()=>{setRev(true);if(sel===null)setSel(-1);}:undefined} autoStart={!isStudy}/>
      <div style={{ background:C.surface,border:`3px solid #000`,padding:18,marginBottom:14,boxShadow:"6px 6px 0px #000",transform:"rotate(-0.5deg)" }}>
        {q.formula&&<div style={{ background:C.blueLt,border:`3px solid #000`,borderRadius:0,boxShadow:"4px 4px 0px #000",padding:"8px 12px",marginBottom:12,color:C.blue,fontSize:16 }}>📐 <strong>Formula:</strong> {q.formula}</div>}
        <p style={{ color:C.text,fontSize:20,margin:0,lineHeight:1.55 }}>{q.stem}</p>
      </div>
      {q.choices.map((c,ci)=><ChoiceBtn key={ci} label={c} idx={ci} status={status(ci)} onClick={()=>select(ci)}/>)}
      {isStudy&&rev&&<div style={{ background:C.greenLt,border:`3px solid #000`,padding:12,marginTop:6,marginBottom:12,color:"#000",fontSize:16,boxShadow:"4px 4px 0px #000",fontWeight:900 }}>💡 {q.rationale}</div>}
      {canNext&&(
        <button onClick={advance} style={{ width:"100%",padding:13,marginTop:8,background:C.blue,color:"#000",border:"3px solid #000",boxShadow:"4px 4px 0px #000",cursor:"pointer",fontSize:18,fontWeight:900,fontFamily:"inherit",textTransform:"uppercase" }}>
          {idx===questions.length-1?"📊 See Results":"Next →"}
        </button>
      )}
    </div>
  );
}

// ─── RC SECTION ───────────────────────────────────────────────────────────────
function RCSection({ mode }) {
  const [eIdx,setEIdx]=useState(0);
  const [phase,setPhase]=useState("reading");
  const [qIdx,setQIdx]=useState(0);
  const [sel,setSel]=useState(null);
  const [rev,setRev]=useState(false);
  const [ans,setAns]=useState([]);
  const [allAns,setAllAns]=useState([]);
  const [done,setDone]=useState(false);
  const [showAll,setShowAll]=useState(false);
  const isStudy=mode==="study";
  const ex=RC_EXCERPTS[eIdx];
  const q=ex.questions[qIdx];

  const select=(ci)=>{ if(rev) return; setSel(ci); if(isStudy) setRev(true); };
  const next=()=>{
    const a=[...ans,sel!==null?sel:-1];
    if(qIdx+1<ex.questions.length){setAns(a);setQIdx(i=>i+1);setSel(null);setRev(false);return;}
    const merged=[...allAns,...a];
    if(eIdx+1<RC_EXCERPTS.length){
      setAllAns(merged);setAns([]);setEIdx(i=>i+1);
      setPhase("reading");setQIdx(0);setSel(null);setRev(false);setShowAll(false);
    } else { setAllAns(merged);setDone(true); }
  };
  const retry=()=>{ setEIdx(0);setPhase("reading");setQIdx(0);setSel(null);setRev(false);setAns([]);setAllAns([]);setDone(false);setShowAll(false); };
  if(done) return <ScoreSummary questions={RC_EXCERPTS.flatMap(e=>e.questions)} answers={allAns} onRetry={retry} label="Reading Comprehension"/>;

  if(phase==="reading") return (
    <div style={{ width:'100%',margin:"0 auto" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10 }}>
        <span style={{ color:C.purple,fontSize:16,fontWeight:700 }}>📖 Excerpt {eIdx+1} of {RC_EXCERPTS.length}</span>
        <span style={{ color:C.textSm,fontSize:18 }}>120-second read timer</span>
      </div>
      <TimerBar timerKey={`read-${eIdx}`} seconds={180} total={180} onExpire={()=>setPhase("quiz")} autoStart={!isStudy}/>
      <div style={{ background:C.surface,border:`4px solid #000`,padding:22,marginBottom:16,boxShadow:"8px 8px 0px #000" }}>
        <h3 style={{ color:C.purple,fontSize:16,fontWeight:700,marginBottom:14 }}>{ex.title}</h3>
        <div style={{ position:"relative" }}>
          <p style={{ color:C.textMd,fontSize:18,lineHeight:1.8,margin:0,maxHeight:showAll?"none":160,overflow:"hidden",transition:"max-height 0.3s" }}>
            {ex.text.split("\n\n").map((para,pi)=><span key={pi}>{para}{pi<ex.text.split("\n\n").length-1&&<><br/><br/></>}</span>)}
          </p>
          {!showAll&&<div style={{ position:"absolute",bottom:0,left:0,right:0,height:50,background:"linear-gradient(transparent,white)" }}/>}
        </div>
        <button onClick={()=>setShowAll(f=>!f)} style={{ marginTop:10,background:"none",border:`3px solid #000`,boxShadow:"2px 2px 0px #000",color:"#000",cursor:"pointer",fontSize:16,fontFamily:"inherit",borderRadius:0,padding:"4px 12px" }}>
          {showAll?"▲ Collapse passage":"▼ Read full passage"}
        </button>
      </div>
      <button onClick={()=>setPhase("quiz")} style={{ width:"100%",padding:13,background:C.purple,color:"#000",border:"3px solid #000",boxShadow:"4px 4px 0px #000",cursor:"pointer",fontSize:18,fontWeight:900,fontFamily:"inherit",textTransform:"uppercase" }}>
        Begin Questions →
      </button>
    </div>
  );

  const status=(ci)=>{ if(!rev) return ci===sel?"selected":"default"; if(ci===q.answer) return "correct"; if(ci===sel) return "incorrect"; return "disabled"; };
  const canNext=isStudy?rev:(sel!==null);
  const isLast=qIdx===ex.questions.length-1&&eIdx===RC_EXCERPTS.length-1;
  const isExLast=qIdx===ex.questions.length-1;

  return (
    <div style={{ width:'100%',margin:"0 auto" }}>
      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:10 }}>
        <span style={{ color:C.purple,fontSize:16,fontWeight:600 }}>Excerpt {eIdx+1}: <em>{ex.title.slice(0,30)}…</em></span>
        <span style={{ color:C.textSm,fontSize:16 }}>Q {qIdx+1}/{ex.questions.length}</span>
      </div>
      <TimerBar timerKey={`rcq-${eIdx}-${qIdx}`} seconds={q.timer} total={q.timer} onExpire={isStudy?()=>{setRev(true);if(sel===null)setSel(-1);}:undefined} autoStart={!isStudy}/>
      <div style={{ background:C.surface,border:`3px solid #000`,padding:18,marginBottom:14,boxShadow:"6px 6px 0px #000",transform:"rotate(-0.5deg)" }}>
        <p style={{ color:C.text,fontSize:20,margin:0,lineHeight:1.55 }}>{q.stem}</p>
      </div>
      {q.choices.map((c,ci)=><ChoiceBtn key={ci} label={c} idx={ci} status={status(ci)} onClick={()=>select(ci)}/>)}
      {isStudy&&rev&&<div style={{ background:C.greenLt,border:`3px solid #000`,padding:12,marginTop:6,marginBottom:12,color:"#000",fontSize:16,boxShadow:"4px 4px 0px #000",fontWeight:900 }}>💡 {q.rationale}</div>}
      {canNext&&(
        <button onClick={next} style={{ width:"100%",padding:13,marginTop:8,background:C.purple,color:"#000",border:"3px solid #000",boxShadow:"4px 4px 0px #000",cursor:"pointer",fontSize:18,fontWeight:900,fontFamily:"inherit",textTransform:"uppercase" }}>
          {isLast?"📊 See Results":isExLast?"Next Excerpt →":"Next →"}
        </button>
      )}
    </div>
  );
}

// ─── BADGE ────────────────────────────────────────────────────────────────────
function Badge({ bg, tx, label }) { return <span style={{ background:bg,color:"#000",padding:"4px 12px",border:`3px solid #000`,fontWeight:900,fontSize:14,boxShadow:"2px 2px 0px #000" }}>{label}</span>; }

// ─── APP ──────────────────────────────────────────────────────────────────────
const TABS = [
  { id:"rc",   label:"📖 Reading Comprehension" },
  { id:"ap",   label:"🧬 Anatomy & Physiology" },
  { id:"math", label:"🔢 Math for Nurses" },
];

export default function App() {
  const [tab,setTab]   = useState("rc");
  const [mode,setMode] = useState("study");
  const [calc,setCalc] = useState(false);

  return (
    <div style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Lexend Mega', sans-serif", color:C.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lexend+Mega:wght@400;700;900&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        body { font-family: 'Lexend Mega', sans-serif; background: ${C.bg}; color: ${C.text}; }
        ::-webkit-scrollbar { width: 12px; border-left: 3px solid #000; }
        ::-webkit-scrollbar-track { background: #fff; }
        ::-webkit-scrollbar-thumb { background: #000; border: 2px solid #fff; }
        button {
          font-family: 'Lexend Mega', sans-serif !important;
          transition: transform 0.1s ease, box-shadow 0.1s ease !important;
          box-shadow: 4px 4px 0px #000;
        }
        button:active {
          transform: translate(4px, 4px) !important;
          box-shadow: 0px 0px 0px #000 !important;
        }
      `}</style>

      {/* ── Sticky Header ─────────────────────────────────────────────────── */}
      <div style={{ position:"sticky",top:0,zIndex:50,background:C.purpleLt,borderBottom:`4px solid #000`,boxShadow:"0 4px 0px #000",transform:"rotate(0deg)" }}>
        <div style={{ width:'60%',margin:"0 auto",padding:"0 16px" }}>
          {/* Title + Mode */}
          <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 0 8px" }}>
            <div>
              <div style={{ color:C.blue,fontSize:24,fontWeight:700,letterSpacing:3 }}>HESI A2</div>
              <div style={{ color:C.textXs,fontSize:14,letterSpacing:1 }}>INTERACTIVE PRACTICE · 60 QUESTIONS</div>
            </div>
            {/* Mode Toggle */}
            <div style={{ display:"flex",background:C.surface2,border:`3px solid #000`,boxShadow:"4px 4px 0px #000" }}>
              {[{k:"study",lbl:"📖 Study"},{k:"test",lbl:"📝 Test"}].map(m=>(
                <button key={m.k} onClick={()=>setMode(m.k)} style={{
                  padding:"5px 16px",fontSize:18,fontWeight:700,border:"none",cursor:"pointer",fontFamily:"inherit",
                  background:mode===m.k?(m.k==="study"?C.blue:C.red):"transparent",
                  color:"#000",
                  letterSpacing:1
                }}>{m.lbl}</button>
              ))}
            </div>
          </div>
          {/* Tabs */}
          <div style={{ display:"flex",overflowX:"auto" }}>
            {TABS.map(t=>(
              <button key={t.id} onClick={()=>setTab(t.id)} style={{
                padding:"8px 16px",fontSize:16,fontWeight:600,
                cursor:"pointer",whiteSpace:"nowrap",fontFamily:"inherit",
                color:tab===t.id?"#000":"#000",
                border:`3px solid #000`,boxShadow:tab===t.id?"inset 4px 4px 0px #000":"4px 4px 0px #000",marginRight:8,background:tab===t.id?C.amberLt:C.surface,
                transition:"all 0.2s"
              }}>{t.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <div style={{ width:'60%',margin:"0 auto",padding:"22px 16px 100px" }}>
        {/* Section Badges */}
        <div style={{ display:"flex",gap:6,flexWrap:"wrap",marginBottom:20 }}>
          {tab==="rc"   && <><Badge bg={C.purpleLt} tx={C.purple} label="2 Excerpts · 350+ words"/><Badge bg={C.purpleLt} tx={C.purple} label="8 Questions"/><Badge bg={C.purpleLt} tx={C.purple} label="3 min read · 60s/Q"/></>}
          {tab==="ap"   && <><Badge bg={C.cyanLt} tx={C.cyan} label="47 Questions"/><Badge bg={C.cyanLt} tx={C.cyan} label="60s per Question"/><Badge bg={C.cyanLt} tx={C.cyan} label="High-Yield HESI Content"/></>}
          {tab==="math" && <><Badge bg={C.greenLt} tx={C.green} label="5 Problems"/><Badge bg={C.greenLt} tx={C.green} label="60s per Problem"/><Badge bg={C.greenLt} tx={C.green} label="Formula Hints Shown"/></>}
          {mode==="test"&& <Badge bg={C.amberLt} tx={C.amber} label="⚠ Test Mode — no instant feedback"/>}
        </div>

        {/* Timer Info Banner */}
        <div style={{ background:C.blueLt,border:`3px solid #000`,boxShadow:"4px 4px 0px #000",borderRadius:0,padding:"9px 14px",marginBottom:20,color:C.blue,fontSize:16,display:"flex",alignItems:"center",gap:8 }}>
          ⏱ <strong>Timers are {mode === "study" ? "manual" : "automatic"}.</strong> {mode === "study" ? "Press <strong>▶ Start Timer</strong> when ready. You can pause or reset at any time." : "The timer starts automatically for each question."}
        </div>

        <div key={`${tab}-${mode}`}>
          {tab==="rc"   && <RCSection mode={mode}/>}
          {tab==="ap"   && <QuizEngine questions={AP_QUESTIONS}  mode={mode} tkKey={`ap-${mode}`}/>}
          {tab==="math" && <QuizEngine questions={MATH_QUESTIONS} mode={mode} tkKey={`math-${mode}`}/>}
        </div>
      </div>

      {/* ── Floating Calculator ───────────────────────────────────────────── */}
      <button onClick={()=>setCalc(c=>!c)} style={{
        position:"fixed",bottom:22,right:22,width:52,height:52,
        background:calc?C.blue:C.surface,border:`3px solid #000`,borderRadius:0,boxShadow:"4px 4px 0px #000",fontFamily:"inherit"
      }}>🔢</button>
      {calc && <Calculator onClose={()=>setCalc(false)}/>}
    </div>
  );
}
