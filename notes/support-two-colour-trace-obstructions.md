# Why the one-power gap in the two-colour trace requires cubic input

We use the truly weighted operator and normalizations of [the previous note](support-weighted-two-colour-trace.md). Write the two prime scales as P,Q; they are distinct from the polynomial. The desired bound for the *different-row, different-column* integrated trace summed over both primes is (PQ)^2 n^(-3+o(1)) before the outside factor n^-4. Here are an exact Fourier representation, a sharp obstruction and the first point at which genuine cubic scores differ.

## A. The rational-shift formula, without flattening the row weights

For fixed p,q extend r(v)=0 off the true nonzero chord scores and put
\[
 f(\alpha)=\sum_v r(v)e(v\alpha)/\sqrt{H_{p,v}H_{q,v}}.
\]
For positive integers l,m denote by B_(l,m)(f) the average over k mod l and h mod m of the circle integral of
\[
 f(\alpha)\overline{f(\alpha+k/l)}\,
 \overline{f(\alpha+h/m)} f(\alpha+k/l+h/m).
\]
Exact Fourier orthogonality gives the same linear weighted eight-root atoms as in the prior trace, imposing l|a−c and m|a−b, in either order after symmetry. Inclusion-exclusion for distinct p-rows and q-columns therefore gives
\[
 \mathrm{Off}_{p,q}
 =B_{p,q}(f)-B_{pq,q}(f)-B_{p,pq}(f)+B_{pq,pq}(f).
\]
For example the first term groups the two p-adjacent chords and two q-adjacent chords. Imposing equality also of their other p-row puts the extra p into the q-divisibility condition; the other exclusion is symmetric. The last term imposes both. In all four terms f is the SAME padded function. Without fixed flat denominators f is not a constant multiple of |F|²−n. In the physical Fourier expansion of the integrated off-diagonal after inclusion-exclusion the retained atoms are positive; in the rational-shift average the corrections have signs. The (0,0)-shift coefficient is (1−1/p)(1−1/q)/(pq), multiplying the whole fourth moment of f. Omitting the nonzero shifts or claiming their independent mean is zero is not a valid proof.

Even the *full trace* upper at the target scale is generally impossible. On a typical pair of primes of sizes >n^(1+μ), the true diagonal r(v)^2 mass with H_{p,v}≤(n²/P)n^o(1), H_{q,v}≤(n²/Q)n^o(1) is ≥n^(2-o(1)): for each prime bank ordinary positive off-score divisor averaging bounds Σ N_g² by (n⁴/P)n^o(1) on most labels, so discarding cells a further subpower factor hotter loses o(n²) original chords. Consider even just the repeated-score atoms a=c,b=d. Their contribution is
\[
  \sum_g\Big(\sum_{v\equiv g(p)} r(v)^2/(H_{p,g}H_{q,v})\Big)^2
  \ge p^{-1}\Big(\sum_v r(v)^2/(H_{p,v}H_{q,v})\Big)^2.
\]
The analogous repeated t=0 atoms give the q denominator instead. Each lower is explicit and positive, so together their maximum is at least (PQ/n²)^2 /min(P,Q) up to subpowers. This exceeds the required MEAN scale PQ/n³ by max(P,Q)/n. Off-diagonal removal, not a sharper norm for the entire positive trace, is essential even on cubic inputs.

## B. The off-diagonal Fourier/graph estimate is sharp without cubic arithmetic

Take a genuine integer score list S of size n, with its distinct-root difference multiplicities r(v). Suppose these n(n−1) true chords lie on an integer interval of length N~n², and max r(v)=n^o(1) for v≠0. Two examples:

- The quadratic P(x)=x², x=1,…,n, has nonzero difference fibres bounded by the divisors of |v|.
- For prime n, the n integer scores 2ni+(i² mod n), 0≤i<n, are Sidon and r(v)≤1. Equality of two pair sums fixes the ordinary index sum (the residue pair-sums differ by <2n); reducing their squares modulo n then determines the unordered pair of indices for odd n.

For every distinct p~P,q~Q with P,Q between n^(1+μ₁) and n^(2−μ₂) for fixed positive μ₁,μ₂, the true off-diagonal trace is ≥PQ n^(-2-o(1)). Thus its sum matches the elementary (PQ)^2 n^(-2+o(1)) contraction benchmark. This is a full-power obstruction on actually realized nonzero score differences, not just an unconstrained matrix with positive entries.

Proof: let G~N/p, H~N/q be short positive integer side lengths with pG,qH≤N/10, extending r by zero. For integer translates x in an interval of size O(N) covering all shifts of the original support, the average of r(x+pi+qj) over x, 1≤i≤G, 1≤j≤H is bounded below by an absolute constant. Twice applying Cauchy on each G×H grid (the rectangle inequality), then Jensen over x, gives a weighted count ≫N G²H² of ordered axis rectangles (i,i',j,j'). Cases i=i' or j=j' cost at most O(N(GH²+G²H)max(r)^4)=o(N G²H²), since G,H have fixed-power size. Each resulting true ordered score rectangle has at most GH preimages (choose its starting i,j). The nonzero shifts are p(i−i') and q(j−j'); since G<q and H<p, the other prime does not divide either shift. All the remaining score rectangles are therefore in the actual off-diagonal, with raw weighted count ≫N³/(pq). The individual pads are ≤n^o(1)N/p, n^o(1)N/q by interval support and max r. Inserting the four reciprocal pads gives the asserted lower.

For these examples the saturated aggregate may be required to have **eight distinct physical roots**: the global number of score-equality solutions with a repeated root is ≤n^(5+o(1)). An opposite-sign root repeat cancels, leaving at most n times the sixth moment ≤n·n²·fourth moment ≤n^(5+o(1)); for a same-sign repeat there are O(n³) choices on that side, then O(n^(2+o(1))) ways for its complementary four scores, by the thin positive pair-sum fibre (two-square divisors or Sidon). With both shifts nonzero there are only O(1) eligible p,q labels for such an atom, and the pads give weight ≤(PQ)^2/n⁸. Removing these atoms cannot change the preceding aggregate lower by a power. These are **not** examples for any fixed cubic, and no additional modular genericity is needed for this obstruction to a plain different-row/different-column upper.

## C. A genuine fixed-cubic exclusion at exactly this scale

Let A lie on a sufficiently remote positive monotone tail for a fixed cubic P₃, n≤M≤n^C as usual. For any affine AP Γ of J successive terms and ANY nonzero integer step s (not just squarefree),
\[
   \sum_{w\in\Gamma}r(w)\ll n^{1+o(1)}(1+J^{1/3}).
\]
Pin one physical root. For each admissible partner z its score lies in an interval of length ≪|s|J and also solves P₃(z)≡c mod |s|. The inverse physical interval has length O_P(1+(|s|J)^(1/3)) from |P₃'|≫z² and monotonicity on this tail. For a primitive cubic use the [elementary prime-power interpolation lemma, §3](https://github.com/Su-long-ai/math/blob/7a518be5997a33c73c969a5fe9c3e572f613f6ca/notes/extremal-affine-long-primitive-reduction.md): four solutions in distinct residue classes modulo ℓ^ceil(b/3) would interpolate all cubic coefficients as ℓ-divisible from four values divisible by ℓ^b, contradicting primitivity. Removing the fixed common content of the nonconstant coefficients changes the modulus by at most a fixed factor. CRT gives at most 3^ω(s) residue classes of physical pitch ≫_P |s|^(1/3). For |s|≤O_P(M³) these cost n^o(1); if larger, at most O_P(1) attainable exact levels occur. The interval count yields the claim.

Consequently at J~n² the chord mass in any such progression is ≤n^(5/3+o(1)), rather than the n² in the sharp Fourier obstruction. More precisely define G_Γ(α)=Σ_{w∈Γ}r(w)e(wα). Since max r≤D=n^o(1) on nonzero scores, its fourth moment is ≤D(Σ_Γ r)^3≤n^(5+o(1)). On a genuine counterexample T=n^(5+δ+o(1)), all solutions with **even one** of their four scored chords in one prescribed such progression are ≤n^(5/4+o(1))T^(3/4), by Hölder against the other three chord polynomials (their fourth moments are ≤T by positive Fourier coefficient domination). Thus a menu of n^(δ/4−ε) prescribed APs of this length can be discarded also on the preceding weighted trace, by bounded true p,q overlap and the pad floors. Plain intervals on the Archimedean-clean tail have the stronger pinned bound O(1+J/H²) from ordinary derivative spacing.

This rules out the dense one-interval or single-AP sharp mechanism on the true cubic data. It does NOT prove an inverse theorem saying that every near-saturating trace is explained by a single such progression, or control an arbitrary many-piece sparse CRT configuration. That inverse or another actual arithmetic upper remains necessary.

[Finite exact chord enumeration](../experiments/support_quadratic_trace_control.js) compares native and switched ordering for both non-cubic controls; it is supplementary to the asymptotic proof.