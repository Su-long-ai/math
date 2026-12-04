# A real hidden head-score prime of the unchanged balanced checkerboard, and a large-divisor cut

This concerns the [same genuine balanced colored-K4 packet](support-balanced-k4-five-root.md). Fix its four actually decoded upper chords; the same \(D_*\) gives the exact lower horizontal ratio \(\mathcal R\) at divisor cost. Let \(C_\ell\) denote just the true head-score factor of that lower ratio. The literal lower \(\phi\)'s other factors are \(N/D\). The main squareclass terminal cannot use a blanket assertion that the support of \(C_\ell\) lies in the support of \(D_*\) plus the known upper factors. There is an actual counterexample, and a real power-retaining cut only for sufficiently large hidden divisors. No extra factor is appended to the token here.

## 1. A missing odd prime on the existing original sixteen roots

Use the same \(t=-3101275\) fully marked true K4 from the earlier five-root receipt, with real rows
\[
 (((165,127),(177,6)),\ ((3,78),(145,75)),\
   ((65,158),(15,83)),\ ((129,55),(172,19))).
\]
Their original four H and two V names and old true curvature marks are unchanged. With rows indexed \(1,2,3,4\) in this order, the lower ratio uses positive edges \(14,23\) and negative edges \(43,12\). Put \(A(a,b)=f(b_+)-f(a_+)\). At the hidden prime \(61\) the literal integer factors have valuations
\[
 \begin{array}{c|rrrr}
     \text{lower edge}&A&N&D&\phi\\ \hline
      14&0&1&0&1\\
      23&0&0&0&0\\
      43&0&0&0&0\\
      12&1&0&0&1 .
 \end{array}
\]
The factor in the first row is \(N((177,6),(172,19))=718092\), and the real head difference in the last row is \(f(145)-f(177)=-2496608\). Thus \(C_\ell=99358894375/906816709456\) has odd valuation \(-1\), while the exact lower ratio is a unit at \(61\). The complete upper ratio and the actual balanced additive phase are both units there; none of the six known exact upper score differences is divisible by \(61\). The same balanced \(D_*\equiv51\bmod61\). So a menu of divisors of \(D_*\) times those known upper supports does not generally contain this real squareclass. This is a small-prime witness, not a counterexample to a large-divisor estimate on thick levels.

## 2. What can be pruned at the true packet weight

At a fixed original nonzero exact level \(t\) of roster size \(U\), pay all equal upper exact scores among the four packet vertices by \(LU^3\): at a given nonzero score its true upper chord and the true lower chord of score shifted by \(t\) have divisor-many lifts. The few exact derivative-zero roots can be removed via the same \(LnU^3\) budget. With all upper chords read, put
\[
   D_{\rm known}
    = 6D_*\,|\operatorname{num}(\mathcal V_u)|\operatorname{den}(\mathcal V_u)
        \prod_{1\le i<j\le4}|G_i-G_j|,
\]
where \(\mathcal V_u\) is the known upper horizontal ratio and \(G_i\) the true upper scores. Saying a prime is known through this expression means only that it is available after the earlier upper decoder, not that it is an extra original payload.

Consider a prime dividing the odd support of \(C_\ell\) but not \(D_{\rm known}\). It divides a nonzero true lower head-score difference \(A_e\) on an actual ratio edge, and the complete lower ratio \(\mathcal R\) is a unit there. Thus either some **different** lower edge has a head-score, N, or D factor zero modulo this prime, or the very same edge has a D zero. Indeed with this single head factor and its own N alone, the two numerator valuations on that single edge have the same sign in the quotient; they cannot cancel one another. For the same-edge D case write \(a=(x,y), b=(u,v)\). If \(f(u)=f(x)\bmod p\) and \(u\ne x\bmod p\), then \(Q(u,x)=0\), so \(D=(u-x)Q(v,y)\). If \(D=0\) this gives \(f(v)=f(y)\), contrary to the unit true score difference \(G_a-G_b=g(a)-g(b)\). When \(u=x\bmod p\), \(D=-(v-y)f'(x)\), so the only remaining obstruction is \(p\mid f'(x)\); \(v=y\bmod p\) would again violate the unit score difference. This derivative is an exact number known after fixing its actual head, and defines a separate overlap type.

All large **composite squarefree overlaps** of these finitely many types can be cut. More precisely let \(Y\) be at least a fixed positive power of n, and consider an overlap type for a squarefree \(m\ge Y\) that divides \(A_e\) and the specified other factor at each of its primes. For a genuine already fixed first endpoint of the other edge, the native head polynomial is monic cubic in its one raw head. For N, at a fixed target head it is quadratic in the mate with nonzero leading coefficient equal to the fixed chord's gap \(j\), unless \(p\mid j\). Put those latter primes in a **separate exact-gap overlap type**, with their named modulus dividing that actual fixed gap. For D, the mate's quadratic leading coefficient is \(u-x\); when this vanishes the polynomial is the nonzero linear \(-(v-y)f'(x)\), unless \(p\mid f'(x)\). Put those latter primes in a **separate derivative overlap type**. Interchanging source and candidate merely changes the signs of N and D. For all remaining primes the relevant fixed-coordinate polynomial has at most three roots in the mate residue. CRT hence gives at most \(3^{\omega(m)}\le L\) residues, each with at most \(1+O(M/m)\) true integer lifts in the whole ambient interval. Choosing one actual root of that chord and then lifting the other and the fixed exact opposite score gives a capacity \(Ln(1+M/Y)\), without assuming raw isolation at any of these *hidden* primes.

For an ordinary other-edge overlap, fix the actual head-score edge to read the divider menu \(m\mid A_e\) (at most L), and fix one endpoint of the other edge. Then the above capacity reads its partner; if the edges share a vertex the unused fourth row costs U instead. In the exact-gap and derivative degeneracies, fix the actual offending vertex to read its named divisor of the gap/derivative before applying the simple head-score capacity on its edge; unchanged attachment or overlap of vertices only decreases the \(U^3\) free-row factor. For the same-edge derivative case the derivative is on one endpoint and the head-score capacity applies with that endpoint fixed. Thus each overlap type of size \(\ge Y\) costs
\[
                        L U^3 n(1+M/Y)
\]
actual level packets. The same proof also handles head-versus-head overlaps when the edges differ. This is a genuine positive deletion on the original dyadic packet source, when \(n(1+M/Y)\le U n^{-\epsilon}\) with fixed \(\epsilon>0\), compared with its \(U^4/L\) packet mass (or the corresponding weighted sum over the good levels). It applies only after the original graph has provided actual distinct live packets.

For each hidden odd prime choose one of its finitely many overlap types. The product of the primes assigned to one type is exactly an overlap modulus, hence after deletion is \(<Y\). In particular no hidden prime \(\ge Y\) remains, and each group has a bounded total squarefree composite modulus as well. The threshold \(Y\gg Mn/U\) in this simple count is a serious one: at critical height it reaches roughly the raw-root scale only on broad dyads. The unobserved smaller-prime square-free part has **not** been shown subpower, and cannot be handed to the original exact squareclass receiver as if the entire label had been read.

## 3. Different C parities over the same simple R-zero fibre

There is also a purely geometric obstruction to a rational identity recovering the squareclass from the exact ratio alone. Fix three actual lower chords \(a,b,c\), and vary the fourth \(d=(u,v)\) on its actual nonzero exact directed-score curve \(f(u)-f(v)=J\); \(J\ne g(a)\). Regard \(\mathcal R\) and \(C_\ell\) as rational functions there. The original lower ratio is a fixed nonzero factor times \(\phi(a,d)/\phi(d,c)\). At a smooth point with \(u=a_+\), generically the head-score difference has a simple zero, N and D are units, and the comparison edge is live. This is a simple zero of \(\mathcal R\) with odd valuation of \(C_\ell\). At a smooth point with \(K(d)=K(a)\) and nonzero midpoint sum, the simple N zero instead follows from \(K(d)=J/(u-v)^2\), with \(u-v\) a local coordinate. The \(N+D\) identity makes D a unit away from its other explicit coincidences, and generically both head ratios are units. This is a simple zero of \(\mathcal R\) with even valuation of \(C_\ell\). Thus a rational function of \(\mathcal R\) alone has the same valuation at both points and cannot agree with \(C_\ell\) modulo squares in the function field.

For those **same original real fixed lower chords** this use of generic units can be checked concretely: with \(a=(177,6)\), \(c=(15,83)\), \(g(a)=5545017\), \(J=5081589\), at the good prime \(73\) the two smooth tests are \((u,v)=(31,33)\) and \((51,50)\). The simple local equations lift to characteristic-zero algebraic points (at the first, a simple cube root after setting \(u=a_+\); at the second, simple successive gap and midpoint square roots). These are geometric points, not claimed to be new actual integer roots. The result rules out a rational-function squareclass identity only; it does not rule out an indirect finite-height arithmetic menu from the entire \(D_*\).

[Reproducible regression](../experiments/support-hidden-headscore-prime.py) checks the original K4's old markers and all literal factorizations used above, the absent odd prime, and the two distinct good local tests.
