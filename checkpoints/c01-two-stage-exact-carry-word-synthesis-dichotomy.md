# C01 checkpoint — two-stage exact-carry synthesis: aligned multicarry or one critical fixed-D star

**Status: PROVED operator-order dichotomy. Scalar eighth remains OPEN on the two terminal arithmetic branches.**

Work on one exponent-relevant native shift tau in a synchronized CRT strip. Let M_tau be its center matching and let v_e be the genuine physical word-label Hilbert vector attached to center edge e.

Assume the fixed-tau matching is critical:

  || sum_{e in M_tau} v_e ||^2 >= K^{1-o(1)} sum_e ||v_e||^2.

Refine the center edges by their literal exact integer translation

  D(e) = s_{r'} - s_r = d_tau + p q kappa.

No exact-D projector or Fourier variable is introduced. We only partition the existing sum.

For each D put

  V_D = sum_{e: D(e)=D} v_e,
  E_D = sum_{e: D(e)=D} ||v_e||^2.

Then

  V_tau = sum_D V_D,
  E_tau = sum_D E_D.

The total Cauchy ratio factors exactly into an outer exact-carry synthesis ratio and an inner fixed-D average:

  ||V_tau||^2 / E_tau
  = [ ||sum_D V_D||^2 / sum_D ||V_D||^2 ]
    * [ sum_D ||V_D||^2 / sum_D E_D ].

Consequently, for every fixed epsilon>0, a critical tau has one of two forms.

### A. Outer exact-carry coherence

  ||sum_D V_D||^2
  >= K^epsilon sum_D ||V_D||^2.

Then the existing exact-shift Hilbert inverse applied to the actual vectors V_D produces at least

  K^{epsilon-o(1)}

distinct literal exact translations whose fully synthesized fixed-D word profiles have scalar projections in one common angular sector and carry a fixed fraction of the coherent projected mass.

This is a genuine aligned multicarry fan at the level AFTER each D-class has already been synthesized.

### B. One internally critical fixed-D class

If branch A fails, then

  sum_D ||V_D||^2 / E_tau
  >= K^{1-epsilon-o(1)}.

Since

  sum_D ||V_D||^2
  = sum_D R_D E_D,

where

  R_D = ||V_D||^2 / E_D,

some literal D satisfies

  R_D >= K^{1-epsilon-o(1)}.

Because R_D is at most the number r_D of center edges in that D-class, the same class has

  r_D >= K^{1-epsilon-o(1)}.

Thus a no-fixed-power-saving sequence has, after taking epsilon arbitrarily small, one literal exact translation D with a K^{1-o(1)} center matching whose word vectors are themselves Cauchy-critical.

On this branch C04 checkpoint 70/73 may be applied immediately INSIDE the fixed-D class. The exact translation is already T=D, so the later translation-rich/repeated-T pigeonhole of checkpoint 74 is unnecessary.

---

## 1. Exact factorization of the loss

Let

  S_D = ||V_D||^2

and

  S = sum_D S_D.

If S=0 there is no critical mass, so assume S>0.

Define

  R_outer = ||sum_D V_D||^2 / S,
  R_inner = S / E_tau.

Then tautologically

  R_tau = ||V_tau||^2/E_tau = R_outer R_inner.

No orthogonality between D-values is claimed. R_outer measures exactly the price of forgetting literal D after the fixed-D pieces have been formed.

The fixed-tau criticality gives

  R_tau >= K^{1-o(1)}.

Therefore if R_outer < K^epsilon, then

  R_inner >= K^{1-epsilon-o(1)}.

This proves the numerical dichotomy.

---

## 2. Outer-coherent branch uses the existing Hilbert inverse legally

In branch A the vectors to which the Hilbert inverse is applied are the physical fixed-D sums V_D themselves.

The lemma `c01-exact-shift-beta-zero-hilbert-inverse.md` gives a set D_+ of at least

  K^{epsilon-o(1)}

distinct exact translations and one unit Hilbert direction u such that

  <V_D,u>

for D in D_+ lie in one angular sector of width pi/2, and their total absolute projected mass is a fixed fraction of ||V_tau||.

Thus the outer-coherent alternative is stronger than mere broad support in D: the already-synthesized physical word profiles at those literal translations are genuinely aligned.

This is exactly the kind of multicarry object which can be fed to the current rainbow-carry / absolute-shift machinery without introducing an exact-D character.

---

## 3. Inner-critical branch localizes to one literal translation

Suppose branch A fails.

Write

  R_D = S_D/E_D

for E_D>0. Then

  R_inner = (sum_D R_D E_D)/(sum_D E_D).

So R_inner is an E_D-weighted average of the within-D Cauchy ratios.

Since R_inner >= K^{1-epsilon-o(1)}, there is at least one D with

  R_D >= K^{1-epsilon-o(1)}.

For that class, Cauchy gives

  R_D <= r_D,

hence

  r_D >= K^{1-epsilon-o(1)}.

Moreover

  R_D/r_D >= K^{-epsilon-o(1)}.

So for arbitrarily small fixed epsilon, the fixed-D class is no-fixed-power-better than its own center-pair Cauchy maximum.

Every edge in this class has the same exact score translation D on both p-rows, the same native shift tau=D mod q, and remains inside the same globally root-private synchronized strip.

---

## 4. Direct interface with C04's double-correspondence inverse

C04 checkpoint 70 is purely a fixed-shift synthesis theorem for the genuine word distributions sigma_e. It applies to any dense submatching once the center-pair Cauchy step is near sharp.

The class from Section 3 supplies precisely such a submatching, with the stronger arithmetic condition

  T(e)=D

for every retained center edge.

Therefore the CP70 contrapositive gives two simultaneous large port correspondences on this fixed-D family whenever a fixed-power saving still fails.

Repeating the CP73 dense-pair amplification inside the same class yields one anchor center pair and

  K^{1-O(epsilon)-o(1)}

partner center pairs carrying the common-shift double correspondence, while the literal exact translation D is already frozen.

Thus branch B reaches the repeated-T terminal star directly:

  fixed tau + fixed literal D + root-private center matching + double-port correspondence star.

No later exact-translation pigeonhole is required.

---

## 5. Relation to the global low-doubling branch

The recent Branch-I physicalization proves that near-maximal exact score energy supplies K^{1-o(1)} popular literal shifts with K^{1-o(1)} center edges each.

That statement is combinatorial and does not by itself say where the word-level coherent mass lies.

The present two-stage factorization supplies the missing proof-order split:

- if word coherence is mainly BETWEEN different D-classes, branch A records it as aligned exact-carry profiles;
- if not, the coherence is already INSIDE one literal D and branch B localizes it to a fixed-D C04 star.

So one never needs to declare the exact-D classes orthogonal.

---

## 6. Exact successor

Branch A should continue with the already-integrated rainbow multicarry / absolute one-port shift analysis, now with angularly aligned fixed-D word profiles rather than support-only carries.

Branch B should skip the CP74 translation dichotomy and work immediately on the CP83/84 absolute-base-state problem with

  T_* = D

already fixed on the entire bad star.

In both branches the remaining missing datum is the lawful coupling of the absolute one-port/base shift to exact center score/lift data.

No global STATUS.md or HANDOFF.md edit is made.