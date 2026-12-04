# The native additive uniform bias is exact in the complete pure raw chart

This identifies a real limit of a same-chart harmonic transfer on the [growing CRT carrier](support-growing-small-prime-native-product.md). In the **complete native field** with all genuine raw coordinates, all chart factors live, and native level zero, a pure cubic has exactly uniform nonzero \(H\) even *conditioned on the complete multiplicative word*. This is not an integer counterexample: the common exact nonzero integer level and actual sparse weights do not have the field scaling symmetry. A separate Fourier calculation gives a useful centered additive operator on the gap-and-score coordinates, with its principal baseline explicitly separated.

## 1. Exact finite raw homogeneity, including the literal Mellin factor

Fix good \(q>3\), \(q\equiv2\bmod3\), and \(f(X)=X^3\). Take any nonnegative scaling-invariant distribution of actual **field** row pairs \(E,F\) on native level zero, restricted to a scaling-invariant live chart. For example choose all four-root field rows with \(f(x)-f(y)-f(u)+f(v)=0\) and ordinary nonzero raw/score slots, and keep only pairs where the complete horizontal and vertical factors, their two native recuts and reversals, and the selected \(H\ne0\) are live. The same argument applies to any one of these fixed original orientations; no chart is filled in.

Under simultaneous multiplication of all eight raw coordinates by \(a\in\mathbb F_q^\times\),
\[
                 H\longmapsto a^3 H,\qquad V\longmapsto V .
\]
For \(H\) this follows from \((G-G')(jk-rs)/((j-r)(k-s))\). For the **complete** \(V\), each actual \(\phi=U N/D\) scales by \(a^3\) since its head score and both raw two-root determinant factors each scale by \(a^3\); two horizontal and two vertical factors cancel. The full native level zero, gap/score aliases, ordinary factors and all nonzero conditions are preserved. The cube map is bijective at this \(q\). Thus \(H\) is conditionally exactly uniform on \(\mathbb F_q^\times\) given \(V\) (and any other scaling-invariant selector). With \(W\) the original positive weight of this invariant field stock, at every nonzero \(\xi\) and any prescribed \(\chi\),
\[
 \sum w\,e_q(\xi H)\chi(V)
          =-\frac{1}{q-1}\sum w\,\chi(V),\qquad
 \left|\sum w\,e_q(\xi H)\chi(V)\right|\le W/(q-1).
\]
Independent scaling at the factors gives the analogous exact sign and bound \(W/\prod_{q\mid R}(q-1)\) at any CRT mode nonprincipal in its additive argument at every prime. This is a strict obstacle to making the ordinary uniform bias into an above-uniform coherent lower from local field identities alone. Scaling the actual **integer** records would instead change their common exact \(t\ne0\); thus nothing here proves uniformity on the small-prime integer supply.

For comparison, for general \(f(X)=X^3+\kappa X\) and the whole uniform real-form field chart, the complete raw additive coefficient is still \(O(W/q)\) at every old nonzero \(\xi\) with the Mellin character principal. In a gap fibre \(j,k\ne0\) and directed-score bin \(G\), the native raw multiplicity is \(n_j(G)n_k(G)\), where
\[
                n_j(G)=1+\eta\big((G/j-j^2/4-\kappa)/3\big)
\]
for the quadratic character \(\eta\). Its additive Fourier sum is \(O(\sqrt q)\) at every nonzero frequency by the mixed Weil bound for a product of at most two linear factors (identical roots give the constant-square case, with the one zero deleted). At any fixed gap quadruple with nonzero ratio \(L=(jk-rs)/((j-r)(k-s))\), the \(G,G'\) sum for \(H=(G-G')L\), omitting \(G=G'\), is the product of two such sums minus its \(O(q)\) diagonal, hence \(O(q)\). Sum the \(O(q^4)\) gap quadruples. The complete native four-raw level has \(q^3+O(q^2)\) rows: in the same formula the two linear roots coincide at only \(O(q)\) gap pairs, and otherwise the elementary two-shift quadratic character correlation is \(O(1)\).

Reinstating the fully live chart changes this sum by \(O(q^5)\), not by an essentially larger part of the whole \(q^6\) stock. Indeed vertical bad native rows are \(O(q^2)\) by the [vertical receiver](support-growing-small-prime-vertical-cut.md#1-exact-old-vertical-failures-at-nonzero-native-diagonal-score): the first positive-pair exceptional locus is \(O(q)\) and each such pair leaves \(O(q)\) complementary choices, while the other first pairs leave \(O(1)\) bad choices. For each vertically live fixed source, a horizontal factor depending on its fixed chord and a true target chord is a nonzero bounded-degree polynomial in its two native target endpoints, so it has \(O(q)\) such endpoint pairs, each extending to \(O(q)\) true rows at native level zero. The extra product \(jk\) equality costs \(O(q^2)\) target rows by choosing its first gap and head and then solving the other chord's quadratic. Fixed target score/gap and raw/score aliases have the same \(O(q^2)\) bound. Thus the good chart remains \(q^6+O(q^5)\). For nonpure this paragraph is only additive, not an unproved uniform mixed bound.

## 2. Exact centered multiplier on the bare native additive kernel

For a raw gap-and-score state \((j,k,G)\) and target state \((r,s,G')\), consider the **bare** additive kernel on the whole gap-and-score box, with its explicit gap exclusions \(A=1_{j\ne r,\ k\ne s,\ jk\ne rs}\) and \(j,k,r,s\) units. Write \(L=(jk-rs)/((j-r)(k-s))\) as above. For any fixed \(\xi\ne0\) this centered kernel satisfies
\[
 \left\|A\left[e_q(\xi(G-G')L)-\mathbf1_{G=G'}+\frac1{q-1}\right]\right\|_{\rm op}
                         \ll q^{3/2}.                         \tag{1}
\]
This is a complete feature-space norm, not a claim that arbitrary added horizontal Mellin-chart Schur masks preserve this norm.

Indeed Fourier in \(G,G'\) splits the exponential into diagonal score-frequency blocks \(qT_c\), \(c=\eta/\xi\), with \(T_c=1_{A=1,L=c}\). The \(\eta=0\) block in (1) is \(A/(q-1)\), since \(T_0=0\), of norm \(O(q)\). On \(\eta\ne0\) the block is \(qT_c-A\). In the two gap coordinates this is multiplicative convolution: \(a=r/j,b=s/k\) and, for \(c\ne0\),
\[
            b=\frac{c a+1-c}{(1+c)a-c}.
\]
Apart from \(O(1)\) excluded points there are \(q+O(1)\) pairs. Its Mellin eigenvalues for nontrivial character pairs are \(O(\sqrt q)\) by the one-variable multiplicative Weil bound: for \(c=-1\) the map is \(2-a\); for \(c=1\) the shared zero is at \(a=0\) but the pole at \(a=1/2\) detects a nonprincipal second character; otherwise the nonzero finite zero/pole separates the second character. In all cases a principal second character leaves the ordinary first character sum. The one nontrivial exceptional inverse \(b=1/a\) would be \(c=0\), already absent. The nontrivial eigenvalues of \(A\) are \(O(q)\) (its complement is just the two axes and \(ab=1\)); the trivial eigenvalue of \(qT_c-A\) is \(O(q)\). This proves (1).

CRT tensoring gives \(R^{3/2+o(1)}\) on the product of these centered bare spaces. On the actual chart with \(H\ne0\) the centered entry is \(e_q(\xi H)+1/(q-1)\), whose entirely nonprincipal Haar average is **zero**. Thus the universal linear lower \(-W/(q-1)\), or its CRT product, is exactly the removed baseline. It cannot be compared directly with (1) as a nontrivial centered lower. Actual multiplicities of raw-to-profile lifts and any additional live-edge masks also need their own physical estimates before applying (1) to a sparse integer roster.

There is also an exact all-coordinate Fourier formula before that centering. For difference coordinates \(u=\Delta G,\ v=\Delta(jk),\ r=\Delta j,\ s=\Delta k\), normalize the finite Fourier transform by \(q^{-4}\). Then
\[
 \widehat{\mathbf1_{rs\ne0} e_q(\xi uv/(rs))}(a,b,c,d)
 =q^{-3}\left[F_\xi(a,b,c,d)-q\mathbf1_{c=0}-q\mathbf1_{d=0}+1\right],
\]
where \(F_\xi=q\,e_q(\xi cd/(ab))\) if \(ab\ne0\), and
\(F_\xi=q^2\mathbf1_{c=d=0}\) if \(ab=0\). This follows from the two bilinear finite Fourier sums, first over \(u,v\), then over \(r,s\), subtracting the omitted axes in the latter sum. For an unmasked same-roster pair measure its dual weights are the actual nonnegative \(|\widehat\mu|^2\) on the true row-coordinate graph, not weights on independent gap coordinates. This formula does not say those dual weights are concentrated off the principal structures in an original heavy integer layer.

[Exact finite field check](../experiments/support-native-uniform-bias-and-centered-kernel.js) tests 14 Fourier multiplier instances, the actual fully live raw charts (902,144 pure \(q=17\) pairs and 13,863,344 pure \(q=23\) pairs), exact uniform nonzero \(H\), and the complete \(V\)/\(H\) scaling identity directly. It also checks an unchanged nonpure \(q=23,\kappa=7\) complete chart. These are finite native models, not actual common nonzero integer \(t\) counterexamples. The unrestricted scalar problem and its genuine above-uniform signed lower remain open.
