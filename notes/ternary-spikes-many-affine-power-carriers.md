# Many different affine powers can carry true heavy ternary scores

This is a deterministic original-scale positive cut on the actual heavy ternary self-translation graph. It controls genuinely non-single-polynomial families, permits power-many different scales and centers, and is uniform in A. It does not assert that unrestricted heavy scores fall into any such family.

Let P be a fixed cubic on a strictly monotone positive depressed tail of an integer input of height M. Write B=P(A), n=|A|, r=1_B*1_B*1_B. Nonzero signed differences of B have divisor-sized multiplicities D(h), and nonnegative two-score collisions have divisor-sized multiplicities; these follow from actual gap and sum factorizations. Thus r(s)≪ M^η n, Σr=n³ and Σr²≪ M^η n⁴. For any 0≤g≤r, supported on a selected dyadic band r≈U, its actual scalar self-energy satisfies the exact equality
     
    ||g*1_B||²₂ = n Σ_s g(s)² + Σ_(h≠0) D(h) Σ_s g(s)g(s+h).          (1)

The unrestricted eighth energy is T=||r*1_B||²₂. A relative excision of the selected subpopulation from a fixed-power excess is legitimate if (1) is O(M^η n⁵), by Cauchy against the full other side. No stand-alone mixed n⁵ bound is presumed.

## 1. Power-many moving scales and centers are allowed

Fix an integer exponent e≥2. Let S be the union of J arbitrary prescribed carriers of the form
     
    S_i = { c_i+d_i u^e : u in any prescribed set of bounded-height integers },
     
where c_i,d_i are rationals of polynomial height, d_i≠0. Use only their integral values. The constants may depend on e and all fixed height exponents, not on the carriers, J or A. Coefficients and shifts may be chosen depending on A and the whole band, not following an individual completed tuple. Partition S∩supp(g) among the carriers in any deterministic way; write g_i for its true disjoint pieces and w_i=Σ_s g_i(s). For every η>0 one has
     
    ||g*1_B||²₂ ≪ M^η [ n⁵ + n² U² J² + U J Σ_i w_i ].          (2)
     
In particular a single band is paid at the actual fifth scale if U J≲n^(3/2), and the full ternary measure on such a union is paid under J≲sqrt(n) (shrink intermediate η). One can use a fixed finite set of e's and separate the degrees before taking the triangle inequality.

**Uniform same-degree difference bound.** For a pair of carriers and fixed h, their equation is
     
    d_i u^e − d_j v^e = h−c_i+c_j.
     
If the right side is nonzero, there are O(M^η) parameter pairs, even when the scale factors change or are not in distinct power classes. Clear the rational denominators (all still polynomial height) to obtain A u^e − B' v^e=N with A B' N nonzero integers of polynomial height. Multiply by A^(e−1), put X=A u and D=A^(e−1)B', obtaining X^e−D v^e=L where L=A^(e−1)N≠0. Factor T^e−D over Q into distinct monic integral irreducible factors f_j. The corresponding homogeneous values F_j(X,v) are integral and multiply to L, so each is nonzero and takes divisor-many possible signed values. If all factors are linear, two distinct factors suffice to solve for X,v. Otherwise choose an integral root θ of one factor of degree at least two. For each possible nonzero value L_j of F_j the algebraic integer X−θv has norm L_j in the bounded-degree field Q(θ). Every such principal integral ideal divides (L_j), and there are at most τ(|L_j|)^e ideals dividing this fixed rational ideal up to a fixed exponent enlargement (over each rational prime there are at most e ideal primes, with e-bounded ramification). Generators of the same ideal differ by units. All conjugates of X−θv have polynomial height; their absolute values are also bounded below by an inverse polynomial since the integer norm is nonzero. The logs of the conjugate absolute values therefore lie in a box O(log M). There is absolute positive separation between distinct non-torsion log vectors in every number field of degree ≤e: a unit with all logs at most a fixed small constant in absolute value has all conjugates bounded by two, so its monic minimal polynomial belongs to a finite set depending only on e. A unit with every conjugate of modulus one is torsion (Kronecker's elementary lemma, by the same polynomial finiteness for its powers), and torsion orders are bounded in degree ≤e. A packing bound now gives (1+log M)^e choices per ideal, uniformly in the field and discriminant. Since θ is irrational the generator determines X and v. This proves the stated M^η bound without a nonuniform Pell or Thue constant.

In (1) there are at most n² true nonzero h, even with endpoint orientations, and D(h)≪M^η. The normal part for each ordered pair (i,j) therefore costs O(M^η n² U²). There is only one potential zero-norm shift h=c_i−c_j per ordered pair of carriers. Omit it if not an actual nonzero integer h. Without assuming disjoint square classes, this exceptional summand costs at most O(M^η U min(w_i,w_j)), because a prescribed exact translation pairs each label at most once. Hence their total is O(M^η U J Σ w_i). The h=0 term of (1) is already O(M^η n⁵) on the whole input and is not copied J² times. This proves (2). A general rational quadratic of polynomial height is in an affine square carrier by completion of the square, after a rational linear reparametrization of bounded height or clearing its denominator. One must not use this same-degree factorization to claim divisor bounds on inhomogeneous cross-degree elliptic curves.

A more finely weighted form on genuinely different carrier loads is available. With max true coefficient U_i on piece i (independent of h), the nonexceptional off-diagonal from a pair of pieces is
     
    O(M^η min(n² U_i U_j, w_i w_j)),
     
by either the just-proved pointwise norm bound or the sum over all distinct score pairs at divisor cost. The exceptional part is O(M^η min(U_j w_i,U_i w_j)). Thus one can charge the true masses rather than paying J² identical worst cases. No root has to be selected randomly for any of these bounds.

## 2. An actual nonpolynomial carrier: powerful ternary spikes

Every positive powerful number is uniquely a²b³ with b squarefree and a,b≥1. On a band U, every true powerful ternary score with min(a,b)≤n^(3/2)/U is paid by (2): for small b use the J distinct square scales b³; for small a use the J distinct cubic scales a². Allocate their intersection to either disjoint portion, and take triangle in the actual convolution norm. This is one theorem for a varying class, not a statement about a fixed affine image.

At critical M≈n² **all** powerful scores in any dyadic band U≲n^(3/10) are covered. Indeed |s|≪M³ and min(a,b)≤|s|^(1/5)≪n^(6/5), and U n^(6/5)≲n^(3/2). Without criticality the sufficient condition is U M^(3/5)≲n^(3/2). For high U near n, the min(a,b)≤sqrt(n) range remains unconditional. This extends the subpower list in the earlier ternary self-translation note. Higher multiplicity powerful classes in which both parameters are large are not covered automatically. At most polynomially many actual carrier parameters are admitted by these conclusions, not an arbitrary multiplicative image.

## 3. Why nearby primary results do not settle the generic heavy band

* [Wooley, *Sums of three cubes, II*, Theorem 1.2](https://arxiv.org/pdf/1502.01944): the stated sixth bound is a mixed Weyl integral with two classical factors and four **smooth-root** factors. It does not bound same-A self-translations or all arbitrary sparse A by positive enlargement.
* [Heath-Brown, *Sums and differences of three k-th powers*, Theorems 1–2](https://arxiv.org/pdf/0806.4330): the sharp small-value curve cover in Theorem 1 explicitly requires |N|≲B^(3/13). Positive cubic ternary scores at physical root scale B are of order B³. The N-uniform determinant estimates cited in the introduction have exponent 2/sqrt(k)+ε after combining methods, which is >1 for k=3 and is not a terminal n-sized fibre saving at critical n≈sqrt(B).
* [Salberger, *Counting rational points on projective varieties*, abstract and Corollary 0.7](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/plms.12508): the line-free Fermat surface count B^(3/sqrt(3)) times logarithms is an ambient rational-point bound, not a quantitative restriction to an arbitrary sparse Cartesian cube. It neither produces few actual score carriers nor controls shared translation overlaps.
* [Wang, *Sums of cubes and the Ratios Conjectures*, introduction and framework](https://arxiv.org/pdf/2108.03398) explicitly uses automorphy, GRH and, for additional conclusions, Ratios/square-free-sieve assumptions over carefully chosen ambient regions. The function-field analogues are not integer A bounds. [Browning–Wilsch, *Integral points on cubic surfaces: heuristics and numerics*](https://arxiv.org/pdf/2407.16315) studies predictions and computational support, not a sparse-root theorem.
* [Plymesser, *Counting powerful products of consecutive integers*, Theorem 1.1 and formal scope](https://hexagonmath.org/pdf/2611.00602v1) is a provisional source for the specialized h=1 problem, explicitly not independently human reviewed; do not use its exponent as a theorem for arbitrary h=P(x)−P(y). Even its stated O(X^(1/4+η)) at X≈n⁶ would give at best n^(3/2) pairs per h and not pay the U≈n self-energy. The proof above works directly on genuine h for admitted classes and does not assume that preprint.

The generic obstacle is stronger than total multiplicity or any one heavily occupied ternary level: a fixed-power excess forces a high count of translations by **actual** nonzero B-differences of the same heavy S. This note shows that a broad algebraically heterogeneous family of heavy spikes is harmless. It provides no forced carrier characterization for the remaining S.
