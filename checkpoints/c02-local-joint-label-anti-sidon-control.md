# C02 control note — local cubic (zeta,nu) geometry is empirically near-Sidon; any anti-Sidon theorem must use fixed-t companion structure

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** FINITE-FIELD CONTROL / ROUTE TEST. Not a proof of a scalar counterexample.

Checkpoint
\`c02-critical-joint-label-sidon-threshold.md\`
shows abstractly that the critical rooted leaf count
\[
K\asymp p
\]
sits exactly at the square-root threshold of the physical joint label group
\[
G=\mathbf F_p\times\mathbf F_p^\times,
\qquad |G|\asymp p^2.
\]

A possible successor was a local **physical anti-Sidon theorem** for the map
\[
d\longmapsto(\zeta(c,d),\nu(c,d))
\]
with one source chord \(c\) fixed.

The finite-field control experiment
\[
\texttt{experiments/c02\_joint\_label\_cartesian\_sidon\_probe.py}
\]
shows that such a theorem cannot plausibly follow from the one-chord map
alone.

For the genuine depressed-cubic formulas, at primes
\[
p\equiv11\pmod{12}
\]
and sets
\[
|A|\asymp\sqrt p,
\]
the label image of almost all live target chords in \(A^2\) is essentially
injective and its relative-label energy is only a constant multiple of the
absolute minimum \(K^2\).

This happens for:

- intervals;
- arithmetic progressions;
- random sets.

So the local cubic map itself behaves like a generic square-root-density
Sidon embedding.

The critical fixed-\(t\) branch has strictly more structure than this probe:
every active target chord must possess an exact translated companion chord
on the same nonzero scalar level.  That extra companion relation is
therefore indispensable.

The correct anti-Sidon successor is not
\[
A^2\xrightarrow{(\zeta,\nu)}G
\]
alone.  It is the **companion-aware** map on the near-saturated exact
translation graph
\[
d\longleftrightarrow d',
\qquad
G(d)-G(d')=t.
\]

---

## 1. Exact labels used in the probe

Work over
\[
P_\kappa(X)=X^3+\kappa X
\]
with fixed source
\[
c=(x,y),
\qquad
j=x-y,
\qquad
g=P(x)-P(y).
\]

For target
\[
d=(z,w),
\qquad
k=z-w,
\qquad
h=P(z)-P(w),
\]
put
\[
\delta=g-h,
\qquad
\alpha=j/k.
\]

The first physical B09 phase is
\[
\lambda
=
\left(1-\frac{\delta}{g}\right)\alpha-\alpha^{-1}.
\]

With
\[
\rho=P(z)-P(x),
\qquad
\beta=\frac{z-x}{w-y},
\]
the second phase is
\[
\mu
=
\beta\left(1+\frac{\delta}{\rho}\right)-\beta^{-1}.
\]

The actual one-character quotient phase is
\[
\boxed{\nu=\lambda/\mu.}
\]

The genuine level-weighted B04 voltage is
\[
\boxed{\zeta=\frac{\delta}{\alpha-1}.}
\]

All zero denominators and zero-phase lanes are simply deleted, matching the
live generic chart.

---

## 2. Relative-label energy

For the live target multiset
\[
\mathcal L_c(A)
=
\{(\zeta(c,d),\nu(c,d)):d\in A^2\}_{\rm live}
\]
define
\[
r(h)
=
\#\{(u,v)\in\mathcal L_c(A)^2:vu^{-1}=h\}
\]
in
\[
G=\mathbf F_p\times\mathbf F_p^\times
\]
and
\[
E=\sum_h r(h)^2.
\]

The absolute unavoidable scale is
\[
E\ge K^2,
\]
where
\[
K=|\mathcal L_c(A)|
\]
counts live targets with multiplicity.

The joint-cell Cauchy scale is
\[
E\ge \frac{K^4}{p(p-1)}.
\]

When
\[
K\asymp p,
\]
these are the same exponent.

---

## 3. Control values

The exact script is deterministic for the interval/AP cases and uses a fixed
seed for the random case.

### p = 1019, n = 31, kappa = 1

For the source consisting of the first two points of each set:

| set | live K | distinct labels | max fibre | E/K^2 | E / (K^4 / |G|) |
|---|---:|---:|---:|---:|---:|
| interval | 839 | 839 | 1 | 2.673 | 3.939 |
| AP | 838 | 838 | 1 | 2.674 | 3.950 |
| random | 868 | 866 | 2 | 2.737 | 3.768 |

### p = 2039, n = 45, kappa = 1

| set | live K | distinct labels | max fibre | E/K^2 | E / (K^4 / |G|) |
|---|---:|---:|---:|---:|---:|
| interval | 1848 | 1847 | 2 | 2.822 | 3.434 |
| AP | 1847 | 1847 | 1 | 2.818 | 3.433 |
| random | 1891 | 1890 | 2 | 2.862 | 3.326 |

Thus:

\[
\boxed{
E=O(K^2)
}
\]
in all tested local physical families, with essentially injective leaf
labels.

The ratios remain bounded instead of showing any sign of a power growth in
\(p\).

---

## 4. Interpretation

This is consistent with C01's proved rooted fibre theorem
\[
c,\zeta,\nu\text{ fixed}\Longrightarrow O(1)\text{ target chords}.
\]

Bounded fibres alone do **not** force additive/multiplicative collisions in
the image.  The image can look Sidon at exactly the critical density.

Therefore the following route is now strongly disfavored:

> prove a strict collision gain from the rational map
> \(d\mapsto(\zeta,\nu)\) using only one target chord and the Cartesian set
> \(A^2\).

The empirical control says that the missing structure has to involve at
least one datum which is absent from the probe.

---

## 5. The missing datum is the exact fixed-t companion

A critical leaf is not an arbitrary target chord.  It belongs to an
original exact-\(t\) four-root record.  In chord language there is a
companion
\[
d'
\]
such that
\[
\boxed{
G(d)-G(d')=t
}
\]
with the original row / lift provenance retained.

Near critical saturation, this exact translation graph acts on an
exponent-near-full subset of the physical chord universe.

The new target should therefore use the pair
\[
(d,d')
\]
before reducing to one selected chord.

Three concrete possibilities are:

1. prove that a near-full exact-\(t\) chord matching cannot map to a
   near-Sidon \((\zeta,\nu)\) set unless it lies on a paid affine/reflection
   carrier;
2. retain one companion-derived B03/C02 exact lift/turn coordinate and show
   that it correlates nontrivially with relative \((\zeta,\nu)\);
3. use the companion to compare the two physical source-row potentials
   before the beta-zero exact-shift synthesis.

This is strictly narrower than a generic anti-Sidon problem.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
