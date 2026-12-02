# Distinct physical resultants: score-elimination obstruction and a conditional shape gate

This note links the [composite corner ideal sieve](support-composite-corner-ideal-sieve.md) to the true four-cross-gap products. Its first two results rule out a score-only inference from unrestricted algebraic or ambient local resultant data. Its last section gives a positive way to manufacture an independent sieve equation **if actual normalized physical shapes can be forecast**. It does not assert the needed forecast on the original large-energy corpus.

Throughout a native block is \((x,z;y,w)\) with positive \(x,z\) and negative \(y,w\) for its local signed subtotal. Put
\[
 l=x-y,\quad m=w-z,\quad S=x+y,\quad V=w+z,\quad
 a=f(x)-f(y),\quad b=f(w)-f(z),\quad t=a-b,\quad
 K=(x-y)(x-w)(z-y)(z-w),
\]
where \(f(X)=X^3+\kappa X\). The second block has the same signed subtotal \(t=c-d\) and product \(K'\); subtract the second to obtain the physical eight-term collision. Here \(K,K'\) are actual gap products, **not** the bin-size dyadic \(R\) in the two-colour extraction. In characteristic zero rational depression and integral clearing reduce an arbitrary rational cubic to the displayed formula. Applying a congruence in depressed coordinates requires the stated fixed factors to be units.

The following identities are literal:
\[
 4a=l(l^2+3S^2+4\kappa),\qquad
 4b=m(m^2+3V^2+4\kappa),\qquad
 4K=lm\big((S-V)^2-(l-m)^2\big).                       \tag{1}
\]
Thus for nonzero prescribed \(l,m\) and \(K\), define
\[
 U=(4a/l-l^2-4\kappa)/3,\quad W=(4b/m-m^2-4\kappa)/3,\quad
 J=(l-m)^2+4K/(lm).
\]
The equation
\[
 E(a,b)=(U-W)^2-2J(U+W)+J^2=0                           \tag{2}
\]
holds since \(U=S^2,\ W=V^2,\ J=(S-V)^2\). As a polynomial in \(a\), \(E(a,a)\) is not identically zero: if \(l\ne m\) its quadratic term is nonzero; if \(l=m\), then \(U=W,\ J=4K/l^2\ne0\) and its linear term is nonzero. After clearing denominators and taking its primitive part, (2) can be an independent native sieve equation only if the physical parameters are supplied from a fixed subpower menu, not individually after seeing a tuple. Section 4 removes the need for a menu of absolute parameters.

## 1. Even two prescribed unequal resultants do not impose an ambient score equation

Over an algebraically closed field of characteristic other than \(2,3\), fix any \(K\ne0\) and any desired \(a,b\). In (2) set \(m=-l\). Then
\[
 J=4l^2-4K/l^2,\quad U+W=(4(a-b)/l-2l^2-8\kappa)/3,\quad U-W=4(a+b)/(3l).
\]
Multiplying (2) by \(l^4\) gives an ordinary polynomial of degree eight in \(l\) with leading coefficient \(64/3\) and constant coefficient \(16K^2\), so it has a nonzero root. Equation (2) lets us choose square roots \(S,V\) satisfying \((S-V)^2=J\): it is equivalent to \((U+W-J)^2=4UW\), and sign choices realize the required product \(SV\), including if one square is zero. The four endpoints are recovered by halving their indicated sums and differences. All cross-root differences are nonzero because \(K\ne0\). In this section \(m=-l\) is an **algebraic** section, not a positivity assertion for actual integer roots. At this section same-side repetition would force \(S=V\), hence \(J=0\), and (2) would force \(a+b=0\).

When \(a,b,a+b\ne0\), one can in addition avoid an arbitrary finite set in every endpoint slot. We have exhibited a point free of repetition; the fibre of \((a,b,K)\) through it has an irreducible component of dimension at least one (four variables and three equations), not wholly in a repeat locus. Prescribing one endpoint fixes its chord mate in at most three ways. If the prescribed chord is \((x,y)\), the other coordinates are constrained by
\[
  f(w)-f(z)=b,\qquad (x-w)(z-y)(z-w)=K/(x-y).
\]
The first plane cubic is geometrically irreducible for \(b\ne0\): if it splits it has a line, neither vertical nor at infinity; a line \(w=\alpha z+\beta\) forces \(\alpha^3=1,\beta=0\) by the cubic and quadratic coefficients, then forces \(b=0\) by the constant coefficient. The second cubic is not proportional to the first (compare the leading forms with \(z=0\)). Thus Bézout gives at most nine choices; the other prescribed chord is symmetric. Each forbidden endpoint rules out finitely many points of this positive-dimensional component.

It follows that for **any fixed** nonzero \(K,K'\), unequal or equal, the eight-endpoint variety with the shared subtotal has score image containing the open part of the whole rectangle space \(a-b=c-d\) on which both blocks meet the above nonvanishing conditions, with all eight roots distinct. The same holds separately on the native plane \(a=b,\ c=d\) (with \(a,c\ne0\)), and on the switched plane \(a=c,\ b=d\) (away from zero and \(a+b=0\)). Thus no additional score-only polynomial follows from this unrestricted fixed-resultant algebraic data, even after specializing to either colour. This is neither an assertion of positive integer lifts for every score nor a replacement for a true arithmetic count.

## 2. A deep local obstruction, with smooth actual residue points

Here the ground field really is \(\mathbb F_p\), and the conclusion also concerns \(\mathbb Z_p\). Fix large \(p>3\), a nonzero \(K_0\) in the field, and \(t_0=0\). Exclude \(K_0=-\kappa^2/3\) for the native local lower bound; there is no such extra exclusion for pure cubes. Write
\[
 h=x+z-y-w,\qquad k=x^2+z^2-y^2-w^2.
\]
The exact block identity is \(h^4+4\kappa h^2+3k^2-4ht=12K\). Therefore for fixed \(t_0,K_0\), the eligible \(h\ne0\) ordinary labels \((h,k)\) number \(p+O(\sqrt p)\): the quartic for \(k^2\) is not a square up to constant, outside precisely the stated native possibility. This uses the [quadratic character bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) on the squarefree part, ignoring its finitely many deleted roots. For switched \(t_0\ne0\) the nonzero linear term already excludes a square.

At a fixed label, the [two discriminants](exact-moment-projection-local-saturation.md) are \((z_0-h)^2-\rho\) and \(z_0^2-\rho\), with \(\rho=4K_0/h^2\). They still apply since the actual pure-cube subtotal in that identity is \(t_0-\kappa h\). The resulting geometrically irreducible biquadratic curve has \(p+O(\sqrt p)\) actual residue lifts. Its first score is a nonconstant function of bounded degree: interchanging the two positive roots while leaving the negative one in that chord fixed changes it by \((X-Y)((X+Y)^2-XY+\kappa)\), which is not identically zero since the same-side sum is affine and the product affine in \(z_0\). Thus fixing the first score costs \(O(1)\) lifts per label, by intersecting the two quadratics with the chord cubic.

We can insist the polynomial map \((x,y,z,w)\mapsto (a,b,K)\) have Jacobian rank three at these points, losing only \(O(p)\) points over all the labels. The rank of \((dh,dk,dt)\) is three at four distinct roots by Vandermonde (the \(\kappa\,dh\) term in \(dt\) is harmless). At a fixed \(t_0,K_0\), the form
\[
 dK=(h^3+2\kappa h-t_0)\,dh/3+(k/2)\,dk-(h/3)\,dt
\]
is independent of \(dt\) except at \(O(1)\) labels. On the smooth curve with \(h,k,t\) fixed the first score has nonzero differential except at \(O(1)\) points: its bounded degree is less than large \(p\), so the nonconstant map is separable. Explicitly away from the discriminant zeros one can differentiate the two square roots with respect to \(z_0\), clear those square root denominators, then apply Bézout to the resulting nonzero bounded-degree numerator. Thus \(da\) is independent of \(dt,dK\) at all but \(O(p)\) blocks. The Jacobian criterion for \((a,b,K)\) follows from \(b=a-t\).

After deleting these ranks, intra-block repeats, and \(a=0,t_0\), there are \(\gg p^2\) blocks and each first score has \(O(p)\) lifts. It follows that \(\gg p\) scores each have \(\gg p\) lifts. For any two such scores on the native plane choose lifts with eight distinct roots: for the second lift each of the four forbidden roots in each slot costs \(O(1)\), by the same exact cubic intersection used in §1 over the ground field. On the switched plane use the same good score for both blocks, still choosing eight distinct roots. The switched statement applies for every fixed nonzero \(t_0\) with the common residual product \(K_0\).

A rank-three minor lets us fix the fourth root coordinate and use three-variable Hensel: every lift of all three targets \((a,b,K)\) in \(\mathbb Z_p\) in the indicated residue box has an actual \(p\)-adic lift, remaining distinct in all fixed residue slots. Thus take any two prescribed \(K,K'\in\mathbb Z_p^\times\) with common value \(K_0\bmod p\), including \(K\ne K'\) with \(p^L\mid K-K'\) at any selected depth. Independently lift any native good scores \((a\bmod p,c\bmod p)\) from the Cartesian product above, and give any common \(t\in p\mathbb Z_p\) to both blocks by prescribing \(b=a-t,d=c-t\). This realizes the four exact \(p\)-adic scores and the two exact \(p\)-adic products even for \(p^L\mid t\). No independent bounded-degree congruence on \((a,c)\bmod p\) can hold throughout: by the elementary grid root bound such a polynomial vanishing on a product of two \(\gg p\) sets is identically zero for large \(p\). The switched analogue with a common residual product has \(\gg p\) choices of first score for every nonzero \(t_0\), yielding the same conclusion on its score plane. Combining independently chosen local endpoint lifts by CRT gives congruences to arbitrary finite depth, not literal integer equalities or an estimate on a sparse integer set. This strengthens [the local whole-defect obstruction](support-local-native-switched-whole-defects.md) in the coordinate system actually used by the geometric sieve.

## 3. Three genuine common-divisor exits

On the **same affine-height/hereditary extremal source** as the composite sieve, and for every fixed \(\gamma>0\), one may discard at power-saving cost the sectors
\[
 \gcd(|K|,|K'|)\ge n^\gamma,\qquad
 \gcd(|KK'|,|t|)\ge n^\gamma,\qquad
 \gcd(|KK'|,|K-K'|)\ge n^\gamma.                        \tag{3}
\]
Here use original integer gap products and the primitive integral score normalisation; all slots are genuine endpoint-distinct pairs. The first gcd divides the product of the 16 gcds of one real gap from each block: for each prime this is the elementary inequality \(\min(\sum_i u_i,\sum_j v_j)\le\sum_{i,j}\min(u_i,v_j)\). Thus some fixed slot pairing has a common gap divisor of size at least \(n^{\gamma/16}\); both are disjoint opposite-sign chords in the full scalar equality, so both of their true scores have that divisor. The [affine shared vertical-conductor cut](extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes) pays it. For the second gcd, use the eight individual gaps; one has gcd \(\ge n^{\gamma/8}\) with \(t\). Re-pair its own block to make this gap one actual signed chord. Its disjoint mate then also shares the divisor by \(t=a-b\) in that re-pairing. For the third case, \(v_p(\gcd(KK',K-K'))\le2\min(v_p(K),v_p(K'))\). In particular the unexplained common divisor is between \(t\) and \(K-K'\) **with both resultants units** at its good primes; the first two subcounts do not pay it. On the macroscopic-gap sector (3) also forces both reduced resultant cofactors to stay genuinely high. No pointwise unrestricted bound is being deduced from these extremal prunes.

## 4. A positive conditional gate without absolute resultant or gap menus

For both physical blocks furnish **normalized** shape profiles
\[
 r_i=m_i/l_i,\quad e_i=(S_i-V_i)/l_i,\quad
 k_i=\tfrac14 r_i\big(e_i^2-(1-r_i)^2\big)\ne0.
\]
The role of these provided rational values is to predict the corresponding congruences modulo a witness modulus \(s\); they need not hold exactly at integer level. Require \(l_i\) to be units modulo \(s\). Furnish also a nonzero bounded-degree polynomial \(\Psi(K,K')\) predicting a further genuine resultant relation modulo \(s\) (for example \(K'-\rho K\) or \(K'-K-R_0\)). All coefficients are polynomial-height and supplied from a **fixed, subpower** menu, not separately from the individual tuple. Assume \(s\mid t\) and the fixed denominators specified below are units modulo \(s\).

Then there is a nonzero bounded-degree polynomial \(H(a,c)\) of polynomial height over the rationals, depending only on the supplied data and \(\kappa\), which vanishes for every such genuine tuple modulo \(s\). Indeed put \(z_i=S_i/l_i\),
\[
 A_i(z)=\tfrac14(1+3z^2),\qquad T_i(z)=\tfrac14(1+3z^2-r_i(r_i^2+3(z-e_i)^2)).
\]
Equation (1) and \(s\mid t\) give
\[
 l_i^2T_i(z_i)+(1-r_i)\kappa=0,\quad
 K_i=k_i l_i^4,\quad a_i=l_i^3A_i(z_i)+\kappa l_i
 \qquad(\bmod s),
\]
where \(a_1=a,a_2=c\). Each \(T_i\) is nonconstant: it is quadratic unless \(r_i=1\), when \(e_i\ne0\) forces it to be linear. The polynomial \(B(l_1,l_2)=\Psi(k_1l_1^4,k_2l_2^4)\) is nonzero by exponent independence. A single-monomial \(B\) is a unit on this domain after its fixed coefficient is inverted and leaves nothing to prove.

For an explicit bounded-complexity elimination, work over \(\mathbb Q\) with both \(l_i\) invertible. Make the \(T_i\) relations monic in \(z_i\) and reduce \(z_i\)'s degrees to at most one. The monomials \((l_1^3 A_1(z_1)+\kappa l_1)^i(l_2^3 A_2(z_2)+\kappa l_2)^j\) for \(i+j\le L\) now have Laurent exponents \(O(L)\). Use the **same** monomial denominator in \(l_1,l_2\) to clear them all. Reduce each coefficient polynomial in \(l_1,l_2\) by \(B\) using its graded leading monomial. The remaining \(O_D(L)\) monomials of degree \(O(L)\) not divisible by that fixed leading monomial, times the bounded \(z\) basis, span a space of size linear in \(L\). The \(\asymp L^2\) original monomials therefore have a nontrivial rational linear dependence for an absolute \(L\) depending only on the degree bound \(D\). This gives the claimed nonzero \(H\) and polynomial-height coefficients by bounded-size rational linear algebra. The algebraic divisions in this proof use only a **fixed** polynomial-height list of numeric denominators/leading coefficients and powers of the unit \(l_i\). Clearing contents of the resulting \(H\) may add a fixed number to that list; impose all these unit conditions. The argument then works modulo **composite** \(s\) as stated. It makes no claim at unhandled high powers of fixed bad primes. For a single moving large-prime bank, fixed bad primes of the subpower menu form a subpower list and the fixed-modulus axis bound in the composite sieve pays them.

Regard the primitive numerator of \(H\) as a polynomial in the three original free scores (rescale them if using an integral depression, at unit moduli). It is independent of \(b\), hence coprime to \(t=a-b\). If \(s\ge n^\gamma\), the [composite corner sieve](support-composite-corner-ideal-sieve.md) now pays this true subcount. This condition does not require pinning \(K,K'\), or absolute gap lengths, in a bounded list. But §1–2 show why the extra normalized physical profiles cannot be omitted from this elimination route. No result here supplies such a menu on a power-excess family.

In the pure-cube ratio case \(\Psi=K'-\rho K\) the eliminant can also be seen directly using the finitely many roots of \(T_i\) after discarding roots with \(A_i=0\) on the unit-score sector. There \(a^4/K^3=A_1(z_1)^4/k_1^3\) and \(c^4/(K')^3=A_2(z_2)^4/k_2^3\). The product over these root pairs of
\[
          A_1(z_1)^4c^4-\rho^3(k_1/k_2)^3 A_2(z_2)^4a^4
\]
is a nonzero rational polynomial giving the same native sieve gate, away from the fixed denominators and common-root exclusions.

## Regression

Run **node experiments/check_support_offdiagonal_resultant_score_gate.js**. It verifies full-rank actual residue witnesses at \((p,\kappa)=(59,0),(61,7)\), and lifts all coordinates by exact digit-by-digit Jacobian solving to \(p^3\) with specified different products whose difference is \(p^2\), and a common exact *target* shift \(t=p^2\). These are congruence computations, not scalar integer equalities. Independently the known exact eight-root pure-cube collision with scores \(554310,547272,31806,24768\) has true products \(1023660\ne17784\); its actual shapes modulo 17 satisfy the displayed nonzero score eliminant. This checks the positive gate without assuming that its shape parameters were forced by the weights of that example.
