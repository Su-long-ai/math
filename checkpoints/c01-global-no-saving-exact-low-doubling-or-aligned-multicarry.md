# C01 checkpoint — critical word collision forces exact low doubling or an aligned multi-carry fan

**Status: PROVED global no-saving dichotomy obtained by combining C02 matching stability with C01 exact-carry and Hilbert inverses. Scalar eighth remains OPEN on the two explicit arithmetic branches.**

The previous checkpoint
\`c01-matching-cauchy-aligned-multicarry-fan.md\`
was a fixed-\(\tau\) conditional statement.

This checkpoint removes that condition on every synchronized strip which
actually remains on the word-level critical line.

Let

- \(K\) be the number of leaves in one canonical root-private same-\(h\)
  strip;
- \(G\) be the dyadic original q-row population;
- \(\mathcal M_\tau\) be the directed center matching at native shift
  \(\tau\);
- \(v_e=\sigma_e(H,\nu)\) be the true positive word-label vector for
  \(e\in\mathcal M_\tau\).

If the genuine word collision remains within subpower of the coherent
benchmark
\[
K^6G^{-16},
\]
then the strip has only two surviving arithmetic forms:

\[
\boxed{
\text{(I) a }K^{1-o(1)}\text{ exact-score low-doubling core}
}
\]
or
\[
\boxed{
\text{(II) a popular native shift carrying fixed-power many distinct
exact CRT carries whose physical word vectors are jointly aligned.}
}
\]

No auxiliary exact-shift Fourier variable is used.

---

## 1. Local word-vector budget

For one center edge
\[
e=(r,r')
\]
write
\[
A_e=|L_e||R_e|.
\]

C02's all-boundary Young theorem gives
\[
\boxed{
\|v_e\|_2^2
\le
M^{o(1)}K A_eG^{-16}.
}
\tag{1}
\]

The deterministic CRT all-triple bridge gives
\[
\boxed{
\sum_e A_e
\asymp
K^4.
}
\tag{2}
\]

Therefore the total pre-matching square budget is
\[
\boxed{
\mathcal Q
:=
\sum_\tau\sum_{e\in\mathcal M_\tau}\|v_e\|_2^2
\le
M^{o(1)}K^5G^{-16}.
}
\tag{3}
\]

No matching Cauchy has yet been spent in (3).

---

## 2. Actual matching synthesis

For each shift put
\[
V_\tau
=
\sum_{e\in\mathcal M_\tau}v_e,
\]
\[
E_\tau
=
\sum_{e\in\mathcal M_\tau}\|v_e\|_2^2,
\]
and
\[
\mathfrak R_\tau
=
\frac{\|V_\tau\|_2^2}{E_\tau}
\]
when \(E_\tau>0\).

The genuine word collision after center-pair matching synthesis is
\[
\boxed{
\mathcal E_{\rm word}
=
\sum_\tau\|V_\tau\|_2^2
=
\sum_\tau\mathfrak R_\tau E_\tau.
}
\tag{4}
\]

Since
\[
\mathfrak R_\tau\le m_\tau\le K,
\]
equation (3) recovers the critical upper
\[
\mathcal E_{\rm word}
\le
M^{o(1)}K^6G^{-16}.
\]

---

## 3. No-saving forces Cauchy coherence \(K^{1-o(1)}\)

Assume the strip is genuinely no-saving at word level:
\[
\boxed{
\mathcal E_{\rm word}
\ge
K^{6-o(1)}G^{-16}.
}
\tag{5}
\]

Compare (3)--(5):
\[
\frac{
\sum_\tau\mathfrak R_\tau E_\tau
}{
\sum_\tau E_\tau
}
\ge
K^{1-o(1)}.
\tag{6}
\]

Thus the \(E_\tau\)-weighted average of the exact matching-Cauchy coherence
is near its absolute maximum \(K\).

Fix any constant \(\eta>0\), and define
\[
\mathcal T_{\rm sharp}(\eta)
=
\{\tau:
\mathfrak R_\tau\ge K^{1-\eta}\}.
\tag{7}
\]

The complement contributes at most
\[
K^{1-\eta}\mathcal Q
\le
K^{6-\eta+o(1)}G^{-16},
\]
which is power-smaller than (5).

Hence
\[
\boxed{
\sum_{\tau\in\mathcal T_{\rm sharp}(\eta)}
\|V_\tau\|_2^2
=
K^{6-o(1)}G^{-16}.
}
\tag{8}
\]

In particular every shift relevant at exponent scale may be assumed to have
\[
\boxed{
\mathfrak R_\tau=K^{1-o(1)}.
}
\tag{9}
\]

Since
\[
\mathfrak R_\tau\le m_\tau,
\]
these are automatically popular shifts:
\[
\boxed{
m_\tau=K^{1-o(1)}.
}
\tag{10}
\]

Thus the C02 popular-shift stability is not merely compatible with the
Hilbert inverse: criticality forces both on the same shifts.

---

## 4. Exact carry effective support on sharp shifts

For a sharp \(\tau\), refine the center matching by the literal integer
difference
\[
D=s_{r'}-s_r
=
d_\tau+pq\,\kappa.
\]

Let
\[
r_{\tau,D}
=
\#\{e\in\mathcal M_\tau:
s_{r'}-s_r=D\},
\]
and define
\[
\boxed{
\mathfrak C_\tau
=
\frac{m_\tau^2}{
\sum_Dr_{\tau,D}^2
}.
}
\tag{11}
\]

This is the exact horizontal-carry effective support from
\`c01-modular-energy-exact-carry-dichotomy.md\`.

We now split the sharp shifts according to whether
\[
\mathfrak C_\tau
\]
is subpower or power-large.

---

## 5. If broad carry occurs on a sharp shift, it is automatically aligned

Suppose for some fixed \(\eta>0\) a sharp shift satisfies
\[
\boxed{
\mathfrak C_\tau\ge K^\eta.
}
\tag{12}
\]

By (9),
\[
\mathfrak R_\tau=K^{1-o(1)}.
\]

The fixed-\(\tau\) theorem
\`c01-matching-cauchy-aligned-multicarry-fan.md\`
therefore gives a physical subset
\[
\mathcal A_\tau\subset\mathcal M_\tau
\]
whose word vectors have large projection onto one common
\[
u_\tau(H,\nu)
\]
and which uses at least
\[
\boxed{
K^{\eta/2-o(1)}
}
\tag{13}
\]
distinct exact differences
\[
D=d_\tau+pq\,\kappa.
\]

Every selected edge may simultaneously be kept on the dense outer-reservoir
family
\[
|L_e|=|R_e|=K^{1-o(1)}
\]
at subpower cost.

This is branch (II).

---

## 6. Otherwise the true integer score set has near-maximal energy

Assume now that no sharp shift has fixed-power broad carry.

Equivalently, along the no-fixed-power-saving sequence,
\[
\boxed{
\mathfrak C_\tau
=
K^{o(1)}
}
\tag{14}
\]
for every exponent-relevant sharp shift.

C02's critical matching stability gives
\[
K^{1-o(1)}
\]
popular shifts with
\[
m_\tau=K^{1-o(1)}
\]
carrying the word reservoir at exponent scale.

For each such shift,
\[
\sum_Dr_{\tau,D}^2
=
\frac{m_\tau^2}{\mathfrak C_\tau}
=
K^{2-o(1)}.
\tag{15}
\]

Summing over
\[
K^{1-o(1)}
\]
sharp/popular shifts yields
\[
\boxed{
E_{\mathbf Z}(S)
=
\sum_{\tau,D}r_{\tau,D}^2
\ge
K^{3-o(1)}.
}
\tag{16}
\]

The reverse inequality
\[
E_{\mathbf Z}(S)\le K^3
\]
is trivial, so
\[
\boxed{
E_{\mathbf Z}(S)=K^{3-o(1)}.
}
\tag{17}
\]

Here
\[
S=\{s_r:r\in\mathcal B\}
\]
is the actual exact integer pair-score set on one fixed p-row.

---

## 7. Integer BSG gives a true exact low-doubling core

Apply quantitative Balog--Szemerédi--Gowers in the torsion-free group
\[
\mathbf Z.
\]

From (17) there is
\[
S'\subset S
\]
with
\[
\boxed{
|S'|=K^{1-o(1)}
}
\tag{18}
\]
and
\[
\boxed{
|S'-S'|
\le
K^{o(1)}|S'|.
}
\tag{19}
\]

Every score
\[
s\in S'
\]
still has both physical root-private representations
\[
s=P(x)+P(w),
\qquad
s+h=P(y)+P(z)
\]
on the two fixed p-rows.

Thus branch (I) is a genuine **exact integer** low-doubling carrier, not
merely a modular BSG core.

---

## 8. Global no-saving dichotomy

Combining Sections 5--7:

\[
\boxed{
\begin{array}{l}
\text{If a canonical synchronized strip remains at the word critical line,}\\[1mm]
\text{then either}\\[1mm]
\quad\textbf{(I)}\
\exists S'\subset\mathbf Z,\ |S'|=K^{1-o(1)},\
|S'-S'|\le K^{o(1)}|S'|,\\
\qquad\text{with }s,s+h\text{ both physically represented on the fixed rows};\\[1mm]
\text{or}\\[1mm]
\quad\textbf{(II)}\
\exists\tau\text{ and }K^{\eta/2-o(1)}
\text{ distinct exact carries }D\\
\qquad\text{whose genuine }(H,\nu)\text{ word distributions are aligned}\\
\qquad\text{against one common physical profile and have near-complete
outer reservoirs.}
\end{array}
}
\tag{20}
\]

This removes the remaining logical gap between

- global word-level no-saving,
- matching-Cauchy saturation,
- and the exact carry dichotomy.

---

## 9. What is still open

Neither branch is yet paid.

### Branch I
Requires arithmetic of a large low-doubling set of **literal cubic pair
scores** for which both \(s\) and \(s+h\) have root-private physical
representations on two fixed smooth p-score rows.

Pure additive combinatorics does not see the cubic realization.

### Branch II
Requires an arithmetic or operator theorem using the simultaneous facts:

- fixed q-shift;
- many distinct literal carries;
- common physical word profile;
- fixed p-row pair;
- fixed exact vertical \(h\);
- root privacy;
- near-complete two-port outer reservoirs.

Support-only carry variation is no longer the right target.

No new character/projector is introduced in either branch.
