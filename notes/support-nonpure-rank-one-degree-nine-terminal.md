# Nonpure rank-one terminal: geometric degree nine on the original five-anchor triple

This is the missing **rank-one integer-score projection** estimate in the [five-anchor genuine CRT terminal](https://github.com/Su-long-ai/math/blob/ae7c2a41481e152121d00a11044bc435bfc1c2e2/checkpoints/original-five-anchor-shared-native-terminal-fourth.md), not another modulus supplier or a full scalar upper. The pure-cube norm receiver and the all-cubic full-rank tensor \(\Lambda_4\) estimate are distinct. Here the original three physical free roots are \(u,v,b\in A\subset[-M,M]\) in the same actual column
\[
                       f(u)+f(v)-f(b)=k .
\]
The coefficient \(k\) is fixed by its five actual anchors. Nothing replaces these roots by complete residue classes.

## 1. Statement and original binary gates

Write the fixed integral cubic \(f(X)=aX^3+dX^2+eX+\ell\), \(a\ne0\). The fixed integer centering \(U=3au+d\), and similarly \(V,W\), gives
\[
 27a^2 f(u)=F(U)+C,\qquad F(U)=U^3+\kappa U,\quad
 \kappa=9ae-3d^2,\quad C=2d^3-9ade+27a^2\ell.
\]
Here assume \(\kappa\ne0\). For any nonzero rational direction \((r,s)\) and any prescribed exact projection \(r f(u)+s f(v)=z\), the number of true remaining triples is
\[
                    \ll_{f,\epsilon} M^{1/9+\epsilon}
\]
after one reusable original binary deletion. Namely omit any equality \(F(U_1)=\pm F(U_2)\) among the three named true remaining slots. Each pair graph has at most three partners per actual root. The true original eight-root count of any such specified two-slot deletion is at most \(O_f(n)T_6\ll M^{o(1)}n^5\) by Fourier absolute values even when the pair relation has a different sign typing than the original scalar equality. Thus these are actual affordable deletions, independent of directions, projection levels, primes or amplitudes. They include the same-sign centered sum and same-score difference of this fixed cubic.

If \(rs=0\), one of the exact scores is fixed and the remaining pair is a prescribed cubic difference. If \(r=s\), two positive scores have prescribed sum and the score of \(b\) is fixed. In these cases the ordinary binary factorization gives only \(M^{o(1)}\) instead (the exceptional score is covered by the same deletion). For the remaining directions put \(x=F(U)\), \(A=-r/s\), \(K=27a^2 k-C\), \(\beta=(27a^2z-(r+s)C)/s\). The two exact equations are
\[
         F(V)=A x+\beta,\qquad F(W)=(1+A)x+\beta-K,
                        \qquad A(1+A)\ne0 .                 \tag{1}
\]

## 2. Distinct finite branch pairs give a geometrically integral degree-nine curve

Work over \(K_0=\overline{\mathbb Q}(x)\). The three raw score covers are \(F(U)=x,\ F(V)=A x+\beta,\ F(W)=(1+A)x+\beta-K\). Each has degree-three field extension and geometric splitting group \(S_3\). For \(F(X)=X^3+\kappa X\), the two finite critical values are \(+\gamma\) and \(-\gamma\), where \(\gamma^2=-4\kappa^3/27\ne0\). The splitting discriminant is \(-4\kappa^3-27x^2\) and is not a square in \(K_0\). Thus the quadratic subfield in each case is recorded exactly by its unordered finite branch pair, here
\[
     \{\pm\gamma\},\quad \{(\pm\gamma-\beta)/A\},\quad
                 \{(\pm\gamma-(\beta-K))/(1+A)\}.            \tag{2}
\]
There is no extra branch of these quadratic subfields at infinity, since the discriminant is of degree two. For general affine linear forms \(A_i x+B_i\), two pairs in (2) agree exactly when the centers and the squared half-widths agree: \(B_i/A_i=B_j/A_j\) and \(A_i^2=A_j^2\). This means \(A_i x+B_i=\pm(A_jx+B_j)\) identically. Every physical point of such a component is therefore in one of the already omitted **actual binary** equalities. No such case survives, regardless of coefficient heights. Sharing one finite branch point is allowed; it does not mean the quadratic characters are equal.

Let \(K_2/K_0\) be the compositum of the three quadratic discriminant subfields. It is multiquadratic. Adjoining the three cubic splitting fields to \(K_2\) gives an elementary 3-group \(G\) inside \(\mathbb F_3^3\), projecting onto each coordinate, since a multiquadratic base extension cannot annihilate a cyclic cubic. The action by conjugation of \(\operatorname{Gal}(K_2/K_0)\) on the three coordinate axes is through the three **distinct** quadratic characters just identified: this is the \(S_3\) inversion on its cyclic cubic subgroup. The action is well-defined on \(G\) because its kernel is abelian. An elementary 2-group acts semisimply in characteristic three. Applying the three ordinary character projectors to the surjecting subgroup \(G\) shows it contains each axis, hence it is all of \(\mathbb F_3^3\). This proof still works if the three quadratic characters happen to multiply to one.

The three independent 3-cycles now act transitively on the 27 ordered triple raw sheets above the generic \(x\). Over \(\overline{\mathbb Q}(U)\) there are nine sheets for \((V,W)\). In affine space the coordinate ring of (1) is free of rank nine over \(\overline{\mathbb Q}[U]\), since the individual equations are monic in \(V,W\). Its generic ring is a field by the transitive-sheet argument, and freeness embeds the entire ring into that field. Thus the affine curve is geometrically integral. At infinity the two cubic equations restrict to
\[
        V^3=A U^3,\qquad W^3=(1+A)U^3
\]
in the infinity plane. These give nine distinct points all with \(U,V,W\ne0\). No curve component can lie in that plane. The degree of the genuine projective closure is therefore exactly nine by the degree of the two-cubic complete intersection. This argument does not assume that finite singularities are absent or that the finite branch pairs are pairwise disjoint.

## 3. Uniform integral projection, rectangular version and terminal mean

Choose a bounded integer \(\lambda\) for the plane projection \((U,V,W)\mapsto(U,V+\lambda W)\). Among the nine generic sheets over \(U\), equality of \(V_i+\lambda W_i\) with \(V_j+\lambda W_j\) excludes at most one constant if \(W_i\ne W_j\), and none otherwise (distinct sheets cannot have both coordinates equal). Thus there are at most 36 banned integers for generic birationality. The projection center at infinity has \(U=0\) and lies on none of the nine genuine infinity points, so the projective morphism is basepoint-free; it preserves degree because its generic degree is one and its linear-series pullback is the original hyperplane class. For a rectangular strengthening exclude another at most nine \(\lambda\)'s with \(V+\lambda W=0\) at any genuine infinity point. A \(\lambda\in\{1,\ldots,46\}\) always suffices. The degree-nine plane equation then has both pure leading ninth powers present. The argument is invariant under permuting \(U,V,W\) before choosing the first coordinate (all three cubic score forms in (1) have nonzero linear coefficients, and all three raw infinity coordinates are nonzero).

The projection maps the **integer** curves into an integer plane box of sides \(O_f(M)\), and every projected pair has at most nine raw lifts. [Pila's uniform integer-point theorem, p. 1](https://people.maths.ox.ac.uk/pila/alcurves.pdf#page=1) gives the advertised \(M^{1/9+\epsilon}\) bound; the constant does not depend on \(k,z,r,s\). If the three actual roles are known to lie in raw intervals of widths \(H_1,H_2,H_3\), choose the shortest as the first projection coordinate. Translating the projected rectangle does not change the leading homogeneous part. In [Browning–Heath-Brown, p. 2, equation (3)](https://arxiv.org/pdf/math/0506497#page=2), the two pure ninth monomials give box monomial size \(\ge\max(P_2^9,P_3^9)\). Hence this component has \(\ll L(1+\min_i H_i)^{1/9}\) true integral rows for each such supplied box. No interval cover is automatically supplied.

For arbitrary complex weights \(w_{\mathbf u}\) on this actual terminal triple stock, grouping by exact integer projection degree gives the Haar second-moment upper
\[
 \int_{\mathbb T}\left|\sum_{\mathbf u}w_{\mathbf u}e\bigl(\theta[r f(u)+s f(v)]\bigr)\right|^2d\theta
       \ll L M^{1/9}\sum_{\mathbf u}|w_{\mathbf u}|^2               \tag{3}
\]
for integers \((r,s)\ne(0,0)\). The weights may retain any original bounded row condition that was fixed before the angle. This is a rank-one complement to the full-rank two-angle tensor fourth, not a replacement for its \(\Lambda_4\) estimate. At critical \(M\asymp n^2\), a real column mass \(m\gg n^{\delta-o(1)}\) with \(|w|\le1\) gets a fixed-power relative second-moment saving from (3) when \(\delta>2/9\). No such relative power at the lowest amplitudes follows from this bound. The CRT mean agrees with (3)'s integer second moment when the actual effective modulus exceeds the projection diameter, for example \((|r|+|s|)M^3\ll Q\) in the real squarefree six-modulus stock. One cannot claim it for arbitrary directions of polynomial height modulo that same \(Q\): the direction \((Q,Q)\), for instance, is Haar-nontrivial but mod-\(Q\) principal. For a full-rank two-angle matrix, the separate relevant effective modulus is \(Q/\gcd(Q,\det R)\); globally prescribed determinant factors may be excluded before the original supply if this was an authorized early support. None of these statistical results supplies a pointwise upper at arbitrary selected high-order angles.

## 4. Actual shared-native multi-mode regression

[Actions 48617330955](https://github.com/Su-long-ai/math/actions/runs/48617330955/job/149405740036), exact test commit [cf88c4fb](https://github.com/Su-long-ai/math/commit/cf88c4fb4f02b3e196f775b933f9d8914d2f4ec3), verifies 21 actual five-anchor columns for nonpure cubics (15 with all six factors larger than the actual alphabet size), 124 true private moving triples, 164 rank-one mode comparisons and nine-point finite infinity separations, and 63 full-rank weighted exact fourth matches. Three explicit branch-pair-equality cases verify the actual binary gates, and a separate \(X^3-3X\) example with remaining real roots \((0,2,4)\) verifies that **one** shared finite branch point does not trigger that gate: its first two branch pairs are \(\{-2,2\}\) and \(\{0,2\}\).

For a real multi-mode witness use \(f(X)=X^3+X\) on \(A=[1,42]\). The three positive anchors are \((36,35,4)\) and two negative anchors \((34,38)\), giving \(k=-4578\). The actual full stripped native moduli in the main six order are \((25635,371,2323,79,44801,187)\), pairwise coprime. Among the same real residual rows are \((u,v,b)=(1,7,17),(5,6,17),(5,27,29),(18,21,27)\). Mode \((r,s)=(605,-4)\) uses the first and third rows at the exact score \(-190\); \((2233,-1462)\) uses the first and fourth at \(-507234\). Their coefficient heights are not treated as fractions rounded into a different mode. These examples are checks on actual inputs, not examples of supercritical eighth-moment excess.
