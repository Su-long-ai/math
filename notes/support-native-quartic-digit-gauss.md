# Literal quartic curvature units at general depth: primitive Gauss calibration and its exact baseline

**Unrestricted \(E_8\) is open.** This works on the actual two-growing-bank alternate face and keeps its pre-existing \(D_1\) curvature co-bin and original weights. It calibrates a truly nonprincipal quartic Mellin character plus two genuinely primitive additive factors, at a known positive cost. It also identifies exactly why the calibrated lower does not exceed its bare Gauss baseline.

## Literal digit for every actual depth

Take the actual genuine coordinates, eligible factors and nonzero face denominator \(D_*\) of [the two growing conductors](https://github.com/Su-long-ai/math/blob/0b2bd4469c5c89671d400dab0737e9156f405746/notes/original-two-growing-banks-and-curvature-fields.md). Restrict the designated new prime bank to \(p\equiv1\bmod4\), of constant density. Write \(r_E=y-x,r_F=Y-X\), \(k_E=Q_f(x,y)/r_E\), \(k_F=Q_f(X,Y)/r_F\). Their reduction \(k\bmod p\) agrees and is nonzero at every good actual factor. Let \(v=v_p(D_*)\ge1\) be the actual depth. As
\[
D_*=r_Er_F(k_F-k_E)
\]
with unit gaps, the rational curvature prefixes agree modulo \(p^v\). Denote their next unary curvature digits (chosen in \(0,\ldots,p-1\)) by \(\eta_E,\eta_F\); put \(d=\eta_F-\eta_E\ne0\bmod p\). The exact numerator transfer [proved here](https://github.com/Su-long-ai/math/blob/925a8512280a468f816596b6874a4aaa00a0522a/notes/support-native-curvature-numerator-sum.md) is the true integer
\[
 \mathscr L=D_*+N_*=(r_F-r_E)(x-Y)(X-y).
\]
At a live factor both \(\mathscr L\) and \(d\) are units. Since \(D_*/p^v=r_Er_F d\bmod p\), equation (2) of the linked literal-phase note becomes
\[
   \widetilde\chi_4(\Phi_*)=\chi(k)\chi(\mathscr L/d)
   \qquad(\chi=\chi_4^2).
 \tag{1}
\]
No assumption of depth one is used.

Choose a fixed \(0<\rho<\gamma+\delta-\epsilon\) below the supplied live-product exponent in the strengthened §4 of the two-bank note (or below the smaller exponent from its §2). Inside each \(D_1\) choose one actual subset \(R\) of \(\lfloor\rho\sqrt{\log n}\rfloor\) live factors with maximal retained mass. There are only \(2^{\omega(D_1)}=L\) possible subsets; so this and the subsequent selection cost only \(L=M^{o(1)}\) in total. For this \(R\), fix one exact depth vector \((v_p)_{p\mid R}\) by weighted pigeonholing over the same aggregate, before choosing frequencies. There are only \(L\) possibilities because \(\sum_{p\mid R}v_p=O_C(\sqrt{\log n})\) by the polynomial height of the nonzero integer \(D_*\). The Fourier digit at every selected \(p\) is now an actual unary function of each row given this external vector. All selections can be made per \(D_1\) across the summed \((D_0,t)\) groups, or more finely at an explicit group cost with the same lower exponent. No independent successful prime is drawn for each edge.

## Primitive-only weighted identity, and where the positivity sits

At each selected \(p\), take \(\xi,\zeta\) independently uniformly from \(\mathbf F_p^\times\), and multiply the actual original quartic character in (1) by the additive factor \(e_p(\xi d+\zeta\mathscr L)\), the visible unary \(\chi(k_E)\), and the externally frozen sign \(\chi(\xi\zeta)\). The expected signed value of each actual live edge is exactly
\[
 \frac{1}{(p-1)^2}\chi(d\mathscr L)
 \Big(\sum_{\xi\ne0}\chi(\xi)e_p(\xi d)\Big)
 \Big(\sum_{\zeta\ne0}\chi(\zeta)e_p(\zeta\mathscr L)\Big)
       =\frac{p}{(p-1)^2}>0 .
\]
Both additive frequencies and the literal quartic character are nonprincipal. The phase \(\zeta\mathscr L\) is the genuine non-unary alternating face numerator-plus-denominator, not another unary gauge or a renamed count of successful primes. A single frozen table \((\xi_p,\zeta_p)\) over the designated bank, independent across primes before averaging, gives real weighted lower \(\gg T n^{-\rho-o(1)}\) on the actual live exact-depth aggregates, with \(R=n^{\rho+o(1)}\) and no implicit extra conductor normalization. If needed, the exact-depth selector at \(p\) has unary Fourier \(\ell^1\) cost at most 2 by subtracting congruence to depth \(v+1\) from congruence to depth \(v\). On a curvature-matched \(p\), each raw nonzero comparison in (1) also costs at most 2 by \(1-1_{\text{equality}}\). These expansions do not remove the outer \(D_1\) co-bin or justify changing which bank names are charged.

There is **no surplus over the correct baseline** in that average. For \(\zeta\ne0\) let
\[
 c_\zeta=\frac{\chi(\zeta)G_p}{p-1},\qquad
 K'_\zeta(u)=\chi(u)e_p(\zeta u)-c_\zeta 1_{u\ne0},
 \qquad G_p=\sum_w\chi(w)e_p(w).
\]
Then \(\sum_{\zeta\ne0}\chi(\zeta)K'_\zeta(u)=0\) pointwise. The positive calibrated average is therefore exactly the product of the two multiplicative-principal terms, even though the underlying quartic and additive frequencies are all nonprincipal. Trying the one-coordinate phase \(e_p(\zeta\mathscr L/d)\) gives a larger Gauss factor \(p^{-1/2}\), but its constant-digit-frequency block is explicitly
\[
 \sum_{d\ne0}\chi(\mathscr L/d)e_p(\zeta\mathscr L/d)=\chi(\zeta)G_p
 \quad(\mathscr L\ne0).
\]
This is a raw conic all-ones block up to boundedly many entries per row and column (each of the three genuine \(\mathscr L\)-factors is an affine line on the conic). Its norm is \(\asymp p^{3/2}\). The apparent stronger lower sits on this true large principal digit mode.

## Complete mixed norm and a generic one-unary-gauge obstruction

For fixed \(p,k\), the raw conic \(C_k\) is smooth with unit \(C_0=k^2-\kappa\). The complete operator indexed by \((P,\eta)\in C_k(\mathbf F_p)\times\mathbf F_p\), with the two additive frequencies and zero extension at \(d\mathscr L=0\), factors into two matrices
\[
 [\chi(\mathscr L(P,Z)) e_p(\zeta\mathscr L(P,Z))]
 \ \otimes\
 [\chi(\beta-\alpha)e_p(\xi(\beta-\alpha))].
\]
The second norm is \(\sqrt p\) by the ordinary additive Fourier diagonalization of the Paley convolution. The first has norm \(O(p^{3/4})\), uniformly in \(\zeta\) including zero, as follows. Apart from boundedly many old \(P=(x,y)\), the line \(Y=x\) cuts the target conic at two distinct affine points over the algebraic closure and \(r_E\ne0\). At neither is \(X=y\): the swapped point would require the same curvature of an opposite nonzero gap with \(k\ne0\). At most one has \(r_F=r_E\), so at least one point gives a simple zero of \(\mathscr L(P,Z)\). At this point the competing factor \(\mathscr L(P',Z)\) can vanish only if \(P'\) lies on one of three fixed lines, at most six reference states. Thus the Gram product of the two Kummer factors has a private odd divisor for all but boundedly many competitors. This implies the square-root Weil bound for that product including the additive twist, since the Kummer divisor cannot be canceled by its Artin–Schreier part. The row-sum Gram bound is \(O(p^{3/2})\); the bounded bad reference rows cost only \(O(\sqrt p)\) in operator norm. Therefore the complete tensor norm is \(O(p^{5/4})\), not a sparse true folded upper or a contradiction to the raw lower. Even a sharp \(O(\sqrt p)\) raw norm would put the complete two-axis bound at the \(p^{-1}\) scale of the above baseline, absent further actual information on the row weights.

Finally, on the full smooth common-\(k\) conic there is no generic identification of the literal raw class \([\mathscr L(P,Z)]\) with
\[
 [\,a(P)b(Z)(G(Z)-H(P))\,]
 \tag{2}
\]
for nonzero rational unary gauges \(a,b\) and nonconstant bounded-degree rational functions \(G,H\). This is a statement in the rational function field of the complete geometric product, not about a sparse integer subgraph. Along either of the mixed correspondences \(Y=x\) and \(X=y\), the literal \(\mathscr L\) has generic simple zero on every component. In particular \(r_F=r_E\) cannot hold identically on either correspondence: the equal-gap conic roots satisfy \(h_F=\pm h_E\) for \(h_E=x+y,h_F=X+Y\), and the extra crossed-coordinate equality then gives at most finitely many source points. The two crossed correspondences do not share a component since the swapped point fails except at finitely many states when \(k\ne0\). The two unary factors in (2) cannot cancel their generic mixed divisors. Thus \(G(Z)=H(P)\) on both correspondences. This forces each function to be invariant under both coordinate involutions, since for a generic state in either correspondence both opposite-coordinate lifts occur.

Write \(A=x+k,B=y-k,C=-A-B\); the two coordinate involutions permute \(A,B,C\) and generate \(S_3\). Their common invariant field is generated by \(ABC=A(A^2-C_0)=B(B^2-C_0)\) (generic orbit size 6). Put \(f_0(T)=T^3-C_0T\), and write the invariant unary functions as \(G_0(ABC)\), \(H_0(ABC)\). The correspondence \(Y=x\) gives \(G_0(f_0(T-2k))=H_0(f_0(T))\), whereas \(X=y\) gives \(G_0(f_0(T+2k))=H_0(f_0(T))\). A nonconstant rational function cannot have nonzero additive period \(4k\) in characteristic zero, or have such a period with degree \(<p\) in characteristic \(p>3\) (the translation orbit of a generic point has size \(p\)). This rules out (2) in the claimed bounded-degree chart. Any actual one-unary calibration that changes this conclusion has to exploit genuine extra restrictions of the physical sparse source, not a universal conic identity.

[Regression](../experiments/check_support_native_quartic_digit_gauss.js) checks 10,384 pointwise double-Gauss weights, 10,384 principal-digit obstructions, and the actual \(q=5693\) private fixture's precise digit and alternate numerator.
