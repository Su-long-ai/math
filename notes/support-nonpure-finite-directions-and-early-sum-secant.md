# Rank-free original fifth-scale cuts on the nonpure cubic threefold

Fix \(b\ne0\) an integer and \(f(x)=x^3+bx\). Let \(P,Q\) be actual signed four-root vertices drawn from the prescribed copies of an \(n\)-letter integer alphabet of height \(M\), on the same exact level \(c=\sum f(P_i)=\sum f(Q_i)\). Let \(R\) be the **actual** third intersection of \(PQ\) on
\[
 X_c:\quad \sum X_i^3+bW^2\sum X_i-cW^3=0.
\]
Write \(L=M^{o(1)}\). Results below are for the original octets, not putative new integer points made from rational companions, and use no varying Mordell–Weil rank bound.

1. All geometric Eckardt points of every smooth nonzero level are the six rational coordinate swaps at infinity. Original octets for which the actual \(R\) lies on a line on one of their cones, or a two-line block through the actual \(R\) has an Eckardt residual line, have total \(\ll Ln^5\). The block and residual line need not descend to \(\mathbb Q\).
2. At every rational affine \(R\) on a smooth nonzero level, the direction scheme is **finite of length six**. This alone does not say it is reduced or that it has a rational point.
3. Suppose \(R\) lies on a rational affine line on \(X_c\) whose affine direction preserves the total raw sum. For any given pairing of its two opposite directions, that branch costs \(\ll Ln^5\) if **the denominator of either corresponding actual pair sum of \(R\) divides a nonzero polynomial-height integer supplied after \(P\) only**. This includes integral pair sums, even with all four raw third coordinates nonintegral. Instead of such a denominator, one may supply the total raw sum of \(R\) in a short rational menu after \(P\), regardless of any coordinate denominators. There is also an unconditional original-vertex result: if one of the original four-root vertices \(P\) itself lies on such an affine line, all its original opposing partners over all these vertices cost \(\ll Ln^5\).

In item 3, the affine line used in the condition is not required to be the physical \(PQ\). The theorem does not supply its arithmetic read for a general residual secant. The identical argument accepts \(L\) early denominator labels or total-sum labels; if there are \(J\) labels instead, multiply that part of the bound by \(J\).

## 1. Actual secants and the existing two-chord receipt

For these statements one first pays fixed singular levels and \(c=0\). There are at most five singular levels over \(\mathbb C\): an affine singularity requires each coordinate to be one of the two critical points of \(f\); infinity is smooth. At any one fixed real level the four-root roster has size \(\ll Ln^2\), by the binary divisor for nonzero sums \(f(x)+f(y)\), and the \(O_b(n)\) pairs at zero. For the binary divisor use \(f(x)+f(y)=(x+y)(x^2-xy+y^2+b)\). Therefore special levels cost \(\ll Ln^4\) in total.

Coincident vertices, an original common literal raw coordinate and cancelled original signed pairs are also paid: a cancellation frees at most one raw slot and leaves an ordinary at most sixth moment \(\ll Ln^4\), by the fourth moment \(\ll Ln^2\) and the trivial supremum. The pure- or nonpure-cubic **physical** third point at infinity forces \(\sum_i (Q_i-P_i)^3=0\); the [original two-coordinate chord fourth-moment receipt](https://github.com/Su-long-ai/math/blob/2bc5850284e904067a336aa1051a04e9f2ed5c70/checkpoints/original-cubic-chords-two-coordinate-fourth-moment.md) pays that stock. Actual tangencies at \(P\) or \(Q\), and contained genuine secants, satisfy the two exact coefficient identities for a fixed third parameter \(0\) or \(1\) and cost \(Ln^5\) by the [five-anchor receipt, §1 and the final fixed-parameter paragraph](https://github.com/Su-long-ai/math/blob/dff31649c1368fd39c6984ec71e69d76ef083989/notes/support-native-four-root-secant-third-two-integer-reads.md). These are separate global exclusions, not each claimed to have few opposite points for each \(P\).

In particular a prescribed fixed relation \(R_i=\pm R_j\) on the genuine finite affine third point already costs \(Ln^5\), with **no** rational degree or Vieta denominator assumption. Fix the two original complete chords at those slots. If the difference of their strides in the relation is nonzero, they give one true rational \(\lambda\) in \(R=P+\lambda(Q-P)\), of polynomial height. The five-anchor receipt costs \(Ln\) completions per two chords and \(\lambda\), including the zero two-chord subtotal separately. If the stride in the relation vanishes, both original vertices satisfy the same equality or cancellation at the paired raw slots. The within-vertex equality of those slots costs at most \(Ln^5\) globally by bounding the duplicated-role factor by \(n\) and using a sixth moment for the remaining six factors. For cancellation use the same sixth-moment count after deleting the repeated signed pair. The same argument works for one fixed coordinate \(R_i=r_0\): after clearing bounded fixed height, that complete chord plus any other complete chord gives its true parameter, and a stationary \(i\) is an original common coordinate. A point or line at infinity here is projective infinity, not an approximate real statement.

## 2. The Eckardt geometry and two actual line receivers

For a smooth \(R\), the line directions are the common zeros of the second and third polar forms in the projectivized tangent-direction plane. An Eckardt point on a smooth cubic threefold has the second polar identically zero on this plane (its tangent section is a cone with vertex \(R\)). At affine \(R\), use representatives with \(v_W=0\). The linear tangent constraint and quadratic are
\[
 H_R:\ \sum (3R_i^2+b)v_i=0,\qquad q_R(v)=\sum R_i v_i^2.
\]
If \(q_R|H_R=0\), the ambient diagonal form has rank at most two: deleting the row and column of a tangent complement can lower rank by at most two. Thus at least two of the \(R_i\) vanish. At a zero slot the tangent coefficient is the unit \(b\ne0\) in characteristic zero, so projection of \(H_R\) onto the nonzero slots is surjective. This makes \(q_R|H_R=0\) possible only at \(R=0\), hence \(c=0\).

At \(R=(r,0)\) infinity, the tangent constraint is \(\sum r_i^2v_i=0\), and the second polar is \(3\sum r_i v_i^2+b v_W^2\sum r_i\). Its vanishing on the tangent hyperplane quotient requires spatial support at most two (the same rank argument inside the four spatial coordinates) and \(\sum r_i=0\) by taking the pure \(W\)-direction. The Fermat equation excludes support one. Conversely every vector supported on a pair with values \(1,-1\) has both vanishings, since its tangent equation is \(v_i+v_j=0\). This proves the geometric classification, not just rationality of some points.

For any such point \(e\) use \(s=X_i+X_j,\ \alpha=X_i-X_j\). Up to scaling its ambient equation is \(3s\alpha^2+G(s,\text{other slots},W)=0\), where \(G\) has no \(\alpha\) dependence. A line through \(e\) lies in \(s=0\), so if \(R\) lies on it then \(R_i+R_j=0\), already paid. For a residual Eckardt line, let \(\Pi\) be the plane of the two original distinct geometric lines through \(R\). If \(\Pi\subset\{s=0\}\), every factor line passes through \(e\), so \(R=e\). Otherwise the residual line is \(\Pi\cap\{s=0\}\). Split \(\Pi\) using its \(\alpha\)-axis \(e\) and the line \(\Pi\cap\{\alpha=0\}\). After removing the residual line the two distinct other lines constitute the rank-two conic \(3\alpha^2+q_2=0\), with no mixed \(\alpha\) term. Its singular point \(R\) has \(\alpha(R)=0\), giving \(R_i=R_j\). Both receipts apply to the true finite point, over any algebraic field of definition of the line or plane.

## 3. The six directions are finite at all remaining rational affine points

In the above affine chart the remaining cubic in the direction plane is \(F_0(v)=\sum_{i=1}^4 v_i^3\), **pure** at infinity even though the original level is not pure. Every geometric projective line of this Fermat surface is an opposite pairing up to cube roots of unity. One can see this directly by restricting its four coordinates to a binary linear parametrization and grouping proportional forms. Any at most four distinct binary linear forms have linearly independent cubes in characteristic zero (change coordinates to make one coefficient nonzero for all, then use a Vandermonde determinant). Every nonzero group must have at least two entries, and a line must have at least two groups. Hence there are exactly two pairs of opposite cube values. In particular a rational Fermat line uses ordinary opposite pairs.

Now \(q_R\) restricted to \(H_R\) is nonzero by §2. A shared line component with \(F_0|H_R\) would be parametrized, after a permutation, by \(v=(u,-\zeta u,w,-\eta w)\), \(\zeta^3=\eta^3=1\). Quadratic vanishing forces \(R_1+\zeta^2 R_2=R_3+\eta^2R_4=0\). Because \(R\) is rational, either each actual pair cancels (trivial root of unity) or both entries of its pair are zero (nonreal root). This forces \(c=0\).

A shared geometrically integral conic would have to be the entire \(q_R|H_R\). The residual line in \(F_0|H_R\) is then rational (the quadric and cubic are rational, the Fermat surface has no plane component), so in a permuted chart \(H_R\) has equation \(A s_1+B s_2=0\), \(s_1=v_1+v_2\), \(s_2=v_3+v_4\). Here \(A=3R_1^2+b=3R_2^2+b\) and similarly \(B\), not both zero. If one vanishes, the surviving cubic in the plane is \(s_i(s_i^2+3\delta_i^2)/4\) with \(\delta_i\) the appropriate difference, and all factors are lines geometrically. Otherwise set \(s_2=t s_1\) with \(t\in\mathbb Q^\times\). The residual quadric after removing \(s_1=0\) is
\[
                  \frac{(1+t^3)s_1^2+3\delta_1^2+3t\delta_2^2}{4}.
\]
If proportional to \(q_R\), comparing the missing mixed \(s_1\delta_i\) terms gives \(R_1-R_2=R_3-R_4=0\), and comparison of \(\delta_i^2\) gives \(S_2=t S_1\) with \(S_i\) the actual point pair sums. The \(s_1^2\) coefficient of \(q_R\) is then \(S_1(1+t^3)/4\), while proportionality from \(\delta_1^2\) would make it \(S_1(1+t^3)/12\). Since the proportionality is nonzero, \(S_1\ne0\). Consequently \(t=-1\) and the exact original level is zero, a contradiction. This excludes every common component. Bézout gives length six, including at rational \(R\) with zero individual coordinates where the conic may be singular. It gives no separability statement at such or other points.

## 4. A real arithmetic receipt from pair sums, not from two third coordinates

Let \(R\) lie on a rational affine line of \(X_c\) with a direction \(v\) whose raw sum is zero. Since its cubic coefficient also vanishes, the identity
\[
 \left.\sum v_i^3\right|_{\sum v_i=0}=-3(v_1+v_2)(v_1+v_3)(v_2+v_3)
\]
puts \(v\) in one of the three rational opposite-pair Fermat lines. Conversely a rational direction lying on a geometric Fermat line is either supported on a single ordinary opposite pair, or of that same form with both pairs. If one pair of direction coordinates is zero, the quadratic coefficient forces exact cancellation of the other actual pair at \(R\), already paid. Thus use \(v=(u,-u,w,-w)\) with \(uw\ne0\).

Write \(S_1,S_2\) for the actual pair sums at \(R\) and \(\Delta_1,\Delta_2\) for the actual differences. The genuine two polar conditions are
\[
       u^2 S_1+w^2 S_2=0,\qquad uS_1\Delta_1+wS_2\Delta_2=0 .
\]
The linear term \(b\) cancels because the line direction has zero sum. If one \(S_i\) is zero both are, contradicting \(c\ne0\). It follows that \(\Delta_1=(u/w)\Delta_2\) (including both zero) and \(S_1\Delta_1^2+S_2\Delta_2^2=0\). The actual level formula therefore becomes
\[
              4c=S_1^3+S_2^3+4b(S_1+S_2).                     \tag{3}
\]

The two reduced denominators actually coincide: whenever one \(p\)-adic valuation of \(S_i\) is negative, the other must have that same valuation since otherwise the deeper cubic pole is unique in (3). Fix \(P\) and an early integer \(B_0>0\) recording a multiple of either reduced denominator. Set \(Y_i=B_0 S_i\). Then (3) reads
\[
   4cB_0^3=(Y_1+Y_2)(Y_1^2-Y_1Y_2+Y_2^2+4bB_0^2).
\]
This nonzero integer of polynomial height gives \(L\) signed divisor candidates for \(Y_1+Y_2\), then at most two pairs per candidate. If instead given only the exact total \(H=S_1+S_2\), it is nonzero by (3) and \(S_1S_2=(H^3+4bH-4c)/(3H)\), with the same finite list from a quadratic. For each \((S_1,S_2)\) there are at most two choices of \(u/w\), from \(-S_2/S_1\); the relation on the differences then places all eligible \(R\) on at most two affine lines. In fact those lines are contained in \(X_c\), but for counting it suffices that they have bounded degree.

For fixed actual \(P\), the map from a true finite, distinct \(R\) back to \(Q\) is the quadratic third-intersection involution on \(PR\). The closure of the image of each line in its nonindeterminate locus is a curve of bounded degree or a point. (Writing \(\lambda\mu(A\lambda+B\mu)\) on the span of \(P,R\) gives the degree-two homogeneous formula; shared factors can only lower degree.) On an affine component choose a varying literal coordinate; intersecting with each of its at most \(n\) possible raw values gives \(O(n)\) actual \(Q\). All exceptional secants were already globally priced. This pays \(Ln\) opposite actual vertices per \(P\) after an early denominator or sum read, hence \(Ln^5\).

If the **original vertex \(P\)** itself lies on the indicated affine line, its pair sums are integral. At each fixed \(c\) the same divisor argument with \(B_0=1\) places all such original \(P\)'s in \(L\) lines (plus the original cancellation cases), giving an \(Ln\) roster at that level. Multiply by the full original opposing roster \(q_c\) and sum \(\sum_c q_c\le n^4\). This is a different geometric input from imposing the original secant \(PQ\) lie on a line. The former allows entirely arbitrary opposing partners.

## Exact physical test

For \(b=-502\), use the actual signed vertices \(P=(-24,-20,-11,-23)\), \(Q=(31,15,4,12)\), with common level \(3834\) and old native prime \(71\). Their real third point is \(R=(7,-5,-7,-11)/2\): all four individual raw coordinates are half-integral, yet the true pair sums are \(1,-9\) and the raw total is \(-8\). The actual affine line \(R+t(3,-3,1,-1)\) is contained in this exact nonpure level, distinct from the physical secant. [GitHub Actions passed](https://github.com/Su-long-ai/math/actions/runs/48883036175/job/150329357227) on the [pinned fixture](https://github.com/Su-long-ai/math/blob/6b60429f3591e32e6fbab37431b257fb90eb920e/experiments/support-nonpure-finite-directions-and-early-sum-secant.js). It checks these exact equations, the physical third-point Vieta calculation, the original raw and score residue privacy, and reconstruction of the two arithmetic pair-sum reads. An equal exact raw-sum read at \(P,Q\) itself is a separate classical sixth-moment receiver ([Hughes–Wooley, Theorem 3.1](https://arxiv.org/pdf/1911.12262)), not needed for the argument above.

The raw-sum-preserving direction hypothesis is not automatic even on smooth nonpure levels. For the fixed \(b=183561\), the affine line from \((-606,1,2,3)\) in the direction \((1,12,-9,-10)\) lies on \(X_{-332681580}\). The cubic directional coefficient is zero, the quadratic polar is \(-606+144+162+300=0\), and the linear polar is \(3\cdot367122-6b=0\). Yet its total raw change is \(-6\), and none of the entries can be opposite-paired. This is an actual geometric boundary of the theorem, not a claim about excess original octets at this level.

For a precise near-infinity check in this paired branch, write \(S_i=a_i/D\) in the common reduced denominator. If \(p^e\Vert D\), both \(a_i\) are units. The exact factorization
\[
 (a_1+a_2)(a_1^2-a_1a_2+a_2^2+4bD^2)=4cD^3
\]
has two possible valuations. If \(a_1+a_2\) is a unit, the total \(H\) has \(v_p(H)=-e\). Otherwise the second factor is a unit for \(p\ne3\), and has exactly valuation one for \(p=3\) (write it as \(3a_1^2-3a_1(a_1+a_2)+(a_1+a_2)^2+4bD^2\)). Thus \(v_p(H)=2e+v_p(4c)-1_{p=3}\). At every inert prime \(p\equiv2\bmod3\) only this cancellation branch is possible: \(a_1^3+a_2^3\equiv0\) and cubing is injective in \(\mathbb F_p\). Consequently, if \(D_{\rm cancel}\) and \(D_{\rm direct}\) denote the complementary full prime-power parts of \(D\) in these cases, \(H\ne0\) gives \(|H|\ge D_{\rm cancel}^2/(3D_{\rm direct})\). For example, if the real third point lies in the original box \([-M,M]^4\) and all denominator primes are inert, then \(D\le 2\sqrt M\). These are exact restrictions on the supplied paired branch, not a source of an early denominator on the unrestricted population.
