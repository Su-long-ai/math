# B09/A02 — signed fan dichotomy: high concentration or genuine \(p^{-1}\)-scale triangle delocalization

**Branch:** \`research/b09-a02-moving-denominator-scalar-source-20261204-v2\`  
**Status:** PROVED structural dichotomy on the original signed target-side carrier.  A fixed mixed mode either has a high physical target-record fan, or its signed mass is supported on nearly \(n^2\) distinct physical target chords and therefore carries the genuine C04 clean-triangle \(n^{-2+o(1)}\) delocalization.  This supplies the missing third independent chord that the common-boundary \(C_4\) itself cannot contain.

The earlier signed-amplitude cycle extraction uses
\[
\mathcal S_*=\sum_Rm_RF_*(R),
\qquad
a_R:=m_R|F_*(R)|,
\]
after selecting one constant angular sector for one fixed physical mixed mode
\[
(\xi_*,\chi_*).
\]
Let
\[
W:=\sum_Ra_R
\]
on that sector and
\[
a_*:=\max_Ra_R,
\qquad
K_{\rm fan}:=\frac W{a_*}.
\tag{1}
\]

The sector choice gives
\[
W\gg |\mathcal S_*|
\tag{2}
\]
up to an absolute/fixed-moment constant.

This note changes the support threshold from merely superlinear to nearly
maximal.

---

## 1. Dichotomy at the physical \(n^2\) scale

Fix a small constant
\[
0<\varepsilon<1.
\]

There are two cases.

### A. High target-record fan concentration
If
\[
K_{\rm fan}<n^{2-\varepsilon},
\]
then some actual complete forward-target record \(R_*\) satisfies
\[
\boxed{
a_{R_*}
=
m_{R_*}|F_*(R_*)|
>
\frac{W}{n^{2-\varepsilon}}
\gg
\frac{|\mathcal S_*|}{n^{2-\varepsilon}}.
}
\tag{3}
\]

This is a genuine fixed-target source-star obstruction on the original
reciprocal-row signed covariance.

### B. Near-maximal signed target support
If
\[
K_{\rm fan}\ge n^{2-\varepsilon},
\tag{4}
\]
then the same signed mass contains a nearly maximal physical target-chord
carrier.  The rest of the note proves this and inserts C04's clean-triangle
monodromy.

---

## 2. Role/parallel/conflict cleanup still loses only subpower mass

Apply exactly the same finite role colouring and A05 parallel/conflict cleanup
used in the weighted signed-cycle extraction.

These operations depend only on physical records and their deterministic
A05/B03 labels.  They do not depend on \((\xi_*,\chi_*)\).

Because every parallel/conflict fibre has \(M^{o(1)}\) multiplicity, one
retained simple conflict-clean physical A05 graph has total \(a\)-weight
\[
W_1\ge M^{-o(1)}W
\tag{5}
\]
and maximum edge weight at most \(a_*\).

Therefore its effective support is
\[
\frac{W_1}{a_*}
\ge
n^{2-\varepsilon-o(1)}.
\tag{6}
\]

---

## 3. Dyadicize the signed amplitudes

Discard edges with
\[
a_e<W_1/n^{10}.
\]
Their total mass is negligible because the physical record family has
polynomial cardinality.

Among the remaining \(O(\log n)=n^{o(1)}\) dyadic \(a_e\)-classes choose one
with
\[
w\le a_e<2w
\tag{7}
\]
and total mass
\[
W_0\ge n^{-o(1)}W_1.
\tag{8}
\]

If this class has \(N_{\rm rec}\) physical record edges, then
\[
N_{\rm rec}
\ge
\frac{W_0}{2w}
\ge
n^{-o(1)}\frac{W_1}{a_*}
\ge
\boxed{
n^{2-\varepsilon-o(1)}.
}
\tag{9}
\]

Thus one comparable-signed-amplitude class already has nearly \(n^2\)
physical records.

---

## 4. Convert record edges to distinct selected physical chords

Use the same exact selected-chord provenance theorem as C08 checkpoint 27:

> on one fixed exact nonzero scalar level, fixing the selected physical chord
> leaves only \(M^{o(1)}\) original records.

The A05 role was already fixed in the cleanup, so the selected chord is a
deterministic physical chord of the target record.

Keep one representative record over each selected chord.  From (9),
the resulting chord family \(\mathcal C_*\) satisfies
\[
\boxed{
N:=|\mathcal C_*|
\ge
n^{2-\varepsilon-o(1)}.
}
\tag{10}
\]

All retained representatives still have comparable signed-amplitude weights
\[
a_e\asymp w.
\tag{11}
\]

This is the exact third-chord resource missing from the common-boundary
\(C_4\).

---

## 5. C04 clean-triangle theorem is now legally typed

C08 checkpoint 28 shows that one common-boundary \(C_4\) cannot supply a
C04 checkpoint-16 clean triangle: every triple of its graph/port chords
repeats a boundary root.

Equation (10) changes the object.  We are no longer choosing three edges
inside one \(C_4\); we choose three distinct physical selected chords from
the broad signed target carrier \(\mathcal C_*\).

C04 checkpoint 16 applies to every distinct-chord carrier of size
\[
N\gg n^{1+\gamma}
\]
for fixed \(\gamma>0\).  Since (10) is nearly \(n^2\), after deleting the
equal-gap, equal-score, shared-endpoint, collinear and other already-listed
bad triples,
\[
\boxed{
(1-o(1))N^3
}
\tag{12}
\]
ordered clean triples remain, each with nonzero genuine multilevel triangle
voltage
\[
\mathcal H(c_1,c_2,c_3).
\]

No B09 source/target role is renamed: these are the actual selected
forward-target physical chords.

---

## 6. Weighted triangle cells

Give every clean triangle the product of its signed-amplitude edge weights.
On the dyadic class this is
\[
\asymp w^3.
\]

Let
\[
T_{z,H}
\]
be the total triangle weight with closing boundary root \(z\) and genuine
multilevel triangle voltage \(H\).

The total clean triangle mass satisfies
\[
\boxed{
\mathcal T
:=
\sum_{z,H}T_{z,H}
\asymp
N^3w^3.
}
\tag{13}
\]

C04 checkpoint 31 proves that for every fixed ordered prefix
\[
(c_1,c_2),
\]
fixed closing boundary root \(z\), and fixed voltage \(H\), there are at most
four closing chords \(c_3\).

There are at most \(N^2\) prefixes, hence
\[
\boxed{
\max_{z,H}T_{z,H}
\ll
N^2w^3.
}
\tag{14}
\]

Therefore
\[
\sum_{z,H}T_{z,H}^2
\le
\left(\max_{z,H}T_{z,H}\right)\mathcal T
\ll
N^5w^6.
\tag{15}
\]

Since
\[
\mathcal T^2\asymp N^6w^6,
\]
we obtain the genuine structural saving
\[
\boxed{
\sum_{z,H}T_{z,H}^2
\ll
\frac1N\mathcal T^2
\le
n^{-2+\varepsilon+o(1)}
\mathcal T^2.
}
\tag{16}
\]

No Fourier normalization is used in deriving (16).

---

## 7. Why this genuinely repairs the C08 CP28 typing obstruction on the broad branch

C08 checkpoint 27 already proved the delocalization mechanism (16) on a
near-uniform hard-level chord carrier.

Checkpoint 28 correctly ruled out inserting it directly into the
common-boundary \(C_4\), because that \(C_4\) has only the four chords through
the repeated roots \(a,b,x,\bar x\).

The signed-amplitude carrier supplies something stronger:

\[
\boxed{
\text{the bad mixed-mode mass itself}
\Longrightarrow
N\ge n^{2-\varepsilon-o(1)}
\text{ distinct target-side chords}
}
\tag{17}
\]
on Branch B.

Thus the clean triangle is selected from the same signed physical support,
not manufactured from an unrelated same-level carrier.

The third independent chord required by CP28 is now a real record/chord from
the signed bad-mass support.

---

## 8. Compatibility with the signed closed-cycle extraction

On Branch B, (9) is much stronger than the superlinear threshold needed by
the weighted Janzer extraction.

Therefore the same dyadic signed-amplitude class simultaneously supplies:

1. genuine root-private/rainbow A05 closed cycles with exact original
   reciprocal-row partner weights retained; and
2. the triangle-cell delocalization (16).

These are two structures on the **same target-side physical edge set**.

The triangle coordinate is independent of the already-exhausted shared
graph-gap projector.  It is a non-coboundary multilevel physical invariant.

What is still not automatic is an operator identity placing one chosen
triangle cell inside one chosen closed-cycle contraction.  That is the next
intertwining step, but no carrier/provenance mismatch remains on Branch B.

---

## 9. Quantitative branch statement

For every fixed physical mixed mode \((\xi_*,\chi_*)\) and every
\(\varepsilon>0\), the signed target-side sector satisfies one of:

### High fan
\[
\boxed{
\exists R_*:\quad
m_{R_*}|F_*(R_*)|
\gg
|\mathcal S_*|\,n^{-2+\varepsilon}.
}
\tag{18}
\]

### Broad signed carrier
There is a comparable-weight set of
\[
\boxed{
N\ge n^{2-\varepsilon-o(1)}
}
\tag{19}
\]
distinct actual target-side physical chords whose clean triangle cells obey
\[
\boxed{
\sum_{z,H}T_{z,H}^2
\ll
n^{-2+\varepsilon+o(1)}
\left(\sum_{z,H}T_{z,H}\right)^2.
}
\tag{20}
\]

Equation (20) is the genuine \(p^{-1+o(1)}\) structural scale at
\(p=n^{2+o(1)}\).

---

## 10. What remains

The broad branch no longer lacks a real \(p^{-1}\)-scale arithmetic
delocalization and no longer has the CP28 third-chord typing defect.

The remaining task is operator placement:

> retain one clean triangle prefix/closing-root coordinate as a Hilbert state
> while forming the signed target-side closed cycle / two-port operator, so
> that (20) acts before the final scalar contraction.

The high-fan branch is the complementary fixed-complete-target source-star
problem.

These two tasks are strictly narrower than the original moving-denominator
phase.
