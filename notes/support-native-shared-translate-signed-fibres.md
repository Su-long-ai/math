# Native shared-translate comparison graph: bounded genuine signed-label fibres, and exact dual-prime switch

**Scope.** This proves a two-port, fixed-source result on the actual [shared-translate graph](https://github.com/Su-long-ai/math/blob/ddd7ded9782c2211ebfff0947304705ac2f75e0f/notes/support-native-translated-score-clique.md) (see the commit if the checkpoint path moves). It retains the original directed B09 character including its row gauge. It is not a deduction from the single-port theorem: fixing just the two source ports and a relative label does not, in general, prescribe either of the unknown target ports. The key additional equations come from the two actual shared score planes. The unrestricted scalar moment remains **OPEN**.

## 1. Exact graph transport, including both Fourier axes

Use \(f(X)=X^3+\kappa X\). Each actual vertex \(i\) of the common-translate graph has
\[
 U_i=(x,u),\quad V_i=(a,b),\qquad f(x)+f(u)=z_i,\quad f(a)+f(b)=z_i-h.
\]
Another vertex \(j\) has roots \((Y,W;V,Z)\) in the corresponding order. For the original comparison \(i\to j\), the two old records \((U_i;U_j),(V_i;V_j)\) have the same exact level \(t_{ij}=z_i-z_j\). Set
\[
 c=(x,Y),\quad c'=(W,u),\quad d=(a,V),\quad d'=(Z,b),\qquad
 A_i=(x,a),\quad B_i=(u,b),\quad A_j=(Y,V),\quad B_j=(W,Z).
\]
The actual opposite-sign record block uses the **directed** ports \((c,d),(d',c')\). In particular use the literal phase
\[
 Q_{ij}=\theta(c,d)\theta(d',c'),
\]
with \(\theta\) as in [the physical crossing audit](support-c08-cross-partition-phase-transport.md). No row gauge has been normalized away. For this explicit quotient the swap identity is \(\theta(d,c)=-(G_{\rm source}/G_{\rm target})\theta(c,d)\).

Write \(W_{\rm gr},W_{\rm rc}\) for the graph and chord-recut voltages. Define \(H_{ij}^{\rm gr}=W_{\rm gr}(c,d)+W_{\rm gr}(d',c')\), and similarly \(H_{ij}^{\rm rc}\). A bar reverses an individual chord. The physical crossing sends these two directed ports to
\[
 (A_i,A_j),\quad (\overline{B_j},\overline{B_i}).
\]
These are exactly the directed ports of the transposed records \((U_i;V_i),(U_j;V_j)\) at common level \(h\), with the same root roles. If \(p\mid t_{ij}\), \(q\mid h\), these give legitimate old record blocks at the two **different** native primes, on the common live chart. Write the superscript \({}^\times\) for the crossed block evaluated as a rational expression before any reduction.

The active edge levels are \(+t_e,-t_e\), where
\[
 t_e=g-D_1,\qquad g=f(x)-f(a),\ G_2=f(u)-f(b),\
 D_1=f(Y)-f(V),\ D_2=f(W)-f(Z),\qquad
 g+G_2=D_1+D_2=h .
\]
For a single edge \(\theta^\times=\theta^{-1}\), \(W_{\rm gr}^\times=-W_{\rm rc}-t_e\), \(W_{\rm rc}^\times=-W_{\rm gr}-t_e\). The opposite active levels cancel exactly in each two-port word, giving on the actual integer roots
\[
 \boxed{Q_{ij}\,Q^\times_{ij}=1,\quad
 H^{\rm gr}_{ij}=-H^{\rm rc,\times}_{ij},\quad
 H^{\rm rc}_{ij}=-H^{\rm gr,\times}_{ij}.}                       \tag{1}
\]
These are rational equalities, stronger than a same-prime residue statement. They do not equate characters of two different residue fields. They also do not allow one to replace original \((p,t_{ij})\) positive weight by the transposed \((q,h)\) weight: the original coefficient, and any outer scalar normalization, are pulled back intact. One counterexample to such a re-factorization is in the preceding crossing audit.

For the old real Fourier coordinate \(\alpha\), the kernel \(e(\alpha t_{ij})=e(\alpha z_i)e(-\alpha z_j)\) is one diagonal vertex conjugation on the **same** literal carrier for all comparisons. A closed word telescopes this phase with no new label or frequency. At the level of the Parseval square, however, distinct \(t_{ij}\) are orthogonal: the actual Sidon comparisons do **not** become a family within one exact-\(t\) fibre. The switched comparison has exact carry \(h\), constant across the graph, but its alternate score-plane label mod \(q\) changes with \(j\) if \(q\nmid t_{ij}\). One must not insert the fixed-plane bound below in that switched orientation without checking its planes.

## 2. Fixed real source and both shared planes give degree at most 585 **including** the original phase gauge

Let \(p>3\) be the original prime, work over its algebraic closure, and fix the actual source vertex \(i\) and plane values \(C,D\). The numerical proof below uses only
\[
 f(Y)+f(W)=C,\quad f(V)+f(Z)=D,\qquad C-D=g+G_2,\qquad
 f(x)+f(u)=C,\quad f(a)+f(b)=D .                                \tag{2}
\]
The source gaps \(s_0=x-a,t_0=u-b\), the two source scores \(g,G_2\), and all actual port denominators/numerators are nonzero on the live chart. We fix \(H=H_{ij}^{\rm gr}\) and \(Q=Q_{ij}\ne0\).

Put \(q_1=Y-V,q_2=W-Z,\ G'=f(W)-f(u),D'=f(Z)-f(b)\). Directly from (1) and chord reversal:
\[
 H=(g-D_1)\frac{q_1q_2-s_0t_0}{(q_1-s_0)(q_2-t_0)},\qquad
 Q=\frac{G'}{D'}\frac{D_2}{G_2}\,
       [\,\theta(A_i,A_j)\theta(B_i,B_j)\,]^{-1}.                \tag{3}
\]
For the literal reversed comparison \(j\to i\), the additive coordinate is unchanged and the multiplicative coordinate is multiplied by \(D_1G_2/(gD_2)\). Thus the second formula for the incoming comparison simply replaces \(D_2/G_2\) by \(D_1/g\). Both variants are covered by the same proof.

Suppose the common fibre contained an irreducible live curve and pass to its completed normalization at a pole of a variable. All valuations below are at this point. Either \(Y\) varies and has a pole, or \(Y,W\) are constant and \(V\) has a pole. If only one of \(Y,V\) has a pole, or the two have different pole orders, both gaps \(q_1,q_2\) diverge, the rational factor in \(H\) tends to \(1\), and \(D_1\) has a pole, a contradiction. Therefore
\[
 V/Y\longrightarrow\lambda\ne0,\qquad
 W=\rho Y+O(Y^{-1}),\quad Z=\sigma V+O(V^{-1}),\qquad
 \rho^3=\sigma^3=-1 .
\]
The expansions follow by subtracting the leading cubic term in (2); for instance the equation for \(W-\rho Y=o(Y)\) starts with \(3\rho^2Y^2(W-\rho Y)\) and the remaining base term is \(O(Y)\). They do not require irreducibility of either complete plane curve. Denote \(\lambda'=\sigma\lambda/\rho\). Both \(G'/D'\) and its inverse are units at this place. There are three exhaustive cases.

* **Both gaps diverge.** The \(H\) factor tends to \(1\), so \(D_1,D_2\) stay bounded. It follows from \(f(Y)-f(V)=O(1)\) and (2) that \(\lambda^3=(\lambda')^3=1\), \(V-\lambda Y=O(Y^{-1})\), \(Z-\lambda' W=O(Y^{-1})\). Neither \(\lambda\) nor \(\lambda'\) is \(1\): if it were, its corresponding gap would be bounded. Each fixed-source \(\theta\) has a simple pole. Indeed \(R(Y,V)=o(Y)\) when \(V=\lambda Y+o(1)\) and \(\lambda\ne1\) is a cube root, the bracket \(j^2R(Y,V)-G(Y-V)\) has nonzero leading term of order \(Y\), and the denominator has order \(Y^3\) with nonzero coefficient \(jG(\lambda^2-\lambda)\). The other numerator factor is order \(Y^3\). Formula (3) therefore makes both incoming and outgoing \(Q\) tend to zero.

* **Exactly one gap diverges.** Say \(q_2\) diverges and \(q_1\) stays bounded, so \(V/Y\to1\). If \(q_1\) tends to a nonzero constant, the \(H\) factor tends to a nonzero constant or a pole, while \(D_1=f(Y)-f(V)\) has order \(Y^2\), a contradiction. Thus \(q_1=o(1)\). Since \(W=\rho Y+O(Y^{-1}), Z=\sigma V+O(Y^{-1})\), the other ratio \(\lambda'=\sigma/\rho\) is a nontrivial cube root and its local difference from \(\lambda'W\) is \(o(1)\). That \(\theta\) has a simple pole as above. The parallel \(\theta\) has pole order at least three in the \(Y\)-scale: its numerator has order \(Y^5\) with nonzero coefficient from \(R(Y,V)\sim3Y^2\), while the order-\(Y^3\) terms in the denominator cancel and the denominator is \(O(Y^2)\). Both \(D_1,D_2=o(Y^2)\), so both versions of \(Q\) tend to zero. Interchanging \(q_1,q_2\) gives the other case with the same conclusion.

* **Both gaps are bounded.** Both ratios are \(1\). Both \(\theta\)'s have pole order at least three by the parallel calculation, whereas \(D_1,D_2=O(Y^2)\). Again both versions of \(Q\) tend to zero.

Since the live \(Q\) is a fixed nonzero constant this is impossible. In particular the relative-label fibre is zero-dimensional through the live chart. The two equations (2) have degrees 3 and 3; the cleared \(H\) equation in (3) has degree at most 5; the cleared \(Q\) equation has degree at most 13 (a fixed-source \(\theta\) has numerator degree at most 5 and denominator degree at most 3, and the two indicated score factors have degree at most 3 each). By the isolated-intersection Bézout bound, there are at most
\[
 \boxed{3\cdot3\cdot5\cdot13=585}
\]
target residue quadruples for each fixed full source, \(H\) and literal \(Q\), both outgoing and incoming. This does not use distinct target integer carries, and makes no claim on discarded zero/undefined charts. In particular it is not the assertion that arbitrary two fixed sources and a relative two-port label determine unknown record alternatives in some other graph. The congruences (2) are part of the hypothesis.

## 3. An original positive mass consequence for the whole good shared list

For one true list at fixed \((p,C,D,h)\), denote its size by \(m\), and let \(\ell_v\) be the integer multiplicity of each full residue vertex type \(v\). For every \((H,Q)\), the bipartite graph between residue types has degree at most 585 on both sides. A physical private clique therefore has constant degree in each label without any lift estimate. More generally matching-cover plus Cauchy bounds the positive number of true ordered edges at one label by
\[
  585\sum_v\ell_v^2.
\]
On the actual root-count-prime supplier the original first-row amplitudes are \(1/H_g,\ H_g=\max(N_g,\lceil n^2/p\rceil)\) (before scalar lower extraction). Here \(\sum_u (b^P_u)^2\le n^{1+o(1)}\) indeed gives \(N_g\le n^{1+o(1)}\) for every \(g\), and therefore \(1/H_g=n^{-1+o(1)}\) everywhere in this stage. Majorizing the **literal original** product on an edge by \(n^{-2+o(1)}\) is legitimate for a positive upper; substituting a new rank-one crossed coefficient in a signed identity is not.

Let \(A_{H,Q}(\alpha)\) sum those exact weighted entries in this label, including the old carrier \(e(\alpha t_{ij})\) and arbitrarily deleting everything off the actual live chart. Matchings and total mass imply
\[
  \sum_{H,Q}|A_{H,Q}(\alpha)|^2
     \ll n^{-4+o(1)}m^2\sum_v\ell_v^2.                           \tag{4}
\]
There is no change of \(\alpha\), \(t\), any edge weight, or any orientation. In the good whole lists of the real translated-graph lemma the uncertified pair density is \(\ll n^{-\delta/10}\); any two occurrences of an identical full residue type are uncertified (they conflict in raw residues). Thus \(\sum_v\ell_v^2\ll n^{-\delta/10}m^2\), and (4) gives a genuine relative \(n^{-\delta/10+o(1)}\) power saving compared with the square of the full list's original padded-weight scale, even without assuming an independently chosen physical clique has inherited its distinguished record's weights. It is also a relative bound for the actual fully retained weights if the chart retains a positive fraction of the list mass. The bound equals the joint average over the additive and multiplicative characters by finite Plancherel; additive frequencies \(\xi\) are used only on a carrier which already has that voltage character.

This improves the native signed-label **energy**, not the scalar conclusion. The principal coefficient alone only gives a lower of relative size \(1/[p(p-1)]\) in this average, weaker than (4). A genuine global lower/upper splice, a priced shared-real-frequency trace, or a nontrivial across-centre bound is still required. Two different primes are not free independent test frequencies on each atom (both divide fixed nonzero polynomial-height integers). None of the root-specific additional edge alternatives is assumed to retain the shared \(h\).

[Regression](../experiments/check_support_shared_translate_phase_fibres.js): three actual shared-translate vertices with \(p=47,q=83,h=-75530\), \(C=26,D=27\), all 12 roots and their squares/cubic scores distinct in both fields, old carries \(12878,17155,4277\) with both original and switched charts live. All exact rational identities (1), reverse label rules, literal score relations and triangle identity are verified before any reduction. An independent 127775-chart residue regression observes maximum out-/in-fibre 7; the theoretical bound is 585, not a numerical fit.
