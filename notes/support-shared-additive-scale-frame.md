# A true shared additive and Mellin-scale frame: one more power without last-minute projection

**Proved upper on the stated original fixed-level frame; no production-side lower or replacement of a coherent scale sum.** The [shifted native receiver](support-shifted-native-gamma-shared-voltage.md) has small degree for each additive label. One can in fact sum the positive Gram operators over **all** additive labels and **all** nonzero Mellin scalings, with the \(\ell^2\) frame norm still \(M^{o(1)}n^{-1}\). In the Gram two edges must share the **same actual scaling**, not just each have an available one. This shared scaling makes their source quadratic potentials equal individually. The extra geometric input is an actual common-target *relative* graph-voltage fibre; it is a different calculation from a single shifted receiver.

## 1. Which weighted frame

Use the notation, original roots, old row populations \(N_g\), and live two-port chart of [the shifted receiver](support-shifted-native-gamma-shared-voltage.md#1-actual-orientation-and-shifted-support). In particular all records come from **one** raw-injective dictionary in a genuine old exact level \(t\ne0\) with \(p\mid t\), the signs of \((x,y;c,d)\) are \(+,-;-,+\), and
\[
 b_e=(n^2N_{g(e)})^{-1},\qquad
 \Gamma_e=P(x)+P(d),\qquad U_e=\phi(x)+\phi(d),\quad V_e=\phi(y)+\phi(c)
 \pmod p.
\]
Work on the usual one-sign noncentral sector with \(O_P(M^\epsilon)\) binary lifts of every exact opposite pair score used below. Equivalently one can explicitly discard the exceptional central binary sum from both signed pair slots. Take a good \(p>7\), \(p\equiv3\bmod4\), and a fixed \(\eta\in\mathbb F_p^\times\) (in particular the literal graph signs \(\pm1\)). Use \(H(e,f)=H_g(e,f)\), not a different A02 moving denominator or a sum of two incorrectly oriented recut voltages.

Let \(\Lambda(e)\) be any fixed vertex tag (the old code uses \(\Gamma_e\)). Define
\[
 c(e,f)=\Lambda(f)-\Lambda(e)+\eta H(e,f).
\]
For \(c\in\mathbb F_p\), \(\lambda\in\mathbb F_p^\times\), let \(L_{c,\lambda}\) on \(\ell^2(E_t,b)\) have the actual weighted entries
\[
 (L_{c,\lambda}u)(e)=
 \sum_f b_f\,\mathfrak a(e,f,c,\lambda)u(f)\,
 \mathbf1_{\{c(e,f)=c,\ (U_e,V_e)=(\lambda U_f,\lambda^{-1}V_f)\}} .
 \tag{1}
\]
Here \(|\mathfrak a|\le1\): it can include the literal shared B09 character, and arbitrary genuine masks. Remove the double-zero potential pair on both shores. The single-zero axes need no removal since the other nonzero coordinate still fixes \(\lambda\). Do not confuse a label-independent root dictionary with an artificial exponential cutoff on the output.

Then
\[
 \left\|\sum_{c,\lambda}L_{c,\lambda}L_{c,\lambda}^*\right\|,
 \quad
 \left\|\sum_{c,\lambda}L_{c,\lambda}^*L_{c,\lambda}\right\|
 \ \ll_{P,\epsilon}\ M^\epsilon n^{-2}.                       \tag{2}
\]
No factor \(p\) is lost, at either historical or root scale. Finite dyad restrictions are unnecessary. If the natural definition of the frame uses one fixed old reciprocal-row weight followed by additional per-edge contraction, (1) retains that weight, not its square.

## 2. Why the common target gives a true condition

An entry of \(L_{c,\lambda}L_{c,\lambda}^*\) arises from a single common actual target \(f\) and two actual sources \(e,e'\). Once both labels agree, its conditions include
\[
 U_{e'}=U_e,\ V_{e'}=V_e,\qquad
 U_fV_f=U_eV_e,\qquad
 H(e,f)-H(e',f)={\Lambda(e)-\Lambda(e')\over\eta}.          \tag{3}
\]
There are \(O_P(nM^\epsilon)\) sources in the fixed two-potential bin: first choose \(x'\) from the original \(n\) roots, recover \(d'\) from its **actual** quadratic potential modulo \(p\) in at most two ways by raw injectivity, and then use the literal level \(t\) to pin the exact opposite pair score. On the removed central sum lane this last count was not assumed. The complete arithmetic level itself has \(R_t\ll_P n^2M^\epsilon\) records by reading one actual same-sign pair and applying the opposite binary bound.

We prove that inside this source bin, all but \(O_P(1)\) sources \(e'\) have \(O_P(n)\) actual common targets in (3), uniformly in the right-hand-side constant. For each such target, \(c,\lambda\) are already determined, so they are not additional factors.

## 3. Relative receiver: all pole directions

As before, translate all residue roots by the fixed depression of \(P\), so \(P(u)=a u^3+b_1u+b_0\). The actual \(\phi\) is then \(3a u^2\) plus a fixed constant, which stays part of the two-potential bins. Denote the two fixed sources by \((x,y;c,d),(x',y';c',d')\), source gaps by \(j=x-y,\ k=c-d\), and \(\Delta x=x-x'\) etc. The name \(c\) for the second source head in this section is unrelated to the label in (1).

Fix one actual first positive target root \(A\), and write the target \((A,V;B,W)\). Its residue row \(D=P(A)-P(V)=P(B)-P(W)\). The true potentials in (3) remain
\((\phi(A)+\phi(W))(\phi(V)+\phi(B))=\text{constant}\).
The relative equation uses
\[
 H(e,f)=(G_e-D)J_e,\quad
 J_e=\frac{A-x}{V+j-A}-\frac{B-c}{W-B+k}
     =1+\frac{A-x}{V+j-A}-\frac{W-d}{W+k-B}.               \tag{4}
\]

**If \(W\) has a pole.** On a hypothetical live curve, take such a place. The constant potential product forces \(B,V\) to have matching pole order and \(B/V\to\omega\) with \(\omega^2=-1\). They cannot both stay finite by the row equation. That equation gives \(W/V\to z\), \(z^3=1-\omega\). Put \(S=z-\omega\ne0\). The common cubic term of \(H(e,f),H(e',f)\) cancels. The next \(V^2\) leading coefficient of their difference is
\[
 a\left(-\Delta x+\frac{\Delta c}S+
                  \frac{\omega\Delta k}{S^2}\right).
 \tag{5}
\]
This follows by expanding the difference of the two first fractions in (4) to order \(1/V\) and the difference of the two second fractions after their common leading term. In particular changes in \(W/V,B/V\) away from their limits cancel in the constant leading quotient, and the bounded \(G_eJ_e-G_{e'}J_{e'}\) cannot affect (5). Constancy thus forces
\[
 -\Delta x\, S^2+\Delta c\, S+\omega\Delta k=0.
 \tag{6}
\]
The two coefficients \(S,\omega\) are linearly independent over the **base** \(\mathbb F_p\): if \(S/\omega\) were in \(\mathbb F_p\), \(z/\omega\) would be too, and \(z^3\) would have zero rational component in \(\mathbb F_p(\omega)\), unlike \(1-\omega\). No irreducibility of \(z^3-(1-\omega)\) over \(\mathbb F_p(\omega)\) is assumed.

For a given \((\omega,z)\), the residue solutions \((\Delta x,\Delta c,\Delta k)\in\mathbb F_p^3\) of (6) form a space of dimension at most one with injective first projection. Thus either that solution space is zero or \(c',d'\) are affine functions of \(x'\) over \(\mathbb F_p\). Since the two sources also have the same true \(U_e\), the first positive source pair satisfies \(\phi(x')+\phi(d')=U_e\). On such a line this is a genuine quadratic with leading coefficient \(3a(1+\ell^2)\ne0\), since \(p\equiv3\bmod4\) and \(\ell\) is in the base field. It gives at most two \(x'\). The residue row equality within \(e'\) gives at most three \(y'\); every residue has at most one actual lift in the dictionary. All possible \((\omega,z)\) give only \(O(1)\) exceptional sources \(e'\), independently of \(A\) or the prescribed relative voltage.

**If \(W\) is constant.** A curve must now have \(V,B\) poles, \(B=\omega V+O(V^{-1})\) with \(\omega^3=-1\), by the fixed cubic pair score after depression. Since \(1+\omega^2\ne0\), its second potential grows, forcing the fixed first potential to be zero. Thus \((A,W)\) lies on a fixed quadratic \(A^2+W^2=\text{constant}\) (including the actual constant term of \(\phi\)).

The relative \(J_e-J_{e'}\) has first two coefficients in \(V^{-1},V^{-2}\)
\[
 -\Delta x-\Delta d/\omega,\qquad
 -(\Delta j+\Delta x)A+\Delta(xj)
    +\big((\Delta k-\Delta d)W-\Delta(dk)\big)/\omega^2.   \tag{7}
\]
These follow immediately from the final expression in (4); the possible \(O(V^{-1})\) correction to \(B\) cannot affect the first two terms. Both must vanish, as \(-D\) grows cubically and \(G_eJ_e-G_{e'}J_{e'}\) is bounded. Unless the two linear coefficients of \(A,W\) in the second equation vanish, it is a genuine line. This cuts only \(O(1)\) actual first roots \(A\) on the quadratic. An isotropic line component over the closure is possible only for a zero right-hand-side quadratic; since \(-1\) is nonsquare, that quadratic has just the one base-field point even then. For each exceptional actual \(A\), the constant \(W\) has at most two possibilities, and choosing one actual \(V\) determines \(B\) up to a cubic congruence. Hence these \(A\)'s contribute only \(O(n)\) points overall.

If both linear coefficients vanish, the first equation in (7) gives
\(\Delta x=-\Delta j,\ \Delta d=\Delta k=\omega\Delta j\).
Writing \(u=\Delta j\), the second source lies on the explicit line
\[
 (x',y';c',d')=(x+u,y+2u;c-2\omega u,d-\omega u).
\]
Its two scores are equal only when a cubic in \(u\) with leading coefficient \(-14a\ne0\) vanishes. If the line is not defined over the base field, insisting on original roots only reduces the count. All three possible \(\omega\)'s again give just \(O(1)\) exceptional sources.

For every other source pair and all remaining fixed \(A\), there is no curve component of the joint fibre in the live chart. Uniform bounded-degree Bézout after retaining invertibility of the original two denominator pairs bounds all zero-dimensional parts by \(O(1)\) per \(A\). The preceding finite-\(W\) allowance is \(O(n)\), which proves the claim from §2. The same proof handles the transpose because the directed \(H_g\) is antisymmetric on actual pairs; neither the arbitrary vertex additive tags nor the original complete level are changed.

## 4. Weight ledger, and exactly what can be plugged in

The triangular Schur row sum in the Gram on a fixed incoming source is at most
\[
 n^{-4}\big(O(nM^\epsilon)\,O(n)+O(1)R_t\big)
 \ll M^\epsilon n^{-2}.
\]
Indeed the expansion has the two factors \(b_f,b_{e'}\), each at most \(n^{-2}\); it does not replay the original \(b_e\). The similarly weighted reverse Schur test and the transpose argument give (2). The repeated source \(e'=e\) is in the \(O(1)\) exceptional set and is paid using \(R_t\). It is not removed to pretend the primitive Gram is centered.

Equivalently, if \(\mathcal K_{\xi,\lambda}=\sum_c e_p(\xi c)L_{c,\lambda}\) is a genuinely formed additive–Mellin block with its original fixed character decoration, the exact operator identity is
\[
 \frac1p\sum_{\xi\in\mathbb F_p}\sum_{\lambda\ne0}
             \mathcal K_{\xi,\lambda}\mathcal K_{\xi,\lambda}^*
       =\sum_{c,\lambda}L_{c,\lambda}L_{c,\lambda}^* .
 \tag{8}
\]
The \(1/p\) here is the one actual additive Haar measure, not a new saving. The same quadratic-form upper holds if one keeps only any selected \(\xi,\lambda\), by positivity. The equivalent cross-bilinear estimate by Cauchy can be used for two genuine such frames tested on fixed outer vectors. Vectors and decorations that change with the averaged additive frequency do not qualify unless their dependence is a genuine vertex character already absorbed into \(\Lambda\).

There are three critical limits:
* (8) is the diagonal sum over the **same** \(\lambda\) (at both occurrences), not squaring a coherent sum over independent scalings. Allowing the two \(\lambda\)'s to differ eliminates the individual source potential equalities in (3).
* The double-zero axis cannot simply be given \(p-1\) formal copies; it was removed. In the depressed pure case on a raw signed nonzero dictionary it is absent at these primes. For other choices of \(\phi\), a genuinely normalized axis or separate analysis is needed.
* Applying the theorem requires that the original signed expression actually places its true exterior records into this frequency-**independent** frame. A mere positive scalar mass, a vertex gauge on a closed trace, or an arbitrary moving A02 frequency coefficient does not give that. In particular this theorem does not recover the missing positive lower for the centered B09 block.

## 5. A true distinct-source common target, and a failed independent-scale replacement

For \(P(x)=x^3,\ p=167,\ t=73647\), choose the actual 12-root dictionary consisting of disjoint
\[
 e=(66,34;57,22),\quad e'=(6,10;56,63),\quad
 f=(55,60;12,50).
\]
The dictionary is signed raw/score-injective and all three records share the exact carry. Their \((\Gamma,U,V)\) codes are \((49,158,22),(97,158,22),(127,42,43)\); the actual row populations are \(3,2,2\), respectively. At \(\eta=-1,\Lambda=\Gamma\), the two matching selector values are \(c=118,\lambda=131\). Their true graph voltages are \(127,79\), and their full literal quotients are distinct, \(36,94\). Same shared selector does not turn them into the principal character.

The [standalone regression](../experiments/check_support_shared_additive_scale_frame.js) enumerates all twelve original oriented records on this exact physical level, reproduces the weighted row of the shared Gram for every pair by 85,504 literal additive-frequency tests, and identifies two physical common-target terms with matching \(c\) but different \(\lambda\), excluded by the claimed frame. It also checks both Laurent expansions by independent direct finite arithmetic. These are finite controls, not a lower for an asymptotic book or for the original scalar theorem.
