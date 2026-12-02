# Flat score holonomy does not force an affine physical lift

This is a conditional rigidity test plus two **actual integer** controls for the balanced carrier route. It is not an inverse theorem for a dense true score bank, and it does not solve the scalar eighth moment. It complements [arbitrary-stride and skinny carrier cuts](support-arbitrary-stride-ap-and-skinny-gap.md) and the [composite corner-ideal sieve](support-composite-corner-ideal-sieve.md). In particular it distinguishes a true local 3-cube from an additional fixed polynomial available on a power fraction of the original measure.

## 1. The coordinate curl and the quotient carry are the same constraint

Let actual scores have lifts in a two-dimensional integer box via \(V(k)=v_0+d\cdot k\), \(d=(d_1,d_2)\). Assume the primitive vector \((d_2,-d_1)/\gcd(d_1,d_2)\) in the kernel is longer in the relevant box norm than the coordinate differences under consideration. Then any bounded-order exact alternating equality of scores with equally many plus/minus slots is already the alternating equality of the two lift coordinates. This includes all bounded theta-path comparisons between the same physical endpoints once actual edges share one chart and their shifts cancel. It does not assert that a graph built from different adaptive sources has a common chart.

On a single native \(p\)-row, the exact quotient on a true edge direction \(h\) is \(d\cdot h/p\). This is an additive homomorphism on the integer sublattice \(d\cdot h\equiv0\bmod p\), so the total quotient along a path is determined by the actual two endpoint coordinates. Comparing two paths gives zero, not a new independent equation on a corner. For arbitrary residue representatives the corresponding carry is \((d\cdot h-[d\cdot h]_p)/p\); its curl on a closed loop is just minus the oriented sum of those known residues divided by \(p\). With varying prime labels, summing the **prime times the corresponding quotient** recovers exactly the old scalar equality. No summation of the unweighted quotients follows. In particular bounded score-coordinate curl alone does not control physical root coordinates or provide a second equation on the same native row.

## 2. What an affine physical lift would imply

Let \(\sigma_i\in\{-1,1\}\) for \(1\le i\le3\), and let \(F(Z)=aZ^3+bZ\), \(a\ne0\), be an odd depressed cubic (a constant cancels). Suppose on a signed-additive score cube all physical depressed roots had affine profiles
\[
 X_\sigma=X_0+\sum_i u_i\sigma_i,\qquad
 Y_\sigma=Y_0+\sum_i v_i\sigma_i
\]
with \(X_0Y_0\ne0\). Assume \(F(X_\sigma)-F(Y_\sigma)\) has three nonzero cube axes. This is impossible.

Indeed vanishing of the degree-two and degree-three Walsh coefficients gives
\[
 X_0u_i u_j=Y_0v_i v_j\quad(i\ne j),\qquad
 u_1u_2u_3=v_1v_2v_3 .
\]
If both supports have size at most one, at most two axes survive. If either has at least two elements, the pair equations force the supports to agree, so size two is again insufficient. With size three all ratios \(v_i/u_i\) coincide, and their product is 1, hence the common real ratio is 1. The centers must then agree, and the score vanishes identically. This proof applies on the final common nonzero depressed-root sign sector; it does not assume a sign for the chord score itself.

There is a quantitative pure-cube variant (also for \(Z^3+\kappa Z\) with bounded \(|\kappa|/M^2\)). If all positive physical roots lie in \([\mu M,M]\), \(0<\mu\le1\), and all three score axes have size at least \(\lambda M^3\), \(0<\lambda\le1\), then uniform affine approximations to the two lists of physical roots have maximum error at least
\[
                   c M\mu^{20}\lambda^{30}
\]
with an absolute \(c>0\) for pure cubes. To check a deliberately nonoptimized exponent, normalize \(M=1\) and let the maximum error be \(\varepsilon\). The affine centers are at least \(\mu-\varepsilon\), affine coordinates are bounded, and the error in each Walsh coefficient of the cubic difference is \(O(\varepsilon)\). Each axis forces an affine slope on one side of size \(\gg\lambda\). Two such slopes are on the same side. The pair identities, now accurate to \(O(\varepsilon)\), force the corresponding opposite slopes to be \(\gg\mu\lambda^2\). Using one of these pairs and the third large slope in whichever role it occurs then shows that all six slopes are at least \(L\asymp\mu^3\lambda^4\); take \(\varepsilon\) smaller than a sufficiently small multiple of \(\mu^{20}\lambda^{30}\) throughout. For ratios \(q_i=v_i/u_i\),
\[
 |q_iq_j-X_0/Y_0|\ll\varepsilon/(\mu L^2),\qquad
 |q_1q_2q_3-1|\ll\varepsilon/L^3 .
\]
Subtracting two pair relations and dividing by the third ratio, of size at least \(\gg L\), gives \(|q_i-q_j|\ll\varepsilon/(\mu L^3)\). Thus \(|q_i^3-1|\ll\varepsilon/(\mu L^5)\); for real \(q_i\) this bounds \(|q_i-1|\) by the same order. The pair relation then bounds the difference of the centers by \(O(\varepsilon/(\mu L^6))\). Therefore the actual score is \(O(\varepsilon/(\mu L^6))\) uniformly, contrary to the size of an axis. This is a lower bound on the physical correction needed to an affine model, **not** a theorem that a score-coordinate fit supplies a physical one.

## 3. A fully genuine 16-root cube in a strong proper balanced chart

Use pure cubes, the roots in each row below ordered as \((X,Y)\), and the face order \((0,0),(0,1),(1,0),(1,1)\):
\[
\begin{array}{c|rrrr}
\text{face 0}&(450,474)&(306,298)&(538,546)&(394,370)\\
\text{face 1}&(183,279)&(159,127)&(259,291)&(235,139).
\end{array}
\]
All 16 physical roots are positive and distinct. Their exact scores give an additive cube with increments
\[
              (t,u,w)=(8320960,\ 17560448,\ -217728).
\]
In particular \(\gcd(t,u)=64\). On cube coordinates \(\epsilon=(i,j,k)\in\{0,1\}^3\), take the two integer lift rows
\[
 (-20,-1,-14)\cdot\epsilon,\qquad
 (-11,23,-16)\cdot\epsilon .
\]
The two integer score steps are \(-816448,728000\). Thus the carrier has side lengths 36 and 51; even after dividing their common content 64 the primitive kernel coordinates have size above 11000. The projected \(t,u\) coordinate vectors have determinant \(-471\ne0\). This is neither an endpoint-repetition rectangle nor a false rank-two display that collapses to one coordinate direction in its box.

The distinct primes \(p=26003,q=137191\) divide \(t,u\), respectively, to exact depth 1, and each is a unit on both other increments. At each prime all 16 residues of the roots, their squares, and their cubes are individually distinct and nonzero. Each of the eight chord scores is nonzero mod both primes; the only score coincidences are the four native-axis pairings at each respective prime. On every such native edge the two ordinary signed gaps, sums, and squared gaps differ mod that prime. The example is checked by exact integer arithmetic, including all face equations and positive physical root membership. The chosen primes are not asserted to be in any asymptotic near-\(n\) range.

One way to find the example is to use two affine **two-dimensional** faces, not one affine physical 3-cube. In each face put, for \(\sigma,\tau\in\{-1,1\}\),
\[
 X=A+(k+1)x\sigma/2+(1-k)y\tau/2,\qquad
 Y=A+(k-1)x\sigma/2+(-1-k)y\tau/2.
\]
The mixed quadratic coefficient cancels, and their pure-cube face score has base \(3Ak(x^2-y^2)\) and \(\sigma\)-coefficient
\[
     x\left(3A^2+(3k^2+1)x^2/4+3(1-k^2)y^2/4\right)
\]
with the \(\tau\)-coefficient obtained by interchanging \(x,y\). Using \(x'=h x,y'=h y\) on the opposite face, the two coefficients are unchanged when
\[
 k^2-h^3(k')^2=(1-h^3)/3,\qquad
 A^2-h(A')^2=(h^3-1)(x^2+y^2)/6 .
\]
Take \(h=4,\ k=10,\ k'=11/8,\ x=2,\ y=4,\ A=211/2,\ A'=209/4\) and multiply all physical roots by 4. The same-plane lifts exist exactly but there is no globally affine physical correction, by §2. This witness tests compatibility, not an excessive input.

## 4. An independent local obstruction to any one fixed extra polynomial

There is also a parametric model giving native-face score dominance. Unlike §3 it does **reuse the same two actual roots at opposite cube vertices**. The native two-dimensional face nevertheless has eight distinct positive physical roots. Keep these different conclusions separate.

For integer \(A\) large compared to \(B,C>0\), start with centered linear roots
\[
 X_\sigma=A\sigma_1+B\sigma_2+2C\sigma_3,\qquad
 Y_\sigma=A\sigma_1+2B\sigma_2+C\sigma_3.
\]
Their mixed cubic coefficient vanishes, and
\[
 X_\sigma^3-Y_\sigma^3=T_1\sigma_1+T_2\sigma_2+T_3\sigma_3,\quad
 T_1=9A(C^2-B^2),\quad
 T_2=BQ_2,\quad T_3=CQ_3,
\]
where \(Q_2=-3A^2-7B^2+6C^2\), \(Q_3=3A^2+7C^2-6B^2\).
When both roots are negative, use the positive pair \((-Y_\sigma,-X_\sigma)\); the true integer score is unchanged. Thus the positive roots are genuine but \(\sigma,-\sigma\) reuse a reversed pair. Choose
\[
 A=rs,\qquad B=rb,\qquad C=sc,\qquad r,s,b,c\asymp N
\]
in sufficiently short fixed-factor intervals around \(10N,14N,N,2N\), respectively. All physical roots of one face are distinct and macroscopic, and so are its shifts in the integer score scale, of order \(N^6\). Pad with any distinct actual roots up to \(n\asymp N\) if desired; the true height is \(M\asymp N^2\). Multiply the actual roots by 13 to get an explicit score carrier with integer steps
\[
 (13^2rQ_2,13^2sQ_3)
 \quad\text{and lifts}\quad
 (9s\sigma_1+13b\sigma_2,\ 9r\sigma_1+13c\sigma_3).
\]
Each coordinate has \(O(N)\) width. This follows from \(Q_2+Q_3=13(C^2-B^2)\), not an assumed small carry.

Fix distinct primes \(p,q\) away from bounded exceptional primes with \(pq\le N^{1-\xi}\) for some fixed \(\xi>0\). Impose \(Q_2=0\) at \(p\), \(Q_3=0\) at \(q\), and require the other two increments to be units at either prime. These are nonsingular ternary quadrics at the good primes. They have \(\asymp p^2,\asymp q^2\) points, and avoid any fixed finite degree-bounded list of nonidentically vanishing conditions by excluding \(O(p)\) or \(O(q)\) points per condition. For example require all roots on the face to be nonzero with distinct squares; require distinct cubes as well by choosing inert primes, or by excluding their finitely many equality lines. The nonzero map from \((r,s,b,c)\) to nonzero \((A,B,C)\) is surjective at either prime: take \(r=1,s=A,b=B,c=C/A\). CRT then fixes the residues of four actual integer parameters before selecting their macroscopic lifts.

On the native quadric \(Q_2=0\),
\[
 (T_1,T_3)=\frac{3A^2+C^2}{7}(9A,13C).
\]
This map in \((A,C)\) has nonzero Jacobian proportional to \((3A^2+C^2)^2\). Over the algebraic closure the projection of the quadric to \((A,C)\) is dominant and remains so with all open conditions above. At a native face \(a=b=T_1+T_3,\ c=T_1-T_3\), up to the fixed dilation. Therefore no prescribed polynomial in the three free corner scores survives as an identity here after reducing by \(a-b\), unless its reduction is the zero polynomial. The corresponding \(q\) statement is obtained by interchanging the two axes. This is a local statement for each prescribed bounded menu at good primes, not a claim about a test chosen after seeing the actual input.

For completeness the true crossed gcd can be kept below \(N^\eta\) for any fixed \(\eta>0\), uniformly within these CRT boxes. Count away the fraction with any pair among \(r,s,b,c\) having gcd \(\ge N^\nu\), for \(\nu>0\) sufficiently small against \(\eta,\xi\): after pinning one variable, attach a divisor of its nonzero value and count hits in the other progression, at fraction \(N^{-\nu+o(1)}+N^{-\xi+o(1)}\). The CRT classes are units. Now the gcd of \(BQ_2,CQ_3\) divides the product of the four indicated pairwise gcds between \((B,Q_2)\) and \((C,Q_3)\). The gcd of \(B,C\) is at most \(N^{4\nu}\). For \(\gcd(B,Q_3)\), the factor from \(r\) is bounded by \(7\gcd(r,C)^2\), since \(Q_3\equiv7C^2\bmod r\); likewise for the opposite slot. Its factor from \(b\) attaches a divisor of \(b\), and for each fixed \(r,s,b\) produces a quadratic congruence in \(c\) with common numerical content at most \(7\gcd(b,s)^2\). Finally any common divisor of \(Q_2,Q_3\) after its gcd with 13 divides both \(3A^2+B^2\) and \(C^2-B^2\), by their two displayed linear combinations. Fix \(r,s,b\), attach the divisor to \(3A^2+B^2\ne0\), and solve \(s^2c^2-B^2\equiv0\); its content relative to the modulus is at most \(\gcd(s,B)^2\). For each large attached divisor the primitive quadratic interpolation lemma of [primitive rectangle axes](support-primitive-rectangle-axes.md) gives subpower residue classes of pitch at least the square root of the modulus divided by its discarded content. All such divisor labels are coprime to \(pq\) on the chosen crossed native face. Thus the fraction of hits even on its fixed CRT progression is bounded by \(N^{-c+o(1)}+N^{-\xi+o(1)}\) for some \(c>0\), after taking \(\nu\) small and absorbing fixed factors. This proves the asserted selection. The carrier is strong proper: both steps are of size \(N^5\), while their gcd divides a fixed multiple of \(\gcd(T_2,T_3)\). For each vertex this assertion is about two genuine actual roots, never a completion in the ambient carrier.

This parametric model simultaneously prevents a formal universal extra score polynomial and gives primitive crossed axes in genuine local data. It does **not** prevent a proof using all sixteen disjoint roots, many cubes on one original pool, or primes at scales outside the independent CRT range stated here. The fully distinct finite witness supplies a different check and must not be combined with the dominance assertion as though it were one asymptotic dense construction.

[Exact finite regression](../experiments/support_balanced_cube_holonomy.py). The unresolved step is a density-to-structure implication preserving original true-root weights: the rank-two score cochain and the existence of one cube or theta are not themselves that implication.

## 5. Divisor-size short lists for physical affine faces with the same center

There is a restricted positive count beyond flat coordinate holonomy. Suppose a score face with nonzero axes \(t,u\), \(|t|\ne|u|\), has two actual affine physical endpoint lists on \(\{-1,1\}^2\), and their common physical center is the same \(A\). Work in an integral depressed cubic representation of polynomial height. Multiplying the depressed roots by a bounded common factor if necessary makes the center and both pairs of slopes integral; adjust the polynomial and score by the corresponding fixed integer scale. This causes no change to a subpower divisor count. We may therefore write
\[
 X=A+a_1\sigma+a_2\tau,\qquad Y=A+b_1\sigma+b_2\tau,
 \qquad A,a_i,b_i\in\mathbb Z,\quad F(Z)=aZ^3+bZ
\]
with \(A\ne0\), \(a\ne0\). Let \(T_2,T_3\) be the Walsh coefficients (half the exact increments, in this chosen scale). Mixed quadratic cancellation says \(a_1a_2=b_1b_2\). Put
\[
 x=a_1-b_1,\quad y=a_2-b_2,\quad g=\gcd(|x|,|y|),\quad x=g x_0,\ y=g y_0.
\]
Both \(x,y\) are nonzero: if one vanishes the corresponding axis vanishes by the product condition and the formula for the cubic coefficients. The product condition is also \((a_1+b_1)y+(a_2+b_2)x=0\). Since \(x_0,y_0\) are coprime, \(a_1+b_1=K x_0,\ a_2+b_2=-K y_0\) for an integer \(K\). The formulas in §3 (with \(k=K/g\)) now give
\[
 4T_2=x\big[12a A^2+4b+
                a((3K^2+g^2)x_0^2+3(g^2-K^2)y_0^2)\big],
\]
and the version for \(4T_3\) interchanging \(x_0,y_0\). Thus \(x\mid4T_2,\ y\mid4T_3\) as exact, polynomial-height integer divisor labels. For each choice of \(x,y\) the difference \(T_2/x-T_3/y\) is \(a(3k^2-1)(x^2-y^2)/2\). If \(x^2=y^2\) then \(|T_2|=|T_3|\), contrary to the hypothesis. Otherwise the difference fixes \(k^2\), and either axis coefficient then fixes \(A^2\). Hence the two true axes admit only \(n^{o(1)}\) such **same-center affine physical faces**, including their roots and base score. This is a short list for any parallel layer and its actual third-axis shift, **if** the layer's physical endpoints have this exact form. An arbitrary score-coordinate affine face does not ensure either affine endpoints or a shared physical center.
