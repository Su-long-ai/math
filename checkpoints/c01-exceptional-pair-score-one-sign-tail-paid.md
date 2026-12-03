# C01 checkpoint — the exceptional binary pair score is uniformly sparse on the physical one-sign tail

**Status: PROVED cleanup of the four exceptional base-score values in the repeated-T exact-score index. Scalar eighth remains OPEN at score/label strip incidence.**

C08's repeated-T exact-score theorem currently excludes up to four base-score values

  {S0, S0+h, S0-T*, S0+h-T*},

because the binary cubic divisor proof has one exceptional exact pair score S0 where the depressed pair-sum constant vanishes.

On the actual scalar problem with one fixed integer cubic, this exceptional fibre is not power-sized after the standard tail cleanup.

In fact it has only O_P(1) integer pairs.

Consequently the repeated-T star is subpower-indexed by the exact base score S uniformly for every S; there is no separate exceptional-score branch.

---

## 1. Affine depression and the exceptional equation

Write the fixed cubic in the standard depressed coordinate

  X = 3 a x + b,

so that, after multiplying by the fixed nonzero scalar 27 a^2, the nonconstant part is X^3+kappa X.

For one ordered physical pair (x,y), write X=3ax+b and Y=3ay+b.

At the unique exceptional exact pair score S0 the pair-sum equation is

  X^3+kappa X+Y^3+kappa Y=0,

hence

  (X+Y)(X^2-XY+Y^2+kappa)=0.

---

## 2. The physical root set has a one-sign tail

The polynomial is fixed, so a and b are fixed integers. The affine coordinate X(x)=3ax+b changes sign only at one fixed real threshold.

Therefore among x in [1,M], only O_P(1) physical roots have sign opposite to the eventual tail sign.

Delete those O_P(1) roots once and for all. Their exponential sum has uniformly bounded size, so by the L^8 triangle inequality this deletion cannot remove a full-power counterexample.

On the retained tail every depressed root coordinate is nonzero and has the same sign.

---

## 3. The reflection factor disappears

On the one-sign tail, X+Y=0 is impossible for two retained physical roots.

Thus the entire reflection-line component of the exceptional pair-score fibre has no retained physical pair.

This is an exact integer statement, stronger than the modular signed-root-injective cleanup.

---

## 4. The quadratic factor has only O_P(1) integer pairs

The remaining equation is

  X^2-XY+Y^2 = -kappa.

The left side is positive definite:

  X^2-XY+Y^2 = (X-Y/2)^2 + 3Y^2/4.

Since kappa is fixed with the polynomial, the right side is one fixed integer.

If -kappa<0 there are no integer solutions. If -kappa>=0, positive definiteness gives |X|,|Y|=O_P(1), hence only O_P(1) integer solutions.

Therefore

  r(S0)=O_P(1)

on the retained physical tail.

---

## 5. Uniform exact pair-score fibre

For every nonexceptional exact pair score U, the existing binary cubic divisor theorem gives

  r(U) <= M^{o(1)}.

Section 4 proves the same bound, in fact O_P(1), for U=S0.

Hence after the one-sign cleanup

  r(U) <= M^{o(1)}

for every exact integer pair score U.

---

## 6. Uniform fixed-level center-record indexing

Let r be a center record on fixed exact nonzero level h, with upper same-sign pair score S and lower score S-h.

The number of records with this S is at most

  r(S) r(S-h) <= M^{o(1)}

for every S.

All p-row, q-column, root-private, target and role restrictions only thin this set.

Thus

  fixed exact h + fixed exact upper score S

determines only M^{o(1)} physical center records uniformly in S.

---

## 7. Uniform repeated-T partner indexing

On the repeated exact translation branch, S(r')=S(r)+T_*.

For every base score S, both endpoint center-record menus are M^{o(1)}, so

  fixed S and fixed T_*

leave only M^{o(1)} physical partner center-pairs.

Therefore a repeated-T star with K^{1-eta-o(1)} partner center-pairs necessarily uses K^{1-eta-o(1)} distinct exact base scores up to subpower multiplicity.

The four-value exceptional branch in the C08 exact-score indexing theorem disappears after the standard physical tail cleanup.

---

## 8. Updated frontier

The repeated-T terminal problem is now uniformly one-dimensional on the physical integer set: the exact base score S indexes partner center-pairs with subpower multiplicity for every S.

No hidden zero-sum reflection exception remains at power scale.

The remaining task is the synchronized-strip relation between this broad exact score set and the broad/low-doubling physical one-port label carriers.

No global STATUS.md or HANDOFF.md edit is made.