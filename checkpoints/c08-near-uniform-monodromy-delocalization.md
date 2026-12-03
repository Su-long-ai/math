# C08 checkpoint 27 — near-uniform hard levels force a genuine \(p^{-1}\)-scale monodromy delocalization

**Status: PROVED structural voltage-energy saving on the hard fixed-level carrier. Scalar eighth remains OPEN pending operator placement.**

Checkpoint 25 proves that the generic collision architecture needs one genuine
\(n^{-2+o(1)}\asymp p^{-1}\) saving beyond the best possible \(B_t,J_t\)
incidence scales.

Checkpoint 26 proves that this factor cannot be obtained by counting the
voltage-projector normalization twice.

This checkpoint supplies a real structural \(p^{-1}\)-scale saving on the
near-uniform branch.

Assume, for a fixed small \(\varepsilon>0\),
\[
B_t\le n^\varepsilon\frac{D_t}{n},
\qquad
J_t\le n^\varepsilon\frac{D_t}{n^2}.
\tag{1}
\]

Then the same exact-\(t\) carrier contains a dyadic family of
\[
N\ge n^{2-\varepsilon-o(1)}
\tag{2}
\]
distinct physical selected chords with comparable record weights.

C04 checkpoint 16 gives \(N^3(1-o(1))\) clean nonzero multi-level-voltage
triangles on this family. C04 checkpoint 31 gives, for every retained
two-chord prefix and every pair
\[
(z,H)
=
(\text{closing boundary root},\text{triangle voltage}),
\]
at most four closing chords.

Consequently the weighted \((z,H)\)-cell collision energy satisfies
\[
\boxed{
\sum_{z,H}T_{z,H}^2
\ll
n^{-2+\varepsilon+o(1)}
\left(\sum_{z,H}T_{z,H}\right)^2.
}
\tag{3}
\]

This is a genuine physical delocalization theorem. The saving comes from the
large number of distinct physical chords and the non-coboundary voltage
fibre, not from Fourier normalization.

---

## 1. Near-uniform \(B_t\) forces \(A_t^2\) to be close to \(D_t\)

The root-incidence floor from checkpoint 25 gives
\[
B_t\gg \frac{A_t^2}{n}.
\tag{4}
\]

Combine with the first assumption in (1):
\[
\frac{A_t^2}{n}
\ll
B_t
\le
n^\varepsilon\frac{D_t}{n}.
\]
Hence
\[
\boxed{
D_t\le A_t^2\ll n^\varepsilon D_t.
}
\tag{5}
\]

So on this branch the endpoint-disjoint mass is within \(n^{\varepsilon+o(1)}\)
of the full square mass.

---

## 2. Near-uniform \(J_t\) forces almost \(n^2\) effective records

By (1) and \(D_t\le A_t^2\),
\[
J_t
\le
n^\varepsilon\frac{A_t^2}{n^2}.
\tag{6}
\]

Therefore the effective support of the record measure is
\[
\boxed{
\frac{A_t^2}{J_t}
\ge
n^{2-\varepsilon}.
}
\tag{7}
\]

In particular the actual number \(R_t\) of retained records satisfies
\[
R_t\ge A_t^2/J_t\ge n^{2-\varepsilon}.
\tag{8}
\]

This is nearly the maximum possible fixed-level record support.

---

## 3. Dyadicize without losing the broad support

The record masses are
\[
m_q=1/N_{g(q)}.
\]

Since \(1\le N_g\le n^2\), there are only \(O(\log n)=n^{o(1)}\) dyadic mass
classes.

Choose a dyadic class \(\mathcal R_0\) carrying at least an
\(n^{-o(1)}\) fraction of the total \(A_t\)-mass:
\[
\sum_{q\in\mathcal R_0}m_q
\ge
n^{-o(1)}A_t.
\tag{9}
\]

Let all masses in the class be comparable to \(w\), and put
\[
R_0=|\mathcal R_0|.
\]

Then
\[
R_0w\ge n^{-o(1)}A_t.
\tag{10}
\]

Also
\[
R_0w^2
\le J_t.
\]
Combining with (10),
\[
R_0
\ge
n^{-o(1)}
\frac{A_t^2}{J_t}
\ge
\boxed{
n^{2-\varepsilon-o(1)}.
}
\tag{11}
\]

Thus one comparable-weight subfamily already has nearly \(n^2\) records.

---

## 4. Convert records to distinct selected physical chords

Use C05 checkpoint 12's decorated selected-chord provenance theorem:

> fixing one selected physical chord and the exact nonzero record level \(t\)
> leaves only \(M^{o(1)}\) original records.

Therefore the dyadic record family \(\mathcal R_0\) contains at least
\[
\boxed{
N
\ge
R_0M^{-o(1)}
\ge
n^{2-\varepsilon-o(1)}
}
\tag{12}
\]
distinct selected physical chords.

Keep one decorated representative record above each selected chord. Their
weights remain comparable to \(w\).

No exact-level information is lost: all selected chords come from the same
original hard level \(t\). The later role-switched triangle edge levels are
allowed to vary, exactly as in C04 checkpoint 16.

---

## 5. Cubically many clean nonzero-voltage triangles

C04 checkpoint 16 applies to every distinct-chord carrier of size
\(N\gg n^{1+\gamma}\).

Here \(N\ge n^{2-\varepsilon-o(1)}\), so for any fixed
\(\varepsilon<1\) the hypothesis is satisfied.

After equal-gap, equal-score, shared-endpoint, and collinearity deletions,
\[
\boxed{
T_{\rm tot}
=
N^3(1-o(1))
}
\tag{13}
\]
ordered clean triangles remain, all with nonzero exact multi-level B04
triangle voltage
\[
H=\mathcal H(c_1,c_2,c_3).
\]

Give every triangle the product weight
\[
w^3
\]
(up to the fixed dyadic factor).

Thus the total weighted triangle mass is
\[
\mathcal T
=
(1-o(1))N^3w^3.
\tag{14}
\]

---

## 6. Fixed boundary root plus voltage has only \(O(N^2)\) triangles

For a boundary root \(z\) and voltage \(H\), define
\[
T_{z,H}
=
\sum_{\substack{(c_1,c_2,c_3)\ \mathrm{clean}\\
X(c_3)=z,\ \mathcal H=H}}
w^3.
\tag{15}
\]

C04 checkpoint 31 proves:

> for every fixed ordered prefix \((c_1,c_2)\), fixed closing boundary
> root \(z\), and fixed voltage \(H\), there are at most four closing
> chords \(c_3\).

There are at most \(N^2\) prefixes. Therefore
\[
\#\{\text{triangles in one }(z,H)\text{ cell}\}
\le
4N^2,
\]
and hence
\[
\boxed{
\max_{z,H}T_{z,H}
\ll
N^2w^3.
}
\tag{16}
\]

---

## 7. Genuine \(1/N\) collision saving

The cells partition the clean triangle mass:
\[
\sum_{z,H}T_{z,H}
=
\mathcal T.
\]

Use
\[
\sum_{z,H}T_{z,H}^2
\le
\left(\max_{z,H}T_{z,H}\right)
\sum_{z,H}T_{z,H}.
\]

By (14), (16),
\[
\sum_{z,H}T_{z,H}^2
\ll
N^5w^6.
\tag{17}
\]

But
\[
\mathcal T^2
\asymp
N^6w^6.
\]
Therefore
\[
\boxed{
\sum_{z,H}T_{z,H}^2
\ll
\frac1N\mathcal T^2.
}
\tag{18}
\]

Finally use (12):
\[
\boxed{
\sum_{z,H}T_{z,H}^2
\ll
n^{-2+\varepsilon+o(1)}
\mathcal T^2.
}
\tag{19}
\]

This is the required structural \(p^{-1+o(1)}\) scale.

---

## 8. Why this is not the rejected projector normalization

No Fourier transform was used in deriving (18).

The factor \(1/N\) comes from:

1. \(N^3\) genuinely distinct clean physical triangles;
2. the non-coboundary multi-level voltage;
3. the fixed-prefix \((z,H)\) closing fibre of size at most four.

Thus (19) remains meaningful before any additive Fourier transform is
introduced.

It is a combinatorial/arithmetic delocalization statement, not a normalization
identity.

---

## 9. Why the boundary root must stay in the Hilbert state

If one forgets \(z\) and keeps only the voltage \(H\), summing (16) over the
\(n\) possible roots can lose a factor \(n\).

Checkpoint 31's stronger Bessel form avoids this:

\[
(\text{prefix},c_3)
\mapsto
(\text{prefix},X(c_3),\mathcal H)
\]
has constant analysis norm.

Therefore the usable colour is the pair
\[
\boxed{(z,H)}
\tag{20}
\]
with the prefix retained as a Hilbert coordinate until after the monodromy
analysis step.

---

## 10. Updated branch split

The hard exact level now has a clean strategic dichotomy.

### Concentrated branch

If
\[
B_t>n^\varepsilon D_t/n
\quad\text{or}\quad
J_t>n^\varepsilon D_t/n^2,
\]
there is fixed-power root/record concentration to exploit.

### Near-uniform branch

If (1) holds, then the same hard-level carrier has the genuine structural
delocalization (19), at the exact \(p^{-1}\) scale required by checkpoint 25.

So the missing mathematical input is no longer existence of a \(p^{-1}\)
saving.

The remaining theorem is an **operator placement/intertwining statement**:

> retain the two-edge prefix and closing boundary root from the hard-level
> scalar/common-boundary lower chain until the C04 triangle monodromy
> coordinate is inserted, so that (19) acts on the same weighted object
> whose generic collision upper is \(B_t^2J_t^6\).

If this placement is exact, the near-uniform branch has the missing spectral
scale. The concentrated branch can then be attacked separately with its
explicit excess root/record load.
