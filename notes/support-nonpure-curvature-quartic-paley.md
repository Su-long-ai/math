# Nonpure global curvature averaging and the exact split-quartic pencil

**A new true signed upper, not a scalar lower.** For a fixed nonpure
depressed cubic \(f(x)=x^3+\kappa x\), \(\kappa\ne0\), the full
normalized quadratic tangent completion on **actual original
eight-root exact collisions**, averaged over independent good primes,
has a power-saving signed upper in the critical \(M\asymp n^2\)
range, for every fixed excess. No prime divisor of the old \(t_0\)
is needed in this auxiliary average. The exact curvature collision
term is at most \(M^{1/12+\epsilon} n^4\) via an integral
split-quartic curve of degree 12. The remaining question is an
actual stationary source/majorant for the original sparse weights:
none is asserted, and this curvature character is not the B09
literal \(\phi\). The unrestricted eighth remains OPEN.

## 1. The actual global quadratic determinant

Count the original oriented two-plus, two-minus records \(E\)
at exact \(t(E)=\sum_{i\in E}\epsilon_i f(x_i)\).
The exact T8 is the number \(T\) of pairs \(E,F\)
with \(t(E)=t(F)\) (up to the fixed ordering convention).
On the positive physical support put
\[
 h_E=\sum_{i\in E}\epsilon_i x_i,\qquad
 R_E=\sum_{i\in E}\frac{\epsilon_i}{x_i},\qquad
 C_E=-\kappa h_E+\frac{\kappa^2}{3}R_E .                  \tag{1}
\]
These are exact rational quantities, not chosen after a prime.
Fix finite affine scaling denominators once, and exclude finitely
many small \(x\)'s dependent only on \(f\), which cannot change
a fixed-power scalar excess by Minkowski. The positive-support
form is sufficient for the near-full branch on \([M]\);
on a signed interval one can first use Minkowski and odd
depressed \(f\) to choose one large positive-reflected half.
No positive-support arithmetic count below is asserted for
arbitrarily mixed signs of the actual raw coordinates.

At an auxiliary prime \(p>3\) where the fixed rational coefficients
and all actual root denominators are units, write
\[
 \begin{split}
 D_E&=\operatorname{diag}(3\epsilon_i x_i),&
 L_E(t)&=\sum_i\epsilon_i(3x_i^2+\kappa)t_i,\\
 D_{\rm glob}&=D_E\oplus(-D_F),&
 L_{\rm glob}&=L_E-L_F .
 \end{split}
\]
Now
\[
 L_E^t D_E^{-1} L_E
    =3t(E)-\kappa h_E+\tfrac{\kappa^2}{3}R_E .
\]
Thus in the **global** actual tangent
\(L_{\rm glob}=0\) the one orthogonal normal has squared
value
\[
       \Delta(E,F)=C_E-C_F
\]
because the two *exact* carries are equal. This does
**not** require \(p\mid t(E)\). In the \(\Delta\ne0\)
chart the restriction of \(D_{\rm glob}\) to the tangent
has rank 7 and determinant square class
\[
     \Delta(E,F)\prod_{i\in E\cup F}x_i .
\]
Indeed its orthogonal line has norm \(\Delta\); division
or multiplication by \(\Delta\) is the same square class,
and each record sign product and the four reversal signs
are positive. Restrict to primes for which \(L_{\rm glob}\ne0\);
for actual records with no fixed derivative-zero root, primes
dividing such numerators cost only \(M^{o(1)}\) per record.

For \(\Delta=0\) the tangent has a one-dimensional radical
and rank 6. Hence its normalized complete sum
\[
 \mathcal G_p(E,F;\lambda)
  =p^{-7/2}\!\!\sum_{L_{\rm glob}(t)=0}
           e_p\big(\lambda\,t^tD_{\rm glob}t\big),
                    \qquad \lambda\in\mathbb F_p^\times
\]
has modulus at most \(\sqrt p\) there. On nonzero \(\Delta\)
it is a global unit (depending on \(p,\lambda\)) times
\[
      \chi_2\!\left(\prod_{i\in E}x_i\right)
      \chi_2\!\left(\prod_{i\in F}x_i\right)
                    \chi_2(C_E-C_F).                   \tag{2}
\]
This uses the same original \(E,F\), not auxiliary chosen
vertex roots. The last factor is an actual Paley difference
kernel of the two old curvature labels. Its separable
vertex factors are harmless in an \(\ell^2\) estimate.

## 2. Exact curvature collisions are on split quartic pencils

After deleting the fixed small raw roots, \(C_E=C_F\) over
\(\mathbb Q\) forces the actual global ordinary defect
\(h_E-h_F=0\): its absolute value is bounded by
\(|\kappa|/3\) times the sum of eight reciprocals, smaller
than the least nonzero ordinary lattice step.
Then \(R_E=R_F\), and the original polynomial equality
gives equality of the cubic sums after cancelling the
common linear part. Thus the four positive slots and the
four negative slots have the same true ordinary sum,
cubic sum and reciprocal sum. All eight coordinates
here are positive actual root values; “positive slots”
and “negative slots” refer to their equation signs.

Fix the positive quadruple and its elementary symmetric
values \(S,A,B,C\), with reciprocal sum \(R=B/C>0\)
and \(u=1/R\). The four opposite roots must be all the
roots of
\[
 F_\lambda(X)=F_0(X)+\lambda G(X),\quad
 F_0=X^4-SX^3+AX^2-BX+C,\qquad G=X^2-SX+S u .
\]
Indeed equality of first and cubic power sums means
the third elementary coefficient changes by
\(S\lambda\) when the second changes by \(\lambda\);
the reciprocal sum then forces the constant
coefficient change \(S u\lambda\).
Division gives
\[
       F_0(X)/G(X)
       =X^2+A-Su+\gamma\,\frac{X-u}{G(X)}.                \tag{3}
\]
Here \(\gamma=SA-B-S^2u\) and the constant remainder is
\(-u\gamma\).
If \(\gamma=0\), \(F_0=G(X)(X^2+A-Su)\) cannot have
four positive roots. Also \(G(u)=u^2\ne0\), and
\(S R\ge16\) gives two distinct finite simple roots
of \(G\) (positive, though distinctness is what is needed).
The degree-four rational map (3) therefore has two
simple poles and the unique double pole at infinity.

Its geometric monodromy is \(S_4\). An imprimitive
degree-four map would decompose through two quadratic
maps, giving a nonidentity deck involution of its
source. The unique double pole fixes infinity, and
the two simple poles have sum \(S\), so any such
involution must be \(X\mapsto S-X\). But the difference
of (3) under this involution is
\[
              (S-2X)(S+\gamma/G(X)),
\]
not identically zero. Thus monodromy is primitive.
The branch at infinity has just one ramification of
index 2, and gives a transposition. A primitive
permutation group containing a transposition contains
the subgroup generated by its conjugates, namely the
full symmetric group (the graph of conjugate edges
is connected by primitivity). This gives \(S_4\)
without an assumed generic coefficient or a
nondegenerate shape menu.

## 3. The full ordered curve has degree 12

Preserve **all four** opposite roots as ordered
variables \(Y_1,\ldots,Y_4\). Their elementary
coefficients \(s_j\) obey
\[
        s_1=S,\qquad s_3-Ss_2=B-SA,\qquad s_4-us_3=0.    \tag{4}
\]
After eliminating the linear equation this is the
intersection of a cubic and quartic in affine
three-space. Over the fixed ordinary sum plane their
leading forms at infinity are \(s_3=0,s_4=0\) on
\(s_1=0\). At least two coordinates then vanish
and the other two are opposite, giving only six
projective directions at infinity, not a curve or
surface component.

Every affine point of (4) lies over its exact
\(\lambda=s_2-A\), with finitely many splits of the
corresponding monic quartic. The generic degree-24
ordered split fibre is a single integral curve by
the \(S_4\) action on complete root orderings; no
other affine curve can lie over a fixed parameter.
At the distinct-root generic point the elementary
symmetric map is étale by Vandermonde, and the
three symmetric-coordinate equations are independent
linear constraints, so the curve has multiplicity one.
The projective complete-intersection degree is
therefore exactly \(3\cdot4=12\).
In particular no lower-degree component was discarded
to make an integer point exponent look stronger.

For clarity one can use just the
[uniform plane-curve theorem of Bombieri and Pila](https://people.maths.ox.ac.uk/pila/Ovals.pdf)
on this affine spatial curve. Choose a nonconstant
coordinate \(x\) and a bounded integer \(b\) so \(y+bz\)
is a primitive element over the coordinate field
in \(x\): among finitely many conjugate pairs of
coordinates each excludes at most one \(b\), and the
extension degree is bounded by 12. Also avoid the
bounded many directions for which the affine
projection's centre lies on the projective closure
at infinity. The projection is then basepoint-free
and generically one-to-one, hence its plane image
has the same degree 12 by hyperplane pullback.
Integer points land in a square of side \(O(M)\)
with only bounded fibre; the uniform corresponding
plane bound is \(O_\epsilon(M^{1/12+\epsilon})\).
Fixed affine scaling clears all root denominators.
This proves, over all \(n^4\) first genuine positive
quadruples, the exact-curvature collision bound
\[
 \#\{(E,F):t(E)=t(F),\ C_E=C_F\}
       \ll_{\epsilon,f} n^4 M^{1/12+\epsilon}.          \tag{5}
\]
Repeated roots cause no factor: the ordered closed
curve also contains those special fibres, with bounded
multiplicity, and the monodromy proof was at its
generic distinct part. The weaker pair-projection
degree-five bound is unnecessary.

## 4. Average independent primes: signed complete upper

Let \(\mathcal P_Q=\{p:Q\le p<2Q,\ p \text{ good}\}\)
in a polynomial height range \(Q\ge M^\eta\).
For every actual pair with a nonzero exact difference
\(C_E-C_F\), its numerator has polynomial height
and admits \(O_\eta(1)\) prime divisors in
\(\mathcal P_Q\); the fixed-denominator exclusions
and any root/derivative numerator bad primes are
similarly paid. Thus the average actual mod-\(p\)
curvature equality count is bounded by
\[
       M^{\epsilon}
           \left(n^4 M^{1/12}+\frac{T}{Q}\right).
                                                               \tag{6}
\]
Here primes do **not** have to divide \(t(E)\);
requiring that would remove the averaging leverage.
If actual fixed vertex weights are used, the same
argument gives the weighted form with the natural
cap on the exact collision part.

For each actual level \(t\) and prime \(p\), group the
actual live records by \(c=C_E\bmod p\) with their
separable real root signs from (2). The resulting
\(\ell^2\) norm squared is no larger than the positive
curvature collision mass on that \(t\).
Convolution by \(\chi_2(c-d)\) on \(\mathbb F_p\)
has norm \(\sqrt p\), by its quadratic Gaussian
Fourier coefficients. Thus the absolute off-diagonal
sum over actual old pairs at that level is bounded
by \(\sqrt p\) times its mod-\(p\) curvature collision
count. The rank-drop diagonal \(\Delta=0\bmod p\)
is also bounded by \(\sqrt p\) per pair under the
same normalization, so is covered by that same mass.
After averaging and summing over the actual exact levels,
\[
 \frac1{|\mathcal P_Q|}\sum_{p\in\mathcal P_Q}
 \left|\sum_t\,\sum_{E,F\in\mathcal R_t}
                \mathcal G_p(E,F;\lambda)\right|
   \ll_{\epsilon,f} M^\epsilon
          \left(n^4M^{1/12}\sqrt Q+\frac{T}{\sqrt Q}\right).
                                                               \tag{7}
\]
Here a fixed nonzero \(\lambda\) in each native Fourier test
may depend on the chosen prime (or the level, if one sums
levelwise absolute values); no arbitrary pair-dependent
phase decoration is silently inserted into the Paley norm.
Old excluded primes/pairs may be set to zero, with
their unnormalized raw count fraction from the original
averaging bound. At \(M\asymp n^2, Q\asymp n\), the first
term is \(M^\epsilon n^{14/3}\), and the second a
power saving on \(T\). For any fixed
\(n\ge M^{1/12+\sigma}\), one can instead take
\(Q=M^\eta\) with a sufficiently small positive
\(\eta\) to get a power gain when \(T\ge n^5\).

The original positive T8 measure carries actual discrete
root weights, not the complete seven-dimensional
tangent Gaussian \(\mathcal G_p\).
No positivity inequality comparing them was proved here:
arbitrary sparse residue lifts can weight that complete
Gaussian very non-uniformly. Thus (7) supplies an explicitly
bounded candidate signed receiver if a genuine complete
stationary transport is later established; it is not a
solution of the original scalar theorem.

[Exact rational regression](https://github.com/Su-long-ai/math/blob/304fc336e8fdd73bdf3e60ff993caf8cbd8b7c42/experiments/check_support_curvature_quartic_pencil.js):
25,080 exact pencil and deck-reflection coefficient
checks; all six leading infinity directions;
the actual nonpure same-carry pair at \(t=16080\)
has nonzero exact curvature difference and residues
56 and 40 at 67 and 73 respectively, illustrating that
the auxiliary prime need not divide the old carry.
The degree and signed bounds follow from the proof,
not these finite samples.
