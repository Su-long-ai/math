# Fixed \(E_{02}\): exact squareclass terminals and a regular two-principal obstruction

**An exact prefix terminal, but not a consequence of the two principal tests.** In the corrected opposite-transition ordering, a short list for the true relative score squareclass of the two unread target chords suffices to give \(M^{o(1)}n\) partners per \(E_{02}\). The two native crossed principal equations do not even force one quadratic sign on the genuine twelve-root hollow, root-and-score-injective, \(J_7\)-regular carrier. When the whole right entry is frozen they can spend one equation on each true target chord, leaving the left anchor as a free local modular coordinate. No high dyad, proof of the unrestricted scalar eighth, or obstruction to additional genuinely global arithmetic information is claimed.

## 1. Lawful reading order and exact terminals

Use [the opposite-pair correction](https://github.com/Su-long-ai/math/blob/14f1d546/notes/integrator-c4-opposite-pair-enumeration-correction.md) and [the physical parallel-switch notation](https://github.com/Su-long-ai/math/blob/14f1d546/notes/c4-l2-parallel-b09-transitions-at-original-switch.md). Freeze \(E_{02}=((a_0,a_2),e_{02})\) and its original integer increment \(t_0\). Then \(D=d(e_{02})=t_0+P(a_2)-P(a_0)\) is known. Read the **right entry** \((a_3,e_{03})\), with at most \(M^{o(1)}n\) choices: \(a_3\) fixes \(k=P(a_3)-P(a_2)\ne0\) and the real nonzero score \(D+k=d(e_{03})\). The unread left anchor and target scores satisfy
\[
 h=P(a_1)-P(a_0),\qquad r=d(e_{12})=D-h,\qquad s=d(e_{13})=r+k.
 \tag{1}
\]
Thus the real score difference \(s-r=k\ne0\) is already known **before** choosing the opposite transition \(F=E_{13}\).

Suppose this fixed \(E_{02}\) and right entry supply a subpower menu of actual signed squareclasses \(\Omega=\operatorname{sf}(r s)\). Write \(r=\lambda u^2,\ s=\mu v^2\) with signed squarefree \(\lambda,\mu\). A prime in both \(\lambda,\mu\) must divide \(k\), and any prime in exactly one belongs to \(|\Omega|\). Choices for their signs and prime allocations therefore cost only \(M^{o(1)}\). The fixed nonzero binary norm \(\mu v^2-\lambda u^2=k\) gives \(M^{o(1)}\) actual bounded-height solutions, uniformly by the [quadratic norm argument](support-necklace-exact-adjacent-defect-forecast.md). Then (1) recovers the left anchor by the real cubic and the two actual target chords at fixed score by the divisor theorem. Thus the total conditional partner bound is \(M^{o(1)}n\) per \(E_{02}\). There is no newly exposed high book. A menu for the exact whole squareclass \(\operatorname{sf}(D(D+k)r s)\) suffices since \(D,D+k\) are known. A menu merely for the singleton score squareclass \(\operatorname{sf}(r)\), or one native Legendre sign, is not the same binary norm cut.

There is also a different exact forecast on the same reading order. For the real \(e_{12}\) gap \(j\), put \(C=r/j^2\). Suppose \(C=F(r)\) for a fixed bounded-degree polynomial-height rational function with coefficients chosen after the true right entry. Let \(G(r)=r/F(r)=j^2\ne0\). If the reduced \(G=N/B\) has nonconstant denominator, \(B(r)\mid N(r)\) implies it divides the fixed nonzero resultant; hence only subpower many \(r\). Otherwise \(G\) is polynomial up to a constant. Now \(j^2\mid r^2\) by the true cubic factorization. Divide the numerator and \(r^2\) by their monic polynomial gcd and apply the nonzero remaining resultant unless the remaining numerator is constant. Only \(G=c r^i\), \(i=0,1,2\), are left. For \(i=1\) the normalized cofactor \(C\) is fixed and, with the true \(m=u+v\), \((j-2C)^2+3m^2=4(C^2-\kappa)\) is a fixed positive norm. For \(i=2\) the actual integral cofactor \(r/j\) is fixed up to sign, also a fixed positive binary norm. Each pays all true chords subpower. For \(i=0\) the actual gap is constant, a genuine exception with [growing all-distinct examples](support-necklace-exact-adjacent-defect-forecast.md); this argument does not pay it subpower. No part of this resultant step holds merely for a profile modulo \(p\).

## 2. Both crossed principal equations can leave the unread score free

Use the [original antisymmetric B09 kernel](https://github.com/Su-long-ai/math/commit/66db41fca2d791894d51ef8329216072bf4e4413) and the [actual pairings and Jacobian minor](https://github.com/Su-long-ai/math/blob/14f1d546/notes/c4-b09-two-principal-generic-codim2.md). With \(c_{ij}=(a_i,a_j)\) as stored,
\[
 H_1=\frac{\varphi(c_{02},e_{02})\varphi(c_{13},e_{13})}
             {\varphi(c_{02},c_{13})\varphi(e_{02},e_{13})},
 \qquad
 H_2=\frac{\varphi(c_{03},e_{03})\varphi(c_{12},e_{12})}
             {\varphi(c_{03},c_{12})\varphi(e_{03},e_{12})}.
\]
There is no extra gauge or test. When \(E_{02}\) and the entire right entry are frozen, \(H_2\) depends only on \(a_1,e_{12}\) and \(H_1\) only on \(a_1,e_{13}\). Consequently if each of the two matrices
\[
 \frac{\partial (d(e_{12}),H_2)}{\partial (x_{12},y_{12})},
 \qquad
 \frac{\partial (d(e_{13}),H_1)}{\partial (x_{13},y_{13})}
 \tag{2}
\]
is invertible at a native principal point, the four true equations after the two score constraints (1) have invertible derivative in the four target coordinates. The resulting smooth local curve projects étale to the still-free left anchor \(a_1\), and if \(P'(a_1)\ne0\) the literal \(r\) is nonconstant on it. Thus the second congruence can spend its constraint on \(e_{13}\) along its actual fixed-score **modular** curve. The fact that the fixed-score *integer* lifts of that curve are divisor-thin is not a second modular equation on \(a_1\).

Before reading the right entry, the three original incidence equations and the two principal equations on the eight unread coordinates after \(E_{02}\) can have rank five while the projected score pair \((r,s)\) still has rank two **on their tangent fibre**. In both examples below, adding \(r,s\) raises the rank to seven, and adding the two actual normalized cofactors raises it to eight. This is a different fixed-prefix statement from unconditioned source-\(\mu\) projection rank.

## 3. Two actual regular hollow fixtures with opposite native square signs

The [exact regression](../experiments/check_support_c4_fixed_transition_principal_squareclass.js) at the immutable commit [c6d3f80](https://github.com/Su-long-ai/math/commit/c6d3f8030462a1d7a4bfa27e45cbb745a1378287) checks the following pure-cube roots in their actual orientations.

| \(p\) | \(a_0,a_1,a_2,a_3\) | \(e_{02}\) | \(e_{13}\) | \(e_{03}\) | \(e_{12}\) |
|---|---|---|---|---|---|
| 89 | \(2304,5625,-2401,-4096\) | \((-3840,-512)\) | \((10770,10276)\) | \((-1812,-1631)\) | \((13305,13096)\) |
| 257 | \(131769,11664,-4096,-16\) | \((132033,23974)\) | \((20880,19648)\) | \((148665,99928)\) | \((11808,3904)\) |

They can be generated from the homogeneous Mahler identity
\[
 (9u^4)^3+(B^4-9Bu^3)^3+(3B^3u-9u^4)^3=B^{12}.
\]
Take \((B_0,B_1,u_0,u_1)=(8,7,4,-5)\) or \((2,8,-11,-6)\). Set the left matching anchors to \(9u_i^4\), \(a_2=-B_1^4,\ a_3=-B_0^4\); the actual target chord at \((i,j)\) uses the negative of the third displayed summand as tail and the middle one as head at \(u_i,B_j\). All four true switch increments equal \(B_0^{12}+B_1^{12}\), respectively \(82560763937\) and \(68719480832\), nonzero and divisible by their stated prime. This is an exact score identity.

The replay checks all six nonzero physical scores, twelve-root and twelve-score injectivity modulo the measuring prime, all eight source/target gaps distinct modulo it, actual liveness of both original holonomies, \(H_1=H_2=1\bmod p\), nonzero stipulated §8 seven-by-seven minor \(J_7\bmod p\), and the two tests (2). Their true signed squareclasses \(\operatorname{sf}(r s)\) are \(73487009390051026\) and \(4335068159026\); the **actual native Legendre symbols are respectively \(+1\) and \(-1\)**. Consequently neither sign follows even on this exact regular integer carrier.

For each prime the replay marks every previously unused residue by one further true integer, maintaining the original height \(M\) and all six true difference witness fibres. For a proposed residue and each original nonzero score there are at most two earlier residues that could pair in either orientation because cubes form a permutation modulo these inert primes. Each earlier true root forbids at most one actual candidate. So at most twelve candidates are forbidden in that residue, while the host interval has at least \(p\) candidates per residue. At \(M=13305\) and \(148665\) we obtain \(n=p\) and \(p^2\le M\le3p^2\), all six exact witness fibres unchanged and no translate of either actual \(+P(A)\) or \(-P(A)\) meeting three original positions. These finite fixtures do not assert a high \(R_{t_0}\) dyad, large proper books, or avoidance of an additional optional signed reflection-residue mask beyond the root/score and gap conditions explicitly checked.

Finally, after freezing the same actual \(E_{02}\) and right entry on each example, the replay separately exhausts the **residue** completion problem. This does not enumerate physical lifts. At \(p=89\) there are 55 private literal double-principal residue completions across 24 possible \(a_1\) residues; \(r s\) has its two Legendre signs 28 and 27 times and \(C_{13}/C_{12}\) takes 40 values. At \(p=257\) there are 254 across 95 anchors, signs 112 and 142, and 169 cofactor ratios. In the \(89\) fixture even a common exact choice of the residue scores \(a_1=3,r=70,s=54\) admits different ratios with the entire actual prefix frozen. Thus the two equations do not automatically give a single-valued native cofactor forecast either. The needed additional input must control the true integer survivors or furnish a genuinely stronger exact/multi-prime selector; the current tests by themselves do neither.
