# A nonuniversal linear residue relation prices the all-axis prime from two actual chords

This is an arithmetic receiver next to the genuine [all-axis commuting mark and physical rainbow bouquet](https://github.com/Su-long-ai/math/blob/25cb871d0568a1eb4adee1bbaddfac4e00abbabd/notes/original-all-axis-commuting-rainbow-prime-core.md). It **does not** assume that the bouquet, or a different raw-root graph, supplies the extra relation. The unrestricted scalar estimate is still open.

Let the original four directed scores be \(a,b,c,e\), with the exact scalar relation \(a+e=b+c\). Put
\[
        u=b,\qquad v=c,\qquad w=-e,\qquad a=u+v+w,\qquad
        V=\frac{\rho(u+v+w)}{\rho(u)\rho(v)\rho(w)},\quad
        \rho(z)=\frac{K+z}{K-z},
\]
where \(K\ne0\) is the true original fixed pole parameter. Permuting the three subordinate chords is real: a minus sign reverses that chord's physical endpoints, not a virtual score substitution.

Fix one small candidate menu of integer vectors \(m=(m_a,m_b,m_c,m_e)\), of size \(M^{o(1)}\) and polynomial coefficient height (for example the signed color-count vectors of any bounded-length walk). Count actually marked incidences \((\text{original eight-root record},q)\) for which:

* \(q\nmid 2K\) and all four true \(\rho\) factors are units at \(q\), \(V^k=1\bmod q\), but \(V\ne1\bmod q\). Here \(k\) is fixed and **odd**, which is allowed in the original positive supplier (take a sufficiently large fixed power of \(3\) if necessary). Alternatively one may use even \(k\) with the positivity envelope specified below. The actual individual-score isolation at the measured \(q\) is the same as in the all-axis core.
* The *same measured* \(q\) sees \(m_a a+m_b b+m_c c+m_e e=0\bmod q\) for one such \(m\) not proportional to \((1,-1,-1,1)\) modulo \(q\). For bounded coefficients and sufficiently large \(q\), excluding universal integer proportionality also excludes universal field proportionality unless all the resulting coefficients vanish modulo \(q\).

Then there are at most \(M^{o(1)}n^5\) such true octet/prime incidences. If a witness carries additional labels one counts the original incidences, not an unrestricted number of witnesses per incidence.

### Pre-name the actual prime, before the missing subordinate chord

Substituting the *exact* identity \(a=u+v+w\), the relation becomes
\[
 \lambda u+\mu v+\nu w\equiv0\bmod q,\qquad
 (\lambda,\mu,\nu)=(m_a+m_b,m_a+m_c,m_a-m_e).
\]
At least one coefficient is a unit modulo \(q\). Choose at most six orientations to put one such coefficient at \(\nu\). Expose just the two actual subordinate chords of scores \(u,v\) (four actual roots), and set the rational prediction \(w_0=-(\lambda u+\mu v)/\nu\). Its reduction really equals the still unread \(w\bmod q\). Thus
\[
    q\ \mid\ \operatorname{num}\!\left[
       \left(\frac{\rho(u+v+w_0)}{\rho(u)\rho(v)\rho(w_0)}\right)^k-1\right].       \tag{1}
\]
All rational factors here are defined as real numbers and units mod \(q\): an exact zero of a pole or numerator at the predicted arguments would also be a zero at their actual residues, contradicting the original live chart. We may choose the prediction before knowing or naming \(q\); later reject divisors of \(\nu\) in this orientation.

The integer in (1) is **nonzero at each eligible actual prefix**, not just a generically nonzero elimination polynomial. If its value were zero and \(k\) were odd, the predicted rational would equal \(1\) over the reals. For \((u,v,w_0)\) the uncancelled numerator minus denominator of that rational is
\[
 2K(u+v)(u+w_0)(v+w_0).
\]
This follows by expanding the four linear factors, or from the exact \(2KDts\) identity. One predicted axis would be exactly zero and hence the corresponding *actual* axis zero modulo \(q\). This gives \(V=1\bmod q\), against eligibility. The same proof works for even \(k\) if \(K\) exceeds the absolute value of all predicted arguments \(u,v,w_0,u+v+w_0\). A fixed bounded coefficient menu permits choosing this envelope once before the positive supplier; do not claim it for arbitrarily growing coefficients and a previously frozen smaller \(K\). Coefficient relations proportional to an axis \(u+v,\ u+w,\ v+w\) are automatically incompatible with the nontrivial marked support.

Consequently the actual \(q\) belongs to a divisor-many menu depending on just the two known actual chords, the fixed coefficient vector and fixed parameters. Polynomial height of the observed data, candidate coefficients and \(K\), with \(k\) fixed, suffices.

### Read the old chord, not an independent field mate

For each named \(q\), put \(S=u+v\). Since \(V\ne1\bmod q\), \(q\nmid S\). The one-variable rational function
\[
 W(z)=\frac{\rho(z+S)}{\rho(z)}
   =\frac{(K+z+S)(K-z)}{(K-z-S)(K+z)}
\]
has numerator minus denominator \(2KS\), and both quadratics have the same nonzero leading coefficient. It is nonconstant at \(q\). Since the true \(w\) obeys \(W(w)/[\rho(u)\rho(v)]\in\mu_k(\mathbb F_q)\), there are at most \(2k\) candidate residues for its true score. Choose one actual endpoint of that chord (\(\le n\) choices); individual-score isolation at this **same** \(q\) reads its actual mate. Its exact score then reads \(a=u+v+w\), whose nonzero binary score has \(M^{o(1)}\) genuine chord lifts. Multiplying by the measured polynomial-height name menu, the fixed orientation choices and the coefficient menu gives the asserted \(M^{o(1)}n^5\). Nothing here decodes a terminal from a different independent prime.

### What a cycle would have to deliver

An actual closed raw-endpoint walk whose edges are true chord witnesses in the four assigned residue roles has signed integer score sum zero by telescoping. It gives the above relation when its signed role-count vector is not universal. It need **not** be supported on two roles: the rational substitution pays any nonuniversal relation, using just two actual subordinate chords plus one true endpoint. But a raw walk can have universal signed role counts (including all counts zero), even if its **exact numerical** scores are distinct. In particular the same-residue rainbow relation among alternative \(e\)-chords in the cited all-axis bouquet only names \(q\) upon reading two actual alternative \(e\)-chords; telescoping that alternating relation does not itself give an extra coefficient relation on the four central scores. The missing supplier has to guarantee a nonuniversal vector on the same genuine incidences, not just an unrelated rainbow cycle.

[Exact regression](../experiments/check_support_all_axis_nonuniversal_linear_price.js) uses a genuine eight-root word of the native \(q=47,\ k=23\) rainbow fixture. Its subordinate exact scores \((-39611,-721,72757)\) satisfy the independently checked residue relation \(3u-v+w=0\bmod47\). The known prediction \(118112\) is not the true third score; its nonzero integer (1) already names \(47\), and after one actual head the original eight roots are recovered in that box. The regression tests the arithmetic receiver from a supplied relation, not a new cycle supplier.
