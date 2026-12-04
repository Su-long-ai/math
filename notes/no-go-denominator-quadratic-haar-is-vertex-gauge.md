# No-go: quadratic Haar of the two-sided denominator packet is only a vertex gauge

Date: 2026-12-04.  This note prevents a false spectral use of the strong
two-sided fresh-denominator packet.

For a true row \(E\), write the reduced denominator of
\(\rho_E=Q_E/d_E\) as \(w_E>0\).  For a pair \(E,F\), put

\[
 g_{EF}=\gcd(w_E,w_F),\qquad
 a_{EF}=w_E/g_{EF},\qquad
 b_{EF}=w_F/g_{EF}.
\]

The parallel global-secant pricing branch proves that on a hard source one
may force \(a_{EF},b_{EF}\) both polynomially large, coprime, and with
\(a_{EF}b_{EF}\) dividing the exact reduced secant denominator.  This is a
real positive arithmetic restriction.

It does **not** by itself give a nontrivial quadratic-Haar edge phase.

## 1. Primitive multiplicative distance has rank-one squareclass

Define

\[
 \Delta(E,F)=a_{EF}b_{EF}
 =\frac{w_Ew_F}{g_{EF}^2}.
\]

In the rational squareclass group,

\[
 \boxed{
   [\Delta(E,F)]=[w_Ew_F].
 }                                                                      \tag{1}
\]

Therefore every quadratic rational character satisfies

\[
 \boxed{
   \chi(\Delta(E,F))
      =\chi(w_E)\chi(w_F).
 }                                                                      \tag{2}
\]

So the apparent edge character is exactly a product of two vertex gauges.

This remains true after replacing \(\Delta\) by its squarefree radical or
by the product of the two directed fresh quotients: quadratic characters
forget the common square \(g_{EF}^2\).

## 2. Closed words see no denominator-only quadratic holonomy

For any closed physical cycle

\[
 E_1\to E_2\to\cdots\to E_k\to E_1,
\]

the product of the denominator-only quadratic edge phases is

\[
 \prod_{i=1}^k \chi(\Delta(E_i,E_{i+1}))
 =
 \prod_{i=1}^k \chi(w_{E_i})^2
 =1.                                                                    \tag{3}
\]

Thus the denominator packet carries **zero quadratic cycle holonomy**.

For an alternating even word the same conclusion holds: every vertex
squareclass appears an even number of times after expansion of (2).
Consequently no B09-style nonprincipal closed-word energy can be obtained
merely by assigning a quadratic rational Haar sign to the primitive
denominator distance.

This is independent of how large or how pairwise fresh the factors
\(a_{EF},b_{EF}\) are.

## 3. The directed quotient conservation is the same gauge phenomenon

The directed labels satisfy

\[
 \frac{b_{E\to F}}{b_{F\to E}}
   =\frac{w_F}{w_E}.
\]

Applying a quadratic character gives

\[
 \frac{\chi(b_{E\to F})}{\chi(b_{F\to E})}
   =\frac{\chi(w_F)}{\chi(w_E)}.
\]

Their exact cycle conservation is therefore compatible with (3): the
quadratic information is a coboundary on the row vertices.

Hence the useful part of the two-sided fresh packet is arithmetic
divisibility inside the exact secant denominator, not an independent
quadratic spectral coordinate.

## 4. Why the three-shift secant squareclass is different

The observable used in
\`support-secant-squareclass-haar-entropy-transfer.md\` is

\[
 \Xi(s_{EF})
 =
 \left[
   \prod_{j=1}^3(s_{EF}+\lambda_j)
 \right].
\]

The secant \(s_{EF}\) depends jointly on the two moment points.  There is no
identity analogous to (1) expressing \(\Xi(s_{EF})\) as
\(u(E)u(F)\) in the rational squareclass group.

The existing rooted fibre theorem shows instead that fixing \(E\) and
\(\Xi(s_{EF})\) leaves only \(M^{o(1)}\) actual \(F\)'s.  Thus \(\Xi\)
is a genuine nonseparable edge code at the level required for the
Hilbert-valued Haar contraction.

This note does not prove that its cycle holonomy is nontrivial on every
physical cycle.  It proves only that the obvious denominator-only shortcut
cannot replace it.

## 5. Guardrail

The fresh-denominator packet may be used for

- positive counting/inverse-sieve arguments;
- forcing large physical divisors of the exact secant denominator;
- GCD-spectrum exclusions;
- or as additional provenance in a genuinely nonseparable edge observable.

It must **not** be counted as a separate quadratic-Haar spectral saving.
Any such saving has to retain numerator/shift information, use a
higher-order character for which the common factor is not automatically a
square, or exploit another non-coboundary physical coordinate.

Main scalar eighth remains OPEN.
