# Fixed-field superlinear interior primes with a common short parameter menu

**General fixed cubic; unrestricted E8 OPEN.** Compared with the [growing small-cutoff packets](https://github.com/Su-long-ai/math/blob/3c47c0f46953f18129190eb771f696e9f0c96430/notes/support-growing-interior-split-packets.md), a **fixed** splitting field allows a leading coefficient one in the logarithmic small-prime budget. On the same true hereditary stock this forces actual individual primes \(q>n^{1+\delta-o_\epsilon(1)}\), not merely prime products of that scale. At each q the true reduced \(z\) is in a fixed-polylogarithmic early residue menu, without presuming the name q known.

Fix the true four-root source and reduced curvature \(z=A/B\) as in the [hereditary exact four-root response](https://github.com/Su-long-ai/math/blob/694f6de1b7c0deaff4391827c611cdfed93af41b/notes/support-curvature-four-root-derivative-content-price.md). Write \(T\ge n^{5+\delta},M\le n^C,L=M^{o(1)}\); a supplied exact \(z\) costs \(Ln^{2\sigma}\) true opposite shores per source for arbitrarily small fixed \(\sigma>0\). The loss and every mark below are on the re-run original positive low-content stock, not on independent field points.

Choose any fixed finite Galois extension \(K/\mathbb Q\), padding by a fixed field if needed to make its degree \(d\ge4\). Let \(\theta\) be a fixed primitive integral element and \(F(v)=\operatorname{Norm}(v-\theta)\). The moving rank note's fixed-field four-branch receiver works: at supplied rational squareclass of \(F_h(A,B)\), distinct branch forms \(A-B\theta_\tau\) have squareclass parity support only at the class and the fixed discriminant primes. The \(S\)-unit group and fixed class group contribute \(L\) choices. Choose any four distinct branches; for each realized product class choose one actual bounded-height representative, then apply the fixed-field [Dujella receiver](https://arxiv.org/pdf/2312.03655) on its genus-one double cover with full rational 2-torsion over \(K\). Thus each supplied norm class costs \(L\) possible rational \(z\). This part requires neither moving field class-rank bounds nor any conjectural prime distribution.

## 1. A leading coefficient one gives actual giant primes

Fix small \(\epsilon>0\) and \(2\sigma<\epsilon/4\), and put
\[
                   Y=J=\lfloor n^{1+\delta-2\epsilon}\rfloor .
\]
For each integer \(1\le i\le J\), let \(R_i\) be the genuine odd-valuation radical of \(F_h(iA,B)\) outside a polynomial-height early bad integer for this \(i,U\), including boundary values, the field discriminant and \(i\). The receiver above gives the **uniform per-index** estimate \(Ln^{5+\delta-\epsilon+2\sigma}\) for octets with \(R_i\le n^{1+\delta-\epsilon}\). Scaling by \(i\) is polynomial height, and reducing the common factor of \((iA,B)\) is harmless if \(d\) is even; for an odd \(d\), one may first pad by a fixed quadratic field or include the already known primes dividing \(i\) in the bad support. We take \(d\) even for definiteness. Sum these losses over \(i\), divide by \(J\), then use Markov on the original weighted records. On all but a power-small fraction of the stock, every record has \(1-o(1)\) fraction of the indices with
\[
                            R_i>n^{1+\delta-\epsilon}.           \tag{1}
\]
Taking a union bound requiring **all** indices would unnecessarily fail at this cutoff.

Now fix one of these actual \(U,z\). At a good prime \(q\) contributing to an \(R_i\), \(z\) is a genuine nonzero finite ratio and \(F(iz)=0\bmod q\). Regular Frobenius forces \(q\) to split in \(K\); for each such \(q\) there are at most \(d\) acceptable residues of \(i\bmod q\). Thus
\[
 \begin{split}
  \frac1J\sum_{i\le J}\log(R_i)_{\le Y}
   &\le d\sum_{\substack{q\le Y\\q\ {\rm split}}}\frac{\log q}{q}
             +\frac dJ\sum_{q\le Y}\log q\\
   &=(1+o(1))\log Y+O_d(1).                                      \tag{2}
 \end{split}
\]
The decisive coefficient is **one**: the fixed-field [Chebotarev prime theorem](https://arxiv.org/abs/1803.02823) and partial summation give \(d\sum_{q\le Y,\mathrm{split}}\log q/q=(1+o(1))\log Y\), and \(J=Y+O(1)\). This equality is not asserted uniformly for moving \(K\).

For a fixed positive fraction of the indices, (2) gives \(\log(R_i)_{\le Y}\le(1+\delta-3\epsilon/2)\log n\). After removing the \(o(J)\) failures of (1), these indices each have at least one actual \(q>Y\) dividing the radical. Every such q hits at most \(d\) indices since \(q>J\); there are therefore \(\gg_{\epsilon,d}Y\) distinct real superlinear primes per surviving octet. Every packet has only boundedly many such q by its uniformly polynomial height. The bounded-degree conflict graph again gives \(\gg J\) pairwise disjoint nonempty outside packets. This only asserts one giant prime per packet here, not a new lower on the product besides the chosen threshold \(q>Y\).

## 2. Common parameter menus and original dictionary screens

For the given actual octet, each physical root has only \(O_C(n)\) candidate primes \(q>Y\) where it shares its raw residue with another root of the full \(A\): each nonzero true difference gives \(O_C(1)\) such prime divisors. The same holds for nonzero signed score differences in this polynomial-height problem. One may first delete the finitely many fixed low roots off the usual positive monotone chart of the fixed cubic (each specific root costs \(O(T^{7/8})\) by Hölder, hence negligible). Thus whole-\(A\) raw and signed-score isolation can be required for the actual eight roots, without claiming that all roots in \(A\) are globally injective at each q. In (2) one can further erase any \(o(J)\) **distinct** bad q names, including a specified bank \(O(n^{1+\delta-\eta_0})\) if \(2\epsilon<\eta_0\), because each erases at most \(d\) indices. This bank may be realized late provided it is independent of the candidate index \(i\); no polynomial height for its product is needed. The original four boundary marks are disjoint from these good interior q by the true boundary values.

Each remaining genuine record still has \(cJ\) favorable indices for some fixed \(c>0\). Averaging chooses one actual common integer \(i\) retaining a constant fraction of the positive mass, and finitely many fixed indices with pairwise distinct q if desired. More strongly, a common list of \(O_{\epsilon,d}( \log n)\) distinct indices can be fixed for the given input \(A\), before the opposite shore is read, so **each retained actual record** has \(\gg\log n\) favorable indices in that list: sample with replacement, apply Chernoff and a union bound over at most \(n^8\) ordered original octets, and also discard the negligible sample-duplicate probability. Since each q occupies at most \(d\) indices, this preserves \(\gg\log n\) distinct superlinear primes per record. The list is global on the fixed \(A\), and at any named q the allowed original ratio is in at most \(d\,O(\log n)\) genuinely prescribed residue values. This is a removal of the successful parameter-index price, not a bound for the unknown q menu. No claim of data-independent uniformity over every different input \(A\) is needed.

The newer [lower-bound-sieve alternative](https://github.com/Su-long-ai/math/blob/df0cedee9b512b9c73a8276d63ff125fbee47b2e/notes/support-arbitrarily-high-interior-prime-sieve.md) can avoid much larger fixed precomputed prime sets and force a genuinely nontrivial auxiliary Frobenius sign; it pays by using potentially much larger polynomial-height shifts, so does not imply \(q\) exceeds the selected shift. It is not this PNT argument repackaged.

The [exact growing-filter regression](https://github.com/Su-long-ai/math/blob/3c47c0f46953f18129190eb771f696e9f0c96430/experiments/check_support_growing_interior_split_packets.js) checks the underlying prime-index occupancy on a genuine octet; the leading constant in (2) comes from the fixed-field prime theorem, not that numerical test.
