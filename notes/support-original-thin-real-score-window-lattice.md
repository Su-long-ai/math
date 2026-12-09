# A two-dimensional real score window has either a paid box or one exact period

**Unrestricted cubic eighth moment OPEN.** This is an absolute arithmetic receiver on a supplied *real score arc*, not another bound on complete Weyl sums. The [prime-dilation integer-box estimate](support-original-prime-dilation-score-box-receiver.md) and a two-dimensional real lattice make the argument uniform in the phase, without a continued-fraction jump or good reduction. A width \(n^{-7/2-\epsilon}\) is now enough at critical height, outside true small-denominator periods. A useful larger-width range for *exact rational phases* is also available.

Let \(f\) be a fixed integral cubic, let the actual integer raw roots lie in a real interval of height at most \(M\le n^C\), and suppose \(K\) of their **distinct real scores** lie in an ordinary value interval of diameter \(X\ll_f M^3\) and satisfy
\[
                \|\theta f(x)-\beta\|\le w
\]
on \(\mathbb R/\mathbb Z\), with a single actual real \(\theta\), arbitrary center \(\beta\), and \(0<w<c_0\) for small absolute \(c_0\). Multiple preimages cost at most three. Write \(L=M^{o(1)}\), or permit \(M^\epsilon\) with arbitrary fixed \(\epsilon>0\).

## 1. Lift the actual successes and distinguish the rank

For each genuine success \(t=f(x)\), choose its unique lift \(y=\theta t-m\) in \([\beta-w,\beta+w]\), adjusting \(\beta\) by a real representative. Anchor at one of the retained points and take their actual difference vectors in the lattice
\[
      \Lambda_\theta=\{(T,\theta T-j): (T,j)\in\mathbb Z^2\},
      \qquad \det\Lambda_\theta=1.
\]
All lie in \(\mathcal D=\{|T|\le X,\ |Y|\le2w\}\). There is no arbitrary modular approximation to \(\theta\) and no averaging over the interval center. A zero-dimensional lift means just one score.

**One-dimensional lift.** The line has a primitive generator \((d,\theta d-a)\) with \(d>0\) and \(\gcd(d,a)=1\), after changing signs if necessary. It cannot be vertical because the only vertical lattice points have integer \(Y\) and the box is thin. The actual scores are in the single ordinary integer progression of difference \(d\) and
\[
         O\bigl(1+\min(X/d,w/|\theta d-a|)\bigr)
\]
terms, with infinite ratio if the error vanishes. The [cubic ordinary AP count](fine-grid-cubic-spectral-carriers.md#2-proper-carrier-implies-a-populous-lifted-dual-box) therefore gives this rank-one price by taking the cube root times \(L\). In particular, if \(K\) is larger than the divisor losses, a genuine primitive denominator satisfies
\[
                d\le L X/K^3,\qquad
                   |\theta-a/d|\le Lw/(d K^3).
 \tag{1}
\]
All retained scores are actually congruent modulo \(d\); no statement about all other input roots is made.

**Two-dimensional lift.** If the retained differences span \(\mathbb R^2\), the successive minima \(\lambda_1\le\lambda_2\) of \(\mathcal D\) relative to \(\Lambda_\theta\) satisfy \(\lambda_2\le1\). Let \(v_1\) be a primitive first shortest vector, and \(u\) an independent vector in \(\lambda_2\mathcal D\). A unimodular partner \(v_2\) can be chosen as \(u/\det(v_1,u)+c v_1\) with \(|c|\le1/2\), by reducing the real coordinate of a lattice completion modulo \(v_1\). Thus \(v_2\in(3/2)\lambda_2\mathcal D\). Determinants with the other basis vector and Minkowski's second theorem give that all actual differences have integer coordinates \(|k_i|\ll1/\lambda_i\). In detail the determinant of two vectors in \(\mathcal D\) is \(O(\operatorname{area}\mathcal D)\), and \(\operatorname{area}\mathcal D\asymp1/(\lambda_1\lambda_2)\) as the covolume is one.

The coordinate rectangle therefore has volume \(V\ll (\lambda_1\lambda_2)^{-1}\ll Xw\) and shorter side \(S\ll1/\lambda_2\). Its projection onto \(T\) is **proper**: the difference of any two boxed lattice vectors has \(Y\)-coordinate bounded by \(Cw<1\), so if \(T\) agrees the lattice difference \((0,j)\) must be zero. This step needs the actual real slope, not merely an abstract box volume. The projected steps have polynomial height \(O(X)\), and the whole rectangle contains the exact original scores after translation. Applying the fixed-box theorem and its shape variant yields
\[
 K\ll L\min\bigl((Xw)^{2/5},\ (Xw\, S)^{1/3}+S\bigr).
 \tag{2}
\]
The \(+S\) handles \(P_0=(V/S^2)^{1/3}<2\): then \(V=O(S^2)\) and \(V^{2/5}\ll S\). In particular no low-degree chart hypothesis has been imposed on the roots.

## 2. Absolute real and exact rational consequences

For critical \(M\asymp n^2\), take actually \(X\ll_f n^6\).

* At width \(w\le n^{-7/2-\varepsilon}\), (2) pays the two-dimensional lift by a fixed power. Any nearly linear \(K\ge n^{1-c}\), with \(c>0\) appropriately small, therefore lies in the exact-period rank-one case (1). This classifies the narrow score window for an *arbitrary real phase*, with a genuine small rational approximation and a true common score residue.
* If the original real phase is the exact reduced rational \(a_0/q\), a vertical-free generator with \(Y=0\) in the rank-one case has \(d=q\), while otherwise \(|Y|\ge1/q\). Its progression length is therefore \(O(1+X/q)\) or \(O(1+wq)\), respectively. Consequently for fixed sufficiently small \(\varepsilon>0\) the entire physical window is paid whenever
\[
       n^{3+\varepsilon}\le q\le n^{6+\varepsilon/2},\qquad
                              w\le n^{-7/2-\varepsilon}.
\]
This strictly enlarges the [previous absolute rational window](rank-two-integer-cubic-score-progression.md#1-an-absolute-rational-window-consequence), whose proof used a narrow width near \(n^{-4}\) and least denominator near \(n^4\).
* More generally, in rank two at such an exact rational phase, at least one of two independent short lattice vectors has nonzero \(Y\), hence \(\lambda_2\ge 1/(2qw)\) and \(S\ll qw\). Thus the stronger shape-dependent score cap is \(K\ll L((Xq w^2)^{1/3}+q w)\) in this regime. For every fixed \(0<\delta<1/2\) and every sufficiently small fixed \(\varepsilon>0\), this pays the wider rational window
\[
 n^{3+\varepsilon}\le q\le n^{3+2\delta-\varepsilon},
                    \qquad w\le n^{-3-\delta}.
\]
Indeed the first term is \(\ll n^{1-\varepsilon/3}\) and the second term at most \(n^{\delta-\varepsilon}\); the two rank-one possibilities are likewise below \(n^{1-c}\). The interval of denominators is nonempty when \(\varepsilon<\delta\). No interpolation between having an exact rational phase and merely being close to one is implicit.

The price is for **one true score arc**, not the abundance of such arcs among general high Fourier points. In an enlarged original periodic-deck split it applies only to an axis with the indicated actual width. The [literal near-unit score boxes](support-original-integer-score-bohr-dual.md) do not automatically supply such a narrow axis at arbitrary rank or arbitrary fixed power excess. There is no conclusion here for the ordinary \(n^{3/4+\eta}\) high-amplitude band without a matched score-window supplier.

## 3. A genuinely supplied long real deck is paid at all target amplitudes

There is a direct transfer to the [whole-cell least-cardinality theorem](support-whole-cell-phase-deck-minimal-root-receiver.md), not an assertion that arbitrary scalar high points supply the required deck. Work at critical height \(M\asymp n^2\); take a proper real deck as in that theorem, with \(r=o(\log n)\), disjoint interiors of the actual cells of common length \(|I|\), and let \(L_0\) be one axis length, \(\alpha_0\) its step, \(R=\prod_{i\ne0}L_i\). The padding argument only needs actual disjoint interiors and the progression expressions on the real circle; its proof also applies if the steps themselves are real rather than on one rational grid. Suppose a real deck portion \(\Omega\) has \(|F|\ge V\), \(1\le V\le n\), measure \(m>0\), density \(\vartheta=m/(L_0 R |I|)\ge n^{-\gamma}\), and would contribute \(mV^8\ge n^{5+\delta}\). Use the same positive far-error pad, with its cutoff \(W=n^{o(1)}\) (for this \(V,\vartheta,r\)). Take the fixed scope
\[
      L_0\ge n^{7/2+\kappa},\qquad
      R\le n^{\delta-\eta}(n/V)^8
 \tag{3}
\]
for fixed \(\kappa,\eta,\delta>0\). Take \(c>0\) sufficiently small in these margins, and take \(\gamma\) sufficiently small that \(3\gamma<c+\delta\) and \(\gamma+3c<1/2+\kappa\). Allocate the least-cardinality \(M^\epsilon\) loss well below the remaining fixed margins.

Every raw cell in the positive padding argument obeys an \(\alpha_0 f(x)\) arc of width \(O(W/L_0)\). If all these actual cells have fewer than \(n^{1-c}\) roots, the whole-cell theorem bounds their original deck contribution by \(C_0 M^\epsilon n^{5-c+3\gamma+o(1)}\), contradicting the indicated power excess (for fixed \(C_0\) and sufficiently small \(\epsilon\)). Otherwise one actual cell supplies \(K\gg n^{1-c}\) distinct scores. Since \(W/L_0\le n^{-7/2-\kappa/2}\), (2) excludes rank two for small enough \(c\). The rank-one conclusion forces a true denominator \(d\le n^{3+3c+o(1)}\) and
\[
                \|d\alpha_0\|\ll LW/(L_0 K^3).
\]
For *each fixed tuple* of the other \(r-1\) axes, the actual \(L_0\) real cells, after multiplying the phase by \(d\), are contained in a single real interval of length \(O(L_0\|d\alpha_0\|+d|I|)\). This uses only the consecutive actual progression and may wrap around zero harmlessly. Thus the entire high portion lies in the inverse image of a union of at most \(R\) such intervals. Since multiplication by \(d\) preserves circle Haar measure,
\[
                m\ll LW R/K^3+(d/L_0)m/\vartheta .
\]
The second term is \(o(m)\) by the margin on \(\gamma+3c\). The first term is \(o(m)\) by (3), \(m\ge n^{5+\delta}/V^8\), and the choice \(3c<\eta\). All errors use the actual deck's density; in particular the length \(d|I|\) was not silently ignored under an arithmetic approximation. This proves payment in both genuine alternatives.

At rank one, \(R=1\) works for every fixed positive power excess, throughout the entire true amplitude band including \(V=n^{3/4+\omega}\), and replaces the earlier rank-one fine-grid requirement \(L_0\gg XW\) of order \(n^6\) with \(n^{7/2+\kappa}\). At \(V=n^{3/4+\omega}\), (3) also permits secondary-direction volume \(n^{2-8\omega+\delta-\eta}\). Near the top it permits volume \(n^{\delta-\eta}\). Finally, if the step itself is known to be exact rational with \(n^{3+\lambda}\le q\le n^{3+2\lambda-\eta}\) and \(L_0\ge n^{3+\lambda+\kappa}\) for a fixed \(0<\lambda<1/2\), the larger-width rational case of §2 already gives the root-cell cap; no bound on \(R\) beyond the original sublogarithmic rank and density condition is then needed. No one-dimensional high carrier is inferred from low doubling alone.

## 4. All long axes collapse at once, and the actual content buys shorter axes

The single-axis argument need not count other simultaneously long axes as separate arcs. Work on the same positive deck and one **actual crowded cell** of at least \(K\) distinct scores. Let \(D\) be its exact score diameter and \(g>0\) the gcd of all its exact score differences. Both are obtained from this same cell, after the whole-cell estimate identifies it; neither is an extra test supplied by an unrelated prime. Put \(D_*=D/g\). The ordinary cubic AP cap gives \(D_*\ge K^3/L\) and \(g\le LD/K^3\).

The proofs of §1 and the prime-dilation integer-box receiver apply unchanged to the **integer scores** \(f_*(x)=(f(x)-b)/g\) on this cell, where \(b\) is one actual score. The ordinary AP cap follows by lifting any step back by \(g\). In the prime-dilation proof, at each \(p\) screen by the original \(f(x)\bmod p\) and the same one heavy raw residue inside each class; keep at least one third. A normalized collision \(f_*(x)-f_*(y)=p(u'-u)\) implies \(f(x)-f(y)=gp(u'-u)\), so the original mask gives \(p\mid x-y\) and the same definite norm decoder with \(D_{\rm shift}=g(u'-u)\). This also works when \(p\mid g\). The polynomial-height and uniqueness statements are unchanged. No fixed rational polynomial elliptic-curve theorem, original-height induction, or distribution of the prime divisors of \(g\) is needed for this transfer.

For every axis \(i\) for which
\[
                  D_* W/L_i \ \le\ K^{5/2-\omega}
 \tag{4}
\]
with any fixed positive margin \(\omega\), apply §1 to \(f_*\) with phase \(g\alpha_i\), normalized score span \(D_*\) and width \(O(W/L_i)\). The two-dimensional case is impossible by the \(2/5\) exponent, absorbing constant and divisor losses in the margin. The primitive rank-one denominator must now be 1, because the gcd of the normalized differences of this exact cell is 1. Comparing the **same two actual score extremes** in each rank-one line gives
\[
               \|g\alpha_i\|\ll W/(L_iD_*).
 \tag{5}
\]
Equivalently, without first normalizing, the original rank-one denominators all divide the same physical score gcd, and comparison at the common extremes prevents a separate least-common-multiple loss. When \(W/L_i\) is not small, (4) cannot hold for a large \(K\), since \(D_*\ge K^3/L\).

For any nonempty group \(\mathcal J\) of these active axes write \(B_{\rm act}=\prod_{i\in\mathcal J} L_i\) and \(R_*=\prod_{i\notin\mathcal J} L_i\). The actual real \(g\)-pushforward of the *whole* deck, with remaining tuple fixed, is in one genuinely continuous interval of length \(O(rW/D_*+g|I|)\), since the drift from **all** active axes in (5) adds in the real line. The same actual high portion therefore satisfies
\[
              m\ll R_*\,r W/D_*+
                      \frac{g}{B_{\rm act}}\frac{m}{\vartheta}.          \tag{6}
\]
The last term must still be paid. For example, one original axis of length \(\ge n^{7/2+\kappa}\) is active at critical height, for small enough \(c,\omega\) and \(K\ge n^{1-c}\); its presence makes the last term \(o(m)\) under the margins of §3. Unlike the one-axis version, **no volume of any other active axis** appears in the first term. Using \(D_*\gg K^3/L\) recovers the original §3 criterion with \(R_*\) instead of \(R\), while a larger \(D_*\) pays a still wider set of secondary choices.

In particular at genuine phase rank at most two, with one \(L_i\ge n^{7/2+\kappa}\), the real high portion is paid in all fixed-margin bands
\[
                   V\le n^{15/16+\delta/8-\xi}
\]
for fixed \(\xi>0\), taking the significance exponent \(c\) and \(\omega\) sufficiently small. If both axes are active, the first term of (6) is \(\ll L/K^3\). If the other axis is not active, its side length is \(<D_* W/K^{5/2-\omega}\), so the first term of (6) is \(\ll rW^2/K^{5/2-\omega}\). In the stated band \(m\ge n^{-5/2+8\xi}\), contradicting (6) in either case. If the crowded cell does not exist, the positive whole-cell argument instead pays as before. These statements concern one supplied real deck with its actual high density; a moderate scalar band has not been shown to supply any rank-two deck.

[Regression](../experiments/original_thin_real_score_window_lattice.py) checks exact rational lifts, real-window variation at irrational translations, two-dimensional closure and the proper-projection gate. No experimental fixture is used as the analytic cap.
