# C01 checkpoint — level-weighted voltage plus the physical quotient phase has a uniform 32-fibre across all target rows

**Status: PROVED all-cross-row rooted fibre theorem on the physical voltage carrier. Scalar eighth remains OPEN.**

The fixed-\((g,\delta)\) shared-character × voltage theorem gains
\[
12/p
\]
but C05's forward-replication audit correctly warns that direct-summing the
cross-row residue
\[
\delta=g-h
\]
is not free: one source record can meet many target rows.

The physical B04 carrier contains a stronger coordinate than
\[
v(\alpha)=\frac1{\alpha-1}
\]
alone.  Its modular multi-level voltage contribution is
\[
\boxed{
\zeta
=
\frac{\delta}{\alpha-1}.
}
\tag{1}
\]

This checkpoint proves that the pair
\[
\boxed{
(\zeta,\nu),
\qquad
\nu:=\lambda/\mu
}
\tag{2}
\]
already has constant target fibre after one physical source chord is fixed,
**without fixing \(\delta\) or the target row \(h\)**.

More precisely, on the live
\[
p\equiv11\pmod{12}
\]
generic p-unit chart:

> Fix a physical source chord \(c=(x,y)\), one nonzero level-weighted
> voltage \(\zeta\in\mathbf F_p^\times\), and one nonzero physical
> single-character B09 phase value
> \[
> \nu=\lambda/\mu.
> \]
> Then there are at most
> \[
> \boxed{32}
> \]
> geometric target chords \(d=(z,w)\) over \(\overline{\mathbf F}_p\)
> satisfying those two labels.

The reverse statement holds after interchanging source and target.

Consequently, once a genuine B04 voltage Fourier delta is present, its
frequency may sum **all target rows / all nonzero crossed residues at once**.
No separate vertex-to-\(\delta\) copy map is needed on that carrier.

---

## 1. Midpoint-gap coordinates

Work after depression:
\[
P_\kappa(X)=X^3+\kappa X.
\]

Fix the source chord as
\[
x=m+\frac j2,
\qquad
y=m-\frac j2,
\qquad
j\ne0.
\tag{3}
\]

Its exact residue row is
\[
\boxed{
g
=
P_\kappa(x)-P_\kappa(y)
=
j\left(
3m^2+\frac{j^2}{4}+\kappa
\right).
}
\tag{4}
\]
On the live chart \(g\ne0\).

Write the target chord as
\[
z=n+\frac k2,
\qquad
w=n-\frac k2,
\qquad
k\ne0.
\tag{5}
\]

Put the physical gap ratio
\[
\boxed{
\alpha=\frac jk.
}
\tag{6}
\]
The generic voltage chart has
\[
\alpha\ne1.
\]

The target row is
\[
h
=
k\left(
3n^2+\frac{k^2}{4}+\kappa
\right),
\tag{7}
\]
and the crossed modular level is
\[
\delta=g-h.
\tag{8}
\]

---

## 2. Fixing the level-weighted voltage gives a quadratic midpoint cover

The B04 voltage coordinate is
\[
v(\alpha)=\frac1{\alpha-1}.
\]
Fix
\[
\boxed{
\zeta=\delta\,v(\alpha)
=\frac{\delta}{\alpha-1}.
}
\tag{9}
\]

Because the cross-row branch has
\[
\delta\ne0
\]
and the voltage chart has \(\alpha\ne1\),
\[
\boxed{\zeta\ne0.}
\tag{10}
\]

Equation (9) gives
\[
\delta=\zeta(\alpha-1)
\]
and therefore
\[
\boxed{
h=g-\zeta(\alpha-1).
}
\tag{11}
\]

Since
\[
k=\frac j\alpha,
\]
substituting (7) into (11) yields
\[
\boxed{
n^2
=
R_\zeta(\alpha)
:=
\frac{\alpha\,[g-\zeta(\alpha-1)]}{3j}
-
\frac{j^2}{12\alpha^2}
-
\frac\kappa3.
}
\tag{12}
\]

Thus, after \(c\) and \(\zeta\) are fixed, every target is parameterized by
one ratio \(\alpha\), with at most two midpoint values \(n\).

No target row has been fixed: it is recovered from (11).

---

## 3. The first B09 phase becomes a rational function of alpha alone

The nonzero-level first phase is
\[
\lambda
=
\left(1-\frac{\delta}{g}\right)\alpha-\alpha^{-1}.
\]

Using
\[
\delta=\zeta(\alpha-1),
\]
we obtain
\[
\boxed{
\lambda_\zeta(\alpha)
=
\alpha-\alpha^{-1}
-
\frac{\zeta}{g}\alpha(\alpha-1).
}
\tag{13}
\]

Hence on one fixed source and fixed weighted-voltage slice, the first phase
is completely determined by \(\alpha\).

---

## 4. The physical single-character phase

Let
\[
Q(a,b)=a^2+ab+b^2+\kappa.
\]

For the crossed pairing define
\[
D(\alpha,n)
=
P_\kappa(z)-P_\kappa(x)
=
(z-x)Q(z,x),
\tag{14}
\]
and
\[
N(\alpha,n)
=
(z-x)Q(w,y)
-
(w-y)Q(z,x).
\tag{15}
\]

The second B09 phase is
\[
\boxed{
\mu=\frac ND.
}
\tag{16}
\]

On the generic branch
\[
ND\lambda\ne0.
\]

The actual scalar Mellin phase is
\[
\boxed{
\nu=\frac{\lambda}{\mu}
=
\frac{\lambda D}{N}.
}
\tag{17}
\]

Fix one nonzero value
\[
\nu=\nu_0.
\]
Then
\[
\boxed{
\nu_0N(\alpha,n)
-
\lambda_\zeta(\alpha)D(\alpha,n)
=0.
}
\tag{18}
\]

---

## 5. Reduce the quotient-phase equation modulo the voltage curve

Substitute
\[
z=n+\frac{j}{2\alpha},
\qquad
w=n-\frac{j}{2\alpha}
\]
into (18), clear the p-unit denominators, and reduce as a polynomial in
\(n\) modulo
\[
n^2-R_\zeta(\alpha)=0.
\]

The remainder is linear:
\[
\boxed{
A(\alpha)n+B(\alpha)=0.
}
\tag{19}
\]

After removing the harmless common factors
\[
\alpha(\alpha-1)
\]
and fixed source denominators, one may take
\[
\deg A\le6,
\qquad
\deg B\le5.
\tag{20}
\]

The explicit coefficients are polynomial in
\[
m,j,\kappa,\zeta,\nu_0.
\]
Their full display is not needed for the fibre theorem; the elimination
leading term is the invariant part.

---

## 6. Eliminate the target midpoint

Every solution of (12),(19) satisfies
\[
B(\alpha)^2-A(\alpha)^2R_\zeta(\alpha)=0.
\tag{21}
\]

Clear the denominator
\[
12\alpha^2j
\]
from (21).  A direct expansion gives one polynomial
\[
\boxed{
F_{\zeta,\nu_0}(\alpha)
}
\]
with
\[
\boxed{
\deg F_{\zeta,\nu_0}\le16
}
\tag{22}
\]
and leading coefficient
\[
\boxed{
[\alpha^{16}]F_{\zeta,\nu_0}
=
1024\,\zeta^5.
}
\tag{23}
\]

The important point is that the top coefficient is independent of the
source midpoint, source gap, \(\kappa\), and the prescribed quotient phase.

Since
\[
p>3
\]
and
\[
\zeta\ne0,
\]
equation (23) is nonzero on every live prime.

Therefore
\[
\boxed{
F_{\zeta,\nu_0}\not\equiv0
}
\tag{24}
\]
and there are at most sixteen values of \(\alpha\).

The symbolic expansion checking (19)--(23) is recorded in
experiments/c01_weighted_voltage_quotient_fibre.py.

---

## 7. Uniform 32-fibre

For every permitted \(\alpha\), equation (12) gives at most two values of
\(n\).

Then
\[
k=j/\alpha,
\qquad
z=n+k/2,
\qquad
w=n-k/2
\]
are determined.

Hence
\[
\boxed{
\#\{
d=(z,w):
c,\zeta,\nu_0\text{ fixed}
\}
\le
16\cdot2
=
32.
}
\tag{25}
\]

The cases
\[
A(\alpha)=B(\alpha)=0
\]
cause no problem: they are still counted among the at most sixteen roots of
\(F\), and (12) still permits at most two midpoints.

All physical restrictions
- \(z,w\in A\);
- endpoint-disjointness;
- nonzero B09 phases/denominators;
- A02/B03 code values;
- exact lift restrictions;

only decrease the fibre.

At the critical integer lift scale this remains \(M^{o(1)}\).

---

## 8. Reverse fibre

Interchange source and target chords.

The physical quotient phase
\[
\nu=\lambda/\mu
\]
changes only by the corresponding harmless orientation convention, while
the level-weighted voltage changes sign according to the oriented edge.

Repeating the same midpoint-gap argument gives:

\[
\boxed{
\text{fixed target chord}
+
\text{fixed oriented }\zeta
+
\text{fixed }\nu
\Longrightarrow
\le32\text{ source chords}.
}
\tag{26}
\]

Thus \((\zeta,\nu)\) has bounded rooted degree on both sides.

---

## 9. All-cross-row voltage/character Bessel theorem

This is the main operator consequence.

Fix one physical source chord \(c\), but **do not fix the target row** and
do not fix
\[
\delta=g-h.
\]

For every live target \(d\), define
\[
\zeta(c,d)
=
\frac{\delta(c,d)}{\alpha(c,d)-1},
\qquad
\nu(c,d)
=
\frac{\lambda(c,d)}{\mu(c,d)}.
\]

Let \(a_{c,d}\) be arbitrary Hilbert-valued coefficients.

Define
\[
\boxed{
\mathcal T_{\chi,\xi}(c)
=
\frac1{p\sqrt{p-1}}
\sum_d
a_{c,d}\,
\chi(\nu(c,d))\,
e_p(\xi\zeta(c,d)).
}
\tag{27}
\]

Orthogonality in \(\xi\) and \(\chi\) groups targets by the **joint**
physical label
\[
(\zeta,\nu).
\]

By (25), every cell has size at most \(32\).  Hence
\[
\begin{aligned}
\sum_{\chi,\xi}
\|\mathcal T_{\chi,\xi}(c)\|^2
&=
\frac1p
\sum_{\zeta,\nu}
\left\|
\sum_{d:(\zeta,\nu)}
a_{c,d}
\right\|^2\\
&\le
\boxed{
\frac{32}{p}
\sum_d\|a_{c,d}\|^2.
}
\end{aligned}
\tag{28}
\]

Summing in the physical source chord gives
\[
\boxed{
\sum_{c,\chi,\xi}
\|\mathcal T_{\chi,\xi}(c)\|^2
\le
\frac{32}{p}
\sum_{c,d}\|a_{c,d}\|^2.
}
\tag{29}
\]

This theorem has **no target-row / delta direct sum**.

---

## 10. Why the p^-1 normalization is legitimate only on the voltage carrier

Equation (27) contains
\[
1/p
\]
because \(\xi\) is the Fourier variable of a **genuine modular B04
multi-level voltage delta**.

The theorem does not license insertion of that projector into an arbitrary
covariance atom.

Its correct application is the common-boundary B04 carrier:

for a fixed prefix and target total modular voltage,
\[
\sum_i\varepsilon_i\delta_i
\frac1{\alpha_i-1}
=
H.
\]

All prefix terms are fixed.  The closing edge therefore occurs through
exactly the coordinate
\[
\zeta
=
\frac{\delta}{\alpha-1}.
\]

Thus (29) is precisely the all-cross-row strengthening of the previous
fixed-\((g,\delta)\) voltage-carrier theorem.

---

## 11. Impact on the forward-replication audit

C05's forward-copy obstruction was:

\[
\text{one source record}
\longmapsto
\{\delta\text{-slices / paired-code slices}\}.
\]

On the physical voltage carrier, no \(\delta\)-slice is needed.
The Fourier coordinate sees
\[
\boxed{
\zeta=\delta/(\alpha-1)
}
\]
directly, and the actual one physical character sees
\[
\boxed{
\nu=\lambda/\mu.
}
\]

The joint rooted fibre is constant by (25).

Therefore, on this carrier,
\[
\boxed{
\text{cross-row forward replication is absorbed by the genuine }
(\xi,\chi)\text{ Bessel transform.}
}
\tag{30}
\]

The remaining carrier-placement issue is only the multiplicity with which
one physical crossed edge is reused by different common-boundary prefixes.
That is exactly the prefix-load packing/book dichotomy already isolated in
C01.

No scalar-eighth closure is claimed.
