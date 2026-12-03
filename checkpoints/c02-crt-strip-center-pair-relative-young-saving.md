# C02 checkpoint — center-pair convolution gives a strict \(K^{-1}\) two-port collision saving

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED center-pair-retained strictness on the canonical CRT two-port reservoir. Scalar eighth remains OPEN at the remaining native-\(\tau\) center-pair synthesis.

Main now supplies a canonical root-private same-level strip
\[
\mathcal B=\{R_1,\dots,R_K\}
\]
and the deterministic all-triple two-port map
\[
W_r(s,u)=u_1(r,s)\to x(r)\to u_2(r,u).
\]
The strip produces
\[
\Omega(K^4)
\]
clean common-boundary four-edge words with the original reciprocal-row weights.

The latest C01 audit observes that bounded TT* closing codegree alone is only critical-line sharp. The present checkpoint uses a different part of the carrier: after fixing the ordered **center pair** \((r,r')\), common-boundary compatibility factors into an independent left-outer condition and right-outer condition, while the genuine word label \((H,\nu)\in\mathbf F_q\times\mathbf F_q^\times\) is the group product of the two port-relative labels.

The existing C02 label-curve classification gives subpower fibres for each one-port relative label on a root-private common boundary. Young's inequality then gives a strict
\[
\boxed{K^{-1+o(1)}}
\]
collision saving on the complete two-port word family **with the center pair retained**.

After \`c02-heavy-strip-native-shift-matching-removes-sqrt-threshold.md\`, the only remaining synthesis is especially sharp: fixed
\[
\tau=C(R_{r'})-C(R_r)
\]
is a directed matching of center leaves, so crude Cauchy costs at most \(K\), exactly enough to consume the new \(K^{-1}\) gain. Thus the frontier is no longer local two-port incidence; it is strictness inside this native-\(\tau\) matching synthesis.

No new projector, character, or voltage coordinate is introduced.

---

## 1. Common-boundary words factor by outer side after fixing the centers

Fix two distinct center leaves
\[
r,r'\in\mathcal B.
\]

Define
\[
L_{r,r'}
=
\{s\in\mathcal B\setminus\{r,r'\}:u_1(r,s)=u_1(r',s)\},
\tag{1}
\]
\[
R_{r,r'}
=
\{u\in\mathcal B\setminus\{r,r'\}:u_2(r,u)=u_2(r',u)\}.
\tag{2}
\]

All transitions are understood to lie on the already-cleaned live B04/B09 chart; the previously separated zero/constant-phase and denominator lanes stay on their existing paid ledger.

A pair of walks
\[
W_r(s,u),\qquad W_{r'}(s,u)
\]
has the same ordered graph boundary iff
\[
s\in L_{r,r'},\qquad u\in R_{r,r'}.
\tag{3}
\]

The clean four-leaf condition also requires \(s\ne u\). Hence the number of clean words with center pair \((r,r')\) is
\[
M_{r,r'}
=
|L_{r,r'}||R_{r,r'}|
-
|L_{r,r'}\cap R_{r,r'}|.
\tag{4}
\]

Since \(|L_{r,r'}\cap R_{r,r'}|\le K\), all deleted diagonals cost only \(O(K^3)\) after summing center pairs. Main's deterministic CRT-strip bridge gives
\[
\sum_{r\ne r'}M_{r,r'}\gg K^4,
\tag{5}
\]
hence
\[
\boxed{\sum_{r\ne r'}|L_{r,r'}||R_{r,r'}|\asymp K^4.}
\tag{6}
\]

---

## 2. Exact portwise factorization of the physical word label

Use the genuine C08 group
\[
G_q=\mathbf F_q\times\mathbf F_q^\times,
\qquad
(H,Q)(H',Q')=(H+H',QQ').
\tag{7}
\]

For one crossed transition \(e\), retain its actual B04 voltage
\[
\zeta(e)\in\mathbf F_q
\]
and one-character B09 phase
\[
\nu(e)\in\mathbf F_q^\times.
\]

C08's exact two-port identity is
\[
Z(W)=\epsilon_1\zeta(e_1(W))+\epsilon_2\zeta(e_2(W)),
\tag{8}
\]
\[
Q(W)=\nu(e_1(W))^{\epsilon_1}\nu(e_2(W))^{\epsilon_2},
\tag{9}
\]
and for a common-boundary pair
\[
H=Z(W)-Z(W'),\qquad \nu=Q(W)Q(W')^{-1}.
\tag{10}
\]

For fixed centers define
\[
\ell_{r,r'}(s)
=
\left(
\epsilon_1[\zeta(e_1(r,s))-\zeta(e_1(r',s))],
\left[\frac{\nu(e_1(r,s))}{\nu(e_1(r',s))}\right]^{\epsilon_1}
\right),
\tag{11}
\]
\[
\rho_{r,r'}(u)
=
\left(
\epsilon_2[\zeta(e_2(r,u))-\zeta(e_2(r',u))],
\left[\frac{\nu(e_2(r,u))}{\nu(e_2(r',u))}\right]^{\epsilon_2}
\right).
\tag{12}
\]

Then the full four-edge word label is exactly
\[
\boxed{\Lambda_{r,r'}(s,u)=\ell_{r,r'}(s)\rho_{r,r'}(u).}
\tag{13}
\]

This is only the already-existing C08 relative label written before multiplying the two physical ports.

---

## 3. One-port relative-label fibres are subpower

Fix \(r,r'\) and one physical common boundary root \(a\) on a port.

The selected target chord has only a fixed finite menu of positive/negative root-role patterns. Split by this \(O(1)\) role menu. On one role piece, fixing
\[
\ell_{r,r'}(s)=(H,Q)
\tag{14}
\]
is exactly the fixed relative-label problem for the two C02 physical port curves attached to the two fixed source chords and the common boundary \(a\).

The completed classification in

- \`c02-label-curve-birationality-no-exception.md\`;
- \`c02-pole-cancelled-two-port-source-codegree.md\`;
- \`c02-port-alignment-bounded-source-codegree.md\`

rules out a live positive-dimensional fibre here.

Indeed:

1. generic-pole alignment requires
   \[
   3(a_1-a_2)=4(j_1-j_2).
   \]
   With the common boundary \(a_1=a_2\), this forces \(j_1=j_2\). The equal-gap classification leaves only identical or reflected sources; identical is impossible for distinct root-private centers, while the reflected source has nonconstant quotient-phase ratio;

2. one pole-cancelled and one noncancelled port cannot share a label-curve component;

3. if both are pole-cancelled, then \(a=-y_1=-y_2\), so the two source chords share the physical root \(y_1=y_2\), impossible in a globally root-private strip.

All rational functions have fixed degree. Bézout therefore gives an absolute residue bound, and exact-level/outer-record provenance costs only \(M^{o(1)}\).

Thus, uniformly,
\[
\boxed{
\sup_{g\in G_q}
\#\{s\in L_{r,r'}:\ell_{r,r'}(s)=g\}
\le D,\qquad D=M^{o(1)}.
}
\tag{15}
\]
Likewise
\[
\boxed{
\sup_{g\in G_q}
\#\{u\in R_{r,r'}:\rho_{r,r'}(u)=g\}
\le D.
}
\tag{16}
\]

---

## 4. Young gives strict collision saving for every center pair

Let
\[
\mu_L(g)=\#\{s\in L_{r,r'}:\ell_{r,r'}(s)=g\},
\quad
\mu_R(g)=\#\{u\in R_{r,r'}:\rho_{r,r'}(u)=g\}.
\]
By (15)--(16),
\[
\|\mu_L\|_2^2\le D|L_{r,r'}|,
\qquad
\|\mu_R\|_2^2\le D|R_{r,r'}|.
\tag{17}
\]

Before deleting \(s=u\), the full label distribution is \(\mu_L*\mu_R\). Deleting positive diagonal atoms can only reduce every cell mass. Thus the clean-word label measure \(\sigma_{r,r'}\) satisfies
\[
\|\sigma_{r,r'}\|_2
\le
\|\mu_L*\mu_R\|_2.
\tag{18}
\]

Young in the two orientations gives
\[
\boxed{
\|\sigma_{r,r'}\|_2^2
\le
D|L_{r,r'}||R_{r,r'}|
\min(|L_{r,r'}|,|R_{r,r'}|).
}
\tag{19}
\]
Hence
\[
\boxed{
\|\sigma_{r,r'}\|_2^2
\le
DK|L_{r,r'}||R_{r,r'}|.
}
\tag{20}
\]

---

## 5. Weighted dyadic strip

Refine the genuine q-row populations so that every retained leaf has
\[
N_{g(R)}\asymp G.
\tag{21}
\]
Put \(m_R=N_{g(R)}^{-1}\asymp G^{-1}\).

C08's exact walk weight is
\[
\omega(W_r(s,u))=m_r^2m_sm_u.
\tag{22}
\]
Therefore the word comparing centers \(r,r'\) has weight
\[
\boxed{
w_{r,r'}(s,u)=m_r^2m_{r'}^2m_s^2m_u^2.
}
\tag{23}
\]

After fixing centers this factors into a center constant and one weight from each outer side. Weighted Cauchy in the bounded fibres and Young therefore give
\[
\boxed{
\mathcal E_{r,r'}^{\rm rel}
\ll
D|L_{r,r'}||R_{r,r'}|
\min(|L_{r,r'}|,|R_{r,r'}|)
G^{-16}.
}
\tag{24}
\]

No crossed-row population replaces the original reciprocal-row weight.

---

## 6. Aggregate center-pair-retained collision saves \(K^{-1}\)

Set
\[
\mathcal E_{\rm cp}
=
\sum_{r\ne r'}\mathcal E_{r,r'}^{\rm rel}.
\]
Using (24), \(\min(|L|,|R|)\le K\), and (6),
\[
\boxed{
\mathcal E_{\rm cp}
\ll
D K^5G^{-16}.
}
\tag{25}
\]

The positive word mass for one center pair is
\[
P_{r,r'}\asymp M_{r,r'}G^{-8}.
\]
There are at most \(K^2\) ordered center pairs and
\[
\sum_{r\ne r'}M_{r,r'}\gg K^4.
\]
Therefore Cauchy gives
\[
\sum_{r\ne r'}M_{r,r'}^2\gg K^6,
\tag{26}
\]
so the coherent center-pair scale
\[
\mathcal B_{\rm cp}
:=
\sum_{r\ne r'}P_{r,r'}^2
\]
satisfies
\[
\boxed{\mathcal B_{\rm cp}\gg K^6G^{-16}.}
\tag{27}
\]

Combining,
\[
\boxed{
\mathcal E_{\rm cp}
\le
M^{o(1)}K^{-1}\mathcal B_{\rm cp}.
}
\tag{28}
\]

For canonical polynomial strips
\[
K\ge n^{\delta/2-o(1)},
\]
this is the fixed-power saving
\[
\boxed{
\mathcal E_{\rm cp}
\le
n^{-\delta/2+o(1)}\mathcal B_{\rm cp}.
}
\tag{29}
\]

This strictness comes from the two-outer Cartesian product plus bounded one-port relative fibres, not from another fourth-edge closing theorem.

---

## 7. Why this is not yet the global scalar closure

C08 does not retain the ordered center pair as a final orthogonal output.

At one spectral mode,
\[
K_{\xi,\chi}=X_{\xi,\chi}DY_{\xi,\chi}.
\]
Expanding \(\|K_{\xi,\chi}\|_{HS}^2\) produces words indexed by center pairs, but the subsequent fourth power can coherently mix different center pairs.

Thus (28) proves strictness in
\[
\bigoplus_{r\ne r'}\ell^2(G_q),
\]
while the scalar later synthesizes those center-pair components. Declaring this synthesis orthogonal would repeat the projection-order mistake already excluded elsewhere.

---

## 8. Native \(\tau\) identifies the exact remaining synthesis

The latest checkpoint \`c02-heavy-strip-native-shift-matching-removes-sqrt-threshold.md\` proves that every strip leaf has distinct
\[
C(R_j)=j.
\]
For the center pair put
\[
\tau_{r,r'}=C(R_{r'})-C(R_r).
\tag{30}
\]

For each fixed \(\tau\), this relation is a directed matching: given \(r\), there is at most one \(r'\), and conversely. Moreover \(\tau\) is already seen by the genuine additive native frequency \(\gamma\).

So after the legal \(\tau\)-resolution the remaining synthesis is
\[
\boxed{
\sigma_\tau
=
\sum_{(r,r'):\tau_{r,r'}=\tau}\sigma_{r,r'}.
}
\tag{31}
\]

A fixed \(\tau\)-matching has at most \(K\) edges, hence crude Cauchy gives
\[
\boxed{
\sum_\tau\|\sigma_\tau\|_2^2
\le
K
\sum_{r\ne r'}\|\sigma_{r,r'}\|_2^2.
}
\tag{32}
\]

Equation (32) costs exactly the \(K\) gained in (28). Therefore the new theorem plus black-box matching Cauchy lands exactly on the critical line, not below it.

This sharply localizes the remaining obstruction.

---

## 9. Updated strictness frontier

The canonical synchronized two-port residual is now
\[
\boxed{
\text{root-private strip}
\to
\text{center-pair Cartesian convolution}
\to
K^{-1+o(1)}\text{ relative-label saving}
\to
\text{one native-}\tau\text{ matching synthesis}.
}
\]

Everything before the last arrow is paid.

Highest-value successors:

1. prove a strict matching-frame norm for the actual signed kernel \(\chi(\nu)e_q(\xi H)\) on (31);
2. show near equality in (32) forces a bounded-degree exact carrier above the existing cross-prime richness threshold;
3. build a fully physical curve-poor synchronized model saturating both (28) and (32), which would kill this signed route cleanly.

Do not reopen fixed-\(h\) fibres, another bounded TT* codegree theorem, one-port Sidon geometry, or a second character/projector.

No global STATUS/HANDOFF edit is made.
