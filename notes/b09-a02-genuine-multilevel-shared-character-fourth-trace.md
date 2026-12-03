# B09/A02 — genuine multilevel voltage + one physical B09 character has target-scale weighted fourth trace

**Branch:** \`research/b09-a02-moving-denominator-scalar-source-20261204-v2\`  
**Status:** PROVED physical weighted fourth-trace theorem on the genuine multilevel B09/B04 chart. This replaces the earlier unweighted-shape voltage projector on general multi-level families. Scalar eighth remains OPEN at global two-port/common-boundary insertion.

The earlier shared-character/voltage fourth-trace theorem used the shape coordinate
\[
v(c,d)=\frac{q}{j-q}.
\]
That coordinate is a legitimate B04 Fourier variable only on an equal-level sector. On the actual crossed multi-level B09 family the physical B04 voltage is instead
\[
\boxed{
\mathcal W(c,d)
=
\bigl(G(c)-G(d)\bigr)\frac{q}{j-q},
}
\tag{1}
\]
where \(j\) and \(q\) are the source and target chord gaps and
\[
G(c)=P(x)-P(y),\qquad G(d)=P(z)-P(w).
\]

C02 checkpoint 44 identified (1) as the correct projector. C08 checkpoint 16,
together with its equal-gap predecessor, proves the exact local arithmetic
needed for the corresponding fourth trace:

> for every pair of distinct live source chords \(c_1,c_2\), prescribing both
> \[
> \mathcal F_{12}(d)=\frac{\theta(c_2,d)}{\theta(c_1,d)}
> \]
> and
> \[
> \mathcal W_{12}(d)=\mathcal W(c_1,d)-\mathcal W(c_2,d)
> \]
> leaves only \(M^{o(1)}\) physical target chords \(d\) on the genuine live chart.

The explicit residue-field constants are at most \(32\) for unequal source gaps
and at most \(7\) on the nontrivial equal-gap branch; fixed equal gap/score
source cells are themselves bounded.

This note packages that local theorem into the exact weighted \(S_4\) estimate
needed by the signed route.

---

## 1. Weighted physical operator

Let \(\mathcal C\) be any retained family of oriented physical chords on the
live B09/B04 chart. Give each chord a nonnegative weight
\[
0\le b_c\le \beta,
\qquad
\mu:=\sum_{c\in\mathcal C}b_c<\infty.
\tag{2}
\]
No normalization \(\mu\le1\) is needed; the estimate below is homogeneous in
the physical masses.

For the scalar application,
\[
\boxed{
\beta=n^{-2+o(1)}.
}
\tag{3}
\]

Let
\[
E\subseteq \mathcal C\times\mathcal C
\]
be any deterministic physical support, and let
\[
|\kappa(c,d)|\le1
\]
be any deterministic edge multiplier independent of the Fourier indices.

For one physical multiplicative character
\[
\chi\in\widehat{\mathbf F_p^\times}
\]
and one genuine multilevel-voltage frequency
\[
\xi\in\mathbf F_p,
\]
define
\[
\boxed{
A_{\chi,\xi}(c,d)
=
1_E(c,d)\sqrt{b_cb_d}\,
\kappa(c,d)\,
\chi(\theta(c,d))\,
e_p\!\left(\xi\mathcal W(c,d)\right).
}
\tag{4}
\]

The phase \(\theta=\lambda/\mu\) is the actual single B09 quotient. Equation
(1), not the unweighted shape \(q/(j-q)\), is the additive phase.

Any further row, exact-level, exact-lift, A02/B03-code,
endpoint-disjointness, root-privacy or role restriction may be included in
\(E\); it only deletes entries.

---

## 2. Exact fourth-trace orthogonality

Define
\[
\mathfrak T_{\rm true}
=
\frac1{p(p-1)}
\sum_{\xi\in\mathbf F_p}
\sum_{\chi\in\widehat{\mathbf F_p^\times}}
\|A_{\chi,\xi}\|_{S_4}^4.
\tag{5}
\]

Expanding the fourth trace gives ordered rectangles
\[
(c_1,c_2;d_1,d_2)
\]
with coefficient bounded in modulus by
\[
b_{c_1}b_{c_2}b_{d_1}b_{d_2}.
\]

Multiplicative orthogonality imposes
\[
\boxed{
\frac{\theta(c_2,d_1)}{\theta(c_1,d_1)}
=
\frac{\theta(c_2,d_2)}{\theta(c_1,d_2)}.
}
\tag{6}
\]

Additive orthogonality in the **true multilevel voltage** imposes
\[
\boxed{
\mathcal W(c_1,d_1)-\mathcal W(c_2,d_1)
=
\mathcal W(c_1,d_2)-\mathcal W(c_2,d_2).
}
\tag{7}
\]

No auxiliary projector has been inserted: (6)--(7) are exactly the two
physical spectral coordinates.

---

## 3. Distinct source chords

Fix
\[
c_1\ne c_2
\]
and a first target \(d_1\).

Equations (6)--(7) prescribe the pair
\[
\left(
\mathcal F_{12}(d_2),
\mathcal W_{12}(d_2)
\right)
\]
to equal the value already attained at \(d_1\).

By the complete C08 weighted-voltage/holonomy fibre theorem,
\[
\boxed{
\#\{d_2:\text{(6)--(7)}\}
\le M^{o(1)}.
}
\tag{8}
\]

Therefore the weighted \(d_2\)-mass satisfies
\[
\boxed{
\sum_{d_2:\text{(6)--(7)}}b_{d_2}
\le
M^{o(1)}\beta.
}
\tag{9}
\]

Now sum over \(d_1\):
\[
\sum_{d_1,d_2:\text{(6)--(7)}}b_{d_1}b_{d_2}
\le
M^{o(1)}\beta\mu.
\tag{10}
\]

Finally sum over ordered distinct source pairs:
\[
\sum_{c_1\ne c_2}b_{c_1}b_{c_2}
\le
\mu^2.
\]
Hence
\[
\boxed{
\mathfrak T_{\rm true}^{\rm off}
\ll
M^{o(1)}\beta\mu^3.
}
\tag{11}
\]

This uses the actual joint fibre and does not split equal/unequal source
gaps at the trace level; that split has already been paid in the local
C08 theorem.

---

## 4. Source diagonal

If
\[
c_1=c_2,
\]
both holonomy equations are automatic.

The diagonal source weight is
\[
\sum_c b_c^2
\le
\beta\sum_cb_c
=
\beta\mu.
\tag{12}
\]

The unrestricted target-pair mass is
\[
\left(\sum_db_d\right)^2
=
\mu^2.
\tag{13}
\]

Therefore
\[
\boxed{
\mathfrak T_{\rm true}^{\rm diag}
\le
\beta\mu^3.
}
\tag{14}
\]

---

## 5. Genuine multilevel fourth-trace theorem

Combining (11) and (14),
\[
\boxed{
\mathfrak T_{\rm true}
\ll
M^{o(1)}\beta\mu^3.
}
\tag{15}
\]

At the native scalar atom cap (3),
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|A_{\chi,\xi}\|_{S_4}^4
\ll
n^{-2+o(1)}\mu^3.
}
\tag{16}
\]

This is the target fourth-trace scale.

No second multiplicative character, no denominator freeze, no target-score
replacement and no uniformized row pad is used.

---

## 5A. Asymmetric source/target weights

The same proof works when the source and target chord families carry
different masses.

Let
\[
0\le b_c^{S}\le\beta_S,\qquad
\mu_S=\sum_cb_c^{S},
\]
and
\[
0\le b_d^{T}\le\beta_T,\qquad
\mu_T=\sum_db_d^{T}.
\]

Use the edge amplitude
\[
\sqrt{b_c^{S}b_d^{T}}
\]
in (4).

For \(c_1\ne c_2\), the joint fibre theorem leaves
\(M^{o(1)}\) possibilities for \(d_2\), so the \(d_2\)-mass is at most
\(M^{o(1)}\beta_T\). Summing \(d_1\) and the ordered source pair gives
\[
M^{o(1)}\beta_T\mu_T\mu_S^2.
\]

For the source diagonal,
\[
\sum_c(b_c^S)^2\le\beta_S\mu_S,
\]
while the unrestricted target-pair mass is \(\mu_T^2\). Therefore
\[
\boxed{
\mathfrak T_{\rm true}^{S,T}
\ll
M^{o(1)}
\left(
\beta_T\mu_T\mu_S^2
+
\beta_S\mu_S\mu_T^2
\right).
}
\tag{17A}
\]

Interchanging the two sides gives the same statement with the corresponding
physical orientation.  When the masses coincide this reduces to (15), up
to an absolute factor.

This asymmetric form is the one used by the two-port center-state
factorization, where one port retains full center records while the opposite
port is kept as a Hilbert-valued physical decoration.

---

## 6. Original reciprocal-row weights

For the actual scalar record/chord folding, let a physical chord state carry
the inherited positive mass \(b_c\) obtained from the original record
coefficient. The only hypotheses used above are
\[
b_c\le\beta,\qquad \sum_cb_c\le1.
\]

Thus the theorem accepts arbitrary nonuniform physical masses. In particular,
all original reciprocal-row factors may remain inside \(b_c\); there is no
step replacing
\[
\frac1{N_g}
\]
by a crossed-row population or a common dyadic pad.

If the physical fold has bounded/subpower multiplicity, it is absorbed in
the displayed \(M^{o(1)}\).

---

## 7. Why this supersedes the unweighted voltage theorem

The older checkpoint
\[
\texttt{c02-shared-character-voltage-weighted-fourth-trace}
\]
proved a similar-looking estimate with
\[
v(c,d)=\frac{q}{j-q}.
\]

That estimate remains a correct abstract/equal-level statement. It is **not**
a globally licensed B04 projector on a genuine multi-level family.

C02 checkpoint 44 corrected the physical coordinate to (1). C08 checkpoint
16 then solved the previously open common-component problem for the joint
\[
(\mathcal W,\theta)
\]
map.

Therefore (15)--(16) are the correct general multi-level replacement.

One must not cite the old unweighted-shape projector in a sector where
\(G(c)-G(d)\) varies.

---

## 8. Relation to the shared graph-gap projector

The additive frequency in (4) is the **level-weighted B04 voltage**
\[
\mathcal W(c,d),
\]
not the graph-gap projector used by C05.

Hence the closed-word graph-gap normalization barrier does not identify
this theorem with the already-exhausted shared projector.

The gain in (15) comes from the genuine transverse algebraic intersection
of:

1. one physical B09 multiplicative holonomy level;
2. one physical multilevel B04 voltage level.

Their joint target fibre is bounded.

This is a real two-coordinate geometry gain.

---

## 9. What this theorem does not yet prove

Equation (15) is an averaged
\[
(\xi,\chi)
\]
fourth-trace theorem.

It does **not** upper-bound an arbitrary carrier chosen after inspecting one
specific \((\xi_*,\chi_*)\) without paying the sampling measure.

Nor does it by itself identify the complete two-port common-boundary
operator from the positive-to-mixed scalar reduction with the one-transition
matrix (4).

The remaining integration issue is therefore proof order / tensor
placement:

> retain the genuine multilevel voltage frequency and the one physical B09
> character through the source-pair TT* step **before** the outer-record
> common-boundary contraction is collapsed to positivity.

All local arithmetic needed after that placement is now paid by (15).

---

## 10. Legal next insertion

The current positive-to-mixed transfer already lives in the
double-nontrivial sector
\[
\xi\ne0,\qquad \chi\ne1
\]
of its physical additive--Mellin transform.

For any future typed comparison that identifies that \((\xi,\chi)\) with
the genuine pair in (4), deleting the principal/zero modes only decreases
the left side of (15).

Thus the exact next theorem is not another fibre estimate. It is a
two-port/common-boundary factorization showing that the original mixed
operator is a Hilbert-valued compression of the one-transition family (4),
with all outer records, exact lifts and \(1/(N_gN_h)\) factors retained as
Hilbert/measure coordinates.

---

## 11. Verdict

**PROVED physical multi-level trace**
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|A_{\chi,\xi}\|_{S_4}^4
\ll
M^{o(1)}\beta\mu^3.
}
\]

**At the scalar atom cap**
\[
\boxed{
\mathfrak T_{\rm true}
\ll
n^{-2+o(1)}\mu^3.
}
\]

**RETIRED AS GENERAL PROJECTOR**
the unweighted shape-voltage \(q/(j-q)\) on variable-level families.

**OPEN**
the global two-port/common-boundary placement of this already-proved local
trace theorem.
