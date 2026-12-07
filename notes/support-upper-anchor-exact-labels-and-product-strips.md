# True long-gap product strips beside the exact upper-anchor labels

Work with the original ordered scalar octuples in the actual crossed chart
\[
 E=(x,y;X,Y),\quad F=(u,v;U,V),\qquad
 g(x,y)-g(X,Y)=C=g(u,v)-g(U,V),\quad
 g(a,b)=f(a)-f(b),\qquad f(z)=z^3+\kappa z.
\]
Here \(\kappa\) is fixed, the actual roots lie in an \(n\)-element integer alphabet of height \(M^{O(1)}\), and \(L=M^{o(1)}\) with the usual arbitrary-power interpretation. Set
\[
 j=x-y,\quad k=u-v,\quad r=X-Y,\quad s=U-V,\quad
 t=g(x,y)-g(u,v)=g(X,Y)-g(U,V).
\]
All four gaps are nonzero. This note uses the literal \(t\) before any extra projective, additive, or modular split. Each physical octuple is counted once. A restricted positive stock with weights at most one is bounded by the same inequalities. A prime-attached multiple count needs its own multiplicity ledger.

## 1. The exact stage, before any label is forecast

Write \(m=X+Y,\ m'=U+V,\ F_0(z)=z^3+4\kappa z\). On the original four lower roots,
\[
 3r m^2-3s(m')^2=K:=4t-F_0(r)+F_0(s).
\tag{1}
\]
For fixed \(t,r,s\) and \(K\ne0\), the complete actual lower fibre is \(O(L)\). Indeed,
\((3rm)^2-rs(3m')^2=3rK\ne0\) is a coefficient-uniform binary norm of polynomial height, as in the [original upper-anchor receiver](https://github.com/Su-long-ai/math/blob/d62e4ebabb33c7ed01c911561538c4b423262a36/notes/support-two-upper-chords-normalized-old-h-receiver.md#2-restore-the-centres-from-the-actual-exact-cubic-lag). For nonsquare \(rs\), absorb its square part into \(3m'\); the number of possible integral ideals of prescribed absolute norm is divisor-many, and their generators at polynomial height contribute at most \(O(\log M)\) within each unit orbit. Split positive square and negative nonsquare coefficients are allowed. Recovering \(X,Y,U,V\) from the gaps and centres checks parity and actual membership rather than supplying new roots.

In fact **all of \(K=0\) costs \(O(Ln^4)\) globally**, independently of any menus. On this branch the two lower chords share the *exact* integer label \(r m^2=s(m')^2\). A nonzero shared value has \(O(L)\) actual second chords: its raw gap divides the value and its centre is then fixed up to sign. The zero label forces both centres zero, and costs at most \(n^2\) lower pairs. Thus there are in total \(O(Ln^2)\) genuine lower pairs on this branch. For every exact \(t\) there are \(O(Ln^2)\) upper pairs: give the first chord, recover the second's exact score, then use the binary divisor bound if that score is nonzero. The exceptional cases of one zero score, or both scores zero when \(t=0\), cost at most \(O(Ln^2)\) separately by the degree-three fibre bound. The shared norm-label divisor property is already present in the [curved-gap fourth-energy note](https://github.com/Su-long-ai/math/blob/97076cb1aa56edcbb56044423c1122968474c4c4/notes/cubic-gap-curved-chord-energy.md#1-exact-two-label-differences); the point here is to apply it to the entire eight-root exceptional branch rather than to pay \(n\) separately for each upper-four prefix. The whole \(t=0\) layer also costs \(O(Ln^4)\).

## 2. An exact label, and the actual number of labels required

For fixed exposed genuine upper roots, the early \(t,j,k\) are known, although \(C\) need not be. Each supplied exact
\[
 P=jk-rs
\]
gives \(rs=jk-P\) and at most \(O(L)\) true gap pairs by divisors; \(jk=P\) has no nonzero-gap solution. A supplied exact normalized old phase
\[
 \lambda=\frac{jk-rs}{(j-r)(k-s)}=\frac ab
\]
on the literal open chart has the same price when \(\lambda\ne-1\), by
\[
 ((a+b)r-aj)((a+b)s-ak)=b^2jk\ne0 .
\]
The entire \(\lambda=-1\) cut costs \(O(Ln^4)\) outside \(K=0\). For the count of this cut only, swap the two true chords on each side; the new \(\lambda\) is the constant \(+1\). If the *new* lower norm vanishes after the swap it belongs to the same global \(K=0\) budget of §1 in that swapped chart. Thus either menu with at most \(J\) exact polynomial-height labels per actual upper-four prefix pays at most \(O(Ln^4(1+J))\), including absolute exceptions. A single global menu is a particular case. At hypothetical \(T\ge n^{5+\delta}\), this excludes a fixed positive fraction being covered by \(J\ll n^{1+\delta-\epsilon}\) proposals. It does not supply those proposals; a modular residue, a thin phase arc, or merely a readout from a supplied label does not count as one exact label.

## 3. Original-weight budget for a *preset* product strip

Let \(\mathcal R\) be any given graph of nonzero physical lower gap values, independent of the individual upper-four prefix and the scalar layer \(t\). Let \(G\) be its number of realized gap pairs in \((A-A)^2\), \(D_0\) the larger of its two maximum degrees, and \(\nu(z)=\#\{(a,b)\in A^2:a-b=z\}\), \(E_{\rm raw}=\sum_z\nu(z)^2\). For the whole scalar stock \(T\), the records which land in \(\mathcal R\) cost
\[
 O(Ln^4)+
 O\left(L\min\left\{
  n^4G,\ n^2D_0E_{\rm raw},\
  \sqrt{T G\min(n^2G,D_0E_{\rm raw})}
 \right\}\right).
\tag{2}
\]
More precisely the first term is the *one* absolute \(K=0\) cut, not multiplied by the number of graphs in a union.

To see the third term, after the absolute cut let \(a_t\) count actual lower four-root rows having exact \(t\) and gap pair in the graph. By (1),
\[
 a_t\ll L G,\qquad
 \sum_t a_t\le\sum_{(r,s)\in\mathcal R}\nu(r)\nu(s)
 \le\min\{n^2G,D_0E_{\rm raw}\}.
\]
The degree estimate is Schur/Cauchy and does not require a Cartesian gap graph. If \(U_t\) denotes the full actual upper-four stock, then \(\sum_t U_t^2=T\) after the fixed sign permutation. Exclusions such as \(C=0\), full eight-root privacy, and nontrivial chart flags only decrease \(\sum_t U_t a_t\); all same-layer completions are still exact original octuples. Apply Cauchy and \(\sum_t a_t^2\le(\sup_t a_t)\sum_t a_t\). For the first term inside the minimum, expose the upper four and apply (1). For the second, apply \(U_t\ll Ln^2\). This second argument is the earlier [ordinary relation-menu Schur count](https://github.com/Su-long-ai/math/blob/ac8e6ff029e6bda98b48021ae45ff5edca996f32/notes/support-raw-bsg-pruning-and-gap-menus.md#3-original-eight-root-consequences-for-fixed-ordinary-relation-menus); it is included to show where keeping the true \(t\) second moment improves the threshold. If raw BSG pre-pruning has already been legitimately applied, its smaller \(E_{\rm raw}\) enters (2) on that same alphabet.

For example fix \(|r|,|s|\asymp D\), the signs of \(r,s\), and preset real centres \(h_0,B_0\) with
\[
 |r-\sigma s-h_0|\le H,\qquad |rs-B_0|\le V,\qquad \sigma=\operatorname{sign}(rs).
\tag{3}
\]
There are
\[
 D_0\ll 1+V/D,\qquad G\ll (1+H)(1+V/D)
\tag{4}
\]
possible realized pairs. With one gap known, multiplication by it is injective with spacing \(\gg D\). For a fixed integer \(h=r-\sigma s\), the product is \(\sigma r(r-h)\), with derivative of absolute size \(|r+\sigma s|\gg D\) throughout the signed dyadic interval. Thus each such \(h\) has at most \(O(1+V/D)\) pairs. Fixed sign decomposition only costs four. In particular with \(D\asymp n^2,\ H\ll D^{2/3}\), \(V\ll D n^{1/4}\), even \(E_{\rm raw}\le n^3\) gives
\[
 G D_0 E_{\rm raw}\ll n^{29/6},\qquad
 T_{\rm strip}\ll L n^4+L\sqrt T\,n^{29/12}.
\]
This is power-small relative to \(T\ge n^{5+\delta}\) for every fixed \(\delta>0\), with no small-\(t\) assumption. The earlier raw Schur bound alone would give \(Ln^{21/4}\) here. For finitely many fixed windows, sum the bounds or use the actual union graph in (2). More generally the discriminating quantity in this Cauchy branch is \(G D_0 E_{\rm raw}/T\), not the number of exact products in the interval.

## 4. Limits and a failed divider, not a hidden positive supply

If the two centres in (3) are actually chosen independently for each exposed upper-four prefix, only the \(O(Ln^4 G_{\max})\) part follows as stated. One cannot use the fixed graph Schur total or the second-moment count across record-dependent windows. No part of this note forces excess to occupy (3), or any comparable fixed small collection of strips. The old [fixed real level and ordinary defect bound](https://github.com/Su-long-ai/math/blob/0201998857bce39cbeebf6c1a95eca0425052bcf/checkpoints/c02-fixed-level-ordinary-defect-spread.md) gives \(O(Ln)\) lower rows at fixed \(t,h\), and is not reasserted as novelty. Nor is deletion of the small-\(t\) branch new; the [old positive-kernel transfer](https://github.com/Su-long-ai/math/blob/97076cb1aa56edcbb56044423c1122968474c4c4/notes/extremal-affine-long-primitive-reduction.md#positive-kernel-transfer-for-all-extra-linear-score-forms) already prices prescribed nonconstant linear score bands on the scaled extremal source.

In particular, the tempting asserted integrality of
\[
 d\,[F_0(r-s)-4t]/(rs),\qquad d=\gcd(r,s),
\]
is false. The exact numerator identity is \(F_0(r-s)-4t=-3rs(r-s)-K\); knowing \(t\) does not remove the norm term modulo either gap. For \(f(z)=z^3\), use the positive all-private upper chords \((1,2),(3,5)\) and lower chords \((4,10),(18,19)\). Then \(C=929,\ t=91,\ r=-6,\ s=-1,\ K=579\), and the alleged integer equals \(-489/6\). There is therefore no small integer curve-family shortcut from that quotient, even allowing a nonzero exact \(t\) and the fully open chart.

The [companion exact regression](https://github.com/Su-long-ai/math/blob/e380e5db5b0b26c930a54d287ef6aba8561bdc44/experiments/upper_anchor_gap_product_strip.mjs) enumerates 522,704 true ordered gap rows and 15,036,544 all-private common-level octuples across \(\kappa=0,1,-3\), checking both exact labels, the norm identity, \(\lambda=-1\) reversal and the nonintegral-quotient guard. It also exhausts 576 signed integer-window instances of the degree/grid estimate (4). This is arithmetic verification, not evidence that a difficult \(T\ge n^{5+\delta}\) source occupies (3). The unrestricted scalar eighth moment remains open.
