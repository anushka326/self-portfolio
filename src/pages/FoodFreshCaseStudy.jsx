import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  BookOpen,
  Cpu,
  Layers,
  FlaskConical,
  Lightbulb,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import ScrollProgressBar from '../components/ScrollProgressBar';
import FloatingDoodles from '../components/FloatingDoodles';
import { GithubIcon } from '../components/DoodleIcons';
import { projects } from '../data/projects';
import {
  containerVariants,
  itemVariants,
  headingVariants,
  VIEWPORT_CONFIG,
} from '../utils/motionVariants';

const APPROACH_STEPS = [
  {
    step: '01',
    title: 'GroundingDINO Detection',
    detail:
      'Open-vocabulary localization using Grounding DINO Base (retention threshold 0.35) isolates produce items in cluttered scenes and extracts the highest-confidence crop.',
    accent: 'bg-yellow-light',
  },
  {
    step: '02',
    title: 'SigLIP-2 Understanding & ResNet-50 Fusion',
    detail:
      'Zero-shot SigLIP-2 Base (Patch16-224) matching and a 90-class ResNet-50 specialist feed into a deterministic dual-evidence consensus gate with Uncertain rejection.',
    accent: 'bg-lavender-light',
  },
  {
    step: '03',
    title: 'Calibrated ResNet-18 Freshness Classification',
    detail:
      'Fine-tuned ResNet-18 (concatenated avg/max pooling, BatchNorm, Dropout 0.25) with post-hoc temperature scaling (T* = 1.1118) grades Fresh, Slightly Spoiled, and Rotten stages with a confidence-and-margin gate.',
    accent: 'bg-mint-light',
  },
  {
    step: '04',
    title: 'USDA FoodKeeper Shelf-Life Estimation',
    detail:
      'Pairs the calibrated visual decay stage with USDA FoodKeeper longevity ranges (Pantry, Refrigerated, Frozen) via exponential biological decay (alpha = 0.55) to assign 4 Eat-First priority tiers.',
    accent: 'bg-pink-light',
  },
  {
    step: '05',
    title: 'FreshoBuddy AI & Pantry Modules',
    detail:
      'Combines barcode/label OCR packaged-food scanning, expiry alerts, pantry-matched Indian and global recipes, waste-impact analytics, and the Groq-powered FreshoBuddy AI assistant.',
    accent: 'bg-yellow-light',
  },
];

const ARCHITECTURE_NODES = [
  { stage: '01', title: 'Image Input', sub: 'React 18 + FastAPI', color: 'bg-white' },
  { stage: '02', title: 'Detection', sub: 'GroundingDINO Base', color: 'bg-yellow-light' },
  { stage: '03', title: 'Understanding', sub: 'SigLIP-2 + ResNet-50', color: 'bg-lavender-light' },
  { stage: '04', title: 'Freshness Classification', sub: 'Calibrated ResNet-18', color: 'bg-mint-light' },
  { stage: '05', title: 'Shelf-life', sub: 'FoodKeeper + Eat-First', color: 'bg-pink-light' },
  { stage: '06', title: 'Recipes', sub: 'Pantry Match + Qwen', color: 'bg-yellow-light' },
];

const RESULT_METRICS = [
  {
    label: 'Held-Out Test Accuracy (N = 2,106)',
    value: '93.68%',
    note: '96.04% on balanced canonical test partitions across 14,160 AgriFreshNET images.',
  },
  {
    label: 'Macro F1-Score & Safety Recall',
    value: '93.70% F1',
    note: '95.73% Rotten recall (96.34% F1) with 0 Rotten items misclassified as Fresh.',
  },
  {
    label: 'Temperature Calibration (T* = 1.1118)',
    value: '0.0196 ECE',
    note: 'Reduced Expected Calibration Error from 0.0231 to 0.0196 and NLL from 0.1523 to 0.1426.',
  },
];

const BASELINE_COMPARISONS = [
  { model: 'SVM + GLCM', accuracy: '77.50%' },
  { model: 'EfficientNet-B0 (uncalibrated)', accuracy: '82.60%' },
  { model: 'MobileNet-V2', accuracy: '88.50%' },
  { model: 'Fruits-360 CNN', accuracy: '89.10%' },
  { model: 'YOLOv8-Produce', accuracy: '90.40%' },
  { model: 'AgriFreshNET ResNet-50', accuracy: '91.20%' },
  { model: 'FoodFresh AI (DINO + SigLIP-2 + ResNet-18)', accuracy: '93.68% / 96.04%*', highlight: true },
];

export default function FoodFreshCaseStudy() {
  const foodFreshProject = projects.find((item) => item.id === 'foodfresh-ai');
  const techStack = foodFreshProject?.technologies || [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cream text-plum font-sans relative selection:bg-pink selection:text-plum overflow-x-hidden">
      <a
        href="#case-study-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-yellow focus:text-plum focus:border-2 focus:border-plum focus:shadow-playful-sm focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to content
      </a>
      <ScrollProgressBar />
      <FloatingDoodles />

      {/* Top Back Bar */}
      <header className="sticky top-0 z-40 px-4 sm:px-6 pt-4 pb-2">
        <div className="max-w-5xl mx-auto flex items-center justify-between bg-white/90 backdrop-blur-md border-2 border-plum rounded-full px-4 sm:px-6 py-2.5 shadow-playful-sm">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold font-mono text-plum hover:text-pink-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to portfolio</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-black px-3 py-1 rounded-full bg-mint border border-plum text-plum">
            <Sparkles className="w-3 h-3" />
            <span>QUEST 03 // CASE STUDY</span>
          </span>
        </div>
      </header>

      <main id="case-study-main" tabIndex={-1} className="relative z-10 max-w-5xl mx-auto px-6 pt-10 pb-24 space-y-12 focus:outline-none">
        {/* 1. Title & One-Line Summary */}
        <motion.section
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className="bg-white border-2 border-plum rounded-3xl p-7 sm:p-10 shadow-playful-lg relative"
        >
          <div className="w-28 h-5 bg-mint/90 border border-plum/30 rounded-sm mx-auto mb-5 -rotate-1" />
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow border border-plum text-xs font-mono font-bold mb-4 shadow-playful-sm">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Multimodal AI &amp; Decision-Theoretic Framework</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-plum tracking-tight mb-4">
              FoodFresh AI
            </h1>
            <p className="text-base sm:text-lg text-plum/85 leading-relaxed font-medium">
              {foodFreshProject?.shortDescription}
            </p>
          </div>
        </motion.section>

        {/* Paper Reference Citation Card */}
        <motion.section
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className="bg-lavender-light/70 border-2 border-plum rounded-3xl p-6 sm:p-7 shadow-playful-sm"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-plum text-xs font-mono font-bold mb-3">
            <FileText className="w-3.5 h-3.5 text-plum" />
            <span>Research Paper Reference</span>
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-plum leading-snug mb-2">
            &ldquo;A Multi-Stage Deep Vision and Decision-Theoretic Framework for Automated Produce Recognition, Spoilage Quantification, and Dynamic Shelf-Life Prioritization&rdquo;
          </h2>
          <p className="text-xs sm:text-sm text-plum/85 font-medium">
            Zarinabegam Kasimali Mundargi, Prachi Dhudhankar, <strong>Anushka Pise</strong>, Onkar Bansode, Pratiksha Dharne, and Shweta Yede
          </p>
          <p className="text-xs font-mono text-plum/70 mt-1">
            Department of Artificial Intelligence and Data Science, Vishwakarma Institute of Technology, Pune, India
          </p>
        </motion.section>

        {/* 2. Problem */}
        <motion.section
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className="bg-white border-2 border-plum rounded-3xl p-6 sm:p-8 shadow-playful"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-light border border-plum text-xs font-mono font-bold mb-3">
            <span>01 // Problem</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-plum mb-3">
            Why Household Food Waste Resists Single-Model Classifiers
          </h2>
          <p className="text-sm sm:text-base text-plum/85 leading-relaxed">
            Over 60% of the ~1.05 billion metric tonnes of annual global food waste happens at the household level, driven by poor pantry visibility, conservative printed dates, and subjective freshness checks. Single-stage CNN classifiers struggle in cluttered real kitchens (monolithic fragility), become overconfident on continuous biological decay, and fail to translate a freshness label into an actionable consumption priority.
          </p>
        </motion.section>

        {/* 3. Approach */}
        <section>
          <motion.div
            variants={headingVariants}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_CONFIG}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender border border-plum text-xs font-mono font-bold mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>02 // Approach</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-plum">
              Five-Stage Multimodal AI &amp; Decision Pipeline
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {APPROACH_STEPS.map((item) => (
              <motion.div
                key={item.step}
                variants={itemVariants}
                className={`${item.accent} border-2 border-plum rounded-3xl p-5 sm:p-6 shadow-playful-sm`}
              >
                <span className="inline-block font-mono text-[11px] font-black px-2.5 py-0.5 rounded-md bg-white border border-plum mb-2">
                  STAGE {item.step}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-plum mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-plum/85 leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* 4. System Architecture Flow Diagram */}
        <section>
          <motion.div
            variants={headingVariants}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_CONFIG}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mint border border-plum text-xs font-mono font-bold mb-2">
              <Cpu className="w-3.5 h-3.5" />
              <span>03 // System Architecture</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-plum">
              End-to-End Inference Flow
            </h2>
          </motion.div>

          <div className="bg-white border-2 border-plum rounded-3xl p-6 sm:p-8 shadow-playful overflow-hidden">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT_CONFIG}
              className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3"
            >
              {ARCHITECTURE_NODES.map((node, index) => (
                <React.Fragment key={node.stage}>
                  <motion.div
                    variants={itemVariants}
                    className={`${node.color} flex-1 border-2 border-plum rounded-2xl p-3.5 shadow-playful-sm text-center`}
                  >
                    <span className="font-mono text-[10px] font-black text-plum/60 block">
                      #{node.stage}
                    </span>
                    <div className="font-extrabold text-xs sm:text-sm text-plum mt-0.5">
                      {node.title}
                    </div>
                    <div className="font-mono text-[11px] text-plum/75 mt-1">
                      {node.sub}
                    </div>
                  </motion.div>

                  {index < ARCHITECTURE_NODES.length - 1 && (
                    <motion.div
                      variants={itemVariants}
                      className="flex items-center justify-center shrink-0 text-plum"
                      aria-hidden="true"
                    >
                      <ArrowRight className="hidden lg:block w-5 h-5 text-pink-dark" />
                      <ArrowDown className="lg:hidden w-5 h-5 text-pink-dark" />
                    </motion.div>
                  )}
                </React.Fragment>
              ))}
            </motion.div>

            {/* Subtle SVG Signal Connector Line */}
            <svg
              viewBox="0 0 800 24"
              className="hidden lg:block w-full h-6 mt-4"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 20 12 L 780 12"
                stroke="#30243D"
                strokeWidth="2"
                strokeDasharray="6 6"
                initial={{ pathLength: 0, opacity: 0.2 }}
                whileInView={{ pathLength: 1, opacity: 0.45 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 1.1, ease: 'easeOut' }}
              />
            </svg>
          </div>
        </section>

        {/* 5. Tech Stack Chips */}
        <motion.section
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className="bg-white border-2 border-plum rounded-3xl p-6 sm:p-8 shadow-playful"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow border border-plum text-xs font-mono font-bold mb-4">
            <span>04 // Tech Stack</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs sm:text-sm font-mono font-semibold px-3 py-1.5 rounded-xl bg-cream border-2 border-plum/30 text-plum shadow-playful-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.section>

        {/* 6. Results (Verified from Research Paper) */}
        <section>
          <motion.div
            variants={headingVariants}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_CONFIG}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink border border-plum text-xs font-mono font-bold mb-2">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>05 // Results</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-plum">
              AgriFreshNET Benchmarks &amp; Calibration Outcomes
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6"
          >
            {RESULT_METRICS.map((item) => (
              <motion.div
                key={item.label}
                variants={itemVariants}
                className="bg-white border-2 border-plum rounded-3xl p-5 shadow-playful-sm"
              >
                <span className="text-[11px] font-mono font-bold uppercase text-plum/65 block mb-1.5">
                  {item.label}
                </span>
                <div className="text-2xl sm:text-3xl font-black font-mono text-plum mb-2">
                  {item.value}
                </div>
                <p className="text-xs text-plum/80 leading-relaxed">
                  {item.note}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Empirical Baseline Comparison */}
          <motion.div
            variants={headingVariants}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_CONFIG}
            className="bg-white border-2 border-plum rounded-3xl p-5 sm:p-6 shadow-playful-sm"
          >
            <span className="text-xs font-mono font-bold uppercase text-plum/70 block mb-3">
              Baseline Accuracy Comparison (AgriFreshNET Held-Out Split)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {BASELINE_COMPARISONS.map((row) => (
                <div
                  key={row.model}
                  className={`p-3 rounded-xl border ${
                    row.highlight
                      ? 'bg-mint-light border-2 border-plum font-bold'
                      : 'bg-cream/60 border-plum/20'
                  }`}
                >
                  <div className="text-[11px] font-mono text-plum/75 truncate" title={row.model}>
                    {row.model}
                  </div>
                  <div className="text-sm font-black font-mono text-plum mt-0.5">
                    {row.accuracy}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[11px] font-mono text-plum/60 mt-3">
              *96.04% evaluated over balanced canonical produce test splits (T* = 1.1118); capture-group dataset split across 9,926 train / 2,128 val / 2,106 test images.
            </p>
          </motion.div>
        </section>

        {/* 7. What I Learned */}
        <motion.section
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className="bg-yellow-light border-2 border-plum rounded-3xl p-6 sm:p-8 shadow-playful"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-plum text-xs font-mono font-bold mb-3">
            <Lightbulb className="w-3.5 h-3.5 text-pink-dark" />
            <span>06 // What I Learned</span>
          </div>
          <ul className="space-y-2.5 text-sm text-plum/85 leading-relaxed">
            <li>
              <strong>✦ Decoupling vision tasks improves safety:</strong> Separating localization (GroundingDINO), identity consensus (SigLIP-2 + ResNet-50), and decay grading (ResNet-18) keeps cluttered backgrounds from corrupting freshness predictions and prevented any Rotten item from being mislabeled as Fresh.
            </li>
            <li>
              <strong>✦ Calibration &amp; rejection gates matter on biological decay:</strong> Early decay (&ldquo;Slightly Spoiled&rdquo;, F1 90.66%) sits ambiguously between Fresh and Rotten; post-hoc temperature scaling plus an explicit &ldquo;Uncertain&rdquo; margin gate avoids passing risky guesses downstream.
            </li>
            <li>
              <strong>✦ Governance &amp; real-world scope:</strong> Enforcing versioned SQLite persistence and integration test promotion gates (&ge;80% pass rate) keeps deployment reliable, while evaluating on AgriFreshNET highlighted the importance of broader multi-item and real-kitchen field testing.
            </li>
          </ul>
        </motion.section>

        {/* 8. Links & Back Navigation */}
        <motion.section
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_CONFIG}
          className="bg-white border-2 border-plum rounded-3xl p-6 sm:p-8 shadow-playful-lg"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mint-light border border-plum text-xs font-mono font-bold mb-4">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>07 // Links</span>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <a
              href="https://github.com/anushka326/FoodFreshAI"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-playful-primary inline-flex items-center justify-center gap-2 text-sm"
            >
              <GithubIcon className="w-4 h-4" color="#30243D" />
              <span>GitHub Repository</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <Link
              to="/"
              className="btn-playful-secondary inline-flex items-center justify-center gap-2 text-sm sm:ml-auto"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to portfolio</span>
            </Link>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
