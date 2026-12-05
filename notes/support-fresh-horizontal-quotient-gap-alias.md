# Height-sensitive full and partial alias budgets for the original fresh horizontal supplier

**The scalar eighth moment remains open.** This is an unconditional improvement of the two global alias payments in the [prescribed horizontal fresh-prime supplier](https://github.com/Su-long-ai/math/blob/0041025149e2825ae6ec9cd13cd2b37308b6ff64/notes/original-global-fresh-horizontal-alias-budget.md) when the physical root height is \(M<n^2\) by a power. It uses the original entire cubic relation on **the same** true pairs. It is not a new projector, independently sampled character, old-prime lower, or arithmetic proof at \(M\ge n^2\).

## 1. Restricted quotient-gap foliation

Let \(f(x)=x^3+\kappa x\) on the project's positive strict tail, \(A\subset[1,M]\cap\mathbb Z,\ |A|=n,\ M\le n^C\); \(L=M^{o(1)}\) absorbs all fixed-degree divisor costs, and \(\kappa\) has polynomial height. Fix a true prime \(q\asymp Q<n\). Use the actual global root trim and chosen sign mask of the supplier, so retained roots have at most \(Ln/Q\) partners in their own raw residue class. For an upper bound it is even permissible to enlarge to the retained raw-cap set before its sign mask. Put
\[
 {\cal D}_q=\{(x,y):x,y\text{ in the retained actual root set},\
             x\ne y,\ x\equiv y\bmod q\},\quad N_q=|{\cal D}_q|\ll L n^2/Q .
\]
Include neither true zero directed score nor hypothetical residue lifts; on the actual tail \(x\ne y\) implies \(f(x)\ne f(y)\). The set of ordered pairs is symmetric. Define
\[
 F_q(\alpha,\beta)=\sum_{(x,y)\in{\cal D}_q}
       e\big(\alpha(f(x)-f(y))+\beta(x-y)/q\big).
\]
This is real even if it takes negative values. Write \(\mathcal H_q=\{(x-y+x'-y')/q:(x,y),(x',y')\in{\cal D}_q\}\). Then
\[
 \boxed{\ \int_{\mathbb T}F_q(\alpha,0)^4\,d\alpha
             \ll L (1+|\mathcal H_q|)N_q^2
             \ll L M n^4/Q^3.\ } \tag{1}
\]
The full bound is the same two-price ordinary-footprint bound already proved in [the aligned-energy note](https://github.com/Su-long-ai/math/blob/a7e6b27af93370d690c7e18aa68b5ec934740633/notes/support-aligned-cubic-score-energy-derivative-obstruction.md#1-a-weighted-ordinary-footprint-reduction); the new step here is its mixed partial Cauchy–Schwarz splice and the actual positive supplier range. We restate the short argument so that the coefficient and uniformity do not depend on treating a changing \(q\)-progression as a fixed polynomial. In [Hughes–Wooley, Discrete Restriction for \((x,x^3)\) and Related Topics, Theorem 4.1, proof (4.2)–(4.4)](https://arxiv.org/pdf/1911.12262), foliation by the first two ordinary root differences uses positivity of squares to compare scores with the ordinary-shift-zero slice. Here use *the sum of the first two quotient gaps*, then keep the same symmetric \({\cal D}_q\) in both squares. For every \(h\) the Fourier coefficient
\[
 \int_{\mathbb T^2}F_q(\alpha,\beta)^2 F_q(\alpha,0)^2\,e(-\beta h)
                                      \,d\alpha\,d\beta
\]
is nonnegative by exact counting, and at most its \(\beta\)-frequency zero counterpart by real-square positivity. Summing only over actual \(h\in\mathcal H_q\) bounds the left side of (1).

On the zero slice the first two raw gaps are \(z,-z\), with \(z=qd\ne0\). Write their bases as \(x,y\), so the two directed pairs are \((x+z,x)\) and \((y-z,y)\). Their total exact score is
\[
 \ell=f(x+z)-f(x)+f(y-z)-f(y)
      =3z(x+y)(x-y+z).
\]
If \(\ell\ne0\), all three integer factors are nonzero. Signed divisor choices in a polynomial-height integer give at most \(L\) triples of factors, and hence actual \(z,x,y\) up to the immediate rational reconstruction/parity test. This is a uniform exact bound; no replacement by a count in \(\mathbb F_q\). If \(\ell=0\), positivity of \(x,y\) forces \(y=x+z\), so this is the literal reversal of the first true pair, at most \(N_q\) choices. The last two unconstrained \({\cal D}_q\)-pairs with zero score sum cost at most \(LN_q\) by the binary score divisor bound. Summing nonzero \(\ell\) against the last pair-square gives total \(LN_q^2\) for the zero quotient slice. Finally \(|\mathcal H_q|\ll 1+M/Q\), proving (1). The \(\kappa\) term cancels exactly. Combining with the older direct three-chord count also gives \(L\min(M,n^2)n^4/Q^3\) whenever \(q\asymp Q\).

## 2. Both original alias terms are improved, not just the full one

Use precisely the earlier supplier's intact old product rosters (with the same actual \(t,p\) and optional bounded-multiplicity tags) and its exact nonzero directed row-score cuts. At fixed \(q\), the full isotropic alias with all four physical cross scores nonzero costs at most (1), **before** its \(O(Q)\) possible slope values. The cross signs in the original equality cause no change: reverse whichever true binary chord has the wrong sign; \(\mathcal D_q\) is symmetric.

A partial alias with both constrained cross scores nonzero and the other two cross scores unconstrained costs instead at most
\[
 I_q=\int_{\mathbb T} F_q(\alpha,0)^2
              \left|\sum_{x\in A}e(\alpha f(x))\right|^4\,d\alpha
 \ \le\ \left(\int F_q(\alpha,0)^4 \cdot {\cal E}\right)^{1/2}, \qquad
 {\cal E}=\int_{\mathbb T}\left|\sum_{x\in A} e(\alpha f(x))\right|^8d\alpha .
 \tag{2}
\]
The inequality is ordinary Cauchy–Schwarz. The count is for the same four physical cross chords, not a comparison of two distinct normalized operators. Enlarging in (2) drops all roster masks only for this nonnegative **upper**; the lower remains on the originally masked rosters. This partial case has one possible slope in the supplier, not a free new slope. In particular there is a genuinely bank-level transfer, not requiring a uniform estimate on the primes:
\[
 \sum_{q\in\mathcal Q} I_q
 \ \le\ \left({\cal E}\,\sum_{q\in\mathcal Q}q E_q\right)^{1/2}
                  \left(\sum_{q\in\mathcal Q}q^{-1}\right)^{1/2},
 \qquad E_q=\int F_q(\alpha,0)^4\,d\alpha .                  \tag{2b}
\]
This follows by one further Cauchy–Schwarz, and the last factor is \(O(1)\) (indeed \(O((\log Q)^{-1/2})\) in a dyadic prime bank). Thus **any** adequately small weighted full-alias payment transfers to the mixed nonzero partial branch on the same bank where the positive lower is available, even with prime-dependent masks. In particular the compressed-footprint criterion in the aligned-energy note, if actually supplied, would also settle this partial branch, not only the full alias. The older exact nonzero cross-score reasoning costs \(L(n^5+n^4 Q+Q^2\sum_{p,t} U_{p,t})\) for all other alias/repeated-zero branches, after summing over primes and their permitted slopes. Bounded old attachments still cost \(L\), not \(Q\).

There is an optional second **on-roster** partial bound: at fixed \(q,p,t,E\) a partial-alias \(F\) has both first upper root residues prescribed by the original sign mask. Their actual values have \(\ll (Ln/Q)^2\) possibilities, and the other two physical values have a prescribed exact nonzero directed score, hence at most \(L\) possibilities. Thus after the bank and the unique slope the partial term is also at most \(L n^2\sum U_{p,t}/Q\). This uses the existing no-zero-row-score cut. It can be used instead of (2) on a sufficiently high \(U\)-dyad.

In total, before exact \(H=h\) exclusion, the bad contribution is at most
\[
 L\left[
 \frac{M n^4}{Q}+
 \min\!\left(\sqrt{\frac{M n^4{\cal E}}{Q}},\
                  \frac{n^2}{Q}\sum_{p,t} U_{p,t}\right)+
 n^5+n^4Q+Q^2\sum_{p,t}U_{p,t}\right].                       \tag{3}
\]
One may take the minimum with the previous \(Ln^6/Q\) budget, including separately on full/partial terms. In (3) the root trim is the same q-dependent raw-cap set used by the original lower, and the new count has not required simultaneous score- or pair-sign injectivity. Dyadically comparable original weights multiply both the lower and upper by their original squared scale.

## 3. Thresholds and nonclaims

Let \(B=\sum_{p,t}U_{p,t}^2\ge n^{5+\delta-o(1)}\) be an actual hard dyad/old-tag substock with \(B\ge {\cal E}/L\); that comparison can be invoked when the available supplier carries a subpower fraction of the original count. It is **not** true for every arbitrary restricted corpus. Without it (3) remains valid with its displayed \(\mathcal E\), or with the on-roster term. Write \(M\le n^\gamma\). For polynomial scale \(Q=n^\sigma\), the out-of-range fixed nonzero rational \(h\) gives the same positive actual fresh \(q\) bank and literal congruence as the earlier supplier if
\[
 \max(0,\gamma-1-\delta)<\sigma<\min(1,(1+\delta)/2).
\]
Indeed (3) is then negligible against the original lower \(B/L\) by fixed powers, with \(\sum U_{p,t}\ll B/U\) on width \(U\); for a specific larger \(U\), use \(Q^2\ll U/L\) directly. This gives all fixed \(\delta>0\) when \(\gamma\le 3/2\), and threshold \(\delta>(2\gamma-3)/3\) for \(3/2<\gamma<2\). For a general preassigned nonzero \(h\), retain the original extra \(Q n^5=o(B/L)\) cost of removing exact \(H=h\); then require additionally \(\sigma<\delta\) (in \(\gamma\le2\) range this gives \(\delta>(\gamma-1)/2\) with slack). At \(\gamma=2\) these ranges reduce to the earlier ones, with no claimed advance in the original critical sparse-height case \(\gamma\ge2\). Varying \(q\) or the true dyad still does not constrain the number of prime names globally.

[Exact regression](../experiments/check_support_fresh_horizontal_quotient_gap_alias.js) checks the actual quotient foliation and integer cubic factor at several primes, both signs and multiple root trims, and the partial Cauchy–Schwarz inequality directly on literal score counters. It is a finite algebra/counter implementation check only.
