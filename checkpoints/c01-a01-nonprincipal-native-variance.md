# C01 checkpoint — A01 nonprincipal block is exactly the native (tau,c) multiplicative variance

**Status: PROVED exact scalar-to-native-character intertwining. Scalar eighth remains OPEN at the cross-row variance upper bound.**

The preceding checkpoint diagonalized A01 equation (18) in multiplicative
characters and proved that the principal character is already suppressed by
the original negative rank-one term.

This checkpoint identifies the remaining nonprincipal block exactly in
physical/native variables.

Let
\[
f(C,A,B)\ge0
\]
be A01's genuine three-code measure and write
\[
\widehat f(\gamma,r,s)
=
\sum_{C,A,B}
f(C,A,B)\,
e_p(-\gamma C-rA-sB).
\]

For
\[
\chi\ne1
\]
define
\[
\widetilde S_\gamma(\chi)
=
\sum_{r,s\ne0}
\overline{\chi(rs)}
\,|\widehat f(\gamma,r,s)|^2.
\]

Then the two one-dimensional Gauss sums factor and give
\[
\boxed{
\widetilde S_\gamma(\chi)
=
G_{\bar\chi}(-1)^2
\sum_{q,q'}
f_qf_{q'}\,
e_p\!\bigl(-\gamma(C_q-C_{q'})\bigr)\,
\chi\!\bigl((A_q-A_{q'})(B_q-B_{q'})\bigr),
}
\tag{1}
\]
where terms with either potential difference zero vanish automatically and
\[
|G_{\bar\chi}(-1)|=\sqrt p.
\]

Consequently the exact nonprincipal A01 block is
\[
\boxed{
\mathcal Q_{\rm np}
=
\frac1{p(p-1)}
\sum_{\gamma}
\sum_{\chi\ne1}
\left|
\sum_{q,q'}
f_qf_{q'}\,
e_p(-\gamma\Delta C)\,
\chi(\Delta A\,\Delta B)
\right|^2.
}
\tag{2}
\]

After additive Parseval in \(\gamma\), define the native matched-label mass
\[
\boxed{
N_{\tau,c}
=
\sum_{\substack{q,q'\\
C_q-C_{q'}=\tau\\
(A_q-A_{q'})(B_q-B_{q'})=c}}
f_qf_{q'},
\qquad c\ne0.
}
\tag{3}
\]

Then
\[
\boxed{
\mathcal Q_{\rm np}
=
\frac1{p-1}
\sum_{\chi\ne1}
\sum_{\tau}
\left|
\sum_{c\ne0}\chi(c)\,N_{\tau,c}
\right|^2.
}
\tag{4}
\]

Finally, multiplicative Parseval over \(c\in\mathbf F_p^\times\) gives the
completely physical variance identity
\[
\boxed{
\mathcal Q_{\rm np}
=
\sum_\tau
\left[
\sum_{c\ne0}|N_{\tau,c}|^2
-
\frac1{p-1}
\left|\sum_{c\ne0}N_{\tau,c}\right|^2
\right].
}
\tag{5}
\]

Thus the live A01 nonzero-frequency residual is **not** the positive
product-label energy itself.  It is exactly the component orthogonal to the
constant function of the native product label \(c\).

This is the native variance requested by the latest owner routing.

No second character, auxiliary projector, or positivity majorant is used.

---

## 1. Gauss-sum derivation

Expand
\[
|\widehat f(\gamma,r,s)|^2
=
\sum_{q,q'}
f_qf_{q'}\,
e_p\!\left(
-\gamma\Delta C
-r\Delta A
-s\Delta B
\right),
\tag{6}
\]
where
\[
\Delta C=C_q-C_{q'},
\quad
\Delta A=A_q-A_{q'},
\quad
\Delta B=B_q-B_{q'}.
\]

For nonprincipal \(\chi\),
\[
\sum_{r\ne0}\overline{\chi(r)}e_p(-r\Delta A)
=
\begin{cases}
0,&\Delta A=0,\\[1mm]
G_{\bar\chi}(-1)\chi(\Delta A),&\Delta A\ne0.
\end{cases}
\tag{7}
\]

The same identity holds in the \(s\)-variable.  Therefore
\[
\sum_{r,s\ne0}
\overline{\chi(rs)}
e_p(-r\Delta A-s\Delta B)
\]
vanishes if either potential difference is zero, while on the live
nonzero-product branch it equals
\[
G_{\bar\chi}(-1)^2
\chi(\Delta A\Delta B).
\tag{8}
\]

Substituting (8) into the definition of
\(\widetilde S_\gamma(\chi)\) proves (1).

Since
\[
|G_{\bar\chi}(-1)^2|^2=p^2,
\tag{9}
\]
the coefficient
\[
\frac1{p^3(p-1)}
\]
from the preceding A01 character diagonalization becomes exactly
\[
\frac1{p(p-1)},
\]
which proves (2).

---

## 2. Additive Parseval gives the exact score-difference matching

Put
\[
M_{\tau,\chi}
=
\sum_{\substack{q,q'\\
C_q-C_{q'}=\tau}}
f_qf_{q'}\,
\chi(\Delta A\Delta B),
\tag{10}
\]
with the convention that zero products contribute zero for
\(\chi\ne1\).

The inner physical sum in (2) is
\[
\sum_\tau e_p(-\gamma\tau)M_{\tau,\chi}.
\]

Hence
\[
\frac1p
\sum_\gamma
\left|
\sum_\tau e_p(-\gamma\tau)M_{\tau,\chi}
\right|^2
=
\sum_\tau|M_{\tau,\chi}|^2.
\tag{11}
\]

This turns (2) into
\[
\mathcal Q_{\rm np}
=
\frac1{p-1}
\sum_{\chi\ne1}
\sum_\tau|M_{\tau,\chi}|^2.
\tag{12}
\]

Grouping by the exact native product residue \(c\) gives
\[
M_{\tau,\chi}
=
\sum_{c\ne0}\chi(c)N_{\tau,c},
\]
which is (4).

---

## 3. Multiplicative Parseval gives variance, not positive energy

For fixed \(\tau\), full multiplicative Parseval says
\[
\frac1{p-1}
\sum_{\chi}
\left|
\sum_{c\ne0}\chi(c)N_{\tau,c}
\right|^2
=
\sum_{c\ne0}|N_{\tau,c}|^2.
\tag{13}
\]

The principal character contributes
\[
\frac1{p-1}
\left|
\sum_{c\ne0}N_{\tau,c}
\right|^2.
\tag{14}
\]

Subtracting (14) from (13) gives (5).

Equivalently, if
\[
\bar N_\tau
=
\frac1{p-1}\sum_{c\ne0}N_{\tau,c},
\]
then
\[
\boxed{
\mathcal Q_{\rm np}
=
\sum_{\tau}
\sum_{c\ne0}
|N_{\tau,c}-\bar N_\tau|^2.
}
\tag{15}
\]

So the exact live quantity is the \(L^2\)-variance of the product-label
distribution at each score difference.

---

## 4. Relation to the positive MPSS bound

The support checkpoint bounds the larger positive energy
\[
\mathcal E_{\rm pos}
=
\sum_{\tau,c\ne0}|N_{\tau,c}|^2
\ll
n^{-20/13+o(1)}.
\tag{16}
\]

Equation (5) immediately implies
\[
\mathcal Q_{\rm np}
\le
\mathcal E_{\rm pos},
\]
but more importantly it shows exactly what the positive proof discarded:
the rank-one constant-in-\(c\) component.

Therefore the missing \(6/13\) power must be sought as a **flatness /
mixing theorem in the native product label**, not as another absolute
fibre bound.

The sharp thin-row/broad-score control family may saturate the positive
energy while still having much smaller variance if its product-label mass
is close to flat.

---

## 5. Original row decomposition

Decompose
\[
N_{\tau,c}
=
\sum_{g,h}
N_{\tau,c}^{g,h}
\tag{17}
\]
using the genuine original row provenance.

The exact variance is
\[
\sum_{\tau,c}
\left|
\sum_{g,h}
\left(
N_{\tau,c}^{g,h}
-
\frac1{p-1}
\sum_{c'}N_{\tau,c'}^{g,h}
\right)
\right|^2
\]
plus the cross-row covariance generated by the same centering.

Thus the fixed-row-pair theorem
\[
\sum_{\tau,c}
|N_{\tau,c}^{g,h}|^2
\ll
M^{o(1)}
\frac{n^{-8}}{\max(G,H)}
\]
is directly relevant, but row pairs still cannot be Cauchy-summed naively.

The centering in \(c\) must be retained before row aggregation.

---

## 6. Exact interface with the paired B09 character

The physical character in (4) is exactly the same one identified in the
A03/B09 typing audit.

Therefore the correct cross-row operator is already centered:
\[
\boxed{
\chi\ne1.
}
\]

No principal row mode remains in this nonzero-product block.

This is the exact point at which C05's vertex row-to-cofactor Bessel transfer
may be inserted:

- the original row weights stay in the vertex masses;
- the one physical nonprincipal character stays inside the middle edge
  kernel;
- the constant-in-\(c\) mode has already been removed by the A01 signed
  comparison.

So the middle-operator problem is strictly a nonprincipal one.

---

## 7. Coordinate-axis scope

The derivation used nonprincipal Gauss sums and therefore annihilates
\[
\Delta A=0
\quad\text{or}\quad
\Delta B=0.
\]

These are exactly the coordinate-axis blocks which A01 separated before
equation (18).

This checkpoint makes no new claim about them.

The identity (5) is for the completely nonzero dual/product block.

---

## 8. Consequence for the owner target

The owner-routed task can now be stated without Fourier ambiguity:

> prove
> \[
> \boxed{
> \sum_\tau
> \sum_{c\ne0}
> |N_{\tau,c}-\bar N_\tau|^2
> \ll
> n^{-2+o(1)}
> }
> \]
> with the original reciprocal row weights.

This is the actual native variance.

The following are no longer useful targets:

- the uncentered positive energy alone;
- another fixed-\((\tau,c)\) fibre;
- a principal-character estimate;
- a second multiplicative character.

The two viable mechanisms are now:

1. use C05's legitimate row-to-cofactor vertex Bessel transfer to prove
   cancellation of the same nonprincipal \(\chi\) across thin original
   rows; or
2. prove direct flatness of the native product-label distribution in the
   thin-row/broad-score control family.

No global STATUS/HANDOFF edit is made.
