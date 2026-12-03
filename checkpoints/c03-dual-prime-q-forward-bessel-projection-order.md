# C03 checkpoint 104 — the transposed q-native forward Bessel is auxiliary at the CRT scalar zero mode

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED projection-order no-go answering the two-transverse-prime/C01-forward-Bessel audit. Scalar eighth remains OPEN.

Main now supplies a genuine positive doubly marked source with two transverse root-scale primes
\[
p\mid t,\qquad q\mid h,\qquad p\nmid h,\qquad q\nmid t,
\]
and C01 proves that, after transposing the frozen \(p\times q\) score array, every common \(q\)-column gives a genuine vertical \(q\)-record
\[
R_j=(U_{ij},U_{i'j})
\]
at exact nonzero level
\[
h_j=s_{ij}-s_{i'j},\qquad q\mid h_j.
\]

C01's genuine native forward Bessel is also valid for an honest \(q\)-record system. The question is whether this Bessel gain may be inserted **before** summing the distinct source centres / columns in the original scalar zero-curl quantity.

It may not be inserted automatically.

The reason is exact:

> the positive two-prime supplier creates the physical divisor \(q\mid h\), but it does not attach a nonprincipal \(q\)-native A03 character to the original scalar coefficient.

For one fixed \(p\)-row pair, the original zero-curl scalar is
\[
\boxed{
\mathcal R_{i,i'}
=
\sum_h
\left|
\sum_{j:h_j=h} b_j
\right|^2,
}
\tag{1}
\]
where
\[
b_j=w_{ij}\overline{w_{i'j}}.
\]

If one now regards the \(R_j\)'s as a \(q\)-record system, the native difference labels between two columns are
\[
\tau=C(R_{j'})-C(R_j),
\qquad
z=W_q(R_j,R_{j'})
=
-(A_{j'}-A_j)(B_{j'}-B_j).
\tag{2}
\]

The genuine \(q\)-native Fourier family would twist the pair by
\[
e_q(\gamma\tau)\chi_q(z).
\tag{3}
\]

But (1) contains **no factor (3)**. Every same-level pair appears with multiplier \(1\).

Thus the scalar source is exactly the auxiliary spectral value
\[
\boxed{
(\gamma,\chi_q)=(0,\mathbf 1),
}
\tag{4}
\]
not the normalized average over \((\gamma,\chi_q)\).

C01's forward Bessel controls that average. It does not control the single principal value (4) without an additional zero-mode transfer theorem.

This closes the requested proof-order audit:

\[
\boxed{
\text{true switched }q\mid h
+
\text{C01 q-native forward Bessel}
\not\Rightarrow
\text{a scalar }q^{-1}\text{ gain}.
}
\tag{5}
\]

The obstruction occurs **before** summing distinct source centres: it already appears on one fixed \(p\)-row pair and one fixed exact vertical level \(h\).

## 1. Exact transposed scalar

Fix two occupied \(p\)-rows
\[
i\ne i'.
\]

For every common \(q\)-column \(j\), the frozen single-pair CRT matrix has exact score entries
\[
s_{ij},\qquad s_{i'j}.
\]

The vertical physical record is
\[
R_j=(U_{ij},U_{i'j})
\]
with
\[
h_j=s_{ij}-s_{i'j}.
\]

C01's integer-lift identity gives
\[
L_{ij}-L_{i'j}
=
\frac{h_j-(a_i-a_{i'})}{pq}.
\]

Hence zero integer curl for columns \(j,j'\) is equivalent to
\[
h_j=h_{j'}.
\]

Therefore the row-pair piece of the exact integer-Fourier \(S_4\) identity is precisely
\[
\boxed{
\sum_h
\left|
\sum_{j:h_j=h}b_j
\right|^2.
}
\tag{6}
\]

No native finite-field transform has been applied in deriving (6).

## 2. The q-native labels are honest but auxiliary

Because each \(R_j\) is a genuine four-distinct-root \(q\)-record, it has the actual A01/A03 three-code
\[
(C_j,A_j,B_j).
\]

For a pair \(R_j,R_{j'}\), define
\[
\tau_{jj'}=C_{j'}-C_j
\]
and
\[
z_{jj'}
=
-(A_{j'}-A_j)(B_{j'}-B_j).
\]

These are the genuine q-side native variables. In particular a nonprincipal multiplicative character
\[
\chi_q(z_{jj'})
\]
would be correctly typed.

However, "correctly typed" does not mean "already present in the scalar coefficient."

The second prime \(q\) entered the lower bound by a **positive** Cauchy/binning step on upper integer pair scores. That step guarantees
\[
q\mid h_j
\]
but attaches no q-native character to the octuple.

Thus after transposition the native transform
\[
b_j
\longmapsto
\sum_{j'}
b_{j'}e_q(\gamma\tau_{jj'})
\chi_q(z_{jj'})
\tag{7}
\]
is a legitimate auxiliary analysis of the vertical record system, but it is not an identity rewrite of the scalar coefficient (6).

## 3. Exact relation to the difference-code decomposition

For one exact level \(h\), write
\[
\mathcal J_h=\{j:h_j=h\}.
\]

Expanding:
\[
\left|\sum_{j\in\mathcal J_h}b_j\right|^2
=
\sum_{j,j'\in\mathcal J_h}
b_j\overline{b_{j'}}.
\tag{8}
\]

Group by the genuine native difference code:
\[
H_h(\tau,z)
=
\sum_{\substack{
j,j'\in\mathcal J_h\\
(\tau_{jj'},z_{jj'})=(\tau,z)
}}
b_j\overline{b_{j'}}.
\]

Then
\[
\boxed{
\left|\sum_{j\in\mathcal J_h}b_j\right|^2
=
\sum_{\tau,z}H_h(\tau,z).
}
\tag{9}
\]

This is the linear / \(\ell^1\)-type synthesis already isolated by C01's transpose audit.

By contrast, normalized \(q\)-native Parseval/Bessel controls an \(\ell^2\)-type quantity such as
\[
\sum_{\tau,z}|H_h(\tau,z)|^2
\]
or, at the one-step level, the averaged square of (7).

Nothing in the physical CRT sparsification converts (9) into the latter for free.

## 4. Why forward Bessel does not bound the principal mode

C01's genuine native forward Bessel has schematic form
\[
\frac1{q(q-1)}
\sum_{\gamma,\chi_q}
\|F(\gamma,\chi_q)\|^2
\le
q^{-1+o(1)}
\|\text{physical input}\|_2^2
\tag{10}
\]
at root scale \(q\asymp n\), with the precise row-normalized atom weights.

Equation (10) is an average over all native frequencies.

The scalar zero-curl expression uses
\[
F(0,\mathbf 1).
\]

There is no inequality
\[
|F(0,\mathbf 1)|^2
\lesssim
\frac1{q(q-1)}
\sum_{\gamma,\chi_q}|F(\gamma,\chi_q)|^2
\tag{11}
\]
for arbitrary physical coefficients.

Indeed (11) fails by the full support size even when every native label fibre is one.

So the q-forward Bessel theorem is fully valid but **not placed at the scalar projection point**.

## 5. Sharp finite-group model

Take \(K\) physical columns with unit positive coefficients
\[
b_j=1
\]
and pairwise distinct native labels.

Then the normalized Fourier average has Parseval size
\[
K,
\]
while the principal value is
\[
\left|\sum_{j=1}^K1\right|^2
=
K^2.
\]

Thus a completely injective native label map can still lose a factor \(K\) at the principal mode.

This is exactly the same logical fault line as the earlier exact-\(\Delta T\) auxiliary-\(\beta\) correction: an \(L^2\) square function does not control the physical \(\beta=0\) coefficient.

## 6. The original p-native character cannot repair this

C01's transpose-gauge theorem proves that the original p-native product becomes
\[
W_p=-G_0G_1
\]
on the vertical q-record pair, so
\[
\chi_p(W_p)
=
\chi_p(-1)u_p(R_j)u_p(R_{j'})
\]
is only source/target diagonal gauge.

The p-additive phase is also constant after the p-row pair is fixed.

Therefore the original p-native spectral state supplies no nonseparable oscillation across the q-columns.

So one cannot combine:

- one physical p-character from the original horizontal system; and
- one auxiliary q-character from the vertical system

and count them as two independent character refunds.

## 7. Fixed graph voltage does not become free either

C01's strengthened native forward Bessel reaches
\[
n^{-2+o(1)}
\]
once a literal physical graph-voltage fibre
\[
H_{\rm gr}=H_*
\]
has already been selected.

The dual-prime positive supplier fixes
\[
p\mid t,\qquad q\mid h,
\]
but does not fix such an \(H_*\).

Introducing \(H_*\) by a fresh finite-field pigeonhole costs the same first-prime-scale factor that the stronger Bessel would appear to gain.

Therefore the fixed-\(H\) theorem also cannot be inserted into (6) as a free improvement.

## 8. Exact answer to the integration question

The requested assembly order was:

1. obtain the true switched second prime \(q\mid h\);
2. transpose to vertical q-records;
3. apply the genuine C01 forward Bessel;
4. only then sum distinct source centres / rows.

The failure occurs between steps 2 and 3.

The transposition gives a genuine q-record **support**, but the original scalar coefficient at that stage is still the all-positive/principal native mode.

Hence step 3 would replace a principal coefficient by a native frequency average. That is a new projection, not an identity or contraction on the scalar source.

This remains false even before any source-centre synthesis is performed.

## 9. Valid successors

There are now only three legal ways to exploit the switched \(q\)-record system.

### A. Physical signed q-native carrier

Prove from an earlier signed scalar representation — before the positive q-binning/Cauchy step — that a power fraction of the mass already carries a specified nonprincipal q-native character or the equivalent native transform.

Then C01 forward Bessel is directly applicable.

### B. Zero-mode inverse

Start from a power-large principal coefficient (6) and prove that it forces a structured physical carrier — for example a heavy exact native code, broad harmonic-row family, or return/voltage theta — whose mass can be paid by existing positive inverse theorems.

This is the correct analogue of the exact-\(\Delta T\) zero-mode inverse.

### C. Genuine short code menu

Show that on the actual hard CRT carrier the support of
\[
(\tau,z)
\]
inside each exact \(h\)-slice is only \(M^{o(1)}\).

Then Cauchy from (9) to the four-state \(L^2\) theorem is harmless.

The unique-cell theorem alone does not provide this.

## 10. Verdict

**PROVED:** the switched \(q\mid h\) mark produces an honest transposed q-record system.

**PROVED:** C01's q-native forward Bessel is correctly typed on that system.

**REFUTED AS AUTOMATIC:** the q-native Bessel average is already present in the original scalar zero-curl coefficient.

**EXACT FAULT LINE:** the scalar is the auxiliary q-native principal mode
\[
(\gamma,\chi_q)=(0,\mathbf 1).
\]

**NEXT:** obtain a signed q-native carrier before positivity, or run a principal-mode inverse on the broad \((\tau,z)\) vertical code.
