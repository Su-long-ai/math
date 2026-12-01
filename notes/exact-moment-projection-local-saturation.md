# Exact local saturation of the genuine four-root moment projection

This is a limit to a proposed ambient congruence-based fixed-level cut, not a positive global count. The sharper shifted-resultant class theorem separately counts genuinely restricted integer classes. Over a finite field one cannot derive such class restrictions from the true fixed score and moment/resultant equations alone.

Let p>3. Fix arbitrarily \(\ell,h,k\in\mathbb F_p\), with h≠0 and \(R=(h^4+3k^2-4h\ell)/12\ne0\). Here the arrays being counted are genuine ordered roots (a,b;c,d), not freely filled projected labels. Put \(S=a+b\), \(T=c+d=S-h\), \(P=ab\), \(Q=cd\). The two given moments of degrees two and three solve uniquely for
\[
 P=\frac{3S(h^2+k)-2\ell-h^3-3hk}{6h},\quad
 Q=\frac{3S(k-h^2)-2\ell+2h^3}{6h}.
\]
Indeed \(k=S^2-T^2-2P+2Q\) and \(\ell=S^3-T^3-3PS+3QT\) are linear in P,Q with nonzero determinant up to a unit h. The resulting two quadratic discriminants, with \(z=S-k/h\) and \(\rho=4R/h^2\), are
\[
       T^2-4Q=z^2-\rho,\qquad S^2-4P=(z-h)^2-\rho.
\]
They give exactly the expected ordered \(1+\chi\) roots for each pair, including a repeated root once. All such tuples already have disjoint cross pairs because their actual resultant is the prescribed R. The exact count including same-side repetition is
\[
       p-2+\sum_{z\in\mathbb F_p}
               \chi\bigl((z^2-\rho)((z-h)^2-\rho)\bigr).
\]
The two individual character sums in expanding the product are each −1: the corresponding nonzero inhomogeneous split norm \((z-w)(z+w)=\rho\) has p−1 solutions. For the product, neither quadratic has a repeated root because ρ≠0. Their two unordered root sets cannot agree, since the root sums are 0 and 2h in odd characteristic. Thus the product is not an algebraic square. The Weil character bound gives \(p+O(\sqrt p)\), also when there is one common root (use the square-free part and remove that root at cost one). Removing same-side equality loses at most eight tuples by the two quadratic discriminant-zero tests. Consequently every one of these projected moment/resultant cells has \(p+O(\sqrt p)\) genuine four-distinct lifts.

## Forbid a supplied short list of actual residue roots as well

The product equations themselves can be rewritten
\[
 (a-m_+)(b-m_+)=(c-m_-)(d-m_-)=R/h^2,\qquad
 m_\pm=(k\pm h^2)/(2h).
\]
These follow either by substituting the expressions for P,Q above or by completing the shifted discriminants. Thus if any one of the four ordered roots is specified, its actual same-side partner is determined by a nonzero Möbius inverse, and then the other side has at most two ordered pairs. If one fixed forbidden set of F roots occurs in any slot, delete at most 8F tuples. In particular two arbitrarily supplied projected pairs (h,k),(h',k') of that same prescribed score ℓ, both in their good cells, can be realized by two blocks with *all eight residues distinct*, for sufficiently large p: realize the first block and forbid its four residues for the second. No comparison of either resultant has been imposed or excluded. Equivalently, after shifting a,b by −h/2 and c,d by +h/2, the two pair equations are \(xy+\nu=w(x+y)\) with \(w=k/(2h)\), \(\nu=(4h\ell-h^4)/(12h^2)\). If \(\nu\ne0\), over the split quadratic torus with r²=ν the coordinate \((x-r)/(x+r)\) converts the pair map to inversion times \((w-r)/(w+r)\), whenever those coordinates are defined. This is just a reparametrization of the exact fixed-moment slice, not a bound on sparse subset incidences.

## Arbitrary higher digits, including a common exact p-adic level

At a four-distinct residual solution the \(3\times4\) Jacobian of \((h,k,\ell)\) has columns \(\pm(1,2x,3x^2)\). Any three with distinct residues form a unit minor by the Vandermonde determinant. Therefore, after fixing the fourth root arbitrarily in its prescribed mod-p class, multivariate Hensel uniquely solves the three remaining roots for *any* prescribed higher digits of h,k,ℓ extending their initial residues. Equivalently the lift count in that one original residue cell mod p^e is exactly \(p^{e-1}\) for every specified triple of moments mod p^e. This applies independently to two disjoint residue blocks and with the same prescribed \(\ell\in\mathbb Z_p\) for both. The resultant is determined by the identity, so cannot provide an additional independent p-adic restriction when only these projected digits are used. CRT combines any finite collection of such local assignments at the level of congruences (not at the level of an exact integer score).

For a genuinely depressed cubic \(x^3+\kappa x\) at the observed score d, substitute \(\ell=d-\kappa h\) throughout. The Vandermonde unit minor is unchanged by the row operation adding \(\kappa\) to the third row modulo the first. The statement does not imply that the sparse input A realizes any particular local cell, much less simultaneously across all primes: a genuinely A-dependent, multi-root sieve is not ruled out by these calculations.

## Even the shifted class is not forced at any single large prime

Fix h,ℓ with \(N=(4h\ell-h^4)/3\ne0\) and a nonzero supplied c₀ modulo p. At fixed h the polynomial \(N(c_0^2+N^2 k^2)\) takes both quadratic signs on \((p+O(1))/2\) values of k (the sign imbalance is bounded by the exact quadratic character sum), and each of the three cubic signs on \(p/3+O(\sqrt p)\) values when p≡1 mod3 (complete Weil bound; the quadratic has simple roots geometrically). Removing the at most two excluded values R=0 does not affect this conclusion. Pairwise independently specified signs therefore occur on pairs of genuine disjoint blocks for every sufficiently large such p. This supplies a concrete distinction between the global arithmetic class theorem and mere local realizability at a finite set of primes.
