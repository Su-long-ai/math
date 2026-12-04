# True word dispersion with a constituent-dependent absolute port phase

The [global CP102 thin-translation estimate](https://github.com/Su-long-ai/math/blob/e385d9d8014d8c0c8182d0b833f9e23331283164/notes/support-cp102-thin-translation-relations.md) permits a genuinely varying extra coordinate, not just a common score map. For an old word collision of center pairs \(e=(r,r')\), \(f\) at the same original native shift \(\tau\), the extra two physical leaf maps may depend on **one actual constituent record**, e.g. \(r\). Each map may be the actual absolute B04/Mellin port label of its leaf relative to that constituent, in the native group or in the exact rational group. This includes an actual companion port never evaluated by that word, on the original cells where its chart is live. Their independent left and right differences still obey the joint \(L K^{11/2}G^{-16}\) \(\ell^2\) bound with the original arbitrary masked word weights. The result does not create a signed operator containing those unused phases, nor does it pair the two port evaluations of the same one leaf. No thin relation between them is automatically supplied. The scalar eighth stays open.

## 1. Old word identities and the new honest decoration

Use the [true word and weight ledger](https://github.com/Su-long-ai/math/blob/1630c9702821d85c41fe9f9accf6a4299700d0f6/notes/support-cp102-global-exact-translation-dispersion.md): an old center pair \(e=(r,r')\) has its actual independent leaves \(s,u\) with original labels \(\ell_e(s),\rho_e(u)\). A second word with center pair \(f\) and leaves \(s',u'\) in the same \(\tau\)-matching is compared with the same shared old group shift \(a\). Each original word collision contributes at most \(L G^{-16}\). The present labels do not enter the definition of the old word or that projection.

For each actual constituent \(r\) choose a map \(J_r\) on the actual strip, with values in a fixed abelian group for this application and maximum physical fibre at most \(B\). It may be only partially defined; retain the actual terms where both labels to be compared are genuinely defined. After fixing a true role, read the additional label \(U=J_r(s')-J_r(s)\) on the left shore. The map may otherwise depend arbitrarily on the constituent \(r\) and the actual ambient strip. On the right read a possibly different \(V=J_{\bar r}(u')-J_{\bar r}(u)\) with fibre cap \(\bar B\). The constituent \(\bar r\) can be chosen from the first or second record of \(e\) or of \(f\), independently of which is chosen for the left. These choices are fixed by the role pattern, not chosen separately per outer pair or sector of its Fourier expansion. A fixed finite palette costs only a constant.

The concrete absolute port choice on a cleaned target chord \(d=(a,c)\) is
\[
 J_r(d)=\bigl(\zeta(E,d),\,\varphi(E,d)/G(E)\bigr),
\]
where \(E\) is the actual designated port chord of constituent \(r\). In characteristic zero this lies in \(\mathbb Q^+\times\mathbb Q^\times\) on the exact chart, in the native case in \(\mathbb F_q^+\times\mathbb F_q^\times\); the minus signs on this group denote the actual group differences. One can apply the following elementary fibre proof if no all-boundary absolute decoder is invoked. Fix one actual source chord with nonzero gap \(j\), exact or native score \(G\ne0\), and the prescribed additive label \(b\). Then
\[
       g(r)=G-b(j-r)/r
\]
for the target score and \(3ru^2=4g(r)-r^3-4\kappa r\) for its actual gap \(r\) and sum \(u\). Every live fixed \(r\) has at most two possibilities. A positive-dimensional branch with constant nonzero Mellin would dominate the gap line and have a place at \(r=\infty\). There \(g(r)\) is bounded, \(u/r\to\pm\sqrt{-1/3}\), and the literal numerator cofactor \(jQ(d)-rQ(E)\) has a genuine simple pole (leading \(-rQ(E)\)). The head-score factor and the literal secant denominator each have pole order three: the latter's leading terms are proportional to the two nonzero scaled target endpoints times their nonzero difference. Thus \(\varphi(E,d)/G\) has a genuine pole and cannot be constant on that branch. Bézout gives \(O(1)\) raw chords at the fixed pair of labels. The original strip has globally private raw roots and uses the old native injection, so this is a bounded or subpower physical fibre accordingly. No extra companion vertex is sampled. Fixed true same-level completion also gives the usual divisor bound if that is needed instead of strip root privacy.

If an unused absolute port is not live on the chosen pair of actual leaves, it is not assigned a fake label or proxy. The dispersion statement applies to the original words for which the labels in question are live; proving that they capture a particular positive source is a separate task.

## 2. The constituent-specific energy arithmetic

Fix a genuine \(r\), the first center of \(e\), and put \(E_r=\{(r,r')\text{ in the actual strip}\}\). For **each old \(\tau\)** this set has at most one element, since the \(q\)-columns are distinct. For this fixed map \(J_r\) and any old pair \(g\), let
\[
       d_{r,g}=E\bigl(\{(J_r(s),\ell_g(s)):s
          \text{ is an actual live first-port leaf}\}\bigr),
\]
counting physical multiplicities. The corresponding right version is the same. The [one-curve reverse proof with a bounded-multiplicity common map](https://github.com/Su-long-ai/math/blob/e385d9d8014d8c0c8182d0b833f9e23331283164/notes/support-cp102-thin-translation-relations.md#1-native-and-coarsened-score-differences-on-the-same-physical-strip) yields, for \(D\gg BK^2\),
\[
 \#\{g:d_{r,g}\ge D\}\ll
         \min(K^2,B^2K^7/D^2),\qquad
 \#\{g\in E_r:d_{r,g}\ge D\}\ll
         \min(K,B^2K^6/D^2).
\]
The loss of one factor \(K\) in the second tail uses its **fixed actual first center** in the reverse two-rectangle argument. It does not follow by pretending that independently running all maps has no cost. The maxima are \(d_{r,g}\le BK^3\). Splitting both tails at \(D=BK^{5/2}\) gives
\[
       \sum_g d_{r,g}\ll L B K^{9/2},\qquad
       \sum_{e\in E_r} d_{r,e}\ll L B K^{7/2}.
 \tag{1}
\]

For that fixed constituent \(r\), the original left envelope \(m_L(a,U)\) is a true mixed difference function of the two codes computed with **one common map \(J_r\)**. Therefore \(\sum_{a,U} m_L(a,U)^2\le\sqrt{d_{r,e}d_{r,f}}\). To sum \(e\in E_r\), \(f\) in that \(e\)'s true \(\tau\)-matching, use Cauchy: each \(e\) contributes at most \(K\) possible \(f\), while each \(f\) can appear for at most one \(e\in E_r\). By (1),
\[
 \sum_{\substack{e\in E_r,\,\tau(e)=\tau(f)\\a,U}}m_L(a,U)^2
 \ \le\
 \left(K\sum_{e\in E_r}d_{r,e}\right)^{1/2}
 \left(\sum_f d_{r,f}\right)^{1/2}
 \ \ll\ L B K^{9/2}.
\]
Summing over the original \(K\) possibilities for \(r\) gives \(L B K^{11/2}\), the same power as for a globally fixed score map. The argument with the second constituent is identical (for a given \(\tau\) there is at most one incoming match), and one may exchange \(e,f\).

For the truly masked weight \(W_{\tau,e,f,a}(U,V)\) use the original entrywise cap by \(L G^{-16}m_L(a,U)m_R(a^{-1},V)\). Taking an \(\ell^2\) norm on the joint difference slice, then Cauchy across the original cells, proves
\[
               \sum_{\tau,e,f,a}\|W(U,V)\|_2
                     \ll L\sqrt{B\bar B}\, K^{11/2}G^{-16}.
 \tag{2}
\]
The original right one-port \(a\)-bucket bound gives the usual marginal \(L\sqrt B K^{23/4}G^{-16}\). A slice-dependent relation between these **absolute physical label differences** of actual bounded left and right degrees \(d_L,d_R\) costs \(\sqrt{d_Ld_R}\) times (2) by exactly the old relation Schur step. No original weights, real words or spectral samples change in this application.

## 3. What actually depends on the role

Two real boundary restrictions matter. First, replacing \(J_r\) by a different map for every whole ordered center pair is not proved: it loses the two exponents in (1) and the one-\(e\)-per-\(\tau\) counting. In particular one cannot silently let this map be the full auxiliary relative label made out of two varying constituents. Second, a same-record companion derivative comparing two different absolute ports on a **single left pair** is not itself a relation between the independent \(U,V\)'s in (2). The theorem can pay a supplied relation between actual left and right absolute changes, or a true short menu of one shore, but does not infer such a relation from original arity alone. This respects the [C01 CP94 polarization obstruction](https://github.com/Su-long-ai/math/blob/988c7262f38643256e25993e94ddd31ca1d6afda/checkpoints/c01-cp94-companion-no-transfer-sharpness.md).

[True word regression](../experiments/check_support_cp_word_constituent_dependent_labels.py) uses the actual old fixed-level root-private fixture; each outer pair is refiltered only when its specified constituent's genuine absolute phase is live. It checks physical old weights, same-\(\tau\) uniqueness and the actual two-dimensional cell domination with different constituent choices on the two roles.
