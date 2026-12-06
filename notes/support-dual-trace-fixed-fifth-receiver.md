# Two internal trace abscissae and the same fifth raw root across any prime product

**Unrestricted scalar E8 OPEN.** This is a residue receiver on the actual three physical pairings, not a proof that their two residues are supplied at most old or fresh primes. It sharpens the [literal three-trace old-lag study](https://github.com/Su-long-ai/math/blob/962c8d8ea7bddf8d794fcddf624e5f36d1abde2b/notes/support-original-old-prime-trace-spectrum.md) in a distinct direction: the *same* raw fifth position can be used at every prime, even if the two named pairing labels change.

## 1. Uniform fixed-slot finite field receiver, with zero strata treated

Work over any algebraically closed field of characteristic \(>3\) or zero. Fix \(\kappa\), the true score \(s=\sum_i(b_i^3+\kappa b_i)\), and one physical signed raw position, say \(b_1=x\). In the chart of four pairwise distinct \(b_i\) and \(\ell=\sum b_i\ne0\), prescribing any two different pairing abscissa numerators \(N_i,N_j\) gives at most \(27\) possible triples of the other three signed raw roots. No hypothesis that either specified \(N\) is nonzero, generic, or even different from \(s\) is needed. The upper concerns distinct triples, not their multiplicities modulo prime powers.

By permuting the other three physical slots we can use \(m_1=xb_2+b_3b_4,\ m_2=xb_3+b_2b_4\). Put \(Q_i=\sum b_r^2+2\kappa-m_i\). The equations are \(N_i=s-\ell Q_i\). Suppose there were a curve in their common fibre, meeting the stated chart. On its normalized projective closure choose a place where at least one of \(b_2,b_3,b_4\) has a pole, and let \(d>0\) be their largest pole order. Use \(c_2,c_3,c_4\) for their leading coefficients at order \(d\), at least one nonzero. From the score, \(\sum c_r^3=0\).

* If \(L=\sum_{r=2}^4 c_r\ne0\), then \(\ell\) has a pole and bounded \(N_1,N_2\) force both quadratic leading forms \(\sum c_r^2-c_3c_4\) and \(\sum c_r^2-c_2c_4\) to vanish. Thus \(c_4(c_2-c_3)=0\). If \(c_4=0\), a nonzero ratio \(r=c_3/c_2\) must satisfy \(r^2=r^3=-1\), impossible. If \(c_2=c_3\), they are nonzero and \(r=c_4/c_2\) must satisfy \(r^2-r+2=0,\ r^3=-2\), giving \(r=0\) and then \(2=0\), impossible.
* If \(L=0\), the identity \(\sum c_r^3=3c_2c_3c_4\) makes exactly one leading coefficient zero, and the other two opposite. The quadratic leading coefficients of the two \(Q_i\)'s are each 2 or 3 times the same nonzero square, so both actual \(N_i-s\) are nonzero and \(\operatorname{ord}(\ell)=2d\). If the leading coefficients agree, then the *constant* \(N_1=N_2\). But \(m_1-m_2=(x-b_4)(b_2-b_3)\ne0\) on the live signed chart, so \(N_1\ne N_2\). Otherwise arrange by symmetry that \(b_3,b_4\) are the two opposite poles and that \(Q_1\) has coefficient 3 while \(Q_2\) has coefficient 2. Then \(2Q_1-3Q_2=0\) identically.

For this last case put \(v=b_3-b_4,\ w=b_3+b_4,\ r=x+b_2=\ell-w\). Here \(v\) has pole order \(d\). If \(b_2\) had a smaller positive pole order \(e<d\), then \(w=\ell-x-b_2\) would have the same pole, and the term \(wv^2\) in the real cubic score would have order of pole \(e+2d>3e\), impossible. Thus \(b_2,w\) are regular, and the expression
\[
 s=f(x)+f(b_2)+(w^3+3wv^2)/4+\kappa w
\]
requires \(w\), and hence \(r\), to vanish to order at least \(2d\) (including the zero functions). The exact identity between the two prescribed forms now gives
\[
 0=2Q_1-3Q_2=-r^2-w^2-2\kappa+\tfrac32 r w+\tfrac32(x-b_2)v.   \tag{1}
\]
For \(x\ne0\) the last term has a private pole; for \(x=0,\kappa\ne0\) only the constant \(-2\kappa\) survives at the place. So only \(x=\kappa=0\) remains. In (1) this forces \(\operatorname{ord}(r)>2d\) (if it were exactly \(2d\), the last term would have order \(d\) and all others at least \(4d\)). Thus \(w=\ell-r\) has order \(2d\) and \(wv^2\) has a nonzero limit: \(s\ne0\), with \(3\ell v^2/4\) tending to \(s\). The high and low \(Q\)'s have leading terms \(3v^2/4,\ v^2/2\) respectively, so the prescribed values in this exceptional case must be \(N_1=0,N_2=s/3\).

Even that final pair has only finitely many solutions. Write \((b_2,b_3,b_4)=(a,b,c)\), \(w=b+c,\ P=bc\); signed distinctness gives \(a\ne0\). The first condition \(N_1=0\) gives \(3P=w\ell,\ s=a(a-w)\ell\). The second \(N_2=s/3\) gives
\[
 3ab=3aw-w^2-a^2,\qquad c=(a^2+w^2)/(3a).
\]
Substitute into \(3P=w\ell\); for \(R=w/a\) one obtains \(R^4-3R^3+5R^2+1=0\). This gives at most four \(R\), then at most three \(a\) each from \(s=a^3(1-R^2)\ne0\). Contradiction to a curve in the live fibre. These signs use the *actual* two pair products, not separate independently re-paired chords.

The three input equations \(s,N_i,N_j\) are cubic polynomials in the remaining three variables, so Bézout bounds the isolated points by 27. Positive-dimensional components outside the chart, for example \(\ell=0,N_i=N_j=s\), do not count; any such component meeting the chart would have supplied the curve just excluded. The argument works also for the same old \(s=0\bmod p\) where ordinary function-field nonzero-score arguments would not apply.

## 2. Same integer slot, arbitrary two decoded coordinates at each true prime

Let \(D\) be squarefree with its prime factors \(>3\), each using the actual physical source stock at the actual residue of \(s\). Fix a marked real first four-root source and a real raw root in **one fixed** opposite-shore slot. At each prime in \(D\) suppose two opposite labels \(N_i(F),N_j(F)\) are genuinely supplied, perhaps with different \(\{i,j\}\) from prime to prime. Require the opposite shore to be in the same chart as §1 at all these primes. There are at most \(27^{\omega(D)}\) CRT tuples for the other three physical raw roots modulo \(D\); no prime-by-prime changes of the known raw position, no guessed column of an independent copy. In the original polynomial height window, \(27^{\omega(D)}=M^{o(1)}\) for \(D\le M^{O(1)}\).

For \(D>2M\) in the signed raw window \([-M,M]\), each CRT tuple has at most one integral triple. More generally suppose the physical root dictionary has maximum signed occupancy \(C_D\) in a residue class. The crude bound is \(M^{o(1)}\min(C_D,1+2M/D)^3\), which improves to
\[
                      M^{o(1)}\min(C_D,1+2M/D)             \tag{2}
\]
on the actual private monotone signed tail: read any one of the remaining three raw roots in its CRT class, then the last two have prescribed exact sum of their odd cubic scores. A nonzero such sum has the usual cubic factorization \((u+v)(u^2-uv+v^2+\kappa)\), giving a divisor list for \(u+v\) and at most two slots after it is known. The zero-sum branch would have two equal absolute raw values on the real monotone tail, excluded by original root privacy; equivalently \(u+v=0\) is a repeat and \(u^2-uv+v^2+\kappa=0\) bounds both roots by a fixed constant. Do not silently apply (2) after allowing arbitrary opposite real roots or zero-score repeats into the private stock.

An old named \(D\mid s\) costs at most \(M^{o(1)}\) choices from the actual first four roots, before seeing the fifth. In particular if two old trace poles \(N_i(F)\equiv N_i(E)\), \(N_j(F)\equiv N_j(E)\) occur at every good factor of such a \(D\), even if the two pole positions vary with the prime, the pole index choices are \(3^{\omega(D)}=M^{o(1)}\). If \(D\) has signed occupancy \(M^{o(1)}\) on the actual source or \(D\ge cM\), this whole actual marked branch has at most \(M^{o(1)}n^5\) octets (choose the first four full physical roots and the fixed fifth). The exact same estimate covers an actual \(p\mid s\) superlinear prime on a signed-isolated true dictionary. Two independent predicted target equalities are needed; a single failure of the *source* sign \(N_i(E)=0\bmod p\) or one forecast in two names is not a second prediction on \(F\).

For comparison, a supplied exact reduced denominator \(d\) of one \(\mathcal T_i/s\) at four-root source \(a=N_i(E)\) with \(a(a^2-s^2)\ne0\) is already a divisor receipt: \(u=a-N_i(F)\) satisfies \(u^2\mid d[4a(a^2-s^2)]^2\), by evaluating the numerator of (2) in the linked note at \(b=a\). Its names are not paid by this observation. At higher prime powers a fixed residue receiver may be ramified; the local claim herein is one residue digit at each prime, unless a separate actual simple-root/Hensel gate is checked. No characteristic-zero trace-packet count, unpriced fresh product, or above-null signed amplitude follows merely from these receiver statements.

[Exact finite regression and actual CRT receipts](https://github.com/Su-long-ai/math/blob/e9b05b70a5b14717902fa5650f90e198357afaf2/experiments/support-dual-trace-fixed-fifth-receiver.js): 2,987,568 physical rows, 8,962,704 two-pair receipts; 126 points in the pure zero exceptional label; largest observed fibre 11. The actual old (p=23\mid667) double trace pole is on signed shores ((1,39,-20,-37)) and ((4,11,-6,-8)) with pairings 1 and 2; the two prime product example uses true (37\cdot73\mid5402) and independent given actual labels (not double poles asserted at both primes). Run `node experiments/support-dual-trace-fixed-fifth-receiver.js`.
