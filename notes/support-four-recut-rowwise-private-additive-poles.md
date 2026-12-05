# Rowwise pointwise phases for the four literal source recuts

This extends the [pointwise whole-word carrier argument](./support-original-pointwise-full-v-carriers.md) by a **private additive pole**. It uses the four original observations from [the bilateral forecast theorem](https://github.com/Su-long-ai/math/blob/4900dffa23c71cca4e95def700369836a2b94d26/notes/original-bilateral-four-root-prime-gcd.md), without changing slots or reversing the target. It does not match the strength of that theorem's later geometric forecast peak.

## 1. Original normalization and statement

Retain the exact-level original product setup of the whole-word note: \(E=(x,y;u,v),F=(X,Y;U,V)\) on the same exact \(t=f(x)-f(y)-f(u)+f(v)\), \(f(w)=w^3+\kappa w\); \(A\) has size \(n\), polynomial height, \(T=\sum_t B_t^2\ge n^{5+\delta}\). The target has \(r=X-Y,s=U-V,g=f(X)-f(Y)\), and the four **actual first-shore-only** recuts are
\[
 (x,y;u,v),\quad (x,u;y,v),\quad (v,u;y,x),\quad (v,y;u,x).
\]
Let \(J_i,K_i,G_i\) be their two gaps and upper score. Their literal observations are
\[
             H_i(E,F)=(g-G_i)\frac{rs-J_iK_i}{(r-J_i)(s-K_i)} .
\]
Use their old rational live chart and, if the multiplicative part is tested, the original whole unreversed \(\mathscr V(E,F)\), including the two vertical factors. Extra nonvanishing tests of fixed algebraic degree are allowed as in the whole-word argument.

For a typical independent small prime \(p\asymp n^\beta\), with \(\beta>0\) sufficiently small, the following is \(O(n^{-c})\) for some fixed \(c>0\):
\[
 \left|\frac1T\sum_t\sum_{E,F\in\mathcal R_t}
   \alpha_t(E)\beta_t(F)\,1_{\rm live}
       e_p\!\left(\sum_{i=1}^4\xi_i(E)H_i(E,F)\right)
          \chi_E\bigl(\mathscr V(E,F)\bigr)\right| .                \tag{1}
\]
The functions \(\alpha,\beta\) are separately bounded by one. **Each actual source row** can choose its own \((\xi(E),\chi_E)\), subject only to \((\xi(E),\chi_E)\ne(0,1)\), where \(\xi(E)\in\mathbf F_p^4\) and \(\chi_E\) is a possibly principal field multiplicative character. Source-only gauges can be included in \(\alpha\). The target amplitude must remain independent of that source's chosen test; a target additive calibration multiplied by the variable \(\xi(E)\) is not an arbitrary permitted gauge. One can omit the full multiplicative word and use just a nonzero rowwise \(\xi(E)\) on the original additive chart.

In particular, for any fixed allowed target amplitudes one can choose the most favorable of all these true conditional mixed Fourier modes **separately at each actual \(E\)** and average their absolute values with the original \(B_t\)-per-source weights. This follows by choosing \(\alpha_t(E)\) to conjugate each chosen conditional phase. No restriction by the observed values on the current partner is made.

## 2. Three additional dominant projections on a rich carrier

The whole-word decomposition gives diffuse raw cubic levels, or bounded-degree rich true raw surfaces with polynomial-height defining sections. The following projections are dominant on each retained type:
* \((r,g)\) and \((r,s)\) on a target;
* nonconstancy and pairwise distinction, generically, of the four source upper gaps \(J_i\).

For \((r,g)\), otherwise there is a bounded-degree curve equation \(P(r,g)=0\). For a true pinned upper head \(X\) substitute \(g_X(r)=f(X)-f(X-r)\). The bivariate pullback is not zero since \((X,r)\mapsto(r,g_X(r))\) is dominant (the dependence on \(X\) at \(r\ne0\) is genuinely quadratic). Outside finitely many actual \(X\), it leaves only boundedly many \(r\)'s; \(g_X(r)-t\) then specifies the lower score, giving divisor-many real lifts, with the sign-private zero branch finite. Exceptional heads cost \(Ln\) by the actual fixed-head estimate, \(L=M^{o(1)}\). Thus the proposed curve supports only \(Ln\) rows.

For \((r,s)\), an irreducible relation \(P(r,s)=0\) is either a constant-gap line (paid directly by fixing one real endpoint of that chord and reading the complementary exact score), or can be taken with \(P(r,0)\not\equiv0\) because actual gaps are nonzero. It may be assumed of polynomial coefficient height: if there are only boundedly many distinct actual gap pairs, each pair costs \(O(n)\) by fixing the actual upper head and solving the lower fixed-gap quadratic. Otherwise sufficiently many different actual gap pairs reconstruct their irreducible plane equation by Bézout and fixed-column integer minors. For each true upper head \(X\),
\[
        s\mid P(r,0),\qquad s\mid g_X(r)-t
\]
are literal integer divisibilities. The resultant in \(r\) is a nonzero polynomial in \(X\). Indeed each fixed root \(r_0\ne0\) of \(P(r,0)\) gives nonconstant \(g_X(r_0)-t\) in \(X\), and \(r_0=0\) gives \(-t\ne0\). This also covers a nonzero constant \(P(r,0)\) by its direct divisor bound. At each nonexceptional true \(X\), the resultant gives only divisor-many \(s\)'s; for each \(s\) the non-horizontal \(P\) reads \(r\) up to bounded multiplicity, followed by the exact lower quadratic with its fixed gap. This is again \(Ln\) rows on the relation. The proofs use the actual nonzero integer gaps and exact \(t\).

The \(J_i\) are the four actual differences between one of the two plus roots and one of the two minus roots of the physical row. Each varies by the pair dominance in the whole-word proof. Equality of two with a shared endpoint is an actual sign alias. Equality of the two gaps with disjoint endpoints is a [signed-coefficient-coincidence hyperplane](./support-signed-coefficient-raw-hyperplanes.md), hence also costs \(Ln\) on a rich fixed level. None of these equalities can contain a retained rich-type characteristic-zero surface. On a full raw cubic the assertions are direct; for example at fixed nonzero \(r,s\) and generic \(g\) there are upper/lower quadratic midpoint fibres.

These finitely many projection/nonidentity checks survive reduction outside divisor-many primes of the fixed-degree coefficient-height certificates from the whole-word note. Including them costs a power-small weighted average in the same bank. They are not assumed on arbitrary chosen sparse field row sets.

## 3. One pole for every nonzero rowwise combination

Take two actual source rows \(E_1,E_2\) in a completed Gram. Suppose \(\xi(E_1)\ne0\), and let \(i\) be an active index on \(E_1\). The orientation with \(E_2\) active works the same with a negative sign. Work on a geometric generic divisor in the target
\[
                           r=J_i(E_1).
\]
For generic \(E_1\), \(r-J_i(E_1)\) is a local parameter at its smooth generic points (the usual bounded-degree separability argument), and \(g,s\) both vary on its geometric components by §2. The coefficient of \((r-J_i(E_1))^{-1}\) in \(H_i(E_1,F)\) is
\[
                           J_i(E_1)(g-G_i(E_1))\ne0.
\]
The other three upper gaps on \(E_1\) are distinct. The upper gaps \(J_j(E_2)\) avoid that selected value outside a bounded-degree proper source locus for fixed \(E_1\), even if the two rows belong to the same carrier. No other pole with \(s-K_j\) can be present on the complete private divisor since \(s\) varies. Thus the actual additive contrast
\[
       \sum_j\bigl(\xi_j(E_1)H_j(E_1,F)-\xi_j(E_2)H_j(E_2,F)\bigr)
\]
has a simple private pole. Its Artin--Schreier character is geometrically nontrivial of wild order \(p\) there. Any remaining actual multiplicative ratio, even with two different source-selected field characters, is tame along this divisor and cannot cancel it. The existence and source exceptional sets have uniform bounded degree by the fibre/component elimination in the whole-word proof. Exclude the union of the four possible participating private upper gap exceptions, not a union over all Fourier vectors.

If both sources have zero additive vector, both use nonprincipal multiplicative characters. Use the whole-word proof's simple private head-score zero of the first source. With different \(\chi_{E_i}\) the target vertical factors no longer cancel, but they are units at a generic point of the same private divisor. Indeed those factors are nonzero as rational functions on a retained carrier: their exact-zero real rows are paid in §6 of the whole-word note, so cannot contain a power-rich carrier. They stay nonzero on every geometric generic head fibre and have zero order on such a divisor. On the full raw cubic the same nonidentity is immediate or follows from the same actual algebraic tests. The source vertical parts are constants in the complete target sum. At the private zero of the first source, each other factor is a unit and \(\chi_{E_1}\ne1\), proving geometric nontriviality even with the variable character.

The [pointwise complete carrier argument, §4](./support-original-pointwise-full-v-carriers.md#4-the-whole-completed-gram-not-the-mass-of-the-private-divisor) therefore applies unchanged: the good-pair sum on the **whole** target completion of dimension \(d\) is \(O(p^{d-1/2})\) by bounded-degree successive Bertini slices and the mixed curve trace bound. A pole can be on the boundary of an excluded live chart: it still witnesses local nontriviality and is not itself a proposed data point. Bad native source loci are proper and have actual weighted mass \(O(p^{-1+\eta})\) by the source raw cap. Use the same \(O(p^d)\) bad-pair bound and \(p^{-d+\eta}\) target Cauchy cost. Source labels need not be constant in a raw residue cell: expand in actual \(E_1,E_2\) first, and use the absolute raw pushdown only to bound the bad tuples. Target amplitudes, in contrast, are genuinely common and can be pushed down before Cauchy. The two true additive source choices cannot be replaced by a target-dependent calibrated phase.

Finally sum the actual pieces and exact levels as in the previous proof, with \(B_t^2/T\) and weighted prime-average deletions before any test. It gives (1), and shows the original live chart can be retained with power-small absolute mass loss (additional recut gaps and fixed-score/horizontal tests are the same literal fixed-source quadratic/divisor counts). No value \(H_i=0\) has to be imposed or forbidden for the Gram bound except where an already specified common nonvanishing chart calls for it.

## 4. Scope

This is genuine joint cancellation for all four old recuts, also when the full multiplicative character is principal and when the four frequencies are selected separately on complete true source rows. It is a power-small *absolute* normalized upper. The [original fourfold-centered forecast lower](https://github.com/Su-long-ai/math/blob/2d777f885fc594967f20807523b17ba0f2d9c482/notes/original-bilateral-full-support-fourier.md) includes unary viability and has size about \(T/(Q^3\log Q)\) summed over primes, so this does not contradict it or remove its conditional geometric baseline. It also gives no adaptive \(p\mid t\) guarantee or new small list of exact prime names.

[Actual four-recut pole audit](../experiments/check_support_four_recut_private_additive_poles.js) tests the literal orientations, residues, native smooth gap sections and both multiplicative/additive comparison branches. The trace proof and true normalization are not deduced from that fixture.
