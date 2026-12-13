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
