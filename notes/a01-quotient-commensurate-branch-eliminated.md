# A01 × A04 — the quotient-commensurate rich-fan branch is impossible

Status: **PROVED polynomial quotient dispersion.**  This combines three
previously separate A04/A01 inputs:

1. the quotient common-divisor lemma;
2. the fixed-quotient physical fan fibre \(n^{5/3+o(1)}\);
3. the common-scale / primitive-ratio normalization.

The result is stronger than the subsequent root-lane analysis for the
subpower-commensurate branch: a near-full rich fan cannot be quotient
commensurate at all.

## 1. Setup

Fix one generic rich outer triple
\[
(U_0,U_1,U_2)
\]
with
\[
H=n^{2-o(1)}
\]
physical common inner neighbors \(V\).

For each edge put
\[
k_i(V)
=
\frac{T(U_i)-T(V)}{p_i(V)}
\ne0.
\]
A04's fan-wise physical quotient cut allows
\[
|k_i(V)|\ge n^{1-o(1)}
\]
on almost all neighbors.

Define
\[
m(V)=\min_i|k_i(V)|,
\]
\[
L(V)
=
\operatorname{lcm}(|k_0(V)|,|k_1(V)|,|k_2(V)|),
\]
and the LCM ratio
\[
\boxed{
Q(V)=\frac{L(V)}{m(V)}.
}
\tag{1}
\]

We estimate the subfamily
\[
\mathcal F(Q_0)
=
\{V:Q(V)\le Q_0\}.
\]

## 2. Only subpower many common scales \(D\)

Put
\[
D(V)
=
\gcd(|k_0(V)|,|k_1(V)|,|k_2(V)|).
\tag{2}
\]
For every pair \(i\ne j\),
\[
D(V)\mid T(U_i)-T(U_j),
\]
because
\[
T(U_i)-T(U_j)=p_i k_i-p_j k_j.
\]
On the generic fan the fixed outer score differences are nonzero.

Therefore
\[
D(V)\mid
G_U
:=
\gcd\bigl(
|T(U_0)-T(U_1)|,\,
|T(U_0)-T(U_2)|
\bigr),
\tag{3}
\]
where \(G_U\) has polynomial height.

Hence the number of possible exact common scales is only
\[
\boxed{
\tau(G_U)=M^{o(1)}=n^{o(1)}.
}
\tag{4}
\]

## 3. At fixed \(D\), a bounded LCM ratio gives only \(Q_0^9\) quotient shapes

Write
\[
k_i=D\ell_i,
\qquad
\gcd(\ell_0,\ell_1,\ell_2)=1.
\tag{5}
\]

The common-divisor inequality proved in
\`a04-rich-fan-scalar-quotient-crt.md\` gives
\[
D\ge \frac{m}{Q(V)^2}.
\]
Thus for \(V\in\mathcal F(Q_0)\),
\[
\boxed{
\min_i|\ell_i|\le Q_0^2.
}
\tag{6}
\]

Also
\[
\operatorname{lcm}(|\ell_0|,|\ell_1|,|\ell_2|)
=
\frac{L}{D}
\le
Q_0\min_i|\ell_i|
\le
Q_0^3.
\tag{7}
\]
Each \(|\ell_i|\) divides this least common multiple, so
\[
\boxed{
|\ell_i|\le Q_0^3.
}
\tag{8}
\]

Therefore, including signs, the number of possible exact primitive ratio
triples at one fixed \(D\) is at most
\[
\boxed{
O(Q_0^9).
}
\tag{9}
\]

Together with (4), the number of possible exact quotient triples
\[
(k_0,k_1,k_2)
\]
inside \(\mathcal F(Q_0)\) is
\[
\boxed{
n^{o(1)}Q_0^9.
}
\tag{10}
\]

## 4. One exact quotient triple has only \(n^{5/3+o(1)}\) neighbors

A04's physical rich-fan quotient theorem proves, for every fixed outer row
\(U_i\) and every fixed exact quotient \(k\),
\[
\boxed{
\#\{V:k_i(V)=k\}
\le
n^{5/3+o(1)}.
}
\tag{11}
\]

Therefore a fortiori one fixed exact quotient triple has at most
\[
n^{5/3+o(1)}
\tag{12}
\]
common neighbors.

Combining (10)--(12),
\[
\boxed{
|\mathcal F(Q_0)|
\le
n^{5/3+o(1)}Q_0^9.
}
\tag{13}
\]

This is the key combined estimate.

## 5. Polynomial LCM dispersion

Take any fixed
\[
0<\rho<\frac1{27}.
\]
Set
\[
Q_0=n^\rho.
\]
Then (13) gives
\[
|\mathcal F(n^\rho)|
\le
n^{5/3+9\rho+o(1)}
=
n^{2-(1/3-9\rho)+o(1)}.
\]
Since
\[
1/3-9\rho>0,
\]
this is power smaller than the rich fan size \(n^{2-o(1)}\).

Hence after deleting a power-small part of the fan, one may impose
\[
\boxed{
\frac{
\operatorname{lcm}(|k_0|,|k_1|,|k_2|)
}{
\min_i|k_i|
}
>
n^{1/27-o(1)}.
}
\tag{14}
\]

Equivalently, the subpower quotient-commensurate branch is **empty at the
near-full fan scale**.

## 6. Consequence for quotient-triple fibres

A04's CRT fibre theorem says that for one fixed quotient triple,
\[
\operatorname{fib}(k_0,k_1,k_2)
\ll
M^{o(1)}
\left(
1+\frac{P_0}{Q(V)}
\right),
\]
where
\[
P_0=n^{2-o(1)}.
\]
On the surviving family (14),
\[
\boxed{
\operatorname{fib}(k_0,k_1,k_2)
\le
n^{2-1/27+o(1)}.
}
\tag{15}
\]

Therefore the near-full fan realizes at least
\[
\boxed{
n^{1/27-o(1)}
}
\tag{16}
\]
distinct exact quotient triples even from the CRT bound alone.

The fixed-one-row theorem is stronger for small \(Q\), while the CRT theorem
becomes stronger as \(Q\) grows.

## 7. Strategic consequence

The previous A04 successor split was:

1. quotient-LCM dispersed;
2. quotient-LCM commensurate, leading to a large common divisor \(D\) and a
   root-lane inverse.

Equation (13) closes branch 2 at the only scale that matters for a genuine
near-full rich fan.

Thus the quotient successor should now be stated simply as:

> **Every surviving generic rich fan is polynomially quotient-LCM
> dispersed.**

The derivative/root-lane theorems remain valid and may be useful for less
rich or polynomial-threshold commensurate pieces, but they are no longer the
main near-full branch.

No prime-distribution theorem is used.
