# Actual prime-name Haar gives a genuine \(S_4\) rectangle codegree

Date: 2026-12-04.

This note uses the **actual record-dependent prime names** rather than trying
to compress them into a short menu.  It upgrades the multi-prime supplier to
a fourth-moment entropy payment.

The proof relies crucially on the fact that the current unconditional true
secant supplier works for an arbitrarily large **fixed** number of global
projection labels.  No independence of the arithmetic primes is assumed.

## 1. Marked edge code

Fix one exact nonzero \(t\)-roster of true private rows.  For every retained
ordered pair \(e=(E,F)\), choose one actual admissible vector supplied by
\`original-true-moment-secant-projectors.md\`:

\[
 \mathbf q(e)
   =(q_1(e),\ldots,q_J(e)),
\]

for the same globally fixed distinct labels

\[
 \lambda_1,\ldots,\lambda_J .
\]

For every edge and every slot,

\[
 q_j(e)\mid
 D(E,F)+\lambda_j C(E,F)\ne0,\qquad
 q_j(e)\nmid C(E,F),                                                     \tag{1}
\]

where

\[
 D(E,F)=Q_Ed_F-Q_Fd_E,\qquad
 C(E,F)=d_Ed_F(d_E-d_F).
\]

Equivalently, on the unit chart,

\[
 \rho_E+\lambda_jd_E
   \equiv
 \rho_F+\lambda_jd_F
 \pmod{q_j(e)}.                                                          \tag{2}
\]

The names \(q_j(e)\) are pairwise distinct in \(j\) on every edge and lie in
the genuine bank scale of the supplier.

Choose a fixed integer \(J_0\) large enough that **any \(J_0\) distinct
genuine slot primes**, at their current bank scale and with their associated
distinct labels, have product larger than twice the characteristic-zero
height of \(D/C\).  This is exactly the CRT threshold already used by the
supplier, with fixed slack.

Now run the supplier with

\[
                         J\ge 3J_0+3.                                   \tag{3}
\]

This is legal because its theorem permits any fixed \(J\).

## 2. Independent Haar signs on the true names

For every slot \(j\) and every rational prime \(q\), choose an independent
Rademacher sign

\[
                         \varepsilon_{j,q}\in\{\pm1\}.
\]

Define the actual edge sign

\[
 \boxed{
   \omega(e)
      =\prod_{j=1}^J\varepsilon_{j,q_j(e)}.
 }                                                                      \tag{4}
\]

This sign reads only the genuine selected prime-name vector of the original
edge.  No anonymous bank prime or reconstructed exact secant is substituted
into (4).

## 3. Exact parity classification of a surviving rectangle

Consider a physical rectangle of retained marked edges

\[
 e_{11}=(E_1,F_1),\quad
 e_{12}=(E_1,F_2),\quad
 e_{21}=(E_2,F_1),\quad
 e_{22}=(E_2,F_2).
\]

Because the signs are independent in both \(j\) and \(q\),

\[
 \mathbb E_\varepsilon
   \omega(e_{11})\omega(e_{12})
   \omega(e_{21})\omega(e_{22})\ne0                             \tag{5}
\]

if and only if, for **every** slot \(j\), each prime occurring among

\[
 q_j(e_{11}),q_j(e_{12}),q_j(e_{21}),q_j(e_{22})
\]

appears an even number of times.

With four positions this means that the slot admits one of the three pair
patterns

\[
\begin{array}{ll}
{\rm R}:&
 q_{11}=q_{12},\quad q_{21}=q_{22},\\[2mm]
{\rm C}:&
 q_{11}=q_{21},\quad q_{12}=q_{22},\\[2mm]
{\rm X}:&
 q_{11}=q_{22},\quad q_{12}=q_{21}.
\end{array}                                                            \tag{6}
\]

If all four names are equal, assign the slot to any one of the three
patterns by a fixed deterministic convention.  Therefore at least \(J/3\)
slots of every surviving rectangle share one common pattern.

There are only \(3^J=O_J(1)\) possible pattern words; all such finite
choices are absorbed into \(L=M^{o(1)}\).

## 4. Pattern R pins the fourth vertex

Fix \(E_1,E_2,F_1\) and suppose a set \(S\) of at least \(J_0\) slots has
pattern R.  Then for \(j\in S\),

\[
 q_j(E_1,F_2)=q_j(E_1,F_1).                                             \tag{7}
\]

The right side is already known after the first three physical vertices and
the marked edge \(E_1F_1\) are fixed.  The primes in (7) are distinct across
\(j\), because they are distinct on the edge \(E_1F_1\).

On the unknown edge \(E_1F_2\), (1) gives

\[
 s(E_1,F_2)
      ={D(E_1,F_2)\over C(E_1,F_2)}
 \equiv -\lambda_j
       \pmod{q_j(E_1,F_1)}.                                             \tag{8}
\]

The product over \(j\in S\) crosses the exact secant height by the choice of
\(J_0\).  Hence CRT determines the exact rational secant
\(s(E_1,F_2)\).

Given the complete true row \(E_1\) and this exact secant, the established
nonvertical \((d,\rho)\)-line receiver leaves only

\[
                              L
\]

physical possibilities for \(F_2\).  Thus pattern R has rooted rectangle
codegree \(L\).

## 5. Pattern X pins the fourth vertex in the same way

If \(S\) has pattern X, then

\[
 q_j(E_1,F_2)=q_j(E_2,F_1),\qquad j\in S.                               \tag{9}
\]

Now the right side is known from the already fixed cross edge \(E_2F_1\).
Those primes are again distinct across \(j\).  Apply the actual congruences
of the unknown edge \(E_1F_2\), CRT, and the exact secant receiver exactly
as in §4.

Hence pattern X also leaves only \(L\) choices of \(F_2\).

## 6. Pattern C: enumerate names from a known physical difference

Pattern C is the only case in which the equality involving the unknown
edge does not directly expose a previously selected prime:

\[
 q_j(E_1,F_2)=q_j(E_2,F_2).                                             \tag{10}
\]

But (2) on the two edges in (10) implies that this common prime divides the
**known** cleared projection difference of the two fixed source rows:

\[
 N_j(E_1,E_2)
  :=
 Q_{E_1}d_{E_2}-Q_{E_2}d_{E_1}
 +\lambda_j d_{E_1}d_{E_2}(d_{E_1}-d_{E_2}).                            \tag{11}
\]

If \(d_{E_1}\ne d_{E_2}\), the integer \(N_j\) can vanish for at most one
label \(\lambda_j\), since (11) is affine and nonconstant in \(\lambda_j\).
If \(d_{E_1}=d_{E_2}\), it is independent of \(j\); either it is nonzero, or
the two fixed source moment points are exactly equal.  The latter is one of
the already-paid exact-point/vertical diagonals and may be removed before
this argument.

Therefore, after deleting at most one slot from \(S\), every common prime in
(10) is a prime divisor of one fixed nonzero polynomial-height integer
\(N_j(E_1,E_2)\).

For fixed \(J\), divisor enumeration gives only

\[
                              L
\]

possible tuples of these common primes over \(j\in S\).  Retain only tuples
which lie in the real supplier bank and are pairwise distinct on the
unknown edge.

Because \(J\ge3J_0+3\), after the possible zero slot there remain at least
\(J_0\) slots.  For each enumerated tuple, use the actual edge
\(E_1F_2\) congruences (8).  Their product crosses the secant height, so CRT
again fixes \(s(E_1,F_2)\), and the exact receiver leaves \(L\) targets.

Thus pattern C also has rooted rectangle codegree \(L\).

## 7. Rooted fourth-moment codegree theorem

Combining §§3--6 gives the exact statement:

\[
 \boxed{
 \begin{minipage}{0.86\linewidth}
 Fix any three physical vertices \(E_1,E_2,F_1\) and their already chosen
 genuine marked edges.  Among all true \(F_2\) completing retained edges,
 at most \(M^{o(1)}\) rectangles survive the prime-name Haar expectation
 in (5).
 \end{minipage}
 }                                                                      \tag{12}
\]

All actual prime names of the fourth vertex remain the supplier's true
names.  Pattern C only enumerates their divisor-sized possibilities from
the known integer (11); it does not replace them by arbitrary divisors.

This is precisely the higher-order entropy statement unavailable from
“the vector decodes the secant” alone.

## 8. \(S_4\) consequence on a comparable-weight hard roster

Let \(G\) be a retained marked bipartite copy of one \(U\)-row roster, and
let

\[
 K_\varepsilon(E,F)
   =a_{EF}\,\omega(E,F)
\]

with deterministic unit-modulus decorations and with \(|a_{EF}|\le A\).
Then

\[
 \mathbb E_\varepsilon
   \|K_\varepsilon\|_{S_4}^4
 =
 \sum_{E_1,E_2,F_1,F_2}
   a_{11}\overline{a_{21}}a_{22}\overline{a_{12}}\,
   \mathbb E_\varepsilon
   [\omega_{11}\omega_{21}\omega_{22}\omega_{12}].
\]

Taking absolute values only after the Haar expectation and using (12),

\[
 \boxed{
   \mathbb E_\varepsilon
   \|K_\varepsilon\|_{S_4}^4
      \le L\,A^4 U^3.
 }                                                                      \tag{13}
\]

Hence some single assignment of the actual-name Haar signs satisfies

\[
 \boxed{
   \|K_\varepsilon\|_{S_4}
       \le L\,A\,U^{3/4}.
 }                                                                      \tag{14}
\]

Relative to the unsigned complete-square scale \(AU\), this is a genuine

\[
                              U^{-1/4+o(1)}
\]

Schatten saving.

On a standard original-weight dyad, put the genuine reciprocal-row atom
into \(a_{EF}\); weight comparability changes (13)--(14) only by the usual
subpower factor.  No uniform replacement of unequal original weights is
asserted outside that localization.

## 9. Why this is not the forbidden menu shortcut

The proof never claims that the possible \(\mathbf q(E,F)\)'s form a short
global list.  In fact the hard-roster entropy theorem shows that a dense
source must use \(U^{1-o(1)}\) different vectors.

The saving comes from a different statement:

> four independently positioned codewords cannot satisfy the slotwise
> even-parity condition unless a large common subset of their true prime
> names re-exactifies the fourth physical secant.

Thus the large code entropy is **paid at fourth order**, not compressed at
first order.

## 10. Remaining scalar bridge

The signs in (4) are an auxiliary Haar ensemble on actual name labels.
Equation (14) is therefore an operator upper, not an original scalar lower.

To close the scalar theorem one still needs either

1. a positive-to-signed transfer that produces the same prime-name Haar
   observable on the original weighted source; or
2. an intertwiner from this actual-name Haar kernel to the existing native
   B09 / rational-Haar signed block.

Nevertheless the former prime-name budget problem itself is now paid at
the \(S_4\) level with a fixed-power saving while preserving the genuine
names and projection order.

The unrestricted scalar eighth remains OPEN.
