# Square-root Mellin bound for a specified physical Fermat character

**Proved for positive pure cubes at inert switched \(q>3\).** The bound applies to a genuine exact-t co-bin, arbitrary coherent physical complex weights, and the frozen four-by-four mask. It gives useful signed cancellation on heavy co-bins, not a uniform scalar eighth-moment estimate. The [common-q triangle](support-common-q-fermat-triangle.md) defines the physical group label \(B\) and its specified order-three character \(\theta_q\).

## 1. The physical character is a multiplicative Hankel kernel

Put \(N=rk(r+k)+1,\ D=r^2k^2+r+k\), with \(r,k\) the respective true raw chord ratios on the same nonzero \(q\)-score row. Over \(\mathbb F_{q^2}\) write \(\zeta^2+\zeta+1=0\). Direct multiplication gives
\[
 N-\zeta D=r(1-\zeta r)(k-\zeta^2)(k-\zeta/r).
\]
Use also its \(\zeta\leftrightarrow\zeta^2\) conjugate. In the notation of the group-character construction, \(F(O)=-\zeta\) and \(\rho(B)=-N/D\). Therefore, with \(\chi_3(z)=z^{(q^2-1)/3}\), define
\[
   g(t)=\chi_3\!\left(\frac{t-\zeta}{t-\zeta^2}\right),\qquad t\in\mathbb F_q^\times .
\]
Under a fixed complex embedding of the character values the identity reads
\[
   \theta_q(B(r,k))=\chi_3(-\zeta)\;\overline{g(r)g(k)}\;g(rk).
\]
The formula is needed only for the smooth physical pair and its generic distinct endpoints. Defining the right side on all \(r,k\in\mathbb F_q^\times\) yields an unambiguous ambient completion regardless of excluded physical entries. Diagonal phase matrices are unitary. The matrix \(g(rk)\) is multiplicative convolution followed by inversion, and its exact singular values are \(\left|\sum_t g(t)\nu(t)\right|\) for the multiplicative characters \(\nu\) of \(\mathbb F_q^\times\), in counting \(\ell^2\) norm.

## 2. Uniform square-root Mellin upper, with its nontriviality checked

Use [Fu–Wan, *A Class of Incomplete Character Sums*, Theorem 4.2 and Proposition 2.1](https://arxiv.org/pdf/1303.3650#page=12); their Theorem 4.5 also gives a standalone upper with constant \(5\) instead of \(2\). Take a primitive character \(\chi\) of \(\mathbb F_{q^2}^\times\), choose \(a\) with \(\nu=\chi^a|_{\mathbb F_q^\times}\), and set \(b=(q^2-1)/3\). The summand is
\[
   \chi(f(t)),\qquad f(t)=t^a\left((t-\zeta)/(t-\zeta^2)\right)^b .
\]
Use the smooth genus-zero open curve \(\mathbb P^1\setminus\{0,\infty,\zeta,\zeta^2\}\) defined over \(\mathbb F_q\) and its degree-two base change. The Kummer sheaf of \(f\) is rank one, pure of weight zero, and tame at every boundary point. Under tensor induction its geometric Kummer function is \(f(t)f(t^q)\). At the geometric point \(t=\zeta\), the valuation is \(b(1-q)\), not divisible by \(q^2-1\) because \(q\equiv2\bmod3\); hence the induced rank-one sheaf is geometrically nonconstant. Theorem 4.2 gives
\[
  \left|\sum_{t\in\mathbb F_q^\times}g(t)\nu(t)\right|
    \le(-2+4)\sqrt q=2\sqrt q.
\]
The same proof gives \(2\sqrt q\) for the conjugate character and \(3\sqrt q\) after a further nonconstant additive twist \(e_q(vt)\): the induced sheaf now has Swan conductor \(1\) at infinity and still has the nontrivial tame inertia at \(\zeta\). Thus the specified nontrivial group character, not just an average over an unspecified character, has a square-root matrix upper.

## 3. Transfer to an exact marked t-bin and to the actual masks

Fix one genuine native \((p,t,R)\) reservoir, \(t\ne0\), and one switch \(q\)-bin \(h\). Each record \(I=((x,y),(x',y'))\) has actual first chord score \(a_I=x^3-y^3\equiv h\bmod q\), second score \(a_I-t\), at the same fixed \(h-t\bmod q\). Assume \(q\)-scores are injective on all physical roots, \(q\gtrsim n\), all eligible raw endpoints and native chord values are units modulo \(q\), and the relevant genuine switched cubic pair sums are smooth. These are the high-mark physical hypotheses of the [two-colour trace](support-weighted-two-colour-trace.md), not a claim for small prime components in isolation.

The first ratio \(r_I=x/y\bmod q\) and \(h\ne0\) determine the residues of both endpoint cubes and therefore fix the actual first chord. The remaining actual exact chord score \(a_I-t\ne0\) fixes its lifts up to \(D_M=M^{o(1)}\) by ordinary binary divisors. Thus the map \(I\longmapsto r_I\) has fibres of size at most \(D_M\), regardless of how the actual nonzero \(t\) and the dyadic row class were selected. Pullback and pushforward along this map have counting \(\ell^2\) operator norms at most \(\sqrt{D_M}\). As a result on any such actual bin,
\[
 \left|\sum_{I,J} u_I\overline{v_J}\,\theta_q(B_{\rm first}(I,J))\right|
       \le 2D_M\sqrt q\,\|u\|_2\|v\|_2,
\]
for arbitrary complex weights. One can use different allowable record sets on the two sides, with the geometric mean of their fibre caps in place of \(D_M\).

The upper persists through the following genuine filters, with bounded factors (or \(M^{o(1)}\) as indicated).

* For arbitrary features on individual records, entrywise multiplication by \(\mathbf1_{f(I)=g(J)}\) is an operator contraction on matrices. Indeed \(\sum_d P_{f=d}K P_{g=d}\) is a direct sum between pairwise orthogonal input and output blocks. Its complement costs at most \(2\). Thus a bounded number of ordinary roots/derivatives/squares/scores comparisons, modulo any prescribed marks or exact, costs only bounded factors. Cross comparisons of sums or squares of roots split into such individual-record features by moving the terms belonging to each record to its own side. This covers raw root collisions, the switch smooth cuts and analogous secant inequalities (separate signs if a square condition refers to a gap).
* Any Fourier–Stieltjes multiplier \(m(a_I-a_J)\) with \(m(u)=\int e(\alpha u)\,d\mu(\alpha)\) costs at most \(\|\mu\|_{\rm TV}\), since each such phase is conjugation by diagonal phases. Exact \(u\) restrictions, additional independently marked congruences on \(u\), and the high-band scalar Fourier averaging all admit this formulation. The outside signed frequency can also be placed directly in \(u_I,v_J\). No replacement of true \(u\) by a residue in the equality is needed.
* For the frozen prohibition of a genuine marked signed triple representing one actual cube, a \(3+0\) split is a vertex mask. For a \(2+1\) split fix the record containing the two roots. Their signed subtotal is nonzero for true distinct positive roots (opposite equal roots have already been removed, and the actual ordered frozen triple is positive). A fixed nonzero binary sum/difference equation for the third physical root and the prospective cube root has at most \(D_M\) solutions. With that physical root prescribed in one of the other record's slots, injectivity and the corresponding fixed \(q\)-score determine its same-chord mate; exact \(t\) gives at most \(D_M\) completions of the other chord. Thus the bad mask has at most \(D_M^2\) entries per fixed row. The Hermitian or nonsymmetric masked part of the unit-entry kernel has Frobenius norm at most \(D_M\sqrt{b_{\rm bin}}\), where \(b_{\rm bin}\) is the larger true bin size. The bound \(b_{\rm bin}\le n D_M\) follows by first choosing one actual first-chord endpoint, its \(q\)-mate, and the exact complementary lift. Hence this cost is \(M^{o(1)}\sqrt q\). A \(1+2\) split is its transpose. The same estimates apply after previously imposing the other frozen masks.

In particular, cubic-character phase counts on any such bin satisfy
\[
 \sum_{I,J} w_{I,J}\mathbf1_{\theta_q(B_{\rm first})=\xi}
  =\frac13\sum_{I,J}w_{I,J}
    +O\big(M^{o(1)}\sqrt q\,\|u\|_2\|v\|_2\big)
\]
for each cube root of unity \(\xi\), where \(w_{I,J}=u_I\bar v_J\) times the covered filters (absorb the stated Fourier–Stieltjes norm). This is a genuine signed equidistribution upper on every heavy bin, tested at the same exact t and true alpha phases. It is not an estimate for conditional data-dependent pair masks: selecting only \(\theta_q(B)=1\) already breaks cancellation when an unweighted full bin is much larger than \(\sqrt q\). The second nontrivial order-three character obeys the identical upper.

## 4. Threshold and the unresolved power

Unweighted one-bin cancellation needs \(b_{\rm bin}\gg M^{o(1)}\sqrt q\); the honest unrestricted global tally via \(\sum b_{\rm bin}\ll M^{o(1)}Q n^4\) only gives \(M^{o(1)}Q^{3/2}n^4\), too large when \(Q\gtrsim n\) and the desired excess exponent is small. In particular the already forced common-q rooted strip can lie below this threshold. Using the whole two-column face character by the two-coordinate tensor product alone gives operator norm \(\asymp q\) at best, also too large. On a true common bank of three columns, the [self three-face character product](support-common-q-fermat-triangle.md) **does** reduce to the first-column operator here, but the existing three-column source is not proved rich enough in one joint bank.

A small switched component without global score injection requires paying the largest true ratio fibre or its weighted quadratic mass. The matched-alias hereditary saving by itself does not pay the additional \(\sqrt q\) factor at that scale. There is currently also no unconditional lower of one particular nontrivial elliptic character from the original positive chord covariance. Neither structural step may be silently inferred from the above mean.

[Regression](../experiments/support-fermat-mellin-mask.py) verifies the factorization over seven complete inert groups and checks the numerical singular values and counting normalization. It tests the algebra, not the general square-root theorem.

## 5. A positive alias budget for the whole integrated twist

There is an exact version that does not assume global score injection at the particular switched component. Fix two labels \(p,q\), nonzero \(q\)-score bins \(s,z\) with \(s\ne z\), and consider actual records \(I=(a_I,b_I)\) of ordered nonzero physical chords, with \(a_I\equiv b_I\bmod p\) and respective \(q\)-scores \(s,z\). Exact scores and physical chords are distinguished: each distinct actual lift is counted with its own nonnegative record weight
\[
 \psi_I=\frac{1}{H_{p,a_I}\sqrt{H_{q,s}H_{q,z}}}
\]
or any nonnegative separable restrictions of these fixed weights. Put \(A_I=a_I-b_I\) for its exact native level and \(r_I\) for the first chord ratio modulo \(q\). For fixed \((s,z)\) define
\[
 V_r(\alpha)=\sum_{I:r_I=r}\psi_I e(\alpha A_I).
\]
The physical Mellin kernel \(K_\theta(r,k)\) of §1 acts on this vector. The integral of its quadratic pairing is precisely the original weighted one-axis twisted trace: it counts **only** pairs with \(A_I=A_J\), keeping the original \(p,q\) marks and all four actual scores. Its absolute value is at most
\[
 2\sqrt q \int\sum_r|V_r(\alpha)|^2\,d\alpha.
\]
The latter integral is exactly the positive weighted original trace with the equality \(r_I=r_J\) on its first slot. In the same nonzero \(q\)-score bin this equality gives both paired first-chord raw endpoint congruences at \(q\), even when there is no global injection. Thus in the four-by-four exact atom the two disjoint nonzero same-role score differences are both divisible by \(q\), unless an actual zero chord causes a separately deterministic alias. This gives a **physical** quantity to estimate, rather than a maximum residue-fibre loss. Positive row weights or a scalar high-band Fourier multiplier on the switched exact difference can be inserted, taking the same positive alias budget and its Fourier total variation. For instance the \(p\)-offdiagonal restriction subtracts the direct sum of the same-\(p\)-row pairs; the corresponding positive integrals summed over the \(p\)-rows are at most the unrestricted positive alias integral. Finite separated feature masks can be handled with the same block projections and Cauchy–Schwarz. This excerpt does not claim a bound for arbitrary pairwise selectors that see the tag itself.

If \(q\)-scores are globally injective, this alias level fixes the entire first physical chord, and exact equality fixes the second exact score; its lifts cost \(D_M\). The total across typical switched \(q\) still pays the freely repeated exact \(u=0\) term, giving precisely the \(Q^{3/2} n^4\) scale. For a small switched component, the old [hereditary paired-divisor cut](hereditary-scalar-gcd-pruning.md) does apply to the nonzero paired physical aliases when the original root rows are cool. Its available power \(n^{-\sigma\kappa/4}\), however, does not by itself pay \(q^{1/2}\) when \(\sigma\le \log_n q\). A stronger original alias estimate or a trace with the exact diagonal already annihilated is needed to use this inequality at the target scale.
