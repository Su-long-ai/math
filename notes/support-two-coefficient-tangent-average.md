# A two-coefficient native tangent average on genuine exact cubic pairs

**Uniform signed auxiliary bound for both pure and nonpure cubics.**
Averaging the complete normalized global quadratic tangent over two
auxiliary native coefficients gives a pointwise power gain on
each good actual original eight-root pair, except the exact
three-moment diagonal and finitely many bad primes per pair.
At the critical \(M\asymp n^2\) scale the total bound is
\(M^\epsilon(n^4\sqrt Q+T_8/\sqrt Q)\) for auxiliary
\(p\asymp Q\). Tiny original coefficient twists of denominator \(p^5\)
can use these coefficient parameters while preserving the phase
coherence of the actual exact cubic collisions. This does
**not** transfer the actual sparse lift to the complete Gaussian
and does not prove the main eighth moment.

## 1. Actual pair and auxiliary coefficients

Fix an original exact collision of two signed quartets for
\(f_0(X)=X^3+\kappa_0 X\), with global signs \(\epsilon_i\)
(four positive, four negative). Write actual integer or
fixed-denominator differences
\[
        h_j=\sum_i \epsilon_i x_i^j,\qquad
                       h_3=-\kappa_0 h_1 .
\]
After clearing fixed coefficients work at good primes \(p>8\)
where distinct actual raw roots and distinct original \(f_0\)-scores
in this pair remain distinct. For positive support, any finite
exceptional physical equal-score roots of the fixed cubic
have been omitted, or supplied collisions are treated separately.
Every actual pair excludes \(O(1)\) such primes in any
fixed polynomial-height dyad by nonzero rational differences.

Allow \(s,\kappa\) to vary independently over \(\mathbb F_p\)
and consider the actual native auxiliary polynomial
\[
       f_{s,\kappa}(X)=X^3+3sX^2+(\kappa+3s^2)X .
\]
The shifted roots \(x_i+s\) are the depressed coordinates.
Omit the at most eight \(s\)'s where some shifted root
is zero. With
\[
                         R(s)=\sum_i\frac{\epsilon_i}{x_i+s},
\]
the quadratic form in the global tangent
is diagonal before imposing its linear condition:
\(D_{\rm glob}=\operatorname{diag}(3\epsilon_i(x_i+s))\)
and \(L_{\rm glob}\) has coefficients
\(\epsilon_i(3(x_i+s)^2+\kappa)\).
The exact identity from the
[global curvature calculation](https://github.com/Su-long-ai/math/blob/c951cc190d3fe7ad70d4df722a151029e78aaa98/notes/support-nonpure-curvature-quartic-paley.md)
gives
\[
 \begin{split}
 C_s(\kappa)=
 L_{\rm glob}^t D_{\rm glob}^{-1}L_{\rm glob}
   &=\frac{R(s)}3\kappa^2+2h_1\kappa\\
   &\quad+9s h_2+(9s^2-3\kappa_0)h_1.                 \tag{1}
 \end{split}
\]
Indeed \(\sum\epsilon_i f_{s,\kappa}(x_i)
 =3s h_2+(\kappa+3s^2-\kappa_0)h_1\);
use three times that value, minus \(\kappa h_1\),
plus the reciprocal term \(\kappa^2 R(s)/3\).
No individual auxiliary cubic equality of the two
quartets was presumed: the actual equality is for \(f_0\).

For generic good rows the tangent has rank 7 except when
\(C_s(\kappa)=0\), in which case the radical is one
dimensional. At rank 7 its normalized Gaussian
\(\mathcal G_{p,s,\kappa}\) at a fixed nonzero additive
coefficient \(\lambda\) is a fixed unit times
\(\chi_2(\prod_i(x_i+s))\chi_2(C_s(\kappa))\).
At rank 6 its modulus is at most \(\sqrt p\).
If the linear functional itself vanishes on a fully
repeated diagonal, the full nondegenerate eight-dimensional
quadratic completion has the same upper \(\sqrt p\)
under normalization \(p^{-7/2}\).

## 2. True discriminant argument, pointwise before summing

Take actual pairs for which \(h_1,h_2\) are not both zero
modulo this good prime. Then the signed multiplicities do
not all cancel. The rational \(R(s)\) has a simple pole
at each actually noncancelled distinct raw value, with
nonzero signed residue \(<p\) in absolute value.
There are at least three such poles: one pole cannot have
total signed weight zero; two would require equal original
\(f_0\)-scores by the original exact collision and two
opposite equal weights, which is excluded at this
good prime. Thus \(R\) is genuinely nonconstant and
nonzero with at least three simple poles.

The discriminant of the \(\kappa\)-quadratic (1) is
\[
     4h_1^2-\frac43 R(s)
                  [9s h_2+(9s^2-3\kappa_0)h_1].
\]
If \(h_1\ne0\), its bracket has degree at most two
and cannot cancel three distinct simple poles, so the
discriminant is not identically zero as a rational function.
If \(h_1=0\) but \(h_2\ne0\), it is a nonzero multiple of
\(sR(s)\), also not identically zero. Thus there are only
\(O(1)\) exceptional \(s\)'s, uniformly in the actual roots.
For each other \(s\), the complete quadratic character sum
in \(\kappa\) is \(O(1)\) (the corresponding linear case
also has this bound). Rank-drop rows occur at at most two
values of \(\kappa\) per such \(s\), costing
\(O(p^{-1/2})\) after normalization and averaging.
Exceptional \(s\)'s cost the same even if every \(\kappa\)
there drops rank. The root-product sign is independent
of \(\kappa\). Consequently, **for this fixed old
physical pair**,
\[
 \left|\mathbb E_{s,\kappa}\mathcal G_{p,s,\kappa}\right|
       \ll p^{-1/2},\qquad
 \mathbb E_{s,\kappa}|\mathcal G_{p,s,\kappa}|
       \le 1+O(p^{-1/2}).
\]
The fixed rank-7 unit is independent of \(s,\kappa\);
put the explicitly omitted \(s\) tests to zero.
These are full averages before taking the old pair sum,
not signed lower bounds for a selected parameter.

## 3. Exact simultaneous moments: an elementary bound

The ordinary exact diagonal \(h_1=h_2=0\) also has \(h_3=0\)
on the original pure or nonpure \(f_0\) collision.
It costs \(M^\epsilon n^4\), with a short direct proof.
Fix the four positive roots and center both ordered
quadruples at a quarter of their same exact ordinary sum.
The two centered monic quartics share all their nonconstant
coefficients by Newton:
\(F(X)=X^4+A X^2-B X+C\) and \(F(X)+\lambda\).
If \(B\ne0\), two distinct partner centered roots \(y,z\)
obey
\[
                  (y+z)(y^2+z^2+A)=B .
\]
After clearing the fixed denominator in the centered roots,
the actual sum is a nonzero divisor of a fixed integer of
polynomial height. Its value then fixes \(y^2+z^2\) and
the pair up to order. One root fixes \(\lambda\) and then
all remaining roots up to ordering. An all-repeated partner
is already uniquely centered. So there are \(M^\epsilon\)
partners per base. If \(B=0\), the base quartic is even;
its four centered roots come in opposite pairs. There are
\(O(n^3)\) such ordered base quadruples (their original
pair sums agree), and one actual partner root determines
its variable constant, giving \(O(n)\) partners.
Thus this exact diagonal has the asserted fourth-scale bound.

For a non-diagonal pair, primes where \(h_1,h_2\)
both vanish modulo \(p\) are \(O(1)\) in a polynomial
prime dyad by their nonzero exact pair of integers.
Combined with the pointwise result of §2 and the uniform
\(\sqrt p\) bound, this proves, for old static pair
weights \(0\le a_{E,F}\le1\) and total \(T_a\),
\[
 \frac1{|\mathcal P_Q|}\sum_{p\asymp Q}
 \left|\sum_{t(E)=t(F)} a_{E,F}
         \mathbb E_{s,\kappa}\mathcal G_{p,s,\kappa}(E,F)\right|
 \ll M^\epsilon\left(\sqrt Q\,n^4+\frac{T_a}{\sqrt Q}\right).
\]
Unlike a fixed-coefficient Paley convolution argument, this
allows arbitrary fixed original pair masks: the cancellation
in §2 occurs **within each original pair**. Weights chosen
adaptively to each auxiliary coefficient are not permitted.

## 4. Tiny actual coefficients and the remaining gap

At original cubic test frequency \(a/p^5\), with \(a\) a
unit modulo \(p\), add true coefficients \(b/p^5\) on \(x^2\)
and \(c/p^5\) on \(x\), \(0\le b,c<p\).
The native parameters \(s,\kappa\) in §1 are then
a bijective reparametrization of \(b,c\) modulo \(p\)
for the fixed \(a\bmod p\). On each **original exact
\(f_0\)** collision the extra actual phase is
\(e((b h_2+c h_1)/p^5)\), differing from 1 by
\(O(M^2/p^4)\).
For \(p\) a sufficiently large multiple of \(\sqrt M\)
this error is small; for \(p\ge M^{1/2+\eta}\) it is
power-small. It can also be inserted into the signed
upper: at good pairs use the bound on
\(\mathbb E|\mathcal G|\) from §2, incurring
\(O(M^2/p^4)T_a\), while the exceptional rank-drop
budget is unchanged.

This observation keeps the actual original exact phase
under tiny coefficient variation; it does **not**
replace its actual sparse profile with the complete
tangent. In particular constant- or few-lift
residue rows may be adversarially non-uniform on the
native tangent. Also the frequency average over units
alone introduces Ramanujan subtraction from lower
digits; the zero-leading-digit contribution is not
covered just by (1). The proof does not claim a
scalar lower enters this Gaussian receiver.

[Exact two-coefficient regression](https://github.com/Su-long-ai/math/blob/6c6a3d70bd3bf9d21d1133318e0039d4a03c4e22/experiments/check_support_two_coefficient_tangent_average.js):
8,633 pure \(p=97\) and 3,953 nonpure \(p=67\)
direct Hessian comparisons on actual same-carry
integer pairs, distinct native root and score
dictionaries, plus verified discriminant and
rank-drop counts. The old eight roots are not
replaceable by the completed tangent test.
The original scalar eighth remains OPEN.


## 5. Robustness under affine carries and bounded-complexity dual modes

The same pointwise signed upper survives an affine first tangent carry
\(L_{\rm glob}^t v=c\), with a dual linear twist \(P^t v\). Precisely,
for a chosen degree bound \(d\) allow \(c\) and the eight components of
\(P\) to be rational functions of \(\kappa\) of degree at most \(d\).
They can depend arbitrarily on the fixed original pair and on \(s\).
The coefficient \(\lambda\ne0\) of the quadratic is independent of
\(\kappa\) (but may depend on the pair and \(s\)). Omit places where
any coefficient is undefined. At a regular point put \(D=D_{\rm glob}\),
\(L=L_{\rm glob}\), \(\Delta=L^tD^{-1}L\). The stationary point on the
affine hyperplane, for \(\Delta\ne0\), is
\[
   v_*=-\frac{D^{-1}P}{2\lambda}
        +D^{-1}L\frac{L^tD^{-1}P+2\lambda c}{2\lambda\Delta}.
\]
It has \(L^tv_*=c\), and \(2\lambda Dv_*+P\) is proportional to \(L\).
Hence for \(L^tu=0\) the phase at \(v_*+u\) is
\[
  \lambda u^tDu+\Theta,\qquad
  \Theta=-\frac{P^tD^{-1}P}{4\lambda}
       +\frac{(L^tD^{-1}P+2\lambda c)^2}{4\lambda\Delta}.
\]
The old normalized rank-7 sign therefore gains the factor
\(e_p(\Theta)\). At rank drop, cancellation on the radical may give zero;
the absolute bound \(\sqrt p\) still holds by the elementary rank-6
quadratic sum, including empty affine rows. If \(L=0\), the earlier
eight-variable bound still applies when the row is not empty.

Outside \(O(1)\) values of \(s\) the nonzero \(\Delta(\kappa)\) is linear
or has simple roots and degree two (omit also the bounded zero set of
\(R(s)\) if convenient). The mixed sum in \(\kappa\) of
\(\chi_2(\Delta)e_p(\Theta)\) is \(O_d(\sqrt p)\), by the one-variable
mixed Weil bound (Kummer and Artin–Schreier sheaves, e.g.
[Katz, Estimates for Mixed Character Sums, intrinsic sheaf construction and references](https://web.math.princeton.edu/~nmk/charsum15.pdf)).
The needed nontriviality is unconditional here: at a simple geometric
root of \(\Delta\), the Kummer factor has nontrivial tame inertia of
order two; the Artin–Schreier rank-one factor has monodromy of
\(p\)-power order and cannot cancel it. Total conductor is \(O_d(1)\)
since the crude degree of \(\Theta\) is bounded in \(d\), even if some
poles coincide. The exceptional \(s\) and rank-drop terms cost as in
§2. Thus the pointwise \(O_d(p^{-1/2})\) average, the absolute average
\(1+O(p^{-1/2})\) on good pairs, and the total old-pair estimate in §3
all survive these dual modes. If \(\lambda\) were allowed to depend
arbitrarily on \(\kappa\), its rank-7 determinant factor could cancel
the quadratic sign; that case is not claimed.

This is a complete tangent statement, not a sparse-to-complete theorem.
In any expansion of an old sparse weight into such dual modes the
normalization and Fourier coefficient mass still have to be paid.
For example a single allowed tangent atom has average contribution
\(p^{-7/2}\) before any conversion to its original weight, so a bounded
Fourier coefficient mass for its raw indicator cannot justify that
conversion on the original normalization.
