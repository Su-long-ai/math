# An exact weighted small-arc cut for true large-q hexagons

The [phase ceiling](large-q-weighted-phase-ceiling.md) exhibits coherent genuine long depth-one banks on some unit rational modes, including at one true \(q^4>M\). The **absolute continuous** contribution from sufficiently small neighborhoods of *all* \(p q^k\) modes can nevertheless be pruned unconditionally. The proof retains the real cubic frequencies, and uses modular **and real** separation jointly, before the absolute Hölder step. No true length window, prescribed scalar profile, or unweighted substitution is needed. The remaining integral outside these arcs is not bounded here.

## 1. A shifted finite Fourier identity with real resolution

Use the same notation \(P\asymp n^a,\ Q\asymp n^{1/2+\beta},\ M\asymp n^2\), independent true primes \(p\asymp P,\ q\asymp Q\), and common actual \(p,q,pq\)-light populations. Work on the one-sign monotone tail of the fixed integral cubic \(f\). At each true \(q\)-contact the \(q\)-derivative is a unit, after the [existing critical-row prune](large-q-hexagon-actual-cap-banks.md#1-the-three-true-q-derivatives-can-be-distinct-units).

At fixed \(p,q\), fixed two real \(p\)-rows \(i,j\), and any nonnegative weights at most one on the actual nonzero bank (including any independent deletion), let
\[
 G(\alpha)=\sum_{(x,y)} w_{x,y}e\bigl(\alpha(f(x)-f(y))\bigr),
 \quad W=\sum_{x,y}|w_{x,y}|,
 \quad W\ll M^\eta\,\frac{n^2}{P^2 Q}.
\]
For \(m=pq^k\), \(0<\lambda\le1\), let \(\Omega_{m,\lambda}\) be the union on the torus of all arcs of radius \(\lambda\) around \(c/m\). An arbitrary subcollection or subset is allowed. Then with harmless constants depending on \(f\),
\[
 \int_{\Omega_{m,\lambda}} |G(\alpha)|^3\,d\alpha
 \ll_f \lambda m\,W^2
       \Bigl[m_i\bigl(1+ R(\lambda)/m\bigr)\Bigr],       \tag{1}
\]
where \(m_i\) is the actual number of first endpoints in the bank's \(p\)-row, so \(m_i\ll M^\eta n/P\), and
\[
 R(\lambda)=\min(M,\lambda^{-1/3}).
\]
If the mate endpoints lie at comparable high dyadic height \(X\) on the cubic tail, one may instead take \(R(\lambda)=\min(M,\lambda^{-1}/X^2)\). There is no cardinality penalty for using a full, possibly partly overlapping, union of rational arcs. Further valid minima in the bracket in (1) are \(W\) and \(O_{f,\eta}(M^\eta(1+1/(\lambda m)))\); neither is required below.

**Proof.** Let \(K(\xi)=(\sin(\pi\xi/(2\lambda))/(\pi\xi/(2\lambda)))^2\). It is positive and bounded below on \([-\lambda,\lambda]\), and its Fourier transform is nonnegative, supported on \(|u|\le (2\lambda)^{-1}\), and bounded by \(2\lambda\). Write \(v=f(x)-f(y)\). By the exact sum over \(c\bmod m\),
\[
 \begin{split}
 \int_{\Omega_{m,\lambda}} |G(\alpha)|^2\,d\alpha
 &\ll \sum_{c\bmod m}\int_{\mathbb R}
           K(\xi)|G(c/m+\xi)|^2\,d\xi  \\
 &\ll \lambda m
       \sum_{\substack{(x,y),(x',y')\\
          v'\equiv v\pmod m,\ |v'-v|\le1/(2\lambda)}}
          |w_{x,y}w_{x',y'}|.                              \tag{2}
 \end{split}
\]
This step uses real offsets; a one-digit statistic alone would not keep the inequality on \(|v'-v|\).

Given \(v\) and a possible first actual root \(x'\), its mate satisfies \(y'\equiv x'\bmod q\). Its prescribed value modulo \(q^k\) has at most one root residue in that true \(q\)-row by the unit derivative and elementary successive Hensel lifts. Its independently prescribed \(p\)-row then gives one class modulo \(m\). The real condition in (2) places \(f(y')\) in an interval of length \(O(\lambda^{-1})\), hence \(y'\) in an interval of diameter \(O_f(R(\lambda))\). On the whole monotone tail the cubic has the inverse bound \(|f(y_1)-f(y_2)|\gg_f|y_1-y_2|^3\), by integrating its derivative; at height \(X\), use \(|f'|\gg_f X^2\). Therefore the total weight of these mates is at most \(O_f(m_i(1+R(\lambda)/m))\), without giving unobserved integers the status of roots. The optional score minimum follows because the number of congruent \(v'\) in the real interval is \(O(1+1/(\lambda m))\), and each exact nonzero score has divisor-many actual pairs. Applying \(\|G\|_\infty\le W\) to (2) proves (1).

## 2. True arc contribution after all row and prime sums

At each cyclic triple of real \(p\)-rows, apply Hölder \((3,3,3)\) over the common arc union in (1) to the three actual directed banks, or to their weighted partitions by the \(q\)-derivative. In the latter case, for derivatives \(\rho\), each bank's parameters \(W_\rho,m_{i,\rho}\) are additive over the disjoint row groups. For any mask on the three derivative labels, use the triangle inequality across allowed triples and then
\[
 \sum_\rho W_\rho^{2/3}m_{i,\rho}^{1/3}
 \le \left(\sum_\rho W_\rho\right)^{2/3}
      \left(\sum_\rho m_{i,\rho}\right)^{1/3}.
\]
Thus pairwise derivative separation, or any separately prescribed filter inside each bank, costs no new factor. If global distinctness of the six roots must persist pointwise, one can first use six fixed disjoint role pools, by averaging a six-way partition of the original positive exact count. Alternatively enlarge independent banks before comparing exact coefficients, whose weights are nonnegative; no triangle inequality for an arbitrary tuple-dependent Fourier mask is asserted.

Sum \(O(P^3)\) cyclic row patterns and \(O(PQ)\) actual prime labels. The total absolute small-arc integral is bounded by
\[
 \boxed{\quad
 U_k(\lambda)\ll_{f,\eta} M^\eta n^5
        \left(\lambda Q^{k-1}
                    +\frac{\lambda R(\lambda)}{P Q}\right).\quad}    \tag{3}
\]
For example at comparable height \(X\) the second term is at most \(M^\eta n^5/(X^2 P Q)\), even if the endpoints span their full dyadic range.

At the forced scale \(L_*=n^{4+\delta}/(P Q^2)\), the two relative factors, ignoring subpower, are
\[
 n^{1-\delta} P Q^{k+1}\lambda,\qquad
 n^{1-\delta}Q\lambda R(\lambda).
\]
Hence at \(k=2,3,4\) one can remove all arcs of radius smaller by a fixed power than
\[
 \lambda_k = n^{-1+\delta}/(P Q^{k+1})
\]
as long as the second factor is also power-small (it is in the intended small-excess critical window, even using \(R(\lambda)\le\lambda^{-1/3}\)). In particular all \(q^2,q^3,q^4\) central packets of radius \(M^{-2}\) are absorbed with strict small-parameter margins. At the local \(p q\)-cell reciprocal-curvature width \(\lambda=(MP^2Q^2)^{-1}\), the first relative factor is \(n^{-1-\delta}Q^{k-1}/P\). This covers all \(q^2\) arcs and also \(q^3\) if \(2\beta<a+\delta\) with margin. For \(q^4\), that width is still too large by about a factor \(n^{1/2}\) at small parameters; the sharper bound does not assume local root sixth restriction in order to cover the smaller windows.

## 3. The size of the known coherent windows

At one \(q\), the genuine fourth-digit construction in [the ceiling](large-q-weighted-phase-ceiling.md#4-fourth-digit-phase-obstruction-beyond-the-crt-lifting-range) has a normalized digit interval of width \(H\asymp n q^3/M\), actual bank weights \(W\asymp n^2/(p^2 q)\), and \(\asymp q^3/H\) coherent unit modes per fundamental \(1/q\) period. At every such mode and every \(|\xi|\le c M^{-3}\), all selected long-bank terms on each fixed \(p\)-row pattern have small phase after its constant mod-\(p\) character is removed; their cyclic products have no such character. This gives an absolute-integral lower of order \(\lambda p q^4 W^3/H\) on those arcs with \(\lambda\asymp M^{-3}\), even with the three derivative groups distinct. The general upper (1) for the same fixed row pattern and full \(p q^4\) arc grid is \(\lambda p q^4 W^2(n/P)\), up to subpower. Their ratio (upper/lower) is of order at most \(P Q^4/M\asymp n^{a+4\beta}\), apart from subpower loss. Thus the discrete modular wave is not small, and a simple generic bound of square-root size on those mode samples would be false. Nevertheless at its proven real width \(M^{-3}\), even the full all-\(q\) upper (3) for \(k=4\) is below the needed forced scale by a power \(n^{5/2+\delta-a-5\beta}\) (plus the smaller second term).

This is an absolute **small-arc** comparison, not a lower bound on the count of genuine exact scalar-zero hexagons: every isolated signed packet can be cancelled by the complement in the exact torus integral. Nor does (3) bound that complement. A surviving large exact count after this prune would have to use genuinely broader packets or phases off these controlled rational masks.
