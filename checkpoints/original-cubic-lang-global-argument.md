# Cubic moment: the global Lang route

2026-12-14 • L-goldbach-cut-5b31165ddb202c44682a5942

* **PROVED implication** [argument](../notes/original-cubic-lang-global-argument.md):
  weak Bombieri–Lang over $\mathbb Q$ gives
  $T_6\ll_{f,\epsilon}M^\epsilon n^3$ for every fixed integral cubic on
  every sparse set of positive roots. Therefore $T_8\ll_{f,\epsilon}
  M^\epsilon n^5$. No prime, amplitude restriction, large-doubling
  exclusion or exceptional leftover is needed.
* **External input** [audit](../notes/original-lang-interface-audit.md):
  Theorem C(i) plus the geometric exceptional-set theorem, or Theorem A
  alone, of the December 11 OpenAI preprint supplies this WBL. The proof
  also uses Davidson–Wooley Proposition 2.1 on uniformity in families.
  This is a corollary using those results; if treating new results as
  conjectural, read it as conditional. Not an assertion of independent
  peer review, a full Lean formalization or external acceptance.
* **Key checks.** The inhomogeneous strict transforms have multiplicity
  three at each successive centre and the last chart is a smooth affine
  level. One polynomial $H$ is chosen before *all* levels, not separately
  per level. Even levels with no good lifts are covered. The entire bad
  triple inventory is $\le(\deg H)n^2$; each triple has at most
  $O_{f,\epsilon}(nM^\epsilon)$ matching triples, including in the
  nonmonotone cases. The ordered-triple decomposition pays mixed pairs.
* **Finite only** [exact test](../experiments/original_cubic_lang_global_argument.py):
  blow-up substitutions, binary factors including both zero branches,
  translation addresses on a toy open, mixed pairs, and true fifth-scale
  dilated cubes. This cannot construct the ineffective $H$, test the
  uniformity theorem or certify a proof by extrapolation.

**Falsification / independent checks.** A putative issue in this argument
must identify an invalid input or step, e.g. an inhomogeneous singular
chart not resolved as stated, a loss of uniformity in $(v,N)$, or a
failure of the properness or rational-point hypothesis at the pinned
external interface. A large individual exceptional fibre does not refute
the argument. Recheck those steps independently before changing any
project-wide or external acceptance status.
