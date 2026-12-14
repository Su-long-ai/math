# Every full positive source can name its own true plane curve

**Proved receiver on the original equality, not an inverse theorem.**
Unlike the [mixed-head dyad bound](original-dyad-curve-resultant.md),
the four observed roots here are all on the **positive side** and
the two readings are the polar coordinates of the actual
source-to-target matching. Unlike the
[single-section graph](../checkpoints/original-single-secant-source-weighted-surfaces.md)
we allow every bounded-degree curve, not just the appropriate
straight sections. The price is a graph bound: it reaches the
fifth scale by absorption if the tests cover a subpower fraction
of the stock.

## 1. Statement

Use depressed roots \(X=3aA+b\) for
\(f(t)=at^3+bt^2+c_0t+d\). Put \(c=3ac_0-b^2\), \(g(x)=x^3+3cx\). Thus
\(g(3at+b)=27a^2 f(t)+\mathrm{constant}\).
Take \(n=|A|\) and \(\lesssim\) to allow
\(O_{f,r,\epsilon}((2M)^\epsilon)\) for every \(\epsilon>0\).
Use the full ordered count \(T=T_8(A)\) and write
\[
        F(Y)=\sum_{i=1}^4 g(Y_i),\qquad F_3(Y)=\sum_iY_i^3 .
\]
Once \(P\in X^4\) is known choose any nonzero complex polynomial
\(R_P\) of degree at most \(r\), even with no coefficient height
bound. Count actual pairs \(P,Y\) with
\[
 \begin{split}
 F(P)&=F(Y),\\
 R_P(L_P(Y),Q_P(Y))&=0,\qquad
 L_P(Y)=\sum_i (P_i^2+c)Y_i,\qquad
 Q_P(Y)=\sum_i P_iY_i^2-\sum_i(P_i^2-c)Y_i .
 \end{split}                                                        \tag{1}
\]
The number \(W\) of passing ordered pairs satisfies
\[
               \boxed{\quad W\lesssim n^{5/2}\sqrt T .\quad}          \tag{2}
\]
One may choose a permutation of the matching per source at
a bounded factor. More generally one may take independent
real constant offsets in \(L_P\) and arbitrary real linear and constant
terms in \(Q_P\): only their displayed top parts will matter.
In particular the true polar readings
\(\sum_i(3P_i^2+3c)(Y_i-P_i),\ \sum_i(Y_i-P_i)^3\)
are included, since on score equality they are
\(3L_P(Y)-\sum_i(3P_i^2+3c)P_i\) and
\(3c\sum_i P_i-3Q_P(Y)\).

The last assertion about offsets always refers to the same
coordinate presentation per source. A menu of \(J\) curves per
source costs at most \(J\) times (2), without claiming a gain
for overlapping tests. There is no hypothesis of near-sixth
energy or affine normalization.

## 2. The open condition on one source

A common reflection if necessary and removal of \(O_f(1)\) roots
lets us use positive roots on the increasing tail with \(g(x)>0\).
A fixed removed root in any slot costs at most \(n^3 T_4\)
by the supremum and the fourth moment; \(T_4\lesssim n^2\)
by the nonzero-difference divisor bound. It also costs
\(O(\sqrt{T_6 T_8})\lesssim n^2\sqrt T\) by Cauchy. We use
the latter bound whenever \(T<n^5\).

All vector products and powers within determinant rows below
are coordinatewise, and \({\bf1}\) denotes the all-ones row.
For generic \(P\) there are six simple points \(v\) in
\(\mathbb P^3_{\mathbb C}\) solving
\[
       F_3(v)=0,\quad (P^2+c{\bf1})\cdot v=0,\quad
                         P\cdot v^2=0.                               \tag{3}
\]
They are nonreal by positivity of the \(P_i\). The rows
\(v^2,Pv,P^2+c{\bf1}\) are independent at each. This is the
[infinity configuration of the true sextic](original-true-vector-sextic.md#1-witness-for-a-nonempty-open-set-of-sources).
We require one additional open condition. Define two homogeneous
cubics in a possible other source \(Z\):
\[
 J_{v,1}(Z)=\det(v^2,Pv,Zv,Z^2),\qquad
 J_{v,2}(Z)=\det(v^2,P^2+c{\bf1},Zv,Z^2).
\]
For each distinct pair \(v,w\) of the six points, and each
\(i=1,2\), require
\[
             F_3(Z)=J_{v,i}(Z)=J_{w,i}(Z)=0                         \tag{4}
\]
to have no common zero on \(Z_4=2Z_1+3Z_2+5Z_3\) in
\(\mathbb P^3\). In particular (4) cuts at most a finite set in
\(\mathbb P^3\): every positive-dimensional projective set
meets a plane.

Here is an exact small certificate of nonemptiness, with the
same split instances as for (3):
\[
 \begin{array}{c|r|c|c}
 c&p&P&\text{pairs times types checked}\\ \hline
 0&307&(144,300,101,291)&30\\
 1&151&(39,72,38,19)&30
 \end{array}
\]
In both instances substitute the displayed plane in (4).
The three ternary cubics times all 15 monomials of degree four
span **all 36** monomials of degree seven: the integral modular
rank check is given in the [certificate script](../experiments/original_source_curve_jet.py).
Thus there is no common point even over the algebraic closure.
This does not infer geometric emptiness from a finite-field
point count. Each simple point of (3) lifts in its affine chart,
and every rank witness persists in characteristic zero.
For \(c\ne0\) scale \(P\) from the \(c=1\) example by
\(\sqrt c\) over the algebraic closure. All conditions change
only by nonzero row scalings. Openness follows on the split
finite cover of the simple-six locus, or by multiplying nonzero
minors in the corresponding affine charts and descending over
the finitely many labels. Hence the bad sources lie inside a
proper bounded-degree algebraic set and there are \(O_f(n^3)\)
on the grid. Each has at most \(\lesssim n^2\) true targets:
fix two and use the nonzero binary-sum divisor bound for the
remaining pair. Thus their contribution satisfies
\[
   W_{\rm bad}\lesssim \min(T,n^5)\lesssim n^{5/2}\sqrt T .
\]

## 3. A common real surface forces two independent jet tests

Fix a good \(P\), write \(D=F(P)\), and put \(V=\{F(Y)=D\}\).
This threefold is irreducible since its leading form is a smooth
projective cubic and hence irreducible. All fibres of
\((L_P,Q_P)\) on \(V\) have dimension at most one: at infinity
their projective closures are contained in (3). In particular
the map is dominant. A nonconstant test in (1) therefore selects
a union of surfaces of uniformly bounded total degree.
A nonzero constant test is empty.

Let \(Z\) be another good source of the same score. Suppose
the two tests have a common irreducible surface component
\(U\) over \(\mathbb C\), invariant under complex conjugation.
Necessarily the image of \(U\) under \((L_P,Q_P)\) has
irreducible curve closure \(\Gamma\). We explain the two
first-order tests on \(Z\). Write \(l,q\) for the two affine
coordinates on \(\Gamma\).

Work at a generic smooth point of \(\Gamma\), with local
parameter \(\xi=l\) if \(l\) is nonconstant and \(\xi=q\)
otherwise. Characteristic zero allows this choice off finitely
many points. For a direction \(v\) of a moving curve component
in the fibre inside \(U\), use a linear normalization
\(b\cdot v=1\) and \(s=b\cdot Y\). There is an expansion
\[
                Y=s v+B(\xi)+s^{-1}C(\xi)+O(s^{-2}).                \tag{5}
\]
Indeed set \(Y=sY_0\) and divide the three equations for
\(F,L_P,Q_P\) by \(s^3,s,s^2\), respectively. At \(s^{-1}=0\),
together with \(b\cdot Y_0=1\), these have invertible Jacobian
by (3). The implicit function theorem gives a unique branch
at each direction, depending analytically on \((s^{-1},\xi)\).
At least one of these branches lies in \(U\) over a varying
open part of \(\Gamma\): generic fibres inside \(U\) have
dimension one, each projective curve meets infinity and there
are just six possible labels. Equivalently one may take the
generic fibre over \(\mathbb C(\Gamma)\); the same simple
sections there give the unique formal branches. Conjugating
\(U\) gives another such label \(w=\bar v\ne v\), of the same
type of variation. We do **not** need geometric irreducibility
of the sextic fibres.

If \(l\) varies, differentiating the first correction in (5)
with respect to \(l\) gives
\[
   v^2\cdot B_l=Pv\cdot B_l=0,\quad (P^2+c{\bf1})\cdot B_l=1.
\]
Thus \(v,B_l\) span the kernel of the two rows \(v^2,Pv\).
If \(l\) is constant, then \(B\) is constant by the invertible
linear system for the first correction, and
\[
    v^2\cdot C_q=(P^2+c{\bf1})\cdot C_q=0,\quad
                              2Pv\cdot C_q=1.
\]
Now \(v,C_q\) span the kernel of \(v^2,P^2+c{\bf1}\).

Since \((L_Z,Q_Z)\) maps \(U\) into a curve, its two-by-two
Jacobian in \((s,\xi)\) vanishes. In the first case the
coefficient of \(2s\), and in the second the coefficient of
\(2s^0\), is
\[
    ((Z^2+c{\bf1})\cdot v)(Zv\cdot B_*)
    -((Z^2+c{\bf1})\cdot B_*)(Zv\cdot v),
\]
where \(B_*=B_l\) or \(C_q\), respectively. It follows that
\[
  \widetilde J_{v,i}(Z)=0,\qquad \widetilde J_{w,i}(Z)=0,                \tag{6}
\]
where \(\widetilde J\) uses \(Z^2+c{\bf1}\) in place of \(Z^2\)
in the last row of \(J\). This needs no division by
\(L_Z(v)\) or any leading coefficient of the second map.

The three equations (6) and \(F(Z)=D\) have leading forms (4).
By the plane certificate their affine common zeros have dimension
at most one: a projective closure of dimension at least two would
meet infinity in dimension at least one. They have bounded degree.
An affine curve of bounded degree contributes \(O(n)\) grid
points by projection onto one nonconstant coordinate and Bézout,
component by component. Taking all pairs of directions and both
types, there are **only \(O(n)\) such \(Z\) for each \(P\)**,
independently of the selected curves.

If a common irreducible surface is *not* conjugation invariant,
its real points lie in its intersection with the distinct conjugate,
a set of dimension at most one and bounded degree. Every other
intersection of the two tests without a shared surface is also
at most one-dimensional. Hence, except for \(O(n)\) other sources
per good \(P\), the tests share \(O_r(n)\) actual targets.

## 4. Sum the original graph

For each integer score \(D\) let \(m_D\) be its full number of
source words and \(W_D\) the number of passing edges from good
sources at that score. Cauchy on the target degrees, then the
preceding pair bound, gives
\[
    W_D^2/m_D
       \le\sum_{P,Z}\#(N(P)\cap N(Z))
       \ll_r n m_D^2+nW_D\ll_r n m_D^2 .
\]
Indeed for each \(P\) there are \(O(n)\) exceptional partners,
each costing at most \(|N(P)|\). Summing over nonempty scores
and using \(\sum m_D\le n^4,\ \sum m_D^2\le T\) gives (2).
This avoids an assumption that an individual arbitrary surface
has only \(O(n)\) integer points.

## 5. A prime-adaptive corollary

Let \(j=\binom{r+2}2\), and average over any bank of \(m\)
distinct primes. At each prime, and for **each full source**,
allow a new nonzero polynomial of degree at most \(r\) on the
two literal polar readings of the indicated matching modulo that
prime. Testing the original integer-balanced words, the average
captured count satisfies
\[
                    \lesssim n^{5/2}\sqrt T+T\,m^{-1/j}.             \tag{7}
\]
Use the [greedy determinant argument](../checkpoints/original-true-adjacent-curve-menu.md#3-the-moving-prime-version)
per source, with \(K_P\) its maximum **true** rational hyperplane
count in the \(j\) monomial features. We proved exactly the
aggregate bound \(\sum_P K_P\lesssim n^{5/2}\sqrt T\) since
all curves can be chosen independently. The determinant heights
are polynomial for the displayed integral coordinates. Sum the
bank error over the \(T\) true words. This does not presume a
prime-adaptive integer lift of a modular curve.

Thus under a fixed excess \(T\ge n^{5+\delta}\),
\(M\le n^{O(1)}\), at a typical prime \(p\asymp n\) even
arbitrarily source-adaptive bounded-degree plane tests capture
at most \(n^{-\min(\delta/2,1/j)+o(1)}\) of the full stock.
Bounded phase weights are allowed when the comparison is to
\(T\); it is not automatically true with a smaller denominator
such as a marked subinventory. The result supplies no inverse
forcing a test and is not the unrestricted fifth-scale theorem.
