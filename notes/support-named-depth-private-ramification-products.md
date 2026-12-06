# Logarithmically many private ramification products on one actual named-depth octet

**Unrestricted scalar \(E_8\) remains open.** This upgrades Part II of the [named-depth Kummer source](https://github.com/Su-long-ai/math/blob/4f13577188adb81d30a3158eacdf87a2c698afc6/notes/support-named-depth-rectangles-and-kummer-family.md). The number of linear shifted CM-numerator words can be \(K\asymp\log n\) for every fixed prime exponent, and \(K\asymp\log n\log\log n\) for squares. Every one of the indicated words has its own genuinely attained, pairwise coprime ramification product of positive-power height, avoiding any specified polynomial-height separated unary supports. All words are on **eight** actual roots, not a sixteen-root lift or a polynomial chart. The shifts are linear in the original physical \(N_E,N_F,s\), not linear polynomials in one raw endpoint.

## 1. Scope and bounds

Use the original true stock \(T=\sum_s B_s^2\ge n^{5+\delta-o(1)}\), \(\sum B_s\le n^{4+o(1)}\), \(M\le n^C\), \((s,N)\) divisor multiplicity \(L=n^{o(1)}\), and the same separated \(0\le w_Ew_F\le1\) weights of the linked source. Fix a prime \(\ell\), set \(t_\ell=4\) when \(\ell=2\) and \(t_\ell=3\) otherwise, and let \(\sigma_\ell=(1+\delta)/t_\ell\). The actual source chooses one global linear shift \(j\) and one named old \(p\equiv3\bmod4\) at \(\exp\sqrt{\log n}\), depth \(h=(c+o(1))\sqrt{\log n}\) odd and prime to \(\ell\), with weight \(W_0\ge T n^{-c-o(1)}\) on true \(s\ne0,\ p\nmid js\) and
\[
    N_F-N_E-js\equiv jp^h s\bmod p^{h+1}.
\]
Choose \(0<c<\min(\delta,1,\sigma_\ell)\). With \(K=\lfloor\alpha\log n\rfloor\) put \(\mu=2\ell\alpha\log\ell\). For \(\ell=2\) one can instead take \(K=\lfloor\alpha\log n\log\log n\rfloor\) and \(\mu=2\alpha\log 2\). Take any fixed \(\gamma>0,\alpha>0\) with
\[
                              c+\gamma+\mu<\sigma_\ell. \tag{1}
\]
For each \(i=0,\ldots,K-1\), allow prescribed nonzero integer supports \(B_i^+(E),B_i^-(F)\) of uniformly polynomial height, depending arbitrarily on their respective actual shores (and on \(s,i\) and already fixed global parameters). These are chosen before sampling a partner. An arbitrary coupled support of unrestricted polynomial height is not included.

Set \(X=N_E/s\), \(Y=N_F/s\) and define the actual rational \(u_i=Y-X-(j-i^\ell)\). These are nonzero throughout the named source: for \(i=0\) its exact \(p\)-valuation is \(h\); for \(i>0\) it is a unit with \(u_i\equiv i^\ell\bmod p\), since \(K<p\). Write
\[
 D_i=\prod_{\substack{0\le d<K\\d\ne i}}|i^\ell-d^\ell|,\qquad
 R_i=\prod_{\substack{\pi\nmid psD_i B_i^+(E)B_i^-(F)\\
                      v_\pi(u_i)\not\equiv0\bmod\ell}}\pi .
\]
For the finitely many \(n\) with \(K<2\) the empty product convention suffices. On \(1-o(1)\) of the same named weight, simultaneously \(R_i>n^\gamma\) for all \(i\). Every \(\pi\mid R_i\) divides the actual integer \(N_F-N_E-(j-i^\ell)s\) to exponent not divisible by \(\ell\), and divides **none** of the other \(K-1\) numerators: if it divided two then \(\pi\mid (i^\ell-d^\ell)s\), excluded. Thus the products are pairwise coprime and disjoint from the old \(p\) and their respective prescribed supports. All the \(K\) global classes are independent even after forgetting the old \(p\). Removing any additional possibly adaptive radical of product \(\le n^\xi\), \(\xi<\gamma\), still leaves at least \(n^{\gamma-\xi}\) private product for each word. No prespecified individual prime bank or lower bound on any **individual** prime size is asserted.

The old \(p\) continues to ramify only the first indicated generator in the Kummer extension over \(\mathbb Q(\zeta_\ell)\); the other indicated generators are local powers by Hensel, at every place above \(p\). At a private \(\pi\mid R_i\), \(\pi\ne\ell\) implies the \(i\)-th generator is tamely ramified whereas all others have valuation zero and give unramified extensions (they need not split). The possible prime \(\ell\) can always be put in the predesignated support. The total weight statement is on the original true octets with their given weights. Requiring eight distinct physical roots costs only \(Ln^5=o(W_0)\), by the same fixed-root/within-row repeated count \(Ln\) per level and the first moment \(\sum B_s\).

## 2. A single shifted word with completely separated higher-power forecasts

For a fixed shift \(j_*\) of polynomial height, let \(d_+(E),d_-(F)\) be any forecasts in \(\mathbb Q^\times/\mathbb Q^{\times\ell}\), with \(d_-(F)\) having a representative of uniformly polynomial height. No bound on the height of \(d_+(E)\) is needed. Then the original weighted mass of
\[
                         [\,Y-X-j_*\,]=d_+(E)d_-(F)
\]
among the nonzero arguments is at most \(T n^{-\sigma_\ell+o(1)}\).

Indeed fix \(t_\ell\) lower rows with distinct normalized \(Y\)'s at a true \(s\). Take three exponents \(1,1,\ell-2\) for odd \(\ell\), or four exponents \(1\) for squares. Their sum is zero mod \(\ell\); multiplying the relations with these exponents cancels the unknown first-shore forecast. The resulting curve in the common unknown \(X\) has \(t_\ell\) distinct rational branch sites \(Y_b-j_*\), a polynomial-height twist built only from the lower forecasts, and no ramification at infinity. Thus \(L\) possible \(X\)'s by the fixed-branch cyclic receiver ([split descent](https://github.com/Su-long-ai/math/blob/a159adca949285f4cd36dc6778035a977173953a/notes/original-split-cyclic-cover-power-class-codegrees.md), plus [the three-site genus-one case](https://github.com/Su-long-ai/math/blob/4f13577188adb81d30a3158eacdf87a2c698afc6/notes/support-named-depth-rectangles-and-kummer-family.md)). The exact \((s,N)\) bound recovers the physical upper rows at multiplicity \(L\). No curve degree depends on \(K\).

To see the weighted count precisely, on an original level of mass \(B_s\) let \(d(E)\) be the lower weighted degree in the forecast graph. At each successive choice of a lower neighbor with a new \(Y\) value, excluding the at most \(t_\ell-1\) used \(Y\)'s removes at most \(t_\ell L\) mass, by the exact original \((s,N)\) fibres. Expanding with distinct \(Y\)'s bounds \(\sum_E w_E(d(E)-t_\ell L)_+^{t_\ell}\le L B_s^{t_\ell}\). Thus the graph mass at \(s\) is \(\ll L(B_s+B_s^{2-1/t_\ell})\); Hölder in \(s\) bounds the latter sum by \((\sum B_s)^{1/t_\ell}T^{1-1/t_\ell}\). This yields the claimed relative power. It is uniform in all of the independently chosen unary forecast functions, even if they vary with \(n\).

## 3. Paying the *small* private radicals, without prespending a moving lower support

Fix \(i\) and work first on the full original product. If the indicated private radical \(R_i\le H=n^\gamma\), put its nonzero class exponents into a signed \(\ell\)-free factor of squarefree support-product at most \(H\); the number of possibilities is at most \(H n^{o(1)}\), since each support with \(\operatorname{rad}\le H\) has only \((\ell-1)^{\omega(\operatorname{rad})}=n^{o(1)}\) exponent patterns. Assign the sign to the first shore. Separate each of the remaining actual class primes between the first and second shores: assign primes supported on \(psD_i B_i^+(E)\) to the first one, and remaining primes (necessarily supported on \(B_i^-(F)\)) to the second. Common support may be assigned to the first. Hence the bad-edge class can be expressed as a product of two unary menu choices, of sizes at most
\[
                            H n^{o(1)}\ell^{\omega(D_i)}
                  \quad\text{and}\quad n^{o(1)}
\]
respectively. The latter menu only uses primes in \(B_i^-(F)\) with exponent \(0,\ldots,\ell-1\); every representative has polynomial height. The former menu includes the arbitrary \(H\)-factor and the \(D_i\)-support, and need not have polynomial-height representatives. Since \(K^\ell\) bounds every nonzero difference in \(D_i\) and \(\omega(D_i)!\le D_i\), one has \(\omega(D_i)\le 2\ell K+O_\ell(1)\). For squares, all primes in \(D_i\) are at most \(2K\) because \(i^2-d^2=(i-d)(i+d)\), giving the sharper \(\omega(D_i)\le \pi(2K)=(2\alpha+o(1))\log n\) at the larger asserted \(K\). In each case the menu-product size is \(\le n^{\gamma+\mu+o(1)}\).

Choose a random menu entry independently for each first-role row and each second-role row (even if a physical row occurs in both roles). Every bad true edge has one matching ordered pair of choices, hence its matching probability is at least \(n^{-\gamma-\mu-o(1)}\). Apply the just-proved separated forecast count to every realized choice; linearity of expectation shows the **total original** bad-edge weight for this \(i\) is \(\ll T n^{-\sigma_\ell+\gamma+\mu+o(1)}\). Union over \(K=n^{o(1)}\) removes \(o(W_0)\) by (1). This proof never inserts a postselected pair support into a unary phase, divides by a histogram of the marked pairs, or charges \(\ell^K\) power relations. The required prime products come from real integer factors but their individual **names are not priced**.

Run `python -B experiments/check_support_named_depth_private_radicals.py` (Python 3 and SymPy). The eight raw roots give ten square and ten cube words on respective named depth-three and depth-one sources, with pairwise disjoint nontrivial radicals outside the level, old prime, all intershift differences for each word, and both raw-coordinate supports. All the excluded valuations and old local power conditions are checked exactly. These are finite checks, not examples of excess.
