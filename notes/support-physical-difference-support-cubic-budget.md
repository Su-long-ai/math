# Sparse cubic differencing and a hereditary raw additive-energy deficit

**A global structural restriction, not an unrestricted scalar proof.** All coordinates below are true integer inputs. In particular the modular conclusion concerns the actual one-coordinate alphabet and can be used at a prime selected from a true level, but does not itself bound a score-conditioned phase.

Let \(F(t)=At^3+Bt^2+Dt+E\), \(A\ne0\), and \(A_0\) be a set of \(n\) integers, of raw diameter at most \(M\) in a polynomial-height chart \(H\). Write \(T_F(A_0)=\int_0^1|\sum_{x\in A_0}e(\alpha F(x))|^8\,d\alpha\) and \(L=H^{o(1)}\). There is the unconditional bound
\[
                           T_F(A_0)\ll L\,|A_0-A_0|\,n^4.        \tag{1}
\]
Unlike an interval replacement it keeps the actual sparse raw difference support.

Put \(S_h(\alpha)=\sum_{x,x+h\in A_0}e(\alpha(F(x+h)-F(x)))\). Then
\[
      |S|^4\le |A_0-A_0|\sum_h |S_h|^2.
\]
Multiply by \(|S|^4\), integrate, and expand the second difference \(h,k\) in the right side. This counts true raw rectangles \(z,z+h,z+k,z+h+k\in A_0\) with
\[
 hk[6Az+3A(h+k)+2B]=\nu
\]
for the exact signed score \(\nu\) of the other four actual inputs (sign reversal is harmless). If \(\nu\ne0\), there are at most \(L\) signed choices of \(h,k\) by divisors, and then at most one \(z\). When \(\nu=0\), the axes \(h=0\) or \(k=0\) have \(O(n^2)\) rectangles. Off the axes, the equality forces the **exact fixed center** \(2z+h+k=-2B/(3A)\). Giving the two actual corners \(z,z+h\) determines their opposite corners by reflection in this center, so here too there are at most \(n^2\) genuine rectangles, not \(|A_0-A_0|^2\). The other four-input zero-score count is \(O(L n^2)\) by the physical binary divisor bound and the bounded fibers of a cubic at score zero. Thus the integral before the prefactor is \(O(Ln^4)\), proving (1). It also applies to every actual subset at the same height, with no change of cubic.

## Least-cardinality supplement: original raw inputs cannot hide a large small-doubling core

In the [least affine-height counterexample to the uniform strengthening](https://github.com/Su-long-ai/math/blob/27a5323af934b3cf1fa7c61b6b4cd29b6a136a08/checkpoints/original-uniform-general-cubic-critical-denominator-descent.md), choose at the least failing height also the **least cardinality** among failures. This tie-break is unnecessary for (1), but necessary for this statement. The same argument works at fixed \(F\) if one uses its corresponding least-height/cardinality formulation. Write \(T=T_F(A_0)\). For every nonempty actual \(C\subseteq A_0\), \(m_C=|C|\), minimality on the complement and Minkowski give
\[
 T_F(C)^{1/8}\ge T^{1/8}\big[1-(1-m_C/n)^{5/8}\big]
                         \gg (m_C/n)T^{1/8}.
\]
Indeed any proper complement at no larger height satisfies the very conjectural bound that \(A_0\) fails, with the same constant. Combining with (1) gives the original hereditary difference lower bound
\[
                         |C-C|\gg L^{-1}\frac{T\,m_C^4}{n^8}.     \tag{2}
\]

Let \(B\subseteq A_0\) be any actual subset of size \(m\), reducing injectively modulo an integer \(q\). Put \(\rho=1+\lfloor2M/q\rfloor\), which bounds the number of possible exact integer differences over one residue difference. Write \(E_+(B\bmod q)=m^3/K\) for the unweighted additive energy of this genuine residue set. By [Reiher–Schoen, Theorem 1.2](https://link.springer.com/article/10.1007/s00493-024-00092-5), there is a subset of size \(\gg m K^{-1/2}\) with difference size \(O(K^4)\) times that cardinality. Lift it to the same real set \(C\subseteq B\) by the given injection. Hence \(|C-C|\ll \rho K^4 |C|\); (2) then implies
\[
 K^{11/2}\gg L^{-1}\frac{T\,m^3}{n^8\rho},\qquad
 E_+(B\bmod q)\ll L\,m^3
       \min\left\{1,\left(\frac{n^8\rho}{T\,m^3}\right)^{2/11}\right\}. \tag{3}
\]
The integer version is included by taking \(q>2M\). In particular if \(T\ge n^{5+\delta}\), then already on the **original** least example \(E_+(A_0)\ll L n^{3-2\delta/11}\), and any near-linear subset \(m\ge n^{1-\theta}\) has a normalized integer raw additive-energy deficit when \(3\theta<\delta\).

The injection can be dispensed with for an actual weighted residue energy. Suppose the maximum physical multiplicity of a residue in \(B\) is \(r\); partition the original \(B\) into at most \(r\) layers of one physical point per residue. The fourth norm of their sum is at most the sum of their fourth norms, and each layer of size \(m_j\) has by (3) norm at most
\[
                    L\left(\frac{n^8\rho}{T}\right)^{1/22}m_j^{27/44}.
\]
Hölder in the actual layer sizes gives
\[
 E_{+,\mathrm{phys}}(B\bmod q)
        \ll L\,r^{17/11}m^3
                    \left(\frac{n^8\rho}{T\,m^3}\right)^{2/11}.    \tag{4}
\]
No roots are dropped or reassigned to a new modulus. In particular for \(q\ge M/n^\xi\), the trivial actual \(r,\rho\ll n^\xi+1\) give a power deficit for all near-linear \(B\) if \(6\theta+19\xi<2\delta\). This holds simultaneously for every such \(q\), prime or composite, without a prime-name charge.

[Exact regression](https://github.com/Su-long-ai/math/blob/c93ac3102fc51075364e76afd4942a64cc240e6d/experiments/check-physical-difference-support-cubic-budget.js): five genuine cubics, thirty input charts, 3,230 actual second-difference rectangles including 108 nonaxis exact fixed-center matches, and direct enumeration of the corresponding integer eighth moments. The least-example argument identifies high raw doubling as a necessary condition, not a cubic upper from raw additive pseudorandomness. In particular (3)–(4) do not control an arbitrarily reweighted exact score-level roster and do not transfer a signed winner by themselves.
