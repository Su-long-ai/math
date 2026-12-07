# Two different exact power classes on the same actual paid two-recut prefix

**Original scalar theorem OPEN.** This is a counterexample to one prospective inference, not a large-\(T\) counterexample: even the same five early physical roots, two actual recuts at the same independently early-priced modulus with complementary simple marks, and arbitrary finite-depth raw CRT observations do not predict an exact global power class. It concerns the literal \(\mathcal A\) from the [original-\(t\) five-root receipt](https://github.com/Su-long-ai/math/blob/2bff334f581aba89a5966c166c5b45125bdf6c7c/notes/support-original-prefix-gap-class-receipt.md), not a padded label.

## 1. Two honest integer completions; a common exact scalar

Fix a positive integer depth \(a\). Take a squarefree odd modulus \(Q\), eventually consisting of as many allowed primes as desired, and set \(D=Q^a\). Let \(d\) be a sufficiently large even integer, \(4D<d\ll D\), satisfying the congruences below. Put \(m=(d^2-D^2-1)/2\), integral by parity. Take the pure cubic \(f(w)=w^3\) and the actual oriented rows
\[
 E=(3d+8,3d+2;5d+10,5d+8),\qquad
 F_\pm=(m+3,\ m+d\mp D;\ m-d\mp D,\ m+1\mp2D).
\]
Every displayed root is a positive integer for large \(D\). Apart from their one deliberately shared head \(X=m+3\), the two target rows and the source have disjoint slots: the four source roots are \(O(d)\); the target roots are \(m+O(d)\), with \(m\asymp d^2\), and \(d>4D\) separates the six varying slots. Each edge is therefore an eight-private original scalar equality. Both targets have the **same** three raw residue slots modulo \(Q^a\), and the same literal five-root observation \((E,X)\).

All three rows have exact original score \(t=12d^2+16\). For the source this follows from the difference of the centered chords with centers \(3d+5,5d+9\) and half-gaps 3,1. For either target, the sign-changing terms in the cubic expansion vanish since
\((m+d)^2+(m-d)^2-2(m+1)^2=2D^2\).
The other three signed cubes contribute \(-m^3-9m^2-3m+1+12D^2\), and adding \((m+3)^3\) gives \(12d^2+16\). The original oriented gaps are \(j=6,\ k=2,\ r_\pm=3-d\pm D,\ s_\pm=-1-d\pm D\). In particular \(r_\pm,s_\pm<0\), neither midpoint norm vanishes, \(jk-r_\pm s_\pm\ne0\), and the literal crossed score \(C_\pm>0\) since the source upper score is positive and both target upper scores are negative. The arithmetic exclusions of the [five-root receipt](https://github.com/Su-long-ai/math/blob/2bff334f581aba89a5966c166c5b45125bdf6c7c/notes/support-original-prefix-gap-class-receipt.md) do not account for these examples: for large \(d\), both \(C(j),h-C(j)\) are nonzero by their leading \(X^2\) terms, and \(0<G<X^3-(X-1)^3\). Thus \(X^3-G\) is not an integer cube and \(C(Z)\) has no rational root by monicity.

## 2. The same legal paid marks on both edges

Use the exact signed recuts of [the paid two-recut theorem](https://github.com/Su-long-ai/math/blob/c8f880e15b174d17ab558ee0b1c15c2d02ae8eb8/notes/support-same-paid-prime-two-native-raw-recuts.md). If \((x,-y,-u,v)=(b_1,b_2,b_3,b_4)\), use \(N_1=N(b_1,b_2,b_3,b_4)\), \(N_2=N(b_1,b_3,b_2,b_4)\), where
\[
 N(v_1,v_2,v_3,v_4)=-(v_3+v_4)(v_1^2-v_1v_2+v_2^2)-(v_1+v_2)(v_3^2-v_3v_4+v_4^2).
\]
At every \(p\mid Q\) require \(d\equiv2\bmod p\). The two targets then have the same rational base reduction \(Q=0,d=2\), namely \(F_*=(9/2,7/2;-1/2,5/2)\), while \(E_*=(14,8;20,18)\). At these rational points the triples \((t,N_1,N_2)\) are respectively \((64,-5760,-5568)\) and \((64,-150,-118)\). A finite prime exclusion ensures their distinct physical raw residues (also distinct up to sign), all nonzero gate polynomials of the paid-recut theorem, and the nonzero literal gap-word factors on each edge. All these exclusions are fixed nonzero rational evaluations at the displayed two points, not exclusions depending on the yet-unknown raw lifts.

For actual calibration \(b\), write
\[
 K(t,x,y;b)=t^2(x-y)^2b^2-2t(x+y)(xy-t^2)b+(xy+t^2)^2 .
\]
On the rational base, the two polynomials \(K(64,-5760,-150;b)\) and \(K(64,-5568,-118;b)\) have nonzero discriminants of respective squarefree classes
\(3\cdot5\cdot7\cdot13\cdot43\cdot89\cdot107\) and
\(2\cdot7\cdot11\cdot13\cdot29\cdot43\cdot59\).
Take primes in one progression \(1\bmod B\), where \(B\) is a fixed multiple of \(8\), \(17^2\), and all the primes in these two discriminant classes. By quadratic reciprocity these quadratics have two distinct roots at every unexcluded measuring prime. [Dirichlet's theorem](https://arxiv.org/abs/0808.1408) supplies infinitely many choices; only this standard prime-in-progressions existence is used. In particular all such \(Q\) satisfy \(D\equiv1\bmod17^2\). Also choose \(d\equiv2\bmod17^2\); the CRT and parity allow \(4D<d\ll D\) as above.

At each \(p\mid Q\) assign \(T_1,T_2\) the two *different* roots of the first-cut polynomial, and \(T_3\) a root of the second-cut one. In each residue class at most one lift modulo \(p^2\) per target would produce valuation at least two, because the root is simple. Avoid at most two forbidden lifts. CRT then produces the **same** global \(T_1,T_2,T_3\) on \((E,F_+)\) and \((E,F_-)\), with all three actual marks of valuation exactly one for both. The first complementary pair gives the same actual paid \(Q\) via the early polynomial on either physical row, exactly as in the cited theorem. The early polynomials are nonzero over the integers: their degree as polynomials in \((T_1,T_2)\) is at most four, and each is nonzero (setting one input \(0\) in the formula in the prior experiment makes this immediate, since \(N_1^2+t^2\ne0\)). Vary \(T_1,T_2\) in bounded grids of shifts by \(Q^2\) to miss the joint zero locus without changing any measurement valuations. Thus there are no artificially attached name certificates here. All regular local polynomial/rational observations of the actual roots are also equal at depth \(Q^a\) on the two edges.

## 3. A fixed unseen valuation, and scope

Reduce the canonical \(k s C(j-r)(k-s)(jk-rs)\) modulo \(17^2\) using \(D=1,d=2\) there. This substitution, whose small integer roots need not have the asymptotic positivity properties, gives representative residues \(255\) for \(F_+\) and \(196\) for \(F_-\). Hence \(v_{17}(\mathcal A_+)=1\) and \(v_{17}(\mathcal A_-)=0\). The **same** physical prefix and actual paid prime names, calibrations, and raw/regular modular data (at any preassigned depth) admit two different exact global \(b\)-power classes for **every** \(b>1\). This conclusion is stronger than a failure of one finite-field sign alone.

If desired, pad the examples with \([1,D]\) to get \(n=D+11\), raw height \(M\asymp D^2\), and true raw CRT dictionary caps \(O(n/Q+1)\) at the same \(Q=n^{1/a+o(1)}\). For fixed \(a\) large this matches the small-packet near-critical scale, omitting only the unsupported hypothesis of a fixed-power scalar excess. The construction distinguishes two exact completions; it does not assert polynomial conditional multiplicity or that no short \(n^\delta\) menu could cover a hypothetical excess. It rules out only a pointwise upgrade from these real measurements to a unique rational power class. An independent source of genuine short early coverage is still required.

## 4. Not an exact ordinary diagonal; also a fixed nonpure cubic

The original source of §1 has ordinary defect \(x-y-u+v=4\), the same as the targets. To remove that restriction **without changing either \(F_\pm\)**, use the taxicab source
\[
 E_{\mathrm{tax}}(d)=(d+2,\ 9(d-2);\ 10(d-2),\ 12(d-2)).
\]
Since \(12^3-9^3-10^3=-1\), its pure cubic score is \((d+2)^3-(d-2)^3=12d^2+16\). Its ordinary defect is \(16-6d\), so the genuine source–target ordinary displacement is \(12-6d\ne0\). The two genuine targets have the same **exact** ordinary defect \(4\), not just a congruence. In particular attaching the exact ordinary displacement or any inventory of its genuine ordinary affine divisors cannot distinguish the two power classes.

Now use \(d\equiv4\bmod p\) on the measuring bank. The rational base is \(E_*=(6,18;20,24)\), \(F_*=(21/2,23/2;7/2,17/2)\), with respective recut triples \((208,15600,15312)\) and \((208,-1702,-1638)\). These are on the same live charts; the two calibration discriminants have squarefree classes
\[
 -3\cdot5\cdot13\cdot19\cdot23\cdot83\cdot191,\qquad
 -3\cdot7\cdot13\cdot29\cdot59\cdot71\cdot97 .
\]
Use the corresponding fixed progression, including \(8\cdot17^2\), and impose \(d\equiv8\bmod17^2\) independently. The \(D=1,d=8\) reduction gives \((\mathcal A_+,\mathcal A_-)=(204,149)\bmod17^2\), again valuations \(1,0\). At the real large roots, the two crossed midpoint norms are nonzero: the terms from the target gaps are of size \(\asymp d^5\), whereas the source terms are \(O(d^3)\). The two \(C\) gates remain nonzero, and for the negative source upper score \(G\), \(X^3-G\) now lies strictly **between** \(X^3\) and \((X+1)^3\); this again excludes a rational root. The other nonzero factors follow directly from the linear gap formulas, e.g. \(jk\sim16d^2\) but \(r_\pm s_\pm=(d\mp D+O(1))^2\) with \(d>4D\). Thus the no-inference witness survives removing the exact ordinary diagonal.

It also works for the one fixed **nonpure** \(f(z)=z^3+16z\). Keep \(F_\pm(d)\) and use \(E_{\mathrm{tax}}(d+4)\). The ordinary defect becomes \(-6d-8\), the two targets' ordinary defect is still 4, and all three now have score \(12d^2+80\) exactly. Repeat the same bank and valuation checks with
\[
 (t,N_1,N_2)(E_*)=(272,534416,522512),\qquad
 (t,N_1,N_2)(F_*)=(272,-1766,-1702).
\]
Here \(N\) uses the same signed expression with \(+16\) in each quadratic cofactor. The discriminant classes are \(-2\cdot3\cdot11\cdot13\cdot31\cdot83\cdot107\cdot127\cdot263\cdot883\cdot1019\) and \(-2\cdot7\cdot11\cdot13\cdot23\cdot37\cdot47\cdot113\). Impose \(d\equiv22\bmod17^2\) and \(D\equiv1\bmod17^2\); the literal residues are \(170,22\) modulo \(17^2\), hence the same outside valuation split. The monic rational-root check uses \(f(X)<f(X)-G<f(X+1)\). This gives a genuine fixed-cubic example without relying on a pure-cube-only exact projection claim.

[Regression](../experiments/check_support_paid_recut_twin_power_classes.js) checks the relevant base discriminants and one fully specified example of each of the three versions at depth 3, using fixed measuring prime pairs \(71,103\), \(73,131\), and \(53,109\), respectively. It verifies raw/scalar equality, the actual rational word agreements, twelve valuation-one contacts and six early-polynomial incidences per example, and the outside valuation separating every exact power class. As before each construction has only two named completions, not a lower bound on any scale of excess.
