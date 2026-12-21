# True four-factor frames: payment of low-affine-rank physical windows

18 December 2026 UTC. **A positive subregion of the original equal-sum count, not a bound for general rank-three frames.** Here all four short coefficients come from the actual roots, the remaining equation is an integer equality, and the windows are on the four true long cofactors.

Fix a physical dyad \((H/2,H]\) with the frozen cutoff \(y\ll(\log H)^{3/2}\), and let \(0<\sigma_1,\sigma_2\) be fixed with \(\sigma=\sigma_1+\sigma_2<1\). For each actual smooth root \(n\) use its prime list in increasing order, with multiplicity. Let \(u\) be the first prefix crossing \(H^\sigma\), and \(m\) the first prefix crossing \(H^{\sigma_1}\). They exist for large \(H\), and \(m\mid u\), since \(y H^{\sigma_1}<H^\sigma\). Thus
\[
 n=u w=m(u/m)w,\qquad
 H^\sigma\le u\le yH^\sigma,\qquad
 H^{1-\sigma}/(2y)<w\le X:=H^{1-\sigma}.
\]
The two short factors \(m\) and \(u/m\) and the long \(w\) are all real smooth numbers. The assignment is deterministic; it is not a freely adjustable divisor choice. The aggregate short menu has at most \(H^{\sigma/3+o(1)}\) values by smooth Rankin. If the two short factors are retained separately, any fixed \(u\) has only divisor-many such splits. We do not replace an original Fourier sum by a pointwise product.

For each actual short four-tuple, fix the signed coefficient vector \(b=(u_1,u_2,-u_3,-u_4)\). Its true long-fibre points satisfy the same integer equation \(b\cdot w=0\), with each \(w_i\) a genuine smooth long cofactor in its prescribed height range. The following bounds hold for any positively selected subfamily of the true points in each fibre.

## 1. Exact physical windows and the low-rank charge

Let \(R=H^\gamma\) with \(0<\gamma\le 1-\sigma\) fixed, and partition all four coordinates into half-open intervals of length \(R\). In each nonempty four-coordinate box for a fixed \(b\), choose **one** subset of the actual points of affine rank at most two; in particular one can choose a largest affine-plane intersection. The total size of the chosen subsets, summed over the genuine coefficient tuples and boxes, is
\[
                  \ll H^{5/3-\sigma/3-\gamma+o(1)}. \tag{1}
\]
To see this, on each selected affine subspace choose a pair of physical coordinates \(I\) whose projection is injective (for rank less than two extend an injective coordinate list to size two). This is ordinary linear algebra on the direction space: an appropriate minor in a basis is nonzero. There are at most six choices. For fixed \(b,I\), choose the two actual smooth values on \(I\), at cost \(X^{2/3+o(1)}\). Their window indices are now fixed. Give a window index to the remaining coordinate with smaller absolute coefficient, at cost \(O(1+X/R)\); the equation determines the last coordinate as an affine function of slope at most one in absolute value. Its image meets at most three of the fixed grid boxes. In each resulting four-coordinate box, the projection on \(I\) allows at most one chosen word with the two fixed values. This proves (1) after summing the short menus. At \(R=X\), (1) includes the bound \(H^{2/3+2\sigma/3+o(1)}\) for entire fibres of affine rank at most two.

For comparison, the direct three-coordinate box argument gives only \(H^{3-5\sigma/3-7\gamma/3+o(1)}\). In that argument skip a coordinate of maximal absolute coefficient, so its span in the box is at most \(3R\); then bound a rank-two subset by a pair of genuine short-window counts. The needed interval bound is indeed uniform under translation: for an interval of length \(C R\), split out numbers below \(2CR+1\); any remaining true smooth number has a greedy smooth divisor in \((2CR+1,y(2CR+1)]\), and each such divisor marks at most one multiple in the interval. Rankin at \(1/3\) bounds this by \(R^{1/3}H^{o(1)}\), with the factor \(y^{1/3}\) and frozen Euler product explicit. It is not a replacement of a translated interval by \([1,R]\). The sharper charge (1) only uses the global true bound at height \(X\).

## 2. What a high-energy family actually retains

Suppose the selected true word mass is at least \(H^{\beta-o(1)}\), and choose strict parameters
\[
       0<\sigma<\tfrac32(\beta-2/3),\qquad
       5/3-\sigma/3-\beta<\gamma<1-\sigma .
\]
Then (1) removes all affine-rank-at-most-two windows with a fixed power margin. More strongly, for a window with \(m_{\rm box}\) words, let \(L_{\rm box}\) be the largest size of a true affine rank-at-most-two subset. Discard the whole windows with \(L_{\rm box}\ge H^{-\delta}m_{\rm box}\), where \(\delta>0\) is a fixed amount smaller than the margin in (1). The total discard is at most \(H^\delta\sum L_{\rm box}\), still power-small. In a surviving high-density window, **every actual anchor word** has \((1-O(H^{-\delta}))m_{\rm box}^3\) ordered triples of actual other words whose three differences from the anchor are linearly independent: at each choice avoid respectively the anchor, the resulting affine line and the resulting affine plane, each costing at most \(L_{\rm box}\). These differences have coordinates of magnitude at most \(R\); their integer minors recover the primitive signed vector \(b/\gcd(b_1,b_2,b_3,b_4)\), since the common kernel has dimension one. They do not determine an arbitrary common divisor of \(b\). For example \(\sigma=1/10,\ \gamma=.89\) works for \(\beta\) sufficiently close to \(.75\); the true long height exponent is \(.90\).

Unlike the [three-short-slot modular factorial comparison](polylog-friable-energy-inverse-score-cyclic-rank.md#4-rank-two-factorial-control-for-genuine-marked-triples), this fixes all four real short coefficients and keeps signed integer equality while locating the comparison words in one physical window. The rank-three structure is necessary at the stated scales. There is no upper on those rank-three windows or power saving for the unrestricted four-root energy.


## 3. A stable nucleus with all six genuine pair fibres

For any specified physical coordinate pair \(I\), a usable cell is \((\mathbf u,\text{four-coordinate window}, w_I)\) that contains an original word. The fixed-two-values and remaining-two-box argument in (1) bounds its number by \(H^{5/3-\sigma/3-\gamma+o(1)}\); no affine-rank hypothesis on the full cell is needed for this menu count. Put \(D_0=\lfloor H^\delta\rfloor\) with \(0<\delta<\beta-(5/3-\sigma/3-\gamma)\). Iterate deletion whenever any occupied cell in any of the six pair types has fewer than \(D_0\) current members: delete all its remaining words. No original cell is charged twice, regardless of deletion order, so the cost is power-small relative to \(H^\beta\). The resulting nucleus simultaneously has the following property for every retained word and every prescribed pair \(I\): in the **same actual short tuple and same physical window**, holding \(w_I\) fixed leaves at least \(D_0\) words in the nucleus. The two moving coordinates obey the genuine primitive step given by their two signed short coefficients, divided by the actual gcd of those coefficients. These are not unrestricted intervals of cofactors.

For disjoint moving pairs, combining the two true coordinate changes preserves the integer equality and uses only actual roots at every slot, so it gives a word in the full original smooth equal-sum set in that dyad (not necessarily in a selected subfamily or back in the nucleus). For overlapping moving pairs this combination asks for a new value of the shared coordinate. The following verifies that local branching itself does not ensure closure, even when every pair type has large stable degree.

## 4. A literal integer obstruction to closing overlapping rays by their degrees

This example deliberately does **not** require smooth integers. Take an odd prime \(\ell\), \(Q(x)=x_1x_2\) on \(\mathbb F_\ell^2\), and group words
\[
       x+y=z+w,\qquad Q(x)+Q(y)-Q(z)-Q(w)=1 .
\]
For every \(x,y\), the condition on \(z\) becomes \(Q(z-(x+y)/2)=c\) for a fixed \(c\). This equation has \(\ell-1\) or \(2\ell-1\) roots, so there are \(\asymp\ell^5\) words. Fix \(w\) and write \(x=w+u,\ y=w+v\). The graph on \(u,v\) is \(B(u,v)=-1\) for \(B(u,v)=u_1v_2+u_2v_1\). Distinct rows have at most one common neighbor: nonparallel linear forms intersect once, and distinct proportional forms have different lines because the right side is nonzero. Thus this shared-coordinate choice has no four-word rectangle.

For the other orientation in that slice, take \(x=w+u,\ z=w+v\); the equation is \(B(u,v)=2Q(u)-1\). Two proportional rows with \(u'=\rho u\ne u\) can have the same line only if \(2\rho Q(u)+1=0\), so there is at most one duplicate per nonzero row. Only these \(O(\ell^2)\) row pairs can have more than one common neighbor, giving \(O(\ell^4)\) four-cycles for each fixed \(w\), hence \(O(\ell^6)\) across slices. Swapping shores changes the sign of the nonzero constant and yields the same bounds for the other choices of fixed coordinate and orientation.

For a literal lift, choose coordinates in \([0,\ell-1]\). Retain a largest class of the at most nine vectors of carries in \(x+y-z-w\), whose coordinates lie in \(\{-\ell,0,\ell\}\). Map a coordinate pair \((a,b)\) to \(a+(4\ell+1)b\), shift the fourth slot by the encoded fixed carry, and add a common large positive integer offset. This gives genuine integer equality by slot-injective maps, with all values \(O(\ell^2)\). These restrictions cannot create slice four-cycles. Each pair type has at most \(\ell^4\) cells. The same iterative deletion with threshold \(c_0\ell\), \(c_0>0\) small and absolute, leaves \(\gg\ell^5\) words with degree \(\gg\ell\) in all six types. For any prescribed pair of overlapping rays there are \(\gg\ell^7\) ordered anchor-and-branch choices, of which only \(O(\ell^6)\) can close; the same-shore independent axis example above has none. This is a restriction on what the local branching statement **alone** can prove, not a counterexample for an actual smooth stock or for the S01 estimate.

## 5. Whole small-mark fibres of homogeneous rank at most two

Work in the original sparse clock: \(y=(\log V)^{3/2}\),
\(t=(\log V)^{-b}\), \(.0669\le b\le .0671\), \(s=2b/3\),
\(\alpha=1/3-s\), \(c_2=1/3-2s\), and \(V^{a_0}\le H\le V\)
for fixed \(a_0>0\). Use the actual squarefree stock \(A_B\) and
its original \(X_B\). An oriented strict word is
\(n=(x,x+h,x+k,x+h+k)\), \(h,k>0\), with
\(\gcd(n_1 n_3,n_2 n_4)=1\). Set \(\theta=17/50\).
For each \(n_i\ge H^\theta\) take the first crossing of \(H^\theta\)
in its decreasing list of prime factors. Write \(n_i=a_i u_i\);
then \(a_i\in[H^\theta,yH^\theta]\), \(u_i\le U=H^{1-\theta}\),
and both factors belong to the **same** actual stock.
For each fixed ordered \(a=(a_i)\) use the entire genuine strict fibre
of this deterministic assignment. Keep it if its \(u\)-vectors
span at most two dimensions over \(\mathbb Q\), through the origin.
This condition is tested on the whole fibre, not on a plane
chosen separately for each word.

For any \(\epsilon>0\), on one uniform good event the resulting mass
is at most
\[
 V^\epsilon H^{4\theta\alpha+(1-\theta)(\alpha+c_2)}.
 \tag{2}
\]
No upper or lower \(Q_B(H)\) gate is used. The worst exponent is
\(.7443693333\ldots\), at \(b=.0669\). On the good event,
choose \(\epsilon<a_0(.748-.7443693333\ldots)\) with fixed
slack and integrate (2) against \(H^{-1-.748}\,dH/X_B\), using
\(X_B\ge1\). On the bad event use \(Y(H)\le Q_B(H)\) for the
original word subcount and \(\int Q_B(H)H^{-1-.748}\,dH/X_B\le1\).
All assertions about the palette event are at each fixed clock
parameter, with constants uniform on the interval.

**Actual short affine count.** The
[fixed-shape moment](polylog-friable-energy-sparse-fixed-shape-stars.md#20-a-fixed-shape-cap-without-pair-gcd-or-lower-root-cuts)
also gives \(V^\epsilon U^{c_2}\) for two nonconstant,
nonproportional integer affines of fixed polynomial height with
both positive squarefree values at most \(U\) in \(A_B\). Here is the
extension to arbitrary slopes. Divide out each form's fixed positive
content, dropping its flag condition only for an upper bound;
the remaining affines are primitive and their cross determinant is
nonzero. Adjoin the primes of that determinant to the comparison
support deterministically. At each step of the fixed moment, mark the
exact parts \(d_1,d_2\) of the two new roots supported on these primes
or on previous roots. Their options are divisor-many, the CRT
conditions give at most one index class modulo
\(D=\operatorname{lcm}(d_1,d_2)\), and the fresh supports are disjoint.
A primitive affine's slope is a unit at every prime dividing its
value. Dyad the two roots and call the smaller dyadic height \(T\).
The corresponding affine values on the index class have progression
length \(O(1+T/D)\), also when the slope or the progression is nonunit.
If \(D\ge T\) this costs \(O(1)\). Otherwise the frozen smooth AP
bound and the exact fresh probability cost at most
\[
 V^{o(1)}(T/D)^{1/3} T^{-2s}(d_1d_2)^s
 \ \le\ V^{o(1)}T^{c_2}D^{2s-1/3}
 \ \le\ V^{o(1)} U^{c_2}.
\]
Divisor menus, root dyads, and the fixed moment order are subpower.
With the order fixed sufficiently large after \(\epsilon\), Markov
and the polynomial union bound give the claimed cap for all such
forms and heights simultaneously, with bad probability \(O_A(V^{-A})\)
for any prescribed fixed \(A\). The same one-root argument gives
the uniform \(V^\epsilon U^\alpha\) cardinality input. Allocate the
fixed error budget among the uses of these caps in (2).

**The fibre.** Put \(P=\operatorname{span}_{\mathbb Q}\{u\}\).
Every coordinate functional is nonzero on \(P\) for a nonempty
fibre. If two opposite-shore coordinate functionals are
proportional, their two *physical* roots have one fixed positive
ratio. The strict mask makes the actual pair its reduced
numerator and denominator. This pins both coordinates, leaving
at most one linear parameter; one remaining coordinate then
counts the possibilities by \(V^\epsilon U^\alpha\) (or there is
only one point). In rank two with no such pair, if there were only
two projective classes, each shore would lie in its own class.
The identity \(a_3u_3-a_1u_1=a_4u_4-a_2u_2\) on \(P\)
would then make both independent functionals on the two sides
zero, forcing \(k=0\).

Otherwise pin one coordinate and choose two coordinates in two
other projective classes. The pinned value is positive. On the
resulting affine line the two chosen coordinates have nonzero slopes
and nonzero cross determinant. Take an actual integer point on the
slice and a primitive integral direction, obtained by cancelling the
pinned coordinate in two true spanning vectors of height at most
\(U\). This gives polynomial-height integer affines and a
consecutive physical parameter interval of length \(O(U)\).
The affine cap counts the slice without altering any original
\(h,k\), or the orientation of the coprimality mask.
Summing over the pinned value gives \(V^\epsilon U^{\alpha+c_2}\).
There are at most \(V^\epsilon H^{4\theta\alpha}\) true ordered
mark tuples by the same-palette inventory count. This proves (2).

The direct coordinate projection of §1, even with the sparse
inventory cardinal substituted, gives exponent
\((4\theta+2(1-\theta))\alpha=.7738053333\ldots\) at the
worst clock endpoint. In contrast to the
[repeated large-mark plane](polylog-friable-energy-repeated-cofactor-planes.md)
estimate, our marks have exponent \(.34\), not \(>15/16\);
the rank condition here is not forced by mark height.
As a finite check only, take \(H=1024\), \(V=200000\),
and \(B=\{2,3,5,13,17,37,41\}\). For the tag tuple
\((17,13,37,41)\) enumerate the squarefree multiples in stock
(separate menu sizes \(13,14,10,9\) before the prefix condition).
Matching the exact positive gaps in the first and second book
and imposing the original strict mask gives exactly
\((17,78,185,246)\) and \((17,390,37,410)\), both with the
specified decreasing prefixes. Their cofactor vectors
\((1,6,5,6)\) and \((1,30,1,10)\) are independent and give four
distinct projective coordinate classes on their plane. This proves
finite nonemptiness only. The general rank-three fibre is not paid.

## 6. Three actual cuts in the thick small-mark fibre

Keep §5's exact tag assignment, clock, \(X_B\), and shore
convention. Require all four physical roots \(n_i\ge H^{.9999}\);
write \(M=H^{.66-.0001}/y,\ U=H^{.66}\), so the four cofactors
lie in \([M,U]\). For fixed ordered tags, a cell is one specified
actual subfamily of the true strict fibre, possibly selected using
\(B,H\). It is thick if its true count \(R\ge H^{.42593}\).

For actual distinct rows \(u,v\) in the cell, put
\(\Delta_{ij}=u_i v_j-u_j v_i\), \(b_0=\gcd_{i<j}|\Delta_{ij}|\),
and \(c=(a_1,-a_2,-a_3,a_4)\), so \(c\cdot u=c\cdot v=0\).
Choose a cross-shore pivot
\(i,j\) maximizing \(|\Delta_{ij}|=W\) among cross pivots,
with fixed tie breaking; its complement \(\ell,m\) is
also cross-shore. The rows and \(c\) are primitive by the strict
mask. Distinct positive primitive rows are not proportional,
and \(\sum_j c_j\Delta_{ij}=0\) shows that \(W\) is at least
the largest overall minor divided by \(2y\). In particular \(W>0\).

For the third true row \(w\), write \(g\) for its signed index:
the complementary signed three-minors are \(gc\). This is
integral by primitivity and is zero for a dependent third row.
Given \(w_i,w_j\), the other two cofactors obey the actual
equality with coprime opposite coefficients \(a_\ell,a_m\).
On their primitive integer parameter \(t\), the slopes have
magnitudes \(a_m,a_\ell\), and
\(g(t)=g(0)\pm Wt\) on an interval of length \(O(1+H^{.32})\).
Indeed the minor on \(i,j,\ell\) changes by
\(\pm a_m\Delta_{ij}\) in one step and equals \(\pm a_mg\).
The pivot is fixed from the two true anchors, not reselected
using the third row.

**Same-stock local inputs.** The §5 moment proof on an actual
index interval of length \(J\) gives
\[
 V^\epsilon(1+J^{1/3}M^{-s}),\qquad
 V^\epsilon(1+J^{1/3}M^{-2s}(f_\ell f_m)^s),                     \tag{3}
\]
respectively for one physical stock interval and two nonconstant
nonproportional affines with physical values at least \(M\)
and fixed contents \(f_\ell,f_m\).
For the pair, strip the contents and run the old-support CRT
of §5; the progression now has \(O(1+J/D)\) indices, while
the fresh price is \(M^{-2s}(f_\ell f_m)^s(d_1d_2)^s\).
For \(D\le J\) use \(d_1d_2\le D^2\); otherwise use the
singleton bound. The one-form proof is identical with one
fresh price. Polynomial-height forms and intervals, with
arbitrary signs, are covered on one uniform palette event at
each fixed clock parameter. We also use the
[arbitrary residue bound](polylog-friable-energy-smooth-gap-pairs.md#arbitrary-moduli-and-two-physical-axes-on-one-modulus)
\(V^\epsilon(1+U^\alpha q^{-\alpha})\) for a specified class
modulo \(q\), including nonunits. Write
\(E_0=2(.66)\alpha+.32/3-2(.66)s=.4289226667\ldots\) at
the worst clock endpoint. In the active two-root estimates
below, add \(2s\cdot.0001\) for the lower physical heights
and absorb \(y^{O(1)}\) and the uniform-event costs separately.

1. **Large pair content.** Fix true \(u\), choose the two true
   pivot values of \(v\), and enumerate \(b_0\mid W\) at
   divisor cost. Primitivity gives \(v\equiv z u\bmod b_0\);
   the pivot entries determine \(z\) since the corresponding
   two opposite cofactors of \(u\) are coprime. The other
   two congruences give at most one original parameter
   class modulo \(b_0\) because their slopes are coprime.
   In a nonempty class, the fixed contents of the two
   physical forms have product at most \(\operatorname{rad}(b_0)\):
   opposite tag primes are excluded, and the cofactors are
   squarefree and cross-coprime. Use (3) with length
   \(O(1+H^{.32}/b_0)\). If \(b_0\ge H^{.012}\), the active
   exponent after the two pivot menus is at most
   \(E_0-.012\alpha=.4254578667\ldots\); bounded-length classes
   cost only \(H^{.381128+o(1)}\).
2. **Large primitive overlap.** Fix the true anchors \(u,v\)
   and put \(D_{ij}=\Delta_{ij}/b_0,\ z_3=g/b_0\) for \(g\ne0\).
   Enumerate \(q\mid\gcd(|D_{ij}|,|z_3|)\) from the fixed
   \(D_{ij}\). At each prime of \(q\), one congruence from
   a pivot three-minor divided by \(b_0\) has a unit
   coefficient on \(w_i\) or \(w_j\). Otherwise only the
   complementary minor could be nonzero in the primitive
   bivector modulo that prime; contracting with \(c\)
   would force a prime common to \(a_\ell,a_m\).
   Invert modulo the full prime power, and use the
   orientation bank of modulus at least \(q^{1/2}\).
   The two actual pivot menus therefore cost
   \(V^\epsilon(U^\alpha+U^{2\alpha}q^{-\alpha/2})\).
   Apply the remaining unfiltered short pair bound (3)
   once. If \(\gcd(|D_{ij}|,|z_3|)\ge H^{.022}\), the active
   exponent is at most \(E_0-.011\alpha=.4257466000\ldots\);
   the singleton alternative is smaller.
3. **Large palette-supported excess.** With the same fixed
   anchors and pivot, let \(\mathcal E=|g|/\gcd(|g|,W)\),
   for \(g\ne0\). If its full part supported on the actual
   palette \(B\) is at least \(H^{.08}\), choose a true
   prefix \(d\mid\mathcal E\) in \([H^{.08},yH^{.08}]\),
   including prime powers. At \(p^k\Vert d\) the true
   constraint is \(p^{k+\nu_p(W)}\mid g(t)\).
   In the actual affine identity for \(g(t)\) divide by
   the fixed \(p^{\nu_p(W)}\) after checking consistency.
   This leaves one \(t\)-class modulo \(p^k\), even at primes
   of \(W\). Thus the index length is \(O(1+H^{.32}/d)\).

   The \(d\)-part on the fixed prime support of \(W\) has a
   subpower menu. Outside \(W\), split the radical into
   \(F\), occupying neither varying cofactor; \(O\), occupying
   one for which both same-slot anchors are divisible; and
   \(P\), the other occupied primes. Each occupied prime lies
   in just one slot. The \(O\)-menu is a fixed divisor menu;
   \(F,P\) use true palette cardinality at exponent \(\alpha\).
   For fixed radicals the allocations and exponent choices
   cost only subpower, by the divisor bound and by counting
   exponent vectors of length \(O(\log H/\log\log H)\)
   and total size \(O(\log H)\). The same exponent-vector
   count applies on the fixed support of \(W\).

   At each \(p\in P\), a pivot minor modulo \(p\), together
   with the one occupied cofactor, gives a linear congruence
   in \(w_i,w_j\) with at least one unit coefficient.
   Indeed \(W\) is a unit, so both coefficients vanish only
   when both anchors at the occupied coordinate vanish.
   The larger orientation bank (product at least \(P^{1/2}\))
   yields a \(P^{-\alpha/2}\) pivot saving by the residue cap.
   The content of the remaining affines in the true
   \(t\)-class uses only occupied primes in \(d\), each once
   by squarefreeness: opposite tag primes cannot add content.
   The affine determinant is nonzero: the signed constant
   \(-c_iw_i-c_jw_j\) in the remaining-pair equation is either a
   same-sign sum or an opposite-sign difference of the two
   distinct physical pivot roots. For pivots \(12,34,14,32\)
   it is respectively \(h,-h,-S,S\), where \(S=2x+h+k\).
   Thus (3) uses the occupied radical in the fresh price,
   and the **full** \(d\) in the true index length.

   Let \(\rho_F,\rho_O,\rho_P\) be the base-\(H\) logs of the
   outside-\(W\) radical sizes, \(\eta_{\rm out},\eta_W\) the
   logs of the two full \(d\)-parts, and
   \(\rho_{W,\rm occ}\le\eta_W\) the occupied radical on \(W\).
   The active loss from \(E_0\), including all menus, is at least
   \[
   s\rho_F+\alpha\rho_O+(\alpha/2)\rho_P+
   (\eta_{\rm out}-\rho_F-\rho_O-\rho_P)/3
   +\eta_W/3-s\rho_{W,\rm occ}\ \ge\ .08s.
   \]
   The active exponent is consequently at most
   \(.4253546667\ldots\); the singleton is at most
   \(.381128+.08\alpha=.4042266667\ldots\).
   Occupied flags are not counted as fresh a second time.

**True source and remaining receiver.** There are also two
geometric exceptions. For fixed \(u\), if all pair minors
are at most \(H^{1.10}\), fix \(v_i\) at a coordinate with
\(u_i\ge M\); two other coordinates of \(v\) are in actual
intervals of length \(O(yH^{1.10-.66+.0001})\), and the last
is determined by the true equation. The one-form count (3)
costs exponent \(.4250253333\ldots+2(.0001)(1/3+s)\).
Off this exception, \(W\gg H^{1.10}/y\), so (3)'s affine
index identity preceding the local inputs shows that
\(|g|\le H^{1.09}\), including zero, admits at most one index
per actual pivot pair for all large \(H\).

All displayed worst endpoints occur at \(b=.0669\);
with \(2s\cdot.0001\) and sufficiently small fixed errors,
every exceptional menu above is \(O(H^{.42577})\).
Choose the errors relative to the fixed macro exponent
\(a_0\) before taking \(V\) large. In each thick cell the
exceptional ordered triples have count \(O(R^2H^{.42577})\):
the first-pair cuts hold fixing each true first row, and
the third-row cuts hold fixing each eligible actual ordered
anchor pair. In particular those **original words** having
at least \(R^2H^{-.00004}\) such exceptional ordered anchor
pairs are a power-small fraction of the original cell.
Sum this subcount over the same actual cells, obtaining
\(O(H^{-.00010})\) times the original word mass on the good
event. On the bad event it is bounded by the original \(Q_B\).
Both assertions use the same \(H^{-1-.748}\,dH/X_B\);
there is no product of probabilities or new denominator.

The surviving triples have \(|g|>H^{1.09}\) and full
\(B\)-supported part of \(|g|\) less than \(H^{.114}\), since
\(\gcd(|g|,W)=b_0\gcd(|z_3|,|D_{ij}|)\) and
\(.012+.022+.08=.114\).
If the true macro-root source has mass at least \(H^{.81865}\),
its light cells contribute a power-small proportion, by
the actual tag budget \(H^{4(.34)\alpha+o(1)}\).
It therefore forces \(\gg H^{1.67051}\) remaining genuine
triples in the same physical cells. This lower bound on
the required receiver does not pay those triples.

The [balanced shared-Smith bounds](polylog-friable-energy-shared-smith-quotient-slices.md)
already use divisor cuts on a signed quotient. The new
bounds are for the sparse \(.34\)-tag cells: they use
the actual pivot residue budget and short pair, not the
balanced translated-plane count or a shared \(b_{uw}\) gate.
In particular the three concrete extension exponents above
beat the true thick-cell requirement here. The rank-two
bound of §5 does not cover these thick cells. The residual
large index, the general rank-three source, and S01 remain
open.

### Shared normalized indices and the index of an entire thick cell

Stay in exactly the thick, macro-root, small-mark cell of §6.
For the fixed true anchors \(u,v\) and their chosen cross pivot
write \(D=\Delta_{ij}/b_0\) with its sign, and \(z(w)=g(w)/b_0\).
For a fixed positive polynomial-height integer \(q\), put
\(Q=(q,|D|)\) and \(d=q/Q\). The number of true third rows with
\(q\mid z(w)\) has the uniform upper bound
\[
 V^\epsilon\left(
     H^{.381128}+
     H^{E_0+2s\cdot.0001}q^{-\alpha}\right),                    \tag{4}
\]
where the numerical constant-term exponent is taken at the
worst clock endpoint as in §6. There is no restriction on the
prime factors of \(q\), or on overlap between \(Q\) and \(d\).
The active exponent in (4) for \(q\ge H^{.012}\) is at most
\(.4254578667\ldots+2s\cdot.0001\), before the fixed good-event
and divisor-menu slack.

For each \(p^e\Vert Q\), use a normalized pivot three-minor
with a unit coefficient on one of the pivot variables, as in
the contraction argument in §6. It gives one homogeneous
linear congruence of the two true pivot cofactors modulo \(p^e\).
If the other coefficient is also a unit, both cofactors must
be units, by their true opposite-shore coprimality. Otherwise
let \(m\) be that coefficient's valuation truncated at \(e\).
The cofactor at the unit coefficient is forced to be divisible
by \(p^m\). If \(m\ge2\) the original squarefree class is empty.
For \(m=1\) divide that cofactor by \(p\), reducing the congruence
to modulus \(p^{e-1}\); where this modulus remains nontrivial,
both local coefficients and both stripped cofactor values
are units. The case \(e=1\) has no residual local congruence.

Collect these mandatory, pairwise disjoint contents as
\(F_i,F_j\), and put \(F=F_iF_j\). After stripping them the
two true quotients are still in \(A_B\), and the residual
modulus is \(Q/F\). The now unit equations fix either quotient
modulo the whole residual modulus given the other. The actual
cardinality and residue bounds give
\[
 V^\epsilon(U/F_i)^\alpha
 \left(1+(U/F_j)^\alpha(Q/F)^{-1/3}\right)
 \le V^\epsilon\bigl(U^\alpha+U^{2\alpha}Q^{-\alpha}\bigr).
\]
Thus there is no loss of half the pivot exponent from selecting
an orientation bank. Multiply back to recover the two physical
pivot values before counting the two remaining cofactors.

On those **same** pivot values the original integer index has
the form \(z(t)=z(0)\pm Dt\). Consistency modulo \(q\) leaves
one real \(t\)-class modulo \(d\), after division by \(Q\), or
else no row. This is true also at primes common to \(Q,d\).
The two remaining affines are the actual opposite pair from
§6, with nonzero determinant, and their fixed contents on
this class have product at most \(\operatorname{rad}(d)\).
Apply (3) to the actual interval of length \(O(1+H^{.32}/d)\),
using a singleton when it has bounded length. Its active term
is \(V^\epsilon H^{.32/3-2(.66-.0001)s}d^{-\alpha}\).
Only the two active terms retain the full \(q^{-\alpha}\);
the singleton terms are bounded by the first term of (4).
This is sequential counting with the pivots fixed, not a
product of independently chosen congruence events or flag prices.

Here are two consequences in the actual cell:
* For a fixed true \(w_0\) with \(z(w_0)\ne0\), enumerate the
  actual divisors of \(|z(w_0)|\) at subpower cost. The
  extensions sharing a normalized divisor \(q\ge H^{.012}\)
  are \(O(H^{.42549})\), with the same choice of small fixed
  error budgets. By §6, all but a power-small fraction of
  ordered anchor pairs have \(b_0<H^{.012}\), and the dependent
  triple exceptions are already thin. Thus all but
  \(O(R^3 H^{.42577})\) genuine ordered quadruples, with common
  ordered anchors, have
  \(\gcd(|g(w_0)|,|g(w)|)<H^{.024}\).
  Repeated rows are among the negligible exceptions. As in §6
  the original words with at least \(R^3 H^{-.00004}\) such
  exceptional ordered anchor triples are a power-small
  subcount, against the same \(H^{-1-.748}\,dH/X_B\);
  the bad-palette bound still uses the original \(Q_B\).
* Let \(\Lambda=\ker(c)\cap\mathbb Z^4\) and let \(\Gamma\) be
  the integer span of **all** the true cofactor rows in the
  chosen thick cell. Then
  \[
                         [\Lambda:\Gamma]<H^{.024}.             \tag{5}
  \]
  The rank is three by the whole-plane cap in §5.
  In an integral basis of the saturated \(\Lambda\), the index
  is the gcd of the three-row determinants, which are the
  literal signed \(g\)'s. Indeed the primitive exterior
  normal of that basis is the primitive signed \(c\).
  For any actual first row there exists a distinct actual
  second row with \(b_0<H^{.012}\), by §6's thin large-pair
  menu and the thick lower bound. For such a pair put
  \(J_\Gamma=[\Lambda:\Gamma]\). For every third row,
  \(J_\Gamma\mid g(w)=b_0z(w)\), including zero, so the
  **fixed** \(J_\Gamma/(J_\Gamma,b_0)\) divides all \(z(w)\).
  If \(J_\Gamma\ge H^{.024}\), this is a modulus at least
  \(H^{.012}\); (4) would bound the entire thick cell by its
  thin extension cap, which is impossible.

The [earlier balanced rough-overlap bound](polylog-friable-energy-rank-three-rough-overlap.md#3-four-true-cofactor-rows-at-the-same-label)
uses a rough shared divisor coprime to the complementary pair
content and a projected rank-three lattice count. The simultaneous
pivot and true-line charge here applies without those divisor
guards on the \(.34\) sparse chart. The entire-cell index in (5)
is not the index of an individual triple. Neither (4) nor (5)
bounds the size of a single rough part of \(g\), and the general
rank-three receiver and S01 remain open.

### A paired cofactor score cut on the same short line

With the hypotheses of §6, define the logarithmic score
\[
 {\cal D}(n)=\sum_{p\mid n} {\cal D}(p),\qquad
 {\cal D}(p)=\bigl(\log\log V-\tfrac23\log p\bigr)_+ .
\]
In any actual thick small-mark cell, the original words with
some opposite-shore cofactor pair satisfying
\[
                   {\cal D}(u_\ell)+{\cal D}(u_m)
                            \ge .025\log H                    \tag{6}
\]
have a power-small fraction of the true cell mass, with no
\(Q_B(H)\) gate. This pays the corresponding original positive
subcount in the same \(d\nu/X_B\). It does not force (6) in
general. The proof uses only the count of each **whole selected
true cell**, not a choice of a new window for each word.

For one of the four prescribed cross-shore pairs \(\ell,m\),
fix the actual values of the other two cofactors first. There
are at most \(V^\epsilon H^{.381128}\) choices at the worst
clock endpoint. The remaining pair varies on one true integer
parameter with slopes of magnitudes \(a_m,a_\ell\), over its
physical interval of length \(O(1+H^{.32})\). In particular
the pivot fixes this interval before any score is used. The
two forms are primitive on nonempty strict classes; their
opposite tag primes cannot divide the corresponding cofactors.
They are nonproportional because the signed pivot constant
from §6 is nonzero.

The two actual opposite cofactors are squarefree and coprime.
Order the primes of their product by decreasing
\({\cal D}(p)/\log p\) and take the first product \(d\) crossing
\(H^{.16}\). Thus \(H^{.16}\le d\le yH^{.16}\).
The prefix has at least the full product's score per unit log
height: this is the weighted average of a decreasing list,
with positive weights \(\log p\). Since the full product has
log height at most \(1.32\log H\), (6) gives
\[
               {\cal D}(d)\ge \frac{.16}{1.32}(.025)\log H
                            >.003\log H .                     \tag{7}
\]
All prime marks of \(d\) are present in the original \(B\).

Count the actual marker menu using the tilt of
[the single-root log-degree bound](polylog-friable-energy-annealed-initial-clock.md#an-explicit-single-root-log-degree-cut):
with \(\sigma=\alpha+.0001,\ \kappa=1.066\), its weighted
Rankin expectation at height \(Z\) is
\(Z^\sigma\exp(o(\log V))\). In the Euler sum the exponent
\(\sigma+2\kappa/3<1\) and the upper endpoint contributes
logarithmic power \(1-1.5(.0001)\). Markov and the physical
height-dyad union, at each fixed clock parameter, therefore
bound the menu in (7) by
\[
                    V^\epsilon H^{.16\alpha+.000016-.003198}
\]
on the same type of uniform palette event as earlier.
Use arbitrarily small fixed good-event slack relative to \(a_0\);
no random denominator is averaged into the Rankin count.

For a fixed \(d\), split its primes between the two physical
slots at divisor-many cost. The split imposes a **single**
class of the original parameter modulo \(d\), since the
corresponding opposite tag is a unit at each occupied prime.
Within this class the two fixed affine contents multiply to
\(d\): each marked prime appears exactly once, and a
further content prime would divide an opposite tag, which the
strict mask forbids. The nonzero fixed signed constant is
unchanged. Thus the short pair bound (3) counts this true
class by
\(V^\epsilon(1+H^{.0477946667+2s\cdot.0001}d^{-\alpha})\)
at the worst endpoint. The actual \(d\)-menu pays its own
flags once, and the factor \(d^{-\alpha}\) here comes from
the shorter index and the remaining fresh price. It is not
a second independent residue or flag choice.

Multiplying these actual menus gives active exponent at most
\(.425750\) and singleton exponent at most \(.424144\),
before arbitrarily small fixed slack. Both are strictly
below \(.42593\). Sum over the four actual choices of pair
within each thick cell. This compares the selected original
subcount directly with the genuine cell mass; on the bad
palette event charge it to the original \(Q_B\), as in §6.

For a finite check of the score predicates take
\(y=5003=(\log V)^{3/2}\), \(H=57854012382\), and the roots
\[
 (57742555847,\ 57754033307,\ 57816565607,\ 57828043067).
\]
Their prime triples are
\((2963,4349,4481),(2939,4409,4457),(2927,4373,4517),
(2833,4513,4523)\). They are pairwise coprime, with true
\(h=11477460,\ k=74009760\). All four roots meet the stated
macro-root cut; the descending \(.34\) tags each take the
two largest primes. The least sum of opposite cofactor scores
divided by \(\log H\) is \(>.02840\). The largest original
one-root score is \(<.02083\), the old collective score
divided by \(\log H\) is \(<.06791\), and the old asymmetric
score in any role is \(<.05967\), below their respective
thresholds \(.02575,\ .0748,\ .075\). This verifies that the
arithmetic score predicates differ; it does not assert a
thick cell, asymptotic coverage, or exclusion by other old
receivers. The general low-paired-score remainder and S01
remain open.

### A square \(B\)-rough part of the true index

Keep the same thick \(.34\)-tag cells, macro roots and real
ordered anchor pairs. On a surviving triple, use the same
opposite pivot \(W=|\Delta_{ij}|\gg H^{1.10}/y\) and its actual
integer line. On that very pivot,
\[
 r=(|g|,W)=b_0(|z_3|,|D_{ij}|)<H^{.034}.
\]
The full part of \(|g|\) supported on the actual \(B\) is
less than \(H^{.114}\) by the three residual tests above.
Write that full part as \(g_B\), and assume that the genuine
\(B\)-rough part \(|g|/g_B\) is a square. Write \(g=\delta n^2\)
with \(\delta\) signed squarefree and \(n>0\). Then
\(|\delta|\mid g_B\), including when the square root itself has
rough primes. The signed kernel menu is at most
\(H^{.114\alpha+o(1)}\) on the same good-palette stock bound.

Fix the two actual pivot cofactors, so \(g=g_0\pm Wt\),
with \(t\) the actual integer parameter. For a fixed
\(\delta\), put \(d_0=(|\delta|,W)\). There is nothing
unless \(d_0\mid g_0\). After dividing the congruence
\(\delta n^2\equiv g_0\bmod W\) by \(d_0\), the coefficient
\(\delta/d_0\) is a unit modulo \(M=W/d_0\). Let \(A\) be the
resulting right-hand side for \(n^2\bmod M\); then
\((A,M)=r/d_0\), since \((|g_0|,W)=r\) on this line.
For \(p^e\parallel M\), if \(v_p(A)=j<e\) a root needs even
\(j\) and has the form \(p^{j/2}u\); there are at most four
unit classes for \(u\bmod p^{e-j}\), including at \(p=2\).
These are progressions for \(n\) of period \(p^{e-j/2}\),
not individual roots modulo \(p^e\). The zero residue
gives one progression of period \(p^{\lceil e/2\rceil}\).
CRT therefore gives at most \(4^{\omega(W)}=H^{o(1)}\)
progressions of period at least
\[
 \frac{M}{\sqrt{(A,M)}}=\frac{W}{\sqrt{d_0r}}
              \ge \frac{W}{r}\gg H^{1.066}/y .
\]
The literal minor bound gives \(|g|\ll U^3/\min_i a_i
\ll H^{1.64}\), so the positive \(n\)-range has size
\(O(H^{.82})\). Each progression gives at most one \(n\),
and the resulting signed \(g\) recovers the real \(t\).
The residual already excludes \(g=0\).

The same two-pivot menu and the kernel menu give exponent
\(.381128+.114\alpha=.4140436\ldots\) at the worst clock
endpoint. Thus there are at most \(R^2H^{.4140436+o(1)}\)
such ordered triples in the cell. Original words with
at least \(R^2H^{-.00004}\) such genuine anchor pairs are a
power-small fraction of the same cell, by \(R\ge H^{.42593}\).
These are original words, not all words having one witness.
On good palettes sum in the original \(d\nu/X_B\); on bad
palettes charge the original \(Q_B/X_B\). The same estimate
can be intersected with the low-score remainder, without
claiming the rough-square condition is forced there.

For a finite separation from the original three index cuts,
take \(H=2^{36}\), \(\log V=320\), tags
\((4861,4871,4877,4889)\), and cofactor rows
\[
\begin{split}
 u&=(14101707,14089306,14072743,14054690),\\
 v&=(14135461,14106959,14089985,14055917),\\
 w&=(14106498,14080099,14085510,14053489).
\end{split}
\]
Use the union of the twelve actual root supports for \(B\).
These give squarefree strict words with the actual greedy
tags. At pivot \((1,4)\), \(W=457099211771\),
\(|g|=1033870038436>H^{1.09}\), \(b_0=1\) and
\((|z_3|,|D_{14}|)=1\); the full \(B\)-part is \(4<H^{.08}\)
and the rough part is \(508397^2\).
This checks the index predicates only, not thickness, anchor
density, low score or asymptotic coverage. The general rough
index branch and S01 remain open.

### Mixed marks on a true same-pivot step

Keep the actual thick macro-root cell and good-palette basis of §6.
Fix one of the four opposite-shore pivot types \(i,j\). Two distinct
rows with the same actual pivot values have remaining cofactors
\((x,z)\), \((x',z')\) with
\[
       x'-x=a_m t,\qquad z'-z=\pm a_\ell t,\qquad t\ne0 .
\]
Here \(a_\ell,a_m\) are the cell's actual opposite tags. Write
\(|t|_B\) for the full prime-power part supported on the actual \(B\)
and set \(D=(x,x')(z,z')\). The two factors of \(D\) are coprime,
squarefree, and divide \(t\): the moving cofactors are units at the
opposite tags and a true opposite pair is primitive.

Mark the actual ordered pair if
\[
                      |t|_B\ge H^{.12},\qquad D\ge H^{.003}.
\]
Choose a true prefix of \(D\) in \([H^{.003},yH^{.003}]\), then
extend it by prime factors of the same actual \(|t|_B\) to a divisor
\(q\) in \([H^{.12},yH^{.12}]\). The extension can use powers.
We pay the whole \(B\)-supported prime-power menu via the same
full-power Rankin bound, at \(H^{.12\alpha+o(1)}\).
For each \(q\) specify \(d_x=(x,\operatorname{rad}q)\) and
\(d_z=(z,\operatorname{rad}q)\) at divisor cost. These are the
actual occupied parts, not independent new labels. They are
coprime, are unchanged at the second row, and satisfy
\(d_xd_z\ge H^{.003}\) by the retained prefix.

The two actual quotients \(x/d_x,x'/d_x\) are units modulo
\(a_mq/d_x\). At \(p\mid a_m\) this follows from the opposite
tag condition. At \(p\mid q\) they are either already units,
or the one actual squarefree copy in each root was stripped,
also when a power remains in the modulus. Count the first
quotient and then its true unit class at height \(U/d_x\),
using the arbitrary-modulus bound in
[the same-palette pair estimate](polylog-friable-energy-smooth-gap-pairs.md#arbitrary-moduli-and-two-physical-axes-on-one-modulus).
This costs
\[
 V^\epsilon\left((U/d_x)^\alpha+
                 (U/d_x)^{2\alpha}(a_mq/d_x)^{-1/3}\right).
\]
Recovery of the actual first pair fixes \(t/q\); the remaining
stripped pair has one exact nonzero difference
\(\pm a_\ell(q/d_z)(t/q)\) and costs
\(V^\epsilon(U/d_z)^{c_2}\). The ordinary row cap follows
by stripping the actual gcd (a divisor of the nonzero shift)
and using the two-form bound at the shorter height. These
are sequential positive counts, not independent residue events.

In the active term the \(q\)-menu converts \(q^{-1/3}\) to
\(q^{-s}\), and \(d_x^{1/3-2\alpha}=d_x^{-c_2}\), so the
total improvement is \(.12s+.003c_2=.0060844\ldots\) at the
worst clock endpoint. The singleton term has exponent at most
\(.66(\alpha+c_2)+.12\alpha=.38634\ldots\).
The first hidden pair now fixes the actual nonzero constant for
the two common pivot cofactors (the original \(h\) or \(S\), up
to sign). Apply (3) once to that true opposite pair. Allowing
the conservative macro-root correction \(2s\cdot.0001\) in each
two-form budget, the ordered marked pairs in the cell have exponent
at most \(.470650774\ldots\), before the arbitrarily small fixed
uniform-event and divisor slack. The numerical budget is worst at
\(b=.0669\).

Consequently the original rows having at least \(H^{.04477}\)
**actual marked partners on their own true pivot line** have
count at most \(H^{.425880774\ldots+o(1)}\) in the cell.
Take the finite union over opposite pivot types. This is a
power-small fraction of the original \(R\ge H^{.42593}\)
words on the good event. Integrate in the same
\(d\nu(H)/X_B\); on a bad palette only the original positive
subsource, bounded by \(Q_B\), is charged. No \(Q\) gate is
imposed. Fix the error relative to the macro exponent before
taking \(V\) large.

With the same incidence budget the two features cost separately
\(.12s=.005352\) and \(.003\alpha=.0008662\ldots\) (even
using the full occupied-only saving). Neither pays the required
\(.005985333\ldots\) before macro corrections. The marked step
is between two actual rows, not a modulus on one original
\(h\) or \(S\), or a divisor of an individual signed index. Its
gcds are across two rows, not among the four roots of one word.
The unrestricted large-pair-content count above, even with
content \(H^{.12}\), does not give the same-line partner bound
at \(H^{.04477}\). No high marked degree is forced. The complementary
same-line source, the general rank-three fibre, and S01 remain open.

### Fixed-anchor sharpening of the same-pivot mark

The preceding incidence bound remains valid, but fixing the first
actual row before choosing the divisor proves a stronger conclusion.
On the uniform good-palette basis of §6, for **each** actual row
on **each** true pivot line, the number of actual other rows with
\(|t|_B\ge H^{.12}\) is at most \(H^{.04246}\), for sufficiently
large \(V\). Thus the preceding mixed-mark source requiring
\(H^{.04477}\) marked partners is **empty on the good event**,
not merely a power-small fraction. This concerns the same actual
stock \(B\) and original \(X_B\).

Fix the true anchor \((x,z)\). For an actual partner take the exact
\(d_x=(x,x')\), \(d_z=(z,z')\), \(D=d_xd_z\) as above.
These choices come from the fixed divisor menu of \(xz\).
If \(D\le H^{.12}\), start with **all** of \(D\), not a prefix
of its occupied part, and extend within the full supported part
of the actual \(|t|\) to \(D\mid q\mid |t|_B\) with
\(H^{.12}\le q\le yH^{.12}\). For this fixed \(D\), only
\(q/D\) is enumerated. This is a full \(B\)-supported factor,
possibly with powers, with
\(V^\epsilon(H^{.12}/D)^\alpha\) choices by the same-palette
Rankin bound. There is no unit assumption on \(q/D\) relative
to \(D\).

On \(t=qj\) the forms \(x+a_mqj,\ z\pm a_\ell qj\) have exact
fixed contents \(d_x,d_z\). For instance
\((x,a_mq)=(x,q)=d_x\): the opposite tag is a unit at \(x\);
every prime common to \(x,q\) must divide the actual \(x'\);
and \(d_x\mid q\). Squarefreeness removes precisely one copy.
The other slot is identical, including at remaining prime
powers. After division the forms are nonproportional, by
the true nonzero line constant, with actual heights at least
\(M/d_x,M/d_z\). Their index length is \(O(1+H^{.32}/q)\).
Thus (3), on the same palette, bounds the fixed \(q,D\) count by
\[
       V^\epsilon\bigl(1+
            H^{.047803587\ldots}q^{-1/3}D^s\bigr)
\]
at \(b=.0669\), including the macro-root allowance. Summing
over \(q/D\) and the divisor menu gives the singleton exponent
\(.12\alpha=.034648\ldots\); the active exponent is at most
\(.047803587\ldots-.12s=.042451587\ldots\), since the remaining
factor is \(D^{s-\alpha}\le1\). If \(D>H^{.12}\), take \(q=D\)
fixed in its anchor divisor menu. The same bound has active
factor \(H^{.047803587\ldots}D^{-\alpha}\) and no quotient-menu
cost. The exponent bounds are worst at \(b=.0669\). All small
uniform-event errors can be fixed within the stated margin.

For each fixed opposite pivot type in a thick cell, lines of size
below \(H^{.04477}\) contain at most \(H^{.425898+o(1)}\)
original rows. On every other line, almost all actual partners
of every anchor therefore satisfy \(|t|_B<H^{.12}\).
The bad-palette contribution still uses only the original
positive source and the original reciprocal \(1/X_B\).
The low-\(|t|_B\) complementary count, the general rank-three
fibre, and S01 remain open.
