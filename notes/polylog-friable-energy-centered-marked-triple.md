# An asymmetric centered receiver with three true marked gaps

18 December 2026 UTC. **An exact positive receiver and some paid
true sectors, not the S01 estimate.** This continues the
[two-role covariance](polylog-friable-energy-positive-covariance.md).
The unknown quantity is a joint count of three nonzero true
cofactor gaps, with the actual independent mark choices kept.

## 1. One product polynomial with both genuine decompositions

At the fixed-cutoff extremal height write \(E=E^+(\mathcal S(T;y))\),
\(E\ge T^\beta\), and use \(E^+(\mathcal S(H;y))\le E(H/T)^\beta\)
for \(H\le T\), with \(\beta<3/4\) sufficiently close. Fix
\(Q_i=T^{a_i}\). Randomly color actual allowed primes into two
palettes and let \(\mathcal Q_i\) contain the actual supported
smooth marks in \([Q_i,yQ_i]\); write \(B_i=|\mathcal Q_i|\).
Let \(B=\mathcal S(T/(Q_1Q_2);y)\) be the real residual stock.
The same complete product polynomial is
\[
 G(\theta)=\sum_{q_1,q_2,b} e(q_1q_2b\theta)
          =\sum_{q\in\mathcal Q_i}F_i(q\theta)\quad(i=1,2),
\]
where \(F_i\) is the true complementary multiset
\(\mathcal Q_{3-i}B\). The identities include the same literal
multiplicities. Replacing the two sides by merely overlapping
covers does not give these identities.

Choose \(a_1,a_2<1/2\) with fixed margin. Discard roots below
\(T^{1-\epsilon}\) or with an actual prime power above
\(T^\epsilon\) using the earlier fixed-height envelope. For
the latter, the sum of the \(L^4\) norms for the divisibility
slices is at most \(E^{1/4}T^{-\epsilon\beta/4+o(1)}\).
Each remaining root gives its logarithmic factor mass to
each color with mean at least \((1-\epsilon)\log T/2\) and
variance \(O(\epsilon(\log T)^2)\). Choose \(\epsilon\) small
enough relative to the two mark exponents. The failure
probability for any of the four roots of an actual equality
is then uniformly small. Greedy divisor prefixes within
each color supply the two coprime marks and a genuine
cofactor in \(B\). There is thus one coloring with
\(\int|G|^4\gg E\) by positive coefficient comparison on
the **whole circle**, not on any individual arc.

That coloring can also have a positive fraction of the
actual primes in \((y/2,y]\) in each palette: the two
probability requirements have simultaneous positive
probability. For each \(i\), choose
\(\lfloor\log Q_i/\log y\rfloor\) distinct such primes
in its palette, excluding one designated prime. Multiply
each product by powers of that designated prime up to
its first crossing of \(Q_i\). This injects the binomial
stock into \(\mathcal Q_i\). Together with the Rankin upper
bound it gives \(B_i=T^{a_i/3+o(1)}\).
The product coefficients are \(T^{o(1)}\) by the true
integer divisor bound; the physical upper height
\(y^2T\) is harmless for \(\int|G|^2\le T^{1/3+o(1)}\).
The two individual cofactor stocks have heights
\(H_i=T^{1-a_i+o(1)}\le T\).

## 2. Center one side twice, the other side once

Let \(D_i(h)\) be the actual weighted integer gap coefficients
of \(|F_i|^2\), and put
\[
 U_i=B_i^{-1}\sum_{q\in\mathcal Q_i}|F_i(q\theta)|^2,
 \qquad C_i=U_i-D_i(0),\quad A_i=\int C_i^2,\quad
 J_3=\int C_1^2 C_2 .
\]
The exact Cauchy inequality is \(|G|^2\le B_i^2U_i\).
Set \(\Lambda=E T^{-1/3-\delta}\) for a small fixed
\(\delta>0\). The part \(|G|^2<\Lambda\) costs
\(ET^{-\delta+o(1)}\) by the true second moment. On the other
part, \(B_1^2D_1(0)\le T^{1/3+a_1/3+o(1)}\ll\Lambda\)
provided \(a_1<3\beta-2-3\delta\). Thus
\(C_1\ge U_1/2\) there and
\[
  \int_{|G|^2\ge\Lambda}|G|^4
     \le \frac{4B_1^4B_2^2}{\Lambda}
                \int C_1^2U_2
     = \frac{4B_1^4B_2^2}{\Lambda}
                (J_3+D_2(0)A_1).                         \tag{1}
\]
The enlargement to the full circle precedes expanding
\(U_2\) and uses \(C_1^2U_2\ge0\). Equivalently the negative
part of \(C_1^2 C_2\) is at most \(D_2(0)C_1^2\).
No positive sign is assumed for \(C_2\) on the complement,
and no central lower bound is subtracted from a whole-circle
upper bound.

Let \(E_i=\int|F_i|^4\le E T^{-\beta a_i+o(1)}\) by the
true height and coefficient envelope. On the exact positive
nonzero-gap expansion of \(A_i\), a fixed actual \(q,h\)
has at most \(T^{o(1)}\) labels \(q'\) with \(q'\mid qh\);
the opposite gap is then determined. Symmetric Cauchy and
this divisor charging give \(A_i\le T^{o(1)}E_i/B_i\).
Using \(D_i(0)\le T^{(1-a_i)/3+o(1)}\), the second term
in (1) is at most
\[
          T^{\,2/3+(1-\beta)a_1+a_2/3+\delta+o(1)}.        \tag{2}
\]
At the endpoint \(\beta=3/4\) the constraints
\(a_1<1/4,\ a_1/4+a_2/3<1/12\) permit the sum \(a_1+a_2\)
to approach \(5/16\) from below. This genuinely extends
the \(1/4\) total mark-scale threshold in the uncentered
two-role receiver. For instance \(a_1=.23,a_2=.06\)
gives exponent \(0.744166\ldots\) in (2) before slack.

The remaining sufficient estimate, with strict power slack, is
\[
       J_3\ll T^{\,2\beta-1/3-(4a_1+2a_2)/3-\eta}
                                                        \tag{3}
\]
for some \(\eta>0\) and \(\delta\) small compared with it.
At the stated mark exponents the limiting target in (3)
is \(0.82\).

## 3. What the cubic really counts; exact comparison with current bounds

All nonzero Fourier coefficients of \(C_i\) are nonnegative,
and its zero coefficient is exactly zero. Hence
\[
 J_3=\frac1{B_1^2B_2}
   \sum_{\substack{q,q'\in\mathcal Q_1,\ r\in\mathcal Q_2\\
                   h,h',t\ne0,\ qh+q'h'+rt=0}}
             D_1(h)D_1(h')D_2(t).                        \tag{4}
\]
In particular it is nonnegative despite the sign change of
its integrand on parts of the circle. A proper zero subsum
would have to cancel two terms, forcing the third term zero.
There is no such disconnected contribution, even when
\(q=q'\) or the first-bank labels overlap. The genuine
divisibility gates are \((q,q')\mid t\) and
\(r\mid h\Longleftrightarrow r\mid h'\). They do not imply the
latter divisibility on a generic word.

On an actual central interval \(|\theta|\le T^{-1+o(1)}\)
of width at most \(T^{-1+\epsilon'}\), the crude absolute
contribution to (4)'s integral is at most
\(T^{1-(4a_1+2a_2)/3+\epsilon'+o(1)}\). This is below (3)
when \(\beta\) is near \(3/4\): it removes the earlier
obstruction of the symmetric *four*-gap centered integral,
not the need to estimate the rest of this cubic.

To calibrate the present bounds let
\(P_i(n)=B_i^{-1}\sum_{q\mid n,\ q\in\mathcal Q_i}D_i(n/q)\)
for \(n\ne0\), and \(P_i(0)=0\). These are exact coefficients
of \(C_i\), not unrelated modular residues. They obey
\(\|P_i\|_1\le T^{2(1-a_i)/3+o(1)}\) and
\(\|P_i\|_2^2\le T^{o(1)}E_i/B_i\). Young gives
\[
 J_3\le \|P_1\|_1\|P_1\|_2\|P_2\|_2
   \le E T^{\,2(1-a_1)/3-(\beta+1/3)(a_1+a_2)/2+o(1)} .
\]
For \(E\) near \(T^{3/4}\), the example gives \(1.10625\),
well above \(0.82\). Alternatively the true nonzero gap
row cap and \(q\mid n\) yield
\(\|P_i\|_\infty\le T^{(1-2a_i)/3-\epsilon_i+o(1)}\)
for a small fixed \(\epsilon_i>0\).
Fixing two actual terms of (4) determines the third
physical term, so this gives the baseline
\(T^{5/3-(4a_1+2a_2)/3-\epsilon_*+o(1)}\)
(\(1.32-\epsilon_*\) in the example) for some fixed small
\(\epsilon_*>0\). This does not create two independent
progression savings.

There are unconditional short sectors on the very same
three-gap count. For a true window \(|h|\le T^\kappa\)
the appropriate \(P_i\) first-mass upper is
\(T^{(1-a_i+\kappa)/3+o(1)}\) by fixing one actual root
and applying the progression cap to its mate. Even when
the restriction is on specific label/gap witnesses this
selects a subweight of \(P_i\), not a different count.
For the example:
* when **both first-bank gaps** have window exponents
  \(\kappa_1,\kappa_2\), their two first masses and
  the remaining divisor/sup bound give exponent
  \(0.806666\ldots+(\kappa_1+\kappa_2)/3\), paid for
  \(\kappa_1+\kappa_2<0.04\) with fixed margin;
* for **one first-bank gap and the second-bank gap**,
  the corresponding exponent is
  \(0.75+(\kappa_1+\kappa_3)/3\), paid for
  \(\kappa_1+\kappa_3<0.21\) with fixed margin;
* if \(q=q'\) then \(q\mid t\). The convolution
  \(D_1*D_1\le E_1\) pointwise, and the actual nonzero
  \(t\) has only divisor-many labels \(q\). Summing
  \(|t|\le T^\kappa\) gives
  \(J_{3,=}\le T^{o(1)}E_1B_1^{-2}T^{(1-a_2+\kappa)/3}\);
  in the example this is paid for \(\kappa<0.2475\)
  at the limiting exponent. This comparison uses
  \(E\ge T^\beta\) in (1), not an upper \(E\le T^\beta\).

The general long, unit, independently marked count (4) still
needs a new arithmetic upper. The centered receiver itself
does not prove S01.
