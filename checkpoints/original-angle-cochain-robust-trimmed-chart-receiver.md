# Robust cochain coordinates and a sublogarithmic-angle-chart receiver

These are conditional inverse/receiver statements for a **genuine angle section** b:T→[0,1) with R b(t)≡t mod 1 and R=n^(2+o(1)). A small cocycle palette by itself does not imply the needed coordinate volume. See original-angle-section-cochain-rank-and-jump-tests.md for explicit failure of the untrimmed hull.

## 1. Exact majority correction and concentration barriers

If a measurable h:T→G into a Euclidean group or a circle satisfies h(x)+h(y)=h(x+y) on at least 1−ε of independent Haar pairs, ε<1/6, it equals a measurable homomorphism on at least 1−ε/(1−2ε) of T. For fixed x put D_x(y)=h(x+y)−h(y). The two uniform test pairs (x+y,z) and (y,z) show that D_x(y)=D_x(y+z) except on probability ≤2ε. Since y and y+z are independent, the law of D_x has a unique majority atom h_*(x) of mass at least 1−2ε. This modal map is measurable (use fixed coordinates and median when Euclidean, or small nested arcs for a circle). The exact equation D_{x+x'}(y)=D_x(x'+y)+D_{x'}(y) and the three simultaneous majority events give a homomorphism. If h(x)≠h_*(x), the original equation fails with conditional probability at least 1−2ε.

For an exact vector cocycle lift A as in the previous note, let W be a linear subspace spanned by palette vectors. If c lies in W with probability ≥1−ε, apply the lemma to A mod W. A measurable circle-to-Euclidean homomorphism vanishes. Thus A(t) lies exactly in W on ≥1−ε/(1−2ε) of the circle, and the winding v lies in W as well: otherwise each lattice translate meets the line tv in at most one t. This is a genuine trimming conclusion. It does not estimate the volume in W.

For any integer q>1, put h(t)=R b(t) mod q in the circle R/qZ. Its reduction mod 1 is t. If one residue a of c dominated above 5/6, h−a would nearly be a homomorphism, but h_* must have the form qjt. Agreement on a positive measure subset would imply qj=1, impossible. In fact for each a the probability is at most 3/4 by the [Christ–Iliopoulou Riesz–Sobolev inequality](https://arxiv.org/abs/1808.08368): the set B={h(t)} is a full section of reduction mod 1, normalized Haar measure 1/q, and the probability is q² times the convolution integral of (B,B,B+a). Equal intervals of length 1/q≤1/2 attain 3/4. Their Theorem 16.1 is relative at small common measure; an atom near 3/4 forces B close in relative measure to a rank-one Bohr set. In the case q=R this is the original angle section, ruled out in the near-six setup by §3 below.

## 2. Robust coordinate repair with bounded good identities

Let h:T→R/qZ be measurable with h(t) mod 1=κt mod 1, κ integer. Let φ be an integer readout on Z^r. On some bad pairs, of probability at most ε, allow arbitrary errors. On the good pairs suppose there is a measurable integer label z(x,y) of bounded ℓ¹ norm ≤L with δh(x,y)=φ·z(x,y) mod q. Define labels of norm ≤L arbitrarily on bad pairs. Assume that on all but O(ε) of triples the *vector* four-term cocycle relation is exact. A sufficient condition is a true chart of good residues whose four-term identities hold in the address lattice; imposing just the frequent relation events is another possible way of meeting the hypothesis. Agreement of φ-readings modulo q is not on its own a proof of vector identities.

Set A(x)=E_y z(x,y); then E_{x,y}||δA−z||₁≪Lε by integrating the cocycle error. Suppose rLε is smaller than a sufficiently small absolute constant. As below there are ℓ∈Z^r and u∈Z with

    φ·ℓ+qu=κ,

and on a set of measure ≥1−O(rLε), there is w(t)∈Z^r such that

    h(t) ≡ κt+φ·w(t) (mod q),
    tℓ+w(t) ∈ conv(range(z))+[-1/2,1/2]^r.                        (1)

Proof. For a unit-modulus function U, the identity
    E_{x,y} U(x)U(y)overline(U(x+y))
        =Σ_m |Û(m)|² Û(m)
shows that real defect O(δ) gives L²-distance O(√δ) to one integer character. Apply this to U_i=e(A_i), obtaining characters e(ℓ_i t) with sum of squared errors O(Lε). Let
    A(t)−tℓ=w(t)+e_t,     w∈Z^r, e_t∈[-1/2,1/2]^r;
then E||e_t||₁²≪rLε.

For each 1≤j≤q, take ν_j to be a nearest integer vector to jφ/q, and apply the same Fourier test to
    U_j(t)=e((ν_j−jφ/q)·A(t)+j h(t)/q).
Here the scalar multiplier of h is well-defined as a character of R/qZ. After replacing δA by z, the good-pair phase is ν_j·z, an integer. The mean deficit is O(Lε) uniformly, because ν_j−jφ/q has coordinates of modulus ≤1/2. Let e(m_j t) be the recovered character. The exact product U_i U_j / U_{i+j} for i+j≤q is the bounded-coordinate carry character e((ν_i+ν_j−ν_{i+j})·A). Its carry coordinates have modulus at most one. Replacing each factor by its approximating character costs O(√(rLε)); orthogonality proves
    m_i+m_j−m_{i+j}=(ν_i+ν_j−ν_{i+j})·ℓ.
Hence m_j=ν_j·ℓ+ju for a single integer u. Substituting A=tℓ+w+e_t and averaging all j, the integer ν_j·w disappears and the rounded residual contributes O(E||e_t||₁²). Thus for
    W(t)=h(t)−(φ·ℓ+qu)t−φ·w(t) mod q
one has E_{t,j}|e(jW(t)/q)−1|²≪rLε. The finite elementary Dirichlet-kernel estimate
    E_{1≤j≤q}|e(jv/q)−1|² ≫ min(1, |v|_q²)
is uniform (choose the nearest representative |v|≤q/2; use the first fixed fraction of j for |v|≤1 and the geometric sum or a fixed smaller fraction around |v|≈1). Therefore |W(t)|_q<1/4 on measure ≥1−O(rLε). Modulo 1, W(t)=(κ−φ·ℓ−qu)t. A nonzero integer coefficient puts at most half the base points within 1/4 of an integer, a contradiction. Hence the coefficient is zero, and W is integer mod q and consequently exactly zero on that large set. This proves (1).

For instance if c mod q lies in an affine progression a+h_0[0,L] with probability ≥1−ε, gcd(h_0,q)=1 and 2L<q, use h′=k(Rb−a) mod q for k=h_0^(−1) mod q, φ=1 and z those canonical labels in [0,L]. Four good pairs imply the four-term integer identity because its range has size <q. This includes any two dominant residues whose difference is invertible, and gives an explicit one-dimensional staircase on most of the true angles. The original physical readout is recovered after undoing the multiplier.

## 3. A true angular cut-and-project receiver at full sublogarithmic rank

Assume a set of base parameters of measure ≥n^(−o(1)) gives genuine bright θ=b(t), |F(θ)|≥n^(1−o(1)), and has a chart
    Rθ ≡ t+φ·z (mod R),       z∈Z^r,       tℓ+z in K,
    φ·ℓ+Ru=1,
with r=o(log n). Suppose K is covered by n^o unit lattice boxes. No bound on the size of the integer winding vector ℓ is needed. Then the chart is impossible for a fixed integral cubic f, polynomial root height, and n actual roots.

Fix a box z_0+[0,1)^r. Its associated angle agrees, on any parameters using that box, with the formula
    θ(t)=u t + R^(-1) φ·(z_0+{ℓt}).
Split the parameters into the 2^r parities of floor(ℓ_i t). On each parity write {ℓ_i t}=2v_i−1/2 where v_i={ℓ_i t/2+c_i}∈[1/4,3/4], with c_i=±1/4 chosen by parity. On that entire parity set use a fixed nonnegative C∞ bump χ with value 1 on [1/4,3/4], supported inside (0,1), of order-two Gevrey class. It may be constructed by convolving the indicator of a slightly larger subinterval with a normalized translate of exp(−1/(s(1−s))) supported on a still smaller interval. The latter has derivatives bounded by C^(j+1)(j!)²: apply complex Cauchy estimates on disks of radius c times the distance to the closer endpoint and optimize powers of that distance against exponential decay; on interior subintervals ordinary analytic bounds suffice. Integration by parts optimized in j gives a Fourier bound C exp(−c√|k−ω|) for χ(s)e(ωs), uniformly in real ω.

Extend the nonnegative weighted |F|² integration to 0≤t≤2 using the formula with 2v_i−1/2; it agrees on the original parity. For a true gap h=f(x)−f(y), Fourier terms have frequency k·ℓ+2 h u, and their integral is zero unless that is zero. The total coefficient mass with Σ_i√|k_i−2hφ_i/R|>C_1 log n is O(n^(−A)) for arbitrary fixed A with C_1 large: remove an exponential factor for this total and then sum the remaining coordinate decay, costing at most C_2^r.

For retained terms put v=R k−2h φ. Then
    ℓ·v=−2h,      v≡(ℓ·v)φ mod R.
The latter congruence restricts v mod R to the single cyclic line generated by φ (of size R since φ·ℓ≡1). Also require ℓ·v even. Let b_i=1+floor √|k_i−2hφ_i/R|. There are at most binom(O(log n)+r,r)=n^o such integer budget vectors. Each gives the symmetric convex box |v_i|≤R b_i², restricted to the above full-rank lattice, with at most
    R ∏(2b_i²+1) ≤ R exp(O(r log(2+log n/r)))= n^(2+o(1))
addresses. The true integer readout is −ℓ·v/2. Thus under a fixed y the supported x have f(x) in a union of n^o genuine convex progressions of rank r and address size n^(2+o(1)), translated by f(y). The sharp sublog-rank cubic occupancy bound, applicable without a height bound on the strides, caps the number of these x by n^(2/3+o(1)). Their contributions to the actual integral are bounded trivially by a constant per pair; any h outside the union only has the small discarded Fourier tail.

Summing over actual y and the n^o choices of box and parity bounds the normalized square amplitude on the chart by n^(5/3+o(1)). On the original bright base set it was n^(2−o(1)), contradiction. In particular a rank-one angular Bohr comb of normalized width n^(−2+o(1)) cannot contain a positive fraction of a genuine near-six bright section (the same conclusion also follows via true cubic congruence fibres when the width is exactly 1/R).

The unchecked supply is precisely a trimmed, economical chart satisfying (1) with q=R, κ=1, sublog rank and n^o unit boxes on ≥n^−o base mass. The robust repair proves that once its coordinate palette and high-probability four-term identities are supplied, tiny misses do not force a q-dependent loss. It does not derive that palette chart from an arbitrary subpower list of true cocycle values.

## 4. A fixed-probability obstruction to trivial relation events

Suppose the four-label cocycle identity is merely equality of multisets of two *actual labels* on its two sides with probability ≥1−ε, for ε a sufficiently small absolute constant. Lift each actual label to its own unit vector. Then A(t)=(a_s(t)) is the probability vector of c(t,u) for uniform u, and Σ_s a_s(t)=1. The mean \(\ell^1\) error E||δA−z||₁ is O(ε). For **every** subset J of the labels the scalar e(Σ_{s∈J} a_s(t)) has complex BLR error O(ε), uniformly in |J|. Its recovered integer frequency m_J is additive on disjoint subsets by the product identity and orthogonality (only three O(√ε) errors at each identity). Consequently m_J=Σ_{s∈J}ℓ_s for singleton frequencies, and Σℓ_s=0.

If ℓ_s=0 for all s, average over a random subset J:
    E_J e(Σ_{s∈J} a_s(t)) = −∏_s cos(π a_s(t)).
Its real part differs from 1 by at least c(1−max_s a_s(t))². Indeed if every a_s≤1/2 it is nonpositive; otherwise remove the unique negative cosine and bound the product by cos(π(1−max a_s)). Thus the conditional law of c(t,u) is near a mode in average total mass, losing O(√ε). By symmetry of c, the modes at independent t,u then agree except on O(√ε) probability. The global cocycle is near a single actual label, contrary to the Riesz–Sobolev 3/4 bound (or the elementary 5/6 bound).

For nonzero ℓ_s, the Fourier estimate implies E a_s≥1/2−O(ε^(1/3)): a_s(t) agrees with the fractional part of ℓ_s t up to a circular error; discard a small interval at its endpoints and use the squared character error for the remainder. The exact sum of all a_s is one, so at most two ℓ_s are nonzero, and Σℓ_s=0 and the preceding exclusion force exactly two. Their actual cocycle labels carry mass ≥1−O(ε^(1/3)). If their difference is noninvertible mod R, reduction modulo a common prime puts nearly all mass on one residue, impossible. Otherwise apply the robust two-atom inverse of §2 and the genuine chart exclusion of §3. Thus a bright near-six angle section must contain a **fixed positive probability of genuinely nontrivial two-sum label relations** on Haar triples. The proof has no loss depending on the total palette cardinality. This gives a quantitative obstruction to ignoring all such relations as rare; it does not organize the frequently used relations into a small box.

## 5. The fixed-exponent quotient of an exact lifted cochain

In any exact lattice cochain A(t)=tv+w(t), w(t)∈Λ, reduce w modulo pΛ for a fixed integer p≥2. Its defect lies in the projection of the union of the original vector palette and one translate by v (the floor-t+s carry). Let Γ_p be its graph in T×(Λ/pΛ), with product of Haar on T and counting on the finite lattice quotient. The scalar p·Γ_p is T×{0}, since multiplication by p is onto the circle. Therefore
    T×range(w mod pΛ) = Γ_p + p·Γ_p ⊂ (p+1)Γ_p.
Each base point of the last set has at most the p-fold defect palette's size many values. In particular
    |range(w mod pΛ)|≤(2K)^p = n^o
for fixed p and fixed-fold subpower K. Hence one can retain subpower base mass in one genuine lattice coset and divide that coset modulus by p. This is not directly iterable without loss: the retained base domain is not full, and using growing p instead requires the genuine growing defect fold.


## 6. Robust sparse coordinates of arbitrary formal rank

One can avoid a formal rank cost if the good lifts \(z\) lie in
\(\{0,1\}^{K}\) with Hamming weight at most a fixed \(L\), with
\(K=n^{o(1)}\), and the same high-probability true four-term identities
hold. This is a conditional alternative to the small-box chart, not an
assertion that any true palette admits such sparse labels.

The projection coordinate BLR test for every subset has error \(O_L(\epsilon)\), independently of \(K\); the recovered frequency for a subset is exactly the sum of its singleton frequencies by multiplicativity on disjoint subsets. A signed subset is handled by one positive and one negative subset. Thus the rounded carry in §2 costs only \(O_L(\sqrt\epsilon)\), not \(O(\sqrt{K\epsilon})\). Each coordinate with nonzero winding has mean at least \(1/2-O_L(\epsilon^{1/3})\) as in §4. Since the coordinate sum of \(A\) is at most \(L\), there are \(O(L)\) nonzero winding coordinates.

For clarity the simultaneous scalar rounding of the other coordinates has a dimension-free estimate. For a vector \(a\) of the zero-winding coordinates, \(0\le a_i\le1,\ \sum a_i\le L\), draw independent Bernoulli subset indicators \(\nu_i\) with parameter \(p_L>0\) sufficiently small depending only on \(L\). Write
\[
J(a)=\mathbb E_\nu |e(\nu\cdot a)-1|^2,\qquad
\mathbb E_\nu e(\nu\cdot a)=\prod_i(1-p_L+p_Le(a_i)).
\]
Taking absolute values in the last product gives \(\sum_i d(a_i,\mathbb Z)^2\ll_L J(a)\): use
\(|1-p+pe(a)|^2=1-4p(1-p)\sin^2(\pi a)\) and \(\sum_i\sin^2(\pi a_i)\ll L\). Also its argument in the branch near zero equals \(p_L\sum_i\sin(2\pi a_i)+O_L(\sum_i d(a_i,\mathbb Z)^2)\), by expansion of the logarithms, with no wrap since \(p_L L\) is small. When \(J(a)\) is small the argument has modulus \(O(\sqrt{J(a)})\). There are at most \(2L\) coordinates above \(1/2\), whose total distances from 1 are \(O_L(\sqrt{J(a)})\) by Cauchy. For the remaining coordinates, \(\sin(2\pi a_i)\gg a_i\) on \(0\le a_i\le1/4\), while the mass with \(1/4<a_i\le1/2\) is bounded by four times their sum of squares. Therefore \(\sum_i d(a_i,\mathbb Z)\ll_L\sqrt{J(a)}\), including large \(J(a)\) by the bound \(\sum a_i\le L\). Averaging \(J(A_{\rm zero}(t))=O_L(\epsilon)\) uses the subset Fourier tests. Together with the \(O(L)\) active coordinates this gives \(E\|e_t\|_1=O_L(\sqrt{\epsilon})\) in the nearest-integer rounding from §2.

In the rounded-\(j\) argument, the integrated squared phase error from multiplying by the bounded-coefficient \((\nu_j-j\phi/q)\cdot e_t\) is bounded by \(O(E\|e_t\|_1)=O_L(\sqrt\epsilon)\), uniformly in \(j\). Thus the full average still gives exact physical-deck recovery on \(1-O_L(\sqrt\epsilon)\) mass after identifying the winding grade. On a nearly full subset the zero-coordinate rounded offsets are binary and have at most \(L\) ones: their integer sum is at most \(L+\|e_t\|_1<L+1\). Hence there are only \(\binom{K+L}{L}=n^{o(1)}\) possible offsets there. Fix one taking subpower mass. The remaining \(O(L)\) coordinates supply a bounded box, and the fixed offsets only add a fixed angular translate to the receiver of §3 (which does not affect cubic occupancy). Consequently any such near-six bright section is excluded for a sufficiently small error depending only on \(L\), independently of the formal rank \(K\). A sparse lift of this kind still needs to be supplied by the genuine relation network.
