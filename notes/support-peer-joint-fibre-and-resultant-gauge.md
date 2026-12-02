# Peer (D,K) fibre on the real midpoint path; a row-weight-preserving character obstruction

This audit uses [Goldbach discussion #7400](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/7400) and [Flatseafly Rev13's fixed definition](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/02_DK_Fiber.md). The discussion expressly leaves the general scalar-eighth estimate open. dhw1225 reports a Lean 4.36.0 replay of the local count, not an upstream accepted global proof. Here the elementary deduction was independently checked; this note does not claim a second replay of the posted Lean file.

**Local count.** For the actual native edge \((x,y,c,d)\) use the ordered positive slots \(x,d\) and negative slots \(y,c\). The peer's integer labels become
\[
 D=P(x)+P(d)-P(y)-P(c)=t,\qquad
 K=(x-y)(x-c)(d-y)(d-c).
\]
In particular \(K\ne0\) on root-distinct edges; it is not a midpoint increment or an A05 cofactor determinant. To check the peer bound directly set \(u=x-y,\ v=x-c,\ w=d-y\), so \(K=uv\,w(w+v-u)\). There are at most \(4\tau(|K|)^2\) ordered signed choices of \(u,v\) (one may also insist \(uv\mid K\)), then at most two \(w\). The remaining absolute coordinate is an integer translate. In the cubic defect the quadratic coefficient of this translate is \(3a(w+v)\) for leading coefficient \(a\ne0\); if it vanishes the linear coefficient is \(-6auw\ne0\). At most two translates survive. This verifies \(16\tau(|K|)^2\) with no endpoint-height assumption and including the balanced branch. It prices a single \(K\), not a list of free \(K\)'s for the same first block.

On a true [oriented native path](support-oriented-midpoint-path-code.md) one fixed initial sign, the common \(t\), the first edge's nonzero \(K_1\), and the next signed half-increment \(D_1=(\Sigma_2-\Sigma_1)/2\) recover the **two-edge** path at subpower multiplicity. First decode the first native edge by the peer count. The shared graph vertex and first companion now fix the other adjacent companion by \(P(d_1)-P(c_2)=D_1\). The remaining two coordinates of the second record give one prescribed nonzero binary cubic difference. For reverse starts, swap the graph endpoints and companions; the local native level stays \(+t\) when using the peer lemma on native records and traversal levels alternate. There is no recovered exact \(K\)-menu bound at this point.

**What the peer label can and cannot add to the signed operator.** On the genuine [prescribed-turn clone graph](support-native-prescribed-turn-modulus.md), take an odd prime \(q\asymp n^\beta,\ 0<\beta<\gamma\) fixed. For all but an \(o(1)\) fraction of such primes, we can first delete \(o(E)\) edges where \(q\mid K\) from the properized high-\(p\) graph: for each fixed nonzero polynomial-height \(K\), only \(O_\beta(1)\) primes in the band divide it, and Markov leaves the asserted prime fraction. This is not claimed for an arbitrarily prescribed prime if it divides every \(K\). The previous genuine clone graph, path count, and cycles then survive at the same exponents. Set \(J_e=(x-y)(d-c)\), the **two signed native physical gaps**. With clone vertices \(l=(x,c\bmod q)\), \(r=(y,d\bmod q)\) we have exactly
\[
       K_e/J_e=(x-c)(d-y)\equiv L_l R_r \pmod q .
\]
Both vertex factors and \(J_e\) are units on the retained graph. For every multiplicative character \(\chi\) modulo \(q\), and every actual complex edge matrix \(H\) supported on that graph, including \(H_e=\text{physical coefficient}/N_{g_e}\) with the **original** native row denominator, one has
\[
 (H_e\chi(K_e))_e
 =\operatorname{diag}(\chi(L_l))\,
     (H_e\chi(J_e))_e\,
   \operatorname{diag}(\chi(R_r)).
\]
The diagonal factors are unitary. Therefore every singular value is unchanged; so are \(\operatorname{tr}[(HH^*)^k]\) when the comparison is between the two displayed character-twisted matrices. On every even cycle the alternating character product of \(K_e/J_e\) is exactly 1, even if these individual phases are nonconstant. This rules out an independent gain from the *two transverse factors* of this particular \(q\)-resultant character after native \(J\) is retained. It does not prohibit cancellation in \(J\) itself, via other characters or additive observables, on the A05 high prime \(p\), or in a sum over other components/primes before this selection. In particular the full signed weighted native operator and the global sum over exact \(K\)'s are still open.

There is a separate simple compatibility identity at the high prime \(p\). Writing \(C(u,v)=(P(u)-P(v))/(u-v)\), native row \(g=P(x)-P(y)\) and transverse row \(\rho=P(x)-P(c)\), multiply the four cross-score differences on the same record. The signed factors are \(g,\rho,-\rho,-g\bmod p\); hence
\[
 K\,C(x,y)C(x,c)C(d,y)C(d,c)\equiv (g\rho)^2\bmod p.
\]
Thus \(K\)'s quadratic character is fixed by the product of the four chord cofactors at \(p\), not a new independent random sign. Unlike the \(q\)-clone identity, this last fact by itself is not a diagonal conjugation statement at \(p\).

**Regression.** [Dependency-free code](../experiments/support_peer_resultant_gauge.js) checks a real four-cycle of the integer cube with \(p=89,\ q=5,\ t=7209\), twelve distinct roots and \(p\)-scores, disjoint rainbow native/transverse rows. The four original row populations counted on the actual twelve roots are \(3,2,3,2\). The quotient Legendre phases are \((-1,+1,-1,+1)\): nonconstant on the edges but trivial around the cycle; even with differing physical coefficients and those exact denominators the matrix identity holds entry by entry. This is a finite check of the local gauge, not a density example or a claim that the fixture has all auxiliary primitive selectors.