# Fixed rational slope eliminants and supercritical rational reconstruction for the genuine elliptic circuits

This sharpens [the four-place denominator circuit](support-projected-fixed-curve-four-place-private-common-denominator-circuits.md) on the same original pure-cubic near-zero-defect octuples. The divisibility can be read on **four fixed rational integer polynomials of disjoint primitive endpoint ratios**, without computing any varying-field denominator. The four native primes may also have product larger than the classical two-coordinate lifting threshold by a fixed power. This yields exact missing-slope recovery but not a global sum over all possible partial circuits.

## 1. The fixed group-sum hypersurface, with no vertical fibre

Fix \(E=E_7:Y^2=X^3-21168\). For any actual oriented chord \((u,v)\), normalized to \(V\in E(\overline{\mathbb Q})\) as in [the fixed-twist note](support-four-projected-cubic-chords-on-universal-marked-twists.md), the coordinate
\[
 Y(V)=252\,{u+v\over u-v}
\]
is rational. This formula uses \(g=u^3-v^3\) with the correct orientation; swapping the ordered pair changes its normalized sign. The cyclic map \(\pi:E\longrightarrow\mathbb P^1\) taking the \(Y\)-coordinate (extended at \(O\)) has degree three, deck group \((X,Y)\mapsto(\omega X,Y)\). After the displayed fractional-linear change this is precisely the raw ratio \((u:v)\). Centre and target height multipliers of a physical pair do not enter this slope.

For \(m\ge2\), let \(\Sigma_m\subset E^m\) be the kernel of summation to \(E\), and let \(\mathcal D_m=\pi^m(\Sigma_m)\subset(\mathbb P^1)^m\). The kernel is isomorphic to \(E^{m-1}\); \(\pi^m\) is finite. Thus \(\mathcal D_m\) is an irreducible closed divisor defined over \(\mathbb Q\), with one primitive multihomogeneous integral equation \(F_m=0\) in projective \(Y\)-coordinates. For *every* geometric choice of the first \(m-1\) coordinates, there are at most \(3^{m-2}\) possible last coordinates. Indeed lift the first \(m-1\) to \(E\); the last is the image of minus their sum. Simultaneously rotating all the lifts by \(\omega\) leaves that image unchanged. If some lift is not fixed by \(\omega\), all such assignments are in 3-element orbits; if every lift is fixed, there is only one tuple. The generic fibre has exactly \(3^{m-2}\) values: two distinct choices modulo a simultaneous rotation give a nonzero endomorphism combination of the independent generic points of \(E^{m-1}\), which cannot vanish identically by varying just one point. Hence the multidegree is \(3^{m-2}\) separately in each slot. By properness/finite image and spreading out this same support and finite-fibre bound apply in every sufficiently large characteristic, with the finite exception depending only on \(m\). No special fixed collection of other physical slopes creates an identically zero equation in the last slope. This degree concerns \(Y\)-coordinates, not a claim about the larger degree of general translated Kummer maps.

Insert the common plus/minus signs of one circuit (negation on \(E\) negates \(Y\)), and substitute the signed projective arguments \((\pm252(u+v):u-v)\), reducing the integer slope pair by \(\gcd(u,v)\) first. Denote the result by \(\Psi_m^\pm\). In characteristic zero its value on each true circuit column is **nonzero**. Otherwise proper-image equality produces some lifts in \(\Sigma_m\); each possible lift at a physical coordinate is its marked point times one of \(1,\omega,\omega^2\). This would contradict the actual characteristic-zero independence of the distinct Kummer character points in that column. By contrast, over every native prime the particular physical lifts themselves have the prescribed signed zero sum, so \(\Psi_m^\pm=0\bmod p_i\). All rational substitutions are legitimate even if a projective denominator vanishes; we may predelete primes dividing a physical root or its chord score at divisor cost to simplify the actual residue charts.

Thus the exact family forced by the circuit theorem satisfies
\[
 Q=p_1p_2p_3p_4\ \mid\
 \gcd\bigl(\Psi_m^\pm(\mathcal R_1),\ldots,\Psi_m^\pm(\mathcal R_4)\bigr),
\]
where \(\mathcal R_j\) is the list of the true reduced raw endpoint ratios in column \(j\). The four integers are all nonzero and each uses only that one column. Up to the bounded record count \(m\), one fixed equation (and signs) serves every prime and root set. This is stronger for future counting than merely knowing a Galois-norm integer divisible by \(Q\). It is **not** the converse claim that arbitrary modular vanishing of that eliminant supplies the original signed physical sums. The old orientation itself supplied those sums.

## 2. More than the two-dimensional rational reconstruction threshold

In the fixed-curve extraction we may take the four disjoint inert prime banks at scale
\[
 P_*=n^{1+\rho},\qquad \rho=\min(\delta,1)/32,
\]
instead of \(n\). Use \(\eta=\min(\delta,1)/8\) for the light singleton marginals. All smoothness, cubeclass, per-record bad-relation and root-mask deletions remain valid: the bias is now \(7C^3\) on an interval \(C\asymp P_*^4\), still polynomial-height, and the absolute curves/point stay unchanged. Quantitatively the first moment lower is \(Wn^{-o(1)}\), the total second moment \(\ll W^2 P_*^{-4}n^{o(1)}\). In detail the \(k=1,2,3,4\) exact-coordinate diagonals relative to \(W^2/P_*^4\) are respectively
\[
 \ll n^{\rho-\eta},\quad n^{2\rho-\delta+o(1)},\quad
 n^{3\rho-1-\delta+o(1)},\quad n^{4\rho-\delta+o(1)}.
\]
For the all-different conflict inventory one has the previous \(n^{-\delta/2+o(1)}\) relative gain. Thus the same conflict second moment and independent-set extraction still give \(P_*^{4-o(1)}\) tuples, each with a polynomial pool \(n^{\tau'}\) of physically disjoint, cubeclass-distinct records for some \(\tau'(\delta)>0\). Their word length remains bounded solely in \(\delta\) (use any \(k>17(1+\rho)/\tau'\) when pigeonholing the 16-component product group). Native individual and simultaneous relation exponents from the earlier note can be expressed in powers of \(P_*\); \(\log n\asymp\log P_*\) preserves all degree/height divisor estimates. For this stronger-scale variant each original octuple still attaches \(O(1)\) times. In particular the participating-record count is at least \(n^{4+4\rho+\tau'-o(1)}\), compatible with at most \(W\) records. With two rather than one external scale the auxiliary roots now have height \(O(P_*^2)\), not exactly \(O(n^2)\).

Fix all records of a genuine circuit but one and fix its primes and signs. From the true common signed elliptical sums, at each \(p_i\), for **each** missing column its normalized point is uniquely determined by group subtraction. Its raw projective slope is obtained by the fractional-linear inverse of \(Y\). All four primes are inert; these are the actual \(\mathbb F_{p_i}\)-rational physical points, not independent conjectural lifts of the equation \(F_m=0\). CRT thus prescribes one projective slope modulo \(Q\) for each of the four missing pairs. Physical root coordinates have size \(O(M)\), \(M\asymp n^2\). Since
\[
 Q\asymp n^{4+4\rho}\gg M^{2+\,\rho}
\]
for large \(n\), any two admissible true projective lifts have determinant zero as an integer. **Each missing primitive rational endpoint slope is therefore recovered exactly.** If only \(\Psi_m^\pm=0\) rather than the actual group sums is known, at most \((3^{m-2})^4\) possible fractions per column arise from the four small lists, by the same rational reconstruction. No uniform affine bound \(M\ll n\) was assumed.

Writing the recovered primitive pairs as \((u_j,v_j)\), the missing true roots are \((k_j u_j,k_j v_j)\). The designated prime congruence, \(p_j\nmid u_j^3-v_j^3\), gives one \(k_j\bmod p_j\) because cubing is bijective there. In particular the scale, hence both roots, is uniquely recovered for any column with \(\max(|u_j|,|v_j|)>2M/p_j\) in the macro range \([M,2M]\). For the other columns the remaining variables obey
\[
 \sum_j\epsilon_j(u_j^3-v_j^3)k_j^3=0,\qquad
 \left|\sum_j\epsilon_j(u_j-v_j)k_j\right|\le J
\]
in the oriented convention, plus the individual scale progressions and membership of all eight physical roots in \(A\). Signs insert the prescribed swaps; the exact same ordinary imbalance is used. The four coefficients of that diagonal cubic have independent cubeclasses modulo the fixed class \(7\) on the retained one-record source (use the finite set of \(7^e\) targets in the absolute powerclass erasure), so in particular there are no rational lines coming from pairing proportional cube coefficients.

This is an endpoint decoder, **not** permission to charge every earlier anchor record free. Counting all possible lists of the other \(m-1\) true octuples would overwhelm \(n^4\). The next issue is uniform occupancy of these simultaneous supercritical rational reconstructions, or a transfer of a genuinely averaged original weight to the four disjoint-slope eliminants. The function-field elliptic-divisibility [result of Silverman](https://arxiv.org/abs/math/0402016) concerns fixed sections over a function field, not these varying algebraic points of integer height and varying root-scale primes; it cannot be inserted as the missing common-divisor estimate.