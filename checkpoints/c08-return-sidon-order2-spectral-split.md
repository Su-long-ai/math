# C08 checkpoint — return-Sidon spectral placement splits exactly at order m=2

**Status: PROVED operator-identification split. Scalar eighth remains OPEN.**

The current all-distinct-center branch has reached a return-Sidon theta.
For one fixed order
\[
2\le m\le17,
\]
the retained arms \(F_i\) have a common Laurent prefix below order \(m\),
while
\[
a_i:=c_m(F_i)
\]
form a directed-difference Sidon set.

The integrator's remaining question is whether
\[
\Delta_{ij}
=
c_m(F_i^{-1}F_j)
=
a_j-a_i
\]
can be identified with an **already-existing physical additive spectral
coordinate**, rather than introducing a new projector.

There is an exact dichotomy:

\[
\boxed{
m=2:
\ \Delta_{ij}\text{ is the existing B04 multilevel-voltage difference};
}
\]
\[
\boxed{
m>2:
\ \text{the existing voltage difference is identically }0
\text{ on the whole return-Sidon family.}
}
\]

Thus the ready-made Sidon Fourier fourth moment is legally insertable from
the existing voltage spectrum only on the \(m=2\) branch.  For \(m>2\),
\(\Delta_m\) cannot be relabelled as the current additive frequency, even
with bounded multiplicity.

---

## 1. The order-two Laurent coefficient is the physical B04 voltage

For one all-unity B04 edge, the exact return expansion has the form
\[
W_{\rm out}
=
W_{\rm in}
+
9a_P^2\,
t\,\frac rh\,
W_{\rm in}^{-2}
+
O(W_{\rm in}^{-3}),
\]
with the usual physical edge variables \(t,r,h\).

For a physical multi-edge path, composition of tangent-to-identity Laurent
germs gives additivity of the first coefficient:
\[
c_2(F\circ G)=c_2(F)+c_2(G).
\]
Therefore for an oriented physical arm \(F\),
\[
\boxed{
c_2(F)
=
9a_P^2\,\mathfrak v(F),
}
\tag{1}
\]
where
\[
\mathfrak v(F)
=
\sum_e\varepsilon_e t_e\frac{r_e}{h_e}
\]
is exactly the genuine multilevel B04 voltage already used in the physical
additive spectral transform.

The scalar \(9a_P^2\) is fixed and nonzero on the live cubic chart, so
\(c_2\) and \(\mathfrak v\) are the same additive coordinate up to an
invertible deterministic rescaling.

This is also visible directly in the C02 two-port bridge:
\[
W_{\rm out}
=
W_{\rm in}
+
\frac{9a_P^2\,\mathfrak v}{W_{\rm in}^2}
+
O(W_{\rm in}^{-3}).
\]

---

## 2. Relative returns

For two arms \(F_i,F_j\), put
\[
R_{ij}=F_i^{-1}\circ F_j.
\]

At order two,
\[
c_2(F^{-1})=-c_2(F),
\]
so
\[
\boxed{
c_2(R_{ij})
=
c_2(F_j)-c_2(F_i)
=
9a_P^2
\bigl(
\mathfrak v(F_j)-\mathfrak v(F_i)
\bigr).
}
\tag{2}
\]

Hence the additive voltage carried by the physical two-arm return is exactly
the order-two return coefficient, up to the fixed unit \(9a_P^2\).

---

## 3. The m=2 branch is already spectrally typed

Suppose the return-Sidon extraction lands at
\[
m=2.
\]

Then
\[
\Delta_{ij}
=
c_2(R_{ij})
=
9a_P^2
\Delta\mathfrak v_{ij}.
\]

The map
\[
\Delta\mathfrak v
\longleftrightarrow
\Delta
\]
is an invertible linear change of variable in \(\mathbf F_p\).

Therefore the integrator's exact Sidon Fourier lemma
\[
\frac1p\sum_{\xi}
\left|
\sum_i c_i e_p(\xi a_i)
\right|^4
\le
2\left(\sum_i|c_i|^2\right)^2
\]
may be inserted using the **already-existing physical voltage frequency**.
No extra projector, normalization, or independent frequency is created.

Thus:

\[
\boxed{
\text{return-Sidon branch with }m=2
\text{ has no operator-identification gap.}
}
\tag{3}
\]

Only the surrounding physical placement/weight bookkeeping of the current
all-distinct rectangle remains.

---

## 4. For m>2, voltage is constant on all retained arms

Now suppose
\[
m>2.
\]

By the defining prefix-tree construction, every retained arm has identical
coefficients
\[
c_2(F_i)=c_2(F_j)
\qquad\forall i,j.
\]

Using (1),
\[
\boxed{
\mathfrak v(F_i)=\mathfrak v(F_j)
\qquad\forall i,j.
}
\tag{4}
\]

Therefore every two-arm return has
\[
\boxed{
c_2(R_{ij})
=
9a_P^2
\bigl(
\mathfrak v(F_j)-\mathfrak v(F_i)
\bigr)
=
0.
}
\tag{5}
\]

But the return-Sidon theorem simultaneously gives, for \(i\ne j\),
\[
\boxed{
\Delta_{ij}
=
c_m(R_{ij})
\ne0,
}
\]
with polynomially many pairwise distinct values.

Hence on this family the map
\[
\Delta_{ij}
\mapsto
\Delta\mathfrak v_{ij}
\]
collapses polynomially many distinct nonzero \(\Delta_{ij}\)'s to the single
value \(0\).

In particular there is no bounded-fibre deterministic transfer
\[
\Delta_m
\longrightarrow
\text{existing B04 additive voltage coordinate}
\]
on the \(m>2\) branch.

---

## 5. Why a new Fourier transform is not allowed

One could always write the tautological identity
\[
1_{\Delta=\Delta'}
=
\frac1p\sum_\xi e_p(\xi(\Delta-\Delta')).
\]

But on the \(m>2\) return-Sidon branch this would be a **new** projector in a
higher Laurent coefficient.  It is not the physical additive selector
already present in the scalar/B04 operator.

Counting its \(1/p\) normalization as an extra saving would repeat the
projector-stacking error already ruled out by C08.

Thus the exact Fourier fourth moment on the Sidon \(\Delta_m\)-set is a
legitimate analytic endpoint only if an independently existing physical
spectral coordinate is shown to encode \(\Delta_m\).

The current B04 voltage does not do so for \(m>2\).

---

## 6. Updated all-distinct-center split

The P0-B successor now divides cleanly.

### Branch B2: first return order m=2

\[
\boxed{
\Delta_2
=
9a_P^2\,\Delta\mathfrak v.
}
\]

The return-Sidon Fourier fourth moment is **spectrally legal** using the
current physical voltage frequency.  No new additive-energy theorem is
needed.

### Branch B>2: first return order m=3,...,17

\[
\boxed{
\Delta\mathfrak v=0,
\qquad
\Delta_m\ne0.
}
\]

The current additive spectrum is blind to the Sidon colour.

This branch must instead use one of:

1. prove that a power-size all-distinct carrier cannot concentrate on
   voltage-equal arms unless \(m=2\);
2. identify \(\Delta_m\) with another **already-retained** physical spectral
   coordinate by an exact unitary/bounded-fibre transformation;
3. use \(\Delta_m\) only as a deterministic physical conflict colour in the
   cycle/Janzer route, without claiming a Fourier \(p^{-1}\).

---

## 7. Verifier verdict

- \(c_2=9a_P^2\mathfrak v\): **PROVED physical expansion**;
- \(m=2\) return-Sidon coordinate = existing voltage frequency up to a unit:
  **PROVED**;
- \(m>2\) return-Sidon coordinate has bounded-multiplicity transfer to
  existing voltage frequency: **FALSE**;
- inserting a new Fourier projector in \(\Delta_m\): **NOT LEGITIMATE**;
- high-order branch: **OPEN**, but now sharply typed as a
  voltage-equal / higher-return problem.

This removes ambiguity from the current all-distinct-center handoff.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
