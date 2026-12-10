# A large-prime-power fibre sieve on every fixed-rank integer progression, without side balance

**Unrestricted cubic eighth moment: open.** The theorem below is about the *sum of the largest fibres*, not just an average over possible translations. It is usable on the genuine bounded-rank container from the [solid-band theorem](original-solid-high-band-constant-rank-and-true-anchors.md). It does not assert bounded rank on an arbitrary weaker band. We give the arithmetic statement independently so its hypotheses and exceptions can be checked before any prime is frozen.

**Fixed-rank sieve.** Let
\[
 {\cal P}=s+\{\textstyle\sum_{i=1}^r w_i z_i:0\le z_i<H_i,\ z_i\in\mathbb Z\}
\]
be a proper integer progression of fixed rank \(r\ge1\), volume \(V=\prod H_i\), with all \(w_i\) nonzero and \(|s|,|w_i|,V\) of polynomial height in \(n\). Omit unit sides if desired. Let \(p\asymp Q=n^b\) run over any chosen set of primes, \(b>0\) fixed, and \(\rho\ge2\) a fixed integer. Provided \(V\ge 2Q\), outside the primes dividing \(\prod_i w_i\) one has
\[
 \boxed{\quad \frac1V\sum_{p\asymp Q}\max_{a\bmod p^\rho}
           |{\cal P}\cap(a+p^\rho\mathbb Z)|
    \ll_{r,\rho,b,C_0} Q^{1-\rho}+(Q/V)^{1/r}.\quad} \tag{1}
\]
The constant can also depend on the fixed height exponent; no power of a side-length ratio occurs. In particular for \(V=n^\nu,\ \nu>b\) this is a power saving at **every fixed rank**, including skew boxes without any individual side exceeding \(Q\). The same bound up to a constant holds for fixed dilations of the *coefficient box* (e.g., passing from a progression containing a score set to the difference of two of its twofold sums). Such enlarged presentations need not themselves be proper; the proof uses the original proper box to rule out microscopic integer-zero relations. The count may then be taken with coefficient multiplicity, which only enlarges the upper bound. Primes dividing every active stride genuinely require separate treatment: rank one with stride divisible by \(p_0^\rho\) has full fibre at \(p_0\), so (1) would be false without an exception. There are just \(O_{r,b,C_0}(1)\) excluded primes.

**Proof via rank loss and one common small box.** Write \(R=(V/Q)^{1/r}\); if \(R\) is bounded, (1) still follows for \(V\ge2Q\) by a direct version of the argument below with \(R\) bounded away from 1 by taking a fixed sufficiently large \(R_0\) (constants then change). For clarity first take \(R\) larger than all fixed numerical covering constants. Keep coordinates \(I=\{i:H_i\ge R\}\), with \(k=|I|\ge1\), and \(V_I=\prod_{i\in I}H_i\). Then
\[
                    V_I/R^k=\prod_i\max(1,H_i/R)\ \ge V/R^r=Q.
\]
Fix the inactive coordinates; they only translate the target residue. Work on the \(k\) active box coordinates. For each allowed \(p\), the kernel
\(\Lambda_p=\{\mathbf v:w\cdot\mathbf v=0\bmod p^\rho\}\)
has lattice determinant exactly \(p^\rho\). Scale each coordinate by \(1/H_i\), thereby placing the working box in a fixed-size cube; equivalently retain the original lattice and use scaled sup distance.

If the points of a given fibre in this box have full affine dimension \(k\), take \(k\) independent differences of its points. They lie in \(\Lambda_p\) and span a sublattice \(\Lambda'\). A fundamental parallelepiped for \(\Lambda'\) fits in a box with side lengths \(O_k(H_i)\). In each coset of \(\Lambda'\), its translates about the fibre points are interior-disjoint and have total volume \(O_k(V_I)\). Multiply their count bound by \([\Lambda_p:\Lambda']=\det\Lambda'/p^\rho\). The result is \(O_k(V_I/p^\rho)\) for that fibre, independent of any choice of shortest basis.

For a rank-deficient fibre the scaled points lie on a flat of dimension at most \(k-1\). Its intersection with the scaled cube can be covered by \(O_r(R^{k-1})\) sets of scaled sup diameter at most \(1/(2R)\). This follows by packing in the intrinsic norm on the flat, with constants uniform over its direction. In each nonempty set subtract one of its points from the others. Thus its point count is at most
\[
 B_p=\#\{\mathbf v\in\Lambda_p: |v_i|\le H_i/(2R),\ i\in I\}.
\]
This single small-box count does not depend on the residue, the affine flat or the fixed values of the inactive coordinates. Every nonzero \(\mathbf v\) there has \(w\cdot\mathbf v\ne0\) as an ordinary integer, by properness of the original presentation (set inactive differences to zero). Each such polynomial-height integer can have only \(O_{b,C_0}(1)\) band primes dividing it. Integer rounding is harmless even when \(H_i/R\) is near one. Consequently
\[
        \sum_{p\asymp Q} B_p \ll Q+ V_I/R^k\ll V_I/R^k.
\]
For the maximum fibre at a prime add its full-rank and deficient estimates, then sum in \(p\). This costs \(O_r(V_I Q^{1-\rho}+V_I/R)\). Multiplying by the count of all inactive choices and dividing by \(V\) proves (1). For any bounded factor enlargement of the original box, use the same small box, covering constant, and definition of \(R\) from the original sides; counts of full-rank and inactive choices change by at most a fixed factor. If the prescribed \(R\) is bounded, replace it by a large fixed \(R_0\); now \(V_I/R_0^k\ge V/R_0^r\gg_r Q\), sufficient in the displayed sum. If no side is active in that case, \(V\) and \(Q\) are both bounded and the assertion is immediate after adjusting constants.

**Application to actual raw energy.** On a true one-sign injective cubic root alphabet \(A_0\) of height \(M\asymp n^2\) and size \(\asymp n\), suppose \(S=f(A_0)\) is contained in a translate of an admissible fixed-rank progression of coefficient volume \(V=n^{h+o(1)}\), \(h=8-t\) and \(T_8(A_0)=n^{t+o(1)}\). For example the [solid band](original-solid-high-band-constant-rank-and-true-anchors.md) gives these size/volume requirements; if the presentation supplied there initially has uncontrolled strides, one may instead condition here on polynomial-height strides or use the elementary normalization at the end below. For the **same** root alphabet put \(r(d)=\#\{(x,y):x-y=d\}\) and
\[
 E_\rho^*=\sum_{\substack{d\ne0:\,\exists p\asymp Q,\ p^\rho\mid d\\p\nmid\prod w_i}}r(d)^2 .
\]
Then
\[
   E_\rho^*\ll L\{M Q^{1-\rho}+
              V[Q^{1-\rho}+(Q/V)^{1/r}]\},\qquad L=M^{o(1)}. \tag{2}
\]
To see this one may use the [genuine same-gap square-sum factorisation](https://github.com/Su-long-ai/math/blob/6741de9d2ba43a5f8e1876f51cbcbcfa02768596/notes/support-score-container-original-raw-energy.md): for a depressed cubic \(4(f(x+d)-f(x))=d[3(2x+d)^2+d^2+4\kappa]\). The sum of two such true scores from the same nonzero \(d\) is a number \(z\in2S-2S\) divisible by \(d\). For \(z\ne0\) there are \(L\) choices of \(d\mid z\); each reduces to a sum of two integer squares with at most \(L\) true lifts (also at square sum zero). For \(z=0\), there are \(O(L)\) lifts per \(d\) and only \(O(MQ^{1-\rho})\) nonzero \(d\) divisible by a band prime power, by summing \(O(M/p^\rho)\). Fixed affine depression of a general cubic costs only fixed factors and finitely many scale primes. Bound the nonzero \(z\) by (1) in the corresponding enlarged box. This proves (2). Without a supplied fixed rank one still has \(E_{\rm raw}(A_0)\ll L(n^2+|2S-2S|)\), so the weaker \(\ll n^{h+o(1)}\) holds on a near-full true compact subalphabet; it is not a theorem that *every* original alphabet has nearly minimal raw energy.

In particular, on this same input the [pinned common-depth-two branch](../notes/pinned-stationary-length-and-ordinary-energy.md) in its stated critical height regime with \(Q=n^b,\ b>1/2,\ P=n^a,\ t=5+\delta\), requires
\(E_2^*\ge n^{2+2\delta-2a-o(1)}\) when its asserted labelled lower survives. The proof there only counts lengths divisible by the actual \(q^2\), so the restricted energy suffices. Open the prime bank without the finitely many bad strides **before** selecting any witness, or use this implication only for its good-prime part; never discard a preselected prime without accounting for its stock. For \(h=3-\delta>b\) and \(M\asymp n^2\), (2) gives the incompatible upper \(n^{3-\delta-\zeta+o(1)}\) whenever
\[
 \zeta=\min(b,(3-\delta-b)/r),\qquad 3\delta>1+2a-\zeta
\]
with fixed margins (the \(M/Q\) term is smaller). This closes that specific common-depth alternative beyond the unfiltered energy test even for a highly anisotropic fixed-rank container. Without fixed rank the unrestricted ordinary energy alone excludes it for \(3\delta>1+2a\) on the near-full compact core, with the loss in its core extraction absorbed in the margin. It is **not** a proof that all records have common depth or a proof on the unrestricted input.

**Height of a bounded-rank presentation.** If a polynomial-height finite stock \(D\) lies in a proper fixed-rank box of polynomial coefficient volume with arbitrarily large strides, one can normalize the presentation without moving any point of \(D\). Keep all its chosen coefficient vectors, include an intercept variable, and impose their exact linear equations in the strides and intercept. A maximal independent subsystem has fixed dimension and polynomial-height integer entries/right sides; the old solution shows consistency and integrality. A polynomial-height integer particular solution and polynomial-height kernel generators exist by fixed-dimensional integer elimination: choose a nonsingular pivot minor of determinant \(m\), reduce the other unknowns modulo \(|m|\) in an existing integral solution, then solve the pivot variables by Cramer; each remaining free variable incremented by \(m\) gives another integral homogeneous solution of polynomial height, spanning the rational kernel. A bounded-integer linear combination with coefficients of polynomial size avoids the polynomially many forbidden equalities \(w\cdot v=0\) on the nonzero difference vectors of the original box: each nontrivial affine hyperplane removes at most one grid slice, and none is identically forced since the original box was proper. Also impose nonzero strides for nontrivial sides. Thus the prescribed stock and coefficient lengths can be retained in some proper polynomial-height presentation. No claim of uniqueness, or that an unchanged *old* prime is good for the new strides, enters the application.
