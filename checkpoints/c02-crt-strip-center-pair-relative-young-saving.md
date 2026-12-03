# C02 checkpoint — center-pair convolution gives a strict \(K^{-1}\) two-port collision saving

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED center-pair-retained strictness on the canonical CRT two-port reservoir. Scalar eighth remains OPEN at the signed-lower / center-pair synthesis interface.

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

## 8. Projection-order correction: native \(\tau\) is not yet a free direct sum here

The latest C02 checkpoint
\[
\texttt{c02-heavy-strip-native-shift-matching-removes-sqrt-threshold.md}
\]
proves an important fact on the **original q-native leaf-pair transform**:

- every strip leaf has distinct \(C(R_j)=j\);
- for fixed
  \[
  \tau_{r,r'}=C(R_{r'})-C(R_r),
  \]
  the center-pair relation is a directed matching;
- \(\tau\) is seen by the genuine native additive frequency \(\gamma\).

However, the present checkpoint uses the later physical two-port word label
\[
(H,\nu)
\]
built from B04 voltage and the one-character B09 phase on crossed transitions.

These two transforms are not automatically the same Hilbert direct sum.

In particular, the valid native identity
\[
\frac1q\sum_\gamma e_q(\gamma(\tau-\tau'))
=
1_{\tau=\tau'}
\]
does **not** by itself license inserting a \(\tau\)-projector after the positive CRT-to-two-port amplification.  Doing so without a proof that the original \(\gamma\) survives through the amplification would repeat the projection-order error already excluded elsewhere.

Therefore the only unconditional conclusion here is the center-pair-retained estimate
\[
\mathcal E_{\rm cp}
\le
M^{o(1)}K^{-1}\mathcal B_{\rm cp}.
\tag{30}
\]

The deterministic matching property of \(\tau\) remains a promising decoration for the successor, but no orthogonality across \(\tau\) is claimed in this checkpoint.

---

## 9. Exact interface with the current native heavy-strip lower

The newest native all-strip theorem gives a legal signed lower in the original joint variables
\[
(\tau,H_{\rm nat},c)
\]
with spectral family
\[
(\gamma,\xi_H,\chi).
\]

The present strictness theorem gives a positive collision upper in the physical two-port word variables
\[
(H_{\rm B04},\nu_{\rm B09})
\]
after the complete CRT-strip-to-two-port amplification.

The next bridge must therefore prove one of the following **before** these results can be multiplied:

1. **native-retained amplification:** repeat the deterministic all-triple two-port amplification while keeping the original \((\tau,c)\) character factor as a genuine atom phase, and identify the resulting relative word coordinate without replacing it by B09;

2. **common physical kernel:** show that the actual signed TT* kernel used by the native heavy-strip lower factors through the same center-pair Cartesian two-port convolution of Sections 1--6;

3. **positive inverse:** if neither signed placement survives, use near saturation of the center-pair synthesis to force an exact bounded-degree carrier and pay it by the existing cross-prime incidence theorem.

What is **not** allowed is to identify the native product character with the B09 quotient phase; the existing typing no-go against that substitution remains in force.

---

## 10. Updated strictness frontier

The durable result is
\[
\boxed{
\text{complete root-private two-port reservoir}
\Longrightarrow
K^{-1+o(1)}
\text{ center-pair-retained relative-label collision saving}.
}
\]

This is a real synchronized multi-port strictness mechanism beyond bounded local codegree.

The unresolved proof-order interface is now:
\[
\boxed{
\text{native signed lower}
\quad\longleftrightarrow\quad
\text{two-port strict collision}
\quad+\quad
\text{center-pair synthesis}.
}
\]

Highest-value successors:

1. carry the actual native \((\tau,c)\) phase through the all-triple two-port map without introducing a second spectral copy;
2. derive the corresponding center-pair convolution theorem directly for the native product / literal graph-voltage kernel;
3. if the synthesis remains critical, classify its near-extremizers and route any rich exact carrier to cross-prime incidence.

Do not reopen fixed-\(h\) fibres, another bounded TT* codegree theorem, one-port Sidon geometry, or any native-product/B09 phase identification.

No global STATUS/HANDOFF edit is made.
