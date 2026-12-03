# Support — any one actual affine projection of a closing chord

On the true live off-axis coherent relative \(H,W\) carrier at the
large inert native prime, one can use a **fixed slope** \(\lambda\)
and an arbitrary dynamic small menu for the observed closure
\[
                           y-\lambda x=\mu
\]
on one actual oriented closing chord. Its positive weighted mass
is at the same scale as the earlier
[one-root](support-native-relative-one-root-menu-and-private-fans.md)
and [one-gap](support-native-relative-one-gap-menu-and-gap-private-fans.md)
menus. No fixed score, prescribed absolute \(H\), special additional
prime class, or genuine rank-three tag is inserted. In particular
\(\lambda=-1\) is the actual midpoint menu.
The slope may be specified as a function of the fixed actual source
\(q\), or from a separately priced prescribed list. If it is selected
using the unfixed source or the other target, the coefficient-surface
proof below cannot be used for free.

Continue the same true cubic, old exact-carry source, weights and
injectivity assumptions as in the cited notes. The cases \(\lambda=0\),
\(\lambda=1\) are exactly the root and gap results. The analogous
vertical line holds by fixing a root. The ratio-one affine chart
is already paid by the constant matrix plane. In the following
work on a live nonaffine target graph \(B=M_D(A)\), with
\(\lambda\in\mathbb F_p\setminus\{0,1\}\) and fixed observed
\(\mu\) on the closing (unknown) record.

## 1. Actual long branches

On a fixed-offset target chart, use \(y=\lambda x+\mu\) and the true
relations
\[
 f(x)+f(w)=f(y)+f(z),\qquad A=3(x^2+w^2),\quad
 B=3(y^2+z^2)=M_D(A).
\]
Potential-constant components at a live point are dealt with
geometrically by the original fixed-potential relative 84 theorem.
On any component with \(A\) nonconstant choose a pole of \(A\).
The opposite potential \(B\) is bounded. Then \(x,y,z\) all
have poles (otherwise \(w\) would stay finite by the cubic
relation), and \(z=\rho y+O(x^{-1})\) with \(\rho^2=-1\).
The ratio \(w/x\) has finite limit \(\eta\) with
\[
                              \eta^3=(1-\rho)\lambda^3-1.
 \tag{1}
\]
In the branch \(\eta\ne0\) the cubic relation gives
\(w=\eta x+\omega+O(x^{-1})\), where
\(\omega=\mu(1-\rho)\lambda^2/\eta^2\).
In particular the two target gaps and midpoints have
leading form \(a_i x+b_i,\ c_i x+d_i\), where
\[
\begin{split}
 (a_1,b_1,c_1,d_1)&=(1-\lambda,-\mu,(1+\lambda)/2,\mu/2),\\
 (a_2,b_2,c_2,d_2)&=(\rho\lambda-\eta,\rho\mu-\omega,
                        (\rho\lambda+\eta)/2,(\rho\mu+\omega)/2).
\end{split}
\]
Here \(a_1a_2\ne0\): vanishing of \(a_2\) in (1) would give
\(\lambda^3=1\), forbidden for a slope different from
\(1\) at an inert prime. The actual active score
\(f(x)-f(y)\) has a cubic pole, since \(1-\lambda^3\ne0\).

## 2. The first two true bracket coefficients

Write \((m,j),(n,s)\) for the actual two source midpoint/gap
pairs, and use primed letters at \(q_0\). For a source define
\[
 P_1=m-d_1-\frac{c_1}{a_1}(j-b_1),\qquad
 P_2=n-d_2-\frac{c_2}{a_2}(s-b_2).
\]
The first two source-dependent coefficients of the bracket
of port \(i\) are \(P_i/a_i\) and
\(P_i(j_i-b_i)/a_i^2\) in \(x^{-1},x^{-2}\),
respectively. This is obtained directly from the actual
\((u-m_i)/(j_i-r)\) by expanding the linear denominator;
the \(O(x^{-1})\) target-only corrections cancel on source
subtraction. Since individual brackets are bounded, the
source score-difference term cannot affect the relative
voltage's positive orders two and one.

If the relative voltage has no pole at this place, the
primed source satisfies both
\[
 \frac{P'_1}{a_1}-\frac{P'_2}{a_2}=K,\qquad
 \frac{P'_1(j'-b_1)}{a_1^2}
       -\frac{P'_2(s'-b_2)}{a_2^2}=L,                    \tag{2}
\]
where \(K,L\) are the corresponding values at the fixed
actual \(q\). All coefficients depend only on \(q\), the
anchored \(\lambda\), the actual closing \(\mu\), and the
bounded choices of \(\rho,\eta,\omega\). They do not depend
on the unknown source or on the reference target.

These necessary conditions cut the genuinely native source
threefold down to a bounded-degree curve, apart from a
never-live repeated-root alternative. To prove this put
\(Z=P'_1,\ \alpha=a_1/a_2\). The first equation determines
\(P'_2\) from \(Z\). If \(Z=0\), the native source equation
is a polynomial in \(j'\) for each specified \(s'\), with
nonzero cubic leading coefficient
\[
             3(c_1/a_1)^2+1/4
             =(\lambda^2+\lambda+1)/(1-\lambda)^2 .
\]
This is nonzero at an inert prime, so the source locus is
at most one-dimensional. For \(Z\ne0\) the second equation
determines
\[
 j'=b_1+\alpha(s'-b_2)+\frac{a_1^2}{Z}
                     \big[L-K(s'-b_2)/a_2\big].
\]
Use the true source relation
\(j'[3(m')^2+\kappa+(j')^2/4]
=s'[3(n')^2+\kappa+(s')^2/4]\).
If the last numerator is not identically zero, at generic
\(s'\) the left side has a pole at \(Z=0\) from its
nonzero \(j'^3\) coefficient computed above, whereas the
right remains finite. Hence substitution gives a nonzero
rational equation in \(Z,s'\). If that numerator vanishes
identically, \(K=L=0\); now \(j'=\alpha s'+\beta\),
\(\beta=b_1-\alpha b_2\), and the true equation has
\(Z^2\) coefficient \(3(j'-s'/\alpha^2)\). It is nonzero
unless \(\alpha^3=1,\ \beta=0\).

The latter compatibility forces \(a_2=a_1\zeta,\ \zeta^3=1\).
Substitute in (1), using \(\lambda\ne0,1\), to get
\[
             1+\lambda\zeta+\rho\zeta^2(1-\lambda)=0 .
\]
Its unique solution is \(\lambda=-\rho\zeta\).
Since \(\lambda^3=\rho\) is in the native field and the prime
is inert, \(\zeta=1\), \(\alpha=1\).
Then \(c_1=c_2\), \(j'=s'\), and (2) gives
\(m'-n'\) constant. Nonzero difference and the native
equation \((m')^2=(n')^2\) give a proper curve. Zero difference
would make the two forward chords of \(q_0\) identical,
which repeats physical roots inside the record and is not live.
This proves the asserted dimension bound in every case.
All degrees are absolute, including projection to the genuine
ordered \(q_0\) potentials.

## 3. The potentially fractional \(\eta=0\) branch

Here \(w=o(x)\) and \(A=3x^2+o(x^2)\). Thus
\(B=B_0+O(x^{-2})\) for a fixed \(B_0\), and
\(z=\rho(\lambda x+\mu)+O(x^{-1})\) has true integer leading
and constant orders. If \(\mu\ne0\), the true cubic
equation for \(w\) has leading order \(x^2\), with coefficient
\(3\mu/\lambda\ne0\). If \(\mu=0\), its right side has at most
order \(x\), and either has a nonzero \(x\)-coefficient or is
\(O(x^{-1})\). This follows using \(B=B_0+O(x^{-2})\) in the
quadratic expansion of \(z\), with no constant term for
\(\mu=0\). Thus either \(w\) is bounded, or it has genuine
growth \(w\sim w_* x^\delta\) with \(\delta=2/3\) or \(1/3\).

If bounded, \(\mu=0\) and the limit \(\omega\) of \(w\) is
one of the at most three roots of \(f(\omega)=0\).
The previous integer leading and constant orders again give
the first two relative bracket coefficients, with
\(a_2=\rho\lambda,\ b_2=-\omega,\ c_2=\rho\lambda/2,\
d_2=\omega/2\). Possible \(o(1)\) corrections to \(w\)
affect only \(o(x^{-2})\) in the *difference* of the two source
brackets. The entire source-curve argument therefore applies
without allowing the coefficient menu to depend on \(M_D\).

If \(w\) grows fractionally, write \(\Delta z_i,\Delta w_i\)
for the differences of the two actual second source roots.
The second-port source-bracket difference is exactly
\[
       \frac{\Delta w_i z-\Delta z_i w+\text{source constant}}
            {(s-z+w)(s'-z+w)} .
\]
Its first genuine \(w\)-dependent terms have coefficients
\(2\Delta w_i-\Delta z_i\) at \(w/z^2\) and
\(3\Delta w_i-2\Delta z_i\) at \(w^2/z^3\).
If the first is nonzero it has fractional order after
multiplying by the common cubic active factor, which cannot
cancel with the first bracket's integer powers in \(x\).
If it vanishes, the second similarly gives fractional
voltage order \(2\delta\), and all remaining noninteger
corrections are lower. To see this directly, after separating
the two displayed terms, the remaining \(w\)-dependent
terms begin at \(w/z^3\) or \(w^3/z^4\); the source-only terms
use \(z=\rho\lambda x+\rho\mu+O(x^{-1})\).
Thus both coefficients must vanish, forcing
\(\Delta z_i=\Delta w_i=0\). A shared whole physical
chord fixes the other true binary score by the original
exact carry and has a divisor-thin source row, already paid.
This treats all \(\eta=0\) slopes without changing banks.

## 4. Legal payment and the usable forecast

The exceptional potential curve for \(q_0\) obtained from (2)
depends only on fixed \(q\), fixed slope, and the actual
\(\mu\) of \(d_0\). Freeze \(q,d_0\) for the
[coefficient-surface argument](support-native-mobius-algebraic-fans-and-fractional-fixed-score.md).
The map from the matrix plane through the actual \(d_0\) to
the crossed \(q_0\) potential is dominant: any generic
\(q_0\) potential gives two distinct crossed evaluations,
which together with the \(d_0\) point determine a unique
Möbius map. Thus the substituted source-polynomial surface
does not contain that matrix plane. This is precisely the
allowed adaptive exception payment of the one-gap note:
\(q,d_0\) stay fixed in either freeze; the other target and
the unknown source are not used in picking the surface.
There are only boundedly many branch options.

Outside these paid pieces, every actual fixed-offset
target curve is cut properly by the true relative
voltage. In three free target-root coordinates the
cubic native equation, the cleared quartic Möbius
equation, and the relative level equation of degree
at most seven give at most 84 live residue completions.
These are actual physical completions under residue
injectivity. Choosing a menu of \(L\) offsets after the
other three true vertices are fixed therefore costs
\(O(L\,\beta_D B_Q^2B_D)\), plus the genuinely paid
exceptions. Swapping oriented chords applies the same
argument to the other native port. An arbitrary
proper linear form of one chord is either this case
or a root label after scaling.

Using a short prescribed slope list, a genuine large
relative-flat fan can in addition be made private for
all these linear projections, by the same bounded-degree
greedy deletion used for physical roots and gaps, with
the stated size of the slope list charged. This does
not force a short offset menu. The independently legal
absolute-source aggregation and signed lower are still
unsettled, and the scalar main theorem remains open.

The [finite regression](../experiments/check_support_native_relative_linear_chord_menus.js)
covers actual pure/non-pure residue quartets, both physical
ports, midpoint and further slopes, and checks the shifted
Laurent coefficients, the parallel asymptote and the
fractional-slope cases. It is not a sparse fixed-literal-carry
construction or a substitute for the pole and curve proof.
