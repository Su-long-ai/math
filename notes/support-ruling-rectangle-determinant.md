# A rectangular projective determinant for the two true ruling ratios

**Main local conclusion.** On a fixed true nonzero scalar level and a fixed modular gap ratio at \(p=M^{1+o(1)}\), \(n=|A|=M^{1/2+o(1)}\), **every fixed bounded-degree algebraic curve** of the actual two ruling ratios supports at most \(O_\epsilon(nM^\epsilon)\) records. In particular the restriction “nonsplit” in the preceding [implicit-trajectory checkpoint](support-tangent-carry-implicit-trajectories.md#6-beyond-conics-all-nonsplit-implicit-curves) is no longer needed. Generic high-genus split projections and their bad reduction/extreme tangency at the first prime are included. This does **not** assert there is any such curve in an unrestricted bad class. The main theorem stays open.

Write \(j=x-y,\ j'=z-w,\ q=q(x,y),\ q'=q(z,w)\),
\[
              t=jq-j'q'\ne0,\qquad
              \rho=[j:j'],\quad \sigma=[q':q].
\]
Assume the original unit row at a good \(p\mid t\) and fix \(\rho=\alpha\bmod p\). Then also \(\sigma=\alpha\bmod p\), though the high-degree estimate below uses only the first congruence. A fixed modular Jacobi phase \(\lambda=\Omega/V\bmod p\) allows at most two such \(\alpha\)'s. We always count actual roots, not just projected residues.

## 1. An anisotropic height bound for curves in two projective lines

Let \(\Phi\) be a primitive, absolutely irreducible bihomogeneous equation of bidegree \((a,b)\) over \(\mathbb Q\), \(b\ge2\), with bounded degrees and polynomial-height coefficients in the scale \(M\). For its rational points write primitive pairs \(\xi=[\xi_0:\xi_1]\), \(\eta=[\eta_0:\eta_1]\), with
\[
     |\xi_i|\le X_i,\quad X_i\ge1,\qquad |\eta_i|\le M^{O(1)},\quad X_i\le M^{O(1)}.
\]
Uniformly in these boxes,
\[
            \#\{(\xi,\eta):\Phi=0\}\ll_\epsilon M^\epsilon (X_0 X_1)^{1/b}.          \tag{1}
\]
Constants may depend on the fixed degrees and polynomial-height exponents. The \(M^\epsilon\) is essential in this argument. The point is to pay the **product** of the two first-coordinate widths, with the second projective height absorbed into a genuinely lower-order determinant cost. Using only the largest width loses a power on an unbalanced first-prime lattice.

Here is a proof, adapting the local determinant device in D. R. Heath-Brown, [*The density of rational points on curves and surfaces*, §3, especially Lemma 5](https://arxiv.org/pdf/math/0405392). See also Manh Hung Tran's [bihomogeneous evaluation matrix and local divisibility argument, §3](https://arxiv.org/pdf/1605.07856). The specific rectangular bidegree/box specialization below is derived here, not attributed verbatim to either paper. Choose an integer \(k\) large in terms of the desired \(\epsilon\) and the fixed bounds, and use ALL \(s=(k+1)b\) monomials of bidegree \((k,b-1)\). None of their nonzero linear combinations can vanish identically on \(\Phi\): the degree in the second pair is strictly smaller than \(b\). For any \(s\) points the determinant of their integer evaluations satisfies
\[
 |\det|\le s!\,(X_0X_1)^{bk(k+1)/2}\,(M^{O(1)})^{(b-1)s}.                         \tag{2}
\]

Choose auxiliary primes \(\ell\) of size \(Q=M^\theta(X_0X_1)^{1/b}\), with \(\theta>0\) a sufficiently small fraction of the desired final \(\epsilon\). These primes are not claimed to divide any record or to carry any pre-existing second label. If the points reduce to one smooth \(\mathbb F_\ell\)-point, then
\[
                                \ell^{s(s-1)/2}\mid\det .
\]
In the two projective pairs use coordinates that are units in this residue class; dividing each evaluation row by their appropriate powers preserves determinant valuation. In that affine chart one partial derivative of the equation is a unit. Lift about any one of the actual \(\ell\)-adic points of the class; the formal implicit function theorem expresses the other coordinate as a convergent Taylor series with integral \(\ell\)-adic coefficients in the increment of the free coordinate. That increment is in \(\ell\mathbb Z_\ell\). Each monomial row is evaluated from the same series, so by multilinearity only distinct powers \(i_1<\cdots<i_s\) can contribute; their sum is at least \(0+\cdots+s-1\). One can truncate at the target precision to avoid infinite determinants. This is the local determinant bound. Dividing the exponent of \((X_0X_1)\) in (2) by \(s(s-1)/2\) gives \(k/[b(k+1)-1]\le1/b\); the remaining logarithmic terms cost \(O((\log M)/k)\) at fixed degrees. Choose \(k\) large enough, and (2) is strictly smaller than the asserted divisor, so all these determinants vanish. Thus all points in this good class lie on an auxiliary biform of bidegree \((k,b-1)\) not containing \(\Phi\); their number is bounded by \(a(b-1)+bk\) by intersection on \(\mathbb P^1\times\mathbb P^1\). If there are fewer than \(s\) points the same bounded conclusion is immediate.

No uniform smoothness or good reduction assumption at any *prescribed* prime is necessary. There are \(O_{a,b}(\ell)\) residue points on the nonzero reduced biform: all but \(O_a(1)\) first coordinates give a nonzero second-coordinate form and at most \(b\) roots. Exact singular points in characteristic zero are bounded by the fixed degree. At each smooth actual point at least one homogeneous first derivative is a nonzero integer of polynomial height, since all inputs and coefficients have that height. Take a fixed list of distinct primes of size \(\asymp Q\) whose product exceeds this height; e.g. apply Bertrand in a fixed number of disjoint dyadic intervals, since \(Q\ge M^\theta\). At least one derivative is a unit at some prime of the list for each smooth actual point. In a unit affine chart it supplies a nonzero affine partial by the Euler identities at a zero of a bihomogeneous form. This places every such point in one of \(O_{a,b,\theta}(Q)\) good classes, possibly at different auxiliary primes. Together with the class bound, this proves (1).

## 2. Apply to the genuine fixed prime and normalize the integer lifts

First take \((j,j')/\gcd(j,j')\), which is still in \(\Lambda=\{(u,v):u=\alpha v\bmod p\}\) since the gaps are \(p\)-units. This lattice has index \(p\). Take a shortest primitive-in-lattice vector of length \(H\ll\sqrt p\) and a reduced complementary basis vector of length \(O(p/H)\), obtained by reducing its parallel component modulo the first vector; its perpendicular length is exactly \(p/H\). By taking determinants against this basis, the primitive gap pair has integral basis coordinates of widths
\[
                        X_0\ll 1+M/H,\qquad X_1\ll 1+MH/p.
\]
Their gcd is one: a common factor would divide both original primitive gap coordinates. At \(p=M^{1+o(1)}\) their product is at most \(M^{1+o(1)}\); no balanced-lattice or high-projective-height assumption is required. The cofactor pair, made primitive, has coordinates of size \(O_P(M^2)\). Transform the original biform by the first lattice basis and divide out any common integer content; degrees, geometric irreducibility and polynomial height are preserved, since the change is invertible over \(\mathbb Q\). Formula (1) thus gives
\[
           O_{\epsilon,d}\big(M^{1/b+o(1)+\epsilon}\big)
\]
projective pairs. Each pair gives only divisor-many actual records: choose primitive signed representatives \((m,n_0)\), \((u,v)\) and write \((j,j')=h(m,n_0), (q',q)=e(u,v)\). The true identity
\[
                         he(mv-n_0u)=t
\]
makes \(mv-n_0u\ne0\) and leaves divisor-many \(h,e\) (including signs). These pin both nonzero chord scores, with divisor-many actual endpoints. The bound is linear or better on the critical band for every \(b\ge2\); for \(b\ge3\) there is a strict saving even against \(n\).

If the irreducible relation has \(b=0\), it pins the exact gap direction and the previous [gap ratio/zero-norm argument](support-physical-lorentz-planes.md) gives \(O(M^\epsilon n)\). If \(b=1\), one can avoid an implicit rational-point theorem entirely. Irreducibility gives \(\sigma=[A(m,n_0):B(m,n_0)]\) on a primitive gap pair, with coprime integral binary forms of the same degree \(a\). Their simultaneous vanishing is impossible projectively. The integer \(h_0=\gcd(A(m,n_0),B(m,n_0))\) divides a fixed polynomial-height nonzero resultant by the two homogeneous Bézout identities and \(\gcd(m,n_0)=1\). Both physical contents \(h,e\) divide \(t\). Hence the true identity forces the binary form
\[
              F(m,n_0)=mB(m,n_0)-n_0 A(m,n_0)
\]
to take one of only divisor-many nonzero signed values \(t h_0/(he)\). A zero form cannot occur on a nonzero true level. If \(F\) has two or more geometric roots on the projective line, the bounded-height norm/divisor proof in [§2 of the previous note](support-tangent-carry-implicit-trajectories.md#2-reduce-rational-trajectories-to-polynomial-maps-on-entire-integer-progressions) gives divisor-many primitive \((m,n_0)\): either two rational linear factors have fixed divisor values, or a rational irreducible binary factor has degree at least two and the bounded embeddings norm bound applies. If \(F\) has just one geometric root, it is a power of a rational linear form times a fixed scalar. Fixing its value fixes only boundedly many values of that linear form. After fixing the physical common \(h\mid t\), the **actual gaps** lie on divisor-many affine lines, each paid at \(O(M^\epsilon n)\) by the [true gap-curve theorem §6](long-affine-cubic-projection-witnesses.md#6-a-fixed-level-joint-ordinarycurved-curve-cut). A constant \(\sigma\) instead fixes a rational cofactor ratio and is already divisor-thin by the positive definite cofactor norm. Thus neither \(b=0\) nor \(b=1\) needs the first modular prime, although linear matching examples explain the allowance of \(n\).

## 3. Scope and logical direction

The spatial level \(U^2+\Omega^2-W^2=t^2\) with the two nonzero chord scores maps birationally to this pair of projective rulings: the displayed formulas and \(\rho=(W+\Omega)/(2(V-t)),\ \sigma=(W+\Omega)/(2V)\) invert on the open physical set. Thus any bounded-degree exact projected equation \(G(U,\Omega)=0\) pulls back, after clearing the nonzero determinant denominator, to a nonzero biform of bounded degree. Nonzeroness follows also because the quadric projection onto \((U,\Omega)\) is dominant. The same holds for an exact spatial curve specified by further bounded-degree equations on the true quadric, if those equations do not just restate the quadric. Geometrically irreducible factors not defined over \(\mathbb Q\) have only boundedly many rational points by intersection with a distinct conjugate; real/complex coefficients can instead be normalized by interpolation on many true rational hits, or one may state the result for supplied bounded-degree rational equations of polynomial height. In detail, on a geometrically irreducible component of bounded degree, either its rational contacts are bounded by the fixed intersection number or they force its equation to be proportional to a polynomial-height rational one: solve the bounded monomial evaluation system and apply Bézout. The argument also covers a finite union, one component at a time.

This is a full *tracker-counting* closure in one modular phase class. It is not a global incidence, tracker-extraction, or cancellation theorem; one cannot sum it over all \(p\) slopes, and independently selected predictions on other records cannot be charged here. The next genuine use must establish an affordable number of **actually supplied** algebraic constraints covering sufficiently many of the same excess records, or avoid trackers altogether.
