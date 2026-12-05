# The literal old-prime Eckardt torus, three Walsh slopes, and a same-stock mixed mode

Let \(f(x)=x^3+\kappa x\), with fixed \(\kappa\ne0\), and use the actual signed four roots \(X=(x_1,x_2,x_3,x_4)\) of one original row, at its exact common score \(t=\sum_i f(x_i)\). Write \(h=\sum_i x_i\). Consider a genuine old prime \(p\mid t\), \(p\nmid 6\kappa\), at which the true raw roots of this row are separated even up to sign. This is the modulus dividing the original scalar level, not an unrelated prime of the split-field Kummer cover. We show:

* Each of the six actual cone projections has a **canonical two-point identity-component specialization** whenever the explicit simple/node-free chart below is live. Its literal torus product is a product of two Möbius transforms of actual normalized raw square Walsh moments. The six products jointly recover three squared torus coordinates.
* Each fixed triple of these three squared torus coordinates has only \(O(1)\) possible separated residue rows. At fixed genuine exact \((p,t)\), each fixed two-coordinate value has \(O(n)\) actual physical lifts under the original signed-injective inventory.
* For a superlinear bank \(p\ge n^{1+\nu}\) these are sufficient to give a same-old-prime **uncentered** positive-character quadratic moment on all three modes nonprincipal, with the original weights. Under a fixed-power scalar excess, true such \(p,t\) are supplied unconditionally by a native positive projector with a separate split-node trim. This moment is of diagonal size and row-gauge type; it is **not** the original unreversed B09 word, a distinct-center signed lower, or a scalar contradiction.
* No arithmetic \(S_6/A_6\) hypothesis is used here. In particular the prior full Kummer group does not imply equidistribution at these old \(p\)'s.

## 1. Literal identity component and its two actual points

In the affine cone projection of the [one-port receiver](support-nonpure-fano-six-packet-trace-rigidity.md), the genuine elliptic cubic is \(f(r)+f(s)=t\), with infinity flex \([1:-1:0]\) as origin. At \(p\mid t\) its reduction is
\[
   (r+s)(r^2-rs+s^2+\kappa W^2)=0.
\]
Over the quadratic splitting algebra of \(\omega^2=-\kappa/3\), the two components meet transversely at \((\omega:-\omega:1)\), \((-\omega:\omega:1)\). The line component contains the origin. Away from its two nodes it is the identity torus of this multiplicative degeneration, with coordinate
\[
                            z=(r-\omega W)/(r+\omega W).
\]
Indeed the two omitted node points are \(0,\infty\) in this coordinate and the origin is 1. Locally at each node the two factors give transverse coordinates and their product is the smoothing parameter \(t\); resolving \(uv=t\) when \(v_p(t)>1\) preserves the displayed smooth locus of the identity component. If \(\omega\) is rational over \(\mathbb F_p\), the torus is \(\mathbb F_p^\times\); otherwise the residue involution inverts \(z\), giving the group \(G_p=\{z\in\mathbb F_{p^2}^\times:z^{p+1}=1\}\). The reduction of an actual sum of two points landing in this identity component is the product of their \(z\)'s.

For an ordered cone pair \((i,j)\), with ordered complement \((k,l)\), put
\[
 u=x_i+x_j,\ d=x_i-x_j,\quad v=x_k+x_l,\ e=x_k-x_l,\quad h=u+v.
\]
All \(u,d,v,e\) are units on our signed-separated chart, and \(h\) is automatically a unit at \(p\mid t\): if \(h=0\), then \(\sum x_i^3=-3(x_1+x_2)(x_1+x_3)(x_2+x_3)\), so \(t=0\) in this field forces an excluded opposite-root alias. The true projection conic, restricted to the line \(s=-r\) at this \(p\), is the homogeneous quadratic whose affine \(W=1\) expression is
\[
   Q_0(R)=\frac{3}{u d^2}\big(ev R+2\kappa h/3\big)^2+3vR^2+\kappa h .
\]
Its discriminant simplifies **using the actual score zero congruence**, not a free locus:
\[
 \begin{split}
 {\rm disc}(Q_0)
 &=-4\kappa h\Big[\frac{3}{ud^2}e^2v^2+3v+\frac{3}{ud^2}\frac{4\kappa h v}{3}\Big]\\
 &=\frac{4\kappa h^2 v}{u d^2}(u^2-uv+v^2).
 \end{split}
\]
The last step is \(u^3+v^3+3ud^2+3ve^2+4\kappa h=4t=0\bmod p\). On \(p\equiv2\bmod3\), \(u^2-uv+v^2\ne0\) for unit \(u,v\), so the two projective intersection points on the line are simple, even if one is at infinity. At either node,
\[
 Q_0(\pm\omega)=\frac{3\omega^2}{ud^2}\big[(\pm ev-2\omega h)^2-(ud)^2\big].
\]
These are nonzero automatically on a nonsplit torus prime, since the relevant raw slope \( (ev\pm ud)/h\) lies in \(\mathbb F_p\) and \(2\omega\) does not. In the split case require separately these literal nonvanishing conditions; the positive split-node trim is given in §3. Transversality of a simple conic intersection point on the smooth identity line gives its unique lift in the finite conic/cubic intersection over an unramified local extension. Thus these are two actual points of the genuine six-point projection, not newly selected virtual roots. The product of their torus reductions is
\[
 Z_{ij}=\frac{Q_0(\omega)}{Q_0(-\omega)}
     =g\big((ev+ud)/h\big)\,g\big((ev-ud)/h\big),\qquad
                          g(w)=\frac{w-2\omega}{w+2\omega}.
 \tag{1}
\]
The same ratio of evaluations works for a projective root at infinity, whose contribution is 1. Different actual local embeddings may permute these two points, without changing (1).

## 2. Six actual products and the finite inverse

Define the three signed square Walsh moments of this **same** actual row:
\[
\begin{split}
 m_1&=x_1^2+x_2^2-x_3^2-x_4^2,\\
 m_2&=x_1^2+x_3^2-x_2^2-x_4^2,\\
 m_3&=x_1^2+x_4^2-x_2^2-x_3^2,\qquad z_j=g(m_j/h).
\end{split}
\]
Use increasing order within the paired index lists. Since \(ev=x_k^2-x_l^2\), \(ud=x_i^2-x_j^2\), and \(g(-w)=g(w)^{-1}\), (1) gives on the same \(p,t\) stock
\[
 \begin{array}{lll}
 Z_{12}=z_2/z_3, & Z_{13}=z_1/z_3, & Z_{14}=z_1/z_2,\\
 Z_{34}=z_2z_3,  & Z_{24}=z_1z_3,  & Z_{23}=z_1z_2.
 \end{array}
\]
In particular \(Z_{12}Z_{14}=Z_{13}\) is a real multiplicative gauge identity. The complementary cones, not just these three relative products, read
\[
             (T_1,T_2,T_3)=(z_1^2,z_2^2,z_3^2)
                  =(Z_{13}Z_{24},Z_{12}Z_{34},Z_{34}/Z_{12}).            \tag{2}
\]
Characters on the square subgroup of the torus are therefore literal products of cone characters (every character of a subgroup of a cyclic group extends to the full group). There is no unlicensed replacement by an unrelated rank-one word.

Given the three exact slope values \(m_j/h\) over any field of characteristic \(>3\), use the Hadamard inverse to form \(s_1,\ldots,s_4\): divide the four combinations with signs \((+++),(+--),(-+-),(--+)\) by 4. Then
\[
                            x_i^2=h(c+s_i)
\]
for one common scalar \(c=\sum_i x_i^2/(4h)\). The \(s_i\) are all distinct on the separated open. With \(\alpha_i^2=c+s_i\) and \(S=\sum_i\alpha_i\), every row is of the form \(x_i=S\alpha_i\), \(h=S^2\ne0\) by choosing \(\alpha_i=x_i/\sqrt h\). The literal scalar identity becomes
\[
        t=S^2\Big[S\sum_i(c+s_i)\alpha_i+\kappa\Big].                  \tag{3}
\]
The four distinct linear factors have independent square classes over the algebraic closure's rational function field in \(c\) (each has its private simple zero), giving an integral multiquadratic curve of degree 16 above the \(c\)-line. At an infinity place where all \(\alpha_i\) have leading \(+\sqrt c\), \(S\) has leading \(4\sqrt c\), and \(S\sum(c+s_i)\alpha_i\) has leading \(16c^2\). Thus at \(t=0\) the bracket in (3) is nonconstant and has \(O(1)\) zeros; at any prescribed \(t\) the whole right hand side has leading \(256c^3\) and is nonconstant. The degree bound is absolute (or eliminate the four quadratic variables using a fixed-size norm). This proves bounded full fibres, and in characteristic zero requires no coefficient-height bound. In (2) each square coordinate has only two \(z_j\) lifts and \(g\) is a Möbius map, so the same bound holds for the fixed native triple of square coordinates. If just two native coordinates are fixed, isolate the bounded number of two slope choices; projection to the third slope with bounded fibres shows that the separated residue locus has dimension at most one and absolute bounded degree. Each curve component admits a nonconstant raw-coordinate projection with bounded finite fibres, and a genuine ambient signed-injective stock has at most \(2n\) values for that coordinate. Thus the number of physical lifts is \(O(n)\) at fixed \(p,t\). This does not count any unconstrained modulo classes by a box volume.

## 3. Positive old supply and the precise uncentered lower

For the unconditioned supply take a fixed-power scalar excess \(T_{\rm orig}\ge n^{5+\delta-o(1)}\) with \(M\le n^C\), and \(P\asymp n^{1+\beta}\), \(0<\beta<\delta\). Use primes \(p\asymp P\), \(p\equiv2\bmod3\), away from the finitely many fixed bad primes. The fixed residue-class prime theorem gives \(\gg P/\log P\) such primes. We need not assume the torus is generically nonsplit. For each root, only \(O(nM^{o(1)})\) primes in this bank fail ambient signed raw or score isolation, by divisors of its nonzero differences/sums with actual other roots. Work on the usual separated positive monotone tail (the finitely many fixed-polynomial exceptional frequencies/roots are harmless by the elementary repeated-root \(n^5M^{o(1)}\) bound). Ignore zero differences that are identities for the same physical root, and exclude its own zero residue as another nonzero polynomial-height divisor mask.

Equalize the unary retention marginal for each physical root over all bank primes: if it is admissible at \(B_x\) of \(B\) primes, keep it with probability \(B/(2B_x)\) at those primes, which is at most 1 for large \(n\). Across primes and masks the expected Fourier sum is exactly half the original \(F\). By Jensen on \(|F|^8\), the average masked eighth power has a fixed positive fraction of the original \(T_{\rm orig}\). At each real \(p\), if \(r_{p,t}\) is the masked physical score histogram,
\[
 \sum_{p\mid t}r_{p,t}^{\,2}=\frac1p\sum_{a\bmod p}
                   \int |F_p(\alpha)|^4 |F_p(\alpha+a/p)|^4\,d\alpha
                       \ \ge\ \frac1p\int |F_p(\alpha)|^8\,d\alpha .
\]
Every integrand is nonnegative. Choose a deterministic collection of the masks by averaging. Summing over the inert bank produces \(\gg T_{\rm orig}/M^{o(1)}\) positive marked records; \(t=0\) costs at most \(BM^{o(1)}n^4\), negligible since \(\beta<\delta\). Nonzero \(t\) has only subpower many genuine old divisors at this scale, and actual repeated physical roots can be charged separately by their usual globally paid \(n^5M^{o(1)}\), leaving all stated row charts. When using the exact row-square statistic below take the intact square of individually retained clean rows; do not first Schur-cut cross-shore repeats and pretend that the quadratic statistic is unchanged. The diagonal issue is explicit.

**Split-node trim at the actual old modulus.** For a split \(p\), any one of the six possible node failures has some sign vector \(\epsilon\) with two plus and two minus signs and \(\sum_i\epsilon_i x_i^2=2\omega h\bmod p\), replacing \(\omega\) by \(-\omega\) as necessary. Set \(y_i=x_i-\epsilon_i\omega\) over this very field. Using \(\kappa=-3\omega^2\), the two actual conditions become
\[
 \sum_i\epsilon_i y_i^2=\sum_i\epsilon_i x_i^2-2\omega h=0,\qquad
 \sum_i y_i^3=t-3\omega\Big(\sum_i\epsilon_i x_i^2-2\omega h\Big)=0 .
\]
Fix the two actual physical roots in one \(\epsilon\)-pair. The complementary pair of shifted roots has a fixed square sum \(A\) and cube sum \(D\). Its raw sum \(S\) satisfies \(3AS-S^3=2D\), with at most three solutions, each followed by at most two ordered pairs by the elementary symmetric coordinates. Ambient signed injection reads their literal physical lifts. Thus each real \(p\) has \(O(n^2)\) possible node rows **in total over all \(t\equiv0\)**, not \(O(n^2)\) independently on every exact level. Charge each to at most \(M^{o(1)}n^2\) exact same-score opposite rows. Across the bank the discarded mass is \(\ll P n^4 M^{o(1)}\), power-smaller than \(T_{\rm orig}\) since \(\beta<\delta\). Remove these individually in each actual row roster before forming its exact square, so this is not an arbitrary two-shore Schur cut. This argument preserves the full exponent of the positive excess; it does not claim a fifth-power global bound for node rows at arbitrary larger prime scales.

At a fixed genuine \(p,t\) let \(w_E\ge0\) be the original retained row weights and \(\mathcal T(E)=(T_1,T_2,T_3)\in(G_p^2)^3\) the true square-subgroup projection. Put
\[
                     \mathcal F(\boldsymbol\chi)
                     =\sum_E w_E\prod_{j=1}^3\chi_j(T_j(E)).
\]
In the full Haar sum of \(|\mathcal F|^2\) over the three independent characters, positive exact coincidences give at least \(\sum_E w_E^2\). The portion where a specified character slot is principal is at most
\[
           \frac{1}{|G_p^2|}\sum_{\text{two coordinate values}}
                   \Big(\sum_{E:\,\text{these two values}}w_E\Big)^2
                        \ll\frac{n}{p}\sum_E w_E^2,
\]
by the actual two-coordinate fibre bound and Cauchy. Any fixed character instead of the principal satisfies the same bound by absolute values; thus one may additionally exclude any subpower menu of modes in each slot. Outside all three axes the retained Haar energy is \(\gg\sum_E w_E^2\) for the superlinear native scale. Summing over any chosen exact levels at fixed \(p\) gives a common tuple of three nonprincipal characters with at least that summed uncentered mass. Each nonprincipal character and every observation in (2) belong to the same real \(p\) and stock.

This is only a row-gauged quadratic statistic, which exactly expands as \(\sum_{E,F}w_Ew_F\prod_j\chi_j(T_j(E)/T_j(F))\). Its lower can be entirely of diagonal order \(\sum w_E^2\), as the calculation expressly allows; the relative torus phase is a row-only quotient for each fixed native prime and can be removed by a row gauge. It does not match a genuine crossed B09 phase or supply a centered, distinct-row oscillatory lower. A subsequent exact phase transfer or a comparably normalized off-diagonal bound is still needed. The prior large-prime Kummer saturation over actual fields does not change this distinction.

[Exact regression](../experiments/support_native_eckardt_torus_walsh_projection.js) verifies the identity roots and all six products on honest same-\(t\) pairs in inert banks, the split-node equations on genuine same-level tracks, and bounded finite fibres in full small-field separated stocks.
