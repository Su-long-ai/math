# The actual two-name norm pays every adaptive hyperplane with a zero signed coefficient

**Unrestricted cubic eighth moment OPEN.** This removes the entire zero-coefficient hyperplane subcase from the [arbitrary adaptive projected-wire problem](https://github.com/Su-long-ai/math/blob/dab5b6a35ad3d45181230ba8d784f115e45edec3/notes/support-arbitrary-hyperplane-projected-wire-price.md) for **every** fixed positive excess, without a fixed direction or height. Most other adaptive hyperplanes (all four coefficients nonzero) are still only excluded above the [\(1/7\) threshold](https://github.com/Su-long-ai/math/blob/85ac35e3d02a3d5ca1a9574822208a1c42524e34/notes/support-arbitrary-hyperplane-surface-incidence-price.md) by the current argument; §4 gives an additional all-active rejection conditional on their real primitive coefficient ratios.

Use the same original exact cubic score \(C\ne0\), \(T=\sum_Cm_C^2\ge n^{5+\delta}\), score-injective signed physical dictionary, true opposite count \(m_C\), and \(L=M^{o(1)}\). Assume a \(Tn^{-o(1)}\) stock is assigned to at most \(J=n^{o(1)}\) actual hyperplanes per \(C\) whose signed normal has a zero coefficient. The same result allows sufficiently small positive \(J\)-exponent relative to \(\delta\). Support at most two is already paid by one physically exposed raw and the binary divisor readout, so assume exactly three nonzero coefficients. By a fixed pigeonhole choose an active physical head \(x\), and permute the other signed slots \(P=(u,v,z)\) so that \(z\) is genuinely inactive. In the notation of the original wire proof the normalized projected direction is \((a,b,0)\) with \(a,b\ne0\); over this direction a true label \((C,c,e)\) assigns the hyperplane
\[
                            c x+a u+b v=e,\qquad c\ne0.
\]
The two genuine complement profile coordinates are
\(K=f(u)+f(v)+f(z)\), \(s=au+bv\). The opposite original mass is never normalized by the number of projected directions.

## 1. The true two-name arithmetic controls the heavy profiles

Fix one projected \((a,b,0)\), not a palette of such directions. At any \((K,s,z)\) there are at most three private actual ordered \((u,v)\): the exact binary score and exact linear form reduce to a nonconstant degree-\(\le3\) polynomial in one raw. The only identically constant case has \(a=b,\ s=0\), hence the already-removed literal opposite-signed cancellation \(u+v=0\). Thus, writing \(r(K,s)\) for the distinct actual complementary triples in that profile, the number of ordered pairs from the same profile with **different true names \(z,z'\)** is at least \(r(K,s)^2-3r(K,s)\). In particular it is at least half \(r(K,s)^2\) if \(r(K,s)\ge6\).

The global number of these different-name pairs is \(O(Ln^2)\) for this fixed projected direction. Indeed set
\[
 h=u-u',\quad k=v-v',\quad t=f(z')-f(z)\ne0, \quad
 S=u+u',\quad T_1=v+v'.
\]
They obey \(a h+b k=0\), so both gaps are nonzero and \((h,k)=d(h_0,k_0)\) with the primitive fixed signed integral slope vector. The exact cubic difference makes \(d\mid t\). Thus for fixed *actual two names* \(z,z'\), only \(L\) exact gap vectors are possible. The midpoint equation is
\[
 3h S^2+3k T_1^2=4t-h(h^2+4\kappa)-k(k^2+4\kappa).                 \tag{1}
\]
At nonzero right side each gap vector yields \(L\) genuine midpoint pairs by the elementary fixed binary norm/divisor argument, uniform in the discriminant. Summing over \(z,z'\) costs \(Ln^2\).

For \((1)\)'s zero right side, do **not** invoke an unrelated weighted zero-norm trim on the old eight-root product. Instead expose the actual ordered \(u,u'\), at cost \(O(n^2)\). The origin slope reads \(k\); then \(T_1^2\) is fixed by \(S,h,k\) and hence gives at most two actual lower pairs. Their true \(t=f(u)-f(u')+f(v)-f(v')\ne0\) now reads the distinct true \(z,z'\) by the original cubic binary-difference divisor estimate. Thus the entire zero-norm portion has the same \(Ln^2\) count, even though a fixed zero-norm gap pair could have a long midpoint family. We have proved the true, uniform bound
\[
                    \sum_{K,s:\ r(K,s)\ge6}r(K,s)^2\ll Ln^2.        \tag{2}
\]
It is here that the pre-existing genuine two names and the projected hyperplane grouping actually interact. A general affine gap line with an offset depending on \(z,z'\) would not give the common scale divisor \(d\mid t\).

## 2. The unchanged true projected wire and reverse incidence price

Run the [same dynamic peel](https://github.com/Su-long-ai/math/blob/dab5b6a35ad3d45181230ba8d784f115e45edec3/notes/support-arbitrary-hyperplane-projected-wire-price.md#1-dynamic-projected-normal-wires-on-the-real-high-stock) at a sufficiently small fixed-power \(d=n^\epsilon\). Its first-deletion bound and either pair/triple or anchored surface-plane ledger are more than enough at this low threshold: after the true \(m_C\) and \((C,H)\) dyads a positive selected stock survives, each \((P,(a,b,0))\) has wire weight at least \(d\), and each \((C,H)\) has actual assigned weight \(\mu'\ge n^{1+\delta-o(1)}/J\). These are simultaneous properties of the final physical stock.

At fixed normalized \((a,b,0)\), let \(B_v\) be the number of actual surviving labels \((C,c,e)\). On each such label an actual head \(x\) gives exactly one anchor \((s,K)=(e-cx,C-f(x))\). Thus the light profiles \(r(K,s)<6\) cost only \(O(n)\) rows **per actual label** and cannot explain its weight \(\mu'\gg Ln\). Use only the heavy anchors in the same [actual integer reverse cubic incidence graph](https://github.com/Su-long-ai/math/blob/dab5b6a35ad3d45181230ba8d784f115e45edec3/notes/support-arbitrary-hyperplane-projected-wire-price.md#2-actual-integer-incidences-not-unrestricted-full-curves). Every heavy anchor still has at least \(d\) actual incident labels (take one of its actual \(P\)'s and its true wire). The actual mark restriction and two-point divisor multiplicity there are unchanged. Consequently the dyadic degree-\(k\) anchor count is \(O(L(B_v^2/k^3+B_v/k))\). In its first term use (2) instead of the ambient \(Ln^3\); in the second use \(r(K,s)\ll Ln\). This costs at most
\[
                   L(n B_v/\sqrt k+n B_v)
\]
true complementary rows on those edges, including their multiplicities. Summing \(k\ge d/2\) yields \(\mu' B_v\ll Ln B_v\), a contradiction. This rules out the entire zero-coefficient substock for arbitrary fixed \(\delta>0\) and unchanged original weights.

## 3. A conditional all-active lattice variant

The argument isolates an exact condition on an all-active direction \(v\), independent of its coefficient labels. At fixed \((K,s)\), prescribing any one actual component of \(P\) gives at most three private completions by the same line/cubic calculation. For heavy \(r(K,s)\ge18\), at least half of its ordered pairs differ in **every** raw slot. If the integer lattice \(v\cdot\Delta=0\), \(0<\|\Delta\|_\infty\le2M\), has at most \(Ln\) vectors with all three components nonzero, each such vector has at most \(Ln\) true same-\(K\) lifts: expose a third true raw head, its mate is read from \(\Delta\); the remaining two midpoint variables solve a nonzero binary norm, except at at most two third heads since the third nonzero gap contributes a nonconstant quadratic to its right side. These exceptional heads cost \(O(n)\) directly. Hence (2) and the final heavy-anchor argument also hold for this conditional all-active case. A sufficient lattice condition for primitive integral \(v\) is first minimum \(\gg M/n\) and covolume \(\gg M^2/n\), by the elementary planar lattice count \(O(1+M/\lambda_1+M^2/\det\Lambda)\); the required condition is not forced for arbitrary all-active carriers.

## 4. An all-active high-ratio rejection with the same two-name mechanism

For an integral primitive all-active projected direction \(v=(a,b,c)\), denote the primitive rational height of each two-coefficient ratio by
\[
             H_{ab}=\frac{\max(|a|,|b|)}{\gcd(|a|,|b|)}
             \quad\text{and cyclically}.
\]
Suppose two of the three heights are at least \(M/n^\eta\); relabel so they are \(H_{ab},H_{bc}\). Then
\[
       \sum_{K,s:\ r(K,s)\ge18}r(K,s)^2\ll L n^{2+\eta}.             \tag{3}
\]
As in §3, the heavy square can be charged to actual pairs differing in all three slots. In the notation \(P=(u,v,z)\), \(P'=(u',v',z')\), let their three genuine gaps be \(h,k,l\) and midpoints be \(S,T_1,T_2\). They satisfy \(a h+b k+c l=0\).

For the regular case expose the genuine \(z,z'\) so \(l,T_2\) and the nonzero two-name score difference are known. The integer pairs \(h,k\) satisfying \(a h+b k=-cl\) lie on one primitive arithmetic line of step vector \((b,-a)/\gcd(a,b)\), giving \(O(1+M/H_{ab})\) possibilities in the real raw-height box. For each fix the actual \(h,k\). If the resulting binary midpoint norm on \(S,T_1\) has nonzero right side, it gives \(L\) pairs uniformly; this costs \(Ln^{2+\eta}\).

To count the terminal portion in that orientation, instead expose the **different actual names** \(u,u'\). The high \(H_{bc}\) now reads \(O(1+M/H_{bc})\) integer pairs \(k,l\). If the binary midpoint norm on \(T_1,T_2\) has nonzero right side it is divisor-sized as before. If both orientations are terminal, the two actual equations are
\[
                         hS^2+kT_1^2=0,\qquad kT_1^2+lT_2^2=0 .
\]
Since \(h,k,l\) are nonzero and \(S\) is read from the exposed names, both squares \(T_1^2,T_2^2\) are fixed, giving boundedly many true completions. Thus the entire terminal portion also costs \(Ln^{2+\eta}\). No octet zero-norm assertion is used and the two orientations are not presumed to have coincident nonzero norm parameters.

The same heavy-anchor reverse incidence then requires \(\mu'^2 d\ll L n^{2+\eta}\), since the light profiles still cost only \(O(n)\) per true label. In the unresolved range \(0<\delta\le1/7\), the [surface-plane projected wire budget](https://github.com/Su-long-ai/math/blob/85ac35e3d02a3d5ca1a9574822208a1c42524e34/notes/support-arbitrary-hyperplane-surface-incidence-price.md#1-the-incidence-bound-on-the-entire-dynamically-deleted-graph) with the ambient \(U\le Ln\sqrt T\) allows
\[
 d=n^{1/4+(13/4)\delta-o(1)},\qquad \mu'\ge n^{1+\delta-o(1)}
\]
for subpower \(J\), or slightly smaller powers for a sufficiently small fixed \(J\)-exponent. This follows by taking the minimum (with small losses) of \(T/(mn^3)\), \(T^{1/2}m/(J^2 n^3)\) and \(T^{3/4}m^{5/2}/(J^{9/2}n^6)\). The first term, if smaller for an unusually wide \(m\), satisfies \(\mu'^2 d\gg n^{3+2\delta-o(1)}\) directly. The other choices both give \(\mu'^2d\ge n^{9/4+(21/4)\delta-o(1)}\) for \(\delta\le1/7\). So such a stock is excluded if \(\eta<1/4+(21/4)\delta\) with strict margin.

Equivalently, on a surviving all-active full normal make an edge between two of its four signed positions whenever their primitive ratio height is at least \(Q=M/n^\eta\). Two adjacent such edges allow the other physical head to be exposed and give exactly the excluded projected stock. There are only finitely many choices of this graph and head, so their pretrim union is power-small. The residual high-ratio graph is a **matching**, unless the entire all-active hyperplane property was already paid. The other low-ratio edges form a connected graph, and using a spanning tree their reduced ratios give a primitive full normal of height at most \(Q^3\) (use a common denominator equal to the product of the three edge denominators). For a primitive projected triple with two low ratio heights incident at a common index, its height is at most \(Q^2\): the pairwise gcds at that index are coprime, and combining the two low inequalities bounds both gcds by \(Q\), hence every coefficient by \(Q^2\). These are genuine global restrictions on the normal **of every retained row**, not an assertion of a subpower palette of such directions. The all-low and matching-high residuals are not paid at arbitrarily small \(\delta\) by this argument.

[Regression](../experiments/check_hyperplane_zero_normal_two_name.py) includes genuine six-private-root examples in both the nonzero and terminal-zero midpoint norm, and checks the exact two-name/fixed-direction budget algebra.
