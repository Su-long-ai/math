# C01 checkpoint — the m=5 second-voltage return is invisible to both existing additive spectral coordinates

**Status: PROVED operator-placement no-go for the order-five return branch. Scalar eighth remains OPEN.**

The harmonic-row continuation reaches a common-boundary return-Sidon theta. The low-order return classification proves that the first differing order below nine is one of
\[
m=2,5,8.
\]

The order-two branch is already spectrally legal:
\[
\Delta_2
=
9a_P^2\,\Delta\mathcal V_1,
\]
where \(\mathcal V_1\) is the existing multilevel B04 voltage.

For
\[
m=5,
\]
the first voltage is constant across all retained arms and the return colour is
\[
\Delta_5
=
\Delta\mathcal V_2,
\]
the second exact additive B04 voltage.

There is another already-physical additive Fourier coordinate in the repository: the graph-gap projector
\[
\sum_e\varepsilon_e r_e=0
\]
on every closed graph word.

This checkpoint proves that **both** existing additive coordinates are identically blind on the \(m=5\) return family:

1. \(\Delta\mathcal V_1=0\) by definition of first difference \(m=5\);
2. the graph-gap return is \(0\) for every common-boundary two-arm cycle, independently of \(m\).

Meanwhile the order-five return-Sidon theorem supplies polynomially many distinct nonzero values of
\[
\Delta\mathcal V_2.
\]

Hence there is no bounded-fibre deterministic transfer from the \(m=5\) return colour to either currently available additive spectral coordinate.

So the \(m=5\) branch cannot reuse the existing voltage or graph-gap \(p^{-1}\) by reindexing. A legal closure must either:

- show \(\mathcal V_2\) is encoded with bounded fibres by an already-retained **multiplicative** physical coordinate (the B09 quotient character is the only live candidate);
- use \(\mathcal V_2\) only as a deterministic conflict/cycle colour;
- or prove that the \(m=5\) branch has insufficient weighted mass.

No new additive Fourier projector in \(\mathcal V_2\) may be counted as a saving.

---

## 1. The m=5 branch has equal first voltage

Let the retained common-boundary arms be
\[
F_i.
\]

The fixed-order extraction at
\[
m=5
\]
means
\[
c_2(F_i)=c_2(F_j)
\qquad
\text{for all }i,j,
\tag{1}
\]
while the order-five coefficients are pairwise distinct.

The low-order return identification gives
\[
c_2(F)
=
9a_P^2\,\mathcal V_1(F).
\tag{2}
\]

Since the scalar \(9a_P^2\) is fixed and nonzero,
\[
\boxed{
\mathcal V_1(F_i)=\mathcal V_1(F_j)
}
\tag{3}
\]
for all retained arms.

Therefore every two-arm return
\[
R_{ij}=F_i^{-1}\circ F_j
\]
satisfies
\[
\boxed{
\mathcal V_1(R_{ij})=0.
}
\tag{4}
\]

Thus the existing multilevel-voltage additive frequency takes one single value on the whole \(m=5\) return family.

---

## 2. The order-five colour is the second additive voltage

Define the second exact additive coordinate
\[
E(F)=c_5(F)+c_2(F)^2.
\tag{5}
\]

The all-unity group law gives
\[
E(F_2\circ F_1)=E(F_1)+E(F_2),
\qquad
E(F^{-1})=-E(F).
\tag{6}
\]

On the \(m=5\) family, (1) makes the quadratic correction identical on all arms, so
\[
E(F_j)-E(F_i)
=
c_5(F_j)-c_5(F_i).
\]

Hence
\[
\boxed{
\Delta_5(R_{ij})
=
E(R_{ij})
=
\mathcal V_2(F_j)-\mathcal V_2(F_i).
}
\tag{7}
\]

After the return-Sidon thinning, the nonzero values in (7) are pairwise distinct on ordered arm pairs.

So \(\mathcal V_2\) is genuinely varying while \(\mathcal V_1\) is constant.

---

## 3. Graph-gap Fourier is identically zero on every two-arm return

Every physical arm has the same ordered graph boundary
\[
x_{\rm L}\longrightarrow x_{\rm R}.
\]

Let its oriented graph edges have gaps
\[
r_e=C_e-D_e.
\]

For any oriented physical path \(\mathcal P\),
\[
\sum_{e\in\mathcal P}\varepsilon_e r_e
=
x_{\rm R}-x_{\rm L}.
\tag{8}
\]

This is just telescoping of graph vertices.

For two common-boundary arms \(F_i,F_j\),
\[
R_{ij}=F_i^{-1}F_j
\]
is a closed graph word. Therefore
\[
\boxed{
\sum_{e\in R_{ij}}\varepsilon_e r_e=0
}
\tag{9}
\]
for **every** ordered pair \((i,j)\).

Equation (9) is exactly the delta whose Fourier expansion supplies C05's legitimate graph-gap additive coordinate.

Thus the graph-gap label also takes one single value on all \(m=5\) returns.

---

## 4. No bounded transfer to the existing additive state

Let
\[
\Gamma(R)
=
\left(
\mathcal V_1(R),
\;
\sum_{e\in R}\varepsilon_er_e
\right)
\tag{10}
\]
be the pair of currently available additive return coordinates.

For every \(m=5\) return-Sidon pair,
\[
\boxed{
\Gamma(R_{ij})=(0,0).
}
\tag{11}
\]

But
\[
\boxed{
\mathcal V_2(R_{ij})
}
\]
takes
\[
|\mathcal S|(|\mathcal S|-1)
\]
pairwise distinct nonzero values on the Sidon subtheta.

Therefore the fibre of
\[
\mathcal V_2
\longmapsto
\Gamma
\]
over \((0,0)\) is polynomially large.

Equivalently:
\[
\boxed{
\text{no bounded-multiplicity relabeling of the existing additive spectrum can encode }\Delta_5.
}
\tag{12}
\]

This is stronger than the earlier statement that the first voltage alone is blind.

---

## 5. Why a new E-Fourier transform is not a legitimate shortcut

One may tautologically write
\[
1_{\{E=E'\}}
=
\frac1p\sum_{\xi}e_p(\xi(E-E')).
\]

But the scalar/path operator currently contains no physical delta imposing equality of second voltage.

The two existing additive deltas are:

- multilevel first-voltage, only on the extracted zero-voltage/return carrier;
- graph-gap closure, on every closed physical word.

On the \(m=5\) family both are already exhausted and equal zero.

Thus adding a separate normalized Fourier transform in \(E\) and claiming another \(p^{-1}\) would be a new projector and repeat the already-forbidden projector-stacking error.

---

## 6. The only remaining spectral candidate is multiplicative

The physical B09 transform also retains the one genuine multiplicative quotient character
\[
\chi(\theta),
\qquad
\theta=\lambda/\mu.
\]

The present checkpoint does not determine whether the \(m=5\) second voltage is encoded by \(\theta\) on the fixed-boundary theta.

That is now the **only** existing spectral coordinate which could legally distinguish the order-five return colours without introducing a new projector.

The exact successor is therefore:

> on the equal-\(\mathcal V_1\) common-boundary arm family, test whether fixing the existing B09 quotient-holonomy state leaves only \(M^{o(1)}\) possible values/arms of \(\mathcal V_2\), or construct a growing physical family with fixed quotient state and varying \(\mathcal V_2\).

Either outcome decisively types the \(m=5\) branch.

No global STATUS.md or HANDOFF.md edit is made.
