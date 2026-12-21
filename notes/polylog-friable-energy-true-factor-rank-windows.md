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
