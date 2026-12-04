# One fixed physical side gives a stronger adaptive outer-cut norm on the genuine old CP20 book

**Proved on the actual CRT book constructed in [the both-literal-label note](https://github.com/Su-long-ai/math/blob/e25a79ee4309139e622aa4aa7ff02e0871fa4072/notes/support-cp20-both-labels-on-true-book.md).** Use its original two-port words, unchanged original reciprocal row factors and fixed legal port rule. There are a fixed **positive centre mask** and a fixed **positive right outer-leaf mask**, retaining \(\gg K^4\) actual off-axis words, for which a positive proportion of every predeclared mode bank of Haar density \(>3/4\) satisfies
\[
 \boxed{\displaystyle
 \sup_{L'\subseteq L}
 \left|\sum_{s\in L',\,u\in R_*}
             X^{(\mathrm{centre\ mask})}_{su}(\xi,\chi)\right|
       \gg K^{5/2} G^{-8} =\Theta/K^{3/2}.}
\tag{1}
\]
Here \(K\) is the number of true leaves before the constant physical role split, \(G\) is the old dyadic row size, and \(\Theta\asymp K^4G^{-8}\). The supremum is purely over subcollections of the **actual left outer leaves**, with no additional companion or phase choices, and in (1) may depend on the one native mode. The masks on the centre and right roles are frozen once across the whole bank. There is neither a claim of an independently frozen profitable left subset at this amplitude nor a positive excess for the unprojected original \(F-D\).

For ordered left/right outer records \(s,u\), define \(X_{su}\) by summing exactly the actual common-boundary terms with both \(H\ne0,V\ne1\) whose previously unrefined physical boundary comes from these two records. There are at most four possible literal graph boundaries per \((s,u)\). Root privacy identifies each outer record from its boundary head; no new condition on the path is imposed. Thus \(X_{su}\) is the real original two-axis projection, **with the old output retained separately at the outer leaves**. Its \((s,u)\)-entry may have either sign. Across the full book there are \(\gg K^4\) such words with their unchanged weights, and each *unordered* centre pair determines at most one conjugate pair of these words for fixed \(s,u\). This uses the fixed legal role rule and the exact common-boundary restriction. The masks below only delete already legal terms.

## 1. Physical row variance

Take independent fair Bernoulli flags \(\gamma_r\) on the actual centres, and independent Rademacher signs \(\beta_u\) on the actual right outer leaves. All are sampled before any mode, independently of the genuine \(\omega=(\xi,\chi)\). At a fixed mode write \(P_{su}(\omega,\gamma)\) for \(X_{su}\) after keeping only the centres with \(\gamma_r=1\), and
\[
 Y_s(\omega,\gamma,\beta)=\sum_u\beta_u P_{su}(\omega,\gamma).
\]
The mask attaches \(\gamma_r\gamma_{r'}\) to the real term of the two conjugate paths. Its coefficient in the degree-two centre Walsh monomial indexed by \(r,r'\) is a fixed constant times the actual physical word weight times \(\Re(e_q(\xi H)\chi(V))\). There is no coefficient collision with a different centre pair or a different boundary: for fixed \(s,u,r,r'\) the two original predetermined walks have either a single shared boundary or no shared boundary. Denote this degree-two square norm of \(P_{su}\) by \(V_{su}(\omega)\).

There are \(O(K^2)\) terms for each \(s,u\), each of squared weight \(O(G^{-16})\). On complete Haar every such cosine-square has mean exactly \(1/2\) by \(H\ne0\) and odd \(q\). Deleting any predeclared mode set of density \(<1/4\) costs at most \(1/4\) per packet before renormalizing, since the square is at most one. Thus on the remaining bank
\[
 {\mathbb E}_{\rm good}\sum_{s,u}V_{su}(\omega)
        \gg K^4G^{-16},\qquad
 \sup_\omega\sum_{u}V_{su}(\omega)\ll K^3G^{-16}.
\]
The summed pointwise bound is \(O(K^4G^{-16})\), so a constant fraction of good modes have \(\sum_{su}V_{su}\gg K^4G^{-16}\). On this set
\[
 \sum_s\left(\sum_u V_{su}\right)^{1/2}
 \ \ge\ \frac{\sum_{s,u}V_{su}}{\max_s(\sum_u V_{su})^{1/2}}
 \ \gg K^{5/2}G^{-8}.
\tag{2}
\]
The denominator is only used where the numerator is positive.

For a fixed such mode, orthogonality of the independent right signs gives
\[
 \|Y_s\|_{L^2(\gamma,\beta)}^2
       =\sum_u\|P_{su}\|_{L^2(\gamma)}^2
       \ge\sum_u V_{su}.
\]
Each \(Y_s\) is a real Walsh polynomial of degree at most three. The elementary noise inequality from [the preceding Walsh note, §4](support-cp20-narrow-offcentre-no-box.md#4-physical-walsh-hypercontractivity-reaches-the-cutoff-eta-k2ll1), followed by \(L^1,L^4\) interpolation, gives \(\mathbb E|Y_s|\gg\|Y_s\|_2\). Also \(\|\sum_s|Y_s|\|_2\le\sum_s\|Y_s\|_2\). Paley–Zygmund now gives a constant probability over these two independent physical mask sets of
\[
                    \sum_s|Y_s|\gg K^{5/2} G^{-8}.
\tag{3}
\]
This is an absolute cut, so no potentially negative mean of \(P_{su}\) was silently replaced by zero.

## 2. Freeze one genuine right filter and centre mask

Write \(R_\pm=\{u:\beta_u=\pm1\}\). For every mode and every physical pair of masks,
\[
 \sum_s |Y_s|
 \le\sum_s\left|\sum_{u\in R_+}P_{su}\right|
      +\sum_s\left|\sum_{u\in R_-}P_{su}\right|.
\tag{4}
\]
Each term on the right is obtained from an actual positive right-outer deletion. Moreover each of \((\gamma,R_+)\), \((\gamma,R_-)\) retains \(\gg K^4\) real both-different words except with probability \(O(K^{-4})\): each initial word survives with probability \(1/8\); a flag index occurs in \(O(K^3)\) words; hence the variance of the count is \(O(K^7)\) by independence of flag-disjoint packets. The indicator sum has Walsh degree at most three. Applying its fixed eighth-moment noise bound to the centred polynomial proves the stated small failure probability by Markov. The constants are independent of the selected modes. No numerical property of the denominator is invoked here.

Average (3) over the one common old mode and these independent physical flags, and discard the negligible exceptional masks just controlled. By Fubini choose a **single** centre mask and a **single signed right partition** for which (3) holds on a constant fraction of the original good modes. By (4) at least one **fixed** part, \(R_*\in\{R_+,R_-\}\), has
\[
       \sum_s\left|\sum_{u\in R_*}P_{su}\right|\gg K^{5/2}G^{-8}
\]
on at least half that fraction. It is thus a genuinely positive right filter independent of the subsequent mode. Finally for any real row totals \(x_s\),
\(\sup_{L'\subseteq L}|\sum_{s\in L'}x_s|\ge\sum_s|x_s|/2\), by testing the positive and negative sets. This proves (1). Equivalently one can take the ordinary supremum over a unit sign on each actual left outer leaf. Any fixed collection of low-order character or additive value bands can be deleted before this proof once its total Haar density is below \(1/4\).

## 3. Scope of the gain

No vertex sign is inserted inside the centre operator used in (1). The intermediate right signs are removed in (4). The left cut is a one-side adaptive norm, not an extra independent frequency; it measures entries on the actual outer shores before their ordinary fixed sum. The conclusion is strictly stronger in amplitude than the fully summed positive-mask lower \(\Theta/K^2\) and has constant instead of polynomially small mode density, but for this different, precisely typed norm. It is not an unchanged unprojected HS lower. A receiver would have to bound this same one-side adaptive old outer-cut statistic with the two axes and actual row normalization retained; an estimate only for a fixed left filter or one uncentred direction does not settle it. No global budget over all books or scalar-eighth closure is claimed.

The [same exact two-prime book regression](../experiments/support-cp20-one-side-adaptive-cut.js) uses the six genuine leaves with \(q=509,p=173,t=3563\). It checks the four actual pairs of outer leaves with two genuine common-boundary centre paths each, verifies the full additive-Haar cosine-square identities, and checks the right-sign norm and positive-partition decomposition over 1,600 physical mask/mode cells. This finite check does not replace the asymptotic Walsh argument.