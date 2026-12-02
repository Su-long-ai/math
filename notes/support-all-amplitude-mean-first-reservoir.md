# Any excessive Fourier band forces a superlinear *actual* marked level: average first, then Parseval

**Scope correction and positive repair (critical \(M\asymp n^2\)).** Let \(P\) be a fixed integral cubic, \(A\subset[1,M]\), \(n=|A|\). Write \(F(\alpha)=\sum_{u\in A}e(\alpha P(u))\). Suppose a dyadic band \(\lambda n\le |F|<2\lambda n\) carries \(n^{5+\delta-o(1)}\) of its eighth moment, \(\delta>0\) fixed. The global unweighted moment is \(n^{5+\Delta+o(1)}\); for a maximal dyadic choose \(\Delta=\delta\) up to subpower factors. Let \(D=n^{o(1)}\) majorize nonzero binary cubic-difference fibres and harmless fixed constants. There is a genuine prime
\[
 p\asymp c_P\lambda^4 n^2/D,\quad p\mid t\ne0
\]
and one dyadic native score-row size \(R\) such that:
- \(R\le n^{(\Delta-\delta)/2+o(1)}\lambda^{-4}\);
- on the **same** \(p,t,R\), at least \(n^{1+\delta-o(1)}\) actual four-root records survive. Their physical roots and \(P\)-values are distinct mod \(p\) within each record, and the generic smooth-secant marks of the original first walk are retained;
- at least \(n^{1+\delta-o(1)}/R\) different native rows occur. On a maximal band there are at least \(n^{2+2\delta-o(1)}\) ordered pairs of these records with eight distinct actual roots and different native rows.

These statements cover **all amplitudes on a genuinely excessive band**, not just \(\lambda\gg n^{-1/5}\). They do not fix \(p\) at the original height scale for a polynomially decaying \(\lambda\), nor make every arithmetic frozen exception of the original task negligible on this marked family automatically. There is still no global contradiction.

### 1. Why the old maximal-band shortcut is insufficient

The [A02 per-prime source, §5](https://github.com/Su-long-ai/math/blob/research/a02-resultant-incidence/notes/a02-per-prime-heavy-colored-transfer.md) and [A01 colored transfer, (6)–(7)](https://github.com/Su-long-ai/math/blob/research/a01-signed-dispersion/notes/a01-weighted-colored-energy-target.md) give the old weighted lower \(\lambda^{20}n^{1+\delta/2-o(1)}\). At \(\lambda=n^{-a}\) its excess over \(n\) requires \(a<\delta/40\). The number of dyadic bands is logarithmic; that supplies a maximal-contributing band, **not** \(\lambda=n^{-o(1)}\). Neither the original prime \(p\asymp\lambda^4n^2/D\) nor that factor can be replaced by its fixed-ratio value. Conversely, the present argument does not need such a replacement.

The standard exact binary divisor estimate gives \(\int |F_B|^4\le M^{o(1)}|B|^2\) for **every** subset \(B\) of the retained injective tail, including bounded complex weights. Remove the fixed initial roots first; as \(\lambda n\) grows this does not materially affect the band signal. Thus
\[
  n^{5+\delta-o(1)}\le (2\lambda n)^4\int |F|^4
   \le \lambda^4 n^{6+o(1)}.
\]
Consequently \(4a\le1-\delta+o(1)\), \(p\ge n^{1+\delta-o(1)}\), and any nonzero frequency \(\ll M^3\) has only \(O_\delta(1)\) prime divisors in the chosen dyadic prime interval.

### 2. Repair the root deletion throughout this range

Denote the band by \(E\); \(|E|\ge\lambda^{-8}n^{-3+\delta-o(1)}\). Use the [original two-role split and conditioned walk](https://github.com/Su-long-ai/math/blob/e02627d0ecdd/notes/one-prime-ell2-heavy-mass-inverse.md). A fixed random split gives a common \(E'\subset E\), \(|E'|\gg|E|\), where both role sums have modulus at least \(c\lambda n\) (the second moment of the split error is \(O(n)\) and \(\lambda^2n\to\infty\)). Before each prime walk delete roots sharing a \(P\)-value residue with another genuine root. There are \(O(n^2)\) deleted-root/prime incidences in total by the divisor bound for the *nonzero difference* of two actual scores. Keep a \(1-o(1)\) fraction of primes for which the deleted set has size \(b_p\ll\lambda^{-4}n^{o(1)}\); include logarithmic Markov slack. The prime count is \(N=\lambda^4 n^{2-o(1)}\), more explicitly \(\asymp \lambda^4 n^2/(D\log n)\) up to fixed factors.

A cardinality-only deletion would require \(b_p=o(\lambda n)\), unnecessarily restricting \(a<1/5\). Instead the **fourth moment of the actual deleted roots** in either role bounds the measure of a removed Fourier sum \(>c'\lambda n\) by
\[
 n^{o(1)}\,b_p^2/(\lambda n)^4
 \le \lambda^{-12}n^{-4+o(1)} .
\]
Relative to \(E'\) this is at most \(\lambda^{-4}n^{-1-\delta+o(1)}\le n^{-2\delta+o(1)}\). By averaging in \(\alpha\), a common \(E''\subset E'\) of comparable measure has both cleaned role sums \(\gg\lambda n\) for \(1-o(1)\) of the retained primes **at each point**. It is not required that all these primes work pointwise everywhere.

Let \(U_p\) be the signed, nonzero-frequency conditioned first walk after the usual feature deletions. In each occupied native residue row it starts as a positive constant times a squared modulus of the row sum, then deletes equal exact scores. That deletion costs at most \(pD/n^2\) uniformly in \(\alpha\). [The smooth-secant cleanup](https://github.com/Su-long-ai/math/blob/e02627d0ecdd/notes/generic-first-prime-smooth-secants.md) has additional absolute cost \(O(p/n^2+1/n)\). A sufficiently small fixed prime cutoff factor ensures the two costs are a sufficiently small multiple of \(\lambda^4\); \(1/n=o(\lambda^4)\) follows from the true excess and the fourth moment. Deletions may be made symmetrically under swapping the two original chords; otherwise take real parts. Thus \(\Re U_p\ge-c_1\lambda^4\) **everywhere** and \(\Re U_p\ge c_2\lambda^4\) when both role sums are good. The positives are coherent in sign and the bad primes cannot cancel their average on \(E''\). This sign fact is essential: a modulus lower for unrelated complex tests would not suffice.

### 3. Average the genuine signed tests *before* weighting their energy

Let \(W_p(t)\) majorize the absolute Fourier coefficient by the actual positive weights, each four-root record in row \(g\) having weight \(1/(n^2N_g)\). Their total per prime is at most one and every retained nonzero frequency \(t\) is divisible by \(p\). Write \(\overline U=N^{-1}\sum_pU_p\). The coherent pointwise lower gives
\[
 \|\overline U\|_2^2\gg \lambda^8|E''|\gg n^{-3+\delta-o(1)} .
\]
By Parseval and the bounded number of admissible prime divisors of \(t\ne0\),
\[
 \|\overline U\|_2^2
 \ll N^{-2}\sum_{p,t\ne0}W_p(t)^2 .
\tag{1}
\]
This is a direct positive lower on the sum of squares from the common signed test. It does not need to first turn the whole witness into an unweighted list of heavy levels.

If desired retain only globally heavy **exact** levels. Put \(L_0=cNn^{-1+\delta-o(1)}\), with the subpower/constant slack chosen so \(O(L_0/(n^2N))=o(n^{-3+\delta-o(1)})\) relative to the exhibited band lower (one can instead take any fixed small exponent loss in \(L_0\)). Each light prime/level coefficient has absolute value at most \(L_0/n^2\), and total positive base weight per prime is at most one. Its signed mean has squared norm \(O(L_0/(n^2N))\) by the **same** frequency overlap. The norm triangle inequality therefore leaves the lower from (1) on heavy levels with their true weights:
\[
 \boxed{\ \sum_{p,t}W_p(t)^2\ \ge\ N^2 n^{-3+\delta-o(1)}
               =\lambda^8 n^{1+\delta-o(1)}.\ }
\tag{2}
\]
Hereafter \(W\) may always denote that heavy part. A global cutoff \(c_t>L_0\) alone makes no assertion about its local marked multiplicity; that is obtained next.

### 4. The row-mass cap refunds the amplitude loss in the *actual* fibre

There are \(O(\log n)\) row-size dyadics \(R\le N_g<2R\). Let \(W_{p,R}\) be the true positive sum restricted to one of them. Pointwise Cauchy on this logarithmic sum selects a single \(R\) carrying (2) up to subpower. The ordered unweighted full four-root count \(B(t)\) at level \(t\) satisfies \(\sum_t B(t)^2=E_8(P,A)\). Since any \(t\ne0\) meets only boundedly many primes, the genuine normalized self-bootstrap yields
\[
 \sum_{p,t}W_{p,R}(t)^2\ll E_8(P,A)/(n^4R^2).
\]
This gives the claimed \(R\le\lambda^{-4} n^{(\Delta-\delta)/2+o(1)}\).

Use the extra *row-counting* bound, not just total per-prime mass one:
\[
 \sum_t W_{p,R}(t)\le n^{-2}\sum_{R\le N_g<2R}N_g
                   \le 2pR/n^2 .
\tag{3}
\]
There are only \(p\) possible native rows. Taking the ratio of the dyadic square mass to its total first mass therefore gives **one simultaneous** \(p,t,R\) with
\[
 W_{p,R}(t)\ge
 \frac{N^2n^{-3+\delta-o(1)}}{2N\,O(\lambda^4 n^2/D)R/n^2}
 \ge \frac{n^{-1+\delta-o(1)}}R ,
\]
where \(N/p=n^{-o(1)}\) on the dyadic band. Each actual marked record has mass at most \(1/(n^2R)\). Thus its actual multiplicity on this same cell is at least \(n^{1+\delta-o(1)}\), **without a \(\lambda\) power**. Each row in the cell has at most \(DN_g\) such records: after its first exact chord the second score is fixed and nonzero. Consequently the number of active native residues is at least \(n^{1+\delta-o(1)}/R\). For a chosen fixed-ratio (or subpower-ratio) maximal band this sharpens the previously stated fixed-ratio bounds to \(R=n^{o(1)}\) and \(n^{1+\delta-o(1)}\) actual native rows. For a polynomially decaying amplitude, only the displayed \(R\) bound and shrunken \(p\) are licensed.

At a fixed exact \(t\), pinning one of the four physical roots costs \(O(M^{o(1)}n)\) candidate records: choose one more root, then solve a fixed nonzero binary difference or nonexceptional same-sign sum, with the original four-distinct monotone-tail conditions. Thus a selected record can share a root with only \(n^{1+o(1)}\) of the \(n^{1+\delta-o(1)}\) others. Same native row costs at most \(O(DR)\), which on a maximal band obeys \(DR\le n^{1-\delta+o(1)}\) by the fourth-moment amplitude floor. It follows that the actual same-cell row-different, eight-distinct ordered pair count is at least \(n^{2+2\delta-o(1)}\). This is a same-cell count, not a claim of \(n^{5+\delta}\) distinct coloured pairs globally at every amplitude or of every additional octuple filter.

### 5. What this does yield on actual paths and where it stops

In the marked bank the roots are already injective in \(P\bmod p\). Hence a given graph root and native row fixes the opposite endpoint; fixed oriented native graph edge \((x,y)\) determines a nonzero exact companion difference and only \(M^{o(1)}\) mates. After a random four-role partition and this simple-edge thinning one still has \(n^{1+\delta-o(1)}\) actual physical edges. Native rows need **not** be globally unique in this graph, but they are proper at a vertex. At fixed exact \(t\), the usual pair-sum/cofactor \(p\)-zero deletions cost only \(n^{1+o(1)}\) records using the already injective support: a fixed root has \(O(1)\) modular mates in the vanishing linear/quadratic factor and the other two are divisor-thin. The integer zero norm costs \(n^{1+o(1)}\) as in A02. Usual subpower common gcd and borrow selection can select one primitive \(T\), not turn \(p\) into an \(M\)-scale prime. After the same rooted color properization as in [the native path decoder](support-oriented-midpoint-path-code.md), Janzer cycles and the two-increment three-edge decoder apply to this graph with its actual native prime and within-cycle rainbow rows. For examples where the native and transverse sign classes must be disjoint, color their sign classes into two palettes as in that decoder; do not demand one edge per global native row before applying the cycle lemma at small amplitudes.

A sufficient per-prime, per-live-dyadic target matching (2) at every amplitude is now
\[
 \sum_{t\ne0}W_{p,R}(t)^2\ \ll\ n^{o(1)}\,p/n^3 .
\]
At \(p=n^{2-o(1)}\) this is the familiar \(n^{-1+o(1)}\); at a shrunken prime it is stricter. For example a uniform actual marked-level bound \(\ll n^{1+o(1)}\) suffices by (3), but **is not proved**. Later results genuinely needing \(1+M/p=n^{o(1)}\), or globally distinct rows over the recorded pack, do not transfer automatically. At critical density this proves a genuinely superlinear physical obstruction at *all* excessive amplitudes, not its impossibility, and says nothing new about other density regimes automatically.

[Finite exact-record Parseval regression](../experiments/support_conditioned_parseval.js) builds the conditioned row tests on actual disjoint physical roles, verifies the signed polynomial against the squared-row construction and an alias-free Fourier sum, and checks the prime-overlap inequality. It is not a finite claim of a power excess.