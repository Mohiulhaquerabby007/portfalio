---
title: "Leakage-Aware Hybrid Ensembles for Bengali Fake News Detection (IEEE ICCIT 2026)"
date: "2026-12-01"
tags: [research, nlp, banglabert, fake-news, ensemble-learning, iccit-2026]
event: "IEEE ICCIT 2026"
summary: "Technical breakdown of our IEEE ICCIT 2026 oral paper: deduplicating near-duplicate Bengali news leakage and cross-fitting a 762-token BanglaBERT Multi-View Fusion network with lexical linear models to achieve 88.77% accuracy and 0.959 ROC-AUC."
---

Automated Bengali fake news detection faces a subtle challenge when fabricated stories mimic the editorial polish of mainstream Bangladeshi journalism. In our **IEEE ICCIT 2026** accepted oral paper (*Paper ID: ICCITconf2026-3312*), we identified three widespread flaws in prior evaluation pipelines and built a leakage-aware, uncertainty-calibrated hybrid ensemble to address them.

---

## 1. Three Structural Gaps in Prior Bengali Detectors

1. **Prefix Truncation**: Standard transformer classifiers truncate articles to a single 256–320 token window. In the mainstream news corpus by Rinky et al. (`11,839` articles), **43.7%** of articles exceed 320 tokens—meaning nearly half of a long article's body is never read.
2. **Unmodeled Headline–Body Incongruence**: Misleading stories frequently pair sensational or fabricated headlines with loosely related body paragraphs.
3. **Near-Duplicate Data Leakage**: Merged multi-source corpora repeat identical or lightly edited stories across train/test splits, inflating accuracy scores.

---

## 2. Leakage-Aware Cleaning Protocol

Before splitting, we represented every article body using character 3–4-gram TF-IDF vectors and computed pairwise cosine similarities (`threshold >= 0.85`):

* Pairs with **matching labels** were deduplicated to a single copy.
* Pairs with **conflicting labels** were removed completely as unreliable annotations.
* URLs, HTML tags, and emojis were stripped, followed by Unicode NFC and official BanglaBERT normalization.

| Subset | Fake | Authentic | Total |
|---|---:|---:|---:|
| Original corpus | 5,839 | 6,000 | 11,839 |
| After leakage-aware cleaning | 3,609 | 5,203 | 8,812 |
| Stratified Training (80%) | 2,887 | 4,162 | 7,049 |
| Held-out Test (20%) | 722 | 1,041 | 1,763 |

Cleaning removed **25.6%** of the dataset (`2,230` fake vs `797` authentic articles), confirming that repeated fake articles were heavily concentrated in the raw merged sources.

---

## 3. Dual-View Hybrid Architecture

Our pipeline combines two complementary paradigms via **5-fold out-of-fold (OOF) cross-fitted stacking**, selecting the meta-learner strictly on repeated `5×3` training cross-validation without touching the held-out test set.

### Neural View: Multi-View Fusion (`MVF`) on BanglaBERT
Built atop `csebuetnlp/banglabert`, MVF integrates three components:
* **Head-and-Tail Multi-Chunk Encoding**: Encodes the headline (max 64 tokens) and up to `K = 3` body windows of 254 tokens (keeping the first `K - 1` chunks plus the tail chunk, covering up to **762 body tokens**—above the 90th percentile of 669 tokens).
* **Headline–Body Incongruence Module (`HBIM`)**: Computes headline-guided scaled dot-product attention over body chunks, ESIM comparison features, and four explicit cosine similarity statistics (`max`, `mean`, `std`, and lead-chunk `c1`).
* **Bengali Credibility-Cue Gated Fusion (`BCGF`)**: Extracts **26 linguistic cues** (12 general stylometric + 14 Bengali cues capturing *Sadhu–Cholito* register mixing, source-attribution markers, *danda* usage, and Bengali vs ASCII digits) and fuses them via a learned element-wise gate alongside **Monte Carlo Dropout** (`T = 8` forward passes) for predictive entropy uncertainty.

### Lexical View
Each article (`headline + body`) is embedded into chi-square-selected (`20K` features from `30K` word 1–3-grams and `30K` char 2–5-grams TF-IDF) trained across four fast linear learners: calibrated **Linear SVM**, **Logistic Regression (LR)**, **Complement Naive Bayes (CNB)**, and **NB-weighted Logistic Regression (NB-LR)**.

---

## 4. Results & Key Findings (Held-Out Test Set, n = 1,763)

| Model | Accuracy | Macro-F1 | Fake F1 | MCC | ROC-AUC |
|---|---:|---:|---:|---:|---:|
| CNB | 79.41% | 0.7885 | 0.7542 | 0.5777 | 0.8750 |
| MVF (Standalone BanglaBERT) | 83.55% | 0.8282 | 0.7929 | 0.6576 | 0.9184 |
| Calibrated SVM | 85.65% | 0.8509 | 0.8220 | 0.7021 | 0.9386 |
| Logistic Regression | 86.39% | 0.8591 | 0.8331 | 0.7182 | 0.9397 |
| NB-LR | 86.73% | 0.8602 | 0.8287 | 0.7241 | 0.9526 |
| **Static Stack (Final Ensemble)** | **88.77%** | **0.8828** | **0.8590** | **0.7667** | **0.9594** |

Key empirical takeaways:
* **Complementarity beats standalone scaling**: Although standalone `MVF` (`83.55%`) trails `NB-LR` (`86.73%`) on ~5,000 fine-tuning examples per fold, post-hoc permutation shows the neural logit is the meta-learner's second most critical signal—pushing the final stack +2.04 points above the best single model (McNemar `p ≤ 0.0014`).
* **Multi-chunk reading matters most**: Restricting `MVF` to the first 256 tokens drops test accuracy by **2.6 points** and macro-F1 by **3.5 points**.
* **Interpretable deception signatures**: Out-of-fold fake articles exhibit substantially lower headline–body cosine similarity (`d = −0.63` mean, `d = −0.66` lead chunk), while MC-dropout entropy reliably flags errors (from `1.5%` error in the lowest entropy quintile up to `42%` in the highest), enabling **~99% accuracy** on the 60% most confident articles for human-in-the-loop fact-checking workflows.

---

> **Publication Details:** Accepted for oral presentation at *2026 IEEE 29th International Conference on Computer and Information Technology (ICCIT)*, Dec 18–20, 2026, Cox's Bazar, Bangladesh · eCF Paper ID: `ICCITconf2026-3312` · [Official Conference Site ↗](http://iccit.org.bd/2026/)
