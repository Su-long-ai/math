# A character-sum upper on an actual native score cell: the Jacobian 2-torsion sign

**This is an upper with a nontrivial range, not an added phase with an assumed lower.** On every good large prime and for *any* fixed depressed cubic \(f(X)=X^3+\kappa X\), the native discriminant phase of the true binary quartic on a common nonzero pair-score cell is a symmetric two-variable quadratic character kernel. Its distinct one-variable rows have bounded branch overlap, uniformly through all non-pure and split-prime cases. Consequently there is a sparse, weighted large-sieve/moment upper for any actual source subset and any separately selected actual target subset. This does not give an upper for the canonically collapsed four-distinct-\(q\) graph with arbitrary edge-dependent weights, or a signed lower on this selected large-\(q\) phase at all sparsities.

## 1. Common-score parametrization with the original integer resultant

Use the [true quartic Jacobian audit](support-native-rainbow-nonpure-j-disc-holonomy.md), and compare the actual discriminant identity in [upstream discussion #5737, §1.2](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/5737). Let \(q>3\) be prime, \(C\ne0\) in \(\mathbb F_q\), and \(\chi\) its quadratic character extended by \(0\). Take nonrepeated unordered binary root pairs \((x,u)\), \((a,b)\) with
\[
 f(x)+f(u)=f(a)+f(b)=C\bmod q.
\]
Their ordinary sums are \(S=x+u,\ s=a+b\ne0\bmod q\). The product of a pair with sum \(s\) is \(k(s)=(s^2+\kappa-C/s)/3\); thus its sum uniquely determines its unordered pair when the pair exists. We are choosing arbitrary *true* pairs, not assuming every residue \(s\) has a physical lift.

The true integer resultant reduces to \(K=(x-a)(x-b)(u-a)(u-b)\). If the source binary polynomial is \(T^2-ST+k(S)\), the two polynomials differ by a linear polynomial; write \((k(S)-k(s))/(S-s)=(S+s+C/(Ss))/3\). Evaluating the target polynomial at \(x,u\) and multiplying gives the exact identity in \(\mathbb F_q\),
\[
 9S^2s^2 K=(S-s)^2 W_C(S,s),
 \quad
 W_C(S,s)=S^2s^2(S^2+s^2-Ss+3\kappa)-CSs(S+s)+C^2 .
 \tag{1}
\]
It extends to \(s=S\) by the uncancelled identity. Away from that diagonal, the genuine quartic-Jacobian splitting sign is
\[
 \left(\frac{-3K}{q}\right)=\chi(-3)\chi(W_C(S,s)).
\]
For the non-pure quartic this is precisely the nontrivial additional \(2\)-torsion test of the cited audit, as \(q\mid h\) on the actual edge (its \(K^\dagger=K+hL/3\) reduces to \(K\)). The same discriminant of the displayed factorization is available for \(\kappa=0\), even though the smooth pure family has constant \(j=1728\). Do not replace \(K^\dagger\) by \(K\) on the rational curve before reduction. For \(S=s\), at fixed \(C\) the unordered pairs agree and the true sign is zero; removing the displayed kernel's value there costs only the diagonal restriction, not an uncontrolled mask.

For nonzero \(S\), divide \(W_C(S,s)\) by \(S^2\) to obtain the monic quartic row
\[
 \Omega_S(s)=s^4-Ss^3+(S^2+3\kappa-C/S)s^2-Cs+C^2/S^2.
 \tag{2}
\]
It is not a square over \(\overline{\mathbb F}_q\) on every live nonrepeated source pair: a square must be \((s^2-Ss/2+C/S)^2\), from the cubic and linear coefficients. Comparison of quadratic coefficients then forces \(C=S^3/4+\kappa S\), which makes \((x-u)^2=(4C/S-S^2-4\kappa)/3=0\). No assertion of complete squarefreeness is needed. Every root is nonzero by the constant coefficient. For one fixed geometric root \(\alpha\) of the row, the rows \(T\) having \(\alpha\) as a root satisfy \(W_C(T,\alpha)=0\), a genuine quartic in \(T\) with leading coefficient \(\alpha^2\). Thus each row shares any geometric branch root with at most \(16\) rows including itself. In particular, possible perfect-square pair products are sparse. There is no need to presume geometric independence for every pair or use the inert-prime uniqueness of cube roots.

## 2. Weighted completed moments, and what one may restrict

Let \(\mathcal I\) be any collection of distinct live source sums, let \(a_S\) be arbitrary complex coefficients, put \(X(s)=\sum_{S\in\mathcal I}a_S\chi(\Omega_S(s))\). For any fixed integer \(k\ge1\),
\[
 \boxed{\quad
 \sum_{s\in\mathbb F_q}|X(s)|^{2k}
 \ll_k q\|a\|_2^{2k}+\sqrt q\|a\|_1^{2k}.\quad}
 \tag{3}
\]
Here \(k=1\) is the useful weighted Gram bound, while larger \(k\) permits an asymmetric sparse side. To prove (3), expand the power; nonsquare products give \(O_k(\sqrt q)\) by the quadratic Weil bound for a polynomial of degree at most \(8k\). Equivalently apply the Hasse–Weil bound to the double cover of the line after stripping square factors and restoring at most \(8k\) exceptional values. For a product that is a square, form the graph on the \(2k\) occurrences, joining equal rows or any two rows with a shared geometric root. Every component then has size at least two: an isolated row occurrence has an odd root valuation not cancellable by any other row. For any connected component of size \(d\ge2\), the compatible \(d\)-tuples on the bounded-degree source overlap graph have total coefficient weight \(O_k(\|a\|_2^d)\). Indeed sum one tree edge using \(2|a_Sa_T|\le |a_S|^2+|a_T|^2\) and bounded neighbor multiplicity; after this, successively enumerate at most \(O_k(1)\) choices per further vertex, each bounded by \(\|a\|_\infty\le\|a\|_2\). Sum the bounded number of component decompositions and spanning trees. Hence the entire square part costs \(O_k(q\|a\|_2^{2k})\). The same inequalities hold for the true sign kernel with the physical diagonal set to zero: each output \(s\) loses at most one term \(a_s\chi(\Omega_s(s))\), whose \(2k\)-norm is at most \(\|a\|_2\).

In particular for any true target sums and any independently given coefficients \(b_s\), extension by zero to \(\mathbb F_q\) and Hölder give the bilinear bound
\[
 \left|\sum_{S,s}a_S b_s\left(\frac{-3K_{S,s}}q\right)\right|
 \ll_k
 \|b\|_{2k/(2k-1)}
 (q\|a\|_2^{2k}+\sqrt q\|a\|_1^{2k})^{1/(2k)} .
 \tag{4}
\]
For unit-bounded coefficients on \(m,l\) true sums the normalized upper relative to \(ml\) is
\[
 \ll_k \left({q\over lm^k}+{\sqrt q\over l}\right)^{1/(2k)}
\]
or the transposed bound since (1) is symmetric. If either side is \(\ge q^{1/2+\sigma}\) and the other is \(\ge q^\tau\) for fixed positive \(\sigma,\tau\), taking \(k\) sufficiently large in terms of them yields a fixed power saving. On nearly full \(m,l\asymp q\) cells the \(k=1\) operator norm is \(O(q^{3/4})\) against the trivial \(O(q)\). For a general \(m\) it is \(O((q+m\sqrt q)^{1/2})\). Usual signed-injective root masks and the fixed other **exact** binary score permit folding genuine bounded/divisor-multiplicity lifts into source and target coefficients if they are vertex weights, using their actual norms. These estimates allow arbitrary independently sparse sets and weights; no interval completion of the unknown original integer set is being asserted.

**Transfer audit.** Before a canonical choice of transverse \(q\), a fixed \(p,t,q,C\) positive rectangle with separately selected binary vertices can use (4). The target-dependent choice of least eligible \(q\), further coupled deletions, the original literal voltage \(H\) or other nonseparable phases cannot be inserted as if they were row/column masks. A q-signed discriminant lower on these same blocks also has to be proved when that is the intended receiver; a lower for a different small auxiliary \(R\) is not enough. At arbitrary fixed-power excess the forced block size can be merely \(q^{\delta-o(1)}\) on both sides; the condition that one exceeds \(\sqrt q\) is not known. Pairwise completion yields the explicit square-root threshold above, not general mixing on arbitrary sub-root-scale sets.

This reverses the interpretation of the peer fixed-\((D,K)\) factorization only at one legitimate step: the literal \(K\) gives a native oscillating sign with a proved upper on the actual single-score fibres. It is not a general sum over all peer fibre labels and it does not close the main scalar estimate.