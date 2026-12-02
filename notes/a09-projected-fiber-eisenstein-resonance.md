# A09 — projected-fiber homogeneous resonance is a fixed Eisenstein norm

**Status: PROVED global cleanup of the split-resonant gap branch.**

Checkpoint 33 left, for each projected pair, at most two exceptional horizontal gaps where the fixed-gap binary norm becomes homogeneous. Those exceptional gaps are not independent from one projected pair to another. In the two physical chord gaps they satisfy one fixed positive-definite quadratic norm depending only on the depressed cubic coefficient.

## 1. Rewrite the resonance in the two actual gaps

Use checkpoint 33's two positive oriented chord gaps
[
h,qquad h'=h-d.
]
The homogeneous condition was
[
3h^2-3dh+d^2+4kappa=0.
]
Substituting (d=h-h'),
[
egin{aligned}
3h^2-3h(h-h')+(h-h')^2+4kappa
&=h^2+hh'+h'^2+4kappa.
end{aligned}
]
Therefore the split-resonant branch is exactly
[
oxed{
h^2+hh'+h'^2=-4kappa.
}
	ag{1}
]

This equation is independent of the projected vertices, their scalar fiber, and the common neighbor.

## 2. Global finite/divisor menu

The form
[
Q(h,h')=h^2+hh'+h'^2
]
is positive definite:
[
4Q=(2h+h')^2+3h'^2.
]
Hence:

- if (kappage0), (1) has no nonzero real solution; for (kappa=0) only (h=h'=0), excluded for physical chords;
- if (kappa<0), every solution satisfies
  [
  |h|,|h'|ll_P1,
  ]
  because (kappa) is a fixed coefficient of the fixed cubic.

More arithmetically, (Q) is the Eisenstein norm (up to the sign convention on the second coordinate). For any fixed nonzero integer (N=-4kappa), the number of integer solutions of
[
Q(h,h')=N
]
is (O_P(1)), and uniformly in a drifting polynomial-height (N) would be (N^{o(1)}) by ideal/divisor counting.

Thus the homogeneous projected-fiber resonance uses a **fixed finite menu of actual gap pairs** for the present theorem.

## 3. Row-normalized payment

A05's chord-feature covariance cleanup pays cross-record reuse of any fixed ordinary gap at (O(n^{-1})) normalized cost, and a fixed finite menu changes only the constant.

Therefore the entire homogeneous/split projected-fiber branch can be removed globally at target scale before the many-gap analysis.

Equivalently, after this deletion every surviving projected-fiber common neighbor lies in the nonzero norm case of checkpoint 33, where one prescribed horizontal gap has only (M^{o(1)}) physical lifts.

## 4. Updated projected-fiber target

The codegree formula is now clean:
[
operatorname{codeg}_{m surviving}(P_0,P_1)
ll
M^{o(1)}|mathcal H_{m nr}(P_0,P_1)|,
]
with **no linear split-resonant remainder**.

The only remaining local freedom is the number of distinct nonresonant horizontal gaps.

This removes one possible source of linear matching mass from the projected-fiber problem. Any remaining linear-sized codegree must spread over linearly many genuinely nonresonant gaps.

**Next:** attack the weighted average of this nonresonant gap support. Do not spend further effort on the homogeneous branch.
