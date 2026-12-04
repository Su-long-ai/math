# Fixed-outer source-critical curve: native p/q determinant lifting is still subcritical

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** exactification guardrail for \`five-root-fixed-outer-derivative-source-rank.md\`.  Even granting the strongest plausible independent first-prime constraints on the source chord, one q-critical equation at \(p,q\asymp M^{1/2}\) does not force a characteristic-zero curve.  Scalar eighth remains OPEN.

The high-center same-colour branch now yields the genuine modular source-chord
critical condition
\[
\mathfrak J_{\rm src}(x,y;d_1,d_2,\kappa)
\equiv0\pmod q.
\tag{1}
\]

A natural shortcut would be to combine (1) with the original first-prime
row information and apply a determinant method in the two source-root
variables.

At critical height this still misses the characteristic-zero threshold.

## 1. Ambient source-chord dimension

After fixing the two outer target chords, the active source chord is
\[
c=(x,y)
\]
with physical height
\[
|x|,|y|\ll M.
\]

So the characteristic-zero ambient is two-dimensional:
\[
d=2.
\tag{2}
\]

Put
\[
B\asymp M.
\]

The two native root-scale primes satisfy
\[
p,q\asymp n\asymp B^{1/2}.
\tag{3}
\]

## 2. Archimedean determinant exponent in dimension two

Let \(N(E)\) be the number of degree-\(\le E\) monomials on a fixed
two-dimensional affine chart.

Then
\[
N(E)=\frac12E^2+O(E),
\]
and the total monomial degree has leading size
\[
\boxed{
S_{\rm arch}(E)
=
\left(\frac23+o(1)\right)E\,N(E).
}
\tag{4}
\]

Thus a degree-\(E\) evaluation determinant on integer source chords has
Hadamard size
\[
|\Delta_E|
\le
B^{(2/3+o(1))EN(E)}.
\tag{5}
\]

## 3. Local ideal-order contribution

For a smooth codimension-\(c\) congruence subvariety inside a
two-dimensional local chart, the standard filtration contributes
\[
\boxed{
S_c(E)
=
\left(\frac c3+o(1)\right)E\,N(E).
}
\tag{6}
\]

The q-critical equation (1) has
\[
c_q=1.
\]

Since
\[
\log_Bq=\frac12+o(1),
\]
its determinant divisibility contributes only
\[
\boxed{
\left(\frac16+o(1)\right)E\,N(E)
}
\tag{7}
\]
in B-exponent.

## 4. Even grant two independent first-prime source equations

The actual port/source typing need not be stronger than the original p-row
information.

To make the obstruction robust, grant the **best possible** scenario:
suppose the source chord also satisfies two independent scalar equations
modulo \(p\), so its p-local codimension is the full ambient
\[
c_p=2.
\tag{8}
\]

Then the p-divisibility contribution is at most
\[
\frac12\cdot\frac23 EN(E)
=
\boxed{
\left(\frac13+o(1)\right)EN(E).
}
\tag{9}
\]

Adding (7) and (9):
\[
\boxed{
S_{p,q}^{\rm div}
\le
\left(\frac12+o(1)\right)EN(E).
}
\tag{10}
\]

But the Hadamard exponent is
\[
\boxed{
\left(\frac23+o(1)\right)EN(E).
}
\tag{11}
\]

So even under the deliberately over-strong p-hypothesis,
\[
\boxed{
\frac{S_{p,q}^{\rm div}}{S_{\rm arch}}
\le
\frac34+o(1).
}
\tag{12}
\]

With only one independent p scalar equation the ratio is exactly one half.

Therefore:
\[
\boxed{
\text{one root-scale q-critical equation}
+
\text{native p information}
\not\Rightarrow
\text{exact source-chord curve}.
}
\tag{13}
\]

Increasing the determinant degree does not alter this leading ratio.

## 5. Minimal extra depth suggested by the ledger

The missing B-exponent in the strongest p-codimension-two scenario is
\[
\frac23-\frac12
=
\boxed{\frac16}.
\tag{14}
\]

One additional independent root-scale codimension-one equation contributes
exactly
\[
\frac12\cdot\frac13
=
\frac16.
\]

Thus
\[
\boxed{
\text{q-critical}
+
\text{full p codimension two}
+
\text{one extra root-scale normal}
}
\tag{15}
\]
only reaches the leading Hadamard threshold; fixed slack is still preferable.

Alternatively, if the q-critical equation itself is known to **physical
depth \(q^2\)**, its contribution doubles from \(1/6\) to \(1/3\).
Together with full p codimension two:
\[
\frac13+\frac13
=
\boxed{\frac23},
\tag{16}
\]
again exactly the leading threshold.

So a robust determinant exactification needs, for example,

* q²-depth plus additional slack;
* q²-depth plus the actual independent p constraints;
* or one exact characteristic-zero relation reducing the ambient before the
  modular determinant is formed.

## 6. Consequence for the equal-gap exceptional label

The equal-gap theorem gives the stronger target-side condition
\[
q\mid\mathcal E_\kappa(a_1,a_2,r)
\]
when a fixed derivative colour has a large source fibre.

That label is attached to the **fixed target chords**, not to the source
chord variables.  It may therefore be combined with bank-average divisor
counting or an exact \(\mathcal E=0\) carrier.

But it should not be reinterpreted as the missing source-chord q² depth.

## 7. Correct next interfaces

The source-rank route can cross to characteristic zero only after a genuinely
new input, such as

1. a second independent physical modulus on the same source critical
   equation;
2. actual q² divisibility of a source-critical selector;
3. one exact stationary/raw relation reducing the source-chord ambient;
4. a direct finite-field/physical incidence bound avoiding determinant
   exactification.

This prevents the current modular critical curve from being over-promoted.
