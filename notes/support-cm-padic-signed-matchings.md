# High prime powers in two true CM recuts force one actual signed matching at smaller depth

**Scope: exact local arithmetic, not a new prime supply or a new global scalar bound.** The [single-shore denominator theorem](https://github.com/Su-long-ai/math/blob/ce84c5b1455cc23336bdd47cbdd452b22dd9689a/notes/support-cm-single-shore-common-denominator.md) already prices the squarefree support on the genuine hereditary stock and does not need this lemma. Here is a separate quantified lifting statement: if \(p^e\) divides the true common score and **two** genuine same-shore curvature numerators, one literal matching's two true signed cubic sums are both divisible by at least \(p^{\lceil e/16\rceil}\) for \(p>3\). The only losses at \(p=2,3\) are one digit in the stated bound. No arbitrary signed difference is passed off as a summand of the original score.

## Signed quartet and physical recuts

For the real signed quartet \(b=(x,v,-y,-u)\) let
\[
       s=\sum f(b_i),\qquad L=\sum b_i,\qquad Q_2=\sum b_i^2,\qquad f(z)=z^3+\kappa z .
\]
Use the true recut numerators \(N_1,N_2\) of \((x,y;u,v)\) and \((x,u;y,v)\). For either of the corresponding pairings \(\pi\), the exact physical formula is \(s-N_\pi=L W_\pi\) with \(W_\pi=Q_2+2\kappa-m_\pi\) and \(m_\pi=b_i b_j+b_k b_l\). Their difference is \(N_1-N_2=L(u-y)(x-v)\). Thus any duplicate induced by that last quotient lies in different pairs of **both** recuts.

Let \(p^e\mid s,N_1,N_2\), with \(e\ge1\). If \(v_p(L)\ge\lceil e/2\rceil\), then modulo the corresponding \(p\)-power the exact cubic sum is, up to sign,
\[
              3(b_1+b_2)(b_1+b_3)(b_2+b_3).
\]
This follows by substituting \(b_4=-(b_1+b_2+b_3)\), valid to that precision, with the \(\kappa L\) term zero. Therefore one actual raw signed sum, hence also its true cubic sum by oddness, has valuation at least \(\lceil(\lceil e/2\rceil-v_p(3))/3\rceil\). The complementary true cubic sum is also divisible because their sum is exactly \(s\).

Otherwise put \(m=e-v_p(L)\), which is at least \(e/2\). Both \(W_\pi\) vanish modulo \(p^m\), and the difference of the recuts forces \(p^m\) to divide the product of the two signed raw differences. At least one duplicate holds modulo \(p^{\lceil m/2\rceil}\). Write the two duplicates as \(a,a\) at that precision and the remaining actual signed entries as \(b,c\), with \(r=b+c,\ w=bc\). Put \(e_1=\min(m,\ v_p(\text{chosen duplicate difference}))\ge \lceil e/4\rceil\). Working modulo \(p^{e_1}\), one of the literal \(W_\pi\)'s is
\[
   W_0=2a^2+r^2-2w+2\kappa-ar,\qquad s_0=2f(a)+f(b)+f(c).
\]
Both vanish to precision \(p^{e_1}\), and the exact polynomial identity
\[
             2s_0-3rW_0=(a-r)\bigl(2W_0-(b-c)^2\bigr)
\]
gives \(p^{e_1}\mid(a-r)(b-c)^2\). There are only two branches:

* If \(r\equiv a\bmod p^{\lceil e_1/2\rceil}\), then \(2w\equiv2(a^2+\kappa)\) at that precision. Using \(b^2-rb+w=0\), one gets \(2f(b)=2(r^2-w+\kappa)b-2rw\), hence \(2(f(a)+f(b))\equiv0\).
* Otherwise \(b\equiv c\bmod p^{\lceil e_1/4\rceil}\). Then \(W_0\equiv2(a^2-ab+b^2+\kappa)\), so \(2(f(a)+f(b))\equiv0\) using its true binary cubic sum factorization.

Here \(a\) is one of the actual signed roots, and \(b\) is another actual slot, not an arbitrary formal lift. This yields one literal score sum at precision at least \(\lceil e/16\rceil-v_p(2)\) and the other complementary score sum at the same precision since the exact \(s\) contains both. Combining with the \(L=0\) branch proves the asserted \(\lceil e/16\rceil\) for \(p>3\) and the bound \(\max(0,\lceil e/16\rceil-1)\) at \(2,3\).

Thus if \(D=\gcd(s,N_1,N_2)\), its adjusted support \(D'=D/\gcd(D,6^{16})\) can be assigned to the three literal matchings according to the above local choices. Write \(m_\pi\) for the product of the assigned \(p^{\lceil v_p(D')/16\rceil}\). Then \(D'\mid(m_1m_2m_3)^{16}\), and each \(m_\pi\) really divides both nonzero signed score summands (when those true integer scores are nonzero on the private stock). Neither the same matching at every prime nor **full** divisibility by \(p^e\) is claimed. The earlier hot-list argument continues to use the original positive row weighting and the exact \(s\); this local strengthening does not need to reprove it or assume the modulus occurs.

[Regression](../experiments/check_support_cm_padic_signed_matchings.js) checks the squared-duplicate factorization, exhaustive small modular charts, and all three high-precision physical branches on perturbed genuine integer quartets.
