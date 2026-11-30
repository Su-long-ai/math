# The actual diagonal-center norm and its top surviving gcd band

Two more exact subcounts of the true folded fourth problem
are below the benchmark: the whole homogeneous
**diagonal-center** norm (not the prior diagonal-defect
resonance), and the entire largest permissible common
gcd band of the two diagonal centers. Neither subcount
requires that a small menu of the actual gaps or of the
defect \(E\) was supplied.

Use the [true rectangle notation](true-rectangle-discriminant-pivots.md):
\(a,b,c,d\) are the real roots,
\[
 A=a+d,\quad B=b+c,\quad s=d-a,\quad t=b-c,\quad
 w=A-B\ne0 .
\]
Assume \(s,t\ne0\), as in the true all-distinct sector.
All roots lie on a common nonzero real-sign piece.
Take \(f(x)=x^3+kx\) and
\(\Phi_k(v)=v^3+4kv\).
The actual score and matching give
\[
 \begin{split}
 D&=f(a)+f(d)-f(b)-f(c),\\
 3 A s^2-3 B t^2&=4D-\Phi_k(A)+\Phi_k(B)=:N,\\
 &\hspace{2cm} pq\mid A-B,\quad
     s\equiv-t\pmod p,\quad s\equiv t\pmod q .
 \end{split}                                                \tag{1}
\]
The identity is exact. Its homogeneous condition is not
\(E=s^2-t^2+wB=0\) from the
[earlier diagonal resonance](true-rectangle-nonzero-diagonal-defect-window.md).

## 1. The full true homogeneous norm sector

If \(N=0\), then \(As^2=Bt^2\). Since \(A,B\) have a common
nonzero sign, write
\[
                   A=g I^2,\qquad B=g J^2
\]
with signed nonzero \(g\) and positive coprime \(I,J\).
The exact equality forces
\(|s|=J\,C,\ |t|=I\,C\) for some positive integer \(C\).
Choose one whole actual positive diagonal \(a,d\),
fixing \(A,s\) in \(O(n^2)\) ways.
Then \(I^2\mid |A|\) and \(J\mid |s|\) allow only
divisor-many choices. This fixes \(g,B,C,|t|\)
and at most two orientations for the other actual
diagonal. After all roots are specified, attach
\(p,q\) from the true nonzero gap labels (or from
the actual nonzero \(w\)). The raw homogeneous
rectangle count is therefore \(O(M^\eta n^2)\),
independently of whether the actual \(D\) was fixed.

At its exact score \(D\), the other square in the
same bank costs \(O(M^\eta W)\) by one exposed actual
native chord and a binary score completion, with
\(W\ll M^\eta n^2/(P^2Q)\).
Consequently this homogeneous subcount of the
folded fourth count is \(O(M^\eta n^4/(P^2Q))\).
Relative to \(B_4=n^{6+2\delta}/(P^5Q^4)\) its ratio
is at most \(M^\eta P^3Q^3/n^{2+2\delta}\), a fixed
power saving in the intended small-parameter window.
This proof is valid with both real root signs.

## 2. The top actual common-gcd band when \(N\ne0\)

Fix a named bank \(p,q,i,j\) and a nonzero \(D\)
given by the other two true native chords.
Let \(g=\gcd(|A|,|B|)>0\), and write \(A=g I,B=g J\),
where \(I,J\) now have the same nonzero real sign.
Then \(g\mid4D\) by (1), a divisor menu after the
actual score is pinned. In addition, for genuine
distinct derivative rows at the native \(q>3\),
\(q\nmid B\), as the derivative difference is
\(3(b^2-c^2)\bmod q\). Hence \(q\) is a unit on
\(A,B,g\), and \(I\equiv J\bmod q\).
If the known own \(p\)-rows also have distinct
derivatives at \(p>3\), the same argument gives
\(I\equiv J\bmod pq\). The unit conclusions are
about the true roots, not just a formal modulus fact.

Let \(L\) be a cap on the actual size
\(\max(|A|,|B|)/g\). The integers \(I,J\) are
different because \(w\ne0\). Under the native
\(q\)-unit condition there are \(O(L^2/Q)\) pairs
once \(L\gg Q\), and none below the actual \(q\)
(up to interval endpoint constants). Indeed for
each \(I\), the choices for \(J-I\ne0\) are
bounded by the number of nonzero multiples of
\(q\) of size \(O(L)\). There is no diagonal
\(O(L)\) term. In the two-unit case replace
this by \(O(L^2/(P Q))\) and the corresponding
empty range below the actual \(pq\).

For each such pair and \(g\mid4D\), the exact
\(A,B\) are known. Equation (1) is the nonzero
binary quadratic norm
\[
                      3 A s^2-3 B t^2=N\ne0
\]
at polynomial height. The uniform nonzero binary
norm divisor bound gives \(O(M^\eta)\) true
\((s,t)\); split norms can be factored directly.
The four actual roots are then fixed. This use of
\(N\ne0\) does not attempt to apply the binary
norm bound to \(N=0\); that independent sector was
counted globally in §1.

Summing the two pinned chord choices over all
actual banks costs at most \(O(M^\eta n^4/(P Q))\)
because there are \(O(P^3Q)\) banks with true
individual cap \(W\). It follows that:

* The full native top gcd band
  \(\max(|A|,|B|)/g\le Q n^\xi\) costs
  \(O(M^\eta n^{4+2\xi}/P)\).
  This is smaller than \(B_4\) when
  \(2\xi+4a+4\beta<2\delta\) by a fixed margin.
* If both axes have distinct derivative rows,
  the full top band
  \(\max(|A|,|B|)/g\le P Q n^\xi\) costs
  \(O(M^\eta n^{4+2\xi})\).
  This is smaller than \(B_4\) when
  \(2\xi+5a+4\beta<2\delta\) by a fixed margin.

These are genuine bands adjacent to the smallest
possible reduced center height: the true congruence
prevents a smaller ratio window except \(I=J\),
which is the already separate \(w=0\) branch.
They are different from the earlier high gcd of
two native **ordinary chord lengths**.
No large diagonal-center gcd is claimed for a
generic square. These are positive exact folded
subcounts, not pointwise signed distinct-alias
estimates.

## 3. Genuine pure-cube fixtures for both branches

For the homogeneous case take
\(p=7,\ q=11,\ g=5084,\ I=1,\ J=34\),
\(A=gI^2,\ B=gJ^2\), and use
\((s,t)=(JT,IT)\) for \(T=146,104\).
The resulting two ordered squares are
\[
 (60,2938625,2938479,5024),\qquad
 (774,2938604,2938500,4310).
\]
All eight actual roots are positive and distinct.
The real own \(p\)-rows are 4 and 5, the four
native \(q\)-derivatives are \(9,5,4,1\), and
all actual contacts have exact depth one on both
axes. Both exact scores are
\(-50\,749\,309\,350\,134\,897\,040\).
Their two diagonal defects \(E\) are nonzero,
their actual opposite-gap resultants differ,
and their squared defects differ. Their whole
ordinary defect is zero because both centers are
the same, so this fixture does not witness the
original primitive eight-root residual after
its separate whole ordinary-defect prune.

For the nonhomogeneous two-unit gcd band, keep
\(p=7,q=11\) and take
\[
 (a,b,c,d)=(5158,69,65,5294),\qquad A=10452,\ B=134 .
\]
Here \(g=134\), the reduced center pair is
\((78,1)\), adjacent to \(pq=77\), and \(w=77g\).
The actual \(N\ne0\), derivative rows are distinct
units, and both actual depths are one. It is a
single true tagged square, not a paired-energy lower.
Both fixtures use fixed primes and certify
nonemptiness and the exact algebra only.

[Exact regression](../experiments/true_rectangle_diagonal_center_norm_checks.py)
tests the actual score, norm, valuations, and the
gcd band for these fixtures.

## 4. True nonzero center-norm windows and exact menus

The nonzero value \(N\) itself is a useful real label, with
\(pq\mid N\): the centers coincide modulo both axes and
\(s^2\equiv t^2\) there. In fact any fixed \(N\), or a menu
of at most \(J\) actual \(N\)-values supplied after one
whole genuine positive diagonal \(a,d\), costs
\(O(M^\eta J n^2)\) raw squares. Expose \(a,d\) to know
\(A,s\); then
\[
                         B t^2=As^2-N/3.
\]
If \(N\notin3\mathbb Z\) there are no lifts. If the right
side is zero there are no lifts with \(B,t\ne0\).
Otherwise \(B\) is a signed divisor of that exact
polynomial-height nonzero integer; then \(t\) and both
remaining roots have only boundedly many choices per
divisor. Attach the actual prime labels from nonzero
\(w\) after the roots. This is not a menu depending
on an unexposed opposite folded square.

Thus the full genuine window \(0<|N|\le K P Q\) costs
\(O(M^\eta K n^4/P)\) folded fourth tuples after the
independent partner cap \(W\). Its ratio to \(B_4\) is
at most \(M^\eta K P^4Q^4/n^{2+2\delta}\), so the window
is negligible if \(\log_n K+4a+4\beta<2\delta\) with
a fixed margin. The homogeneous point \(N=0\)
was already included in §1.

There is also a divisor-size completion for each
**jointly fixed** actual \(D,N\ne0\). Indeed
\(\Phi_k(A)-\Phi_k(B)=4D-N\). If the right side is
nonzero, \(w=A-B\) is one of its signed divisors, and
the residual quadratic in \(B\), at this fixed
nonzero \(w\), gives at most two center choices.
If \(4D=N\), \(w\ne0\) forces
\[
                        A^2+AB+B^2=-4k.
\]
The left side is positive definite. It has no
nonzero actual centers when \(k\ge0\), and at
\(k<0\) its fixed nonzero level has divisor-many
solutions by the binary norm bound (also for
polynomial-height \(k\)). On a common outer
monotone piece one can instead use that
\(\Phi_k\) is strictly monotone on the doubled
root interval. For each actual \(A,B\) in either
case, (1) now uses \(N\ne0\) and gives divisor-many
true \(s,t\). Consequently a genuine \(J\)-menu in
\(N\) after the two pinned native chord scores
is a separate valid completion at total
\(O(M^\eta J n^4/(P Q))\). No generic concentration
of \(N\) on such a menu is inferred.
