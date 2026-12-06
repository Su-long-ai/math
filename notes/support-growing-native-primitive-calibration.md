# Growing original-native product: a genuinely principal-free score and raw calibration

**Unrestricted scalar cubic eighth moment remains open.** The old fixed-prime mixed lower admits a growing-conductor, primitive-frequency version on a genuinely thick physical source. The new ingredients are (i) true off-diagonal purification **after** the full over-root-count score co-bin and (ii) a product of primitive additive averages whose off-diagonal part is strictly smaller than its diagonal on this same source, including its literal signs and exact holes. It is not an uncentered birthday argument over unrestricted Fourier coefficients. There is still no sufficient upper for the exact conductor-normalized statistic below.

Let \(f(X)=X^3+\kappa X\) on its usual positive injective tail, \(|A|=n,\ M\le n^C\), and \(T=E_8(f(A))\ge n^{5+\delta}\). Let \(L=M^{o(1)}\) in the usual slack convention. Take fixed \(0<\gamma<\delta\), a small \(\eta>0\), and a fixed \(0<\rho<\delta-\gamma-\eta\), also \(2\rho<\delta\). Put \(P=\exp\sqrt{\log n}\). The actual bank consists of primes \(q\equiv3\bmod4\) in \([P,2P]\). Let \(D\) run through products of \(k=\lfloor(1+\gamma)\sqrt{\log n}\rfloor\) distinct bank primes, and \(R=R(D)\mid D\) be any early deterministic subproduct with \(\lfloor\rho\sqrt{\log n}\rfloor\) factors. Thus \(D=n^{1+\gamma+o(1)}\), \(R=n^{\rho+o(1)}\). The bank and true root eligibility are as in [the growing squarefree native-product theorem](https://github.com/Su-long-ai/math/blob/68279cb55665e60879502162d3ed3d88c5bb05e7/notes/support-growing-small-prime-native-product.md). No divisor of a separately measured fresh level replaces \(D\mid t\).

## 1. Narrow real screens and the retained native mass

For each \(q\mid D\), use an independent uniform affine bijection on the actual raw field and on the actual cubic-score field. In both fields map heads into a fixed interval of width \(W_q=\lfloor q/(100k^2)\rfloor\) near \(q/2\), and tails into one of width \(W_q\) near zero. Include a chord only if it meets these two color screens at **every** factor of its actual \(D\); use the same screened weighted binary chord polynomial on both original chord positions. The other masks are the original eligible roots for this \(D\), in particular globally raw and score injective modulo \(D\) among eligible roots. The optional individual-factor derivative cut is immaterial to this argument; the finitely many actual critical roots are removed exactly as in the old exact-face estimate.

For any fixed genuine nonzero binary chord, except for an \(o(1)\) fraction of the \(D\)'s both roots are eligible and none of the primes divides its nonzero exact raw or score difference. This follows from the single-root mask lemma in the cited supplier and the union bound over the \(O_C(\sqrt{\log n})\) possible bad prime factors of each exact nonzero difference. At such \(D\), the chord passes both affine maps at each factor with probability \((W_q^2/[q(q-1)])^2\). Independently over \(q\) this gives marginal inclusion at least \(\exp(-O(k\log k))=n^{-o(1)}\), uniformly in the true chord. As usual one can equalize by multiplying a given chord's inclusion indicator by an early coefficient in \([0,1]\), depending on its marginal over \(D\) and the screens, so that the expected chord polynomial is one subpower positive scalar times the original off-diagonal chord polynomial. Jensen for its \(L^4\) norm, then the positive translate projection on its absolute square, supplies
\[
 W_0=\sum_{D,t\ne0:\,D\mid t} B_{D,t}^2\ \ge T n^{-o(1)}.
\]
Here \(B_{D,t}\) is the actual weighted four-root coefficient in these early screens; its physical row weight \(w_E\le1\) is the product of the unchanged two screened chord weights. Indeed \(\|C_\mathrm{off}\|_4\ge T^{1/4}-n\), the projection keeps at least \(D^{-1}\|C_D\|_4^4\), the number of \(D\)'s is \(n^{1+\gamma+o(1)}\), and the whole true \(t=0\) mass is at most \(n^{5+\gamma+o(1)}\). Fix one concrete screen for each \(D\) before examining individual levels, for example one maximizing its nonzero projected mass. Every nonzero exact \(t\) admits only \(2^{O_C(\sqrt{\log n})}\) such \(D\)-names, so \(\sum_{D,t}B_{D,t}\le n^{4+o(1)}\). Discarding groups \(B_{D,t}<n^{1+\delta-\eta}\) costs power-small mass; \(W_0\) denotes the remaining mass. At each retained group \(B_{D,t}/(DR)\) is a fixed power of \(n\).

Use \(E=(x,y;u,v)\), \(t=f(x)-f(y)-f(u)+f(v)\), and the same fixed physical target transpose \(F^\top=(a,c;b,d)\) of \(F=(a,b;c,d)\). Put
\[
 j=x-y,\ k=u-v,\ g=f(x)-f(y),\ h=j-k,\ S=f(y)+f(u).
\]
Write \(r,s,G,h',S'\) for the corresponding labels of \(F^\top\); \(h'\) and \(S'\) are also the labels of \(F\). This last invariance is **exact**, not a residue-based approximation. Use the literal horizontal
\[
 H=\frac{(g-G)(jk-rs)}{(j-r)(k-s)}
\]
and the literal three-complete-recut rational compound \(\mathcal V=V_1V_2V_3/(J_EJ_{F^\top})\) of [the original mixed chart](https://github.com/Su-long-ai/math/blob/8e2d1ccbdb3997e2f5ea448b119db1a1313b481a/notes/support-native-transpose-mixed-nonprincipal.md). The genuine crossed screens make \(j-r,k-s,g-G\) and the two crossing score differences units at **every** factor of \(D\). For example, the untransposed upper gap is head minus tail, while the transposed upper gap is head minus head. The allowed differences of these types lie in disjoint residue intervals after the common affine slope. \(H\) need not itself be a unit.

Use
\[
 \mathcal X_D(E,F)=(-1)^k\prod_{q\mid D}\widetilde\chi_q(\mathcal V(E,F)),
 \qquad
 \widetilde\chi_q(z)=\chi_q(q^{-v_q(z)}z\bmod q).
\]
This is the actual product of nonprincipal quadratic **local-unit** factors. The exact six-middle-edge identity, not any ordinary zero-extension, gives the local character of \([f(c)-f(y)][f(b)-f(u)]\), which is \(-1\) when \(S\equiv S'\bmod q\). Thus \(\mathcal X_D=1\) when \(S\equiv S'\bmod D\), and \(|\mathcal X_D|=1\) everywhere the exact rational compound is live.

## 2. A physical repeat/undefined-word payment under the full \(D\) co-bin

In a fixed true \((D,t,S\bmod D)\) roster, each prescribed actual root in any one slot occurs in at most \(L\) rows. Its true **same-sign** mate is determined by its cubic score modulo \(D\) and global score injectivity: the negative pair has sum \(S\), and the positive pair sum \(S+t\). This determines the exact sum of the opposite pair. On the positive tail an exact nonzero binary cubic sum has at most \(L\) ordered pairs by
\[
 f(X)+f(Y)=(X+Y)(X^2-XY+Y^2+\kappa).
\]
Consequently all cross-row physical repetitions cost \(L B_{D,t}\) in the original \(S\bmod D\)-matched squared weight. Within one row, the actual head and tail sets are disjoint. The only possible repeats are \(x=u\) or \(y=v\). For \(x=u\), the true \(t\ne0\) pins \((v,y)\) up to \(L\) by the binary difference divisor bound, and \(S\bmod D\) pins \(x=u\); the other repeat is identical with signs reversed. Thus these internal repeats cost \(L B_{D,t}\) as well.

For exact rational-word holes, use the [fixed-chord exact-face bound](https://github.com/Su-long-ai/math/blob/ea37b272/notes/original-native-exact-face-divisor-bound.md), not a finite-field absolute error. At a crossing face, a fixed actual source chord has at most \(L\) true opposite target chords at \(N=0\) or \(D_{\rm face}=0\), and the other target pair is read by its exact nonzero chord score at the old true \(t\). This costs \(L B_{D,t}\) even before the \(S\) restriction. Internal holes cost \(L\) rows at fixed \(t\), again \(L B_{D,t}\) in the \(S\)-matched product. Exact zero score factors are actual repeats by injectivity. All statements concern the full original weights, with rows weighted at most one. No independent pair thinning is added.

The total bad weight **inside** the simultaneous \(h\bmod R,S\bmod D\) diagonal is therefore at most \(L B_{D,t}\). In contrast the unrestricted diagonal is at least \(B_{D,t}^2/(DR)\) by Cauchy. This uses \(B_{D,t}\gg LDR\), not an assumption that deleting all exact holes from the unbinned discovery average is free. We evaluate the signed sum only on the exact-private live original records from the start. Outside the diagonal we will use an absolute bound, so removing any of those original exact holes can only help that error bound.

## 3. Genuine primitive Fourier support in both symmetric variables

Write \(e_m(X)=\exp(2\pi i X/m)\). For a fixed old group and global integer parameters \((\lambda,A_0,B_0,C_0)\), define the actual signed summand
\[
 w_Ew_F\mathcal X_D(E,F)\,
 e_R\!\left(H-\lambda(k+r)+A_0(h-h')
                    +B_0\big[g-G-\lambda(j-r)\big]\right)
 e_D\!\left(C_0(S-S')\right).
 \tag{1}
\]
The frequency of literal \(H\) is \(1\bmod R\), hence nonprincipal on each actual factor of \(R\) under CRT. The three corrections are actual separated unary phases (the two terms in \(k+r\) are already unary). We will additionally insist on \(A_0\in(\mathbb Z/R)^\times\) and \(C_0\in(\mathbb Z/D)^\times\): **every local additive gauge in the two indicated symmetric variables is nonprincipal**, not just the core frequency or the Mellin factors. \(B_0\) is deliberately not required to be primitive.

First allow a product Haar average appropriate to each \(D\): \(A_0,C_0\) are uniform units in their respective rings, \(B_0\) is uniform over all residues modulo \(R\), and \(\lambda\) uniform units modulo \(R\). On each actual live edge the \(B_0\) average selects precisely one unit \(\lambda=(g-G)/(j-r)\bmod R\). Averaging \(\lambda\) pays \(1/\varphi(R)\), on all edges alike. This order is essential: at a fixed \(\lambda\) the \(g-\lambda j\) labels of the two different orientations need not have the same distribution. When \(h=h'\bmod R\) the selected slope satisfies
\[
 H=\lambda(k+r)\pmod R.
\]
On the full \(h,S\) diagonal the residual phase in (1) is therefore exactly \(+1\). Elsewhere it is bounded in modulus by one.

For each \(q\mid R\) or \(q\mid D\), the corresponding unit average is the **centered** kernel
\[
 \tau_q(z)=\frac1{q-1}\sum_{\xi\ne0}e_q(\xi z)
          =\begin{cases}1&q\mid z,\\ -1/(q-1)&q\nmid z.\end{cases}
\]
Under CRT these average factors multiply, including when the same prime occurs in both \(R\) and \(D\) since the two coefficients are independently averaged. At each \(q\mid D\), the affine score mask puts the actual \(S\) in a set of size at most \(2W_q\) (sum of the head and tail intervals, undoing the affine map). At \(q\mid R\) the affine raw mask puts the actual \(h\) in a set of size at most \(2W_q\) (difference of two head-minus-tail gaps; enlarging this to \(4W_q\) does no harm). The same support restrictions apply to \(h',S'\) by the true transpose invariance. On the product grid of these known supports the absolute tensor kernel \(K\) has diagonal one and every off-diagonal row sum at most
\[
 \prod_{q\mid D}(1+O(k^{-2}))\prod_{q\mid R}(1+O(k^{-2}))-1
       =O(k^{-1}).
\]
If \(b_z\) is the actual weight at joint symmetric type \(z=(h\bmod R,S\bmod D)\) in this group, the absolute contribution from all off-diagonal pairs is at most \(O(k^{-1})\sum_z b_z^2/\varphi(R)\), by the row-sum bound and \(2b_z b_w\le b_z^2+b_w^2\). This remains true for arbitrary further removal of exact holes. Thus the **primitive-only** average of the real part of (1) on the genuine private live products is at least
\[
 \frac{(1-O(k^{-1}))\sum_z b_z^2-L B_{D,t}}{\varphi(R)}
       \ \gg\ \frac{B_{D,t}^2}{DR^2}.                           \tag{2}
\]
This is a strict comparison with the true off-diagonal signed sum, not merely the size of a positive projection or of its unweighted model.

## 4. A single global frozen choice and the exact remaining issue

One can realize the Haar averages by a single bank-wide \(A_0,C_0,\lambda\) with units at **all** bank primes and independent arbitrary \(B_0\): take independent local residues on the whole bank and use CRT. These integers need not have polynomial height, though their residue data is fixed once before the final sum and is independent of rows or levels.

There is also a polynomial-height version with a transparent **whole-conductor** mask. Take four independent integers in boxes of size \(n^{C_1}\) with \(C_1\) a sufficiently large fixed constant. In the final sum admit precisely those \(D\)-groups with
\[
 \gcd(A_0\lambda,R)=\gcd(C_0,D)=1 .
\]
Do not mask individual \(E,F\) or their sign. For fixed \(D,R\) the ideal full-residue average with this mask is exactly the specified primitive-only average multiplied by \((\varphi(R)/R)^2(\varphi(D)/D)=1-o(1)\). The four-box residue errors are \(O(D/n^{C_1})\) per unit of unweighted product mass, by elementary bounded-period averaging and telescoping, so sum these errors before choosing the coefficients. Therefore there exist single polynomial-height integers giving the following **conductor-normalized** lower on (1):
\[
 \Re\sum_{\substack{D,t\ne0:D\mid t\\\text{retained whole conductors}}}
       D\sum_{\substack{E,F\ \text{actual exact-private}\\
                        \text{live original }(D,t)\text{ products}}}
       \text{summand }(1)
     \ \gg\ \sum_{D,t}\frac{B_{D,t}^2}{R(D)^2}
     \ \ge\ T n^{-2\rho-o(1)} .                              \tag{3}
\]
In the CRT version there is no whole-conductor mask. The corresponding raw, *unmultiplied* lower is \(\gg\sum B_{D,t}^2/(DR^2)\). The factor \(D\) is explicit, not silently treated as an unchanged weight for an unrelated operator upper. The comparison in (3) uses the entire original \(W_0\), even in the whole-conductor version; the existence follows by the average before that mask is frozen. If only the multiplicative compound is wanted, omit the \(R\) part (take \(R=1\)); then the same proof gives the conductor-normalized lower \(Tn^{-o(1)}\) with every \(C_0\bmod q\) nonprincipal.

The surviving positive diagonal is enabled by the **fixed-power excess** through genuinely thick \(B_{D,t}\gg LDR\) at over-root-count \(D\) and by the exact physical mate constraint. The argument does not assert the signed statistic is identically zero, or even negligible, on *all* special fifth-scale inputs. Nor does it produce primitive \(B_0\), an unreversed single \(V\) lower, or a useful global upper on (3). To close this path one needs an upper for the actual compound, the two primitive calibrations and the stated conductor normalization on the same true screened products. Arbitrary-unary operator norms, unweighted fifth-scale raw bounds, and independent-prime Haar cannot be substituted.

[Exact finite regression](../experiments/check_support_growing_native_primitive_calibration.js) checks the full rational squareclass and local factors, genuine \(D=11\cdot23\) globally signed-isolated roots (no co-bin holes hidden as repeated integers), a second \(D=7\cdot11\) product with true off-bin terms and unequal row weights, and the literal primitive-only averages. These are checks of identities and true fixtures, not evidence for the asymptotic counterexample assumption or proof of a matching upper.
