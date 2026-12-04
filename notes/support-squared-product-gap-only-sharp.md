# A sparse, globally isolated physical gap source saturates the squared-product cofactor count before scalar restriction

**An obstruction to gap-only counting, not to the exact cubic theorem or even to its fixed-level squared-product estimate.** The original nonzero cofactor branch in [the full literal pole alternative](https://github.com/Su-long-ai/math/blob/4274097de0cd3c1d445f2112aa7b50444ea34853/notes/original-two-phase-poles-or-square-matching-product.md) has \(r=j+qa,\ s=k+qb\), \(q\mid ka+jb\ne0\), hence \(q^2\mid jk-rs\). Its current upper per fully visible first row is \(L(1+M/X)^2\), where \(q\asymp X\). An improvement by a fixed power requires more than the displayed gap equation, sparse physical gap support, and global raw/score isolation. The exact same-scalar level is one genuinely missing input.

### Actual integer source

For \(B\) a growing integer set
\[
 A=\{1,\ldots,B\}\ \cup\ \{Bh:2\le h\le B+1\},\qquad n=2B,\quad M=B^2 .
\]
The physical maximum is \(M+B\), comparable with \(M\). Every gap \(g\in[B,M+B-1]\) has the canonical actual directed chord \(C(g)=(Bh,u)\), where \(h=\lfloor g/B\rfloor+1\), \(u=Bh-g\in[1,B]\). This representation is unique within the high-to-low chord dictionary. Its two endpoints are literal roots, not modular lifts.

Fix \(0<\theta<1\), take \(X\asymp n^{1+\theta}\), and let \(H=\lfloor M/(100X)\rfloor\) (constant immaterial). For all sufficiently large \(B\), there exist fixed actual first chords \(C(j),C(k)\), with \(j,k\in[M/4,M/2]\), and
\[
                          \gg_\theta H^2/\log X
\]
distinct genuine target gap pairs \((r,s)\) such that:

* \(r=j+qa,\ s=k+qb,\ q\in[X,2X]\) prime, \(1\le a,b\le H,\ (a,b)=1,\ a\ne b\);
* the eight actual roots of \(C(j),C(k),C(r),C(s)\) are distinct and are signed raw/score-isolated within the whole dictionary \(A\) at their actual \(q\), for the pure cubic score \(f(x)=x^3\);
* \(j,k,r,s,j-k,r-s\) are all units modulo \(q\); the two horizontal gaps are distinct as integers;
* \(ka+jb>0,\ q\mid ka+jb\), and \(rs>jk,\ q^2\mid rs-jk\). Thus neither the exact real tangent branch nor the exact-product branch is involved.

No simultaneous old ordinary or curvature marks are asserted. The modulus \(q\) is not repeated for the same target pair: it is the unique prime in that bank dividing \(r-j\ne0\), since \(X^2>M\). The cubical upper displacement modulo \(q\) is a unit: the common nonzero gap \(j\equiv r\) together with equal score would give equal or reflected raw midpoint by the chord formula, contrary to the genuine signed raw isolation. This is a sharp order for the bare cofactor candidate count even in this physical setting.

### Count on the actual palette

For any two distinct positive roots \(x,y\), each nonzero integer \(x\pm y\) or \(x^3\pm y^3\) has \(O_\theta(1)\) prime divisors in \([X,2X]\) because all have polynomial height. The same unit check costs \(O_\theta(1)\) names per root. Consequently summed over the bank the number of bad-root incidences is \(O_\theta(n^2)\). By the prime count in \([X,2X]\) and \(X/n\to\infty\) with a power, \(\gg X/\log X\) primes have \(o(n)\) bad actual roots (for example discard primes with more than \(n(n/X)^{1/2}\) bad roots). Use only those primes.

For a fixed good \(q\) and each admissible \(a,b\), solve \(ak+bj=0\bmod q\) over \(j,k\in[M/4,M/2]\) with \(j\not\equiv0\bmod q\). Both coefficients are units: \(H=o(q)\). Each \(j\) has \(\asymp M/q\) choices of \(k\), and hence there are \(\asymp M^2/q\) such pairs. The sum \(a+b<q\) forces \(k,j-k\) units as well, and \(r,s,r-s\) have the same respective residues. The candidate gap shifts are at most \(M/50\) and stay in the canonical physical dictionary.

The forbidden set of canonical gap values involving any bad endpoint has size \(o(Bn)=o(M)\), because each root occurs as head or tail in at most \(B\) canonical chords. Removing any one of the bad labels \(j,k,r,s\) costs \(o(M^2/q)\): with \(j\) or \(r\) fixed, the same congruence determines a single residue of \(k\); with \(k\) or \(s\) fixed it determines one residue of \(j\). The same estimates apply to the translated labels \(r,s\).

The pair \(C(j),C(r)\) cannot share its high endpoint, since a shared high endpoint would give \(|j-r|<B<q\). It cannot share its low endpoint either, because that would give \(B\mid r-j=qa\); here \(q>B\) and \(a<B\), so this is impossible. The same applies to \(C(k),C(s)\). For each remaining possible collision between the two shores \(\{C(j),C(r)\}\) and \(\{C(k),C(s)\}\), fix \(j,q,a,b\). Equality of high endpoints places \(k\) in a shifted interval of length \(B<q\), allowing at most one \(k\) in its required residue; equality of low endpoints fixes \(k\bmod B\), and since \(qB>M\) there is at most one candidate in its height interval by CRT. A high endpoint cannot equal a low one. Thus all cross endpoint collisions together cost \(O(M)=o(M^2/q)\) for this \(q,a,b\).

There are \(\gg H^2\) allowed ordered \(a,b\), since the positive primitive pairs in a square have positive density and removing equal pairs is negligible. Sum the surviving \(\gg M^2/q\) choices over the good bank and these pairs, then divide by \(O(M^2)\) possible first \((j,k)\). This gives the claimed \(\gg H^2/\log X\) target count for some fixed fully physical first row. All imposed cancellations are **nonzero** as real equations: \(a,b,j,k>0\) gives \(ka+jb>0\) and \(rs-jk>0\).

### Exact scalar restriction defeats this example

For the explicit same source, retaining the true nonzero cubic \(t\) on two canonical high-to-low chords is decisive. Their actual scores obey
\[
 t=B^3(h_j^3-h_k^3)-(u_j^3-u_k^3).
\]
With \(t\) read from a fully visible first row, the target high cubic difference \(h_r^3-h_s^3\) is confined to \(O(1)\) integers by \(|u_r^3-u_s^3|\le B^3\). On eight private endpoints this high difference is nonzero, so its actual ordered high pair has \(L\) possibilities by nonzero cubic difference factorization. The exact low difference then follows, is again nonzero on private endpoints, and gives \(L\) low pairs. Thus the **actual** exact-\(t\) target count on this construction is at most \(L\), even before any other marks. This example rigorously separates the gap/projective projection from the theorem's required full scalar witness; it cannot refute an improved bound that uses exact \(t\), the old prime tags, or comparable unprojected conditions.

[Finite regression](../experiments/support-squared-product-gap-only-sharp.py): with \(B=900\) and \(X=5000\), four actual recipients from distinct transverse primes are found after a fixed physical first row, all eight endpoints private in the whole palette, both exact-null branches absent, and primitive unequal cofactors. None shares its actual \(t\). The asymptotic claim follows from the count above, not from this finite search. Main scalar remains OPEN.
