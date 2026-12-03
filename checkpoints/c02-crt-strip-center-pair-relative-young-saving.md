# C02 checkpoint — all-boundary two-port Young gives a \(K^{-1}\) center-pair-retained saving

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED after C08 all-boundary fibre cross-check. Scalar eighth remains OPEN at the word-level synthesis / exact-level companion interface.

This file supersedes the temporary retraction in commit
\[
\texttt{e97f3a08}.
\]

The original moving-boundary concern was real as a logical warning, but C08 has now supplied the missing theorem:

> **all-boundary two-source relative-label fibre.**  
> Fix two physical source chords and prescribe the genuine relative graph-voltage / quotient-phase label
> \[
> (H,Q).
> \]
> Across **all** physical target boundaries, the number of live target chords is \(O_P(1)\) outside the already-separated finite exceptional lanes.

This is stronger than the fixed-boundary C02 port-curve theorem used in the first version of this checkpoint.  It removes the spurious factor \(K\) from moving boundaries.

Restoring the full same-exact-level outer-record provenance from one selected target chord costs only \(M^{o(1)}\).  Therefore the one-port relative label on a canonical root-private strip has a genuine **all-boundary** subpower fibre.

Consequently the center-pair Cartesian convolution argument is valid:

\[
\boxed{
\mathcal E_{\rm cp}
\le
M^{o(1)}K^{-1}\mathcal B_{\rm cp}.
}
\]

For canonical
\[
K\ge n^{\delta/2-o(1)},
\]
this is a fixed-power strictness gain **with the ordered center pair retained**.

Two important limitations are now also proved:

1. C08 has an explicit live finite-field witness showing that the all-boundary relative-label image can have almost maximal additive energy on one fixed phase slice.  Thus finite-to-one does **not** upgrade to relative-Sidon, and the Young \(K^3\) scale cannot be improved to \(K^2\) from local label geometry alone.

2. C08 has proved that the heavy-strip direct pair voltage \(H_{\rm pair}\) and the later two-port word voltage \(H_{\rm word}\) are different operators.  Therefore the pair-atom Parseval lower cannot be fed into this word-level theorem without an explicit intertwiner or a word-level lower.

So the durable frontier is:

\[
\boxed{
\text{word-level }K^{-1}\text{ strictness is proved;}
\quad
\text{its scalar placement is not.}
}
\]

No new projector is introduced.

---

## 1. Center-pair Cartesian factorization

Let
\[
\mathcal B=\{R_1,\dots,R_K\}
\]
be one canonical globally root-private same-level CRT strip.

Fix an ordered pair of distinct centers
\[
r,r'\in\mathcal B.
\]

For the deterministic two-port map, define the left and right outer sets
\[
L_{r,r'}
=
\{s\in\mathcal B\setminus\{r,r'\}:
u_1(r,s)=u_1(r',s)\},
\tag{1}
\]
\[
R_{r,r'}
=
\{u\in\mathcal B\setminus\{r,r'\}:
u_2(r,u)=u_2(r',u)\}.
\tag{2}
\]

A clean common-boundary word comparing
\[
W_r(s,u),\qquad W_{r'}(s,u)
\]
is indexed by
\[
(s,u)\in L_{r,r'}\times R_{r,r'},
\qquad s\ne u.
\tag{3}
\]

Hence the number of clean words at this center pair is
\[
M_{r,r'}
=
|L_{r,r'}||R_{r,r'}|
-
|L_{r,r'}\cap R_{r,r'}|.
\tag{4}
\]

The deterministic CRT-strip bridge gives
\[
\sum_{r\ne r'}M_{r,r'}\gg K^4.
\tag{5}
\]

Since the deleted diagonal contributes only \(O(K^3)\),
\[
\boxed{
\sum_{r\ne r'}|L_{r,r'}||R_{r,r'}|
\asymp K^4.
}
\tag{6}
\]

---

## 2. Exact portwise factorization of the word label

Use
\[
G_q=\mathbf F_q\times\mathbf F_q^\times
\]
with
\[
(H,Q)(H',Q')=(H+H',QQ').
\]

For one crossed transition retain the genuine B04 graph voltage
\[
\zeta(e)
\]
and B09 quotient phase
\[
\nu(e).
\]

For fixed centers define the left relative label
\[
\ell_{r,r'}(s)
=
\left(
\epsilon_1[\zeta(e_1(r,s))-\zeta(e_1(r',s))],
\left[
\frac{\nu(e_1(r,s))}{\nu(e_1(r',s))}
\right]^{\epsilon_1}
\right),
\tag{7}
\]
and analogously
\[
\rho_{r,r'}(u)
=
\left(
\epsilon_2[\zeta(e_2(r,u))-\zeta(e_2(r',u))],
\left[
\frac{\nu(e_2(r,u))}{\nu(e_2(r',u))}
\right]^{\epsilon_2}
\right).
\tag{8}
\]

The full C08 word-relative label is exactly
\[
\boxed{
\Lambda_{r,r'}(s,u)
=
\ell_{r,r'}(s)\rho_{r,r'}(u).
}
\tag{9}
\]

This is the genuine existing word label; no auxiliary coordinate is added.

---

## 3. Correct all-boundary one-port fibre

The temporary retraction \(\texttt{e97f3a08}\) observed correctly that the older C02 theorem
\[
\text{fixed sources + fixed boundary + fixed relative label}
\Longrightarrow O(1)
\]
cannot by itself be summed over \(K\) moving boundaries.

C08's later all-boundary theorem removes exactly that gap.

Fix the two source chords determined by \(r,r'\) on one port and prescribe
\[
\ell_{r,r'}(s)=g\in G_q.
\]

C08 proves that the selected target chord has only
\[
O_P(1)
\]
possibilities **across all graph boundaries** on the live chart.

Now restore the full outer record \(s\).

The selected target chord fixes one physical chord of \(s\).  The record lies on the already-fixed exact nonzero level \(h\), so its companion chord has one prescribed exact binary cubic score.  The existing divisor/binary-cubic fibre ledger gives only
\[
M^{o(1)}
\]
physical companion/provenance lifts.

Therefore
\[
\boxed{
\sup_{g\in G_q}
\#\{s\in L_{r,r'}:\ell_{r,r'}(s)=g\}
\le D,
\qquad
D=M^{o(1)}.
}
\tag{10}
\]

Likewise
\[
\boxed{
\sup_{g\in G_q}
\#\{u\in R_{r,r'}:\rho_{r,r'}(u)=g\}
\le D.
}
\tag{11}
\]

The graph boundary is not stored as a separate direct-sum coordinate in (10)--(11); it has genuinely been eliminated by the all-boundary physical fibre theorem.

---

## 4. Young at one center pair

Let
\[
\mu_L(g)=
\#\{s\in L_{r,r'}:\ell_{r,r'}(s)=g\},
\]
\[
\mu_R(g)=
\#\{u\in R_{r,r'}:\rho_{r,r'}(u)=g\}.
\]

By (10)--(11),
\[
\|\mu_L\|_2^2\le D|L_{r,r'}|,
\qquad
\|\mu_R\|_2^2\le D|R_{r,r'}|.
\tag{12}
\]

Before deleting \(s=u\), the word-label distribution is
\[
\mu_L*\mu_R.
\]
Deleting positive diagonal atoms only decreases cell masses.

Young in the two orientations yields
\[
\boxed{
\|\sigma_{r,r'}\|_2^2
\le
D
|L_{r,r'}||R_{r,r'}|
\min(|L_{r,r'}|,|R_{r,r'}|).
}
\tag{13}
\]

Since both outer sets have size at most \(K\),
\[
\boxed{
\|\sigma_{r,r'}\|_2^2
\le
DK|L_{r,r'}||R_{r,r'}|.
}
\tag{14}
\]

---

## 5. Weighted reciprocal-row form

On a dyadic strip take
\[
m_R=N_{g(R)}^{-1}\asymp G^{-1}.
\]

C08's exact walk weight is
\[
\omega(W_r(s,u))
=
m_r^2m_sm_u.
\]

A common-boundary word comparing centers \(r,r'\) carries
\[
w_{r,r'}(s,u)
=
m_r^2m_{r'}^2m_s^2m_u^2.
\tag{15}
\]

At fixed centers this factors into one left and one right outer weight.  Weighted Cauchy inside the all-boundary fibres and Young give
\[
\boxed{
\mathcal E_{r,r'}^{\rm rel}
\ll
D
|L_{r,r'}||R_{r,r'}|
\min(|L_{r,r'}|,|R_{r,r'}|)
G^{-16}.
}
\tag{16}
\]

The original reciprocal-row normalization is retained.

---

## 6. Aggregate center-pair-retained strictness

Sum (16) over ordered center pairs.  By (6),
\[
\boxed{
\mathcal E_{\rm cp}
\ll
D K^5G^{-16}.
}
\tag{17}
\]

Let
\[
P_{r,r'}
\asymp
M_{r,r'}G^{-8}
\]
be the positive word mass at one center pair.

There are at most \(K^2\) center pairs and
\[
\sum_{r\ne r'}M_{r,r'}\gg K^4.
\]
Therefore
\[
\sum_{r\ne r'}M_{r,r'}^2
\ge
\frac{(\sum M_{r,r'})^2}{K^2}
\gg K^6.
\tag{18}
\]

Thus the coherent center-pair scale
\[
\mathcal B_{\rm cp}
:=
\sum_{r\ne r'}P_{r,r'}^2
\]
satisfies
\[
\boxed{
\mathcal B_{\rm cp}
\gg
K^6G^{-16}.
}
\tag{19}
\]

Combining (17)--(19),
\[
\boxed{
\mathcal E_{\rm cp}
\le
M^{o(1)}K^{-1}\mathcal B_{\rm cp}.
}
\tag{20}
\]

If
\[
K\ge n^{\delta/2-o(1)},
\]
then
\[
\boxed{
\mathcal E_{\rm cp}
\le
n^{-\delta/2+o(1)}
\mathcal B_{\rm cp}.
}
\tag{21}
\]

This is the restored fixed-power **word-level** strictness theorem.

---

## 7. Why local geometry cannot improve \(K^3\) to \(K^2\)

C08 now supplies a sharp negative control.

For
\[
P(X)=X^3+X
\quad\text{over}\quad
\mathbf F_{23},
\]
with fixed sources
\[
c_1=(19,4),
\qquad
c_2=(5,8),
\]
the genuine all-boundary relative map
\[
d\mapsto
(H(d),Q(d))
\]
has a phase slice
\[
Q=14
\]
containing 30 live target chords and 15 distinct voltage values.

Choosing one target per voltage gives a 15-point horizontal slice whose additive energy is
\[
2247,
\]
while the Cauchy dense-set floor is already
\[
15^4/23\approx2201.
\]

Every fixed \((H,Q)\) fibre still has size at most three.

Therefore:

\[
\boxed{
\text{all-boundary finite fibre}
\not\Longrightarrow
\text{relative-Sidon energy}.
}
\tag{22}
\]

So (13) is essentially the strongest conclusion available from local all-boundary algebraicity alone.

Any further power saving must use structure absent from the C08 witness:

- the same exact nonzero integer level \(h\);
- the companion chord in every outer record;
- synchronized CRT two-row provenance;
- global root privacy;
- or a positive exact carrier/weight inverse.

---

## 8. Separate typing gap: pair \(H\) is not word \(H\)

The direct heavy-strip pair Parseval theorem labels an ordered leaf pair by
\[
(\tau,H_{\rm pair},c).
\]

The two-port theorem above uses
\[
H_{\rm word}
=
\epsilon_1[\zeta_1(r,s)-\zeta_1(r',s)]
+
\epsilon_2[\zeta_2(r,u)-\zeta_2(r',u)].
\tag{23}
\]

C08 has proved by an explicit live \(p=59\) rectangle-curl witness that
\[
H_{\rm pair}
\]
is not universally determined by the center pair in a way that equals (23).  The two outer targets matter.

Therefore the statement
\[
\text{pair-atom signed lower}
\Longrightarrow
\text{word-level TT* lower on the same }H
\]
is presently unproved.

This does **not** affect (20), which is a self-contained word-level upper/strictness theorem.

It affects only how the original positive CRT source is transported into the word-level signed operator.

---

## 9. Correct successor

The highest-value next target is no longer another local fibre theorem.

Use the exact-level companion/synchronized-strip data to do one of:

1. derive a signed lower **directly on the \(\Omega(K^4)\) word reservoir**;
2. prove a weighted intertwiner from the direct pair-voltage state to the word-relative voltage state;
3. prove that near-sharp center-pair synthesis in (20) forces a same-exact-\(h\) bounded-degree carrier paid by the cross-prime incidence theorem.

The all-boundary C08 no-go rules out obtaining another \(K^{-1}\) from local \((H,Q)\) geometry alone.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
