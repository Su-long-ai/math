# Unconditional global pricing of two true quadratic gap fields

This prices original cubic octets with same, overlapping, or suitably matched **different** quadratic gap fields. It needs neither a hypothetical excess nor a near-full band. At the critical height it reaches the fifth-power target on the stated relationships. Arbitrary pairs of large, mutually dispersed fields are not paid by this result; the unrestricted scalar eighth moment stays open.

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(f(z)=z^3+\kappa z\) with fixed integral \(\kappa\), and \(L=M^{o(1)}\). A fixed integral affine depression handles any fixed integral cubic up to fixed coordinate and height factors. A **row** is the genuine ordered quartet \(R=(a,x,b,y)\in A^4\) with
\[
 c_R=f(a)-f(x)-f(b)+f(y),\qquad r_R=a-x\ne0,\qquad s_R=b-y\ne0.
\]
Pairing two rows at the same \(c\) is an original scalar eight-root equality, with no assumed new roots, independent resampling, or auxiliary angular weighting. Let \(D_R=\operatorname{sf}(r_Rs_R)\) be the signed squarefree representative of the field, including the split class; in the convention with both directed chord contributions added one uses \(\operatorname{sf}(-r_Rs_R)\) on those signed gaps. Write \(d_R=\gcd(|r_R|,|s_R|)\) and \(Z_R=\max(|r_R|,|s_R|)/d_R\). The name \(g\) below denotes a positive **shared squarefree divisor of field representatives**, not this raw gcd. Only \(d_R\mid c_R\); \(g\) need not divide \(c_R\).

## 1. Elementary single-gap energy on the full physical stock

Fix one gap role \(j\in\{1,2\}\) (first or second chord) and let \(N_{c,j}(h)\) count all true rows at \(c\) with ordinary gap \(h\ne0\) in that role. Uniformly even without the restriction \(c\ne0\),
\[
                    \mathcal J_j:=\sum_{c,h}N_{c,j}(h)^2\ll L n^4. \tag{1}
\]
This is the coefficient method behind the [prior restricted-Hua identity](https://github.com/Su-long-ai/math/blob/main/notes/original-hereditary-raw-energy-diffusion.md), used here on the untouched exact joint \((c,\text{single gap})\) population. It is not the Lai–Wu energy for the **full four-slot** ordinary defect \(r-s\).

For example take the first role and two same-\(c\) rows with shared \(r\). If the upper two cubic chord scores differ by \(\Delta\), the lower two chord scores differ by that **same** literal \(\Delta\). Their actual four roots fix \(\Delta\). When it is nonzero,
\[
       \Delta=3r(x-x')(x+x'+r);
\]
the two signed divisor choices and the linear inverse cost only \(L\) true upper pairs. The factorization applies to the depressed model with the linear term cancelling. When \(\Delta=0\), the first chord and its gap already read the opposite same-gap chord up to at most two choices, \(x'=x\) or \(x'=-x-r\); the latter mirror is allowed only if the two original endpoints actually lie in \(A\). Hence there are \(O(n^2)\) upper pairs in total. The lower equal-score chord count is \(O(Ln^2)\): every nonzero score has \(L\) lifts from its signed nonzero gap divisor, and the zero score fibre is \(O_f(n)\) (for this depressed cubic off-diagonal zero-score pairs lie on the fixed finite quadratic norm level \(x^2+xy+y^2=-\kappa\)). This proves (1) including reflected and noninjective input. The second role is symmetric.

## 2. Actual gap labels for one field or a common part of the field

For \(c\ne0\), the original score diffs are multiples of their raw gaps, so \(d=d_R\mid c\) and there are only \(L\) choices of the common raw scale. After its removal,
\[
 r=d D_1 u^2,\quad s=d D_2 v^2,\quad
 D_1D_2=D_R,\quad \gcd(|D_1|,|D_2|)=1,\quad u,v>0 ,
\]
with \(D_i\) signed squarefree. The two reduced gaps are coprime in absolute value, so no squarefree prime appears in both coefficients. The signs are just the actual raw signs. No midpoint norm condition is needed: in particular the previously delicate zero right-hand-side norm is included throughout this note.

Fix \(c\), dyadic bounds \(Y,Z\) with \(Y/2<|D_R|\le Y\) and \(Z/2<Z_R\le Z\), and a positive number \(g\mid |D_R|\). Write \(g=g_1g_2\) on the two signed coefficients and \(|D_i|=g_i e_i\). The split \(g_1,g_2\) has at most \(L\) possibilities, uniformly in \(g\) of polynomial height. Since
\[
                  (e_1/g_1)(e_2/g_2)\le Y/g^2
\]
one of the **two actual** gap roles has \(e_i\le g_i\sqrt Y/g\). Select one deterministically if both satisfy it. The selected signed actual gap value is \(h=\pm d g_i e u^2\) and \(|h|/d\le Z\). For each named \(d,g_i\) its number of candidate labels is at most
\[
      \sum_{1\le e\le g_i\sqrt Y/g}\sqrt{Z/(g_i e)}
                    \ll \sqrt Z\,Y^{1/4}/\sqrt g.
\]
The empty case (upper limit below one) costs zero. The divisor charts, both signs and both roles cost \(L\) in total. This is a finite **menu of raw-gap labels** (not a uniform distribution, not a guess of the missing roots). It is valid for a composite \(g\) whose primes split differently in the two partner rows.

In particular if \(D_R=D\) is prescribed, put \(g=|D|\) and \(Y\asymp |D|\); equivalently choose the gap whose signed squarefree coefficient has larger magnitude, at least \(\sqrt{|D|}\). Since \(Z_R\le2M\), the resulting \((j,h)\) menu has size \(L\sqrt M/|D|^{1/4}\). With \(N_{c,D}\) the number of its rows, Cauchy *inside* the \((c,D)\) cell and (1) give the useful unconditional estimate
\[
             \boxed{\quad
        \sum_{c\ne0,D}|D|^{1/4}N_{c,D}^{\,2}\ll L n^4\sqrt M .
                        \quad} \tag{2}
\]
Indeed, after multiplying the intra-cell inequality by \(|D|^{1/4}\), the sum of the squared selected-gap counts over its distinct signed fields is bounded by the squared unpartitioned count \(N_{c,j}(h)^2\). Dropping the weight proves the unweighted same-field count at the critical fifth scale.

## 3. A weighted all-field inequality, including distinct fields

Write \(N_{c,g;Y,Z}\) for the dyadic rows in §2 in whose actual absolute field \(g\) divides. Let the first selected-gap count in that real population be \(A_{c,g;Y,Z}(j,h)\); each row chooses one gap, not an arbitrary surrogate. Cauchy and the menu give
\[
 \frac{\sqrt g}{\sqrt Z Y^{1/4}}\,N_{c,g;Y,Z}^{\,2}
                      \ll L\sum_{j,h}A_{c,g;Y,Z}(j,h)^2.
\]
For each \(c,j,h\), these actual rows are subsets of the original same-gap inventory. Each actual row lies in at most \(L\) inventories as \(g\) varies (positive divisors of \(|D_R|\)), even though its selected role may vary. Thus
\[
 \sum_{c\ne0,g}\frac{\sqrt g}{\sqrt Z Y^{1/4}}\,N_{c,g;Y,Z}^{\,2}
 \ll L\sum_{c,j,h}N_{c,j}(h)^2\ll L n^4.
\]
For two independently named dyadic height pairs \((Y,Z),(Y',Z')\), Cauchy across the **same** \(c,g\) indices costs the geometric mean of the two squared budgets. For each ordered physical pair \(R,R'\), the term \(g=\gcd(|D_R|,|D_{R'}|)\) is among those positive terms. Summing the subpower-many dyad pairs proves
\[
 \boxed{\qquad
 \sum_{\substack{R,R'\\c_R=c_{R'}\ne0}}
 \frac{\gcd(|D_R|,|D_{R'}|)^{1/2}}
 {(|D_RD_{R'}|)^{1/8}(Z_R Z_{R'})^{1/4}}
                    \ll L n^4 .
 \qquad} \tag{3}
\]
The usual height simplification removes \(Z_R,Z_{R'}\) from the denominator at cost \(O(\sqrt M)\). This proves that at critical \(M\asymp n^2\) **all actual pairs with common kernel \(g\ge(|DD'|)^{1/4}\)** cost \(Ln^5\), even in different fields. If \(E=\left|\operatorname{sf}(DD')\right|=|DD'|/g^2\), this condition is \(E\le g^2\). A strict power margin yields a strict saving; (3) gives the sharper local height factor directly. In particular on two height bands \(|D|\asymp Y,|D'|\asymp Y'\), the real common-kernel \(g\ge H\) costs \(L n^4\sqrt M (YY')^{1/8}/\sqrt H\), with no appearance of the unknown scalar \(T\). None of these statements claims eligibility in such a band without checking the two actual fields.

An alternate genuinely asymmetric estimate is useful if only the second row is bounded by \(|D'|\le Y\). Given the actual first row, a common \(g\ge H\) must be one of the \(L\) divisors of its exact absolute field. The menu proof then offers at most \(J\ll L\sqrt M Y^{1/4}/\sqrt H\) single partner-gap names, in either role. In a single \(c\), a row-adaptive menu of \(J\) names captures at most \(\sqrt{J\sum_{j,h}N_{c,j}(h)^2}\) opposite rows. Summing \(c\) gives \(\ll Ln^2\sqrt{TJ}\), where \(T\) is the original scalar eighth moment. This adaptive version is separate from the absolute symmetric weighted estimate and can be smaller in unbalanced height bands.

## 4. Match different fields by a late permutation or a bounded-degree graph

There is a second operator consequence, not limited to large mutual factors. Freeze \(c\), let \(\mathcal K_c(D,D')\ge0\) be any finite kernel on the real signed fields, chosen after seeing \(c\) and the whole data, and put \(a_c(D)=|D|^{1/8}N_{c,D}\). Then exactly
\[
 \sum_{c,D,D'}\mathcal K_c(D,D')N_{c,D}N_{c,D'}
 \le \left(\sup_c\left\|\left[
             {\mathcal K_c(D,D')\over |DD'|^{1/8}}\right]\right\|_{\ell^2\to\ell^2}\right)
       \sum_c\|a_c\|_2^2 .
\]
Plug in (2). If \(\mathcal K_c\) is the graph of **any injective partial map** of fields depending on \(c\), the operator norm is at most one, even if all paired fields differ. If \(\operatorname{sf}(DD')=E_c\) is a single signed class chosen separately at each \(c\), multiplication by \(E_c\) in the squareclass group is a permutation and the factor improves to \(|E_c|^{-1/8}\), since \(|DD'|=|E_c|\gcd(|D|,|D'|)^2\). Thus if \(|E_c|\ge K\) on the levels counted, the full genuine stock meeting that late shifted class costs \(Ln^4\sqrt M K^{-1/8}\), with no hypothesis on mutual divisors. An arbitrary unsigned XOR of positive kernels with either sign costs at most twice this bound. More generally a bipartite field relation of outgoing and incoming degrees at most \(b_1,b_2\) has norm at most \(\sqrt{b_1b_2}\) by Schur, with the same extra \(K^{-1/8}\) if all edges satisfy \(|\operatorname{sf}(DD')|\ge K\). When the two reduced gap heights are separately bounded the same proof uses the geometric mean \((ZZ')^{1/4}\) instead of \(\sqrt M\). No free bound is asserted for a different permutation for every individual raw row, unless their union is controlled as one field relation.

Writing \(S_c(E)\) for the actual pair count with product class \(E\), one can choose the maximizer separately at each \(c\) and apply precisely the preceding weighted permutation bound:
\[
      \sum_{c\ne0}\max_E |E|^{1/8}S_c(E)\ll L n^4\sqrt M .
\]
This quantitatively excludes a concentration in even the **best post-selected** shifted class on the energy-weighted \(c\)-law. For a pure degree-only estimate, when all edge coefficients of \(\mathcal K_c\) are at most one, actual distinct integer field labels also give an additional degree-only Schur bound
\(\|[\mathcal K_c(D,D')/|DD'|^{1/8}]\|\ll (b_1b_2)^{7/16}\): the sum of the \(b_i\) largest reciprocal \(|D|^{1/8}\) weights is \(O(b_i^{7/8})\) (each magnitude has at most two signs). Keep the minimum with the explicit product-class height gain above.

All positive upper bounds continue to hold on any chosen substock, including weights in \([0,1]\), since the supporting divisor and histogram counts are absolute. Factors \(\le L\) in the original weights are harmless. The \(c=0\) all-pair unweighted stock is \(O(Ln^4)\) by its equal-chord condition; our nonzero-level proof uses \(d\mid c\) and does not incorrectly count divisors of zero. The level \(c=0\) is not needed in (2)–(3).

## Scope against existing results

The earlier [fixed-\(c\) field receiver](https://github.com/Su-long-ai/math/blob/27e7e5f2775fbbc62790c5a0114255b381895e9a/notes/support-fixed-c-quadratic-gap-field-receivers.md) caps a supplied curve and leaves a possible \(n^{3/2}\) deep field in one individual level. It is not substituted for (1). The earlier [squareclass-independence theorem](https://github.com/Su-long-ai/math/blob/d57a1a139818fea9b5e6755c1995a5d806e269f5/notes/original-rational-squareclass-independence-on-the-eight-roots.md) prices full known-shore squareclass predictions under a fixed-power excess using recuts and translated character modes. It does not give the unconditional height-weighted endpoint or the partial common-divisor inequalities (2)–(3). The [Lai–Wu specialization](https://github.com/Su-long-ai/math/blob/c7797c6bf9a43aa39f5c95e97d3150c83da9bbf1/checkpoints/original-lai-wu-v2-critical-menu-and-denominator-energy.md) measures the whole signed raw difference of a quartet, not the exact one-chord gap in (1).

There are genuine fixed-level records illustrating why a large common kernel cannot be assumed. For pure cubes, take integer \(t>6\), \(v\) divisible by 6, \(B=t^2+12\), and define
\[
 r=2,\quad s=2Bv^2,\quad P=B^2v^3/3,\quad Q=Btv^2/3,\qquad
 (a,x,b,y)=((P+r)/2,(P-r)/2,(Q+s)/2,(Q-s)/2).
\]
These are real positive integers with \(c=2\): \(P^2-Bv^2Q^2=4B^3v^6/3\) cancels the scale term exactly. The signed field equals \(\operatorname{sf}(B)\). For consecutive \(t,t+1\), any common prime of \(B(t),B(t+1)\) divides 7 (subtract \(2t+1\), then use \(4B(t)\equiv49\)); avoid \(t\equiv3\bmod7\). Each fixed field at \(t\asymp H\) has only \(H^{o(1)}\) parameters by the nonzero norm \(t^2-Du^2=-12\), uniform for polynomial-height \(D\). Thus for each fixed \(\epsilon>0\) there are arbitrarily large consecutive choices with both fields \(>H^{1-\epsilon}\) and gcd one. Taking \(v=6,12\) makes the eight raw roots different for sufficiently large \(t\), since the two upper midpoints scale as distinct constants times \(t^4\) and the two lower ones as distinct constants times \(t^3\). These are genuine low-common-kernel pairs, not an excess counterexample (their common first ordinary gap is already a payable extra reading).

The remaining all-field stock can have a tiny common kernel, large genuine product squareclass, and no supplied small-norm relation graph by field labels. It is not paid by declaring an independent or random allocation of square classes. The proof delineates a strictly smaller original unresolved stock, not a full \(n^5\) result.

## Independent exact GitHub receipt

[Run 48868513072, job 150278308963](https://github.com/Su-long-ai/math/actions/runs/48868513072/job/150278308963) passed at test commit `478e6ef05dcb56871178434512ed117f054880ea`. [The actual integer script](../experiments/support-global-quadratic-gap-field-overlap.py) checked three full signed cubic ledgers on 15 original roots each. They had 588 genuine zero-shift mirrors and 3,960 nonzero signed divisor readings. The noninjective cubic (x^3-7x) additionally had 12 true nonzero-gap score-zero directed chords; the direct same-gap energy and factorized convolution ledger agreed including these. Across the three ledgers the positive common-divisor bucket counts were 16,950, 12,584, and 15,722; independently selected late signed permutations were verified at 1,438, 422, and 896 exact levels. Two separate eight-private-root fixtures at (c=2) had fields ((21,3)) with common kernel 3 and product class 7, and ((61,19)) with common kernel 1 and product class 1159. These are true exact tests of the arithmetic and bookkeeping rather than fitted asymptotic exponents.
