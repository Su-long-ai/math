# Growing actual native products on the exact weighted optimum

This is a weighted-optimum extension of the earlier [indicator growing product](https://github.com/Su-long-ai/math/blob/68279cb55665e60879502162d3ed3d88c5bb05e7/notes/support-growing-small-prime-native-product.md) and [medium raw atoms](https://github.com/Su-long-ai/math/blob/1220c7d093c4a557966a17a63bf93c013f70e90e/notes/support-growing-native-four-recut-curls.md). It uses the **same arbitrary nonnegative optimizer weights** \(\sum w^q=1,\ q=8/(5+\kappa_0)\), \(K=E_8(w)\ge M^\delta\), with no near-uniform selection. Keep \(\mu=w^q\), the original weighted normalization and the original four roots on each shore. It gives a sharper many-prime version of [the actual joint eight-root affine receiver](support-native-joint-eight-helper-affine.md).

## 1. The actual composite native supplier

Let \(\ell=\log M\), \(P=\exp\sqrt\ell\), let the old prime bank be \(p\in[P,2P]\), and fix
\[
 0<\gamma<\min(1,\delta/(q-1)),\qquad k=\lfloor\gamma\sqrt\ell\rfloor.
\]
For asymptotic statements constants may depend on \(\gamma,\delta,\kappa_0\). The bank size is \(\asymp P/\log P\) by the prime number theorem. For all products \(D\) of \(k\) distinct bank primes we have
\[
 \log D=\gamma\ell+O(\sqrt\ell),\qquad
 |\mathfrak D|/\max D\ \ge\ \exp(-O(\sqrt\ell\,\log\ell)).
\]
This is the real count of unordered subsets, including the factorial. A true nonzero integer \(t\) of polynomial height has \(O(\sqrt\ell)\) old factors, so has at most \(\exp(O(\sqrt\ell))\) actual \(D\)-labels.

Take a fixed positive \(\rho_{\max}<\min(\gamma/2,\delta q/[8(q-1)])\). We only use subproducts \(R\) of at most \(\rho_{\max}\sqrt\ell\) factors. For each fixed actual root \(x\), the expected \(\mu\)-mass of **other** original roots sharing its actual score residue modulo a uniformly chosen \(j\)-position subproduct of the random \(D\) is
\[
 \ll P^{-j}\exp(O(\sqrt\ell\,\log\ell)).
\]
Indeed every fixed true nonzero score difference lists at most \(O(\sqrt\ell)\) eligible old primes, and the probability that all its \(j\) positions hit this list is at most \((C\sqrt\ell/(|\mathcal P|-k))^j\). Sum the actual \(\mu_y\), not the number of roots or a conditional level marginal. The same argument applies to the compatible signed raw/score variants on the strict positive tail. For each fixed \(x\) use Markov and union bound over at most \(2^k\) position sets. Its own singleton obeys \(\mu_x\le LK^{-q/[4(q-1)]}\), so is negligible throughout these subproduct sizes with fixed slack. Thus for each root, at least half of the \(D\)'s make its original score (and, if desired, signed raw/score) bucket at most \(L_0/R\) for **every** such \(R\mid D\), with \(L_0=\exp(C_0\sqrt\ell\log\ell)\) fixed sufficiently large. A bounded number of exact exceptional physical roots on the fixed cubic's tail can be removed at polynomial-small weighted cost via \(\mu_{\max}\); in particular take nonzero positive unreflected scores below.

Give each root selection probability \(|\mathfrak D|/(2G_x)\) in each of its \(G_x\) eligible \(D\)'s. Thus its mean inclusion over the full \(D\) bank and the masks is exactly \(1/2\), not a statement conditioned on \(D\mid t\). Pointwise Jensen for the scalar trigonometric polynomial keeps a constant fraction of the actual original weighted \(K\) when averaged over all \(D\). For each \(D\) project the nonnegative function \(|S_{w,A_D}|^4\) by the genuine \(D\)-translate projector, exactly as in the indicator proof. This gives \(\sum_{t:D|t} B_{D,t}^2\ge E_8(w_{A_D})/D\). Since
\[
 E_4(w)^2\le L(\sum w^2)^4
               \le L K^{-(2-q)/(q-1)}
\]
and \(\gamma<\delta/(q-1)\), the \(t=0\) cost over the entire actual family \(\mathfrak D\) is polynomial-smaller than the projected supply. Thus deterministic original masks chosen before \(t\) give full old positive weight
\[
 W_0=\sum_{D,t\ne0:D|t}B_{D,t}^2
       \ \ge K\exp(-C_1\sqrt\ell\,\log\ell).
\]
The opposite upper is \(K\exp(O(\sqrt\ell))\) by the true \(D\)-multiplicity of each nonzero \(t\). Before later cuts, given \((D,t)\) the two shores are independent under this actual weighted positive product.

## 2. Explicit all-subproduct raw-cell trim and structural plane exclusions

Put \(j_*=\lceil C_2\log\ell\rceil\) for a sufficiently large fixed \(C_2\). Use subproducts with \(j_*\le j\le\rho_{\max}\sqrt\ell\). For a fixed \(R\) all allowed masks \(A_D\), \(D\supset R\), use only the original score cells of mass \(\le L_0/R\). Drop the masks to that maximal cold subset before bounding the nonnegative squared genuine row coefficient at its actual exact \(t\). The same mixed four-cell Hölder and optimizing inequality as at one fixed \(p\), summing \(O(R^3)\) admissible score-residue vectors with signed score \(0\) modulo \(R\), give the total true squared raw-cell coefficient at each fixed \(R\) at most
\[
  (D\text{-name multiplicity})\ K R^{-2-\kappa_0}
     \exp(O(\sqrt\ell\log\ell)).
\]
The \(D\) multiplier is only \(\exp(O(\sqrt\ell))\), counted once per actual nonzero \(t\). This upper follows directly from \(\prod_i E_8(w_{C_i})^{1/4}\le K\prod_i\mu(C_i)^{2/q}\) on the actual full equality after dropping \(D\)-submasks. Raw types refine score types.

There are at most \(P^j\exp(O(\sqrt\ell\log\ell))\) possible products of \(j\) prime factors. Hence the hot-atom trim simultaneously at all the indicated \(R\mid D\) costs at most
\[
  \sum_j K(P^j)^{-\kappa_0+\epsilon}
       \exp(O(\sqrt\ell\log\ell))
\]
in the original old product, for any fixed \(0<\epsilon<\kappa_0/2\). On surviving rows each recipient raw cell has at most \(R^{-1-\epsilon}B_{D,t}\) score-law mass. Constants in this loss can be beaten by taking \(C_2\) large, so it fits below the old supply even after the explicit auxiliary freeze below. No generic divisor \(M^{o(1)}\) coefficient is needed in this hot-cell estimate.

We can also exclude a row with any two disjoint true score subtotals divisible by more than \(C_3\log\ell\) actual old factors of its \(D\), uniformly for every real pairing. Remove factual repeated roots first using the original \(L\sqrt K\) weighted bound and the true \(D\) multiplicity. For a mixed-sign pair all retained exact differences are then nonzero. For a same-sign pair the exact absolute score sum is nonzero on the positive tail. If the simultaneous divisibility occurs at many old factors, select \(j_*\) of them for some one pairing, giving a genuine divisor \(R\) of both subtotals. Pairing choices are only a constant. For fixed \(R\), use the true cold maximal palette modulo \(R\), and the same mixed-sign or same-sign chord polynomial proof of [the single-prime structural plane cut](support-native-whole-helper-affine-span.md). Its bound is \(K(L_0/R)^{\kappa_0} W_R\) for the fourth moment, with \(W_R\) the actual \(\mu\)-weighted distinct-pair divisor ledger (or the weighted ledger for nonzero same-sign sums). The crucial explicit sum is \(\sum_R W_R\le \exp(O(\sqrt\ell))\): all old prime factors of a true nonzero score have only \(2^{O(\sqrt\ell)}\) subproducts. Thus the aggregate squared actual marked first-shore coefficient per true \((D,t)\), unioning possible \(R\mid D\) with Cauchy at most \(\exp(O(\sqrt\ell))\), is at most \(K(P^{j_*})^{-\kappa_0}\exp(O(\sqrt\ell\log\ell))\). Pair with the unchanged other shore by Cauchy. It gives a sufficiently small explicit loss at \(C_2,C_3\) large. This filtering depends only on actual native score divisors, prior to testing any affine plane. In particular at almost all of its measured factors a surviving row is not on ANY affine two-plane contained in the native score cubic.

## 3. Freeze auxiliary helpers with losses on the SAME explicit scale

A true four-row weighted cell of a fixed \((D,t)\) has at most three choices of its fourth coordinate over each auxiliary prime after fixing three raw coordinates. The average normalized exact single-coordinate RMS squared over the old stock is \(\le L K^{-1/2}\) by the exact \(E_6(w)\) argument and genuine \(\exp(O(\sqrt\ell))\) old \(D\)-multiplicity. Thus discard power-small levels to make each of their exact coordinate atoms \(\le M^{-c}\), for some \(c>0\). The remaining original shores are still independent at each level before any row filtering. The filters in §2 may, and for this proof do, take effect **after** the actual auxiliary freeze.

Use the independent larger bank \([Q,2Q]\) with \(Q=\exp(B\sqrt\ell\log\ell)\) for fixed \(B>0\), let \(m_0=\lfloor(\log\ell)^2\rfloor\) and \(s=\lceil Q^3\rceil\). Choose two independent lists of \(s\) helper draws from each genuine \((D,t)\) row law, one for each shore. Only nonzero differences in all slots are eligible. Fix a sufficiently small *constant* \(c_*\). For each auxiliary prime the chance that a true row's own cell has mass \(<c_*Q^{-3}\) is at most \(24c_*\), because there are \(\le3q_0^3\) total possible cells. Markov over the bank gives a positive constant fraction of true target pairs with at least half the same bank good on both shores. Coordinate aliases in one good cell cost at most \(4M^{-c}\), negligible against \(c_*Q^{-3}\).

For such a pair the successive coverage argument of §3 in the weighted whole-helper proof has a fixed positive hit probability per good prime from each of the two early lists. The Efron–Stein decrement now is \(O(\ell/\log Q)\), because every eligible helper covers only the primes dividing an actual nonzero integer difference. Given the first realized coverage set, the second independent list has the same variance estimate on that set. Thus with positive constant probability these lists cover a common positive constant fraction of the entire auxiliary bank. Freeze a single globally chosen tuple of
\[
 k_0=\left\lceil (1-7\sigma+\tau)m_0\ell/\log Q\right\rceil
       =O(\sqrt\ell\log\ell)
\]
distinct primes, with \(\sigma<\min(\delta/8,1/8)\) and \(\tau>0\) fixed small. The probability all are hit is at least \(c^{k_0}\), and averaging yields common deterministic early lists per old level and one common globally fixed tuple at total mass \(\ge K\exp(-C_4\sqrt\ell\log\ell)\). The coefficient \(C_4\) is independent of how large we subsequently choose the constant thresholds in the hot-cell and structural trim. No \(\mu\)-uniformity or modulo-\(D\) independence is assumed. The earlier short-normal bound keeps applying using the true \(\exp(O(\sqrt\ell))\) native multiplicity; its fixed-power errors are negligible. In particular every paired helper retains the actual \(M/H^7\) cutoff and now each surviving pair needs \(>m_0\) actual different paired choices.

## 4. Composite joint dimensions; native rank loses at almost every old prime

The preassigned menu of rational joint affine carriers of dimension \(d\le6\) built from \(\le7\) paired helpers is of size \(\exp(O(\sqrt\ell\log\ell))\) per actual \((D,t)\). Modulo each old \(p\mid D\) its saturated affine reduction still has dimension \(d\). In dimension \(d\le5\) the same fixed-source recipient fibre test of the joint affine note applies at each \(p\), with at most three scenarios (source is left, source is right, or both ranks \(\le2\)). In the last case choose either side as the recipient. A fibre that is contained in the actual native score cubic has already been accounted for by the fact the true recipient can violate the two-pair condition at only \(O(\log\ell)\) old factors. Every other eligible factor supplies \(\le 3p\) actual recipient raw residue types with that fixed full source at that \(p\).

Choose the SAME orientation and \(j_*=O(\log\ell)\) of these genuine factors from a pair, before applying the CRT count at the resulting \(R\). For a fixed actual source, the possible recipient raw types number at most \(3^{\omega(R)}R\); its true original raw atom bound from §2 pays \(\ll 3^{\omega(R)}R^{-\epsilon}\) of the original recipient. Union over at most \(2^k\) subsets and the explicitly bounded early menu, increasing \(C_2\) as necessary. This removes all \(d\le5\) joint carriers at the original true weights while retaining the already frozen auxiliary tuple. When \(d=6\), the identical argument applies at any factor where one of the two actual projection ranks is four. Thus any surviving record lying on such a supplied six-plane has at most \(O(\log\ell)\) factors where one native rank is four; otherwise after discarding the recipient's exceptional pair factors one could select the same orientation and \(j_*\) good ranks. At all other factors, the rank condition is exactly \((3,3)\), so the canonical reduced plane is the actual product of its two hyperplane projections. This is not an assertion of rational rank loss: no bounded-height nonzero minor of a particular adaptive plane has been shown too small for the nearly full \(D=M^{\gamma+o(1)}\) old product.

As before, for any auxiliary subproduct whose paired whole helpers span \(d\le6\), the bounded-minor equations vanish at the true target pair modulo every included prime. A product larger than \(CM^{d+1}\) forces membership in the same exact affine plane. Thus the joint rank support, including the conclusion about nearly every input old factor for \(d=6\), applies to actual subsets of the common old/auxiliary sample, not to separately realized single-prime configurations.

Finally, on a substock of mass \(B_*\) with such a supplied six-plane, choose deterministically one admissible old medium subproduct \(R\) of fixed size \(j=\rho\sqrt\ell+O(1)\) from those good rank-\((3,3)\) factors, where \(0<\rho<\rho_{\max}\). Use the actual ordered CRT carrier pair \(A\) of two native hyperplane products at these same chosen factors. Given \((R,A)\), the full raw type lies in at most \(9^{\omega(R)}R^4\) possibilities as before, and every conditional original coordinate is in a genuinely \(\mu\)-cold \(R\)-bucket. Since \(H(R)\le \log R+O(\sqrt\ell\log\ell)\), original \(D\)-name multiplicity is \(\exp(O(\sqrt\ell))\), and the true weighted variational inequality applies to \(Z=(R,A,\mathrm{raw\ types})\), this gives
\[
 H(A\mid R)\ \ge\ \kappa_0\log R+\log(B_*/K)
                -O(\sqrt\ell\log\ell).
\]
Here \(\log R=\rho\ell+O(\sqrt\ell)\) so any reference to \(\log R\) in a scale estimate can use \(\rho\ell\). In particular low entropy of the *native composite plane pair* is not automatic. Unrestricted scalar E8 remains OPEN.

[Exact finite regression](../experiments/check_support_exact_weighted_growing_native_atoms.js) verifies the nonuniform true positive projector and composite raw/score collision ledger on 32,768 original weighted root records, including both native 23 and 29 and their product on one actual nonzero level. It is not an experiment in the asymptotic power-excess case.
