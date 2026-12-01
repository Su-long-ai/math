# A09 checkpoint 6 — Jing–Wu surface energy forces \(n^{3-o(1)}\) popular shifts

## CLAIM

**PROVED external-theorem adaptation.**

Let \(\mathcal U\) be the active outer-pair vertex set in A04's marked
root-pair graph, and define the moment map
\[
\Phi(x,w)
=
\bigl(x+w,\ x^2+w^2,\ P(x)+P(w)\bigr).
\]
Then
\[
X=\Phi(\mathcal U)
\]
lies on the irreducible cubic surface
\[
2T+a s^3-3asu-2bu-2cs-4d=0.
\]

Every affine line contained in this surface has constant \(s\).  Hence
every such line contains at most \(n\) physical moment points.

Applying Jing--Wu (2026),
\[
E_+(X)
\ll_\varepsilon
\Lambda_F(X)|X|^{2+\varepsilon},
\]
gives
\[
\boxed{E_+(X)\ll n^{5+o(1)}}.
\]

Since \(|X|=n^{2-o(1)}\),
\[
\boxed{|X-X|\ge n^{3-o(1)}}.
\]

Moreover, after discarding shift values represented by more than
\(n^{1+\rho}\) moment-point pairs, the discarded pair mass is only
\(n^{4-\rho+o(1)}\).  Therefore checkpoint 4's
\(n^{4-o(1)}\) popular marked outer pair-pairs still occupy
\[
\boxed{n^{3-o(1)}}
\]
distinct shift triples
\[
(\Delta t,\Delta h,\Delta q).
\]

Checkpoint 5's shifted-A03 resonance accounts for only \(n^{2+o(1)}\)
outer pair-pairs, so the same \(n^{3-o(1)}\) support may be taken
nonresonant.

The unrestricted scalar eighth remains OPEN.

## EXTERNAL INPUT

Yifan Jing and Shukun Wu,
*Near diagonal additive energy bound for points on algebraic surfaces*,
arXiv:2608.14467 (2026), Theorem 1.1:
\[
E(X)
\ll_{\deg F,\varepsilon}
\Lambda_F(X)|X|^{2+\varepsilon}.
\]

Here
\[
\Lambda_F(X)
=
\max\left\{1,\sup_{\ell\subset Z(F)\ {\rm affine\ line}}|X\cap\ell|\right\}.
\]

## MECHANISM

For an affine line
\[
s=s_0+\lambda t,\quad
u=u_0+\mu t,\quad
T=T_0+\nu t
\]
inside the moment surface, the coefficient of \(t^3\) after substitution
is \(a\lambda^3\).  Since \(a\ne0\),
\[
\lambda=0.
\]
Thus all surface lines are fixed-\(s\) rulings.

A fixed physical sum \(x+w=s\) has at most \(n\) ordered pairs, hence
\[
\Lambda_F(X)\le n.
\]

The marked graph has \(n^{4-o(1)}\) edges and outer degree at most \(n^2\),
so
\[
|\mathcal U|\ge n^{2-o(1)}.
\]
The moment map is at most two-to-one because \(s\) and \(u\) determine the
unordered pair \(\{x,w\}\).  Hence
\[
|X|=n^{2-o(1)}.
\]

Jing--Wu and Cauchy then yield
\[
E_+(X)\le n^{5+o(1)},
\qquad
|X-X|\ge |X|^4/E_+(X)=n^{3-o(1)}.
\]

## EXPONENT LEDGER

- active outer moment points: \(n^{2-o(1)}\);
- maximum line occupancy: \(n\);
- additive energy: \(n^{5+o(1)}\);
- all shift support: \(n^{3-o(1)}\);
- pair mass on shifts of multiplicity \(>n^{1+\rho}\):
  \(n^{4-\rho+o(1)}\);
- popular marked pair-pairs retained: \(n^{4-o(1)}\);
- popular nonresonant shift support: \(n^{3-o(1)}\).

Every surviving popular outer pair-pair still carries
\(n^{2-o(1)}\) actual marked common neighbors and, by checkpoint 4,
\(n^{3/2-o(1)}\) exact resultant-difference values.

## IMPACT

The residual is now spread simultaneously across:
- \(n^{4-o(1)}\) popular actual outer pair-pairs;
- \(n^{3-o(1)}\) nonresonant moment-shift triples;
- \(n^{2-o(1)}\) actual common neighbors per popular pair;
- \(n^{3/2-o(1)}\) exact resultant-difference values per popular pair.

This is much stronger than the abstract label-support information and
directly uses physical pair provenance.

## FILES

- notes/a09-jing-wu-outer-moment-energy.md
- notes/a09-colored-shift-dispersion.md
- notes/a09-proximity-colored-two-path-expansion.md
- notes/a09-shifted-square-normal-form.md
- this checkpoint

## NEXT

The only loss in Jing--Wu is the fixed-sum ruling occupancy.

1. Audit existing ordinary-sum / footprint theorems to see whether the active
   heavy branch forces a smaller maximum or weighted ruling occupancy.
2. If yes, reapply Jing--Wu to sharpen \(n^{3-o(1)}\) toward \(n^{4-o(1)}\).
3. In parallel, combine the \(n^{3-o(1)}\) nonresonant shifts with the
   shifted-A03 cubic surface
   \[
   Aq+Bt+H(h)=0
   \]
   and the \(n^{3/2-o(1)}\) resultant-difference support.

Do not search generic incidence theorems unless they improve one of these
two exact interfaces.
