# Mixed ordinary-label banks chosen by the actual outer pair

This continues [the ordinary pair label operator](ordinary-pair-label-mixed-operator.md).
It gives genuine target-scale restrictions on scalar eight-root
collisions, including when the two original triple products have
different cube-free classes. It does not force any such labels in
unrestricted cubic energy.

Fix an integral cubic \(P\), let \(A\subset[1,M]\) with \(|A|=n\),
and work on its fixed monotone, one-sign tail. All signs below
are assigned to slots, and always interpret equality after
moving terms to the two four-slot sides. Repeated real endpoints
and the finite head already cost \(O_{P,\eta}(M^\eta n^5)\)
in the full problem. Independent pair banks may be completed
without other restrictions on the four-slot side for an upper
bound. In difference banks omit equal roots, so zero signed
pair scores do not have large multiplicity. Fixed nonzero
signed binary scores have divisor-sized multiplicity for
either same- or opposite-sign pairs: for differences factor
\(P(x)-P(y)\) by \(x-y\), and for same signs depress \(P\) on
the fixed tail and factor the cubic-plus-linear pair sum.
Applied after subtracting the known affine constant, the
first signed root sum is nonzero on the tail.

## 1. Arbitrary lists selected by their own two actual roots

On one four-slot side call \(x,y\) the inner pair and \(u,v\)
the outer pair. The inner signed ordinary result is
\(s=\varepsilon_1 x+\varepsilon_2 y\), its signed scalar score
is \(P_s(x,y)\), and \(F_s\) is its Fourier bank as in the
previous note. The known root signs of the outer pair give its
actual scalar score \(t(u,v)=\varepsilon_3P(u)+\varepsilon_4 P(v)\).

Allow each actual outer ordered pair \((u,v)\) to choose an
arbitrary list \(S(u,v)\) of at most \(J\) possible \(s\)'s,
without seeing \(x,y\) or the final four-root score. More
generally the only needed hypothesis is the average
\(\sum_{u,v}|S(u,v)|\le Jn^2\), \(J\ge1\).
Set
\[
 G_s(\beta)=\sum_{u,v:\ s\in S(u,v)}e(\beta t(u,v)),\quad
 N_s=\#\{u,v:s\in S(u,v)\},\quad
 m_s=\#\{x,y:\varepsilon_1x+\varepsilon_2y=s\}.
\]
Their actual totals are \(\sum_sN_s\le Jn^2\) and
\(\sum_s m_s\le n^2\). The nonzero score-difference coefficients
of each \(|F_s|^2\) are divisor-bounded by the same-row
factorizations from the previous note. Its zero coefficient
is \(O(m_s)\). On the outer score side,
\(\int|G_s|^2\ll M^\eta N_s\), and the sum of all Fourier
coefficients of \(|G_s|^2\) is \(N_s^2\). Thus
\[
 \|F_sG_s\|_2^2\ll M^\eta(m_s N_s+N_s^2).
\]
The marked four-slot bank is \(\sum_s F_sG_s\), whose norm is
\[
 \left\|\sum_sF_sG_s\right\|_2
 \ll M^\eta\left(\sum_s\sqrt{m_sN_s}+\sum_sN_s\right)
 \ll M^\eta Jn^2.
 \tag{1}
\]
In particular, one adaptive bank with \(J\le\sqrt n\) costs at most
\(O(M^\eta n^{5/2} E_8(A)^{1/2})\) by pairing against the other
unrestricted side. Two independent own-side banks of average budgets
\(J,J'\) cost \(O(M^\eta JJ'n^4)\) directly, so \(JJ'\le n\) is
allowed. With singleton banks on both sides the bound is \(n^4\).

No disjointness of the outer banks' score sets is required: a score
can repeat across different \(s\) and both banks may be selected
completely differently. All weights remain actual. The old
trivial mass times four-score cap would give \(Jn^5\) for a
single bank's squared norm, not (1).

A useful negative boundary: if the allowed labels could depend on
the final scalar score \(L\) as well as \((u,v)\), then for each
\((u,v),L\) one may simply list all labels of inner pairs of
score \(L-t(u,v)\). There are divisor-many of them, and
this covers the whole unconditioned side. Thus allowing
that dependence would make an analogue of (1) essentially
the full scalar moment problem.

## 2. A nonlinear, fully summed bank label

Let \(q\ne0\) be an integer and \(\Phi\) any quadratic polynomial
with nonzero quadratic coefficient; coefficients may have
polynomial height. Define the genuine label of each ordered
four-slot block by
\[
 h=q s+\Phi(t(u,v)).
\]
Let \(B_h(\beta)\) be its global cubic score sum over the four roots
with this particular \(h\). It is important that \(h\) is not
prescribed or given a short list. With the actual signed pair
score multiplicities \(c_2(t)\), define
\[
 H(\alpha,\beta)=\sum_t c_2(t)e(\alpha\Phi(t)+\beta t).
\]
On expanding in the label \(h\), one obtains the exact identity
\[
 \sum_h\|B_h\|_2^2
   =\int_{\mathbb T^2}
        |F_{1,P}(q\alpha,\beta)|^4 |H(\alpha,\beta)|^2\,d\alpha\,d\beta .
 \tag{2}
\]
Here \(F_{1,P}(\alpha,\beta)=\sum_{x\in A}e(\alpha x+\beta P(x))\).
Because the inner ordinary and scalar signs match in each slot,
opposite signs in the two slots only conjugate one factor,
and their squared absolute product is still \(|F_{1,P}|^4\).

Hölder with exponents \(3/2,3\) bounds (2) by the \(2/3\)
power of the joint sixth moment for \((x,P(x))\) times
the \(1/3\) power of the joint sixth moment for
\((t,\Phi(t))\). The first moment is \(O(M^\eta n^3)\):
depress \(P\); fixing the ordinary sum of the three roots and
the cubic sum fixes the nonzero product of the three pair
sums, giving divisor-many lifts. The integer factor \(q\)
preserves Haar measure even if it is large.

The second moment is \(O(M^\eta n^6)\) uniformly in the
nonzero quadratic coefficient. Indeed the equations require
two triples of pair scores to have the same ordinary sum
\(S\) and square sum \(Q\). For the second triple \(t_1,t_2,t_3\)
put \(u=3t_1-S,\ v=t_2-t_3\); the exact equation is
\[
 u^2+3v^2=2(3Q-S^2).
\]
A nonzero right side is a divisor-sized fixed quadratic norm
fiber, and at zero the triple is constant. There are at most
\(n^6\) choices of the three first actual pairs, and every
fixed \(t_i\) itself has divisor-many actual lifts. Therefore
\[
 \boxed{\sum_h\|B_h\|_2^2\ll_{P,\eta}M^\eta n^4.}
 \tag{3}
\]
There is no issue of polynomial scores dominating the ordinary labels:
one may choose \(q\) freely so the two real ranges have comparable
size, and the proof is unchanged. If an external count relates two
own-side labels by an indicator with \(\ell^2\) operator norm
at most \(J\), (3) bounds it by \(O(M^\eta J n^4)\).
In particular \(J\le n\) stays at target. A finite list of
differences of the two \(h\)'s is one valid instance, and an
arbitrary fixed shift uses no loss.

## 3. Why reducing the new label modulo \(p\) does not close the task

It is tempting to take \(p\asymp n\), reduce \(h\) modulo \(p\),
and use the \(p\) resulting classes to recover the unrestricted
eighth moment from (3). But this replaces the \(\alpha\) integral
in (2) by a discrete average and creates true aliases.
For the cubic-linear sixth factor those aliases average well:
by the divisor bound each nonzero actual ordinary defect has
only \(O(1)\) such prime divisors, and \(E_6(A)\ll M^\eta n^4\).
At typical \(p\asymp n\) this indeed gives \(O(M^\eta n^3)\)
for that factor, even before any narrower arithmetic use.

The parabolic score factor cannot generally have its exact
continuous bound after reduction. With the final sum of
three outer scores fixed, distribute its actual triples into
the \(p\) quadratic-label classes. Cauchy on those classes
gives a lower bound \(1/p\) times the square of the actual
triple count. Summing final scores, its modular sixth moment
is therefore at least \(E_{12}(A)/p\) for all-plus outer pairs,
regardless of the choice of \(\Phi\). For an interval of \(n\)
roots, \(E_{12}\gg n^9\) already by Cauchy over the score range
of length \(O(n^3)\). That example does not violate the target
eighth moment, but it rules out a uniform bound \(M^\eta n^6\)
for this modular sixth factor. The straightforward upper from
prime averaging is \(M^\eta(n^6+E_{12}/p)\); substituting
\(E_{12}\le n^4 E_8\) and the mixed Hölder bound returns the
\(n^6\) scale, not \(n^5\). A new joint-in-\(\beta\) estimate
or a structure theorem for high \(E_{12}\) is needed for
that promotion. This is a limitation of the separated
modular norms, not a counterexample to any unrestricted
arithmetic statement.
