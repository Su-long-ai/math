# Scalar progressions give an unconditional cubic chord cut

Here $A\subset[1,M]\cap\mathbb Z$, $n=|A|$, and $V$ is the support of nonzero ordered differences of positive cubes from $A$. The selected sets below are in the **cubic value coordinate**, not progressions of the roots or the planar lift. No additive regularity of $A$ is assumed.

## A uniform bound with height for cubes in a translated progression

For an arithmetic progression $P=b+d\{0,\ldots,H-1\}$ with $d,H\ge1$ and $d\le M^C$ for fixed $C$, the number of $x\in[1,M]$ with $x^3\in P$ is
\[
 \ll_{C,\eta} M^\eta H^{1/3}.
 \tag{1}
\]
If all the counted roots satisfy $x\ge X>0$, the upper bound can be replaced by
\[
 \ll_{C,\eta} M^\eta\left(1+\min\left(H^{1/3},\frac{d^{2/3}H}{X^2}\right)\right).
 \tag{2}
\]
The base $b$ is arbitrary. Step $d>M^3$ costs at most one intersection with the positive cubes in question, by diameter. This is a height-dependent bound, not a statement with constants uniform in the step for unrestricted heights. Compare [Hajdu–Tengely, *Powers in arithmetic progressions*, Lemma 1](https://doi.org/10.1007/s11139-020-00331-5) for the standard local root-of-unity counts; we include the argument for the uniform height form here.

For each $p^e\Vert d$ consider $x^3\equiv b\pmod {p^e}$. When $b\equiv0$, $x$ must be in the zero class modulo $p^{\lceil e/3\rceil}$. Otherwise if the congruence is soluble, $v_p(b)=3j<e$ and $x=p^j u$ with $u$ a unit. There are at most three unit classes for $u^3\equiv b/p^{3j}\pmod {p^{e-3j}}$: the group of units for odd prime powers is cyclic, and the kernel of cubing on the 2-primary unit group is trivial. Thus $x$ is in at most three classes modulo $p^{e-2j}$, which is at least $p^{e/3}$. The Chinese remainder theorem gives at most $3^{\omega(d)}\ll_{C,\eta} M^\eta$ classes modulo a single modulus $D\ge d^{1/3}$. The positive cube roots of any real interval of length $dH$ span at most $(dH)^{1/3}$, since $v^3-u^3\ge(v-u)^3$ for $v\ge u\ge0$. If the roots are at least $X$, the span is at most $dH/(3X^2)$ as well. Count one residue class in the shorter of those two root intervals to prove (1)–(2).

## Apply it before forgetting the actual endpoints

For a union $\mathcal P$ of progressions of lengths $H_j$ (any starts and pitches), put $B=\sum_j H_j^{1/3}$. Fixing a first root $a$ shows that the possible second roots with $a^3-b^3$ in a marked progression must have cubes in its translate/reflection. Thus
\[
 W(\mathcal P)=\#\{(a,b)\in A^2:a\ne b,\ a^3-b^3\in \mathcal P\}\ll_\eta M^\eta nB.
 \tag{3}
\]
This applies to a common fixed family $\mathcal P$ or arbitrary such families separately chosen per first endpoint with a uniform bound on $B$. Polarity is immaterial.

* **Direct $n^5$ cut:** If $B\ll M^{o(1)}n^{2/3}$, all exact four-chord collisions with a marked chord in this family cost $O(M^\eta n^5)$ for arbitrary partners. Indeed its nonzero value multiplicities are at most $M^{o(1)}$; its weighted fourth moment is at most $M^{o(1)}W^3$. Thus $W\le M^{o(1)}n^{5/3}$ suffices by the [mixed removal inequality](direct-energy-bridge.md), including the absorbable whole-energy term. A single scalar AP of length $n^2$ is therefore harmless even with arbitrary pitch, as is a subpower union of such progressions. This does not allow a different progression chosen per *completed collision*.
* **Critical-line rectangle cut:** Any one of the six nonzero linear forms of the [support rectangle](source-5737-audit.md) belongs to a basis of three forms. If it is in $\mathcal P$, there are at most $W(\mathcal P)$ choices for it and $n^2$ choices for each of two independent companions. Hence the marked support count is $O(M^\eta n^5 B)$. For example one scalar AP of length $n^{3-3\delta}$ gives $O(M^\eta n^{6-\delta})$. This is only a cut in the rectangle count, with the transfer limits recorded separately.
* **Anisotropic GAP version:** For a proper generalized progression of volume $J$ and longest side length $L$, decompose into $J/L$ one-dimensional slices. In (3) and the rectangle bound, $B=J L^{-2/3}$ suffices. For instance when $J=n^{2+o(1)}$ and $L\ge n^{3/2+\delta}$ this gives a fixed rectangle saving. Other high-rank shapes need not have a side that long.

## Limits of the abstract inverse theorem

A near-maximal rectangle count implies high additive energy of $V$, and Balog–Szemerédi–Gowers can extract a large subset with small scalar doubling. It does not automatically place a substantial subset on the progressions to which the preceding cut applies. The gap exists even at constant doubling without using any cubic structure: for integers $m\ge2$, set
\[
 P_m=\{a+m^5 b:0\le a,b<m\}\subset[0,m^6].
\]
It has size $m^2$ and doubling less than four. But an arithmetic progression of length at most $m^3$ intersects it in at most $m$ points. If two points of the progression lie in the same row (one $b$), its step is at most $m-1$, so its total width is less than $m^4$, too little to reach a second row. If there is no repeated row, it already has at most $m$ intersections. Hence covering a subset of size $m^{2-o(1)}$ by length at most $m^{2+o(1)}$ progressions requires $m^{1-o(1)}$ pieces. This example is an obstruction to an abstract covering implication, not a cubic set and not a counterexample to the moment target. What remains is a cubic-specific restriction for genuinely multidimensional scalar structure.
