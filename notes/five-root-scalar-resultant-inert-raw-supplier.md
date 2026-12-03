# Scalar–resultant inert factors are literal raw-moment suppliers

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** exact supplier theorem for the pure cubic, with a general occupied-residue injectivity extension and an explicit long-gap obstruction to automatic common-factor coverage.  The scalar eighth remains OPEN.

The five-root decoder needs genuine independent raw information after one
source quartet and one target root are fixed.  There is a direct source of
such information which does **not** assume a short menu at one native prime:

> an attached prime of the known scalar which also divides the target's true
> four-cross-gap resultant.

For the pure cubic at inert primes this condition is exactly equivalent to
the zero raw ordinary/quadratic tag.

## 1. Exact identity

For a target block
\[
              (a,b;\,c,d)
\]
write
\[
\begin{aligned}
 t&=a^3+b^3-c^3-d^3,\\
 H&=a+b-c-d,\\
 Q&=a^2+b^2-c^2-d^2,\\
 R&=(a-c)(a-d)(b-c)(b-d).
\end{aligned}
\]
The four-point identity is
\[
             \boxed{H^4+3Q^2-4tH=12R.}                    \tag{1}
\]

For a depressed general cubic \(X^3+\kappa X\), the corresponding identity
has the extra term \(4\kappa H^2\).  The anisotropic statement below is
therefore a pure-cube theorem unless an additional local injectivity
hypothesis is imposed; §4 gives that extension.

## 2. One inert common prime gives the full raw zero tag

Let
\[
             p>3,\qquad p\equiv2\pmod3.
\]
Then \(-3\) is a quadratic nonresidue modulo \(p\).

### Proposition 1

If
\[
             p\mid t,\qquad p\mid R,                       \tag{2}
\]
then
\[
             \boxed{H\equiv Q\equiv0\pmod p.}              \tag{3}
\]

Conversely, if \(p\mid t\) and (3) holds, then \(p\mid R\).

### Proof

Reducing (1) under (2),
\[
             H^4+3Q^2\equiv0\pmod p.                       \tag{4}
\]
If \(Q\not\equiv0\), then
\[
             (H^2/Q)^2\equiv-3\pmod p,
\]
contradicting the inertness of \(p\).  Hence \(Q\equiv0\), and then
\(H^4\equiv0\), so \(H\equiv0\).  The converse follows immediately from
(1), since \(p\nmid12\).

Thus on the attached scalar divisor set,
\[
 \boxed{
 p\mid R
 \quad\Longleftrightarrow\quad
 (H,Q)\equiv(0,0)\pmod p
 \qquad(p\equiv2\bmod3,\ p\mid t).
 }                                                            \tag{5}
\]

This is a literal raw-moment prediction, not an unordered root-list
measurement.

## 3. Multi-prime and prime-power form

Let \(D\mid\gcd(t,R)\) be supported on primes \(p\equiv2\bmod3\), \(p>3\).

If \(D\) is squarefree, Proposition 1 and CRT give
\[
             \boxed{D\mid H,\qquad D\mid Q.}               \tag{6}
\]

Hence every squarefree inert common divisor of the scalar and resultant is
a legal full-product raw modulus for the existing five-root CRT terminal.

The prime-power statement is also explicit.  If
\[
             p^e\mid t,\qquad p^e\mid R,
\]
then (1) gives
\[
             p^e\mid H^4+3Q^2.
\]
For \(-3\) nonsquare,
\[
 v_p(X^2+3Y^2)=2\min(v_p(X),v_p(Y))
\]
for every nonzero pair \((X,Y)\), because after removing the common
\(p\)-power the residual binary norm is anisotropic modulo \(p\).
Taking \(X=H^2\), \(Y=Q\),
\[
 \boxed{
 v_p(H)\ge\left\lceil{e\over4}\right\rceil,
 \qquad
 v_p(Q)\ge\left\lceil{e\over2}\right\rceil.
 }                                                            \tag{7}
\]

Thus for a common inert divisor
\[
 D=\prod p^{e_p}
\]
one may define the effective ordinary raw modulus
\[
 D_{\rm ord}
   =\prod p^{\lceil e_p/4\rceil}.                           \tag{8}
\]
The quadratic raw coordinate is known to at least the deeper modulus
\[
 D_{\rm quad}
   =\prod p^{\lceil e_p/2\rceil}.                           \tag{9}
\]

For squarefree common support, both are simply \(D\).

## 4. General cubic extension from occupied-residue score injectivity

The prime-level argument has a structural version valid for any integral
cubic \(P\).

Let \(\Omega_p\subset\mathbf F_p\) be the set of root residue classes
actually occupied by the retained physical target support.  Assume
\[
 P:\Omega_p\longrightarrow\mathbf F_p
 \quad\text{is injective}.                                  \tag{10}
\]

### Proposition 2

For a four-root target on that support, if
\[
             p\mid t,\qquad p\mid R,                        \tag{11}
\]
then its positive roots and negative roots admit a perfect matching modulo
\(p\).  Consequently
\[
             \boxed{H\equiv Q\equiv0\pmod p.}              \tag{12}
\]

### Proof

Since \(p\mid R\), one positive root is congruent to one negative root;
after relabelling suppose
\[
             a\equiv c\pmod p.
\]
Since \(p\mid t\),
\[
             P(b)\equiv P(d)\pmod p.
\]
Both residues lie in \(\Omega_p\), so (10) gives
\[
             b\equiv d\pmod p.
\]
The two raw moment congruences follow.

For the pure cube and \(p\equiv2\bmod3\), cubing is a permutation of the
whole residue field, so (10) is automatic.  Proposition 1 is therefore the
unconditional pure-cube case of this physical matching argument.

## 5. Five-root projection order is legal

This supplier does not commit the answer-selected-prime error.

After the source quartet is exposed, its exact nonzero scalar \(t\) is
known.  Every eligible prime in (5) is a divisor of this **already-known**
integer.  Since \(t\) has polynomial height, all possible attached divisor
products form an \(M^{o(1)}\) menu.

For a target block one may therefore enumerate a divisor
\[
             D\mid t
\]
from that prefix-defined menu and retain the branch
\[
             D\mid R.
\]
When \(D\) is squarefree inert, the raw prediction is exactly
\[
             (H,Q)\equiv(0,0)\pmod D.                       \tag{13}
\]

Thus if a power-dense target branch supplies
\[
             D\ge M^{1-o(1)},                               \tag{14}
\]
the existing full-product five-root raw CRT terminal pays it at fifth
scale.  No single-native-prime raw-word forecast is inferred.

There is an even stronger exact-zero variant: if \(D>4M\), then (6)
forces \(H=0\) as an integer, after which the standard fixed-level
factorization gives the usual divisor-sized completion from one target
anchor.

## 6. This is not supplied by the current native resultant marks

Several existing prime sources should not be confused with (13).

* Native crossed primes which divide one true cross gap can divide \(R\),
  but on the usual \(H\)-unit branch they do **not** simultaneously divide
  the pure-cubic scalar at an inert prime: (5) would force \(H\equiv0\).
* The ordinary-pole theorem \`actual-resultant-squares-at-private-poles.md\`
  deliberately uses primes \(\ell\mid H\) with \(\ell\nmid6t\); at those
  primes \(R\) is a unit square, not a scalar-attached zero.
* Shifted-resultant private factors divide \(R+c\,b\), not necessarily the
  original \(R\), and generally depend on the target block.
* The transverse p/q constructions place the two primes on different exact
  tags.

So (13) is a genuinely new supplier interface, not a relabelling of an
already-proved independent-prime theorem.

## 7. Long-gap obstruction: \(\gcd(t,R)\) need not grow at all

The common-factor condition is not an automatic consequence of a large
physical block, even with every cross gap of full height.

For every positive integer \(N\), take the pure-cube block
\[
\begin{aligned}
 a&=N+1,\\
 b&=2N+3,\\
 c&=4N+7,\\
 d&=8N+11.
\end{aligned}                                                \tag{15}
\]
All four roots are positive and of order \(N\); every cross gap has order
\(N\).  The exact scalar is
\[
 t(N)
 =-567N^3-2409N^2-3435N-1646,                              \tag{16}
\]
and the four cross gaps are
\[
 -3N-6,\quad -7N-10,\quad -2N-4,\quad -6N-8.                \tag{17}
\]

The polynomial resultants of \(t(N)\) with these four linear factors are,
respectively,
\[
             3348,\qquad -728,\qquad 992,\qquad -1008.      \tag{18}
\]
By the integral Bézout identity, for every integer \(N\),
\[
 \gcd\bigl(t(N),R(N)\bigr)
 \mid
 3348\cdot728\cdot992\cdot1008.                             \tag{19}
\]

Hence the entire common scalar–resultant divisor is bounded by an absolute
constant throughout this long-gap family, while the physical height tends
to infinity.

This is a characteristic-zero obstruction to any deterministic claim
\[
 \text{large/long nondegenerate block}
 \Longrightarrow
 \text{large }\gcd(t,R).
\]
It is not a high-energy counterexample.

## 8. Updated supplier target

For the pure-cube residual, a new high-value P0 is now precise:

> prove that a power-dense portion of the hypothetical excessive
> source/target pairs carries a large inert divisor
> \[
>       D\mid\gcd(t,R_{\rm target}),
>       \qquad D\ge M^{1-o(1)},
> \]
> or enough prime-power common support that the effective modulus (8) reaches
> \(M^{1-o(1)}\).

Such a result would feed the current raw five-root terminal **directly**.
The arithmetic decoder is finished.

The explicit family (15) shows that this must come from the excessive
positive source / private geometry / a genuine divisor extraction.  It
cannot follow from the four-point identity or from long gaps alone.
