# Genuine signed quartet fibres: fresh raw denominators and distinct Markoff orbits

Use the centered cubic \(F(x)=x^3+\kappa x\) for fixed \(\kappa\in\mathbb Z\). An actual marked original half of an eight-root conservation record has
\[
 h=x_1+x_2-x_3-x_4,\qquad t=F(x_1)+F(x_2)-F(x_3)-F(x_4),
\]
and its other half has the same true score \(t\) after ordering the signs, but need not have the same raw \(h\). Raw \(A\subset[-M,M]\cap \mathbb Z\) is arbitrary, \(n=|A|\), \(L=M^{o(1)}\). We work off the standard \(O(Ln^5)\) proper deletions in [the exact fibre ledger](https://github.com/Su-long-ai/math/blob/a951839ab7bf77d801837f34292b86191c040d6b/notes/support-pair-shift-fibres-rational-line-and-singular-price.md), and \(t,h\ne0\). These deletions remove equal or opposite raw pairs; \(t=0\) is separately \(Ln^4\), and each fixed raw \(h\), in particular zero, is \(Ln^5\). They do not bound the general smooth line-free stock.

**What is proved.** A large fixed-power excess would require large fresh denominators dividing all three genuine Markoff trace denominators, even after any polynomial-height support forecast based on an entire opposite quartet and one actual marked root. Each hard denominator cap meets each rational Markoff orbit in at most a signed permutation of one point. There are already infinitely many orbits on one fixed *smooth rational-affine-line-free actual* pair-shift fibre, represented by positive physical roots. Thus neither integral Markoff descent nor a per-orbit growth estimate alone can bound the original mass. A fixed rational curve with a supplied bounded-degree, polynomial-height parametrization on a line-free fibre has \(L\) physical integral Hadamard points; the missing step is a bound on the number/stock of such curves or a different unconditional aggregate.

## 1. Exact Markoff model and actual raw denominator cap

Pass to signed entries \((a,b,c,d)=(x_1,x_2,-x_3,-x_4)\). Set
\[
 U=a+b-c-d,\qquad V=a+c-b-d,\qquad W=a+d-b-c .
\]
The exact integer identity is
\[
 16(t-\kappa h)=h^3+3h(U^2+V^2+W^2)+6UVW.
\]
For \(X=-2U/h,\ Y=-2V/h,\ Z=-2W/h\) it becomes
\[
 X^2+Y^2+Z^2-XYZ=\mu,\qquad
                 \mu=\frac{64(t-\kappa h)/h^3-4}{3}.
\]
The actual denominator cap is \(v_p(X),v_p(Y),v_p(Z)\ge -v_p(h)\) for \(p\mid h\), and integral outside the support of \(h\). Allowing the entire box of bounded denominators is harmless to the proofs here; the additional mod-four inverse-Hadamard conditions only cut it further. For any known true \((h,t)\) and any one genuine fixed raw root there are only \(L\) original proper completions by the signed triple identity
\[
 s^3-(y^3+z^3+w^3)=3(y+z)(z+w)(w+y)
\]
with known \(s\) and known cubic score, whose factors are nonzero on the proper stock. This fixed-parameter observation is not a bound on how many parameters occur.

## 2. Genuine aggregate for small fresh part, plus an excess consequence

After seeing the entire opposite quartet and one actual marked raw root, allow a completely arbitrary nonzero integer forecast \(B_0\) of polynomial height. Define the actual fresh part
\[
             Q=\prod_{p\nmid 6tB_0}p^{v_p(h)}.
\]
Then the original eight-root count for \(Q\le R\) is \(\ll L Rn^5\), uniformly even over these adaptive forecasts. Indeed for the frozen five physical roots, \(h=Q\cdot u\) up to sign where \(Q\le R\) and all prime factors of \(u\) divide the fixed nonzero integer \(6tB_0\). There are \(L\) possibilities for such \(u\), uniformly at polynomial height. For example by Rankin's trick, for each \(0<\eta<1\), the number of supported integers up to \(O(M)\) is bounded by \(O(M^\eta)\prod_{p\mid 6tB_0}(1-p^{-\eta})^{-1}=O(M^\eta)\exp(O_\eta((\log M)^{1-\eta}))\). For every resulting \(h\), the actual marked root with \(h,t\) binds the remaining true triple to \(L\) choices. Sum over the five physically known roots, without changing the original stock.

In particular the full prime-support branch \(\operatorname{rad}(h)\mid \operatorname{rad}(6t)\) costs \(Ln^5\); this is larger than requiring \(h\) outside of 2 and 3 to divide \(t\) with multiplicity. The alternative simple measure given by the prime-to-6 part of \(|h|/\gcd(|h|,|t|)\) also gives \(L Rn^5\) below \(R\) by the divisor list for \(t\); no one-root height assumption is involved in either claim. If \(T\ge n^{5+\delta}\), and \(M^{o(1)}=n^{o(1)}\) as in the intended range, for any fixed slack \(\epsilon>0\) almost all original octets can avoid \(Q\le n^{\delta-\epsilon}\) for any bounded list of assigned recuts and forecasts. This is a consequence of an upper on actual positive counts, not a signed/probe statement.

For \(p\mid Q\) one has \(v_p(h)=e>0\), \(v_p(t)=0\). All three actual Hadamard numerators \(U,V,W\) are units at this \(p\): the identity modulo \(p\) gives \(6UVW=16t\ne0\). Thus \(Q\) divides **each** of the three simultaneously reduced trace denominators. For adjacent recuts that swap same-sign true roots, write \(h'=h+c,\ t'=t+c_f\) for their true raw and score differences, nonzero \(c\) off proper repetitions. The opposite quartet and the one swapped marked root know \(c,t,t'\), so in the two separate applications take \(B_0=c t'\) and \(B_0'=c t\). Both resulting fresh parts may be required \(>n^{\delta-\epsilon}\); they are coprime to each other and to \(t,t'\), since a common prime of \(h,h'\) would divide \(c\). This does not supply large individual primes or a shared Markoff orbit; it is an actual raw-lag modulus pair, distinct from previously marked score-lag quotient divisors.

A further simple bound is sometimes useful: a prescribed rational value of a single Markoff trace, e.g. \(X\), supplies at most \(L\) possible \(h\)'s at any fixed nonzero \(t\), with the support assumptions above. For that trace \(p=x_1+x_2,\ q=x_3+x_4\) satisfy \(X=-2(p+q)/(p-q)\). The raw pair sums \(p,q\) are both nonzero on the proper stock, and their reduced ratio fixes a primitive integer pair \((p_0,q_0)\) with \(p=gp_0,\ q=gq_0\). By the exact two raw pair gap identities \(g\mid4t\), so the only scale has \(L\) possibilities. The other traces use analogous signed recuts. This is a forecast receiver, not a close-trace supplier.

## 3. Strong local orbit obstruction, and an upper within each outward orbit

More generally let \(p>3\), \(e=v_p(h)>v_p(t)=r\), so \(v_p(\mu)=-3e+r<-2e\). In the actual denominator box the quadratic terms have valuations at least \(-2e\); the product must have valuation \(-3e+r\). Write the three negative valuations as \(e_1,e_2,e_3\le e\). Then
\[
 e_1+e_2+e_3=3e-r,\qquad
             e_i\ge e-r>0,\qquad e_i+e_j>e\quad(i\ne j).
\]
The Markoff move \(Z\mapsto XY-Z\) therefore gives the exact new negative valuation \(e_1+e_2>e\), a strict unique maximum, without cancellation. The same is true for either other first move. In a reduced word with no immediate repeated coordinate, the next move is on a coordinate not mutated last; its product contains that strict maximum and another positive exponent, so its new exponent strictly increases the unique maximum. Hence no reduced word starting at a true denominator-box point can return to the box unless all Vieta moves cancel. Permutations and even sign changes can be transported to the end, since they conjugate the same Vieta moves and preserve valuations. Thus the full Markoff group orbit meets this entire actual denominator box in at most one finite signed-permutation class. This is a direct valuation obstruction roughly opposite to a single coarse orbit heuristic.

There is also a uniform per-orbit bound after relaxing the cap. Immediately after the first move, the three exponents have the form \(u,v,u+v\) for two positive integers \(u,v\). An unbacktracked step changes the smaller-exponent unordered pair to \(\{u,u+v\}\) or \(\{v,u+v\}\). The unordered parent is recovered by subtracting its smaller entry from the larger and sorting; the only tie that can merge distinct symbolic children is in the first pair, and contributes at most a constant. Therefore the number of reachable exponent states of maximum \(\le K\) is \(O((1+K)^2)\) per base point, including all first-move and finite symmetry choices. Rational coordinate height at most \(B\) forces \(K\le \log B/\log p\), giving a polylogarithmic bound on actual rational orbit points under this broader cutoff. It neither bounds the number of distinct base orbits nor joins even two different true bottom points in the original fibre.

These hypotheses are genuinely unlike [Bourgain–Gamburd–Sarnak's strong approximation](https://publications.ias.edu/sites/default/files/MarkoffDiophantine%20.pdf), which starts with an integral Markoff orbit at a fixed parameter and considers good congruence reductions, and unlike [Ghosh–Sarnak's finite-class theorem, Theorem 1.1](https://arxiv.org/pdf/1706.06712) for integral points and integral parameters. Ghosh–Sarnak already warn in §1, p. 9 of the arXiv version that their finite-orbit property need not persist for \(S\)-integers. Here the hard parameter itself is nonintegral at the fresh primes, and the admissible set is a fixed denominator **slice**, not saturated under the rational Markoff group.

## 4. A smooth line-free true fibre with arbitrarily many distinct orbits

For pure cubes start with genuine raw positive \((1,2,4,6)\): it has \(h=-7,\ t=-271\), and \(U,V,W=(13,1,-3)\). It is smooth by the singular list \(h=0\) or \(t=h^3/4,h^3/16\), and has no rational affine line by the two necessary square gates in the [exact line classification](https://github.com/Su-long-ai/math/blob/a951839ab7bf77d801837f34292b86191c040d6b/notes/support-pair-shift-fibres-rational-line-and-singular-price.md): their putative squares would be \(1331/7\) and \(247/7\). The prime 7 is a true bad denominator prime independent of every point.

Hold \(U=13\) fixed, put \(B=-7V+13W\). The conic equation is
\[
 B^2-120W^2=1036,\qquad (B,W)=(-46,-3)\ \text{at the starting row}.
\]
The norm-one unit \(11+\sqrt{120}\) has finite order in the unit ring modulo 28, so by taking a suitable fixed positive power its action preserves \(B,W\bmod28\). Then \(V=(B-13W)/(-7)\) remains integral and has the same residue mod 4, as does \(W\). The inverse signed Hadamard entries are genuine integers throughout. The positive iterates tend to infinity in the conic and eventually have centered raw sign pattern \(x_1,x_3<0<x_2,x_4\): indeed \(B,W\to-\infty\) and \(V/W\to (13-\sqrt{120})/7\in(0,1)\). The reorder \((x_2,-x_3,-x_1,x_4)\) is therefore a genuine **positive** raw quartet with precisely two plus and two minus positions, still with the same true \(h,t\). This reorder permutes the four signed Hadamard entries and hence only permutes/signs their three traces. Any within-row zero, equal or opposite raw relation cuts the nondegenerate conic in finitely many points. Passing to separated iterates yields arbitrarily many disjoint positive raw quartets. Each has one distinct Markoff orbit by §3 (up to finite signed permutations), all at the same exact denominator cap \(|h|=7\), without moving \(h,t\), and the raw rows are proper.

This example gives \(n=4k\) actual alphabet roots supporting \(k\) true same-\((h,t)\) rows on distinct orbits. It has exponential height growth in \(k\), not \(n\) polynomial in \(M\), and neither contradicts a uniform subpower point bound on one cell nor proves an eighth-moment excess. It rigorously rules out any bounded orbit catalogue for the hard parameters, even one single fibre and only true positive raw roots.

## 5. No polynomial rational curves and a uniform price on supplied rational curves

Let a line-free Markoff surface over \(\mathbb Q\) of the above form admit hypothetical nonconstant polynomial coordinates \(X(T),Y(T),Z(T)\in\mathbb Q[T]\). Sort their degrees as \(0<a\le b\le c\) if they are all nonconstant. Comparing the top terms shows \(c>b\) (otherwise the cubic product alone dominates), and then \(2c=a+b+c\). The mutation \(Z'=XY-Z\) satisfies \(ZZ'=X^2+Y^2-\mu\), hence \(\deg Z'\le 2b-c=b-a<b\), allowing descent until one coordinate is constant. For a constant \(x\ne\pm2\), the remaining conic factors over \(\overline{\mathbb Q}\) into two distinct linear forms with product \(\mu-x^2\). If this is nonzero, polynomial units force both remaining variables constant. If it is zero, nonconstant rational polynomials give a rational linear branch (their constant nonzero ratio is rational). When \(x=\pm2\), the remaining square \((Y\mp Z)^2\) is constant, again giving a rational affine line for nonconstant rational polynomials. Thus a rational-line-free Markoff surface has **no** nonconstant rational polynomial parametrization. Equivalently a rational affine curve whose normalization is \(\mathbb P^1\) over \(\mathbb Q\) has at least two distinct geometric infinity points; one unique infinity point would be rational and give a polynomial parametrization after coordinate change on \(\mathbb P^1\).

Moreover if such an actual rational curve is offered with a bounded-degree polynomial-height rational parametrization, it has at most \(L\) genuine integer points in the raw Hadamard variables. Clear denominators and use the basepoint-free homogeneous parametrization \([G:F_1:F_2:F_3]\) into the projective affine-coordinate closure; it has no simultaneous geometric zero after cancelling a common factor. At a primitive parameter \((a:b)\in\mathbb Z^2\), integral Hadamard coordinates force \(G(a,b)\mid F_i(a,b)\) for all \(i\). Projective Bézout identities on the two affine parameter charts imply that the gcd of these four evaluations divides a fixed nonzero polynomial-height integer: in each chart eliminate the common-zero ideal via bounded-degree linear algebra, then homogenize to obtain fixed integers times \(a^e\) and \(b^e\) in the same ideal. Primitivity gives the fixed integer divisor. The parameter itself has polynomial height because one nonconstant \(F_i/G\) is equal to a true bounded integer, so rational-root divisibility after dehomogenizing applies. The infinity form \(G\) has at least two distinct geometric roots by the polynomial-curve exclusion. It follows that the values of its integral irreducible factors have only \(L\) divisor choices. Two distinct linear factors fix \((a,b)\) up to bounded choices. If instead an irreducible factor of degree at least 2 is present, its fixed nonzero value is a binary norm equation: the norm of a suitably integrally scaled \(a-\alpha b\) is fixed, allowing \(L\) ideals by integer factorization. Along a fixed ideal, unit ratios have polynomial height and their bounded-degree logarithmic lattice has uniform positive nonzero spacing by Northcott, so there are only \(O_d((\log M)^d)\) such ratios. This proves the asserted price with constants for a fixed degree and polynomial-height scale.

This last step only counts **supplied** rational curves of controlled parametrization and does not price the unmarked family of all curves or the positive-genus curves. For example, every point lies on a rational conic *given its coordinate slice*: \(U=\text{its value}\) leaves a quadratic in \(V,W\). On a smooth line-free cubic every rational affine conic lies in a plane whose degree-three term drops (otherwise its residual line is rational); the cubic at infinity is the union of the three coordinate lines \(UVW=0\), so such planes are precisely the coordinate-parallel ones. This illustrates why many genuine curve slices can exist without supplying a small catalogue. The aggregate across \(h,t\) outside the divisor/forecast branches, even for smooth affine-line-free fibres, remains open.


## 5. Exact joint parameter forecasts after five true anchors

Fix the entire opposite true quartet and one actual root \(a\) on the active shore. All its slot signs are fixed. Let \(b_1,b_2\) be the two opposite-shore roots having the same sign \(\epsilon\) as \(a\) **in the original signed octet**. For \(i=1,2\), swap \(a,b_i\) between shores, retaining each root's sign in the signed octet. Put \(i=0\) for no swap. Thus
\[
 c_0=0,\quad t_0=t,\qquad
 c_i=\epsilon(b_i-a),\quad t_i=t+\epsilon(F(b_i)-F(a)),\qquad
 A_i(h)=\frac{t_i-\kappa(h+c_i)}{(h+c_i)^3}.
\]
The \(c_i,t_i\) really are known on these five original anchors; the real unknown integer \(h\) has not been supplied. The original root-distinct chart implies \(c_0,c_1,c_2\) are distinct. A slice \(h+c_i=0\) determines \(h\) and hence costs \(L n^5\) by §1. A branch \(t_i=0\) is among the proper vanishing four-score subsums and is excluded here; alternatively the fourth moment prices it in the full signed stock. Each \(A_i\) is affinely equivalent to the exact recut Markoff parameter by the formula of §1.

**Two readings absolutely require bidegree \((3,3)\).** For any two distinct \(i,j\), first translate \(h\) so their poles are \(0,-c\), \(c\ne0\). They generate the entire rational function field over \(\overline{\mathbb Q}\): otherwise the intermediate index divides 3 and is 3, and one function is a Möbius transform of the other. But at the finite point \(-c\), the first function would then be totally ramified (because the second has a triple pole there). Away from its own pole its derivative is \((2\kappa H-3t_i)/H^4\), with no multiple zero, ruling this out. Therefore the irreducible implicit equation of the ordered pair has degree 3 in each coordinate. Every nonzero polynomial forecast whose degree is below 3 in at least one variable is not identically satisfied. A forecast that one reading is any bounded-degree rational function of the other is included. Clearing denominators yields boundedly many true \(h\). This is not a restriction on allowing an arbitrary graph of bidegree \((3,3)\), which can be precisely the actual known parameter curve.

**Three readings, trilinear coordinates, any fixed \(\kappa\).** Clear the common denominator \(\prod_{i=0}^2(h+c_i)^3\) from the eight monomials with exponents in \(\{0,1\}^3\). For \(\kappa=0\) the constant column is uniquely of degree 9. Up to nonzero \(t_i\) scalars, the three one-index columns are \((h+c_j)^3(h+c_k)^3\) for the three missing indices \(i\). Their degree \(6,5,4\) coefficient matrix is invertible: its rows are evaluations at \(c_i\) of
\[
 1,\qquad 3(S-c_i),\qquad 3(S^2+P-3S c_i+2c_i^2),\qquad
 S=\sum_\ell c_\ell,\quad P=\sum_{\ell<k}c_\ell c_k .
\]
The three two-index columns have degree \(3,2,1\) coefficients proportional to \(1,3c_i,3c_i^2\), again invertible. The remaining column is a nonzero constant. This works for every such pure anchor. The tested larger basis below includes the trilinear basis for all fixed \(\kappa\ne0\).

**One quadratic and two linear readings, nonpure.** For \(\kappa\ne0\), for each of the degree profiles \((2,1,1),(1,2,1),(1,1,2)\) the corresponding 12 polynomial columns are linearly independent off a fixed proper algebraic set of the five true anchors. The worksheet tests the integer coefficients
\[
 \prod_{i=0}^2 \bigl[t_i-\kappa(h+c_i)\bigr]^{e_i}
        (h+c_i)^{3(d_i-e_i)},\qquad 0\le e_i\le d_i ,
\]
directly over \(\mathbb F_{101}\). At \(\kappa=1\), choose \(\epsilon=1\), \(a=10,b_1=11,b_2=12\) and the other two opposite roots \(4,7\). Thus \(t=F(4)+F(7)-F(11)-F(12)\), and the rank is 12 for **each** of the three profiles. A nonzero minor over the prime field is nonzero in characteristic zero. To apply this to an arbitrary fixed nonzero \(\kappa\), scale these five anchor values and \(h\) simultaneously by \(\lambda\). The rational-function model on the resulting \(h/\lambda\) has exactly the same coefficient calculation with parameter \(\kappa/\lambda^2\) instead; the cleared denominator is multiplied by a common nonzero scalar. The displayed minors, as polynomials in that one parameter, are not identically zero (they are nonzero at 1). Since \(\kappa/\lambda^2\) takes infinitely many values for \(\lambda\in\mathbb Z_{>0}\), the rank-12 locus is nonempty for each fixed \(\kappa\). The minor is therefore a nonzero polynomial in the actual five anchor variables for that fixed \(\kappa\). Other slots/signs are obtained by relabelling or reversing all signs; the operation does not change rank. These specializations are only algebraic rank certificates; they need not complete to a true octet.

**Original root ledger and exact degree barriers.** The null set of a nonzero fixed-degree minor on the real five-anchor grid has \(O(n^4)\) points. For each such tuple, reveal one further root (at most \(n\) choices). A prescribed signed sum of two cubic scores has \(L\) completions when nonzero by the linear factor and residual quadratic. When it is zero, the equal/opposite aliases are removed; the remaining quadratic condition bounds the two signed roots by a constant depending on \(\kappa\). Thus the entire bad-anchor branch costs \(L n^5\). On good anchors any nonzero equation of the forecast degrees has only \(O(1)\) feasible \(h\), and all genuine roots there cost \(L\) by the fixed-\((h,t)\) marked-root receiver. Consequently the stated adaptive conditions, with **any single nonzero bounded-degree forecast equation chosen after the five anchors**, have total cost \(L n^5\); \(B\) offered equations cost \(L B n^5\). The distinction between algebraic adaptive dependence and a forecast that is already identically satisfied is essential.

In fact the cleared numerator degree is \(D=3\sum d_i\); the uniquely all-zero exponent has degree \(D\), while all others have degree at most \(D-3\) in the pure case or \(D-2\) in the nonpure case. Rank is therefore at most \(D-1\) or \(D\), respectively. At profile \((2,1,1)\) the pure 12 columns necessarily have a relation (and the test attains rank 11 in every orientation); at \((3,1,1)\) all 16 columns necessarily have a relation even in the nonpure case. A universal assertion treating those predictable identities as constraints would be circular. None of these receivers furnishes the forecast for arbitrary actual octets.

## 6. Finite exact checks

[GitHub Actions run 48781899473, job 149972194785](https://github.com/Su-long-ai/math/actions/runs/48781899473/job/149972194785) at [c9a7b221](https://github.com/Su-long-ai/math/commit/c9a7b221c766f951ef09178724941356699f4d33) checks 13,058 genuine bad-prime raw fixtures, including two with \(e=2,r>0\); 765 reduced words through mutation length 8; and twelve positive rows with 48 pairwise distinct real roots on the same smooth line-free \((h,t)=(-7,-271)\) fibre. It also supplies the rank calculation modulo 101 above and at \(\kappa=0,2,-7,13\). The maximal Pell root has 194 digits, consistent with an exponential height obstruction to using the example as a power-growth counterexample. The orbit and divisor statements are proved above; the finite checks do not bound the actual number of orbits across all \((h,t)\).


## 7. Forecast-free independence of five true recut parameters

The same five original anchors give **five** real recuts, rather than just the three balanced recuts of §5. For each of the four opposite roots \(b_j\), whose actual sign in the original signed score identity is \(\sigma_j\), exchange \(a,b_j\) while retaining their respective signs. When signs differ the new shores have a \(1+3\) and a \(3+1\) sign distribution; neither the Hadamard identity nor the marked-root divisor argument requires that distribution to be balanced. Use \(i=0\) for the original shore, and
\[
 h_i=h+c_i,\quad c_i=\sigma_i b_i-\epsilon a,\quad
 t_i=t+\sigma_i F(b_i)-\epsilon F(a)\quad (1\le i\le4).
\]
Here \(c_0=0,t_0=t\). The proper signed distinct-root restriction makes all \(c_i\) distinct. Define the five exact real Markoff parameters by
\[
 \mu_i=\frac{N_i(h_i)}{3h_i^3},
 \qquad N_i(s)=64(t_i-\kappa s)-4s^3 .
\]
They refer to the same real octet, not to separately chosen solutions of five cubic surfaces.

Fix any real \(\ell_0>3\). Outside at most \(L M^{1/\ell_0}n^5\) of the original proper octets, the five \(\mu_i\)'s are nonzero and **simultaneously for every prime \(\ell\ge\ell_0\)** give independent classes in \(\mathbb Q^\times/\mathbb Q^{\times\ell}\). In particular they give independent classes over \(\mathbb Q(\zeta_\ell)\) and their Kummer extension over this cyclotomic field has degree \(\ell^5\). Thus at any fixed excess above \(n^5\) and polynomial height \(M\le n^H\), choose \(\ell_0>H/\delta\); almost every genuine octet of a count \(n^{5+\delta}\) has this independence with a power-small exceptional fraction (taking the subpower factor sufficiently small).

For the proof, for each \(i\) freeze the five actual anchors and form
\[
 B_i=6t_i\prod_{j\ne i}\bigl((c_j-c_i)N_j(c_j-c_i)\bigr).
\]
Each \(N_j(c_j-c_i)\) is a nonzero polynomial in those five original independent variables. Indeed choose one opposite root different from the exchange roots used by \(i,j\); its cubic coefficient in \(t_j\) is a signed unit, and it does not enter \(c_j-c_i\). This holds also if either index is 0. The \(t_i\) are likewise nonzero polynomials. Zero specializations of the finitely many factors therefore give \(O(n^4)\) authentic exceptional anchor choices, cost \(L n^5\) by the two-score decoder as in §5. The \(B_i\) have polynomial height. Each equality \(h_i=0\) is paid by the fixed-\(h,t\) receiver; recover \(h\) from \(h_i\) and decode the original marked-root stock.

For any prime \(p\mid h_i\) with \(p\nmid B_i\), one has
\[
 v_p(\mu_i)=-3v_p(h_i)<0,\qquad v_p(\mu_j)=0\quad(j\ne i).
\]
The first follows from \(N_i(0)=64t_i\); for any \(j\ne i\), \(h_j\equiv c_j-c_i\bmod p\) and the corresponding numerator and denominator are units. In particular the private primes attached to different \(i\)'s are distinct. For a fixed prime \(\ell>3\) the absence of such a private prime \(p\ne\ell\) with \(\ell\nmid v_p(h_i)\) forces \(|h_i|\) to be a product of an integer supported on the primes of \(B_i\ell\) and a perfect \(\ell\)-th power. The integer support bound of §1 gives \(L\) choices up to height \(O(M)\), and the perfect power gives \(O(M^{1/\ell})\) choices. Recover each original \(h\) and use the original fixed-\(h,t\) decoder. This bounds the bad branch by \(L M^{1/\ell}n^5\), uniformly for primes \(\ell\ll\log M\). For \(\ell\) larger than, say, \(2+\lceil\log_2\max_i|h_i|\rceil\), all \(v_p(h_i)\) at \(p\mid h_i\) already lie below \(\ell\) and \(p=\ell\) causes no additional exception unless the only private prime is \(\ell\). Those latter primes larger than \(\log_2 O(M)\) can be handled for the cyclotomic claim without excluding them: at \(p=\ell\) the ramification index in \(\mathbb Q(\zeta_\ell)\) is \(\ell-1\), which is also a unit modulo \(\ell\). Thus one uses the simple support \(B_i\), not \(B_i\ell\), for all large \(\ell>\log_2 O(M)\), and merely pays the no-private-prime branch once. Taking a union over the at most \(O(\log M)\) smaller primes preserves the displayed bound.

For each retained prime \(\ell\), valuations at a private \(p\) read only \(\mu_i\), and their coefficient \(-3v_p(h_i)\) is a unit modulo \(\ell\). This proves independence. At primes of \(\mathbb Q(\zeta_\ell)\) above \(p\) these valuations are multiplied by either \(1\) or \(\ell-1\), again units modulo \(\ell\). Kummer theory then gives the claimed degree. Over \(\mathbb Q\) even one private prime for each \(i\) also certifies multiplicative independence with arbitrary integer exponents, with only \(L n^5\) exceptions by the same support count.

This is a necessary arithmetic structure on the original unmarked excess and requires no forecast of numerical \(\mu_i\)'s. It does **not** bound how many rational five-tuples have this structure, or how often the corresponding true octets occur across \((h,t)\). In particular the cyclic extensions as a whole are variable with the octet.


## 8. Constant-degree simultaneous power rigidity, down to squares and cubes

Here are stronger unweighted consequences of this same five-anchor construction. They do not assume an actual phase, a forecast about the unknown roots, or any prior choice of modulus.

**Uniform fixed binary norm ledger.** Fix a prime \(\ell\ge2\). For nonzero integers \(d_1,d_2,C\) of polynomial height, with \(C\ne0\), there are \(L\) bounded-height integers \(r,s\) solving \(d_1r^\ell+d_2s^\ell=C\), uniformly in these coefficients. To see this, set \(\alpha^\ell=-d_2d_1^{\ell-1}\). If the radicand is not a rational \(\ell\)-th power, the binomial is irreducible over \(\mathbb Q\). Indeed for an odd prime, some rational prime has an exponent not divisible by \(\ell\), whence the ramification degree in a field containing \(\alpha\) is a multiple of \(\ell\). At \(\ell=2\) the remaining possibility of a negative rational number with even valuations also gives degree two. The integral number \(d_1r-\alpha s\) has fixed norm \(d_1^{\ell-1}C\). There are \(L\) possible ideals dividing this norm, using only the bound on field degree. Within one principal ideal all such numbers differ by units of polynomial height; their logarithmic conjugate lattice has a fixed positive minimum spacing by Northcott at fixed degree, hence only polylogarithmically many ratios by packing (torsion is bounded as well). If the binomial splits off a rational root, express the equation as a difference \(r_0^\ell-s_0^\ell=C_0\) with integral inputs of polynomial height, clearing bounded-degree denominators in \(\alpha\). The nonzero \(r_0-s_0\) divides \(C_0\), and each difference gives a polynomial of degree \(\ell-1\) for \(s_0\). This also proves the split bound.

**Only one recut can lack a private non-\(\ell\) valuation.** For a fixed prime \(\ell\ne3\), use the \(B_i\) of §7 and include \(\ell\) if desired. Suppose two distinct indices have no prime \(p\nmid B_i\) with \(v_p(h_i)\not\equiv0\bmod\ell\). Then \(h_i=d_i x^\ell,\ h_j=d_j y^\ell\), with signed \(\ell\)-free \(d_i,d_j\) supported on the corresponding known \(B_i,B_j\), giving \(L\) kernels. But \(d_jy^\ell-d_ix^\ell=c_j-c_i\ne0\), so the binary norm ledger gives \(L\) choices for \(h\), and hence \(L n^5\) true octets globally. Consequently the five **unscaled** \(\mu_i\) have rank at least four modulo \(\ell\) in rational prime valuations, including for \(\ell=2\), outside \(L n^5\). Replace their early numerators by those of \(\mu_i-4\) and the same rank-four statement holds. A zero parameter among these alternatives is paid by its bounded-degree equation in \(h_i\). For pure \(\kappa=0\), the fifth unscaled class is also independent: if the four private primes leave any nonzero relation, it is supported only on the potentially silent index, forcing every rational-prime valuation of that parameter to be a multiple of \(\ell\). The next argument excludes this pure singleton possibility, including signed perfect powers.

**Five true scale-corrected parameters are saturated at every prime.** For any fixed \(\kappa\) put
\[
 \rho_i=h_i^2\mu_i+\frac{64\kappa}{3}
       =\frac{4(16t_i-h_i^3)}{3h_i}.
\]
Alternatively, use \(\rho_i'=h_i^2(\mu_i-4)+64\kappa/3=16(4t_i-h_i^3)/(3h_i)\) at every index. These are exact readings on the same original records, not a pure score substituted for \(t_i\). Use corresponding early evaluated numerator products in \(B_i\); they are nonzero by the argument of §7. Each private prime for \(h_i\) now sees the value \(-v_p(h_i)\) in its own parameter and zero in the other four, including at \(\ell=3\). The double-silent argument applies to **every** fixed prime \(\ell\).

It remains to rule out a relation supported on a sole silent index. If all valuations of \(\rho_i\) are multiples of \(\ell\), the two coprime-outside-\(6t_i\) integers \(h_i\) and \(16t_i-h_i^3\) have all their valuations outside \(6t_i\) divisible by \(\ell\). Thus \(h_i=d_1x^\ell,\ 16t_i-h_i^3=d_2y^\ell\) with \(L\) possible supported signed kernels and
\[
 d_1^3(x^3)^\ell+d_2y^\ell=16t_i\ne0.
\]
The binary norm ledger gives \(L\) choices for \(h_i\). This also proves the assertion for \(\rho_i'\) (replace 16 by 4) and the promised singleton exclusion for pure unscaled parameters when \(\ell\ne3\) (there the denominator exponent is 3, a unit modulo \(\ell\)). Thus the scale-corrected valuation matrix has rank five modulo **each fixed prime** away from \(L n^5\) original octets.

For any \(\eta>0\) this can be simultaneous at **all** primes with \(O_\eta(M^\eta n^5)\) exceptions, uniformly on original stock. For small primes \(\ell\le C_\eta\) the finite union of preceding fixed-degree bounds suffices. For \(C_\eta<\ell\ll\log M\), it suffices to exclude even one silent \(h_i\); the elementary bound \(L M^{1/\ell}n^5\) from §7, without using the norm ledger, is uniform and summable over these primes. For \(\ell>\log_2 O(M)\), any one private prime dividing \(h_i\) is already nonzero modulo \(\ell\); the no-private-prime branch has cost \(L n^5\) and is removed once. Take \(C_\eta>2/\eta\) and use the spare subpower margin. Therefore the five columns of the rational-prime valuation matrix generate a saturated rank-five sublattice. Indeed the greatest common divisor of its maximal minors is one precisely when it has rank five over every prime field. In particular their exact values give independent classes modulo every \(m\)-th power of rationals, regardless of signs (the conclusion already holds for the underlying valuations). On pure unscaled values the corresponding saturation holds at every prime other than 3.

**Arbitrarily many fixed cubic probes on the same true recuts; more general power matching.** Fix an integer \(k\ge2\) and a finite list \(\mathcal B\subset\mathbb Q^\times\) of distinct nonzero rationals. For every \(i,\beta\) put
\[
 Q_{i,\beta}=\frac{t_i}{h_i^k}-\beta .
\]
Then these \(5|\mathcal B|\) exact readings generate independent classes modulo \(k\)-th powers in \(\mathbb Q^\times\), and also over \(\mathbb Q(\zeta_k)\), outside \(L n^5\) genuine original octets. In particular \(k=3\) gives arbitrary fixed banks of shifted, corrected Markoff readings: \(\mu_i+64\kappa/(3h_i^2)=(64/3)(t_i/h_i^3)-4/3\), and the omitted shift is only the one making the cubic numerator coefficient zero. If \(\kappa=0\), no correction is needed. For \(k=2\) the probes are exact physical raw-square-scaled score readings, not the original trace itself.

To prove it, clear the fixed rational constants in the integer numerator polynomials \(P_{i,\beta}(h)=u_\beta t_i-v_\beta(h+c_i)^k\), with \(u_\beta v_\beta\ne0\). On the early good anchor locus, every such numerator is relatively prime to all other numerator polynomials, as well as to the five \(h+c_j\). For \(i\) fixed, any two distinct shifts could have a common root only if \(t_i=0\). Against a linear polynomial \(h+c_j\), evaluate at its root, then vary an unused opposite anchor to see a nonconstant \(t_i\). For two distinct indices \(i,j\), keep \(c_i,c_j\) and \(D=t_j-t_i\) fixed while varying an unused opposite root, so \(t_i\) varies. A shared root must solve
\[
 (s+c_j-c_i)^k-\lambda s^k=C_{\beta,\beta'}D
\]
for fixed nonzero \(\lambda,C_{\beta,\beta'}\). That left-hand polynomial is nonconstant: unequal leading coefficients give degree \(k\), and equal ones give degree \(k-1\) because \(c_j-c_i\ne0\). There are finitely many \(s\), hence finitely many possible \(t_i\). The desired pairwise resultants are therefore nonzero polynomials of the five true roots. All their zero specializations cost \(L n^5\) as before. Their product, along with the fixed coefficient primes and primes dividing \(k\), is a known nonzero integer of polynomial height. A prime outside it dividing one evaluated \(P_{i,\beta}\) divides none of the other evaluated numerators or any denominator.

Fix \(\ell\mid k\) prime and one index \((i,\beta)\). If all its private numerator-prime valuations are multiples of \(\ell\), write \(P_{i,\beta}(h)=d y^\ell\) with one of \(L\) signed supported kernels (the numerator-zero case already has boundedly many \(h\)). This forces
\[
 v_\beta\bigl(h_i^{k/\ell}\bigr)^\ell+d y^\ell=u_\beta t_i\ne0,
\]
and outside \(L n^5\) original octets the binary norm ledger excludes this for every index and every prime dividing \(k\). The remaining stock provides a diagonal valuation minor modulo each \(\ell\mid k\); such minors give injectivity also modulo the corresponding powers \(\ell^a\), by elementary lifting, and then modulo \(k\). Over the cyclotomic field the primes used are prime to \(k\) and so remain unramified; valuations at primes above them still certify the identical independence. This is a constant-degree structure theorem about exact physical values. No theorem here says that these varying number fields or residue characters mix across \((h,t)\), and it does not replace the missing global \(n^5\) count.

[GitHub Actions five-port fixture, run 48782596965/job 149974633843](https://github.com/Su-long-ai/math/actions/runs/48782596965/job/149974633843): the equal true four-cube sums on positive roots \((2,3,4,33)\) and \((1,11,17,31)\), with marked root 3 and signed first shore \((2,3,-17,-31)\), give \(h_i=(-43,-42,-13,-47,-57)\). The five unscaled \(\mu_i\) have diagonal valuation matrix \(-3I_5\) at the actual primes \(43,7,13,47,19\), respectively; the scaled ports use the exact factor \(h_i^2\). This checks actual sign retention including the two unbalanced recuts, not statistical independence or the unrestricted count.


### Quantitative menu growth and second exact regression

For any \(\eta\in(0,1)\), the same matching-power proof permits a **preassigned** menu \(|\mathcal B|\le (\log(3M))^{\eta/8}\) of rational heights \(M^{O(1)}\), with \(O_{k,\eta}(M^\eta n^5)\) exceptions. Keep the necessary product of bad resultants separately for each port: it involves only \(O(|\mathcal B|)\) fixed-degree polynomials, with logarithmic height \(O(|\mathcal B|\log M)\). For \(\epsilon=\eta/4\), the logarithm of the support Euler product is
\[
 O_\epsilon\!\left((|\mathcal B|\log M)^{1-\epsilon}\right)=o(\log M),
\]
using the crude sum over the smallest possible primes; \((1+\eta/8)(1-\eta/4)<1\). Rankin therefore counts its bounded-height supported kernels with at most \(M^{\eta/4+o(1)}\) choices. Unions over the polylogarithmically many ports and pairs are negligible. Each bad anchor resultant still has fixed degree separately; each uniform norm calculation still uses the fixed exponent \(k\) and polynomial input height. This gives growing actual independence at any fixed polynomial-height excess by taking \(\eta\) small enough. Prescribing the menu *adaptively* after the five anchors can force a resultant identity and is not allowed in this enlargement.

[GitHub Actions probe-bank run 48783206204/job 149976725782](https://github.com/Su-long-ai/math/actions/runs/48783206204/job/149976725782) at [272cc44e](https://github.com/Su-long-ai/math/commit/272cc44e28e2eb63c6c9e42526af9c7e69dfffda) checks both the true positive pure octet above and the eight distinct actual roots \((5,6,7,36)\), \((4,14,20,34)\) for the single nonpure fixed cubic \(\kappa=-154\). It verifies all physical recut identities from their signed roots, including the corrected readings, and finds 15 distinct diagonal-witness primes for each of the six combinations of the two octets and \(k=2,3,4\) (three shifts at each of five recuts). This is a finite genuine regression, not the proof of the general resultants or any finite-field character estimate.


### Number-field forecasts without a height condition on the field

After seeing the same five true anchors, allow the forecast of any number field \(K\) of degree at most \(D_0\), with **no bound on its discriminant or defining coefficients**. Take the same preassigned matching-power probe bank. Outside \(O_{k,\mathcal B}(L D_0 n^5)\) original octets, the \(5|\mathcal B|\) probe classes remain independent modulo \(k\)-th powers even over \(K(\zeta_k)\). The guaranteed Kummer extension there has degree \(k^{5|\mathcal B|}\). With the growing menu and its height hypotheses above, the exceptional bound is \(O_{k,\eta}(M^\eta D_0n^5)\).

For each prime \(\ell\mid k\), the group of rational \(\ell\)-power classes whose \(\ell\)-th roots lie in \(K(\zeta_k)\) has size at most \([K(\zeta_k):\mathbb Q(\zeta_\ell)]\ll_k D_0\). Indeed \(\mathbb Q\to\mathbb Q(\zeta_\ell)\) is injective on these classes by the norm and the degree prime to \(\ell\), and the compositum of their Kummer subextensions lies in \(K(\zeta_k)\). For any such class that actually occurs as a nonzero exponent-vector product of probes, choose one actual occurrence's product as a representative \(u\in\mathbb Q^\times\), with exponents reduced to \(0,\dots,\ell-1\). The numerator and denominator have polynomial height for a fixed menu, and logarithmic height \(O(|\mathcal B|\log M)\) in the growing case. This existence choice avoids any field-height assumption.

For an actual record yielding a relation in that class \(u\), select any port with nonzero exponent modulo \(\ell\). Outside its early resultant product and the support of \(u\), a private numerator prime of that port cannot have valuation nonzero modulo \(\ell\): otherwise it detects the nonzero power of exactly that port and contradicts the product class \(u\). Thus the same binary norm ledger, with the enlarged early support, gives at most \(L\) (or the preceding \(M^{\eta/4+o(1)}\)) integer \(h\)'s per choice of class and port. There is no need to enumerate complete exponent vectors. The label count, the marked-root decoding, and summation over the five anchors give the announced bound.

Finally the absence of any relation modulo \(\ell\) over \(K(\zeta_k)\), for every \(\ell\mid k\), implies independence modulo \(k\). To divide a hypothetical relation's exponents repeatedly at a prime \(\ell^a\parallel k\), the root of unity of order dividing \(\ell^j\) introduced after \(j<a\) divisions is already an \(\ell\)-th power in \(K(\zeta_k)\). Thus the prime-level independence applies at each step, forcing all coefficients to be divisible by \(\ell^a\), for every prime divisor. This is an exact algebraic receiver for a known field before the unmarked roots, not a control on a field chosen after seeing the full octet.


## 9. Different genuine \(h\)'s: an unconditional large-sieve receiver for supplied rare patterns

This is a cross-\(h\) summation criterion, distinctly weaker than automatically supplying a pattern. It does not invoke effective Chebotarev for the variable fields.

Fix the same five actual anchors. Let \(P=M^\vartheta\) for fixed \(0<\vartheta<1\), and let \(\Pi\) be the primes \(P<q\le2P\) in the fixed progression \(1\bmod\ell\), for prime \(\ell\mid k\), omitting primes dividing the five nonzero \(t_i\)'s, the fixed denominators, or any numerator of a difference between menu entries. Take \(r=|\mathcal B|=O(\log^A M)\) with rational menu entries of polynomial height, so only \(O_{\vartheta}(r^2)\) bad primes are omitted. In particular \(\sum_{q\in\Pi}\log q\asymp_\ell P\). At each such \(q\), prescribe at most \(D\) whole order-\(\ell\) character patterns in the \(r\) readings \(t_i/h_i^k-\beta\), after the five roots but not after \(h\); allow a different table for every \(q\). One may permit a match at any of the five recuts, still with only \(5D\) total choices. Only count true unit readings with \(h_i\not\equiv0\bmod q\).

For a fixed table entry, use the single-variable expansion of its indicator at \(\lambda=t_i/h_i^k\). Every nonprincipal term is a character of \(\prod_{\beta}(\lambda-\beta)^{e_\beta}\) with distinct roots, exponents \(0\le e_\beta<\ell\) and at least one nonzero exponent. It is not an \(\ell\)-th power, so the [Weil multiplicative bound, Theorem 11.23 in Iwaniec–Kowalski](https://people.math.ethz.ch/~kowalske/ik-ant-exp-sums.pdf) bounds it by \(O(r\sqrt q)\). The expansion coefficients have total absolute value one before summing the at most \(5D\) patterns, and the finitely many deleted roots contribute at most \(O(r)\). Returning from \(\lambda\) to \(h\) multiplies the allowed residues by at most \(k\) since \(t_i\) is a unit. Consequently there are at most \(\tau P\) allowed \(h\)-residues at each \(q\), with
\[
       \tau=C_kD\bigl(\ell^{-r}+r/\sqrt P\bigr)
\]
for an adequate fixed constant.

Let \(w\) be the number of distinct genuinely completed \(h\)'s matching such a prescribed table at at least \(f|\Pi|\) primes each; the primes of match may depend on each real \(h\). Write \(m_q\) for the number of these genuine \(h\)'s that match at \(q\). On matching \(h\)'s at \(q\), the number of ordered distinct pairs of equal residue is at least \(m_q^2/(\tau P)-m_q\). A pair of unequal true \(h\)'s contributes at most \(\log |h-h'|\le\log(8M)\) to its prime-log weighted count. This is the [Gallagher larger sieve](https://matwbn.icm.edu.pl/ksiazki/aa/aa18/aa1819.pdf) applied to the variable matching stocks, with exact Cauchy over them:
\[
 \begin{split}
 \sum_{q\in\Pi}\left(\frac{m_q^2}{\tau P}-m_q\right)\log q
       &\le w(w-1)\log(8M),\\
 \sum_{q\in\Pi}m_q^2&\ge f^2|\Pi|w^2 .
 \end{split}
\]
If \(f^2/\tau\ge C'_{k,\ell}\log(8M)\), these imply \(w\ll_{k,\ell}\tau P/f^2\). Since each feasible \(h\) binds the true remaining three roots at cost \(L\), the full original count for these supplied tables is
\[
              \ll_{k,\ell} L\,\frac{\tau P}{f^2}\,n^5 .
\]
For example \(r\) a sufficiently large fixed multiple of \(\log\log M\) suffices to pay \(O(M^\eta n^5)\) with \(P=M^{\eta/2}\), when each table has polylogarithmically many entries and the matching fraction is any prescribed inverse power of \(\log M\). The true score and root stock are untouched; if there is also an original prime condition, this receiver is applied only to its genuine substock and the primes \(q\) here form a new checking bank. There is no implication from rational Kummer independence alone, or from one original prime's character bias, that most records match common rare tables across these checking primes. That is the remaining potential supply step if this receiver is used in a global argument.
