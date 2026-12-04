# Canonical secant polynomial has a near-square-root finite-order rational-Haar upper

Date: 2026-12-04.

This supersedes the representation-dependent shifted-numerator version in
\`support-literal-secant-shift-product-haar-near-sqrt.md\`.

After one constant-loss global prime coloring, the signed observable is the
canonical rational function

\[
 \boxed{
   \mathcal S_\Lambda(s)
     =\prod_{j=1}^J(s+\lambda_j)
     \in\mathbb Q^\times,
 }                                                                      \tag{1}
\]

where \(s\) is the exact true projective moment secant and
\((\lambda_1,\ldots,\lambda_J)\) is the unchanged global projection tuple.

For every fixed \(\epsilon>0\), one fixed finite-order rational-prime Haar
character gives operator norm \(U^{1/2+\epsilon+o(1)}\) on a hard
\(U\)-row roster with the genuine comparable original weights.

The scalar lower remains open.

## 1. Canonical numerator/denominator supports

Write one exact secant in lowest terms

\[
                         s=h/z,\qquad (h,z)=1,\ z>0.
\]

Then

\[
 \mathcal S_\Lambda(s)
   =
   {\prod_{j=1}^J(h+\lambda_jz)\over z^J}.                              \tag{2}
\]

The current true secant supplier gives, in every slot \(j\), one actual
bank prime

\[
 q_j\asymp P,\qquad
 q_j\mid h+\lambda_jz,\qquad
 q_j\nmid z,                                                            \tag{3}
\]

and the \(q_j\)'s are pairwise distinct.

For a bank prime \(q\), the following supports on one edge are disjoint:

- the denominator support \(q\mid z\);
- the shifted-numerator support \(q\mid h+\lambda_jz\) for each \(j\).

Denominator versus numerator disjointness follows from \((h,z)=1\).  Two
different numerator supports are disjoint because

\[
 q\mid h+\lambda_i z,\ h+\lambda_j z
 \Longrightarrow
 q\mid(\lambda_i-\lambda_j)z,
\]

while \(q\nmid z\), and the hard bank satisfies
\(q>|\lambda_i-\lambda_j|\) for the original label range \(c<1\).

Thus every bank prime occurring in (2) has a unique role

\[
                         0,1,\ldots,J.                                  \tag{4}
\]

## 2. Uniform valuation bound

All data in (2) have fixed polynomial height.  Since
\(q\asymp P\ge n^{\alpha-o(1)}\) and \(M\le n^C\), there is one fixed
integer \(V\) such that for every bank prime,

\[
 v_q(z)\le V,\qquad
 v_q(h+\lambda_jz)\le V.                                                \tag{5}
\]

Hence

\[
 \left|
   v_q\!\left(\mathcal S_\Lambda(s)\right)
 \right|
 \le
 V_*:=\max(V,JV).                                                       \tag{6}
\]

## 3. Global \((J+1)\)-color extraction

Randomly color every bank prime by one of the roles
\(\{0,1,\ldots,J\}\), independently and uniformly.

Retain an original marked edge exactly when

- every bank prime dividing \(z\) has color \(0\);
- every bank prime dividing \(h+\lambda_jz\) has color \(j\), for every
  \(j\).

The number of bank primes in all these supports is bounded by a fixed
constant \(O(JV)\), by polynomial height and the bank lower bound.
Therefore every edge survives with probability at least

\[
                              (J+1)^{-O(JV)}.                            \tag{7}
\]

Averaging the true nonnegative edge weights produces one single global
coloring retaining a fixed positive fraction of the full-exponent marked
source.  Fix it.

On the retained corpus, the color of a bank prime identifies whether it is
a denominator prime or which exact shifted factor in (2) it divides.

## 4. Finite Haar order turns modular exponent balance into exact balance

Fix a Schatten moment \(2k\) and choose

\[
                              m>2kV_*.                                  \tag{8}
\]

Let \(\chi_m\) be a random rational \(m\)-power Haar character.  In a
\(2k\)-edge alternating trace word, Haar survival means that for every
rational prime \(q\),

\[
 \sum_{\rm positive}
 v_q(\mathcal S_\Lambda(s_e))
 -
 \sum_{\rm negative}
 v_q(\mathcal S_\Lambda(s_e))
 \equiv0\pmod m.                                                        \tag{9}
\]

At a bank prime the absolute value of the left side is strictly below
\(m\), by (6) and (8).  Hence (9) is the exact integer equality

\[
 \sum_{\rm positive}
 v_q(\mathcal S_\Lambda(s_e))
 =
 \sum_{\rm negative}
 v_q(\mathcal S_\Lambda(s_e)).                                         \tag{10}
\]

No valuation can wrap around the character order.

## 5. A genuine selected numerator prime cannot cancel against a denominator

Take one positive edge \(e_+\) and one of its true selected witnesses
\(q_j(e_+)\).  By (3), its valuation in
\(\mathcal S_\Lambda(s_{e_+})\) is positive, between \(1\) and \(V\).

Exact balance (10) forces the same rational prime to occur with positive
valuation on at least one negative edge.

The fixed global coloring assigns this prime color \(j\).  On every retained
edge,

- a denominator occurrence would have color \(0\);
- an occurrence in shifted factor \(i\) would have color \(i\).

Therefore on that negative edge the same prime must divide the same
numerator factor

\[
                         h_-+\lambda_jz_- .                             \tag{11}
\]

This is the point of coloring the denominator support separately: a true
projector prime cannot disappear into the denominator of another secant.

## 6. Haar survival forces exact secant reuse

Repeat §5 for the \(J\) distinct selected witnesses of \(e_+\).
There are \(k\) negative edges.  One negative edge \(e_-\) contains
matching primes in the same slots for at least \(J/k\) labels.

Choose the supplier with

\[
                              J\ge kJ_0,                                 \tag{12}
\]

where \(J_0\) is the fixed CRT height threshold.  Then on at least \(J_0\)
labels the two exact secants satisfy

\[
 s(e_+)\equiv-\lambda_j
           \equiv s(e_-)\pmod{q_j(e_+)}.
\]

The primes are distinct across these labels and their product exceeds the
characteristic-zero height.  Hence

\[
 \boxed{
                         s(e_+)=s(e_-).
 }                                                                      \tag{13}
\]

Every positive edge in a Haar-surviving word therefore has the same exact
slope as some negative edge.  The entire \(2k\)-edge word uses at most
\(k\) distinct exact secant slopes.

## 7. Fixed slope degree and closed-word count

For one true row and one exact rational secant slope, the established
nonvertical affine-line receiver leaves at most \(L=M^{o(1)}\) physical
neighbours.

As in the preceding note, enumerate the \(O_k(1)\) possible slope-equality
patterns of a \(2k\)-edge closed word.  If a pattern has \(b\le k\) slope
classes, choose

- the initial vertex in \(U\) ways;
- the next vertex at the first occurrence of each class in at most \(U\)
  ways;
- every subsequent occurrence in only \(L\) ways.

Therefore

\[
 \boxed{
 \#\{\text{Haar-surviving closed words}\}
    \le
    L U^{k+1}.
 }                                                                      \tag{14}
\]

## 8. Near-square-root operator upper for a canonical rational observable

Let

\[
 K_{\chi_m}(E,F)
 =
 a_{EF}\,
 \chi_m\!\left(
   \mathcal S_\Lambda(s(E,F))
 \right),
 \qquad |a_{EF}|\le A.
\]

Then

\[
 \boxed{
 \mathbb E_{\chi_m}
   \|K_{\chi_m}\|_{S_{2k}}^{2k}
 \le
 L A^{2k}U^{k+1}.
 }                                                                      \tag{15}
\]

Hence some single finite-order rational-prime Haar character has

\[
 \boxed{
 \|K_{\chi_m}\|_{2\to2}
 \le
 L A U^{1/2+1/(2k)}.
 }                                                                      \tag{16}
\]

Given fixed \(\epsilon>0\), choose fixed \(k\) with
\(1/(2k)<\epsilon\), then fixed \(J\) by (12), then fixed \(m\) by (8).
Thus

\[
 \boxed{
 \|K_{\chi_m}\|_{2\to2}
 \le
 L_\epsilon A U^{1/2+\epsilon}.
 }                                                                      \tag{17}
\]

The global coloring costs only a constant depending on these fixed
parameters.  On standard original-weight dyads, place the genuine
reciprocal-row atom and deterministic physical decorations inside
\(a_{EF}\).

## 9. Exact B09 transition expression

Use the physical dictionary in
\`support-moment-ratio-to-b09-transition-dictionary.md\`.
For a B09 transition state,

\[
 d=A,\qquad
 \rho={B\over A}
      ={p_0+m_0\sigma\over2},
 \qquad
 \sigma={q\over A},
\]

where \(m_0=j+k\) denotes the physical transition coefficient (renamed here
to avoid collision with the Haar order).

For two transition states,

\[
 s
 =
 {\,p_0-p_0'
    +m_0\sigma-m_0'\sigma'\,
  \over 2(A-A')}.                                                       \tag{18}
\]

Therefore the canonical observable (1) is the explicit bounded-degree
rational function

\[
 \boxed{
 \mathcal S_\Lambda
 =
 \prod_{j=1}^J
 \left(
   {p_0-p_0'
    +m_0\sigma-m_0'\sigma'
    \over 2(A-A')}
   +\lambda_j
 \right)
 }                                                                      \tag{19}
\]

of the **same genuine B09 transition coordinates**.

This is a coordinate embedding, not yet a character identity with native
B09 holonomy.

## 10. Remaining theorem

The multi-prime entropy/name-budget problem is now paid by a canonical
characteristic-zero rational observable, with near-square-root operator
norm and the real original weights retained after the lawful constant/dyadic
extractions.

What remains is no longer

- a prime-name menu;
- a divisor-packet menu;
- a secant entropy bound;
- a Hilbert dimension loss;
- or a character-type mismatch.

The remaining bridge is:

> show that the original positive scalar/B09 source has a nonnegligible
> component in the finite-order rational Haar mode of the explicit
> same-state observable (19), or that failure forces an already-paid
> algebraic-slope/connector carrier.

No such lower is claimed here.

The unrestricted scalar eighth remains OPEN.
