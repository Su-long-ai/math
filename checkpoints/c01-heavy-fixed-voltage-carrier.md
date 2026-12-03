# C01 checkpoint — weighted common-boundary mass always contains a power-large fixed physical voltage fibre

**Status: PROVED weighted fixed-voltage extraction. Scalar eighth remains OPEN.**

C08's normalization audit correctly proves that the factor
\[
p^{-1}
\]
in the shared-character × voltage transform is not available on an
unconstrained A01/A04 covariance atom.

A genuine physical projector is required.

The common-boundary carrier supplies exactly such a projector after one
additional **physical partition**.

Every pair of two-port walks with the same ordered graph boundary is a
closed multi-level B04 word, hence has one actual modular voltage
\[
H\in\mathbf F_p.
\]

Partitioning the amplified common-boundary mass by this value gives
\[
\boxed{
\Theta=\sum_{H\in\mathbf F_p}\Theta_H.
}
\]
Therefore some fixed physical voltage value carries at least
\[
\Theta/p.
\]

At the maximal cross-code scale already proved in C01/C04,
\[
\Theta\ge n^{2+4\eta-o(1)},
\qquad
p=n^{2+o(1)},
\]
so one genuine voltage fibre has
\[
\boxed{
\Theta_H\ge n^{4\eta-o(1)}.
}
\]

The selected value \(H\) need not be zero.  For every fixed \(H\),
\[
1_{\{\mathcal V_{\rm ml}=H\}}
=
\frac1p\sum_{\xi\in\mathbf F_p}
e_p\!\left(\xi(\mathcal V_{\rm ml}-H)\right)
\]
is an actual physical Fourier projector with the required \(p^{-1}\)
amplitude normalization.

Thus the C08 voltage-normalization objection is fully respected:
the \(p^{-1}\) is used only **after** a real fixed-voltage physical fibre
has been selected.

Combined with
c01-weighted-voltage-quotient-all-row-fibre.md, the closing-edge
spectral theorem on this fibre may sum all target rows/crossed residues
inside the genuine \((\xi,\chi)\) transform.

---

## 1. Weighted walk voltage distributions

Let
\[
\mathscr W
\]
be the physical length-two multi-level B04 walks supplied by the C02
two-port split.

For an ordered graph boundary
\[
(a,b)\in A^2,
\]
write
\[
\mathscr W_{a,b}
=
\{W:a\leadsto b\}.
\]

Every walk has a positive genuine row-normalized weight
\[
\omega(W)>0.
\]

Let its oriented multi-level path voltage modulo \(p\) be
\[
V(W)\in\mathbf F_p.
\]

For each boundary and voltage put
\[
\boxed{
M_{a,b}(u)
=
\sum_{\substack{W\in\mathscr W_{a,b}\\V(W)=u}}
\omega(W).
}
\tag{1}
\]

Then
\[
M_{a,b}
=
\sum_uM_{a,b}(u)
\]
is the total walk weight in the boundary bucket.

---

## 2. Common-boundary pairs split by their exact voltage difference

Take two **distinct** walks
\[
W,W'\in\mathscr W_{a,b}.
\]

Traverse \(W\) forward and \(W'\) backward.
The resulting closed B04 word has modular multi-level voltage
\[
\boxed{
\mathcal V_{\rm ml}(W,W')
=
V(W)-V(W').
}
\tag{2}
\]

For
\[
H\in\mathbf F_p
\]
define the weighted fixed-voltage pair mass
\[
\boxed{
\Theta_H
=
\sum_{a,b}
\sum_{\substack{
W,W'\in\mathscr W_{a,b}\\
W\ne W'\\
V(W)-V(W')=H
}}
\omega(W)\omega(W').
}
\tag{3}
\]

Every off-diagonal common-boundary ordered pair has one and only one
voltage difference \(H\).  Hence
\[
\boxed{
\sum_{H\in\mathbf F_p}\Theta_H
=
\Theta,
}
\tag{4}
\]
where \(\Theta\) is the total off-diagonal common-boundary mass from
c01-weighted-common-boundary-amplification.md.

No Fourier transform has been inserted in (4).  It is a partition by an
actual physical invariant.

---

## 3. Heavy physical voltage fibre

Since there are exactly \(p\) residue values,
\[
\boxed{
\max_H\Theta_H
\ge
\frac{\Theta}{p}.
}
\tag{5}
\]

The cross-code carrier gives
\[
\Theta
\ge
n^{2+4\eta-o(1)}
\tag{6}
\]
for a fixed-power bad cell, while the genuine first prime is at critical
scale
\[
p=n^{2+o(1)}.
\tag{7}
\]

Therefore some physical value
\[
H_*\in\mathbf F_p
\]
satisfies
\[
\boxed{
\Theta_{H_*}
\ge
n^{4\eta-o(1)}.
}
\tag{8}
\]

This is still a polynomially large weighted carrier.

The argument makes no distinction between
\[
H_*=0
\]
and
\[
H_*\ne0.
\]

---

## 4. Every fixed H has a genuine p^-1 Fourier projector

On the physical fibre
\[
\mathcal V_{\rm ml}=H_*,
\]
the exact modular identity is
\[
\boxed{
1_{\{\mathcal V_{\rm ml}=H_*\}}
=
\frac1p
\sum_{\xi\in\mathbf F_p}
e_p\!\left(
\xi(\mathcal V_{\rm ml}-H_*)
\right).
}
\tag{9}
\]

The factor
\[
p^{-1}
\]
is therefore physical.

It is not obtained by taking the ordinary Fourier transform of an
unconstrained voltage coordinate and rescaling its modes.

This is exactly the distinction required by the C08 normalization audit.

For a common-boundary word with three edges treated as prefix and one
active closing edge,
\[
\mathcal V_{\rm ml}
=
V_{\rm pref}
+
\varepsilon\,\delta
\frac1{\alpha-1}
\pmod p.
\]
Hence (9) places on the closing edge the additive factor
\[
e_p\!\left(
\xi\varepsilon
\frac{\delta}{\alpha-1}
\right).
\tag{10}
\]

The fixed factors
\[
e_p(\xi(V_{\rm pref}-H_*))
\]
are unit multipliers in the prefix Hilbert coordinate.

---

## 5. Insert the all-cross-row weighted-voltage fibre theorem

C01's latest rooted theorem proves:

for one fixed physical source chord,
\[
\zeta
=
\frac{\delta}{\alpha-1},
\qquad
\nu
=
\frac{\lambda}{\mu}
\]
have joint target fibre at most \(32\), across **all target rows**.

Therefore the physical transform
\[
\frac1{p\sqrt{p-1}}
\sum_d
a_{c,d}
\chi(\nu(c,d))
e_p(\xi\zeta(c,d))
\]
obeys
\[
\boxed{
\sum_{c,\chi,\xi}
\|\mathcal T_{\chi,\xi}(c)\|^2
\le
\frac{32}{p}
\sum_{c,d}\|a_{c,d}\|^2.
}
\tag{11}
\]

On the selected fixed-\(H_*\) fibre, the \(p^{-1}\) in (11) is exactly
the physical projector (9).

Thus the previous forward row-to-\(\delta\) copy obstruction does not
reappear on this carrier.

---

## 6. Root conflicts do not affect fixed-H carrier validity

C03's zero-voltage support correction is actually voltage-value agnostic
at the level of the edgewise B04 composition.

The formula
\[
\mathcal V_{\rm ml}
=
\sum_e\varepsilon_e t_e r_e/h_e
\]
is valid for every ordered closed word, including:
- repeated internal graph centers;
- extra companion-root reuse;
- clean root-private cycles.

Therefore (3)--(11) remain legitimate for every fixed \(H_*\), not only
for clean words.

Root privacy becomes relevant only if one abandons the spectral fixed-H
route and invokes B03 path-code / B04 return-germ counting instead.

---

## 7. What is and is not closed

**PROVED here:**

\[
\boxed{
\text{large common-boundary mass}
\Longrightarrow
\text{power-large genuine fixed-voltage carrier}.
}
\]

So the voltage normalization gap is no longer a question of whether the
physical family contains any projector at all.

A fixed projector can always be obtained by physical pigeonhole, at the
explicit cost \(p\).

**NOT YET PROVED:**

The original bad scalar covariance is not yet upper-bounded merely by
applying (11) to the selected fibre.

One must still preserve enough of the lower-bound mass through the
C04/common-boundary Cauchy steps and control prefix/closing-edge
replication in the signed transform.

The existing prefix-load dichotomy now applies **inside the selected
fixed-\(H_*\) fibre**:

- low prefix load: extract many edge-disjoint fixed-voltage words;
- high prefix load: obtain a fixed-crossed-edge fixed-voltage return book.

These are the two exact successors.

No scalar-eighth closure is claimed.
