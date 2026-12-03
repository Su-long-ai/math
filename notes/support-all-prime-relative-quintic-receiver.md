# Common-frequency original relative receiver at every good prime, including split primes and a true shifted score

The [quintic relative receiver](support-inert-relative-quintic-native-receiver.md) does **not** require an inert prime. For every good measuring prime \(p>5\), including \(p\equiv1\bmod3\), it applies to the original shared additive/Mellin character on the same old \(p\mid t\). On each thick dyadic native \(p\asymp n\) cell it gives the weighted fourth-Schatten upper \(M^{o(1)}pN^3 b_*^4\) on the exact old mask. There is also a **residue** version for every shift \(T=t\bmod p\), not necessarily zero. A new small measurement prime is not assumed injective on the old integer dictionary: all of its true lift weights must be kept. The formulas below give explicit bounded menus at the only new geometric obstacle and isolate the gap from the actual scalar lower.

## 1. Both score planes and the relative function

Let \(f(a)=a^3+\kappa a\). For each of the two actual source records \(i,j\) let their positively oriented chord scores be \(G_i,G_i-T\) and \(G_j,G_j-T\). For the two old target chords \(d_1,d_2\) their scores are \(D,D-T\). Keep all old nonzero score, gap, and denominator restrictions and the same choice of endpoint orientations. Write \(q(d)=a-b,\ Z_P(d)=(a-x)/(j_P-q(d))\). Then
\[
 H_i=(G_i-D)(Z_{P_i}(d_1)-Z_{P'_i}(d_2)),\quad
 Q_i=-\frac{G_i-T}{D-T}\theta_{P_i}(d_1)\theta_{P'_i}(d_2).
\]
In particular the relative labels on the receiving target are
\[
 \mathcal A_D(d_1)-\mathcal B_D(d_2),\qquad
 \frac{G_i-T}{G_j-T}\,
 (\theta_{P_i}/\theta_{P_j})(d_1)(\theta_{P'_i}/\theta_{P'_j})(d_2),
\]
where \(\mathcal A_D=(G_i-D)Z_{P_i}-(G_j-D)Z_{P_j}\) on \(E_D\), and \(\mathcal B_D=(G_i-D)Z_{P'_i}-(G_j-D)Z_{P'_j}\) on \(E_{D-T}\). In the primed expression the coefficients are exactly \((G_i-T)-(D-T)\), not new weights. Require distinct nonzero gaps on each compared pair of sources \(j_i\ne j_j,\ j'_i\ne j'_j\). Each projection then has generic degree five, polar divisor class \(5O\), with one pole at \(O=[1:1:0]\) and two more from each of the two distinct prescribed gap lines. Finite exceptional score/gap tangencies and cancellation of the \(O\) pole have bounded-degree equations. The two maps failing linear disjointness would yield an isomorphism of the quintic covers, by the index-five subgroup argument in the previous proof. We exclude this on all but \(O(1)\) target scores uniformly in the prescribed relative additive translate.

## 2. An explicit fifth-division-polynomial cut forces the origins to correspond

On \(E_L:f(a)-f(b)=L\), the actual Weierstrass coordinates are
\[
 X=12L/(a-b),\quad Y=3(a+b)X,\qquad
 Y^2=X^3-12\kappa X^2-432L^2.
\]
The flex \(O\) corresponds to the elliptic origin (at \(O\) the gap tends to zero). Put \(u=X-4\kappa,\ A=-48\kappa^2,\ B=-128\kappa^3-432 L^2\) to get short form \(Y^2=u^3+Au+B\). On the genuine finite pole line \(a-b=j\ne0\), \(u=12L/j-4\kappa\). As polynomials in \(L\), use the usual division-polynomial identities
\[
 \psi_3=3u^4+6Au^2+12Bu-A^2,\quad
 T_4=u^6+5Au^4+20Bu^3-5A^2u^2-4ABu-8B^2-A^3,
\]
\[
 \psi_5=32(u^3+Au+B)^2 T_4-\psi_3^3 .
\]
The leading term after substitution is exactly \(5(12/j)^{12}L^{12}\): in the displayed recurrences all the appearances of \(B\) have degree \(\le2\), strictly below the 3 powers of \(u\) for which \(B\) could substitute in the leading homogeneous term. The coefficient also follows directly as \(32-27=5\). For \(p>5\) this is nonzero. Thus at most twelve values of \(L\) put a finite point of this gap line in the five-torsion on a smooth fibre. The calculation is uniform in every nonzero gap and all \(\kappa\), including \(\kappa=0\). See [Sutherland, *Isogeny kernels and division polynomials*, §5.4](https://math.mit.edu/classes/18.783/2025/LectureNotes5.pdf#page=10) for the recurrence and kernel interpretation.

Any possible cover isomorphism maps pole divisor to pole divisor and preserves their line-bundle classes, hence sends the source origin to a target point with \(5(P-O)=0\) in the target elliptic group. Except for the at most 24 target score values on its two finite pole lines, that point must be the target origin itself. In the shifted case use \(L=D-T\). This argument replaces the flex degeneration at this step and makes the torsion exceptions effective at split and inert primes alike.

## 3. The four cases, with actual row-privacy costs

* **\(\kappa\ne0,T\ne0\).** The generic elliptic curves themselves are not isomorphic. Their \(j\)-invariants are a common nonzero multiple of \(\kappa^6/[L^2(16\kappa^3+27L^2)]\) at \(L=D,D-T\). The two denominators differ by a nonzero polynomial of degree three with leading coefficient \(108T\) up to sign. Thus away from at most three \(D\)'s and the singular loci there is no isomorphism even before fixing the origins or pole lines.
* **\(\kappa\ne0,T=0\).** Excluding \(O(1)\) values where the invariant is singular or \(0,1728\), the only pointed automorphisms are identity and inversion. This also follows directly in short form from \(u\mapsto \lambda^2u,\ Y\mapsto\lambda^3Y\) with \(A,B\ne0\), so \(\lambda^2=1\). In the original chord coordinates the involution is \((a,b)\mapsto(-b,-a)\). Crucially, **both preserve the raw gap \(a-b\) exactly**, whether or not the field contains primitive cubic roots of unity. Thus a match needs the actual unordered lists \(\{j_i,j_j\}=\{j'_i,j'_j\}\). Within a source \(j_i=j'_i\) and the equal nonzero chord score give the same directed chord or its negative swap: for fixed nonzero gap the score is quadratic in its centre with precisely that ambiguity. They both violate signed raw-root privacy. The cross-gap match is removed at the original cost \(O(nD_0)\) other sources per fixed \(i\) since prescribing a gap determines a mate after choosing a root and the other exact score costs \(D_0=M^{o(1)}\). [The short-form isomorphism and invariant criterion](https://ocw.mit.edu/courses/18-783-elliptic-curves-spring-2021/6b139f926bbbe94db322ea23300b0246_MIT18_783S21_notes13.pdf#page=5) applies in characteristic greater than three.
* **\(\kappa=0,T\ne0\).** A pointed isomorphism \(E_D\to E_{D-T}\) is an ordinary physical scaling \((a,b)\mapsto(ca,cb)\), or its composition with negative swap, with \(c^3=(D-T)/D\). Such a scaling is visibly an isomorphism; composing it with the six self-maps (the three cube-root scalings and negative swap) accounts for all pointed automorphisms of the \(j=0\) short form in characteristic \(>3\). The gap is multiplied by \(c\). Sending any fixed nonzero \(j\) to a fixed nonzero \(j'\) requires \((j'/j)^3=1-T/D\). For each of the finitely many ordered choices this determines at most one \(D\) (none if the ratio cube is one). No inertness, within-source gap privacy, or hidden assumption that \(T\) vanishes is needed here.
* **\(\kappa=0,T=0\).** The gap multiplier is \(\zeta\in\mu_3\). At a split prime the possible extra **within-source** match \(j'_i=\zeta j_i\) is already impossible on the original signed **score** dictionary. If \(P_i=(x,y)\), then \((\zeta x,\zeta y)\) has exactly the prescribed \(j'_i\) and the same cubic score. The fixed-gap quadratic leaves only it and its negative swap. Either would repeat an individual score up to sign among the four true source roots. The argument must use signed *score* privacy here; signed root privacy alone does not in general exclude a nontrivial \(\zeta\). For a **cross-source** match \(j'_j=\zeta j_i\) there are at most three prescribed gap values and the same \(O(nD_0)\) degree cost as above. When the test prime is not raw-injective and these privacy conditions are not pre-established, keep the actual residue conflict mass, rather than charging by \(nD_0\).

The quintic maps consequently have irreducible translated fibre product for all additive labels at each remaining score. The old ratio non-descent test compares \(O\) and the finite pole \(q=j_i\), where along the gap line the ratio has limiting factor \((j_i+2j_j)/(3j_j)\ne1\). It works on the second curved plane as well using the true primed constant scores \(G_i-T,G_j-T\). Hence the common relative multiplicative quotient is nonconstant, and a fixed nonzero relative value cuts \(O(1)\) target residue pairs by bounded-degree Bézout. Bounded exceptional live smooth \(D\)'s use the still nonconstant \(H\) projections (distinct finite pole lines) for \(O(p)\) total choices per \(D\); singular and zero charts are either excluded beforehand at their old load or not asserted. In total the uniform untagged residue fibre is \(O(p)\). All tests are for the same physical \(H_i-H_j,Q_i/Q_j\), not two independent absolute label pairs.

## 4. What this pays, and what it does not

On a genuine old \(p\mid t\) injective thick cell there is no inert-prime supplier requirement left. Arbitrary phase-independent edge masks \(m_{is}\), \(|m|\le1\), can be retained: expand the common \((\xi,\chi)\) fourth trace, use two-label orthogonality, and bound the surviving coefficients by the original pads. For every triple of nonconflicting sources \(i,j\) and first true target \(s\), there are \(O(p)\) choices for the other target. The exceptional other sources cost \(O(nD_0)\) per source as above. Thus \(p\asymp n\) gives
\[
 \mathbb E_{\xi,\chi}\|(\sqrt{b_i b_s}\,m_{is}\,e_p(\xi H_i(s))\,\chi(Q_i(s)))_{is}\|_{S_4}^4
 \ll M^{o(1)}pN^3 b_*^4 .
\]
Here \(N\) bounds the genuine two shore populations, \(b_*\) is the actual maximum pad, and \(1/[p(p-1)]\) is the complete normalized average. Balanced thick shores \(N\gg n^{1+\alpha}\) with comparable weights therefore save a fixed power over their full unsigned scale. An edge filter with polynomially small density can cost that power; labels on a sparse frequency bank may not be renormalized at no cost. On an additional new, not-injective prime \(r\), the \(O(r)\) is a number of residue **types**, not true targets. Fold the actual weight into those residue types and preserve actual alias and conflict masses. On source pairs, normalizing \(N_s\) by old prime data cannot be replaced by the new measuring prime's occupancy. In particular neither the original primitive small-prime lower nor the principal term of the three-record CP20 walk proves an above-threshold nonprincipal lower on this old \(p\) matrix. Scalar eighth remains open.

[Regression](../experiments/check_support_all_prime_quintic_receiver.js) compares the explicit fifth-division polynomial with actual group multiplication on 30,066 true chord points; verifies 255,976 physical cubic gap scalings and 32,052 possible pure fixed-gap score completions, 780 nonpure torsion menus and 1,040 translated-invariant polynomials, split and inert. These check the new steps, not the unrestricted theorem.
