# No empty local interior fibre from even a large early splitting field

**General fixed cubic; unrestricted scalar \(E_8\) OPEN.** This is a completed finite-field obstruction, not an integer family and not an equidistribution statement on an actual sparse roster. In the [true score parallelogram](https://github.com/Su-long-ai/math/blob/6fb18fba33ecc0680633686af4cd60622dbddf7b/notes/original-four-sided-curvature-replant.md), fix the four actual early roots at a good prime and fix any one nonexceptional interior cross-ratio residue. There are uniformly \(\asymp q^2\) genuine raw target residues for large \(q\); in particular no opening based solely on a prescribed early Frobenius type can make this full local target fibre empty. The estimate holds at the same field place, not at an independent probe.

## Exact target model and a geometric integral conic cover

Let \(q\) be prime, \(\operatorname{char}\mathbb F_q>3\); use \(f(x)=x^3+\kappa x\). Adopt the [opposite curvature sign convention](https://github.com/Su-long-ai/math/blob/694f6de1b7c0deaff4391827c611cdfed93af41b/notes/support-curvature-four-root-derivative-content-price.md), \(c(P)=g(P)/(x-y)^2\) for \(g(P)=f(x)-f(y)\); the cross-ratio is unchanged. Let the four early raw residues be physically distinct with nonzero gaps, nonzero true score lag \(s\), and curvatures \(a\ne b\). For \(z\in\mathbb F_q\setminus\{0,1\}\) the target curvature pair satisfies
\[
       d=\beta+\mu/(c-\alpha),\qquad
       \alpha=a-(a-b)/z,\quad\beta=b+(a-b)/z,\quad
       \mu=(a-b)^2(z-1)/z^2\ne0 .
\]
In this proof a letter \(c\) denotes a finite candidate value for the opposite first curvature. The second value \(d\) is its indicated nonconstant Möbius image. Remove \(O(1)\) values of \(c\) where \(d\) is infinite or either \(c,d\) vanishes or has square \(\kappa\); also remove the \(O(1)\) values making \(a-c,b-d,c-d\) zero. These bounds use a nonzero Möbius determinant and \(d(c)\ne c\) identically because \(\mu\ne0\) and the graph is nonaffine. All exclusions are uniform in the early rows, \(s,\kappa,z\).

With physical gaps \(h=x-y,k=v-w\), and physical midpoint sums \(u=x+y,v_*=v+w\), the exact target equations (in these residue coordinates) become
\[
 c h^2-d k^2=s,\qquad
 3u^2=-h^2+4ch-4\kappa,\qquad
 3v_*^2=-k^2+4dk-4\kappa .
\tag{1}
\]
Conversely a solution of (1) with \(h k\ne0\) gives exactly the ordered physical endpoints via \((u\pm h)/2,(v_*\pm k)/2\). There is no extra quotient or multiplicity from this change of coordinates.

The projective completion of the first equation is a smooth geometric conic \(B\): all of \(c,d,s\) are nonzero. Work over \(\overline{\mathbb F_q}\). Write \(P(h)=-h^2+4ch-4\kappa\), \(Q(k)=-k^2+4dk-4\kappa\). The two roots of \(P\) are distinct and have sum \(4c\ne0\). At least one root \(h_0\) has two points on \(B\) with \(k=\pm k_0\ne0\), because if both roots allowed \(k=0\) their squares would be the same, contradicting their nonzero sum. At those two points \(h\) is a smooth local coordinate by the nonzero \(k\)-derivative of the conic, so the first squareclass \(P(h)\) has a simple zero at each. The polynomial \(Q\) cannot vanish at both \(k_0\) and \(-k_0\), since their difference in \(Q\)-value is \(8dk_0\ne0\). Thus \(P\) has an odd zero at a point where \(Q\) is a unit. Swap the two variables to find an odd zero for \(Q\) where \(P\) is a unit. The two squareclasses are therefore independent in \(\overline{\mathbb F_q}(B)^\times/\overline{\mathbb F_q}(B)^{\times2}\), including at every admitted \(c,d\), not just over a generic residue function field.

It follows that the normalization of (1) is a geometrically integral degree-four cover of \(B\), with bounded genus. For example each quadratic can ramify only at the at most four zeros above its two roots and at the two conic infinity points. Applying tame Riemann–Hurwitz to the two quadratic steps gives a uniform constant. There are only \(O(1)\) points over these zeros and poles; away from them the affine square-root cover is étale and unchanged by normalization. The Weil curve estimate gives \(q+O(\sqrt q)\) affine solutions at each admissible \(c\).

## Genuine privacy and normalization of the local null

The rational functions \(h,k\) are nonconstant on the conic and their polar divisors on the cover have bounded degrees; \(u,v_*\) have poles only there, of bounded orders from (1). Thus every bounded-degree nonzero polynomial in these four functions has only boundedly many zeros on the compactified curve. This pays \(h=0,k=0\), and \(t=0\) (the original crossing score, prescribing \(c h^2=g(P)\)). For any endpoint equal to a specified early residue, change the sign of its own midpoint \(u\) or \(v_*\) by its independent deck involution. An identity would force that midpoint identically zero; it is not. The same argument pays equality up to sign of endpoints from the different target chords; equality up to sign on one chord would make its gap or its midpoint zero. A fixed finite additional menu of forbidden scores can likewise be avoided. Each endpoint is a nonconstant function so its composition with the nonconstant cubic is nonconstant. For equality up to sign between scores on different target chords use a deck sign change on the first midpoint. The resulting difference for the first head is \(f((u+h)/2)-f((-u+h)/2)\), precisely the first chord's original score sum \(u(ch+2h^2+2\kappa)/3\), a nonzero function. For signed-score equality within a single chord, use its same sum or its nonzero difference \(ch^2\). The other sign choices are identical after a harmless overall sign. All the counted exclusions are uniform for any fixed finite list; this does not imply simultaneous injectivity against an entire sparse growing set.

Summing over the \(q-O(1)\) allowed actual first curvature values counts each target once. The removed \(c\)-values contribute at most \(O(q)\) to the whole physical fibre: a finite compatible \(d\) remains uniquely determined, and \(ch^2-dk^2=s\) has \(O(q)\) solutions even if exactly one of \(c,d\) vanishes (both zero is impossible). There are at most four midpoint pairs per gap pair. Thus the total is
\[
                q^2+O(q^{3/2})
\]
all-eight-private raw completions (and with the stated finite score screens if requested). Constants are independent of \(a,b,s,z,\kappa\) in the admitted range. The argument applies in particular to every good interior \(z\) selected by a primitive filter from [the high-rank early splitting theorem](https://github.com/Su-long-ai/math/blob/119fc694cbfe47e3d5e9e86247700a5fc6d6ae31/notes/support-uniform-2-branch-ramification-split.md), at any split prime also outside the actual early gaps, crossing-lag exclusions if needed and \(s(a-b)=0\). One can put the latter early exclusions in the filter's \(H(U)\). There is no shortage of full-field finite completions even with arbitrarily many fixed early squareclasses all split. A contradiction will need actual integer availability, a further genuine shared condition, or a quantitative comparison on the original weight; a full-field empty-fibre argument cannot supply it.

The [finite raw regression](../experiments/check_support_uniform_interior_conic_null.js) verifies these equations against direct endpoint reconstruction in pure and nonpure cases, with genuine integer early roots, actual original residues \(z\), synthetic additional interior values, and finite signed privacy. These checks do not estimate any original unbounded-height scalar moment.
