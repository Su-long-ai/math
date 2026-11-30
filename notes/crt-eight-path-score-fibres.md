# Same-score CRT four-paths: a two-length cut and a sharp single-fibre obstruction

Let \(A\subset[1,M]\cap\mathbb Z\), \(|A|\asymp\sqrt M\), and let the actual root graph for distinct primes \(p,q\asymp P\) be simple, with maximum degree \(\Delta\). Its edges are roots, and their row/column labels are residues modulo \(p,q\). This concerns the simple eight-cycle branch of [the magnetic inverse](crt-magnetic-eight-cycle-inverse.md), not the figure-eight branch. All conclusions below retain actual roots in \(A\).

An oriented four-path from a \(p\)-row \(x\) to a different \(p\)-row \(w\), with ordered actual edge labels \((a,b,c,d)\), has
\[
 a\equiv b\pmod q,\quad b\equiv c\pmod p,\quad c\equiv d\pmod q,
 \qquad t=a^3-b^3+c^3-d^3.
\]
A simple eight-cycle of signed score zero is exactly two such paths with identical \(x,w,t\), and with no common graph vertices except \(x,w\). Choosing the orientation and start contributes an absolute constant.

## 1. An adaptive two-length cut

After the first three consecutive actual edges \((a,b,c)\) have been exposed, allow a list of at most \(J\) pairs of rational functions \(v(U),k(U)\) of degree bounded by a fixed \(D\) and coefficient height \(M^{O(1)}\). The list may depend on \(A,p,q,a,b,c\). Restrict to cycle pairs whose other path \((a',b',c',d')\) satisfies
\[
 d'-d=v(a'),\qquad c'-b'=k(a').
\tag{1}
\]
Require each offered pair of functions to satisfy the nonidentity
\[
 \mathcal K(U)=4(a^3-U^3)+4(c^3-b^3)-k(U)^3+v(U)^3\not\equiv0.
\tag{2}
\]
Only evaluations at which both predictors are defined and nonzero integers can count. Then the number of ordered cycle pairs is
\[
 \boxed{O_{D,\eta}(M^\eta J P\Delta^4).}
\tag{3}
\]
In particular \(v\) can be any prescribed rational affine function and \(k\) any prescribed nonzero integer constant: the coefficient of \(U^3\) in (2) is the cube of the rational slope of \(v\) minus 4, which never vanishes.

**Proof.** There are \(O(P\Delta^3)\) first triples, by exposing the actual consecutive edges in order. For each listed pair of functions choose \(a'\) on the \(p\)-row of \(a\), in at most \(\Delta\) ways. Write \(v=v(a')\), \(k=k(a')\), \(Y=2d+v\), and \(Z=2b'+k\). Equality of the exact path scores is
\[
 3kZ^2-3vY^2=\mathcal K(a').
\tag{4}
\]
Indeed \(4((z+e)^3-z^3)=e^3+3e(2z+e)^2\); apply this to \(d'-d\) and \(c'-b'\) after moving the known roots to the other side. For nonzero right-hand side, the integral equation (4), with nonzero coefficients and variables of polynomial height, has \(O_\eta(M^\eta)\) solutions. These determine the four remaining roots \(d,d',b',c'\) uniquely, before imposing their membership or residue conditions.

For completeness, the uniform binary norm bound follows by writing \(A_0u^2+B_0v^2=C_0\), \(A_0B_0C_0\ne0\); multiply by \(A_0\), write \(-A_0B_0=g^2D_0\) with \(D_0\) signed squarefree, and obtain \((A_0u)^2-D_0(gv)^2=A_0C_0\). If \(D_0=1\), factor a difference of squares. Otherwise the integral element \(A_0u+gv\sqrt{D_0}\) generates an ideal of norm \(|A_0C_0|\) in the maximal quadratic order. There are at most \(\tau(|A_0C_0|)^2\) such ideals, uniformly in the field, by prime ideal factorization. Two generators of the same ideal differ by a unit. In an imaginary quadratic field there are at most six units; in a real one both embeddings are bounded by \(M^{O(1)}\), and a nonzero norm bounds each absolute embedding below by \(M^{-O(1)}\). A real quadratic unit larger than one has size at least \((1+\sqrt5)/2\), by its integral trace and norm \(\pm1\), so there are \(O(\log(2M))\) eligible unit multiples. This proves the bound.

If \(\mathcal K(a')=0\), the degree bound and (2) give only \(O_D(1)\) possible \(a'\), not \(\Delta\). For each, choose \(d\) in the column of \(c\) in at most \(\Delta\) ways. Now (4) fixes at most two \(Z\), since \(k\ne0\). This has the same budget and proves (3), even when the conic splits into rational lines. Poles do not contribute.

For \(P\asymp n^{1-\kappa}\) and \(\Delta\ll n^{\kappa+4\delta}\), the exponent for fixed \(J\) is \(1+3\kappa+16\delta\), up to \(M^\eta\), against the magnetic lower scale \(n^{6\kappa-14\delta}\). Thus this cut is negligible for \(30\delta<3\kappa-1\) and small enough \(\eta\). More generally one can allow \(J=n^j\) for any \(j<3\kappa-1-30\delta\), with \(\eta\) adjusted. A concrete instance is
\[
 d'-d=a'-a,\qquad
 a-b+c-d=a'-b'+c'-d',
\]
since then \(k=c-b\) is already known. The case of varying independent exact lengths is not estimated by (3).

## 2. Actual \(\asymp\Delta\) disjoint paths in a single fibre

Fix \(1/3<\kappa<1/2\), and take increasing pairs of primes \(p,q>3\) with \(P=\max(p,q)\le2\min(p,q)\); they can both be inert (\(2\bmod3\)). Set
\[
 M=\lceil P^{2/(1-\kappa)}\rceil,\quad N=\lfloor\sqrt M\rfloor,\quad
 A_0=p,\quad B_0=p+q,
\]
and choose an integer \(u\) coprime to \(pq\) in \([M/(1000P^2),M/(500P^2)]\). This interval tends to infinity. For each integer \(T\) in either \([M/(10P),M/(8P)]\) or \([M/(4P),M/(3P)]\), use the four-path
\[
\begin{aligned}
 a(T)&=A_0T+B_0^2u, & b(T)&=B_0T+A_0^2u,\\
 c(T)&=B_0T-A_0^2u, & d(T)&=A_0T-B_0^2u.
\end{aligned}
\tag{5}
\]
All roots are positive and macroscopic in \([1,M]\). The signed score is exactly \(2(B_0^6-A_0^6)u^3\), independent of \(T\), by cancelling the two \(T^2\) coefficients of the symmetric cube differences. The exact ordinary defect is also fixed, \(2(B_0^2-A_0^2)u\).

The start and end rows are the fixed distinct residues \(+B_0^2u,-B_0^2u\bmod p\). The middle row is \(B_0T\bmod p\). The two distinct columns are \(A_0T+A_0^2u,A_0T-A_0^2u\bmod q\), since \(B_0\equiv A_0\bmod q\). Pick \(K=\lfloor cN/P\rfloor\) parameters for an absolute \(c>0\), split as evenly as possible between the two intervals. At each step avoid the two outer rows and all previous middle rows by excluding at most \(K+2\) residues for \(T\bmod p\). Avoid both new columns coinciding with any previous column by excluding at most \(4K\) residues modulo \(q\). Both are possible because \(N/P=o(P)\). Each parameter interval is longer than \(pq\) for large \(P\), because \(M/P\gg P^2\) when \(\kappa>1/3\). CRT realizes any chosen pair of residues in the required interval.

Thus all \(4K\) actual edge labels are distinct (indeed their CRT cells are distinct), and every two paths form a genuine simple eight-cycle with exact score zero. For the \(\gg K^2\) pairs chosen across the two parameter intervals, all eight consecutive ordinary gaps on the cycle are \(\gg M\): inside either path the gaps have sizes \(2A_0^2u\) and \(|(A_0-B_0)T\pm(B_0^2-A_0^2)u|\); the connecting gaps are \(A_0|T-T'|\). This asserts only consecutive gaps, not all 28 pairwise distances.

Pad by any \(N\) different integers in \([1,2N]\) whose CRT cells avoid the displayed roots. This is possible since \(2N<pq\) and \(4K=o(N)\). The resulting \(A\) has \(n\asymp N\); its CRT graph is simple and has maximum degree \(O(N/P)\) (at most \(K\) on any witness row and 2 on any witness column, plus at most \(2N/\min(p,q)+1\) padding edges at any vertex). Hence the residue-class deletion threshold in the magnetic inverse does not remove the witness.

The modular fourth-moment regularity used there can also hold, without a claim about the scalar eighth moment. For inert \(p,q\) the cube map permutes residues modulo \(R=pq\). Instead pad by an independent Bernoulli \(N/R\) sample from unused residues, realized by positive representatives in \([1,R]\). With probability tending to one its size is \(\asymp N\) and the maximum row and column degrees are \(O(N/P)\), by binomial tail bounds and \(N/P\) being a fixed power of \(P\). Its expected modular fourth moment is \(O(N^4/R+N^2)\): four distinct roots give at most \(R^3\) labelled residue quadruples; with exactly three distinct roots there are \(O(R^2)\), since a nonzero coefficient \(\pm1\) or \(\pm2\) can be inverted on the cube labels; remaining patterns cost \(O(N^2+N)\). Markov gives a positive-probability choice with this bound. The witness set of size \(4K\) contributes \(O(K^3)\) by injectivity of cube labels. Combining their \(L^4\) norms on \(\mathbb Z/R\mathbb Z\) gives \(E_{4,R}(A)\ll N^4/R\), since \(R<N^2\) and \(K^3\ll N^4/R\).

For this one fixed actual graph there are \(\asymp\Delta\asymp n^\kappa\) internally disjoint paths in the prescribed \((x,w,t)\) fibre; the upper bound for the size of a disjoint family is the degree of the start row. This exceeds \(n^{3\kappa-1}\) by a fixed power because \(\kappa<1/2\). A uniform subthreshold pointwise bound from just \((x,w,t)\), even with simplicity, long consecutive gaps and modular fourth-moment regularity, is therefore false. The displayed paths belong to the cut in Section 1: the aligned endpoint increments both equal \(A_0(T'-T)\), and the internal increment \(c-b=-2A_0^2u\) is fixed. The construction exhibits only \(\asymp\Delta^2\) cycle pairs, and does not give a near-maximal scalar moment or refute an average bound on the complement.

## 3. A \(p^3\) obstruction to an unbalanced affine-line witness

Suppose a pair of internally disjoint paths also lies on a rational affine line of constant exact cubic score in the ordered four-root coordinates. Use its primitive integer direction \((v_1,v_2,v_3,v_4)\), so the difference between the two path tuples is an integral multiple \(m v\). The distinct middle rows imply \(p\nmid m v_2 v_3\) and \(v_2\equiv v_3\bmod p\). The prescribed endpoint rows imply \(p\mid v_1,v_4\). In the homogeneous cubic direction equation,
\[
 v_2^3-v_3^3=v_1^3-v_4^3,
\]
the right side is divisible by \(p^3\), while \(v_2^2+v_2v_3+v_3^2\) is a \(p\)-unit for \(p>3\). Thus \(p^3\mid v_2-v_3\). The quadratic coefficient of the line equation also gives \(p^2\mid b-c\), because
\[
 b v_2^2-c v_3^2=a v_1^2-d v_4^2
\]
is divisible by \(p^2\). The same holds for the other middle chord.

If \(v_2=v_3\) then \(v_1=v_4\) and this pair lies in the concrete two-length cut of Section 1. Otherwise \(\max_i|v_i|\ge p^3/2\), and the line has \(O(1+M/p^3)=O(n^{3\kappa-1})\) integer points in the whole cube \([1,M]^4\), apart from any \(A\)-membership. This is independent of the modular fourth moment. The bound merely reaches the borderline exponent for the residual affine-line path count; it does not give the fixed power saving demanded by the magnetic hypothesis, and no such slope constraint is implied for two points whose connecting line is not contained in their level.

If in addition the distinct endpoint rows are opposite, \(a\equiv-d\not\equiv0\bmod p\), the linear coefficient of the line equation gives \(a^2v_1\equiv d^2v_4\bmod p^2\), using \(b\equiv c\bmod p^2\) and \(v_2\equiv v_3\bmod p^3\). Since \(v_4\) is divisible by \(p\), this forces \(v_1\equiv v_4\bmod p^2\). The right-hand side of the direction cubic then has an additional factor of \(p\), and \(p^4\mid v_2-v_3\). For fixed \(\kappa<1/2\), \(p^4>2M\) at sufficiently large scales, so this forces exact balance and puts the entire opposite-row affine-line branch in Section 1.
