# The common additive-character fourth moment on the actual curvature bins: two genuine flat line types

This follows the [three-prime original multiplicative supplier](https://github.com/Su-long-ai/math/blob/d0d6ae6c3ee90c0c5b98e99360189ee1da9e6252/notes/original-three-curvature-primes-and-transverse-additive.md) and the [row-adaptive full additive value estimate](https://github.com/Su-long-ai/math/blob/24cf89c497ca369bd2d21a4e64e512abd7de2e7c/notes/support-curvature-bin-literal-full-additive.md). It is a true **two-sided relative** estimate for a single common additive character of the literal full \(\mathfrak H\) at the same superlinear measuring prime \(q\), with the actual old pair weights, not an independent-use product of character estimates.

Fix a genuine \((q,t,a)\) bin of \(m\) actual tagged rows. Here \(t\) is the common nonzero exact score difference and \(a\) is their common upper curvature in \(\mathbb F_q^\times\). Denote a source row by its true gaps \((j,k)\) and a target by \((r,s)\). Retain the original live chart on each edge (in particular the four additive denominators are native units); a static zero on omitted edges is allowed. Let \(W_{ef}\) be arbitrary static weights with \(|W_{ef}|\le1\), and use the identical additive frequency \(\xi\) for every edge of the bin. Put \(A_\xi(e,f)=W_{ef} e_q(\xi\mathfrak H(e,f))\). Then
\[
 \mathbb E_\xi\|A_\xi\|_{S_4}^4
      \ll Lm^{7/2}+m^2\big(M_{\rm aff}^2+M_{\rm rec}^2\big).          \tag{1}
\]
Here \(M_{\rm aff}\) is the largest occupancy by **actual tagged rows in this bin** of any line \(j=D-Ak\), \(A\ne0\), and \(M_{\rm rec}\) is the largest occupancy of any reciprocal line \(j=D+C/k\), \(C\ne0\). For the affine term the more precise contribution is a sum of source-pair times reflected target-pair inventories for the same \((A,D)\). A row contributes its actual tag only; no arithmetic approximation or completion to all of \(\mathbb F_q^2\) is made. The first term in (1) pays all other signed-flat rectangles.

Consequently even whole-row and whole-column unit-bounded gauges chosen after seeing the common frequency have (expected) norm
\[
      \ll Lm^{15/8}+m^{3/2}\big(M_{\rm aff}^{1/2}+M_{\rm rec}^{1/2}\big)
\]
as tests of the original unnormalized pair sum in this bin. A power saving against such gauges is conditional on the actual projected line occupancies. This is an arithmetic/operator statement on a transverse prime at which the original \(V\) vanishes, not a Mellin lower on a different native prime.

## 1. Remove only true row and column gauges, then anchor both ends

Under \(K_{\rm upper}=a\) we have \(\Delta=a(j^2-r^2)\). The exact native full word simplifies to
\[
 \mathfrak H(e,f)=
    a\left[jr+\frac{k j^2-s r^2}{k-s}\right]
      +\frac{t k}{k-j}+\frac{t r}{s-r}.                              \tag{2}
\]
The last two terms are actual row and column gauges respectively: near this \(q\) their denominators are units, and no unknown phase is inserted. Divide the first term by the fixed unit \(a\) and denote it by \(F(j,k;r,s)\). It is symmetric in the two projected actual gap pairs. It is also permissible to use
\[
               F_0(j,k;r,s)=jr+k(j^2-r^2)/(k-s),
\]
which differs from \(F\) by the pure target term \(r^2\). All of these changes preserve **literal additive flatness** (vanishing of the alternating sum on a physical rectangle) on the same four legal edges.

Fix one actual source \(E_0=(j_0,k_0)\) and one actual target \(D_0=(r_0,s_0)\). For each actual second source \(E=(j,k)\), the candidate other targets must satisfy
\[
 F_0(E;r,s)-F_0(E_0;r,s)
       =\lambda_E:=F_0(E;r_0,s_0)-F_0(E_0;r_0,s_0).                 \tag{3}
\]
All quantities on the right are read from the fixed physical anchor and the source, not the unknown other target. A fixed upper gap \(j\) in this bin has only \(O(L)\) actual rows: its upper score \(a j^2\bmod q\) and gap give at most two possible midpoints, each giving at most one actual chord by ambient signed raw isolation; exact \(t\) then reads the other score and its actual binary lifts and attached marks cost \(L\). Thus \(j=j_0\) may be discarded at \(O(Lm)\) pairs for this anchored problem. Given two prescribed native gaps and \(a,t\), both scores and midpoint squares are determined; the number of physical tagged lifts is also \(O(L)\).

If \(k=k_0\) but \(j\ne j_0\), (3) is the rational graph
\[
 r=\frac{\lambda_E}{j-j_0}-\frac{k_0(j+j_0)}{k_0-s}.
\]
A nonconstant such graph has a genuine simple pole at \(s=k_0\) and its residue determines \(j\); it cannot be shared by any of the \(k\ne k_0\) receivers, whose roots \(r\) are finite at \(s=k_0\). The case \(j=-j_0\) has only \(O(L)\) actual sources as just noted.

## 2. Complete shared-component classification for the remaining receivers

Take \(k\ne k_0,\ j\ne j_0\), and set \(B(s)=(k-s)(k_0-s)\). The cleared polynomial for (3) is
\[
 \begin{aligned}
 P_E(r,s)={}&(k-k_0)s r^2+(j-j_0)B(s)r\\
       &+k j^2(k_0-s)-k_0 j_0^2(k-s)-\lambda_E B(s).               \tag{4}
 \end{aligned}
\]
It has total degree at most three, is primitive as a polynomial in \(r\) over the algebraic closure's \(s\)-ring (the coefficient of \(r^2\) is a nonzero scalar times \(s\), and the coefficient of \(r\) is nonzero at \(s=0\)), and has no vertical component. For an irreducible quadratic in \(r\), a shared component forces the whole primitive polynomial to agree up to scalar. The leading \(s r^2\) term, and the roots \(k_0,k\) of the coefficient of \(r\), recover \(k,j\). Its multiplicity in the true bin is \(O(L)\).

If reducible, a component is a rational graph \(r=R(s)\) over the algebraic closure. All finite poles are at \(s=0\) since the leading coefficient of \(r^2\) is a unit elsewhere. At \(s=0\) one root is finite and the other has at most a simple pole: setting \(r=z/s\) gives simple leading roots \(z=0\) and \(z=-(j-j_0)k k_0/(k-k_0)\). At infinity one root is bounded and the other has at most a simple pole (set \(r=s z\), then the leading roots are \(z=0\) and \(z=-(j-j_0)/(k-k_0)\)). Consequently
\[
                            R(s)=A s+B_0+C/s.                       \tag{5}
\]
At \(s=k\) and \(s=k_0\), the \(r^2\)-coefficient is a unit and (4) gives \(R(k)=\pm j,\ R(k_0)=\pm j_0\).

* If both \(A,C\ne0\), their leading identifications give \(k=C/(A k_0)\), then \(j=j_0-A(k-k_0)\). Thus there are \(O(L)\) possible sources sharing this graph.
* If \(A\ne0,C=0\), then \(j=j_0-A(k-k_0)=D-Ak\), \(D=j_0+A k_0\). The substitution \(R(k)=+j\) is a genuine linear condition on \(k\), and \(R(k)=-j\) is impossible unless \(B_0=-D\). In that exceptional case the source line is \(j=D-Ak\) and the target line is its reflected companion \(r=A s-D\).
* If \(A=0,C\ne0\), then the small-pole identity gives \(j=j_0-C/k_0+C/k=D+C/k\). The minus choice \(R(k)=-j\) is a genuine linear condition on \(1/k\), and the plus choice requires \(B_0=D\). In that exceptional case source and target are on the same reciprocal line \(j=D+C/k,\ r=D+C/s\).
* A constant \(R\) would give \(j=\pm j_0\), and those prescribed first gaps give only \(O(L)\) true sources.

The exceptional parameter conditions are native, not necessarily exact rational equalities between actual integer gaps. In particular \(A,D\) or \(C,D\) can vary freely from bin to bin and from one line within a bin to another.

## 3. Check that the first target really lies on the shared exceptional line

For the affine source profile \(J(k)=D-Ak\) and target \(r=-J(s)\), the actual reduced phase \(F_0\) is separable:
\[
 F_0(J(k),k;-J(s),s)
     = A^2 k^2-A D k + A D s-D^2.
\]
For the reciprocal profile \(J(k)=D+C/k,\ r=J(s)\), it is likewise separable:
\[
 F_0(J(k),k;J(s),s)=D\,J(k)- C\,J(s)/s.
\]
These follow by substituting \(J(k)\pm J(s)\) into the same expression as in (2); the original \(t\)-gauges are already separable. Denote the respective source terms by \(U(k)\). The relative value forced by one of these exceptional graphs is \(U(k)-U(k_0)\), not an arbitrary unknown constant.

For a fixed true \(D_0=(r_0,s_0)\) not on the appropriate target graph, consider \(F_0(J(k),k;r_0,s_0)-U(k)\) as a rational function of \(k\). If \(r_0^2\ne J(s_0)^2\), it has a genuine simple pole at \(k=s_0\), while \(U(k)\) is regular there (in the reciprocal case \(s_0\ne0\)). If \(r_0^2=J(s_0)^2\) but the sign is wrong, changing from the correct target sign changes the value by the nonconstant term \(\pm2r_0 J(k)\), since \(r_0\ne0\) and \(A\) or \(C\) is a unit. Thus the anchored value (3) agrees with the flat branch for only \(O(1)\) such source gap shapes unless **the actual anchor** \(D_0\) is on the proper target graph. This step prevents imposing a synthetic projective target anchor.

If \(D_0\) is on the right graph and the second target also lies there, the whole actual rectangle is in the explicitly stated flat family, and can be set aside for its own count. Conditional on removing these true exceptional rectangles (not arbitrary rectangles with one leg near a line), on each possible common component at most \(O(L)\) true competing source curves retain any target there: for a rich exceptional component, all on-profile sources lost their actual targets on that component, leaving only the bounded other-sign exceptions.

## 4. Fourth-moment count and the remaining genuinely modular obstacle

For each fixed \(E_0,D_0\), consider the bipartite graph of the other genuine source and target satisfying (3), after separating the two flat types. Source curves with no shared component have at most nine common geometric gap pairs by Bézout. Given its native gaps each such target has \(O(L)\) physical tagged lifts. At most \(O(Lm)\) source pairs can share a remaining relevant component, by the preceding classification and the possibility of only two relevant branch graphs for each curve; those pairs give at most \(m\) common actual targets. Thus the codegree sum is \(O(Lm^2)\), and Cauchy on target-side degrees gives \(L m^{3/2}\) allowed pairs. Summing over the actual first two anchors yields \(L m^{7/2}\).

For the affine exception, each ordered source pair with different lower gap lies on exactly one plane line of the specified form; its target pairs must lie on the reflected companion. If \(P_\ell\) is the number of genuine projected source pairs with different lower gap on a line \(\ell\), the flat mass is bounded by \(\sum_\ell P_\ell P_{\bar\ell}\). The pair inventory is \(\sum_\ell P_\ell\le m^2\), even with already divisor-tagged rows. For the reciprocal exception apply the same plane-line count to the actual projection \((1/k,j)\), with identical target line. Their combined contribution is at most \(m^2(M_{\rm aff}^2+M_{\rm rec}^2)\), apart from the already paid cases sharing the relevant first gap or handled rational receivers. All these estimates are for the original four legal edges; ignoring their remaining static masks only gives an upper.

Finally additive orthogonality for one common \(\xi\) gives exactly the above flat rectangle condition in the fourth Schatten expansion. All four copies retain their original static complex weights, and taking absolute values after the orthogonality count proves (1). The stated gauge estimate follows by the Euclidean norms of the two test vectors (at most \(\sqrt m\) each) and \(\|A\|_{\rm op}\le\|A\|_{S_4}\), then Jensen. Neither of the two exceptional patterns can be dismissed just because \(\mathfrak H\) itself takes many distinct values: on the flat lines it is exactly a sum of nonconstant row and column gauges.

**Open on the original positive carrier:** a power cap for \(M_{\rm aff},M_{\rm rec}\), or a way to discard the indicated line mass on the bank-summed true weight. The additive full-value forecast theorem does not imply such a cap. Every projected pair with different lower gap determines a line, whose coefficients here are arbitrary field values read only from both vertices. It is not a second preselected unary congruence to which the actual-neighbour graph sieve may be applied blindly. In that sieve the small anchor sample deliberately gives mostly *different* witnessed prime names at a vertex; it gives no supply of two known anchors at the same prime and on the same freely varying affine or reciprocal line. A real signed splice or a separate strong shape incidence theorem, rather than more single-record Fourier normalization, is still required.

## Exact sixteen-root witnesses

Both exceptional families already occur on all four legal cross edges of the genuine filtered carrier. For pure cubes at \(q=47\):

* Reciprocal: \(a=5,t=-1220310\), source rows \(((10,89),(109,92)),((18,14),(147,125))\), target rows \(((24,102),(101,95)),((69,90),(107,74))\). Every gap pair lies on the native reciprocal line \(j=23+5/k\). The full literal additive matrix (source-major) is \(\bigl(\begin{smallmatrix}45&4\\27&33\end{smallmatrix}\bigr)\). The four own curvature primes are \(60737,439,18481,4919\) in this row order.
* Affine: \(a=6,t=-1297933\), source rows \(((10,113),(17,53)),((120,146),(29,48))\), target rows \(((62,116),(38,43)),((82,110),(101,80))\). The source gaps satisfy \(j=2-k\), while targets satisfy \(r=s-2\). The corresponding full matrix is \(\bigl(\begin{smallmatrix}3&37\\5&39\end{smallmatrix}\bigr)\), with own curvature primes \(30689,63823,263,3797\).

In each example all sixteen original raw/score roots are signed-isolated on the common ambient palette at \(q\) and the four own primes. Each physical cross edge has just its one upper transverse \(V\)-zero, under the literal ratio with two distinct own denominator poles. Both the full additive value and its horizontal part are \(q\)-units, and \(jk-rs\) is a unit. Yet the additive alternating sum vanishes modulo \(q\). The two witnesses establish genuine finite compatibility, not a polynomially dense asymptotic family. Details and independent finite-field component tests are in [the regression](../experiments/support-curvature-bin-literal-relative-additive.js).
