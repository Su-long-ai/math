# Opposite-axis collisions and what the own-row theta recovers

This is a supplement to [the own-axis diversity and theta reduction](axis-diverse-shared-root-theta.md), not a proof of the unrestricted fifth-scale bound. Use that note's notation, disjoint actual role pools, light \(p,q,pq\) rows and \(P=n^a,Q=n^b,S=n^{b'}\). A block has the positive/negative roles \((x,y';y,x')\), with
\[
 d=f(x)-f(y)+f(y')-f(x'),\qquad
 p\mid x-y,\ y'-x',\qquad q\mid x-x',\quad s\mid y'-y.
\]
All score differences within a displayed chord are nonzero on the common injective piece. Label multiplicities on exposed nonzero true differences cost at most \(M^\eta\); for fixed power bands the number of relevant prime divisors is bounded independently of \(M\).

## 1. The exact opposite-axis six-root count

Two blocks at the same \((p,d)\) share the actual \(y\) and their \(q\), not necessarily their \(s\). Cancelling \(f(y)\) gives
\[
 f(x_1)-f(x'_1)+f(y'_1)=f(x_2)-f(x'_2)+f(y'_2).
\]
The three ordinary \(p\)-pairs are \((x_1,x_2),(x'_1,y'_1),(x'_2,y'_2)\). The \(q\)-pairs are \((x_i,x'_i)\) for \(i=1,2\), and \((y'_1,y'_2)\) in **score**: \(f(y'_1)\equiv f(y'_2)\pmod q\). This last congruence follows by subtracting the two exact score equations; it is not a third independent congruence on the exposed variables. For pure cubes and inert \(q\equiv2\pmod3\) it is an ordinary congruence as well; that is not true for a general fixed cubic or all primes. Thus this really is a mixed ordinary-\(p\), score-\(q\) hexagon, with an ordinary two-axis special case.

Let \(D^{\mathrm{opp}}_{p,d}(y,q)\) count these actual blocks including the possible \(s\)-marks. The direct upper it yields is
\[
 \sum_{p,d,y,q}D^{\mathrm{opp}}_{p,d}(y,q)^2
 \ll_\eta M^\eta\left(n^4/P+n^5/(P Q)\right).                 \tag{1}
\]
Indeed, when \(y'_1\ne y'_2\), for fixed \(p,q\) pick \(x_1\) in \(n\) ways, \(x_2\) in its actual \(p\)-row, and \(x'_i\) in the actual \(q\)-row of \(x_i\). This costs \(M^\eta n^4/(P Q^2)\). The prescribed score of the remaining pair \((y'_1,y'_2)\) is nonzero, so use the binary divisor estimate, then attach the common \(y\) in the original \(p\)-row at cap \(M^\eta n/P\). Now sum the \(O(PQ)\) label pairs. The scores \(d\) and the \(s_i\)-marks are not freely summed: \(d\) is now determined, and \(s_i\) are divisors of the exposed nonzero gaps \(y'_i-y\).

If \(x_1=x_2\), this is a repeated own chord: fix the first full block (raw budget \(M^\eta n^4/P\)), and use the prescribed nonzero hidden score for the second. If \(y'_1=y'_2\), the two \(q\)-cross scores agree and are nonzero. At fixed \(p,q\) choose a first \(q\)-chord in \(M^\eta n^2/Q\) ways and then the second by divisors; attach \(y,y'\) in their respective true \(p\)-rows, each at cap \(M^\eta n/P\). Summing gives \(M^\eta n^4/P\). If \(x'_1=x'_2\) but \(x_1\ne x_2\), one can get a better exceptional upper: choose \(x_1,x_2\) in the same \(p\)-row, obtain \(q\) from the nonzero gap \(x_1-x_2\), and recover \((y'_1,y'_2)\) by their prescribed nonzero score. Attach common \(x'\) in its true \(pq\)-cell and shared \(y\) in its \(p\)-row. This costs \(M^\eta n^4/(P^2Q)\) summed over \(p\). These cover the rolewise repeat branches (cross-role repetitions were removed by the disjoint role pools).

The needed pre-selection scale is \(T/(nP^2)\), not \(T/P^2\). If \(T\ge n^{5+\delta}\), the two terms in (1) have ratios at most \(M^\eta n^{a-\delta}\) and \(M^\eta n^{1+a-b-\delta}\) respectively. The generic term is therefore insufficient for small \(\delta\) and \(b\) just above \(1/2\). Counting the cancelled hexagons alone (omitting the \(y\) factor), or counting three independent \(q\)-constraints after completion, would not justify an improvement.

One supplementary branch does close: assume a common auxiliary prime \(r\asymp L=n^\lambda\), distinct from \(p,q\), divides **both** actual nonzero gaps \(y'_i-y\), with the genuine light \(pr\)-cap \(M^\eta n/(P L)\) retained. For \(y'_1\ne y'_2\), it attaches by divisors of the now exposed nonzero difference \(y'_1-y'_2\); put the shared \(y\) in its known \(pr\)-cell instead. This replaces the generic term by \(M^\eta n^5/(P Q L)\), an actual saving at the required scale if \(b+\lambda+\delta>1+a\). This is a cut on an additional common divisor, not an assertion that the two independently marked \(s\)'s coincide or that a new prime is forced. All statements have the symmetric version with \(x,s\).

## 2. Rainbow on alternate edges; a directional strengthening

Use the degree-balanced own-\(p\) graph of the preceding theta note. The local \(q\)-multiplicity is power-small at \(x\)-clones, and \(s\)-multiplicity at \(y\)-clones. This suffices to make **each parity class separately** rainbow for both labels around every selected \(2k\)-cycle, without bounding the opposite-axis repeat in (1).

In the proof of [Janzer, Lemma 2.5, Claims 1 and 2](https://arxiv.org/pdf/2006.01062), anchor the first oriented edge and choose the conflicting target among the next \(k\) edges. The first dyadic bound uses only the degree cap at the first endpoint. The second uses only the conflict cap at the **second** endpoint after the forward half-walk was fixed. For a fixed pair of same-parity positions on the cycle, orient the anchored edge to end on the good side; if necessary swap the two edges to see the target within the next \(k\) edges. Since the positions have the same parity, this does not change the required endpoint part. Applying the two dyadic bounds and summing the finitely many positions yields relative error \(O_k(\sqrt{\varepsilon+D_0^{-1}}N^{1/(2k)})\) when the good-side colour cap is \(\varepsilon D_0+1\). The ordinary underlying/hidden root and own-axis turn restrictions can be imposed at the same time. This claim does not extend to both parities together: a conflicting turn at the bad endpoint may have neither valid orientation.

For two odd-length theta arms, returning along the second arm reverses index parity in the joined cycle. Consequently, within either label family (or across both when the bands are disjoint), a prime occurring on two different arms can occur there only at indices of the **same original parity**. If a prime occurs at both original parities of one arm, it is private to that arm. Each arm itself has no repeated prime at a fixed parity.

There is also a directed unit conclusion. Let \(A_i=f(x_i)-f(x'_i)\) and \(B_i=f(y'_i)-f(y_i)\), so \(A_i+B_i=d\). Orient a selected cycle and consider edges \(i,j\) of the same parity that end at \(x\) in this orientation, with forward distance at most \(k\) from \(i\) to \(j\). One can simultaneously require \(q_i\nmid B_j\) and \(s_j\nmid A_i\). For the first condition, anchor \(i\) ending at the good \(x\), target \(j\); a fixed nonzero target score has only boundedly many band-prime divisors. For the second, reverse the cycle, anchor \(j\) ending at the good \(y\), and target \(i\), still in the forward half. The same dyadic proof works for each directed predicate; there is no claim that both opposite directions can be excluded by this argument. It follows that the switched actual common score
\[
                         A_i-B_j=A_j-B_i
\]
is nonzero and prime to \(q_i s_j\). The switched partition keeps these crossed score contacts, but may not keep the original own-\(p\) pairing, since it reverses the sign of the other crossed chord; no new aggregate collision estimate follows.

## 3. Exact label-free recovery from successive hidden pairs

Let an odd simple arm have vertices \(z_0=x_* , z_1,\ldots,z_k=y_*\), starting on the \(x\)-side. Let \(V_i=f(y'_i)-f(x'_i)\) be the hidden own score of edge \(i\), always in the same \(y'\)-minus-\(x'\) orientation. The exact displayed scores are \(d-V_i\), with the displayed orientation changing along the path. Thus
\[
 f(z_2)-f(x_*)=V_1-V_2,\qquad
 f(y_*)-f(z_{k-2})=V_k-V_{k-1}.
\]
Both known differences are nonzero by actual vertex distinctness. The binary divisor bound gives \(M^\eta\) possible ordered terminal pairs using **only** the hidden first two and last two pairs (which may overlap when \(k=3\)), with no \(d,p,q,s\) supplied. If all hidden scores on the arm are given, put \(C=V_1-V_2+\cdots+V_k\); then \(d=C+f(x_*)-f(y_*)\). This determines every displayed score by successive inversion, hence each actual displayed root by injectivity. More generally an even-position displayed score is \(f(x_*)\) plus its prescribed alternating hidden prefix sum; every odd-position score is \(f(y_*)\) plus a prescribed alternating hidden suffix sum. Thus all these are **simultaneous exact translates of actual cubic values** in the one displayed \(p\)-row, not just compatible residues. The full unknown hidden lists still have too many possible values for this reconstruction alone to prove a fifth-scale mean.

## 4. Genuine opposite-axis examples with no extra common divisor

The [positive primitive CRT hexagon](genuine-primitive-crt-hexagon-family.md), with its ordinary and Vandermonde-class defects, can be lifted to precisely this opposite-axis repeat. Denote its two actual ordered triples by \((X_1,X_2,X_3)\) and \((Y_1,Y_2,Y_3)\). The \(p\)-matching is \((X_i,Y_i)\); the \(q\)-matching is \((X_{i+1},Y_i)\) with cyclic indices. Use
\[
 (x_1,x_2,x'_1,y'_1,x'_2,y'_2)=(X_1,Y_1,Y_3,X_3,X_2,Y_2).
\]
This gives all six exact incidences in §1. In the cited construction one may take independent scales \(p\asymp N^a,q\asymp N^b\), including \(q\equiv2\pmod3\), rather than a common scale. Indeed the same choice of the auxiliary prime multipliers of \(t\) and of the construction parameter \(s\), in the fixed progressions modulo \(7\), works for \(p\ll N^a,q\ll N^b\), \(a,b<1\), giving \(t\asymp N\). Take \(M=10^4t^2\). The six roots are all bounded away from the interval \([8000t^2,9000t^2]\), by the explicit quadratic formulas and the specified \(s/t\) interval there.

Put \(D=y'_1-y'_2\ne0\); \(p\nmid D\) by the distinct \(p\)-residue labels. Choose distinct additional primes \(s_1,s_2\asymp N^{b'}\), distinct from \(p,q\), avoiding the prime divisors of \(D\) and of the two nonzero top crossed cube scores. This excludes only boundedly many band primes. Choose the shared actual \(y\) in the indicated interval satisfying
\[
              y\equiv X_1\bmod p,\qquad y\equiv y'_i\bmod s_i
              \quad(i=1,2).
\]
There are \(\asymp M/(p s_1s_2)\) trial points in this one progression. If \(a+2b'<2\), this is a fixed power of \(N\). For each prime divisor of \(D\), forbid \(y\equiv y'_1\) at that prime. The progression step is prime to \(D\). Inclusion-exclusion therefore gives \(H\varphi(|D|)/|D|+O(2^{\omega(|D|)})\) good trial points, where \(H\) is the number of trial points; this is \(M^{-\eta}H\) or more for arbitrarily small fixed \(\eta>0\) and sufficiently large \(N\). Each good point has
\[
                    \gcd(|y'_1-y|,|y'_2-y|)=1.
\]
Since \(q\mid D\) and the cube map is injective modulo this \(q\), also \(q\nmid d\). By the \(s_i\)-choices, \(s_i\nmid d\) on each block. Thus both are genuinely both-open blocks with common \(q\), distinct marked \(s_i\), common exact nonzero \(d\), and seven actual distinct roots. The two resultants are distinct after excluding at most two more \(y\)'s: each is a nonzero constant times \((x_i-y)(y'_i-y)\), and the two quadratic root sets are disjoint. All root gaps within each block have macroscopic size.

These witnesses can lie in one light input \(A\) of size \(\asymp N\): keep the six roots and \(N^\nu\) good shared roots for fixed sufficiently small \(\nu>0\), and pad. More precisely choose \(\nu<\min(1-a-\max(b,b'),2-a-2b')\), decreased if needed. Each fixed modulus \(p,q,s_1,s_2,pq,ps_1,ps_2\) then has room in its light cap even if all supplied roots were in one cell. Partition the ambient interval into \(\asymp N\) disjoint intervals of length \(\asymp M/N\), sample one root independently per interval (omit intervals already containing supplied roots), and use the elementary exponential tail bound for the sum of independent indicators in any cell. Its expected size is \(O(N/g)\) modulo a tested modulus \(g\), and since \(N/g\) is a fixed power of \(N\), the union over all cells of these finitely many moduli retains the simultaneous \(O(N/g)\) light bounds. In the pure-cube case bounded residue multiplicity gives the corresponding score lightness at these squarefree moduli. The chosen \(y\)'s give different \(d\)'s. This certifies that the additional common-divisor cut from §1 is not deterministic, even for genuine nonzero distinct resultants and critical actual input size. It is not a lower bound at the target aggregate scale, and does not contradict the eight-distinct public cuts: a shared \(y\) is intentional.

A finite arithmetic checksum is \((p,q,s_1,s_2)=(19,23,853,857)\), construction parameters \((s,t)=(7291,723311)\), and \(y=4185430434292885\). Substitution gives the shared exact level \(d=-57993781971088457623928587139801075610458725797\); the displayed gcd is \(1\), the three crossed-prime score units are nonzero, and the two resultants differ. The finite scales are not a substitute for the preceding asymptotic construction.
