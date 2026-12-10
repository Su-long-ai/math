# Gluing physically different cubic residue classes and exceptional raw translates

The unrestricted eighth moment stays **open**. These are direct upper bounds for the original scalar count, including all cross-class octets. They are not an inference from positive local Fourier signs. Throughout a single fixed integral cubic \(f(X)=aX^3+bX^2+cX+d\), \(a\ne0\), is used on the genuine integer roots. Write \(T(S)=\int_{\mathbb T}|\sum_{x\in S}e(f(x)t)|^8dt\). All heights in a statement with \(L=M^{o(1)}\) must be bounded by the same \(M\).

### Exact modular gluing at the critical coefficient norm

Partition \(A\) into actual subsets \(A_i\), each with a constant cubic score \(r_i\bmod q\) (\(q\ge2\) can be composite). Suppose the ordered triple-sum fibres of the indexed palette \(i\mapsto r_i\) have size at most \(B\) modulo \(q\), counting repeated available names, not just distinct values of the scores. Then
\[
                     T(A)^{1/5}\le B^{1/5}\sum_i T(A_i)^{1/5}.                 \tag{1}
\]
More generally replace \(B\) by \(C^6\) if the palette extension operator has the strong weighted estimate \(\|\sum_i z_i e_q(r_i j)\|_{L^6(j\ {\rm uniform})}\le C\|z\|_2\). Proof: a pointwise Cauchy in each triple-sum fibre and Parseval give that very estimate with \(C=B^{1/6}\). Interpolation with the triangle bound \(\ell^1\to L^\infty\) gives \(\ell^{8/5}\to L^8\) with norm \(B^{1/8}\). Apply it on each genuine orbit \(t+j/q\), to the actual values \(F_{A_i}(t)\); each is multiplied by just \(e_q(r_i j)\). Integrate in \(t\) and apply the triangle inequality in \(L^5\) to \(\sum_i|F_{A_i}|^{8/5}\). This proves (1), also for arbitrary fixed complex root weights with their actual leaf moments. Interpolation requires a **weighted** sixth estimate, not just a single unweighted sixth count of the full palette.

Each child may choose a different modulus, chart and stopping point. On a finite rooted partition tree,
\[
 T(A)^{1/5}\le\sum_{\ell\,{\rm leaf}}
   \left(T(A_\ell)\prod_{v\ {\rm above}\ \ell}B_v\right)^{1/5}.               \tag{2}
\]
For example, if the path costs have subpower product, and all actual leaves have \(T(A_\ell)\le L|A_\ell|^5\) (in particular by independent small raw difference/sum certificates), the whole alphabet has \(T(A)\le Ln^5\), regardless of how many classes there are, whether their raw arithmetic progressions align, or how many cross-class collisions exist. A factor \(B^d\) cannot be suppressed for arbitrary depth \(d\).

A more general version uses any label map to a finite abelian group such that **each actual ordered equality of four cubic scores against four** respects its labels. In this version take unit/nonnegative root weights. Decompose by ordered compatible labels: each contribution is bounded by the product of its eight actual leaf \(L^8\) norms (Hölder on the original circle). The sum of these products is exactly the group's weighted eight-fold additive relation count of those norms, paid by the same interpolation. This does not allow arbitrary raw residue tags: without the true implication on actual cubic equalities the argument breaks.

### A deterministic raw residue pattern with many distinct leaves and real cross-colour collisions

Suppose modulo \(q\) the *raw* residues are \(X+b\), \(0\le b<H\), one actual leaf of any cardinality on each used residue. If \(X\gg_f H^2+1\) and \(q\gg_f X^2 H\), the score triple-sum fibres have size \(L\) for **all** selected residues. Indeed, congruence of triples implies equality of their integer score sum, by the score span \(O_f(X^2H)\). The expansion around \(X\) then pins \(\sum b\) to \(O_f(1)\) possible integers, since the linear coefficient is of order \(X^2\) and the remaining terms have span \(O_f(XH^2+H^3)\). For each such raw sum use the fixed depressed affine chart \(u=3a x+b_f\) (\(b_f\) the quadratic coefficient). It determines \(\sum u\) and the sum of the actual cubes \(u^3\); the identity
\[
              (u+v+w)^3-u^3-v^3-w^3=3(u+v)(v+w)(w+u)
\]
fixes a nonzero integer product, with at most \(L\) ordered factorisations and at most one triple per ordered factorisation of the three pair sums. All three centered variables have the same nonzero sign in this far interval. The argument allows any selected subsequence of the \(H\) residues. It has not proved triple paucity on unrestricted cubic inputs.

This is genuinely beyond global small raw doubling. For \(k\) a multiple of 12, take \(H=k\), \(X\gg_f k^2\), \(q\gg_f X^2k\) polynomial, and \(s\ge1\). Partition residues \(b=0,\ldots,k-1\) into 12-consecutive blocks with index \(h\); take all
\[
     x=X+b+q(T_h+i),\qquad 1\le i\le s,\qquad
     T_h=(4s+4)(4k^2h+h^2).
\]
Each residue leaf is a true length-\(s\) progression, so has \(T\le Ls^5\) by the [unrestricted raw-doubling receiver](original-cubic-eighth-raw-projection-slices.md). Thus (1) gives \(T(A)\le L(ks)^5\). Yet \(|A-A|\gg k^2s\): one fixed representative position per 12-block and distinct nonzero ordered block pairs give disjoint difference intervals of \(2s-1\) possible lifts, since the quadratic Sidon offsets \(4k^2 h+h^2\) have distinct ordered nonzero differences and their spacing after scaling exceeds \(2s\). Raw residue differences have modulus \(<q\) and cannot spoil this separation. At polynomially growing \(k\) the whole raw doubling constant grows by a power. Nor is the palette fourth-order dissociated: in every full block and every lift \(i\), the two groups \((0,4,7,11)\) and \((1,2,9,10)\) shifted by the same block baseline have identical first, second and third sums. They give **original eight-distinct-root** scalar equalities for every cubic.

### Uniform exceptional-shift budget, even with adversarial new lifts for every shift

Fix a prime \(p\nmid 6a\), distinct base raw residues \(B\subset\mathbb F_p\), and integer size caps \(N_b\) with \(\sum_b N_b=n\). At each \(u\in\mathbb F_p\), allow a *different, freely selected* actual integer leaf \(A_{u,b}\subset u+b+p\mathbb Z\), with \(T(A_{u,b})\le K N_b^5\). Here \(K\ge1\) is any explicit common cost (it can include \(L\)); this condition, not raw lifts independent of \(u\), is required. Let \(A_u\) be the corresponding union. **Simultaneously for arbitrary choices within these limits,**
\[
 \sum_{u\in\mathbb F_p}\bigl(T(A_u)-6K n^5\bigr)_+
       \le 2K\left(\sum_{b}N_b^{5/8}\right)^8
       \le 2K |B|^3 n^5 .                                                  \tag{3}
\]
In particular when \(|B|^3\ll p\) a random residue placement has the full \(O(Kn^5)\) bound in expectation; when \(K\) is subpower, only \(O(K |B|^3 n^{-\delta})\) placements can have an actual \(n^{5+\delta}\) excess, for sufficiently large \(n\) with \(6K\le n^\delta/2\). The estimate is deterministic for the count of placements; it does **not** assert that a specified, unshifted input is not exceptional.

Proof: split actual octets by their ordered *raw colours* \(b_1,\dots,b_8\). Each contribution is at most \(K\prod N_{b_i}^{5/8}\) by the true leaf Hölder estimate, and is zero unless the signed score sum at the given shift vanishes mod \(p\). Write \(\Delta_j=\sum_{i\le4} b_i^j-\sum_{i>4} b_i^j\) in \(\mathbb F_p\). The polynomial in \(u\) is
\[
       3a\Delta_1 u^2+(3a\Delta_2+2b_f\Delta_1)u+
                         (a\Delta_3+b_f\Delta_2+c\Delta_1).
\]
A transient tuple, i.e. one with some \(\Delta_j\ne0\), can therefore occur at at most two shifts over the entire field. The permanent tuples (\(\Delta_1=\Delta_2=\Delta_3=0\)) have total **weighted** price at most \(6K n^5\) per shift: the map \(b\mapsto(b,b^2,b^3)\) into \(\mathbb F_p^3\) has ordered triple-sum fibres at most 6 by Newton's identities, since \(p>3\). Apply the finite-group interpolation from (1) with coefficients \(N_b^{5/8}\). Summing the transient price proves (3). The proof is independent of whether some of the shifted cubic scores coincide mod \(p\), counts the same original octets, and does not discard any cross-lift equalities. It can even take a different adversarial population at every shift; averaging global literal translates of a fixed set alone would be weaker.

**What is missing.** No general construction produces either a cheap gluing tree for the given alphabet or enough *actual* compatible shifted placements to remove the exceptional term in (3). Label triples on the native superlinear prime can be highly occupied: if \(k\) distinct colours occur their worst triple fibre is at least \(k^3/p\). An arbitrary raw translation is not a symmetry of cubic-score equalities; using (3) to discard the actual placement on that assumption would be invalid.

**Hereditary and automatic forms.** Even a bound \(E_3(S)\le B|S|^3\) for **every** subpalette \(S\) suffices with an absolute constant in (1), with no logarithmic factor per node. By positive majorization for the sixth integer/group moment and layer cake one has \(\|Ez\|_6\lesssim B^{1/6}\|z\|_{\ell^{2,1}}\). Real interpolation of this restricted endpoint and \(\ell^1\to L^\infty\), at parameter \(3/4\) with secondary index \(8/5\), gives \(\ell^{8/5}\to L^{8,8/5}\subset L^8\) with norm \(O(B^{1/8})\). Thus the absolute constants still accrue with tree depth on this hereditary variant (unlike the sharp factor in (1)). A single sixth-moment test on the whole palette is not enough.

On a raw interval of span \(H\), for any prime \(q\) at which the cubic has degree three, each of the \(s\) actual **score** residue classes uses at most three raw residue classes. Consequently the raw difference set within this cell has size \(O(1+H/q)\), regardless of its density. By the previously proved [raw slice](original-cubic-eighth-raw-projection-slices.md), \(T_i\le L n_i^4(1+H/q)\). If that score palette has sixth restriction with sixth-power constant \(B\), (1) and concavity give
\[
 T(A)\le LB\, n^4\,s(1+H/q)\le L B^{4/3}n^4(q^{1/3}+Hq^{-2/3}).
\]
The last inequality uses \(s^6/q\le E_3(R)\le Bs^3\). Hence a subpower \(B\) suffices at any \(q\) with \((H/n)^{3/2}\lesssim q\lesssim n^3\); no further per-leaf conjecture has been assumed. Conversely a large true moment forces a large restriction constant at every such candidate modulus in the interior. It does not provide a modulus with small \(B\).

**A critical-height separated family, ruling out every single old raw affine projection.** Let \(p>3\) be a large prime, \(R=4p\), and put \(r_i=1+2(i+R(i^2\bmod p)+R^2(i^3\bmod p))\), \(0\le i<p\), using least nonnegative digits. Choose \(q=2^e>3\max r_i\) minimal. Then \(q\asymp p^3\); three-score sums have no carries or modular wraps, so Newton's identities on the three digits modulo \(p\) recover the original unordered triple. Thus the modular palette has \(B\le6\). Cubing is a permutation of the odd residue classes modulo \(2^e\), since the odd-unit group has power-of-two exponent. Take its odd roots \(x_i\in[0,q)\). Put \(s=p^3,\ u_i=2pi+(i^2\bmod p),\ K=10s\), and take \(A_i=x_i+q(Ku_i+[1,s])\). Here \(n=ps=p^4\), and \(M\asymp q\,s\,p^2\asymp n^2\). The digit Sidon offsets \(u_i\) have distinct nonzero ordered differences: equality recovers ordinary \(i-j\), then \(i+j\bmod p\), by \(2p\) separation and the nonzero residue \(i-j\). Each different pair of such cells therefore produces \(2s-1\) original differences in disjoint blocks, even accounting for the \(<q\) intercept error. Hence \(|A-A|\gg p^2s=n^{5/4}\); the Ruzsa triangle inequality gives \(|A-\lambda A|\ge\sqrt{n|A-A|}\gg n^{9/8}\) for **every** nonzero real \(\lambda\). Yet (1) with the actual raw-progression leaves gives \(T(A)\le Ln^5\) for the whole alphabet at the critical height, at all amplitudes. This does not require fourth-order dissociation nor extend the same arithmetic to an arbitrary critical-height input.
