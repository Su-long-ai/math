# A prime-power residue-tree test for actual cubic scores

This is an arithmetic criterion that distinguishes true cubic values from the [growing-rank artificial spectrum](growing-rank-artificial-cubic-spectral-obstruction.md). It has **no rank hypothesis**. It does not show that an arbitrary surviving high-energy carrier must satisfy the criterion. At critical density there is also a target-scale removal when one actual chord is marked by a sufficiently thin tree.

For an integer set \(V\), a prime \(p\), real \(0<\theta\le1\) and \(K\ge1\), say \(V\) has *branching bound* \((K,\theta)\) through depth \(k_*\) if for every \(0\le h\le k\le k_*\) and integer \(a\bmod p^h\),
\[
 \#\{v\bmod p^k:v\in V,\ v\equiv a\bmod p^h\}
       \le K p^{\theta(k-h)}.
\tag{1}
\]
Only distinct residues are counted, and the bound is required **inside** all lower residue classes, not just modulo \(p^k\) in total. Any translate or multiplication by a \(p\)-unit preserves (1). The statement can be restricted to depths \(k\le3\lceil\log_p(2M)\rceil+O_{P,p}(1)\) for the cubic conclusions.

**Theorem.** For fixed prime \(p\) and fixed nonconstant integer polynomial \(P\) of degree \(d\),
\[
 \#\{1\le x\le M:P(x)\in V\}
   \ll_{P,p,\theta} K M^\theta
\tag{2}
\]
under (1) through depth \(d\lceil\log_p(2M)\rceil+O_{P,p}(1)\). This is uniform in the location of \(V\), and includes the neighborhoods of all critical roots of \(P\) over \(\mathbb Z_p\).

## 1. Proof, including ramified branches

First, if \(G\in\mathbb Z_p[X]\) and we consider only \(y\) with \(v_p(G'(y))\le C\), a specified value of \(G(y)\bmod p^k\) has \(O_{p,C}(1)\) possible classes \(y\bmod p^k\). In a fixed class modulo \(p^{C+1}\), Taylor gives \(G(y')-G(y)=(y'-y)G'(y)+(y'-y)^2 H\), with \(H\in\mathbb Z_p\). When \(y'\ne y\), the first term has strictly smaller valuation. Hence two solutions in that class differ by a multiple of \(p^{k-C}\), giving at most \(p^C\) possibilities modulo \(p^k\) within each class. Small \(k\le C+1\) are harmless.

There are finitely many \(p\)-adic critical roots \(\xi\in\mathbb Z_p\) with \(P'(\xi)=0\). Outside fixed sufficiently small disjoint neighborhoods of them, \(v_p(P'(x))\) is bounded, by compactness and continuity. Take \(k\) with \(p^k\asymp_p M\), \(p^k>M\); (1) at \(h=0\) and the preceding fact bound the noncritical actual roots by \(O(KM^\theta)\).

Near a critical \(\xi\), write
\[
 P(\xi+Z)=P(\xi)+a_e Z^e+\sum_{j>e}a_j Z^j,\qquad
 2\le e\le d,\quad a_j\in\mathbb Z_p,\quad \kappa=v_p(a_e)<\infty.
\]
In the annulus \(v_p(x-\xi)=r\), use \(x=\xi+p^r y\), \(y\in\mathbb Z_p^\times\), and set \(h=er+\kappa\). Then
\[
 G_{\xi,r}(y)=p^{-h}(P(\xi+p^r y)-P(\xi))
 =\frac{a_e}{p^\kappa}y^e+\sum_{j>e}a_j p^{(j-e)r-\kappa}y^j .
\]
The initial neighborhoods can be chosen so small that each higher coefficient is divisible by \(p^{1+v_p(e)}\). Thus \(v_p(G'_{\xi,r}(y))=v_p(e)\) at every unit \(y\), uniformly in the annulus. The possible \(P(x)\) already lie in the ball \(P(\xi)\bmod p^h\); the low \(h\) score digits are fixed there even when \(\xi\) is not an ordinary rational number. Take \(k=h+\lceil\log_p(2+M/p^r)\rceil\). By (1) there are at most \(K p^{\theta(k-h)}\) possibilities for the normalized value of \(G_{\xi,r}(y)\bmod p^{k-h}\). Each gives \(O_{P,p}(1)\) classes of \(y\) there. Each such class gives at most one actual \(x\), since \(p^{r+k-h}>M\).

For \(r\le\lceil\log_p(2M)\rceil\), these depths satisfy the asserted upper bound and the cost per annulus is \(O_{P,p,\theta}(K(1+M/p^r)^\theta)\). Sum a geometric series. The deeper ball about each \(\xi\) contains at most one actual integer in \([1,M]\). This proves (2), without any separate measure assumption on the critical roots.

For a fixed cubic this proof can also be uniform for **varying good primes** \(p>3\), with a loss \(p^{\theta(1-\theta)}\) in (2). Outside finitely many primes (depending only on \(P\)), the roots of the derivative modulo \(p\) are simple and lift uniquely to \(\mathbb Z_p\), or the derivative is a unit times a perfect square of a linear factor and has one double root. In either case all critical neighborhoods start at \(r=1\), the normalized \(G_{\xi,r}\) is a unit monomial modulo \(p\) of degree \(2\) or \(3\), and its derivative is a unit on units. Each normalized residue therefore has at most three root classes at every depth, uniformly in \(p\); the same is true on the regular branch. For the local length parameter \(X=1+M/p^r\), take either of the two powers of \(p\) bracketing \(X\). If \(p^u\le X<p^{u+1}\), \(z=X/p^u\), the lower modulus gives \(O(K X^\theta z^{1-\theta})\) actual roots (at most \(O(z)\) per class), and the upper gives \(O(K X^\theta(p/z)^\theta)\). The minimum is \(O(K X^\theta p^{\theta(1-\theta)})\). This extra factor is subpower for \(p=M^{o(1)}\). Depths still need go only up to \(3\lceil\log_p(2M)\rceil+O_P(1)\). Bad fixed primes are covered by the previous proof.

## 2. Growing-rank examples and a target-scale mixed cut

In the artificial dyadic score example, \(n=2^{j^2}\), \(L=2^j\), \(b=L^3\), the allowed scores have arbitrary low \(j\) bits within each block of \(3j\) bits and zero other bits. After prescribing any low \(h\) bits, the free bits in positions \([h,k)\) number at most \((k-h)/3+2j\), by accounting for the two partial blocks. Thus its digit box (and arbitrary translates and subsets) satisfies (1) at \(p=2,\theta=1/3,K=2^{2j}=n^{o(1)}\), for every depth. Formula (2) shows that at \(M\asymp n^2\) it contains at most \(n^{2/3+o(1)}\) true values of a fixed cubic, even counting their preimages. This explains by actual arithmetic why the artificial high-rank model cannot itself be populated by near-linearly many true roots. The same argument applies to fixed-prime digit blocks of arbitrary size and arbitrary digit restrictions with low branching in every subinterval. For a good prime base of size \(M^{o(1)}\), the variant above applies to its corresponding digit tree.

There is a mixed bound directly at the \(n^5\) scale on such a marked branch. For each actual \(y\in A\) allow an arbitrary set \(V_y\) satisfying (1) with \(\theta=1/3\), \(K=M^{o(1)}\); the choices need not agree or be fixed intervals. Mark nonzero ordered chords \(v=P(x)-P(y)\in V_y\). Applying (2) to \(P(y)+V_y\) for each \(y\) gives total marked mass
\[
 W\ll n K M^{1/3}\ll M^{o(1)}n^{5/3}
\]
at \(M\asymp n^2\). This also allows different good subpower primes for the different anchors, with the stated uniform constants. Remove the finitely many head roots of a fixed cubic as usual if needed. Every nonzero score has at most \(O_\eta(M^\eta)\) actual ordered chord lifts. Thus the marked phase sum \(G_{\rm m}(\alpha)=\sum_{\rm marked}e(\alpha v)\) satisfies
\[
 \|G_{\rm m}\|_4^4\ll_\eta M^\eta W^3
 \ll_\eta M^\eta n^5 .
\]
For the first inequality the multiplicity of each two-chord sum is at most \(O_\eta(M^\eta W)\), and the total multiplicity is \(W^2\). All collisions with one or more marked chords have the usual mixed upper
\[
 O_\eta\!\left(M^\eta n^{5/4}T_*^{3/4}\right)
\]
by Hölder against the three other nonzero chord factors, where \(T_*\) is the unrestricted all-nonzero chord energy. This is an absorption cut via Young's inequality, not an unconditional absolute \(n^5\) estimate for mixed collisions. If three chords are marked, the direct count \(O_\eta(M^\eta W^3)\) is already absolute target scale.

## 3. A broader composite-base critical branch

A weaker, but still fixed-power, exclusion of mass near \(n^6\) works even with composite digit base. Let \(b=M^{o(1)}\), \(b\ge2\), and consider a translate of a score box using at most \(b^{1/3}\) options in each base-\(b\) digit, at arbitrary rank. Choose \(k\) with \(b^k\asymp M\) up to a factor \(b\), \(b^k>M\). There are at most \(b^{k/3}=M^{1/3+o(1)}\) score residues modulo \(b^k\). Such a bound alone would not handle very ramified roots, but one can trim their mass as follows.

Put \(g(x)=\gcd(P'(x),b^k)\) and fix small \(\lambda>0\). In a fixed score residue, roots with \(g(x)\le n^\lambda\) occupy at most \(M^{o(1)} n^{2\lambda}\) classes modulo \(b^k\): enumerate the divisor-many \(g\)'s and use the Taylor argument of §1 prime by prime. At \(p^e\Vert b^k\), the local number is \(\le p^{2t+1}\) if \(v_p(g)=t<e\), and is trivially at most \(p^e\) if \(t=e\). Thus the product is at most \(g^2\operatorname{rad}(b)\). Since \(b^k>M\), the noncritical score box contains at most \(n^{2/3+2\lambda+o(1)}\) roots.

For \(g(x)>n^\lambda\), choose its divisor label \(D=g(x)\mid b^k\) so \(D\mid P'(x)\). The roots of this quadratic congruence occupy at most \(2^{\omega(D)}\) classes modulo a pitch \(\gg_P D^{1/2}\). At \(p^e\Vert D\), write \(a=v_p(\operatorname{lc}P')\). Three roots distinct modulo \(p^{\max(0,\lceil(e-a)/2\rceil)}\) would, by Lagrange interpolation of the leading coefficient, make every expression \(P'(x_i)/\prod_{j\ne i}(x_i-x_j)\) have valuation \(>a\), a contradiction. CRT gives the pitch. The divisor and class enumeration is \(M^{o(1)}\). These roots of the original \(A\) therefore lie in a union of subpower many progressions of index diameter \(O_P(M/n^{\lambda/2})\). The [uniform short progression eighth-moment bound](cubic-length-band-energy.md#uniform-localized-bound-with-ambient-height), applied to the polynomial in the index, and Minkowski give a fixed saving below \(n^6\) on the whole trimmed branch: its bound is \(M^\eta n^{6-\lambda/2}\) at \(M\asymp n^2\), after adjusting \(\eta\). If all scores of a set were in the proposed box, its other roots have the trivial \(n^{4+12\lambda+o(1)}\) bound from their cardinality. This argument has no target-scale \(n^5\) assertion for the arbitrary composite branch.

The remaining gap is an actual inverse that either imposes this type of residue-tree branching on a useful score family, or exploits a forced violation. Low doubling alone does not give (1), and the artificial obstruction does not assert that every possible growing-rank box has a separated digit presentation.
