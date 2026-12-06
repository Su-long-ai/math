# Three actual reciprocal CM branches obey a Plücker law; the diagonal branch has its own native receiver

**Unrestricted scalar E8 OPEN.** All three entries below are on the **same** eight physical roots. The diagonal entry is not a same-score trace in the old direction. It has a separate scalar reorientation, an exact projective-coordinate receiver, and a two-prime positive class price. The Plücker law alone does not supply any exact signed squareclass relation beyond its actual selected primes.

## 1. The exact three-entry relation

For the four actual oriented chords \(i=1,2,3,4\) at a nonzero original scalar lag write
\[
  v_i=(h_i,H_i),\qquad g_i=h_iH_i,\qquad
  d_{ij}=h_j H_i-h_i H_j,\qquad
  g_1-g_2=g_3-g_4=s .
\]
All \(h_i\) are original raw gaps; \(H_i=a_i^2+a_i b_i+b_i^2+\kappa\) are the actual polynomial cofactor values on that chord, even where a division definition would be singular. Write
\[
 R_{ij|kl}=d_{ij}d_{kl}-(g_i-g_j)(g_k-g_l).
\]
Both \(d_{ij}\) (up to simultaneous sign) and \(g_i-g_j\) are two-by-two minors of actual two-row matrices. Subtracting their Plücker relations gives the exact **integer**
\[
                  R_{12|34}-R_{13|24}+R_{14|23}=0.          \tag{P}
\]
In the original orientation \(R_{12|34}=N_E N_F-s^2\), exactly the reciprocal affine factor of the unchanged \(A_0\). The crossed orientation \(g_1-g_3=g_2-g_4=t'\) gives the same statement \(R_{13|24}=N'_E N'_F-(t')^2\) on the same eight actual roots, by permuting the chord slots.

For the diagonal grouping the common true score is
\[
               P=g_1+g_4=g_2+g_3
\]
(obtained by reversing one real chord on each shore). Use the **unreversed** differences and determinants
\[
     D_E=g_1-g_4,\ d_E=d_{14},\qquad
     D_F=g_2-g_3,\ d_F=d_{23}.
\]
With \(D_E D_F\ne0\), its exact factor is
\[
      R_{14|23}=D_E D_F(r_E r_F-1),\qquad r_E=d_E/D_E,\ r_F=d_F/D_F.   \tag{D}
\]
Neither \(D_E=D_F\) nor \(d_E\) being the determinant after reversing the chord is asserted. For example \(D_E=s+t',D_F=t'-s\). This distinction is necessary to apply the native \(P\) counting.

As usual, a zero value of an original or recut common score costs \(Ln^4\) actual octets by the ordinary fourth-moment divisor bound. The physical cross and diagonal reorientations are bijections of the eight slot assignments (when the resulting signs are read correctly). Hence one can first use each theorem on the entire corresponding exact-score ambient stock and afterwards intersect the resulting retained subsets; no independent prime or duplicate copy of a record is added.

## 2. Fixed true diagonal common score and one exact ratio price the full real shore

For a physical two-chord shore take gaps \(h,k\ne0\) and cofactors \(H,K\), with common score now \(P=hH+kK\ne0\), difference \(D=hH-kK\), and unreversed \(d=kH-hK\). We claim that at fixed \(P\), every given exact \(r=d/D\) reads at most \(L=M^{o(1)}\) such actual shores, including the projective value \(D=0\). Zero genuine chord scores at nonzero gaps cause no trouble: \(H=0\) forces finitely many actual raw chords by the positive binary quadratic norm with fixed \(\kappa\), and the other score equals nonzero \(P\); these shores cost \(L\) per \(P\). This disposes of all uses of nonzero physical score in the final readout. The nonzero-gap domain is explicit.

If \(D=0\), then both actual scores equal \(P/2\), and the real chord divisor receiver applies twice. For \(r=1\) or \(-1\), use respectively \((h-k)(H+K)=0\) or \((h+k)(H-K)=0\). If the gaps are equal/opposite, the nonzero common \(P\) fixes that gap up to signed divisors, and fixes the sum/difference of the two actual squares of midpoints (the difference is nonzero). If the cofactors are equal/opposite, their common absolute value divides \(P\), followed by the two positive Eisenstein norms for the actual chords. All these counts are \(O(L)\).

For \(r=a/b\ne\pm1\) in lowest terms, let \(k/h=u/v\) in primitive numerator/denominator form. Put
\[
 Q=b(u^2+v^2)-2auv.
\]
The score and ratio identities are linear in \(H,K\). They give
\[
      g_j=P\,u(bu-av)/Q,\qquad g_i=P\,v(bv-au)/Q.
\]
Here \(Q=0\) would make the two linear equations inconsistent at nonzero \(P\): the second row would be a nonzero multiple of the first, but its homogeneous right-hand side is zero. Directly the adjacent coefficients \(bu-av\), \(bv-au\) cannot vanish simultaneously at \(r\ne\pm1\) and nonzero \(u,v\). Next \(\gcd(Q,u)\mid b\), since \((u,v)=1\), and
\[
 bQ=(bu-av)^2+(b^2-a^2)v^2,\qquad \gcd(bu-av,v)\mid b.
\]
Consequently \(\gcd(Q,u(bu-av))\mid |b^3(b^2-a^2)|\), and integrality of the physical \(g_j\) gives
\[
                   Q\mid P b^3(b^2-a^2).
\]
There are only \(L\) possible nonzero \(Q\)'s, even with arbitrary polynomial-height \(a,b\). For each, the equation \((bu-av)^2+(b^2-a^2)v^2=bQ\ne0\) is a split or nonsplit binary norm and has \(L\) points at the actual polynomial heights (see the elementary norm argument in [the relative-class note](support-cm-relative-class-rectangle.md#2-last-vertex-bound-without-a-weil-average)). Thus \((u,v)\), and then the two exact nonzero physical scores, have \(L\) possibilities. Each score gives its true ordered raw chord at divisor multiplicity. This proves the assertion without a height bound on a modular label supplied independently.

## 3. Same-stock two-prime price on the crossed \(P\) rosters

Condition on the actual diagonal \(P\) rosters above, with their full true positive product count. The \(D=0\) rows cost \(Ln^4\) actual pairs by §2, as does the exact \(R_{14|23}=0\) branch: after exposing \(E\), the latter fixes \(r_F=1/r_E\) whenever it is nonempty.

Let \(p\) be a measuring prime in the fixed progression \(1\bmod\ell\), \(\ell\) fixed prime, and use zero weights on shores with \(p\mid D\). Formula (D) gives exact unary gauges on the genuine inputs, with core \(\chi_p(r_E r_F-1)\), of unnormalized complete norm \(O(\sqrt p)\) by inversion of nonzero coordinates and Gauss sums on the difference kernel. The boundary \(r=0\) row/column has norm \(O(\sqrt p)\). For two distinct primes \(p,q\asymp Q_0\), the tensor norm is correspondingly \(O(\sqrt{pq})\).

The folded collision at a pair of primes is that of \(r_E=d_E/D_E\), with weights on the positive original \(P\) rosters. When two exact ratios agree, §2 costs \(LW\) in total (\(W\le n^4\) for this reorientation). Otherwise the nonzero polynomial-height integer \(d_E D_{E'}-d_{E'}D_E\) must be divisible by both primes, giving mean \(\ll L(W+T/Q_0^2)\) over distinct prime pairs. The early bad denominators have bounded/polylog rank on each *nonzero exact* \(D\), so they do not affect the lower of the exact class detector. The [actual branch square sieve](support-cm-each-affine-branch-conductor.md#1-a-positive-separated-price-for-a-literal-affine-branch) now gives the same \(Ln^5\) bound for \([R_{14|23}]\) against any product of two arbitrary separately chosen polynomial-height functions of these **diagonal** physical four-root shores. The tilted bound \(L\sqrt b\,n^2\sqrt T\) likewise holds with a genuine target colour in the same reorientation. A function of the previous four roots is not thereby proved unary on these diagonal rosters.

Apply the same bad-support partition as in [the six-branch proof](support-cm-each-affine-branch-conductor.md#2-same-stock-product-for-each-of-the-six-lines). On hypothetical excess \(T\ge n^{5+\delta}\), all three nonzero \(R\)'s simultaneously have product \(>n^{\delta-\epsilon}\) of actual primes with exponent not divisible by \(\ell\) outside any two independently earlier polynomial-height supports for their own true orientations. The first two use the existing affine branch result; the third uses the newly verified diagonal true ratio. These statements do **not** imply that the three products have disjoint names: (P) implies a common prime of any two entries belongs to all three. At a prime dividing \(R_{12|34}\) both other entries are congruent, but whether they are units and useful signed mass on that measure requires a separate transfer.

## 4. A native description of simultaneous hits, not a prime-sum price

Over a field of odd characteristic assume four nonzero distinct actual \(g_i\)'s and nonzero \(d_{ij}\)'s, with \(s=g_1-g_2=g_3-g_4\ne0\). If two \(R\)'s vanish, all three do. Then the four projective directions \([h_i:H_i]\) have precisely the cross-ratio of the four actual \(g_i\)'s: divide the two corresponding Plücker products, whose denominators are units on this chart. Equivalently there is a unique projectivity carrying each \(g_i\) to \([h_i:H_i]\). If \(v_i=c_i T(g_i,1)^t\) represents this projectivity, the additional determinant scale is \((\det T)^2\prod_i c_i=1\). Matching cross-ratios alone is not the whole condition.

For fixed actual first \(v_1,v_2\), use \(g_3=g_1+sw,g_4=g_2+sw\) and parametrize the projectivity between the first directions by \(\rho\ne0\). Write
\[
 w_3=(1+w)v_1-\rho w v_2,\qquad w_4=w v_1+\rho(1-w)v_2,
 \qquad v_i=\lambda_i w_i\ (i=3,4).
\]
The determinant of the two coefficient rows is \(\rho\), so their determinant product fixes \(\lambda_3\lambda_4=s^2/(\rho d_{12}^2)\). With \(q(h,H)=hH\), the true score product forces
\[
       \rho^2 d_{12}^4 (g_1+sw)(g_2+sw)
       =s^4 q(w_3)q(w_4).                                  \tag{K}
\]
For fixed \(w\notin\{-1,0,1\}\) this is a genuine degree-four equation in \(\rho\), since its right leading coefficient is \(s^4 w^2(1-w)^2 g_2^2\ne0\), and the left has degree two. Each allowed \(\rho\) admits at most four choices of the two \(\lambda_i\)'s by their nonzero actual scores \(g_i=\lambda_i^2 q(w_i)\). Thus the reduced pair \((v_3,v_4)\) has bounded fibre over **one actual native score** \(g_3\). Each \((h_i,H_i)\) in turn gives at most two actual residue chord pairs by the midpoint-square formula. When the actual roots are globally injective mod that particular prime, these are bounded physical fibres at that score. Conversely at fixed \(\rho\), (K) is a genuine quartic in \(w\) except the two possible values \(q(v_1-\rho v_2)=0\), where the leading term cannot be used without checking more. The bounded-score-fibre assertion uses the former direction and is unconditional on this live open.

This algebra does not show that the modulus of a joint hit is early named or that joint-hits have only fifth-power global mass after summing their actual varying primes. It identifies the extra native condition that such a proposed continuation must price, as well as the genuine branch where the other phase can be zero.

[Regression](../experiments/check_support_cm_three_recut_plucker_and_diagonal_ratio.js) checks the physical Plücker identity, its true diagonal norm readout and live same-prime joint hits, with both cubic types. It does not assert that any of the joint hits are supplied at the hypothesized excess scale or that their prime names are priced.
