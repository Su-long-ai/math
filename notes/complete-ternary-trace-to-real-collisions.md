# A complete ternary trace that controls genuine signed real collisions

There are two separate conclusions: (i) all joint cubic/ordinary ternary levels admit nonsingular complete modular solutions, so a plain local-solvability sieve sees no generic sparsity; (ii) their centred **number** of lifts supplies a bounded signed trace with a strong operator norm for two genuine pair banks. Its signed real-torus insertion at primes p≈n is bounded at the true scalar fifth scale. This does not imply a bound on the unweighted eighth moment, or a square-root cancellation for an arbitrary sign-dependent pair-of-banks selector.

Let P(x)=x³+kx with k integral, and fix p≥11. Work in F_p unless stated otherwise. Put
     
    N_p(s,v)=#{(x,y,z): x+y+z=s, P(x)+P(y)+P(z)=v}.

## 1. All local joint levels occur, even at higher prime powers

For U=x+y, V=x+z, W=y+z, the linear change is invertible since p≠2. With S=2s and C=(P(s)−v)/3, the fibre becomes
     
    U+V+W=S,    UVW=C.
     
This is the exact Newton identity; the linear term k cancels correctly. If C=0, choose U=0 and V,W≠0 with V+W=S, giving a smooth affine point on the union of three lines. Its total affine count is exactly 3p−3+1_{S=0} by inclusion-exclusion.

If C≠0, the projective closure of UV(S−U−V)=C is geometrically integral. Indeed a vertical line cannot divide the equation (if U=0 it would force C=0, otherwise the quadratic coefficient in V is nonzero). For a nonvertical line V=aU+b the leading coefficient first forces a=0 or a=−1; if a=0 the remaining U² coefficient forces b=0, while if a=−1 the same coefficient forces b=S, both incompatible with C≠0. A reducible plane cubic would have some line component after base extension. Its three points at infinity are smooth (the cubic homogeneous part is the product of three distinct linear forms, so its restricted gradient is nonzero there). In the finite plane, U,V≠0 and the two derivatives vanish only at U=V=S/3. Thus the curve is smooth except at C=(S/3)³, S≠0. In that exception the Hessian determinant is 3(S/3)²≠0, so there is one ordinary rational node. The lines through the node give exactly one rational third intersection each, except for at most two tangent directions and at most three lines whose third intersection is at infinity. Conversely each nonsingular rational point determines its line through the node. Thus there are p+O(1) affine points there, and a nonsingular affine point at p≥11. In the smooth case the classical Hasse theorem gives ≥p+1−2√p−3>0 affine points (there is a rational point at infinity).

In original (x,y,z) coordinates the Jacobian of (Σx,ΣP(x)) has rank two at each selected simple point: restriction of the second equation to the affine first plane has nonzero differential. Fixing the third coordinate corresponding to a unit two-variable minor, the two-variable Hensel step lifts that point to any prescribed p-adic precision for the outputs, keeping the two congruences exactly. CRT gives the same joint surjectivity for all moduli supported on p≥11. This also applies to signed triples by substituting ±x into the odd P. For any fixed integral cubic, an invertible affine change and independent shear on the two output labels reduce to the same statement outside the leading-scale primes and 2,3. Arbitrarily restricting the actual root support to A is not part of this surjectivity claim. It specifically rules out a detector which is positive on ordinary-plus-cubic joint levels merely because they admit some complete modular roots: every input pair admits them.

## 2. The signed trace and its complete spectrum

Define on F_p²
     
    K_p(s,v)=p^(-1/2)[N_p(s,v)−p−2p·1_{v=P(s)}+2].
     
The singular three-line contribution v=P(s) is important: deleting only the mean p otherwise leaves size ≍√p on that locus. From §1, |K_p|≪1 uniformly, including the ordinary node. Its mean is *exactly* zero because Σ_{s,v}N_p(s,v)=p³ and the graph v=P(s) contains exactly p points. Put
     
    S_p(a,b)=Σ_(x mod p) e_p(a x+b P(x)).
     
For the unnormalized Fourier transform, at every (a,b)≠(0,0) (with a uniform choice of sign convention)
     
    K̂_p(a,b)=p^(-1/2) (S_p(a,b)³−2p S_p(a,b)).               (1)
     
This is exact, by independent expansion of the three variables and by the graph correction. When b=0 and a≠0 both terms are zero. When b≠0 the [complete additive Weil bound](https://arxiv.org/abs/2211.08452) gives |S_p(a,b)|≤2√p since the phase is a degree-three polynomial in characteristic >3. In particular the counting ℓ² convolution norm of K_p on F_p² is ≤12p. Translations, coordinate invertible affine maps and reflection do not change that bound. Formula (1) is stronger than an individual modulus cancellation for each fixed input value and includes all auxiliary additive frequencies.

## 3. Lift to the real torus with arbitrary true within-bank weights

Let A⊂[1,M] be the actual root input, |A|=n. For each residue a let m_a=|A∩(a+p Z)| and R_p=Σ_a m_a². For one true bank of ordered pairs (x,y) chosen from any A-root role masks, use its actual joint label J(x,y)=(ε₁x+ε₂y,ε₁P(x)+ε₂P(y)), ε_i∈{1,−1}, and any complex weights of modulus ≤1 **inside each pair**. Thus this does not require those two endpoint weights to factor. Aggregating after reduction mod p, the squared counting ℓ² norm of its mass is always at most 3R_p². Indeed absorb each sign by reflecting its residue row counts (which preserves R_p). On s≠0 the two equations determine the product xy, hence at most two ordered literal residue pairs. Cauchy gives at most 2(Σ_a m_a²)² upon summing the squared masses of all the contributing literal residue pairs. On s=0 all score labels collapse to (0,0), but the mass of this **single** atom is at most Σ_a m_a m_{−a}≤R_p even with masks. Count that atom just once.

For any two independent such true banks, any fixed affine translation b₀∈F_p², and every real phase α, weight each pair by any exponential of its actual integer joint labels (in particular its true score phase with either sign), retaining within-bank complex weights. The absolute quantity
     
    |Σ_(pairs U,V) weight_U(α) weight_V(α) K_p(J(U)±J(V)+b₀)|
     
is at most C p R_p². This follows by the convolution norm (1) after aggregating true weighted residue labels, whose absolute masses are dominated by the counting profiles. The independence is **between the two banks**; a selector depending on their completed cross tuple cannot be moved into two separate norm factors. The real α is not restricted or averaged in this estimate.

Now multiply by four further genuine one-root phase polynomials in the same real α, with arbitrary individual complex coefficients of modulus ≤1 and any role signs; integrate against a scalar Fourier mode. This imposes a specified exact integer scalar collision on all eight actual roles, with the same trace at the prescribed shifted joint two-bank label. Taking absolute values and Hölder on the four remaining factors costs O(M^η n²), by their ordinary scalar fourth moment (factor a true nonzero cubic difference, and handle the n equal-score diagonal). Therefore the signed eighth-scale insertion has absolute upper
     
    O(M^η p R_p² n²).                                      (2)

This is an actual continuous-phase exact equality, not modulo-p orthogonality promoted to exact equality. At polynomially growing n, for a full-order band p≈n there are only O(M^η n^(1−η₁)) exceptions to R_p≤2n^(1+η₁) (any fixed η₁>0, with η small). Indeed Σ_{p≈n}(R_p−n)≪M^η n² by attaching primes to each actual nonzero ordinary difference. On all other p, (2) gives O(M^η n⁵) after selecting intermediate exponents. This is on the original **same A**, with no individual input trimmed. For a general p-scale the common easy estimate is ≪M^η (p n⁴+n⁶/p) on the corresponding typical primes, minimized at p≈n.

One may simultaneously retain any fixed number of genuine interval windows on the joint integer sum/shift of the two pair labels (or a translate of those windows dissipated cyclically at polynomial height): write each indicator as a finite Fourier series on a large enough auxiliary cyclic group. Its normalized Fourier coefficients have ℓ¹ norm O(log(2M)) by the geometric series bound on a consecutive interval. Conjugation, mode shift and multiplying pair weights by separate unit phases do not alter the bound. The joint label linear form and its interval must be chosen before seeing both pairs; they may depend on p or on independently pinned parameters, but do not grant an unpriced sum over large arbitrary menus. If applying to progressions, impose the congruence by periodic Fourier averaging (ℓ¹=1) and a window on the reconstructed integer range by the same interval argument. This permits arbitrarily translated occupied scalar-sum windows without assuming any smoothed density estimate or treating the phase as near coherent.

**Scope.** K_p has both signs. Without a new reason that true excessive collisions correlate with this centred lift count, (2) cannot bound their total count. Replacing K_p by its absolute value or by an arbitrary independent detector on the fully assembled tuple is not justified. In particular the all-soluble result in §1 forbids using the plain pair of local outputs as a support hole. Nor does (2) pay the smaller post-lock benchmark simply because it hits n⁵ on the original measure.
