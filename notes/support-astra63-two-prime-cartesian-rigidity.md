# One physical mixed-prime model forbids Cartesian rectangles of true second digits

**Conditional on critical low folds, not an eighth-moment closure.** This is a cross-prime, two-axis consequence of the [shared mixed-colour lift](support-astra63-mixed-colour-second-digit-rigidity.md). In one actual raw residue row for \(D=pq\), the two second-digit readings are linked as a graph in \(\mathbb F_p\times\mathbb F_q\). A nondegenerate rectangle with one direction on each axis forces a true four-root cubic defect in a very small integer kernel. The defect is paid by a divisor argument, not by an assertion of exact score equality. With one more real colour this works for \(D\asymp n^\beta\) at every fixed \(\beta>1/2\).

## 1. Two original scales and genuine product projections

Assume \(X\subset[-M,M]\cap\mathbb Z,\ |X|=n,\ M=n^{2+o(1)}\);
\(f(x)=Ax^3+Bx^2+Cx+E\) is a fixed integral cubic, \(A\ne0\);
\(S=f(X)\), and \(|kS|\le n^{2+o(1)}\) for each fixed \(k\).
Put \(Y=2S,\ Z_*=6S-6S\). As in the [shared mixed-colour lift](support-astra63-mixed-colour-second-digit-rigidity.md) all fixed needed score sum and difference pools have size at most \(n^{2+o(1)}\), and \(|Y|=n^{2+o(1)}\) follows from the cubic fourth moment.

Fix \(1/2<\beta<1\). Choose positive \(\beta_1,\beta_2\) near \(\beta/2\) with sum \(\beta\). Pick true primes \(p\asymp n^{\beta_1}, q\asymp n^{\beta_2}\), distinct and avoiding \(6A\); \(D=pq\). Write \(m=n/D\), \(H=1+M/D^2=m^{2+o(1)}\). Choose fixed \(\gamma<1\) sufficiently near one so
\[
  (4-3\gamma)(1-\beta)<\beta,\qquad
  (2-\gamma)(1-\beta)<\beta,\qquad
  2(1-\gamma)(1-\beta)<\min(\beta_1,\beta_2,\beta).                   \tag{1}
\]
For the coloured result choose one more distinct good prime \(s\asymp m^\gamma\). The following true projections are simultaneously available in the fixed pool \(4Y\):
\[
\begin{array}{c|c}
 \text{physical modulus}&\text{at least this many classes in }4Y\\ \hline
 D^2s^2       &D^2s^2 n^{-o(1)}\\
 D^2 p s^2,\ D^2 q s^2,\ D^3s^2 &n^{2-o(1)} .
\end{array}                                                         \tag{2}
\]
In the uncoloured alternative below we instead use \(D^2,D^3\) in \(2Y\), with \(D^2n^{-o(1)},n^{2-o(1)}\) representatives respectively.

Here and throughout, “typical” refers to the [prime-power projection theorem](https://github.com/Su-long-ai/math/blob/61206379cf31c04c4ea4a6433dd260dd6b8e8998/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) applied to genuine low-doubling integer sets of polynomial height. To check (2), first take \(p\) typical for \(Y\) at powers two and three. For each \(j\in\{2,3\}\), take a largest actual fibre of \(Y\bmod p^j\) and subtract its residue and divide by \(p^j\). Its cardinality has order \(n^{\max(2-j\beta_1,0)+o(1)}\), and it has subpower doubling: translate the unnormalised sum fibre by representatives of \(Y\bmod p^j\) into \(3Y\). If the exponent is zero then retaining a single class at later stages already gives the optimal exponent. After these two real fibres are fixed, choose \(q\) typical for each of them at the two powers. An original representative mod \(p^j\) plus a representative from the normalized fibre at \(q^k\), unnormalised back to \(Y\), gives distinct classes mod \(p^j q^k\) in \(2Y\); uniqueness is checked first mod \(p^j\), then by dividing the difference and checking mod \(q^k\). This gives the optimal exponent at each of \(D^2,D^2p,D^2q,D^3\). Taking normalized largest real fibres of \(2Y\) at these four moduli and repeating the same step with \(s^2\) gives (2). The modulus exponents for the last three entries exceed two by (1), and the first is below two since \(D s<n\) by a power. No joint conclusion is inferred from marginal cardinalities alone.

Initially take \(p\) also typical for raw collisions, then \(q\), then \(s\) in the appropriate nested windows. Division of a nonzero original raw difference by dyadic primes has bounded multiplicity at each fixed scale. Successive prime averaging, keeping the diagonal and using Markov at each stage, therefore gives
\[
                   \sum_{r\bmod D,\ a\bmod s}|X_{r,a}|^2
                                \le n^{2+o(1)}/(D s),                 \tag{3}
\]
where \(X_{r,a}=\{x\in X:x\equiv r\bmod D,\ x\equiv a\bmod s\}\).
For the uncoloured result omit the last averaging and \(a\).
All prime choices are after the actual previous fibres have been chosen, but before any \(r,a\) or second-digit pattern is selected. Each product used here is actual and the statements hold for almost all choices at each stage under the preceding good conditions.

## 2. Synchronize the two CRT readings without paying uncontrolled singular fibres

Write \(x=r+D t\) with canonical \(r\), and \(u=t\bmod D\). Set \(B_r=3Ar+B,\ L_r=f'(r)\). Consider two equal-length lists of length at most six in one same cell. Suppose
\(\Delta t\equiv \Delta(t^2)\equiv0\bmod D\), and put \(J=\Delta t/D\), \(|J|\ll H\), \(k=\Delta f/D^2\). Genuine Taylor expansion at \(r\) and at the actual colour \(a\) gives
\[
     k\in K:=\{z/D^2:z\in Z_*,D^2\mid z\},\qquad
     L_rJ\equiv k\bmod D,\qquad
     s\mid J,\quad k\equiv f'(a)J\bmod s^2.                          \tag{4}
\]
The cardinality of each fixed \(k\bmod s^2\) fibre of \(K\) is at most
\((m/s)^2 n^{o(1)}\) by translating representatives of \(4Y\bmod D^2s^2\). If it also has \(k\equiv0\bmod p\) (or mod \(q\)), that fibre has size at most \(n^{o(1)}\) by the corresponding stronger projection in (2). In each instance all translated integers lie in \(4Y+Z_*\) and the fixed residue of the translations guarantees disjointness.

Write \(J=sv\). By (1), \(|v|\ll H/s<D\) by a power. For any nonzero \(v\) the following are all possibilities:

* If \((v,D)=1\), the first congruence in (4) is a nonconstant quadratic in each prime factor. There are at most four \(r\bmod D\) per \(J,k\). For each fixed \(a\) the cost is \(O(H(m/s)^2/s)n^{o(1)}=m^4s^{-3} n^{o(1)}\).
* If \(p\mid v,\ q\nmid v\), necessarily \(p\mid k\); retain the small \(n^{o(1)}\) fibre of \(K\) at the exact linked \(s^2\) residue. There are \(O(H/(sp))\) nonzero available \(v\) (zero if the range fails to reach \(p\)), and at most \(2p\) choices of \(r\) from the active quadratic mod \(q\). This costs \((H/s)n^{o(1)}\). The case \(q\mid v,\ p\nmid v\) is symmetric.
* The possibility \(D\mid v\ne0\) is excluded by the true height bound.

Also exclude \(r\) with \(B_r\) not a unit, a fraction \(O(1/p+1/q)\). By (1) the above total over colours is \(O(Ds n^{-\eta+o(1)})\) for some \(\eta>0\); (3) removes only \(O(n^{1-\eta/2+o(1)})\) original roots. In each remaining real cell, (4) gives \(\Delta t=0\) exactly for the stated two moment congruences. The second digit is injective by the single-root comparison.

In the uncoloured case choose \(\beta>4/5\) and \(\beta_1,\beta_2\) sufficiently close to \(\beta/2\); then \(H<\min(p,q)\) by a power. For every nonzero \(J\) the CRT polynomial is active at both primes. The pool \(K\) has size \(\ll m^2n^{o(1)}\) from \(D^2\) projection, so \(O(H|K|)\ll m^4n^{o(1)}\) excluded rows suffice. This gives the same exact first lift with no real auxiliary colour at all.

## 3. Genuine axis rectangles are divisor-many, even without zero top face

In a good true cell, a Cartesian rectangle of four distinct vertices of CRT residues \((u\bmod p,u\bmod q)\) has two nonzero steps \(h_0,k_0\bmod D\), with \(q\mid h_0,\ p\mid k_0\) and \(h_0k_0\equiv0\bmod D\). Its alternating sum of \(u\) is zero, and that of \(u^2\) equals \(2h_0k_0\equiv0\bmod D\). Section 2 implies the true \(t\)-lifts are an integer additive rectangle:
\[
                   t_0,\quad t_0+h,\quad t_0+k,\quad t_0+h+k .
\]
Here \(h,k\) are nonzero, reduce to the prescribed steps and are both divisible by \(s\) in the coloured case (take \(s=1\) in the uncoloured case). Their actual raw increments are \(D h,D k\). The true cubic score face has the exact factorization
\[
 \frac{\Delta f}{D^3 s^2}
    =\frac{h}{q s}\,\frac{k}{p s}
       \big[3A(2x_0+ D h+D k)+2B\big],\qquad x_0=r+D t_0.             \tag{5}
\]
Each factor is a nonzero integer: the bracket is \(2B_r\) mod \(D\), a unit. By (2), the pool of true nonzero \(\Delta f/(D^3s^2)\) has size \(n^{o(1)}\) (uncoloured: use \(D^3\) projection). For each fixed such true integer, factorization (5) has only \(n^{o(1)}\) ordered signed divisor choices for \(h/(qs),k/(ps)\), and then the remaining factor determines \(x_0\) uniquely since \(A\ne0\). The total number of rectangles across all actual good cells is thus only \(n^{o(1)}\), even if their true score faces are nonzero. Delete their \(n^{o(1)}\) incident roots if desired. Each remaining CRT second-digit graph is genuinely \(K_{2,2}\)-free.

The auxiliary primes, same normalized score kernel and true divisor receipts all predate the chosen rectangle. Nothing here asserts that the raw density \(n/(Ds)\) automatically supplies a Cartesian rectangle. In particular no unrestricted scalar eighth-moment estimate follows.
