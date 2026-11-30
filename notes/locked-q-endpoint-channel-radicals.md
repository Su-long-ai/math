# Actual endpoint channel radicals after the ordered \(q\)-row lock

**A genuine fourth-scale exceptional cut and a marked reduction, not a generic fourth-scale upper.** Work in the eight-distinct branch of the [ordered bottom \(q\)-row lock](locked-q-row-octagons-or-large-q-hexagons.md), at acquired mass \(T/(P^2Q^2(\log n)^{O(1)})\) when that branch survives. Use its notation, common actual light \(q,p,pq\)-cells, \(P=n^a,\ Q=n^b\) with \(b>1/2\), \(T\ge n^{5+\delta}\), and \(f(X)=X^3+kX\) in integral depressed coordinates. Allow polynomial-height \(k\). Fix the entire actual anchor block \(B_1\), including its true labels and exact level \(d\ne0\). Let the partner be \(B_2=(x,y,u,v)\), \(h=x-y-u+v\). Its same ordered bottom \(q\)-cells are known from the anchor, \(q\mid x-u\), and \(d\equiv f(v)-f(y)\not\equiv0\pmod q\), hence \(h\equiv v-y\ne0\pmod q\).

## 1. Single numeric channels and the exceptional \(B=d^2\) branch

For either *actual signed bottom endpoint* \(z=v\) or \(z=-y\) of the partner, use the integer channels \(A(h,z),B(h,z)\) of [the two-channel note](actual-endpoint-two-prime-channels.md). Their roles cannot be replaced by endpoints of the anchor in the completion argument. The fixed numeric fibres of \(A\) are divisor-size: \(h\mid A+d\), followed by a quadratic in \(z\), unless \(A=-d\). In that case \(3(2z-h)^2+h^2=-4k\), and \(h\ne0\) gives either no solutions or the uniform positive binary norm divisor bound. For \(B\ne d^2\), \(h\mid B-d^2\), followed by a quartic in \(z\) with nonzero leading coefficient at \(h\ne0\). This includes both zero numerical channels.

Given actual \(d,h,z\), the remaining signed triple \(r_1,r_2,r_3\) has fixed sum \(m=h-z\) and fixed score \(d-f(z)\). The identity
\[
       f(m)-d+f(z)=3(r_1+r_2)(r_2+r_3)(r_3+r_1)
\]
then fixes a nonzero product on the distinct-absolute-root piece. The ordered triple of factors and hence the actual remaining roots have divisor-many possibilities. The other true labels attach by divisors of their actual nonzero gaps.

**Exceptional \(B=d^2\), for every \(k\).** Modulo \(q>3\), let \(w\) denote the *other* signed bottom endpoint. The virtual pair is exactly \(z,w\) in these residues: \(h=z+w\), \(d=f(z)+f(w)\) there. Since \(h\) is a unit, the exceptional equation implies
\[
      (z^2-zw+w^2+k)^2
      -9(3z^2+k)(z^2+zw+w^2+k)=0\pmod q.                    \tag{1}
\]
Indeed \(d=h(z^2-zw+w^2+k)\) and the channel reduces to \(B=9h^2(3z^2+k)(z^2+zw+w^2+k)\). For fixed \(z\bmod q\), (1) is **monic quartic** in \(w\bmod q\); it therefore constrains the two *anchor* bottom rows as well, because they are ordered and common.

At fixed \(p,q\), expose the first anchor bottom root freely and the other in at most four actual light \(q\)-cells, costing \(M^\eta n^2/Q\). Expose its first top root in the \(p\)-row of its own mate, and the other in the prescribed \(pq\)-cell: \(M^\eta n^2/(P^2Q)\). Sum \(p,q\) and attach the genuine crossed labels by divisors. The total **anchor** budget in this branch is \(M^\eta n^4/(P Q)\), not \(M^\eta n^4/P\). For each such anchor expose the candidate \(z\) in its prescribed \(q\)-row, at most \(M^\eta n/Q\); the equation \(B(h,z)=d^2\) is monic of degree six in \(h\), and the preceding exact three-root factorization completes the partner. Thus the aggregate exceptional count is
\[
                           O_\eta(M^\eta n^5/(P Q^2))
                           \ll_\eta M^\eta n^4/P .
\]
It is lower order relative to the acquired mass for \(a<\delta\). This is not the general-\(k\) numerical two-coordinate finiteness assertion that fails to follow by monicity alone.

## 2. Ordinary radicals at the acquired scale

Let \(L(B_1)\ne0\) be any polynomial-height integer mask supplied by the full actual anchor, including its marks \(p,q,s_1\). Define the outside radical of a **nonzero** integer tag to be the product of its distinct prime divisors not dividing \(L(B_1)\). If this radical is \(\le n^\tau\), first choose it in \(O(n^\tau)\) ways. The possible polynomial-height integer tags supported on the resulting prime set are divisor-size: for any fixed \(\nu>0\), the truncated Rankin bound is \(Y^\nu\prod_{\ell\mid L\,r}(1-\ell^{-\nu})^{-1}=Y^\nu M^{o(1)}\) for the relevant polynomial size limit \(Y\) and chosen radical \(r\). Then use the numeric fibres above and the raw actual anchor budget \(M^\eta n^4/P\). Across all locked pairs the failure count per endpoint/channel is
\[
           O_\eta\!\left(M^\eta
                  \left(\frac{n^{4+\tau}}{P}
                         +\frac{n^5}{P Q^2}\right)\right),             \tag{2}
\]
with the zero tags using their numerical fibre directly. Thus \(\tau+a+2b-1<\delta\), with a fixed margin and \(a<\delta\), forces all four channels \(A(h,v),A(h,-y),B(h,v),B(h,-y)\) simultaneously to have polynomially large outside ordinary radicals on the surviving eight-distinct acquired mass. Apply (2) to a finite union of supplied masks if needed.

The mask may not be supplied after seeing a free partner endpoint, partner \(h\), or its independent \(s_2\); such data would need a separately justified list budget. In particular, outside radicals can still share moving partner primes, and are not statements about odd valuations. At the already locked \(q\), \(A=0\) is automatic; \(B\) is a \(q\)-unit if \(f'(z)\) and \(2f(z)-d\) are \(q\)-units. No universally forced independent second prime follows from these local observations.

## 3. A stripped code using only genuine gap and sum factors

Write the actual top ordinary difference as \(\ell=x-u\), the bottom difference as \(v-y=h-\ell\), and put \(S_t=x+u,\ T_b=y+v\). Define
\[
 C_-=(x-y)(u+y),\qquad C_+=(v-u)(x+v).
\]
All factors are nonzero on the genuine common-sign distinct-root piece. The exact identities are
\[
 \begin{split}
 A(h,v)&=-3\ell C_-,\qquad A(h,-y)=3\ell C_+,\\
 C_-+C_+&=hT_b,\qquad 2(C_--C_+)=S_t^2-T_b^2-h^2 .
 \end{split}
\]
The first line uses the signed triple product from §1. For fixed nonzero numeric \(C_-C_+\), factor it to recover the ordered \(C_-,C_+\) in divisor-many ways. Then \(h,T_b\) follow by factoring \(hT_b\ne0\), and \(S_t\) from its square. At the known scalar level the remaining \(\ell\) solves
\[
 4d=\ell^3+(h-\ell)^3+(3S_t^2+4k)\ell+(3T_b^2+4k)(h-\ell),
\]
a quadratic with leading coefficient \(3h\ne0\). This recovers all four roots up to a constant factor. Thus the outside radical of \(C_-C_+\) itself can be forced \(>n^\tau\) by the \(M^\eta n^{4+\tau}/P\) budget alone. It no longer counts the inherited factor \(\ell\) in both \(A\)-channels; its primes witness actual own-gap or actual signed-reflection congruences. No assertion is made that both stripped factors separately have large outside radicals.

Two alternate exact thin codes cost the same divisor factor. At a supplied nonzero \(hT_b\) and prescribed squareclass \(e=[C_-C_+]\), use the nonzero binary norm \((C_--C_+)^2+4e w^2=(hT_b)^2\). At a supplied \(h\ne0\) and exact ratio \(R=C_-/C_+\), put \(\rho=2(R-1)/(R+1)\); \(R=-1,0\) are excluded. The equation \(S_t^2-(T_b+\rho h/2)^2=(1-\rho^2/4)h^2\ne0\) is a difference of squares after clearing polynomial-height denominators. In both cases recover the remaining lengths as above. These are exact supplied labels, not consequences of the ordered residue lock. The remaining arithmetic problem is a joint upper on the genuine outside-radical sector of the locked pairs.

[Exact regression](../experiments/locked_q_endpoint_channel_checks.py) checks the stripped identities on the real octagon, the all-\(k\) local quartic including a \(k\ne0\) exceptional residue, and the distinction between exceptional residue and exceptional numerical value.

## 4. Separate typed strips and two private actual prime supports

Two different products also have thin numeric fibres, with explicit zero-norm exceptions. Define
\[
 \begin{array}{lll}
 L_1=x-y,&L_2=v-u,&P_{\rm own}=L_1L_2,\\
 C_1=x+v,&C_2=u+y,&P_{\rm ref}=C_1C_2.
 \end{array}
\]
Here \(L_i\ne0\), \(C_i\ne0\) and \(h=L_1+L_2=C_1-C_2\ne0\). At fixed \(d\), factoring \(P_{\rm own}\) gives the ordered lengths; its true centers satisfy
\[
  3[L_1(x+y)^2+L_2(v+u)^2]=4d-L_1^3-L_2^3-4kh .
\]
Factoring \(P_{\rm ref}\) instead gives the two sums; their true differences satisfy
\[
  3[C_1(x-v)^2-C_2(u-y)^2]=4d-C_1^3+C_2^3-4kh .
\]
If the respective right side is nonzero, the uniform inhomogeneous binary norm bound gives divisor-many solutions for these two centers or differences, hence for the true block. A split form is handled by a difference of squares; for indefinite nonsplit forms the polynomial-height cutoff on both embeddings bounds the number of generators per ideal by \(O(\log M)\).

For either zero-norm type, the corresponding lengths or sums are themselves divisor-size at fixed \(d\ne0\), by factoring the nonzero binary score for \(g(X)=X^3+4kX\). For a partner block with its ordered bottom \(q\)-rows known, choose one actual bottom root in its light \(q\)-row, then use the homogeneous quadratic and the known lengths or sums for at most a constant number of remaining roots. In the own case \(y\) fixes \(x=y+L_1\), and then the other center has at most two values; in the reflection case \(y\) fixes \(u=C_2-y\), and then the other difference has at most two values. Thus either zero-norm partner costs \(M^\eta n/Q\) at the fixed anchor.

For an **anchor** with either zero-norm type, write its top \(q\)-row as \(\alpha\), its bottom rows as \(b=y\bmod q,c=v\bmod q\), and \(D=b^2+bc+c^2\). Reducing the zero-norm equations modulo \(q>3\), using \(h=c-b\ne0\) and \(d=h(D+k)\), gives, respectively,
\[
                \alpha^2-\alpha(b+c)-D=0,\qquad
                \alpha^2+\alpha(b+c)-D=0 .
\]
Thus after exposing the two actual bottom roots there are at most two possible top \(q\)-rows. Its two actual top roots each lie in known \(pq\)-cells. This lowers the raw anchor count to \(M^\eta n^4/(P Q)\) for either type. **Every** combination in which the two blocks are separately degenerate for some type, even different types, therefore costs \(M^\eta n^5/(P Q^2)\). Prune this budget before orienting the comparison. At least one and the same true block now has both norms nonzero. Orient that block as the partner, and use the raw \(M^\eta n^4/P\) factor in both ordered orientations as in §2. The two typed products on this same partner then both have outside radicals \(>n^\tau\) relative to an anchor-only supplied mask, at the same strict \(\tau+a+2b-1<\delta\).

**Optional record-pruned strengthening: both typed radicals can be made private.** It must be imposed *before* the \(q\)-row Cauchy lock, on the original mixed mass \(T/P\), not by spending the record error directly against (1) of the ordered-row note. On its actual primitive affine record, invoke [the absolute residue triple cut](record-absolute-mark-primitivity.md#2-overlapping-absolute-matches). Every pair consisting of an own gap and a same-sign sum shares an endpoint, and their common divisor makes three distinct actual normalized roots equal **up to sign** modulo that divisor. Since the normalized score is odd, the three scores are then in one absolute residue orbit. The part of \(\gcd(|P_{\rm own}|,|P_{\rm ref}|)\) outside the fixed normalization scale is bounded by the product of the four corresponding scale-coprime pairwise gcds, prime by prime. Therefore a value \(\ge M^\rho\) forces one such triple at modulus \(\ge M^{\rho/4}\). This costs \(O(T M^{-c})\) at original scale, times a bounded label multiplicity, and is negligible against \(T/P\) for \(a\) sufficiently small. The same intrinsic pre-lock pruning also makes either of the block's genuine crossed primes \(q,s_2\) a unit on every typed factor: each would otherwise, together with its own marked chord, give just such a triple. Choose \(\rho\) below the two crossed scales as measured in \(M\).

Include the normalization scale and anchor's supplied data in the mask (as well as \(p\)). If \(\rho<\sigma\tau/2\) when \(n\ge M^\sigma\), the product of shared outside primes is \(<n^{\tau/2}\). The two outside radicals on the same nondegenerate partner therefore each retain \(>n^{\tau/2}\) after excluding the entire other typed product; these are disjoint supports. Assign each prime to one of its at most two actual factors to see that **one genuine own gap** and **one genuine reflected same-sign sum** each carry a squarefree divisor \(>n^{\tau/4}\), prime to the other typed product, the anchor mask, and the prescribed \(p,q,s_2\). No particular choice of gap or sum is forced, and these new divisor values are not known from the anchor. This conclusion genuinely distinguishes the two types; the untreated estimate is still the weighted coupled count with the new actual supports.
