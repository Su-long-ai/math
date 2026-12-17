# Reduced rational shells lower the restriction thresholds

17 December 2026 UTC. **An improvement to the high-order theorem,
not the desired fourth moment.** Use the notation, hypotheses,
[pointwise decay (1) and AP estimate (5)](polylog-friable-energy-high-restriction.md)
of the previous theorem. In particular \(B>1,\ \alpha=1-1/B\),
\(0<c\le\alpha/4\) is an available decay exponent, and
\(F_f(\theta)=\sum_{n\in S(X,y)} f(n)e(n\theta)\), with
\(y\le C(\log X)^B\). Set
\[
        A=\max(1,2-2\alpha).
\]
The following estimates hold uniformly up to \(X^{o(1)}\), for
fixed moment orders:

* For any multiplicative \(f\) of modulus at most 1,
  \(\int |F_f|^p\le X^{p\alpha-1+o(1)}\) for \(p\ge2+A/c\).
* For **arbitrary** coefficients \(a_n\) on this stock,
  \(\|F_a\|_p\le X^{\alpha/2-1/p+o(1)}\|a\|_2\) for
  \(p\ge2+2A/c\).
* For integer \(s\ge2\), arbitrary moduli \(D\le X^2\),
  \(p\ge 2s+2/c\), and \(f\) as in the first assertion,
  \(\mathbb E_{\chi\bmod D}\int |F_{f\chi}|^p
  \le X^{p\alpha-1+o(1)}D^{-\alpha}\).
  The threshold drops to \(2s+A/c\) on the entire range \(D\le X\).
  The continuous dependence on \(D\) appears in (5) below.

In particular at \(B=3/2\) the first two thresholds are
\(2+4/(3c)\) and \(2+8/(3c)\), replacing \(2/c\) and \(4/c\)
respectively for the same small \(c\). The key is a single
Ramanujan sum per **fixed nonzero frequency**, not an AP estimate
applied separately to each grid.

## 1. A shell estimate for any trigonometric polynomial

Let \(Q_X(\theta)=\min_{q\ge1}(q+X\|q\theta\|)\).
Fix a smooth function \(0\le\phi\le1\), supported on
\([-2,2]\) and equal to 1 on \([-1,1]\). Write
\[
 \Phi_R(\theta)=
 \sum_{q\le R}\ \sum_{a\bmod q}^{*}
       \sum_{l\in\mathbb Z}
 \phi\!\left(\frac{qX}{R}(\theta-a/q-l)\right),
                  \qquad 1\le R\le 4\sqrt X ,
\]
where the star is the reduced numerator condition. On \(Q_X\le R\)
this is at least one: reduce the witnessing fraction first.
Fourier transformation gives
\[
 \widehat\Phi_R(j)=\frac RX\sum_{q\le R}
       \frac{c_q(j)}q\,\widehat\phi\!\left(\frac{jR}{qX}\right).
\]
Here \(c_q(j)\) is the Ramanujan sum. Inclusion-exclusion gives
\(c_q(j)=\sum_{d\mid(q,j)} d\mu(q/d)\). Thus for \(j\ne0\),
\(\sum_{q\le R}|c_q(j)|/q\le\tau(|j|)(1+\log R)\), by summing
first over \(d\mid j\). Rapid decay of the last factor, together
with the divisor bound, yields the uniform estimates
\[
 |\widehat\Phi_R(0)|\ll R^2/X,\qquad
 \sup_{j\ne0}|\widehat\Phi_R(j)|\le X^{o(1)}R/X .              \tag{1}
\]
For clarity, even for arbitrarily large \(|j|\) the factor
\((1+|j|/X)^{-2}\) absorbs growth beyond \(X^\epsilon\)
from \(\tau(|j|)\ll_\epsilon |j|^\epsilon\).

For every trigonometric polynomial \(U=\sum a_n e(n\theta)\),
irrespective of its frequency support, (1) now gives
\[
 \int_{Q_X\le R}|U|^2
 \le \int\Phi_R|U|^2
 \ll X^{o(1)}\left(\frac RX\|a\|_1^2+\frac{R^2}X\|a\|_2^2\right).
                                                                  \tag{2}
\]
In the first assertion, the right side is at most
\(X^{2\alpha-1+o(1)}R^A\), since
\(R^2 X^{-\alpha}\ll R^{2-2\alpha}\).
Use the pointwise bound to power \(p-2\) on each dyadic
\(R/2<Q_X\le R\). Dirichlet approximation gives
\(Q_X\le 2\sqrt X+O(1)\), so summation gives the first assertion,
including the endpoint with a logarithmic loss.

## 2. The arbitrary-weight assertion

We use \(F=F_1\) as the extension kernel. From (1),
\[
       \|\widehat{F\Phi_R}\|_\infty
       \ll X^{o(1)}(X^{\alpha-1}R+R^2/X)
       \ll X^{\alpha-1+o(1)}R^A .                            \tag{3}
\]
The zero difference contributes at most **one** coefficient.

For dyadic \(R\le\sqrt X/8\), the arcs of \(\Phi_R\) have
disjoint supports, since the sum of two radii multiplied by
\(qq'\) is at most \(4R^2/X<1\). Use the partition
\(\Phi_1\), successive \(\Phi_R-\Phi_{R/2}\), and finally
\(1-\Phi_{R_*}\) with the largest such dyadic \(R_*\).
On each noninitial difference a point with \(Q_X\le R/2\)
is in the plateau of both sums, so the difference there
vanishes. Similarly the remainder is supported on
\(Q_X>R_*\). Its scale is comparable to \(\sqrt X\), where
\(X^{\alpha-1}R_*^A\gg1\), so (3) also bounds the multiplier
of the remainder, using \(\|\widehat F\|_\infty\le1\).

For the product of \(F\) with each partition member, convolution
has \(L^1\to L^\infty\) norm at most \(X^{\alpha+o(1)}R^{-c}\)
by pointwise decay, and \(L^2\to L^2\) norm at most (3).
Interpolation gives \(L^{p'}\to L^p\) norm
\[
       \le X^{\alpha-2/p+o(1)}
                      R^{-c(1-2/p)+2A/p}.
\]
At the claimed threshold the exponent of \(R\) is nonpositive.
Sum the partition and apply the extension operator times its
adjoint, taking the square root. This saves two units of moment
order over just applying Young's inequality at \(p/2\).

## 3. Keeping a product character with an actual additive diagonal

In the expansion of
\(\mathbb E_\chi\int\Phi_R |F_{f\chi}|^{2s}\), orthogonality
requires equal unit products modulo \(D\). The total number
of such words is at most \(X^{2s\alpha+o(1)}D^{-\alpha}\)
by the [product AP argument](polylog-friable-energy-high-restriction.md#5-full-circle-high-moments-arbitrary-weights-and-the-gap-to-four).

For the **literal additive diagonal** we prove the independent
estimate
\[
 \#\{\text{equal sums, equal unit products modulo }D\}
       \le X^{(2s-1)\alpha+o(1)}\min(X,D)^{-\alpha}.
\]
Fix the first \(s-1\) integers and all but two of the opposite
integers. This costs \(X^{(2s-3)\alpha+o(1)}\). Write the last
integer on the first side as \(z\), and those opposite as \(u,v\).
We require
\[
     u+v=M=z+m,\qquad uv\equiv b z\bmod D
\]
with \(m,b\) fixed. For a given feasible \(z\), take one ordinary
solution \(u_0,v_0\). Then \(D\mid (u-u_0)(u-v_0)\). Split
\(D=d_1d_2\) between the two factors in divisor-many ways, and
set \(g=(d_1,d_2)\). Compatibility implies \(g\mid u_0-v_0\).
Since \(g^2\mid D\), this forces
\[
                   (z+m)^2-4bz\equiv0\bmod g^2 .
\]
This **monic** quadratic confines \(z\) to divisor-many residue
classes of step at least \(g\): subtract its value at one root
modulo \(g^2\) and split \(g^2\) between the two resulting
linear factors, one divisor being at least \(g\).
Consequently at most \(X^{o(1)}(X/g)^\alpha\) values of \(z\)
are possible for the split, since \(g\le\sqrt D\le X\).
For each such \(z\) the two congruences for \(u\) give one AP
of step \(D/g\), leaving at most
\(X^{o(1)}(1+Xg/D)^\alpha\) choices. Now \(v\) is known.
Multiplying these bounds proves the estimate without any
nonsingularity assumption at prime powers. This second AP test
is what recovers the exponent lost at colliding quadratic roots.

When \(s=2\), one has the stronger bound
\[
       X^{o(1)}\big(X^{2\alpha}+ X^{3\alpha}D^{-\alpha}\big).
\]
Indeed, for \(a+b=c+d\), \(ab-cd=(a-c)(b-c)\). On a word other
than the two permutations, both differences are nonzero, so
splitting \(D=D_1D_2\) between them uses \(D_1,D_2\le X\).
Choose \(c\) and apply the two AP bounds to \(a,b\) independently.
This last argument also works without the unit restriction.

Together with (1), the general estimate proves
\[
 \mathbb E_\chi\int_{Q_X\le R}|F_{f\chi}|^{2s}
 \ll X^{2s\alpha-1+o(1)}D^{-\alpha}
              \big(R+R^2 X^{-\alpha}\max(1,D/X)^\alpha\big). \tag{4}
\]
For \(D\le X^\gamma,\ 0\le\gamma\le2\) the last parenthesis is
\(\ll R^{A_\gamma}\) with
\(A_\gamma=\max(1,2-2\alpha+2\alpha(\gamma-1)_+)\).
Dyadic summation with (1) of the high-moment theorem proves
\[
 \mathbb E_\chi\int |F_{f\chi}|^p
 \le X^{p\alpha-1+o(1)}D^{-\alpha},
 \quad p\ge2s+A_\gamma/c .                                   \tag{5}
\]
For \(\gamma=2\) equation (5) does not lower the old threshold.
For every smaller fixed height exponent there is an improvement.

## 4. A consequence already at order six

At \(B=3/2\), take \(X\le D\le X^2\), and apply (4) at
\(s=2\). On each dyadic shell multiply the integrand by
\(|F_{f\chi}|^2\le X^{2/3+o(1)}R^{-2c}\). As \(0<c<1/2\),
summing to \(R\ll\sqrt X\) gives
\[
  \mathbb E_\chi\int|F_{f\chi}|^6
    \le X^{o(1)}
             \left(X^{3/2-c}D^{-1/3}+X^{4/3-c}\right).       \tag{6}
\]
In particular on \(X\le D\le X^{1+3c}\) this is at most
\(X^{5/3+o(1)}D^{-1/3}\). For \(s\ge3\), multiply by the
trivial bound \(X^{(2s-6)/3+o(1)}\) on the remaining factors.
For \(f=1\), orthogonality therefore gives the genuine integer bound
\[
  \#\{\text{equal }s\text{-term sums, equal unit products mod }D\}
     \le X^{(2s-1)/3+o(1)}D^{-1/3}
       \quad (1\le D\le X^{1+3c},\ s\ge3).
\]
The range below \(X\) uses Section 3. In contrast with the
two-term case, the argument **retains** all permutations.
At a general fixed \(s\ge3\), the same calculation applied
directly to (4) at order four with the extra power \(2s-4\)
gives the range \(D\le X^{\min(2,\,1+3(s-2)c)}\):
the first shell power is \(1-(2s-4)c\), the second is
\(2-(2s-4)c\); a negative power costs at most a logarithm
after summing. In particular this covers the whole range
through \(X^2\) at sufficiently large fixed order.

## 5. Denominators on the actual macro fibres

Use the notation of the [macro-fibre theorem](polylog-friable-energy-macro-fibre-gram.md),
writing \(b\) here for its energy exponent so that
\(\Delta=2v+1/3-b\), \(\beta\le b\), and \(0.74<\beta<3/4\).
The pointwise theorem applies to the exact profile \(S\):
enforce squarefreeness and the dyadic prime counts by integrating
bounded multiplicative phases against their prescribed Fourier
coefficient. It applies likewise to \(S_D\), where one subtracts
the counts of \(D\) and excludes the primes of \(D\).
Indeed \(D\) is squarefree and multiplying back by \(D\) restores
the exact original profile. All heights here are macroscopic.

One may select the incidences in (5)–(7) of that theorem so that
on them, for every fixed small \(\epsilon>0\),
\[
 Q_T(\theta)\ge T^{(1-\Delta)/2-\epsilon},\qquad
 Q_{T/D}(D\theta)
     \ge T^{(1-\tau-\Delta+u+2s)/2-\epsilon}.                 \tag{7}
\]
In this section \(s\) is the nonnegative phase-loss exponent of
the macro theorem, not a moment order. In particular, at the
bottom endpoint \(\Delta=0\) **both** approximation parameters
must be at their maximal powers on the same incidences.

Indeed \(\int_A|F|^2=T^{1/3-\Delta+o(1)}\).
At height \(U=T^{l+o(1)}\), (2) gives for any actual substock
of the smooth numbers at \(U\), and \(R=T^\rho\), the bound
\[
       T^{\max(\rho-l/3,\,2\rho-2l/3)+o(1)} .
\]
For \(\rho=(l-z)/2-\epsilon,\ 0\le z<l/3\), this is smaller
by a fixed power than \(T^{l/3-z}\). Use \(l=1,z=\Delta\)
to discard the bad parent points before all the incidence
selections. The condition holds since
\(\Delta\le1-b<1/3\).

For the child, the integrated second moment of the cofactor sums
on the unions of whole incident fibres, summed over \(D\), is
at least \(T^{1/3-\Delta+u+2s-o(1)}\) by the macro proof.
Now use \(l=1-\tau,\ z=\Delta-u-2s\). We have
\(0\le z\le\Delta\le1-b<(1-\tau)/3\) by the permitted range of
\(\tau\). Summing (2) over at most \(T^{\tau/3+o(1)}\) labels
pays the discarded child mass with a fixed saving. The parameter
of the child is constant on a whole fibre, as is the cofactor
amplitude. Within the selected bins its square times whole-fibre
measure is a fixed power of \(T\), up to \(T^{o(1)}\), times the
selected incidence measure there. Thus removing those fibres
retains the incidence lower bound, proving (7). Applying the
pointwise bound to the child in particular gives
\[
 d\ge v-(1-\tau)/3+c(1-\tau-\Delta+u+2s)/2 ,
\]
by taking arbitrarily small losses in (7).

There is a sharper parent ceiling
\[
                         v\le1/3-c/2 .                       \tag{8}
\]
Suppose otherwise. By pointwise decay all points on \(A\)
satisfy \(Q_T\le R=T^{1/2-\eta}\) for some fixed \(\eta>0\).
Choose \(0<\tau<2\eta\) also in the allowed macro range.
In the following argument one can use the original incidences
without the further cuts in (7).

Peel the incidence system to ensure every surviving point has
at least \(T^{d+s-o(1)}\) labels and every surviving labelled
fibre at least \(T^{\tau-a-o(1)}\) points, allowing arbitrarily
small fixed losses in these exponents. For precision, take the
two thresholds with a fixed exponent loss \(\xi>0\) each.
Remove points of insufficient degree and then incident fibres
of insufficient size, iterating. The first deletion budget
is \(|A|T^{d+s-\xi}\). For the second, if the initial incidence
measure is \(I\), initial whole-fibre measure summed in \(D\) is
at most \(I T^{a+o(1)}\); when a fibre is deleted the remaining
fraction is at most \(T^{-a-\xi+o(1)}\). Thus both costs are
\(o(I)\). The decreasing intersection preserves the thresholds
because both the label set and each fibre are finite.

For every point in the core choose a reduced \(a_0/q\) with
\(q\le R,\ |\theta-a_0/q|\le R/(qT)\) modulo one. Take a point
whose chosen denominator is maximal. For a neighbour at shift
\(j/D\) with approximant \(a'/q'\),
\[
        a'/q'=a_0/q+j/D\pmod1
\]
exactly: the error multiplied by \(Dqq'\) is at most
\(2DR^2/T<1\). For the maximal point there is an incident
label with
\[
             (D,q)\le T^{\tau-3(d+s)+4\xi+o(1)} .
\]
Otherwise every label has a divisor of \(q\) leaving a smooth
quotient at most \(T^{3(d+s)-4\xi+o(1)}\), giving too few
labels by the smooth count and the divisor bound. In this one
fibre there is a shift of reduced denominator
\(m\ge T^{\tau-a-2\xi}\): shifts with smaller denominator use
divisors of \(D\) and number at most \(T^{\tau-a-2\xi+o(1)}\).
In the sum of the two reduced fractions one has
\(q'\ge qm/(q,m)^2\), by considering each prime separately.
Hence
\[
 \log_T(q'/q)\ge 6(d+s)-a-\tau-10\xi-o(1)
 \ge (5\beta/2-11/6)\tau-10\xi-o(1)>0 .
\]
The second inequality uses \(a\le3d-s-\tau(\beta-1/3)\) and
\(d\ge\tau(\beta-1/3)/2+s\). Choose \(\xi\) sufficiently small
since \(\beta>11/15\). This contradicts maximality and proves
(8) on the actual homogeneous profile, allowing overlap of the
old denominator with the new smooth label.

[Finite replay](../experiments/polylog_friable_rational_shells.py)
checks the arc packing, Ramanujan sums, word counts and the
quadratic splitting, including singular splits.

These estimates are still not a low-order unrestricted theorem. In particular
they do not give the sharp moment at an order below \(22/3\)
that would close the original problem by direct interpolation.
