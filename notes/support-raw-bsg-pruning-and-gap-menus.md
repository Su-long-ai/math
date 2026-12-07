# Ordinary additive energy can be pruned before the original scalar excess is sampled

A fixed-power excess in the genuine scalar cubic eighth moment has a large original-root subroster with a power deficit in ordinary (not cubic) second additive energy. The deletion loses a power-small fraction of the **same** eight-root count. On this retained stock, bounded global menus of ordinary gap-to-gap relations and sparse true gap menus have the original fifth-power payments described below. This is an additional reduction, not a proof of the unrestricted eighth-moment estimate.

Take \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(M\le n^{C_0}\), and a fixed normalized cubic \(f(x)=x^3+\kappa x\). Write
\[
 F_B(\alpha)=\sum_{x\in B}e(\alpha f(x)),\qquad
 T_f(B)=\int_{\mathbb T}|F_B|^8,\qquad
 E_{\rm raw}(B)=\sum_d r_{B-B}(d)^2 .
\]
As usual the letter \(L\) means \(M^\epsilon\) times constants for arbitrary fixed sufficiently small \(\epsilon>0\), with \(\kappa,C_0\) fixed. Products and powers of \(L\) may use a smaller initial \(\epsilon\).

## 1. The support-size refinement of the Hughes–Wooley foliation

The [Hughes–Wooley proof of (4.2)](https://arxiv.org/pdf/1911.12262) (the foliation (4.4) for Theorem 4.1) allows the exact support bound
\[
                   T_f(B)\ll L\,|B|^4\,|2B-2B|.
\tag{1}
\]
Here \(2B=B+B\), not pointwise dilation. For completeness, let \(c(t,h)\) count the signed four-root block with true cubic subtotal \(t\) and ordinary subtotal \(h\), and \(c(t)=\sum_h c(t,h)\). The function
\[
 \alpha,\beta\longmapsto
 \left|\sum_{x\in B}e(\alpha f(x)+\beta x)\right|^4 |F_B(\alpha)|^4
\]
is nonnegative. Its coefficient at Fourier coordinates \((0,h)\), the real nonnegative integer \(\sum_t c(t,h)c(t)\), is at most its zero coefficient \(\sum_t c(t,0)c(t)\) by the triangle inequality on the original Fourier integral. Only \(h\in2B-2B\) occur. This is exactly the positivity used to pay the height factor in the original proof; no pointwise majorization of shifted polynomials is used.

If \(t\ne0,h=0\), let \(S=x_1+x_2=y_1+y_2\) and \(P=x_1x_2,\ Q=y_1y_2\). Then \(t=-3S(P-Q)\). The nonzero \(S\) is a divisor choice and \(P-Q\) is fixed by it. Finally
\[
 (x_1-x_2)^2-(y_1-y_2)^2=-4(P-Q)
\]
gives a second nonzero divisor factorization. There are therefore \(O(L)\) ordered choices of the original four roots. For \(t=0\), \(c(0,0)\le c(0)\ll L|B|^2\) by the ordinary cubic second energy bound: a nonzero chord score determines a signed raw gap up to divisor choices and then the initial root by a quadratic, and a zero chord score has \(O(|B|)\) lifts. Thus \(\sum_t c(t,0)c(t)\ll L|B|^4\), proving (1).

## 2. Greedy ordinary BSG removal loses only a power-small part of the actual \(T_f\)

Suppose \(T_f(A)\ge n^{5+\delta}\) for fixed \(\delta>0\), and fix
\(0<\eta<\min(1/100,\delta/100)\). On the current alphabet \(A_i\), if \(E_{\rm raw}(A_i)>|A_i|^{3-\eta}\), use [Reiher–Schoen, Theorem 1.2](https://arxiv.org/abs/2308.10245v2) with \(K=|A_i|^\eta\) and fixed parameter \(1/4\) to remove a literal subset \(B_i\subset A_i\) such that
\[
 |B_i|\gg |A_i|^{1-\eta/2},\qquad
 |B_i-B_i|\ll |A_i|^{4\eta}|B_i|.
\]
The [Plünnecke–Ruzsa inequality](https://arxiv.org/abs/1101.3507) applied with one set \(B_i\) and the other \(-B_i\) yields
\(|2B_i-2B_i|\ll |A_i|^{16\eta}|B_i|\). By (1),
\[
 T_f(B_i)^{1/8}\ll L\, n^{2\eta}|B_i|^{5/8}.
\]
The removed subsets are disjoint. A dyadic slab \(m/2<|A_i|\le m\) has at most \(O(m^{\eta/2})\) removal steps because each removes \(\gg m^{1-\eta/2}\) roots. The total number \(J\) of removed chunks is \(O_\eta(n^{\eta/2})\) by summing the geometric series. Let \(A_*\) be the remaining alphabet and \(U=A\setminus A_*\). Minkowski and then Hölder on the list of chunks give
\[
 \|F_U\|_8\le \sum_i T_f(B_i)^{1/8}
  \ll_\eta L n^{2\eta} J^{3/8}n^{5/8}
  \ll_\eta L n^{5/8+35\eta/16}.
\tag{2}
\]
This is power-small relative to \(T_f(A)^{1/8}\). In particular \(A_*\) is nonempty and satisfies \(E_{\rm raw}(A_*)\le |A_*|^{3-\eta}\).

There is a direct *positive same-stock* interpretation of (2). The exact scalar count of octuples which meet \(U\) is at most the sum over eight designated erased slots. For each such slot, orthogonality writes its positive count as a mixed Fourier integral with exactly one \(F_U\) or conjugate and seven \(F_A\) or conjugates. Hölder bounds it by \(\|F_U\|_8\|F_A\|_8^7\). Hence, for fixed \(\eta\) as above and sufficiently small \(\epsilon\),
\[
 T_f(A)-T_f(A_*)\ll n^{-c_\delta}T_f(A)
\tag{3}
\]
for a positive \(c_\delta\). It is the actual deletion of tuples using discarded roots, not a conclusion about a new sum with modified weights. Any originally selected positive substock with each physical octuple counted at most once loses no more than (3); a sampler with multiplicities must charge them separately. This reduction can in particular precede the original CRT construction.

Put \(n_*=|A_*|\). The easy scalar divisor ceiling \(T_f(A_*)\ll L n_*^6\) follows by fixing six actual roots for a nonzero prescribed difference, then by separating a zero difference and using the analogous sixth- and fourth-moment bounds. Thus \(n_*\ge n^{5/6-o(1)}\), so the polynomial-height assumption is unchanged up to a fixed constant. By ordinary Parseval and \(\|\sum_{x\in A_*}e(\beta x)\|_\infty\le n_*\), all higher ordinary energies satisfy \(E_s(A_*)\le n_*^{2s-1-\eta}\) for integers \(s\ge2\). If signed copies are needed, \(A_*^\pm=A_*\cup(-A_*)\) satisfies \(E_{\rm raw}(A_*^\pm)\le16E_{\rm raw}(A_*)\) by coefficient positivity and Minkowski for the ordinary fourth norm. The sign change is only a notation for the same physical roots.

## 3. Original eight-root consequences for fixed ordinary relation menus

For any fixed signed pattern on the four *other* physical slots, a prescribed cube-score subtotal permits \(O(Ln_*^2)\) choices. Fix a sign pair, determine the remaining two-root subtotal, and use the cubic divisor cap after replacing a negative root by its signed copy when necessary. In the zero subtotal case the opposite pair also has a prescribed subtotal and contributes at most \(O(n_*^2)\) choices in total. Thus the following elementary raw shape costs become octuple costs on the same re-run.

* For two ordered disjoint actual chords let \(d_1=x_1-x_2,\ d_2=x_3-x_4\), with actual signed raw copies if required. A fixed bounded-degree algebraic relation \(\Psi(d_1,d_2)=0\) with no vertical or horizontal component has a bipartite support graph of maximum degree at most \(\deg\Psi\) at both shores. Schur or Cauchy gives \(\sum r(d_1)r(d_2)\ll_{\deg\Psi} E_{\rm raw}(A_*^\pm)\). A preset menu of \(n_*^{\eta'}\) such relations, with \(0\le\eta'<\eta\), therefore costs \(O(L n_*^{5-\eta+\eta'})\) true scalar octuples. This includes affine raw-gap slopes and translates. It is not a result for a menu chosen after exposing those same four roots.
* A fixed genuinely three-slot affine relation with three nonzero coefficients counts \(O(\sqrt{n_*E_{\rm raw}(A_*^\pm)})=O(n_*^{2-\eta/2})\) triples: after the third root is chosen the prescribed weighted two-root sum runs injectively, and its squared total is bounded by ordinary additive energy by Cauchy on its two scaled difference sets. The other five signed cubic slots can answer a fixed subtotal in \(O(Ln_*^3)\) ways by the same divisor conditioning. This gives a fifth-power payment with \(\eta/2\) slack for such a fixed relation.
* A fixed menu \(\mathcal D\) of at most \(n_*^{1/3+\eta/2}\) actual ordinary gaps has at most \(O(n_*^{5/3-\eta/4})\) actual chords by \(\sum_{d\in\mathcal D}r(d)\le(|\mathcal D|E_{\rm raw})^{1/2}\). Keep only nonzero cubic chord scores, and let \(U_{\mathcal D}\) be the corresponding positive chord exponential sum. Its fourth moment is \(O(L m_{\mathcal D}^3)\): fixing three actual chords gives a prescribed cubic score for the fourth and the latter is nonzero on this sum. Pairing \(U_{\mathcal D}\) with the other six original roots and using Hölder gives \(O(L m_{\mathcal D}^{3/4}T_f(A_*)^{3/4})\). This is power-small relative to the actual residual excess. The zero-score chord slots have their usual \(O(Ln_*^5)\) absolute payment.

These are charged for true ordinary integer relations prior to any replacement by residue coordinates. The proof does not supply short global gap menus, does not apply BSG to the cubic-score alphabet, and does not control adaptive menus chosen separately for every score/prime or every exposed prefix.

## 4. Six genuine slots and a root-scale native extension

On three disjoint physical pairs form scalar ordinary statistics
\[
             d_i=\alpha_i x_i+\beta_i y_i,\qquad
  \alpha_i,\beta_i\ne0,\quad i=1,2,3 .
\]
The coefficients may be rational (clearing denominators), and signed copies are allowed. For the \(i\)-th distribution \(r_i\) we have \(\|r_i\|_1=O(n_*^2)\) and \(\|r_i\|_2^2\le O(E_{\rm raw}(A_*^\pm))\). The latter follows by writing a collision as equality of the two scaled differences and applying Cauchy; scaling by a nonzero coefficient preserves the squared norm of each difference distribution. Interpolation gives \(\|r_i\|_{3/2}\ll n_*^{5/3-\eta/3}\).

Let \(\mathcal R\) be any fixed relation of the three scalar statistics such that any two determine at most \(D\) possibilities for the third. This need not be a linear or group law. Hölder over triples of \(\mathcal R\), distributing the summand into the cube roots of \((r_1r_2)^{3/2},(r_2r_3)^{3/2},(r_3r_1)^{3/2}\), yields
\[
 \sum_{\mathcal R}r_1(d_1)r_2(d_2)r_3(d_3)
 \le D\prod_{i=1}^3\|r_i\|_{3/2}\ll D n_*^{5-\eta}.
\tag{4}
\]
For instance the usual additive equation and the nonzero-axis multiplicative equation satisfy this pair-fibre condition. A polynomial relation may also satisfy it after the genuine exceptional thick fibres have separately been removed. By itself (4) already counts six selected physical roots. If the remaining two octuple slots have opposite original scalar signs, their prescribed true cubic difference is nonzero on the private score-injective stock and has \(O(L)\) completions. Thus a fixed six-slot relation as above costs \(O(LD n_*^{5-\eta})\) full actual scalar octuples. Do not use this estimate with the same two free slots when their exact prescribed subtotal can be zero with \(O(n_*)\) lifts. A preset collection of relations with total pair-fibre complexity \(\sum D\le n_*^{\eta'}\), \(\eta'<\eta\), still has power saving below the fifth power.

There is also a native version of these prescribed menu payments at a **large** prime bank. For \(P\asymp n_*^{1+\nu}\) with fixed \(\nu>0\), write \(E_{\rm raw}^{(p)}\) for the ordinary squared difference count modulo \(p\) with actual physical multiplicities. Averaging \(p\in[P,2P]\) yields
\[
 \frac1{\#\mathcal P}\sum_{p\in\mathcal P}E_{\rm raw}^{(p)}(A_*^\pm)
 \ll n_*^{3-\eta} + n_*^4\log M/P .
\]
Exact raw equality contributes the first term. Every other difference of differences has polynomial height and can attach only \(O(1+\log M/\log P)\) prime divisors, giving the second term. Thus outside an arbitrarily small polynomial fraction of this bank, \(E_{\rm raw}^{(p)}\ll n_*^{3-\min(\eta,\nu)+\epsilon'}\), with arbitrarily small fixed \(\epsilon'>0\). The four-slot and six-slot arguments work over this residue field (or an algebraic extension for coefficients), uniformly over menus chosen from that prime *before* the physical pairs are exposed. Actual roots are still counted, not replaced by distinct residues. In the four-slot case one can use this as a unilateral deletion with weight \(m_C\ll Ln_*^2\), then re-form the original co-bins at the selected old prime. It is not a bound relative to \(T_f(A)/p\) for an already-fixed coupled pair mask. This native deficit does not follow at the growing small primes \(P\ll n_*\) used in the other signed CRT construction.

The finite check enumerated 160 signed integer alphabets of sizes 6–10 and translated cubics \(\kappa\in\{-31,-3,0,2,18\}\). It verified 20,032 exact ordinary-subtotal Fourier coefficients against their zero coefficient and 160 designated-root Hölder deletion comparisons on the full positive octuples. This tests the exact support and loss identities, not the BSG theorem or the existence of an excess.
