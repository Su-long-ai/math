# Exact ten-root moving return and a genuinely marked polarization obstruction

This follows the [larger-level preorientation](support-max-level-two-moving-line-transfer.md). It concerns the still uncontrolled moving-vs-moving pairs in the common-physical-hub branch, after the affine-line deletion. It neither forces arbitrary excessive eighth energy into that branch nor gives a new upper for its heavy return fibres.

## 1. The exact fourth-scale test is a mixed ten-root statistic

Use the same positive marked supplier, preoriented dyadic slice U, true top chord scores a,b1,b2 and shape k_i=b_i−a. Two moving rows with the same actual top and shared physical hub h have first-column scores
    c=ε(P(z)−P(h)), c′=ε(P(z′)−P(h))
for fixed role sign ε, and their other real chord scores are v_i=c+k_i, v′_i=c′+k_i. Assume distinct score rows and all ten nonhub moving vertices mutually private. Then
    d=v_1−v′_1=v_2−v′_2=c−c′=ε(P(z)−P(z′)) ≠ 0.
In particular they give a genuine ten-root configuration, with one true binary difference and two independent true four-root realizations of the same number d.

Write r(d) for the actual nonzero binary difference multiplicity. Let V_d be the original unrestricted four-root count (two nonzero chord scores with difference d), and let V_d^∘ count only internally four-distinct realizations. Denote by B_10^priv the count of the three indicated realizations with all ten physical roots distinct. Orthogonality without the distinctness/zero restrictions gives the (4,4,2) moment
    ∬ |S(α)|⁴ |S(β)|⁴ |S(α+β)|² dα dβ = Σ_d r_full(d) V_full(d)²,
not the entangled (4,4,4) moment. In particular
    B_10^priv ≤ Σ_{d≠0} r(d) (V_d^∘)².
The distinction between V_d and V_d^∘ matters: every d arising from a true nonzero binary difference automatically admits ≫n in V_d by sharing one physical vertex between its two chords, even when there are no four-distinct realizations. This diagonal is not evidence for a large private return count.

For a true ten-root tuple and assigned shared hub h, take at most n choices of h on the actual input; the tuple then determines k_1,k_2. Section 1 of the preorientation note gives at most 2U n^{o(1)} true tops, since V_{k_i}<2U. All nonzero attached prime labels cost n^{o(1)}. Hence any set of original paths each admitting at least L qualified distinct counterparts of this sort has cardinality at most
    n^{1+o(1)} U B_10^priv / L.
This applies also to any restriction on the ten-root tuples, with its restricted B_10^priv. Divide by L only on a class where the respective actual distinct counterpart multiplicity is proved; the growing-strip existence theorem by itself does not say that every original path participates.

The sector V_d^∘≤W has
    B_10^priv(V_d^∘≤W) ≤ W Σ_{d≠0} r(d) V_d^∘ ≤ W E6 ≤ W n^{1+o(1)} sqrt(E8),
using positive actual orthogonality and Cauchy between E4 and E8, with the binary divisor E4≤n^{2+o(1)}. Its path cost is n^{2+o(1)} U W sqrt(E8)/L. Against U E8 n^{-o(1)} with E8≥n^{5+δ}, this is power small if W≤L n^{1/2+δ/2−ξ}, fixed ξ>0. This is a real pruning on private returns and not an asserted upper for the complementary heavy V_d^∘.

An exact refinement identifies the remaining top/hub multiplier more narrowly. Put Λ_U={u≠0: U≤V_u<2U}, u=a−c, so u′=u+d. Given the actual ten-root tuple and u,u′∈Λ_U, the exact other two top scores are b_i=v_i+u: the unknown hub cancels from each. Their true chord lifts cost n^{o(1)}. The remaining h,a=(a_head,a_tail) solve
    P(a_head)−P(a_tail)+ε P(h)=u+ε P(z)=u′+ε P(z′).
Consequently the true multiplicity of top/hub for this tuple is bounded by n^{o(1)} times
    Σ m_ε(u+εP(z)),
where u ranges over Λ_U∩(Λ_U−d) with both v_i+u present as actual nonzero chord scores, and m_ε is the actual ordered signed ternary representation count in the displayed equation. This is a cold-overlap interface, not a proof that the root fibres there are cold. The general factor nU and this sum can be intersected as upper bounds.

## 2. A full three-row marked fixture in the larger-level U=16 slice

The fixture is not an excess family. It tests exact score equalities, all observed prime predicates listed here, and the claim that such conditions alone would force coincidence or vanishing of cubic polarizations.

Take P(x)=x³+6x, top chords (8,57),(33,59),(280,286), shared h=25 and three distinct free hub partners z=(7,80,86). The other two physical columns are
    ((1,2),(81,27),(91,49)),   ((39,110),(50,96),(107,123)).
Each chord is ordered and denotes P(head)−P(tail). The actual horizontal shape is k=(15377,−1256717), the third-face level k_1−k_2=1272094, and u=(-169585,-681680,-805772). The marks are p=(15377,859) on the first two horizontal shifts, r=10427 on the third, and q=(2609,8521,18313) on the three vertical shifts. They are distinct genuine primes and transverse: each p_i divides its own k_i but not other horizontal or vertical shifts; each q_j divides its own u_j and none of the horizontal shifts; r divides only the third horizontal shift and none of the three u_j. The actual source also includes the twelve new vertices in chord pairs
    (6,16)−(55,10), (40,41)−(183,176), (13,156)−(157,190);
these are stationary genuine auxiliary realizations of u_0,u_1,u_2. All 34 underlying positive root values are distinct. At every one of the six primes, nonzero unordered ±P scores are injective on the entire source and P′ likewise is nonzero and injective. Literal convolution gives
    V_{k_1}=V_{k_2}=V_{u_0}=V_{u_1}=V_{u_2}=16.
Not all true physical gaps have asymptotically macroscopic size; neither this nor the padded trace lower are claimed.

For the signed lower four roots y=(x_1,−w_1,−x_2,w_2), and ordered row pair i<j, let v=y_j−y_i. Write A_ij=Σ v_ℓ³, S_ij=Σ v_ℓ, B_ij=Σ y_{i,ℓ} v_ℓ². Ordered as (01,02,12), the triples (S,A,B) are (30,492300,21991), (−12,312942,−158064), (−42,−175158,−97434). All nine numbers are nonzero, and all three |A| are distinct. There is of course the universal telescoping identity S_12=S_02−S_01; the same does not hold for A or B.

## 3. The genuine six-output polarization map has full rank, without moving the top or hub

Keep the top, h, z and all six exact lower binary scores fixed. The six lower chords lie on six independent affine plane cubics P(X)+P(Y)=s (s=−v_2 on the signed second columns). At a given pair (X,Y), use the tangent vector (P′(Y),−P′(X)) in its own two slots. These span the six local tangent dimensions at the fixture. Differentiate the displayed A,S,B in the order
    (A_01,A_02,A_12,S_01,S_02,B_01).
In the six tangent directions the determinant is 278112914612669514156200363871522423360, with residues (8226,347,3520,1706,1744,3634) in the prime order (p_1,p_2,r,q_0,q_1,q_2). All actual tangent gradients are units at those primes. Over characteristic zero the six outputs are algebraically independent in a neighborhood of the marked actual point. Over each marked p, Hensel in the six smooth lower-coordinate charts gives arbitrary nearby six-output lifts, while leaving the six exact scores, all marked root residues and all fixed slots unchanged. This statement is p-adic, not an instruction to treat such lifts as integers.

The geometric obstruction can also be realised densely by rational points with those same prescribed exact scores and local masks. For each of the six genuine plane cubics with nonzero s, the Weierstrass model is
    Y²=X³−72X²−432s²,
    X=12s/(x+y), Y=36s(x−y)/(x+y).
The six seed points are nontorsion. In five cases the x-coordinates of their doubles have denominators (22201,324,5329,4900,13225), ordered by the later five row-major slots; in the first case x(5P)=5356/49. Translating the Weierstrass x by the integer 24 gives a short integral equation, so these noninteger coordinates contradict [Nagell–Lutz integrality](https://doi.org/10.1515/crll.1937.177.238) for a torsion multiple. The group law uses the actual seed points; the numerical calculation is also in the regression.

The real and each of the six p-adic points of a smooth projective elliptic group are compact. Infinitely many multiples of each nontorsion seed return simultaneously near the identity, by compactness (take differences of many multiples in one small neighborhood). Adding the seed gives infinitely many rational points in arbitrarily small prescribed real and p-adic neighborhoods of each seed. Their product is Zariski dense in the sixfold product of the curves. Preserve all distinctness/positive magnitudes and all prime masks by the original neighborhoods. In a sufficiently small real neighborhood no new equalities at the five fixed nonzero marked levels can arise: there are only finitely many four-slot score expressions from the fixed 34 positions, all nonmatches at the seed are separated from the appropriate level. Each k_i always has its one top and three moving four-root realizations; each u_j always has its three top-vs-moving realizations and the static auxiliary one. Each such all-distinct signed quartet supplies four ordered pairs of oriented chords. Thus all five V counts stay exactly 16; the larger-axis interface persists for the rational configurations.

For any one rational choice, clearing all root denominators by D produces literal integral roots for the monic cubic X³+6D²X. All six primes remain units on D, so score and derivative injectivity, transversality, and actual level multiplicities persist under their common score scaling. This conclusion allows polynomial coefficient drift, not a fixed κ=6 family of arbitrarily many integer rows at fixed height. It does not preserve asymptotic primitivity with growing D, and these are still only three rows. The example excludes a universal polynomial identity or a condition coming just from the three actual prime axes and their p-adic depths. It does **not** exclude an arithmetic concentration theorem using a power-size family, macroscopic gaps, long-coordinate primitivity, or the original eighth surplus itself.

[Independent exact regression](../experiments/check_support_moving_polarization_dispersion.py) checks both the actual fixture and the rank/nontorsion certificates.
