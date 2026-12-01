# Fixed native prime lifting at arbitrary amplitude in the pure even chart

In the true pure mixed degree-nine even-\(t\) chart, for every
fixed regular \(p\gg M^{1/4}\), a prescribed actual square
residue of the three physical roots gives
\(O_\eta(M^\eta)\) actual mates on that chart.
This holds at polynomial chart height and **arbitrary**
\(v_p(\sigma)\), including chart-bad primes. In particular
summing the finitely many attached bad band primes now costs
\(O_\eta(M^\eta)\) per source triple and chart.
This is a fixed-prime assertion: it does not sum unrestricted
chart-good primes in the same-residue cross-profile sector.

Use the canonical notation
\[
 s=\sigma R(u),\quad z=\sigma[(u+l)R(u)+T(u)],\quad
 t^2=-\tfrac43\sigma^2 P(u),\qquad
 R=u^3-3ku-h,\quad T=au^2+bu-2ak,\quad P=V^2W .
\]
The actual \(s,z,t\) are units at a regular native prime.
Let \(r_{\mathrm{int}}=D u\in\mathbb Z\) be an integer
inverse-parameter coordinate as in the
[integral profiles](even-degree-nine-integral-parameter-square-contact.md).
Enlarge \(D\), if necessary, by the numerator of \(\sigma\).
Then \(\delta=v_p(D)\ge\max(0,\xi)\) for
\(\xi=v_p(\sigma)\); this is still a polynomial-height fixed
chart denominator. The standard integer profiles for the
degree-nine polynomial \(t^2\) have \(p\)-pitch
\[
                 p^{\delta+\lceil-2\xi/9\rceil}
\]
and relative real diameter \(O(M^{2/9})\).
Those for the degree-four polynomial \(z\) have \(p\)-pitch
\(p^{\delta+\lceil-\xi/4\rceil}\) and relative real diameter
\(O(M^{1/4})\).
At either degree, to count a fixed \(p\) it suffices to impose
one additional factor \(p\) relative to that profile pitch,
in a bounded menu of congruence classes. This gives \(O(1)\)
actual integer coordinates per profile because
\(p\gg M^{1/4}\), and the number of profiles is subpower.

We use the following elementary disk observation. For a
degree-\(d\) polynomial with leading coefficient of valuation
\(\lambda\), the condition \(v_p(F(x))\ge U\) puts \(x\)
inside one of \(d\) root disks of depth \((U-\lambda)/d\).
This is just factorization and comparison of the largest
root-distance valuation with their average. A disk meeting
\(\mathbb Q_p\) gives a single rational congruence class at the
ceiling of its depth. If instead the polynomial is integral
after dividing by a coefficient of minimum valuation \(\lambda_0\),
and the residue root at an actual integral \(x\) has
multiplicity at most \(m_0\), the local disk version yields
depth \((U-\lambda_0)/m_0\) about one of a bounded list.
Indeed formal Weierstrass preparation in that residue disk
gives a monic distinguished factor of that degree, times
a unit. These arguments are valid after extending the local
field, and the congruence condition is then only enforced on its
rational points.

## 1. Nonpositive amplitudes and the first positive depth

Suppose \(\xi=-s_0\le0,\ s_0\ge0\).
For prescribed physical \(s_*\bmod p^2\), the cubic
\(S(r_{\mathrm{int}}/D)-s_*\) puts the integer coordinate
in at most three \(p\)-adic disks of exponent
\(\delta+\lceil(s_0+2)/3\rceil\), by its leading term.
This adds a relative factor \(p\) to the \(t^2\) pitch
except at \(s_0=1\):
\[
 \lceil(s_0+2)/3\rceil-\lceil 2s_0/9\rceil\ge1
 \quad(s_0\ge0,\ s_0\ne1).
\]
For example on writing \(s_0=9b+j,\ 0\le j<9\), the
difference is \(b\) plus
\(1,0,1,1,1,1,1,1,2\), respectively.
The same cubic argument directly gives one relative factor \(p\)
when \(\xi=1\).

For \(\xi=-1\), a score-ramified prime is already paid by the
[all-scale ramified theorem](even-degree-nine-regular-native-ramified-all-scales.md).
We can otherwise assume \(v_p(L)=3e\) with integer \(e\ge0\).
When the unit cubeclass is nonsplit, its unramified cubic
extension has independent residue basis \(1,\rho,\rho^2\)
after dividing \(\rho=\sqrt[3]L\) by \(p^e\).
Writing the true root pair coefficients as
\(A_0\rho,B_0\rho^2\) and
\(\mu=\min(v_p(A_0\rho),v_p(B_0\rho^2))\), this yields
\[
                 v_p(R(u))=3\min(v_p(u),\mu).
\]
Indeed after the scale \(u=p^\mu x\) the conjugate roots
of \(R\) reduce outside the rational residue field.
Thus \(\xi=-1,\ v_p(R(u))=1\) is impossible in this case.

If the score is a local cube, choose \(\rho\in\mathbb Q_p\)
and use the same \(\mu\). The three roots of \(R\) are in
the unramified field obtained by adjoining \(\zeta_3\).
For \(v_p(u)<\mu\) one has \(v_p(R(u))=3v_p(u)\).
Thus \(v_p(R(u))=1\) implies \(v_p(u)\ge\mu\), and
\(\mu\le0\). On scaling \(u=p^\mu x\), write
\(R_0(x)=R(p^\mu x)/p^{3\mu}\).
Its reduction has no triple root: if both field coefficients
\(A_0\rho,B_0\rho^2\) attain \(\mu\) then \(k_0\) is a unit,
and if only one attains it then \(h_0\) is a unit.
The polynomial
\(R_0(x)-s_*/(\sigma p^{3\mu})\) has the same reduction,
as the subtracted term has valuation \(1-3\mu>0\).
Matching \(s\) imposes depth \(3-3\mu\) for this polynomial.
Residue multiplicity at most two gives raw \(u\)-exponent at
least
\[
             \mu+\lceil(3-3\mu)/2\rceil\ge2 .
\]
The \(t^2\) profile has exponent \(\delta+1\), so again
there is one additional factor \(p\).

## 2. Positive amplitude: no cancellation in the scaled norm

Now take \(\xi>0\), and, as above, restrict to the
score-unramified case. Write \(\mu\) for the minimum of the
two valuations of \(A_0\rho,B_0\rho^2\).
If the norm valuation is \(3r\) for
\(r=\min(v_p(u),\mu)\), then \(\xi=-3r\).
Thus \(r=-m<0\) is a fixed integer.
The possibilities are \(r<\mu,\ v_p(u)=r\), or
\(r=\mu,\ v_p(u)\ge\mu\) and \(R_r(x)=R(p^r x)/p^{3r}\)
is a unit at actual \(x=u/p^r\).
The nonsplit case always lies here, by its exact norm identity.
In the outside case \(r<\mu\), \(R_r\) reduces to \(x^3\)
and the actual \(x\) is a unit.

Use both prescribed \(s_*,z_*\) and set \(w_*=z_*/s_*\).
The unit physical \(s\) ensures \(z/s\equiv w_*\bmod p^2\).
With \(T_r(x)=T(p^r x)/p^{3r}\), the resulting polynomial
\[
             F(x)=(p^r x+l-w_*)R_r(x)+T_r(x)
\]
has valuation at least two at every actual parameter
and leading coefficient \(p^r\).
Let \(\lambda_0\le r\) be the least coefficient valuation.
If \(\lambda_0<r\), the reduction after division has
degree at most three. If \(\lambda_0=r\), coefficient
comparison shows that \((l-w_*)/p^r\) and
\(T(p^r x)/p^{4r}\) are all integral, since \(R_r\) is
integral and monic with zero quadratic coefficient.

In the latter case with \(r<\mu\), the reduced normalized
polynomial has a factor \(x\): \(R_r=x^3\) and the
constant term of the scaled \(T\) is zero since \(k_r=0\)
in the reduction. Thus its multiplicity at an actual unit
\(x\) is at most three.
If \(r=\mu\), the reduced normalized polynomial vanishes
at every root of \(R_r\). Indeed the \(T^3\) remainder after
this coordinate scaling is \(C/p^{12r}\), of valuation
\(v_p(L)-3r>0\). Hence \(\bar R_r\mid\bar T^3\).
There are at least two distinct roots of \(\bar R_r\),
by the same nontriple observation; the actual \(x\) is
outside those roots. Its multiplicity for the degree-four
polynomial is therefore at most two.

The local disk observation now imposes \(x\)-exponent
at least \(\lceil(m+2)/3\rceil\).
For \(m\ge2\),
\[
 \lceil(m+2)/3\rceil\ge \lceil m/4\rceil+1 ;
\]
for \(m\ge4\) this follows by subtraction before rounding,
and \(m=2,3\) are immediate.
So the raw \(u\)-exponent beats
\(\lceil-3m/4\rceil\), the \(z\)-profile exponent before
the common \(D\). When \(m=1\), we need exponent two in
\(x\). If \(\lambda_0<r\) this follows from
\(\lceil(2-\lambda_0)/3\rceil\ge2\);
if \(r=\mu\) it follows from the multiplicity-two bound;
and if \(r<\mu\) it follows by unit Hensel lifting of the
physical \(S(p^{-1}x)\) at its unit \(x\).

## 3. Positive amplitude: cancellation in the scaled norm

This is possible only for a locally cube score. One has
\(\mu=-m<0\), \(u=p^{-m}x\), and
\(c=3m-\xi>0\) with \(v_p(R_0(x))=c\), where \(R_0\)
is as above. Actual \(x\) lies in a root residue of \(\bar R_0\)
of multiplicity one or two. The \(z\)-profile reference for
absolute \(x\)-exponents is \(\lceil(m+c)/4\rceil\), because
\[
     m+\lceil-\xi/4\rceil=\lceil(m+c)/4\rceil.
\]
We show that actual mates split into a bounded number of
classes of exponent at least one larger than this reference.

Let \(\alpha_i\) be an exact root of \(R_0\) in the residue
under consideration, in the unramified splitting field.
Write \(Q_2(X)=R_0(X)/(X-\alpha_i)\) and
\(T_0(X)=T(p^{-m}X)/p^{-3m}\).
For a fixed root \(\alpha_i\), there is an exact cube root
\(\rho_i\) of \(L\) such that
\[
 \frac{z}{s}-\frac{\rho_i}{s}
   =p^{-m}x+l+\frac{T_0(x)-T_0(\alpha_i)}
                            {(x-\alpha_i)Q_2(x)}.
\]
This uses \(\sigma p^{-3m}T_0(\alpha_i)=\rho_i\).
The left has a prescribed value modulo \(p^2\), since
\(\rho_i\) is integral and \(s,z\) have the prescribed match.
If \(j_0=v_p(Q_2(x))\) is fixed on the selected disk,
multiplying by \(Q_2(x)\) gives a polynomial congruence of
depth \(j_0+2\), degree three and leading valuation \(-m\).
Consequently it gives a bounded menu of \(x\)-disks of
exponent
\[
                      \lceil(m+j_0+2)/3\rceil .       \tag{1}
\]

If the residue root is simple, \(j_0=0\) and matching \(s\)
gives \(x\)-exponent \(c+2\) by unit Hensel lifting of
\(R_0\). For a double residue root, let its two exact roots
be \(\alpha_1,\alpha_2\), with separation depth \(j>0\)
and third root separated by a unit. If their distances
from \(x\) are unequal, choose the nearer \(\alpha_i\).
Then \(j_0=j\), and \(c>2j\). Matching \(s\) within that
nearer-root disk gives \(x\)-exponent \(c+2-j\):
the divided difference of \(R_0\) has valuation precisely
\(j\), by Taylor about the nearer root.
If instead both distances are \(d<j\), then \(c=2d\)
and \(j_0=d\). At the scale
\(x=(\alpha_1+\alpha_2)/2+p^d y\) the normalized cubic
\(p^{-2d}R_0(x)\) reduces to a unit times \(y^2\)
with \(y\) a unit, so matching \(s\) gives at most two
classes of \(x\)-exponent \(d+2=c+2-j_0\).
The center belongs to \(\mathbb Q_p\) since the other,
simple residue root does. These three cases therefore all
give the maximum of \(c+2-j_0\) and (1). This exceeds
\(\lceil(m+c)/4\rceil\): if the first does not already do so,
then \(m>3c+4-4j_0\), and
\[
 (m+j_0+2)/3-(m+c)/4
                      =(m+4j_0+8-3c)/12>1.
\]
Intersecting the two bounded menus preserves their bounded
size and takes the greater exponent.

The remaining double case has both distances exactly \(j\),
so \(c=2j\).
If \(m\le j\), matching \(s\) gives \(x\)-exponent at
least \(j+1\) by the simple double-disk bound, hence raw
\(u\)-exponent at least one, sufficient since \(\xi>0\).
If \(m>j\), we show **\(u+l\) is integral** throughout
this actual disk. Write \(T_0(X)=A X^2+B X+\mathrm{constant}\).
Its exact values at the three \(R_0\)-roots are
\(\rho_i/(\sigma p^{-3m})\), whose pair differences all
have valuation \(e+c\).
The two divided slopes, one from \(\alpha_1,\alpha_2\)
and one from \(\alpha_1\) and the third root, have valuations
\(e+c-j\) and \(e+c\) respectively.
Their difference is \(A\) times a unit difference of roots,
so \(v_p(A)=e+c-j\) as well. On the equal-distance disk
\[
 A(x+\alpha_1)+B
    = A(x-\alpha_2)+\bigl(A(\alpha_1+\alpha_2)+B\bigr)
\]
has valuation at least \(e+j\), since \(c=2j\).
The denominator \(Q_2(x)\) has valuation \(j\).
The displayed ratio identity thus shows \(u+l\) is
integral, because also \(\rho_1/s\) and \(z/s\) are.
Here \(\xi=3m-2j\ge j+3\ge4\), so raw exponent zero
for \(u\) in the one shifted class already exceeds the
\(z\)-profile local exponent \(\lceil-\xi/4\rceil\).

This pays every positive amplitude case. The root disks
and congruence menus are bounded in absolute number, and
converting raw \(u\)-exponents to \(r_{\mathrm{int}}=Du\)
adds \(\delta\) throughout. The usual bounded list of
singular inverse plane points and sign choices is treated
separately. Finally the
[chart-good residue and attachment argument](even-degree-nine-chart-good-residue-cut.md)
already confines its omitted bad primes to a fixed
polynomial-height integer; only boundedly many such primes
belong to the native band. The present theorem bounds the
mates at each of them without requiring a chart-good derivative.

The polynomial division and rounding steps are reproduced by the
[exact arithmetic check](../experiments/even_degree_nine_fixed_prime_amplitude_arithmetic.py).
