# The literal shared-translate four-cycle trace: generic cross-centre fibres and a finite exceptional phase menu

This improves the [single fixed-source shared-translate theorem](support-native-shared-translate-signed-fibres.md) to the relative two-centre geometry that actually occurs in the trace. It still leaves a priced target: mass on the explicit exceptional menus and on the exceptional source gap pairs. It does not claim the scalar eighth is proved.

Use the same prime \(p\equiv2\bmod3\), \(p>3\), same two actual score planes \(C,D\), same shared exact shift \(h\), and the literal directed weights transported from the old ordered records. In this note all statements about algebraic fibres are over \(\overline{\mathbb F}_p\); a Fourier average is over \(\mathbb F_p\) or \(\mathbb F_p^\times\) as appropriate.

## 1. Physical four-cycle identity and hypotheses

Fix two full source vertices \(i,k\). At source \(i\), write \(s_i,t_i\) for its two chord gaps and \(g_i,b_i\) for its two chord scores (so \(g_i+b_i=h\bmod p\)); similarly for \(k\). The label \(H_i(j),Q_i(j)\) of an actual target \(j=(Y,W;V,Z)\) is the **literal** \(H_{ij}^{\rm gr},Q_{ij}\) from the preceding note, including the ordered-port phase gauge. Thus
\[
 H_i(j)=(g_i-D_1)F_i(q_1,q_2),\quad
 F_i(q,s)=\frac{q}{q-s_i}+\frac{t_i}{s-t_i},\quad
 D_1=f(Y)-f(V),\ q_1=Y-V,\ q_2=W-Z.
\]
The target always satisfies \(f(Y)+f(W)=C,\ f(V)+f(Z)=D\). Assume all source gaps and scores live. Write \(A=s_i-s_k,B=t_i-t_k\), and retain the following explicit source gap conditions:
\[
 \boxed{AB(A-B)(A+B)(s_i+t_k)(s_k+t_i)\ne0.}                    \tag{1}
\]
No inference of (1) from root privacy is made.

For a fixed \((i,k)\) the relative labels are \(H_i-H_k,\ Q_i/Q_k\). Indeed the normalized additive and multiplicative orthogonality in \(\mathrm{tr}((M_{\xi,\chi}M_{\xi,\chi}^*)^2)\) is exactly these two equalities for the two target slots, where the matrix entries are the physical original edge weight times \(e_p(\xi H_i(j))\chi(Q_i(j))\). The true old real factor \(e(\alpha(z_i-z_j))\) is diagonal conjugation. In \(M_{ij}\overline{M_{kj}}\) the target's score cancels, and in its squared modulus the remaining source factor cancels. No different \(t_{ij}\)'s have been declared equal. This trace is a legitimate fixed-\(\alpha\) matrix identity, not a claim that the scalar Parseval lower already contains this fourth trace.

## 2. The finite menu

Set \(K_i=s_it_i\) and \(K_k=s_kt_k\). Include the four values
\[
 \frac{g_iK_k}{g_kK_i},\quad
 \frac{b_kK_i}{b_iK_k},\quad
 \frac{b_kg_it_i}{b_ig_kt_k},\quad
 \frac{s_i}{s_k}.                                               \tag{2}
\]
For each \(\rho^3=-1\), include the following values coming from at most seven numbers \(q_0\):
\[
 \frac{g_iK_k}{g_kK_i}
 \frac{(q_0+2s_i)(\rho q_0+2t_i)}
      {(q_0+2s_k)(\rho q_0+2t_k)}.                               \tag{3}
\]
Here \(q_0\) is \(0,s_i,s_k,t_i/\rho,t_k/\rho\), or a root of the indicated quadratic
\[
 A(\rho q_0-t_i)(\rho q_0-t_k)
       +\rho B(q_0-s_i)(q_0-s_k)=0.                              \tag{4}
\]
In (3) retain only finite nonzero values; for actual finite-field data one may intersect the menu with \(\mathbb F_p^\times\). Formula (4) has a nonzero leading coefficient \(\rho^2(A+B/\rho)\), since \(A+B/\rho=0\) would imply \(B^3=A^3\) and so \(B=A\) in \(\mathbb F_p\). Thus (2)–(4) give a menu of cardinality at most \(4+3\cdot7=25\).

**Claim.** For any fixed \(H_*\), \(Q_*\ne0\) outside this menu, there are at most \(3\cdot3\cdot7\cdot26=1638\) target residue quadruples for the relative label \((H_i-H_k,Q_i/Q_k)=(H_*,Q_*)\) on the live chart.

### Proof

If a live common fibre curve existed, choose a pole of a varying coordinate on its normalization. Write \(A,B\) as in (1). If \(Y\) or \(V\) dominates the other in pole order, both gaps diverge with \(q_2/q_1\to\rho\) or \(\sigma\), cube roots of \(-1\). Then
\[
 F_i-F_k\sim(A+B/\rho)/q_1\quad\text{or}\quad(A+B/\sigma)/q_1.
\]
The relevant coefficient is nonzero by \(A\ne B\), and the term \(-D_1(F_i-F_k)\) has a pole of order twice the dominating root, while \(g_iF_i-g_kF_k\) stays bounded. This is impossible. A completely constant first pair or second pair is likewise excluded. Thus \(Y,V\) have the same positive pole order. Write
\[
 V/Y\to\lambda\ne0,\quad
 W=\rho Y+O(Y^{-1}),\quad Z=\sigma V+O(V^{-1}),\quad
 \lambda'=\sigma\lambda/\rho .
\]
The limit of \(Q_i/Q_k\) can be obtained from the preceding single-source identity. Its variable score \(D_2=f(W)-f(Z)\) cancels, and the ratio of the two \(G'_i/D'_i\) gauges tends to \(1\) since \(W,Z\) diverge with the same order. What remains is \(b_k/b_i\) times the ratio of the \(k\)-source product of the two \(\theta\)'s to the \(i\)-source product.

* If \(\lambda,\lambda'\ne1\) and \(\lambda^3\ne1\), the leading terms of the two fixed-source phases at source \(i\) are a nonzero geometric constant times \((s_i/g_i)Y^2\) and \((t_i/b_i)W^2\). Their quotient limit is the first value of (2); this computation is independent of whether the additive limit is feasible.
* If \(\lambda,\lambda'\ne1\) and \(\lambda^3=1\), both are nontrivial cube roots. Their gap ratio is \(\rho(1-\lambda')/(1-\lambda)\). A cancellation of \(A+B/[\rho(1-\lambda')/(1-\lambda)]\) would give \(A=B\) when \(\lambda'=\lambda\), and \(A=-B\) when \(\lambda'=\lambda^2\): in the latter case \(\rho(1+\lambda)=-\rho\lambda^2\) is a cube root of unity. Both are excluded. Therefore finite \(H_i-H_k\) forces \(D_1=O(Y)\), then \(V-\lambda Y=o(1)\) and \(Z-\lambda'W=o(1)\) by the cubic expansion. Each phase has leading term \(Y/(s_i\lambda)\) or \(W/(t_i\lambda')\). This gives the second value of (2).
* If exactly one of \(\lambda,\lambda'\) is \(1\), say the first, then the possible parallel gap \(q_1=o(Y)\) cannot diverge: \(F_i-F_k\sim A/q_1\) and \(D_1\sim3Y^2q_1\). It cannot tend to a nonzero constant either: away from the poles \(F_i-F_k\) has nonzero limit \(q_1 A/[(q_1-s_i)(q_1-s_k)]\), and at either of its distinct poles the other leg is nonparallel and cannot cancel it against \(D_1\) of order \(Y^2\). Consequently \(q_1=o(1)\). The parallel phase has leading term \(-3Y^3/(2g_i)\); the nonparallel phase has leading term \(W/(t_i\lambda')\), giving the third value of (2). With the second leg parallel, the same argument with \(B\ne0\) gives the fourth value.
* If both ratios are \(1\), then \(q_2/q_1\to\rho\) if \(q_1\) diverges. Divergence would make \(-D_1(F_i-F_k)\) of order \(Y^2\) and is excluded by \(A+B/\rho\ne0\). Hence \(q_1\to q_0\) finite and \(q_2\to\rho q_0\). If \(q_0\ne0\) and neither leg approaches a source pole, \(D_1\) has order \(Y^2\), so \(F_i-F_k\to0\), giving (4). Allow all four source pole positions and zero as well. For a parallel leg with limiting gap \(q_0\), the numerator of the fixed-source \(\theta\) is of order \(Y^5\), and its denominator has leading coefficient \(s_i g_i(-q_0-2s_i)\) times \(Y^2\); the second leg has the corresponding coefficient with \(\rho q_0,t_i,b_i\). If any such coefficient vanishes at one source, it cannot vanish at the other: the same-leg possibilities would require \(A=0\) or \(B=0\), and a crossed possibility would require \(t_k=\rho s_i\) or \(t_i=\rho s_k\), yielding \(t_k=-s_i\) or \(t_i=-s_k\) over \(\mathbb F_p\). One source having extra poles alone gives limit zero or infinity for \(Q_i/Q_k\), which is not the live \(Q_*\). Otherwise the explicit leading ratio is (3).

In all cases a fibre curve has \(Q_*\) in the finite menu or outside the live group, a contradiction. The cleared relative \(H\) polynomial has degree at most 7 and the relative \(Q\) polynomial degree at most 26, by multiplying the two formulas in the single-source theorem. Combine these with the two degree-3 score equations and the isolated-intersection Bézout bound. This proves the claim.

## 3. What is now paid and what remains

On a fully private list of \(m\) genuine vertices with fixed planes, the portion of the original fourth trace with (1) and \(Q_*\) outside the menu is at most \(1638m^3\) in raw count, or \(n^{-8+o(1)}m^3\) using the original root-count-prime padded amplitudes. For each ordered source pair, each ordinary target \(j\) fixes the relative labels and then at most 1638 legitimate fourth targets. This is a statement about the actual physical character and full directed rectangle, not just a one-port degree statement. The principal and diagonal cases have not been counted as cancelling.

The source-degenerate gap pairs and the adaptive \(25\)-value **multiplicative** menu have not been paid. In particular a small menu is not a statement that actual phases avoid it. Four of the menu entries are endpoint potential ratios, but selecting little product kernels from that fact does not keep the native signed lower for free. An additional CRT projector over the switched \(q\) direction is not supplied by this proof; on the old list the switched score planes vary with the comparison in general.

A further possible use is to prove directly that the exceptional phase curves force an extra arithmetic relation, or to carry calibrated **both-prime** label entropy through the old lower after the actual full source or source pair is fixed. Repeating the one-source or pointwise Haar normalization does not settle that step.
