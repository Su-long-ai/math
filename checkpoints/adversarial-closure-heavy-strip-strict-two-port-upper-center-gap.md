# Adversarial closure verifier — complete-projector Haar gives a \(K\)-factor strict two-port upper on a root-private heavy strip

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** proved strict same-carrier two-port upper after the boundary partial-matching reduction. The unrestricted scalar eighth remains OPEN because the currently lawful signed lower loses the same center-coherence factor.

Work on one canonical globally root-private synchronized heavy strip

\[
\mathcal B=\{R_1,\ldots,R_K\}
\]

inside one reciprocal-row dyad

\[
N_{g(R)}\asymp G.
\]

The strip-to-two-port theorem supplies

\[
\Omega(K^4)
\]

clean common-boundary four-edge words with exact positive weight

\[
\asymp G^{-8}
\]

per word, hence

\[
\boxed{
\Theta_{\rm pos}
\gg
M^{-o(1)}K^4G^{-8}.
}
\tag{1}
\]

The previous verifier checkpoint proves that the C08 boundary aggregation

\[
(r,s)\mapsto(a(r,s),r)
\]

is a partial matching in the outer book leaf.  We now combine that fact with the complete-projector near-square-root operator theorem.

---

## 1. Port atom and row operator weight

For one physical port atom

\[
e=(r,s),
\]

the exact unnormalised reciprocal-row coefficient is

\[
\alpha_{r,s}
=
\frac1{N_rN_s}.
\tag{2}
\]

Put the one-record operator atom

\[
b_r=\frac1{N_r^2}.
\tag{3}
\]

Then exactly

\[
\boxed{
\sqrt{b_rb_s}
=
\alpha_{r,s}.
}
\tag{4}
\]

On the dyadic book,

\[
b_r\asymp G^{-2}.
\]

Hence

\[
B:=\sum_{r\in\mathcal B}b_r
\asymp
KG^{-2},
\tag{5}
\]

\[
\beta:=\max_rb_r
\asymp
G^{-2},
\tag{6}
\]

and

\[
R:=B/\beta\asymp K.
\tag{7}
\]

Thus the complete-projector operator theorem is typed at exactly the C08 port-atom weight.

---

## 2. Root privacy identifies every boundary row with one outer leaf and one root role

Fix a physical ordering of the four roots of each outer record

\[
s.
\]

For one deterministic port convention, the boundary root

\[
a(r,s)
\]

is one of those four roots.

Because the book is globally root-private, every physical boundary root identifies a unique outer leaf \(s\).

Therefore, after merely permuting the boundary rows, the left port matrix may be written as a vertical stack

\[
\boxed{
X_\eta
=
\begin{pmatrix}
K_{\eta,1}\\
K_{\eta,2}\\
K_{\eta,3}\\
K_{\eta,4}
\end{pmatrix},
}
\tag{8}
\]

where each \(K_{\eta,i}\) is a support restriction of the same leaf-pair complete-projector matrix

\[
K_\eta(r,s)
=
\mathbf1_{r\ne s}
\sqrt{b_rb_s}\,
\eta(Z_{r,s})
\cdot
(\text{native unit phases}).
\tag{9}
\]

The support restriction simply retains those ordered pairs for which the chosen boundary is root-role \(i\) of \(s\).

No entry is duplicated.

The same statement holds for the right port matrix \(Y_\eta\), with another fixed family of at most four role masks.

---

## 3. Each role mask has the same complete-projector high-moment upper

The complete-projector theorem is stable under arbitrary deterministic support restriction and under additional unit-modulus native phases.

Hence for every fixed role mask \(i\),

\[
\mathbb E_\eta
\|K_{\eta,i}\|_{S_{2k}}^{2k}
\le
L_kB^{k+1}\beta^{k-1}.
\tag{10}
\]

Fix \(\varepsilon>0\).

Using the same high-moment Markov argument as the heavy-strip simultaneous-mode theorem, and taking a union bound over the at most eight left/right role masks, one may choose the **same** rational-Haar tuple \(\eta_*\) which

1. retains the established q-native nonprincipal pair-\(\ell^2\) lower;
2. and satisfies for every role mask
   \[
   \boxed{
   \|K_{\eta_*,i}\|_{2\to2}
   \le
   L_\varepsilon
   \sqrt{B\beta}\,
   R^\varepsilon.
   }
   \tag{11}
   \]

The finite union changes only the constant in the bad-character probability.

---

## 4. Port operator norm

From the vertical stack (8),

\[
X_{\eta_*}^*X_{\eta_*}
=
\sum_{i=1}^4
K_{\eta_*,i}^*
K_{\eta_*,i}.
\]

Therefore

\[
\|X_{\eta_*}\|_{2\to2}^2
\le
\sum_{i=1}^4
\|K_{\eta_*,i}\|_{2\to2}^2.
\]

Using (11),

\[
\boxed{
\|X_{\eta_*}\|_{2\to2}^2
\le
L_\varepsilon
B\beta R^{2\varepsilon}.
}
\tag{12}
\]

The same proof gives

\[
\boxed{
\|Y_{\eta_*}\|_{2\to2}^2
\le
L_\varepsilon
B\beta R^{2\varepsilon}.
}
\tag{13}
\]

On the \(K,G\) dyad,

\[
B\beta
\asymp
KG^{-4},
\]

so

\[
\boxed{
\|X_{\eta_*}\|_{2\to2},
\|Y_{\eta_*}\|_{2\to2}
\le
M^{o(1)}
\frac{\sqrt K}{G^2}.
}
\tag{14}
\]

This is the exact near-square-root center-synthesis scale.

---

## 5. Exact Hilbert--Schmidt mass of one port

Because every directed pair of distinct leaves contributes at most one deterministic port atom and boundary routing does not duplicate entries,

\[
\|Y_{\eta_*}\|_{HS}^2
=
\sum_{r\ne s}
\frac1{N_r^2N_s^2}
\]

up to the fixed role/support thinning.

Therefore

\[
\boxed{
\|Y_{\eta_*}\|_{HS}^2
\le
M^{o(1)}
K^2G^{-4}.
}
\tag{15}
\]

The same holds for \(X\).

---

## 6. Strict two-port HS upper

Use the exact two-port factorization

\[
M_{\eta_*}
=
X_{\eta_*}DY_{\eta_*},
\]

where

\[
\|D\|=1.
\]

Then

\[
\|M_{\eta_*}\|_{HS}
\le
\|X_{\eta_*}\|_{2\to2}
\|Y_{\eta_*}\|_{HS}.
\]

By (12) and (15),

\[
\boxed{
\|M_{\eta_*}\|_{HS}^2
\le
M^{o(1)}
K^3G^{-8}.
}
\tag{16}
\]

Symmetrically one may place the operator norm on \(Y\).

Compare (16) with the positive reservoir (1):

\[
\boxed{
\frac{
\|M_{\eta_*}\|_{HS}^2
}{
\Theta_{\rm pos}
}
\le
M^{o(1)}K^{-1}.
}
\tag{17}
\]

Thus on every polynomial heavy strip

\[
K\ge n^{\delta-o(1)},
\]

the same-carrier complete-projector signed two-port operator is strictly smaller than the positive common-boundary reservoir by a fixed power.

This is the exact operator strictness that was previously missing from the boundary-aggregation audit.

---

## 7. Why this still does not finish the scalar lower

Equation (17) is an **upper** comparison.

To contradict the positive reservoir one would need a lawful lower of the form

\[
\|M_{\eta_*}\|_{HS}^2
\gtrsim
M^{-o(1)}
K^4G^{-8}.
\tag{18}
\]

The currently proved heavy-strip positive-to-signed theorem supplies instead a pair-\(\ell^2\) nonprincipal floor.

For pair atoms \(e=(r,s)\) with comparable coefficient \(a\),

\[
Q_2
=
\sum_ea_e^2
\asymp
K^2a^2.
\]

It guarantees a common good Haar/native mode at that pair-\(\ell^2\) scale.

It does **not** force the additional center-star coherence factor \(K\) needed to pass from pair energy to the full positive common-boundary square.

Indeed the separate theorem

\[
\mathbb E_\eta
\sum_r
\left|
\sum_s
a_{rs}\eta(Z_{r,s})
\right|^2
\le
M^{o(1)}Q_2
\]

shows that complete-projector Haar generically destroys exactly this \(K\)-fold positive center coherence.

So the new strict upper and the strongest automatic signed lower are compatible at the

\[
K^3G^{-8}
\]

rather than \(K^4G^{-8}\) scale.

---

## 8. Exact remaining homogeneity obstruction

All previously suspected losses on the heavy-strip route are now absent:

- pair-code pricing;
- selected prime names;
- complete-projector mode choice;
- outer-copy load;
- boundary effective support;
- boundary companion multiplicity;
- role aggregation;
- port operator norm.

The remaining gap is exactly

\[
\boxed{
\text{positive center coherence}
\quad
K
}
\tag{19}
\]

between

\[
\Theta_{\rm pos}
\asymp
K^4G^{-8}
\]

and the natural signed operator scale

\[
K^3G^{-8}.
\]

This is not a normalization accident.

It is the physical fact that positive common-boundary amplification squares a coherent sum over centers, while the legitimate projector/native signs only guarantee diagonal-scale center energy unless an additional same-source relation aligns those centers.

---

## 9. Relation to the generic center-rank theorem

For fixed outer records, the genuine center coordinates

\[
(C,Z,Q)
\]

are generically finite in the physical center state.

Thus a polynomially coherent signed center family can survive only on

1. the bounded-degree fixed-outer Jacobian rank-drop locus;
2. a standard denominator/zero-phase locus;
3. or a special algebraic relation among the occupied center labels.

The latest rank-drop normalization audit correctly warns that a global raw \(n^6\) occupancy estimate does not pay one selected \(K\)-book.

The present \(K\)-factor ledger shows exactly why that local rank-drop problem is now the final arithmetic strictness branch.

---

## 10. Verifier verdict

**PROVED**

On a canonical dyadic root-private \(K\)-strip,

\[
\boxed{
\|X_{\eta_*}DY_{\eta_*}\|_{HS}^2
\le
M^{o(1)}K^3G^{-8}
}
\]

for the same complete-projector Haar tuple \(\eta_*\) selected by the heavy-strip lower theorem.

**POSITIVE RESERVOIR**

\[
\boxed{
\Theta_{\rm pos}
\gg
M^{-o(1)}K^4G^{-8}.
}
\]

**REMAINING GAP**

Exactly one factor

\[
\boxed K
\]

of center coherence.

**LIVE P0**

Prove that exponent-relevant center coherence forces the fixed-outer center family onto an already-payable characteristic-zero / finite-field rank-drop carrier, or prove a target-strength signed center lower from the original scalar source before the projector signs destroy that coherence.

The unrestricted scalar eighth remains OPEN.
