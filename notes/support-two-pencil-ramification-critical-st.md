# Two-pencil ramification at the critical two-port richness scale

This is a root-scale supplement to [double ST on unrestricted true profiles](support-unrestricted-two-port-double-st.md), not a change of the prime on a native signed observable. It uses [Le Quang-Ham, *A planar algebraic Zarankiewicz theorem over prime fields*, arXiv:2609.33327v1](https://arxiv.org/abs/2609.33327), Theorem 1.1 (a recent preprint). The Boolean (zero and nonzero) version is needed here, not just Theorem 1.2 for distinct components. The result pays actual paired affine-profile concentration at the previously critical richness when the true stock is \(q^{4/3+\Omega(1)}\). It does not force affine concentration or pay all small-excess scalar configurations.

## 1. Statement on the genuine fixed stock

Work with exactly the real \(V_{h,q}\) of the [two-port note](support-unrestricted-two-port-double-st.md), \(q\gtrsim n\) prime, \(q\mid h\), \(h\ne0\) an **exact** common integer level. Let \(m=|V_{h,q}|\), \(L=M^{o(1)}\). There are globally isolated signed raw roots and signed scores at \(q\) in this stock. Rows are true private \((x,w;y,z)\) with \(f(x)+f(w)-f(y)-f(z)=h\); use \((U,G)=(x-y,f(x)-f(y))\), \((V,J)=(x-z,f(x)-f(z))\) and \(f(X)=X^3+\kappa X\) in the integral normalized coordinates. The finite set through which all actual lifts are read is never replaced by all \(\mathbb F_q\) roots. Work away from a bounded small-characteristic set, harmless in a power-sized bank.

A full profile \(\pi\) is a pair of nonvertical lines, one through each native feature; \(b_\pi\) is its **full physical witness union in this stock**. Consider pairs of distinct physical rows lying in a common profile with \(B\le b_\pi<2B\), \(B\gg L\), and \(B\ge m/(q L^{O(1)})\). Pairs whose raw first-gap or second-gap coordinates agree can first be charged \(Lnm\), including any exact same feature even if it lies on several profiles. We count **physical pairs**, not their count repeated once per profile for coincident features. After restoring true first-prime marks (on the unequal exact \(S=f(x)+f(w)\) tail), the bound is
\[
     L^{O(1)}\left(nm+\frac{m^2}{B}+m^{3/2}q^{2/3}\right).                 \tag{1}
\]
The \(m^2/B\) term in (1) belongs to paying heavy constituent lines, not the pencil argument. For \(B\) below \(m/q\) by a fixed power, the earlier double-ST argument applies, and for \(B\) above by a fixed power the first ST pass suffices. No prime-scale shift is used in the proof below.

## 2. Paying heavy constituent lines and making slope graphs

The fixed first-line pool has size \(m_\ell\le Ln\): given true \(x\), its line fixes \(y\) up to \(3\) actual choices by a monic cubic modulo \(q\) and isolated lifting; the exact nonzero complementary score difference reads the rest at divisor cost. The second-feature projection in this first-line pool has bounded physical multiplicity: given the second feature, its midpoint quadratic gives at most two heads, the first-line cubic fixes its other mate to at most three, and \(h\) and isolated scores read the fourth root. The same holds with the two ports interchanged. Forbidden zero exact complementary chords do not enter the private chart; no zero-residue gap can occur there by isolation.

Set \(T=L^C\) with \(C\) large enough that \(TB\gg L(1+m/q)\). For each first constituent line with \(m_\ell\ge TB\), a second ST pass as in the earlier note bounds all its full profiles, including their repeated pairs, by \(L^{O(1)}(m_\ell^2/B+Bm_\ell)\). On first-line richness \(K\ge TB\) the first ST pass absorbs the characteristic term. Summing its first and second moments,
\[
 \sum_{m_\ell\ge TB}m_\ell\ll L^{O(1)}(m^2/(TB)^2+m),\qquad
 \sum_{m_\ell\ge TB}m_\ell^2\ll L^{O(1)}(m^2/(TB)+nm).
\]
Since \(B\le Ln\) in a nonempty dyad, this costs \(L^{O(1)}(nm+m^2/B)\). The second-port heavy constituents have the same bound. The live profiles now have both constituent witness pools smaller than \(TB\).

For a physical anchor \(v_0\), fix the first slope \(a\). All such live profiles through \(v_0\) use the same first line. Distinct second lines through the second image of \(v_0\) meet only there. By the bounded multiplicity of that second feature in the first pool, deleting at most \(6\) rows per profile makes the corresponding physical subsets disjoint. Each has at least \(B-6\) remaining rows. Thus there are \(O(T)\) possible second slopes \(c\) for this \(a\). The set of actual slope pairs through \(v_0\) partitions into \(O(T)\) subsets that are graphs over the first slope, each of cardinality at most \(q\). This is a local multiplicity bound at a specified anchor, not any global algebraic slope palette.

## 3. Inverse pencils and the simple mixed branch

Given two physical anchors \(v_0,v_1\), assume \(U_0\ne U_1\) and \(V_0\ne V_1\). For any fixed raw first or second gap, a pool has at most \(Ln\) rows: expose the actual head, read the opposite root by isolated residues, then use the exact complementary difference. Hence there are at most \(Ln\) incompatible other anchors for each anchor. Exclude common targets on either line connecting the two anchor projections. This costs at most \(Ln\) rows by the line-pool bound. Retain targets off both connecting lines, lying on live rich profiles with both anchors; define \((a,c)\) through \(v_0\), \((b,d)\) through \(v_1\).

The first two lines determine
\[
 U=\frac{G_1-G_0+aU_0-bU_1}{a-b},\qquad G=G_0+a(U-U_0).
\]
Similarly \((c,d)\) determines \((V,J)\). Each identification is a birational change of coordinates between the plane and the two pencil slopes, off the base points and connecting line. In particular \(a,b\) are independent field indeterminates before any other equation. At a genuine target the common head satisfies
\[
 X=\frac{G/U-J/V-U^2+V^2}{3(V-U)},\qquad
                  3(2X-U)^2=4G/U-U^2-4\kappa.                            \tag{2}
\]
Thus all such targets give edges between the two planar slope sets described by a bounded-degree Boolean condition: after rational substitution in (2), \(R(a,c,b,d)=0\), with \(D(a,c,b,d)\ne0\) ensuring the live denominators, off-connecting-line slopes and \(UV(V-U)\ne0\). These conditions may include the two fixed connecting slopes as extra polynomial nonzero factors. Conversely, a live edge has at most one physical target: it fixes both actual root differences, reads \(X\) and its two mates by raw isolation, then the last root by the exact \(h\) and score isolation. We do not need an edge counted by this Boolean supergraph to lift.

Let \(k=\overline{\mathbb F}_q\). There cannot be a product \(C(a,c)\times C'(b,d)\) of irreducible curves generically in this live relation, with \(a\) and \(b\) nonconstant on their respective curves. Indeed \(4G/U-U^2-4\kappa\) has order exactly one along the cubic
\[
                         4G=U^3+4\kappa U.
\]
The cubic is geometrically irreducible, not a line, and has points in the birational pencil open. Its image in \((a,b)\) projects nonconstantly to both coordinates: constancy of either slope would put the original cubic in a line through that anchor. The product of the two curve covers of the \(a\)- and \(b\)-lines is finite étale over a product of nonempty line opens whenever the covers are separable. Our curves in the application below have absolutely bounded degree, so sufficiently large characteristic ensures this (or one can use odd inseparable indices). The generic point of the mixed divisor lives over that open. Its order-one zero remains order one at every prime above it in this product cover. But (2) makes it a square in the product function field (the constant \(3\) is a square in \(k\)). This is a contradiction. Poles or deletions of other divisors in the rational relation do not affect that valuation identity in the function field.

## 4. From no product to uniform forbidden rectangles

Partition each actual slope set into the graphs from §2, and consider one pair of such parts. In a part distinct left vertices have distinct \(a\), distinct right vertices have distinct \(b\). We prove that the declared Boolean relation has no \(K_{k_0,k_0}\) for absolute \(k_0\).

At every eligible fixed \(A=(a,c)\), the specialization \(R(A,\cdot)\) is not identically zero. Indeed \(U\) varies nonconstantly with \(b\) on its assigned first line, and \(V\) with \(d\) on its assigned second line (the slopes through the other pivots are not their connecting slopes). If (2) were an identity, \(X\) would be algebraic both over \(k(U)\) and \(k(V)\). For the second algebraicity use the first equality in (2), which makes the two directed score formulae equalities simultaneously. Were \(X\) nonconstant, \(U,V\) would each be algebraic over \(k(X)\), contradicting independence. If \(X\) is constant, the first score \(U(3X^2-3UX+U^2+\kappa)\) cannot be affine in \(U\). The denominator polynomial at \(A\) is also not identical zero on these independent variable coordinates.

Choose a left row of a putative rectangle. Its plane curve has boundedly many irreducible components. A component not shared by some other left row has boundedly many common right points by Bézout; a component \(b=\text{constant}\) has at most one right point by the graph condition. Once \(k_0\) is large there is a common component \(\Gamma\) with nonconstant \(b\), containing a genuine rectangle right point. The locus of all \(A\) for which \(R(A,\cdot)\) is divisible by the equation of \(\Gamma\) is an algebraic set of bounded complexity: divisibility is a linear condition on the coefficient vector of a bounded-degree polynomial. Delete from it the analogous locus \(D(A,\cdot)|_\Gamma\equiv0\). All the left vertices remain because the genuine right point on \(\Gamma\) was live for each. A bounded-degree locus with arbitrarily many distinct \(a\) has a component with nonconstant \(a\) not in the deleted locus. In dimension one use that component; in dimension two take a generic bounded-degree line section with nonconstant \(a\) not contained in the deletion. Its product with \(\Gamma\) would violate §3. This proves the uniform \(K_{k_0,k_0}\)-free claim, with the fixed threshold also absorbing all proper zero-dimensional intersections of bounded-degree loci.

Theorem 1.1 now applies with both planar set cardinalities at most \(q\) and bounded complexity. It gives \(O(q^{4/3}+q)\) edges **per pair of graph parts**. Restoring the \(O(T^2)\) part choices and the connecting-line exceptions, every compatible pivot pair has at most \(L^{O(1)}q^{4/3}+L^{O(1)}n\) genuine common neighbors in the rich-profile pair graph.

## 5. True pair accounting and actual exponent range

Write \(e\) for the number of live undirected physical pairs, after the heavy-line payment. At most \(Ln\) other physical anchors are incompatible with any given anchor, by the fixed-gap count from §3. Thus at any target of degree \(d\), at least \(d(d-O(Ln))\) of its ordered distinct neighbor pairs are compatible. Sum and use Cauchy on the real vertex set of size \(m\) and the codegree bound:
\[
 \frac{(2e)^2}{m}-O(Ln)\,2e \ \ll\  L^{O(1)}m^2q^{4/3}.
\]
Here \(q\gtrsim n\) was used to absorb the \(n\) contribution. Therefore \(e\ll L^{O(1)}(nm+m^{3/2}q^{2/3})\). Each scored pair with distinct exact \(S\) bears only divisor-many genuine first-prime marks \(p\mid S-S'\); each such \(p\) sees the canonical original cell. The artificial pairs of pivots used to estimate codegrees are never charged as genuine primes. Combined with §2 this proves (1).

For \(q\asymp n\), the critical case is power-small versus \(m^2\) once \(m\ge n^{4/3+\rho}\), \(\rho>0\), with power-rich \(B\). If the original positive excess is \(E_8\ge n^{5+\delta}\) with \(\delta>1/3\), the other stocks \(m\le n^{4/3+\rho}\) cost at most \(L n^{16/3+\rho}\) by the same \(\sum m\le L n^4\), choose \(\rho<\delta-1/3\). If charging a whole parent cell of occupancy \(a_0\) by its one profile with \(A_0\) actual witnesses, carry the genuine \((a_0/A_0)^2\) factor as in the double-ST note and keep it below the fixed savings; no low-density/profile inference follows. On separated banks the one-port ST payment remains the cheaper proof. On the equal-scale critical stock this is a genuine better exponent than the raw forced-surface threshold \(B\gg m^{1/3}\), which at \(B\simeq m/q\) requires \(m\gg q^{3/2}\). It does not pay \(m\le q^{4/3}\), place an original finite-field phase on more primes, or provide an unconditional eighth moment.

[Exact finite regression](../experiments/support-two-pencil-ramification-critical-st.js) verifies the inverse pencils, physical head and mixed discriminant on the same \(113\) actual pure-cubic rows (\(h=45773,q=503\)); it also tests \(179634\) finite mixed-branch points for three \(\kappa\)'s. This is an arithmetic identity regression, not a test of the asymptotic incidence theorem or a self-generated supply of large rich profiles.
