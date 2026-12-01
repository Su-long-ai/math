# What an excessive genuine eighth moment forces between *heavy positive ternary* scores

This is a positive reduction on the original circle, including the intermediate amplitudes. It uses the full actual input on every side; there is no fixed prime, large-level approximation or assertion of a generic bound for the ternary representation function. It does not by itself prove the unrestricted theorem.

Let B=P(A) be the distinct score set on a monotone tail for a fixed cubic, n=|A|, M the height. Absolute values of bounded complex weights may be taken in positive counts. Finite initial branches cause no loss by Minkowski. Write r=1_B*1_B*1_B and d_B(h)=#\{b−b'=h\}. For h≠0, d_B(h)≪M^ε: factor P(x)−P(y) by x−y and complete a quadratic at fixed nonzero difference. Also the nonnegative two-score count at any single s is O_P(M^ε). Indeed depress the cubic into u³+ku on its positive tail; u³+ku+v³+kv=(u+v)(u²−uv+v²+k); the nonzero level gives a positive divisor and fixes the product, while zero on a sufficiently large positive tail is impossible. Thus r(s)≪M^ε n, Σr=n³, and Σr²≪M^ε n⁴.

For **any** nonnegative ternary weights g≤r, the identity
     
    ||g*1_B||²₂ = n Σ_s g(s)² + Σ_{h≠0} d_B(h) Σ_s g(s) g(s+h)         (1)

isolates a diagonal already ≪M^ε n⁵. In particular, on a set S of allowed ternary scores and g≤U there,
     
    ||g*1_B||²₂ ≪ M^ε n⁵ + U² Σ_{b≠b'∈B} |S∩(S+b−b')|.                 (2)
     
Here b,b' are ordered. Only overlaps at true, actually attainable cubic gaps matter; the maximum at some other integer is irrelevant. In particular for g=r1_S, an average overlap along the n(n−1) genuine endpoint pairs of ≪M^ε n is sufficient with no cardinality bound on S. If S is an arbitrary set of integer polynomial height and its nonzero differences have bounded-by-divisors multiplicity, the off-diagonal term is even O(M^ε n⁴). An independent sufficient condition is |S|≪n^(3/2), regardless of its difference multiplicities, since Σd_B(h)|S∩(S+h)|≪M^ε |S|² away from zero.

**A true all-A spike family.** S can be a translate or a dilate of the values of any nonconstant degree ≥2 integer polynomial Q of fixed degree and polynomial coefficient/argument height. On a nonzero difference Q(u)−Q(v)=h one has u−v|h; after its choice solve a nonzero degree deg(Q)−1 polynomial. Thus all ternary scores in a single such family, including uniformly huge positive ternary multiplicities, meet the preceding bound. A subpower number of these carriers costs only a subpower by partition and triangle inequality. This allows e.g. every positive three-cube score that is a perfect power of exponent ≥2 (bounded-height scores have only logarithmically many exponents; for arbitrarily large exponents the elementary factorization for fixed exponent still costs only a factor equal to the exponent). In this application the last divisor count remains uniform because the inputs and h are polynomial in M, and the root count of the fixed-gap polynomial costs at most O(log M). This is pertinent to the explicit disproof of Hypothesis K by [Mahler, *Note on Hypothesis K*, 1936, §2, identity (2′)](https://carmamaths.org/resources/mahler/docs/040.pdf): every large twelfth power admits height-power-many positive three-cube representations, contrary to a naive terminal subpower bound. Here their *self* eighth energy is paid, as are all powers/small affine polynomial lists, regardless of the number of individual representations or where the source roots lie. The argument does NOT require Mahler to classify all high ternary scores.

**Sufficient global formulation and its converse.** Take an exceptional set of true scores S, with no hypothesis on multiplicities inside S except (2). If r(s)≤M^ε outside it, the exterior alone has ||(r 1_{Sᶜ})*1_B||²₂≪M^ε n⁵: its fourfold coefficient is at most nM^ε and its total mass at most n⁴. If the exceptional part satisfies the fifth-scale bound in (2), then the whole eighth pays by the triangle inequality. Without this exterior assumption, merely restricting one side to S gives the Cauchy bound O(M^ε n^(5/2) T₈^(1/2)), **not** a one-sided fifth-scale theorem. This is enough to delete it when arguing from fixed-power excess; cross terms cannot dominate such an excess.

Indeed dyadically partition the actually occurring r(s), say U≤r(s)<2U on S_U. If T₈≥K n⁵ with K a fixed power of M dominating all M^ε losses allocated below, some U has
     
    Σ_{b≠b'} |S_U∩(S_U+b−b')| ≫ K n⁵/[U² log²(2M)] .                  (3)

This follows from triangle inequality on the finitely many genuine convolution bands, then (1) and the diagonal bound. Since |S_U|≤n³/U, the trivial estimate using at most n² root pairs also shows U≫K/log²(2M). Using d_B(h)≪M^ε for the distinct nonzero differences forces
     
    |S_U| ≫ M^(−ε) sqrt(K) n^(5/2) / U .
     
At least ≫K n²/[U log²(2M)] ordered distinct actual root pairs have overlap ≫K n³/[U² log²(2M)]: discard pairs below half the mean in (3), and use the pointwise cap |S_U|≤n³/U on the others. Thus any counterexample must have many *shared true translates of the same heavy ternary score set*, not just large separate ternary multiplicities or one problematic translate. Solving uniform expansion for this self-selected set of actual ternary values remains nontrivial. All logarithms and constants in this paragraph are harmless against the stated fixed-power excess.
