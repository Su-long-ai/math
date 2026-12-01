# Two physical boundary values pay a whole rational shape component: complete explicit CM family

**All** actual six-root records sharing a member of the explicit even CM nonic family are O_η(M^η n³). No density lower bound on n, no native matching mark, no bounded Mordell–Weil rank, and no estimate on the size of an individual chart's coefficients beyond the established finite-incidence height are needed. In particular this supersedes the density restriction in the [degree-sixteen pencil theorem](cm-nonic-degree-sixteen-and-sparse-anchors.md) for that family's count. That paper's independent geometric S₁₆ result remains valid. The argument is not a proof for arbitrary six-root records, for all genuine nonic families, or for the scalar eighth moment.

The main reason is arithmetic, not monodromy: two conjugate boundary parameters constrain a **full integer divisor**, including its multiplicities, using just the physical first two roots. This is stronger than the earlier [three forbidden branch places](rational-quotient-forbidden-branch-cubics.md) criterion, which only constrained valuations modulo three but applies to other kinds of places.

## 1. An elementary sharp divisor in the explicit family

Write s=x+y, t=x−y and take s≠0, so k=t/s and h=z³/s³. If s=0 the first endpoint pair has only O(n) choices, hence O(n²) first triples. Use the existing nonzero-score, noncancellation conventions for the partner bound; zero or cancelling configurations are already paid separately in the full sixth count. By the [explicit family parametrization](triple-boundary-nonic-forces-actual-evenness.md) and generic injectivity of its rational shape quotient, a nonexceptional actual rational chart has r=a/b in lowest terms, b>0, and Q(r,k,h)=0, where Q is the primitive integer degree-16 eliminant in the [exact certificate](../experiments/cm_nonic_degree_sixteen_certificate.py). If a geometric chart is not rational or an actual projected point is exceptional for descent, apply the established finite-incidence/intersection exceptions first, not rationality of arbitrary geometric points. Any finite list of exceptional shape values uses the previous fixed shape/cubeclass cut.

For the sign convention of the computed Q there are two polynomial identities in Z[k,h][r], the first up to multiplying Q by −1:
     
    Q mod (r²+2r+3) = −2592(2r+3),
    coefficient of h³ = −64(r−1)^4(r²−2r−1)^3(r²+2r+3)^3.

Every monomial r^i k^j h^l in Q has j+3l≤9. Let D₀=a²+2ab+3b². At every p|D₀ the integer b is a p-adic unit, so r belongs to Z_p and v_p(r²+2r+3)=v_p(D₀). In the first identity the quotient by the monic r²+2r+3 is integral over Z[k,h] and does not increase j+3l. Evaluating at true integer x,y,z after multiplying by s⁹ therefore shows in Z_p that r²+2r+3 divides 2592s⁹(2r+3). Multiplying by −2r−1 and using
     
    (2r+3)(−2r−1)=9−4(r²+2r+3)
     
gives, **including the full valuations at 2 and 3**,
     
    a²+2ab+3b² divides 23328 s⁹.                                    (1)

This is not just a radical or S-unit restriction. For each fixed nonzero s there are O_η(M^η) possible positive integers D₀. For each such D₀ the equation (a+b)²+2b²=D₀ has divisor-many integral solutions: a+b+b√−2 has norm D₀, its ideal divides the principal ideal (D₀) in the fixed quadratic field, and the units are ±1. In a fixed number field the number of ideal divisors of (D₀) is D₀^o(1). Thus each fixed actual anchor pair has O_η(M^η) possible parameters r. For each allowable rational r≠1 the displayed coefficient of h³ is nonzero; indeed neither of its quadratic factors has a rational root. There are at most three h, hence boundedly many integer third roots z. Therefore only O_η(M^η n²) genuine first triples occur, at all densities.

The number of admissible partners at any one nonzero fixed cubic score is O_η(M^η n): expose one actual root, then solve the remaining two-cube sum by the divisor argument when it is nonzero. If the other two signed roots cancel and the score is a single cube, use the previous paid cubeclass/cancellation cut, not a spurious divisor bound at zero. These estimates give total O_η(M^η n³). For the known noncube example (x,y,z)=(−3,−13,4), s=−16, r=−2 and D₀=3 as required.

## 2. A version that needs no explicit eliminant or special quadratic norm

Consider any one component in the previously reduced genuine nonic locus whose projected shape quotient is a rational curve over Q (fix its P¹ coordinate once, not per score). Map the quotient to the projective space of degree-nine plane equations of its projected image curves, taking the normalized projective completion of the parameter. The map extends by properness and is represented in primitive homogeneous parameter coordinates [U:V] by a fixed degree-d coefficient vector of forms without a common geometric zero. Its value is the Chow equation with multiplicities, including at boundary parameters. All of this concerns the same fixed family in characteristic zero. Actual parameters have polynomial height after removal of the established finite selection exceptions; over Q, take U,V coprime integers, not both zero.

Assume the projected divisor at each of **two distinct geometric parameter places** is the single line s=X+Y=0 with multiplicity nine. They may be conjugate. They need not be known to ramify in the Kummer cover. More generally the lines can differ if both are physical linear forms in the same two exposed coordinates X,Y; discard the zero loci of these forms, each O(n) anchor pairs. Choose one fixed number field K splitting the two places; all constants and displayed coefficients may be made integral once and for all. Let ℓ_i(U,V) cut out place i and m_i be a nonvanishing companion linear form there, independent of ℓ_i. With s_i the exposed physical linear form, the family polynomial at true integers satisfies an identity
     
    Ψ(U,V;X,Y,Z) = c_i m_i(U,V)^d s_i(X,Y)^9
                      + ℓ_i(U,V) Θ_i(U,V;X,Y,Z)
     
up to a fixed constant denominator, for i=1,2, with c_i nonzero. Indeed the difference vanishes identically at that point of P¹ in every plane coordinate, so its homogeneous coefficients are all divisible by ℓ_i over K. For a primitive integer pair (U,V), at every prime ideal of K the minimum of the ℓ_i- and m_i-valuations is bounded by the valuation of their fixed determinant after denominators are cleared, by the two adjugate identities and primitivity. Evaluating Ψ=0 for the actual triple then gives ideal divisibility
     
    (ℓ_i(U,V)) divides (C s_i(x,y)^9)
     
for a single nonzero fixed algebraic integer C and all actual nonzero base values, with the divisibility of ideals understood in the element valuation direction. At primes where both forms meet, if v(ℓ_i)>v(det) then v(m_i)≤v(det); otherwise the ℓ_i exponent was already bounded. This supplies bounded contributions, not just a finite exceptional prime set with uncontrolled multiplicities.

For fixed x,y the two ideals therefore have at most M^o(1) choices. Their element generators of the permitted polynomial height also have only M^o(1) possibilities: if one actual generator exists use it as a representative; the ratio to any other actual generator is a unit of logarithmic height O(log M), and Dirichlet's unit lattice has O_K((1+log M)^[K:Q]) points in that box. Fixed field degree and polynomial coefficient/parameter heights are essential here. The two actual linear forms ℓ_i(U,V) determine [U:V] by independence. Hence there are O_η(M^η) possible shapes per anchor. For each good shape its geometrically integral plane nonic has no line component, so imposing the projective slope of the anchor gives at most nine choices of the third coordinate. The O(n²) first-triple bound with an M^η allowance and the preceding partner estimate prove the same sixth-scale payment.

A concrete sufficient shape test at a Kummer-fixed value is that its projective cubic on the normalized Fermat surface is **exactly s³**, not merely that its s³ coefficient is nonzero. The norm under the finite triple projection has projected Chow equation s⁹. A possible fixed shape s³−4T³ projects instead to (s³−4(X³+Y³+Z³))³; this depends on the unexposed third root, so it does not give the same divisor of the anchor by this argument. The known cases of leading drop, general varying-j curves, and a single rational s³ point do not automatically provide the required pair of distinct places.

Thus the arithmetic question in this part of the remaining geometric frontier is whether another component has two full physical-line limits, not whether its slice permutations have an ever larger degree. The unrestricted native signed mixing and main theorem remain open.
