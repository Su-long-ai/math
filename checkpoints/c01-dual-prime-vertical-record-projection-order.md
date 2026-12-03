# C01 checkpoint — dual-prime CRT transposes to genuine q-records, but the four-state upper still sees the wrong code norm

**Status: PROVED exact transpose + projection-order audit. The independent second native prime does not by itself close the zero-curl rectangle mass. Scalar eighth remains OPEN.**

Start from one frozen physical \((p,q)\) CRT score array supplied by main.
Each occupied cell \((i,j)\) contains at most one actual unordered binary
pair \(U_{ij}\) with exact integer score
\[
s_{ij}=T_{\mathbb Z}(U_{ij}),
\]
and every row and column is a matching of physical roots.

Fix two distinct \(p\)-rows \(i,i'\). Whenever both cells in one
\(q\)-column \(j\) are occupied, form the **vertical physical record**
\[
\boxed{
R_j=(U_{ij},U_{i'j}).
}
\tag{1}
\]
Its exact scalar level is
\[
\boxed{
h_j=s_{ij}-s_{i'j}.
}
\tag{2}
\]

Because both cells lie in the same \(q\)-column,
\[
\boxed{q\mid h_j.}
\tag{3}
\]
Thus the second root-scale prime is a genuine first-prime divisor of the
actual vertical record level, not an auxiliary mark.

Let \(w_{ij}\) be the physical cell coefficient and put
\[
b_j=w_{ij}\overline{w_{i'j}}.
\tag{4}
\]

Then the contribution of this row pair to the integer-curl Schatten
identity from the preceding checkpoint is
\[
\boxed{
\int_{\mathbb T}
\left|
\sum_j
b_j\,e\!\left(\beta(L_{ij}-L_{i'j})\right)
\right|^2
d\beta
=
\sum_h
\left|
\sum_{j:h_j=h}b_j
\right|^2.
}
\tag{5}
\]

So zero integer curl is exactly **same exact level of two genuine vertical
\(q\)-records**.

However, after one such exact level \(h\) is fixed, the physical q-native
four-state difference code of two vertical records
\[
R_j,\ R_{j'}
\]
is
\[
\boxed{
\tau=C(R_{j'})-C(R_j),
\qquad
z=-(A(R_{j'})-A(R_j))(B(R_{j'})-B(R_j)),
}
\tag{6}
\]
where \(C,A,B\) are the genuine q-three-code coordinates.

Define
\[
H_h(\tau,z)
=
\sum_{\substack{j,j':\\
h_j=h_{j'}=h\\
(\Delta C,W_\square)=(\tau,z)}}
b_j\overline{b_{j'}}.
\tag{7}
\]

Then
\[
\boxed{
\left|
\sum_{j:h_j=h}b_j
\right|^2
=
\sum_{\tau,z}H_h(\tau,z).
}
\tag{8}
\]

The zero-curl scalar quantity therefore uses the **linear / \(\ell^1\)
sum in the native difference code**:
\[
\boxed{
\mathcal R_{i,i'}
=
\sum_h\sum_{\tau,z}H_h(\tau,z).
}
\tag{9}
\]

By contrast, the existing fixed-carry-difference four-state theorem at the
second prime \(q\), applied with exact carry difference \(d=0\), controls
\[
\boxed{
\sum_{h,\tau,z}|H_h(\tau,z)|^2
}
\tag{10}
\]
(or the corresponding version after forgetting \(h\)) at the target
four-state scale.

Thus the independent second prime has produced a perfectly legitimate
**transposed copy of the same four-state state space**, but it has not
changed the norm mismatch:
\[
\boxed{
\text{scalar zero-curl source}=\ell^1_{\tau,z}
\quad\text{versus}\quad
\text{available four-state upper}=\ell^2_{\tau,z}.
}
\tag{11}
\]

No Cauchy over the full \((\tau,z)\) support is free. At root-scale
\(q\asymp n\), the ambient code support can still cost a full power.

This is exactly the same projection-order obstruction identified by main,
now written on the true transverse-prime CRT array. Therefore the second
prime is useful only if one additionally proves either

1. a signed/nonprincipal upper for the **linear** native code mass;
2. concentration on a genuinely short supplied code menu; or
3. an arithmetic theorem which prices the complementary broad
   \((\tau,z)\) regime.

The CRT transpose itself is not scalar closure.

---

## 1. Exact relation between the lift and the vertical level

Using additive CRT lifts,
\[
s_{ij}=a_i+b_j+pqL_{ij}.
\]
For the same column \(j\),
\[
h_j
=
s_{ij}-s_{i'j}
=
(a_i-a_{i'})
+
pq(L_{ij}-L_{i'j}).
\tag{12}
\]

Hence
\[
L_{ij}-L_{i'j}
=
\frac{h_j-(a_i-a_{i'})}{pq}.
\tag{13}
\]

For fixed \(i,i'\), equality
\[
L_{ij}-L_{i'j}
=
L_{ij'}-L_{i'j'}
\]
is therefore equivalent to
\[
\boxed{h_j=h_{j'}.}
\tag{14}
\]

Substituting (14) into the row-pair piece of the Schatten expansion proves
(5).

Because \(a_i,a_{i'}\equiv0\pmod q\), equation (12) also proves \(q\mid h_j\).

---

## 2. The q-native record is physically honest

Each \(R_j\) uses exactly the two actual binary pairs stored in cells
\((i,j)\) and \((i',j)\).

The column-matching property ensures those two pairs are root-disjoint.
Thus \(R_j\) is a genuine four-distinct-root physical record on the clean
source.

Its pair scores are congruent modulo \(q\), because both cells have the
same q-column residue. Therefore its exact nonzero level \(h_j\) is
divisible by the genuine second prime \(q\).

No re-pairing, replacement witness, or transported \(h\) is used.

---

## 3. Same-level pairs are exactly the zero-curl rectangles

Take two columns \(j,j'\) carrying vertical records.

The two exact record levels agree iff
\[
s_{ij}-s_{i'j}
=
s_{ij'}-s_{i'j'}.
\]
Rearranging,
\[
\boxed{
s_{ij}-s_{ij'}-s_{i'j}+s_{i'j'}=0.
}
\tag{15}
\]

This is the original scalar rectangle equality and, by the CRT lift
identity, the integer zero-curl condition.

So the transpose is exact:
\[
\boxed{
\text{zero-curl rectangle}
\longleftrightarrow
\text{two genuine q-records at the same exact level}.
}
\tag{16}
\]

---

## 4. Difference-code grouping

For a fixed level \(h\), let
\[
\mathcal R_h=\{R_j:h_j=h\}.
\]

At the second prime \(q\), each \(R_j\) has genuine modular three-code
\[
(C_j,A_j,B_j).
\]
Because its two binary pairs lie in q-column \(j\),
\[
C_j=j
\]
up to the fixed orientation/lift convention.

For a pair \(R_j,R_{j'}\), the native A03/A02 difference coordinates are
exactly
\[
\tau=C_{j'}-C_j,
\]
and
\[
z=W_\square(R_j,R_{j'})
=-(A_{j'}-A_j)(B_{j'}-B_j).
\]

Grouping the expansion
\[
\left|\sum_{R_j\in\mathcal R_h}b_j\right|^2
=
\sum_{j,j':h_j=h_{j'}=h}
b_j\overline{b_{j'}}
\]
by these labels gives (7)--(8).

No inequality has yet been used.

---

## 5. Exact interface with the fixed-d four-state theorem

The support theorem notes/support-fixed-carry-difference-four-state.md
allows an arbitrary retained physical record subset and arbitrary bounded
pair phases.

Apply it at the genuine second prime \(q\) to the vertical records, with
integer carry difference
\[
d=h_{j'}-h_j=0.
\]

If the literal level \(h\) is retained in the output norm, its strengthened
version controls the square energy of the exact quantities (7):
\[
\sum_{h,\tau,z}|H_h(\tau,z)|^2
\le
\text{the stated q-four-state upper}
\tag{17}
\]
with the actual row pads/weights inserted in the theorem's normalization.

This is legitimate and useful.

But the scalar row-pair contribution is (9), not (17). The implication
\[
\sum_{\tau,z}H_h(\tau,z)
\lesssim
\left(\sum_{\tau,z}|H_h(\tau,z)|^2\right)^{1/2}
\]
requires a support factor.

Nothing in the unique-cell CRT construction bounds that support by
\(M^{o(1)}\).

---

## 6. Why unique cells and matching rows do not repair the norm

The unique-cell theorem removes multiplicity **before** the pair
comparison:
one \((p,q)\) score cell contains at most one physical binary pair.

But a fixed vertical record \(R_j\) may compare to many different columns
\(j'\), producing many different native labels \((\tau,z)\).

Indeed the rooted native split-product theorem says, for a fixed source
record, one prescribed nonzero \((\tau,z)\) has at most
\(nM^{o(1)}\) targets before a boundary is fixed (and subpower after the
appropriate physical boundary refinement).

That is a fibre theorem, not a short-support theorem. It is compatible
with polynomially many distinct labels.

Likewise the common-translate clique deliberately produces many distinct
physical column comparisons. Its zero-curl mass is large because the
exact vertical level is common, regardless of whether the native
difference labels are concentrated or broad.

So cell uniqueness attacks the wrong multiplicity for (11).

---

## 7. Correct dual-prime successor

The second prime is now correctly typed:

- it gives a true transposed first-prime record system;
- its fixed-\(d=0\) four-state theorem is available;
- its difference code is the genuine A03 native code;
- but the scalar source needs the linear sum across that code.

Therefore the next useful result must address the native code **before**
that linear sum loses its structure.

Two valid directions are:

### Signed route

Show that a power fraction of the transposed scalar mass lies in one
already-existing nonprincipal A03 character, or directly bound the signed
linear walk with the original weights.

This may use the genuine rooted split-product Bessel map, but may not
manufacture a character after taking the positive sum.

### Positive broad-code route

Prove that if the \((\tau,z)\) support is broad enough to make Cauchy
expensive, then the true cubic q-records force one of the already-paid
curved difference surfaces / harmonic-row / root-private theta
structures.

A code menu chosen separately after seeing each unknown partner is not
admissible.

---

## 8. Conclusion

The dual-prime CRT construction is a real strengthening of the physical
source, but its immediate transpose lands exactly on the old normalization
fault line.

The honest statement is
\[
\boxed{
\text{second prime}+
\text{unique CRT cells}
\neq
\text{free }\ell^1\to\ell^2\text{ conversion}.
}
\]

Any closure claim using the q-four-state \(n^{-2}\) upper must display the
missing signed or support argument explicitly.

No global STATUS.md or HANDOFF.md edit is made.
