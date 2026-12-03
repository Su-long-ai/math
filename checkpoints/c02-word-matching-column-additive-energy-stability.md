# C02 checkpoint — matching synthesis is controlled by additive energy of the CRT column set

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED quantitative stability refinement of the word-level fixed-\(\tau\) critical line. Scalar eighth remains OPEN only on additively near-extremal column cores plus the scalar-placement interface.

The previous checkpoint bounded every fixed-\(\tau\) center matching by the crude size \(K\).  That is sharp for interval-like column sets, but it throws away the actual distribution of native shifts.

Let
\[
J=\{C(R_r):r\in\mathcal B\}\subset\mathbf F_q,
\qquad |J|=K.
\]

For
\[
\tau\in\mathbf F_q
\]
put
\[
m_\tau
=
\#\{(r,r')\in\mathcal B^2:
r\ne r',\ C_{r'}-C_r=\tau\}.
\tag{1}
\]

Thus
\[
m_\tau
=
|J\cap(J-\tau)|
\]
for \(\tau\ne0\), up to the orientation convention.

Define the additive energy
\[
\boxed{
E_+(J)
=
\sum_{\tau\in\mathbf F_q}m_\tau^2
}
\tag{2}
\]
(with the harmless diagonal \(\tau=0\) included or excluded at will).

Combining the exact matching sizes \(m_\tau\) with the restored all-boundary center-pair Young theorem gives
\[
\boxed{
\mathcal E_{\tau,H,\nu}^{\rm word}
\ll
M^{o(1)}
K^3 E_+(J)G^{-16}.
}
\tag{3}
\]

Since the coherent center-pair benchmark is
\[
\mathcal B_{\rm cp}\gg K^6G^{-16},
\tag{4}
\]
one obtains
\[
\boxed{
\frac{
\mathcal E_{\tau,H,\nu}^{\rm word}
}{
\mathcal B_{\rm cp}
}
\ll
M^{o(1)}
\frac{E_+(J)}{K^3}.
}
\tag{5}
\]

Therefore every strip with an additive-energy deficit
\[
E_+(J)\le K^{3-\eta}
\]
has a genuine fixed-power word-level strictness gain
\[
\boxed{
\mathcal E_{\tau,H,\nu}^{\rm word}
\le
K^{-\eta}M^{o(1)}
\mathcal B_{\rm cp}.
}
\tag{6}
\]

The only strips on which matching synthesis can erase all of the local \(K^{-1}\) Young saving are additively near-extremal q-column sets:
\[
\boxed{
E_+(J)\ge K^{3-o(1)}.
}
\tag{7}
\]

By the quantitative Balog--Szemerédi--Gowers theorem, (7) forces a subset
\[
J'\subset J,
\qquad
|J'|=K^{1-o(1)},
\]
with
\[
\boxed{
|J'-J'|
\le
K^{o(1)}|J'|.
}
\tag{8}
\]

Thus the synchronized-book strictness problem is reduced to a **subpower-doubling native-score core**.

This is a real whole-strip stability theorem; no local fibre is sharpened and no new spectral coordinate is introduced.

---

## 1. Exact shift multiplicities

Because the native score \(C\) is injective on the canonical strip, for fixed \(\tau\)
\[
\mathcal M_\tau
=
\{(r,r'):C_{r'}-C_r=\tau\}
\]
is a directed matching.

Its exact size is
\[
|\mathcal M_\tau|=m_\tau.
\tag{9}
\]

We have
\[
\sum_\tau m_\tau
=
K(K-1)
\asymp K^2.
\tag{10}
\]

The crude estimate in the preceding checkpoint used only
\[
m_\tau\le K.
\]
The present argument retains the whole overlap profile.

---

## 2. Center-pair word energy

For one ordered center pair \(e=(r,r')\), let
\[
\sigma_e(H,\nu)
\]
be its genuine positive two-port word-label measure.

Let
\[
A_e
=
|L_e||R_e|
\tag{11}
\]
be the corresponding Cartesian outer-pair count before deleting the \(s=u\) diagonal.

C08's all-boundary one-port fibre plus Young gives
\[
\boxed{
\|\sigma_e\|_2^2
\ll
D K A_e G^{-16},
\qquad
D=M^{o(1)}.
}
\tag{12}
\]

Also
\[
0\le A_e\le K^2
\tag{13}
\]
and the deterministic all-triple CRT bridge gives
\[
\sum_e A_e\asymp K^4.
\tag{14}
\]

---

## 3. Exact matching-weighted synthesis

For fixed \(\tau\), define
\[
\Sigma_\tau
=
\sum_{e\in\mathcal M_\tau}\sigma_e.
\]

Cauchy uses the **actual** matching size:
\[
\|\Sigma_\tau\|_2^2
\le
m_\tau
\sum_{e\in\mathcal M_\tau}
\|\sigma_e\|_2^2.
\tag{15}
\]

Insert (12):
\[
\|\Sigma_\tau\|_2^2
\ll
D K G^{-16}
m_\tau
\sum_{e\in\mathcal M_\tau}A_e.
\tag{16}
\]

Since every \(A_e\le K^2\),
\[
\sum_{e\in\mathcal M_\tau}A_e
\le
m_\tau K^2.
\tag{17}
\]

Therefore
\[
\boxed{
\|\Sigma_\tau\|_2^2
\ll
D K^3 m_\tau^2 G^{-16}.
}
\tag{18}
\]

Summing \(\tau\),
\[
\boxed{
\sum_\tau\|\Sigma_\tau\|_2^2
\ll
D K^3
\left(\sum_\tau m_\tau^2\right)
G^{-16}.
}
\tag{19}
\]

This is (3).

---

## 4. Strictness ratio

The center-pair coherent benchmark from the corrected Young checkpoint is
\[
\mathcal B_{\rm cp}
\gg
K^6G^{-16}.
\]

Divide (19) by this lower benchmark:
\[
\frac{\mathcal E_{\tau,H,\nu}^{\rm word}}
{\mathcal B_{\rm cp}}
\ll
D\frac{E_+(J)}{K^3}.
\tag{20}
\]

Thus a power saving fails only if
\[
E_+(J)
\ge
K^{3-o(1)}.
\]

This is substantially sharper than saying merely that some \(\tau\)-matching has size \(K^{1-o(1)}\): it identifies the global additive-stability statistic which must be near extremal.

---

## 5. BSG inverse on every surviving critical strip

Write
\[
E_+(J)
\ge
\frac{K^3}{L}.
\tag{21}
\]

Quantitative Balog--Szemerédi--Gowers gives absolute constants \(C_1,C_2\) and a subset
\[
J'\subset J
\]
such that
\[
|J'|
\ge
L^{-C_1}K,
\tag{22}
\]
and
\[
|J'-J'|
\le
L^{C_2}|J'|.
\tag{23}
\]

In the no-fixed-power-saving regime,
\[
L=K^{o(1)}.
\]
Hence
\[
\boxed{
|J'|=K^{1-o(1)},
\qquad
|J'-J'|
=
K^{o(1)}|J'|.
}
\tag{24}
\]

The strip can therefore be reduced, at subpower cost, to a column/native-score core of subpower doubling.

This inverse uses only the genuine q-column coordinate already present on the strip.

---

## 6. Why this does not yet give an exact score arithmetic progression

Every q-column gives only the residue
\[
C_r\equiv s_r\pmod q
\]
of the actual pair score.

Write
\[
s_r=C_r+q\,k_r
\tag{25}
\]
after choosing a fixed residue convention.

The integer carry \(k_r\) may vary with \(r\).

Small doubling of
\[
\{C_r\}\subset\mathbf F_q
\]
does **not** imply small doubling, an arithmetic progression, or even a short union of progressions for the exact integer scores
\[
\{s_r\}.
\]

The existing carry-translation checkpoint proves exactly why the tempting AP bridge needs much stronger rowwise near-equality: exponent-level criticality does not control the carry profile \(k_r\).

Therefore the B06 / actual-chord-score AP theorems may not yet be applied to (24).

The new structural residual is more precise:

\[
\boxed{
\text{subpower-doubling q-column core}
+
\text{uncontrolled exact CRT carries}.
}
\tag{26}
\]

---

## 7. Exact-level relation between the two rows

The fixed exact strip level does provide one carry identity.

For the two fixed p-rows \(i,i'\), write the top and bottom exact scores as
\[
s_{i,r}=C_r+qk_{i,r},
\qquad
s_{i',r}=C_r+qk_{i',r}
\]
in compatible representatives.

Since
\[
s_{i,r}-s_{i',r}=h
\]
is independent of \(r\),
\[
\boxed{
k_{i,r}-k_{i',r}=h/q
}
\tag{27}
\]
after the fixed CRT representative offset is absorbed once and for all.

Thus the two shores have the **same varying carry profile up to a constant translate**.

This is genuine companion information, but it still permits an arbitrary function
\[
r\mapsto k_r.
\]

Hence (27) alone does not lift the low-doubling residue core to low-doubling exact scores.

---

## 8. Updated successor

There are now two sharply separated branches.

### Additively non-extremal columns

If
\[
E_+(J)\le K^{3-\eta},
\]
the word-level matching synthesis already has a \(K^{-\eta}\) strictness gain.

### Near-extremal columns

Otherwise pass to
\[
J'\subset J,
\qquad
|J'|=K^{1-o(1)},
\qquad
|J'-J'|\le K^{o(1)}|J'|.
\]

The next theorem must use exact companion/carry data to show one of:

1. the common carry profile \(k_r\) is also additively structured, producing a true exact-score carrier to which the existing AP/carry theorems apply;
2. an additively wild carry graph over a low-doubling residue core forces nonseparable variation in the genuine word labels, giving better-than-Cauchy matching synthesis;
3. the graph
   \[
   \{(C_r,k_r):r\in J'\}
   \]
   lies densely on a bounded-degree exact carrier paid by the cross-prime theorem.

This is now the highest-value whole-strip stability problem.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
